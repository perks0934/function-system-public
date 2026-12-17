// gcal: connects one person's Google Calendar to function-system.
// it reads their calendar (so work blocks avoid calls) and writes their work blocks, to-dos and reminders into it.
// the refresh token stays in table gcal_tokens, readable only by this function (service role).
// secrets: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, SITE_URL (the address of the site), TIME_ZONE (default Europe/Rome).
import { createClient } from "jsr:@supabase/supabase-js@2";

const TZ = Deno.env.get("TIME_ZONE") || "Europe/Rome";
const SITE = (Deno.env.get("SITE_URL") || "").replace(/\/+$/, "");
const REDIRECT = SITE + "/gcal.html";
const SCOPES = "openid email https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.freebusy";
const CID = Deno.env.get("GOOGLE_CLIENT_ID") || "";
const CSECRET = Deno.env.get("GOOGLE_CLIENT_SECRET") || "";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const J = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const API = "https://www.googleapis.com/calendar/v3";

async function whoIs(req: Request) {
  const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!jwt) return null;
  const { data } = await sb.auth.getUser(jwt);
  const email = String(data?.user?.email || "").toLowerCase();
  if (!email) return null;
  const { data: m } = await sb.from("members").select("person").eq("email", email).maybeSingle();
  return m?.person ? String(m.person) : null;
}
async function accessToken(person: string) {
  const { data: t } = await sb.from("gcal_tokens").select("refresh,email").eq("person", person).maybeSingle();
  if (!t) return null;
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: CID, client_secret: CSECRET, refresh_token: t.refresh, grant_type: "refresh_token" }) });
  const j = await r.json();
  if (!r.ok || !j.access_token) throw new Error("google refused the connection (" + (j.error || r.status) + "). connect the calendar again in settings.");
  return j.access_token as string;
}
const g = async (tok: string, path: string, init: RequestInit = {}) => {
  const r = await fetch(API + path, { ...init, headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json", ...(init.headers || {}) } });
  if (r.status === 204) return {};
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("google calendar: " + (j?.error?.message || r.status));
  return j;
};
// a wall-clock time in TZ to an RFC3339 instant
function inst(date: string, time: string) {
  const [h, m] = (time || "09:00").split(":").map(Number);
  const guess = new Date(Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10), h, m));
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(guess).map((x) => [x.type, x.value]));
  const off = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - guess.getTime();
  return new Date(guess.getTime() - off).toISOString();
}
// an instant back to a date and HH:MM in TZ
function local(iso: string) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return { date: p.year + "-" + p.month + "-" + p.day, time: p.hour + ":" + p.minute };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const body = await req.json().catch(() => ({}));
    const person = await whoIs(req);
    if (!person) return J({ error: "sign in to function-system first." }, 401);
    const configured = !!(CID && CSECRET && SITE);
    const act = body.action;

    if (act === "status") {
      const { data: t } = await sb.from("gcal_tokens").select("email,connected_at").eq("person", person).maybeSingle();
      return J({ configured, connected: !!t, email: t?.email || "", since: t?.connected_at || null });
    }
    if (!configured) return J({ error: "google calendar is not set up yet: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and SITE_URL are missing in supabase." }, 400);

    if (act === "start") {
      const state = crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "");
      await sb.from("gcal_states").insert({ state, person });
      const u = new URL("https://accounts.google.com/o/oauth2/v2/auth");
      Object.entries({ client_id: CID, redirect_uri: REDIRECT, response_type: "code", scope: SCOPES, access_type: "offline", prompt: "consent", include_granted_scopes: "true", state }).forEach(([k, v]) => u.searchParams.set(k, v));
      return J({ url: u.toString() });
    }
    if (act === "callback") {
      const { data: st } = await sb.from("gcal_states").select("person,created_at").eq("state", String(body.state || "")).maybeSingle();
      if (!st || st.person !== person || Date.now() - Date.parse(st.created_at) > 15 * 60000) return J({ error: "this connection link is not valid any more. start again from settings." }, 400);
      await sb.from("gcal_states").delete().eq("state", body.state);
      const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code: String(body.code || ""), client_id: CID, client_secret: CSECRET, redirect_uri: REDIRECT, grant_type: "authorization_code" }) });
      const j = await r.json();
      if (!r.ok || !j.refresh_token) return J({ error: "google did not give access (" + (j.error_description || j.error || r.status) + ")." }, 400);
      let email = "";
      try { if (j.id_token) email = JSON.parse(atob(j.id_token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).email || ""; } catch (_) { /* no email */ }
      await sb.from("gcal_tokens").upsert({ person, refresh: j.refresh_token, email, connected_at: new Date().toISOString() });
      return J({ ok: true, email });
    }
    if (act === "disconnect") {
      const { data: t } = await sb.from("gcal_tokens").select("refresh").eq("person", person).maybeSingle();
      if (t) { await fetch("https://oauth2.googleapis.com/revoke?token=" + encodeURIComponent(t.refresh), { method: "POST" }).catch(() => {}); await sb.from("gcal_tokens").delete().eq("person", person); }
      return J({ ok: true });
    }

    const tok = await accessToken(person);
    if (!tok) return J({ error: "google calendar is not connected.", connected: false }, 400);
    const from = String(body.from || ""), to = String(body.to || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) return J({ error: "bad range" }, 400);
    const tMin = inst(from, "00:00"), tMax = inst(to, "23:59");

    if (act === "busy") {
      // what is already in the calendar: calls, appointments. our own events are left out.
      const out: unknown[] = []; let page = "";
      do {
        const q = new URLSearchParams({ timeMin: tMin, timeMax: tMax, singleEvents: "true", orderBy: "startTime", maxResults: "250" }); if (page) q.set("pageToken", page);
        const j: any = await g(tok, "/calendars/primary/events?" + q);
        for (const e of j.items || []) {
          if (e.status === "cancelled" || e.transparency === "transparent" || e.extendedProperties?.private?.fs) continue;
          if ((e.attendees || []).some((a: any) => a.self && a.responseStatus === "declined")) continue;
          if (e.start?.date) { out.push({ date: e.start.date, end: e.end?.date, allDay: true, title: e.summary || "busy" }); continue; }
          const s = local(e.start.dateTime), f = local(e.end.dateTime);
          out.push({ date: s.date, start: s.time, endDate: f.date, end: f.time, title: e.summary || "busy", link: e.hangoutLink || "" });
        }
        page = j.nextPageToken || "";
      } while (page);
      return J({ busy: out });
    }

    if (act === "sync") {
      // write this person's blocks, to-dos and reminders of the range into the calendar, update changed ones, remove the ones that are gone
      const [{ data: rows }, { data: pj }, { data: tks }, { data: per }] = await Promise.all([sb.from("blocks").select("id,data").eq("owner", person), sb.from("projects").select("id,data"), sb.from("tasks").select("id,data"), sb.from("personal").select("id,data").eq("owner", person)]);
      const pname: Record<string, string> = {}; (pj || []).forEach((p: any) => (pname[p.id] = p.data?.name || ""));
      const want = new Map<string, any>();
      for (const r of rows || []) { const d: any = r.data || {}; if (!d.date || d.date < from || d.date > to || d.state === "skipped") continue; want.set(r.id, d); }
      // to-dos of the day (all-day, not busy) and reminders (at their time, with a notification)
      const extra = new Map<string, any>();
      const modeOf = (d: any) => d.mode || (+d.est > 0 ? "hours" : "todo");
      const add = (key: string, d: any, done: boolean) => {
        if (!d?.due || d.due < from || d.due > to) return;
        const m = modeOf(d);
        if (m === "todo") extra.set("t:" + key, { summary: (done ? "✓ " : "☐ ") + d.name, description: "to-do in function-system\n" + SITE + "/#week", start: { date: d.due }, end: { date: new Date(Date.parse(d.due + "T12:00:00Z") + 86400000).toISOString().slice(0, 10) }, transparency: "transparent", colorId: done ? "8" : undefined, reminders: { useDefault: false, overrides: [] }, extendedProperties: { private: { fs: "1", fsid: "t:" + key } } });
        else if (m === "reminder" && d.time) extra.set("r:" + key, { summary: (done ? "✓ " : "") + d.name, description: "reminder from function-system\n" + SITE + "/#week", start: { dateTime: inst(d.due, d.time), timeZone: TZ }, end: { dateTime: new Date(Date.parse(inst(d.due, d.time)) + 15 * 60000).toISOString(), timeZone: TZ }, transparency: "transparent", colorId: done ? "8" : "5", reminders: { useDefault: false, overrides: [{ method: "popup", minutes: 0 }] }, extendedProperties: { private: { fs: "1", fsid: "r:" + key } } });
      };
      for (const t of tks || []) { const d: any = t.data || {}; if (d.owner === person || (d.with || []).includes(person)) add("task:" + t.id, d, d.status === "done"); }
      for (const x of per || []) add("personal:" + x.id, x.data || {}, !!(x.data as any)?.done);
      const have = new Map<string, any>(); let page = "";
      do {
        const q = new URLSearchParams({ timeMin: tMin, timeMax: tMax, singleEvents: "true", maxResults: "250", privateExtendedProperty: "fs=1" }); if (page) q.set("pageToken", page);
        const j: any = await g(tok, "/calendars/primary/events?" + q);
        for (const e of j.items || []) if (e.status !== "cancelled" && e.extendedProperties?.private?.fsid) have.set(e.extendedProperties.private.fsid, e);
        page = j.nextPageToken || "";
      } while (page);
      let made = 0, moved = 0, gone = 0;
      for (const [id, d] of want) {
        const title = (d.state === "done" ? "✓ " : "") + (d.name || "work") + (d.project && pname[d.project] && pname[d.project] !== d.name ? " · " + pname[d.project] : "");
        const ev = { summary: title, description: "work block from function-system\n" + SITE + "/#week", start: { dateTime: inst(d.date, d.start), timeZone: TZ }, end: { dateTime: inst(d.date, d.end), timeZone: TZ }, colorId: d.state === "done" ? "8" : "9", transparency: "opaque", reminders: { useDefault: false, overrides: [] }, extendedProperties: { private: { fs: "1", fsid: id } } };
        const cur = have.get(id); have.delete(id);
        if (!cur) { await g(tok, "/calendars/primary/events", { method: "POST", body: JSON.stringify(ev) }); made++; }
        else if (cur.summary !== ev.summary || Date.parse(cur.start?.dateTime) !== Date.parse(ev.start.dateTime) || Date.parse(cur.end?.dateTime) !== Date.parse(ev.end.dateTime) || cur.colorId !== ev.colorId) { await g(tok, "/calendars/primary/events/" + cur.id, { method: "PATCH", body: JSON.stringify(ev) }); moved++; }
      }
      for (const [id, ev] of extra) {
        const cur = have.get(id); have.delete(id);
        const same = cur && cur.summary === ev.summary && (ev.start.date ? cur.start?.date === ev.start.date : Date.parse(cur.start?.dateTime) === Date.parse(ev.start.dateTime));
        if (!cur) { await g(tok, "/calendars/primary/events", { method: "POST", body: JSON.stringify(ev) }); made++; }
        else if (!same) { await g(tok, "/calendars/primary/events/" + cur.id, { method: "PUT", body: JSON.stringify(ev) }); moved++; }
      }
      for (const [, e] of have) { await g(tok, "/calendars/primary/events/" + e.id, { method: "DELETE" }); gone++; }
      return J({ ok: true, made, moved, gone });
    }
    return J({ error: "unknown action" }, 400);
  } catch (e) {
    return J({ error: String((e as Error).message || e) }, 500);
  }
});
