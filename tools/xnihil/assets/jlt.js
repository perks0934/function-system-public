import { t as e } from "./dist-2.js";
import { n as t, t as n } from "./mp4-muxer.js";
import { t as r } from "./leave.js";
var i = window.FS_CONFIG || {},
  a = e(i.url, i.key, { auth: { persistSession: !0, autoRefreshToken: !0, detectSessionInUrl: !1, lock: (e, t, n) => n() } }),
  o = new URLSearchParams(location.search).get(`id`) || ``,
  s = new URLSearchParams(location.search).has(`embed`),
  c = `xnihil-media`,
  l = 52428800,
  u = (e) => document.querySelector(e),
  d = (e) => Array.from(document.querySelectorAll(e)),
  f = { fps: 25, tc: 25, fpsLabel: `25`, fsc: 4.43361875 / 13.5, phaseLine: 0.75, pal: !0 },
  p = {
    PAL: {
      name: `PAL`,
      label: `pal 576 · 4:3`,
      W: 720,
      H: 576,
      ar: 4 / 3,
      fps: 25,
      tc: 25,
      fpsLabel: `25`,
      fsc: 4.43361875 / 13.5,
      phaseLine: 0.75,
      pal: !0,
      sq: [768, 576],
      dbl: [1536, 1152],
      exps: [
        [`sd`, `720×576 anamorphic`, 720, 576],
        [`sq`, `768×576 square pixels`, 768, 576],
        [`2x`, `1536×1152 double`, 1536, 1152],
        [`hd`, `1440×1080 for an hd timeline`, 1440, 1080],
      ],
    },
    NTSC: {
      name: `NTSC`,
      label: `ntsc 480 · 4:3`,
      W: 720,
      H: 480,
      ar: 4 / 3,
      fps: 29.97,
      tc: 30,
      fpsLabel: `29.97`,
      fsc: 3.579545 / 13.5,
      phaseLine: 0.5,
      pal: !1,
      sq: [640, 480],
      dbl: [1280, 960],
      exps: [
        [`sd`, `720×480 anamorphic`, 720, 480],
        [`sq`, `640×480 square pixels`, 640, 480],
        [`2x`, `1280×960 double`, 1280, 960],
        [`hd`, `1440×1080 for an hd timeline`, 1440, 1080],
      ],
    },
    P45: {
      name: `P45`,
      label: `4:5 · post`,
      W: 576,
      H: 720,
      ar: 4 / 5,
      ...f,
      sq: [576, 720],
      dbl: [1152, 1440],
      exps: [
        [`sd`, `576×720 as on tape`, 576, 720],
        [`hd`, `1080×1350 for instagram`, 1080, 1350],
        [`2x`, `1152×1440 double`, 1152, 1440],
      ],
    },
    P11: {
      name: `P11`,
      label: `1:1 · square`,
      W: 576,
      H: 576,
      ar: 1,
      ...f,
      sq: [576, 576],
      dbl: [1152, 1152],
      exps: [
        [`sd`, `576×576 as on tape`, 576, 576],
        [`hd`, `1080×1080 for instagram`, 1080, 1080],
        [`2x`, `1152×1152 double`, 1152, 1152],
      ],
    },
    P916: {
      name: `P916`,
      label: `9:16 · story, reel`,
      W: 432,
      H: 768,
      ar: 9 / 16,
      ...f,
      sq: [432, 768],
      dbl: [864, 1536],
      exps: [
        [`sd`, `432×768 as on tape`, 432, 768],
        [`hd`, `1080×1920 for stories and reels`, 1080, 1920],
        [`2x`, `864×1536 double`, 864, 1536],
      ],
    },
    P169: {
      name: `P169`,
      label: `16:9 · screen`,
      W: 1024,
      H: 576,
      ar: 16 / 9,
      ...f,
      sq: [1024, 576],
      dbl: [2048, 1152],
      exps: [
        [`sd`, `1024×576 as on tape`, 1024, 576],
        [`hd`, `1920×1080 full hd`, 1920, 1080],
        [`2x`, `2048×1152 double`, 2048, 1152],
      ],
    },
    A4: {
      name: `A4`,
      label: `1:1.41 · A4, A5, A3`,
      W: 576,
      H: 814,
      ar: 576 / 814,
      ...f,
      sq: [576, 814],
      dbl: [1152, 1628],
      exps: [
        [`sd`, `576×814 as on tape`, 576, 814],
        [`hd`, `1240×1754 A4 at 150 dpi`, 1240, 1754],
        [`2x`, `1152×1628 double`, 1152, 1628],
      ],
    },
    LETTER: {
      name: `LETTER`,
      label: `17:22 · us letter`,
      W: 576,
      H: 746,
      ar: 17 / 22,
      ...f,
      sq: [576, 746],
      dbl: [1152, 1492],
      exps: [
        [`sd`, `576×746 as on tape`, 576, 746],
        [`hd`, `1275×1650 letter at 150 dpi`, 1275, 1650],
        [`2x`, `1152×1492 double`, 1152, 1492],
      ],
    },
  };
Object.values(p).forEach((e) => {
  ((e.par = e.W / e.sq[0]), (e.U = Math.min(e.sq[0] / 768, e.H / 576)));
});
var m = (e) => (e / _) * h.U,
  h = p.PAL,
  g = 720,
  _ = 576,
  v = g * _,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  ee,
  te,
  F,
  I,
  ne,
  re,
  ie,
  ae,
  oe = [],
  L = !1,
  se = !0,
  ce = 0,
  R = new Map(),
  le = u(`#out`),
  ue = le.getContext(`2d`),
  de = document.createElement(`canvas`),
  fe = de.getContext(`2d`, { willReadFrequently: !0 }),
  pe = document.createElement(`canvas`),
  me = pe.getContext(`2d`, { willReadFrequently: !0 });
function he() {
  return { R: new Float32Array(v), G: new Float32Array(v), B: new Float32Array(v) };
}
function ge() {
  ((g = h.W), (_ = h.H), (v = g * _));
  let e = () => new Float32Array(v),
    t = () => new Float32Array(g);
  ((y = e()),
    (b = e()),
    (x = e()),
    (S = e()),
    (C = e()),
    (w = e()),
    (T = e()),
    (E = e()),
    (D = e()),
    (O = e()),
    (k = e()),
    (A = e()),
    (j = e()),
    (re = he()),
    (ie = he()),
    (ae = he()),
    (M = t()),
    (N = t()),
    (P = t()),
    (ee = t()),
    (te = t()),
    (F = t()),
    (I = t()));
  let n = 2 * Math.PI * h.fsc;
  for (let e = 0; e < g; e++) ((F[e] = Math.sin(n * e)), (I[e] = Math.cos(n * e)));
  ((le.width = g),
    (le.height = _),
    (de.width = g),
    (de.height = _),
    (ne = ue.createImageData(g, _)),
    (oe = []),
    R.clear(),
    (L = !1),
    document.documentElement.style.setProperty(`--fl`, String(_ / 2)),
    document.documentElement.style.setProperty(`--ar`, String(h.ar)));
}
var _e = 1;
function ve(e) {
  _e = Math.imul((e | 0) + 1, 2654435761) >>> 0 || 1;
}
function ye() {
  let e = _e;
  return ((e ^= e << 13), (e ^= e >>> 17), (e ^= e << 5), (_e = e >>> 0), _e / 4294967296);
}
function be(e, t, n) {
  let r = 1 / (2 * n + 1),
    i = g - 1;
  for (let a = 0; a < _; a++) {
    let o = a * g,
      s = 0;
    for (let t = -n; t <= n; t++) s += e[o + (t < 0 ? 0 : t > i ? i : t)];
    for (let a = 0; a < g; a++) {
      t[o + a] = s * r;
      let c = a + n + 1,
        l = a - n;
      s += e[o + (c > i ? i : c)] - e[o + (l < 0 ? 0 : l)];
    }
  }
}
function xe(e, t, n) {
  let r = 1 / (2 * n + 1),
    i = _ - 1;
  for (let a = 0; a < g; a++) {
    let o = 0;
    for (let t = -n; t <= n; t++) o += e[(t < 0 ? 0 : t > i ? i : t) * g + a];
    for (let s = 0; s < _; s++) {
      t[s * g + a] = o * r;
      let c = s + n + 1,
        l = s - n;
      o += e[(c > i ? i : c) * g + a] - e[(l < 0 ? 0 : l) * g + a];
    }
  }
}
function Se(e, t, n) {
  if (n <= 0.01) return;
  if (n < 1) {
    let r = n * 0.33,
      i = 1 - 2 * r,
      a = g - 1;
    for (let n = 0; n < _; n++) {
      let o = n * g;
      for (let n = 0; n < g; n++) {
        let s = n > 0 ? n - 1 : 0,
          c = n < a ? n + 1 : a;
        t[o + n] = e[o + n] * i + (e[o + s] + e[o + c]) * r;
      }
    }
    e.set(t);
    return;
  }
  let r = Math.floor(n),
    i = n - r >= 0.5 ? r + 1 : r;
  (be(e, t, r), be(t, e, i));
}
function Ce(e, t, n) {
  if (n <= 0.01) return;
  if (n < 1) {
    let r = n * 0.33,
      i = 1 - 2 * r,
      a = _ - 1;
    for (let n = 0; n < _; n++) {
      let o = (n > 0 ? n - 1 : 0) * g,
        s = (n < a ? n + 1 : a) * g,
        c = n * g;
      for (let n = 0; n < g; n++) t[c + n] = e[c + n] * i + (e[o + n] + e[s + n]) * r;
    }
    e.set(t);
    return;
  }
  let r = Math.floor(n),
    i = n - r >= 0.5 ? r + 1 : r;
  (xe(e, t, r), xe(t, e, i));
}
function we(e) {
  for (let t = _ - 1; t > 0; t--) {
    let n = t * g,
      r = n - g;
    for (let t = 0; t < g; t++) e[n + t] = (e[n + t] + e[r + t]) * 0.5;
  }
}
function Te(e, t, n) {
  let r = n >> 1,
    i = g - 1,
    a = 0;
  for (let t = 0; t < n; t++) {
    let n = t - r;
    a += e[n < 0 ? 0 : n > i ? i : n];
  }
  for (let o = 0; o < g; o++) {
    t[o] = a / n;
    let s = o - r + n,
      c = o - r;
    a += e[s > i ? i : s] - e[c < 0 ? 0 : c];
  }
}
function Ee(e, t) {
  let n = h.pal !== !1,
    r = n ? 3 : 4;
  for (let i = 0; i < _; i++) {
    let a = 2 * Math.PI * (i * h.phaseLine + t * 0.5),
      o = Math.sin(a),
      s = Math.cos(a),
      c = n && i & 1 ? -1 : 1,
      l = i * g;
    for (let e = 0; e < g; e++) {
      let t = F[e] * s + I[e] * o,
        n = I[e] * s - F[e] * o,
        r = l + e,
        i = S[r] + C[r] * t + c * w[r] * n;
      ((M[e] = i), (N[e] = i * t * 2), (P[e] = i * n * 2 * c));
    }
    (Te(M, ee, r), Te(N, te, r), Te(te, N, r), Te(P, te, r), Te(te, P, r));
    for (let t = 0; t < g; t++) {
      let n = l + t;
      ((S[n] += (ee[t] - S[n]) * e), (C[n] += (N[t] - C[n]) * e), (w[n] += (P[t] - w[n]) * e));
    }
  }
}
function De(e, t, n, r, i, a, o, s, c) {
  for (let e = 0; e < v; e++) {
    let i = t[e],
      a = n[e],
      o = r[e],
      s = 0.299 * i + 0.587 * a + 0.114 * o;
    ((S[e] = s), (C[e] = 0.492 * (o - s)), (w[e] = 0.877 * (i - s)));
  }
  if ((e.composite > 0 && Ee(e.composite, c), e.lumaBW > 0 && Se(S, T, e.lumaBW), e.peaking > 0)) {
    be(S, T, 2);
    let t = e.peaking * 1.6;
    for (let e = 0; e < v; e++) S[e] += t * (S[e] - T[e]);
  }
  (e.chromaBW > 0 && (Se(C, T, e.chromaBW), Se(w, T, e.chromaBW)), (e.chromaBW > 0 || e.composite > 0) && (we(C), we(w)), ve(s));
  let l = e.delay || 0,
    u = e.sat,
    d = e.noise,
    f = e.cnoise,
    p = e.jitter,
    m = g - 1,
    h = e.head ? Math.max(3, Math.round(_ * 0.012)) : 0,
    y = 0,
    b = 0,
    x = 0;
  for (let e = 0; e < _; e++) {
    let t = 0;
    p > 0 && ((x = x * 0.85 + (ye() - 0.5) * p * 1.2), (t = x + (ye() - 0.5) * p * 0.3));
    let n = 0;
    h && e >= _ - h && ((n = (e - (_ - h) + 1) / h), (t += n * n * 26 + ye() * 4));
    let r = e * g,
      s = 0;
    for (let e = 0; e < g; e++) {
      let c = e - t,
        p,
        h,
        g;
      if (c < 0 || c > m) ((p = 0.03), (h = 0), (g = 0));
      else {
        let e = c | 0,
          t = c - e,
          n = r + e,
          i = e < m ? n + 1 : n;
        p = S[n] + (S[i] - S[n]) * t;
        let a = c - l;
        a < 0 ? (a = 0) : a > m && (a = m);
        let o = a | 0,
          s = a - o,
          u = r + o,
          d = o < m ? u + 1 : u;
        ((h = C[u] + (C[d] - C[u]) * s), (g = w[u] + (w[d] - w[u]) * s));
      }
      (d > 0 && ((s = s * 0.55 + (ye() - 0.5) * d * 2.2), (p += s)),
        f > 0 && (e & 1 || ((y = y * 0.92 + (ye() - 0.5) * f * 1.25), (b = b * 0.92 + (ye() - 0.5) * f * 1.25)), (h += y), (g += b)),
        n > 0 && (p += (ye() - 0.5) * 0.3 * n),
        (h *= u),
        (g *= u));
      let _ = r + e;
      ((i[_] = p + 1.13983 * g), (a[_] = p - 0.39465 * h - 0.5806 * g), (o[_] = p + 2.03211 * h));
    }
  }
}
var Oe = `"Noto Sans Symbols 2", "Noto Sans Symbols"`,
  ke = Array.from(`★☆✦✧✩✪✫✬✭✮✯✰✱✲✳✴✵✶✷✸✹✺❀❁✿❃❋❖❂❉❊❈❇❆❅❄♠♣♥♦♡♢♤♧☀☁☂☃☄☾☽☎☏✂✄✈✉☞☜☝☟✌✍✎✏✓✔✗✘❤❥❦❧☺☻☹♪♫♩♬☮☯✝☠♔♕♚♛◆◇●○■□▲△▼▽►◄◉◎◐◑⌘☐☑☒⚑⚐➔➜➤→←↑↓`),
  Ae = {
    helv: `"Helvetica Neue", Helvetica, Arimo, Arial, ` + Oe + `, sans-serif`,
    arimo: `Arimo, Arial, ` + Oe + `, sans-serif`,
    archivo: `Archivo, Arial, ` + Oe + `, sans-serif`,
    jost: `Jost, Futura, "Century Gothic", ` + Oe + `, sans-serif`,
    vt323: `VT323, "Courier New", ` + Oe + `, monospace`,
    sym: Oe + `, sans-serif`,
  };
function je(e) {
  if (e.font === `custom`) {
    let t = String(e.custom || ``)
      .replace(/["\\]/g, ``)
      .trim();
    return (t ? `"` + t + `", ` : ``) + Ae.arimo;
  }
  return Ae[e.font] || Ae.helv;
}
var Me = {
  À: [`A`, 0],
  Á: [`A`, 0],
  Â: [`A`, 0],
  Ä: [`A`, 1],
  È: [`E`, 0],
  É: [`E`, 0],
  Ê: [`E`, 0],
  Ë: [`E`, 1],
  Ì: [`I`, 0],
  Í: [`I`, 0],
  Î: [`I`, 0],
  Ï: [`I`, 1],
  Ò: [`O`, 0],
  Ó: [`O`, 0],
  Ô: [`O`, 0],
  Ö: [`O`, 1],
  Ù: [`U`, 0],
  Ú: [`U`, 0],
  Û: [`U`, 0],
  Ü: [`U`, 1],
};
function Ne(e) {
  let t = String(e.text || ``);
  return (
    e.upper && (t = t.toLocaleUpperCase(`fr-FR`)),
    t
      .split(
        `
`,
      )
      .map((e) => Array.from(e))
  );
}
function Pe(e) {
  return e.kind === `wall` ? Ie(e) : Ne(e).reduce((e, t) => e + t.length, 0);
}
function Fe(e, t) {
  let n = m(t),
    r = Math.max(2, e.size * n);
  return {
    k: n,
    size: r,
    fx: h.par * (e.sx || 1),
    sy: e.sy || 1,
    stepX: Math.max(4, r * (e.gx || 2) * h.par * (e.sx || 1)),
    stepY: Math.max(4, r * (e.gy || 2) * (e.sy || 1)),
  };
}
function Ie(e) {
  let t = G.cg.res,
    n = Math.max(16, Math.round(g * t)),
    r = Math.max(16, Math.round(_ * t)),
    i = Fe(e, r);
  return (Math.ceil(n / i.stepX) + 4) * (Math.ceil(r / i.stepY) + 4);
}
function Le(e, t, n, r, i, a, o, s) {
  let c = Fe(t, r),
    l = Ne(t)
      .flat()
      .filter((e) => !/\s/.test(e));
  if (!l.length) return;
  (e.save(), (e.font = `${t.weight} ${c.size}px ${je(t)}`), (e.textBaseline = `middle`), (e.textAlign = `center`), (e.fillStyle = `#fff`));
  let u = (+t.speed || 0) * c.k,
    d = u * h.par,
    f = t.drift || `none`,
    p = 0,
    m = 0;
  f === `left`
    ? (p = -d * s)
    : f === `right`
      ? (p = d * s)
      : f === `up`
        ? (m = -u * s)
        : f === `down`
          ? (m = u * s)
          : f === `diag`
            ? ((p = d * s * 0.7), (m = u * s * 0.7))
            : f === `diag2` && ((p = -d * s * 0.7), (m = u * s * 0.7));
  let g = t.x * n + a + p,
    _ = t.y * r + o + m,
    v = l.length,
    y = (e) => ((e % v) + v) % v,
    b = Math.floor((-c.stepY * 2 - _) / c.stepY),
    x = Math.ceil((r + c.stepY * 2 - _) / c.stepY),
    S = 0;
  for (let a = b; a <= x; a++) {
    let o = g + (t.pat === `brick` && a & 1 ? c.stepX / 2 : 0);
    f === `rows` ? (o += (a & 1 ? -1 : 1) * d * s) : f === `wave` && (o += Math.sin(s * 1.4 + a * 0.7) * c.stepX * 0.5);
    let p = Math.floor((-c.stepX * 2 - o) / c.stepX),
      m = Math.ceil((n + c.stepX * 2 - o) / c.stepX);
    for (let d = p; d <= m; d++) {
      let p = _ + a * c.stepY;
      (t.pat === `cols` && d & 1 && (p += c.stepY / 2), f === `cols` && (p += (d & 1 ? -1 : 1) * u * s));
      let m = o + d * c.stepX;
      if (m < -c.size * 2 || m > n + c.size * 2 || p < -c.size * 2 || p > r + c.size * 2) continue;
      if (S >= i) {
        e.restore();
        return;
      }
      S++;
      let h = t.seq === `rows` ? l[y(a)] : t.seq === `random` ? l[((Math.imul(d, 73856093) ^ Math.imul(a, 19349663)) >>> 0) % v] : l[y(d + a)];
      (e.save(), e.translate(m, p), e.scale(c.fx, c.sy), e.fillText(h, 0, 0), e.restore());
    }
  }
  e.restore();
}
function Re(e, t, n, r, i, a, o) {
  let s = m(r),
    c = h.par * (t.sx || 1),
    l = t.sy || 1,
    u = Math.max(2, t.size * s);
  ((e.font = `${t.weight} ${u}px ${je(t)}`), (e.textBaseline = `alphabetic`), (e.fillStyle = `#fff`));
  let d = Ne(t),
    f = e.measureText(`H`),
    p = f.actualBoundingBoxAscent > 0 ? f.actualBoundingBoxAscent : u * 0.72,
    g = t.track * s,
    _ = e.measureText(` `).width,
    v = (t.word - 1) * _,
    y = (e) => (t.accents && Me[e] ? Me[e][0] : e),
    b = new Map(),
    x = (t) => {
      let n = b.get(t);
      return (n === void 0 && ((n = e.measureText(t).width), b.set(t, n)), n);
    },
    S = d.map((e) => {
      let t = 0;
      return (
        e.forEach((n, r) => {
          t += x(y(n)) + (n === ` ` ? v : 0) + (r < e.length - 1 ? g : 0);
        }),
        t * c
      );
    }),
    C = u * t.lh * l,
    w = t.y * r + o,
    T = 0;
  for (let o = 0; o < d.length; o++) {
    let s = w + p * l + o * C;
    if (s - p * l - u > r) {
      T += d[o].length;
      continue;
    }
    let f = t.x * n + a;
    t.align === `center` ? (f -= S[o] / 2) : t.align === `right` && (f -= S[o]);
    for (let n of d[o]) {
      if (T >= i) return;
      T++;
      let r = y(n),
        a = x(r);
      if (s + u >= 0) {
        if ((e.save(), e.translate(f, s), e.scale(c, l), e.fillText(r, 0, 0), t.accents && Me[n])) {
          let t = Math.max(1, u * 0.055),
            r = -p - u * 0.11 - t;
          if (Me[n][1]) {
            let t = Math.max(1, u * 0.07);
            (e.fillRect(a * 0.3 - t / 2, r, t, t), e.fillRect(a * 0.7 - t / 2, r, t, t));
          } else {
            let n = Math.max(1, a * 0.34);
            e.fillRect((a - n) / 2, r, n, t);
          }
        }
        e.restore();
      }
      f += (a + (n === ` ` ? v : 0) + g) * c;
    }
  }
}
function ze(e, t, n, r) {
  let i = new Float32Array(t * n),
    a = new Float32Array(t * n);
  for (let a = 0; a < n; a++) {
    let n = a * t;
    for (let a = 0; a < t; a++) {
      let o = 0,
        s = Math.max(0, a - r),
        c = Math.min(t - 1, a + r);
      for (let t = s; t <= c; t++) {
        let r = e[n + t];
        r > o && (o = r);
      }
      i[n + a] = o;
    }
  }
  for (let e = 0; e < n; e++) {
    let o = Math.max(0, e - r),
      s = Math.min(n - 1, e + r);
    for (let n = 0; n < t; n++) {
      let r = 0;
      for (let e = o; e <= s; e++) {
        let a = i[e * t + n];
        a > r && (r = a);
      }
      a[e * t + n] = r;
    }
  }
  return a;
}
function Be(e, t, n, r, i) {
  let a = new Float32Array(t * n);
  for (let o = 0; o < n; o++) {
    let s = o - i;
    if (!(s < 0 || s >= n))
      for (let n = 0; n < t; n++) {
        let i = n - r;
        i < 0 || i >= t || (a[o * t + n] = e[s * t + i]);
      }
  }
  return a;
}
function Ve(e, t, n, r, i, a) {
  let o = G.cg.res,
    s = Math.max(16, Math.round(g * o)),
    c = Math.max(16, Math.round(_ * o)),
    l = s * c,
    u = m(c),
    d = Math.round((r || 0) * u * h.par),
    f = Math.round((i || 0) * u),
    p = t.kind === `wall` && t.drift && t.drift !== `none` && (+t.speed || 0) > 0,
    y = JSON.stringify(t) + `|` + n + `|` + d + `|` + f + `|` + o + `|` + G.cg.aa + `|` + G.cg.soft + `|` + h.name + `|` + ce + (p ? `|` + (a || 0).toFixed(3) : ``),
    b = oe[e];
  if (b && b.key === y) return b;
  ((!b || b.N !== v) && ((b = { N: v, Fu: new Float32Array(v), Eu: null, Gu: null }), (oe[e] = b)),
    (b.key = y),
    (pe.width = s),
    (pe.height = c),
    me.setTransform(1, 0, 0, 1, 0, 0),
    (me.fillStyle = `#000`),
    me.fillRect(0, 0, s, c),
    t.kind === `wall` ? Le(me, t, s, c, n, d, f, a || 0) : Re(me, t, s, c, n, d, f));
  let x = me.getImageData(0, 0, s, c).data,
    S = new Float32Array(l),
    C = G.cg.aa;
  for (let e = 0, t = 0; e < l; e++, t += 4) {
    let n = x[t] / 255;
    (C === `none` ? (n = +(n >= 0.5)) : C === `levels` && (n = Math.round(n * 3) / 3), (S[e] = n));
  }
  let w = Math.max(1, Math.round(t.thick * u)),
    E = Math.round(t.dx * u),
    D = Math.round(t.dy * u),
    O = null;
  if (t.mode === `border`) O = ze(S, s, c, w);
  else if (t.mode === `outline`) {
    O = ze(S, s, c, w);
    for (let e = 0; e < l; e++) O[e] = Math.max(0, O[e] - S[e]);
  } else if (t.mode === `shadow`) O = Be(S, s, c, E, D);
  else if (t.mode === `bordershadow`) {
    let e = ze(S, s, c, w),
      t = Be(e, s, c, E, D);
    for (let n = 0; n < l; n++) t[n] > e[n] && (e[n] = t[n]);
    O = e;
  } else if (t.mode === `extrude`) {
    O = new Float32Array(l);
    let e = Math.sign(t.dx),
      n = Math.sign(t.dy);
    !e && !n && ((e = 1), (n = 1));
    for (let t = 1; t <= w; t++) {
      let r = Be(S, s, c, e * t, n * t);
      for (let e = 0; e < l; e++) r[e] > O[e] && (O[e] = r[e]);
    }
  }
  let k = new Int32Array(g),
    A = new Int32Array(_);
  for (let e = 0; e < g; e++) k[e] = Math.min(s - 1, Math.floor((e * s) / g));
  for (let e = 0; e < _; e++) A[e] = Math.min(c - 1, Math.floor((e * c) / _));
  let j = b.Fu,
    M = null;
  O ? ((!b.Eu || b.Eu.length !== v) && (b.Eu = new Float32Array(v)), (M = b.Eu)) : (b.Eu = null);
  for (let e = 0; e < _; e++) {
    let t = A[e] * s,
      n = e * g;
    for (let e = 0; e < g; e++) {
      let r = t + k[e];
      ((j[n + e] = S[r]), M && (M[n + e] = O[r]));
    }
  }
  let N = G.cg.soft;
  N > 0 && (Se(j, T, N), N >= 0.8 && Ce(j, T, N * 0.5), M && (Se(M, T, N), N >= 0.8 && Ce(M, T, N * 0.5)));
  let P = null;
  t.glow > 0 ? ((!b.Gu || b.Gu.length !== v) && (b.Gu = new Float32Array(v)), (P = b.Gu), P.set(j), Se(P, T, t.glow), Ce(P, T, t.glow * 0.8)) : (b.Gu = null);
  let ee = _,
    te = -1,
    F = g,
    I = -1;
  for (let e = 0; e < _; e++) {
    let t = e * g;
    for (let n = 0; n < g; n++) {
      let r = t + n;
      (j[r] > 0.002 || (M && M[r] > 0.002) || (P && P[r] > 0.002)) && (e < ee && (ee = e), (te = e), n < F && (F = n), n > I && (I = n));
    }
  }
  return ((b.y0 = ee), (b.y1 = te), (b.x0 = F), (b.x1 = I), b);
}
function He(e) {
  let t = parseInt(String(e || `#000000`).slice(1), 16) || 0;
  return [((t >> 16) & 255) / 255, ((t >> 8) & 255) / 255, (t & 255) / 255];
}
function Ue(e, t, n) {
  let r = h.fps,
    i = { vis: !0, k: 1, n: 1e9, gate: null, dx: 0, dy: 0, ox: 0, oy: 0 },
    a = Math.max(0, +e.tIn || 0);
  if (t < a - 1e-6) return ((i.vis = !1), i);
  let o = t - a,
    s = +e.tDur > 0 ? +e.tDur : Math.max(0.04, n - a);
  if (o >= s) return ((i.vis = !1), i);
  e.kind !== `wall` && (e.move === `roll` ? (i.oy = -(+e.speed || 0) * o) : e.move === `crawl` && (i.ox = -(+e.speed || 0) * o));
  let c = Math.round(o * r);
  if (e.blink) {
    let t = Math.max(1, Math.round(e.blinkPer || 12));
    if (Math.floor(c / t) % 2 == 1) return ((i.vis = !1), i);
  }
  let l = e.inType === `cut` ? 0 : Math.min(+e.inDur || 0, s),
    u = e.outType === `cut` ? 0 : Math.min(+e.outDur || 0, Math.max(0, s - l)),
    d = null,
    f = 1,
    p = null;
  if ((l > 0 && o < l ? ((d = `in`), (f = o / l), (p = e.inType)) : u > 0 && o > s - u && ((d = `out`), (f = (o - (s - u)) / u), (p = e.outType)), !d)) return i;
  let m = d === `in` ? f : 1 - f;
  if (p === `mix`) i.k = m;
  else if (p === `type`) {
    let t = Pe(e);
    ((i.n = d === `in` ? Math.min(t, Math.floor(f * t) + 1) : Math.max(0, Math.ceil((1 - f) * t))), i.n <= 0 && (i.vis = !1));
  } else
    p === `flash`
      ? Math.floor(c / 2) % 2 == 1 && (i.vis = !1)
      : p === `slideU`
        ? (i.dy = d === `in` ? (1 - f) * _ * 0.6 : -f * _ * 0.6)
        : p === `slideL`
          ? (i.dx = d === `in` ? (1 - f) * g : -f * g)
          : p === `wipeR` || p === `wipeD` || p === `center`
            ? (i.gate = { type: p, phase: d, q: m })
            : p === `zoom` && (i.scale = Math.max(0.02, m * m * (3 - 2 * m)));
  return i;
}
function We(e, t) {
  let n = Ne(e).length,
    r = ((e.size * h.U) / _) * (e.lh || 1) * n * (e.sy || 1);
  return { ...e, size: e.size * t, track: e.track * t, y: e.kind === `wall` ? e.y : e.y + (r * (1 - t)) / 2 };
}
function Ge(e, t) {
  if (t <= 0) return 0;
  let n = ((e % (2 * t)) + 2 * t) % (2 * t);
  return n > t ? 2 * t - n : n;
}
function Ke(e, t, n) {
  let r = (+e.speed || 0) * h.U,
    i = e.move;
  if (i === `bounce`) return [Ge(t.x0 + r * h.par * n, g - 1 - (t.x1 - t.x0)) - t.x0, Ge(t.y0 + r * 0.77 * n, _ - 1 - (t.y1 - t.y0)) - t.y0];
  if (i === `float`) {
    let e = Math.max(2, r * 0.35);
    return [e * h.par * Math.sin(n * 1.1), e * 0.6 * Math.sin(n * 0.83 + 1.3)];
  }
  if (i === `fall`) {
    let e = _ + (t.y1 - t.y0 + 1);
    return [0, ((r * n) % e) - (t.y1 + 1)];
  }
  if (i === `fly`) {
    let e = g + (t.x1 - t.x0 + 1);
    return [g - t.x0 - ((r * h.par * n) % e), 0];
  }
  return null;
}
function qe(e, t, n) {
  (y.set(n.R),
    b.set(n.G),
    x.set(n.B),
    G.layers.forEach((n, r) => {
      let i = Ue(n, e, t);
      if (!i.vis || i.k <= 0) return;
      let a = Math.max(0, e - (+n.tIn || 0)),
        o = Ve(r, i.scale != null && i.scale < 1 ? We(n, i.scale) : n, i.n, i.ox, i.oy, a);
      if (o.y1 < 0) return;
      if (n.kind !== `wall`) {
        let e = Ke(n, o, a);
        e && ((i.dx += e[0]), (i.dy += e[1]));
      }
      let s = n.op * i.k,
        [c, l, u] = He(n.fill),
        [d, f, p] = n.mode === `outline` ? [c, l, u] : He(n.edge),
        m = o.Fu,
        h = o.Eu,
        v = o.Gu,
        S = n.mode !== `outline`,
        C = Math.round(i.dx),
        w = Math.round(i.dy),
        T = i.gate;
      if (!T && !C && !w) {
        let e = o.y0 * g,
          t = (o.y1 + 1) * g;
        for (let n = e; n < t; n++) {
          let e = y[n],
            t = b[n],
            r = x[n];
          if (v) {
            let i = v[n] * s * 0.9;
            i > 0 && ((e += c * i), (t += l * i), (r += u * i));
          }
          if (h) {
            let i = h[n] * s;
            i > 0 && ((e += (d - e) * i), (t += (f - t) * i), (r += (p - r) * i));
          }
          if (S) {
            let i = m[n] * s;
            i > 0 && ((e += (c - e) * i), (t += (l - t) * i), (r += (u - r) * i));
          }
          ((y[n] = e), (b[n] = t), (x[n] = r));
        }
        return;
      }
      let E = Math.max(0, o.y0 + w),
        D = Math.min(_ - 1, o.y1 + w),
        O = Math.max(0, o.x0 + C),
        k = Math.min(g - 1, o.x1 + C),
        A = Math.max(1, o.x1 - o.x0 + 1),
        j = Math.max(1, o.y1 - o.y0 + 1),
        M = (o.x0 + o.x1) / 2,
        N = A / 2;
      for (let e = E; e <= D; e++) {
        let t = e - w;
        if (T && T.type === `wipeD`) {
          let e = (t - o.y0) / j;
          if (T.phase === `in` ? !(e < T.q) : !(e >= 1 - T.q)) continue;
        }
        let n = t * g,
          r = e * g;
        for (let e = O; e <= k; e++) {
          let t = e - C;
          if (T) {
            if (T.type === `wipeR`) {
              let e = (t - o.x0) / A;
              if (T.phase === `in` ? !(e < T.q) : !(e >= 1 - T.q)) continue;
            } else if (T.type === `center` && Math.abs(t - M) >= T.q * N + 0.5) continue;
          }
          let i = n + t,
            a = r + e,
            g = y[a],
            _ = b[a],
            w = x[a];
          if (v) {
            let e = v[i] * s * 0.9;
            e > 0 && ((g += c * e), (_ += l * e), (w += u * e));
          }
          if (h) {
            let e = h[i] * s;
            e > 0 && ((g += (d - g) * e), (_ += (f - _) * e), (w += (p - w) * e));
          }
          if (S) {
            let e = m[i] * s;
            e > 0 && ((g += (c - g) * e), (_ += (l - _) * e), (w += (u - w) * e));
          }
          ((y[a] = g), (b[a] = _), (x[a] = w));
        }
      }
    }));
}
var Je = { synth: `test frame`, bars: `ebu bars`, black: `black`, solid: `solid colour`, image: `image`, video: `video` },
  Ye = [
    [`cut`, `cut`],
    [`mix`, `mix`],
    [`dip`, `dip to black`],
    [`dipw`, `dip to white`],
    [`wipeh`, `horizontal wipe`],
    [`wipev`, `vertical wipe`],
    [`box`, `box wipe`],
    [`diamond`, `diamond wipe`],
    [`iris`, `circle wipe`],
    [`clock`, `clock wipe`],
    [`blinds`, `blinds`],
    [`blocks`, `random blocks`],
    [`push`, `push`],
    [`mosaic`, `mosaic`],
    [`alt`, `rapid alternation`],
    [`blink`, `flash to black`],
  ],
  Xe = Object.fromEntries(Ye),
  z = [],
  Ze = 0,
  B = !0,
  V = 0;
function H(e, t) {
  return Object.assign({ id: ++Ze, kind: e, name: Je[e], dur: e === `synth` ? 6 : 4, trans: `mix`, tdur: 0.8, color: `#22304a`, el: null, url: null }, t || {});
}
function Qe(e) {
  let t = e.createLinearGradient(0, 0, 0, _);
  (t.addColorStop(0, `#2b2723`), t.addColorStop(0.6, `#151311`), t.addColorStop(1, `#0a0908`), (e.fillStyle = t), e.fillRect(0, 0, g, _));
  let n = (t, n, r, i) => {
    let a = e.createRadialGradient(t, n, 0, t, n, r);
    (a.addColorStop(0, i), a.addColorStop(1, `rgba(0,0,0,0)`), (e.fillStyle = a), e.fillRect(0, 0, g, _));
  };
  (n(g * 0.68, _ * 0.42, _ * 0.44, `rgba(190,174,152,0.85)`),
    n(g * 0.62, _ * 0.31, _ * 0.17, `rgba(234,222,202,0.55)`),
    n(g * 0.18, _ * 0.8, _ * 0.36, `rgba(78,92,106,0.55)`),
    n(g * 0.94, _ * 0.9, _ * 0.3, `rgba(122,60,40,0.4)`),
    (e.fillStyle = `rgba(0,0,0,0.38)`),
    e.fillRect(g * 0.07, 0, g * 0.05, _),
    e.fillRect(g * 0.85, 0, g * 0.03, _));
  let r = e.getImageData(0, 0, g, _),
    i = r.data,
    a = 99991;
  for (let e = 0; e < i.length; e += 4) {
    ((a ^= a << 13), (a ^= a >>> 17), (a ^= a << 5));
    let t = ((a >>> 0) / 4294967296 - 0.5) * 34;
    ((i[e] += t), (i[e + 1] += t), (i[e + 2] += t));
  }
  e.putImageData(r, 0, 0);
  let o = e.createRadialGradient(g / 2, _ / 2, _ * 0.35, g / 2, _ / 2, _ * 0.9);
  (o.addColorStop(0, `rgba(0,0,0,0)`), o.addColorStop(1, `rgba(0,0,0,0.62)`), (e.fillStyle = o), e.fillRect(0, 0, g, _));
}
var $e = [`#bfbfbf`, `#bfbf00`, `#00bfbf`, `#00bf00`, `#bf00bf`, `#bf0000`, `#0000bf`, `#000000`];
function et(e, t, n) {
  let r = t / 8;
  $e.forEach((t, i) => {
    ((e.fillStyle = t), e.fillRect(Math.round(i * r), 0, Math.ceil(r), n));
  });
}
function tt(e, t, n, r, i) {
  let a = t.videoWidth || t.naturalWidth,
    o = t.videoHeight || t.naturalHeight;
  if (!a || !o) return;
  if (i === `stretch`) {
    e.drawImage(t, 0, 0, n, r);
    return;
  }
  let s = a / o,
    c = h.ar;
  if (i === `cover`) {
    if (s > c) {
      let i = o * c;
      e.drawImage(t, (a - i) / 2, 0, i, o, 0, 0, n, r);
    } else {
      let i = a / c;
      e.drawImage(t, 0, (o - i) / 2, a, i, 0, 0, n, r);
    }
  } else if (s > c) {
    let i = (r * c) / s;
    e.drawImage(t, 0, 0, a, o, 0, (r - i) / 2, n, i);
  } else {
    let i = (n * s) / c;
    e.drawImage(t, 0, 0, a, o, (n - i) / 2, 0, i, r);
  }
}
function nt(e) {
  let t = fe;
  if ((t.setTransform(1, 0, 0, 1, 0, 0), (t.fillStyle = `#000`), t.fillRect(0, 0, g, _), e.kind === `synth`)) return Qe(t);
  if (e.kind === `bars`) return et(t, g, _);
  e.kind === `solid` ? ((t.fillStyle = e.color || `#000000`), t.fillRect(0, 0, g, _)) : e.kind !== `black` && e.el && tt(t, e.el, g, _, G.src.fit);
}
function rt(e, t, n) {
  let r = fe.getImageData(0, 0, g, _).data,
    i = 1 / 255;
  for (let a = 0, o = 0; a < v; a++, o += 4) ((e[a] = r[o] * i), (t[a] = r[o + 1] * i), (n[a] = r[o + 2] * i));
}
function it(e) {
  return {
    composite: Math.min(1, 0.35 * e),
    lumaBW: 0.7 * e,
    peaking: 0.2 * Math.min(e, 2),
    chromaBW: 2.2 * e,
    delay: +(e >= 2),
    sat: 1 - 0.06 * e,
    noise: 0.009 * e,
    cnoise: 0.007 * e,
    jitter: 0.22 * e,
    head: !1,
  };
}
function at(e, t) {
  let n = G.src.gens | 0;
  n <= 0 ? (e.R.set(E), e.G.set(D), e.B.set(O)) : De(it(n), E, D, O, e.R, e.G, e.B, t, 0);
}
function ot(e, t, n) {
  if (e.kind === `video`) return (nt(e), rt(E, D, O), at(t, n * 13 + 5 + e.id), t);
  let r = e.id + `|` + G.src.gens + `|` + G.src.fit + `|` + h.name + `|` + e.color,
    i = R.get(r);
  if (i) return (R.delete(r), R.set(r, i), i);
  for (nt(e), rt(E, D, O), i = he(), at(i, 12345 + e.id), R.set(r, i); R.size > 5;) R.delete(R.keys().next().value);
  return i;
}
function st(e) {
  return Math.max(0.2, +e.dur || 0);
}
function ct() {
  return z.reduce((e, t) => e + st(t), 0);
}
function U() {
  return Math.max(1, Math.round(ct() * h.fps));
}
function lt(e) {
  if (e >= z.length - 1) return 0;
  let t = z[e];
  return t.trans === `cut` ? 0 : Math.max(0, Math.min(+t.tdur || 0, st(t) * 0.95, st(z[e + 1]) * 0.95));
}
function ut(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += st(z[n]);
  return t;
}
function dt(e) {
  let t = 0;
  for (let n = 0; n < z.length; n++) {
    let r = st(z[n]);
    if (e < t + r || n === z.length - 1) {
      let i = e - t,
        a = lt(n),
        o = i + (n > 0 ? lt(n - 1) : 0);
      return a > 0 && i > r - a
        ? { i: n, a: z[n], b: z[n + 1], p: Math.min(1, (i - (r - a)) / a), la: o, lb: i - (r - a) }
        : { i: n, a: z[n], b: null, p: 0, la: o, lb: 0 };
    }
    t += r;
  }
  return { i: 0, a: z[0], b: null, p: 0, la: 0, lb: 0 };
}
function ft(e) {
  let t = [],
    n = (e, n) => {
      if (e && e.kind === `video` && e.el) {
        let r = e.el.duration || 0;
        t.push([e, r ? ((n % r) + r) % r : 0]);
      }
    };
  return (n(e.a, e.la), e.b && n(e.b, e.lb), t);
}
function pt(e) {
  let t = new Map(ft(e));
  z.forEach((e) => {
    if (e.kind !== `video` || !e.el) return;
    let n = e.el;
    if (!t.has(e)) {
      n.paused || n.pause();
      return;
    }
    let r = t.get(e);
    q
      ? (n.paused && n.play().catch(() => {}), Math.abs(n.currentTime - r) > 0.35 && (n.currentTime = r))
      : (n.paused || n.pause(), !n.seeking && Math.abs(n.currentTime - r) > 0.5 / h.fps && (n.currentTime = r));
  });
}
function mt(e) {
  return e < 0 ? 0 : e > 1 ? 1 : e;
}
function ht(e, t, n, r, i) {
  let a = re,
    o = a.R,
    s = a.G,
    c = a.B,
    l = n.R,
    u = n.G,
    d = n.B,
    f = r.R,
    p = r.G,
    m = r.B;
  if (e === `mix`) {
    let e = t,
      n = 1 - t;
    for (let t = 0; t < v; t++) ((o[t] = l[t] * n + f[t] * e), (s[t] = u[t] * n + p[t] * e), (c[t] = d[t] * n + m[t] * e));
    return a;
  }
  if (e === `dip`) {
    if (t < 0.5) {
      let e = 1 - 2 * t;
      for (let t = 0; t < v; t++) ((o[t] = l[t] * e), (s[t] = u[t] * e), (c[t] = d[t] * e));
    } else {
      let e = 2 * t - 1;
      for (let t = 0; t < v; t++) ((o[t] = f[t] * e), (s[t] = p[t] * e), (c[t] = m[t] * e));
    }
    return a;
  }
  if (e === `dipw`) {
    if (t < 0.5) {
      let e = 2 * t;
      for (let t = 0; t < v; t++) ((o[t] = l[t] + (1 - l[t]) * e), (s[t] = u[t] + (1 - u[t]) * e), (c[t] = d[t] + (1 - d[t]) * e));
    } else {
      let e = 2 - 2 * t;
      for (let t = 0; t < v; t++) ((o[t] = f[t] + (1 - f[t]) * e), (s[t] = p[t] + (1 - p[t]) * e), (c[t] = m[t] + (1 - m[t]) * e));
    }
    return a;
  }
  if (e === `alt`) return (i % 4) / 4 < t ? r : n;
  if (e === `blink`) return (i >> 1) & 1 ? (o.fill(0), s.fill(0), c.fill(0), a) : t < 0.5 ? n : r;
  if (e === `push`) {
    let e = Math.round(t * g);
    for (let t = 0; t < _; t++) {
      let n = t * g;
      for (let t = 0; t < g; t++) {
        let r = t + e,
          i = n + t;
        if (r < g) {
          let e = n + r;
          ((o[i] = l[e]), (s[i] = u[e]), (c[i] = d[e]));
        } else {
          let e = n + r - g;
          ((o[i] = f[e]), (s[i] = p[e]), (c[i] = m[e]));
        }
      }
    }
    return a;
  }
  if (e === `mosaic`) {
    let e = Math.max(1, Math.round(1 + (1 - Math.abs(2 * t - 1)) * 36)),
      i = t < 0.5 ? n : r,
      l = e >> 1;
    for (let t = 0; t < _; t++) {
      let n = Math.min(_ - 1, Math.floor(t / e) * e + l) * g,
        r = t * g;
      for (let t = 0; t < g; t++) {
        let a = n + Math.min(g - 1, Math.floor(t / e) * e + l),
          u = r + t;
        ((o[u] = i.R[a]), (s[u] = i.G[a]), (c[u] = i.B[a]));
      }
    }
    return a;
  }
  if (e === `blocks`) {
    for (let e = 0; e < _; e++) {
      let n = (e / 16) | 0,
        r = e * g;
      for (let e = 0; e < g; e++) {
        let i = (e / 16) | 0,
          a = t > (((Math.imul(i + 1, 73856093) ^ Math.imul(n + 1, 19349663)) >>> 0) % 1e3) / 1e3,
          h = r + e;
        a ? ((o[h] = f[h]), (s[h] = p[h]), (c[h] = m[h])) : ((o[h] = l[h]), (s[h] = u[h]), (c[h] = d[h]));
      }
    }
    return a;
  }
  let y = +G.src.wbord || 0,
    b = +G.src.wsoft || 0,
    [x, S, C] = He(G.src.wcol),
    w = y + b + 2,
    T = g / 2,
    E = _ / 2,
    D = (g - 1) / 2,
    O = (_ - 1) / 2,
    k = h.sq[0] / g,
    A = Math.sqrt(T * k * (T * k) + E * E),
    j = g / 10;
  for (let n = 0; n < _; n++) {
    let r = n * g,
      i = n - O;
    for (let a = 0; a < g; a++) {
      let h;
      switch (e) {
        case `wipeh`:
          h = a - (t * (g + w) - w / 2);
          break;
        case `wipev`:
          h = n - (t * (_ + w) - w / 2);
          break;
        case `box`:
          h = Math.max(Math.abs(a - D) - t * (T + w), Math.abs(i) - t * (E + w));
          break;
        case `diamond`:
          h = ((Math.abs(a - D) * E) / T + Math.abs(i) - t * (2 * E + w)) * 0.7071;
          break;
        case `iris`: {
          let e = (a - D) * k;
          h = Math.sqrt(e * e + i * i) - t * (A + w);
          break;
        }
        case `clock`: {
          let e = (a - D) * k,
            n = Math.atan2(e, -i);
          n < 0 && (n += 2 * Math.PI);
          let r = Math.sqrt(e * e + i * i);
          h = (n / (2 * Math.PI) - (t * 1.02 - 0.01)) * 2 * Math.PI * Math.max(r, 1);
          break;
        }
        case `blinds`:
          h = (a % j) - (t * (j + w) - w / 2);
          break;
        default:
          h = t < 0.5 ? 1 : -1;
      }
      let v = b > 0 ? mt(0.5 - h / b) : +(h < 0),
        O = r + a,
        M = l[O] + (f[O] - l[O]) * v,
        N = u[O] + (p[O] - u[O]) * v,
        P = d[O] + (m[O] - d[O]) * v;
      if (y > 0) {
        let e = Math.abs(h),
          t = b > 0 ? mt((y / 2 - e) / b + 0.5) : +(e <= y / 2);
        t > 0 && ((M += (x - M) * t), (N += (S - N) * t), (P += (C - P) * t));
      }
      ((o[O] = M), (s[O] = N), (c[O] = P));
    }
  }
  return a;
}
function gt() {
  if (!L) (k.set(y), A.set(b), j.set(x), (L = !0));
  else
    for (let e = 0; e < _; e++) {
      let t = e * g,
        n = t + g;
      if (e & 1)
        for (let e = t; e < n; e++) {
          let t = y[e];
          ((y[e] = k[e]), (k[e] = t), (t = b[e]), (b[e] = A[e]), (A[e] = t), (t = x[e]), (x[e] = j[e]), (j[e] = t));
        }
      else (k.set(y.subarray(t, n), t), A.set(b.subarray(t, n), t), j.set(x.subarray(t, n), t));
    }
}
function _t(e) {
  let t = ne.data;
  for (let n = 0; n < _; n++) {
    let r = (e ? n & -2 : n) * g,
      i = n * g * 4;
    for (let e = 0; e < g; e++, r++, i += 4) ((t[i] = y[r] * 255), (t[i + 1] = b[r] * 255), (t[i + 2] = x[r] * 255), (t[i + 3] = 255));
  }
  ue.putImageData(ne, 0, 0);
}
function W(e) {
  return Object.assign(
    {
      text: `I AM VERY PROUD OF YOU`,
      font: `helv`,
      custom: ``,
      weight: `400`,
      size: 48,
      sx: 1,
      sy: 1,
      upper: !0,
      accents: !1,
      align: `center`,
      x: 0.5,
      y: 0.45,
      lh: 1.1,
      track: 0,
      word: 1,
      fill: `#f2f2ee`,
      op: 1,
      mode: `none`,
      edge: `#000000`,
      thick: 2,
      dx: 2,
      dy: 2,
      glow: 0,
      tIn: 0,
      tDur: 0,
      inType: `cut`,
      inDur: 0.6,
      outType: `cut`,
      outDur: 0.6,
      move: `none`,
      speed: 40,
      blink: !1,
      blinkPer: 12,
      kind: `text`,
      pat: `brick`,
      gx: 2.2,
      gy: 2.2,
      drift: `diag`,
      seq: `cycle`,
    },
    e,
  );
}
var vt = { composite: 0, lumaBW: 0, peaking: 0, chromaBW: 0, delay: 0, sat: 1, noise: 0, cnoise: 0, jitter: 0, head: !1, fields: `progressive` },
  yt = { composite: 0.5, lumaBW: 0.6, peaking: 0.25, chromaBW: 2, delay: 1, sat: 0.9, noise: 0.012, cnoise: 0.008, jitter: 0, head: !1, fields: `single` },
  bt = { composite: 0.85, lumaBW: 1.7, peaking: 0.65, chromaBW: 6, delay: 2, sat: 1, noise: 0.03, cnoise: 0.03, jitter: 0.5, head: !0, fields: `interlaced` },
  xt = {
    hist: {
      label: `histoire(s) · title`,
      gens: 2,
      cg: { res: 0.8, aa: `levels`, soft: 0.4 },
      out: yt,
      layers: [
        W({
          text: `I AM

OF YOU`,
          size: 96,
          align: `left`,
          x: 0.075,
          y: 0.28,
          lh: 0.98,
          fill: `#a3a29d`,
          op: 0.82,
        }),
        W({
          text: `very
proud`,
          upper: !1,
          size: 60,
          align: `left`,
          x: 0.36,
          y: 0.395,
          lh: 0.88,
          fill: `#f4f4f0`,
          mode: `outline`,
          thick: 1.5,
          op: 0.95,
        }),
      ],
    },
    didasc: {
      label: `histoire(s) · caption`,
      gens: 2,
      cg: { res: 0.62, aa: `none`, soft: 0.5 },
      out: yt,
      layers: [W({ text: `GOOD JOB`, size: 30, x: 0.5, y: 0.755, fill: `#f3f3ef`, op: 0.92, accents: !0, word: 1.7, track: 0.5 })],
    },
    vhssub: {
      label: `vhs subtitle`,
      gens: 1,
      cg: { res: 1, aa: `levels`, soft: 0.5 },
      out: { ...bt, lumaBW: 1.6, peaking: 0.6, sat: 0.85 },
      layers: [
        W({
          text: `I quite like it.
I think you should keep going.`,
          upper: !1,
          font: `arimo`,
          size: 31,
          y: 0.77,
          lh: 1.18,
          fill: `#f5f5f2`,
          mode: `border`,
          edge: `#050505`,
          thick: 2,
        }),
      ],
    },
    tvsub: {
      label: `tv subtitle`,
      gens: 0,
      cg: { res: 1, aa: `levels`, soft: 0.4 },
      out: { composite: 1, lumaBW: 1.2, peaking: 0.45, chromaBW: 4.5, delay: 1, sat: 1, noise: 0.022, cnoise: 0.02, jitter: 0.3, head: !0, fields: `interlaced` },
      layers: [
        W({
          text: `I am very proud of you.
You did a good job.`,
          upper: !1,
          font: `arimo`,
          size: 31,
          y: 0.775,
          lh: 1.16,
          fill: `#ece24a`,
          mode: `shadow`,
          edge: `#000000`,
          dx: 2,
          dy: 2,
        }),
      ],
    },
    credits: {
      label: `80s end credits`,
      gens: 1,
      cg: { res: 0.9, aa: `levels`, soft: 0.5 },
      out: { ...bt, lumaBW: 1.8, peaking: 0.7, sat: 1.1 },
      layers: [
        W({ text: `Well done`, upper: !1, font: `arimo`, weight: `700`, size: 25, y: 0.34, fill: `#f0c35c`, mode: `shadow`, edge: `#2b1700`, dx: 3, dy: 3 }),
        W({
          text: `GOOD JOB`,
          font: `arimo`,
          weight: `700`,
          size: 46,
          y: 0.42,
          fill: `#f4c860`,
          mode: `bordershadow`,
          edge: `#2b1700`,
          thick: 1.5,
          dx: 3,
          dy: 3,
          track: 1,
        }),
      ],
    },
    roll: {
      label: `credit roll`,
      gens: 1,
      cg: { res: 0.9, aa: `levels`, soft: 0.5 },
      out: { ...bt, lumaBW: 1.6 },
      layers: [
        W({
          text: `Well done
GOOD JOB

Thank you
I QUITE LIKE IT

Keep going
I AM VERY PROUD OF YOU

See you soon
NOT BAD AT ALL`,
          upper: !1,
          font: `arimo`,
          weight: `700`,
          size: 34,
          y: 1.02,
          lh: 1.25,
          fill: `#f2f2ee`,
          mode: `shadow`,
          edge: `#000000`,
          dx: 2,
          dy: 2,
          move: `roll`,
          speed: 60,
        }),
      ],
    },
    extrude: {
      label: `extruded title`,
      gens: 1,
      cg: { res: 0.85, aa: `levels`, soft: 0.4 },
      out: { ...bt, chromaBW: 7, sat: 1.15 },
      layers: [
        W({
          text: `GOOD
JOB`,
          font: `archivo`,
          weight: `800`,
          size: 104,
          y: 0.27,
          lh: 0.95,
          fill: `#d04fd6`,
          mode: `extrude`,
          edge: `#3c0a45`,
          thick: 6,
          dx: 1,
          dy: 1,
          track: 1,
          inType: `wipeR`,
          inDur: 0.8,
        }),
      ],
    },
    primitive: {
      label: `primitive generator`,
      gens: 0,
      cg: { res: 0.42, aa: `none`, soft: 0.6 },
      out: { composite: 0.9, lumaBW: 1.1, peaking: 0.4, chromaBW: 4, delay: 1, sat: 1, noise: 0.025, cnoise: 0.02, jitter: 0.2, head: !1, fields: `interlaced` },
      layers: [
        W({
          text: `I AM

VERY PROUD

OF YOU`,
          font: `vt323`,
          size: 46,
          y: 0.33,
          lh: 1,
          fill: `#f2f2f2`,
          track: 5,
          word: 1.4,
          inType: `type`,
          inDur: 1.6,
        }),
      ],
    },
    telecine: {
      label: `blue telecine`,
      gens: 1,
      cg: { res: 1, aa: `full`, soft: 0.6 },
      out: { composite: 1, lumaBW: 1.3, peaking: 0.5, chromaBW: 7, delay: 3, sat: 1.35, noise: 0.02, cnoise: 0.025, jitter: 0.3, head: !1, fields: `interlaced` },
      layers: [
        W({
          text: `a small film
“i quite like it”
thank you`,
          upper: !1,
          font: `jost`,
          weight: `600`,
          size: 34,
          y: 0.6,
          lh: 1.12,
          fill: `#2f5bff`,
          glow: 6,
          inType: `mix`,
          inDur: 1,
          outType: `mix`,
          outDur: 1,
        }),
      ],
    },
    wallpaper: {
      label: `symbol wallpaper`,
      gens: 1,
      cg: { res: 0.7, aa: `levels`, soft: 0.5 },
      out: { ...bt, sat: 1.1 },
      layers: [
        W({
          kind: `wall`,
          text: `★✦`,
          font: `sym`,
          upper: !1,
          size: 26,
          x: 0,
          y: 0,
          fill: `#3d5afe`,
          op: 0.9,
          pat: `brick`,
          gx: 2.4,
          gy: 2.2,
          drift: `diag`,
          speed: 28,
          seq: `cycle`,
        }),
        W({ text: `GOOD JOB`, font: `arimo`, weight: `700`, size: 64, y: 0.4, fill: `#f4f4f0`, mode: `border`, edge: `#000000`, thick: 3, track: 1 }),
      ],
    },
    screensaver: {
      label: `screensaver`,
      gens: 0,
      cg: { res: 0.55, aa: `none`, soft: 0.5 },
      out: { composite: 0.8, lumaBW: 1, peaking: 0.4, chromaBW: 4, delay: 1, sat: 1.1, noise: 0.02, cnoise: 0.02, jitter: 0.2, head: !1, fields: `interlaced` },
      layers: [W({ text: `✦ GOOD JOB ✦`, font: `vt323`, size: 44, x: 0.32, y: 0.2, fill: `#ffe14a`, move: `bounce`, speed: 90, track: 2 })],
    },
    hearts: {
      label: `falling hearts`,
      gens: 1,
      cg: { res: 0.8, aa: `levels`, soft: 0.5 },
      out: { ...yt, sat: 1.2 },
      layers: [
        W({
          kind: `wall`,
          text: `♥♡`,
          font: `sym`,
          upper: !1,
          size: 24,
          x: 0,
          y: 0,
          fill: `#ff5470`,
          op: 0.85,
          pat: `brick`,
          gx: 2.8,
          gy: 2.4,
          drift: `down`,
          speed: 40,
          seq: `rows`,
        }),
        W({
          text: `I AM VERY PROUD OF YOU`,
          font: `arimo`,
          weight: `700`,
          size: 40,
          y: 0.44,
          fill: `#f4f4f0`,
          mode: `shadow`,
          edge: `#000000`,
          dx: 3,
          dy: 3,
          inType: `zoom`,
          inDur: 1.2,
        }),
      ],
    },
  },
  St = window.matchMedia && matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  G = {
    std: `PAL`,
    src: { fit: `cover`, gens: 2, wbord: 0, wcol: `#f2f2ee`, wsoft: 0 },
    cg: { res: 0.8, aa: `levels`, soft: 0.4 },
    out: { ...yt },
    mon: { scale: `pixel`, scan: !1, live: !St, exp: `sq`, vfmt: `mp4` },
    layers: [],
    cur: 0,
    preset: `hist`,
  },
  K = 0,
  Ct = 0,
  q = !St,
  wt = 0,
  Tt = -1,
  Et = 0;
function Dt(e, t) {
  return t.split(`.`).reduce((e, t) => e[t], e);
}
function Ot(e, t, n) {
  let r = t.split(`.`),
    i = r.pop();
  r.reduce((e, t) => e[t], e)[i] = n;
}
function kt(e) {
  return e.type === `checkbox` ? e.checked : e.type === `range` || e.type === `number` ? parseFloat(e.value) : e.value;
}
function At(e) {
  let t = parseFloat(e.value);
  switch (e.dataset.fmt) {
    case `pct`:
      return Math.round(t * 100) + `%`;
    case `pct1`:
      return (t * 100).toFixed(1) + `%`;
    case `px`:
      return Math.round(t * 10) / 10 + ` px`;
    case `px1`:
      return t.toFixed(1) + ` px`;
    case `x1`:
      return t.toFixed(1) + `×`;
    case `x2`:
      return t.toFixed(2) + `×`;
    case `fr`:
      return t + ` fr`;
    case `s`:
      return t.toFixed(2) + ` s`;
    case `pxs`:
      return t + ` px/s`;
    default:
      return String(t);
  }
}
function jt(e) {
  let t = e.parentElement && e.parentElement.querySelector(`.v`);
  t && (t.textContent = At(e));
}
function Mt(e, t) {
  t !== void 0 && (e.type === `checkbox` ? (e.checked = !!t) : (e.value = t), jt(e));
}
function J() {
  se = !0;
}
function Y() {
  ((se = !0), Nn());
}
function X(e) {
  u(`#status`).textContent = e;
}
function Nt(e) {
  return String(e).padStart(2, `0`);
}
function Pt(e) {
  let t = h.tc,
    n = e % t,
    r = Math.floor(e / t);
  return `${Nt(Math.floor(r / 3600))}:${Nt(Math.floor(r / 60) % 60)}:${Nt(r % 60)}:${Nt(n)}`;
}
function Ft() {
  let e = u(`#tabs`);
  ((e.textContent = ``),
    G.layers.forEach((t, n) => {
      let r = document.createElement(`button`);
      ((r.type = `button`),
        (r.className = `btn`),
        (r.textContent = String(n + 1)),
        r.setAttribute(`aria-label`, `layer ` + (n + 1)),
        r.setAttribute(`aria-pressed`, String(n === G.cur)),
        r.addEventListener(`click`, () => {
          ((G.cur = n), Z());
        }),
        e.appendChild(r));
    }),
    (u(`#addLayer`).disabled = G.layers.length >= 4),
    (u(`#delLayer`).disabled = G.layers.length <= 1));
}
function It() {
  let e = G.layers[G.cur],
    t = e.mode;
  ((u(`#customRow`).hidden = e.font !== `custom`),
    d(`[data-edge-color]`).forEach((e) => (e.hidden = t === `none` || t === `outline`)),
    d(`[data-thick]`).forEach((e) => (e.hidden = t !== `border` && t !== `bordershadow` && t !== `outline` && t !== `extrude`)),
    d(`[data-shadow]`).forEach((e) => (e.hidden = t !== `shadow` && t !== `bordershadow` && t !== `extrude`)),
    (u(`#thickLab`).textContent = t === `extrude` ? `depth` : `thickness`),
    (u(`#dxLab`).textContent = t === `extrude` ? `direction x` : `shadow x`),
    (u(`#dyLab`).textContent = t === `extrude` ? `direction y` : `shadow y`),
    (u(`#inDurRow`).hidden = e.inType === `cut`),
    (u(`#outDurRow`).hidden = e.outType === `cut`));
  let n = e.kind === `wall`;
  (d(`[data-textonly]`).forEach((e) => (e.hidden = n)),
    (u(`#wallSec`).hidden = !n),
    (u(`#speedRow`).hidden = e.move === `none` || n),
    (u(`#blinkRow`).hidden = !e.blink));
}
function Lt() {
  let e = u(`#b-std`);
  e &&
    (e.options.length ||
      (e.innerHTML = Object.values(p)
        .map((e) => `<option value="${e.name}">${e.label}</option>`)
        .join(``)),
    (e.value = h.name));
  let t = u(`#m-exp`);
  ((t.innerHTML = h.exps.map((e) => `<option value="${e[0]}">${e[1]}</option>`).join(``)),
    h.exps.some((e) => e[0] === G.mon.exp) || (G.mon.exp = h.exps.some((e) => e[0] === `hd`) && h.name !== `PAL` && h.name !== `NTSC` ? `hd` : h.exps[1][0]),
    (t.value = G.mon.exp));
}
function Rt() {
  (u(`#screen`).classList.toggle(`pixel`, G.mon.scale === `pixel`), (u(`#scan`).hidden = !G.mon.scan));
}
function zt() {
  u(`#tplay`).textContent = q ? `pause` : `play`;
}
function Z() {
  d(`[data-bind]`).forEach((e) => Mt(e, Dt(G, e.dataset.bind)));
  let e = G.layers[G.cur];
  (d(`[data-lbind]`).forEach((t) => Mt(t, e[t.dataset.lbind])),
    Ft(),
    It(),
    Lt(),
    Rt(),
    zt(),
    $t(),
    d(`[data-preset]`).forEach((e) => e.setAttribute(`aria-pressed`, String(e.dataset.preset === G.preset))));
}
(d(`[data-bind]`).forEach((e) => {
  let t = () => {
    let t = kt(e);
    if (typeof t == `number` && isNaN(t)) return;
    (Ot(G, e.dataset.bind, t), jt(e));
    let n = e.dataset.bind;
    (n === `out.fields` && (L = !1), n.startsWith(`mon.`) && Rt(), Y());
  };
  (e.addEventListener(`input`, t), e.addEventListener(`change`, t));
}),
  d(`[data-lbind]`).forEach((e) => {
    let t = () => {
      let t = kt(e);
      if (typeof t == `number` && isNaN(t)) return;
      let n = e.dataset.lbind,
        r = G.layers[G.cur],
        i = r[n];
      ((r[n] = t),
        jt(e),
        It(),
        n === `kind` &&
          t === `wall` &&
          i !== `wall` &&
          (Array.from(String(r.text || ``).replace(/\s/g, ``)).length > 8 && ((r.text = `★✦`), (r.upper = !1)), r.size > 40 && (r.size = 26), (r.drift ??= `diag`), Z()),
        (n === `font` || n === `weight` || n === `custom` || n === `text`) && rn(),
        Y());
    };
    (e.addEventListener(`input`, t), e.addEventListener(`change`, t));
  }),
  u(`#b-std`).addEventListener(`change`, (e) => {
    if (Q || hn) {
      e.target.value = h.name;
      return;
    }
    let t = h.fps;
    ((h = p[e.target.value] || p.PAL),
      (G.std = h.name),
      (K = Math.round((K / t) * h.fps)),
      ge(),
      Z(),
      Y(),
      a.rpc(`patch_doc`, { tbl: `boards`, doc_id: o, patch: { format: h.name } }).then(
        () => {},
        () => {},
      ));
  }),
  u(`#addLayer`).addEventListener(`click`, () => {
    if (G.layers.length >= 4) return;
    let e = G.layers[G.cur];
    (G.layers.push({ ...e, text: `GOOD JOB`, y: Math.min(0.9, e.y + 0.12) }), (G.cur = G.layers.length - 1), (oe = []), Z(), Y());
  }),
  u(`#delLayer`).addEventListener(`click`, () => {
    G.layers.length <= 1 || (G.layers.splice(G.cur, 1), (G.cur = Math.max(0, G.cur - 1)), (oe = []), Z(), Y());
  }),
  u(`#resetScale`).addEventListener(`click`, () => {
    let e = G.layers[G.cur];
    ((e.sx = 1), (e.sy = 1), Z(), Y());
  }),
  u(`#clean`).addEventListener(`click`, () => {
    ((G.out = { ...vt }), (L = !1), Z(), Y());
  }));
var Bt = u(`#syms`);
Bt &&
  ((Bt.innerHTML = ke.map((e) => `<button type="button" data-sym="${e}" title="add ${e}">${e}</button>`).join(``)),
  Bt.addEventListener(`mousedown`, (e) => {
    e.target.closest(`[data-sym]`) && e.preventDefault();
  }),
  Bt.addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-sym]`);
    if (!t) return;
    let n = u(`#l-text`),
      r = t.dataset.sym,
      i = n.selectionStart == null ? n.value.length : n.selectionStart,
      a = n.selectionEnd == null ? i : n.selectionEnd;
    ((n.value = n.value.slice(0, i) + r + n.value.slice(a)), (n.selectionStart = n.selectionEnd = i + r.length), n.dispatchEvent(new Event(`input`, { bubbles: !0 })));
  }));
var Vt = u(`#presets`);
Object.entries(xt).forEach(([e, t]) => {
  let n = document.createElement(`button`);
  ((n.type = `button`), (n.className = `btn`), (n.textContent = t.label), (n.dataset.preset = e), n.addEventListener(`click`, () => Ht(e)), Vt.appendChild(n));
});
function Ht(e) {
  let t = xt[e];
  ((G.layers = t.layers.map((e) => ({ ...e }))),
    (G.cur = 0),
    (G.cg = { ...t.cg }),
    (G.out = { ...vt, ...t.out }),
    (G.src.gens = t.gens),
    (G.preset = e),
    (oe = []),
    (L = !1),
    (K = 0),
    Z(),
    rn(),
    Y());
}
function Ut(e, t) {
  let n = t.getContext(`2d`),
    r = t.width,
    i = t.height;
  if (((n.fillStyle = `#000`), n.fillRect(0, 0, r, i), e.kind === `synth`)) {
    let e = n.createRadialGradient(r * 0.66, i * 0.42, 0, r * 0.66, i * 0.42, i * 0.6);
    (e.addColorStop(0, `#c2b29c`), e.addColorStop(1, `#141210`), (n.fillStyle = e), n.fillRect(0, 0, r, i));
  } else if (e.kind === `bars`) et(n, r, i);
  else if (e.kind === `solid`) ((n.fillStyle = e.color), n.fillRect(0, 0, r, i));
  else if (e.el)
    try {
      tt(n, e.el, r, i, `cover`);
    } catch {}
}
var Wt = -1;
function Gt() {
  let e = z.findIndex((e) => e.id === V);
  return e < 0 ? 0 : e;
}
function Kt() {
  let e = u(`#clips`);
  ((e.textContent = ``),
    (Wt = -1),
    z.some((e) => e.id === V) || (V = z[0] ? z[0].id : 0),
    z.forEach((t, n) => {
      let r = n === z.length - 1,
        i = document.createElement(`div`);
      if (
        ((i.className = `ly`),
        i.setAttribute(`aria-current`, String(t.id === V)),
        (i.innerHTML = `<button type="button" class="pick"><canvas width="96" height="72"></canvas><span class="nm"></span><span class="d"></span></button><button type="button" class="ac" data-act="up" aria-label="move up">↑</button><button type="button" class="ac" data-act="down" aria-label="move down">↓</button><button type="button" class="ac" data-act="del" aria-label="remove source">×</button>`),
        (i.querySelector(`.nm`).textContent = n + 1 + `. ` + t.name),
        (i.querySelector(`.d`).textContent = st(t).toFixed(1) + ` s`),
        i.querySelector(`.pick`).setAttribute(`aria-label`, `select source ` + (n + 1) + `, ` + t.name),
        i.querySelector(`.pick`).addEventListener(`click`, () => {
          ((V = t.id), (K = Math.min(U() - 1, Math.round(ut(n) * h.fps))), (L = !1), Kt(), J());
        }),
        i.querySelectorAll(`[data-act]`).forEach((e) => e.addEventListener(`click`, () => Zt(e.dataset.act, n))),
        (i.querySelector(`[data-act="up"]`).disabled = n === 0),
        (i.querySelector(`[data-act="down"]`).disabled = r),
        Ut(t, i.querySelector(`canvas`)),
        e.appendChild(i),
        !r)
      ) {
        let n = document.createElement(`span`);
        ((n.className = `tr`), (n.textContent = t.trans === `cut` ? `cut` : `${Xe[t.trans]} · ${(+t.tdur || 0).toFixed(1)} s`), e.appendChild(n));
      }
    }),
    Jt(),
    $t());
}
var qt = u(`#ce-tr`);
qt.innerHTML = Ye.map(([e, t]) => `<option value="${e}">${t}</option>`).join(``);
function Jt() {
  let e = Gt(),
    t = z[e];
  if (!t) return;
  let n = e === z.length - 1;
  ((u(`#ceName`).textContent = e + 1 + `. ` + t.name),
    (u(`#ce-dur`).value = String(t.dur)),
    (u(`#ceColRow`).hidden = t.kind !== `solid`),
    (u(`#ce-col`).value = t.color),
    (u(`#ceTrRow`).hidden = n),
    (u(`#ceTdRow`).hidden = n || t.trans === `cut`),
    (u(`#ceEnd`).hidden = !n),
    (qt.value = t.trans),
    (u(`#ce-td`).value = String(t.tdur)));
}
function Yt() {
  return z[Gt()];
}
function Xt() {
  let e = d(`#clips .ly`),
    t = d(`#clips .tr`);
  (z.forEach((n, r) => {
    (e[r] && (e[r].querySelector(`.d`).textContent = st(n).toFixed(1) + ` s`),
      t[r] && (t[r].textContent = n.trans === `cut` ? `cut` : `${Xe[n.trans]} · ${(+n.tdur || 0).toFixed(1)} s`));
  }),
    $t());
}
(u(`#ce-dur`).addEventListener(`input`, (e) => {
  let t = Yt(),
    n = parseFloat(e.target.value);
  t && !isNaN(n) && n > 0 && ((t.dur = n), (B = !1), Xt(), Y());
}),
  u(`#ce-col`).addEventListener(`input`, (e) => {
    let t = Yt();
    if (!t) return;
    ((t.color = e.target.value), (B = !1));
    let n = d(`#clips .ly canvas`)[Gt()];
    (n && Ut(t, n), Y());
  }),
  qt.addEventListener(`change`, () => {
    let e = Yt();
    e && ((e.trans = qt.value), (B = !1), Jt(), Xt(), Y());
  }),
  u(`#ce-td`).addEventListener(`input`, (e) => {
    let t = Yt(),
      n = parseFloat(e.target.value);
    t && !isNaN(n) && n >= 0 && ((t.tdur = n), (B = !1), Xt(), Y());
  }));
function Zt(e, t) {
  if (((B = !1), e === `up` && t > 0)) [z[t - 1], z[t]] = [z[t], z[t - 1]];
  else if (e === `down` && t < z.length - 1) [z[t + 1], z[t]] = [z[t], z[t + 1]];
  else if (e === `del`) {
    let e = z.splice(t, 1)[0];
    (e.el && e.kind === `video` && (e.el.pause(), e.el.remove()), e.url && URL.revokeObjectURL(e.url), z.length || z.push(H(`black`)));
  }
  ((L = !1), Kt(), Y());
}
function Qt(e) {
  e.length &&
    (B &&
      (z.forEach((e) => {
        e.url && URL.revokeObjectURL(e.url);
      }),
      (z = [])),
    (B = !1),
    z.push(...e),
    (V = e[0].id),
    (L = !1),
    Kt(),
    Y());
}
function $t() {
  let e = ct(),
    t = U();
  u(`#proginfo`).textContent = `${z.length} · ${e.toFixed(1)} s · ${t} fr`;
  let n = u(`#tpos`);
  n.max = String(t - 1);
}
d(`[data-add]`).forEach((e) => e.addEventListener(`click`, () => Qt([H(e.dataset.add)])));
function en(e) {
  return new Promise((t) => {
    let n = /^video\//.test(e.type),
      r = /^image\//.test(e.type);
    if (!n && !r) {
      t(null);
      return;
    }
    let i = URL.createObjectURL(e);
    if (n) {
      let n = document.createElement(`video`);
      ((n.muted = !0),
        (n.loop = !0),
        (n.playsInline = !0),
        (n.preload = `auto`),
        (n.src = i),
        u(`#vidbox`).appendChild(n),
        n.addEventListener(
          `loadeddata`,
          () => {
            let r = isFinite(n.duration) && n.duration > 0 ? Math.round(n.duration * 10) / 10 : 4;
            t(H(`video`, { name: e.name, el: n, url: i, file: e, mime: e.type, dur: Math.max(0.2, Math.min(600, r)) }));
          },
          { once: !0 },
        ),
        n.addEventListener(
          `error`,
          () => {
            (n.remove(), URL.revokeObjectURL(i), X(`the browser cannot read ` + e.name + `. try an h.264 mp4 or a webm.`), t(null));
          },
          { once: !0 },
        ),
        n.addEventListener(`seeked`, () => J()));
    } else {
      let n = new Image();
      ((n.onload = () => t(H(`image`, { name: e.name, el: n, url: i, file: e, mime: e.type }))),
        (n.onerror = () => {
          (URL.revokeObjectURL(i), X(`the browser cannot open ` + e.name + `.`), t(null));
        }),
        (n.src = i));
    }
  });
}
async function tn(e) {
  let t = Array.from(e || []).filter((e) => e.size > l);
  t.length && X(t[0].name + ` is over 50 mb: shorten or compress it first.`);
  let n = Array.from(e || []).filter((e) => /^(image|video)\//.test(e.type) && e.size <= l);
  if (!n.length) {
    X(`no images or videos among the chosen files.`);
    return;
  }
  X(`loading.`);
  let r = (await Promise.all(n.map(en))).filter(Boolean);
  r.length && (Qt(r), X(r.length === 1 ? `one source added. keeping it with the piece…` : `${r.length} sources added. keeping them with the piece…`), await Fn(r));
}
(u(`#pick`).addEventListener(`click`, () => u(`#file`).click()),
  u(`#file`).addEventListener(`change`, (e) => {
    (tn(e.target.files), (e.target.value = ``));
  }));
var nn = u(`#screen`);
([`dragenter`, `dragover`].forEach((e) =>
  nn.addEventListener(e, (e) => {
    (e.preventDefault(), nn.classList.add(`drag`));
  }),
),
  [`dragleave`, `drop`].forEach((e) =>
    nn.addEventListener(e, (e) => {
      (e.preventDefault(), nn.classList.remove(`drag`));
    }),
  ),
  nn.addEventListener(`drop`, (e) => {
    e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length && tn(e.dataTransfer.files);
  }),
  document.addEventListener(`paste`, (e) => {
    let t = e.clipboardData && e.clipboardData.files;
    if (!t || !t.length) return;
    let n = Array.from(t).filter((e) => /^(image|video)\//.test(e.type));
    n.length && (e.preventDefault(), tn(n));
  }),
  u(`#tplay`).addEventListener(`click`, () => {
    ((q = !q), zt(), J());
  }),
  u(`#tstart`).addEventListener(`click`, () => {
    ((K = 0), (L = !1), J());
  }),
  u(`#tpos`).addEventListener(`input`, (e) => {
    ((K = Math.min(U() - 1, Math.max(0, parseInt(e.target.value, 10) || 0))), J());
  }));
function rn() {
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  let e = new Set([`400 40px Arimo`, `700 40px Arimo`, `800 40px Archivo`, `600 40px Jost`, `400 40px VT323`]);
  G.layers.forEach((t) => {
    t.font !== `helv` && t.font !== `custom` && e.add(`${t.weight} 40px ${je(t)}`);
  });
  let t = [...e].map((e) => document.fonts.load(e).catch(() => null)),
    n = G.layers.map((e) => e.text || ``).join(``) + ke.join(``);
  return (
    t.push(
      document.fonts.load(`400 40px "Noto Sans Symbols 2"`, n).catch(() => null),
      document.fonts.load(`400 40px "Noto Sans Symbols"`, n).catch(() => null),
    ),
    Promise.all(t).then(() => {
      (ce++, J());
    })
  );
}
(document.fonts &&
  document.fonts.ready &&
  document.fonts.ready.then(() => {
    (ce++, J());
  }),
  window.addEventListener(`load`, rn));
function an() {
  let e = performance.now(),
    t = G.mon.live,
    n = t ? Ct + 1 : 7,
    r = t ? Ct & 1 : 0,
    i = ct(),
    a = K / h.fps,
    o = dt(a),
    s = ot(o.a, ie, n),
    c = s;
  if (o.b) {
    let e = ot(o.b, ae, n);
    c = ht(o.a.trans, o.p, s, e, K);
  }
  qe(a, i, c);
  let l = K !== Tt;
  ((Tt = K), G.out.fields === `interlaced` && l && gt());
  let u = G.out;
  return (
    (u.composite > 0 || u.lumaBW > 0 || u.peaking > 0 || u.chromaBW > 0 || u.delay !== 0 || u.sat !== 1 || u.noise > 0 || u.cnoise > 0 || u.jitter > 0 || u.head) &&
      De(u, y, b, x, y, b, x, n * 7 + 3, r),
    _t(u.fields === `single`),
    (Et = Et * 0.85 + (performance.now() - e) * 0.15),
    o
  );
}
function on(e) {
  ((u(`#ro-std`).textContent = `${h.label} · ${g}×${_} · ${h.fpsLabel} fps`),
    e && (u(`#ro-src`).textContent = `${e.i + 1}/${z.length} ${e.a.name}${e.b ? ` → ` + e.b.name : ``}`),
    (u(`#ro-ms`).textContent = `${Math.round(Et)} ms per frame`),
    (u(`#ttc`).textContent = `${Pt(K)} / ${Pt(U())}`));
  let t = u(`#tpos`);
  (document.activeElement !== t && (t.value = String(K)), e && e.i !== Wt && ((Wt = e.i), d(`#clips .ly`).forEach((t, n) => t.classList.toggle(`air`, n === e.i))));
}
var sn = Promise.resolve(null);
function cn() {
  let e = h.exps.find((e) => e[0] === G.mon.exp) || h.exps[0];
  return [e[2], e[3]];
}
function ln(e, t, n) {
  ((e.imageSmoothingEnabled = G.mon.scale === `smooth`), (e.imageSmoothingQuality = `high`), e.drawImage(le, 0, 0, t, n));
}
function un(e) {
  let [t, n] = cn();
  return `${
    String($.name || `jl-t`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, `-`)
      .replace(/^-|-$/g, ``) || `jl-t`
  }-${t}x${n}.${e}`;
}
function dn(e, t) {
  try {
    let n = URL.createObjectURL(e),
      r = document.createElement(`a`);
    return ((r.href = n), (r.download = t), document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 6e4), !0);
  } catch {
    return !1;
  }
}
async function fn(e, t, n) {
  let r = await sn;
  if (r) {
    try {
      (await r.save({ filename: t, data: e }), X(`saved: ` + t));
      return;
    } catch (e) {
      let t = e && e.code;
      if (t === `declined`) {
        X(`save cancelled.`);
        return;
      }
      if (t === `rate_limited`) {
        X(`a save request is already open. try again in a moment.`);
        return;
      }
      if (t === `too_large`) {
        X(`the file is too large for this destination. choose a smaller size or a shorter programme.`);
        return;
      }
    }
    pn(e, t, n);
  } else !window.claude && dn(e, t) ? X(`saved: ` + t) : pn(e, t, n);
}
function pn(e, t, n) {
  let r = u(`#fallback`);
  ((r.hidden = !1), (r.textContent = ``));
  let i = URL.createObjectURL(e),
    a = document.createElement(`p`),
    o;
  (n === `video`
    ? ((o = document.createElement(`video`)),
      (o.controls = !0),
      (o.loop = !0),
      (o.muted = !0),
      (o.src = i),
      (a.textContent = `direct saving is not available here. right-click the video and save it as ` + t + `.`))
    : ((o = document.createElement(`img`)),
      (o.alt = `exported frame`),
      (o.src = i),
      (a.textContent = `direct saving is not available here. right-click or long-press the image to save it as ` + t + `.`)),
    r.append(a, o),
    X(`file ready below the monitor.`));
}
u(`#png`).addEventListener(`click`, () => {
  let [e, t] = cn(),
    n = document.createElement(`canvas`);
  ((n.width = e),
    (n.height = t),
    ln(n.getContext(`2d`), e, t),
    n.toBlob((e) => {
      e ? fn(e, un(`png`), `image`) : X(`the png could not be made.`);
    }, `image/png`));
});
var mn = 180,
  Q = !1,
  hn = !1,
  gn = !1,
  _n = null,
  vn = null,
  yn = null,
  bn = null;
function xn() {
  let e = u(`#rec`),
    t = Q || hn;
  ((e.textContent = hn ? `cancel export` : Q ? `stop recording` : `export video`),
    e.classList.toggle(`recording`, t),
    (u(`#ro-rec`).hidden = !t),
    (u(`#png`).disabled = t));
}
u(`#rec`).addEventListener(`click`, () => {
  hn ? (gn = !0) : Q ? wn() : ct() > mn ? X(`the programme runs longer than ${mn} seconds. shorten it or export it in parts.`) : G.mon.vfmt === `mp4` ? En() : Cn(`webm`);
});
function Sn(e) {
  try {
    return typeof MediaRecorder < `u` && MediaRecorder.isTypeSupported(e);
  } catch {
    return !1;
  }
}
function Cn(e) {
  if (typeof MediaRecorder > `u` || !HTMLCanvasElement.prototype.captureStream) {
    X(`this browser cannot record video from a page. use save png.`);
    return;
  }
  let t = (e === `mp4` ? [`video/mp4;codecs=avc1`, `video/mp4`] : [`video/webm;codecs=vp9`, `video/webm;codecs=vp8`, `video/webm`]).find(Sn);
  if (!t) {
    X(e === `mp4` ? `this browser cannot make mp4 files. use an up-to-date chrome, edge or safari, or choose webm.` : `this browser cannot record webm. choose mp4.`);
    return;
  }
  let n = t.indexOf(`mp4`) >= 0 ? `mp4` : `webm`,
    [r, i] = cn();
  ((vn = document.createElement(`canvas`)), (vn.width = r), (vn.height = i), (yn = vn.getContext(`2d`)), ln(yn, r, i));
  let a = vn.captureStream(Math.round(h.fps)),
    o = [];
  try {
    _n = new MediaRecorder(a, { mimeType: t, videoBitsPerSecond: 16e6 });
  } catch {
    X(`recording is not available in this browser.`);
    return;
  }
  let s = un(n);
  ((_n.ondataavailable = (e) => {
    e.data && e.data.size && o.push(e.data);
  }),
    (_n.onstop = () => {
      ((Q = !1), xn());
      let e = new Blob(o, { type: t.split(`;`)[0] });
      e.size ? fn(e, s, `video`) : X(`the recording is empty. try again.`);
    }),
    (K = 0),
    (L = !1),
    (q = !0),
    zt(),
    (Q = !0),
    xn(),
    _n.start(250),
    X(`recording in real time.`),
    (bn = setTimeout(wn, ct() * 1e3 + 2e3)));
}
function wn() {
  (clearTimeout(bn), _n && _n.state !== `inactive` && _n.stop());
}
function Tn(e, t) {
  return new Promise((n) => {
    if (Math.abs(e.currentTime - t) < 1e-4 && e.readyState >= 2) {
      n();
      return;
    }
    let r = 0,
      i = () => {
        (e.removeEventListener(`seeked`, i), clearTimeout(r), n());
      };
    ((r = setTimeout(i, 2e3)), e.addEventListener(`seeked`, i), (e.currentTime = t));
  });
}
async function En() {
  if (typeof VideoEncoder > `u` || typeof VideoFrame > `u`) {
    if (Sn(`video/mp4;codecs=avc1`) || Sn(`video/mp4`)) return Cn(`mp4`);
    X(`this browser cannot make mp4 files. use an up-to-date chrome, edge or safari, or choose webm.`);
    return;
  }
  let [e, r] = cn();
  ((e &= -2), (r &= -2));
  let i = h.fps,
    a = U(),
    o = null;
  for (let t of [`avc1.640028`, `avc1.4d0028`, `avc1.640033`, `avc1.4d0033`, `avc1.42E028`]) {
    let n = { codec: t, width: e, height: r, bitrate: e * r > 8e5 ? 2e7 : 12e6, framerate: i, avc: { format: `avc` } };
    try {
      let e = await VideoEncoder.isConfigSupported(n);
      if (e && e.supported) {
        o = n;
        break;
      }
    } catch {}
  }
  if (!o) {
    if (Sn(`video/mp4;codecs=avc1`) || Sn(`video/mp4`)) return Cn(`mp4`);
    X(`this browser has no h.264 encoder for this size. try a smaller size or webm.`);
    return;
  }
  let s = new t({ target: new n(), video: { codec: `avc`, width: e, height: r, frameRate: i }, fastStart: `in-memory` }),
    c = null,
    l = new VideoEncoder({
      output: (e, t) => s.addVideoChunk(e, t),
      error: (e) => {
        c = e;
      },
    });
  l.configure(o);
  let u = document.createElement(`canvas`);
  ((u.width = e), (u.height = r));
  let d = u.getContext(`2d`),
    f = q,
    p = K,
    m = Ct;
  ((q = !1),
    zt(),
    z.forEach((e) => {
      e.el && e.kind === `video` && e.el.pause();
    }),
    (hn = !0),
    (gn = !1),
    (L = !1),
    xn());
  try {
    for (let t = 0; t < a && !(gn || c); t++) {
      ((K = t), (Ct = t));
      let n = dt(t / i);
      for (let [e, t] of ft(n)) await Tn(e.el, t);
      let o = an();
      ln(d, e, r);
      let s = new VideoFrame(u, { timestamp: Math.round((t * 1e6) / i), duration: Math.round(1e6 / i) });
      for (l.encode(s, { keyFrame: t % Math.round(i * 2) === 0 }), s.close(); l.encodeQueueSize > 6 && !c;) await new Promise((e) => setTimeout(e, 4));
      t % 5 == 0 && (X(`exporting mp4: frame ${t + 1} of ${a}`), on(o), await new Promise((e) => setTimeout(e, 0)));
    }
    !gn && !c && (await l.flush(), s.finalize());
  } catch (e) {
    c ||= e;
  }
  try {
    l.close();
  } catch {}
  ((hn = !1),
    (K = p),
    (Ct = m),
    (q = f),
    (L = !1),
    zt(),
    xn(),
    J(),
    gn
      ? X(`export cancelled.`)
      : c
        ? X(`mp4 encoding stopped: ` + ((c && c.message) || c))
        : (X(`mp4 ready: ${a} frames.`), fn(new Blob([s.target.buffer], { type: `video/mp4` }), un(`mp4`), `video`)));
}
function Dn(e) {
  if ((requestAnimationFrame(Dn), hn)) return;
  let t = 1e3 / h.fps,
    n = e - wt >= t - 1,
    r = q || G.mon.live || Q;
  if (!(r && n) && !se) return;
  if (r && n && ((wt = e), Ct++, q)) {
    K++;
    let e = U();
    K >= e && (Q ? (wn(), (K = e - 1)) : ((K = 0), (L = !1)));
  }
  se = !1;
  let i = null;
  try {
    (pt(dt(K / h.fps)), (i = an()));
  } catch (e) {
    X(`drawing error: ` + e.message);
  }
  (Q && yn && ln(yn, vn.width, vn.height), on(i));
}
var $ = {},
  On = !1,
  kn = 0,
  An = 0;
function jn(e) {
  let t = u(`#bst`);
  t && (t.textContent = e);
}
function Mn() {
  return {
    v: 1,
    mode: `jlt`,
    std: G.std,
    src: { ...G.src },
    cg: { ...G.cg },
    out: { ...G.out },
    mon: { ...G.mon },
    layers: G.layers.map((e) => ({ ...e })),
    cur: G.cur,
    preset: G.preset,
    clips: z.map((e) => ({ kind: e.kind, name: e.name, dur: e.dur, trans: e.trans, tdur: e.tdur, color: e.color, path: e.path || null, mime: e.mime || `` })),
  };
}
function Nn() {
  On &&
    !s &&
    (clearTimeout(kn),
    jn(`editing`),
    (kn = setTimeout(async () => {
      let { error: e } = await a.from(`xn_content`).upsert({ id: o, data: Mn() });
      (jn(e ? `not saved: ` + e.message : `saved`), clearTimeout(An), (An = setTimeout(Pn, 2500)));
    }, 900)));
}
async function Pn() {
  let e = 360 / Math.max(h.sq[0], h.sq[1]),
    t = Math.round(h.sq[0] * e),
    n = Math.round(h.sq[1] * e),
    r = document.createElement(`canvas`);
  ((r.width = t), (r.height = n));
  let i = r.getContext(`2d`);
  ((i.imageSmoothingQuality = `high`),
    i.drawImage(le, 0, 0, t, n),
    await a.from(`xn_thumbs`).upsert({ id: o, data: { kind: `video`, thumbs: [r.toDataURL(`image/jpeg`, 0.82)], name: $.name || ``, tool: `jlt` } }));
}
async function Fn(e) {
  let t = 0;
  for (let n of e) {
    if (!n.file) continue;
    let e = ((n.file.name || ``).match(/\.([a-z0-9]+)$/i) || [0, n.kind === `video` ? `mp4` : `png`])[1].toLowerCase(),
      r = o + `/jlt-` + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + `.` + e,
      { error: i } = await a.storage.from(c).upload(r, n.file, { contentType: n.file.type || void 0, upsert: !1 });
    i ? t++ : ((n.path = r), delete n.file);
  }
  (X(t ? t + ` file(s) could not be kept with the piece; they stay for this session only.` : `kept with the piece.`), Y());
}
async function In(e) {
  let t = H(e.kind, { name: e.name, dur: e.dur, trans: e.trans, tdur: e.tdur, color: e.color, path: e.path, mime: e.mime });
  if ((e.kind === `image` || e.kind === `video`) && e.path)
    try {
      let { data: n, error: r } = await a.storage.from(c).download(e.path);
      if (r) throw r;
      let i = URL.createObjectURL(n);
      if (((t.url = i), e.kind === `video`)) {
        let e = document.createElement(`video`);
        ((e.muted = !0),
          (e.loop = !0),
          (e.playsInline = !0),
          (e.preload = `auto`),
          (e.src = i),
          u(`#vidbox`).appendChild(e),
          await new Promise((t) => {
            (e.addEventListener(`loadeddata`, t, { once: !0 }), e.addEventListener(`error`, t, { once: !0 }));
          }),
          e.addEventListener(`seeked`, () => J()),
          (t.el = e));
      } else {
        let e = new Image();
        e.src = i;
        try {
          await e.decode();
        } catch {}
        t.el = e;
      }
    } catch {
      X(`could not load ` + e.name + `.`);
    }
  return t;
}
async function Ln() {
  let { data: e } = await a.auth.getSession();
  if (!e || !e.session) {
    if (s) {
      parent.postMessage({ jlt: `error`, error: `not signed in` }, location.origin);
      return;
    }
    location.href = `/`;
    return;
  }
  let [t, n] = await Promise.all([a.from(`boards`).select(`id,data`).eq(`id`, o).maybeSingle(), a.from(`xn_content`).select(`id,data`).eq(`id`, o).maybeSingle()]);
  if (!t.data) {
    (X(`this piece does not exist, or it is not shared with you.`),
      s && parent.postMessage({ jlt: `error`, error: `this title does not exist, or it is not shared with you` }, location.origin));
    return;
  }
  (($ = t.data.data || {}), (document.title = ($.name || `JL–t`) + ` · JL–t`));
  let r = u(`#b-name`);
  ((r.value = $.name || ``),
    r.addEventListener(`change`, async (e) => {
      (($.name = e.target.value.trim() || `untitled`), (document.title = $.name + ` · JL–t`));
      let { error: t } = await a.rpc(`patch_doc`, { tbl: `boards`, doc_id: o, patch: { name: $.name } });
      jn(t ? `not saved: ` + t.message : `saved`);
    }));
  let i = n.data && n.data.data;
  if (i && i.mode === `jlt`) {
    ((h = p[i.std] || p.PAL),
      (G.std = h.name),
      ge(),
      Object.assign(G.src, i.src || {}),
      Object.assign(G.cg, i.cg || {}),
      (G.out = { ...vt, ...(i.out || {}) }),
      Object.assign(G.mon, i.mon || {}),
      (G.layers = (i.layers && i.layers.length ? i.layers : xt.hist.layers).map((e) => W(e))),
      (G.cur = Math.min(i.cur || 0, G.layers.length - 1)),
      (G.preset = i.preset || ``),
      X(`loading the sources…`),
      (z = []));
    for (let e of i.clips || []) z.push(await In(e));
    (z.length || (z = [H(`synth`)]), (B = !1), (V = z[0].id), X(``), Kt(), Z(), rn(), J());
  } else (ge(), (z = [H(`synth`)]), (V = z[0].id), Kt(), Ht(`hist`));
  ((On = !0), s ? await zn() : ((i && i.mode === `jlt`) || Nn(), requestAnimationFrame(Dn)));
}
var Rn = Promise.resolve();
async function zn() {
  q = !1;
  try {
    await Promise.race([Promise.all([rn(), document.fonts ? document.fonts.ready : null]), new Promise((e) => setTimeout(e, 4e3))]);
  } catch {}
  (addEventListener(`message`, (e) => {
    if (e.origin !== location.origin || !e.data || e.data.jlt !== `frame`) return;
    let t = e.data;
    Rn = Rn.then(async () => {
      let e = U(),
        n = t.f | 0;
      n = t.loop ? ((n % e) + e) % e : Math.max(0, Math.min(e - 1, n));
      try {
        (n !== K + 1 && (L = !1), (K = n), (Ct = n));
        let e = dt(n / h.fps);
        for (let [t, n] of ft(e)) await Tn(t.el, n);
        an();
        let r = await createImageBitmap(le);
        parent.postMessage({ jlt: `frame`, rid: t.rid, f: t.f, bmp: r }, location.origin, [r]);
      } catch (e) {
        parent.postMessage({ jlt: `frame`, rid: t.rid, f: t.f, error: String((e && e.message) || e) }, location.origin);
      }
    });
  }),
    parent.postMessage({ jlt: `ready`, fps: h.fps, frames: U(), w: g, h: _, sq: h.sq, name: $.name || ``, std: h.name }, location.origin));
}
((window.jlt = G),
  Ln().catch((e) => {
    (X(`could not open the piece: ` + e.message), s && parent.postMessage({ jlt: `error`, error: e.message }, location.origin));
  }),
  s ||
    r({
      sb: a,
      id: o,
      name: () => (On ? $.name || `` : null),
      setName: (e) => {
        $.name = e;
        let t = document.getElementById(`b-name`);
        (t && (t.value = e), (document.title = e + ` · JL–t`));
      },
    }));
