var e = {
    bw: [
      [0, 0, 0],
      [255, 255, 255],
    ],
    grey4: [
      [0, 0, 0],
      [85, 85, 85],
      [170, 170, 170],
      [255, 255, 255],
    ],
    cga: [
      [0, 0, 0],
      [85, 255, 255],
      [255, 85, 255],
      [255, 255, 255],
    ],
    gameboy: [
      [15, 56, 15],
      [48, 98, 48],
      [139, 172, 15],
      [155, 188, 15],
    ],
    blue: [
      [26, 43, 255],
      [255, 255, 255],
    ],
    redblack: [
      [0, 0, 0],
      [224, 49, 49],
      [255, 255, 255],
    ],
  },
  t = (e) => {
    let t = String(e).replace(`#`, ``),
      n = parseInt(
        t.length === 3
          ? t
              .split(``)
              .map((e) => e + e)
              .join(``)
          : t,
        16,
      );
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  },
  n = (e, t, n) =>
    `#` +
    [e, t, n]
      .map((e) =>
        Math.max(0, Math.min(255, e | 0))
          .toString(16)
          .padStart(2, `0`),
      )
      .join(``);
function r(e, t, n, r) {
  let i = 0,
    a = 1e9;
  for (let o = 0; o < e.length; o++) {
    let s = e[o],
      c = (s[0] - t) ** 2 * 0.3 + (s[1] - n) ** 2 * 0.59 + (s[2] - r) ** 2 * 0.11;
    c < a && ((a = c), (i = o));
  }
  return e[i];
}
var i = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ],
  a = (() => {
    let e = [];
    for (let t = 0; t < 8; t++) {
      e.push([]);
      for (let n = 0; n < 8; n++) {
        let r = 0,
          i = n ^ t,
          a = t;
        for (let e = 0; e < 3; e++) r = (r << 2) | (((i >> (2 - e)) & 1) << 1) | ((a >> (2 - e)) & 1);
        e[t].push(r);
      }
    }
    return e;
  })();
function o(t, { algo: n = `floyd`, palette: o = e.bw, pixel: s = 1, contrast: c = 0, brightness: l = 0, threshold: u = 128, smooth: d = 6, grain: f = 20 } = {}) {
  let p = t.width,
    m = t.height,
    h = t.data,
    g = Math.max(1, s | 0),
    _ = Math.ceil(p / g),
    v = Math.ceil(m / g),
    y = new Float32Array(_ * v * 3),
    b = new Uint8Array(_ * v),
    x = (259 * (c + 255)) / (255 * (259 - c));
  for (let e = 0; e < v; e++)
    for (let t = 0; t < _; t++) {
      let n = 0,
        r = 0,
        i = 0,
        a = 0,
        o = 0;
      for (let s = e * g; s < Math.min(m, e * g + g); s++)
        for (let e = t * g; e < Math.min(p, t * g + g); e++) {
          let t = (s * p + e) * 4;
          ((n += h[t]), (r += h[t + 1]), (i += h[t + 2]), (a += h[t + 3]), o++);
        }
      let s = (e * _ + t) * 3;
      ((y[s] = x * (n / o + l * 2.55 - 128) + 128),
        (y[s + 1] = x * (r / o + l * 2.55 - 128) + 128),
        (y[s + 2] = x * (i / o + l * 2.55 - 128) + 128),
        (b[e * _ + t] = a / o));
    }
  if (n === `blot`) {
    let e = new Float32Array(_ * v);
    for (let t = 0; t < _ * v; t++) e[t] = y[t * 3] * 0.3 + y[t * 3 + 1] * 0.59 + y[t * 3 + 2] * 0.11;
    let t = Math.max(0, Math.round(d / g));
    if (t > 0) {
      let n = new Float32Array(_ * v);
      for (let r = 0; r < 3; r++) {
        for (let r = 0; r < v; r++) {
          let i = 0,
            a = 0;
          for (let n = -t; n <= t; n++) n >= 0 && n < _ && ((i += e[r * _ + n]), a++);
          for (let o = 0; o < _; o++) {
            n[r * _ + o] = i / a;
            let s = o - t,
              c = o + t + 1;
            (s >= 0 && ((i -= e[r * _ + s]), a--), c < _ && ((i += e[r * _ + c]), a++));
          }
        }
        for (let r = 0; r < _; r++) {
          let i = 0,
            a = 0;
          for (let e = -t; e <= t; e++) e >= 0 && e < v && ((i += n[e * _ + r]), a++);
          for (let o = 0; o < v; o++) {
            e[o * _ + r] = i / a;
            let s = o - t,
              c = o + t + 1;
            (s >= 0 && ((i -= n[s * _ + r]), a--), c < v && ((i += n[c * _ + r]), a++));
          }
        }
      }
    }
    let n = (e) => e[0] * 0.3 + e[1] * 0.59 + e[2] * 0.11,
      r = o.slice().sort((e, t) => n(e) - n(t)),
      i = r[0],
      a = r[r.length - 1],
      s = new ImageData(p, m),
      c = f * 1.6,
      l = new Uint8Array(_ * v);
    for (let t = 0; t < _ * v; t++) l[t] = +(e[t] + (c ? (Math.random() + Math.random() - 1) * c : 0) >= u);
    for (let e = 0; e < m; e++)
      for (let t = 0; t < p; t++) {
        let n = (e * p + t) * 4,
          r = l[((e / g) | 0) * _ + ((t / g) | 0)] ? a : i,
          o = h[n + 3];
        ((s.data[n] = r[0]), (s.data[n + 1] = r[1]), (s.data[n + 2] = r[2]), (s.data[n + 3] = o < 8 ? 0 : o > 127 ? 255 : o));
      }
    return s;
  }
  let S = new Uint8ClampedArray(_ * v * 3),
    C = (e, t, n, r, i, a) => {
      if (e < 0 || e >= _ || t < 0 || t >= v) return;
      let o = (t * _ + e) * 3;
      ((y[o] += n * a), (y[o + 1] += r * a), (y[o + 2] += i * a));
    };
  for (let e = 0; e < v; e++)
    for (let t = 0; t < _; t++) {
      let s = (e * _ + t) * 3,
        c = y[s],
        l = y[s + 1],
        d = y[s + 2];
      if (n === `bayer4` || n === `bayer8`) {
        let r = n === `bayer4` ? i : a,
          s = n === `bayer4` ? 16 : 64,
          u = ((r[e % r.length][t % r.length] + 0.5) / s - 0.5) * (255 / Math.max(1, o.length - 1));
        ((c += u), (l += u), (d += u));
      } else n === `threshold` && (c = l = d = c * 0.3 + l * 0.59 + d * 0.11 >= u ? 255 : 0);
      let f = r(o, c, l, d);
      if (((S[s] = f[0]), (S[s + 1] = f[1]), (S[s + 2] = f[2]), n === `floyd` || n === `atkinson`)) {
        let r = c - f[0],
          i = l - f[1],
          a = d - f[2];
        if (n === `floyd`) (C(t + 1, e, r, i, a, 7 / 16), C(t - 1, e + 1, r, i, a, 3 / 16), C(t, e + 1, r, i, a, 5 / 16), C(t + 1, e + 1, r, i, a, 1 / 16));
        else {
          let n = 1 / 8;
          (C(t + 1, e, r, i, a, n), C(t + 2, e, r, i, a, n), C(t - 1, e + 1, r, i, a, n), C(t, e + 1, r, i, a, n), C(t + 1, e + 1, r, i, a, n), C(t, e + 2, r, i, a, n));
        }
      }
    }
  let w = new ImageData(p, m);
  for (let e = 0; e < m; e++)
    for (let t = 0; t < p; t++) {
      let n = (e * p + t) * 4,
        r = (t / g) | 0,
        i = (((e / g) | 0) * _ + r) * 3,
        a = h[n + 3];
      ((w.data[n] = S[i]), (w.data[n + 1] = S[i + 1]), (w.data[n + 2] = S[i + 2]), (w.data[n + 3] = a < 8 ? 0 : a > 127 ? 255 : a));
    }
  return w;
}
export { n as i, o as n, t as r, e as t };
