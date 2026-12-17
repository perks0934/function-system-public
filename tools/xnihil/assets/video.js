import { n as e, t } from "./dither.js";
import { n, t as r } from "./mp4-muxer.js";
import { _ as i, a, c as o, d as s, f as c, g as l, h as u, i as d, l as f, m as p, n as m, o as h, p as g, r as _, s as v, t as y, u as ee } from "./main.js";
import { a as te, i as b, n as ne, o as re, r as ie, t as ae } from "./voices.js";
var oe = `/x-nihil/`,
  se = new URLSearchParams(location.search).has(`embed`),
  ce = { story: [1080, 1920, `reel / story 9:16`], post45: [1080, 1350, `video 4:5`], square: [1080, 1080, `video 1:1`], wide: [1920, 1080, `video 16:9`] },
  le = `xnihil-media`,
  ue = 52428800,
  x = 76,
  de = [
    [`source-over`, `normal`],
    [`multiply`, `multiply`],
    [`screen`, `screen`],
    [`overlay`, `overlay`],
    [`darken`, `darken`],
    [`lighten`, `lighten`],
    [`color-dodge`, `colour dodge`],
    [`color-burn`, `colour burn`],
    [`hard-light`, `hard light`],
    [`soft-light`, `soft light`],
    [`difference`, `difference`],
    [`exclusion`, `exclusion`],
    [`hue`, `hue`],
    [`saturation`, `saturation`],
    [`color`, `colour`],
    [`luminosity`, `luminosity`],
  ],
  fe = [
    [``, `cut`],
    [`dissolve`, `cross dissolve`],
    [`black`, `dip to black`],
    [`white`, `dip to white`],
    [`wipeL`, `wipe to the left`],
    [`wipeR`, `wipe to the right`],
    [`wipeU`, `wipe up`],
    [`wipeD`, `wipe down`],
    [`pushL`, `push left`],
    [`pushR`, `push right`],
    [`pushU`, `push up`],
    [`pushD`, `push down`],
    [`zoom`, `zoom`],
    [`blur`, `blur`],
    [`spin`, `spin`],
    [`circle`, `circle`],
  ],
  pe = [
    [``, `cut`],
    [`fade`, `fade in`],
    [`black`, `from black`],
    [`white`, `from white`],
    [`zoomin`, `zoom in (from large)`],
    [`zoomout`, `zoom in (from small)`],
    [`slideL`, `slide in from the left`],
    [`slideR`, `slide in from the right`],
    [`slideU`, `slide in from above`],
    [`slideD`, `slide in from below`],
    [`blur`, `blur in`],
    [`spin`, `spin in`],
    [`pop`, `pop`],
    [`type`, `typewriter`],
  ],
  me = [
    [``, `cut`],
    [`fade`, `fade out`],
    [`black`, `to black`],
    [`white`, `to white`],
    [`zoomin`, `zoom out (grows)`],
    [`zoomout`, `zoom out (shrinks)`],
    [`slideL`, `slide out to the left`],
    [`slideR`, `slide out to the right`],
    [`slideU`, `slide out upwards`],
    [`slideD`, `slide out downwards`],
    [`blur`, `blur out`],
    [`spin`, `spin out`],
    [`pop`, `pop out`],
  ],
  he = [
    [``, `still`],
    [`blink`, `blink`],
    [`scroll`, `scroll up (credits)`],
    [`marquee`, `marquee (right to left)`],
    [`shake`, `shake`],
    [`pulse`, `pulse`],
    [`float`, `float`],
    [`wobble`, `wobble`],
    [`spin`, `spin slowly`],
    [`bounce`, `bounce`],
  ],
  ge = [
    [``, `still`],
    [`kenin`, `slow zoom in`],
    [`kenout`, `slow zoom out`],
    [`panL`, `pan to the left`],
    [`panR`, `pan to the right`],
    [`shake`, `shake`],
    [`pulse`, `pulse`],
    [`drift`, `drift`],
  ],
  _e = [
    [`color`, `a colour`],
    [`gradient`, `a gradient`],
    [`media`, `an image, gif or video`],
    [`blur`, `the clip, blurred`],
  ],
  ve = typeof CanvasRenderingContext2D < `u` && `filter` in CanvasRenderingContext2D.prototype,
  ye = (e) => (e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e));
function be(e, t, n, r) {
  t = O(t, 0, 1);
  let i = ye(t),
    a = { alpha: 1, s: 1, tx: 0, ty: 0, rot: 0, blur: 0, fill: ``, fillA: 0 };
  switch (e) {
    case `fade`:
      a.alpha = t;
      break;
    case `black`:
      ((a.fill = `#000000`), (a.fillA = 1 - t));
      break;
    case `white`:
      ((a.fill = `#ffffff`), (a.fillA = 1 - t));
      break;
    case `zoomin`:
      ((a.s = 1.4 - 0.4 * i), (a.alpha = Math.min(1, t * 2)));
      break;
    case `zoomout`:
      ((a.s = 0.55 + 0.45 * i), (a.alpha = Math.min(1, t * 2)));
      break;
    case `slideL`:
      a.tx = -(1 - i) * n;
      break;
    case `slideR`:
      a.tx = (1 - i) * n;
      break;
    case `slideU`:
      a.ty = -(1 - i) * r;
      break;
    case `slideD`:
      a.ty = (1 - i) * r;
      break;
    case `blur`:
      ((a.blur = (1 - i) * 28), (a.alpha = Math.min(1, t * 1.6)));
      break;
    case `spin`:
      ((a.rot = ((1 - i) * Math.PI) / 2), (a.s = 0.4 + 0.6 * i), (a.alpha = Math.min(1, t * 2)));
      break;
    case `pop`:
      ((a.s = t < 0.7 ? 0.3 + (t / 0.7) * 0.85 : 1.15 - 0.15 * ((t - 0.7) / 0.3)), (a.alpha = Math.min(1, t * 4)));
  }
  return a;
}
var xe = [null, null],
  Se = null;
function Ce(e, t, n) {
  let r = xe[e];
  ((r ||= xe[e] = j(t, n)), (r.width !== t || r.height !== n) && ((r.width = t), (r.height = n)));
  let i = r.getContext(`2d`, { willReadFrequently: !0 });
  return (i.setTransform(1, 0, 0, 1, 0, 0), (i.globalAlpha = 1), (i.globalCompositeOperation = `source-over`), (i.filter = `none`), i.clearRect(0, 0, t, n), r);
}
function we(e, t) {
  let n = Math.max(2, Math.min(16, Math.round(t / 2))),
    r = Math.max(2, Math.round(e.width / n)),
    i = Math.max(2, Math.round(e.height / n));
  ((Se ||= j(r, i)), (Se.width !== r || Se.height !== i) && ((Se.width = r), (Se.height = i)));
  let a = Se.getContext(`2d`);
  return ((a.imageSmoothingEnabled = !0), a.clearRect(0, 0, r, i), a.drawImage(e, 0, 0, r, i), a.drawImage(Se, 0, 0, r, i, 0, 0, r, i), Se);
}
function S(e, t, n, r, i, a) {
  (e.save(),
    e.setTransform(1, 0, 0, 1, 0, 0),
    (e.globalCompositeOperation = `source-over`),
    a && (e.beginPath(), e.rect(a[0], a[1], a[2], a[3]), e.clip()),
    a && a.length > 4 && (e.beginPath(), e.arc(a[4], a[5], Math.max(0.1, a[6]), 0, Math.PI * 2), e.clip()),
    (e.globalAlpha = O(i.alpha, 0, 1)));
  let o = t,
    s = (i.blur * n) / w.doc.W;
  (s > 0.5 && (ve ? (e.filter = `blur(` + s.toFixed(1) + `px)`) : (o = we(t, s))),
    e.translate(n / 2 + i.tx, r / 2 + i.ty),
    i.rot && e.rotate(i.rot),
    i.s !== 1 && e.scale(i.s, i.s),
    (e.imageSmoothingEnabled = !0),
    e.drawImage(o, -n / 2, -r / 2, n, r),
    e.restore(),
    i.fillA > 0 && (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), (e.globalAlpha = O(i.fillA, 0, 1)), (e.fillStyle = i.fill), e.fillRect(0, 0, n, r), e.restore()));
}
function Te(e, t, n, r, i, a, o) {
  let s = ye(i),
    c = () => ({ alpha: 1, s: 1, tx: 0, ty: 0, rot: 0, blur: 0, fill: ``, fillA: 0 });
  switch (r) {
    case `black`:
    case `white`: {
      let s = r === `black` ? `#000000` : `#ffffff`;
      i < 0.5 ? S(e, t, a, o, Object.assign(c(), { fill: s, fillA: i * 2 })) : S(e, n, a, o, Object.assign(c(), { fill: s, fillA: (1 - i) * 2 }));
      return;
    }
    case `wipeL`:
      (S(e, t, a, o, c()), S(e, n, a, o, c(), [a * (1 - s), 0, a * s + 1, o]));
      return;
    case `wipeR`:
      (S(e, t, a, o, c()), S(e, n, a, o, c(), [0, 0, a * s + 1, o]));
      return;
    case `wipeU`:
      (S(e, t, a, o, c()), S(e, n, a, o, c(), [0, o * (1 - s), a, o * s + 1]));
      return;
    case `wipeD`:
      (S(e, t, a, o, c()), S(e, n, a, o, c(), [0, 0, a, o * s + 1]));
      return;
    case `pushL`:
      (S(e, t, a, o, Object.assign(c(), { tx: -s * a })), S(e, n, a, o, Object.assign(c(), { tx: (1 - s) * a })));
      return;
    case `pushR`:
      (S(e, t, a, o, Object.assign(c(), { tx: s * a })), S(e, n, a, o, Object.assign(c(), { tx: -(1 - s) * a })));
      return;
    case `pushU`:
      (S(e, t, a, o, Object.assign(c(), { ty: -s * o })), S(e, n, a, o, Object.assign(c(), { ty: (1 - s) * o })));
      return;
    case `pushD`:
      (S(e, t, a, o, Object.assign(c(), { ty: s * o })), S(e, n, a, o, Object.assign(c(), { ty: -(1 - s) * o })));
      return;
    case `zoom`:
      (S(e, t, a, o, Object.assign(c(), { s: 1 + 0.35 * s, alpha: 1 - s })), S(e, n, a, o, Object.assign(c(), { s: 1.35 - 0.35 * s, alpha: s })));
      return;
    case `blur`:
      (S(e, t, a, o, Object.assign(c(), { blur: s * 28, alpha: 1 - s })), S(e, n, a, o, Object.assign(c(), { blur: (1 - s) * 28, alpha: s })));
      return;
    case `spin`:
      (S(e, t, a, o, Object.assign(c(), { rot: (-s * Math.PI) / 2, s: 1 - 0.5 * s, alpha: 1 - s })),
        S(e, n, a, o, Object.assign(c(), { rot: ((1 - s) * Math.PI) / 2, s: 0.5 + 0.5 * s, alpha: s })));
      return;
    case `circle`:
      (S(e, t, a, o, c()), S(e, n, a, o, c(), [0, 0, a, o, a / 2, o / 2, (s * Math.hypot(a, o)) / 2]));
      return;
    default:
      (S(e, t, a, o, c()), S(e, n, a, o, Object.assign(c(), { alpha: s })));
  }
}
var Ee = [
    [`bw`, `1-bit black/white`],
    [`grey4`, `4 greys`],
    [`cga`, `cga`],
    [`gameboy`, `game boy`],
    [`blue`, `blue/white`],
    [`redblack`, `red/black/white`],
  ],
  De = [
    [`bayer4`, `ordered 4×4`],
    [`bayer8`, `ordered 8×8`],
    [`atkinson`, `atkinson`],
    [`floyd`, `floyd–steinberg`],
    [`threshold`, `threshold`],
  ],
  C,
  w,
  T,
  E = (e, t = document) => t.querySelector(e),
  D = (e, t = document) => [...t.querySelectorAll(e)],
  O = (e, t, n) => Math.max(t, Math.min(n, e)),
  Oe = (e) => new Promise((t) => setTimeout(t, e)),
  k = (e) => {
    e = Math.max(0, e);
    let t = Math.floor(e / 60),
      n = e - t * 60;
    return t + `:` + (n < 10 ? `0` : ``) + n.toFixed(2);
  },
  A = (e) => C.esc(e),
  j = (e, t) => {
    let n = document.createElement(`canvas`);
    return ((n.width = Math.max(2, Math.round(e))), (n.height = Math.max(2, Math.round(t))), n);
  };
function ke(e) {
  let t = ce[e] || ce.story;
  return {
    v: 1,
    mode: `video`,
    format: ce[e] ? e : `story`,
    W: t[0],
    H: t[1],
    bg: `#000000`,
    fps: 30,
    fadeOut: 0,
    caption: ``,
    media: {},
    clips: [],
    overlays: [],
    audio: [],
  };
}
var Ae = (e) => Math.max(0.04, (e.out - e.in) / (e.speed || 1)),
  je = (e) => Math.max(0.04, e.out - e.in);
function M() {
  let e = 0;
  return w.doc.clips.map((t) => {
    let n = e;
    return ((e += Ae(t)), { c: t, s: n, e });
  });
}
function Me() {
  let e = M();
  return e.length ? e[e.length - 1].e : 0;
}
function N() {
  let e = Me();
  return (w.doc.overlays.forEach((t) => (e = Math.max(e, t.end))), e || w.doc.audio.forEach((t) => (e = Math.max(e, t.start + je(t)))), Math.max(e, 0.5));
}
var P = () => {
  let e = w.sel;
  return (e && (e.k === `clip` ? w.doc.clips : e.k === `ov` ? w.doc.overlays : w.doc.audio).find((t) => t.id === e.id)) || null;
};
function Ne(e) {
  let t = e.type || ``;
  return t.startsWith(`video/`)
    ? `video`
    : t === `image/gif`
      ? `gif`
      : t.startsWith(`image/`)
        ? `image`
        : t.startsWith(`audio/`)
          ? `audio`
          : /\.(mp4|mov|webm|m4v)$/i.test(e.name || ``)
            ? `video`
            : /\.(mp3|wav|m4a|aac|ogg)$/i.test(e.name || ``)
              ? `audio`
              : null;
}
function Pe(e, t, n = 8e3) {
  return new Promise((r, i) => {
    let a = () => {
        (s(), r());
      },
      o = () => {
        (s(), i(Error(`this file could not be read`)));
      },
      s = () => {
        (e.removeEventListener(t, a), e.removeEventListener(`error`, o), clearTimeout(c));
      };
    (e.addEventListener(t, a), e.addEventListener(`error`, o));
    let c = setTimeout(a, n);
  });
}
async function Fe(e, t, n) {
  let r = { id: e, kind: t, blob: n, url: URL.createObjectURL(n), el: null, anim: null, dur: 0, w: 0, h: 0, abuf: void 0 };
  if (t === `video` || t === `audio`) {
    let e = document.createElement(t);
    ((e.preload = `auto`),
      (e.src = r.url),
      t === `video` && ((e.playsInline = !0), (e.muted = !1)),
      await Pe(e, `loadeddata`),
      (r.el = e),
      (r.dur = isFinite(e.duration) ? e.duration : 0),
      (r.w = e.videoWidth || 0),
      (r.h = e.videoHeight || 0));
  } else if (t === `gif`)
    try {
      let e = y(await n.arrayBuffer());
      ((r.anim = e.frames.length > 1 ? e : null), (r.el = e.frames[0].canvas), (r.w = e.width), (r.h = e.height), (r.dur = e.duration / 1e3));
    } catch {
      t = r.kind = `image`;
    }
  if (r.kind === `image`) {
    let e = new Image();
    ((e.src = r.url), await e.decode(), (r.el = e), (r.w = e.naturalWidth), (r.h = e.naturalHeight));
  }
  return (w.media.set(e, r), r);
}
async function Ie() {
  let e = Object.keys(w.doc.media),
    t = 0;
  for (let n of e) {
    (t++, Qt(`loading media ` + t + `/` + e.length));
    let r = w.doc.media[n];
    try {
      let { data: e, error: t } = await T.storage.from(le).download(r.path);
      if (t) throw t;
      let i = await Fe(n, r.kind, e);
      r.talk && (await ct(i));
    } catch {
      r.talk || C.toast(`could not load ` + r.name);
    }
  }
  ((w.mediaLoaded = !0), Qt(``), W());
}
async function Le(e, t, n) {
  let r = Ne(e);
  if (!r) {
    C.toast(`x-nihil video takes video, images, gifs and audio`);
    return;
  }
  if (e.size > ue) {
    C.toast(e.name + ` is ` + Math.round(e.size / 1048576) + ` MB: the limit is 50 MB per file, shorten or compress it first`);
    return;
  }
  let i = C.rid(`m`),
    a = ((e.name || ``).match(/\.([a-z0-9]+)$/i) || [0, { video: `mp4`, gif: `gif`, image: `png`, audio: `mp3` }[r]])[1].toLowerCase(),
    o;
  try {
    o = await Fe(i, r, e);
  } catch (e) {
    C.toast(e.message);
    return;
  }
  let s = {
    path: C.BID + `/` + i + `.` + a,
    kind: o.kind,
    name: String(e.name || o.kind)
      .replace(/\.[^.]+$/, ``)
      .slice(0, 60),
    dur: o.dur,
    w: o.w,
    h: o.h,
    mime: e.type,
  };
  Qt(`uploading ` + s.name + `…`);
  let { error: c } = await T.storage.from(le).upload(s.path, e, { contentType: e.type || void 0, upsert: !1 });
  if (c) {
    (Qt(``), C.toast(`upload failed: ` + c.message), w.media.delete(i));
    return;
  }
  (Qt(``), H(), (w.doc.media[i] = s));
  let l = w.doc;
  if (t === `bg` && s.kind !== `audio`) ((l.bgk = `media`), (l.bgMedia = i), (w.sel = null));
  else if (s.kind === `audio` || t === `audio`) {
    let e = { id: C.rid(`a`), media: i, start: t === `audio` && n != null ? n : 0, in: 0, out: s.dur || 10, vol: 1, fadeIn: 0, fadeOut: 0 };
    (l.audio.push(e), (w.sel = { k: `aud`, id: e.id }));
  } else if (t === `overlay`) {
    let e = ze(s.w, s.h, l.W * 0.6, l.H * 0.4, s.w < 200 && s.h < 200),
      t = s.kind === `gif` ? Math.max(2, s.dur * Math.ceil(2 / Math.max(s.dur, 0.1))) : 3,
      r = n ?? w.t,
      a = {
        id: C.rid(`o`),
        type: `image`,
        media: i,
        name: s.name,
        start: r,
        end: r + t,
        x: Math.round((l.W - e.w) / 2),
        y: Math.round((l.H - e.h) / 2),
        w: e.w,
        h: e.h,
        pixelated: e.small,
        opacity: 1,
        anim: ``,
      };
    (l.overlays.push(a), (w.sel = { k: `ov`, id: a.id }));
  } else {
    let e = {
        id: C.rid(`c`),
        media: i,
        name: s.name,
        in: 0,
        out: (s.kind === `video` && s.dur) || 3,
        speed: 1,
        fit: `cover`,
        zoom: 1,
        px: 0,
        py: 0,
        mute: !1,
        vol: 1,
        tin: ``,
        tout: ``,
        fx: {},
      },
      t = M(),
      r = l.clips.length;
    if (n != null) {
      let e = t.findIndex((e) => n < (e.s + e.e) / 2);
      e >= 0 && (r = e);
    }
    (l.clips.splice(r, 0, e), (w.sel = { k: `clip`, id: e.id }));
  }
  (U(), W());
}
async function Re(e, t, n, r) {
  return Le(new File([e], (t || `image`).replace(/[^\w.-]+/g, `-`) + (/gif/.test(e.type) ? `.gif` : `.png`), { type: e.type || `image/png` }), n, r);
}
function ze(e, t, n, r, i) {
  if (i) {
    let i = Math.max(1, Math.floor(Math.min(n / e, r / t) / 1.5));
    return { w: e * i, h: t * i, small: !0 };
  }
  let a = Math.min(1, n / e, r / t);
  return { w: Math.round(e * a), h: Math.round(t * a), small: !1 };
}
function Be(e, t) {
  return (
    (t = O(t, 0, Math.max(0, (e.duration || 0) - 0.001))),
    new Promise((n) => {
      if (Math.abs(e.currentTime - t) < 5e-4 && e.readyState >= 2) return n();
      let r = !1,
        i = () => {
          r || ((r = !0), e.removeEventListener(`seeked`, i), n());
        };
      (e.addEventListener(`seeked`, i), (e.currentTime = t), setTimeout(i, 2500));
    })
  );
}
var Ve = null,
  F = null,
  He = null,
  Ue = (e, t) => (e === !0 ? t : +e || 0);
function We(e) {
  return e
    ? !!(
        e.gray ||
        e.invert ||
        e.contrast ||
        e.brightness ||
        e.posterize ||
        e.dither ||
        e.lvb ||
        (e.lvg != null && e.lvg !== 1) ||
        (e.lvw != null && e.lvw !== 255) ||
        e.sharp ||
        e.duo ||
        e.xerox ||
        e.fry ||
        e.glow ||
        e.rgb ||
        e.scan ||
        e.mirror ||
        e.kaleido ||
        e.glitch ||
        e.pixel > 1 ||
        e.glare
      )
    : !1;
}
function Ge(n, r, a, d, m) {
  if (!We(d)) return;
  let _ = n.canvas;
  if ((n.save(), n.setTransform(1, 0, 0, 1, 0, 0), (n.globalAlpha = 1), (n.globalCompositeOperation = `source-over`), d.pixel > 1)) {
    let e = Math.max(1, d.pixel * m),
      t = Math.max(1, Math.round(r / e)),
      i = Math.max(1, Math.round(a / e));
    ((F ||= j(t, i)), (F.width !== t || F.height !== i) && ((F.width = t), (F.height = i)));
    let o = F.getContext(`2d`, { willReadFrequently: !0 });
    ((o.imageSmoothingEnabled = !0),
      o.clearRect(0, 0, t, i),
      o.drawImage(_, 0, 0, t, i),
      n.clearRect(0, 0, r, a),
      (n.imageSmoothingEnabled = !1),
      n.drawImage(F, 0, 0, r, a),
      (n.imageSmoothingEnabled = !0));
  }
  let y = d.gray || d.invert || d.contrast || d.brightness || d.posterize,
    te = d.lvb || (d.lvg != null && d.lvg !== 1) || (d.lvw != null && d.lvw !== 255);
  if (y || te || d.duo || d.fry) {
    let e = n.getImageData(0, 0, r, a);
    (y && Ke(e.data, d),
      te && f(e, d.lvb || 0, d.lvg == null ? 1 : d.lvg, d.lvw == null ? 255 : d.lvw),
      d.duo && h(e, d.duo1 || `#1a1206`, d.duo2 || `#c69a56`),
      d.fry && v(e),
      n.putImageData(e, 0, 0));
  }
  if (d.sharp || d.xerox || d.glow) {
    let e = Math.min(1, Math.sqrt(6e5 / (r * a))),
      t = Math.max(1, Math.round(r * e)),
      i = Math.max(1, Math.round(a * e)),
      c = m * e,
      l = n;
    e < 1 &&
      ((F ||= j(t, i)),
      (F.width !== t || F.height !== i) && ((F.width = t), (F.height = i)),
      (l = F.getContext(`2d`, { willReadFrequently: !0 })),
      (l.imageSmoothingEnabled = !0),
      l.clearRect(0, 0, t, i),
      l.drawImage(_, 0, 0, t, i));
    let u = l.getImageData(0, 0, t, i);
    (d.sharp && ee(u, Ue(d.sharp, 1), Math.max(1, Math.round(c))),
      d.xerox && s(u),
      d.glow && o(u, { width: Math.max(1, Math.round(2 * c)), bright: Ue(d.glow, 1.6) }),
      l.putImageData(u, 0, 0),
      e < 1 && (n.clearRect(0, 0, r, a), (n.imageSmoothingEnabled = !0), n.drawImage(F, 0, 0, r, a)));
  }
  let b = null;
  if (
    (d.rgb && (b = l(b || _, { shift: Math.max(1, Ue(d.rgb, 6) * m) })),
    d.glitch && (b = g(b || _, { amount: Ue(d.glitch, 1) })),
    d.mirror && (b = u(b || _)),
    d.kaleido && (b = p(b || _)),
    d.scan && (b = i(b || _)),
    d.glare && (b = c(b || _, { power: Ue(d.glare, 1) })),
    b && (n.clearRect(0, 0, r, a), n.drawImage(b, 0, 0, r, a)),
    d.dither)
  ) {
    let i = Math.max(1, (d.dpix || 3) * m),
      o = Math.ceil(r / i),
      s = Math.ceil(a / i);
    ((F ||= j(o, s)), (F.width !== o || F.height !== s) && ((F.width = o), (F.height = s)));
    let c = F.getContext(`2d`, { willReadFrequently: !0 });
    ((c.imageSmoothingEnabled = !0), c.clearRect(0, 0, o, s), c.drawImage(_, 0, 0, o, s));
    let l = c.getImageData(0, 0, o, s);
    ((l = e(l, { algo: d.dalgo || `bayer4`, palette: t[d.dpal || `bw`] || t.bw, pixel: 1, contrast: 0, brightness: 0 })),
      c.putImageData(l, 0, 0),
      n.clearRect(0, 0, r, a),
      (n.imageSmoothingEnabled = !1),
      n.drawImage(F, 0, 0, r, a));
  }
  n.restore();
}
function Ke(e, t) {
  let n = (259 * ((t.contrast || 0) + 255)) / (255 * (259 - (t.contrast || 0))),
    r = (t.brightness || 0) * 2.55,
    i = t.posterize | 0,
    a = i > 1 ? 255 / (i - 1) : 0;
  for (let i = 0; i < e.length; i += 4) {
    let o = e[i],
      s = e[i + 1],
      c = e[i + 2];
    (t.gray && (o = s = c = o * 0.3 + s * 0.59 + c * 0.11),
      (t.contrast || t.brightness) && ((o = n * (o + r - 128) + 128), (s = n * (s + r - 128) + 128), (c = n * (c + r - 128) + 128)),
      t.invert && ((o = 255 - o), (s = 255 - s), (c = 255 - c)),
      a && ((o = Math.round(o / a) * a), (s = Math.round(s / a) * a), (c = Math.round(c / a) * a)),
      (e[i] = o),
      (e[i + 1] = s),
      (e[i + 2] = c));
  }
}
function qe(e, t) {
  return e ? (e.kind === `gif` && e.anim ? _(e.anim, t * 1e3) : e.el) : null;
}
async function Je(e, t, n, r, i, a, o) {
  let s = o ? Object.assign({}, r.c, o) : r.c,
    c = w.media.get(s.media),
    l = w.doc,
    u = t / l.W;
  if (!c) return !1;
  let d = s.in + (i - r.s) * (s.speed || 1);
  (d > s.out && (d = c.kind === `video` ? Math.min(d, Math.max(s.out, (c.dur || s.out) - 0.03)) : c.kind === `gif` ? d : s.out),
    c.kind === `video` && a && (await Be(c.el, d)));
  let f = qe(c, d);
  if (!f) return !1;
  let p = c.w || f.width,
    m = c.h || f.height;
  if (!p || !m) return !1;
  let h = Math.max(0.04, r.e - r.s),
    g = O((i - r.s) / h, 0, 1),
    _ = s.zoom || 1,
    v = 0,
    y = 0;
  switch (s.motion) {
    case `kenin`:
      _ *= 1 + 0.18 * g;
      break;
    case `kenout`:
      _ *= 1.18 - 0.18 * g;
      break;
    case `panL`:
      ((_ *= 1.12), (v = (0.5 - g) * 0.1));
      break;
    case `panR`:
      ((_ *= 1.12), (v = (g - 0.5) * 0.1));
      break;
    case `shake`: {
      let e = Math.floor(i * (l.fps || 30));
      ((_ *= 1.04), (v = (Mt(e) - 0.5) * 0.03), (y = (Mt(e + 7) - 0.5) * 0.03));
      break;
    }
    case `pulse`:
      _ *= 1.03 + 0.03 * Math.sin(i * Math.PI * 4);
      break;
    case `drift`:
      ((_ *= 1.1), (v = Math.sin(i * 0.7) * 0.04), (y = Math.cos(i * 0.5) * 0.04));
  }
  let ee = (s.fit === `contain` ? Math.min(t / p, n / m) : Math.max(t / p, n / m)) * _,
    te = p * ee,
    b = m * ee,
    ne = (t - te) / 2 + ((s.px || 0) / 100) * (Math.abs(t - te) / 2 + (_ > 1 ? te * 0.2 : 0)) + v * t,
    re = (n - b) / 2 + ((s.py || 0) / 100) * (Math.abs(n - b) / 2 + (_ > 1 ? b * 0.2 : 0)) + y * n;
  (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), (e.imageSmoothingEnabled = !(c.kind === `gif` || (p < 400 && m < 400 && c.kind !== `video`))));
  try {
    e.drawImage(f, ne, re, te, b);
  } catch {}
  return (e.restore(), Ge(e, t, n, s.fx || {}, u), !0);
}
async function Ye(e, t, n, r, i, a) {
  let o = r.c,
    s = M(),
    c = s.findIndex((e) => e.c === o),
    l = c > 0 ? s[c - 1] : null,
    u = i - r.s,
    d = r.e - i,
    f = O(o.tdur || 0.6, 0.1, 3),
    p = O(o.tinDur || 0.5, 0.1, 5),
    m = O(o.toutDur || 0.5, 0.1, 5);
  if (l && o.trans && u < f) {
    let s = Ce(0, t, n),
      c = Ce(1, t, n);
    (await Je(s.getContext(`2d`, { willReadFrequently: !0 }), t, n, l, i, a),
      await Je(c.getContext(`2d`, { willReadFrequently: !0 }), t, n, r, i, a),
      Te(e, s, c, o.trans, u / f, t, n));
    return;
  }
  let h = null;
  if ((o.tin && u < p && (h = be(o.tin === `type` ? `fade` : o.tin, u / p, t, n)), o.tout && d < m && (!h || d < u) && (h = be(o.tout, d / m, t, n)), !h)) {
    await Je(e, t, n, r, i, a);
    return;
  }
  let g = Ce(1, t, n);
  (await Je(g.getContext(`2d`, { willReadFrequently: !0 }), t, n, r, i, a), S(e, g, t, n, h));
}
async function Xe(e, t, n, r, i, a) {
  let o = w.doc,
    s = o.bgk || `color`;
  if (
    (e.save(),
    e.setTransform(1, 0, 0, 1, 0, 0),
    (e.globalAlpha = 1),
    (e.globalCompositeOperation = `source-over`),
    (e.filter = `none`),
    (e.fillStyle = o.bg || `#000000`),
    e.fillRect(0, 0, t, n),
    s === `gradient`)
  ) {
    let r = (((o.bgAngle || 0) - 90) * Math.PI) / 180,
      i = Math.hypot(t, n) / 2,
      a = e.createLinearGradient(t / 2 - Math.cos(r) * i, n / 2 - Math.sin(r) * i, t / 2 + Math.cos(r) * i, n / 2 + Math.sin(r) * i);
    (a.addColorStop(0, o.bg || `#000000`), a.addColorStop(1, o.bg2 || `#ffffff`), (e.fillStyle = a), e.fillRect(0, 0, t, n));
  } else if (s === `media` && o.bgMedia) {
    let a = w.media.get(o.bgMedia);
    if (a) {
      let o = r;
      a.kind === `video` && a.dur && ((o = r % a.dur), i && (await Be(a.el, o)));
      let s = qe(a, o),
        c = a.w || (s && s.width),
        l = a.h || (s && s.height);
      if (s && c && l) {
        let r = Math.max(t / c, n / l),
          i = c * r,
          o = l * r;
        e.imageSmoothingEnabled = a.kind !== `gif`;
        try {
          e.drawImage(s, (t - i) / 2, (n - o) / 2, i, o);
        } catch {}
      }
    }
  } else if (s === `blur` && a) {
    let s = Ce(0, t, n);
    (await Je(s.getContext(`2d`, { willReadFrequently: !0 }), t, n, a, r, i, { fit: `cover`, zoom: 1.08, px: 0, py: 0, motion: ``, fx: {} })) &&
      S(e, s, t, n, { alpha: 1, s: 1.04, tx: 0, ty: 0, rot: 0, blur: o.bgBlur == null ? 24 : o.bgBlur, fill: `#000000`, fillA: o.bgDim == null ? 0.25 : o.bgDim });
  }
  e.restore();
}
var I = {
    dean: { name: `Dean`, src: `/buddy/dean.png`, fw: 32, fh: 32, site: 3, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    folio: { name: `G.P.`, src: `/buddy/worm.png`, fw: 80, fh: 30, site: 2, idle: [0, 0, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    clinton: { name: `Clinton`, bust: !0, src: `/buddy/clinton.png`, fw: 64, fh: 64, site: 2, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    dolores: { name: `Dolores`, bust: !0, src: `/buddy/dolores.png`, fw: 64, fh: 64, site: 2, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    nexo: { name: `Missy Nip`, bust: !0, src: `/buddy/nexo.png`, fw: 64, fh: 64, site: 2, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    lou: { name: `Lou Gandler`, bust: !0, src: `/buddy/lou.png`, fw: 64, fh: 64, site: 2, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    belinda: { name: `Belinda5`, bust: !0, src: `/buddy/belinda.png`, fw: 64, fh: 64, site: 2, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    bussy: { name: `Dr. Bussy`, bust: !0, src: `/buddy/bussy.png`, fw: 64, fh: 64, site: 2, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
    mdk: { name: `MDK`, bust: !0, src: `/buddy/mdk.png`, fw: 64, fh: 64, site: 2, idle: [0, 0, 0, 1, 1, 1], blink: 2, mouth: [0, 9, 7, 8] },
  },
  Ze = { light: [`#ffffff`, `#0a0a0a`], dark: [`#000000`, `#ededed`], blue: [`#1a2bff`, `#ffffff`] },
  Qe = {};
function $e(e) {
  let t = Qe[e];
  if (!t) {
    let n = I[e] || I.dean;
    ((t = Qe[e] = { img: new Image(), ok: !1 }),
      (t.p = new Promise((e) => {
        ((t.img.onload = () => {
          ((t.ok = !0), e(), w && !w.playing && !w.exporting && fn());
        }),
          (t.img.onerror = () => e()));
      })),
      (t.img.src = n.src));
  }
  return t;
}
var et = te(oe),
  tt = new Map(),
  nt = new Map(),
  rt = new Map(),
  it = (e) => JSON.stringify([e.text || ``, e.voice || {}]);
function at(e, t) {
  t == null ? rt.delete(e.id) : rt.set(e.id, t);
  let n = E(`#tk-st`);
  n && w.sel && w.sel.id === e.id && (n.textContent = t || st(e));
}
function ot(e) {
  if (!w.sel || w.sel.id !== e.id) return;
  let t = E(`#vpanel`),
    n = document.activeElement;
  if (t && n && t.contains(n) && /input|textarea|select/i.test(n.tagName)) {
    let r = E(`#tk-st`);
    r && (r.textContent = rt.get(e.id) || st(e));
    let i = E(`[data-act="talkgo"]`, t);
    i && (i.textContent = `make it again`);
    let a = w.doc.overlays.find((t) => t.id === e.id);
    a &&
      D(`[data-k="end"]`, t).forEach((e) => {
        e !== n && (e.value = +a.end.toFixed(2));
      });
  } else Z();
}
function st(e) {
  let t = e.media && w.media.get(e.media);
  return t && t.env ? `voice ready, ` + t.dur.toFixed(1) + ` s` : ``;
}
function ct(e) {
  try {
    return e.blob.arrayBuffer().then((t) => {
      let { pcm: n, sr: r } = re(t);
      ((e.env = b(n, r)), (e.dur = n.length / r));
    });
  } catch {
    return Promise.resolve();
  }
}
function lt(e, t) {
  let n = it(e),
    r = e.media && w.media.get(e.media);
  if ((!t && e.vkey === n && r && r.env) || (!t && nt.get(e.id) === n)) return Promise.resolve();
  let i = tt.get(e.id);
  if (i && i.key === n) return i.p;
  nt.delete(e.id);
  let a = (async () => {
    at(e, `making the voice…`);
    let t = await et.speak((e.text || ``).trim() || ` `, e.voice || {}, (t, n) =>
      at(e, `downloading the voice, ` + Math.round(t / 1048576) + (n ? ` of ` + Math.round(n / 1048576) : ``) + ` MB (only the first time)`),
    );
    (e.voice || {}).engine === `piper` && ((w.vhave = w.vhave || new Set()), w.vhave.add(e.voice.voice));
    let r = w.doc.overlays.find((t) => t.id === e.id);
    if (!r || it(r) !== n) return;
    let i = C.rid(`m`),
      a = new Blob([t.wav], { type: `audio/wav` }),
      o = await Fe(i, `audio`, a);
    ((o.env = b(t.pcm, t.sr)), (o.dur = t.dur));
    let s = { path: C.BID + `/talk-` + i + `.wav`, kind: `audio`, name: `voice · ` + (r.text || ``).slice(0, 40), dur: t.dur, w: 0, h: 0, mime: `audio/wav`, talk: !0 },
      c = r.media;
    ((w.doc.media[i] = s),
      (r.media = i),
      (r.vkey = n),
      (r.dur = +t.dur.toFixed(3)),
      (r.end = r.start + t.dur + (r.hold == null ? 1.2 : r.hold)),
      at(e, `saving the voice…`),
      U(),
      K(),
      z(!w.playing));
    let { error: l } = await T.storage.from(le).upload(s.path, a, { contentType: `audio/wav`, upsert: !1 });
    l && C.toast(`the voice could not be saved: ` + l.message);
    let u = w.doc;
    if (c && c !== i && u.media[c] && u.media[c].talk && !u.overlays.some((e) => e.media === c) && !u.audio.some((e) => e.media === c)) {
      let e = u.media[c].path;
      (delete u.media[c], w.media.delete(c), T.storage.from(le).remove([e]));
    }
    (at(e, null), U(), K(), ot(e));
  })()
    .catch((t) => {
      (nt.set(e.id, n), at(e, `the voice failed: ` + (t.message || t)), C.toast(`the voice failed: ` + (t.message || t)));
    })
    .finally(() => {
      let t = tt.get(e.id);
      t && t.key === n && tt.delete(e.id);
    });
  return (tt.set(e.id, { key: n, p: a }), a);
}
function ut(e, t, n) {
  let r = [];
  for (let i of String(t).split(`
`)) {
    let t = ``;
    for (let a of i.split(/(\s+)/)) {
      if (!a) continue;
      let i = t + a;
      t.trim() && a.trim() && e.measureText(i.trimEnd()).width > n ? (r.push(t.trimEnd()), (t = a)) : (t = i);
    }
    r.push(t.trimEnd());
  }
  return r;
}
function dt(e, t, n) {
  let r = I[e.who] || I.dean,
    i = e.k || 6,
    a = e.bs || 2,
    o = r.fw * i,
    s = r.fh * i,
    c = n || jt();
  (c.save(), (c.font = 13 * a + `px 'ABC Diatype','Helvetica Neue',Helvetica,Arial,sans-serif`));
  let l = t ? ut(c, t, (e.bw || 240) * a - 26 * a) : [],
    u = 0;
  (l.forEach((e) => (u = Math.max(u, c.measureText(e).width))), c.restore());
  let d = 18.2 * a,
    f = Math.ceil(u + 26 * a),
    p = l.length * d + 20 * a,
    m = 8 * a,
    h = s * 0.55,
    g = e.x,
    _ = e.y,
    v = _ + s - h - p;
  return { c: r, sw: o, sh: s, sx: g, sy: _, bx: e.side === `right` ? g + o + m : g - m - f, by: v, bw: f, bh: p, lines: l, lh: d };
}
function ft(e, t, n, r, i, a) {
  (e.beginPath(),
    e.moveTo(t + a[0], n),
    e.lineTo(t + r - a[1], n),
    e.arcTo(t + r, n, t + r, n + a[1], a[1]),
    e.lineTo(t + r, n + i - a[2]),
    e.arcTo(t + r, n + i, t + r - a[2], n + i, a[2]),
    e.lineTo(t + a[3], n + i),
    e.arcTo(t, n + i, t, n + i - a[3], a[3]),
    e.lineTo(t, n + a[0]),
    e.arcTo(t, n, t + a[0], n, a[0]),
    e.closePath());
}
function pt(e, t, n) {
  let r = t.bs || 2,
    [i, a] = Ze[t.theme] || Ze.light,
    o = (t.side === `right` ? [14, 14, 14, 4] : [14, 14, 4, 14]).map((e) => e * r);
  (e.save(),
    ft(e, n.bx, n.by + 2 * r, n.bw, n.bh, o),
    (e.fillStyle = a),
    e.fill(),
    ft(e, n.bx, n.by, n.bw, n.bh, o),
    (e.fillStyle = i),
    e.fill(),
    ft(
      e,
      n.bx + r / 2,
      n.by + r / 2,
      n.bw - r,
      n.bh - r,
      o.map((e) => Math.max(0, e - r / 2)),
    ),
    (e.lineWidth = r),
    (e.strokeStyle = a),
    e.stroke(),
    (e.fillStyle = a),
    (e.font = 13 * r + `px 'ABC Diatype','Helvetica Neue',Helvetica,Arial,sans-serif`),
    (e.textBaseline = `middle`),
    (e.textAlign = `left`),
    n.lines.forEach((t, i) => e.fillText(t, n.bx + 13 * r, n.by + 10 * r + n.lh * (i + 0.5))),
    e.restore());
}
function mt(e, t, n) {
  let r = I[e.who] || I.dean,
    i = n && n.env ? n.dur : 0;
  if (i && t >= 0 && t < i) {
    let e = Math.floor((Math.floor(t * 12.5) / 12.5) * 60),
      i = n.env,
      a = Math.max(i[e] || 0, i[e + 2] || 0, i[e + 4] || 0);
    return a < 0.12 ? r.mouth[0] : a < 0.4 ? r.mouth[1] : a < 0.72 ? r.mouth[2] : r.mouth[3];
  }
  let a = Math.max(0, t - i),
    o = Math.floor(a / 0.42);
  return Mt(o * 7.31 + e.id.length * 3.7) < 0.08 ? r.blink : r.idle[o % r.idle.length];
}
function ht(e, t, n, r, i) {
  let a = n - t.start,
    o = t.media && w.media.get(t.media),
    s = $e(t.who);
  w.mediaLoaded && (!o || !o.env || t.vkey !== it(t)) && lt(t);
  let c = o && o.env ? o.dur : 0,
    l = [...(t.text || ``)],
    u = c ? Math.ceil(l.length * O((a - 0.05) / Math.max(0.1, c * 0.92), 0, 1)) : l.length,
    d = dt(Object.assign({}, t, { x: t.x + r, y: t.y + i }), l.slice(0, u).join(``), e),
    f = mt(t, a, o),
    p = d.c;
  (s.ok &&
    (e.save(),
    (e.imageSmoothingEnabled = !1),
    t.flipX
      ? (e.translate(d.sx + d.sw, d.sy), e.scale(-1, 1), e.drawImage(s.img, f * p.fw, 0, p.fw, p.fh, 0, 0, d.sw, d.sh))
      : e.drawImage(s.img, f * p.fw, 0, p.fw, p.fh, d.sx, d.sy, d.sw, d.sh),
    e.restore()),
    u > 0 && pt(e, t, d));
}
function gt(e, t) {
  H();
  let n = w.doc,
    r = e ?? w.t,
    i = n.W / 1080,
    a = I.dean,
    o = a.site * 2.5 * i,
    s = {
      id: C.rid(`o`),
      type: `talk`,
      name: `assistant`,
      who: `dean`,
      text: t || `i am very proud of you.`,
      voice: { engine: `piper`, voice: `en_US-lessac-medium`, speed: 1, pitch: 0 },
      start: r,
      end: r + 3,
      hold: 1.2,
      k: o,
      bs: 2.5 * i,
      bw: 240,
      side: `left`,
      theme: `light`,
      vol: 1,
      opacity: 1,
      anim: ``,
    };
  return (
    (s.x = Math.round(n.W - a.fw * o - n.W * 0.06)),
    (s.y = Math.round(n.H - a.fh * o - n.H * 0.08)),
    n.overlays.push(s),
    (w.sel = { k: `ov`, id: s.id }),
    U(),
    W(),
    lt(s),
    setTimeout(() => {
      let e = E(`#o-text`);
      e && (e.focus(), e.select());
    }, 40),
    s
  );
}
var _t = new Map(),
  vt = 0;
function yt(e) {
  let t = _t.get(e);
  if (t) return t;
  let n = document.createElement(`iframe`);
  return (
    n.setAttribute(`aria-hidden`, `true`),
    (n.tabIndex = -1),
    (n.title = `jl–t title`),
    (n.style.cssText = `position:fixed;left:-12000px;top:0;width:1200px;height:860px;border:0;opacity:0;pointer-events:none`),
    (t = { fr: n, src: e, info: null, pend: new Map(), cache: new Map(), last: null, busy: 0, err: `` }),
    (t.ready = new Promise((e, n) => {
      ((t.res = e), (t.rej = n));
    })),
    t.ready.catch(() => {}),
    (t.tm = setTimeout(() => {
      t.info || ((t.err = `the title did not open`), t.rej(Error(t.err)));
    }, 45e3)),
    (n.src = oe + `jlt.html?embed=1&id=` + encodeURIComponent(e)),
    document.body.appendChild(n),
    _t.set(e, t),
    t
  );
}
addEventListener(`message`, (e) => {
  if (e.origin === location.origin && e.data && e.data.jlt)
    for (let t of _t.values()) {
      if (t.fr.contentWindow !== e.source) continue;
      let n = e.data;
      if (n.jlt === `ready`) (clearTimeout(t.tm), (t.info = n), t.res(n), w && !w.exporting && (K(), fn()));
      else if (n.jlt === `error`) (clearTimeout(t.tm), (t.err = n.error), t.rej(Error(n.error)), w && C.toast(`jl–t: ` + n.error));
      else if (n.jlt === `frame`) {
        let e = t.pend.get(n.rid);
        if ((t.pend.delete(n.rid), (t.busy = Math.max(0, t.busy - 1)), n.bmp)) {
          let e = { f: n.f, bmp: n.bmp };
          if ((t.cache.set(n.f, e), (t.last = e), t.cache.size > 48)) {
            let e = t.cache.keys().next().value,
              n = t.cache.get(e);
            if ((t.cache.delete(e), n !== t.last))
              try {
                n.bmp.close();
              } catch {}
          }
        }
        (e && e(n), w && !w.playing && !w.exporting && !w.prefetching && fn());
      }
    }
});
var bt = (e, t, n) => Math.max(0, Math.floor((t - e.start) * ((n && n.info && n.info.fps) || 25) + 1e-6));
async function xt(e, t) {
  let n = yt(e.src);
  if ((await n.ready, n.cache.has(t))) return n.cache.get(t);
  let r = ++vt;
  return (
    n.busy++,
    await new Promise((i) => {
      (n.pend.set(r, i),
        n.fr.contentWindow.postMessage({ jlt: `frame`, f: t, rid: r, loop: !!e.loop }, location.origin),
        setTimeout(() => {
          n.pend.has(r) && (n.pend.delete(r), (n.busy = Math.max(0, n.busy - 1)), i({ error: `slow` }));
        }, 2e4));
    }),
    n.cache.get(t) || null
  );
}
var St = (e) => yt(e.src).ready.catch(() => {});
function Ct(e) {
  let t = _t.get(e.src);
  (t &&
    (t.fr.remove(),
    t.cache.forEach((e) => {
      try {
        e.bmp.close();
      } catch {}
    }),
    _t.delete(e.src)),
    C.toast(`opening the title again…`),
    yt(e.src).ready.then(
      (t) => {
        let n = w.doc.overlays.find((t) => t.id === e.id);
        (n && ((n.name = t.name || n.name), U()), W());
      },
      () => {},
    ));
}
function wt(e, t) {
  let n = t.th == null ? 0.14 : t.th,
    r = t.soft == null ? 0.12 : t.soft,
    i = n + `|` + r;
  if (e.kc && e.kk === i) return e.kc;
  let a = e.kc || j(e.bmp.width, e.bmp.height),
    o = a.getContext(`2d`, { willReadFrequently: !0 });
  (o.clearRect(0, 0, a.width, a.height), o.drawImage(e.bmp, 0, 0));
  let s = o.getImageData(0, 0, a.width, a.height),
    c = s.data;
  for (let e = 0; e < c.length; e += 4) {
    let t = (c[e] * 0.299 + c[e + 1] * 0.587 + c[e + 2] * 0.114) / 255;
    c[e + 3] = 255 * (r > 0 ? O((t - n) / r, 0, 1) : +(t > n));
  }
  return (o.putImageData(s, 0, 0), (e.kc = a), (e.kk = i), a);
}
function Tt(e, t, n, r, i) {
  let a = yt(t.src);
  if (!a.info) return;
  let o = bt(t, n, a),
    s = a.cache.get(o);
  if (((s ||= (a.busy || xt(t, o).catch(() => {}), a.last)), !s)) return;
  let c = t.key === `none` || t.key === `screen` ? s.bmp : wt(s, t);
  (t.key === `screen` && (e.globalCompositeOperation = `screen`), (e.imageSmoothingEnabled = !0), (e.imageSmoothingQuality = `high`), e.drawImage(c, r, i, t.w, t.h));
}
function Et(e, t, n) {
  let r = w.doc,
    i = t && t.sq ? t.sq[0] / t.sq[1] : 4 / 3,
    a = r.W,
    o = r.W / i;
  ((n === `fill` ? o < r.H : o > r.H) && ((o = r.H), (a = r.H * i)),
    (e.w = Math.round(a)),
    (e.h = Math.round(o)),
    (e.x = Math.round((r.W - e.w) / 2)),
    (e.y = Math.round((r.H - e.h) / 2)));
}
async function Dt(e, t) {
  let n = w.jltAt == null ? w.t : w.jltAt;
  w.jltAt = null;
  let r = w.jltReplace && w.doc.overlays.find((e) => e.id === w.jltReplace);
  ((w.jltReplace = null), C.toast(`opening the title…`));
  let i = yt(e),
    a = null;
  try {
    a = await i.ready;
  } catch (e) {
    C.toast(`the title could not be opened: ` + e.message);
    return;
  }
  H();
  let o = Math.max(0.5, a.frames / a.fps);
  if (r) {
    ((r.src = e), (r.name = a.name || t || `title`), (r.end = r.start + o), U(), W());
    return;
  }
  let s = {
    id: C.rid(`o`),
    type: `jlt`,
    src: e,
    name: a.name || t || `title`,
    start: n,
    end: n + o,
    x: 0,
    y: 0,
    w: 100,
    h: 100,
    key: `luma`,
    th: 0.14,
    soft: 0.12,
    loop: !1,
    opacity: 1,
    anim: ``,
  };
  (Et(s, a, `fit`), w.doc.overlays.push(s), (w.sel = { k: `ov`, id: s.id }), U(), W());
}
function Ot(e) {
  let t = _t.get(e.src),
    n = t && t.info,
    r =
      `<p class="hint">` +
      A(n ? (n.name || `title`) + ` · ` + (n.frames / n.fps).toFixed(1) + ` s at ` + n.fps + ` fps` : t && t.err ? t.err : `opening the title…`) +
      `</p><div class="row"><button class="btn small" data-act="jltpick">another title</button><button class="btn small" data-act="jltopen">open in JL–t</button><button class="btn small" data-act="jltreload" title="after changing it in JL–t">reload</button></div>` +
      J(`key`, `on top`, e.key || `luma`, [
        [`luma`, `key out the black`],
        [`screen`, `screen`],
        [`none`, `whole frame`],
      ]);
  return (
    (e.key || `luma`) === `luma` &&
      (r += q(`th`, `key level`, e.th == null ? 0.14 : e.th, 0, 0.8, 0.01) + q(`soft`, `key softness`, e.soft == null ? 0.12 : e.soft, 0, 0.5, 0.01)),
    (r +=
      q(`w`, `width`, e.w, 20, w.doc.W * 3) +
      `<div class="row"><button class="btn small" data-jfit="fit">fit inside</button><button class="btn small" data-jfit="fill">fill the frame</button>` +
      Y(`loop`, `loop`, e.loop) +
      `</div>`),
    r
  );
}
function kt(e, t) {
  if (e.type === `image` || e.type === `jlt`) return { x: e.x, y: e.y, w: e.w, h: e.h };
  if (e.type === `talk`) {
    let n = dt(e, e.text, t),
      r = e.text ? Math.min(n.sx, n.bx) : n.sx,
      i = e.text ? Math.min(n.sy, n.by) : n.sy,
      a = Math.max(n.sx + n.sw, e.text ? n.bx + n.bw : 0),
      o = n.sy + n.sh;
    return { x: r, y: i, w: a - r, h: o - i };
  }
  let n = a(t || jt(), e);
  return { x: e.x, y: e.y, w: e.w > 0 ? Math.max(e.w, n.w) : n.w, h: n.h };
}
var At = null,
  jt = () => (At ||= j(4, 4).getContext(`2d`));
function Mt(e) {
  let t = Math.sin(e * 12.9898) * 43758.5453;
  return t - Math.floor(t);
}
function Nt(e, t, n) {
  let r = w.doc,
    i = n - t.start,
    a = Math.max(0.01, t.end - t.start),
    o = kt(t, e),
    s = t.opacity == null ? 1 : t.opacity,
    c = t.x,
    l = t.y,
    u = null,
    f = 1,
    p = 0;
  switch (t.anim) {
    case `fade`:
      s *= O(Math.min(i / 0.35, (a - i) / 0.35), 0, 1);
      break;
    case `blink`:
      if (Math.floor(i * 4) % 2) return;
      break;
    case `type`:
      t.type === `text` && (u = [...t.text].slice(0, Math.floor(i * (t.cps || 14))).join(``));
      break;
    case `scroll`:
      l = r.H - (r.H + o.h) * (i / a);
      break;
    case `marquee`:
      c = r.W - (r.W + o.w) * (i / a);
      break;
    case `shake`: {
      let e = Math.floor(n * (r.fps || 30));
      ((c += (Mt(e) - 0.5) * 18), (l += (Mt(e + 7) - 0.5) * 18));
      break;
    }
    case `pop`:
      f = i < 0.25 ? 0.4 + (i / 0.25) * 0.75 : i < 0.35 ? 1.15 - 0.15 * ((i - 0.25) / 0.1) : 1;
      break;
    case `pulse`:
      f = 1 + 0.05 * Math.sin(i * Math.PI * 4);
      break;
    case `float`:
      l += Math.sin(i * Math.PI) * r.H * 0.012;
      break;
    case `wobble`:
      p = 0.06 * Math.sin(i * Math.PI * 3);
      break;
    case `spin`:
      p = (i / 4) * Math.PI * 2;
      break;
    case `bounce`:
      l -= Math.abs(Math.sin(i * Math.PI * 2)) * r.H * 0.03;
  }
  let m = O(t.ainDur || 0.5, 0.1, 5),
    h = O(t.aoutDur || 0.5, 0.1, 5),
    g = null;
  if (t.ain === `type`) {
    if (t.type === `text`) {
      let e = Math.floor(i * (t.cps || 14));
      e < [...t.text].length && (u = [...t.text].slice(0, e).join(``));
    }
  } else t.ain && i < m && (g = be(t.ain, i / m, r.W, r.H));
  if (
    (t.aout && a - i < h && (!g || a - i < i) && (g = be(t.aout, (a - i) / h, r.W, r.H)),
    g && ((s *= g.alpha), (f *= g.s), (c += g.tx), (l += g.ty), (p += g.rot)),
    e.save(),
    (e.globalAlpha = s),
    (e.globalCompositeOperation = t.blend || `source-over`),
    g && g.blur > 0.5 && ve && (e.filter = `blur(` + (g.blur * (e.canvas.width / r.W) * 0.6).toFixed(1) + `px)`),
    (f !== 1 || p) && (e.translate(c + o.w / 2, l + o.h / 2), p && e.rotate(p), f !== 1 && e.scale(f, f), e.translate(-(c + o.w / 2), -(l + o.h / 2))),
    t.type === `text`)
  )
    d(e, { ...t, x: c, y: l, text: u ?? t.text });
  else if (t.type === `talk`) ht(e, t, n, c - t.x, l - t.y);
  else if (t.type === `jlt`) Tt(e, t, n, c, l);
  else {
    let n = qe(w.media.get(t.media), i);
    if (n && We(t.fx)) {
      let i = e.canvas.width / r.W,
        a = Math.max(1, Math.round(t.w * i)),
        o = Math.max(1, Math.round(t.h * i));
      ((He ||= j(a, o)), (He.width !== a || He.height !== o) && ((He.width = a), (He.height = o)));
      let s = He.getContext(`2d`, { willReadFrequently: !0 });
      (s.clearRect(0, 0, a, o), (s.imageSmoothingEnabled = !t.pixelated), s.drawImage(n, 0, 0, a, o), Ge(s, a, o, t.fx, i), (n = He));
    }
    n &&
      ((e.imageSmoothingEnabled = !t.pixelated && n !== He),
      t.flipX ? (e.translate(c + t.w, l), e.scale(-1, 1), e.drawImage(n, 0, 0, t.w, t.h)) : e.drawImage(n, c, l, t.w, t.h));
  }
  e.restore();
}
async function Pt(e, t, n, r, i) {
  let a = w.doc,
    o = t / a.W,
    s = M().find((e) => r >= e.s && r < e.e);
  if ((await Xe(e, t, n, r, i, s), s && (await Ye(e, t, n, s, r, i)), i)) {
    for (let e of a.overlays)
      if (e.type === `jlt` && r >= e.start && r < e.end) {
        w.prefetching = !0;
        try {
          let t = yt(e.src);
          (await t.ready, await xt(e, bt(e, r, t)));
        } catch {}
        w.prefetching = !1;
      }
  }
  (e.save(), e.setTransform(o, 0, 0, o, 0, 0));
  for (let t of a.overlays) r >= t.start && r < t.end && Nt(e, t, r);
  e.restore();
  let c = N();
  a.fadeOut &&
    r > c - a.fadeOut &&
    (e.save(),
    e.setTransform(1, 0, 0, 1, 0, 0),
    (e.globalAlpha = O((r - (c - a.fadeOut)) / a.fadeOut, 0, 1)),
    (e.fillStyle = `#000`),
    e.fillRect(0, 0, t, n),
    e.restore());
}
var L,
  Ft,
  It,
  R,
  Lt = 0;
function Rt() {
  let e = w.doc,
    t = E(`#vstage`);
  if (!t) return { w: 100, h: 100, s: 0.1 };
  let n = se ? 0 : 48,
    r = Math.min((t.clientWidth - n) / e.W, (t.clientHeight - n) / e.H, 1);
  return { w: Math.max(40, Math.round(e.W * r)), h: Math.max(40, Math.round(e.H * r)), s: r };
}
function zt() {
  let e = w.doc,
    t = Rt(),
    n = E(`#vwrap`);
  if (!n) return;
  ((n.style.width = t.w + `px`), (n.style.height = t.h + `px`));
  let r = Math.min(2, devicePixelRatio || 1),
    i = Math.round(Math.min(e.W, t.w * r)),
    a = Math.round((i * e.H) / e.W);
  ((L.width !== i || L.height !== a) && ((L.width = i), (L.height = a), (It.width = i), (It.height = a)), (w.ps = t.s));
}
async function z(e = !w.playing) {
  let t = ++Lt;
  if (e) {
    let e = Bt(L.width, L.height);
    if ((await Pt(e.getContext(`2d`, { willReadFrequently: !0 }), L.width, L.height, w.t, !0), t !== Lt)) return;
    Ft.drawImage(e, 0, 0);
  } else await Pt(Ft, L.width, L.height, w.t, !1);
  B();
}
function Bt(e, t) {
  return ((Ve ||= j(e, t)), (Ve.width !== e || Ve.height !== t) && ((Ve.width = e), (Ve.height = t)), Ve);
}
function B() {
  let e = w.doc,
    t = It.width / e.W;
  R.clearRect(0, 0, It.width, It.height);
  let n = P();
  if (!n || w.sel.k !== `ov` || w.t < n.start || w.t >= n.end || w.playing) return;
  let r = kt(n);
  (R.save(),
    R.scale(t, t),
    (R.strokeStyle = `#1a2bff`),
    (R.lineWidth = 1.5 / t),
    R.setLineDash([6 / t, 4 / t]),
    R.strokeRect(r.x, r.y, r.w, r.h),
    R.setLineDash([]),
    (R.fillStyle = `#1a2bff`));
  let i = 12 / t;
  (R.fillRect(r.x + r.w - i / 2, r.y + r.h - i / 2, i, i), R.restore());
}
function Vt() {
  let e = [];
  return (
    w.media.forEach((t) => {
      (t.kind === `video` || t.kind === `audio`) && e.push(t);
    }),
    e
  );
}
function Ht(e) {
  let t = M().find((t) => e >= t.s && e < t.e),
    n = t && w.media.get(t.c.media),
    r = new Set();
  if (n && n.kind === `video`) {
    let i = t.c,
      a = n.el,
      o = i.in + (e - t.s) * (i.speed || 1);
    (r.add(a),
      (a.muted = !!i.mute || !!w.exporting || !!w.embedMute),
      (a.volume = O(i.vol == null ? 1 : i.vol, 0, 1)),
      (a.playbackRate = i.speed || 1),
      a.paused ? ((a.currentTime = o), a.play().catch(() => {})) : Math.abs(a.currentTime - o) > 0.3 && (a.currentTime = o));
  }
  if (w.doc.bgk === `media` && w.doc.bgMedia) {
    let t = w.media.get(w.doc.bgMedia);
    if (t && t.kind === `video` && t.el && t.dur) {
      let n = t.el,
        i = e % t.dur;
      (r.add(n), (n.muted = !0), (n.loop = !0), n.paused ? ((n.currentTime = i), n.play().catch(() => {})) : Math.abs(n.currentTime - i) > 0.4 && (n.currentTime = i));
    }
  }
  for (let t of w.doc.audio) {
    let n = w.media.get(t.media);
    if (n && n.el && e >= t.start && e < t.start + je(t)) {
      let i = n.el,
        a = t.in + (e - t.start),
        o = e - t.start;
      r.add(i);
      let s = t.vol == null ? 1 : t.vol;
      (t.fadeIn && o < t.fadeIn && (s *= o / t.fadeIn),
        t.fadeOut && je(t) - o < t.fadeOut && (s *= (je(t) - o) / t.fadeOut),
        (i.volume = O(s, 0, 1)),
        (i.muted = !!w.exporting || !!w.embedMute),
        i.paused ? ((i.currentTime = a), i.play().catch(() => {})) : Math.abs(i.currentTime - a) > 0.3 && (i.currentTime = a));
    }
  }
  for (let t of w.doc.overlays) {
    if (t.type !== `talk`) continue;
    let n = t.media && w.media.get(t.media);
    if (n && n.el && n.dur && e >= t.start && e < t.start + n.dur) {
      let i = n.el,
        a = e - t.start;
      (r.add(i),
        (i.volume = O(t.vol == null ? 1 : t.vol, 0, 1)),
        (i.muted = !!w.exporting || !!w.embedMute),
        i.paused ? ((i.currentTime = a), i.play().catch(() => {})) : Math.abs(i.currentTime - a) > 0.25 && (i.currentTime = a));
    }
  }
  Vt().forEach((e) => {
    !r.has(e.el) && !e.el.paused && e.el.pause();
  });
}
function Ut() {
  w.playing || (w.t >= N() - 0.02 && (w.t = 0), (w.playing = !0), (w.t0 = performance.now() - w.t * 1e3), en(), Wt());
}
function V() {
  ((w.playing = !1), Vt().forEach((e) => e.el.pause()), en(), z(!0));
}
function Wt() {
  if (!w.playing) return;
  let e = (performance.now() - w.t0) / 1e3;
  e >= N() ? ((w.t = N()), V(), on()) : ((w.t = e), Ht(e), z(!1), on(), requestAnimationFrame(Wt));
}
function Gt(e) {
  ((w.t = O(e, 0, N())), w.playing ? ((w.t0 = performance.now() - w.t * 1e3), Ht(w.t)) : z(!0), on());
}
function H() {
  (w.hist.push(JSON.stringify(w.doc)), w.hist.length > 60 && w.hist.shift(), (w.fut = []));
}
function Kt() {
  let e = w.hist.pop();
  e && (w.fut.push(JSON.stringify(w.doc)), (w.doc = JSON.parse(e)), P() || (w.sel = null), U(), W());
}
function qt() {
  let e = w.fut.pop();
  e && (w.hist.push(JSON.stringify(w.doc)), (w.doc = JSON.parse(e)), P() || (w.sel = null), U(), W());
}
var Jt = 0;
function U() {
  se || ((w.dirty = !0), Qt(`editing`), clearTimeout(Jt), (Jt = setTimeout(Yt, 1500)));
}
async function Yt() {
  Qt(`saving…`);
  let { error: e } = await T.from(`xn_content`).upsert({ id: C.BID, data: w.doc });
  e ? (Qt(`not saved: ` + e.message), clearTimeout(Jt), (Jt = setTimeout(Yt, 5e3))) : ((w.dirty = !1), Qt(`saved`), clearTimeout(Xt), (Xt = setTimeout(Zt, 6e3)));
}
var Xt = 0;
async function Zt() {
  if (w.playing || w.exporting || w.sdrag || w.tdrag) Xt = setTimeout(Zt, 5e3);
  else
    try {
      let e = w.doc,
        t = 360 / e.W,
        n = j(e.W * t, e.H * t);
      (await Pt(n.getContext(`2d`, { willReadFrequently: !0 }), n.width, n.height, Math.min(0.5, N() / 2), !0),
        await T.from(`xn_thumbs`).upsert({
          id: C.BID,
          data: {
            kind: `video`,
            format: e.format,
            cols: 1,
            rows: 1,
            tileW: e.W,
            tileH: e.H,
            thumbs: [n.toDataURL(`image/jpeg`, 0.8)],
            dur: N(),
            caption: { 1: e.caption || `` },
            name: (w.meta && w.meta.name) || ``,
          },
        }),
        w.playing || z(!0));
    } catch {}
}
function Qt(e) {
  w.status = e;
  let t = E(`#vst`);
  t && (t.textContent = e);
}
addEventListener(`beforeunload`, (e) => {
  w && w.dirty && (e.preventDefault(), (e.returnValue = ``));
});
async function $t(e, t, n) {
  ((C = e),
    (T = e.sb),
    (w = {
      doc: t || ke(n),
      media: new Map(),
      t: 0,
      playing: !1,
      sel: null,
      pps: 40,
      hist: [],
      fut: [],
      status: ``,
      dirty: !1,
      meta: e.S.meta,
      find: { kind: `gif`, q: ``, results: [], busy: !1 },
      modal: null,
      ps: 0.3,
    }),
    (e.S.phase = `video`));
  for (let e of w.doc.overlays)
    e.anim === `fade`
      ? ((e.ain = e.ain || `fade`), (e.aout = e.aout || `fade`), (e.anim = ``))
      : (e.anim === `type` || e.anim === `pop`) && ((e.ain = e.ain || e.anim), (e.anim = ``));
  (se && (document.body.classList.add(`embed`), (w.embedMute = !0)),
    w.meta &&
      w.meta.mode !== `video` &&
      ((w.meta.mode = `video`), e.sb.rpc(`patch_doc`, { tbl: `boards`, doc_id: e.BID, patch: { mode: `video`, format: w.doc.format } })),
    (document.title = ((w.meta && w.meta.name) || `x-n cut`) + ` · x-n cut`),
    (window.xnv = w),
    (window.xnvTalkFrame = mt),
    (window.xnvMix = yr),
    (window.xnvFrame = Pt),
    (window.xnvDraw = W),
    (E(`#app`).innerHTML =
      `<div class="bar" id="vbar"></div><div class="vstage stage" id="vstage"><div class="wrap" id="vwrap"><canvas id="pv"></canvas><canvas id="pov" class="ov"></canvas></div></div><div class="tl" id="tl"></div><div class="panel" id="vpanel"></div><div id="vmodal"></div><input type="file" id="vf" multiple hidden accept="video/*,image/*,audio/*">`),
    (L = E(`#pv`)),
    (Ft = L.getContext(`2d`, { willReadFrequently: !0 })),
    (It = E(`#pov`)),
    (R = It.getContext(`2d`)),
    Dn(),
    On(),
    addEventListener(`resize`, () => {
      (zt(), z(!0), K());
    }),
    W());
  for (let e of w.doc.overlays) e.type === `text` && C.ensureFont(e.font);
  for (let e of w.doc.overlays) e.type === `talk` ? $e(e.who) : e.type === `jlt` && yt(e.src);
  (await Ie(),
    t || U(),
    !se && new URLSearchParams(location.search).get(`render`) && feedRenderAsk(new URLSearchParams(location.search).get(`render`)),
    se &&
      (addEventListener(`message`, (e) => {
        if (e.origin !== location.origin || !e.data || !e.data.xn) return;
        let t = e.data,
          n = N();
        if (t.xn === `play`) {
          if (((w.t = O(t.t || 0, 0, n)), w.t >= n - 0.02)) {
            V();
            return;
          }
          w.playing ? ((w.t0 = performance.now() - w.t * 1e3), Ht(w.t)) : Ut();
        } else if (t.xn === `pause`) (w.playing && V(), Gt(O(t.t || 0, 0, n)));
        else if (t.xn === `seek`) (w.playing && V(), Gt(O(t.t || 0, 0, n)));
        else if (t.xn === `sync`) {
          if (!w.playing) return;
          let e = O(t.t || 0, 0, n);
          Math.abs(e - w.t) > 0.18 && ((w.t = e), (w.t0 = performance.now() - e * 1e3), Ht(e));
        } else t.xn === `sound` && ((w.embedMute = !t.on), w.playing && Ht(w.t));
      }),
      parent.postMessage({ xn: `ready`, dur: N(), name: (w.meta && w.meta.name) || ``, W: w.doc.W, H: w.doc.H }, location.origin)));
}
function W() {
  (en(), zt(), K(), Z(), z(!0), Q(), Jn());
}
function en() {
  let e = E(`#vbar`);
  if (!e) return;
  let t = w.doc,
    n = w.meta || {},
    r = document.documentElement.getAttribute(`data-theme`) || `light`;
  e.innerHTML =
    `<a href="/#tools">&larr; tools</a><span class="t" data-about="xncut" role="button" tabindex="0" title="about x-n cut">x-n cut</span><button type="button" class="newf" data-new="xncut" title="a new x-n cut file">new</button><input id="b-name" class="nm" value="` +
    A(n.name || ``) +
    `" aria-label="name" title="name of the piece (also the name of exported files)"><input id="b-folder" class="fo" list="b-folders" value="` +
    A(n.folder || ``) +
    `" placeholder="folder" aria-label="folder"><datalist id="b-folders">` +
    (C.S.folders || []).map((e) => `<option value="` + A(e) + `">`).join(``) +
    `</datalist><select id="b-vfmt" title="format">` +
    Object.keys(ce)
      .map((e) => `<option value="` + e + `"` + (e === t.format ? ` selected` : ``) + `>` + ce[e][2] + `</option>`)
      .join(``) +
    `</select><button id="b-play" class="p">` +
    (w.playing ? `pause` : `play`) +
    `</button><span id="b-time">` +
    k(w.t) +
    ` / ` +
    k(N()) +
    `</span><button id="b-undo">undo</button><button id="b-redo">redo</button><span class="sp"></span><a href="/bestand/?add=` +
    encodeURIComponent(C.BID) +
    `" target="fs-bestand" title="put this piece in bestand, the feed planner (always in the same bestand tab)">to bestand</a><button id="b-cap" aria-pressed="` +
    !!w.cap +
    `">caption</button><button id="b-add">import</button><button id="b-find">gifs, clipart & ascii</button><button id="b-lib">library</button><select id="b-exp"><option value="">export…</option><option value="mp4">video (.mp4)</option><option value="mov">video (.mov)</option><option value="gif">gif (up to 15 s)</option><option value="png">this frame (png)</option></select><span class="st" id="vst">` +
    A(w.status) +
    `</span><button id="b-theme">` +
    (r === `light` ? `dark` : r === `dark` ? `blue` : `light`) +
    `</button>`;
  let i = (t, n, r) => {
    let i = E(`#` + t, e);
    i && i.addEventListener(n, r);
  };
  (i(`b-name`, `change`, (e) => tn({ name: e.target.value.trim() || `untitled` })),
    i(`b-folder`, `change`, (e) => tn({ folder: e.target.value.trim() })),
    i(`b-vfmt`, `change`, (e) => {
      H();
      let n = ce[e.target.value];
      ((t.format = e.target.value), (t.W = n[0]), (t.H = n[1]), U(), W());
    }),
    i(`b-play`, `click`, () => (w.playing ? V() : Ut())),
    i(`b-undo`, `click`, Kt),
    i(`b-redo`, `click`, qt),
    i(`b-cap`, `click`, () => {
      ((w.cap = !w.cap), Jn(), en());
    }),
    i(`b-add`, `click`, () => G()),
    i(`b-find`, `click`, () => {
      ((w.modal = `find`), Q());
    }),
    i(`b-lib`, `click`, () => {
      ((w.modal = `lib`), Q());
    }),
    i(`b-exp`, `change`, (e) => {
      let t = e.target.value;
      ((e.target.value = ``), t && mr(t));
    }),
    i(`b-theme`, `click`, () => {
      let e = [`light`, `dark`, `blue`],
        t = document.documentElement.getAttribute(`data-theme`) || `light`,
        n = e[(e.indexOf(t) + 1) % 3];
      document.documentElement.setAttribute(`data-theme`, n);
      try {
        localStorage.setItem(`fs.theme`, n);
      } catch {}
      (en(), K());
    }));
}
async function tn(e) {
  (Object.assign(w.meta, e), (document.title = (w.meta.name || `x-n cut`) + ` · x-n cut`));
  let { error: t } = await T.rpc(`patch_doc`, { tbl: `boards`, doc_id: C.BID, patch: e });
  C.toast(t ? `not saved: ` + t.message : `saved`);
}
function G(e, t) {
  let n = E(`#vf`);
  ((n.onchange = async () => {
    let r = [...n.files];
    n.value = ``;
    for (let n of r) await Le(n, e, t);
  }),
    (n.accept = e === `audio` ? `audio/*,video/*` : e === `overlay` ? `image/*` : e === `bg` ? `video/*,image/*` : `video/*,image/*,audio/*`),
    n.click());
}
function nn() {
  let e = [],
    t = [...w.doc.overlays].map((e, t) => ({ o: e, i: t })).sort((e, t) => e.o.start - t.o.start),
    n = {};
  return (
    t.forEach(({ o: t }) => {
      let r = e.findIndex((e) => e <= t.start + 1e-6);
      (r < 0 && (e.push(0), (r = e.length - 1)), (e[r] = t.end), (n[t.id] = r));
    }),
    { n: Math.max(1, e.length), at: n }
  );
}
function K() {
  let e = E(`#tl`);
  if (!e) return;
  let t = w.doc,
    n = w.pps,
    r = N(),
    i = x + Math.max(r + 6, 20) * n,
    a = nn(),
    o =
      `<div class="tl-h"><button class="btn small" data-tl="play">` +
      (w.playing ? `pause` : `play`) +
      `</button><button class="btn small" data-tl="start">⏮</button><button class="btn small" data-tl="split" title="split the clip under the playhead (S)">split</button><span class="sp"></span><button class="btn small" data-tl="addclip">+ clip</button><button class="btn small" data-tl="addtext">+ text</button><button class="btn small" data-tl="addtalk" title="an assistant of function-system that speaks, with a bubble">+ talk</button><button class="btn small" data-tl="addjlt" title="a title made in JL–t">+ jl–t title</button><button class="btn small" data-tl="addimg">+ image</button><button class="btn small" data-tl="addgif" title="gifs from gifcities and pictures from the web">+ gif</button><button class="btn small" data-tl="addaudio">+ music</button><button class="btn small" data-tl="addsfx" title="meme sounds from myinstants">+ sound fx</button><button class="btn small" data-tl="caps" title="whisper listens to the piece and writes the captions">captions</button><span class="hint">zoom</span><button class="btn small" data-tl="zo">−</button><button class="btn small" data-tl="zi">+</button></div>`;
  o += `<div class="tl-s" id="tls"><div class="tl-in" id="tli" style="width:` + i + `px">`;
  let s = n >= 80 ? 0.5 : n >= 30 ? 1 : n >= 12 ? 5 : 10;
  o += `<div class="tl-r" data-ruler="1"><span class="lab">time</span>`;
  for (let e = 0; e <= r + 6; e += s) o += `<i style="left:` + (x + e * n) + `px">` + (e % (s * 2) == 0 || s >= 5 ? k(e).replace(/\.00$/, ``) : ``) + `</i>`;
  ((o += `</div>`),
    (o +=
      `<div class="lane ov" style="height:` +
      (a.n * 30 + 6) +
      `px" data-lane="ov"><span class="lab">overlays</span>` +
      t.overlays
        .map(
          (e) =>
            `<div class="blk o` +
            ({ text: ` tx`, talk: ` tk`, jlt: ` jt` }[e.type] || ` im`) +
            rn(`ov`, e.id) +
            `" data-k="ov" data-id="` +
            e.id +
            `" style="left:` +
            (x + e.start * n) +
            `px;width:` +
            Math.max(6, (e.end - e.start) * n) +
            `px;top:` +
            (3 + a.at[e.id] * 30) +
            `px"><i class="e l"></i><span>` +
            A(an(e)) +
            `</span><i class="e r"></i></div>`,
        )
        .join(``) +
      `</div>`),
    (o +=
      `<div class="lane vid" data-lane="clip"><span class="lab">video</span>` +
      M()
        .map((e) => {
          let t = w.doc.media[e.c.media] || {};
          return (
            `<div class="blk c` +
            rn(`clip`, e.c.id) +
            `" data-k="clip" data-id="` +
            e.c.id +
            `" style="left:` +
            (x + e.s * n) +
            `px;width:` +
            Math.max(6, (e.e - e.s) * n) +
            `px"><i class="e l"></i><span>` +
            (e.c.trans ? `<b class="tr" title="` + A((fe.find((t) => t[0] === e.c.trans) || [])[1] || ``) + `">◐</b> ` : ``) +
            A(e.c.name || t.name || `clip`) +
            (e.c.speed && e.c.speed !== 1 ? ` ×` + e.c.speed : ``) +
            (e.c.motion ? ` · ` + e.c.motion : ``) +
            (e.c.fx && e.c.fx.dither ? ` · dither` : ``) +
            `</span><i class="e r"></i></div>`
          );
        })
        .join(``) +
      (t.clips.length ? `` : `<span class="hint empty">drop video or images here, or + clip</span>`) +
      `</div>`),
    (o +=
      `<div class="lane aud" data-lane="aud"><span class="lab">music</span>` +
      t.audio
        .map(
          (e) =>
            `<div class="blk a` +
            rn(`aud`, e.id) +
            `" data-k="aud" data-id="` +
            e.id +
            `" style="left:` +
            (x + e.start * n) +
            `px;width:` +
            Math.max(6, je(e) * n) +
            `px"><i class="e l"></i><span>♪ ` +
            A((w.doc.media[e.media] || {}).name || `audio`) +
            `</span><i class="e r"></i></div>`,
        )
        .join(``) +
      (t.audio.length ? `` : `<span class="hint empty">drop audio here, or + music</span>`) +
      `</div>`),
    (o += `<div class="tl-end" style="left:` + (x + r * n) + `px" title="end"></div><div class="ph" id="ph" style="left:` + (x + w.t * n) + `px"></div></div></div>`));
  let c = E(`#tls`) ? E(`#tls`).scrollLeft : 0;
  ((e.innerHTML = o), (E(`#tls`).scrollLeft = c), cn());
}
var rn = (e, t) => (w.sel && w.sel.k === e && w.sel.id === t ? ` on` : ``);
function an(e) {
  return e.type === `text`
    ? (e.cap ? `cc ` : ``) +
        `“` +
        (e.text || ``)
          .split(
            `
`,
          )[0]
          .slice(0, 30) +
        `”`
    : e.type === `talk`
      ? (I[e.who] || I.dean).name +
        `: “` +
        (e.text || ``)
          .split(
            `
`,
          )[0]
          .slice(0, 40) +
        `”`
      : e.type === `jlt`
        ? `jl–t: ` + (e.name || `title`)
        : e.name || `image`;
}
function on() {
  let e = E(`#ph`);
  e && (e.style.left = x + w.t * w.pps + `px`);
  let t = E(`#b-time`);
  t && (t.textContent = k(w.t) + ` / ` + k(N()));
  let n = E(`#tls`);
  if (n && w.playing) {
    let e = x + w.t * w.pps;
    e > n.scrollLeft + n.clientWidth - 40 && (n.scrollLeft = e - 80);
  }
}
function sn(e, t) {
  let n = [0, w.t];
  (M().forEach((e) => {
    n.push(e.s, e.e);
  }),
    w.doc.overlays.forEach((e) => {
      e.id !== t && n.push(e.start, e.end);
    }));
  let r = 7 / w.pps,
    i = e,
    a = r;
  return (
    n.forEach((t) => {
      let n = Math.abs(t - e);
      n < a && ((a = n), (i = t));
    }),
    i
  );
}
function cn() {
  let e = E(`#tl`),
    t = E(`#tli`);
  D(`[data-tl]`, e).forEach((e) => (e.onclick = () => pn(e.dataset.tl)));
  let n = (e) => (e.clientX - t.getBoundingClientRect().left - x) / w.pps;
  ((t.onpointerdown = (r) => {
    if (r.button !== 0) return;
    let i = r.target.closest(`.blk`);
    if (!i) {
      if (r.target.closest(`.lab`)) return;
      (t.setPointerCapture(r.pointerId), Gt(n(r)), (w.tdrag = { kind: `scrub` }));
      return;
    }
    let a = i.dataset.k,
      o = i.dataset.id,
      s = r.target.classList.contains(`e`) ? (r.target.classList.contains(`l`) ? `l` : `r`) : ``;
    w.sel = { k: a, id: o };
    let c = P();
    (Z(),
      D(`.blk.on`, e).forEach((e) => e.classList.remove(`on`)),
      i.classList.add(`on`),
      B(),
      t.setPointerCapture(r.pointerId),
      (w.tdrag = { kind: a, edge: s, id: o, x0: r.clientX, snap: JSON.parse(JSON.stringify(c)), blk: i, pushed: !1, idx0: w.doc.clips.indexOf(c) }));
  }),
    (t.onpointermove = (e) => {
      let t = w.tdrag;
      if (!t) return;
      if (t.kind === `scrub`) {
        Gt(n(e));
        return;
      }
      let r = (e.clientX - t.x0) / w.pps;
      if (!t.pushed && Math.abs(e.clientX - t.x0) < 3) return;
      t.pushed ||= (H(), !0);
      let i = P();
      if (!i) return;
      let a = t.snap,
        o = w.doc.media[i.media] || {};
      if (t.kind === `clip`) {
        let n = o.kind !== `video`,
          s = n ? 3600 : o.dur || a.out;
        if (t.edge === `r`) i.out = O(a.out + r * a.speed, a.in + 0.1, s);
        else if (t.edge === `l`) n ? (i.out = O(a.out - r * a.speed, 0.1, 3600)) : (i.in = O(a.in + r * a.speed, 0, a.out - 0.1));
        else {
          ((t.blk.style.transform = `translateX(` + (e.clientX - t.x0) + `px)`), (t.blk.style.zIndex = 5));
          return;
        }
      } else if (t.kind === `ov`) {
        if (t.edge === `l` && i.type !== `talk`) i.start = O(sn(a.start + r, i.id), 0, a.end - 0.1);
        else if (t.edge === `r`)
          ((i.end = Math.max(i.start + (i.type === `talk` ? (i.dur || 0) + 0.1 : 0.1), sn(a.end + r, i.id))),
            i.type === `talk` && (i.hold = +Math.max(0, i.end - i.start - (i.dur || 0)).toFixed(2)));
        else {
          let e = a.end - a.start;
          ((i.start = Math.max(0, sn(a.start + r, i.id))), (i.end = i.start + e));
        }
      } else if (t.kind === `aud`) {
        let e = o.dur || a.out;
        if (t.edge === `l`) {
          let e = O(r, -a.in, a.out - a.in - 0.1);
          ((i.in = a.in + e), (i.start = Math.max(0, a.start + e)));
        } else t.edge === `r` ? (i.out = O(a.out + r, a.in + 0.1, e)) : (i.start = Math.max(0, sn(a.start + r)));
      }
      (dn(), w.playing || fn());
    }),
    (t.onpointerup = (e) => {
      let t = w.tdrag;
      if (((w.tdrag = null), t && t.kind !== `scrub`)) {
        if (t.kind === `clip` && !t.edge && t.pushed) {
          let r = n(e),
            i = M().filter((e) => e.c.id !== t.id),
            a = w.doc.clips[t.idx0],
            o = i.findIndex((e) => r < (e.s + e.e) / 2 + (e.s > M()[t.idx0].s ? Ae(a) : 0));
          (o < 0 && (o = i.length), w.doc.clips.splice(t.idx0, 1), w.doc.clips.splice(o, 0, a));
        }
        t.pushed && (U(), K(), Z(), z(!0));
      }
    }),
    (t.oncontextmenu = (e) => {
      (e.preventDefault(), xn(e, n(e)));
    }),
    D(`.lane`, e).forEach((e) => {
      ((e.ondragover = (t) => {
        (t.preventDefault(), e.classList.add(`drop`));
      }),
        (e.ondragleave = () => e.classList.remove(`drop`)),
        (e.ondrop = async (t) => {
          (t.preventDefault(), t.stopPropagation(), e.classList.remove(`drop`));
          let r = Math.max(0, n(t)),
            i = e.dataset.lane === `aud` ? `audio` : e.dataset.lane === `ov` ? `overlay` : `clip`,
            a = [...(t.dataTransfer.files || [])];
          if (!a.length && i !== `audio`) {
            let e = await Cn(t.dataTransfer);
            e && (await Le(e, i, r));
          } else for (let e of a) await Le(e, i, r);
        }));
    }));
}
var ln = 0,
  un = 0;
function dn() {
  ln ||= requestAnimationFrame(() => {
    ln = 0;
    let e = w.tdrag;
    if ((K(), e && e.kind !== `scrub`)) {
      w.tdrag = e;
      let t = E(`.blk[data-id="` + e.id + `"]`);
      t && (e.blk = t);
    }
    on();
  });
}
function fn() {
  (clearTimeout(un), (un = setTimeout(() => z(!0), 60)));
}
function pn(e) {
  if (e === `play`) return w.playing ? V() : Ut();
  if (e === `start`) return Gt(0);
  if (e === `split`) return mn(w.t);
  if (e === `zi`) ((w.pps = O(w.pps * 1.4, 4, 400)), K());
  else if (e === `zo`) ((w.pps = O(w.pps / 1.4, 4, 400)), K());
  else {
    if (e === `addclip`) return G(`clip`);
    if (e === `addimg`) return G(`overlay`);
    if (e === `addgif`) ((w.find.put = `overlay`), (w.find.kind = `gif`), (w.modal = `find`), Q());
    else {
      if (e === `addaudio`) return G(`audio`);
      if (e === `addtext`) return hn();
      if (e === `addtalk`) return gt();
      e === `addjlt`
        ? ((w.modal = `jlt`), Q())
        : e === `caps`
          ? ((w.modal = `caps`), Q())
          : e === `addsfx` && ((w.find.kind = `sound`), (w.find.results = []), (w.modal = `find`), Q(), w.find.q || (w.find.q = `meme`), Vn());
    }
  }
}
function mn(e) {
  let t = M().find((t) => e > t.s + 0.05 && e < t.e - 0.05);
  if (t) {
    H();
    let n = t.c,
      r = n.in + (e - t.s) * (n.speed || 1),
      i = JSON.parse(JSON.stringify(n));
    ((i.id = C.rid(`c`)),
      (n.out = r),
      (i.in = r),
      (w.doc.media[n.media] || {}).kind !== `video` && ((n.in = 0), (n.out = e - t.s), (i.in = 0), (i.out = t.e - e)),
      w.doc.clips.splice(w.doc.clips.indexOf(n) + 1, 0, i),
      (w.sel = { k: `clip`, id: i.id }),
      U(),
      W());
    return;
  }
  let n = w.sel && w.sel.k === `ov` && P();
  if (n && n.type === `talk`) {
    C.toast(`a talking assistant is not split: write the second part in a new one`);
    return;
  }
  if (n && e > n.start + 0.05 && e < n.end - 0.05) {
    H();
    let t = JSON.parse(JSON.stringify(n));
    ((t.id = C.rid(`o`)), (n.end = e), (t.start = e), w.doc.overlays.push(t), U(), W());
    return;
  }
  let r = w.sel && w.sel.k === `aud` && P();
  if (r && e > r.start + 0.05 && e < r.start + je(r) - 0.05) {
    H();
    let t = JSON.parse(JSON.stringify(r));
    t.id = C.rid(`a`);
    let n = r.in + (e - r.start);
    ((r.out = n), (t.in = n), (t.start = e), w.doc.audio.push(t), U(), W());
  } else C.toast(`nothing to split under the playhead`);
}
function hn(e, t, n) {
  H();
  let r = w.doc,
    i = e ?? w.t,
    a = Object.assign(
      {
        id: C.rid(`o`),
        type: `text`,
        name: `text`,
        start: i,
        end: i + 3,
        x: Math.round(r.W * 0.1),
        y: Math.round(r.H * 0.4),
        w: 0,
        text: t || `text`,
        font: `Times New Roman`,
        size: Math.round(r.W / 10),
        weight: 400,
        italic: !1,
        color: `#ffffff`,
        align: `left`,
        lh: 1.1,
        letter: 0,
        upper: !1,
        opacity: 1,
        fx: {},
        anim: ``,
      },
      n || {},
    );
  return (
    r.overlays.push(a),
    (w.sel = { k: `ov`, id: a.id }),
    C.ensureFont(a.font).then(() => {
      if (!n || n.x == null) {
        let e = kt(a);
        ((a.x = Math.round((r.W - e.w) / 2)), (a.y = Math.round((r.H - e.h) / 2)));
      }
      (z(!0), B());
    }),
    U(),
    W(),
    setTimeout(() => {
      let e = E(`#o-text`);
      e && !t && (e.focus(), e.select());
    }, 40),
    a
  );
}
function gn() {
  let e = w.sel;
  e &&
    (H(),
    e.k === `clip`
      ? (w.doc.clips = w.doc.clips.filter((t) => t.id !== e.id))
      : e.k === `ov`
        ? (w.doc.overlays = w.doc.overlays.filter((t) => t.id !== e.id))
        : (w.doc.audio = w.doc.audio.filter((t) => t.id !== e.id)),
    (w.sel = null),
    U(),
    W());
}
function _n() {
  let e = w.sel,
    t = P();
  if (!t) return;
  H();
  let n = JSON.parse(JSON.stringify(t));
  if (e.k === `clip`) ((n.id = C.rid(`c`)), w.doc.clips.splice(w.doc.clips.indexOf(t) + 1, 0, n));
  else if (e.k === `ov`) {
    n.id = C.rid(`o`);
    let e = t.end - t.start;
    ((n.start = t.end), (n.end = t.end + e), w.doc.overlays.push(n));
  } else ((n.id = C.rid(`a`)), (n.start = t.start + je(t)), w.doc.audio.push(n));
  ((w.sel = { k: e.k, id: n.id }), U(), W());
}
function vn(e) {
  let t = P();
  if (!t || w.sel.k !== `clip`) return;
  let n = w.doc.clips,
    r = n.indexOf(t),
    i = r + e;
  i < 0 || i >= n.length || (H(), ([n[r], n[i]] = [n[i], n[r]]), U(), W());
}
function yn(e, t) {
  let n = w.doc.overlays,
    r = n.indexOf(e);
  r < 0 || (H(), n.splice(r, 1), t === `front` ? n.push(e) : t === `back` ? n.unshift(e) : n.splice(O(r + (t === `up` ? 1 : -1), 0, n.length), 0, e), U(), W());
}
function bn(e, t) {
  let n = [];
  return (
    n.push({ label: `split at the playhead`, kbd: `S`, fn: () => mn(w.t) }, { label: `duplicate`, fn: _n }, { label: `delete`, kbd: `del`, fn: gn }, `-`),
    e === `clip` &&
      (n.push({ label: `move earlier`, fn: () => vn(-1) }, { label: `move later`, fn: () => vn(1) }, `-`),
      n.push({ label: t.mute ? `sound on` : `mute`, fn: () => X(t, `mute`, !t.mute) }),
      [0.5, 1, 2].forEach((e) => n.push({ label: (t.speed === e ? `✓ ` : `   `) + `speed ×` + e, fn: () => X(t, `speed`, e) })),
      w.doc.clips.indexOf(t) > 0 &&
        n.push(`-`, ...fe.slice(0, 6).map((e) => ({ label: ((t.trans || ``) === e[0] ? `✓ ` : `   `) + `transition: ` + e[1], fn: () => X(t, `trans`, e[0]) }))),
      n.push(
        `-`,
        { label: (t.tin === `fade` ? `✓ ` : `   `) + `fade in`, fn: () => X(t, `tin`, t.tin === `fade` ? `` : `fade`) },
        { label: (t.tout === `fade` ? `✓ ` : `   `) + `fade out`, fn: () => X(t, `tout`, t.tout === `fade` ? `` : `fade`) },
        { label: (t.tin === `black` ? `✓ ` : `   `) + `from black`, fn: () => X(t, `tin`, t.tin === `black` ? `` : `black`) },
        { label: (t.tout === `black` ? `✓ ` : `   `) + `to black`, fn: () => X(t, `tout`, t.tout === `black` ? `` : `black`) },
      ),
      n.push(`-`, ...ge.map((e) => ({ label: ((t.motion || ``) === e[0] ? `✓ ` : `   `) + `while on: ` + e[1], fn: () => X(t, `motion`, e[0]) }))),
      n.push(
        `-`,
        {
          label: (t.fx && t.fx.dither ? `✓ ` : `   `) + `dither`,
          fn: () => {
            (H(), (t.fx = t.fx || {}), (t.fx.dither = !t.fx.dither), U(), W());
          },
        },
        {
          label: (t.fx && t.fx.gray ? `✓ ` : `   `) + `black and white`,
          fn: () => {
            (H(), (t.fx = t.fx || {}), (t.fx.gray = !t.fx.gray), U(), W());
          },
        },
        {
          label: (t.fx && t.fx.invert ? `✓ ` : `   `) + `invert`,
          fn: () => {
            (H(), (t.fx = t.fx || {}), (t.fx.invert = !t.fx.invert), U(), W());
          },
        },
      ),
      n.push({ label: t.fit === `contain` ? `fill the frame` : `fit inside the frame`, fn: () => X(t, `fit`, t.fit === `contain` ? `cover` : `contain`) })),
    e === `ov` &&
      (n.push(
        { label: `bring to front`, fn: () => yn(t, `front`) },
        { label: `bring forward`, fn: () => yn(t, `up`) },
        { label: `send backward`, fn: () => yn(t, `down`) },
        { label: `send to back`, fn: () => yn(t, `back`) },
        `-`,
      ),
      n.push(
        {
          label: `centre in the frame`,
          fn: () => {
            (Fn(t, `hcenter`), Fn(t, `vmiddle`));
          },
        },
        { label: `align left`, fn: () => Fn(t, `left`) },
        { label: `align right`, fn: () => Fn(t, `right`) },
        { label: `align top`, fn: () => Fn(t, `top`) },
        { label: `align bottom`, fn: () => Fn(t, `bottom`) },
        `-`,
      ),
      n.push(
        {
          label: `start here (playhead)`,
          fn: () => {
            H();
            let e = t.end - t.start;
            ((t.start = w.t), (t.end = w.t + e), U(), W());
          },
        },
        { label: `last until the end`, fn: () => X(t, `end`, N() > t.start ? Math.max(t.start + 0.1, Me() || N()) : t.end) },
        `-`,
      ),
      t.type === `text` &&
        n.push(
          { label: `text left`, fn: () => X(t, `align`, `left`) },
          { label: `text centred`, fn: () => X(t, `align`, `center`) },
          { label: `text right`, fn: () => X(t, `align`, `right`) },
          {
            label: `text justified`,
            fn: () => {
              ((t.w ||= Math.round(kt(t).w)), X(t, `align`, `justify`));
            },
          },
          { label: `save style to the library`, fn: () => C.saveLib(`style`, { style: Pn(t), preview: t.text.slice(0, 12) }) },
          `-`,
        ),
      t.type === `image` &&
        n.push(
          { label: `flip`, fn: () => X(t, `flipX`, !t.flipX) },
          { label: t.pixelated ? `smooth pixels` : `hard pixels`, fn: () => X(t, `pixelated`, !t.pixelated) },
          `-`,
        ),
      [
        [`fade`, `fade`],
        [`zoomout`, `zoom`],
        [`slideD`, `slide from below`],
        [`pop`, `pop`],
      ].forEach((e) => n.push({ label: ((t.ain || ``) === e[0] ? `✓ ` : `   `) + `entrance: ` + e[1], fn: () => X(t, `ain`, t.ain === e[0] ? `` : e[0]) })),
      [
        [`fade`, `fade`],
        [`zoomout`, `shrink`],
        [`slideU`, `slide out upwards`],
      ].forEach((e) => n.push({ label: ((t.aout || ``) === e[0] ? `✓ ` : `   `) + `exit: ` + e[1], fn: () => X(t, `aout`, t.aout === e[0] ? `` : e[0]) })),
      n.push(`-`),
      he.forEach((e) => n.push({ label: ((t.anim || ``) === e[0] ? `✓ ` : `   `) + `while on: ` + e[1], fn: () => X(t, `anim`, e[0]) }))),
    e === `aud` &&
      n.push(
        { label: `start at the playhead`, fn: () => X(t, `start`, w.t) },
        { label: `fade in 1 s`, fn: () => X(t, `fadeIn`, +!t.fadeIn) },
        { label: `fade out 2 s`, fn: () => X(t, `fadeOut`, t.fadeOut ? 0 : 2) },
        { label: `cut at the end of the video`, fn: () => X(t, `out`, Math.max(t.in + 0.1, Math.min(t.out, t.in + (Me() || N()) - t.start))) },
      ),
    n
  );
}
function xn(e, t) {
  let n = e.target.closest(`.blk`);
  n
    ? ((w.sel = { k: n.dataset.k, id: n.dataset.id }), K(), Z(), C.openMenu(e.clientX, e.clientY, bn(w.sel.k, P())))
    : ((t = Math.max(0, t)),
      C.openMenu(e.clientX, e.clientY, [
        { label: `move the playhead here`, fn: () => Gt(t) },
        { label: `add text here`, fn: () => hn(t) },
        { label: `add an assistant talking here`, fn: () => gt(t) },
        {
          label: `add a jl–t title here`,
          fn: () => {
            ((w.jltAt = t), (w.modal = `jlt`), Q());
          },
        },
        {
          label: `add a sound effect here`,
          fn: () => {
            ((w.sfxAt = t), pn(`addsfx`));
          },
        },
        { label: `add a clip`, fn: () => G(`clip`, t) },
        { label: `add an image or gif here`, fn: () => G(`overlay`, t) },
        { label: `add music here`, fn: () => G(`audio`, t) },
        `-`,
        {
          label: `find gifs, pictures, clipart, ascii`,
          fn: () => {
            ((w.find.put = `overlay`), (w.modal = `find`), Q());
          },
        },
        {
          label: `background…`,
          fn: () => {
            ((w.sel = null), Z(), K());
          },
        },
        `-`,
        { label: `undo`, kbd: `ctrl z`, disabled: !w.hist.length, fn: Kt },
        { label: `redo`, kbd: `ctrl ⇧ z`, disabled: !w.fut.length, fn: qt },
      ]));
}
function Sn(e, t) {
  let n = En(t);
  if (n) {
    ((w.sel = { k: `ov`, id: n.id }),
      K(),
      Z(),
      B(),
      C.openMenu(e.clientX, e.clientY, [
        {
          label: n.type === `text` ? `edit text` : `select`,
          fn: () => {
            let e = E(`#o-text`);
            e && e.focus();
          },
        },
        ...bn(`ov`, n),
      ]));
    return;
  }
  let r = M().find((e) => w.t >= e.s && w.t < e.e);
  C.openMenu(e.clientX, e.clientY, [
    { label: w.playing ? `pause` : `play`, kbd: `space`, fn: () => (w.playing ? V() : Ut()) },
    {
      label: `add text here`,
      fn: () => {
        let e = hn();
        ((e.x = Math.round(t.x)), (e.y = Math.round(t.y)), z(!0));
      },
    },
    { label: `add an assistant talking`, fn: () => gt() },
    {
      label: `add a jl–t title`,
      fn: () => {
        ((w.modal = `jlt`), Q());
      },
    },
    { label: `add a sound effect`, fn: () => pn(`addsfx`) },
    { label: `add an image or gif`, fn: () => G(`overlay`) },
    {
      label: `find gifs, pictures, clipart, ascii`,
      fn: () => {
        ((w.find.put = `overlay`), (w.modal = `find`), Q());
      },
    },
    {
      label: `library`,
      fn: () => {
        ((w.modal = `lib`), Q());
      },
    },
    {
      label: `background…`,
      fn: () => {
        ((w.sel = null), Z(), K(), B());
      },
    },
    `-`,
    ...(r
      ? [
          {
            label: `select this clip`,
            fn: () => {
              ((w.sel = { k: `clip`, id: r.c.id }), W());
            },
          },
        ]
      : []),
    { label: `save this frame as png`, fn: () => mr(`png`) },
    {
      label: `caption`,
      fn: () => {
        ((w.cap = !0), Jn(), en());
      },
    },
    `-`,
    { label: `undo`, kbd: `ctrl z`, disabled: !w.hist.length, fn: Kt },
    { label: `redo`, kbd: `ctrl ⇧ z`, disabled: !w.fut.length, fn: qt },
  ]);
}
async function Cn(e) {
  let t = e.getData(`text/html`),
    n = (e.getData(`text/uri-list`) || ``)
      .split(
        `
`,
      )
      .find((e) => /^https?:/.test(e.trim())),
    r = (t && (t.match(/<img[^>]+src="([^"]+)"/i) || [])[1]) || n || ``;
  if (((r = r.replace(/&amp;/g, `&`).trim()), !r)) return null;
  try {
    C.toast(`fetching the picture…`);
    let e = r.startsWith(`data:`) ? await (await fetch(r)).blob() : await C.proxied(r);
    if (!/^image\//.test(e.type)) throw Error(`that is not a picture`);
    return new File([e], `from the web` + (/gif/.test(e.type) ? `.gif` : `.png`), { type: e.type });
  } catch (e) {
    return (C.toast((e.message || `could not fetch it`) + `. save the picture and drop the file instead`), null);
  }
}
function wn(e) {
  let t = w.doc,
    n = w.media.get(e.media);
  if (!n || !n.w || !n.h) return null;
  let r = e.zoom || 1,
    i = (e.fit === `contain` ? Math.min(t.W / n.w, t.H / n.h) : Math.max(t.W / n.w, t.H / n.h)) * r,
    a = n.w * i,
    o = n.h * i;
  return { sx: Math.abs(t.W - a) / 2 + (r > 1 ? a * 0.2 : 0), sy: Math.abs(t.H - o) / 2 + (r > 1 ? o * 0.2 : 0) };
}
function Tn(e) {
  let t = L.getBoundingClientRect();
  return { x: ((e.clientX - t.left) / t.width) * w.doc.W, y: ((e.clientY - t.top) / t.height) * w.doc.H };
}
function En(e) {
  for (let t of [...w.doc.overlays].reverse()) {
    if (w.t < t.start || w.t >= t.end) continue;
    let n = kt(t);
    if (e.x >= n.x && e.x <= n.x + n.w && e.y >= n.y && e.y <= n.y + n.h) return t;
  }
  return null;
}
function Dn() {
  let e = E(`#vstage`);
  (L.addEventListener(`pointerdown`, (e) => {
    if (e.button !== 0 || se) return;
    let t = Tn(e),
      n = w.sel && w.sel.k === `ov` ? P() : null;
    if (n && w.t >= n.start && w.t < n.end) {
      let r = kt(n),
        i = 18 / (L.getBoundingClientRect().width / w.doc.W);
      if (Math.abs(t.x - (r.x + r.w)) < i && Math.abs(t.y - (r.y + r.h)) < i) {
        (H(),
          L.setPointerCapture(e.pointerId),
          (w.sdrag = { kind: `resize`, o: n, p0: t, b0: r, size0: n.size, w0: n.w, h0: n.h, k0: n.k, bs0: n.bs, x0: n.x, y0: n.y }));
        return;
      }
    }
    let r = En(t);
    if (r) {
      ((w.sel = { k: `ov`, id: r.id }), H(), L.setPointerCapture(e.pointerId), (w.sdrag = { kind: `move`, o: r, p0: t, x0: r.x, y0: r.y }), Z(), K(), B());
      return;
    }
    let i = M().find((e) => w.t >= e.s && w.t < e.e);
    ((w.sel = i ? { k: `clip`, id: i.c.id } : null),
      Z(),
      K(),
      B(),
      i && (H(), L.setPointerCapture(e.pointerId), (w.sdrag = { kind: `pan`, c: i.c, p0: t, px0: i.c.px || 0, py0: i.c.py || 0, moved: !1 })));
  }),
    L.addEventListener(
      `wheel`,
      (e) => {
        if (se) return;
        let t = En(Tn(e)),
          n = Math.exp(-e.deltaY * 0.0015);
        if (t && (t.type === `image` || t.type === `jlt`)) {
          e.preventDefault();
          let r = t.x + t.w / 2,
            i = t.y + t.h / 2;
          ((t.w = Math.max(8, Math.round(t.w * n))),
            (t.h = Math.max(8, Math.round(t.h * n))),
            (t.x = Math.round(r - t.w / 2)),
            (t.y = Math.round(i - t.h / 2)),
            (w.sel = { k: `ov`, id: t.id }));
        } else if (t && t.type === `text`)
          (e.preventDefault(), (t.size = Math.max(6, Math.round(t.size * n))), (t.w &&= Math.round(t.w * n)), (w.sel = { k: `ov`, id: t.id }));
        else if (t && t.type === `talk`)
          (e.preventDefault(), (t.k = +O((t.k || 6) * n, 0.5, 40).toFixed(3)), (t.bs = +O((t.bs || 2) * n, 0.2, 20).toFixed(3)), (w.sel = { k: `ov`, id: t.id }));
        else {
          let t = M().find((e) => w.t >= e.s && w.t < e.e);
          if (!t) return;
          (e.preventDefault(), (t.c.zoom = +O((t.c.zoom || 1) * n, 0.25, 4).toFixed(3)), (w.sel = { k: `clip`, id: t.c.id }));
        }
        (U(),
          z(!0),
          clearTimeout(w.wheelT),
          (w.wheelT = setTimeout(() => {
            (Z(), B());
          }, 160)));
      },
      { passive: !1 },
    ),
    L.addEventListener(`pointermove`, (e) => {
      let t = w.sdrag;
      if (!t) return;
      let n = Tn(e),
        r = t.o;
      if (t.kind === `pan`) {
        let e = wn(t.c);
        if (!e) return;
        (Math.abs(n.x - t.p0.x) + Math.abs(n.y - t.p0.y) > 2 && (t.moved = !0),
          e.sx > 0 && (t.c.px = Math.round(O(t.px0 + ((n.x - t.p0.x) / e.sx) * 100, -250, 250))),
          e.sy > 0 && (t.c.py = Math.round(O(t.py0 + ((n.y - t.p0.y) / e.sy) * 100, -250, 250))),
          z(!0));
      } else {
        if (t.kind === `move`) ((r.x = Math.round(t.x0 + n.x - t.p0.x)), (r.y = Math.round(t.y0 + n.y - t.p0.y)));
        else if (r.type === `image` || r.type === `jlt`) {
          let e = Math.max(0.05, (n.x - t.b0.x) / t.b0.w);
          ((r.w = Math.round(t.w0 * e)), (r.h = Math.round(t.h0 * e)));
        } else if (r.type === `talk`) {
          let e = O((n.x - t.b0.x) / t.b0.w, 0.1, 10);
          ((r.k = +(t.k0 * e).toFixed(3)), (r.bs = +(t.bs0 * e).toFixed(3)));
          let i = dt(Object.assign({}, r, { x: t.x0, y: t.y0 }), r.text),
            a = t.b0.x - Math.min(i.sx, r.text ? i.bx : i.sx),
            o = t.b0.y - Math.min(i.sy, r.text ? i.by : i.sy);
          ((r.x = Math.round(t.x0 + a)), (r.y = Math.round(t.y0 + o)));
        } else {
          let e = Math.max(0.05, (n.x - t.b0.x) / t.b0.w);
          ((r.size = Math.max(6, Math.round(t.size0 * e))), (r.w &&= Math.round(t.w0 * e)));
        }
        z(!0);
      }
    }),
    L.addEventListener(`pointerup`, () => {
      if (w.sdrag) {
        let e = w.sdrag;
        if (((w.sdrag = null), e.kind === `pan` && !e.moved)) {
          w.hist && w.hist.pop && w.hist.pop();
          return;
        }
        (U(), Z());
      }
    }),
    L.addEventListener(`contextmenu`, (e) => {
      (e.preventDefault(), Sn(e, Tn(e)));
    }),
    e.addEventListener(`dragover`, (e) => e.preventDefault()),
    e.addEventListener(`drop`, async (e) => {
      e.preventDefault();
      let t = [...(e.dataTransfer.files || [])];
      if (t.length)
        for (let e of t) {
          let t = Ne(e);
          await Le(e, t === `image` || t === `gif` ? `overlay` : t === `audio` ? `audio` : `clip`);
        }
      else {
        let t = await Cn(e.dataTransfer);
        t && (await Le(t, `overlay`));
      }
    }),
    document.addEventListener(`paste`, async (e) => {
      if (!w || /input|textarea/i.test((e.target && e.target.tagName) || ``)) return;
      let t = e.clipboardData,
        n =
          [...(t.files || [])][0] ||
          [...(t.items || [])]
            .filter((e) => e.kind === `file`)
            .map((e) => e.getAsFile())
            .find(Boolean);
      if (n) {
        e.preventDefault();
        let t = Ne(n);
        await Le(n, t === `image` || t === `gif` ? `overlay` : t === `audio` ? `audio` : `clip`);
        return;
      }
      let r = t.getData(`text/html`),
        i = r && (r.match(/<img[^>]+src="([^"]+)"/i) || [])[1],
        a = (t.getData(`text/plain`) || ``).trim(),
        o = i && /^https?:|^data:/.test(i) ? i.replace(/&amp;/g, `&`) : /^https?:\/\/\S+\.(gif|png|jpe?g|webp|mp4|webm|mov)(\?\S*)?$/i.test(a) ? a : ``;
      if (o) {
        e.preventDefault();
        try {
          C.toast(`fetching…`);
          let e = o.startsWith(`data:`) ? await (await fetch(o)).blob() : await C.proxied(o),
            t = Ne(e);
          await Le(
            new File([e], `from the web` + (/gif/.test(e.type) ? `.gif` : /video/.test(e.type) ? `.mp4` : `.png`), { type: e.type }),
            t === `video` ? `clip` : `overlay`,
          );
        } catch {
          C.toast(`could not fetch it: save the file and drop it here`);
        }
        return;
      }
      let s = t.getData(`text/plain`);
      s &&
        s.trim() &&
        (e.preventDefault(),
        hn(
          w.t,
          s.replace(
            /\r\n?/g,
            `
`,
          ),
          { font: `Inter Tight`, size: Math.round(w.doc.W / (s.length > 40 ? 22 : 10)), w: s.length > 40 ? Math.round(w.doc.W * 0.84) : 0 },
        ));
    }));
}
function On() {
  document.addEventListener(`keydown`, (e) => {
    if (!w || se || w.modal || w.exporting || /input|textarea|select/i.test((e.target && e.target.tagName) || ``)) return;
    let t = e.key.toLowerCase();
    (e.ctrlKey || e.metaKey) && t === `z`
      ? (e.preventDefault(), e.shiftKey ? qt() : Kt())
      : (e.ctrlKey || e.metaKey) && t === `y`
        ? (e.preventDefault(), qt())
        : e.ctrlKey ||
          e.metaKey ||
          (t === ` `
            ? (e.preventDefault(), w.playing ? V() : Ut())
            : t === `arrowright`
              ? (e.preventDefault(), Gt(w.t + (e.shiftKey ? 1 : 1 / w.doc.fps)))
              : t === `arrowleft`
                ? (e.preventDefault(), Gt(w.t - (e.shiftKey ? 1 : 1 / w.doc.fps)))
                : t === `home`
                  ? Gt(0)
                  : t === `s`
                    ? mn(w.t)
                    : t === `t`
                      ? hn()
                      : (t === `delete` || t === `backspace`) && w.sel
                        ? (e.preventDefault(), gn())
                        : t === `escape` && ((w.sel = null), Z(), K(), B()));
  });
}
function q(e, t, n, r, i, a = 1) {
  return (
    `<div class="row"><label>` +
    t +
    `</label><input type="range" data-k="` +
    e +
    `" data-n="1" min="` +
    r +
    `" max="` +
    i +
    `" step="` +
    a +
    `" value="` +
    n +
    `"><input type="number" data-k="` +
    e +
    `" data-n="1" min="` +
    r +
    `" max="` +
    i +
    `" step="` +
    a +
    `" value="` +
    n +
    `"></div>`
  );
}
function J(e, t, n, r, i) {
  return (
    `<div class="row"><label>` +
    t +
    `</label><select data-k="` +
    e +
    `"` +
    (i ? ` data-n="1"` : ``) +
    `>` +
    r.map((e) => `<option value="` + A(e[0]) + `"` + (String(e[0]) === String(n) ? ` selected` : ``) + `>` + A(e[1]) + `</option>`).join(``) +
    `</select></div>`
  );
}
function kn(e, t, n) {
  return `<div class="row"><label>` + t + `</label><input type="color" data-k="` + e + `" value="` + (n && n[0] === `#` ? n.slice(0, 7) : `#000000`) + `"></div>`;
}
function Y(e, t, n) {
  return `<button class="btn small" data-tog="` + e + `" aria-pressed="` + !!n + `">` + t + `</button>`;
}
function An(e) {
  let t = (e, t) => (e === !0 || e == null ? t : +e);
  return (
    `<div class="sec"><h3>look</h3><div class="row">` +
    Y(`fx.gray`, `black and white`, e.gray) +
    Y(`fx.invert`, `invert`, e.invert) +
    `</div>` +
    q(`fx.contrast`, `contrast`, e.contrast || 0, -100, 100) +
    q(`fx.brightness`, `brightness`, e.brightness || 0, -100, 100) +
    q(`fx.posterize`, `posterize`, e.posterize || 0, 0, 8) +
    `<div class="row"><label>filter</label>` +
    Y(`fx.duo`, `duotone`, e.duo) +
    Y(`fx.xerox`, `photocopy`, e.xerox) +
    Y(`fx.fry`, `deep fry`, e.fry) +
    Y(`fx.glow`, `glow edges`, e.glow) +
    `</div>` +
    (e.duo ? kn(`fx.duo1`, `dark`, e.duo1 || `#1a1206`) + kn(`fx.duo2`, `light`, e.duo2 || `#c69a56`) : ``) +
    (e.glow ? q(`fx.glow`, `glow`, t(e.glow, 1.6), 0.2, 4, 0.1) : ``) +
    `<div class="row"><label>fun</label>` +
    Y(`fx.rgb`, `rgb split`, e.rgb) +
    Y(`fx.glitch`, `glitch`, e.glitch) +
    Y(`fx.scan`, `old screen`, e.scan) +
    Y(`fx.mirror`, `mirror`, e.mirror) +
    Y(`fx.kaleido`, `kaleidoscope`, e.kaleido) +
    Y(`fx.glare`, `glare`, e.glare) +
    `</div>` +
    (e.rgb ? q(`fx.rgb`, `split (px)`, t(e.rgb, 6), 1, 60) : ``) +
    (e.glitch ? q(`fx.glitch`, `glitch`, t(e.glitch, 1), 0.2, 3, 0.1) : ``) +
    (e.glare ? q(`fx.glare`, `glare`, t(e.glare, 1), 0.2, 3, 0.1) : ``) +
    q(`fx.pixel`, `pixelate (px)`, e.pixel || 0, 0, 64) +
    q(`fx.sharp`, `sharpen`, t(e.sharp, 0), 0, 3, 0.1) +
    `<div class="row"><label>levels</label><span class="hint">blacks, midtones, whites</span></div>` +
    q(`fx.lvb`, `blacks`, e.lvb || 0, 0, 250) +
    q(`fx.lvg`, `midtones`, e.lvg == null ? 1 : e.lvg, 0.1, 3, 0.01) +
    q(`fx.lvw`, `whites`, e.lvw == null ? 255 : e.lvw, 5, 255) +
    `<div class="row"><label>dither</label>` +
    Y(`fx.dither`, e.dither ? `on` : `off`, e.dither) +
    `</div>` +
    (e.dither
      ? J(`fx.dalgo`, `method`, e.dalgo || `bayer4`, De) + J(`fx.dpal`, `colours`, e.dpal || `bw`, Ee) + q(`fx.dpix`, `pixel size`, e.dpix || 3, 1, 16) + ``
      : ``) +
    (We(e) ? `<div class="row"><button class="btn small" data-act="fxclear">plain again</button></div>` : ``) +
    `</div>`
  );
}
var jn = (e, t) => t.split(`.`).reduce((e, t) => e?.[t], e);
function Mn(e, t, n) {
  let r = t.split(`.`),
    i = e;
  for (let e = 0; e < r.length - 1; e++) ((i[r[e]] = i[r[e]] || {}), (i = i[r[e]]));
  i[r[r.length - 1]] = n;
}
function X(e, t, n) {
  (H(), Mn(e, t, n), U(), W());
}
var Nn = [`font`, `size`, `weight`, `italic`, `color`, `align`, `lh`, `letter`, `upper`, `fx`];
function Pn(e) {
  let t = {};
  return (Nn.forEach((n) => (t[n] = JSON.parse(JSON.stringify(e[n] == null ? null : e[n])))), t);
}
function Fn(e, t) {
  let n = w.doc,
    r = kt(e);
  (H(),
    t === `left`
      ? (e.x = 0)
      : t === `right`
        ? (e.x = Math.round(n.W - r.w))
        : t === `hcenter`
          ? (e.x = Math.round((n.W - r.w) / 2))
          : t === `top`
            ? (e.y = 0)
            : t === `bottom`
              ? (e.y = Math.round(n.H - r.h))
              : t === `vmiddle` && (e.y = Math.round((n.H - r.h) / 2)),
    U(),
    z(!0),
    B(),
    Z());
}
function Z() {
  let e = E(`#vpanel`);
  if (!e) return;
  let t = w.doc,
    n = w.sel,
    r = P(),
    i =
      `<div class="sheet-h"><span>` +
      (r ? `selected` : `video`) +
      ` · settings</span><button type="button" id="sheet-t">` +
      (document.body.classList.contains(`sheet-min`) ? `show` : `hide`) +
      `</button></div>`;
  if (!r) {
    let e = t.bgk || `color`,
      n = Object.keys(t.media).filter((e) => t.media[e].kind !== `audio` && !t.media[e].talk);
    ((i +=
      `<div class="sec"><h3>video</h3>` +
      J(`bgk`, `background`, e, _e) +
      kn(`bg`, e === `gradient` ? `from` : `colour`, t.bg) +
      (e === `gradient` ? kn(`bg2`, `to`, t.bg2 || `#ffffff`) + q(`bgAngle`, `angle`, t.bgAngle || 0, 0, 360, 5) : ``) +
      (e === `media`
        ? J(`bgMedia`, `which`, t.bgMedia || ``, [[``, `choose…`]].concat(n.map((e) => [e, t.media[e].name + ` (` + t.media[e].kind + `)`]))) +
          `<div class="row"><button class="btn small" data-act="bgfile">choose a file…</button><button class="btn small" data-act="bgfind">find a gif or a picture…</button></div>`
        : ``) +
      (e === `blur` ? q(`bgBlur`, `blur`, t.bgBlur == null ? 24 : t.bgBlur, 2, 60) + q(`bgDim`, `darken`, t.bgDim == null ? 0.25 : t.bgDim, 0, 0.9, 0.05) + `` : ``) +
      J(
        `fps`,
        `frames/s`,
        t.fps,
        [
          [24, `24`],
          [25, `25`],
          [30, `30`],
        ],
        !0,
      ) +
      q(`fadeOut`, `fade out at end`, t.fadeOut || 0, 0, 5, 0.1) +
      `<p class="hint">length ` +
      k(N()) +
      ` · ` +
      t.W +
      `×` +
      t.H +
      `</p></div>`),
      (i +=
        `<div class="sec"><h3>sound</h3><div class="row"><button class="btn small" data-act="caps">auto captions…</button>` +
        (nr() ? `<button class="btn small" data-act="capsrm">remove captions</button>` : ``) +
        `<button class="btn small" data-act="score">score it in GG–L</button></div></div>`),
      (i += `<div class="sec"><h3>add</h3><div class="row"><button class="btn small" data-act="addclip">+ video or image clip</button><button class="btn small" data-act="addtext">+ text</button><button class="btn small" data-act="addtalk">+ an assistant talking</button><button class="btn small" data-act="addjlt">+ jl–t title</button><button class="btn small" data-act="addimg">+ image or gif on top</button><button class="btn small" data-act="addgif">+ gif from the web</button><button class="btn small" data-act="addaudio">+ music</button><button class="btn small" data-act="addsfx">+ sound fx</button><button class="btn small" data-act="find">find gifs, clipart, ascii</button><button class="btn small" data-act="lib">stickers</button></div></div>`));
    let r = new Set([...t.clips, ...t.overlays, ...t.audio].map((e) => e.media).filter(Boolean)),
      a = Object.keys(t.media);
    i +=
      `<div class="sec"><h3>media <button class="btn small" data-act="prune"` +
      (a.some((e) => !r.has(e)) ? `` : ` disabled`) +
      `>remove unused</button></h3>` +
      (a.length
        ? a
            .map(
              (e) =>
                `<div class="row"><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">` +
                A(t.media[e].name) +
                `</span><span class="hint">` +
                t.media[e].kind +
                (r.has(e) ? `` : ` · unused`) +
                `</span></div>`,
            )
            .join(``)
        : `<p class="hint">nothing yet.</p>`) +
      `</div>`;
  } else if (n.k === `clip`) {
    let e = t.media[r.media] || {},
      n = r.fx || {},
      a = e.kind !== `video`;
    i +=
      `<div class="sec"><h3>clip: ` +
      A(r.name || e.name || ``) +
      `</h3>` +
      (a
        ? q(`out`, `length (s)`, +r.out.toFixed(2), 0.1, 60, 0.1)
        : q(`in`, `from (s)`, +r.in.toFixed(2), 0, e.dur || 60, 0.01) + q(`out`, `to (s)`, +r.out.toFixed(2), 0.05, e.dur || 60, 0.01)) +
      J(
        `speed`,
        `speed`,
        r.speed || 1,
        [
          [0.25, `×0.25`],
          [0.5, `×0.5`],
          [0.75, `×0.75`],
          [1, `×1`],
          [1.5, `×1.5`],
          [2, `×2`],
          [4, `×4`],
        ],
        !0,
      ) +
      J(`fit`, `frame`, r.fit || `cover`, [
        [`cover`, `fill (crop)`],
        [`contain`, `fit inside`],
      ]) +
      q(`zoom`, `zoom`, r.zoom || 1, 0.25, 4, 0.05) +
      q(`px`, `move x`, r.px || 0, -250, 250) +
      q(`py`, `move y`, r.py || 0, -250, 250) +
      (a
        ? ``
        : `<div class="row"><label>sound</label>` +
          Y(`mute`, r.mute ? `muted` : `on`, !r.mute) +
          `</div>` +
          (r.mute ? `` : q(`vol`, `volume`, r.vol == null ? 1 : r.vol, 0, 1, 0.05))) +
      `<div class="row"><button class="btn small" data-act="split">split at playhead</button><button class="btn small" data-act="left">earlier</button><button class="btn small" data-act="right">later</button><button class="btn small" data-act="dup">duplicate</button><button class="btn small" data-act="del">delete</button></div></div>`;
    let o = w.doc.clips.indexOf(r) === 0;
    ((i +=
      `<div class="sec"><h3>transition and motion</h3>` +
      (o ? `` : J(`trans`, `from the clip before`, r.trans || ``, fe) + (r.trans ? q(`tdur`, `over (s)`, r.tdur || 0.6, 0.1, 3, 0.1) : ``)) +
      J(
        `tin`,
        `entrance`,
        r.tin || ``,
        pe.filter((e) => e[0] !== `type` && e[0] !== `pop`),
      ) +
      (r.tin ? q(`tinDur`, `over (s)`, r.tinDur || 0.5, 0.1, 5, 0.1) : ``) +
      J(
        `tout`,
        `exit`,
        r.tout || ``,
        me.filter((e) => e[0] !== `pop`),
      ) +
      (r.tout ? q(`toutDur`, `over (s)`, r.toutDur || 0.5, 0.1, 5, 0.1) : ``) +
      J(`motion`, `while on`, r.motion || ``, ge) +
      `</div>`),
      (i += An(n)));
  } else if (n.k === `ov`) {
    let e = r.fx || {};
    ((i +=
      `<div class="sec"><h3>` +
      ({ text: `text`, talk: `assistant talking`, jlt: `jl–t title` }[r.type] || `image`) +
      `</h3>` +
      q(`start`, `from (s)`, +r.start.toFixed(2), 0, Math.max(N(), r.end) + 10, 0.01) +
      q(`end`, `to (s)`, +r.end.toFixed(2), 0.05, Math.max(N(), r.end) + 10, 0.01) +
      J(
        `ain`,
        `entrance`,
        r.ain || ``,
        pe.filter((e) => e[0] !== `black` && e[0] !== `white` && (r.type === `text` || e[0] !== `type`)),
      ) +
      (r.ain && r.ain !== `type` ? q(`ainDur`, `over (s)`, r.ainDur || 0.5, 0.1, 5, 0.1) : r.ain === `type` ? q(`cps`, `letters per second`, r.cps || 14, 2, 60) : ``) +
      J(
        `aout`,
        `exit`,
        r.aout || ``,
        me.filter((e) => e[0] !== `black` && e[0] !== `white`),
      ) +
      (r.aout ? q(`aoutDur`, `over (s)`, r.aoutDur || 0.5, 0.1, 5, 0.1) : ``) +
      J(`anim`, `while on`, (he.some((e) => e[0] === (r.anim || ``)) && r.anim) || ``, he)),
      r.type === `talk`
        ? (i += In(r))
        : r.type === `jlt`
          ? (i += Ot(r))
          : r.type === `text`
            ? (i +=
                `<textarea id="o-text" data-k="text">` +
                A(r.text) +
                `</textarea>` +
                J(
                  `font`,
                  `font`,
                  r.font,
                  C.allFontNames().map((e) => [e, e]),
                ) +
                q(`size`, `size`, r.size, 6, 900) +
                `<div class="row"><label>style</label>` +
                Y(`bold`, `B`, r.weight >= 700) +
                Y(`italic`, `I`, r.italic) +
                Y(`upper`, `AA`, r.upper) +
                `</div><div class="row"><label>align text</label>` +
                [
                  [`left`, `left`],
                  [`center`, `centre`],
                  [`right`, `right`],
                  [`justify`, `justify`],
                ]
                  .map((e) => `<button class="btn small" data-align="` + e[0] + `" aria-pressed="` + ((r.align || `left`) === e[0]) + `">` + e[1] + `</button>`)
                  .join(``) +
                `</div>` +
                kn(`color`, `colour`, r.color) +
                q(`lh`, `line height`, r.lh, 0.6, 2.5, 0.05) +
                q(`letter`, `letters`, r.letter || 0, -20, 80) +
                q(`w`, `wrap width`, r.w || 0, 0, t.W, 10) +
                `<h3 style="margin-top:12px">wordart</h3>` +
                J(`fx.grad`, `fill`, e.grad || ``, [
                  [``, `flat`],
                  [`two`, `gradient`],
                  [`rainbow`, `rainbow`],
                ]) +
                (e.grad === `two` ? kn(`fx.color2`, `to`, e.color2 || `#ffffff`) : ``) +
                q(`fx.outline`, `outline`, e.outline || 0, 0, 40) +
                (e.outline ? kn(`fx.ocolor`, `outline col.`, e.ocolor || `#000000`) : ``) +
                q(`fx.shadowX`, `shadow x`, e.shadowX || 0, -60, 60) +
                q(`fx.shadowY`, `shadow y`, e.shadowY || 0, -60, 60) +
                (e.shadowX || e.shadowY ? kn(`fx.scolor`, `shadow col.`, e.scolor || `#000000`) : ``) +
                q(`fx.depth`, `3d depth`, e.depth || 0, 0, 80) +
                (e.depth ? q(`fx.dangle`, `3d angle`, e.dangle == null ? 45 : e.dangle, 0, 360) + kn(`fx.dcolor`, `3d colour`, e.dcolor || `#000000`) : ``) +
                J(`fx.warp`, `warp`, e.warp || ``, [
                  [``, `none`],
                  [`arc`, `arc`],
                  [`wave`, `wave`],
                ]) +
                (e.warp ? q(`fx.amount`, `amount`, e.amount == null ? 30 : e.amount, -200, 200) : ``) +
                `<div class="row"><button class="btn small" data-act="savestyle">save style</button><button class="btn small" data-act="styles">apply a style…</button></div>`)
            : (i += q(`w`, `width`, r.w, 4, t.W * 2) + `<div class="row">` + Y(`pixelated`, `hard pixels`, r.pixelated) + Y(`flipX`, `flip`, r.flipX) + `</div>`),
      (i +=
        `<div class="row"><label>place</label>` +
        [
          [`left`, `left`],
          [`hcenter`, `centre`],
          [`right`, `right`],
          [`top`, `top`],
          [`vmiddle`, `middle`],
          [`bottom`, `bottom`],
        ]
          .map((e) => `<button class="btn small" data-place="` + e[0] + `">` + e[1] + `</button>`)
          .join(``) +
        `</div>` +
        J(`blend`, `blending`, r.blend || `source-over`, de) +
        q(`opacity`, `opacity`, r.opacity == null ? 1 : r.opacity, 0, 1, 0.05) +
        `<div class="row"><button class="btn small" data-act="front">front</button><button class="btn small" data-act="back">back</button><button class="btn small" data-act="dup">duplicate</button><button class="btn small" data-act="del">delete</button></div></div>`));
  } else if (n.k === `aud`) {
    let e = t.media[r.media] || {};
    i +=
      `<div class="sec"><h3>music: ` +
      A(e.name || ``) +
      `</h3>` +
      q(`start`, `starts at (s)`, +r.start.toFixed(2), 0, Math.max(N(), 1) + 30, 0.01) +
      q(`in`, `from (s)`, +r.in.toFixed(2), 0, e.dur || 600, 0.01) +
      q(`out`, `to (s)`, +r.out.toFixed(2), 0.05, e.dur || 600, 0.01) +
      q(`vol`, `volume`, r.vol == null ? 1 : r.vol, 0, 1, 0.05) +
      q(`fadeIn`, `fade in (s)`, r.fadeIn || 0, 0, 10, 0.1) +
      q(`fadeOut`, `fade out (s)`, r.fadeOut || 0, 0, 10, 0.1) +
      `<div class="row"><button class="btn small" data-act="split">split at playhead</button><button class="btn small" data-act="dup">duplicate</button><button class="btn small" data-act="del">delete</button></div></div>`;
  }
  ((e.innerHTML = i), Rn(e, r));
  let a = E(`#sheet-t`);
  a &&
    (a.onclick = () => {
      (document.body.classList.toggle(`sheet-min`),
        (a.textContent = document.body.classList.contains(`sheet-min`) ? `show` : `hide`),
        window.dispatchEvent(new Event(`resize`)));
    });
}
function In(e) {
  let t = e.voice || {},
    n = t.engine !== `espeak`,
    r = w.vhave || new Set(),
    i =
      `<textarea id="o-text" data-tk="text" placeholder="what the assistant says">` +
      A(e.text || ``) +
      `</textarea>` +
      J(
        `who`,
        `assistant`,
        e.who || `dean`,
        Object.keys(I).map((e) => [e, I[e].name]),
      ) +
      `<div class="row"><label>voice</label><button class="btn small" data-tkv="piper" aria-pressed="` +
      n +
      `">natural</button><button class="btn small" data-tkv="espeak" aria-pressed="` +
      !n +
      `">GG–L, robotic</button></div>`;
  if (n) {
    let e = [...new Set(ie.map((e) => e[2]))];
    i +=
      `<div class="row"><label>who speaks</label><select data-tk="voice.voice">` +
      e
        .map(
          (e) =>
            `<optgroup label="` +
            A(e) +
            `">` +
            ie
              .filter((t) => t[2] === e)
              .map(
                (e) =>
                  `<option value="` +
                  e[0] +
                  `"` +
                  (e[0] === t.voice ? ` selected` : ``) +
                  `>` +
                  A(e[1] + `, ` + e[3] + (r.has(e[0]) ? `` : `, ` + e[4] + ` MB to download`)) +
                  `</option>`,
              )
              .join(``) +
            `</optgroup>`,
        )
        .join(``) +
      `</select></div><div class="row"><label>speed</label><input type="range" data-tk="voice.speed" min="0.5" max="1.6" step="0.05" value="` +
      (t.speed || 1) +
      `"><input type="number" data-tk="voice.speed" min="0.5" max="1.6" step="0.05" value="` +
      (t.speed || 1) +
      `"></div><div class="row"><label>pitch</label><input type="range" data-tk="voice.pitch" min="-8" max="8" step="1" value="` +
      (t.pitch || 0) +
      `"><input type="number" data-tk="voice.pitch" min="-8" max="8" step="1" value="` +
      (t.pitch || 0) +
      `"></div>`;
  } else
    i +=
      `<div class="row"><label>language</label><select data-tk="voice.lang">` +
      ae.map((e) => `<option value="` + e[0] + `"` + (e[0] === (t.lang || `en`) ? ` selected` : ``) + `>` + A(e[1]) + `</option>`).join(``) +
      `</select></div><div class="row"><label>voice</label><select data-tk="voice.variant">` +
      ne.map((e) => `<option value="` + e[0] + `"` + (e[0] === (t.variant || ``) ? ` selected` : ``) + `>` + A(e[1]) + `</option>`).join(``) +
      `</select></div><div class="row"><label>pitch</label><input type="range" data-tk="voice.pitch" min="0" max="99" step="1" value="` +
      (t.pitch == null ? 50 : t.pitch) +
      `"><input type="number" data-tk="voice.pitch" min="0" max="99" step="1" value="` +
      (t.pitch == null ? 50 : t.pitch) +
      `"></div><div class="row"><label>speed</label><input type="range" data-tk="voice.speed" min="80" max="320" step="5" value="` +
      (t.speed || 150) +
      `"><input type="number" data-tk="voice.speed" min="80" max="320" step="5" value="` +
      (t.speed || 150) +
      `"></div>`;
  let a = e.vkey === it(e) && e.media && w.media.get(e.media);
  return (
    (i +=
      `<div class="row"><button class="btn small p" data-act="talkgo">` +
      (a ? `make it again` : `make the voice`) +
      `</button><button class="btn small" data-act="talkplay">listen</button></div><p class="hint" id="tk-st">` +
      A(rt.get(e.id) || st(e)) +
      `</p>`),
    (i +=
      `<h3 style="margin-top:12px">bubble</h3>` +
      J(`side`, `bubble`, e.side || `left`, [
        [`left`, `on the left`],
        [`right`, `on the right`],
      ]) +
      J(`theme`, `colours`, e.theme || `light`, [
        [`light`, `white, as on the site`],
        [`dark`, `black`],
        [`blue`, `blue`],
      ]) +
      q(`bs`, `text size`, +(e.bs || 2).toFixed(2), 0.4, 10, 0.05) +
      q(`bw`, `width`, e.bw || 240, 100, 640, 10) +
      q(`k`, `character`, +(e.k || 6).toFixed(2), 1, 40, 0.25) +
      q(`hold`, `stays (s)`, e.hold == null ? 1.2 : e.hold, 0, 30, 0.1) +
      q(`vol`, `volume`, e.vol == null ? 1 : e.vol, 0, 1, 0.05) +
      `<div class="row">` +
      Y(`flipX`, `mirror`, e.flipX) +
      `</div>`),
    i
  );
}
function Ln(e, t) {
  if (!t || t.type !== `talk`) return;
  let n = 0,
    r = (e) => {
      (clearTimeout(n), (n = setTimeout(() => lt(t), e)));
    };
  (D(`[data-tk]`, e).forEach((n) => {
    let i = n.dataset.tk,
      a = n.type === `range` || n.type === `number`;
    (n.addEventListener(n.tagName === `SELECT` ? `change` : `input`, () => {
      let o = a ? +n.value : n.value;
      (D(`[data-tk="` + i + `"]`, e).forEach((e) => {
        e !== n && (e.value = n.value);
      }),
        n.dataset.armed || (H(), (n.dataset.armed = `1`)),
        Mn(t, i, o),
        U(),
        fn(),
        dn(),
        i === `text` ? (at(t, `the voice follows when you stop typing`), r(1400)) : r(n.tagName === `SELECT` ? 50 : 700));
    }),
      n.addEventListener(`change`, () => {
        (delete n.dataset.armed, i === `text` && r(30));
      }));
  }),
    D(`[data-tkv]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let n = e.dataset.tkv,
            r = t.voice || {};
          if ((r.engine === `espeak`) != (n === `espeak`)) {
            if ((H(), n === `espeak`)) {
              let e = ie.find((e) => e[0] === r.voice);
              t.voice = {
                engine: `espeak`,
                lang: (e && { it: `it`, en: e[0].startsWith(`en_GB`) ? `en` : `en-us`, fr: `fr`, de: `de`, es: `es`, pt: `pt` }[e[0].slice(0, 2)]) || `en`,
                variant: e && e[3].startsWith(`woman`) ? `f2` : `m3`,
                pitch: 50,
                speed: 150,
              };
            } else {
              let e = (r.lang || `en`).slice(0, 2);
              t.voice = { engine: `piper`, voice: (ie.find((t) => t[0].startsWith(e)) || ie[3])[0], speed: 1, pitch: 0 };
            }
            (U(), Z(), lt(t));
          }
        }),
    ),
    w.vhaveAsked ||
      ((w.vhaveAsked = !0),
      et.cached(ie.map((e) => e[0])).then((e) => {
        ((w.vhave = new Set(e)), ot(t));
      })));
}
function Rn(e, t) {
  Ln(e, t);
  let n = () => t || w.doc,
    r = !0;
  ((e.onfocusin = () => (r = !0)), (e.onpointerdown = () => (r = !0)));
  let i = (e, t, i) => {
    let a = n();
    if (((r &&= (H(), !1)), e === `w` && (a.type === `image` || a.type === `jlt`))) {
      let e = a.h / a.w;
      ((a.w = t), (a.h = Math.round(t * e)));
    } else if (a.type === `talk` && e === `who`) {
      let e = I[a.who] || I.dean,
        n = I[t] || I.dean,
        r = ((a.k || 6) * n.site) / e.site;
      ((a.x = Math.round(a.x + e.fw * a.k - n.fw * r)), (a.y = Math.round(a.y + e.fh * a.k - n.fh * r)), (a.k = +r.toFixed(3)), (a.who = t));
    } else Mn(a, e, t);
    (a.type === `talk` && e === `hold` && (a.end = a.start + (a.dur || 0) + t),
      a.type === `talk` && e === `start` && (a.end = t + (a.dur || 0) + (a.hold == null ? 1.2 : a.hold)),
      e === `text` && (a.name = `text`),
      e === `font` && C.ensureFont(t).then(() => z(!0)),
      U(),
      z(!0),
      dn(),
      i && Z());
  };
  (D(`[data-k]`, e).forEach((t) => {
    let n = t.dataset.k,
      r = t.dataset.n === `1` || t.type === `range` || t.type === `number`,
      a = t.tagName === `SELECT` ? `change` : `input`;
    t.addEventListener(a, () => {
      let a = r ? +t.value : t.value;
      (D(`[data-k="` + n + `"]`, e).forEach((e) => {
        e !== t && e.type !== `color` && (e.value = t.value);
      }),
        i(n, a, t.tagName === `SELECT` || /^fx\.(grad|warp|outline|depth|shadow)/.test(n) || /^(bgk|bgMedia)$/.test(n)));
    });
  }),
    D(`[data-tog]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let t = n(),
            r = e.dataset.tog;
          (H(), r === `bold` ? (t.weight = t.weight >= 700 ? 400 : 700) : r === `mute` ? (t.mute = !t.mute) : Mn(t, r, !jn(t, r)), U(), W());
        }),
    ),
    D(`[data-align]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let t = n();
          (H(), (t.align = e.dataset.align), t.align === `justify` && !t.w && (t.w = Math.round(kt(t).w)), U(), W());
        }),
    ),
    D(`[data-place]`, e).forEach((e) => (e.onclick = () => Fn(t, e.dataset.place))),
    D(`[data-jfit]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let n = _t.get(t.src);
          (H(), Et(t, n && n.info, e.dataset.jfit), U(), W());
        }),
    ),
    D(`[data-act]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let n = e.dataset.act;
          if (n === `addclip`) G(`clip`);
          else if (n === `addtext`) hn();
          else if (n === `addimg`) G(`overlay`);
          else if (n === `addaudio`) G(`audio`);
          else if (n === `bgfile`) G(`bg`);
          else if (n === `bgfind`) ((w.find.put = `bg`), (w.find.kind = /gif|web|arena|clip/.test(w.find.kind) ? w.find.kind : `gif`), (w.modal = `find`), Q());
          else if (n === `addgif`) ((w.find.put = `overlay`), (w.find.kind = `gif`), (w.modal = `find`), Q());
          else if (n === `find`) ((w.modal = `find`), Q());
          else if (n === `lib`) ((w.modal = `lib`), Q());
          else if (n === `fxclear`) {
            let e = P();
            e && (H(), (e.fx = {}), U(), W());
          } else
            n === `split`
              ? mn(w.t)
              : n === `left`
                ? vn(-1)
                : n === `right`
                  ? vn(1)
                  : n === `dup`
                    ? _n()
                    : n === `del`
                      ? gn()
                      : n === `front`
                        ? yn(t, `front`)
                        : n === `back`
                          ? yn(t, `back`)
                          : n === `savestyle`
                            ? C.saveLib(`style`, { style: Pn(t), preview: t.text.slice(0, 12) })
                            : n === `styles`
                              ? ((w.modal = `lib`), (w.libTab = `style`), Q())
                              : n === `prune`
                                ? Bn()
                                : n === `talkgo`
                                  ? lt(t, !0)
                                  : n === `talkplay`
                                    ? (w.playing && V(), Gt(t.start), Ut())
                                    : n === `jltpick`
                                      ? ((w.modal = `jlt`), (w.jltReplace = t.id), Q())
                                      : n === `jltopen`
                                        ? window.open(oe + `jlt.html?id=` + encodeURIComponent(t.src), `_blank`)
                                        : n === `jltreload`
                                          ? Ct(t)
                                          : n === `addtalk`
                                            ? gt()
                                            : n === `addjlt`
                                              ? ((w.modal = `jlt`), Q())
                                              : n === `addsfx`
                                                ? pn(`addsfx`)
                                                : n === `score`
                                                  ? zn()
                                                  : n === `caps`
                                                    ? ((w.modal = `caps`), Q())
                                                    : n === `capsrm` && sr();
        }),
    ));
}
async function zn() {
  C.toast(`making a GG–L piece…`);
  try {
    let e = `w-` + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      t = w.meta || {},
      { data: n } = await T.auth.getUser(),
      { data: r } = await T.from(`members`)
        .select(`person`)
        .eq(`email`, (n && n.user && n.user.email) || ``)
        .maybeSingle(),
      i = await T.from(`boards`).upsert({
        id: e,
        data: {
          name: (t.name || `x-n cut`) + ` · score`,
          tool: `ggl`,
          owner: (r && r.person) || ``,
          with: [],
          visibleTo: [],
          notes: ``,
          project: ``,
          branch: ``,
          folder: t.folder || ``,
        },
      });
    if (i.error) throw i.error;
    let a = Math.max(1, Math.ceil(N() / ((60 / 92 / 4) * 16))),
      o = await T.from(`xn_content`).upsert({
        id: e,
        data: {
          v: 1,
          mode: `ggl`,
          bpm: 92,
          bars: a,
          swing: 0.12,
          speed: 1,
          loop: { on: !1, a: 0, b: a },
          master: 0.8,
          fx: { size: 2.4, damp: 0.5, rev: 1, dsteps: 3, fb: 0.35, dly: 1 },
          tracks: [],
          video: { kind: `xn`, id: C.BID, name: t.name || ``, fit: !1 },
        },
      });
    if (o.error) throw o.error;
    window.open(oe + `ggl.html?id=` + encodeURIComponent(e), `_blank`);
  } catch (e) {
    C.toast(`could not make it: ` + (e.message || e));
  }
}
async function Bn() {
  let e = w.doc,
    t = new Set([...e.clips, ...e.overlays, ...e.audio].map((e) => e.media)),
    n = Object.keys(e.media).filter((e) => !t.has(e));
  if (!n.length) return;
  let r = n.map((t) => e.media[t].path),
    { error: i } = await T.storage.from(le).remove(r);
  i
    ? C.toast(`could not remove: ` + i.message)
    : (n.forEach((t) => {
        (delete e.media[t], w.media.delete(t));
      }),
      (w.hist = []),
      (w.fut = []),
      U(),
      Z(),
      C.toast(`removed ` + n.length + ` unused file` + (n.length > 1 ? `s` : ``)));
}
function Q() {
  let e = E(`#vmodal`);
  if (!e) return;
  if (!w.modal) {
    e.innerHTML = ``;
    return;
  }
  let t = `<div class="modal" id="vm-bg"><div class="box">`;
  if (w.modal === `caps`)
    t +=
      `<h2><span>auto captions</span><button class="btn small" id="vm-x">close</button></h2><div class="row"><label>language</label><select id="cap-lang">` +
      Xn.map((e) => `<option value="` + e[0] + `"` + (e[0] === (w.capLang || ``) ? ` selected` : ``) + `>` + e[1] + `</option>`).join(``) +
      `</select></div><div class="row"><label>ears</label><select id="cap-model">` +
      Yn.map((e) => `<option value="` + e[0] + `"` + (e[0] === (w.capModel || `base`) ? ` selected` : ``) + `>` + e[1] + `</option>`).join(``) +
      `</select></div>` +
      (w.doc.overlays.some((e) => e.type === `talk`)
        ? `<div class="row"><label>assistants</label><button class="btn small" id="cap-talk" aria-pressed="` +
          (w.capTalk !== !1) +
          `">their lines as written, exact</button></div>`
        : ``) +
      `<div class="row" style="margin-top:10px"><button class="btn p" id="cap-go">listen and write the captions</button>` +
      (nr() ? `<button class="btn small" id="cap-rm">remove the ` + nr() + ` captions</button>` : ``) +
      `</div><p class="hint" style="margin-top:12px">the piece is listened to here, in the browser, by whisper: the clips with sound, the music, the sound effects. the model is downloaded once and then stays in this browser. the captions come as text layers at the bottom: correct the words, move them, give them another look. the assistants that talk already know their lines, so theirs are exact.</p>`;
  else if (w.modal === `jlt`)
    ((t += `<h2><span>a title from JL–t</span><button class="btn small" id="vm-x">close</button></h2>`),
      w.jltList
        ? w.jltList.length
          ? (t +=
              `<div class="grid">` +
              w.jltList
                .map(
                  (e) =>
                    `<div class="it" data-jsrc="` +
                    A(e.id) +
                    `">` +
                    (e.thumb ? `<img src="` + A(e.thumb) + `" alt="">` : `<div style="aspect-ratio:4/3;background:#000"></div>`) +
                    `<span>` +
                    A(e.name || `untitled`) +
                    `</span></div>`,
                )
                .join(``) +
              `</div>`)
          : (t += `<p class="hint">no JL–t titles yet.</p>`)
        : ((t += `<p class="hint">loading the titles…</p>`), qn()),
      (t += `<p class="hint" style="margin-top:12px">the title goes on top of the video at the playhead and lasts as long as the piece in JL–t; black becomes transparent. <a href="/#tools" target="_blank">open tools</a> to make a new one.</p>`));
  else if (w.modal === `find`) {
    let e = w.find,
      n = e.kind === `dividers` || e.kind === `drawings`;
    if (
      ((t +=
        `<h2><span>find</span><button class="btn small" id="vm-x">close</button></h2><div class="tabs">` +
        [
          [`gif`, `gifs (gifcities)`],
          [`web`, `web images`],
          [`arena`, `are.na`],
          [`clip`, `clipart`],
          [`sound`, `sound effects (myinstants)`],
          [`dividers`, `ascii dividers`],
          [`drawings`, `ascii drawings`],
        ]
          .map((t) => `<button data-fk="` + t[0] + `" aria-pressed="` + (e.kind === t[0]) + `">` + t[1] + `</button>`)
          .join(``) +
        `</div><form id="vm-form" class="search"><input type="search" id="vm-q" value="` +
        A(e.q) +
        `" placeholder="search" autocomplete="off"><button class="btn p">search</button></form>`),
      n)
    ) {
      let n = C.S.lib.filter((t) => t.kind === `ascii` && t.sub === e.kind).map((e) => ({ name: e.name, tags: e.tags || ``, text: e.text, shared: !0 }));
      ((e.ascii = C.searchAscii(e.kind, e.q, n)),
        (t +=
          `<div class="asc">` +
          e.ascii.map((e, t) => `<div class="it" data-ai="` + t + `"><pre>` + A(e.text) + `</pre><span>` + A(e.name) + `</span></div>`).join(``) +
          `</div>`));
    } else if (e.kind === `sound`)
      t +=
        (e.busy ? `<p class="hint">searching…</p>` : ``) +
        `<div class="sfx">` +
        e.results
          .map(
            (e, t) =>
              `<div class="sfx-r"><button class="btn small" data-sp="` +
              t +
              `" aria-label="listen">` +
              (w.sfxPlaying === t ? `stop` : w.sfxLoading === t ? `wait…` : `listen`) +
              `</button><span>` +
              A(e.title || `sound`) +
              `</span><button class="btn small p" data-sa="` +
              t +
              `">add</button></div>`,
          )
          .join(``) +
        `</div>` +
        (e.results.length && e.more ? `<div class="row" style="margin-top:8px"><button class="btn small" id="vm-more">more</button></div>` : ``) +
        `<p class="hint" style="margin-top:12px">sounds from myinstants.com, uploaded by its users. what you add goes on the music lane at the playhead.</p>`;
    else {
      let n = e.put || `overlay`;
      t +=
        `<div class="row" style="margin:6px 0 2px"><label>put it</label>` +
        [
          [`overlay`, `on top, at the playhead`],
          [`clip`, `as a clip`],
          [`bg`, `as the background`],
        ]
          .map((e) => `<button class="btn small" data-put="` + e[0] + `" aria-pressed="` + (n === e[0]) + `">` + e[1] + `</button>`)
          .join(``) +
        `</div>` +
        (e.busy ? `<p class="hint">searching…</p>` : ``) +
        `<div class="grid">` +
        e.results
          .map(
            (e, t) =>
              `<div class="it" data-ri="` + t + `"><img loading="lazy" src="` + A(e.url) + `" alt="">` + (e.title ? `<span>` + A(e.title) + `</span>` : ``) + `</div>`,
          )
          .join(``) +
        `</div>` +
        (e.results.length && e.more ? `<div class="row" style="margin-top:8px"><button class="btn small" id="vm-more">more</button></div>` : ``);
    }
    e.kind !== `sound` &&
      !n &&
      (t +=
        `<p class="hint" style="margin-top:12px">` +
        (e.kind === `gif`
          ? `gifs from the geocities of the nineties (gifcities, internet archive). `
          : e.kind === `web`
            ? `openly licensed pictures from openverse (flickr, museums, archives) and wikimedia commons; the licence is under each one. paste the address of a picture here to bring it in. `
            : e.kind === `arena`
              ? `image blocks from are.na: paste the address of a public channel (are.na/user/channel), or type words. `
              : ``) +
        `on top: at the playhead, for 3 seconds (a gif for its own length); drag its ends in the timeline. a picture dragged from another tab onto the video, or pasted, comes in the same way.</p>`);
  } else {
    let e = w.libTab || `sticker`,
      n = C.S.lib.filter((t) => t.kind === e);
    ((t +=
      `<h2><span>library</span><button class="btn small" id="vm-x">close</button></h2><div class="tabs"><button data-lt="sticker" aria-pressed="` +
      (e === `sticker`) +
      `">stickers</button><button data-lt="style" aria-pressed="` +
      (e === `style`) +
      `">text styles</button></div>` +
      (n.length ? `` : `<p class="hint">nothing here yet.</p>`) +
      `<div class="grid">` +
      n
        .map(
          (e) =>
            `<div class="it" data-li="` +
            e.id +
            `">` +
            (e.kind === `sticker`
              ? `<img src="` + e.dataURL + `" alt="">`
              : `<div style="font:` +
                (e.style.italic ? `italic ` : ``) +
                (e.style.weight || 400) +
                ` 22px &quot;` +
                A(e.style.font) +
                `&quot;;color:` +
                A(e.style.color) +
                `;text-align:center">` +
                A(e.preview || `Aa`) +
                `</div>`) +
            `<span>` +
            A(e.name) +
            `</span></div>`,
        )
        .join(``) +
      `</div>`),
      n.filter((e) => e.kind === `style`).forEach((e) => C.ensureFont(e.style.font)));
  }
  ((t += `</div></div>`), (e.innerHTML = t));
  let n = () => {
    ((w.modal = null), Wn(), Q());
  };
  if (((E(`#vm-x`, e).onclick = n), w.modal === `jlt`))
    D(`[data-jsrc]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let t = w.jltList.find((t) => t.id === e.dataset.jsrc);
          (n(), Dt(e.dataset.jsrc, t && t.name));
        }),
    );
  else if (w.modal === `caps`) {
    ((E(`#cap-lang`, e).onchange = (e) => (w.capLang = e.target.value)), (E(`#cap-model`, e).onchange = (e) => (w.capModel = e.target.value)));
    let t = E(`#cap-talk`, e);
    (t &&
      (t.onclick = () => {
        ((w.capTalk = w.capTalk === !1), Q());
      }),
      (E(`#cap-go`, e).onclick = () => cr()));
    let r = E(`#cap-rm`, e);
    r &&
      (r.onclick = () => {
        (sr(), n());
      });
  } else {
    if (w.modal === `find` && w.find.kind === `sound`) {
      let t = w.find;
      (D(`[data-sp]`, e).forEach(
        (e) =>
          (e.onclick = () => {
            let t = +e.dataset.sp;
            w.sfxPlaying === t || w.sfxLoading === t ? (Wn(), Q()) : Gn(t);
          }),
      ),
        D(`[data-sa]`, e).forEach(
          (e) =>
            (e.onclick = async () => {
              let r = t.results[+e.dataset.sa];
              ((e.disabled = !0), (e.textContent = `adding…`));
              try {
                let e = await Kn(r.url),
                  t = w.sfxAt == null ? w.t : w.sfxAt;
                ((w.sfxAt = null),
                  n(),
                  await Le(new File([e], (r.title || `sound`).replace(/[\\/:*?"<>|]+/g, ` `).slice(0, 50) + `.mp3`, { type: e.type || `audio/mpeg` }), `audio`, t));
              } catch (t) {
                (C.toast(t.message), (e.disabled = !1), (e.textContent = `add`));
              }
            }),
        ));
      let r = E(`#vm-more`, e);
      r && (r.onclick = () => Vn(!0));
    }
    {
      let t = E(`#vm-bg`, e),
        r = !1;
      ((t.onpointerdown = (e) => {
        r = e.target === t;
      }),
        (t.onclick = (e) => {
          (e.target === t && r && n(), (r = !1));
        }));
    }
    if (w.modal === `find`) {
      let t = w.find;
      (D(`[data-fk]`, e).forEach(
        (e) =>
          (e.onclick = () => {
            ((t.kind = e.dataset.fk), (t.results = []), Q(), t.q && !/dividers|drawings/.test(t.kind) && Vn());
          }),
      ),
        (E(`#vm-form`, e).onsubmit = (n) => {
          (n.preventDefault(), (t.q = E(`#vm-q`, e).value), /dividers|drawings/.test(t.kind) ? Q() : Vn());
        }));
      let r = E(`#vm-q`, e);
      (setTimeout(() => r.focus(), 20),
        /dividers|drawings/.test(t.kind) &&
          (r.oninput = () => {
            ((t.q = r.value),
              clearTimeout(r.t),
              (r.t = setTimeout(() => {
                Q();
                let e = E(`#vm-q`);
                (e.focus(), e.setSelectionRange(e.value.length, e.value.length));
              }, 160)));
          }),
        D(`[data-ai]`, e).forEach(
          (e) =>
            (e.onclick = () => {
              let r = t.ascii[+e.dataset.ai],
                i = r.text.split(`
`),
                a = Math.max(...i.map((e) => [...e].length), 1);
              (hn(w.t, r.text, { font: `IBM Plex Mono`, size: Math.max(10, Math.min(120, Math.floor((w.doc.W * 0.85) / (a * 0.6)))), lh: 1.15, name: r.name }), n());
            }),
        ),
        D(`[data-put]`, e).forEach(
          (e) =>
            (e.onclick = () => {
              ((t.put = e.dataset.put), Q());
            }),
        ));
      let i = E(`#vm-more`, e);
      (i && t.kind !== `sound` && (i.onclick = () => Vn(!0)),
        D(`[data-ri]`, e).forEach(
          (e) =>
            (e.onclick = async () => {
              let r = t.results[+e.dataset.ri];
              try {
                C.toast(`adding…`);
                let e = await C.proxied(r.full && t.put === `bg` ? r.full : r.url);
                (n(), await Re(e, (r.title || r.src || `gif`).slice(0, 40), t.put === `clip` ? `clip` : t.put === `bg` ? `bg` : `overlay`));
              } catch (e) {
                C.toast(e.message);
              }
            }),
        ));
    } else
      (D(`[data-lt]`, e).forEach(
        (e) =>
          (e.onclick = () => {
            ((w.libTab = e.dataset.lt), Q());
          }),
      ),
        D(`[data-li]`, e).forEach(
          (e) =>
            (e.onclick = async () => {
              let t = C.S.lib.find((t) => t.id === e.dataset.li);
              if (t) {
                if (t.kind === `sticker`) {
                  let e = await (await fetch(t.dataURL)).blob();
                  (n(), await Re(e, t.name, `overlay`));
                  let r = P();
                  r && ((r.pixelated = !1), z(!0));
                } else {
                  let e = P();
                  if (!e || e.type !== `text`) {
                    C.toast(`select a text first`);
                    return;
                  }
                  (H(), Object.assign(e, JSON.parse(JSON.stringify(t.style))), await C.ensureFont(e.font), U(), n(), W());
                }
              }
            }),
        ));
  }
}
async function Vn(e) {
  let t = w.find;
  if (t.q.trim()) {
    ((t.busy = !0), e ? (t.page = (t.page || 0) + 1) : ((t.results = []), (t.page = 0), Wn()), Q());
    try {
      if (/^https?:\/\/\S+$/i.test(t.q.trim()) && !(t.kind === `arena` && /are\.na\/[^/]+\/[^/]+/.test(t.q))) {
        try {
          C.toast(`fetching the picture…`);
          let e = await C.proxied(t.q.trim());
          if (!/^image\//.test(e.type)) throw Error(`that address is not a picture`);
          ((t.busy = !1), (w.modal = null), Q(), await Re(e, `from the web`, t.put === `clip` ? `clip` : t.put === `bg` ? `bg` : `overlay`));
        } catch (e) {
          (C.toast(e.message || `could not fetch it`), (t.busy = !1), Q());
        }
        return;
      }
      let { data: n, error: r } = await T.functions.invoke(`xfind`, {
        body: {
          q: t.q,
          kind: t.kind === `clip` ? `clipart` : t.kind === `sound` ? `sound` : t.kind === `web` ? `web` : t.kind === `arena` ? `arena` : `gif`,
          page: t.page || 0,
        },
      });
      if (r) throw r;
      let i = (n && n.results) || [];
      ((t.results = e ? t.results.concat(i) : i), (t.more = !!(n && n.more)), n && n.error && !i.length && C.toast(n.error));
    } catch (e) {
      C.toast(`search failed: ` + (e.message || e));
    }
    ((t.busy = !1), Q());
  }
}
var Hn = null,
  Un = new Map();
function Wn() {
  if (Hn) {
    try {
      ((Hn.onended = null), Hn.stop());
    } catch {}
    Hn = null;
  }
  w && ((w.sfxPlaying = null), (w.sfxLoading = null));
}
async function Gn(e) {
  Wn();
  let t = w.find.results[e];
  if (t) {
    ((w.sfxLoading = e), Q());
    try {
      let n = fr();
      if (!n) throw Error(`no sound output`);
      let r = Un.get(t.url);
      if ((r || ((r = await n.decodeAudioData(await (await Kn(t.url)).arrayBuffer())), Un.size > 24 && Un.clear(), Un.set(t.url, r)), w.sfxLoading !== e)) return;
      let i = n.createBufferSource();
      ((i.buffer = r),
        i.connect(n.destination),
        (i.onended = () => {
          Hn === i && ((Hn = null), (w.sfxPlaying = null), w.modal === `find` && Q());
        }),
        i.start(),
        (Hn = i),
        (w.sfxPlaying = e),
        (w.sfxLoading = null),
        w.modal === `find` && Q());
    } catch (e) {
      ((w.sfxLoading = null), C.toast(`this sound does not play (` + (e.message || e) + `)`), w.modal === `find` && Q());
    }
  }
}
async function Kn(e) {
  let { data: t } = await T.auth.getSession(),
    n = t && t.session ? t.session.access_token : C.CFG.key,
    r = await fetch(C.CFG.url + `/functions/v1/xfind?snd=` + encodeURIComponent(e), { headers: { Authorization: `Bearer ` + n, apikey: C.CFG.key } });
  if (!r.ok) {
    let e = ``;
    try {
      e = (await r.json()).error || ``;
    } catch {}
    throw Error(`could not get the sound` + (e ? ` (` + e + `)` : ``));
  }
  return r.blob();
}
async function qn() {
  if (!w.jltLoading) {
    w.jltLoading = !0;
    try {
      let { data: e } = await T.from(`boards`).select(`id,data,updated_at`).in(`data->>tool`, [`jlt`, `titulus`]).order(`updated_at`, { ascending: !1 }).limit(80),
        t = (e || []).map((e) => ({ id: e.id, name: (e.data && e.data.name) || `` })),
        n = t.map((e) => e.id),
        r = {};
      if (n.length) {
        let { data: e } = await T.from(`xn_thumbs`).select(`id,data`).in(`id`, n);
        (e || []).forEach((e) => (r[e.id] = e.data && e.data.thumbs && e.data.thumbs[0]));
      }
      (t.forEach((e) => (e.thumb = r[e.id] || ``)), (w.jltList = t));
    } catch (e) {
      ((w.jltList = []), C.toast(`could not list the titles: ` + (e.message || e)));
    }
    ((w.jltLoading = !1), w.modal === `jlt` && Q());
  }
}
function Jn() {
  let e = E(`#cap`);
  if (!w.cap) {
    e && e.remove();
    return;
  }
  e || ((e = document.createElement(`div`)), (e.id = `cap`), (e.className = `cap`), document.body.appendChild(e));
  let t = w.doc.caption || ``;
  ((e.innerHTML =
    `<div class="cap-h"><span>caption</span><span><button class="btn small" id="cap-copy">copy</button><button class="btn small" id="cap-x">close</button></span></div><textarea id="cap-t" placeholder="caption">` +
    A(t) +
    `</textarea><div class="hint" id="cap-n">` +
    t.length +
    ` / 2200</div>`),
    (E(`#cap-x`, e).onclick = () => {
      ((w.cap = !1), Jn(), en());
    }),
    (E(`#cap-copy`, e).onclick = async () => {
      try {
        (await navigator.clipboard.writeText(E(`#cap-t`).value), C.toast(`caption copied`));
      } catch {
        E(`#cap-t`).select();
      }
    }),
    (E(`#cap-t`, e).oninput = (e) => {
      ((w.doc.caption = e.target.value), (E(`#cap-n`).textContent = e.target.value.length + ` / 2200`), U());
    }));
}
var Yn = [
    [`tiny`, `quick (40 MB)`],
    [`base`, `good (60 MB)`],
    [`small`, `best (190 MB, slow)`],
  ],
  Xn = [
    [``, `any language`],
    [`italian`, `italiano`],
    [`english`, `english`],
    [`french`, `français`],
    [`german`, `deutsch`],
    [`spanish`, `español`],
    [`portuguese`, `português`],
  ],
  Zn = null,
  Qn = 0,
  $n = new Map();
function er() {
  return (
    Zn ||
      ((Zn = new Worker(oe + `ggl/caption-worker.js`, { type: `module` })),
      (Zn.onmessage = (e) => {
        let t = e.data,
          n = $n.get(t.id);
        n && (t.progress ? n.onp && n.onp(t) : ($n.delete(t.id), t.ok ? n.res(t) : n.rej(Error(t.error || `the captions failed`))));
      }),
      (Zn.onerror = (e) => {
        for (let t of $n.values()) t.rej(Error(`the captions could not start: ` + (e.message || `the worker failed`)));
        ($n.clear(), (Zn = null));
      })),
    Zn
  );
}
var tr = (e, t, n) =>
    new Promise((r, i) => {
      let a = ++Qn;
      ($n.set(a, { res: r, rej: i, onp: t }), er().postMessage(Object.assign({ id: a }, e), n || []));
    }),
  nr = () => w.doc.overlays.filter((e) => e.cap).length;
function rr(e, t, n) {
  let r = w.doc,
    i = Math.round(r.W / 24);
  return {
    id: C.rid(`o`),
    type: `text`,
    cap: !0,
    name: `caption`,
    start: t,
    end: n,
    x: Math.round(r.W * 0.07),
    y: Math.round(r.H * 0.8),
    w: Math.round(r.W * 0.86),
    text: e,
    font: `Inter Tight`,
    size: i,
    weight: 600,
    italic: !1,
    color: `#ffffff`,
    align: `center`,
    lh: 1.12,
    letter: 0,
    upper: !1,
    opacity: 1,
    fx: { outline: Math.max(2, Math.round(r.W / 200)), ocolor: `#000000` },
    anim: ``,
  };
}
function ir(e, t, n, r = 64) {
  if (((e = e.replace(/\s+/g, ` `).trim()), !e)) return [];
  if (e.length <= r) return [[e, t, n]];
  let i = -1;
  for (let t of [/[.!?;:](?=\s)/g, /,(?=\s)/g, /\s/g]) {
    let n;
    for (; (n = t.exec(e));) {
      let e = n.index + n[0].length;
      e >= r * 0.4 && e <= r && (i = e);
    }
    if (i > 0) break;
  }
  i <= 0 && (i = r);
  let a = e.slice(0, i).trim(),
    o = e.slice(i).trim(),
    s = a.length / e.length,
    c = t + (n - t) * s;
  return [[a, t, c], ...ir(o, c, n, r)];
}
function ar(e) {
  C.ensureFont(`Inter Tight`).then(() => {
    let t = w.doc;
    for (let n of e) {
      let e = kt(n);
      n.y = Math.round(t.H * 0.9 - e.h);
    }
    (z(!0), K());
  });
}
function or(e, t) {
  let n = w.doc,
    r = N(),
    i = [];
  if ((H(), (n.overlays = n.overlays.filter((e) => !e.cap)), t))
    for (let e of n.overlays) {
      if (e.type !== `talk` || !(e.text || ``).trim()) continue;
      let t = e.start + (e.dur || Math.max(1.5, (e.text || ``).length * 0.06)) + 0.3;
      for (let [n, a, o] of ir(e.text, e.start, Math.min(t, r))) i.push(rr(n, a, o));
    }
  let a = e.slice().sort((e, t) => e.start - t.start);
  (a.forEach((e, t) => {
    let n = Math.max(0, e.start || 0),
      o = a[t + 1],
      s = Math.min(r, e.end == null ? (o ? o.start : n + 2.5) : e.end);
    if (!(s - n < 0.15)) for (let [t, r, a] of ir(e.text, n, s)) i.push(rr(t, r, a));
  }),
    i.sort((e, t) => e.start - t.start));
  for (let e = 0; e < i.length - 1; e++) i[e].end > i[e + 1].start && (i[e].end = i[e + 1].start);
  return (n.overlays.push(...i), (w.sel = i.length ? { k: `ov`, id: i[0].id } : w.sel), U(), W(), ar(i), i.length);
}
function sr() {
  nr() && (H(), (w.doc.overlays = w.doc.overlays.filter((e) => !e.cap)), (w.sel = null), U(), W());
}
async function cr() {
  let e = w.capLang || ``,
    t = w.capModel || `base`,
    n = w.capTalk !== !1;
  ((w.modal = null), Q(), w.playing && V());
  let r = N(),
    i = !1;
  try {
    $(`preparing the sound…`, 0.02, () => (i = !0));
    let a = w.doc.overlays.some((e) => e.type === `talk`);
    a && n && (await Promise.all(w.doc.overlays.filter((e) => e.type === `talk`).map((e) => lt(e))));
    let o = await yr(r, 16e3, { mono: !0, noTalk: n }),
      s = [];
    if (o) {
      let n = o.getChannelData(0).slice(0),
        a = 0;
      for (let e = 0; e < n.length; e += 25) a = Math.max(a, Math.abs(n[e]));
      a > 0.003 &&
        ($(`loading the ears… (the first time the model is downloaded)`, 0.05, () => (i = !0)),
        (s =
          (
            await tr(
              { audio: n, lang: e, model: t },
              (e) => {
                i ||
                  (e.status === `listening`
                    ? $(`listening… ` + k(r) + ` of sound`, 0.6)
                    : e.total &&
                      $(`downloading the model: ` + Math.round(e.loaded / 1048576) + ` of ` + Math.round(e.total / 1048576) + ` MB`, 0.05 + (0.5 * e.loaded) / e.total));
              },
              [n.buffer],
            )
          ).chunks || []));
    }
    if (($(null), i)) return;
    let c = or(s, n && a);
    C.toast(
      c
        ? c + ` caption` + (c === 1 ? `` : `s`) + ` on the video, as text layers: fix the words, move them, dress them`
        : `nothing was heard: no speech in the sound, or too quiet`,
    );
  } catch (e) {
    ($(null), C.toast(`captions: ` + (e.message || e)));
  }
}
var lr = () =>
  String((w.meta && w.meta.name) || `x-nihil`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, `-`)
    .replace(/^-|-$/g, ``) || `x-nihil`;
async function ur(e, t) {
  if (!window.showSaveFilePicker) return null;
  let n = e.split(`.`).pop();
  try {
    return await window.showSaveFilePicker({ suggestedName: e, types: [{ description: n, accept: { [t]: [`.` + n] } }] });
  } catch (e) {
    if (e && e.name === `AbortError`) throw e;
    return null;
  }
}
// bestand asked for the file instagram will get (?render=<feed item>): the mp4 export goes next to the feed's files in storage and into the item. behind a click, because the sound needs one.
function feedRenderAsk(e) {
  let t = document.createElement(`div`);
  ((t.className = `modal`),
    (t.innerHTML = `<div class="box" style="width:min(360px,100%)"><h2>bestand</h2><div class="row"><button class="btn p" id="fr-go">render the video for bestand</button><button class="btn" id="fr-no">not now</button></div></div>`),
    document.body.appendChild(t),
    (E(`#fr-no`, t).onclick = () => t.remove()),
    (E(`#fr-go`, t).onclick = () => {
      (t.remove(), (w.toFeed = e), mr(`mp4`));
    }));
}
async function feedUpload(e, t) {
  let n = w.toFeed;
  w.toFeed = null;
  try {
    let { data: r } = await T.from(`xn_feed_items`).select(`id,data`).eq(`id`, n).maybeSingle();
    if (!r) throw new Error(`the post was not found`);
    let i = /\.mov$/i.test(t) ? `mov` : /\.webm$/i.test(t) ? `webm` : `mp4`;
    if (i === `webm`) throw new Error(`this browser makes webm only: use chrome or safari`);
    let a = `feed/` + r.data.feed + `/render/` + n + `/01.` + i,
      o = i === `mov` ? `video/quicktime` : `video/mp4`,
      { error: s } = await T.storage.from(`xnihil-media`).upload(a, e, { contentType: o, upsert: !0 });
    if (s) throw s;
    let { error: c } = await T.rpc(`patch_doc`, {
      tbl: `xn_feed_items`,
      doc_id: n,
      patch: { render: [{ path: a, kind: `video`, mime: o, w: w.doc.W, h: w.doc.H, dur: N() }], renderAt: new Date().toISOString(), renderOf: new Date().toISOString(), renderBy: (C.S && C.S.me) || `` },
    });
    if (c) throw c;
    C.toast(`rendered for bestand: the video`);
  } catch (e) {
    C.toast(`render: ` + (e.message || e));
  }
}
async function dr(e, t, n) {
  if (w.toFeed) return feedUpload(t, n);
  if (e)
    try {
      let n = await e.createWritable();
      (await n.write(t), await n.close(), C.toast(`saved as ` + e.name));
      return;
    } catch {
      C.toast(`could not write there, downloading instead`);
    }
  let r = URL.createObjectURL(t),
    i = document.createElement(`a`);
  ((i.href = r),
    (i.download = n),
    document.body.appendChild(i),
    i.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(r), i.remove());
    }, 2e3));
}
function $(e, t, n) {
  let r = E(`#vprog`);
  e == null
    ? r && r.remove()
    : (r ||
        ((r = document.createElement(`div`)),
        (r.id = `vprog`),
        (r.className = `modal`),
        (r.innerHTML = `<div class="box" style="width:min(420px,100%)"><h2><span id="vp-t"></span></h2><div class="prog"><i id="vp-b"></i></div><div class="row" style="margin-top:12px"><button class="btn" id="vp-x">stop</button></div></div>`),
        document.body.appendChild(r)),
      (E(`#vp-t`).textContent = e),
      (E(`#vp-b`).style.width = Math.round(O(t, 0, 1) * 100) + `%`),
      (E(`#vp-x`).onclick = n || null),
      (E(`#vp-x`).hidden = !n));
}
function fr() {
  try {
    ((!w.actx || w.actx.state === `closed`) && (w.actx = new (window.AudioContext || window.webkitAudioContext)()),
      w.actx.state !== `running` && w.actx.resume().catch(() => {}));
  } catch {
    w.actx = null;
  }
  return w.actx;
}
var pr = () => {
  w && (fr(), [`pointerup`, `touchend`, `keydown`].forEach((e) => window.removeEventListener(e, pr, !0)));
};
[`pointerup`, `touchend`, `keydown`].forEach((e) => window.addEventListener(e, pr, !0));
async function mr(e) {
  (w.playing && V(), e !== `png` && e !== `gif` && fr());
  let t = e,
    n = e === `mp4` ? `video/mp4` : e === `mov` ? `video/quicktime` : e === `gif` ? `image/gif` : `image/png`;
  w.movName = e === `mov`;
  let r = null;
  try {
    r = w.toFeed ? null : await ur(lr() + `.` + t, n);
  } catch {
    return;
  }
  try {
    let t = w.doc.overlays.filter((e) => e.type === `talk`),
      n = w.doc.overlays.filter((e) => e.type === `jlt`);
    if (
      ((t.length || n.length) &&
        ($(`getting the voices and titles ready…`, 0), await Promise.all([...t.map((e) => lt(e).then(() => $e(e.who).p)), ...n.map((e) => St(e))]), $(null)),
      e === `png`)
    ) {
      let e = j(w.doc.W, w.doc.H);
      (await Pt(e.getContext(`2d`, { willReadFrequently: !0 }), e.width, e.height, w.t, !0),
        await dr(r, await new Promise((t) => e.toBlob(t, `image/png`)), lr() + `.png`));
    } else e === `gif` ? await hr(r) : await xr(r);
  } catch (e) {
    ($(null), e && e.message !== `stopped` && C.toast(`export failed: ` + (e.message || e)));
  }
  ((w.exporting = !1), z(!0));
}
async function hr(e) {
  let t = w.doc,
    n = Math.min(N(), 15),
    r = Math.min(1, 480 / Math.max(t.W, t.H)),
    i = Math.round(t.W * r),
    a = Math.round(t.H * r),
    o = !1,
    s = [],
    c = Math.max(1, Math.ceil(n * 10));
  for (let e = 0; e < c; e++) {
    if (o) throw Error(`stopped`);
    let t = j(i, a);
    (await Pt(t.getContext(`2d`, { willReadFrequently: !0 }), i, a, e / 10, !0),
      s.push(t),
      e % 3 == 0 && ($(`making the gif… ` + (e + 1) + `/` + c, e / c, () => (o = !0)), await Oe(0)));
  }
  ($(`encoding…`, 1), await Oe(10));
  let l = m(s, 100);
  ($(null), await dr(e, l, lr() + `.gif`));
}
async function gr(e, t) {
  if (e.abuf !== void 0) return e.abuf;
  try {
    e.abuf = await t.decodeAudioData(await e.blob.arrayBuffer());
  } catch {
    e.abuf = null;
  }
  return e.abuf;
}
var _r = new Map();
function vr(e, t, n, r, i) {
  let a = [e.length, e.sampleRate, t.toFixed(3), n.toFixed(3), r].join(`|`);
  if (_r.has(a)) return _r.get(a);
  let o = e.sampleRate,
    s = e.numberOfChannels,
    c = Math.max(0, Math.floor(t * o)),
    l = Math.min(e.length, Math.ceil(n * o)),
    u = Math.max(1, l - c),
    d = [];
  for (let t = 0; t < s; t++) d.push(e.getChannelData(t).subarray(c, l));
  let f = Math.round(o * 0.046) & -2,
    p = f >> 1,
    m = p * r,
    h = Math.round(o * 0.012),
    g = Math.ceil(u / r) + f,
    _ = [],
    v = new Float32Array(g);
  for (let e = 0; e < s; e++) _.push(new Float32Array(g));
  let y = new Float32Array(Math.ceil(u / 8) + 1);
  for (let e = 0; e < y.length - 1; e++) {
    let t = 0;
    for (let n = 0; n < s; n++) t += d[n][e * 8] || 0;
    y[e] = t;
  }
  let ee = new Float32Array(f);
  for (let e = 0; e < f; e++) ee[e] = 0.5 - 0.5 * Math.cos((2 * Math.PI * e) / f);
  let te = Math.floor(f / 8 / 2),
    b = 0;
  for (let e = 0; ; e++) {
    let t = e * p;
    if (t >= g - f) break;
    let n = Math.round(e * m);
    if (n >= u) break;
    if (e > 0) {
      let e = Math.floor((b + p) / 8),
        t = Math.max(0, n - h),
        r = Math.max(t, Math.min(u - f, n + h)),
        i = Math.min(n, r),
        a = -1 / 0;
      for (let n = t; n <= r; n += 8) {
        let t = Math.floor(n / 8),
          r = 0,
          o = 1e-9;
        for (let n = 0; n < te; n++) {
          let i = y[t + n] || 0;
          ((r += i * (y[e + n] || 0)), (o += i * i));
        }
        let s = r / Math.sqrt(o);
        s > a && ((a = s), (i = n));
      }
      n = i;
    }
    for (let e = 0; e < s; e++) {
      let r = d[e],
        i = _[e],
        a = Math.min(f, r.length - n);
      for (let e = 0; e < a; e++) i[t + e] += r[n + e] * ee[e];
    }
    for (let e = 0; e < f; e++) v[t + e] += ee[e];
    b = n;
  }
  for (let e = 0; e < s; e++) {
    let t = _[e];
    for (let e = 0; e < g; e++) v[e] > 0.05 && (t[e] /= v[e]);
  }
  let ne = i.createBuffer(s, g, o);
  for (let e = 0; e < s; e++) ne.copyToChannel(_[e], e);
  return (_r.size > 8 && _r.delete(_r.keys().next().value), _r.set(a, ne), ne);
}
async function yr(e, t = 48e3, n = {}) {
  let r = w.doc,
    i = new OfflineAudioContext(n.mono ? 1 : 2, Math.max(1, Math.ceil(e * t)), t),
    a = i.createGain();
  (a.connect(i.destination), r.fadeOut && (a.gain.setValueAtTime(1, Math.max(0, e - r.fadeOut)), a.gain.linearRampToValueAtTime(0, e)));
  let o = !1;
  for (let e of M()) {
    let t = e.c,
      n = w.media.get(t.media);
    if (!n || n.kind !== `video` || t.mute) continue;
    let r = await gr(n, i);
    if (!r) continue;
    let s = t.speed || 1,
      c = i.createBufferSource(),
      l = i.createGain();
    ((l.gain.value = t.vol == null ? 1 : t.vol),
      c.connect(l),
      l.connect(a),
      Math.abs(s - 1) < 0.001
        ? ((c.buffer = r), c.start(e.s, t.in, Math.max(0.01, t.out - t.in)))
        : (w.exporting && $(`preparing the sound of ` + (t.name || `a clip`) + `…`, 0),
          await Oe(0),
          (c.buffer = vr(r, t.in, t.out, s, i)),
          c.start(e.s, 0, Math.min(c.buffer.duration, e.e - e.s))),
      (o = !0));
  }
  for (let t of r.audio) {
    let n = w.media.get(t.media);
    if (!n || t.start >= e) continue;
    let r = await gr(n, i);
    if (!r) continue;
    let s = i.createBufferSource();
    s.buffer = r;
    let c = i.createGain(),
      l = t.vol == null ? 1 : t.vol,
      u = Math.min(je(t), e - t.start);
    (c.gain.setValueAtTime(t.fadeIn ? 0 : l, t.start),
      t.fadeIn && c.gain.linearRampToValueAtTime(l, t.start + t.fadeIn),
      t.fadeOut && (c.gain.setValueAtTime(l, Math.max(t.start, t.start + u - t.fadeOut)), c.gain.linearRampToValueAtTime(0, t.start + u)),
      s.connect(c),
      c.connect(a),
      s.start(t.start, t.in, u),
      (o = !0));
  }
  for (let t of r.overlays) {
    if (t.type !== `talk` || n.noTalk) continue;
    let r = t.media && w.media.get(t.media);
    if (!r || t.start >= e) continue;
    let s = await gr(r, i);
    if (!s) continue;
    let c = i.createBufferSource();
    c.buffer = s;
    let l = i.createGain();
    ((l.gain.value = t.vol == null ? 1 : t.vol), c.connect(l), l.connect(a), c.start(t.start, 0, Math.min(s.duration, e - t.start)), (o = !0));
  }
  return o ? i.startRendering() : null;
}
async function br(e, t, n) {
  if (!(`VideoEncoder` in window)) return null;
  let r = Math.round(e * t * n * 0.15);
  for (let i of [`avc1.640034`, `avc1.640028`, `avc1.4d0034`, `avc1.4d0028`, `avc1.42e034`, `avc1.42e028`, `avc1.42e01f`])
    try {
      if ((await VideoEncoder.isConfigSupported({ codec: i, width: e, height: t, bitrate: r, framerate: n })).supported) return { codec: i, bitrate: r };
    } catch {}
  return null;
}
async function xr(e) {
  let t = w.doc,
    i = N(),
    a = t.fps || 30,
    o = t.W - (t.W % 2),
    s = t.H - (t.H % 2);
  ((w.exporting = !0), $(`preparing the sound…`, 0));
  let c = await yr(i),
    l = await br(o, s, a),
    u = null;
  if (c && `AudioEncoder` in window)
    try {
      (await AudioEncoder.isConfigSupported({ codec: `mp4a.40.2`, sampleRate: 48e3, numberOfChannels: 2, bitrate: 16e4 })).supported && (u = !0);
    } catch {}
  if (!l || (c && !u)) return ($(null), Er(e, c));
  let d = !1,
    f = null,
    p = 0,
    m = new n({
      target: new r(),
      video: { codec: `avc`, width: o, height: s, frameRate: a },
      audio: c ? { codec: `aac`, numberOfChannels: 2, sampleRate: 48e3 } : void 0,
      fastStart: `in-memory`,
      firstTimestampBehavior: `offset`,
    }),
    h = new VideoEncoder({ output: (e, t) => m.addVideoChunk(e, t), error: (e) => (f = e) });
  h.configure({ codec: l.codec, width: o, height: s, bitrate: l.bitrate, framerate: a });
  let g = j(o, s),
    _ = g.getContext(`2d`, { willReadFrequently: !0 }),
    v = Math.max(1, Math.ceil(i * a));
  for (let e = 0; e < v; e++) {
    if (d) {
      try {
        h.close();
      } catch {}
      throw Error(`stopped`);
    }
    if (f) throw f;
    await Pt(_, o, s, e / a, !0);
    let t = new VideoFrame(g, { timestamp: Math.round((e * 1e6) / a), duration: Math.round(1e6 / a) });
    for (h.encode(t, { keyFrame: e % (a * 2) == 0 }), t.close(); h.encodeQueueSize > 6;) await Oe(4);
    e % 5 == 0 && $(`rendering ` + k(e / a) + ` / ` + k(i), e / v, () => (d = !0));
  }
  if ((await h.flush(), f)) throw f;
  if (c) {
    $(`encoding the sound…`, 1);
    let t = 0,
      n = { decoderConfig: { codec: `mp4a.40.2`, sampleRate: 48e3, numberOfChannels: 2, description: new Uint8Array([17, 144]) } },
      r = new AudioEncoder({
        output: (e, r) => {
          try {
            let i = new Uint8Array(e.byteLength);
            (e.copyTo(i), i.length > 7 && i[0] === 255 && (i[1] & 246) == 240 && (p++, (i = i.subarray(i[1] & 1 ? 7 : 9))));
            let a = Number.isFinite(e.duration) && e.duration > 0 ? e.duration : 21333;
            (m.addAudioChunkRaw(i, e.type === `delta` ? `delta` : `key`, Math.max(0, e.timestamp), a, t === 0 || (r && r.decoderConfig) ? n : void 0), t++);
          } catch (e) {
            f ||= e;
          }
        },
        error: (e) => (f = e),
      });
    try {
      r.configure({ codec: `mp4a.40.2`, sampleRate: 48e3, numberOfChannels: 2, bitrate: 16e4 });
    } catch (e) {
      f = e;
    }
    let i = c.getChannelData(0),
      a = c.numberOfChannels > 1 ? c.getChannelData(1) : i,
      o = 4800;
    for (let e = 0; e < c.length; e += o) {
      let t = Math.min(o, c.length - e),
        n = new Float32Array(t * 2);
      (n.set(i.subarray(e, e + t), 0), n.set(a.subarray(e, e + t), t));
      let s = new AudioData({ format: `f32-planar`, sampleRate: 48e3, numberOfFrames: t, numberOfChannels: 2, timestamp: Math.round((e / 48e3) * 1e6), data: n });
      (r.encode(s), s.close());
    }
    try {
      f || (await r.flush());
    } catch (e) {
      f ||= e;
    }
    if (f || !t) {
      try {
        r.close();
      } catch {}
      return ($(null), C.toast(`this browser cannot encode the sound frame by frame: recording the video in real time instead`), Er(e, c));
    }
  }
  (m.finalize(), $(null), (w.expPath = `frame by frame (webcodecs), ` + l.codec + (c ? ` + aac` + (p ? ` (adts stripped)` : ``) : ``)));
  let y = new Blob([m.target.buffer], { type: w.movName ? `video/quicktime` : `video/mp4` });
  (c && Cr(y, c), await dr(e, y, lr() + (w.movName ? `.mov` : `.mp4`)));
}
var Sr = () => {
  let e = navigator.userAgent,
    t = e.match(/(Edg|OPR|Chrome|Firefox|Version)\/([\d.]+)/);
  return (t ? (t[1] === `Version` ? `safari` : t[1].toLowerCase()) + ` ` + t[2] : `browser`) + (/iPhone|iPad/.test(e) ? ` ios` : /Mac/.test(e) ? ` mac` : ``);
};
async function Cr(e, t) {
  let n = ``;
  try {
    let t = await e.arrayBuffer(),
      r = (await new OfflineAudioContext(1, 48e3, 48e3).decodeAudioData(t)).getChannelData(0),
      i = 0;
    for (let e = 0; e < r.length; e += 50) {
      let t = Math.abs(r[e]);
      t > i && (i = t);
    }
    n = i < 0.002 ? `no sound` : `sound ok`;
  } catch {
    n = `could not read the file back` + wr(await e.slice(0, 4e6).arrayBuffer());
  }
  if ((Qt(`export: ` + (w.expPath || ``) + ` · ` + n + ` · ` + Sr()), n === `no sound` && t)) {
    C.toast(`the video came out without sound in ` + Sr() + `: the sound is saved as a wav next to it.`);
    try {
      await dr(null, Tr(t), lr() + `-sound.wav`);
    } catch {}
  }
}
function wr(e) {
  try {
    let t = new Uint8Array(e),
      n = (e, n = 0) => {
        for (let r = n; r < t.length - 4; r++)
          if (t[r] === e.charCodeAt(0) && t[r + 1] === e.charCodeAt(1) && t[r + 2] === e.charCodeAt(2) && t[r + 3] === e.charCodeAt(3)) return r;
        return -1;
      },
      r = n(`mp4a`);
    if (r < 0) return ` (no aac track in the file)`;
    let i = n(`esds`, r),
      a = ``;
    if (i > 0) {
      for (let e = i; e < Math.min(t.length - 3, i + 80); e++)
        if (t[e] === 5) {
          let n = e + 1;
          for (; t[n] === 128 && n < e + 5;) n++;
          let r = t[n];
          a = Array.from(t.subarray(n + 1, n + 1 + Math.min(r, 4)))
            .map((e) => e.toString(16).padStart(2, `0`))
            .join(` `);
          break;
        }
    }
    let o = n(`stsz`, r),
      s = 0,
      c = 0;
    if (o > 0) {
      let t = new DataView(e, o + 4),
        n = t.getUint32(4),
        r = t.getUint32(8);
      if (((s = r), (c = n ? n * r : 0), !n)) for (let e = 0; e < Math.min(r, 1e5); e++) c += t.getUint32(12 + e * 4);
    }
    return ` (aac ` + (a || `without configuration`) + `, ` + s + ` samples, ` + Math.round(c / 1024) + ` kb)`;
  } catch {
    return ``;
  }
}
function Tr(e) {
  let t = e.numberOfChannels,
    n = e.length,
    r = e.sampleRate,
    i = new ArrayBuffer(44 + n * t * 2),
    a = new DataView(i),
    o = (e, t) => {
      for (let n = 0; n < t.length; n++) a.setUint8(e + n, t.charCodeAt(n));
    };
  (o(0, `RIFF`),
    a.setUint32(4, 36 + n * t * 2, !0),
    o(8, `WAVE`),
    o(12, `fmt `),
    a.setUint32(16, 16, !0),
    a.setUint16(20, 1, !0),
    a.setUint16(22, t, !0),
    a.setUint32(24, r, !0),
    a.setUint32(28, r * t * 2, !0),
    a.setUint16(32, t * 2, !0),
    a.setUint16(34, 16, !0),
    o(36, `data`),
    a.setUint32(40, n * t * 2, !0));
  let s = [];
  for (let n = 0; n < t; n++) s.push(e.getChannelData(n));
  let c = 44;
  for (let e = 0; e < n; e++)
    for (let n = 0; n < t; n++) {
      let t = Math.max(-1, Math.min(1, s[n][e]));
      (a.setInt16(c, t < 0 ? t * 32768 : t * 32767, !0), (c += 2));
    }
  return new Blob([i], { type: `audio/wav` });
}
async function Er(e, t) {
  let n = w.doc,
    r = N(),
    i = n.fps || 30,
    a = [`video/mp4;codecs=avc1.42E01E,mp4a.40.2`, `video/mp4;codecs=avc1.640028,mp4a.40.2`, `video/mp4;codecs=avc1`, `video/webm;codecs=vp9,opus`, `video/webm`].find(
      (e) => window.MediaRecorder && MediaRecorder.isTypeSupported(e),
    );
  if (!a) throw Error(`this browser cannot record video; try chrome or safari`);
  let o = j(n.W, n.H),
    s = o.getContext(`2d`, { willReadFrequently: !0 }),
    c = o.captureStream(i);
  ((o.style.cssText = `position:fixed;left:-20000px;top:0;width:10px;height:10px;opacity:0.01;pointer-events:none`), document.body.appendChild(o));
  let l = null,
    u = null;
  if (t) {
    if (((l = fr()), !l)) throw Error(`this browser cannot play sound while recording`);
    if (l.state !== `running`)
      try {
        await l.resume();
      } catch {}
    if (l.state !== `running`) throw (o.remove(), Error(`the sound could not start: click export again and keep this tab in front`));
    let e = l.createMediaStreamDestination();
    ((u = l.createBufferSource()), (u.buffer = t), u.connect(e), c.addTrack(e.stream.getAudioTracks()[0]));
    let n = l.createGain();
    ((n.gain.value = 0), u.connect(n), n.connect(l.destination));
  }
  let d = new MediaRecorder(c, { mimeType: a, videoBitsPerSecond: 8e6 }),
    f = [];
  d.ondataavailable = (e) => {
    e.data.size && f.push(e.data);
  };
  let p = new Promise((e) => (d.onstop = e));
  w.exporting = !0;
  let m = !1;
  d.start();
  let h = performance.now();
  if (
    (u && u.start(l.currentTime + 0.05),
    (w.expPath = `real time, ` + a + `, sound ` + (l ? l.state + ` at ` + l.sampleRate + ` hz` : `none`)),
    await new Promise((e) => {
      let t = () => {
        let i = (performance.now() - h) / 1e3;
        i >= r || m ? e() : (Ht(i), Pt(s, n.W, n.H, i, !1), $(`recording ` + k(i) + ` / ` + k(r) + ` (in real time)`, i / r, () => (m = !0)), requestAnimationFrame(t));
      };
      t();
    }),
    d.stop(),
    Vt().forEach((e) => e.el.pause()),
    u)
  )
    try {
      u.stop();
    } catch {}
  if ((await p, $(null), o.remove(), m)) throw Error(`stopped`);
  let g = a.includes(`mp4`) ? `mp4` : `webm`;
  g === `webm` && C.toast(`this browser records webm; instagram wants mp4, so export from chrome or safari for posting`);
  let _ = new Blob(f, { type: g === `mp4` && w.movName ? `video/quicktime` : a.split(`;`)[0] });
  (t && Cr(_, t), await dr(g === `mp4` ? e : null, _, lr() + `.` + (g === `mp4` && w.movName ? `mov` : g)));
}
export { $t as startVideo };
