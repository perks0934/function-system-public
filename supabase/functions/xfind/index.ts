// xfind: search GifCities (GeoCities gifs), free clipart, openly licensed web images (Openverse, Wikimedia Commons),
// Are.na and the sound buttons of myinstants for x-nihil, proxy image and sound bytes so the browser can draw them on a
// canvas or mix them into a video, pass a public audio or video file through for the GG–L samplers (media), and read the
// title, description and picture of a web page for the docs section (unfurl).
// secrets: SITE_URL and CONTACT_EMAIL (they go in the user agent the other sites see), ARENA_TOKEN (optional).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const WHO = [Deno.env.get("SITE_URL") || "", Deno.env.get("CONTACT_EMAIL") || ""].filter(Boolean).join("; ");
const UA = { "User-Agent": "function-system-xnihil/1.0" + (WHO ? " (" + WHO + ")" : "") };
// addresses inside private networks are never fetched
const PRIVATE = /^(localhost|0\.|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?|\[?f[cd][0-9a-f]{2}:|metadata\.)/i;

async function gifcities(q: string, page: number) {
  const url = `https://gifcities.org/search?q=${encodeURIComponent(q)}&offset=${page * 60}&page_size=60`;
  const r = await fetch(url, { headers: UA });
  const html = await r.text();
  const seen = new Set<string>(); const out: { url: string; src: string }[] = [];
  for (const m of html.matchAll(/https:\/\/blob\.gifcities\.org\/gifcities\/[A-Z0-9]+\.gif/g)) {
    if (!seen.has(m[0])) { seen.add(m[0]); out.push({ url: m[0], src: "gifcities" }); }
  }
  return out.slice(0, 60);
}

async function commons(q: string, extra: string, n: number) {
  const out: { url: string; full: string; src: string; title?: string; license?: string }[] = [];
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=${n}&gsrsearch=${encodeURIComponent(q + extra)}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=600`;
  const r = await fetch(api, { headers: UA, signal: AbortSignal.timeout(8000) });
  const d = await r.json();
  for (const p of Object.values(d?.query?.pages || {}) as any[]) {
    const ii = p.imageinfo?.[0]; if (!ii) continue;
    if (!/image\/(png|gif|jpeg|svg|webp)/.test(ii.mime || "")) continue;
    out.push({ url: ii.thumburl || ii.url, full: ii.thumburl && /svg/.test(ii.mime) ? ii.thumburl : ii.url, src: "wikimedia", title: String(p.title || "").replace(/^File:/, "").replace(/\.[a-z]+$/i, ""), license: ii.extmetadata?.LicenseShortName?.value || "" });
  }
  return out;
}

async function clipart(q: string) {
  const out: { url: string; src: string; title?: string }[] = [];
  try {
    const r = await fetch(`https://openclipart.org/search/json/?query=${encodeURIComponent(q)}&amount=40`, { headers: UA, signal: AbortSignal.timeout(6000) });
    if (r.ok) {
      const d = await r.json();
      for (const p of d.payload || []) { const u = p.svg?.png_thumb || p.svg?.url; if (u) out.push({ url: u, src: "openclipart", title: p.title }); }
    }
  } catch (_) { /* fall back below */ }
  if (out.length < 10) out.push(...(await commons(q, " clip art filetype:bitmap|drawing", 40)));
  return out.slice(0, 48);
}

// openly licensed photos and pictures from the web: openverse (flickr, museums, wikimedia...) and wikimedia commons
async function web(q: string, page: number) {
  const out: any[] = [];
  try {
    const r = await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=40&page=${page + 1}&mature=false`, { headers: { ...UA, Accept: "application/json" }, signal: AbortSignal.timeout(9000) });
    if (r.ok) {
      const d = await r.json();
      for (const x of d.results || []) if (x.url) out.push({ url: x.thumbnail || x.url, full: x.url, src: x.source || "openverse", title: x.title || "", license: (x.license || "").toUpperCase() + (x.license_version ? " " + x.license_version : ""), page: x.foreign_landing_url || "", creator: x.creator || "" });
    }
  } catch (_) { /* commons below */ }
  try { out.push(...(await commons(q, "", out.length > 20 ? 20 : 40))); } catch (_) { /* nothing more */ }
  return out.slice(0, 64);
}

// sound buttons from myinstants, through its public api: a few pages at a time
const MI = /^https:\/\/www\.myinstants\.com\/media\/sounds\/[^?#]+\.(mp3|wav|ogg|m4a)$/i;
async function sounds(q: string, page: number) {
  const out: { url: string; title: string; src: string; page: string }[] = [];
  let more = false;
  for (let i = 0; i < 3; i++) {
    const p = page * 3 + i + 1;
    const r = await fetch(`https://www.myinstants.com/api/v1/instants/?name=${encodeURIComponent(q)}&page=${p}`, { headers: { ...UA, Accept: "application/json" }, signal: AbortSignal.timeout(9000) });
    if (!r.ok) { if (i === 0) throw new Error("myinstants answered " + r.status); break; }
    const d = await r.json();
    for (const x of d.results || []) {
      const u = String(x.sound || "");
      if (MI.test(u)) out.push({ url: u, title: String(x.name || "").slice(0, 120), src: "myinstants", page: x.slug ? `https://www.myinstants.com/en/instant/${x.slug}/` : "" });
    }
    more = !!d.next; if (!more) break;
  }
  return { results: out, more };
}

// are.na: image blocks from a search, or the images of one channel when the query is a channel address or user/channel
function arenaBlock(b: any) {
  const im = b?.image; if (!im) return null;
  const url = im.display?.url || im.thumb?.url || im.original?.url; if (!url) return null;
  return { url, full: im.original?.url || im.large?.url || url, src: "are.na", title: b.title || b.generated_title || "", page: b.id ? `https://www.are.na/block/${b.id}` : "", creator: b.user?.full_name || "" };
}
async function arena(q: string, page: number) {
  const m = q.match(/are\.na\/([^/\s]+)\/([^/?#\s]+)/i) || q.match(/^([a-z0-9-]+)\/([a-z0-9-]+)$/i);
  const H = { headers: { ...UA, Accept: "application/json" }, signal: AbortSignal.timeout(9000) };
  if (m && m[2] !== "block") {
    const r = await fetch(`https://api.are.na/v2/channels/${encodeURIComponent(m[2])}/contents?per=60&page=${page + 1}&direction=desc`, H);
    if (!r.ok) throw new Error("are.na answered " + r.status + " for that channel");
    const d = await r.json();
    return { results: (d.contents || []).map(arenaBlock).filter(Boolean), channel: m[2] };
  }
  // searching all of are.na needs an access token (supabase secret ARENA_TOKEN); channels are open without one
  const tok = Deno.env.get("ARENA_TOKEN");
  if (!tok) throw new Error("searching all of are.na needs an access token; paste the address of a channel instead");
  const A = { headers: { ...UA, Accept: "application/json", Authorization: "Bearer " + tok }, signal: AbortSignal.timeout(9000) };
  let r = await fetch(`https://api.are.na/v3/search?query=${encodeURIComponent(q)}&type=Image&per=48&page=${page + 1}`, A);
  if (!r.ok) r = await fetch(`https://api.are.na/v2/search/blocks?q=${encodeURIComponent(q)}&per=48&page=${page + 1}`, A);
  if (!r.ok) throw new Error("are.na answered " + r.status);
  const d = await r.json();
  const list = d.blocks || d.data || d.results || d.contents || [];
  return { results: list.map((b: any) => arenaBlock(b) || arenaV3(b)).filter(Boolean) };
}
// the newer api describes images a little differently
function arenaV3(b: any) {
  const im = b?.image; if (!im) return null;
  const url = im.medium?.src || im.large?.src || im.src || im.small?.src; if (!url) return null;
  return { url, full: im.src || im.large?.src || url, src: "are.na", title: b.title || "", page: b.id ? `https://www.are.na/block/${b.id}` : "", creator: b.user?.name || b.user?.full_name || "" };
}

const ent = (s: string) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
async function unfurl(target: string) {
  const u = new URL(target);
  if (!/^https?:$/.test(u.protocol)) throw new Error("not a web address");
  if (PRIVATE.test(u.hostname)) throw new Error("not allowed");
  const r = await fetch(u.toString(), { headers: { ...UA, Accept: "text/html" }, redirect: "follow", signal: AbortSignal.timeout(7000) });
  const type = r.headers.get("content-type") || "";
  if (!type.includes("html")) return { url: r.url, title: decodeURIComponent(u.pathname.split("/").pop() || u.hostname), type };
  const html = (await r.text()).slice(0, 400000);
  const meta = (name: string) => { const m = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${name}["'][^>]*>`, "i")); if (!m) return ""; const c = m[0].match(/content=["']([^"']*)["']/i); return c ? ent(c[1]).trim() : ""; };
  const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  let image = meta("og:image") || meta("twitter:image") || meta("og:image:secure_url");
  if (image) { try { image = new URL(image, r.url).toString(); } catch (_) { image = ""; } }
  return { url: r.url, title: meta("og:title") || (t ? ent(t[1]).trim().replace(/\s+/g, " ") : u.hostname), description: meta("og:description") || meta("description"), image, site: meta("og:site_name") || u.hostname.replace(/^www\./, "") };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const u = new URL(req.url);
    let p: Record<string, string> = Object.fromEntries(u.searchParams);
    if (req.method === "POST") { try { p = { ...p, ...(await req.json()) }; } catch (_) { /* none */ } }
    if (p.unfurl) { try { return json(await unfurl(String(p.unfurl))); } catch (e) { return json({ error: String((e as Error).message || e) }, 400); } }
    if (p.snd) {
      // only the sound files of myinstants
      if (!MI.test(String(p.snd))) return json({ error: "address not allowed" }, 400);
      const r = await fetch(String(p.snd), { headers: { ...UA, Accept: "audio/*" }, redirect: "follow", signal: AbortSignal.timeout(15000) });
      if (!r.ok) return json({ error: "the site answered " + r.status }, 502);
      const buf = await r.arrayBuffer();
      if (buf.byteLength > 8_000_000) return json({ error: "too large" }, 413);
      const type = r.headers.get("content-type") || "";
      return new Response(buf, { headers: { ...CORS, "Content-Type": /^audio\//.test(type) ? type : "audio/mpeg", "Cache-Control": "public, max-age=86400" } });
    }
    if (p.media) {
      // a public audio or video file for GG–L samplers, streamed through with a size cap; pages (youtube, instagram...) are not files
      let target: URL;
      try { target = new URL(String(p.media)); } catch (_) { return json({ error: "that is not a web address" }, 400); }
      if (!/^https?:$/.test(target.protocol) || PRIVATE.test(target.hostname)) return json({ error: "address not allowed" }, 400);
      if (/(^|\.)(youtube\.com|youtu\.be|instagram\.com|tiktok\.com|facebook\.com|fb\.watch|vimeo\.com|soundcloud\.com|spotify\.com|bandcamp\.com|x\.com|twitter\.com)$/i.test(target.hostname)) return json({ error: "that is a page on " + target.hostname.replace(/^www\./, "") + ", not a file; download the audio or video first, then load the file" }, 415);
      const r = await fetch(target.toString(), { headers: { ...UA, Accept: "audio/*, video/*;q=0.9, */*;q=0.5", Referer: target.origin + "/" }, redirect: "follow", signal: AbortSignal.timeout(20000) });
      if (!r.ok) return json({ error: "the site answered " + r.status }, 502);
      const EXT = /\.(mp3|wav|m4a|aac|ogg|oga|opus|flac|aif|aiff|webm|mp4|m4v|mov|3gp)(\?|#|$)/i;
      const ext = (EXT.exec(r.url) || EXT.exec(target.toString()) || [])[1] || "";
      let type = (r.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      if (!/^(audio|video)\//.test(type)) {
        if (/html|json|xml|text\//.test(type) || !ext) return json({ error: "that address is a page, not an audio or video file; download the file first" }, 415);
        type = ({ mp3: "audio/mpeg", wav: "audio/wav", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg", oga: "audio/ogg", opus: "audio/ogg", flac: "audio/flac", aif: "audio/aiff", aiff: "audio/aiff", webm: "video/webm", mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", "3gp": "video/3gpp" } as Record<string, string>)[ext.toLowerCase()] || "application/octet-stream";
      }
      const MAX = 50_000_000;
      const len = +(r.headers.get("content-length") || 0);
      if (len > MAX) return json({ error: "too large (over 50 MB)" }, 413);
      if (!r.body) return json({ error: "empty" }, 502);
      let got = 0;
      const capped = r.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({ transform(chunk, ctl) { got += chunk.byteLength; if (got > MAX) ctl.error(new Error("too large")); else ctl.enqueue(chunk); } }));
      const name = decodeURIComponent((target.pathname.split("/").pop() || "media").slice(0, 80)).replace(/[^\w.\- ]+/g, "_");
      return new Response(capped, { headers: { ...CORS, "Content-Type": type, "Cache-Control": "private, max-age=3600", "X-File-Name": name, "Access-Control-Expose-Headers": "X-File-Name, Content-Type, Content-Length", ...(len ? { "Content-Length": String(len) } : {}) } });
    }
    if (p.gdoc || p.file) {
      // a text for cormac: a google doc shared with anyone with the link (fetched as a word file), or a public document file
      let target: URL;
      if (p.gdoc) { if (!/^[\w-]{10,}$/.test(String(p.gdoc))) return json({ error: "that is not a google doc address" }, 400); target = new URL(`https://docs.google.com/document/d/${p.gdoc}/export?format=docx`); }
      else { try { target = new URL(String(p.file)); } catch (_) { return json({ error: "that is not a web address" }, 400); } if (/dropbox\.com/.test(target.hostname)) { target.searchParams.delete("dl"); target.searchParams.set("dl", "1"); } }
      if (!/^https?:$/.test(target.protocol) || PRIVATE.test(target.hostname)) return json({ error: "address not allowed" }, 400);
      const r = await fetch(target.toString(), { headers: { ...UA, Accept: "*/*" }, redirect: "follow", signal: AbortSignal.timeout(20000) });
      const type = (r.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      if (p.gdoc && (!r.ok || /text\/html/.test(type) || /accounts\.google\.com/.test(r.url))) return json({ error: "google did not hand the document over: it must be shared with anyone with the link" }, 403);
      if (!r.ok) return json({ error: "the site answered " + r.status }, 502);
      const EXT = /\.(docx|rtf|md|markdown|txt|fountain|spmd|fdx|html?)(\?|#|$)/i, ext = ((EXT.exec(r.url) || EXT.exec(target.toString()) || [])[1] || "").toLowerCase();
      // a web page is not a text to import, except a google doc published to the web or an address that is itself an html file
      const ok = /wordprocessingml|rtf|markdown|text\/plain|application\/xml|text\/xml/.test(type) || (ext && !/^html?$/.test(ext)) || (/text\/html/.test(type) && (/^html?$/.test(ext) || /docs\.google\.com$/.test(target.hostname)));
      if (!ok) return json({ error: "that address is not a text document (docx, rtf, md, txt, fountain, fdx)" }, 415);
      const buf = await r.arrayBuffer(); if (buf.byteLength > 25_000_000) return json({ error: "too large (over 25 MB)" }, 413);
      let name = p.gdoc ? "google doc" : decodeURIComponent((target.pathname.split("/").pop() || "document").slice(0, 80)).replace(/[^\w.\- ]+/g, "_");
      const cd = r.headers.get("content-disposition") || ""; const fn = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(cd); if (fn && fn[1]) { try { name = decodeURIComponent(fn[1]).replace(/[^\w.\- ()]+/g, "_").slice(0, 80); } catch (_) { /* keep */ } }
      if (!/\.[a-z0-9]{2,8}$/i.test(name)) name += /wordprocessingml/.test(type) || p.gdoc ? ".docx" : /rtf/.test(type) ? ".rtf" : /markdown/.test(type) ? ".md" : /html/.test(type) ? ".html" : ext ? "." + ext : ".txt";
      const out = /wordprocessingml/.test(type) || p.gdoc ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : type || "application/octet-stream";
      return new Response(buf, { headers: { ...CORS, "Content-Type": out, "X-File-Name": encodeURIComponent(name), "Access-Control-Expose-Headers": "X-File-Name, Content-Type" } });
    }
    if (p.img) {
      // any public web address, as long as what comes back is an image
      const target = new URL(p.img);
      if (!/^https?:$/.test(target.protocol) || PRIVATE.test(target.hostname)) return json({ error: "address not allowed" }, 400);
      const r = await fetch(target.toString(), { headers: { ...UA, Accept: "image/*", Referer: target.origin + "/" }, redirect: "follow", signal: AbortSignal.timeout(12000) });
      if (!r.ok) return json({ error: "the site answered " + r.status }, 502);
      const type = r.headers.get("content-type") || "";
      if (!/^image\//.test(type)) return json({ error: "that address is not an image" }, 415);
      const buf = await r.arrayBuffer();
      if (buf.byteLength > 12_000_000) return json({ error: "too large" }, 413);
      return new Response(buf, { headers: { ...CORS, "Content-Type": type, "Cache-Control": "public, max-age=86400" } });
    }
    const q = String(p.q || "").trim().slice(0, 200);
    if (!q) return json({ results: [] });
    const page = Math.max(0, Math.min(20, +p.page || 0));
    if (p.kind === "clipart") return json({ results: await clipart(q) });
    if (p.kind === "web") return json({ results: await web(q, page) });
    if (p.kind === "sound") { try { return json(await sounds(q, page)); } catch (e) { return json({ error: String((e as Error).message || e), results: [] }, 200); } }
    if (p.kind === "arena") { try { return json(await arena(q, page)); } catch (e) { return json({ error: String((e as Error).message || e), results: [] }, 200); } }
    return json({ results: await gifcities(q, page) });
  } catch (e) {
    console.error(e);
    return json({ error: "failed" }, 500);
  }
});
