// desk (the function behind ax(be): the pieces of websites, read and written from function-system. each site is a github repository whose content is files;
// the fields of each section come from the site's own cms config (Decap's config.yml, or Pages CMS's .pages.yml), so the editors stay one thing.
// the sites are in the secret DESK_SITES, a JSON list of {key, label, repo, branch, url, kind: "decap" | "pages", config}; the first is the default.
// GH_TOKEN (fine-grained, contents read and write on the repositories) stays in supabase secrets. commits carry the member's name. every push deploys the site by itself.
import { createClient } from "jsr:@supabase/supabase-js@2";
import { parse as yparse, stringify as ystringify } from "jsr:@std/yaml@1";

type Site = { key: string; label: string; repo: string; branch: string; url: string; kind: "decap" | "pages"; config: string };
const SITES: Record<string, Site> = Object.fromEntries((JSON.parse(Deno.env.get("DESK_SITES") || "[]") as Site[]).map((s) => [s.key, s]));
const FIRST = Object.keys(SITES)[0] || "";
// an empty branch means the repository's default branch, asked once and kept while the function is warm
const BRANCHES: Record<string, string> = {};
const GH = "https://api.github.com";
const TOKEN = Deno.env.get("GH_TOKEN") || "";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-key", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const J = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });

async function whoIs(req: Request) {
  const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!jwt) return null;
  const { data } = await sb.auth.getUser(jwt);
  const email = String(data?.user?.email || "").toLowerCase();
  if (!email) return null;
  const { data: m } = await sb.from("members").select("person").eq("email", email).maybeSingle();
  return m?.person ? { person: String(m.person), email } : null;
}
async function cronOk(req: Request) {
  const k = req.headers.get("x-cron-key") || "";
  if (!k) return false;
  const { data } = await sb.from("ig_meta").select("v").eq("k", "cron_key").maybeSingle();
  return !!data && data.v === k;
}
async function gh(path: string, init: RequestInit = {}) {
  const r = await fetch(GH + path, { ...init, headers: { Authorization: "Bearer " + TOKEN, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "function-system-axbe", ...(init.body ? { "Content-Type": "application/json" } : {}), ...(init.headers || {}) } });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok) { const e: any = new Error("github: " + (j.message || r.status)); e.status = r.status; throw e; }
  return j;
}
const enc = (p: string) => p.split("/").map(encodeURIComponent).join("/");
const b64dec = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(String(s || "").replace(/\n/g, "")), (c) => c.charCodeAt(0)));
const b64enc = (s: string) => { const u = new TextEncoder().encode(s); let b = ""; for (let i = 0; i < u.length; i += 0x8000) b += String.fromCharCode.apply(null, Array.from(u.subarray(i, i + 0x8000))); return btoa(b); };
async function readFile(site: Site, path: string) {
  const f: any = await gh(`/repos/${site.repo}/contents/${enc(path)}?ref=${site.branch}`);
  return { sha: String(f.sha), text: b64dec(f.content), size: Number(f.size || 0) };
}
async function writeFile(site: Site, path: string, text: string, message: string, sha: string | undefined, who: { name: string; email: string }, raw64?: string) {
  const payload: any = { message, content: raw64 ?? b64enc(text), branch: site.branch, committer: who, author: who };
  if (sha) payload.sha = sha;
  const r: any = await gh(`/repos/${site.repo}/contents/${enc(path)}`, { method: "PUT", body: JSON.stringify(payload) });
  return { sha: String(r.content?.sha || ""), commit: String(r.commit?.sha || "") };
}

/* ---------- front matter (decap sites) ---------- */
function split(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: {}, body: raw };
  let fm: any = {};
  try { fm = yparse(m[1]) || {}; } catch (_) { fm = { _yaml_error: true }; }
  return { fm: plain(fm), body: raw.slice(m[0].length).replace(/^\r?\n/, "") };
}
function plain(v: any): any {
  if (v instanceof Date) return isNaN(v.getTime()) ? "" : v.toISOString();
  if (Array.isArray(v)) return v.map(plain);
  if (v && typeof v === "object") { const o: any = {}; for (const k of Object.keys(v)) o[k] = plain(v[k]); return o; }
  return v;
}
function join(fm: any, body: string) {
  let y = ystringify(fm || {}, { lineWidth: 100000 }).replace(/\n$/, "");
  y = y.replace(/^(\s*[\w-]+:\s*)'(\d{4}-\d{2}-\d{2}T[0-9:.]+Z)'$/gm, "$1$2");
  return "---\n" + y + "\n---\n\n" + String(body || "").replace(/^\s+/, "").replace(/\s+$/, "") + "\n";
}

/* ---------- the config of a site, in one shape ---------- */
type Coll = { name: string; label: string; label_singular: string; folder: string; files: any[]; create: boolean; preview_path: string; fields: any[]; summary: string; kind: "md" | "jsonlist"; file?: string; listField?: string; idField?: string };
function pagesField(f: any): any {
  // a Pages CMS field in Decap's terms, which the editor speaks
  const t = String(f.type || "string");
  const o: any = { name: f.name, label: f.label || f.name, required: !!f.required, hint: f.description || "" };
  if (t === "select") { o.widget = "select"; o.options = (f.options?.values || []).map((v: any) => (typeof v === "string" ? { label: v, value: v } : { label: v.label ?? v.value, value: v.value })); }
  else if (t === "image") { o.widget = f.options?.multiple ? "imagelist" : "image"; }
  else if (t === "boolean") o.widget = "boolean";
  else if (t === "number") o.widget = "number";
  else if (t === "date" || t === "datetime") o.widget = "datetime";
  else if (t === "text" || t === "rich-text" || t === "code") o.widget = "text";
  else if (t === "object" && f.list) { o.widget = "list"; o.fields = (f.fields || []).map(pagesField); }
  else if (t === "object") { o.widget = "text"; o.json = true; }
  else o.widget = "string";
  if (f.list && t !== "object") { o.widget = "list"; o.field = { name: f.name, widget: o.widget === "list" ? "string" : o.widget }; }
  return o;
}
async function config(site: Site) {
  const { text } = await readFile(site, site.config);
  const c: any = yparse(text) || {};
  if (site.kind === "decap") {
    const collections: Coll[] = (c.collections || []).map((k: any) => ({
      name: k.name, label: k.label || k.name, label_singular: k.label_singular || k.label || k.name, folder: k.folder || "", files: (k.files || []).map((f: any) => ({ name: f.name, label: f.label, file: f.file, fields: f.fields || [] })),
      create: !!k.create, preview_path: k.preview_path || "", fields: k.fields || [], summary: k.summary || "", kind: "md",
    }));
    return { site: site.key, label: site.label, url: site.url, admin: site.url + "/admin/", collections, media_folder: c.media_folder || "public/images", public_folder: c.public_folder || "/images", site_url: c.site_url || site.url };
  }
  // pages cms: a "file" entry whose first field is a list of objects is a catalogue (the books); its items are the entries
  const collections: Coll[] = [];
  for (const k of c.content || []) {
    if (k.type === "file" && k.format === "json") {
      const lf = (k.fields || []).find((f: any) => f.type === "object" && f.list);
      if (!lf) continue;
      const fields = (lf.fields || []).map(pagesField);
      const idField = fields.find((f: any) => /^(cat|id|slug|key)$/.test(f.name))?.name || fields[0]?.name || "title";
      collections.push({ name: k.name, label: k.label || k.name, label_singular: String(lf.label || lf.name).replace(/s$/, ""), folder: "", files: [], create: true, preview_path: "", fields, summary: lf.list?.summary || "", kind: "jsonlist", file: k.path, listField: lf.name, idField });
    }
  }
  return { site: site.key, label: site.label, url: site.url, admin: "https://app.pagescms.org/", collections, media_folder: c.media?.input || "images", public_folder: c.media?.output || "/images", site_url: site.url };
}
async function siteOf(key: string): Promise<Site> {
  const s = SITES[key] || SITES[FIRST];
  if (s.branch) return s;
  if (!BRANCHES[s.repo]) { const r: any = await gh(`/repos/${s.repo}`); BRANCHES[s.repo] = String(r.default_branch || "main"); }
  return { ...s, branch: BRANCHES[s.repo] };
}
const sitesList = () => Object.values(SITES).map((s) => ({ key: s.key, label: s.label, url: s.url }));

/* ---------- entries ---------- */
async function list(site: Site) {
  const cfg = await config(site);
  const out: any[] = [];
  const mdColls = cfg.collections.filter((k) => k.kind === "md");
  if (mdColls.length) {
    const tree: any = await gh(`/repos/${site.repo}/git/trees/${site.branch}?recursive=1`);
    const wanted: { coll: string; path: string }[] = [];
    for (const k of mdColls) {
      if (k.folder) for (const t of tree.tree || []) if (t.type === "blob" && t.path.startsWith(k.folder + "/") && /\.md$/i.test(t.path)) wanted.push({ coll: k.name, path: t.path });
      for (const f of k.files || []) if ((tree.tree || []).some((t: any) => t.path === f.file)) wanted.push({ coll: k.name, path: f.file });
    }
    for (let i = 0; i < wanted.length; i += 8) {
      const got = await Promise.all(wanted.slice(i, i + 8).map(async (w) => {
        try {
          const { sha, text, size } = await readFile(site, w.path);
          const { fm, body } = split(text);
          return { coll: w.coll, path: w.path, slug: w.path.split("/").pop()!.replace(/\.md$/i, ""), sha, size, fm, excerpt: body.replace(/[#*_>`\[\]!()]/g, "").replace(/\s+/g, " ").trim().slice(0, 160), words: body.split(/\s+/).filter(Boolean).length };
        } catch (e: any) { return { coll: w.coll, path: w.path, slug: w.path.split("/").pop()!.replace(/\.md$/i, ""), error: String(e.message || e) }; }
      }));
      out.push(...got);
    }
  }
  for (const k of cfg.collections.filter((k) => k.kind === "jsonlist")) {
    try {
      const { sha, text } = await readFile(site, k.file!);
      const items: any[] = (JSON.parse(text) || {})[k.listField!] || [];
      items.forEach((it, i) => out.push({ coll: k.name, path: k.file + "#" + String(it[k.idField!] ?? i), slug: String(it[k.idField!] ?? i), sha, index: i, fm: it, excerpt: String(it.desc || it.description || "").slice(0, 160), words: 0 }));
    } catch (e: any) { out.push({ coll: k.name, path: k.file, slug: k.file, error: String(e.message || e) }); }
  }
  return { head: "", entries: out, config: cfg, sites: sitesList() };
}
// one item of a json catalogue: the file is read fresh, the item replaced (by its id) or added at the top, the file written back with the same indent
async function saveItem(site: Site, k: Coll, key: string, item: any, who: { name: string; email: string }, remove = false) {
  const { sha, text } = await readFile(site, k.file!);
  const doc = JSON.parse(text) || {}, items: any[] = doc[k.listField!] || [];
  const id = String(item?.[k.idField!] ?? "").trim();
  if (!remove && !id) throw new Error(k.idField + " first");
  const at = items.findIndex((x, i) => String(x[k.idField!] ?? i) === key);
  if (remove) { if (at < 0) throw new Error("not in the file any more"); items.splice(at, 1); }
  else if (at < 0) { if (items.some((x) => String(x[k.idField!] ?? "") === id)) throw new Error("a " + k.label_singular.toLowerCase() + " with this " + k.idField + " exists already"); items.unshift(item); }
  else { if (id !== key && items.some((x, i) => i !== at && String(x[k.idField!] ?? "") === id)) throw new Error("a " + k.label_singular.toLowerCase() + " with this " + k.idField + " exists already"); items[at] = item; }
  doc[k.listField!] = items;
  const indent = (text.match(/\n( +)"/) || [0, "  "])[1].length;
  const r = await writeFile(site, k.file!, JSON.stringify(doc, null, indent) + "\n", (remove ? "ax(be: remove " : at < 0 ? "ax(be: new " : "ax(be: ") + (item?.title || id || key), sha, who);
  return { sha: r.sha, commit: r.commit, path: k.file + "#" + (remove ? key : id) };
}

/* ---------- the scheduled pieces: calendar items of bestand with entry, auto, state queued ---------- */
function nowRome() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { date: p.year + "-" + p.month + "-" + p.day, time: p.hour + ":" + p.minute };
}
async function tick() {
  const n = nowRome();
  const { data: rows } = await sb.from("xn_plan").select("id,data").eq("data->>state", "queued").eq("data->>auto", "true");
  const due = (rows || []).filter((r: any) => { const d = r.data || {}; return d.entry && d.auto && d.state === "queued" && d.date && (d.date < n.date || (d.date === n.date && (d.time || "00:00") <= n.time)); });
  const out: Record<string, string> = {};
  for (const r of due as any[]) {
    const d = r.data, patch: any = {}, site = await siteOf(d.site || FIRST);
    try {
      let who = { name: "function-system", email: Deno.env.get("DESK_AUTHOR_EMAIL") || "function-system@users.noreply.github.com" };
      if (d.by) { const { data: m } = await sb.from("members").select("email,person").eq("person", d.by).maybeSingle(); if (m) who = { name: String(m.person), email: String(m.email) }; }
      const { sha, text } = await readFile(site, d.entry);
      const { fm, body } = split(text);
      if (fm.draft !== false) {
        fm.draft = false;
        if (!fm.pub_date) fm.pub_date = new Date().toISOString();
        await writeFile(site, d.entry, join(fm, body), "ax(be: publish " + (fm.title || d.entry.split("/").pop()) + " (scheduled)", sha, who);
      }
      patch.state = "done"; patch.doneAt = new Date().toISOString(); patch.status = "published";
    } catch (e: any) {
      patch.state = "error"; patch.error = String(e.message || e).slice(0, 300);
    }
    await sb.from("xn_plan").update({ data: { ...d, ...patch } }).eq("id", r.id);
    out[r.id] = patch.state;
  }
  return out;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const body = await req.json().catch(() => ({}));
    const act = body.action;
    if (act === "tick") {
      if (!(await cronOk(req))) return J({ error: "no" }, 401);
      if (!TOKEN) return J({ ok: true, items: 0, paused: true });
      const done = await tick();
      return J({ ok: true, items: Object.keys(done).length, done });
    }
    const me = await whoIs(req);
    if (!me) return J({ error: "sign in to function-system first." }, 401);
    const key = String(body.site || FIRST);
    if (act === "status") { const s: any = SITES[key] || SITES[FIRST] || {}; return J({ configured: !!(TOKEN && FIRST), sites: sitesList(), site: s.key, repo: s.repo, url: s.url }); }
    if (!TOKEN) return J({ error: "ax(be is not set up yet: GH_TOKEN is missing in supabase." }, 400);
    const site = await siteOf(key);
    if (act === "config") return J(await config(site));
    if (act === "list") return J(await list(site));
    const who = { name: me.person, email: me.email };
    if (act === "get") {
      const path = String(body.path || "");
      if (path.includes("#")) {
        const cfg = await config(site), k = cfg.collections.find((c) => c.kind === "jsonlist" && path.startsWith(c.file + "#"));
        if (!k) return J({ error: "bad path" }, 400);
        const { sha, text } = await readFile(site, k.file!);
        const key = path.split("#")[1], items: any[] = (JSON.parse(text) || {})[k.listField!] || [];
        const it = items.find((x, i) => String(x[k.idField!] ?? i) === key);
        if (!it) return J({ error: "not in the file any more" }, 404);
        return J({ path, sha, fm: it, body: "" });
      }
      if (!/^[\w./-]+\.md$/.test(path) || /\.\./.test(path)) return J({ error: "bad path" }, 400);
      const { sha, text } = await readFile(site, path);
      const { fm, body: b } = split(text);
      return J({ path, sha, fm, body: b });
    }
    if (act === "save") {
      const path = String(body.path || "");
      if (body.coll) {
        const cfg = await config(site), k = cfg.collections.find((c) => c.name === body.coll);
        if (k && k.kind === "jsonlist") {
          try { return J({ ok: true, ...(await saveItem(site, k, String(body.key || path.split("#")[1] || ""), body.fm || {}, who)) }); }
          catch (e: any) { return J({ error: e.message }, 409); }
        }
      }
      if (!/^[\w./-]+\.md$/.test(path) || /\.\./.test(path)) return J({ error: "bad path" }, 400);
      try {
        const r = await writeFile(site, path, join(body.fm || {}, String(body.body || "")), String(body.message || ("ax(be: " + (body.fm?.title || path.split("/").pop()))), body.sha ? String(body.sha) : undefined, who);
        return J({ ok: true, sha: r.sha, commit: r.commit, path });
      } catch (e: any) {
        if (e.status === 409 || e.status === 422) return J({ error: body.sha ? "the file changed on github since you opened it: reload it and paste your changes again" : "a piece with this name exists already: change the title" }, 409);
        throw e;
      }
    }
    if (act === "delete") {
      const path = String(body.path || "");
      if (body.coll && path.includes("#")) {
        const cfg = await config(site), k = cfg.collections.find((c) => c.name === body.coll && c.kind === "jsonlist");
        if (!k) return J({ error: "bad path" }, 400);
        try { return J({ ok: true, ...(await saveItem(site, k, path.split("#")[1], null, who, true)) }); } catch (e: any) { return J({ error: e.message }, 409); }
      }
      if (!/^[\w./-]+\.md$/.test(path) || !body.sha) return J({ error: "bad path" }, 400);
      await gh(`/repos/${site.repo}/contents/${enc(path)}`, { method: "DELETE", body: JSON.stringify({ message: "ax(be: remove " + path.split("/").pop(), sha: String(body.sha), branch: site.branch, committer: who, author: who }) });
      return J({ ok: true });
    }
    if (act === "upload") {
      const cfg = await config(site);
      let name = String(body.name || "image").toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "image";
      const b64 = String(body.b64 || "");
      if (!b64 || b64.length > 16 * 1024 * 1024) return J({ error: "no file, or over 12 MB" }, 400);
      let path = cfg.media_folder + "/" + name, tries = 0;
      while (tries < 20) {
        try { await gh(`/repos/${site.repo}/contents/${enc(path)}?ref=${site.branch}`); const m = name.match(/^(.*?)(\.[a-z0-9]+)?$/)!; name = m[1] + "-" + (++tries + 1) + (m[2] || ""); path = cfg.media_folder + "/" + name; }
        catch (e: any) { if (e.status === 404) break; throw e; }
      }
      const r = await writeFile(site, path, "", "ax(be: image " + name, undefined, who, b64);
      return J({ ok: true, path: cfg.public_folder.replace(/\/$/, "") + "/" + name, sha: r.sha });
    }
    if (act === "runs") {
      // the token may not read actions (or the site has none): no line in the bar, and no error in the logs every time ax(be opens
      const r: any = await gh(`/repos/${site.repo}/actions/runs?per_page=5&branch=${site.branch}`).catch((e: any) => { if (e.status === 403 || e.status === 404) return { workflow_runs: [] }; throw e; });
      return J({ runs: (r.workflow_runs || []).map((x: any) => ({ id: x.id, status: x.status, conclusion: x.conclusion, at: x.created_at, done: x.updated_at, sha: x.head_sha, message: (x.head_commit?.message || "").split("\n")[0] })) });
    }
    return J({ error: "unknown action" }, 400);
  } catch (e) {
    return J({ error: String((e as Error).message || e) }, 500);
  }
});
