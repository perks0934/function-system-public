// dropbox: one Dropbox connection for the whole group of function-system.
// x-nihil reads pictures from a library folder; x-nihil and bestand put finished files in an export folder (for instagram).
// an admin connects it once from settings (oauth with pkce, no app secret needed); the refresh token stays in table
// dropbox_link, readable only by this function (service role). everything is limited to the two folders.
// secrets: DROPBOX_APP_KEY, SITE_URL (the address of the site), DROPBOX_LIBRARY and DROPBOX_EXPORT (the two folders).
import { createClient } from "jsr:@supabase/supabase-js@2";

const SITE = (Deno.env.get("SITE_URL") || "").replace(/\/+$/, "");
const REDIRECT = SITE + "/dropbox.html";
const KEY = Deno.env.get("DROPBOX_APP_KEY") || "";
const DEFAULT_ROOTS: Record<string, string> = { library: Deno.env.get("DROPBOX_LIBRARY") || "/function-system/library", export: Deno.env.get("DROPBOX_EXPORT") || "/function-system/export" };
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const J = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const API = "https://api.dropboxapi.com/2/", CONTENT = "https://content.dropboxapi.com/2/";

async function whoIs(req: Request) {
  const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!jwt) return null;
  const { data } = await sb.auth.getUser(jwt);
  const email = String(data?.user?.email || "").toLowerCase();
  if (!email) return null;
  const { data: m } = await sb.from("members").select("person,is_admin").eq("email", email).maybeSingle();
  return m?.person ? { person: String(m.person), admin: !!m.is_admin } : null;
}
const b64url = (buf: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const rand = (n: number) => b64url(crypto.getRandomValues(new Uint8Array(n)));

async function link() {
  const { data } = await sb.from("dropbox_link").select("*").eq("id", 1).maybeSingle();
  return data as any;
}
async function token(): Promise<string | null> {
  const l = await link(); if (!l) return null;
  if (l.access && l.expires_at && Date.parse(l.expires_at) - Date.now() > 90000) return l.access;
  const r = await fetch("https://api.dropboxapi.com/oauth2/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: l.refresh, client_id: KEY }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error("dropbox refused the connection (" + (j.error_description || j.error || r.status) + "). an admin can connect it again in settings.");
  await sb.from("dropbox_link").update({ access: j.access_token, expires_at: new Date(Date.now() + (j.expires_in || 14400) * 1000).toISOString() }).eq("id", 1);
  return j.access_token;
}
async function api(tok: string, ep: string, args: unknown) {
  const r = await fetch(API + ep, { method: "POST", headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json" }, body: args === null ? "null" : JSON.stringify(args) });
  const t = await r.text(); let j: any; try { j = JSON.parse(t); } catch (_) { j = { error_summary: t }; }
  if (!r.ok) throw new Error("dropbox: " + (j.error_summary || r.status));
  return j;
}
// a path given by the page is relative to one of the two folders; nothing outside them can be reached
async function roots() { const l = await link(); return { ...DEFAULT_ROOTS, ...((l && l.roots) || {}) }; }
function full(root: string, rel: unknown) {
  const parts = String(rel || "").split("/").map((s) => s.trim()).filter(Boolean);
  if (parts.some((p) => p === "." || p === "..")) throw new Error("bad path");
  return parts.length ? root + "/" + parts.join("/") : root;
}
function relOf(root: string, e: any) {
  const lower = String(e.path_lower || ""), disp = String(e.path_display || lower), rl = root.toLowerCase();
  if (!lower.startsWith(rl + "/")) return "";
  const n = lower.length - rl.length - 1;
  return disp.length === lower.length ? disp.slice(disp.length - n) : lower.slice(rl.length + 1);
}
const IMG = /\.(jpe?g|png|gif|webp|heic|heif|tiff?|bmp)$/i, VID = /\.(mp4|mov|m4v|webm)$/i;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const url = new URL(req.url), qs = url.searchParams;
    const binary = req.method === "GET" || qs.get("action") === "upload";
    const body: any = binary ? {} : await req.json().catch(() => ({}));
    const act = binary ? qs.get("action") : body.action;
    const who = await whoIs(req);
    if (!who) return J({ error: "sign in to function-system first." }, 401);
    const R = await roots();

    if (act === "status") {
      const l = await link();
      return J({ configured: !!(KEY && SITE), connected: !!l, account: l?.account || {}, by: l?.connected_by || "", since: l?.connected_at || null, roots: R, admin: who.admin });
    }
    if (!KEY || !SITE) return J({ error: "dropbox is not set up yet: DROPBOX_APP_KEY and SITE_URL are missing in supabase." }, 400);

    if (act === "start") {
      if (!who.admin) return J({ error: "only an admin can connect dropbox for the group." }, 403);
      const state = rand(24), verifier = rand(48);
      const challenge = b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
      await sb.from("dropbox_states").delete().lt("created_at", new Date(Date.now() - 3600000).toISOString());
      await sb.from("dropbox_states").insert({ state, person: who.person, verifier });
      const u = new URL("https://www.dropbox.com/oauth2/authorize");
      Object.entries({ client_id: KEY, response_type: "code", token_access_type: "offline", code_challenge: challenge, code_challenge_method: "S256", redirect_uri: REDIRECT, state }).forEach(([k, v]) => u.searchParams.set(k, v));
      return J({ url: u.toString() });
    }
    if (act === "callback") {
      if (!who.admin) return J({ error: "only an admin can connect dropbox for the group." }, 403);
      const { data: st } = await sb.from("dropbox_states").select("person,verifier,created_at").eq("state", String(body.state || "")).maybeSingle();
      if (!st || st.person !== who.person || Date.now() - Date.parse(st.created_at) > 15 * 60000) return J({ error: "this connection link is not valid any more. start again from settings." }, 400);
      await sb.from("dropbox_states").delete().eq("state", body.state);
      const r = await fetch("https://api.dropboxapi.com/oauth2/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code: String(body.code || ""), grant_type: "authorization_code", client_id: KEY, code_verifier: st.verifier, redirect_uri: REDIRECT }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.refresh_token) return J({ error: "dropbox did not give access (" + (j.error_description || j.error || r.status) + ")." }, 400);
      let account: any = {};
      try { const a = await api(j.access_token, "users/get_current_account", null); account = { name: a?.name?.display_name || "", email: a?.email || "" }; } catch (_) { /* no name */ }
      await sb.from("dropbox_link").upsert({ id: 1, refresh: j.refresh_token, access: j.access_token, expires_at: new Date(Date.now() + (j.expires_in || 14400) * 1000).toISOString(), account, connected_by: who.person, connected_at: new Date().toISOString() });
      // the two folders must be reachable with this account
      const miss: string[] = [];
      for (const [k, p] of Object.entries(R)) { try { await api(j.access_token, "files/get_metadata", { path: p }); } catch (_) { miss.push(k); } }
      return J({ ok: true, account, missing: miss });
    }
    if (act === "disconnect") {
      if (!who.admin) return J({ error: "only an admin can disconnect dropbox." }, 403);
      const l = await link();
      if (l) { try { const t = await token(); if (t) await fetch(API + "auth/token/revoke", { method: "POST", headers: { Authorization: "Bearer " + t } }); } catch (_) { /* gone already */ } await sb.from("dropbox_link").delete().eq("id", 1); }
      return J({ ok: true });
    }

    const tok = await token();
    if (!tok) return J({ error: "dropbox is not connected. an admin connects it in settings.", connected: false }, 400);
    const where = String((binary ? qs.get("where") : body.where) || "library");
    const root = R[where]; if (!root) return J({ error: "unknown folder" }, 400);

    if (act === "list") {
      const j = body.cursor ? await api(tok, "files/list_folder/continue", { cursor: String(body.cursor) }) : await api(tok, "files/list_folder", { path: full(root, body.path), limit: 300 });
      const entries = (j.entries || []).filter((e: any) => e[".tag"] === "folder" || e[".tag"] === "file").filter((e: any) => !/^(\.|~|\.ds_store$)/i.test(e.name) && !/\.idlk$/i.test(e.name)).map((e: any) => ({
        name: e.name, path: relOf(root, e), kind: e[".tag"] === "folder" ? "folder" : IMG.test(e.name) ? "image" : VID.test(e.name) ? "video" : "file", size: e.size || 0, modified: e.server_modified || e.client_modified || "",
      }));
      return J({ entries, cursor: j.has_more ? j.cursor : "" });
    }
    if (act === "thumbs") {
      const paths: string[] = (Array.isArray(body.paths) ? body.paths : []).slice(0, 25).map(String);
      if (!paths.length) return J({ thumbs: [] });
      const j = await api(tok, "files/get_thumbnail_batch", { entries: paths.map((p) => ({ path: full(root, p), format: "jpeg", size: "w256h256", mode: "fitone_bestfit" })) });
      const thumbs = (j.entries || []).map((e: any, i: number) => ({ path: paths[i], data: e[".tag"] === "success" && e.thumbnail ? "data:image/jpeg;base64," + e.thumbnail : "" }));
      return J({ thumbs });
    }
    if (act === "link") {
      const j = await api(tok, "files/get_temporary_link", { path: full(root, body.path) });
      return J({ link: j.link, name: j.metadata?.name || "" });
    }
    if (act === "upload_link") {
      if (where !== "export") return J({ error: "files go only into the export folder." }, 400);
      const j = await api(tok, "files/get_temporary_upload_link", { commit_info: { path: full(root, body.path), mode: "add", autorename: true, mute: false }, duration: 3600 });
      return J({ link: j.link });
    }
    // the same two things through this function, for browsers that cannot talk to dropbox directly
    if (act === "download") {
      const r = await fetch(CONTENT + "files/download", { method: "POST", headers: { Authorization: "Bearer " + tok, "Dropbox-API-Arg": JSON.stringify({ path: full(root, qs.get("path")) }).replace(/[\u007f-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")) } });
      if (!r.ok) return J({ error: "dropbox: " + (await r.text()).slice(0, 200) }, 400);
      return new Response(r.body, { headers: { ...CORS, "Content-Type": r.headers.get("content-type") || "application/octet-stream" } });
    }
    if (act === "upload") {
      if (where !== "export") return J({ error: "files go only into the export folder." }, 400);
      const data = await req.arrayBuffer();
      const arg = JSON.stringify({ path: full(root, qs.get("path")), mode: "add", autorename: true, mute: false }).replace(/[\u007f-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
      const r = await fetch(CONTENT + "files/upload", { method: "POST", headers: { Authorization: "Bearer " + tok, "Dropbox-API-Arg": arg, "Content-Type": "application/octet-stream" }, body: data });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return J({ error: "dropbox: " + (j.error_summary || r.status) }, 400);
      return J({ ok: true, name: j.name, path: j.path_display });
    }
    return J({ error: "unknown action" }, 400);
  } catch (e) {
    return J({ error: String((e as Error).message || e) }, 500);
  }
});
