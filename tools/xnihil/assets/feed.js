import { o as e } from "./rolldown-runtime.js";
import { t } from "./dist-2.js";
/* empty css           */ import { t as n } from "./jszip.min.js";
import { t as r } from "./preload-helper.js";
import { i, n as a, r as o, t as s } from "./dbx.js";
import { t as c } from "./ctxmenu.js";
var l = e(n()),
  u = window.FS_CONFIG || {},
  d = t(u.url, u.key, { auth: { persistSession: !0, autoRefreshToken: !0, detectSessionInUrl: !1, lock: (e, t, n) => n() } }),
  f = `xnihil-media`,
  p = s(d, u),
  m = [
    [`ofd`, `OFD`, `online fiction digest`, `#ffd400`, `#111111`],
    [`ofd-quote`, `OFD Q`, `OFD quote`, `#ffd400`, `#111111`, 1],
    [`feature`, `FT`, `feature`, `#1a2bff`, `#ffffff`],
    [`feature-quote`, `FT Q`, `feature quote`, `#1a2bff`, `#1a2bff`, 1],
    [`feature-art`, `FT A`, `feature artwork`, `#8ea2ff`, `#0b1580`],
    [`review`, `RV`, `review`, `#14935a`, `#ffffff`],
    [`inserts`, `INS`, `inserts`, `#ff4fa3`, `#ffffff`],
    [`adv`, `ADV`, `advertising`, `#e5160a`, `#ffffff`],
    [`photo`, `PH`, `pure photo`, `#111111`, `#ffffff`],
    [`artwork`, `ART`, `pure artwork`, `#ff7a00`, `#111111`],
    [`printed`, `PM`, `printed matter`, `#c9a26b`, `#111111`],
  ],
  h = () => m.concat(((O() || {}).types || []).map((e) => [e.key, e.code, e.name, e.bg, e.fg, +!!e.outline])),
  g = (e) => h().find((t) => t[0] === e),
  _ = (e) => {
    let t = /^#([0-9a-f]{6})$/i.test(e || ``) ? e : `#000000`,
      n = parseInt(t.slice(1, 3), 16),
      r = parseInt(t.slice(3, 5), 16),
      i = parseInt(t.slice(5, 7), 16);
    return n * 0.299 + r * 0.587 + i * 0.114 > 150 ? `#111111` : `#ffffff`;
  };
function ee(e, t, n) {
  let r = v(n),
    i = h().map((e) => ({
      label: (r === e[0] ? `✓ ` : `   `) + e[1] + ` · ` + e[2],
      fn: () => {
        (Z(n, `ptype`, e[0]), Q());
      },
    }));
  (i.push(
    `-`,
    {
      label: `no type`,
      fn: () => {
        (Z(n, `ptype`, `none`), Q());
      },
    },
    {
      label: `+ new type…`,
      fn: () => {
        ((T.sel = n.id),
          (T.selPlan = ``),
          (T.newType = !0),
          J(),
          setTimeout(() => {
            let e = x(`#nt-code`);
            e && e.focus();
          }, 30));
      },
    },
  ),
    c(e, t, i));
}
function te(e) {
  let t = ((e.src === `piece` ? N(e) + ` ` : ``) + ` ` + String(e.caption || (e.src === `piece` ? M(e) : ``)).slice(0, 240)).toLowerCase(),
    n = /quote|citazione|pull/.test(t);
  return /\bofd\b|online fiction digest/.test(t)
    ? n
      ? `ofd-quote`
      : `ofd`
    : /review|recensione/.test(t)
      ? `review`
      : /feature/.test(t)
        ? n
          ? `feature-quote`
          : /artwork|illustra/.test(t)
            ? `feature-art`
            : `feature`
        : /\badv\b|advert|sponsor/.test(t)
          ? `adv`
          : /\binserts?\b/.test(t)
            ? `inserts`
            : /printed matter|in print|stampat|\bprint\b|printed/.test(t)
              ? `printed`
              : /artwork|illustrazione|illustration/.test(t)
                ? `artwork`
                : /photograph|\bphoto\b|\bfoto\b/.test(t)
                  ? `photo`
                  : ``;
}
function v(e) {
  return !e || e.ptype === `none` ? `` : e.ptype || te(e);
}
function y(e, t) {
  let n = g(v(e));
  if (!n) return ``;
  let r = !e.ptype,
    i = n[5] ? `background:#ffffff;color:` + n[4] + `;border-color:` + n[3] : `background:` + n[3] + `;color:` + n[4] + `;border-color:` + n[3];
  return (
    `<b class="ptag` +
    (t ? ` ` + t : ``) +
    (r ? ` guess` : ``) +
    `" style="` +
    i +
    `" title="` +
    C(n[2]) +
    (r ? `, guessed from the name: open the post to confirm or change it` : ``) +
    `">` +
    C(n[1]) +
    `</b>`
  );
}
var b = [
    [`idea`, `idea`],
    [`draft`, `in progress`],
    [`ready`, `ready`],
    [`scheduled`, `scheduled`],
    [`posted`, `posted`],
    [`discarded`, `discarded`], // kept in the grid with a red cross over it
  ],
  ne = [
    [`34`, `3:4 (profile now)`],
    [`45`, `4:5`],
    [`11`, `1:1`],
  ],
  x = (e, t = document) => t.querySelector(e),
  S = (e, t = document) => [...t.querySelectorAll(e)],
  C = (e) => String(e ?? ``).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  w = (e = ``) => e + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4),
  T = {
    feeds: [],
    items: [],
    thumbs: {},
    pieces: [],
    cur: ``,
    sel: ``,
    tab: `pieces`,
    q: ``,
    view: `grid`,
    filter: [], // statuses shown; empty means all
    me: ``,
    email: ``,
    slide: 0,
    people: {},
    showArch: !1,
    editProfile: !1,
    plan: [],
    selPlan: ``,
    month: ``,
    ftype: ``,
    showTags: !0,
    calShow: { instagram: !0, site: !0, substack: !0, due: !0 },
  },
  E = 0;
function D(e) {
  let t = x(`.toast`);
  (t || ((t = document.createElement(`div`)), (t.className = `toast`), document.body.appendChild(t)),
    (t.textContent = e),
    (t.hidden = !1),
    clearTimeout(E),
    (E = setTimeout(() => (t.hidden = !0), 2600)));
}
// instagram: the ig edge function connects an account to a grid and publishes the queued posts at their date and time (a cron, every minute)
async function igCall(e) {
  let t = await d.functions.invoke(`ig`, { body: e });
  if (t.error) {
    let e = null;
    try {
      e = t.error.context && t.error.context.json ? await t.error.context.json() : null;
    } catch {}
    throw new Error((e && e.error) || t.error.message || `error`);
  }
  if (t.data && t.data.error) throw new Error(t.data.error);
  return t.data;
}
// connect a grid: with Buffer set up, pick one of its instagram channels; else the instagram login of the meta route
async function igConnect(e, t) {
  try {
    let n = await igCall({ action: `status` });
    if (n.buffer) {
      D(`reading the channels of buffer…`);
      let { channels: ch } = await igCall({ action: `channels` }),
        r = (ch || []).filter((e) => e.service === `instagram`);
      if (!r.length) {
        D(`no instagram channel in buffer`);
        return;
      }
      let i = t ? t.getBoundingClientRect() : { left: 40, bottom: 120 };
      c(
        i.left,
        i.bottom + 4,
        r.map((t) => ({
          label: `@` + t.name + (t.org ? ` · ` + t.org : ``) + (t.disconnected ? ` · disconnected in buffer` : ``),
          fn: async () => {
            try {
              let n = await igCall({ action: `link`, feed: e.id, channel: t.id });
              ((e.ig = n.ig), J(), D(`@` + t.name + ` linked to ` + (e.name || `the grid`)));
            } catch (e) {
              D(`buffer: ` + e.message);
            }
          },
        })),
      );
      return;
    }
    if (!n.meta) {
      D(`instagram is not set up yet`);
      return;
    }
    D(`opening instagram…`);
    let r = await igCall({ action: `start`, feed: e.id });
    location.href = r.url;
  } catch (e) {
    D(`instagram: ` + e.message);
  }
}
// a change of date, time or caption while the post sits in buffer: back to queued, the next minute replaces the buffer post
function igTouch(e) {
  e.ig && e.ig.via === `buffer` && e.ig.state === `wait` && (e.ig = { ...e.ig, state: `queued` });
}
var igDay = (e) => (e ? new Date(e).toLocaleDateString(`en-GB`, { day: `numeric`, month: `short`, year: `numeric` }).toLowerCase() : ``),
  igWhen = (e) => (e ? new Date(e).toLocaleString(`en-GB`, { day: `numeric`, month: `short`, hour: `2-digit`, minute: `2-digit` }).toLowerCase() : ``),
  igFeedOf = (e) => {
    let t = T.feeds.find((t) => t.id === e.feed);
    return t && t.ig ? t : null;
  },
  igDue = (e) => {
    if (!e.date) return !1;
    let t = new Date(),
      n = (e) => String(e).padStart(2, `0`),
      r = t.getFullYear() + `-` + n(t.getMonth() + 1) + `-` + n(t.getDate());
    return e.date < r || (e.date === r && (e.time || `00:00`) <= n(t.getHours()) + `:` + n(t.getMinutes()));
  },
  isJpeg = (e) => /jpe?g/i.test(e.mime || ``) || /\.jpe?g$/i.test(e.path || ``);
// the files instagram will get: for a piece the render made by x-nihil (current when made after the last change of the piece); for uploads jpeg images and videos, or the jpeg copies
function renderState(e) {
  let t = e.render || [];
  if (e.src === `piece`) {
    if (!t.length) return { ok: !1, text: `no render yet` };
    let n = T.thumbs[e.board],
      r = !!(n && n._at && e.renderOf && n._at > e.renderOf);
    return { ok: !r, text: t.length + (t.length === 1 ? ` file` : ` files`) + ` · ` + igWhen(e.renderAt) + (r ? ` · the piece changed since` : ``) };
  }
  let n = e.media || [];
  if (t.length) return { ok: !0, text: t.length + (t.length === 1 ? ` file` : ` files`) + ` · ` + igWhen(e.renderAt) };
  let r = n.filter((e) => e.kind === `image` && !isJpeg(e));
  return r.length ? { ok: !1, convert: !0, text: r.length + ` not jpeg` } : { ok: !0, text: n.length + (n.length === 1 ? ` file` : ` files`) };
}
function igBlock(e) {
  let t = igFeedOf(e),
    n = e.ig || {},
    r = renderState(e),
    i = e.date ? Y(e.date) + (e.time ? ` ` + e.time : ``) : ``,
    a,
    o = ``;
  if (n.state === `posted`) a = `posted ` + igWhen(n.at) + (n.permalink ? ` · <a href="` + C(n.permalink) + `" target="_blank" rel="noopener">open</a>` : ``);
  else if (!t) ((a = `grid not connected`), (o = `<button class="btn small p" id="ig-conn">connect</button>`));
  else if (n.state === `error`) ((a = `error · ` + C(n.error || ``)), (o = `<button class="btn small" id="ig-retry">try again</button><button class="btn small" id="ig-off">take off the queue</button>`));
  else if (n.state === `wait`) ((a = n.via === `buffer` ? (igDue(e) ? `posting…` : `in buffer · posts ` + i) : `publishing…`), (o = `<button class="btn small" id="ig-off">take off the queue</button>`));
  else if (n.state === `queued`) ((a = igDue(e) ? `posting within a minute` : `to the queue within a minute · posts ` + i), (o = `<button class="btn small" id="ig-off">take off the queue</button>`));
  else ((a = e.date && e.time ? `not queued · ` + i : `no date and time yet`), (o = `<button class="btn small p" id="ig-q">schedule on instagram</button><button class="btn small" id="ig-now">post now</button>`));
  let s =
    n.state === `posted` || (e.src !== `piece` && !r.convert && !(e.render || []).length)
      ? ``
      : `<div class="row"><label>files</label><span>` +
        C(r.text) +
        `</span>` +
        (e.src === `piece` ? `<button class="btn small" id="ig-render">` + ((e.render || []).length ? `render again` : `render`) + `</button>` : r.convert ? `<button class="btn small" id="ig-conv">make jpeg copies</button>` : ``) +
        `</div>`;
  return `<div class="row"><label>instagram</label><span class="igst">` + a + `</span></div>` + (o ? `<div class="row"><label></label>` + o + `</div>` : ``) + s;
}
async function igRun(e) {
  try {
    let t = await igCall({ action: `run`, item: e.id });
    t.ig && ((e.ig = t.ig), t.ig.state === `posted` && (e.status = `posted`));
  } catch (t) {
    D(`instagram: ` + t.message);
  }
  J();
}
// the date and time as the fields show them: safari can leave a typed time in the field without sending change (the post kept no time and could not be scheduled)
function igSync(e) {
  let d = x(`#f-date`),
    t = x(`#f-time`),
    c = !1;
  (d && d.value && d.value !== e.date && ((e.date = d.value), (c = !0)), t && t.value && t.value !== e.time && ((e.time = t.value), (c = !0)));
  return c;
}
function igBox(e) {
  let b = x(`#igb`);
  b && ((b.innerHTML = igBlock(e)), igWire(e));
}
function igWire(e) {
  let t = x(`#ig-q`);
  t &&
    (t.onclick = async () => {
      igSync(e);
      if (!e.date || !e.time) {
        D(`set a date and a time first`);
        let f = x(e.date ? `#f-time` : `#f-date`);
        f && f.focus();
        return;
      }
      if (!renderState(e).ok) {
        D(e.src === `piece` ? `render the post first` : `make the jpeg copies first`);
        return;
      }
      ((e.ig = { state: `queued`, by: T.me, error: `` }), (e.status = `scheduled`), await I(e), J(), igDue(e) && (D(`posting…`), await igRun(e)));
    });
  let nw = x(`#ig-now`);
  nw &&
    (nw.onclick = async () => {
      if (!renderState(e).ok) {
        D(e.src === `piece` ? `render the post first` : `make the jpeg copies first`);
        return;
      }
      let t = igFeedOf(e);
      if (!confirm(`post now on @` + ((t && t.ig && t.ig.username) || `instagram`) + `?`)) return;
      let n = new Date(),
        r = (e) => String(e).padStart(2, `0`);
      ((e.date = n.getFullYear() + `-` + r(n.getMonth() + 1) + `-` + r(n.getDate())), (e.time = r(n.getHours()) + `:` + r(n.getMinutes())), (e.ig = { state: `queued`, by: T.me, error: `` }), (e.status = `scheduled`), await I(e), J(), D(`posting…`), await igRun(e));
    });
  let n = x(`#ig-off`);
  n &&
    (n.onclick = async () => {
      if (e.ig && e.ig.post) {
        try {
          let t = await igCall({ action: `unqueue`, item: e.id });
          ((e.ig = t.ig), Q());
        } catch (t) {
          D(`buffer: ` + t.message);
        }
        return;
      }
      ((e.ig = { ...(e.ig || {}), state: ``, container: ``, children: [], error: `` }), await I(e), Q());
    });
  let r = x(`#ig-retry`);
  r &&
    (r.onclick = async () => {
      ((e.ig = { ...(e.ig || {}), state: `queued`, container: ``, children: [], error: `` }), await I(e), Q(), igDue(e) && (await igRun(e)));
    });
  let cn = x(`#ig-conn`);
  cn && (cn.onclick = () => igConnect(T.feeds.find((t) => t.id === e.feed) || O(), cn));
  let i = x(`#ig-render`);
  i && (i.onclick = () => window.open(`/x-nihil/?id=` + encodeURIComponent(e.board) + `&render=` + encodeURIComponent(e.id), `xn-` + e.board));
  let a = x(`#ig-conv`);
  a && (a.onclick = () => igConvert(e, a));
}
// jpeg copies of the uploaded images (png, webp…) for instagram; videos go as they are
async function igConvert(e, t) {
  let n = e.media || [],
    r = [],
    i = 0;
  t.disabled = !0;
  try {
    for (let a of n) {
      if (a.kind !== `image` || isJpeg(a)) {
        r.push({ path: a.path, kind: a.kind, mime: a.mime || `` });
        continue;
      }
      t.textContent = `jpeg ` + ++i;
      let { data: n, error: o } = await d.storage.from(f).download(a.path);
      if (o) throw o;
      let s = await createImageBitmap(n),
        c = document.createElement(`canvas`);
      ((c.width = s.width), (c.height = s.height));
      let l = c.getContext(`2d`);
      ((l.fillStyle = `#fff`), l.fillRect(0, 0, c.width, c.height), l.drawImage(s, 0, 0));
      let u = await new Promise((e) => c.toBlob(e, `image/jpeg`, 0.92)),
        p = `feed/` + e.feed + `/render/` + e.id + `/` + String(r.length + 1).padStart(2, `0`) + `.jpg`,
        { error: m } = await d.storage.from(f).upload(p, u, { contentType: `image/jpeg`, upsert: !0 });
      if (m) throw m;
      r.push({ path: p, kind: `image`, mime: `image/jpeg`, w: c.width, h: c.height });
    }
    ((e.render = r), (e.renderAt = new Date().toISOString()), await I(e), Q(), D(i + ` jpeg ` + (i === 1 ? `copy` : `copies`) + ` made`));
  } catch (e) {
    (D(`jpeg: ` + (e.message || e)), (t.disabled = !1), (t.textContent = `make jpeg copies`));
  }
}
var O = () => T.feeds.find((e) => e.id === T.cur) || null,
  re = (e) => {
    let t = (((e && e.handle) || ``) + ` ` + ((e && e.name) || ``) + ` ` + ((e && e.displayName) || ``)).toLowerCase();
    return ``;
  };
async function ie() {
  let e = O(),
    t = re(e);
  if (!e || !t) return;
  let n = new Set(T.items.filter((t) => t.feed === e.id && t.board).map((e) => e.board)),
    r = T.pieces.filter((e) => n.has(e.id) && !e.branch && !(e.visibleTo || []).length && !(e.with || []).length);
  for (let e of r) {
    let { error: n } = await d.rpc(`patch_doc`, { tbl: `boards`, doc_id: e.id, patch: { branch: t } });
    n || (e.branch = t);
  }
}
var k = () => T.items.filter((e) => e.feed === T.cur).sort((e, t) => t.order - e.order),
  A = (e) => T.items.find((t) => t.id === e);
// the order of the grid and of the list, newest or oldest first, remembered per view (the grid starts as the profile, newest first; the list as before, oldest first)
function ord(v) {
  v = v || (T.view === `list` ? `list` : `grid`);
  let s = ``;
  try {
    s = localStorage.getItem(`xn.ord.` + v) || ``;
  } catch {}
  return s || (v === `list` ? `old` : `new`);
}
var gridOld = () => T.view === `grid` && ord(`grid`) === `old`;
// the thumbnails are data urls, a few tens of kB each and hundreds in a grid: shown as blob urls the grid's html stays small and the pictures decode off the main thread
// (with data urls an ipad froze when a grid of 638 posts was scrolled fast). one blob per picture, kept for the page
var tbC = new Map();
function tb(u) {
  if (!u || !/^data:/.test(u)) return u;
  let r = tbC.get(u);
  if (r) return r;
  try {
    let i = u.indexOf(`,`),
      m = u.slice(5, i),
      s = /;base64$/.test(m) ? atob(u.slice(i + 1)) : decodeURIComponent(u.slice(i + 1)),
      a = new Uint8Array(s.length);
    for (let k = 0; k < s.length; k++) a[k] = s.charCodeAt(k);
    r = URL.createObjectURL(new Blob([a], { type: m.replace(/;base64$/, ``) || `image/jpeg` }));
  } catch {
    r = u;
  }
  return (tbC.set(u, r), r);
}
function j(e) {
  if (e.src === `piece`) {
    let t = T.thumbs[e.board];
    return !t || !t.thumbs || !t.thumbs.length ? e.thumbs || [] : e.slide == null ? t.thumbs : [t.thumbs[e.slide]].filter(Boolean);
  }
  return e.thumbs || [];
}
function ae(e) {
  if (e.src === `piece` && !(T.thumbs[e.board] || {}).thumbs && e.kind) return e.kind;
  if (e.src === `piece`) {
    let t = T.thumbs[e.board];
    return t && t.kind === `video` ? `reel` : e.slide == null && t && t.thumbs && t.thumbs.length > 1 ? `carousel` : `post`;
  }
  return e.kind || `post`;
}
function M(e) {
  let t = T.thumbs[e.board];
  return !t || !t.caption ? `` : t.caption[(e.slide == null ? 0 : e.slide) + 1] || ``;
}
function N(e) {
  let t = T.pieces.find((t) => t.id === e.board);
  return (t && t.name) || (T.thumbs[e.board] || {}).name || `piece`;
}
async function oe() {
  let { data: e } = await d.auth.getSession();
  if (!e || !e.session) {
    location.href = `/`;
    return;
  }
  T.email = String(e.session.user.email || ``).toLowerCase();
  // the thumbnails come apart, in slices of 40 pieces (one query for all of them grew past the statement timeout of the database and the grid came up without pictures):
  // first the pieces in the feeds, so the grid can draw, then every other piece in the background for the add list
  // the posts carry their thumbnails, so all the grids together are megabytes: the grid that opens is read first, the others after it is drawn (all at once when ?add= has to look in every grid)
  // the same choice as T.cur below (grids sorted by name): the grid read first must be the one drawn, or the page shows an empty grid until all the others have arrived
  let firstOf = (n) => {
      let f = (n.data || []).map((e) => ({ id: e.id, ...e.data })).sort((e, t) => String(e.name).localeCompare(String(t.name))),
        q = new URLSearchParams(location.search),
        l = ``;
      try {
        l = localStorage.getItem(`xn.feed`) || ``;
      } catch {}
      return q.get(`add`) ? `` : (f.find((e) => e.id === q.get(`f`)) || f.find((e) => e.id === l && !e.archived) || f.find((e) => !e.archived) || f[0] || {}).id || ``;
    },
    itemsQ = () => d.from(`xn_feed_items`).select(`id,data,updated_at,updated_by`),
    [t, n, a, o, s] = await Promise.all([
      d.from(`members`).select(`email,person`),
      d.from(`xn_feeds`).select(`id,data`),
      d.from(`boards`).select(`id,data,updated_at`),
      d.from(`people`).select(`id,data`),
      d.from(`xn_plan`).select(`id,data,updated_at,updated_by`),
    ]),
    first = firstOf(n),
    r = await (first ? itemsQ().eq(`data->>feed`, first) : itemsQ());
  (r.error && first && ((first = ``), (r = await itemsQ())), (T.partial = !!first));
  // the other grids, once this one is drawn; a post already here (from realtime) is kept as it is
  let loadRest = async () => {
    if (!first) return;
    let rest = await itemsQ().neq(`data->>feed`, first);
    rest.error && (await new Promise((ok) => setTimeout(ok, 1500)), (rest = await itemsQ().neq(`data->>feed`, first)));
    (rest.data || []).forEach((e) => T.items.some((t) => t.id === e.id) || P(e));
    rest.error || (T.partial = !1);
    await thumbsFor([...new Set((rest.data || []).filter((e) => e.data && e.data.src === `piece` && e.data.board && !T.thumbs[e.data.board]).map((e) => e.data.board))]);
    ce();
  };
  let i = { data: [] };
  ((T.plan = (s.data || []).map((e) => ({ id: e.id, ...e.data, _at: e.updated_at, _by: e.updated_by }))),
    (T.me = ((t.data || []).find((e) => String(e.email).toLowerCase() === T.email) || {}).person || ``),
    (o.data || []).forEach((e) => (T.people[e.id] = (e.data && e.data.name) || e.id)),
    (T.feeds = (n.data || []).map((e) => ({ id: e.id, ...e.data })).sort((e, t) => String(e.name).localeCompare(String(t.name)))),
    (T.items = (r.data || []).map((e) => ({ id: e.id, ...e.data, _at: e.updated_at, _by: e.updated_by }))),
    (i.data || []).forEach((e) => (T.thumbs[e.id] = e.data)),
    (T.pieces = (Array.isArray(a.data) ? a.data : [])
      .filter((e) => e.data && e.data.tool === `xnihil`)
      .map((e) => ({ id: e.id, ...e.data, _at: e.updated_at }))
      .sort((e, t) => String(t._at).localeCompare(String(e._at)))));
  await thumbsFor([...new Set(T.items.filter((e) => e.src === `piece` && e.board).map((e) => e.board))]);
  let c = new URLSearchParams(location.search).get(`f`),
    l = ``;
  try {
    ((l = localStorage.getItem(`xn.feed`) || ``), (T.showTags = localStorage.getItem(`xn.tags`) !== `0`));
  } catch {}
  ((T.cur = (T.feeds.find((e) => e.id === c) || T.feeds.find((e) => e.id === l && !e.archived) || T.feeds.find((e) => !e.archived) || T.feeds[0] || {}).id || ``),
    new URLSearchParams(location.search).get(`new`) &&
      setTimeout(async () => {
        if (await ue()) {
          try {
            localStorage.setItem(`xn.feed`, T.cur);
          } catch {}
          J();
        }
        history.replaceState(null, ``, location.pathname + (T.cur ? `?f=` + T.cur : ``));
      }, 400));
  let u = new URLSearchParams(location.search).get(`add`);
  if (u && T.cur) {
    let e = T.pieces.find((e) => e.id === u),
      t = T.items.filter((e) => e.src === `piece` && e.board === u);
    if (t.length) {
      let e = t.find((e) => e.feed === T.cur) || t[0];
      ((T.cur = e.feed), (T.sel = e.id), setTimeout(() => D(`already in ` + ((O() || {}).name || `this grid`) + `: shown here`), 50));
    } else e && T.feeds.filter((e) => !e.archived).length > 1 ? (T.askAdd = { id: u, name: e.name || `piece` }) : e && (T.addNow = e);
    try {
      localStorage.setItem(`xn.feed`, T.cur);
    } catch {}
    history.replaceState(null, ``, location.pathname + `?f=` + T.cur);
  }
  if ((J(), F(), ie().catch(() => {}), T.addNow)) {
    let e = T.addNow;
    ((T.addNow = null), B(e));
  }
  loadRest()
    .catch(() => {})
    .then(() => thumbsFor(T.pieces.map((e) => e.id).filter((e) => !T.thumbs[e])))
    .then(() => ce());
}
// the thumbnails of these pieces, 40 at a time; a slice that fails is retried once, then left out
async function thumbsFor(ids) {
  for (let i = 0; i < ids.length; i += 40) {
    let part = ids.slice(i, i + 40), r = await d.from(`xn_thumbs`).select(`id,data,updated_at`).in(`id`, part);
    if (r.error) { await new Promise((ok) => setTimeout(ok, 1500)); r = await d.from(`xn_thumbs`).select(`id,data,updated_at`).in(`id`, part); }
    (r.data || []).forEach((e) => (T.thumbs[e.id] = { ...e.data, _at: e.updated_at }));
  }
}
function se(e) {
  let t = T.askAdd;
  if (((T.askAdd = null), !t)) {
    J();
    return;
  }
  if (e) {
    ((T.cur = e), (T.sel = ``));
    try {
      localStorage.setItem(`xn.feed`, T.cur);
    } catch {}
    history.replaceState(null, ``, location.pathname + `?f=` + T.cur);
  }
  J();
  let n = T.pieces.find((e) => e.id === t.id);
  e && n && B(n);
}
function P(e) {
  let t = T.items.findIndex((t) => t.id === e.id),
    n = { id: e.id, ...e.data, _at: e.updated_at, _by: e.updated_by };
  if (t < 0) {
    T.items.push(n);
    return;
  }
  let r = T.items[t];
  (Object.keys(r).forEach((e) => {
    e in n || delete r[e];
  }),
    Object.assign(r, n));
}
function F() {
  d.channel(`feeds`)
    .on(`postgres_changes`, { event: `*`, schema: `public`, table: `xn_feed_items` }, (e) => {
      let t = e.new && e.new.id ? e.new : null,
        n = e.old;
      if (e.eventType === `DELETE`) ((T.items = T.items.filter((e) => e.id !== n.id)), T.sel === n.id && (T.sel = ``), H.it && H.it.id === n.id && G());
      else if (t && !t.data) {
        d.from(`xn_feed_items`)
          .select(`id,data,updated_at,updated_by`)
          .eq(`id`, t.id)
          .maybeSingle()
          .then((e) => {
            e.data && (P(e.data), ce());
          });
        return;
      } else t && P(t);
      ce();
    })
    .on(`postgres_changes`, { event: `*`, schema: `public`, table: `xn_plan` }, (e) => {
      if (e.eventType === `DELETE`) ((T.plan = T.plan.filter((t) => t.id !== e.old.id)), T.selPlan === e.old.id && (T.selPlan = ``));
      else if (e.new && e.new.id) {
        let t = { id: e.new.id, ...e.new.data, _at: e.new.updated_at, _by: e.new.updated_by },
          n = T.plan.findIndex((t) => t.id === e.new.id);
        if (n < 0) T.plan.push(t);
        else {
          let e = T.plan[n];
          (Object.keys(e).forEach((n) => {
            n in t || delete e[n];
          }),
            Object.assign(e, t));
        }
      }
      ce();
    })
    .on(`postgres_changes`, { event: `*`, schema: `public`, table: `xn_feeds` }, (e) => {
      if (e.eventType === `DELETE`) T.feeds = T.feeds.filter((t) => t.id !== e.old.id);
      else if (e.new && e.new.id) {
        let t = T.feeds.findIndex((t) => t.id === e.new.id),
          n = { id: e.new.id, ...e.new.data };
        t >= 0 ? (T.feeds[t] = n) : T.feeds.push(n);
      }
      ce();
    })
    .subscribe();
}
function ce() {
  let e = document.activeElement;
  e && /textarea|input/i.test(e.tagName) && e.closest(`#fpanel`) ? X() : J();
}
async function I(e) {
  if (!T.items.some((t) => t.id === e.id)) return !1;
  let { id: t, _at: n, _by: r, ...i } = e,
    { error: a } = await d.from(`xn_feed_items`).upsert({ id: t, data: i });
  return !a || (D(`not saved: ` + a.message), !1);
}
async function le(e) {
  let t = T.items.slice();
  ((T.items = T.items.filter((t) => t.id !== e.id)), T.sel === e.id && (T.sel = ``), H.it && H.it.id === e.id && G(), J());
  let { error: n } = await d.from(`xn_feed_items`).delete().eq(`id`, e.id);
  if (n) {
    ((T.items = t), J(), D(`not removed: ` + n.message));
    return;
  }
  let r = new Set(T.items.flatMap((e) => (e.media || []).concat(e.render || []).map((e) => e.path))),
    i = [...new Set((e.media || []).concat(e.render || []).map((e) => e.path))].filter((e) => !r.has(e));
  // while the other grids are still coming, a file that one of their posts may share is left in storage
  i.length && !T.partial && (await d.storage.from(f).remove(i));
}
async function ue() {
  let e = prompt(`name of the new grid (the account)`);
  if (!e || !e.trim()) return !1;
  let t = {
    id: w(`f-`),
    name: e.trim(),
    handle: e
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9._]+/g, ``),
    crop: `34`,
  };
  return (T.feeds.push(t), (T.cur = t.id), await L(t), !0);
}
async function L(e) {
  let { id: t, ...n } = e,
    { error: r } = await d.from(`xn_feeds`).upsert({ id: t, data: n });
  r && D(`not saved: ` + r.message);
}
var R = ``;
async function de(e) {
  if (R || !e) return;
  let t;
  try {
    t = JSON.parse(await e.text());
  } catch {
    D(`not a json file`);
    return;
  }
  let n = (e) => (e && typeof e == `object` && e.id ? [e] : Array.isArray(e) ? e.filter((e) => e && e.id) : []),
    r = n(t && (t.feed || t.feeds)),
    i = Array.isArray(t && t.posts) ? t.posts : [];
  if (!r.length && !i.length) {
    D(`not a grid file: it needs feed and posts`);
    return;
  }
  let a = i.length,
    o = (e) => {
      R = e;
      let t = x(`#fb-imp`);
      t && ((t.textContent = e), (t.disabled = !0));
    },
    s = async (e, t) => {
      let n = await d.from(e).upsert(t);
      if (
        (n.error &&
          /57014|timeout|fetch|5\d\d/i.test(String(n.error.code) + ` ` + n.error.message) &&
          (await new Promise((e) => setTimeout(e, 2500)), (n = await d.from(e).upsert(t))),
        n.error)
      )
        throw Error(e + ` ` + t.id + `: ` + n.error.message);
    },
    c = 0;
  try {
    o(`importing…`);
    for (let e of r) await s(`xn_feeds`, e);
    for (let e of i)
      if (e && typeof e == `object`) {
        for (let t of n(e.board)) await s(`boards`, t);
        for (let t of n(e.content)) await s(`xn_content`, t);
        for (let t of n(e.layers)) await s(`xn_layers`, t);
        for (let t of n(e.thumbs)) await s(`xn_thumbs`, t);
        for (let t of n(e.item)) await s(`xn_feed_items`, t);
        (c++, o(c + ` / ` + a));
      }
  } catch (e) {
    (D(`import stopped at ` + c + ` of ` + a + `: ` + ((e && e.message) || e)), console.error(`[import]`, e));
  }
  if (
    (r.forEach((e) => {
      let t = { id: e.id, ...(e.data || {}) },
        n = T.feeds.findIndex((e) => e.id === t.id);
      n >= 0 ? (T.feeds[n] = t) : T.feeds.push(t);
    }),
    i.slice(0, c).forEach((e) => {
      (n(e.thumbs).forEach((e) => (T.thumbs[e.id] = e.data)),
        n(e.item).forEach((e) => P({ id: e.id, data: e.data || {} })),
        n(e.board).forEach((e) => {
          e.data && e.data.tool === `xnihil` && !T.pieces.some((t) => t.id === e.id) && T.pieces.unshift({ id: e.id, ...e.data });
        }));
    }),
    (R = ``),
    r.length)
  ) {
    ((T.cur = r[0].id), (T.sel = ``));
    try {
      localStorage.setItem(`xn.feed`, T.cur);
    } catch {}
    history.replaceState(null, ``, location.pathname + `?f=` + T.cur);
  }
  (J(), c === a && D(a + (a === 1 ? ` post` : ` posts`) + ` imported` + (r.length ? ` into ` + ((r[0].data || {}).name || `the grid`) : ``)));
}
function fe() {
  let e = document.createElement(`input`);
  ((e.type = `file`), (e.accept = `.json,application/json`), (e.onchange = () => de(e.files[0])), e.click());
}
var pe = (e) =>
  new Promise((t, n) => {
    let r = new Image();
    ((r.crossOrigin = `anonymous`), (r.onload = () => t(r)), (r.onerror = () => n(Error(`image`))), (r.src = e));
  });
function me(e, t) {
  let n = document.createElement(`a`);
  ((n.href = URL.createObjectURL(e)),
    (n.download = t),
    document.body.appendChild(n),
    n.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(n.href), n.remove());
    }, 4e3));
}
var z = !1;
async function he(e) {
  let t = O();
  if (!t || z) return;
  let n = k().filter((e) => sf(e) && Me(e) && !e.hidden);
  if (!n.length) {
    D(`nothing to export`);
    return;
  }
  z = !0;
  let i = x(`#fb-exp`);
  i && ((i.disabled = !0), (i.textContent = `making…`));
  try {
    let a = { 34: 4 / 3, 45: 5 / 4, 11: 1 }[t.crop || `34`] || 4 / 3,
      o = Math.round(360 * a),
      s = Math.ceil(n.length / 3),
      c = 1086,
      l = s * o + (s - 1) * 3,
      u = document.createElement(`canvas`);
    ((u.width = c), (u.height = l));
    let d = u.getContext(`2d`);
    ((d.fillStyle = `#ffffff`), d.fillRect(0, 0, c, l));
    for (let e = 0; e < n.length; e++) {
      let t = n[e],
        r = j(t)[0],
        a = (e % 3) * 363,
        s = Math.floor(e / 3) * (o + 3);
      if (((d.fillStyle = `#ededed`), d.fillRect(a, s, 360, o), r)) {
        try {
          let e = await pe(r),
            t = Math.max(360 / e.naturalWidth, o / e.naturalHeight),
            n = e.naturalWidth * t,
            i = e.naturalHeight * t;
          (d.save(), d.beginPath(), d.rect(a, s, 360, o), d.clip(), d.drawImage(e, a + (360 - n) / 2, s + (o - i) / 2, n, i), d.restore());
        } catch {}
        i && (i.textContent = e + 1 + ` / ` + n.length);
      }
      if (t.status === `discarded`) {
        // the red cross of a discarded post
        (d.save(), (d.strokeStyle = `#e5160a`), (d.lineWidth = 6), (d.lineCap = `square`), d.beginPath(), d.moveTo(a + 10, s + 10), d.lineTo(a + 350, s + o - 10), d.moveTo(a + 350, s + 10), d.lineTo(a + 10, s + o - 10), d.stroke(), d.restore());
      }
    }
    let f =
      String(t.handle || t.name || `grid`)
        .replace(/[^a-z0-9._-]+/gi, `-`)
        .replace(/^-+|-+$/g, ``) + `-grid`;
    if (e === `png`)
      await new Promise((e) =>
        u.toBlob((t) => {
          (t && me(t, f + `.png`), e());
        }, `image/png`),
      );
    else {
      let { jsPDF: e } = await r(async () => {
          let { jsPDF: e } = await import(`./jspdf.es.min.js`);
          return { jsPDF: e };
        }, []),
        t = 0.5,
        n = (o + 3) * t,
        i = Math.max(1, Math.floor(14e3 / n)),
        a = Math.ceil(s / i),
        l = null;
      for (let n = 0; n < a; n++) {
        let r = n * i,
          a = Math.min(s, r + i),
          d = r * (o + 3),
          f = (a - r) * o + (a - r - 1) * 3,
          p = f * t,
          m = document.createElement(`canvas`);
        ((m.width = c),
          (m.height = f),
          m.getContext(`2d`).drawImage(u, 0, d, c, f, 0, 0, c, f),
          l ? l.addPage([543, p], 543 > p ? `l` : `p`) : (l = new e({ orientation: 543 > p ? `l` : `p`, unit: `pt`, format: [543, p], compress: !0 })),
          l.addImage(m.toDataURL(`image/jpeg`, 0.92), `JPEG`, 0, 0, 543, p));
      }
      l.save(f + `.pdf`);
    }
    D(n.length + (n.length === 1 ? ` post` : ` posts`) + ` in one ` + e);
  } catch (e) {
    (D(`export failed: ` + ((e && e.message) || e)), console.error(`[export]`, e));
  }
  ((z = !1), i && ((i.disabled = !1), (i.textContent = `export…`)));
}
function ge(e, t) {
  c(e, t, [
    { label: `png, one picture`, fn: () => he(`png`) },
    { label: `pdf, one page`, fn: () => he(`pdf`) },
  ]);
}
var _e = () => Math.max(0, ...k().map((e) => e.order || 0)) + 1;
function B(e, t) {
  if (!e) return;
  let n = k().filter((t) => t.src === `piece` && t.board === e.id).length;
  if (n && !confirm(`this piece is already in the feed (` + n + (n > 1 ? ` posts` : ` post`) + `). add it again?`)) return;
  let r = T.thumbs[e.id],
    i = r && r.thumbs ? r.thumbs.length : 1,
    a = _e(),
    o = (t, n) => ({ id: w(`fi`), feed: T.cur, order: n, src: `piece`, board: e.id, slide: t, caption: ``, date: ``, time: ``, status: `draft`, note: ``, by: T.me }),
    s = [];
  if (t && i > 1) for (let e = 0; e < i; e++) s.push(o(e, a + i - e));
  else s = [o(r && r.kind !== `video` && i === 1 ? 0 : null, a)];
  (T.items.push(...s),
    (T.sel = s[0].id),
    J(),
    s.forEach(I),
    D(s.length > 1 ? s.length + ` posts added, in the order that keeps the grid together` : `added to the feed`));
}
async function ve(e, t) {
  if (((e = [...e].filter((e) => /^(image|video)\//.test(e.type) || o(e))), e.some(o))) {
    D(`converting iphone pictures…`);
    let t = [];
    for (let n of e) t.push(await i(n).catch(() => n));
    e = t;
  }
  if (!e.length) return;
  let n = e.find((e) => e.size > 52428800);
  if (n) {
    D(n.name + ` is over 50 MB`);
    return;
  }
  D(`uploading…`);
  let r = T.cur,
    a = t ? [e] : e.map((e) => [e]),
    s = _e() + a.length,
    c = 0;
  for (let e of a) {
    let t = {
      id: w(`fi`),
      feed: r,
      order: s--,
      src: `upload`,
      media: [],
      thumbs: [],
      kind: `post`,
      caption: ``,
      date: ``,
      time: ``,
      status: `draft`,
      note: ``,
      by: T.me,
    };
    for (let n of e) {
      let e = (n.name.match(/\.([a-z0-9]+)$/i) || [0, n.type.split(`/`)[1]])[1].toLowerCase(),
        i = `feed/` + r + `/` + w(`m`) + `.` + e,
        { error: a } = await d.storage.from(f).upload(i, n, { contentType: n.type, upsert: !1 });
      if (a) {
        (c++, D(`upload failed for ` + n.name + `: ` + a.message));
        continue;
      }
      let o = n.type.startsWith(`video/`) ? `video` : `image`;
      (t.media.push({ path: i, kind: o, name: n.name, mime: n.type }), t.thumbs.push(await Ie(n, o)));
    }
    t.media.length && ((t.kind = t.media.length > 1 ? `carousel` : t.media[0].kind === `video` ? `reel` : `post`), T.items.push(t), (T.sel = t.id), await I(t));
  }
  (J(), D(c ? `added; ` + c + ` file(s) could not be uploaded` : `added to the feed`));
}
var ye = (e) => {
    if (((e = String(e || ``)), /[^\x00-\xff]/.test(e))) return e;
    try {
      return new TextDecoder(`utf-8`, { fatal: !0 }).decode(Uint8Array.from(e, (e) => e.charCodeAt(0)));
    } catch {
      return e;
    }
  },
  be = { jpg: `image/jpeg`, jpeg: `image/jpeg`, png: `image/png`, webp: `image/webp`, heic: `image/heic`, mp4: `video/mp4`, mov: `video/quicktime` };
async function xe(e) {
  let t = [];
  for (let n of e)
    if (/\.zip$/i.test(n.name)) {
      let e = await l.default.loadAsync(n);
      for (let [n, r] of Object.entries(e.files)) r.dir || t.push({ name: n, date: r.date, text: () => r.async(`string`), blob: () => r.async(`blob`) });
    } else t.push({ name: n.webkitRelativePath || n.name, date: new Date(n.lastModified || 0), text: () => n.text(), blob: async () => n });
  return { entries: t, find: (e) => t.find((t) => t.name === e || t.name.endsWith(`/` + e)) || null };
}
function V(e, t) {
  if (Array.isArray(e)) return (e.forEach((e) => V(e, t)), t);
  if (e && typeof e == `object`) {
    Array.isArray(e.media) &&
      e.media.forEach((e) => {
        e && e.uri && !t.some((t) => t.uri === e.uri) && t.push(e);
      });
    for (let n of [`label_values`, `dict`]) e[n] && V(e[n], t);
  }
  return t;
}
var Se = (e, t) => {
  let n = (e.label_values || []).find((e) => e.label === t);
  return (n && n.value) || ``;
};
function Ce(e, t) {
  let n = /reels\.json$/i.test(e),
    r = [],
    i = Array.isArray(t) ? t : t.ig_reels_media || t.ig_posts || [];
  for (let e of i) {
    let t;
    if (e.label_values) {
      let n = V(
          (e.label_values || []).filter((e) => e.media),
          [],
        ),
        r = V(
          (e.label_values || []).filter((e) => e.dict),
          [],
        );
      t = r.length ? r : n.length ? n : V(e, []);
    } else t = (e.media || []).filter((e) => e && e.uri);
    if (((t = t.filter((e) => !/\.srt$/i.test(e.uri))), !t.length)) continue;
    let i = e.timestamp || e.creation_timestamp || t[0].creation_timestamp || 0,
      a = e.label_values ? Se(e, `Caption`) || t[0].title || `` : e.title || t[0].title || ``;
    r.push({ ts: i, caption: ye(a).trim(), media: t.map((e) => ({ uri: e.uri })), reel: n });
  }
  return r;
}
function we(e) {
  let t = [];
  for (let n of e.sort((e, t) => t.media.length - e.media.length)) {
    let e = t.find((e) => Math.abs(e.ts - n.ts) <= 5 || e.media.some((e) => n.media.some((t) => t.uri === e.uri)));
    e ? (!e.caption && n.caption && (e.caption = n.caption), n.reel && (e.reel = !0)) : t.push(n);
  }
  return t.sort((e, t) => t.ts - e.ts);
}
function Te(e) {
  let t = e.match(/(20\d\d)[-_.]?(\d\d)[-_.]?(\d\d)(?:[ T_-]?(\d\d)[-_.:]?(\d\d)(?:[-_.:]?(\d\d))?)?/);
  if (t) {
    let e = new Date(+t[1], t[2] - 1, +t[3], +(t[4] || 12), +(t[5] || 0), +(t[6] || 0));
    if (!isNaN(e)) return e.getTime() / 1e3;
  }
  return ((t = e.match(/(?:^|\D)(1[4-9]\d{8})(?:\D|$)/)), t ? +t[1] : 0);
}
async function Ee(e) {
  let t = new Map(),
    n = new Map();
  for (let r of e) {
    let e = r.name;
    if (
      /(^|\/)(__macosx|\.)/i.test(e) ||
      /(^|\/)(messages|inbox|message_requests|stories|direct|archived_posts|recently_deleted|ads_information|logged_information)\//i.test(e)
    )
      continue;
    let i = e.split(`/`).pop(),
      a = i.replace(/\.[a-z0-9]+$/i, ``);
    if (/\.(txt|json)$/i.test(i)) {
      n.set(a.replace(/[_ -]?(caption|text|desc)$/i, ``), r);
      continue;
    }
    if (!/\.(jpe?g|png|webp|heic|mp4|mov)$/i.test(i)) continue;
    let o = a.match(/^(.*?)(?:[_ -]+|\s*\()(\d{1,2})\)?$/),
      s = o ? o[1] : a,
      c = o ? +o[2] : 0;
    (t.has(s) || t.set(s, []), t.get(s).push({ uri: e, idx: c, ts: Te(i) || (r.date ? r.date.getTime() / 1e3 : 0) }));
  }
  let r = [];
  for (let [e, i] of t) {
    i.sort((e, t) => e.idx - t.idx || e.uri.localeCompare(t.uri));
    let t = ``,
      a = n.get(e) || n.get(e + `_1`);
    if (a)
      try {
        let e = await a.text();
        try {
          let n = JSON.parse(e);
          t = n.caption || n.title || n.text || n.description || ``;
        } catch {
          t = e;
        }
      } catch {}
    r.push({ ts: Te(e) || Math.max(...i.map((e) => e.ts)), caption: String(t).trim(), media: i.map((e) => ({ uri: e.uri })), reel: !1, guessed: !0 });
  }
  return r;
}
async function De(e) {
  let t = [];
  for (let n of e.entries)
    if (/(^|\/)(posts(_\d+)?|reels)\.json$/i.test(n.name) && /(^|\/)(your_instagram_activity\/)?(media|content)\//i.test(n.name))
      try {
        t.push(...Ce(n.name, JSON.parse(await n.text())));
      } catch {}
  return t.length
    ? we(t)
    : e.entries.some((e) => /(^|\/)(your_instagram_activity|personal_information|connections|logged_information)\//i.test(e.name))
      ? ((e.noPostList = !0), [])
      : (await Ee(e.entries)).sort((e, t) => t.ts - e.ts);
}
async function Oe(e) {
  let t = {},
    n = (t) => e.entries.find((e) => t.test(e.name)),
    r = n(/(^|\/)personal_information\/personal_information\.json$/i),
    i = ``;
  if (r)
    try {
      let e = (JSON.parse(await r.text()).profile_user || [])[0] || {},
        n = e.string_map_data || {},
        a = (e) => ye((n[e] || {}).value || ``).trim();
      (a(`Username`) && (t.handle = a(`Username`)),
        a(`Name`) && (t.displayName = a(`Name`)),
        a(`Bio`) && (t.bio = a(`Bio`)),
        a(`Website`) && (t.link = a(`Website`)),
        (i = ((e.media_map_data || {})[`Profile Photo`] || {}).uri || ``));
    } catch {}
  if (!i) {
    let e = n(/(^|\/)profile_photos\.json$/i);
    if (e)
      try {
        let t = JSON.parse(await e.text()).ig_profile_picture || [];
        i = (t[t.length - 1] || {}).uri || ``;
      } catch {}
  }
  if (i) {
    let n = e.find(i);
    if (n)
      try {
        t.avatar = await je(new File([await n.blob()], i.split(`/`).pop(), { type: `image/jpeg` }));
      } catch {}
  }
  let a = 0,
    o = !1;
  for (let t of e.entries.filter((e) => /(^|\/)followers_\d+\.json$/i.test(e.name)))
    try {
      let e = JSON.parse(await t.text());
      ((a += Array.isArray(e) ? e.length : 0), (o = !0));
    } catch {}
  o && (t.followers = String(a));
  let s = n(/(^|\/)following\.json$/i);
  if (s)
    try {
      let e = JSON.parse(await s.text()),
        n = Array.isArray(e) ? e : e.relationships_following || [];
      t.following = String(n.length);
    } catch {}
  return t;
}
async function ke(e) {
  if (((e = [...e]), e.length)) {
    window.fsLoad && window.fsLoad.start();
    try {
      D(`reading the download…`);
      let t = await xe(e),
        n = await De(t),
        r = await Oe(t),
        a = O();
      if ((a && Object.keys(r).length && (Object.assign(a, r), await L(a), J(), D(`profile picture, bio and counts updated from the download`)), !n.length)) {
        D(
          t.noPostList
            ? `this instagram download has no list of posts: download it again choosing the JSON format (not HTML) and include "content"`
            : `no posts or pictures found`,
        );
        return;
      }
      let s = new Set(
          k()
            .map((e) => e.ig)
            .filter(Boolean),
        ),
        c = n.filter((e) => !s.has(e.media[0].uri));
      if (!c.length) {
        D(`these posts are already in the feed`);
        return;
      }
      let l = prompt(
          c.length +
            ` posts found` +
            (c[0].guessed ? ` (from the file names: carousels are guessed from _1, _2 … endings)` : ``) +
            `. how many of the latest ones should go in the feed?`,
          String(Math.min(60, c.length)),
        ),
        u = Math.max(0, Math.min(c.length, parseInt(l, 10) || 0));
      if (!u) return;
      let p = T.cur,
        m = (e) => String(e).padStart(2, `0`),
        h = Math.min(0, ...k().map((e) => e.order || 0)) - 1,
        g = 0,
        _ = 0;
      for (let e of c.slice(0, u)) {
        let n = new Date(e.ts * 1e3),
          r = {
            id: w(`fi`),
            feed: p,
            order: h--,
            src: `upload`,
            media: [],
            thumbs: [],
            kind: `post`,
            caption: e.caption,
            date: e.ts ? n.getFullYear() + `-` + m(n.getMonth() + 1) + `-` + m(n.getDate()) : ``,
            time: e.ts ? n.toTimeString().slice(0, 5) : ``,
            status: `posted`,
            note: `from instagram`,
            by: T.me,
            ig: e.media[0].uri,
          };
        for (let n of e.media) {
          let e = t.find(n.uri);
          if (!e) continue;
          let a = (n.uri.match(/\.([a-z0-9]+)$/i) || [0, `jpg`])[1].toLowerCase(),
            s = be[a] || `image/jpeg`,
            c = new File([await e.blob()], n.uri.split(`/`).pop(), { type: s });
          if (c.size > 52428800) {
            _++;
            continue;
          }
          o(c) && (c = await i(c).catch(() => c));
          let l = c.type.startsWith(`video/`) ? `video` : `image`,
            u = `feed/` + p + `/` + w(`m`) + `.` + (l === `video` ? a : c.name.split(`.`).pop()),
            { error: m } = await d.storage.from(f).upload(u, c, { contentType: c.type, upsert: !1 });
          m ? _++ : (r.media.push({ path: u, kind: l, name: c.name, mime: c.type }), r.thumbs.push(await Ie(c, l)));
        }
        r.media.length &&
          ((r.kind = r.media.length > 1 ? `carousel` : e.reel || r.media[0].kind === `video` ? `reel` : `post`),
          T.items.push(r),
          await I(r),
          g++,
          window.fsLoad && window.fsLoad.set && window.fsLoad.set(g / u),
          g % 6 == 0 && (J(), D(`imported ` + g + ` of ` + u + `…`)));
      }
      (J(), D(g + ` posts from instagram added under the others` + (_ ? `; ` + _ + ` file(s) skipped (over 50 MB or not uploaded)` : ``)));
    } catch (e) {
      D(`could not read the download: ` + (e.message || e));
    } finally {
      window.fsLoad && window.fsLoad.done();
    }
  }
}
function Ae(e, t) {
  let n = (e, t, n, r) =>
    `<div class="row"><label>` +
    t +
    `</label><input id="` +
    e +
    `" value="` +
    C(n ?? ``) +
    `" placeholder="` +
    C(r || ``) +
    `" style="flex:1;background:none;border:0;border-bottom:1px solid var(--rule);padding:3px 0"></div>`;
  e.innerHTML =
    `<div class="sec"><h3><span>profile</span><button class="btn small" id="fpx">done</button></h3><div class="row" style="gap:14px"><div class="fprof" style="margin:0"><div class="av">` +
    (t.avatar ? `<img src="` + C(t.avatar) + `" alt="">` : `<span>` + C((t.handle || t.name || `?`)[0]) + `</span>`) +
    `</div></div><button class="btn small" id="fp-pic">choose a picture</button>` +
    (t.avatar ? `<button class="btn small" id="fp-nopic">remove</button>` : ``) +
    `</div>` +
    n(`fp-h`, `handle`, t.handle, `the handle`) +
    n(`fp-n`, `name`, t.displayName, `the name under the counts`) +
    `<div class="row" style="flex-direction:column;align-items:stretch"><label>bio</label><textarea id="fp-b" maxlength="150" style="min-height:90px">` +
    C(t.bio || ``) +
    `</textarea><span class="hint" id="fp-bn">` +
    String(t.bio || ``).length +
    ` / 150</span></div>` +
    n(`fp-l`, `link`, t.link, `example.org`) +
    n(`fp-fo`, `followers`, t.followers, `optional`) +
    n(`fp-fi`, `following`, t.following, `optional`) +
    `<div class="row"><label>grid</label><button class="btn small" id="fp-arch">` +
    (t.archived ? `put back` : `archive`) +
    `</button></div><div class="row"><label>instagram</label>` +
    (t.ig
      ? `<span class="igacc">@` + C(t.ig.username || ``) + (t.ig.via === `buffer` ? ` · buffer` : ` · until ` + C(igDay(t.ig.expires))) + `</span><button class="btn small" id="fp-igoff">disconnect</button>`
      : `<button class="btn small" id="fp-igon">connect</button>`) +
    `</div></div>`;
  let ar = x(`#fp-arch`, e);
  ar &&
    (ar.onclick = async () => {
      if (!t.archived && !confirm(`archive ` + (t.name || `this grid`) + `? it leaves the list of grids; put back brings it back`)) return;
      ((t.archived = !t.archived), await L(t), J(), D(t.archived ? `archived` : `back in the list`));
    });
  let ig1 = x(`#fp-igon`, e);
  ig1 && (ig1.onclick = () => igConnect(t, ig1));
  let ig0 = x(`#fp-igoff`, e);
  ig0 &&
    (ig0.onclick = async () => {
      if (!confirm(`disconnect @` + (t.ig.username || ``) + ` from this grid?`)) return;
      try {
        (await igCall({ action: `disconnect`, feed: t.id }), delete t.ig, J());
      } catch (e) {
        D(`instagram: ` + e.message);
      }
    });
  let r = 0,
    i = () => {
      (clearTimeout(r),
        (r = setTimeout(() => {
          (L(t), X());
        }, 500)));
    },
    a = (n, r, a) => {
      x(`#` + n, e).oninput = (o) => {
        let s = o.target.value;
        (a && (s = s.replace(/[^\d]/g, ``)), (t[r] = s), n === `fp-b` && (x(`#fp-bn`, e).textContent = s.length + ` / 150`), i());
      };
    };
  (a(`fp-h`, `handle`),
    a(`fp-n`, `displayName`),
    a(`fp-b`, `bio`),
    a(`fp-l`, `link`),
    a(`fp-fo`, `followers`, !0),
    a(`fp-fi`, `following`, !0),
    (x(`#fpx`, e).onclick = () => {
      ((T.editProfile = !1), J());
    }),
    (x(`#fp-pic`, e).onclick = () => {
      let e = document.createElement(`input`);
      ((e.type = `file`),
        (e.accept = `image/*,.heic,.heif`),
        (e.onchange = async () => {
          e.files[0] && ((t.avatar = await je(e.files[0])), await L(t), J());
        }),
        e.click());
    }));
  let o = x(`#fp-nopic`, e);
  o &&
    (o.onclick = async () => {
      ((t.avatar = ``), await L(t), J());
    });
}
async function je(e) {
  e = await i(e).catch(() => e);
  let t = URL.createObjectURL(e);
  try {
    let e = await new Promise((e, n) => {
        let r = new Image();
        ((r.onload = () => e(r)), (r.onerror = n), (r.src = t));
      }),
      n = Math.min(e.naturalWidth, e.naturalHeight),
      r = document.createElement(`canvas`);
    return (
      (r.width = r.height = 240),
      r.getContext(`2d`).drawImage(e, (e.naturalWidth - n) / 2, (e.naturalHeight - n) / 2, n, n, 0, 0, 240, 240),
      r.toDataURL(`image/jpeg`, 0.86)
    );
  } finally {
    URL.revokeObjectURL(t);
  }
}
var H = { it: null, i: 0, urls: {} },
  Me = (e) => !T.ftype || (T.ftype === `-` ? !g(v(e)) : v(e) === T.ftype);
// the statuses shown: none chosen means all
const sf = (e) => !T.filter.length || T.filter.includes(e.status);
function Ne() {
  return k().filter((e) => sf(e) && Me(e) && (T.showArch || !e.hidden));
}
async function U(e, t, n) {
  if (!e) return;
  ((H.it = e), (H.i = t || 0));
  let r = x(`#fview`);
  (r ||
    ((r = document.createElement(`div`)),
    (r.id = `fview`),
    document.body.appendChild(r),
    document.addEventListener(`keydown`, Pe),
    document.addEventListener(`fullscreenchange`, () => {
      H.full && document.fullscreenElement !== r && ((H.full = !1), H.it && q());
    })),
    (r.hidden = !1),
    n ? W(!0) : q());
}
function W(e) {
  let t = x(`#fview`);
  t &&
    ((H.full = e),
    e && t.requestFullscreen && document.fullscreenElement !== t && t.requestFullscreen().catch(() => {}),
    !e && document.fullscreenElement && document.exitFullscreen().catch(() => {}),
    q());
}
function G() {
  let e = x(`#fview`);
  (H.full && document.fullscreenElement && document.exitFullscreen().catch(() => {}),
    (H.full = !1),
    e && ((e.hidden = !0), (e.innerHTML = ``), e.classList.remove(`full`)),
    (H.it = null));
}
function Pe(e) {
  H.it &&
    !/input|textarea|select/i.test((document.activeElement || {}).tagName || ``) &&
    (e.key === `Escape`
      ? (H.full ? W(!1) : G(), e.preventDefault())
      : e.key === `f` && !e.metaKey && !e.ctrlKey
        ? (W(!H.full), e.preventDefault())
        : e.key === ` ` && H.full
          ? (K(`slide`, e.shiftKey ? -1 : 1), e.preventDefault())
          : e.key === `ArrowRight`
            ? (K(e.shiftKey ? `post` : `slide`, 1), e.preventDefault())
            : e.key === `ArrowLeft`
              ? (K(e.shiftKey ? `post` : `slide`, -1), e.preventDefault())
              : e.key === `ArrowDown`
                ? (K(`post`, 1), e.preventDefault())
                : e.key === `ArrowUp` && (K(`post`, -1), e.preventDefault()));
}
function Fe(e) {
  return Math.max(j(e).length, (e.media || []).length, 1);
}
function K(e, t) {
  if (!H.it) return;
  if (e === `slide`) {
    let e = Fe(H.it);
    if (H.i + t >= 0 && H.i + t < e) {
      ((H.i += t), q());
      return;
    }
  }
  let n = Ne(),
    r = n.indexOf(H.it) + t;
  r < 0 || r >= n.length || ((H.it = n[r]), (H.i = t < 0 && e === `slide` ? Fe(H.it) - 1 : 0), (T.sel = H.it.id), (T.slide = 0), X(), Q(), q());
}
async function q() {
  let e = x(`#fview`),
    t = H.it;
  if (!e || !t) return;
  let n = j(t),
    r = Fe(t),
    i = t.src === `piece` ? null : (t.media || [])[H.i],
    a = Ne(),
    o = a.indexOf(t),
    s = t.caption || (t.src === `piece` ? M(t) : ``),
    c = O() || {},
    l = t.src === `piece` ? N(t) : t.date ? Y(t.date) : ``;
  if (
    (e.classList.toggle(`full`, !!H.full),
    H.full
      ? ((e.innerHTML =
          `<div class="fv-full" id="fv-media">` +
          (n[H.i] ? `<img src="` + n[H.i] + `" alt="">` : `<span class="hint">no picture yet</span>`) +
          `</div><div class="fv-fbar"><span>` +
          y(t) +
          ` ` +
          C([c.handle || c.name || ``, l].filter(Boolean).join(` · `)) +
          `</span><span>post ` +
          (o + 1) +
          ` / ` +
          a.length +
          (r > 1 ? ` · picture ` + (H.i + 1) + ` / ` + r : ``) +
          `</span><button data-fx="cap" aria-pressed="` +
          !!H.cap +
          `">caption</button><button data-fx="out">leave full screen</button><button data-fx="close">close</button></div>` +
          (H.cap && s ? `<div class="fv-fcap">` + C(s) + `</div>` : ``) +
          (r > 1 ? `<div class="fv-fdots">` + Array.from({ length: r }, (e, t) => `<i` + (t === H.i ? ` class="on"` : ``) + `></i>`).join(``) + `</div>` : ``)),
        (x(`.fv-fbar`, e).onclick = (e) => {
          e.stopPropagation();
          let t = e.target.dataset.fx;
          (t === `cap` && ((H.cap = !H.cap), q()), t === `out` && W(!1), t === `close` && G());
        }),
        (x(`#fv-media`, e).onclick = (e) => {
          (e.target.tagName === `VIDEO` && e.clientY > innerHeight - 70) || K(`slide`, e.clientX < innerWidth / 3 ? -1 : 1);
        }))
      : (e.innerHTML =
          `<div class="fv-bg" data-x="1"></div><div class="fv-box"><div class="fv-media" id="fv-media">` +
          (n[H.i] ? `<img src="` + n[H.i] + `" alt="">` : `<span class="hint">no picture yet</span>`) +
          `</div><div class="fv-side"><div class="fv-head"><span class="fv-av">` +
          (c.avatar ? `<img src="` + C(c.avatar) + `" alt="">` : C((c.handle || c.name || `?`)[0])) +
          `</span><b>` +
          C(c.handle || c.name || ``) +
          `</b><button class="btn small" data-x="1" style="margin-left:auto">close</button></div><div class="fv-cap">` +
          (s ? C(s) : `<span class="hint">no caption</span>`) +
          `</div><div class="hint">` +
          y(t) +
          (g(t.ptype) ? ` ` : ``) +
          C([l, (b.find((e) => e[0] === t.status) || [0, t.status])[1], t.hidden ? `archived` : ``].filter(Boolean).join(` · `)) +
          `</div>` +
          (r > 1
            ? `<div class="fv-dots">` + Array.from({ length: r }, (e, t) => `<i` + (t === H.i ? ` class="on"` : ``) + ` data-j="` + t + `"></i>`).join(``) + `</div>`
            : ``) +
          `<div class="row"><button class="btn small" id="fv-edit">edit in x-nihil</button><button class="btn small" id="fv-full">full screen</button><button class="btn small" id="fv-pp"` +
          (o <= 0 ? ` disabled` : ``) +
          `>previous post</button><button class="btn small" id="fv-np"` +
          (o >= a.length - 1 ? ` disabled` : ``) +
          `>next post</button></div></div>` +
          (r > 1 && H.i > 0 ? `<button class="fv-arr l" id="fv-l" aria-label="previous picture">‹</button>` : ``) +
          (r > 1 && H.i < r - 1 ? `<button class="fv-arr r" id="fv-r" aria-label="next picture">›</button>` : ``) +
          `</div>`),
    !H.full)
  ) {
    S(`[data-x]`, e).forEach((e) => (e.onclick = G));
    let n = x(`#fv-l`, e),
      r = x(`#fv-r`, e);
    (n && (n.onclick = () => K(`slide`, -1)),
      r && (r.onclick = () => K(`slide`, 1)),
      (x(`#fv-pp`, e).onclick = () => K(`post`, -1)),
      (x(`#fv-np`, e).onclick = () => K(`post`, 1)),
      (x(`#fv-full`, e).onclick = () => W(!0)),
      (x(`#fv-edit`, e).onclick = () => We(t)),
      S(`.fv-dots i`, e).forEach(
        (e) =>
          (e.onclick = () => {
            ((H.i = +e.dataset.j), q());
          }),
      ));
  }
  if (i && i.path) {
    let n = i.path,
      r = H.urls[n],
      a = r && r.exp > Date.now() ? r.u : null;
    if ((a || ((a = await Ye(i)), (H.urls[n] = { u: a, exp: Date.now() + 3e6 })), !a || H.it !== t || (t.media || [])[H.i] !== i)) return;
    let o = x(`#fv-media`, e);
    if (!o) return;
    o.innerHTML = i.kind === `video` ? `<video src="` + a + `" controls autoplay playsinline></video>` : `<img src="` + a + `" alt="">`;
  }
}
function Ie(e, t) {
  return new Promise((n) => {
    let r = URL.createObjectURL(e),
      i = (e, t, i) => {
        let a = 360 / t,
          o = document.createElement(`canvas`);
        ((o.width = 360),
          (o.height = Math.round(i * a)),
          o.getContext(`2d`).drawImage(e, 0, 0, o.width, o.height),
          URL.revokeObjectURL(r),
          n(o.toDataURL(`image/jpeg`, 0.8)));
      };
    if (t === `image`) {
      let e = new Image();
      ((e.onload = () => i(e, e.naturalWidth, e.naturalHeight)), (e.onerror = () => n(``)), (e.src = r));
    } else {
      let e = document.createElement(`video`);
      ((e.muted = !0),
        (e.preload = `auto`),
        (e.onloadeddata = () => {
          e.currentTime = Math.min(0.5, (e.duration || 1) / 2);
        }),
        (e.onseeked = () => i(e, e.videoWidth, e.videoHeight)),
        (e.onerror = () => n(``)),
        (e.src = r));
    }
  });
}
function J() {
  (Le(), X(), Q());
}
function Le() {
  let e = x(`#fbar`),
    t = O(),
    n = document.documentElement.getAttribute(`data-theme`) || `light`;
  ((e.innerHTML =
    `<a href="/#tools">&larr; tools</a><span class="t" data-about="bestand" role="button" tabindex="0" title="about bestand">bestand</span><button type="button" class="newf" id="fb-new" title="a new grid">new</button><button type="button" class="newf" id="fb-imp" title="a grid from a json file (feed and posts)">import…</button><select id="fb-feed">` +
    T.feeds.filter((e) => !e.archived).map((e) => `<option value="` + e.id + `"` + (e.id === T.cur ? ` selected` : ``) + `>` + C(e.name) + `</option>`).join(``) +
    (T.feeds.some((e) => e.archived)
      ? `<option disabled>archived</option>` + T.feeds.filter((e) => e.archived).map((e) => `<option value="` + e.id + `"` + (e.id === T.cur ? ` selected` : ``) + `>` + C(e.name) + ` · archived</option>`).join(``)
      : ``) +
    `<option value="+">+ new feed…</option></select><button id="fb-grid" aria-pressed="` +
    (T.view === `grid`) +
    `">grid</button><button id="fb-list" aria-pressed="` +
    (T.view === `list`) +
    `">list by date</button>` +
    (T.view === `cal` ? `` : `<select id="fb-ord">` + [[`new`, `newest first`], [`old`, `oldest first`]].map((e) => `<option value="` + e[0] + `"` + (ord() === e[0] ? ` selected` : ``) + `>` + e[1] + `</option>`).join(``) + `</select>`) +
    `<button id="fb-cal" aria-pressed="` +
    (T.view === `cal`) +
    `" title="what comes out when: posts, articles on the site, substack, and the deliveries of the contributors">calendar</button>` +
    (t
      ? `<select id="fb-crop" title="how the profile crops posts">` +
        ne.map((e) => `<option value="` + e[0] + `"` + ((t.crop || `34`) === e[0] ? ` selected` : ``) + `>` + e[1] + `</option>`).join(``) +
        `</select>`
      : ``) +
    `<span class="sfil"><button data-sf="" aria-pressed="` + !T.filter.length + `">all</button>` +
    b.map((e) => `<button data-sf="` + e[0] + `" aria-pressed="` + T.filter.includes(e[0]) + `">` + e[1] + `</button>`).join(``) +
    `</span><select id="fb-type"><option value="">all types</option>` +
    h()
      .map((e) => `<option value="` + e[0] + `"` + (T.ftype === e[0] ? ` selected` : ``) + `>` + e[1] + ` · ` + e[2] + `</option>`)
      .join(``) +
    `<option value="-"` +
    (T.ftype === `-` ? ` selected` : ``) +
    `>no type yet</option></select><button id="fb-tags" aria-pressed="` +
    !!T.showTags +
    `" title="show the type boxes and the status under each post, or see the grid as it will look on instagram">labels</button><button id="fb-full" title="the posts full screen, one by one, from the selected one (f)">full screen</button>` +
    (t ? `<button id="fb-exp" title="the whole grid as one png or one pdf"` + (z ? ` disabled` : ``) + `>` + (z ? `making…` : `export…`) + `</button>` : ``) +
    (k().some((e) => e.hidden)
      ? `<button id="fb-arch" aria-pressed="` + T.showArch + `" title="show the archived posts too">archived (` + k().filter((e) => e.hidden).length + `)</button>`
      : ``) +
    `<span class="sp"></span><button id="fb-add" class="p">+ add</button><span class="st">` +
    k().filter((e) => !e.hidden).length +
    ` posts</span><button id="fb-theme">` +
    (n === `light` ? `dark` : n === `dark` ? `blue` : `light`) +
    `</button>`),
    (x(`#fb-feed`).onchange = async (e) => {
      if (e.target.value === `+`) {
        if (!(await ue())) {
          e.target.value = T.cur;
          return;
        }
      } else T.cur = e.target.value;
      T.sel = ``;
      try {
        localStorage.setItem(`xn.feed`, T.cur);
      } catch {}
      (history.replaceState(null, ``, location.pathname + `?f=` + T.cur), J());
    }),
    (x(`#fb-grid`).onclick = () => {
      ((T.view = `grid`), J());
    }),
    (x(`#fb-list`).onclick = () => {
      ((T.view = `list`), J());
    }),
    (x(`#fb-cal`).onclick = () => {
      ((T.view = `cal`), J());
    }));
  let fo = x(`#fb-ord`);
  fo &&
    (fo.onchange = (e) => {
      try {
        localStorage.setItem(`xn.ord.` + (T.view === `list` ? `list` : `grid`), e.target.value);
      } catch {}
      (X(), x(`#fmain`).scrollTo && x(`#fmain`).scrollTo(0, 0), window.scrollTo(0, 0));
    });
  let r = x(`#fb-crop`);
  (r &&
    (r.onchange = (e) => {
      ((t.crop = e.target.value), L(t), X());
    }),
    // statuses: click one to show it alone, click more to add them, all to show everything again
    S(`#fbar [data-sf]`).forEach((e) => (e.onclick = () => {
      let v = e.dataset.sf;
      ((T.filter = !v ? [] : T.filter.includes(v) ? T.filter.filter((x) => x !== v) : T.filter.concat(v)), J());
    })),
    (x(`#fb-type`).onchange = (e) => {
      ((T.ftype = e.target.value), X());
    }),
    (x(`#fb-new`).onclick = async () => {
      if (await ue()) {
        T.sel = ``;
        try {
          localStorage.setItem(`xn.feed`, T.cur);
        } catch {}
        (history.replaceState(null, ``, location.pathname + `?f=` + T.cur), J());
      }
    }));
  let i = x(`#fb-imp`);
  (i && ((i.onclick = fe), R && ((i.disabled = !0), (i.textContent = R))),
    (x(`#fb-tags`).onclick = () => {
      T.showTags = !T.showTags;
      try {
        localStorage.setItem(`xn.tags`, T.showTags ? `1` : `0`);
      } catch {}
      J();
    }));
  let a = x(`#fb-full`);
  a &&
    (a.onclick = () => {
      let e = Ne(),
        t = (T.sel && e.find((e) => e.id === T.sel)) || e[0];
      t && U(t, (T.sel === t.id && T.slide) || 0, !0);
    });
  let o = x(`#fb-arch`);
  o &&
    (o.onclick = () => {
      ((T.showArch = !T.showArch), J());
    });
  let s = x(`#fb-exp`);
  (s &&
    (s.onclick = () => {
      let e = s.getBoundingClientRect();
      ge(e.left, e.bottom + 4);
    }),
    (x(`#fb-add`).onclick = (e) => {
      // + add: the ways in, as a menu; before it only deselected, which showed nothing new when nothing was selected
      let t = e.currentTarget.getBoundingClientRect(),
        pick = (m) => {
          let i = document.createElement(`input`);
          ((i.type = `file`), (i.multiple = !0), (i.accept = `image/*,video/*,.heic,.heif`), (i.onchange = () => ve(i.files, m)), i.click());
        },
        panel = (tab) => {
          ((T.sel = ``), (T.tab = tab), (T.sheetForce = `open`), X(), Q());
          let p = x(`#fpanel`);
          p && p.scrollIntoView({ block: `nearest` });
          let q = x(`#fq`);
          q && q.focus();
        };
      c(t.left, t.bottom + 4, [
        { label: `an x-nihil piece…`, fn: () => panel(`pieces`) },
        { label: `images or videos from the computer…`, fn: () => pick(!1) },
        { label: `several files as one carousel…`, fn: () => pick(!0) },
        `-`,
        { label: `the instagram download (.zip)…`, fn: () => { let i = document.createElement(`input`); ((i.type = `file`), (i.multiple = !0), (i.accept = `.zip,application/zip`), (i.onchange = () => ke(i.files)), i.click()); } },
      ]);
    }),
    (x(`#fb-theme`).onclick = () => {
      let e = [`light`, `dark`, `blue`],
        t = document.documentElement.getAttribute(`data-theme`) || `light`,
        n = e[(e.indexOf(t) + 1) % 3];
      document.documentElement.setAttribute(`data-theme`, n);
      try {
        localStorage.setItem(`fs.theme`, n);
      } catch {}
      Le();
    }));
}
var Re = {
  carousel: `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="4" width="9" height="10"/><path d="M5 2h9v10"/></svg>`,
  reel: `<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M5 3l8 5-8 5z"/></svg>`,
};
function Y(e) {
  return e ? new Date(e + `T12:00:00`).toLocaleDateString(`en-GB`, { weekday: `short`, day: `numeric`, month: `short` }).toLowerCase() : ``;
}
function X() {
  let e = x(`#fmain`),
    t = O();
  if (!t) {
    e.innerHTML = `<div class="fwrap"><p class="hint">no feed yet.</p></div>`;
    return;
  }
  if (T.view === `cal`) {
    lt(e, t);
    return;
  }
  let n = k().filter((e) => sf(e) && Me(e) && (T.showArch || !e.hidden)),
    r = { 34: `3/4`, 45: `4/5`, 11: `1/1` }[t.crop || `34`],
    i = k().filter((e) => !e.hidden).length,
    a = (e) => (e == null || e === `` ? `` : Number(e).toLocaleString(`en-US`)),
    o = String(t.link || ``).trim(),
    s = `<div class="fwrap">`;
  if (
    (T.askAdd &&
      (s +=
        `<div class="askadd"><span class="nm">` +
        C(T.askAdd.name) +
        `</span><span>goes to</span>` +
        T.feeds.filter((e) => !e.archived).map((e) => `<button type="button" data-grid="` + C(e.id) + `">` + C(e.name) + `</button>`).join(``) +
        `<button type="button" class="x" data-grid="">not now</button></div>`),
    (s +=
      `<div class="fprof"><button class="av" id="fav" title="edit the profile">` +
      (t.avatar ? `<img src="` + C(t.avatar) + `" alt="">` : `<span>` + C((t.handle || t.name || `?`)[0]) + `</span>`) +
      `</button><div class="pi"><div class="pr"><span class="hn">` +
      C(t.handle || t.name) +
      `</span><button class="btn small" id="fedit">edit profile</button></div><div class="pc"><span><b>` +
      a(i) +
      `</b> posts</span>` +
      (t.followers !== void 0 && t.followers !== `` ? `<span><b>` + a(t.followers) + `</b> followers</span>` : ``) +
      (t.following !== void 0 && t.following !== `` ? `<span><b>` + a(t.following) + `</b> following</span>` : ``) +
      `</div>` +
      (t.displayName ? `<div class="pn">` + C(t.displayName) + `</div>` : ``) +
      (t.bio ? `<div class="pb">` + C(t.bio) + `</div>` : ``) +
      (o
        ? `<a class="pl" href="` +
          C(/^https?:/i.test(o) ? o : `https://` + o) +
          `" target="_blank" rel="noopener">` +
          C(o.replace(/^https?:\/\//i, ``).replace(/\/$/, ``)) +
          `</a>`
        : ``) +
      (T.filter.length || T.ftype || T.showArch
        ? `<div class="hint">` +
          n.length +
          ` shown` +
          (T.filter.length ? ` · ` + T.filter.map((k) => (b.find((x) => x[0] === k) || [0, k])[1]).join(`, `) : ``) +
          (T.ftype ? ` · ` + (T.ftype === `-` ? `no type` : g(T.ftype)[2]) : ``) +
          (T.showArch ? ` · archived included` : ``) +
          `</div>`
        : ``) +
      `</div></div>`),
    T.view === `grid`)
  )
    s +=
      `<div class="fgrid">` +
      (gridOld() ? n.slice().reverse() : n)
        .map((e) => {
          let t = j(e)[0],
            n = ae(e);
          return (
            `<div class="ft` +
            (e.id === T.sel ? ` on` : ``) +
            (e.hidden ? ` arch` : ``) +
            ` st-` +
            C(e.status) +
            `" draggable="true" data-it="` +
            e.id +
            `"><div class="fimg" style="aspect-ratio:` +
            r +
            `">` +
            (t ? `<img src="` + tb(t) + `" alt="" draggable="false" loading="lazy" decoding="async">` : `<span class="hint">no picture yet</span>`) +
            (n === `post` ? `` : `<i class="ki">` + Re[n] + `</i>`) +
            (T.showTags ? (v(e) ? y(e, `onft`) : `<b class="ptag onft ptadd" title="choose a type">+ type</b>`) : ``) +
            `</div>` +
            (T.showTags
              ? `<span class="fs">` +
                (e.hidden ? `archived · ` : ``) +
                C((b.find((t) => t[0] === e.status) || [0, e.status])[1]) +
                (e.date ? ` · ` + C(Y(e.date)) : ``) +
                `</span>`
              : ``) +
            `</div>`
          );
        })
        .join(``) +
      `</div>` +
      (n.length ? `` : `<p class="hint">nothing here yet.</p>`);
  else {
    let o = ord(`list`) === `new` ? -1 : 1,
      e = [...n].sort((e, t) => !e.date - !t.date || o * String(e.date || ``).localeCompare(String(t.date || ``)) || t.order - e.order);
    s +=
      `<div class="flist">` +
      e
        .map((e) => {
          let t = j(e)[0];
          return (
            `<div class="fl st-` +
            e.status +
            (e.id === T.sel ? ` on` : ``) +
            `" data-it="` +
            e.id +
            `">` +
            (t ? `<img src="` + tb(t) + `" alt="" loading="lazy" decoding="async">` : `<span class="fph"></span>`) +
            `<span class="d">` +
            C(e.date ? Y(e.date) + (e.time ? ` ` + e.time : ``) : `no date`) +
            `</span>` +
            y(e) +
            `<span class="c">` +
            C((e.caption || M(e) || (e.src === `piece` ? N(e) : `upload`)).slice(0, 90)) +
            `</span><span class="s">` +
            C((b.find((t) => t[0] === e.status) || [0, e.status])[1]) +
            `</span></div>`
          );
        })
        .join(``) +
      `</div>`;
  }
  ((s += `</div>`),
    (e.innerHTML = s),
    S(`.askadd [data-grid]`).forEach((e) => (e.onclick = () => se(e.dataset.grid))),
    (x(`#fav`).onclick = x(`#fedit`).onclick =
      () => {
        ((T.editProfile = !0), (T.sel = ``), J());
      }),
    S(`[data-it]`, e).forEach((e) => {
      ((e.onclick = () => {
        ((T.sel = e.dataset.it), (T.slide = 0), X(), Q(), U(A(e.dataset.it), 0));
      }),
        (e.oncontextmenu = (t) => {
          (t.preventDefault(), (T.sel = e.dataset.it), X(), Q(), qe(t, A(e.dataset.it)));
        }));
      let t = e.querySelector(`.ptag.onft`);
      (t &&
        (t.onclick = (t) => {
          (t.stopPropagation(), (T.sel = e.dataset.it), X(), Q(), ee(t.clientX, t.clientY, A(e.dataset.it)));
        }),
        e.classList.contains(`ft`) &&
          ((e.ondragstart = (t) => {
            (t.dataTransfer.setData(`text/x-item`, e.dataset.it), (t.dataTransfer.effectAllowed = `move`), e.classList.add(`drag`));
          }),
          (e.ondragend = () => e.classList.remove(`drag`)),
          (e.ondragover = (t) => {
            if ([...t.dataTransfer.types].includes(`text/x-item`)) {
              t.preventDefault();
              let n = e.getBoundingClientRect();
              (e.classList.toggle(`before`, t.clientX < n.left + n.width / 2), e.classList.toggle(`after`, t.clientX >= n.left + n.width / 2));
            }
          }),
          (e.ondragleave = () => e.classList.remove(`before`, `after`)),
          (e.ondrop = (t) => {
            t.preventDefault();
            let n = t.dataTransfer.getData(`text/x-item`),
              r = e.getBoundingClientRect();
            (e.classList.remove(`before`, `after`), n && n !== e.dataset.it && ze(A(n), A(e.dataset.it), t.clientX < r.left + r.width / 2 !== gridOld()));
          })));
    }));
  let c = x(`#fmain`);
  ((c.ondragover = (e) => {
    [...e.dataTransfer.types].includes(`Files`) && e.preventDefault();
  }),
    (c.ondrop = (e) => {
      e.dataTransfer.files && e.dataTransfer.files.length && (e.preventDefault(), ve(e.dataTransfer.files, !1));
    }));
}
function ze(e, t, n) {
  let r = k().filter((t) => t !== e),
    i = r.indexOf(t);
  ((e.order = ((n ? (i > 0 ? r[i - 1].order : t.order + 2) : t.order) + (n ? t.order : i < r.length - 1 ? r[i + 1].order : t.order - 2)) / 2), J(), I(e));
}
function Be(e) {
  ((e.order = _e()), J(), I(e));
}
function Ve(e) {
  ((e.order = Math.min(0, ...k().map((e) => e.order)) - 1), J(), I(e));
}
function Z(e, t, n) {
  ((e[t] = n), X(), I(e));
}
function He(e, t) {
  ((e.hidden = !!t), t && !T.showArch && T.sel === e.id && (T.sel = ``), J(), I(e), D(t ? `archived: hidden from the grid` : `back on the grid`));
}
function Ue(e) {
  return e.src === `piece` ? `edit in x-nihil` : `edit in x-nihil (makes a piece from it)`;
}
async function We(e) {
  if (!e) return;
  if (e.src === `piece`) {
    window.open(`/x-nihil/?id=` + encodeURIComponent(e.board), `xn-` + e.board);
    return;
  }
  let t = (e.media || []).map((e) => ({ path: e.path, kind: e.kind })),
    n = e.thumbs || [],
    r = Math.max(t.length, n.length);
  if (!r) D(`this post has no pictures to edit`);
  else if (!Ge.has(e.id)) {
    Ge.add(e.id);
    try {
      await Ke(e, t, n, r);
    } finally {
      Ge.delete(e.id);
    }
  }
}
var Ge = new Set();
async function Ke(e, t, n, r) {
  let i = window.open(`about:blank`, `xn-new`),
    a = `carousel`;
  if (r === 1) {
    let e = await new Promise((e) => {
      if (!n[0]) return e(1.25);
      let t = new Image();
      ((t.onload = () => e(t.naturalHeight / t.naturalWidth)), (t.onerror = () => e(1.25)), (t.src = n[0]));
    });
    a = e > 1.55 ? `story` : e > 1.12 ? `post45` : e > 0.8 ? `square` : `wide`;
  }
  let o = `w-` + Math.random().toString(36).slice(2, 12),
    s = e.caption || ``,
    c = {
      visibleTo: [],
      name:
        s
          .split(
            `
`,
          )[0]
          .replace(/#\S+/g, ``)
          .trim()
          .slice(0, 40) || `post from bestand`,
      project: ``,
      branch: re(O()),
      folder: `bestand`,
      owner: T.me || ``,
      with: [],
      notes: ``,
      tool: `xnihil`,
      mode: `image`,
      format: a,
      seed: { media: t, thumbs: n, caption: s, n: r },
    },
    { error: l } = await d.from(`boards`).upsert({ id: o, data: c });
  if (l) {
    (i && i.close(), D(`could not make the piece: ` + l.message));
    return;
  }
  let u = { src: e.src, board: e.board, slide: e.slide };
  if (((e.src = `piece`), (e.board = o), (e.slide = null), !(await I(e)))) {
    (Object.assign(e, u), u.board === void 0 && delete e.board, i && i.close(), J());
    return;
  }
  (T.pieces.unshift({ id: o, ...c }), J());
  let f = `/x-nihil/?id=` + encodeURIComponent(o);
  (i ? (i.location.href = f) : (location.href = f), D(`opened in x-nihil as a new piece; what you change there shows here`));
}
function qe(e, t) {
  if (!t) return;
  let n = [];
  (n.push(
    { label: Ue(t), fn: () => We(t) },
    { label: `type: ` + (g(v(t)) ? g(v(t))[1] + (t.ptype ? `` : ` (guessed)`) : `none`) + `…`, fn: () => setTimeout(() => ee(e.clientX, e.clientY, t), 0) },
  ),
    n.push(
      { label: `copy caption`, fn: () => Je(t.caption || M(t)) },
      `-`,
      gridOld() ? { label: `move to the top (oldest)`, fn: () => Ve(t) } : { label: `move to the top (newest)`, fn: () => Be(t) },
      gridOld() ? { label: `move to the bottom (newest)`, fn: () => Be(t) } : { label: `move to the bottom`, fn: () => Ve(t) },
      `-`,
    ),
    b.forEach((e) =>
      n.push({
        label: (t.status === e[0] ? `✓ ` : `   `) + e[1],
        fn: () => {
          (Z(t, `status`, e[0]), Q());
        },
      }),
    ),
    n.push(
      `-`,
      {
        label: `duplicate`,
        fn: () => {
          let e = JSON.parse(JSON.stringify(t));
          (delete e._at, delete e._by, (e.id = w(`fi`)), (e.order = t.order + 0.001), T.items.push(e), J(), I(e));
        },
      },
      { label: t.hidden ? `put back on the grid` : `archive (hide from the grid)`, fn: () => He(t, !t.hidden) },
      { label: `remove from the feed`, fn: () => le(t) },
    ),
    c(e.clientX, e.clientY, n));
}
async function Je(e) {
  try {
    (await navigator.clipboard.writeText(e || ``), D(`caption copied`));
  } catch {
    D(`could not copy`);
  }
}
async function Ye(e) {
  let { data: t } = await d.storage.from(f).createSignedUrl(e.path, 3600);
  return t && t.signedUrl;
}
// on a phone the panel is a sheet at the bottom: open when something is selected (a post, the profile, a calendar item, the chooser) or asked for, else a 44px strip with its name and show
function Q() {
  Q0();
  let e = x(`#fpanel`);
  if (!e) return;
  let t = A(T.sel),
    n = [T.sel, T.editProfile, T.selPlan, T.askAdd && T.askAdd.id, T.tab].join(`|`);
  n !== T.sheetKey && ((T.sheetKey = n), (T.sheet = ``));
  T.sheetForce && ((T.sheet = T.sheetForce), (T.sheetForce = ``));
  let r = T.sheet ? T.sheet === `open` : !!(t || T.editProfile || T.selPlan || T.askAdd),
    i = T.selPlan ? `calendar` : T.editProfile ? `profile` : t ? (t.src === `piece` ? N(t) : (t.media || []).map((e) => e.name).join(`, `)).slice(0, 40) || `post` : `add to ` + ((O() || {}).name || `the feed`);
  document.body.classList.toggle(`sheet-min`, !r);
  let a = document.createElement(`div`);
  ((a.className = `sheet-h`), (a.innerHTML = `<span>` + C(i) + `</span><button type="button" id="sheet-t">` + (r ? `hide` : `show`) + `</button>`), e.prepend(a));
  a.querySelector(`#sheet-t`).onclick = () => {
    ((T.sheet = document.body.classList.contains(`sheet-min`) ? `open` : `min`), Q());
  };
}
function Q0() {
  let e = x(`#fpanel`),
    t = T.selPlan && T.plan.find((e) => e.id === T.selPlan);
  if (t) {
    ut(e, t);
    return;
  }
  let n = A(T.sel);
  if (T.editProfile && !n && O()) {
    Ae(e, O());
    return;
  }
  if (((T.editProfile = !1), !n)) {
    let t = T.q.toLowerCase(),
      n = T.pieces.filter(
        (e) =>
          !t ||
          String(e.name || ``)
            .toLowerCase()
            .includes(t) ||
          String(e.folder || ``)
            .toLowerCase()
            .includes(t),
      );
    ((e.innerHTML =
      `<div class="sec"><h3>add to ` +
      C((O() || {}).name || `the feed`) +
      `</h3><div class="tabs"><button data-ft="pieces" aria-pressed="` +
      (T.tab === `pieces`) +
      `">x-nihil pieces</button><button data-ft="upload" aria-pressed="` +
      (T.tab === `upload`) +
      `">upload</button></div>` +
      (T.tab === `pieces`
        ? `<div class="search" style="margin-bottom:10px"><input type="search" id="fq" value="` +
          C(T.q) +
          `" placeholder="search pieces or folders"></div><div class="fpieces">` +
          n
            .map((e) => {
              let t = T.thumbs[e.id],
                n = t && t.thumbs ? t.thumbs.length : 0;
              return (
                `<div class="fp" data-p="` +
                e.id +
                `">` +
                (t && t.thumbs && t.thumbs[0] ? `<img src="` + tb(t.thumbs[0]) + `" alt="" loading="lazy" decoding="async">` : `<span class="fph"></span>`) +
                `<span class="nm">` +
                C(e.name || `untitled`) +
                `</span><span class="hint">` +
                C((e.folder ? e.folder + ` · ` : ``) + (t ? (t.kind === `video` ? `video` : n > 1 ? n + ` posts` : `post`) : `not opened yet`)) +
                `</span>` +
                (n > 1 && t.kind !== `video`
                  ? `<span class="row"><button class="btn small" data-pa="` +
                    e.id +
                    `">as a carousel</button><button class="btn small" data-pt="` +
                    e.id +
                    `">as ` +
                    n +
                    ` separate posts</button></span>`
                  : `<span class="row"><button class="btn small" data-pa="` + e.id + `">add</button></span>`) +
                `</div>`
              );
            })
            .join(``) +
          `</div>` +
          (n.length ? `` : `<p class="hint">no x-nihil pieces found.</p>`)
        : `<div class="row"><button class="btn p" id="fu1">choose images or videos</button></div><div class="row"><button class="btn" id="fu2">choose several as one carousel</button></div><div class="row"><button class="btn" id="fu3">import the instagram download (.zip)</button><button class="btn" id="fu4">or its folder</button></div>`) +
      `</div><div class="sec"></div>`),
      S(`[data-ft]`, e).forEach(
        (e) =>
          (e.onclick = () => {
            ((T.tab = e.dataset.ft), Q());
          }),
      ));
    let r = x(`#fq`, e);
    (r &&
      (r.oninput = () => {
        ((T.q = r.value),
          clearTimeout(r.t),
          (r.t = setTimeout(() => {
            Q();
            let e = x(`#fq`);
            (e.focus(), e.setSelectionRange(e.value.length, e.value.length));
          }, 150)));
      }),
      S(`[data-pa]`, e).forEach(
        (e) =>
          (e.onclick = () =>
            B(
              T.pieces.find((t) => t.id === e.dataset.pa),
              !1,
            )),
      ),
      S(`[data-pt]`, e).forEach(
        (e) =>
          (e.onclick = () =>
            B(
              T.pieces.find((t) => t.id === e.dataset.pt),
              !0,
            )),
      ));
    let i = (e) => {
        let t = document.createElement(`input`);
        ((t.type = `file`), (t.multiple = !0), (t.accept = `image/*,video/*,.heic,.heif`), (t.onchange = () => ve(t.files, e)), t.click());
      },
      a = x(`#fu4`, e);
    a &&
      (a.onclick = () => {
        let e = document.createElement(`input`);
        ((e.type = `file`), (e.webkitdirectory = !0), (e.onchange = () => ke(e.files)), e.click());
      });
    let o = x(`#fu3`, e);
    o &&
      (o.onclick = () => {
        let e = document.createElement(`input`);
        ((e.type = `file`), (e.multiple = !0), (e.accept = `.zip,application/zip`), (e.onchange = () => ke(e.files)), e.click());
      });
    let s = x(`#fu1`, e);
    s && (s.onclick = () => i(!1));
    let c = x(`#fu2`, e);
    c && (c.onclick = () => i(!0));
    return;
  }
  let r = j(n),
    i = ae(n),
    o = Math.max(r.length, (n.media || []).length, 1);
  T.slide = Math.min(T.slide, o - 1);
  let s = n.src === `piece` ? M(n) : ``;
  e.innerHTML =
    `<div class="sec"><h3><span>` +
    C(
      n.src === `piece`
        ? N(n) + (n.slide != null && (T.thumbs[n.board] || {}).thumbs && T.thumbs[n.board].thumbs.length > 1 ? ` · post ` + (n.slide + 1) : ``)
        : (n.media || [])
            .map((e) => e.name)
            .join(`, `)
            .slice(0, 40),
    ) +
    `</span><button class="btn small" id="fx">close</button></h3><div class="fprev" id="fprev">` +
    (r[T.slide] ? `<img src="` + r[T.slide] + `" alt="">` : `<span class="hint">no picture yet: open the piece once in x-nihil</span>`) +
    `</div>` +
    (o > 1
      ? `<div class="row" style="justify-content:center"><button class="btn small" id="fsl-">‹</button><span class="hint">` +
        (T.slide + 1) +
        ` / ` +
        o +
        `</span><button class="btn small" id="fsl+">›</button></div>`
      : ``) +
    `<div class="row" style="justify-content:center"><button class="btn small" id="ffull">full screen</button></div><div class="row"><button class="btn p" id="fxedit">` +
    (n.src, `edit in x-nihil`) +
    `</button>` +
    ((n.media || []).some((e) => e.kind === `video`) ? `<button class="btn small" id="fplay">play the video</button>` : ``) +
    ((n.media || []).length
      ? `<button class="btn small" id="fdl">download the files</button><button class="btn small" id="fdbx" title="puts the files of this post, and its caption, in the dropbox folder for instagram (ig assets)">to dropbox</button>`
      : ``) +
    `</div><div class="row ptrow"><label>type</label><span class="ptpick">` +
    h()
      .map(
        (e) =>
          `<button type="button" data-ptype="` +
          e[0] +
          `" aria-pressed="` +
          (v(n) === e[0]) +
          `"` +
          (!n.ptype && v(n) === e[0] ? ` class="guessed"` : ``) +
          ` title="` +
          C(e[2]) +
          `">` +
          y({ ptype: e[0] }) +
          `</button>`,
      )
      .join(``) +
    `</span></div>` +
    (g(v(n))
      ? `<div class="row"><label></label><span class="hint">` +
        C(g(v(n))[2]) +
        (n.ptype ? ` · click again to take it away` : ` · guessed from the name: click it to confirm, or choose another`) +
        `</span></div>`
      : `<div class="row"><label></label><span class="hint">no type yet: choose one</span></div>`) +
    (T.newType
      ? `<div class="ntform"><div class="row"><label>code</label><input type="text" id="nt-code" maxlength="8" placeholder="e.g. INT" style="width:90px"><input type="color" id="nt-bg" value="#7a3cff" title="colour"><button class="btn small" id="nt-out" aria-pressed="false" title="outlined, as the quote kinds">outlined</button></div><div class="row"><label>name</label><input type="text" id="nt-name" placeholder="e.g. interview"></div><div class="row"><label></label><button class="btn small p" id="nt-ok">add the type</button><button class="btn small" id="nt-no">cancel</button></div>` +
        (((O() || {}).types || []).length
          ? `<div class="row"><label>made here</label><span class="ptpick">` +
            O()
              .types.map((e) => `<button type="button" data-ntdel="` + C(e.key) + `" title="remove this type">` + y({ ptype: e.key }) + ` ×</button>`)
              .join(``) +
            `</span></div>`
          : ``) +
        `</div>`
      : `<div class="row"><label></label><button class="btn small" id="nt-open">+ new type</button></div>`) +
    `<div class="row"><label>status</label><select id="f-status">` +
    b.map((e) => `<option value="` + e[0] + `"` + (n.status === e[0] ? ` selected` : ``) + `>` + e[1] + `</option>`).join(``) +
    `</select></div><div class="row"><label>date</label><input type="date" id="f-date" value="` +
    C(n.date || ``) +
    `" style="flex:1;background:none;border:0;border-bottom:1px solid var(--rule)"><input type="time" id="f-time" value="` +
    C(n.time || ``) +
    `" style="width:90px;background:none;border:0;border-bottom:1px solid var(--rule)"></div>` +
    `<div id="igb">` +
    igBlock(n) +
    `</div><div class="row" style="flex-direction:column;align-items:stretch"><label>caption ` +
    (s && !n.caption ? `<span class="hint">(from the piece; writing here replaces it for this post)</span>` : ``) +
    `</label><textarea id="f-cap" placeholder="` +
    C(s || `caption`) +
    `" style="min-height:140px">` +
    C(n.caption || ``) +
    `</textarea><div class="row"><span class="hint" id="f-capn"></span><span class="sp" style="flex:1"></span><button class="btn small" id="fcopy">copy</button></div></div><div class="row" style="flex-direction:column;align-items:stretch"><label>note for the team</label><textarea id="f-note" style="min-height:60px">` +
    C(n.note || ``) +
    `</textarea></div><div class="row"><button class="btn small" id="ftop">to the top</button><button class="btn small" id="fbot">to the bottom</button><button class="btn small" id="farch">` +
    (n.hidden ? `put back on the grid` : `archive`) +
    `</button><button class="btn small" id="fdel">remove</button></div><p class="hint">` +
    C(i) +
    (n.by ? ` · added by ` + C(T.people[n.by] || n.by) : ``) +
    (n._by ? ` · last change ` + C(String(n._by).split(`@`)[0]) : ``) +
    `</p></div>`;
  let c = () => {
    let e = x(`#f-cap`).value || s;
    x(`#f-capn`).textContent = e.length + ` / 2200 · ` + (e.match(/#\w+/g) || []).length + ` / 30 hashtags`;
  };
  (c(),
    (x(`#fx`).onclick = () => {
      ((T.sel = ``), X(), Q());
    }));
  let l = x(`#fxedit`);
  l && ((l.title = Ue(n)), (l.onclick = () => We(n)));
  let u = x(`#ffull`);
  u && (u.onclick = () => U(n, T.slide, !0));
  let m = x(`#fprev`);
  m &&
    ((m.style.cursor = `zoom-in`),
    (m.onclick = (e) => {
      e.target.tagName !== `VIDEO` && U(n, T.slide);
    }));
  let ee = x(`#fsl-`);
  (ee &&
    ((ee.onclick = () => {
      ((T.slide = (T.slide - 1 + o) % o), Q());
    }),
    (x(`#fsl\\+`).onclick = () => {
      ((T.slide = (T.slide + 1) % o), Q());
    })),
    (x(`#f-status`).onchange = (e) => {
      let t = e.target.value;
      (t !== `scheduled` && t !== `posted` && n.ig && /queued|wait/.test(n.ig.state || ``) && (n.ig = { ...n.ig, state: ``, container: ``, children: [] }), Z(n, `status`, t), Q());
    }),
    igWire(n),
    S(`[data-ptype]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let t = e.dataset.ptype;
          (Z(n, `ptype`, n.ptype === t ? `none` : t), Q());
        }),
    ));
  let te = x(`#nt-open`);
  te &&
    (te.onclick = () => {
      ((T.newType = !0), Q());
      let e = x(`#nt-code`);
      e && e.focus();
    });
  let ne = x(`#nt-no`);
  ne &&
    (ne.onclick = () => {
      ((T.newType = !1), Q());
    });
  let E = x(`#nt-out`);
  E && (E.onclick = () => E.setAttribute(`aria-pressed`, E.getAttribute(`aria-pressed`) !== `true`));
  let re = x(`#nt-ok`);
  (re &&
    (re.onclick = () => {
      let e = O(),
        t = (x(`#nt-code`).value || ``).trim().toUpperCase(),
        r = (x(`#nt-name`).value || ``).trim() || t.toLowerCase(),
        i = x(`#nt-bg`).value,
        a = x(`#nt-out`).getAttribute(`aria-pressed`) === `true`;
      if (!e || !t) {
        D(`write a short code first`);
        return;
      }
      let o = { key: `c-` + w(), code: t, name: r, bg: i, fg: a ? i : _(i), outline: a };
      ((e.types = (e.types || []).concat([o])),
        L(e),
        (T.newType = !1),
        Z(n, `ptype`, o.key),
        Le(),
        Q(),
        D(`type ` + t + ` added for ` + (e.name || `this feed`) + ` and given to this post`));
    }),
    S(`[data-ntdel]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let t = O();
          if (!t || !confirm(`remove this type? the posts that have it go back to no type`)) return;
          let n = e.dataset.ntdel;
          ((t.types = (t.types || []).filter((e) => e.key !== n)),
            L(t),
            k()
              .filter((e) => e.ptype === n)
              .forEach((e) => Z(e, `ptype`, ``)),
            Le(),
            Q());
        }),
    ),
    [`date`, `time`].forEach((k) => {
      let f = x(`#f-` + k),
        tm = 0,
        put = (v, redraw) => {
          (clearTimeout(tm), v !== (n[k] || ``) && (igTouch(n), Z(n, k, v)), redraw ? Q() : igBox(n));
        };
      ((f.onchange = (e) => put(e.target.value, !0)),
        (f.oninput = (e) => {
          let v = e.target.value;
          (clearTimeout(tm), v && (tm = setTimeout(() => put(v, !1), 300)));
        }));
    }));
  let ie = 0;
  x(`#f-cap`).oninput = (e) => {
    ((n.caption = e.target.value), c(), clearTimeout(ie), (ie = setTimeout(() => (igTouch(n), I(n)), 700)));
  };
  let oe = 0;
  ((x(`#f-note`).oninput = (e) => {
    ((n.note = e.target.value), clearTimeout(oe), (oe = setTimeout(() => I(n), 700)));
  }),
    (x(`#fcopy`).onclick = () => Je(n.caption || s)),
    (x(`#ftop`).onclick = () => (gridOld() ? Ve(n) : Be(n))),
    (x(`#fbot`).onclick = () => (gridOld() ? Be(n) : Ve(n))),
    (x(`#fdel`).onclick = () => le(n)),
    (x(`#farch`).onclick = () => He(n, !n.hidden)));
  let se = x(`#fplay`);
  se &&
    (se.onclick = async () => {
      let e = await Ye((n.media || [])[T.slide] || n.media.find((e) => e.kind === `video`));
      e && (x(`#fprev`).innerHTML = `<video src="` + e + `" controls autoplay playsinline style="width:100%"></video>`);
    });
  let P = x(`#fdl`);
  P &&
    (P.onclick = async () => {
      for (let e of n.media) {
        let t = await Ye(e);
        t && window.open(t, `_blank`);
      }
    });
  let F = x(`#fdbx`);
  F &&
    (F.onclick = async () => {
      try {
        if (!(await p.status()).connected) {
          D(`dropbox is not connected yet: an admin connects it in function-system settings`);
          return;
        }
      } catch (e) {
        D(`dropbox: ` + (e.message || e));
        return;
      }
      let e = n.media || [],
        t = e.length > 1,
        r = a((n.date ? n.date + ` ` : ``) + String((e[0] && e[0].name) || `post`).replace(/\.[^.]+$/, ``));
      F.disabled = !0;
      let i = 0;
      try {
        for (let n = 0; n < e.length; n++) {
          let a = e[n];
          F.textContent = `dropbox ` + (n + 1) + ` / ` + e.length;
          let { data: o, error: s } = await d.storage.from(f).download(a.path);
          if (s) throw s;
          let c = ((a.name || ``).match(/\.([a-z0-9]+)$/i) || [0, (o.type.split(`/`)[1] || `bin`).replace(`jpeg`, `jpg`).replace(`quicktime`, `mov`)])[1].toLowerCase();
          (await p.put(t ? r + `/` + String(n + 1).padStart(2, `0`) + `.` + c : r + `.` + c, o), i++);
        }
        let a = n.caption || (n.src === `piece` ? M(n) : ``);
        (a && a.trim() && (await p.put(t ? r + `/caption.txt` : r + ` caption.txt`, new Blob([a], { type: `text/plain` }))),
          D((i === 1 ? `the file is` : i + ` files are`) + ` in dropbox, ig assets` + (t ? ` / ` + r : ``)));
      } catch (e) {
        D(`dropbox: ` + (e.message || e));
      }
      ((F.disabled = !1), (F.textContent = `to dropbox`));
    });
}
((document.getElementById(`app`).innerHTML =
  `<div class="bar" id="fbar"></div><div class="fmain" id="fmain"><div class="msg">loading…</div></div><div class="panel" id="fpanel"></div>`),
  oe());
var Xe = [
    [`article`, `article`],
    [`ofd`, `online fiction digest`],
    [`newsletter`, `newsletter`],
    [`other`, `other`],
  ],
  Ze = [
    [`site`, `site`],
    [`substack`, `substack`],
    [`instagram`, `instagram`],
  ],
  Qe = [
    [`idea`, `idea`],
    [`commissioned`, `commissioned`],
    [`writing`, `being written`],
    [`delivered`, `delivered`],
    [`editing`, `editing`],
    [`ready`, `ready`],
    [`published`, `published`],
  ],
  $e = [`delivered`, `editing`, `ready`, `published`],
  et = (e) => String(e).padStart(2, `0`),
  tt = (e) => e.getFullYear() + `-` + et(e.getMonth() + 1) + `-` + et(e.getDate()),
  $ = (e, t) => {
    let n = new Date(e + `T12:00:00`);
    return (n.setDate(n.getDate() + t), tt(n));
  },
  nt = [`january`, `february`, `march`, `april`, `may`, `june`, `july`, `august`, `september`, `october`, `november`, `december`];
function rt() {
  return T.plan.filter((e) => e.feed === T.cur);
}
function it(e) {
  let t = e.channels || [];
  return !t.length || t.some((e) => T.calShow[e]);
}
async function at(e) {
  if (!T.plan.some((t) => t.id === e.id)) return !1;
  let { id: t, _at: n, _by: r, ...i } = e,
    { error: a } = await d.from(`xn_plan`).upsert({ id: t, data: i });
  return !a || (D(`not saved: ` + a.message), !1);
}
async function ot(e) {
  if (!confirm(`remove "` + (e.title || `this piece`) + `" from the calendar?`)) return;
  let t = T.plan.slice();
  ((T.plan = T.plan.filter((t) => t.id !== e.id)), (T.selPlan = ``), J());
  let { error: n } = await d.from(`xn_plan`).delete().eq(`id`, e.id);
  n && ((T.plan = t), J(), D(`not removed: ` + n.message));
}
function st(e, t) {
  t ||= `article`;
  let n = {
    id: w(`pl`),
    feed: T.cur,
    kind: t,
    title: t === `ofd` ? `online fiction digest` : ``,
    channels: t === `ofd` ? [`substack`, `site`, `instagram`] : [`site`, `instagram`],
    date: e || ``,
    time: ``,
    contributor: ``,
    due: e ? $(e, t === `ofd` ? -1 : -7) : ``,
    status: `idea`,
    post: ``,
    link: ``,
    notes: ``,
    by: T.me,
  };
  (T.plan.push(n),
    (T.selPlan = n.id),
    (T.sel = ``),
    at(n),
    J(),
    setTimeout(() => {
      let e = x(`#pl-title`);
      e && (e.focus(), e.select());
    }, 30));
}
function ct(e) {
  let t = e.caption || (e.src === `piece` ? M(e) || N(e) : ``);
  return (
    String(t)
      .split(
        `
`,
      )[0]
      .slice(0, 60) || `post`
  );
}
function lt(e, t) {
  let n = tt(new Date()),
    r = T.month ? new Date(T.month + `-01T12:00:00`) : new Date();
  r.setDate(1);
  let i = new Date(r);
  i.setDate(i.getDate() - ((i.getDay() + 6) % 7));
  let a = rt(),
    o = k().filter((e) => !e.hidden),
    s = T.calShow,
    c = (e) => {
      let t = j(e)[0];
      return (
        `<div class="cc ig st-` +
        C(e.status) +
        (e.id === T.sel ? ` on` : ``) +
        `" draggable="true" data-cpost="` +
        e.id +
        `" title="instagram · ` +
        C(ct(e)) +
        `">` +
        (t ? `<img src="` + tb(t) + `" alt="" loading="lazy" decoding="async">` : ``) +
        y(e) +
        `<span>` +
        C(e.time ? e.time + ` ` : ``) +
        C(ct(e)) +
        `</span></div>`
      );
    },
    l = (e) => (e.channels || []).map((e) => `<i class="ch ch-` + e + `">` + (e === `site` ? `site` : e === `substack` ? `sub` : `ig`) + `</i>`).join(``),
    u = (e) =>
      `<div class="cc pub k-` +
      C(e.kind) +
      ` ps-` +
      C(e.status) +
      (e.id === T.selPlan ? ` on` : ``) +
      `" draggable="true" data-cplan="` +
      e.id +
      `" data-what="date">` +
      l(e) +
      `<span>` +
      C(e.title || `untitled`) +
      (e.contributor ? ` · ` + C(e.contributor) : ``) +
      `</span></div>`,
    d = (e) =>
      `<div class="cc due` +
      ($e.includes(e.status) ? ` got` : e.due < n ? ` late` : ``) +
      (e.id === T.selPlan ? ` on` : ``) +
      `" draggable="true" data-cplan="` +
      e.id +
      `" data-what="due" title="delivery: ` +
      C(e.contributor || `someone`) +
      `, ` +
      C(e.title || `untitled`) +
      `"><span>due · ` +
      C(e.contributor || `someone`) +
      ` · ` +
      C(e.title || `untitled`) +
      `</span></div>`,
    f =
      `<div class="fcalwrap"><div class="fcalh"><button class="btn small" id="cal-prev" aria-label="previous month">‹</button><b>` +
      nt[r.getMonth()] +
      ` ` +
      r.getFullYear() +
      `</b><button class="btn small" id="cal-next" aria-label="next month">›</button><button class="btn small" id="cal-today">today</button><span class="sp"></span>` +
      [
        [`instagram`, `instagram`],
        [`site`, `site`],
        [`substack`, `substack`],
        [`due`, `deliveries`],
      ]
        .map((e) => `<button class="btn small" data-cshow="` + e[0] + `" aria-pressed="` + !!s[e[0]] + `">` + e[1] + `</button>`)
        .join(``) +
      `<button class="btn small p" id="cal-add">+ article</button><button class="btn small" id="cal-addofd">+ ofd</button></div><div class="fcal"><div class="cdh">mon</div><div class="cdh">tue</div><div class="cdh">wed</div><div class="cdh">thu</div><div class="cdh">fri</div><div class="cdh">sat</div><div class="cdh">sun</div>`;
  for (let e = 0; e < 42; e++) {
    let t = new Date(i);
    t.setDate(i.getDate() + e);
    let l = tt(t),
      p = t.getMonth() !== r.getMonth(),
      m = (t.getDay() + 6) % 7,
      h = ``;
    (s.instagram &&
      o
        .filter((e) => e.date === l)
        .sort((e, t) => String(e.time || ``).localeCompare(String(t.time || ``)))
        .forEach((e) => (h += c(e))),
      a.filter((e) => e.date === l && it(e)).forEach((e) => (h += u(e))),
      s.due && a.filter((e) => e.due === l).forEach((e) => (h += d(e))),
      a.some((e) => e.kind === `ofd` && e.date === $(l, 1)) && (h += `<div class="cc prep">ofd prep: choose the piece, illustration, instagram layout</div>`),
      m === 4 && l >= n && !a.some((e) => e.kind === `ofd` && e.date === l) && (h += `<button class="cc ghost" data-newofd="` + l + `">+ online fiction digest</button>`),
      (f +=
        `<div class="cd` +
        (p ? ` out` : ``) +
        (l === n ? ` now` : ``) +
        `" data-day="` +
        l +
        `"><div class="cdn"><span>` +
        t.getDate() +
        `</span><button class="cplus" data-newpub="` +
        l +
        `" title="an article on this day">+</button></div>` +
        h +
        `</div>`));
  }
  f += `</div>`;
  let p = a.filter((e) => !e.date && it(e)),
    m = s.instagram ? o.filter((e) => !e.date && e.status !== `posted`) : [];
  f +=
    `<div class="cloose" data-day=""><h4>no date yet <span class="hint">drag onto a day; drag back here to take the date away</span></h4>` +
    (p.length + m.length ? p.map(u).join(``) + m.map(c).join(``) : `<span class="hint">everything has a date.</span>`) +
    `</div>`;
  let h = a.filter((e) => e.due && !$e.includes(e.status)).sort((e, t) => e.due.localeCompare(t.due));
  ((f +=
    `<div class="cdues"><h4>deliveries</h4>` +
    (h.length
      ? `<table>` +
        h
          .map(
            (e) =>
              `<tr data-cplanrow="` +
              e.id +
              `" class="` +
              (e.due < n ? `late` : ``) +
              `"><td>` +
              C(Y(e.due)) +
              `</td><td>` +
              C(e.contributor || `someone`) +
              `</td><td>` +
              C(e.title || `untitled`) +
              `</td><td>` +
              C((Qe.find((t) => t[0] === e.status) || [0, e.status])[1]) +
              `</td><td>` +
              (e.date ? `out ` + C(Y(e.date)) : `no date`) +
              `</td></tr>`,
          )
          .join(``) +
        `</table>`
      : `<p class="hint">nothing to wait for.</p>`) +
    `</div></div>`),
    (e.innerHTML = f));
  let g = (e) => {
    let t = new Date(r);
    (t.setMonth(t.getMonth() + e), (T.month = t.getFullYear() + `-` + et(t.getMonth() + 1)), X());
  };
  ((x(`#cal-prev`).onclick = () => g(-1)),
    (x(`#cal-next`).onclick = () => g(1)),
    (x(`#cal-today`).onclick = () => {
      ((T.month = ``), X());
    }),
    S(`[data-cshow]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          ((T.calShow[e.dataset.cshow] = !T.calShow[e.dataset.cshow]), X());
        }),
    ),
    (x(`#cal-add`).onclick = () => st(``, `article`)),
    (x(`#cal-addofd`).onclick = () => {
      let e = new Date();
      for (; e.getDay() !== 5;) e.setDate(e.getDate() + 1);
      let t = tt(e);
      for (; rt().some((e) => e.kind === `ofd` && e.date === t);) t = $(t, 7);
      st(t, `ofd`);
    }),
    S(`[data-newofd]`, e).forEach(
      (e) =>
        (e.onclick = (t) => {
          (t.stopPropagation(), st(e.dataset.newofd, `ofd`));
        }),
    ),
    S(`[data-newpub]`, e).forEach(
      (e) =>
        (e.onclick = (t) => {
          (t.stopPropagation(), st(e.dataset.newpub, `article`));
        }),
    ),
    S(`[data-cplan]`, e).forEach((e) => {
      e.onclick = (t) => {
        (t.stopPropagation(), (T.selPlan = e.dataset.cplan), (T.sel = ``), J());
      };
    }),
    S(`[data-cplanrow]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          ((T.selPlan = e.dataset.cplanrow), (T.sel = ``), J());
        }),
    ),
    S(`[data-cpost]`, e).forEach((e) => {
      ((e.onclick = (t) => {
        (t.stopPropagation(), (T.sel = e.dataset.cpost), (T.selPlan = ``), (T.slide = 0), J());
      }),
        (e.ondblclick = () => U(A(e.dataset.cpost), 0)));
    }),
    S(`[draggable][data-cpost],[draggable][data-cplan]`, e).forEach(
      (e) =>
        (e.ondragstart = (t) => {
          (t.dataTransfer.setData(`text/x-cal`, JSON.stringify(e.dataset.cpost ? { post: e.dataset.cpost } : { plan: e.dataset.cplan, what: e.dataset.what })),
            (t.dataTransfer.effectAllowed = `move`));
        }),
    ),
    S(`[data-day]`, e).forEach((e) => {
      ((e.ondragover = (t) => {
        [...t.dataTransfer.types].includes(`text/x-cal`) && (t.preventDefault(), e.classList.add(`over`));
      }),
        (e.ondragleave = () => e.classList.remove(`over`)),
        (e.ondrop = (t) => {
          (t.preventDefault(), e.classList.remove(`over`));
          let n;
          try {
            n = JSON.parse(t.dataTransfer.getData(`text/x-cal`));
          } catch {
            return;
          }
          let r = e.dataset.day;
          if (n.post) {
            let e = A(n.post);
            if (!e) return;
            ((e.date = r), r && e.status === `idea` && (e.status = `scheduled`), X(), Q(), I(e));
          } else {
            let e = T.plan.find((e) => e.id === n.plan);
            if (!e) return;
            (n.what === `due` ? (e.due = r) : (e.date = r), X(), Q(), at(e));
          }
        }));
    }));
}
function ut(e, t) {
  let n = k().filter((e) => !e.hidden),
    r = [
      ...new Set(
        T.plan
          .map((e) => e.contributor)
          .filter(Boolean)
          .concat(Object.values(T.people)),
      ),
    ].sort(),
    i = (e, t, n) =>
      `<select id="` +
      e +
      `">` +
      t.map((e) => `<option value="` + C(e[0]) + `"` + (String(n) === String(e[0]) ? ` selected` : ``) + `>` + C(e[1]) + `</option>`).join(``) +
      `</select>`,
    a = t.post && n.find((e) => e.id === t.post);
  e.innerHTML =
    `<div class="sec"><h3><span>` +
    C((Xe.find((e) => e[0] === t.kind) || [0, `piece`])[1]) +
    `</span><button class="btn small" id="pl-x">close</button></h3><div class="row" style="flex-direction:column;align-items:stretch"><label>title</label><input type="text" id="pl-title" value="` +
    C(t.title || ``) +
    `" placeholder="title"></div><div class="row"><label>kind</label>` +
    i(`pl-kind`, Xe, t.kind) +
    `</div><div class="row"><label>where</label>` +
    Ze.map((e) => `<button class="btn small" data-plch="` + e[0] + `" aria-pressed="` + (t.channels || []).includes(e[0]) + `">` + e[1] + `</button>`).join(``) +
    `</div><div class="row"><label>comes out</label><input type="date" id="pl-date" value="` +
    C(t.date || ``) +
    `"><input type="time" id="pl-time" value="` +
    C(t.time || ``) +
    `" style="width:90px"></div><div class="row"><label>written by</label><input type="text" id="pl-who" list="pl-names" value="` +
    C(t.contributor || ``) +
    `" placeholder="contributor"><datalist id="pl-names">` +
    r.map((e) => `<option value="` + C(e) + `">`).join(``) +
    `</datalist></div><div class="row"><label>delivers by</label><input type="date" id="pl-due" value="` +
    C(t.due || ``) +
    `">` +
    (t.date
      ? `<button class="btn small" id="pl-due1" title="the day before it comes out">day before</button><button class="btn small" id="pl-due7">a week before</button>`
      : ``) +
    `</div><div class="row"><label>status</label>` +
    i(`pl-st`, Qe, t.status) +
    `</div><div class="row"><label>instagram post</label>` +
    i(`pl-post`, [[``, `none`]].concat(n.map((e) => [e.id, (e.date ? Y(e.date) + ` · ` : ``) + ct(e)])), t.post || ``) +
    `</div>` +
    (a ? `<div class="row"><label></label><button class="btn small" id="pl-open">open the post</button></div>` : ``) +
    (t.entry
      ? `<div class="row"><label>ax(be</label><a class="btn small" href="/axbe/?p=` + encodeURIComponent(t.entry) + `" target="_blank" rel="noopener">` + C(t.entry.split(`/`).pop().replace(/\.md$/, ``)) + `</a><span class="hint">` + C(t.state === `done` ? `live` : t.state === `error` ? `error · ` + (t.error || ``) : t.auto ? `goes live ` + Y(t.date) + (t.time ? ` ` + t.time : ``) : ``) + `</span></div>`
      : ``) +
    `<div class="row"><label>link</label><input type="text" id="pl-link" value="` +
    C(t.link || ``) +
    `" placeholder="where it is published"></div><div class="row" style="flex-direction:column;align-items:stretch"><label>notes</label><textarea id="pl-notes" style="min-height:70px">` +
    C(t.notes || ``) +
    `</textarea></div><div class="row"><button class="btn small" id="pl-del">remove</button></div>` +
    (t.kind, ``) +
    `</div>`;
  let o = (e, n, r) => {
    ((t[e] = n), at(t), X(), r && Q());
  };
  ((x(`#pl-x`).onclick = () => {
    ((T.selPlan = ``), J());
  }),
    (x(`#pl-title`).onchange = (e) => o(`title`, e.target.value.trim())),
    (x(`#pl-kind`).onchange = (e) => {
      let n = e.target.value;
      ((t.kind = n), n === `ofd` && !(t.channels || []).includes(`substack`) && (t.channels = [`substack`, `site`, `instagram`]), o(`kind`, n, !0));
    }),
    S(`[data-plch]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let n = e.dataset.plch,
            r = new Set(t.channels || []);
          (r.has(n) ? r.delete(n) : r.add(n),
            o(
              `channels`,
              Ze.map((e) => e[0]).filter((e) => r.has(e)),
              !0,
            ));
        }),
    ),
    (x(`#pl-date`).onchange = (e) => o(`date`, e.target.value, !0)),
    (x(`#pl-time`).onchange = (e) => o(`time`, e.target.value)),
    (x(`#pl-who`).onchange = (e) => o(`contributor`, e.target.value.trim())),
    (x(`#pl-due`).onchange = (e) => o(`due`, e.target.value)));
  let s = x(`#pl-due1`);
  s && (s.onclick = () => o(`due`, $(t.date, -1), !0));
  let c = x(`#pl-due7`);
  (c && (c.onclick = () => o(`due`, $(t.date, -7), !0)),
    (x(`#pl-st`).onchange = (e) => o(`status`, e.target.value)),
    (x(`#pl-post`).onchange = (e) => o(`post`, e.target.value, !0)));
  let l = x(`#pl-open`);
  (l &&
    (l.onclick = () => {
      ((T.sel = t.post), (T.selPlan = ``), J(), U(A(t.post), 0));
    }),
    (x(`#pl-link`).onchange = (e) => o(`link`, e.target.value.trim())),
    (x(`#pl-notes`).onchange = (e) => o(`notes`, e.target.value)),
    (x(`#pl-del`).onclick = () => ot(t)));
}
