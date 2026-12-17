// ax(be: the pieces of websites from inside function-system. one site at a time (the sites set up in the function desk): the list of every entry by section, the fields of the
// site's own cms config, the body in markdown with a preview where the pieces have one, images into the site's media folder, and save, which commits to github under the
// member's name; each site rebuilds by itself after every commit. the function behind it is supabase/functions/desk.
import { t as createClient } from "./dist-2.js";
import { t as openMenu } from "./ctxmenu.js";

const CFG = window.FS_CONFIG || {},
  sb = createClient(CFG.url, CFG.key, { auth: { persistSession: !0, autoRefreshToken: !0, detectSessionInUrl: !1, lock: (e, t, n) => n() } }),
  $ = (e, t = document) => t.querySelector(e),
  $$ = (e, t = document) => [...t.querySelectorAll(e)],
  esc = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e]),
  D = { me: "", email: "", cfg: null, entries: [], coll: "", q: "", sel: "", doc: null, dirty: !1, busy: "", mode: "write", site: "", siteKey: "", sites: [], runs: null, err: "", plan: [], feed: "", local: {} };
// an image just uploaded is shown from this browser until the site has rebuilt with it
const srcOf = (u) => D.local[u] || (/^https?:|^data:|^blob:/.test(u) ? u : D.site + (String(u).startsWith("/") ? "" : "/") + u);

let toastT = 0;
function toast(e) {
  let t = $(".toast");
  (t || ((t = document.createElement("div")), (t.className = "toast"), document.body.appendChild(t)), (t.textContent = e), (t.hidden = !1), clearTimeout(toastT), (toastT = setTimeout(() => (t.hidden = !0), 2800)));
}
async function call(body) {
  let r = await sb.functions.invoke("desk", { body: { site: D.siteKey, ...body } });
  if (r.error) {
    let e = null;
    try {
      e = r.error.context && r.error.context.json ? await r.error.context.json() : null;
    } catch {}
    throw new Error((e && e.error) || r.error.message || "error");
  }
  if (r.data && r.data.error) throw new Error(r.data.error);
  return r.data;
}

/* ---------- the collections and their fields ---------- */
const collOf = (name) => (D.cfg ? D.cfg.collections.find((e) => e.name === name) : null);
function fieldsOf(entry) {
  let c = collOf(entry.coll);
  if (!c) return [];
  if (c.files && c.files.length) {
    let f = c.files.find((e) => e.file === entry.path);
    return (f && f.fields) || [];
  }
  return c.fields || [];
}
const label = (name) => (collOf(name) || {}).label || name;
const singular = (name) => (collOf(name) || {}).label_singular || label(name);
// a catalogue section keeps its entries as items of one json file: no body, no schedule, the file's order
const isList = (name) => (collOf(name) || {}).kind === "jsonlist";
const idField = (name) => (collOf(name) || {}).idField || "cat";
const hasBody = (name) => !isList(name);
const dateOf = (fm) => fm.pub_date || fm.date || "";
const fmtDay = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }).toLowerCase() : "");
const slugify = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "untitled";
// the public url of an entry on the site, from Decap's preview_path
function siteUrl(entry) {
  let c = collOf(entry.coll);
  if (!c) return "";
  if (c.kind === "jsonlist") return D.site;
  if (c.files && c.files.length) {
    let f = c.files.find((e) => e.file === entry.path);
    return f ? D.site + "/" + (f.name === "editorial" ? "editorial/" : f.name === "about" ? "about/" : f.name === "colophon" ? "colophon/" : "") : D.site;
  }
  return c.preview_path ? D.site + "/" + c.preview_path.replace("{{slug}}", entry.slug).replace(/\/?$/, "/") : "";
}

/* ---------- the schedule: a calendar item of bestand (xn_plan) with the entry; the cron publishes it at its time ---------- */
const planOf = (path) => D.plan.filter((e) => e.entry === path).sort((a, b) => (b.state === "queued") - (a.state === "queued") || String(b._at || "").localeCompare(String(a._at || "")))[0] || null;
const rid = (p) => p + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const whenText = (p) => (p ? new Date(p.date + "T" + (p.time || "09:00")).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).toLowerCase() : "");
async function schedule(doc, local) {
  if (!local) return toast("a date and a time first");
  let d = new Date(local);
  if (isNaN(d)) return toast("a date and a time first");
  let p = (e) => String(e).padStart(2, "0"),
    row = {
      id: rid("pl"),
      feed: D.feed,
      kind: doc.entry.coll === "digest" ? "ofd" : "article",
      title: doc.fm.title || doc.entry.slug,
      channels: ["site"],
      date: d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()),
      time: p(d.getHours()) + ":" + p(d.getMinutes()),
      contributor: (doc.fm.authors || [])[0] || doc.fm.written_by || "",
      due: "",
      status: "ready",
      post: "",
      link: siteUrl(doc.entry),
      notes: "",
      entry: doc.path,
      auto: !0,
      state: "queued",
      by: D.me,
    },
    { id, ...data } = row,
    { error } = await sb.from("xn_plan").upsert({ id, data });
  if (error) return toast("calendar: " + error.message);
  (D.plan.push({ ...row, _at: new Date().toISOString() }), toast("goes live " + whenText(row)), drawList(), drawEd());
}
async function unschedule(p) {
  let { error } = await sb.from("xn_plan").delete().eq("id", p.id);
  if (error) return toast("calendar: " + error.message);
  ((D.plan = D.plan.filter((e) => e.id !== p.id)), drawList(), drawEd());
}
async function requeue(p) {
  let { id, _at, ...data } = { ...p, state: "queued", error: "" },
    { error } = await sb.from("xn_plan").upsert({ id, data });
  if (error) return toast("calendar: " + error.message);
  ((p.state = "queued"), (p.error = ""), drawList(), drawEd());
}
function scheduleHtml(d) {
  if (d.isNew || !d.fm.draft) return "";
  let p = planOf(d.path);
  if (p && p.state === "queued") return '<span class="dst">goes live ' + esc(whenText(p)) + '</span><button type="button" class="btn small" id="d-unsched">cancel</button>';
  if (p && p.state === "error") return '<span class="dst">error · ' + esc(p.error || "") + '</span><button type="button" class="btn small" id="d-resched">try again</button><button type="button" class="btn small" id="d-unsched">cancel</button>';
  let def = d.fm.pub_date && new Date(d.fm.pub_date) > new Date() ? toLocal(d.fm.pub_date) : toLocal(new Date(Date.now() + 86400000).toISOString()).slice(0, 11) + "09:00";
  return '<span class="dst">goes live</span><input type="datetime-local" id="d-when" value="' + esc(def) + '"><button type="button" class="btn small" id="d-sched">schedule</button>';
}

/* ---------- markdown preview, the little that the pieces use ---------- */
// a line of the body that is an image of its own: Markdown, ![caption](/images/x.png#column), or the <figure> the cms writes for an
// image with a caption, also at the end of a line of text (pre). the format, full bleed or column, is the end of the address, as on
// the site (a rehype step there); without it the page decides: features full bleed, the others the column
const ENT = { amp: "&", quot: '"', lt: "<", gt: ">", apos: "'", "#39": "'", nbsp: " " },
  unent = (s) => String(s || "").replace(/&(amp|quot|lt|gt|apos|#39|nbsp);/g, (m, k) => ENT[k]);
function imgLine(l) {
  let m = l.match(/^!\[((?:[^\]\\]|\\.)*)\]\(([^\s)]+)(?:\s+"((?:[^"\\]|\\.)*)")?\s*\)\s*$/),
    u,
    cap,
    pre = "";
  if (m) ((u = m[2]), (cap = (m[3] || m[1]).replace(/\\(.)/g, "$1")));
  else if ((m = l.match(/^(.*?)<figure>\s*(?:<a\b[^>]*>\s*)?<img\b([^>]*)>\s*(?:<\/a>\s*)?<figcaption>(.*?)<\/figcaption>\s*<\/figure>\s*$/))) {
    let at = (n) => {
      let a = m[2].match(new RegExp("\\b" + n + '="([^"]*)"'));
      return a ? unent(a[1]) : "";
    };
    ((pre = m[1]), (u = at("src")), (cap = unent(m[3].replace(/<[^>]*>/g, "")).trim() || at("title") || at("alt")));
  } else return null;
  if (!u) return null;
  let f = u.match(/^(.*?)#(full|column)$/);
  return { pre, src: f ? f[1] : u, fmt: f ? f[2] : "", cap: String(cap || "").trim(), html: !m[0].startsWith("!") };
}
// a Markdown image alone on its line, the kind that can be part of a diptych or a triptych
const plainImg = (l) => {
  let g = l != null && imgLine(l);
  return g && !g.html && !g.pre.trim() ? g : null;
};
// how many such images follow each other from line i
const runAt = (lines, i) => {
  let n = 0;
  while (plainImg(lines[i + n])) n++;
  return n;
};
// a line of text next to an image makes them one paragraph (a heading does not)
const nearText = (lines, k) => k >= 0 && k < lines.length && lines[k].trim() && !/^#{1,6}\s/.test(lines[k]);
const imgMd = (g, fmt) => "![" + g.cap.replace(/\s*\n\s*/g, " ").replace(/([\\[\]])/g, "\\$1") + "](" + g.src + (fmt ? "#" + fmt : "") + ")",
  defFmt = () => (D.doc && D.doc.entry && D.doc.entry.coll === "features" ? "full" : "column");
// the buttons under an image of the preview, on the n lines from ln of the body (n > 1: a diptych or a triptych):
// a format (full or column) for all of them, with a paragraph of their own, which is what makes a figure on the site;
// join, the image with the image or the pair after it, into one paragraph; split, a row back into single images
function editImages(d, ln, n, act) {
  let lines = d.body.split(/\r?\n/),
    gs = lines.slice(ln, ln + n).map((l) => imgLine(l || ""));
  if (!gs.length || gs.some((g) => !g)) return;
  if (act === "split") {
    let fmt = (gs.find((g) => g.fmt) || {}).fmt || "";
    lines.splice(ln, n, gs.map((g) => imgMd(g, fmt)).join("\n\n"));
  } else if (act === "join") {
    let k = ln + n;
    while (k < lines.length && !lines[k].trim()) k++;
    let r = runAt(lines, k);
    if (!r || r + n > 3) return;
    let all = gs.concat(lines.slice(k, k + r).map(plainImg)),
      fmt = (all.find((g) => g.fmt) || {}).fmt || "";
    lines.splice(ln, k + r - ln, all.map((g) => imgMd(g, fmt)).join("\n"));
  } else {
    let g = gs[0],
      line = gs.map((x) => imgMd(x, act)).join("\n");
    g.pre.trim() && (line = g.pre.replace(/\s+$/, "") + "\n\n" + line);
    ln > 0 && lines[ln - 1].trim() && !g.pre.trim() && (line = "\n" + line);
    ln + n < lines.length && lines[ln + n].trim() && (line += "\n");
    lines.splice(ln, n, line);
  }
  d.body = lines.join("\n");
  let ta = $("#f-body");
  ta ? ((ta.value = d.body), ta.dispatchEvent(new Event("input"))) : ((D.dirty = !0), drawEd());
}
const fmtButtons = (f, extras) =>
  '<span class="seg dfmt">' +
  [["full", "full bleed"], ["column", "column"]].map(([v, t]) => '<button type="button" class="btn small" data-fmt="' + v + '" aria-pressed="' + (f === v) + '">' + t + "</button>").join("") +
  "</span>" +
  extras.map((x) => '<button type="button" class="btn small" data-fmt="' + x + '">' + (x === "join" ? "join with next" : "split") + "</button>").join("");
// the images of a row at the same height, as on the site: each takes a share of the width by its proportions
const fitRows = (el) =>
  el &&
  $$("figure.row .ri img", el).forEach((img) => {
    let set = () => img.naturalWidth && (img.parentNode.style.flex = img.naturalWidth / img.naturalHeight + " 1 0");
    img.complete ? set() : img.addEventListener("load", set, { once: !0 });
  });
// the image or pair that can be joined to the n images from line i: after an empty line, alone in its paragraph, three at most in all
function joinable(lines, i, n) {
  let k = i + n;
  if (k >= lines.length || lines[k].trim()) return !1;
  while (k < lines.length && !lines[k].trim()) k++;
  let r = runAt(lines, k);
  return r >= 1 && r + n <= 3 && !nearText(lines, k + r);
}
// a note written where it belongs, ^[the text], as on the site (brackets inside go in pairs); and a Markdown footnote, [^1] with [^1]: the text
const NOTE = /\^\[((?:[^[\]]|\[[^[\]]*\])*)\]|\[\^([^\]\s]+)\](?!:)/g,
  NOTE_DEF = /^\[\^([^\]\s]+)\]:\s?(.*)$/;
function md(src) {
  let lines = String(src || "").split(/\r?\n/),
    out = [],
    para = [],
    list = null,
    notes = [],
    defs = {};
  lines.forEach((l) => {
    let m = l.match(NOTE_DEF);
    m && (defs[m[1]] = m[2]);
  });
  const fmt = (s) =>
    esc(s)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, (m, a, u) => '<img src="' + srcOf(u) + '" alt="' + a + '">')
      .replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>")
      .replace(/_([^_\n]+)_/g, "<i>$1</i>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  // the notes become numbers in the order of the text, and their text goes to the list at the end
  const inline = (s) =>
    fmt(
      String(s).replace(NOTE, (m, text, id) => {
        if (text === undefined && !(id in defs)) return m;
        notes.push(text !== undefined ? text : defs[id]);
        return "\u0001" + notes.length + "\u0002";
      }),
    ).replace(/\u0001(\d+)\u0002/g, '<sup class="fnr" data-fn="$1">$1</sup>');
  const flush = () => {
    para.length && (out.push("<p>" + inline(para.join(" ")) + "</p>"), (para = []));
    list && (out.push("<" + list.tag + ">" + list.items.map((e) => "<li>" + inline(e) + "</li>").join("") + "</" + list.tag + ">"), (list = null));
  };
  for (let i = 0; i < lines.length; i++) {
    let l = lines[i],
      m,
      g;
    if (!l.trim()) {
      flush();
      continue;
    }
    if ((m = l.match(/^(#{1,6})\s+(.*)$/))) {
      flush();
      out.push("<h" + m[1].length + ">" + inline(m[2]) + "</h" + m[1].length + ">");
      continue;
    }
    if (/^(---|\*\*\*|___)\s*$/.test(l)) {
      flush();
      out.push("<hr>");
      continue;
    }
    if ((m = l.match(/^>\s?(.*)$/))) {
      flush();
      out.push("<blockquote>" + inline(m[1]) + "</blockquote>");
      continue;
    }
    if ((m = l.match(/^\s*[-*]\s+(.*)$/))) {
      para.length && flush();
      (list && list.tag === "ul") || (flush(), (list = { tag: "ul", items: [] }));
      list.items.push(m[1]);
      continue;
    }
    if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) {
      para.length && flush();
      (list && list.tag === "ol") || (flush(), (list = { tag: "ol", items: [] }));
      list.items.push(m[1]);
      continue;
    }
    if ((g = imgLine(l))) {
      g.pre.trim() && para.push(g.pre);
      flush();
      let r = runAt(lines, i);
      // two or three images on consecutive lines, alone in their paragraph: a diptych or a triptych, side by side as on the site
      if (r >= 2 && r <= 3 && !nearText(lines, i - 1) && !nearText(lines, i + r)) {
        let gs = lines.slice(i, i + r).map(plainImg),
          f = (gs.find((x) => x.fmt) || {}).fmt || defFmt();
        out.push(
          '<figure class="row n' + r + " " + f + '" data-ln="' + i + '" data-n="' + r + '"><span class="rimgs">' +
            gs.map((x) => '<span class="ri"><img src="' + esc(srcOf(x.src)) + '" alt="' + esc(x.cap) + '">' + (x.cap ? '<span class="cap">' + esc(x.cap) + "</span>" : "") + "</span>").join("") +
            "</span>" + fmtButtons(f, joinable(lines, i, r) ? ["split", "join"] : ["split"]) + "</figure>",
        );
        i += r - 1;
        continue;
      }
      // an image on a line next to text belongs to that paragraph: on the site it stays in the column, without caption
      let attached = !g.pre.trim() && (nearText(lines, i - 1) || nearText(lines, i + 1)),
        f = attached ? "column" : g.fmt || defFmt(),
        canJoin = !attached && !g.html && !g.pre.trim() && joinable(lines, i, 1);
      out.push(
        '<figure class="' + f + '" data-ln="' + i + '" data-n="1"><img src="' + esc(srcOf(g.src)) + '" alt="' + esc(g.cap) + '">' + (g.cap && !attached ? "<figcaption>" + esc(g.cap) + "</figcaption>" : "") +
          fmtButtons(f, canJoin ? ["join"] : []) + "</figure>",
      );
      continue;
    }
    if ((m = l.match(/^\{%\s*([a-z_]+)([^%]*)%\}\s*$/))) {
      flush();
      out.push('<p class="sc">' + esc(m[1] + m[2]) + "</p>");
      continue;
    }
    if (NOTE_DEF.test(l)) {
      flush();
      continue;
    }
    para.push(l);
  }
  flush();
  notes.length && out.push('<ol class="fnl">' + notes.map((t) => "<li>" + fmt(t.trim()) + "</li>").join("") + "</ol>");
  return out.join("\n");
}

/* ---------- drawing ---------- */
function bar() {
  let colls = D.cfg ? D.cfg.collections : [],
    admin = (D.cfg && D.cfg.admin) || D.site + "/admin/";
  $("#dbar").innerHTML =
    '<a href="/#tools">&larr; tools</a><span class="t" data-about="axbe" role="button" tabindex="0">ax(be</span>' +
    (D.sites.length > 1 ? '<select id="d-site">' + D.sites.map((s) => '<option value="' + esc(s.key) + '"' + (D.siteKey === s.key ? " selected" : "") + ">" + esc(s.label) + "</option>").join("") + "</select>" : "") +
    (colls.length > 1 ? '<select id="d-coll"><option value=""' + (D.coll ? "" : " selected") + ">all sections</option>" + colls.map((e) => '<option value="' + esc(e.name) + '"' + (D.coll === e.name ? " selected" : "") + ">" + esc(e.label) + "</option>").join("") + "</select>" : "") +
    '<span class="search"><input type="search" id="d-q" value="' + esc(D.q) + '" placeholder="search"></span>' +
    '<button type="button" id="d-new">new</button><span class="sp"></span>' +
    (D.runs && D.runs.length ? '<span class="st" id="d-runs">' + esc(runLine(D.runs[0])) + "</span>" : "") +
    '<a href="' + esc(D.site) + '" target="_blank" rel="noopener">site ↗</a><a href="' + esc(admin) + '" target="_blank" rel="noopener">admin ↗</a>';
  let ss = $("#d-site");
  ss && (ss.onchange = (e) => switchSite(e.target.value));
  let cs = $("#d-coll");
  cs &&
    (cs.onchange = (e) => {
      D.coll = e.target.value;
      drawList();
    });
  let q = $("#d-q");
  q.oninput = () => {
    D.q = q.value;
    clearTimeout(q.t);
    q.t = setTimeout(drawList, 120);
  };
  $("#d-new").onclick = (e) => {
    let r = e.target.getBoundingClientRect();
    openMenu(
      r.left,
      r.bottom + 4,
      colls.filter((e) => e.create && (e.folder || e.kind === "jsonlist")).map((e) => ({ label: "new " + e.label_singular.toLowerCase() + "…", fn: () => newEntry(e.name) })),
    );
  };
}
async function switchSite(key) {
  if (key === D.siteKey) return;
  if (D.dirty && !confirm("leave without saving?")) {
    bar();
    return;
  }
  D.siteKey = key;
  try {
    localStorage.setItem("desk.site", key);
  } catch {}
  ((D.cfg = null), (D.entries = []), (D.coll = ""), (D.q = ""), (D.sel = ""), (D.doc = null), (D.dirty = !1), (D.err = ""), (D.runs = null), (D.busy = "list"));
  (document.body.classList.remove("editing"), bar(), drawList(), drawEd());
  await loadSite();
}
async function loadSite() {
  D.busy = "list";
  try {
    let r = await call({ action: "list" });
    ((D.cfg = r.config), (D.entries = r.entries || []), (D.site = (r.config && (r.config.site_url || r.config.url)) || D.site));
    r.sites && r.sites.length && (D.sites = r.sites);
  } catch (e) {
    D.err = e.message;
  }
  ((D.busy = ""), bar(), drawList(), drawEd(), loadRuns());
}
function runLine(r) {
  if (!r) return "";
  let when = new Date(r.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return r.status !== "completed" ? "site: building (" + when + ")" : r.conclusion === "success" ? "site: live " + when : "site: deploy failed " + when;
}
function shown() {
  let q = D.q.trim().toLowerCase();
  return D.entries
    .filter((e) => !D.coll || e.coll === D.coll)
    .filter((e) => !q || [e.fm && e.fm.title, e.slug, e.coll, (e.fm && (e.fm.authors || []).join(" ")) || "", e.fm && e.fm.written_by, e.fm && e.fm.author, e.fm && e.fm.status, e.excerpt].join(" ").toLowerCase().includes(q))
    .sort((a, b) => (a.index != null && b.index != null ? a.index - b.index : String(dateOf(b.fm || {}) || "0").localeCompare(String(dateOf(a.fm || {}) || "0"))));
}
// the second line of an entry in the list
function metaOf(e) {
  let fm = e.fm || {};
  if (e.error) return "cannot read";
  if (isList(e.coll)) return [fm[idField(e.coll)], fm.status, fm.author, fm.year].filter(Boolean).join(" · ");
  let d = dateOf(fm),
    who = (fm.authors || []).join(", ") || fm.written_by || fm.author || "",
    p = planOf(e.path),
    st = fm.draft ? (p && p.state === "queued" ? "goes live " + whenText(p) : p && p.state === "error" ? "draft · error" : "draft") : d && new Date(d) > new Date() ? "dated ahead" : "live";
  return [st, d ? fmtDay(d) : "", who, e.words ? e.words + " words" : ""].filter(Boolean).join(" · ");
}
function drawList() {
  let el = $("#dlist"),
    rows = shown();
  if (D.err) {
    el.innerHTML = '<div class="dmsg">' + esc(D.err) + "</div>";
    return;
  }
  if (!D.entries.length) {
    el.innerHTML = '<div class="dmsg">' + (D.busy === "list" ? "reading the site…" : "nothing here") + "</div>";
    return;
  }
  let by = {};
  rows.forEach((e) => ((by[e.coll] = by[e.coll] || []), by[e.coll].push(e)));
  let order = (D.cfg ? D.cfg.collections.map((e) => e.name) : []).filter((e) => by[e]);
  el.innerHTML =
    order
      .map(
        (c) =>
          '<div class="dgrp"><h3>' +
          esc(label(c)) +
          '<span class="n">' +
          by[c].length +
          "</span></h3>" +
          by[c]
            .map((e) => {
              let fm = e.fm || {};
              return (
                '<button type="button" class="dent' +
                (e.path === D.sel ? " on" : "") +
                (fm.draft ? " draft" : "") +
                '" data-path="' +
                esc(e.path) +
                '"><span class="ti">' +
                esc(fm.title || e.slug) +
                '</span><span class="me">' +
                esc(metaOf(e)) +
                "</span></button>"
              );
            })
            .join("") +
          "</div>",
      )
      .join("") || '<div class="dmsg">no piece matches</div>';
  $$(".dent", el).forEach((b) => (b.onclick = () => open(b.dataset.path)));
}

/* ---------- the editor ---------- */
async function open(path) {
  if (D.dirty && !confirm("leave without saving?")) return;
  let e = D.entries.find((e) => e.path === path);
  if (!e) return;
  ((D.sel = path), (D.doc = null), (D.dirty = !1), (D.busy = "get"), drawList(), drawEd());
  try {
    let r = await call({ action: "get", path });
    D.doc = { entry: e, path, sha: r.sha, fm: r.fm || {}, body: r.body || "", isNew: !1, key: isList(e.coll) ? path.split("#")[1] : "" };
  } catch (t) {
    toast("ax(be: " + t.message);
    D.sel = "";
  }
  ((D.busy = ""), drawList(), drawEd(), document.body.classList.add("editing"));
}
function newEntry(coll) {
  if (D.dirty && !confirm("leave without saving?")) return;
  let c = collOf(coll),
    fm = {};
  (c.fields || []).forEach((f) => {
    if (f.name === "body") return;
    if (f.default !== undefined && f.default !== "") fm[f.name] = f.default;
    else if (f.widget === "list" || f.widget === "imagelist") fm[f.name] = [];
    else if (f.widget === "boolean") fm[f.name] = !1;
  });
  if (c.kind !== "jsonlist") {
    fm.draft = !0;
    fm.pub_date = new Date().toISOString();
  }
  let entry = { coll, path: "", slug: "", fm, sha: "", excerpt: "", words: 0 };
  ((D.sel = ""), (D.doc = { entry, path: "", sha: "", fm, body: "", isNew: !0, key: "" }), (D.dirty = !0), drawList(), drawEd(), document.body.classList.add("editing"));
  let t = $("#f-title");
  t && t.focus();
}
function fieldHtml(f, v) {
  let n = esc(f.name),
    w = f.widget || "string";
  if (w === "hidden") return "";
  if (w === "boolean") return '<button type="button" class="btn small" data-f="' + n + '" data-bool aria-pressed="' + !!v + '">' + (v ? "yes" : "no") + "</button>";
  if (w === "select") {
    let opts = (f.options || []).map((o) => (typeof o === "string" ? { label: o, value: o } : o));
    return '<select data-f="' + n + '">' + (f.required ? "" : opts.some((o) => o.value === "") ? "" : '<option value=""></option>') + opts.map((o) => '<option value="' + esc(o.value) + '"' + (String(v ?? "") === String(o.value) ? " selected" : "") + ">" + esc(o.label) + "</option>").join("") + "</select>";
  }
  if (w === "datetime" || w === "date") return '<input type="datetime-local" data-f="' + n + '" data-dt value="' + esc(toLocal(v)) + '">';
  if (w === "number") return '<input type="number" data-f="' + n + '" value="' + esc(v ?? "") + '"' + (f.min != null ? ' min="' + f.min + '"' : "") + (f.max != null ? ' max="' + f.max + '"' : "") + ' style="width:90px">';
  if (w === "text" || w === "markdown") return '<textarea data-f="' + n + '" rows="3">' + esc(v ?? "") + "</textarea>";
  if (w === "image")
    return (
      '<span class="dimg">' +
      (v ? '<img src="' + esc(srcOf(v)) + '" alt="">' : "") +
      '<input type="text" data-f="' + n + '" value="' + esc(v ?? "") + '" placeholder="/images/…"><button type="button" class="btn small" data-up="' + n + '">choose</button>' +
      (v ? '<button type="button" class="btn small" data-clear="' + n + '">remove</button>' : "") +
      "</span>"
    );
  if (w === "imagelist") {
    let arr = Array.isArray(v) ? v : v ? [v] : [];
    return (
      '<span class="dimgs" data-il="' + n + '">' +
      arr.map((u, i) => '<span class="dimgi"><img src="' + esc(srcOf(u)) + '" alt="" title="' + esc(u) + '"><span class="ops"><button type="button" data-il-mv="' + n + ':' + i + ':-1" aria-label="left">‹</button><button type="button" data-il-mv="' + n + ':' + i + ':1" aria-label="right">›</button><button type="button" data-il-rm="' + n + ':' + i + '" aria-label="remove">×</button></span></span>').join("") +
      '<button type="button" class="btn small" data-up-multi="' + n + '">add</button>' +
      (arr.length ? '<span class="dst">' + arr.length + "</span>" : "") +
      "</span>"
    );
  }
  if (w === "list") {
    if (f.fields && f.fields.length) {
      // a list of objects (e.g. images with alt): one json row per item, kept honest by the save
      return '<textarea data-f="' + n + '" data-json rows="4">' + esc(Array.isArray(v) ? v.map((e) => JSON.stringify(e)).join("\n") : "") + "</textarea>";
    }
    return '<textarea data-f="' + n + '" data-lines rows="2">' + esc(Array.isArray(v) ? v.join("\n") : v || "") + "</textarea>";
  }
  return '<input type="text" data-f="' + n + '" value="' + esc(v ?? "") + '">';
}
const toLocal = (iso) => {
  if (!iso) return "";
  let d = new Date(iso);
  if (isNaN(d)) return "";
  let p = (e) => String(e).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes());
};
function drawEd() {
  let el = $("#ded"),
    d = D.doc;
  if (!d) {
    el.innerHTML = '<div class="dmsg">' + (D.busy === "get" ? "opening…" : D.entries.length ? "" : "") + "</div>";
    return;
  }
  let fields = fieldsOf(d.entry).filter((f) => f.name !== "body" && f.name !== "title"),
    url = d.isNew ? "" : siteUrl(d.entry),
    withBody = hasBody(d.entry.coll);
  el.innerHTML =
    '<div class="dhead"><input type="text" id="f-title" value="' +
    esc(d.fm.title || "") +
    '" placeholder="title"><span class="dst" id="d-st">' +
    (D.busy === "save" ? "saving…" : D.dirty ? "not saved" : d.isNew ? "new " + singular(d.entry.coll).toLowerCase() : "saved") +
    "</span>" +
    '<button type="button" class="btn p" id="d-save"' +
    (D.dirty && D.busy !== "save" ? "" : " disabled") +
    ">save</button>" +
    (url ? '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">open ↗</a>' : "") +
    '<button type="button" class="btn" id="d-close">close</button></div>' +
    (scheduleHtml(d) ? '<div class="dsched">' + scheduleHtml(d) + "</div>" : "") +
    '<div class="dcols' + (withBody ? "" : " nobody") + '"><div class="dfields">' +
    (d.isNew ? "" : '<div class="row"><label>file</label><span class="mono">' + esc(d.path) + "</span></div>") +
    fields.map((f) => '<div class="row drow' + (f.widget === "text" || f.widget === "list" || f.widget === "markdown" || f.widget === "image" || f.widget === "imagelist" ? " tall" : "") + '"><label>' + esc(f.name.replace(/_/g, " ")) + "</label>" + fieldHtml(f, d.fm[f.name]) + "</div>").join("") +
    "</div>" +
    (withBody
      ? '<div class="dbody"><div class="dbh"><span class="seg">' +
        ["write", "preview", "both"].map((m) => '<button type="button" class="btn small" data-mode="' + m + '" aria-pressed="' + (D.mode === m) + '">' + m + "</button>").join("") +
        '</span><button type="button" class="btn small" id="d-img">image</button><button type="button" class="btn small" id="d-note">note</button><span class="dst" id="d-wc">' +
        d.body.split(/\s+/).filter(Boolean).length +
        ' words</span></div><div class="dbw m-' +
        D.mode +
        '"><textarea id="f-body" spellcheck="true">' +
        esc(d.body) +
        '</textarea><div class="dprev" id="d-prev">' +
        (D.mode !== "write" ? md(d.body) : "") +
        "</div></div></div>"
      : "") +
    "</div>";
  // wiring
  let setDirty = () => {
    D.dirty || ((D.dirty = !0), ($("#d-st").textContent = "not saved"), ($("#d-save").disabled = !1));
  };
  $("#f-title").oninput = (e) => {
    d.fm.title = e.target.value;
    setDirty();
  };
  $$("[data-f]", el).forEach((inp) => {
    let n = inp.dataset.f;
    if (inp.hasAttribute("data-bool"))
      inp.onclick = () => {
        d.fm[n] = !d.fm[n];
        inp.setAttribute("aria-pressed", String(!!d.fm[n]));
        inp.textContent = d.fm[n] ? "yes" : "no";
        setDirty();
      };
    else
      inp.oninput = inp.onchange = () => {
        let v = inp.value;
        if (inp.hasAttribute("data-dt")) d.fm[n] = v ? new Date(v).toISOString() : "";
        else if (inp.hasAttribute("data-lines")) d.fm[n] = v.split(/\n/).map((e) => e.trim()).filter(Boolean);
        else if (inp.hasAttribute("data-json"))
          d.fm[n] = v
            .split(/\n/)
            .map((e) => e.trim())
            .filter(Boolean)
            .map((e) => {
              try {
                return JSON.parse(e);
              } catch {
                return { image: e };
              }
            });
        else if (inp.type === "number") d.fm[n] = v === "" ? "" : Number(v);
        else d.fm[n] = v;
        setDirty();
      };
  });
  $$("[data-up]", el).forEach((b) => (b.onclick = () => pickImage(b.dataset.up)));
  $$("[data-up-multi]", el).forEach((b) => (b.onclick = () => pickImages(b.dataset.upMulti)));
  $$("[data-il-rm]", el).forEach(
    (b) =>
      (b.onclick = () => {
        let [n, i] = b.dataset.ilRm.split(":");
        d.fm[n] = (d.fm[n] || []).filter((_, k) => k !== Number(i));
        setDirty();
        drawEd();
      }),
  );
  $$("[data-il-mv]", el).forEach(
    (b) =>
      (b.onclick = () => {
        let [n, i, dir] = b.dataset.ilMv.split(":"),
          a = [...(d.fm[n] || [])],
          k = Number(i),
          j = k + Number(dir);
        if (j < 0 || j >= a.length) return;
        (([a[k], a[j]] = [a[j], a[k]]), (d.fm[n] = a), setDirty(), drawEd());
      }),
  );
  $$("[data-clear]", el).forEach(
    (b) =>
      (b.onclick = () => {
        d.fm[b.dataset.clear] = "";
        setDirty();
        drawEd();
      }),
  );
  let body = $("#f-body"),
    pv = $("#d-prev"),
    pvT = 0;
  fitRows(pv);
  pv &&
    (pv.onclick = (e) => {
      let b = e.target.closest("[data-fmt]"),
        fig = b && b.closest("[data-ln]"),
        n = e.target.closest(".fnr"),
        open = $(".dfnbox", pv);
      if (fig) return editImages(d, Number(fig.dataset.ln), Number(fig.dataset.n) || 1, b.dataset.fmt);
      // a note number opens its note in a box under the line, as on the site; again, or anywhere else, closes it
      if (open && (!n || open.dataset.fn === n.dataset.fn)) return (open.remove(), $$(".fnr.on", pv).forEach((x) => x.classList.remove("on")));
      if (!n) return;
      open && (open.remove(), $$(".fnr.on", pv).forEach((x) => x.classList.remove("on")));
      let li = $$(".fnl li", pv)[Number(n.dataset.fn) - 1];
      if (!li) return;
      let box = document.createElement("div");
      ((box.className = "dfnbox"), (box.dataset.fn = n.dataset.fn), (box.innerHTML = '<span class="dst">' + n.dataset.fn + "</span>" + li.innerHTML));
      (pv.appendChild(box), n.classList.add("on"));
      let pr = pv.getBoundingClientRect(),
        r = n.getBoundingClientRect();
      ((box.style.top = r.bottom - pr.top + pv.scrollTop + 6 + "px"), (box.style.left = Math.max(0, Math.min(r.left - pr.left - 16, pv.clientWidth - box.offsetWidth)) + "px"));
    });
  body &&
    (body.oninput = () => {
      d.body = body.value;
      setDirty();
      $("#d-wc").textContent = d.body.split(/\s+/).filter(Boolean).length + " words";
      clearTimeout(pvT);
      D.mode !== "write" && (pvT = setTimeout(() => ((pv.innerHTML = md(d.body)), fitRows(pv)), 200));
    });
  // images into the body: pasted, dropped on the text, or chosen with the image button
  const imgs = (l) => [...(l || [])].filter((f) => /^image\//.test(f.type));
  body &&
    ((body.onpaste = (e) => {
      let f = imgs(e.clipboardData && e.clipboardData.files);
      f.length && (e.preventDefault(), bodyImages(f));
    }),
    (body.onblur = () => (d.caret = body.selectionEnd)),
    (body.ondragover = (e) => {
      [...((e.dataTransfer && e.dataTransfer.items) || [])].some((i) => i.kind === "file") && (e.preventDefault(), body.classList.add("drop"));
    }),
    (body.ondragleave = () => body.classList.remove("drop")),
    (body.ondrop = (e) => {
      body.classList.remove("drop");
      if (!e.dataTransfer || !e.dataTransfer.files.length) return;
      e.preventDefault();
      let f = imgs(e.dataTransfer.files);
      f.length ? bodyImages(f) : toast("images only");
    }));
  // a note where the cursor is: ^[] with the cursor between the brackets
  let bn = $("#d-note");
  bn &&
    (bn.onclick = () => {
      let ta = $("#f-body");
      if (!ta) return;
      let pos = Math.min(d.caret ?? ta.value.length, ta.value.length);
      ((ta.value = ta.value.slice(0, pos) + "^[]" + ta.value.slice(pos)), ta.dispatchEvent(new Event("input")));
      D.mode === "preview" && ((D.mode = "both"), drawEd());
      let t = $("#f-body");
      t && (t.focus(), (t.selectionStart = t.selectionEnd = pos + 2));
    });
  let bi = $("#d-img");
  bi &&
    (bi.onclick = () => {
      let i = document.createElement("input");
      ((i.type = "file"), (i.accept = "image/*"), (i.multiple = !0), (i.onchange = () => i.files.length && bodyImages([...i.files])), i.click());
    });
  $$("[data-mode]", el).forEach(
    (b) =>
      (b.onclick = () => {
        D.mode = b.dataset.mode;
        try {
          localStorage.setItem("desk.mode", D.mode);
        } catch {}
        drawEd();
      }),
  );
  let sc = $("#d-sched");
  sc &&
    (sc.onclick = () => {
      if (D.dirty) return toast("save first");
      schedule(d, $("#d-when").value);
    });
  let us = $("#d-unsched");
  us && (us.onclick = () => unschedule(planOf(d.path)));
  let rs = $("#d-resched");
  rs && (rs.onclick = () => requeue(planOf(d.path)));
  $("#d-save").onclick = save;
  $("#d-close").onclick = () => {
    if (D.dirty && !confirm("leave without saving?")) return;
    ((D.doc = null), (D.sel = ""), (D.dirty = !1), document.body.classList.remove("editing"), drawList(), drawEd());
  };
}
// each image goes to the site's media folder and into the body as a paragraph of its own, ![](path), where the cursor was (the end if the body was never touched);
// with one image the cursor is left between the brackets, which is where the caption goes (the site shows it under the image)
async function bodyImages(files) {
  let d = D.doc;
  if (!d) return;
  let ta = $("#f-body"),
    pos = ta && document.activeElement === ta ? ta.selectionEnd : d.caret ?? d.body.length,
    cap = -1,
    n = 0;
  for (let f of files) {
    let p = await new Promise((ok) => uploadInto(f, ok, () => ok("")));
    if (!p || D.doc !== d) continue;
    pos = Math.min(pos, d.body.length);
    let before = d.body.slice(0, pos),
      after = d.body.slice(pos),
      lead = !before || /\n\n$/.test(before) ? "" : /\n$/.test(before) ? "\n" : "\n\n",
      tail = /^\n\n/.test(after) ? "" : /^\n/.test(after) ? "\n" : after ? "\n\n" : "\n",
      line = "![](" + p + ")";
    d.body = before + lead + line + tail + after;
    cap = pos + lead.length + 2;
    pos = pos + lead.length + line.length;
    n++;
    ta = $("#f-body");
    if (ta) ((ta.value = d.body), ta.dispatchEvent(new Event("input")));
    else ((D.dirty = !0), drawEd());
  }
  if (!n || D.doc !== d) return;
  d.caret = n === 1 ? cap : pos;
  ta = $("#f-body");
  ta && ta.offsetParent && (ta.focus(), (ta.selectionStart = ta.selectionEnd = d.caret));
}
function pickImage(field) {
  let i = document.createElement("input");
  ((i.type = "file"), (i.accept = "image/*"), (i.onchange = () => i.files[0] && uploadInto(i.files[0], (p) => { D.doc.fm[field] = p; D.dirty = !0; drawEd(); })), i.click());
}
// several images into a list field, one after the other, in the order chosen
function pickImages(field) {
  let i = document.createElement("input");
  ((i.type = "file"),
    (i.accept = "image/*"),
    (i.multiple = !0),
    (i.onchange = async () => {
      let doc = D.doc;
      for (let f of [...i.files]) {
        await new Promise((ok) => uploadInto(f, (p) => (Array.isArray(doc.fm[field]) || (doc.fm[field] = []), doc.fm[field].push(p), (D.dirty = !0), D.doc === doc && drawEd(), ok()), ok));
      }
    }),
    i.click());
}
async function uploadInto(file, done, fail) {
  if (file.size > 12 * 1024 * 1024) return (toast("over 12 MB"), fail && fail());
  toast("uploading " + file.name + "…");
  try {
    let b64 = await new Promise((ok, no) => {
      let r = new FileReader();
      ((r.onload = () => ok(String(r.result).split(",")[1])), (r.onerror = no), r.readAsDataURL(file));
    });
    let r = await call({ action: "upload", name: file.name, b64 });
    D.local[r.path] = URL.createObjectURL(file);
    (toast("image in " + r.path), done(r.path));
  } catch (e) {
    (toast("upload: " + e.message), fail && fail());
  }
}
async function save() {
  let d = D.doc;
  if (!d || D.busy === "save") return;
  if (!String(d.fm.title || "").trim()) return toast("a title first");
  let c = collOf(d.entry.coll),
    list = c.kind === "jsonlist";
  if (list && !String(d.fm[idField(c.name)] || "").trim()) return toast(idField(c.name) + " first");
  if (d.isNew && !list) {
    d.entry.slug = slugify(d.fm.title);
    d.path = c.folder + "/" + d.entry.slug + ".md";
    d.entry.path = d.path;
  }
  // required fields of the config
  let miss = fieldsOf(d.entry).filter((f) => (list ? f.required === !0 : f.required !== !1) && f.name !== "body" && f.widget !== "boolean" && f.widget !== "hidden" && (d.fm[f.name] === undefined || d.fm[f.name] === "" || (Array.isArray(d.fm[f.name]) && !d.fm[f.name].length)) && !f.default);
  if (miss.length && !confirm("empty: " + miss.map((f) => f.name.replace(/_/g, " ")).join(", ") + ". save anyway?")) return;
  ((D.busy = "save"), drawEd());
  try {
    let fm = { ...d.fm };
    Object.keys(fm).forEach((k) => (fm[k] === "" || fm[k] === undefined) && delete fm[k]);
    if (list) {
      // one item of the catalogue file: the function merges it into the file and commits
      let r = await call({ action: "save", coll: c.name, key: d.key, path: d.path, fm }),
        old = d.path;
      ((d.sha = r.sha), (d.path = r.path), (d.key = r.path.split("#")[1]), (d.entry.path = r.path), (d.entry.slug = d.key), (d.isNew = !1), (D.dirty = !1), (D.busy = ""));
      let e = D.entries.find((e) => e.path === old);
      if (e) ((e.fm = { ...fm }), (e.sha = r.sha), (e.path = r.path), (e.slug = d.key));
      else {
        let at = D.entries.findIndex((e) => e.coll === c.name);
        D.entries.splice(at < 0 ? D.entries.length : at, 0, { ...d.entry, fm: { ...fm }, sha: r.sha, index: -1, excerpt: "", words: 0 });
      }
      D.entries.filter((e) => e.coll === c.name).forEach((e, i) => (e.index = i));
      ((D.sel = d.path), drawList(), drawEd(), toast("saved · the site updates in a minute or two"), setTimeout(loadRuns, 15000));
      return;
    }
    let r = await call({ action: "save", path: d.path, sha: d.sha, fm, body: d.body, message: (d.isNew ? "ax(be: new " : "ax(be: ") + (d.fm.title || d.entry.slug) });
    ((d.sha = r.sha), (d.isNew = !1), (D.dirty = !1), (D.busy = ""));
    let e = D.entries.find((e) => e.path === d.path);
    e ? ((e.fm = { ...fm }), (e.sha = r.sha), (e.words = d.body.split(/\s+/).filter(Boolean).length)) : D.entries.push({ ...d.entry, fm: { ...fm }, sha: r.sha, words: d.body.split(/\s+/).filter(Boolean).length });
    ((D.sel = d.path), drawList(), drawEd(), toast("saved · the site rebuilds in two or three minutes"), setTimeout(loadRuns, 15000));
  } catch (e) {
    ((D.busy = ""), drawEd(), toast("save: " + e.message));
  }
}

/* ---------- start ---------- */
async function loadRuns() {
  try {
    let r = await call({ action: "runs" });
    ((D.runs = r.runs || []), bar());
  } catch {}
}
async function boot() {
  try {
    D.mode = localStorage.getItem("desk.mode") || (innerWidth >= 1500 ? "both" : "write");
    D.siteKey = new URLSearchParams(location.search).get("site") || localStorage.getItem("desk.site") || D.siteKey;
  } catch {}
  let { data: s } = await sb.auth.getSession();
  if (!s || !s.session) {
    location.href = "/";
    return;
  }
  D.email = String(s.session.user.email || "").toLowerCase();
  sb.from("members").select("email,person").then(({ data }) => (D.me = ((data || []).find((e) => String(e.email).toLowerCase() === D.email) || {}).person || ""));
  sb.from("xn_feeds").select("id,data").then(({ data }) => {
    let f = (data || []).map((e) => ({ id: e.id, ...e.data })).filter((e) => !e.archived);
    D.feed = (f[0] || {}).id || "";
  });
  sb.from("xn_plan").select("id,data,updated_at").then(({ data }) => {
    ((D.plan = (data || []).map((e) => ({ id: e.id, ...e.data, _at: e.updated_at })).filter((e) => e.entry)), D.entries.length && (drawList(), drawEd()));
  });
  $("#app").innerHTML = '<div class="bar" id="dbar"></div><div class="dmain"><div class="dlist" id="dlist"><div class="dmsg">reading the site…</div></div><div class="ded" id="ded"></div></div>';
  bar();
  D.busy = "list";
  try {
    let st = await call({ action: "status" });
    if (!st.configured) throw new Error("ax(be is not set up yet: GH_TOKEN is missing in supabase.");
    D.sites = st.sites || [];
    D.sites.some((s) => s.key === D.siteKey) || (D.siteKey = (D.sites[0] || {}).key || "");
    D.site = (D.sites.find((s) => s.key === D.siteKey) || {}).url || st.url || D.site;
  } catch (e) {
    D.err = e.message;
  }
  D.err ? ((D.busy = ""), bar(), drawList(), drawEd()) : await loadSite();
  let p = new URLSearchParams(location.search).get("p");
  p && D.entries.some((e) => e.path === p) && open(p);
  window.addEventListener("beforeunload", (e) => {
    D.dirty && (e.preventDefault(), (e.returnValue = ""));
  });
  document.addEventListener("keydown", (e) => {
    (e.metaKey || e.ctrlKey) && e.key === "s" && (e.preventDefault(), D.dirty && save());
  });
}
boot();
