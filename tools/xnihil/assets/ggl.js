import { r as e } from "./rolldown-runtime.js";
import { t } from "./dist-2.js";
import { t as n } from "./leave.js";
import { a as r, r as i } from "./voices.js";
var a = e({
    DEVICE: () => s,
    DRUMS: () => o,
    KEYS: () => ce,
    NOTE_NAMES: () => l,
    SCALES: () => we,
    SPB: () => 16,
    TAPE_DEF: () => Be,
    audibleOf: () => Ze,
    autoAt: () => it,
    autotune: () => Te,
    buildIndex: () => rt,
    click: () => De,
    clipLen: () => Me,
    degradeReady: () => Re,
    driveCurve: () => Ne,
    droneNote: () => et,
    droneSet: () => $e,
    drum: () => ae,
    hasClips: () => w,
    hash01: () => g,
    keys: () => he,
    makeFx: () => We,
    makeStrip: () => Je,
    makeTape: () => Ve,
    noiseBuf: () => pe,
    noteName: () => u,
    orderLen: () => ct,
    parseOrder: () => st,
    parseWav: () => mt,
    playEvent: () => ot,
    release: () => Ee,
    renderSong: () => lt,
    reversed: () => Oe,
    rowNames: () => c,
    sampler: () => xe,
    scheduleAuto: () => Xe,
    scheduleDrops: () => Ue,
    semisOf: () => f,
    sliceBuf: () => ut,
    startDrone: () => Qe,
    startLoop: () => Ae,
    stepDur: () => d,
    stopDrone: () => tt,
    stopLoop: () => je,
    stretchBuf: () => Ce,
    strings: () => be,
    swingOff: () => _,
    synth: () => ye,
    trackEvents: () => nt,
    trackOffset: () => h,
    trimSilence: () => pt,
    trimTail: () => dt,
    updateFx: () => Ge,
    updateStrip: () => Ye,
    updateTape: () => He,
    voiceClip: () => ke,
    wavOf: () => ft,
    withAuto: () => at,
  }),
  o = [`kick`, `snare`, `clap`, `closed hat`, `open hat`, `low tom`, `high tom`, `rim`],
  s = [`chime`, `ringtone`, `start up`, `error`, `keypad`, `drop`, `shutter`, `sent`],
  c = (e) => (e.kind === `drums` && e.p && e.p.kit === `device` ? s : o),
  l = [`C`, `C♯`, `D`, `D♯`, `E`, `F`, `F♯`, `G`, `G♯`, `A`, `A♯`, `B`],
  u = (e) => l[((e % 12) + 12) % 12] + (Math.floor(e / 12) - 1),
  d = (e) => 60 / (e.bpm * (e.speed || 1)) / 4,
  f = (e) => 12 * Math.log2(e.speed || 1),
  p = (e, t) => Math.sin(e * 0.13 + t) * 0.5 + Math.sin(e * 0.071 + t * 1.7) * 0.3 + Math.sin(e * 0.29 + t * 0.3) * 0.2,
  m = (e) => {
    let t = 7;
    for (let n of String(e || ``)) t = (t * 31 + n.charCodeAt(0)) % 9973;
    return t / 100;
  },
  h = (e, t) => (e.nudge || 0) / 1e3 + (e.drift > 0 ? e.drift * 0.09 * p(t, m(e.id)) : 0),
  g = (e, t, n) => {
    let r = m(e) * 1e3 + t * 7919 + n * 104729;
    return ((r = Math.sin(r) * 43758.5453), r - Math.floor(r));
  },
  _ = (e, t) => (t % 2 == 1 ? (e.swing || 0) * d(e) * 0.5 : 0),
  v = (e) => 440 * 2 ** ((e - 69) / 12),
  y = new WeakMap();
function ee(e) {
  let t = y.get(e);
  if (!t) {
    let n = Math.floor(e.sampleRate * 2);
    t = e.createBuffer(1, n, e.sampleRate);
    let r = t.getChannelData(0),
      i = 22222;
    for (let e = 0; e < n; e++) ((i = (i * 1103515245 + 12345) & 2147483647), (r[e] = i / 1073741823 - 1));
    y.set(e, t);
  }
  return t;
}
var te = new WeakMap();
function ne(e) {
  let t = te.get(e);
  if (!t) {
    let n = e.sampleRate,
      r = Math.floor(n * 1.2);
    t = e.createBuffer(1, r, n);
    let i = t.getChannelData(0);
    for (let e of [205.3, 304.4, 369.6, 522.7, 540, 800]) {
      let t = e * 2;
      for (let e = 1; e * t < n * 0.45; e += 2) {
        let a = 4 / Math.PI / e,
          o = (2 * Math.PI * t * e) / n;
        for (let e = 0; e < r; e++) i[e] += a * Math.sin(o * e);
      }
    }
    te.set(e, t);
  }
  return t;
}
var b = (e, t = 1) => {
  let n = e.createGain();
  return ((n.gain.value = t), n);
};
function re(e, t, n) {
  let r = e.createBufferSource();
  return ((r.buffer = ee(e)), (r.loop = !0), r.start(t, (t * 7.31) % 1.5), r.stop(t + n + 0.02), r);
}
function x(e, t, n, r = 0.7) {
  let i = e.createBiquadFilter();
  return ((i.type = t), (i.frequency.value = n), (i.Q.value = r), i);
}
function ie(e, t, n, r) {
  ((n = Math.max(3e-4, n)),
    e.gain.setValueAtTime(1e-4, t),
    e.gain.linearRampToValueAtTime(n, t + 0.002),
    e.gain.exponentialRampToValueAtTime(1e-4, t + 0.002 + Math.max(0.005, r)));
}
function S(e, t, n, r, i) {
  let a = e.createOscillator();
  return ((a.type = t), (a.frequency.value = n), a.start(r), a.stop(r + i), a);
}
function C(...e) {
  for (let t = 0; t < e.length - 1; t++) e[t].connect(e[t + 1]);
  return e[e.length - 1];
}
function ae(e, t, n, r, i, a, o, s = 1) {
  let c = 2 ** ((a.tune || 0) / 12) * s,
    l = a.decay || 1,
    u = a.tone == null ? 0.5 : a.tone,
    d = a.kit || `808`,
    f = i * (a.lv && a.lv[n] != null ? a.lv[n] : 1);
  if (!(f <= 0)) {
    if (d === `device`) return se(e, t, n, r, f, c, l, u);
    if (n === 0 || n === 5 || n === 6) {
      let i = (n === 0 ? (d === `909` ? 54 : d === `lofi` ? 60 : 47) : n === 5 ? (d === `909` ? 105 : 90) : d === `909` ? 165 : 140) * c,
        a = (n === 0 ? (d === `808` ? 0.85 : d === `909` ? 0.42 : 0.32) : d === `808` ? 0.42 : 0.3) * l,
        o = S(e, `sine`, i, r, a + 0.1),
        s = b(e, 0);
      if (
        (o.frequency.setValueAtTime(i * (n === 0 ? (d === `909` ? 4.2 : 3) : 1.8), r),
        o.frequency.exponentialRampToValueAtTime(i, r + (n === 0 ? (d === `909` ? 0.032 : 0.055) : 0.08)),
        C(o, s, t),
        ie(s, r, f * (n === 0 ? 1 : 0.75), a),
        n === 0 && d !== `808`)
      ) {
        let n = re(e, r, 0.012),
          i = x(e, `highpass`, 1800),
          a = b(e, 0);
        (C(n, i, a, t), ie(a, r, f * (0.25 + u * 0.5), 0.008));
      }
      if (n !== 0) {
        let n = re(e, r, 0.05),
          a = x(e, `bandpass`, i * 6, 1),
          o = b(e, 0);
        (C(n, a, o, t), ie(o, r, f * 0.12 * (0.4 + u), 0.03));
      }
    } else if (n === 1) {
      let n = (d === `808` ? 0.17 : d === `909` ? 0.22 : 0.13) * l,
        i = S(e, `triangle`, 185 * c, r, 0.2),
        a = b(e, 0);
      (i.frequency.setValueAtTime(240 * c, r), i.frequency.exponentialRampToValueAtTime(175 * c, r + 0.04), C(i, a, t), ie(a, r, f * 0.55 * (1.2 - u * 0.6), 0.09));
      let o = re(e, r, n + 0.05),
        s = x(e, `highpass`, 900 + u * 2200),
        p = b(e, 0);
      (C(o, s, p, t), ie(p, r, f * (0.45 + u * 0.5), n));
    } else if (n === 2) {
      let n = re(e, r, 0.4),
        i = x(e, `bandpass`, 1050 + u * 900, 1.3),
        a = b(e, 0);
      C(n, i, a, t);
      let o = f * 0.9;
      a.gain.setValueAtTime(0, r);
      for (let e = 0; e < 3; e++) {
        let t = r + e * 0.011;
        (a.gain.setValueAtTime(o, t), a.gain.linearRampToValueAtTime(o * 0.15, t + 0.009));
      }
      (a.gain.setValueAtTime(o * 0.8, r + 0.033), a.gain.exponentialRampToValueAtTime(1e-4, r + 0.033 + 0.17 * l));
    } else if (n === 3 || n === 4) {
      let i = n === 4,
        a = (i ? (d === `909` ? 0.45 : 0.32) : d === `909` ? 0.06 : 0.045) * l,
        s = a + 0.05,
        p = b(e, 0.16),
        m = b(e, 0),
        h = e.createBufferSource();
      ((h.buffer = ne(e)), (h.loop = !0), (h.playbackRate.value = c), h.connect(p), h.start(r, (r * 3.7) % 0.5), h.stop(r + s));
      let g = re(e, r, s),
        _ = b(e, 0.25 + u * 0.9);
      g.connect(_);
      let v = x(e, `bandpass`, 9500, 0.9),
        y = x(e, `highpass`, 6500 + u * 2500);
      if ((p.connect(v), _.connect(v), C(v, y, m, t), ie(m, r, f * (d === `lofi` ? 0.5 : 0.7), a), !i && o && o.oh && o.ohEnd > r)) {
        let e = o.oh.gain;
        (e.cancelAndHoldAtTime ? e.cancelAndHoldAtTime(r) : e.cancelScheduledValues(r), e.setTargetAtTime(1e-4, r, 0.006), (o.oh = null));
      }
      i && o && ((o.oh = m), (o.ohEnd = r + a));
    } else if (n === 7) {
      let n = S(e, `triangle`, 1650 * c, r, 0.06),
        i = S(e, `square`, 520 * c, r, 0.06),
        a = x(e, `bandpass`, 1900, 2.5),
        o = b(e, 0),
        s = b(e, 0.5);
      (n.connect(s), i.connect(s), C(s, a, o, t), ie(o, r, f * 0.9, 0.028 * l));
    }
  }
}
function oe(e, t, n, r, i, a, o = `sine`, s) {
  let c = S(e, o, r, n, i + 0.3),
    l = b(e, 0);
  return (C(c, l, t), ie(l, n, a, s ?? i), c);
}
function se(e, t, n, r, i, a, o, s) {
  let c = i * 0.6,
    l = o;
  if (n === 0)
    (oe(e, t, r, 1318 * a, 0.5 * l, c, `sine`, 0.45 * l),
      oe(e, t, r + 0.11, 1760 * a, 0.7 * l, c * 0.9, `sine`, 0.7 * l),
      oe(e, t, r + 0.11, 3520 * a, 0.3, c * 0.12 * (0.5 + s)));
  else if (n === 1)
    for (let n = 0; n < 6; n++) {
      let i = r + n * 0.09 * l,
        o = [1046, 1318, 1568, 1318, 1046, 1568][n] * a;
      (oe(e, t, i, o, 0.08 * l, c * 0.8, `triangle`, 0.07 * l), s > 0.5 && oe(e, t, i, o * 2, 0.06, c * 0.2 * (s - 0.5), `sine`));
    }
  else if (n === 2) {
    let n = 261.6 * a;
    if (
      ([1, 1.25, 1.5, 2, 2.5].forEach((i, a) => {
        let o = S(e, `sine`, n * i, r + a * 0.012, 1.6 * l),
          s = b(e, 0);
        (C(o, s, t),
          s.gain.setValueAtTime(0, r + a * 0.012),
          s.gain.linearRampToValueAtTime(c * 0.5, r + a * 0.012 + 0.08),
          s.gain.setTargetAtTime(0, r + 0.5 * l, 0.3 * l));
      }),
      s > 0)
    ) {
      let n = re(e, r, 1.2),
        i = x(e, `bandpass`, 2800, 2),
        a = b(e, 0);
      (C(n, i, a, t), a.gain.setValueAtTime(0, r), a.gain.linearRampToValueAtTime(c * 0.1 * s, r + 0.5), a.gain.linearRampToValueAtTime(0, r + 1.3 * l));
    }
  } else if (n === 3) (oe(e, t, r, 440 * a, 0.16 * l, c, `square`, 0.14 * l), oe(e, t, r + 0.16 * l, 349 * a, 0.3 * l, c, `square`, 0.28 * l));
  else if (n === 4) (oe(e, t, r, 941 * a, 0.07 * l, c * 0.9, `sine`, 0.06 * l), oe(e, t, r, 1336 * a, 0.07 * l, c * 0.9, `sine`, 0.06 * l));
  else if (n === 5) {
    let n = S(e, `sine`, 600 * a, r, 0.4),
      i = b(e, 0);
    (n.frequency.setValueAtTime(400 * a, r), n.frequency.exponentialRampToValueAtTime(1800 * a, r + 0.12 * l), C(n, i, t), ie(i, r, c, 0.25 * l));
  } else if (n === 6) {
    let n = re(e, r, 0.2),
      i = x(e, `highpass`, 3e3 + s * 4e3),
      a = b(e, 0);
    (C(n, i, a, t), ie(a, r, c * 1.2, 0.012));
    let o = re(e, r + 0.06 * l, 0.1),
      u = x(e, `bandpass`, 1500, 3),
      d = b(e, 0);
    (C(o, u, d, t), ie(d, r + 0.06 * l, c * 0.8, 0.03));
  } else if (n === 7) {
    let n = re(e, r, 0.5),
      i = x(e, `bandpass`, 800, 1.5),
      o = b(e, 0);
    (i.frequency.setValueAtTime(600, r),
      i.frequency.exponentialRampToValueAtTime(4e3 + s * 3e3, r + 0.25 * l),
      C(n, i, o, t),
      o.gain.setValueAtTime(0, r),
      o.gain.linearRampToValueAtTime(c * 0.5, r + 0.1 * l),
      o.gain.linearRampToValueAtTime(0, r + 0.32 * l),
      oe(e, t, r + 0.22 * l, 2093 * a, 0.25, c * 0.5, `sine`, 0.22));
  }
}
var ce = [
    [`epiano`, `electric piano`],
    [`bells`, `bells`],
    [`nylon`, `nylon guitar`],
    [`panflute`, `pan flute`],
    [`choir`, `choir aah`],
    [`slapbass`, `slap bass`],
    [`marimba`, `marimba`],
    [`organ`, `sine organ`],
    [`musicbox`, `music box`],
    [`gmstrings`, `strings (gm)`],
    [`brass`, `brass (gm)`],
  ],
  le = new WeakMap();
function ue(e) {
  let t = le.get(e);
  if (!t) {
    let n = Math.floor(e.sampleRate * 2);
    t = e.createBuffer(1, n, e.sampleRate);
    let r = t.getChannelData(0),
      i = 4321,
      a = 0,
      o = 0,
      s = 0;
    for (let e = 0; e < n; e++) {
      i = (i * 1103515245 + 12345) & 2147483647;
      let t = i / 1073741823 - 1;
      ((a = 0.99765 * a + t * 0.099), (o = 0.963 * o + t * 0.2965), (s = 0.57 * s + t * 1.0526), (r[e] = (a + o + s + t * 0.1848) * 0.12));
    }
    le.set(e, t);
  }
  return t;
}
var de = new WeakMap();
function fe(e) {
  let t = de.get(e);
  if (!t) {
    let n = Math.floor(e.sampleRate * 3);
    t = e.createBuffer(1, n, e.sampleRate);
    let r = t.getChannelData(0),
      i = 99;
    for (let e = 0; e < n; e++) {
      i = (i * 1103515245 + 12345) & 2147483647;
      let t = i / 2147483647;
      if (t < 0.0012) {
        let i = (t / 0.0012) * 2 - 1;
        for (let t = 0; t < 24 && e + t < n; t++) r[e + t] += i * Math.exp(-t / 6) * (t % 2 ? -0.6 : 1);
      }
    }
    de.set(e, t);
  }
  return t;
}
function pe(e, t) {
  return t === `pink` ? ue(e) : t === `crackle` ? fe(e) : ee(e);
}
function me(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
  let m = Math.max(n + r, n + l),
    h = m + f * 1.6 + 0.05,
    g = S(e, `sine`, i, n, h - n),
    _ = S(e, `sine`, i * o, n, h - n),
    v = b(e, 0),
    y = b(e, 0),
    ee = x(e, `lowpass`, p, 0.5);
  return (
    _.connect(v),
    v.connect(g.frequency),
    C(g, ee, y, t),
    v.gain.setValueAtTime(i * s, n),
    v.gain.setTargetAtTime(i * s * 0.12, n + 0.005, Math.max(0.01, c)),
    ve(y.gain, n, m, a, l, u, d, f),
    { g: y, srcs: [g, _], R: f }
  );
}
function he(e, t, n, r, i, a, o, s = 1) {
  let c = v(i) * s * 2 ** ((o.det || 0) / 1200),
    l = o.inst || `epiano`,
    u = 800 + (o.bright == null ? 0.5 : o.bright) * 9e3,
    d = o.rel == null ? 0.4 : o.rel,
    f = a * 0.35;
  switch (l) {
    case `epiano`:
      return me(e, t, n, r, c, f, 1, 2.2 - a, 0.35, 0.003, 0.5, 0.35, d, u);
    case `bells`:
      return me(e, t, n, r, c, f * 0.8, 3.53, 4, 0.9, 0.002, 1.2, 0, Math.max(d, 1.2), u + 4e3);
    case `marimba`:
      return me(e, t, n, r, c, f, 4, 1.4, 0.06, 0.002, 0.25, 0, Math.max(0.15, d * 0.5), u);
    case `musicbox`:
      return me(e, t, n, r, c * 2, f * 0.7, 5.07, 1.2, 0.08, 0.002, 0.9, 0, Math.max(d, 0.8), 9e3);
    case `brass`:
      return ye(
        e,
        t,
        n,
        r,
        i,
        a * 0.9,
        {
          w1: `sawtooth`,
          w2: `sawtooth`,
          semi: 0,
          det: 9,
          mix: 0.4,
          cut: 400 + (o.bright || 0.5) * 1200,
          res: 2,
          env: 0.75,
          fd: 0.18,
          a: 0.06,
          d: 0.3,
          s: 0.8,
          r: d,
          vib: 10,
        },
        s,
      );
    case `gmstrings`:
      return be(e, t, n, r, i, a * 0.8, { spread: 8 + (o.det || 0) * 0.5, oct: 0.2, bright: u * 0.6, a: 0.35, r: Math.max(0.3, d), s: 1, vib: 5 }, s);
    case `organ`: {
      let i = Math.max(n + r, n + 0.01),
        a = i + 0.15,
        o = b(e, 0.25),
        s = b(e, 0),
        l = [];
      return (
        [
          [1, 1],
          [2, 0.6],
          [3, 0.3],
          [4, 0.35],
          [6, 0.12],
          [8, 0.1],
        ].forEach(([t, r]) => {
          let i = S(e, `sine`, c * t, n, a - n);
          (C(i, b(e, r), o), l.push(i));
        }),
        C(o, x(e, `lowpass`, u, 0.5), s, t),
        ve(s.gain, n, i, f, 0.01, 0.05, 1, 0.06),
        { g: s, srcs: l, R: 0.06 }
      );
    }
    case `choir`: {
      let i = Math.max(n + r, n + 0.2),
        a = i + d * 1.6 + 0.1,
        s = b(e, 0.28),
        l = b(e, 0),
        p = [];
      [-7, 0, 7].forEach((t) => {
        let r = S(e, `sawtooth`, c, n, a - n);
        ((r.detune.value = t + (o.det || 0)), r.connect(s), p.push(r));
      });
      let m = b(e, 1);
      ([
        [730, 1, 10],
        [1090, 0.5, 12],
        [2440, 0.25, 14],
      ].forEach(([t, n, r]) => {
        let i = x(e, `bandpass`, t, r),
          a = b(e, n);
        (s.connect(i), C(i, a, m));
      }),
        C(m, x(e, `lowpass`, u, 0.5), l, t),
        ve(l.gain, n, i, f * 1.6, 0.25, 0.3, 0.9, Math.max(0.3, d)));
      let h = S(e, `sine`, 5, n, a - n),
        g = b(e, 6);
      return (C(h, g), p.forEach((e) => g.connect(e.detune)), p.push(h), { g: l, srcs: p, R: Math.max(0.3, d) });
    }
    case `panflute`: {
      let i = Math.max(n + r, n + 0.08),
        a = i + 0.3,
        s = S(e, `sine`, c, n, a - n),
        l = S(e, `triangle`, c, n, a - n),
        u = b(e, 0),
        d = b(e, 0.25);
      (s.connect(u), C(l, d, u), u.connect(t), ve(u.gain, n, i, f, 0.06, 0.15, 0.85, 0.15));
      let p = re(e, n, a - n),
        m = x(e, `bandpass`, c * 2, 6),
        h = b(e, 0);
      (C(p, m, h, t), ve(h.gain, n, i, f * 0.35 * (0.3 + (o.bright || 0.5)), 0.01, 0.1, 0.5, 0.1));
      let g = S(e, `sine`, 5.5, n, a - n),
        _ = b(e, 0);
      return (
        _.gain.setValueAtTime(0, n),
        _.gain.linearRampToValueAtTime(9, n + 0.4),
        C(g, _),
        _.connect(s.detune),
        _.connect(l.detune),
        { g: u, srcs: [s, l, g, p], R: 0.15 }
      );
    }
    case `slapbass`: {
      let o = ye(
          e,
          t,
          n,
          Math.min(r, 0.35),
          i,
          a,
          { w1: `square`, w2: `sawtooth`, semi: 0, det: 3, mix: 0.5, cut: 500, res: 3, env: 1, fd: 0.07, a: 0.002, d: 0.12, s: 0.25, r: 0.08, vib: 0 },
          s,
        ),
        c = re(e, n, 0.03),
        l = x(e, `highpass`, 2500),
        u = b(e, 0);
      return (C(c, l, u, t), ie(u, n, a * 0.18, 0.012), o);
    }
    default: {
      let i = Math.max(n + r, n + 0.05),
        s = Math.min(5, 0.8 + Math.max(0.4, d) * 2),
        l = e.createBufferSource();
      l.buffer = _e(e, c, o.bright == null ? 0.5 : o.bright, s);
      let u = b(e, 0);
      return (
        C(l, u, t),
        u.gain.setValueAtTime(a * 0.5, n),
        u.gain.setTargetAtTime(0, i, Math.max(0.05, d / 3)),
        l.start(n),
        l.stop(n + s + 0.05),
        { g: u, srcs: [l], R: d }
      );
    }
  }
}
var ge = new Map();
function _e(e, t, n, r) {
  let i = e.sampleRate,
    a = i + `|` + Math.round(t * 2) + `|` + Math.round(n * 20) + `|` + Math.round(r * 10),
    o = ge.get(a);
  if (o) return o;
  ge.size > 240 && ge.clear();
  let s = Math.ceil(i * r),
    c = new Float32Array(s),
    l = 0.5 - 0.4 * Math.max(0, Math.min(1, n)),
    u = Math.max(2.5, i / t - l),
    d = Math.floor(u),
    f = u - d,
    p = 0.001 ** (u / (i * r * 0.9)),
    m = new Float32Array(d),
    h = 7919 + Math.round(t * 13),
    g = 0;
  for (let e = 0; e < d; e++) ((h = (h * 1103515245 + 12345) & 2147483647), (m[e] = h / 1073741823 - 1));
  for (let e = 0; e < 2; e++) {
    let e = m[d - 1];
    for (let t = 0; t < d; t++) {
      let n = m[t];
      ((m[t] = (n + e) * 0.5), (e = n));
    }
  }
  for (let e = 0; e < d; e++) g += m[e];
  g /= d;
  for (let e = 0; e < d; e++) m[e] -= g;
  let _ = 0,
    v = 0,
    y = 0,
    ee = 0;
  for (let e = 0; e < s; e++) {
    let t = m[_],
      n = t * (1 - f) + v * f,
      r = p * ((1 - l) * n + l * y);
    ((y = n), (v = t), (m[_] = r), (c[e] = r), (_ = (_ + 1) % d));
    let i = Math.abs(r);
    i > ee && (ee = i);
  }
  let te = ee > 0 ? 1 / ee : 1,
    ne = Math.min(s, Math.round(i * 0.002));
  for (let e = 0; e < s; e++) c[e] *= te * (e < ne ? e / ne : 1);
  return ((o = e.createBuffer(1, s, i)), o.copyToChannel(c, 0), ge.set(a, o), o);
}
function ve(e, t, n, r, i, a, o, s) {
  ((r = Math.max(2e-4, r)),
    e.setValueAtTime(0, t),
    e.linearRampToValueAtTime(r, t + i),
    e.setTargetAtTime(r * o, t + i, Math.max(0.001, a / 3)),
    e.setTargetAtTime(0, n, Math.max(0.002, s / 4)));
}
function ye(e, t, n, r, i, a, o, s = 1) {
  let c = Math.max(0.002, o.a),
    l = Math.max(0.01, o.r),
    u = Math.max(n + r, n + c),
    d = u + l * 1.6 + 0.05,
    f = v(i) * s,
    p = S(e, o.w1 || `sawtooth`, f, n, d - n),
    m = S(e, o.w2 || `square`, f * 2 ** ((o.semi || 0) / 12), n, d - n);
  m.detune.value = o.det || 0;
  let h = b(e, 1 - (o.mix == null ? 0.4 : o.mix)),
    g = b(e, o.mix == null ? 0.4 : o.mix),
    _ = x(e, `lowpass`, o.cut || 1e3, o.res || 1),
    y = b(e, 0);
  (p.connect(h), m.connect(g), h.connect(_), g.connect(_), C(_, y, t));
  let ee = Math.max(30, o.cut || 1e3),
    te = Math.min(18e3, ee * 2 ** ((o.env || 0) * 6));
  (_.frequency.setValueAtTime(te, n),
    _.frequency.setTargetAtTime(ee, n + 0.002, Math.max(0.005, (o.fd || 0.2) / 3)),
    ve(y.gain, n, u, a * 0.32, c, o.d || 0.2, o.s == null ? 0.6 : o.s, l));
  let ne = [p, m];
  if (o.vib > 0) {
    let t = S(e, `sine`, 5.4, n, d - n),
      r = b(e, o.vib);
    (C(t, r), r.connect(p.detune), r.connect(m.detune), ne.push(t));
  }
  return { g: y, srcs: ne, R: l };
}
function be(e, t, n, r, i, a, o, s = 1) {
  let c = Math.max(0.01, o.a),
    l = Math.max(0.05, o.r),
    u = Math.max(n + r, n + c),
    d = u + l * 1.6 + 0.05,
    f = v(i) * s,
    p = o.spread == null ? 12 : o.spread,
    m = b(e, 0.3),
    h = x(e, `lowpass`, o.bright || 2800, 0.6),
    g = x(e, `highpass`, 140, 0.5),
    _ = b(e, 0),
    y = [-p, 0, p].map((t) => {
      let r = S(e, `sawtooth`, f, n, d - n);
      return ((r.detune.value = t), r.connect(m), r);
    });
  if (o.oct > 0) {
    let t = S(e, `sawtooth`, f * 2, n, d - n),
      r = b(e, o.oct);
    ((t.detune.value = p * 0.5), C(t, r, m), y.push(t));
  }
  (C(m, g, h, _, t), ve(_.gain, n, u, a * 0.55, c, 0.4, o.s == null ? 0.9 : o.s, l));
  let ee = y.slice();
  if (o.vib > 0) {
    let t = S(e, `sine`, 5.2, n, d - n),
      r = b(e, 0);
    (r.gain.setValueAtTime(0, n), r.gain.linearRampToValueAtTime(o.vib, n + 0.7), C(t, r), y.forEach((e) => r.connect(e.detune)), ee.push(t));
  }
  return { g: _, srcs: ee, R: l };
}
function xe(e, t, n, r, i, a, o, s, c = 1) {
  if (!s) return;
  let l = s.duration,
    u = Math.max(0, Math.min(o.start || 0, 0.999)) * l,
    d = Math.max(u + 0.005, Math.min(o.end == null ? 1 : o.end, 1) * l);
  if (o.mode === `grain`) return Se(e, t, n, r, i, a, o, s, u, d, c);
  let f = e.createBufferSource();
  f.buffer = s;
  let p = 2 ** ((o.tune || 0) / 12) * c,
    m = u,
    h = d - u,
    g = p;
  if (o.mode === `slices`) {
    let e = Math.max(0, Math.min(7, i | 0)),
      t = (d - u) / 8;
    ((m = u + e * t), (h = t));
  } else g = p * 2 ** ((i - (o.root == null ? 60 : o.root)) / 12);
  (o.rev && (m = l - m - h), (f.playbackRate.value = g));
  let _ = Math.max(0.002, o.a || 0.003),
    v = Math.max(0.01, o.r || 0.06),
    y = h / g;
  o.loop && o.mode !== `slices` ? ((f.loop = !0), (f.loopStart = m), (f.loopEnd = m + h), (y = r)) : o.gate && (y = Math.min(y, r));
  let ee = x(e, `lowpass`, o.cut || 18e3, 0.7),
    te = b(e, 0);
  C(f, ee, te, t);
  let ne = n + Math.max(_, y);
  return (
    te.gain.setValueAtTime(0, n),
    te.gain.linearRampToValueAtTime(a, n + _),
    te.gain.setValueAtTime(a, Math.max(n + _, ne - (o.loop || o.gate ? 0 : v))),
    te.gain.linearRampToValueAtTime(0, ne + (o.loop || o.gate ? v : 0)),
    f.start(n, Math.max(0, m), o.loop && o.mode !== `slices` ? void 0 : h + 0.01),
    f.stop(ne + v + 0.05),
    { g: te, srcs: [f], R: v, keep: !(o.gate || (o.loop && o.mode !== `slices`)) }
  );
}
function Se(e, t, n, r, i, a, o, s, c, l, u) {
  let d = 2 ** (((o.tune || 0) + (i - (o.root == null ? 60 : o.root))) / 12) * u,
    f = Math.max(0.01, (o.gsize || 80) / 1e3),
    p = Math.max(2, o.gdens || 20),
    m = o.gspray || 0,
    h = o.gscan == null ? 1 : o.gscan,
    _ = Math.max(0.002, o.a || 0.003),
    v = Math.max(0.01, o.r || 0.06),
    y = Math.min(r, 14),
    ee = Math.ceil(y * p),
    te = x(e, `lowpass`, o.cut || 18e3, 0.7),
    ne = b(e, 0),
    re = [],
    ie = l - c;
  (C(te, ne, t),
    ne.gain.setValueAtTime(0, n),
    ne.gain.linearRampToValueAtTime(a, n + _),
    ne.gain.setValueAtTime(a, n + Math.max(_, y)),
    ne.gain.linearRampToValueAtTime(0, n + Math.max(_, y) + v));
  let S = Math.round(n * 1e3) % 977;
  for (let t = 0; t < ee; t++) {
    let r = n + t / p + g(S, t, 1) * 0.004,
      i = c + (((((t / p) * h) % ie) + (g(S, t, 2) * 2 - 1) * m * ie + ie * 2) % ie);
    o.rev && (i = c + (ie - (i - c)));
    let a = e.createBufferSource();
    ((a.buffer = s), (a.playbackRate.value = d));
    let u = b(e, 0);
    C(a, u, te);
    let _ = Math.min(f, Math.max(0.005, (l - i) / d));
    (u.gain.setValueAtTime(0, r),
      u.gain.linearRampToValueAtTime(0.9 / Math.sqrt(Math.max(1, p * f)), r + _ / 2),
      u.gain.linearRampToValueAtTime(0, r + _),
      a.start(r, Math.max(0, i), _ * d + 0.01),
      a.stop(r + _ + 0.02),
      re.push(a));
  }
  return { g: ne, srcs: re, R: v, keep: !1 };
}
function Ce(e, t) {
  if (!e || Math.abs(t - 1) < 0.001) return e;
  let n = e.sampleRate,
    r = e.numberOfChannels,
    i = e.length,
    a = [];
  for (let t = 0; t < r; t++) a.push(e.getChannelData(t));
  let o = Math.round(n * 0.046) & -2,
    s = o >> 1,
    c = s * t,
    l = Math.round(n * 0.012),
    u = Math.ceil(i / t) + o,
    d = [],
    f = new Float32Array(u);
  for (let e = 0; e < r; e++) d.push(new Float32Array(u));
  let p = new Float32Array(Math.ceil(i / 8) + 1);
  for (let e = 0; e < p.length - 1; e++) {
    let t = 0;
    for (let n = 0; n < r; n++) t += a[n][e * 8] || 0;
    p[e] = t;
  }
  let m = new Float32Array(o);
  for (let e = 0; e < o; e++) m[e] = 0.5 - 0.5 * Math.cos((2 * Math.PI * e) / o);
  let h = Math.floor(o / 8 / 2),
    g = 0;
  for (let e = 0; ; e++) {
    let t = e * s;
    if (t >= u - o) break;
    let n = Math.round(e * c);
    if (n >= i) break;
    if (e > 0) {
      let e = Math.floor((g + s) / 8),
        t = Math.max(0, n - l),
        r = Math.max(t, Math.min(i - o, n + l)),
        a = Math.min(n, r),
        c = -1 / 0;
      for (let n = t; n <= r; n += 8) {
        let t = Math.floor(n / 8),
          r = 0,
          i = 1e-9;
        for (let n = 0; n < h; n++) {
          let a = p[t + n] || 0;
          ((r += a * (p[e + n] || 0)), (i += a * a));
        }
        let o = r / Math.sqrt(i);
        o > c && ((c = o), (a = n));
      }
      n = a;
    }
    for (let e = 0; e < r; e++) {
      let r = a[e],
        i = d[e],
        s = Math.min(o, r.length - n);
      for (let e = 0; e < s; e++) i[t + e] += r[n + e] * m[e];
    }
    for (let e = 0; e < o; e++) f[t + e] += m[e];
    g = n;
  }
  for (let e = 0; e < r; e++) {
    let t = d[e];
    for (let e = 0; e < u; e++) f[e] > 0.05 && (t[e] /= f[e]);
  }
  let _ = new AudioBuffer({ length: u, numberOfChannels: r, sampleRate: n });
  for (let e = 0; e < r; e++) _.copyToChannel(d[e], e);
  return _;
}
var we = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], pentatonic: [0, 2, 4, 7, 9], chromatic: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], fifths: [0, 7] };
function Te(e, t) {
  if (!e || !(t.strength > 0)) return e;
  let n = e.sampleRate,
    r = e.getChannelData(0),
    i = r.length,
    a = Math.max(64, Math.round(n * 0.0116)),
    o = Math.max(512, Math.round(n * 0.046)),
    s = t.key || 0,
    c = we[t.scale] || we.chromatic,
    l = Math.min(1, t.strength),
    u = t.speed == null ? 0.5 : t.speed,
    d = Math.floor(n / 700),
    f = Math.ceil(n / 60),
    p = Math.ceil(i / a),
    m = new Float32Array(p),
    h = 1;
  for (let e = 0; e < p; e++) {
    let t = e * a,
      p = Math.min(o, i - t),
      g = 1;
    if (p >= d * 2) {
      let e = 0;
      for (let n = 0; n < p; n++) e += r[t + n] * r[t + n];
      if (e > 1e-4) {
        let i = 0,
          a = 0;
        for (let n = d; n <= f && n < p; n++) {
          let o = 0,
            s = 0;
          for (let e = 0; e + n < p; e++) ((o += r[t + e] * r[t + e + n]), (s += r[t + e + n] * r[t + e + n]));
          let c = o / Math.sqrt(e * s + 1e-12);
          c > a && ((a = c), (i = n));
        }
        if (a > 0.55 && i) {
          let e = n / i,
            t = 69 + 12 * Math.log2(e / 440),
            r = (((Math.round(t) - s) % 12) + 12) % 12,
            a = 99,
            o = Math.round(t);
          for (let e = -1; e <= 1; e++)
            for (let n of c) {
              let i = Math.round(t) - r + n + e * 12;
              Math.abs(i - t) < a && ((a = Math.abs(i - t)), (o = i));
            }
          g = (2 ** ((o - t) / 12)) ** l;
        }
      }
    }
    ((h += (g - h) * (0.15 + u * 0.8)), (m[e] = h));
  }
  let g = new Float32Array(i),
    _ = o,
    v = [0, 0.5];
  for (let e = 0; e < i; e++) {
    let t = m[Math.min(p - 1, Math.floor(e / a))],
      n = 0;
    for (let a = 0; a < 2; a++) {
      ((v[a] += (1 - t) / _), (v[a] -= Math.floor(v[a])));
      let o = v[a] * _,
        s = e - o,
        c = Math.floor(s),
        l = s - c,
        u = Math.sin(Math.PI * v[a]),
        d = u * u,
        f = c >= 0 && c < i ? r[c] : 0,
        p = c + 1 >= 0 && c + 1 < i ? r[c + 1] : 0;
      n += (f * (1 - l) + p * l) * d;
    }
    g[e] = n;
  }
  let y = new AudioBuffer({ length: i, numberOfChannels: 1, sampleRate: n });
  return (y.copyToChannel(g, 0), y);
}
function Ee(e, t) {
  if (!e || e.keep) return;
  let n = e.g.gain;
  (n.cancelAndHoldAtTime ? n.cancelAndHoldAtTime(t) : (n.cancelScheduledValues(t), n.setValueAtTime(n.value, t)), n.setTargetAtTime(0, t, Math.max(0.002, e.R / 4)));
  let r = t + e.R * 1.6 + 0.06;
  e.srcs.forEach((e) => {
    try {
      e.stop(r);
    } catch {}
  });
}
function De(e, t, n, r) {
  let i = r ? 1760 : 1320,
    a = S(e, `square`, i, n, 0.05),
    o = b(e, 0);
  (C(a, x(e, `bandpass`, i, 3), o, t), ie(o, n, r ? 0.5 : 0.3, 0.03));
}
function Oe(e) {
  let t = new AudioBuffer({ length: e.length, numberOfChannels: e.numberOfChannels, sampleRate: e.sampleRate });
  for (let n = 0; n < e.numberOfChannels; n++) {
    let r = e.getChannelData(n),
      i = t.getChannelData(n),
      a = r.length;
    for (let e = 0; e < a; e++) i[e] = r[a - 1 - e];
  }
  return t;
}
function ke(e, t, n, r, i, a = 0, o = 1) {
  if (!i) return;
  let s = (r.rate || 1) * o,
    c = Math.min(6, r.copies || 0),
    l = b(e, 1 / Math.sqrt(1 + c));
  l.connect(t);
  for (let t = 0; t <= c; t++) {
    let o = e.createBufferSource();
    if (((o.buffer = i), (o.playbackRate.value = s), o.connect(l), t)) {
      o.detune.value = (r.spread || 12) * (t % 2 ? 1 : -1) * Math.ceil(t / 2);
      let e = ((r.scatter || 0) / 1e3) * (0.3 + 0.7 * g(r.id || `c`, t, 1));
      o.start(n + e, Math.max(0, a * s));
    } else o.start(n, Math.max(0, a * s));
  }
}
function Ae(e, t, n, r, i, a, o, s = 1) {
  if (!r) return null;
  let c = n.p || {},
    l = r.duration,
    u = Math.max(0, Math.min(c.start || 0, 0.999)) * l,
    d = Math.max(u + 0.02, Math.min(c.end == null ? 1 : c.end, 1) * l),
    f = d - u,
    p = 2 ** ((c.tune || 0) / 12) * s,
    m = e.createBufferSource();
  ((m.buffer = r), (m.playbackRate.value = p), (m.loop = !0), (m.loopStart = u), (m.loopEnd = d));
  let h = b(e, 0);
  C(m, h, t);
  let g = o - (c.from || 0),
    _ = a,
    v = u;
  (g < 0 ? (_ = a - g) : (v = u + ((g * p) % f)),
    h.gain.setValueAtTime(0, _),
    h.gain.linearRampToValueAtTime(1, _ + Math.max(0.005, (c.fade || 0) / 1e3)),
    m.start(_, v));
  let y = { s: m, g: h };
  return (i && (i.loop = y), y);
}
function je(e, t) {
  if (e) {
    e.g.gain.setTargetAtTime(0, t, 0.02);
    try {
      e.s.stop(t + 0.2);
    } catch {}
  }
}
var Me = (e, t, n) => (t ? t.duration / (e.rate || 1) / d(n) : Math.max(4, (e.text || ``).length * 0.6));
function Ne(e) {
  if (!(e > 0)) return null;
  let t = 1 + e * 24,
    n = 2048,
    r = new Float32Array(n),
    i = Math.tanh(t);
  for (let e = 0; e < n; e++) {
    let n = (e / 2047) * 2 - 1;
    r[e] = Math.tanh(t * n) / i;
  }
  return r;
}
function Pe(e) {
  if (!(e > 0)) return null;
  let t = 4096,
    n = new Float32Array(t),
    r = 2 ** (e - 1);
  for (let e = 0; e < t; e++) {
    let t = (e / 4095) * 2 - 1;
    n[e] = Math.round(t * r) / r;
  }
  return n;
}
function Fe(e, t, n) {
  let r = e.sampleRate,
    i = Math.max(64, Math.floor(r * t)),
    a = e.createBuffer(2, i, r),
    o = 1 - Math.min(0.95, n) * 0.92;
  for (let e = 0; e < 2; e++) {
    let t = a.getChannelData(e),
      n = 777 + e * 31337,
      s = 0;
    for (let e = 0; e < i; e++) {
      n = (n * 1103515245 + 12345) & 2147483647;
      let a = n / 1073741823 - 1;
      s += (a - s) * o;
      let c = e / i;
      t[e] = s * (1 - c) ** 1.4 * Math.exp(-4 * c) * (e < r * 0.004 ? e / (r * 0.004) : 1);
    }
  }
  return a;
}
var Ie = `class D extends AudioWorkletProcessor{constructor(){super();this.f=1;this.b=0;this.c=0;this.h=[0,0];this.n=0;this.lp=[0,0];this.dl=[new Float32Array(2048),new Float32Array(2048)];this.di=0;this.port.onmessage=e=>{const m=e.data;if(m.f!=null)this.f=Math.max(1,m.f|0);if(m.b!=null)this.b=m.b;if(m.c!=null)this.c=m.c;};}
process(I,O){const i=I[0],o=O[0];if(!i||!i.length)return true;const f=this.f,q=this.b>0?Math.pow(2,this.b-1):0,c=this.c,L=o[0].length;
for(let ch=0;ch<o.length;ch++){const x=i[Math.min(ch,i.length-1)],y=o[ch],d=this.dl[ch];let h=this.h[ch],lp=this.lp[ch],n=this.n;
for(let k=0;k<L;k++){let v=x[k];if(f>1){if(n%f===0)h=v;v=h;n++;}if(q){v=Math.round(v*q)/q;}
if(c>0){const di=(this.di+k)&2047;d[di]=v;const pre=d[(di+2048-96)&2047]*0.35+d[(di+2048-230)&2047]*0.25;lp+=(v+pre*c-lp)*(0.35-0.3*c);v=v*(1-c*0.6)+lp*c*0.9;}
y[k]=v;}this.h[ch]=h;this.lp[ch]=lp;if(ch===o.length-1)this.n=n;}this.di=(this.di+L)&2047;return true;}}
registerProcessor('ggl-degrade',D);`,
  Le = new WeakMap();
function Re(e) {
  if (!e.audioWorklet) return Promise.resolve(!1);
  let t = Le.get(e);
  if (!t) {
    let n = URL.createObjectURL(new Blob([Ie], { type: `text/javascript` }));
    ((t = e.audioWorklet.addModule(n).then(
      () => !0,
      () => !1,
    )),
      Le.set(e, t));
  }
  return t;
}
function ze(e) {
  if (!(e > 0)) return null;
  let t = 1 + e * 9,
    n = 2048,
    r = new Float32Array(n),
    i = Math.tanh(t);
  for (let a = 0; a < n; a++) {
    let n = (a / 2047) * 2 - 1;
    r[a] = (Math.tanh(t * n) / i) * (1 - e * 0.15);
  }
  return r;
}
var Be = { wow: 0, flutter: 0, sat: 0, hiss: 0, drop: 0, band: `none`, srate: 1, bits: 0, codec: 0 };
function Ve(e) {
  let t = { ctx: e, params: null };
  return (
    (t.input = b(e, 1)),
    (t.sat = e.createWaveShaper()),
    (t.wd = e.createDelay(0.1)),
    (t.wd.delayTime.value = 0.02),
    (t.wl = S(e, `sine`, 0.6, 0, 1e9)),
    (t.wg = b(e, 0)),
    (t.fl = S(e, `sine`, 7.3, 0, 1e9)),
    (t.fg = b(e, 0)),
    C(t.wl, t.wg),
    C(t.fl, t.fg),
    t.wg.connect(t.wd.delayTime),
    t.fg.connect(t.wd.delayTime),
    (t.hp = x(e, `highpass`, 10, 0.7)),
    (t.lp = x(e, `lowpass`, 2e4, 0.7)),
    (t.dgIn = b(e, 1)),
    (t.dgOut = b(e, 1)),
    (t.drop = b(e, 1)),
    (t.sum = b(e, 1)),
    (t.output = t.sum),
    (t.hs = re(e, 0, 1e9)),
    (t.hf = x(e, `highpass`, 1800, 0.5)),
    (t.hg = b(e, 0)),
    C(t.hs, t.hf, t.hg, t.sum),
    C(t.input, t.sat, t.wd, t.hp, t.lp, t.dgIn),
    t.dgIn.connect(t.dgOut),
    C(t.dgOut, t.drop, t.sum),
    (t.dg = null),
    (t.dgOn = !1),
    (t.useDegrade = () => {
      if (!t.dg && e.audioWorklet)
        try {
          ((t.dg = new AudioWorkletNode(e, `ggl-degrade`, { outputChannelCount: [2] })), t.dgIn.disconnect(t.dgOut), C(t.dgIn, t.dg, t.dgOut));
        } catch {
          t.dg = null;
        }
    }),
    t
  );
}
function He(e, t, n) {
  t = Object.assign({}, Be, t || {});
  let r = n ?? e.ctx.currentTime,
    i = (e, t) => e.setTargetAtTime(t, r, 0.03),
    a = t.srate > 1 || t.bits > 0 || t.codec > 0,
    o = JSON.stringify(t);
  if (e.key === o && (!a || e.dg)) return;
  ((e.key = o), e.satK !== t.sat && ((e.sat.curve = ze(t.sat)), (e.satK = t.sat)));
  let s = t.band === `vhs`;
  (i(e.wg.gain, (t.wow + (s ? 0.25 : 0)) * 0.004), i(e.fg.gain, (t.flutter + (s ? 0.2 : 0)) * 7e-4), i(e.hg.gain, (t.hiss + (s ? 0.15 : 0)) * 0.03));
  let c = t.band === `phone` ? [300, 3400] : t.band === `radio` ? [120, 5200] : s ? [40, 9e3] : [10, 2e4];
  (i(e.hp.frequency, c[0]),
    i(e.lp.frequency, c[1]),
    a && e.useDegrade(),
    e.dg && e.dg.port.postMessage({ f: Math.round(t.srate || 1), b: t.bits || 0, c: t.codec || 0 }),
    (e.dropAmt = t.drop || 0));
}
function Ue(e, t, n, r, i) {
  if (!(r > 0)) return;
  let a = e.drop.gain,
    o = 1.4 - r,
    s = Math.floor(t / o) * o;
  for (; s < n; s += o) {
    if (s < t) continue;
    let e = g(i, Math.round(s / o), 1);
    if (e > r * 0.9) continue;
    let n = s + e * o * 0.8,
      c = 0.02 + g(i, Math.round(s / o), 2) * 0.12 * r,
      l = 0.3 + g(i, Math.round(s / o), 3) * 0.7;
    (a.setValueAtTime(1, n), a.linearRampToValueAtTime(1 - l, n + 0.006), a.setValueAtTime(1 - l, n + c), a.linearRampToValueAtTime(1, n + c + 0.02));
  }
}
function We(e) {
  let t = { ctx: e };
  return (
    (t.sum = b(e, 1)),
    (t.comp = e.createDynamicsCompressor()),
    (t.comp.threshold.value = -10),
    (t.comp.knee.value = 10),
    (t.comp.ratio.value = 3),
    (t.comp.attack.value = 0.004),
    (t.comp.release.value = 0.2),
    (t.out = b(e, 0.8)),
    (t.an = e.createAnalyser()),
    (t.an.fftSize = 2048),
    (t.tape = Ve(e)),
    (t.gate = b(e, 1)),
    C(t.sum, t.tape.input),
    C(t.tape.output, t.comp, t.out, t.gate, t.an),
    t.an.connect(e.destination),
    (t.rev = b(e, 1)),
    (t.conv = e.createConvolver()),
    (t.revRet = b(e, 1)),
    C(t.rev, t.conv, t.revRet, t.sum),
    (t.dly = b(e, 1)),
    (t.dL = e.createDelay(4)),
    (t.dR = e.createDelay(4)),
    (t.x1 = b(e, 0.4)),
    (t.x2 = b(e, 0.4)),
    (t.dlp = x(e, `lowpass`, 3800)),
    (t.mg = e.createChannelMerger(2)),
    (t.dlyRet = b(e, 1)),
    t.dly.connect(t.dL),
    t.dL.connect(t.mg, 0, 0),
    t.dL.connect(t.x1),
    t.x1.connect(t.dR),
    t.dR.connect(t.mg, 0, 1),
    t.dR.connect(t.x2),
    C(t.x2, t.dlp, t.dL),
    C(t.mg, t.dlyRet, t.sum),
    (t.fbF = x(e, `bandpass`, 900, 1.2)),
    (t.fbG = b(e, 0)),
    (t.fbL = e.createDynamicsCompressor()),
    (t.fbL.threshold.value = -8),
    (t.fbL.knee.value = 0),
    (t.fbL.ratio.value = 20),
    (t.fbL.attack.value = 0.001),
    (t.fbL.release.value = 0.08),
    t.dlyRet.connect(t.fbF),
    t.revRet.connect(t.fbF),
    C(t.fbF, t.fbG, t.fbL, t.dly),
    (t.irKey = ``),
    t
  );
}
function Ge(e, t) {
  let n = t.fx,
    r = e.ctx.currentTime,
    i = n.size.toFixed(2) + `/` + n.damp.toFixed(2);
  i !== e.irKey && ((e.conv.buffer = Fe(e.ctx, n.size, n.damp)), (e.irKey = i));
  let a = Math.min(3.9, d(t) * (n.dsteps || 3));
  (e.dL.delayTime.setTargetAtTime(a, r, 0.02),
    e.dR.delayTime.setTargetAtTime(a, r, 0.02),
    e.x1.gain.setTargetAtTime(n.fb, r, 0.02),
    e.x2.gain.setTargetAtTime(n.fb, r, 0.02),
    e.revRet.gain.setTargetAtTime(n.rev == null ? 1 : n.rev, r, 0.02),
    e.dlyRet.gain.setTargetAtTime(n.dly == null ? 1 : n.dly, r, 0.02),
    e.out.gain.setTargetAtTime(t.master, r, 0.02),
    e.fbG.gain.setTargetAtTime(n.feed || 0, r, 0.02),
    e.fbF.frequency.setTargetAtTime(n.feedHz || 900, r, 0.02),
    He(e.tape, t.tape));
}
function Ke(e) {
  if (!(e > 0)) return null;
  let t = 1 + e * 60,
    n = 4096,
    r = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let n = ((i / 4095) * 2 - 1) * t;
    ((n = n > 1 ? 1 : n < -1 ? -1 : n), (r[i] = n * (1 - e * 0.35)));
  }
  return r;
}
function qe(e) {
  if (!(e > 0)) return null;
  let t = 1 + e * 7,
    n = 4096,
    r = new Float32Array(n);
  for (let e = 0; e < n; e++) {
    let n = (e / 4095) * 2 - 1;
    r[e] = Math.sin((n * t * Math.PI) / 2) * 0.9;
  }
  return r;
}
function Je(e, t) {
  let n = { ctx: e };
  return (
    (n.input = b(e, 1)),
    (n.drive = e.createWaveShaper()),
    (n.fuzz = e.createWaveShaper()),
    (n.fold = e.createWaveShaper()),
    (n.crush = e.createWaveShaper()),
    (n.ring = b(e, 1)),
    (n.ringOsc = e.createOscillator()),
    (n.ringAmt = b(e, 0)),
    n.ringOsc.connect(n.ringAmt),
    n.ringAmt.connect(n.ring.gain),
    n.ringOsc.start(),
    (n.dry = b(e, 1)),
    (n.wet = b(e, 0)),
    (n.vol = b(e, 0.8)),
    (n.pan = e.createStereoPanner()),
    (n.sR = b(e, 0)),
    (n.sD = b(e, 0)),
    (n.c1 = e.createDelay(0.05)),
    (n.c2 = e.createDelay(0.05)),
    (n.c1.delayTime.value = 0.012),
    (n.c2.delayTime.value = 0.019),
    (n.l1 = e.createOscillator()),
    (n.l2 = e.createOscillator()),
    (n.l1.frequency.value = 0.63),
    (n.l2.frequency.value = 0.97),
    (n.lg1 = b(e, 0.003)),
    (n.lg2 = b(e, 0.004)),
    C(n.l1, n.lg1),
    C(n.l2, n.lg2),
    n.lg1.connect(n.c1.delayTime),
    n.lg2.connect(n.c2.delayTime),
    n.l1.start(),
    n.l2.start(),
    (n.cm = e.createChannelMerger(2)),
    (n.hp = x(e, `highpass`, 20, 0.7)),
    (n.lp = x(e, `lowpass`, 2e4, 0.7)),
    (n.tape = Ve(e)),
    C(n.input, n.drive, n.fuzz, n.fold, n.crush, n.ring, n.hp, n.lp, n.tape.input),
    n.tape.output.connect(n.dry),
    n.tape.output.connect(n.c1),
    n.tape.output.connect(n.c2),
    n.c1.connect(n.cm, 0, 0),
    n.c2.connect(n.cm, 0, 1),
    n.cm.connect(n.wet),
    n.dry.connect(n.vol),
    n.wet.connect(n.vol),
    C(n.vol, n.pan, t.sum),
    n.pan.connect(n.sR),
    n.pan.connect(n.sD),
    n.sR.connect(t.rev),
    n.sD.connect(t.dly),
    (n.st = {}),
    (n.key = {}),
    n
  );
}
function Ye(e, t, n) {
  let r = e.ctx.currentTime,
    i = (e, t) => e.setTargetAtTime(t, r, 0.015);
  (e.key.drive !== t.drive && ((e.drive.curve = Ne(t.drive)), (e.key.drive = t.drive)),
    e.key.crush !== t.crush && ((e.crush.curve = Pe(t.crush)), (e.key.crush = t.crush)),
    e.key.fuzz !== t.fuzz && ((e.fuzz.curve = Ke(t.fuzz)), (e.key.fuzz = t.fuzz)),
    e.key.fold !== t.fold && ((e.fold.curve = qe(t.fold)), (e.key.fold = t.fold)),
    i(e.ring.gain, 1 - (t.ring || 0)),
    i(e.ringAmt.gain, t.ring || 0),
    i(e.ringOsc.frequency, t.ringHz || 60),
    i(e.dry.gain, 1 - (t.chorus || 0) * 0.5),
    i(e.wet.gain, (t.chorus || 0) * 0.9),
    i(e.vol.gain, n ? t.vol : 0),
    i(e.pan.pan, t.pan || 0),
    i(e.sR.gain, t.rev || 0),
    i(e.sD.gain, t.dly || 0),
    i(e.hp.frequency, t.hp || 20),
    i(e.lp.frequency, t.lp || 2e4),
    He(e.tape, t.tape));
}
function Xe(e, t, n, r) {
  if (!t.auto) return;
  let i = (e, t, n) => {
    e.setValueAtTime(t, n);
  };
  for (let a in t.auto) {
    let o = t.auto[a];
    if (o && o.length)
      for (let [s, c] of o) {
        let o = Math.max(0, r(s));
        a === `vol`
          ? i(e.vol.gain, n ? c : 0, o)
          : a === `mute`
            ? i(e.vol.gain, c ? 0 : n ? t.vol : 0, o)
            : a === `pan`
              ? i(e.pan.pan, c, o)
              : a === `rev`
                ? i(e.sR.gain, c, o)
                : a === `dly`
                  ? i(e.sD.gain, c, o)
                  : a === `chorus`
                    ? (i(e.dry.gain, 1 - c * 0.5, o), i(e.wet.gain, c * 0.9, o))
                    : a === `ring`
                      ? (i(e.ring.gain, 1 - c, o), i(e.ringAmt.gain, c, o))
                      : a === `ringHz`
                        ? i(e.ringOsc.frequency, c, o)
                        : a === `hp`
                          ? i(e.hp.frequency, c, o)
                          : a === `lp` && i(e.lp.frequency, c, o);
      }
  }
}
var Ze = (e) => {
  let t = e.tracks.some((e) => e.solo);
  return (e) => !e.mute && (!t || e.solo);
};
function Qe(e, t, n, r, i) {
  let a = n.p || {},
    o = {};
  return (
    (r.drone = o),
    (o.sum = b(e, 0.35)),
    (o.lp = x(e, `lowpass`, a.cut || 4e3, a.res || 1)),
    (o.g = b(e, 1)),
    C(o.sum, o.lp, o.g, t),
    (o.hz = a.hz || 55),
    (o.o = S(e, a.wave || `sawtooth`, o.hz, i, 1e9)),
    (o.o2 = S(e, a.wave === `sine` ? `sine` : `sawtooth`, o.hz, i, 1e9)),
    (o.o2.detune.value = a.det == null ? 9 : a.det),
    (o.sub = S(e, `square`, o.hz / 2, i, 1e9)),
    (o.subG = b(e, a.sub || 0)),
    (o.og = b(e, 1)),
    (o.o2g = b(e, 0.7)),
    C(o.o, o.og, o.sum),
    C(o.o2, o.o2g, o.sum),
    C(o.sub, o.subG, o.sum),
    (o.m = S(e, `sine`, o.hz * (a.fmRatio || 1.5), i, 1e9)),
    (o.mg = b(e, (a.fm || 0) * o.hz * 2)),
    C(o.m, o.mg),
    o.mg.connect(o.o.frequency),
    o.mg.connect(o.o2.frequency),
    (o.l1 = S(e, `sine`, 0.037 + m(n.id) * 7e-4, i, 1e9)),
    (o.l2 = S(e, `triangle`, 0.011 + m(n.id) * 3e-4, i, 1e9)),
    (o.lg = b(e, (a.drift || 0) * 90)),
    C(o.l1, o.lg),
    o.l2.connect(o.lg),
    o.lg.connect(o.o.detune),
    o.lg.connect(o.o2.detune),
    o.lg.connect(o.sub.detune),
    (o.n = e.createBufferSource()),
    (o.n.buffer = pe(e, a.noise || `white`)),
    (o.n.loop = !0),
    (o.ng = b(e, a.noiseAmt || 0)),
    (o.nf = x(e, `bandpass`, a.noiseHz || 2e3, a.noiseQ || 0.5)),
    C(o.n, o.nf, o.ng, o.sum),
    o.n.start(i),
    (o.srcs = [o.o, o.o2, o.sub, o.m, o.l1, o.l2, o.n]),
    o
  );
}
function $e(e, t, n, r = 0.15) {
  if (!e) return;
  let i = Math.max(8, t.hz || 55),
    a = (e, t) => e.setTargetAtTime(t, n, r);
  (a(e.o.frequency, i),
    a(e.o2.frequency, i),
    a(e.sub.frequency, i / 2),
    a(e.m.frequency, i * (t.fmRatio || 1.5)),
    a(e.mg.gain, (t.fm || 0) * i * 2),
    a(e.o2.detune, t.det == null ? 9 : t.det),
    a(e.subG.gain, t.sub || 0),
    a(e.lg.gain, (t.drift || 0) * 90),
    a(e.lp.frequency, t.cut || 4e3),
    a(e.lp.Q, t.res || 1),
    a(e.ng.gain, t.noiseAmt || 0),
    a(e.nf.frequency, t.noiseHz || 2e3),
    a(e.nf.Q, t.noiseQ || 0.5),
    e.o.type !== (t.wave || `sawtooth`) && (e.o.type = t.wave || `sawtooth`));
}
function et(e, t, n, r) {
  if (!e) return;
  let i = v(t);
  ([e.o, e.o2].forEach((e) => e.frequency.setTargetAtTime(i, n, r)), e.sub.frequency.setTargetAtTime(i / 2, n, r), e.m.frequency.setTargetAtTime(i * e.ratio, n, r));
}
function tt(e, t) {
  e &&
    (e.g.gain.setTargetAtTime(0, t, 0.03),
    e.srcs.forEach((e) => {
      try {
        e.stop(t + 0.3);
      } catch {}
    }));
}
var w = (e) => e.kind === `voice` || e.kind === `mic`;
function nt(e, t) {
  let n = [],
    r = e.len > 0 ? e.len : 0,
    i = w(e) ? (e.clips || []).map((e) => ({ c: e })) : (e.notes || []).map((e) => ({ nt: e }));
  for (let e of i) {
    let i = e.c ? e.c.s : e.nt.s;
    if (!(i == null || i < 0)) {
      if (!r || r >= t) n.push(Object.assign({ s: i }, e));
      else for (let a = i; a < t && !(i >= r); a += r) n.push(Object.assign({ s: a }, e));
    }
  }
  return n;
}
function rt(e) {
  let t = e.bars * 16,
    n = new Map(),
    r = (e, t) => {
      let r = n.get(e);
      (r || n.set(e, (r = [])), r.push(t));
    };
  for (let n of e.tracks)
    for (let e of nt(n, t)) {
      let t = Math.floor(e.s);
      r(t, { tr: n, c: e.c, nt: e.nt, s: e.s, off: e.s - t });
    }
  return n;
}
function it(e, t) {
  if (!e || !e.length) return;
  if (t < e[0][0]) return e[0][1];
  let n = 0,
    r = e.length - 1;
  for (; n < r;) {
    let i = (n + r + 1) >> 1;
    e[i][0] <= t ? (n = i) : (r = i - 1);
  }
  return e[n][1];
}
function at(e, t) {
  if (!e.auto) return e;
  let n = null;
  for (let r in e.auto) {
    let i = it(e.auto[r], t);
    i === void 0 || r.startsWith(`tape.`) || (n || ((n = Object.assign({}, e)), (n.p = Object.assign({}, e.p))), r.startsWith(`p.`) ? (n.p[r.slice(2)] = i) : (n[r] = i));
  }
  return n || e;
}
function ot(e, t, n, r, i, a, o, s = 0) {
  let c = n.tr,
    l = d(i),
    u = i.speed || 1,
    f = n.s == null ? c : at(c, n.s);
  if (n.c) {
    ke(e, t, r, n.c, a.voice(n.c), s, u);
    return;
  }
  let p = n.nt,
    m = Math.max(0.1, p.l || 1) * l,
    h = p.v == null ? 0.8 : p.v;
  if (f.kind === `drums`) {
    let i = f.p.broken || 0;
    if (i > 0 && n.s != null) {
      let a = g(f.id, Math.round(n.s * 4), p.n);
      if (a < i * 0.3) return;
      if (a < i * 0.5) {
        let i = 2 + Math.floor(g(f.id, p.n, Math.round(n.s)) * 3);
        for (let n = 0; n < i; n++) ae(e, t, p.n, r + (n * l) / i, h * (1 - n * 0.18), f.p, o, u);
        return;
      }
      if (a < i * 0.75) {
        let i = Object.assign({}, f.p, { tune: (f.p.tune || 0) + (g(f.id, p.n + 3, Math.round(n.s)) - 0.5) * 14 });
        return ae(e, t, p.n, r, h, i, o, u);
      }
    }
    return ae(e, t, p.n, r, h, f.p, o, u);
  }
  if (f.kind === `synth`) return ye(e, t, r, m, p.n, h, f.p, u);
  if (f.kind === `strings`) return be(e, t, r, m, p.n, h, f.p, u);
  if (f.kind === `keys`) return he(e, t, r, m, p.n, h, f.p, u);
  if (f.kind === `sampler`) return xe(e, t, r, m, p.n, h, f.p, a.sample(f), u);
  if (f.kind === `drone`) {
    if (o && o.drone) {
      let e = v(p.n) * u,
        t = o.drone,
        n = Math.max(0.005, f.p.glide == null ? 0.2 : f.p.glide);
      ([t.o, t.o2].forEach((t) => t.frequency.setTargetAtTime(e, r, n)),
        t.sub.frequency.setTargetAtTime(e / 2, r, n),
        t.m.frequency.setTargetAtTime(e * (f.p.fmRatio || 1.5), r, n),
        t.mg.gain.setTargetAtTime((f.p.fm || 0) * e * 2, r, n));
    }
    return null;
  }
}
function st(e, t) {
  let n = [];
  if (!e) return n;
  for (let r of String(e).split(/[,;\n]+/)) {
    let e = r.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?(?:\s*[x×]\s*(\d+))?$/i);
    if (!e) continue;
    let i = Math.max(1, Math.min(t, +e[1])),
      a = Math.max(i, Math.min(t, e[2] ? +e[2] : i)),
      o = Math.max(1, Math.min(64, e[3] ? +e[3] : 1));
    for (let e = 0; e < o; e++) n.push([(i - 1) * 16, a * 16]);
  }
  return n;
}
var ct = (e) => e.reduce((e, [t, n]) => e + (n - t), 0);
async function lt(e, t, n, r, i = 44100, a = 3, o = 1, s = null) {
  let c = d(e),
    l = e.bars * 16,
    u = s && s.length ? s.slice() : [];
  if (!u.length) for (let e = 0; e < o; e++) u.push([n, r]);
  let f = (e.events || []).slice().sort((e, t) => e.s - t.s),
    p = -1;
  {
    let e = 0;
    outer: for (let t = 0; t < u.length; t++) {
      let [n, r] = u[t];
      for (let i of f)
        if (i.kind === `end` && i.s >= n && i.s < r) {
          ((p = e + (i.s - n)), (u = u.slice(0, t + 1)), (u[t] = [n, i.s]));
          break outer;
        }
      e += r - n;
    }
  }
  let m = ct(u) * c + (p >= 0 ? 0.05 : a),
    g = new OfflineAudioContext(2, Math.ceil(m * i), i);
  await Re(g);
  let v = We(g);
  Ge(v, e);
  let y = Ze(e),
    ee = {},
    te = (e) => (e - u[0][0]) * c;
  for (let r of e.tracks) {
    let i = Je(g, v);
    (Ye(i, at(r, n), y(r)),
      (ee[r.id] = i),
      Xe(i, r, y(r), te),
      Ue(i.tape, 0, m, (r.tape || {}).drop || 0, r.id),
      r.kind === `drone` && $e(Qe(g, i.input, r, i.st, 0), Object.assign({}, r.p, { hz: (r.p.hz || 55) * (e.speed || 1) }), 0, 0.001),
      r.kind === `loop` && Ae(g, i.input, r, t.sample(r), i.st, 0, n * c, e.speed || 1));
  }
  Ue(v.tape, 0, m, (e.tape || {}).drop || 0, `master`);
  let ne = rt(e);
  for (let r of e.tracks)
    if (w(r))
      for (let i of nt(r, l)) {
        let a = i.c,
          o = t.voice(a);
        if (!o || i.s >= n) continue;
        let s = Me(a, o, e);
        i.s + s > n && ke(g, ee[r.id].input, Math.max(0, h(r, 0)), a, o, (n - i.s) * c, e.speed || 1);
      }
  let b = 0;
  for (let [n, r] of u) {
    for (let i = n; i < r; i++) {
      let r = (b + i - n) * c;
      for (let e of f)
        if (e.kind === `stop` && e.s === i) {
          let t = v.gate.gain,
            n = Math.max(1, e.len || 4) * c;
          (t.setValueAtTime(1, r), t.linearRampToValueAtTime(0, r + 0.004), t.setValueAtTime(0, r + n), t.linearRampToValueAtTime(1, r + n + 0.004));
        }
      let a = ne.get(i);
      if (!a) continue;
      let o = r + _(e, i);
      for (let n of a) {
        let r = ee[n.tr.id],
          a = Math.max(0, o + n.off * c + h(n.tr, i * c));
        ot(g, r.input, n, a, e, t, r.st);
      }
    }
    b += r - n;
  }
  return g.startRendering();
}
function ut(e, t, n) {
  let r = Math.max(1, n - t),
    i = new AudioBuffer({ length: r, numberOfChannels: e.numberOfChannels, sampleRate: e.sampleRate });
  for (let n = 0; n < e.numberOfChannels; n++) i.getChannelData(n).set(e.getChannelData(n).subarray(t, t + r));
  return i;
}
function dt(e, t, n = 2e-4) {
  let r = t;
  for (let t = 0; t < e.numberOfChannels; t++) {
    let i = e.getChannelData(t);
    for (let e = i.length - 1; e > r; e--)
      if (Math.abs(i[e]) > n) {
        r = e;
        break;
      }
  }
  let i = Math.min(e.length, r + Math.floor(e.sampleRate * 0.1));
  return i < e.length ? ut(e, 0, i) : e;
}
function ft(e, t = 0.98) {
  let n = e.numberOfChannels,
    r = e.length,
    i = e.sampleRate,
    a = [],
    o = 0;
  for (let t = 0; t < n; t++) {
    let n = e.getChannelData(t);
    a.push(n);
    for (let e = 0; e < r; e++) {
      let t = Math.abs(n[e]);
      t > o && (o = t);
    }
  }
  let s = o > t ? t / o : 1,
    c = new ArrayBuffer(44 + r * n * 2),
    l = new DataView(c),
    u = (e, t) => {
      for (let n = 0; n < t.length; n++) l.setUint8(e + n, t.charCodeAt(n));
    };
  (u(0, `RIFF`),
    l.setUint32(4, 36 + r * n * 2, !0),
    u(8, `WAVE`),
    u(12, `fmt `),
    l.setUint32(16, 16, !0),
    l.setUint16(20, 1, !0),
    l.setUint16(22, n, !0),
    l.setUint32(24, i, !0),
    l.setUint32(28, i * n * 2, !0),
    l.setUint16(32, n * 2, !0),
    l.setUint16(34, 16, !0),
    u(36, `data`),
    l.setUint32(40, r * n * 2, !0));
  let d = 44;
  for (let e = 0; e < r; e++)
    for (let t = 0; t < n; t++) {
      let n = Math.max(-1, Math.min(1, a[t][e] * s));
      (l.setInt16(d, n < 0 ? n * 32768 : n * 32767, !0), (d += 2));
    }
  return { blob: new Blob([c], { type: `audio/wav` }), peak: o, scaled: s < 1 };
}
function pt(e, t = 0.004, n = 0.008) {
  if (!e) return e;
  let r = e.getChannelData(0),
    i = r.length,
    a = Math.floor(n * e.sampleRate),
    o = 0;
  for (; o < i && Math.abs(r[o]) < t;) o++;
  let s = i - 1;
  for (; s > o && Math.abs(r[s]) < t;) s--;
  if (((o = Math.max(0, o - a)), (s = Math.min(i - 1, s + a * 4)), s - o < 64 || (o === 0 && s === i - 1))) return e;
  let c = new AudioBuffer({ length: s - o + 1, numberOfChannels: 1, sampleRate: e.sampleRate });
  c.getChannelData(0).set(r.subarray(o, s + 1));
  let l = c.getChannelData(0),
    u = Math.min(64, l.length >> 2);
  for (let e = 0; e < u; e++) ((l[e] *= e / u), (l[l.length - 1 - e] *= e / u));
  return c;
}
function mt(e) {
  let t = new DataView(e),
    n = 12,
    r = 22050,
    i = 1,
    a = 16,
    o = null,
    s = 0;
  for (; n + 8 <= t.byteLength;) {
    let e = String.fromCharCode(t.getUint8(n), t.getUint8(n + 1), t.getUint8(n + 2), t.getUint8(n + 3)),
      c = t.getUint32(n + 4, !0);
    if (e === `fmt `) ((i = t.getUint16(n + 10, !0)), (r = t.getUint32(n + 12, !0)), (a = t.getUint16(n + 22, !0)));
    else if (e === `data`) {
      ((o = n + 8), (!c || o + c > t.byteLength) && (c = t.byteLength - o), (s = c));
      break;
    }
    n += 8 + c + (c & 1);
  }
  if (o == null || a !== 16) return null;
  let c = Math.floor(s / 2 / i);
  if (!c) return null;
  let l = new AudioBuffer({ length: c, numberOfChannels: 1, sampleRate: r }),
    u = l.getChannelData(0);
  for (let e = 0; e < c; e++) {
    let n = 0;
    for (let r = 0; r < i; r++) n += t.getInt16(o + (e * i + r) * 2, !0);
    u[e] = n / i / 32768;
  }
  return l;
}
var ht = window.FS_CONFIG || {},
  T = t(ht.url, ht.key, { auth: { persistSession: !0, autoRefreshToken: !0, detectSessionInUrl: !1, lock: (e, t, n) => n() } }),
  gt = new URLSearchParams(location.search).get(`id`) || ``,
  _t = `xnihil-media`,
  vt = 52428800,
  yt = `/x-nihil/`,
  E = (e) => document.querySelector(e),
  bt = (e) => Array.from(document.querySelectorAll(e)),
  xt = () => Math.random().toString(36).slice(2, 9),
  D = (e, t, n) => Math.max(t, Math.min(n, e)),
  O = (e) => String(e ?? ``).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  St = (e) => JSON.parse(JSON.stringify(e)),
  Ct = `"IBM Plex Mono",ui-monospace,Menlo,monospace`,
  wt = r(yt),
  Tt = i.map((e) => [e[0], e[1] + `, ` + e[2] + `, ` + e[3]]),
  Et = {
    en: `en_GB-jenny_dioco-medium`,
    "en-us": `en_US-lessac-medium`,
    "en-rp": `en_GB-alan-medium`,
    "en-sc": `en_GB-alba-medium`,
    it: `it_IT-paola-medium`,
    fr: `fr_FR-siwis-medium`,
    de: `de_DE-thorsten-medium`,
    es: `es_ES-davefx-medium`,
    pt: `pt_PT-tugão-medium`,
    la: `it_IT-riccardo-x_low`,
  },
  Dt = [`#ff5a5a`, `#ff9a3c`, `#f5d33a`, `#8fd14f`, `#2fcfae`, `#3fb0ff`, `#7b78ff`, `#d26dff`, `#ff6cb5`, `#c9a970`, `#8da0ad`, `#58e0ff`],
  Ot = {
    voice: `#ff6cb5`,
    mic: `#ff5a5a`,
    synth: `#3fb0ff`,
    strings: `#7b78ff`,
    keys: `#2fcfae`,
    drums: `#ff9a3c`,
    sampler: `#8fd14f`,
    loop: `#f5d33a`,
    drone: `#8da0ad`,
  },
  kt = (e) => e.color || Ot[e.kind] || `#8da0ad`,
  At = [
    { id: `rev`, name: `A reverb`, col: `#9aa7b2` },
    { id: `dly`, name: `B delay`, col: `#9aa7b2` },
    { id: `master`, name: `master`, col: `#5b6670` },
  ],
  jt = {
    voice: `voice`,
    mic: `microphone`,
    synth: `synth`,
    strings: `strings`,
    keys: `cheap keyboard`,
    drums: `drums`,
    sampler: `sampler`,
    drone: `drone`,
    loop: `loop`,
  },
  Mt = [
    [`en`, `english`],
    [`en-us`, `american english`],
    [`en-rp`, `english, received pronunciation`],
    [`en-sc`, `scottish english`],
    [`it`, `italiano`],
    [`fr`, `français`],
    [`de`, `deutsch`],
    [`es`, `español`],
    [`pt`, `português`],
    [`la`, `latina`],
  ],
  Nt = [
    [``, `plain`],
    [`klatt`, `klatt`],
    [`klatt2`, `klatt 2`],
    [`klatt3`, `klatt 3`],
    [`m1`, `male 1`],
    [`m2`, `male 2`],
    [`m3`, `male 3`],
    [`m4`, `male 4`],
    [`m5`, `male 5`],
    [`m6`, `male 6`],
    [`m7`, `male 7`],
    [`f1`, `female 1`],
    [`f2`, `female 2`],
    [`f3`, `female 3`],
    [`f4`, `female 4`],
    [`f5`, `female 5`],
    [`croak`, `croak`],
    [`whisper`, `whisper`],
    [`whisperf`, `whisper, female`],
  ],
  Pt = [
    [`sawtooth`, `saw`],
    [`square`, `square`],
    [`triangle`, `triangle`],
    [`sine`, `sine`],
  ],
  Ft = {
    voice: { lang: `en`, variant: ``, pitch: 50, speed: 150, gap: 0, amp: 100, rate: 1 },
    mic: { gain: 1, drive: 0, monitor: !0 },
    synth: { w1: `sawtooth`, w2: `square`, semi: -12, det: 7, mix: 0.35, cut: 700, res: 5, env: 0.55, fd: 0.22, a: 0.004, d: 0.22, s: 0.5, r: 0.12, vib: 0 },
    strings: { spread: 12, oct: 0.3, bright: 2600, a: 0.6, r: 1.1, s: 0.9, vib: 8 },
    drums: { kit: `808`, tune: 0, decay: 1, tone: 0.5, broken: 0, lv: [1, 0.9, 0.8, 0.55, 0.55, 0.8, 0.8, 0.7] },
    sampler: {
      mode: `pitch`,
      root: 60,
      tune: 0,
      start: 0,
      end: 1,
      loop: !1,
      rev: !1,
      gate: !1,
      a: 0.003,
      r: 0.08,
      cut: 18e3,
      stretch: 1,
      gsize: 80,
      gdens: 20,
      gspray: 0.05,
      gscan: 1,
    },
    keys: { inst: `epiano`, det: 6, bright: 0.5, rel: 0.4 },
    drone: {
      wave: `sawtooth`,
      hz: 55,
      det: 9,
      sub: 0.3,
      fm: 0,
      fmRatio: 1.5,
      drift: 0.3,
      cut: 2500,
      res: 1,
      glide: 0.2,
      noise: `white`,
      noiseAmt: 0,
      noiseHz: 2e3,
      noiseQ: 0.5,
    },
    loop: { start: 0, end: 1, tune: 0, rev: !1, from: 0, fade: 20, stretch: 1 },
  },
  It = {
    voice: { vol: 0.9, rev: 0.12, dly: 0.08 },
    mic: { vol: 0.9, rev: 0.1, dly: 0 },
    keys: { vol: 0.7, rev: 0.18, dly: 0.05 },
    drone: { vol: 0.6, rev: 0.2, dly: 0.05 },
    loop: { vol: 0.8, rev: 0.05, dly: 0 },
    synth: { vol: 0.7, rev: 0.08, dly: 0.05 },
    strings: { vol: 0.55, rev: 0.3, dly: 0, chorus: 0.7 },
    drums: { vol: 0.85, rev: 0.06, dly: 0 },
    sampler: { vol: 0.8, rev: 0.1, dly: 0.1 },
  },
  Lt = {
    synth: {
      bass: { w1: `sawtooth`, w2: `square`, semi: -12, det: 7, mix: 0.35, cut: 600, res: 6, env: 0.5, fd: 0.2, a: 0.004, d: 0.2, s: 0.45, r: 0.1, vib: 0 },
      lead: { w1: `sawtooth`, w2: `sawtooth`, semi: 0, det: 11, mix: 0.5, cut: 2400, res: 3, env: 0.3, fd: 0.3, a: 0.01, d: 0.3, s: 0.8, r: 0.25, vib: 12 },
      pluck: { w1: `square`, w2: `triangle`, semi: 12, det: 4, mix: 0.3, cut: 1100, res: 4, env: 0.8, fd: 0.12, a: 0.002, d: 0.18, s: 0, r: 0.2, vib: 0 },
      organ: { w1: `sine`, w2: `square`, semi: 12, det: 0, mix: 0.25, cut: 5e3, res: 0.7, env: 0, fd: 0.2, a: 0.01, d: 0.1, s: 1, r: 0.05, vib: 6 },
      acid: { w1: `sawtooth`, w2: `sawtooth`, semi: 0, det: 0, mix: 0, cut: 260, res: 15, env: 0.9, fd: 0.15, a: 0.002, d: 0.12, s: 0.3, r: 0.06, vib: 0 },
      chip: { w1: `square`, w2: `square`, semi: 12, det: 0, mix: 0.2, cut: 12e3, res: 0.7, env: 0, fd: 0.2, a: 0.002, d: 0.08, s: 0.7, r: 0.03, vib: 0 },
    },
    strings: {
      ensemble: { spread: 12, oct: 0.3, bright: 2600, a: 0.6, r: 1.1, s: 0.9, vib: 8 },
      slow: { spread: 14, oct: 0.2, bright: 2e3, a: 1.8, r: 2.4, s: 1, vib: 6 },
      bright: { spread: 9, oct: 0.6, bright: 6500, a: 0.25, r: 0.8, s: 0.9, vib: 10 },
      dark: { spread: 16, oct: 0, bright: 1100, a: 0.9, r: 1.6, s: 1, vib: 4 },
      short: { spread: 8, oct: 0.3, bright: 3200, a: 0.02, r: 0.3, s: 0.5, vib: 0 },
    },
    drums: {
      808: { kit: `808`, tune: 0, decay: 1, tone: 0.5 },
      909: { kit: `909`, tune: 0, decay: 1, tone: 0.6 },
      lofi: { kit: `lofi`, tune: -2, decay: 0.8, tone: 0.3 },
    },
    sampler: {
      pitched: { mode: `pitch`, loop: !1, gate: !1 },
      sustained: { mode: `pitch`, loop: !0, gate: !0 },
      slices: { mode: `slices`, loop: !1, gate: !1 },
      grains: { mode: `grain`, gsize: 80, gdens: 24, gspray: 0.04, gscan: 1, a: 0.3, r: 0.6 },
      frozen: { mode: `grain`, gsize: 120, gdens: 30, gspray: 0.02, gscan: 0, a: 0.8, r: 1.2 },
    },
    keys: Object.fromEntries(ce.map(([e, t]) => [t, { inst: e }])),
    drone: {
      low: { wave: `sawtooth`, hz: 41, det: 7, sub: 0.5, fm: 0, drift: 0.2, cut: 900, res: 2, noiseAmt: 0 },
      metal: { wave: `square`, hz: 110, det: 14, sub: 0, fm: 0.8, fmRatio: 2.76, drift: 0.5, cut: 6e3, res: 4, noiseAmt: 0.05 },
      sine: { wave: `sine`, hz: 220, det: 3, sub: 0.2, fm: 0, drift: 0.1, cut: 8e3, res: 0.7, noiseAmt: 0 },
      wind: { wave: `sine`, hz: 55, det: 0, sub: 0, fm: 0, drift: 0.6, cut: 300, res: 0.5, noise: `pink`, noiseAmt: 0.9, noiseHz: 600, noiseQ: 0.8 },
      static: { wave: `sine`, hz: 55, det: 0, sub: 0, fm: 0, drift: 0, cut: 200, res: 0.5, noise: `white`, noiseAmt: 1, noiseHz: 3e3, noiseQ: 0.3 },
      crackle: { wave: `sine`, hz: 55, det: 0, sub: 0, fm: 0, drift: 0, cut: 100, res: 0.5, noise: `crackle`, noiseAmt: 1, noiseHz: 2500, noiseQ: 0.4 },
    },
  },
  Rt = {
    "boom bap": { 0: [0, 7, 10], 1: [4, 12], 3: [0, 2, 4, 6, 8, 10, 12], 4: [14] },
    "four on the floor": { 0: [0, 4, 8, 12], 2: [4, 12], 3: [0, 4, 8, 12], 4: [2, 6, 10, 14] },
    electro: { 0: [0, 10], 2: [4, 12], 3: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 7: [7] },
    breakbeat: { 0: [0, 2, 10, 11], 1: [4, 7, 9, 12, 15], 3: [0, 2, 4, 6, 8, 10, 12, 14] },
    "half time": { 0: [0, 3, 11], 1: [8], 3: [0, 2, 4, 6, 8, 10, 12, 14], 7: [14] },
    bossa: { 0: [0, 3, 4, 7, 8, 11, 12, 15], 7: [0, 3, 6, 10, 13], 3: [0, 2, 4, 6, 8, 10, 12, 14] },
  },
  zt = [
    [1, `a sixteenth`],
    [2, `an eighth`],
    [4, `a beat`],
    [8, `two beats`],
    [16, `a bar`],
    [32, `two bars`],
  ],
  Bt = [
    [0.45, `soft`],
    [0.75, `normal`],
    [1, `loud`],
  ],
  k = null,
  A = {
    cur: null,
    clip: null,
    zoom: 18,
    len: 2,
    vel: 0.75,
    follow: !0,
    pat: `boom bap`,
    rep: 2,
    scrolled: {},
    oct: {},
    rec: !1,
    click: !1,
    q: 1,
    tool: `draw`,
    sel: { notes: new Set(), clips: new Set(), tracks: new Set(), region: null },
  },
  j = A.sel;
function M(e, t = {}) {
  let n = It[e];
  return Object.assign(
    {
      id: xt(),
      kind: e,
      name: e,
      vol: n.vol,
      pan: 0,
      mute: !1,
      solo: !1,
      rev: n.rev,
      dly: n.dly,
      drive: 0,
      crush: 0,
      ring: 0,
      ringHz: 60,
      chorus: n.chorus || 0,
      hp: 20,
      lp: 2e4,
      len: 0,
      nudge: 0,
      drift: 0,
      tape: Object.assign({}, Be),
      auto: {},
      p: St(Ft[e]),
      notes: [],
      clips: e === `voice` || e === `mic` ? [] : void 0,
      sample: null,
    },
    t,
  );
}
function Vt(e) {
  return ((e.at ??= 0), (e.atKey ??= 0), (e.atScale ||= `major`), (e.atSpeed ??= 0.5), (e.copies ??= 0), (e.spread ??= 25), (e.scatter ??= 60), (e.rate ??= 1), e);
}
function Ht(e, t, n) {
  return Object.assign({ id: xt(), s: t, text: n }, St(e.p));
}
function Ut() {
  let e = {
      v: 1,
      mode: `ggl`,
      bpm: 92,
      bars: 8,
      swing: 0.12,
      speed: 1,
      loop: { on: !0, a: 0, b: 8 },
      master: 0.8,
      fx: { size: 2.4, damp: 0.5, rev: 1, dsteps: 3, fb: 0.35, dly: 1, feed: 0, feedHz: 900 },
      tape: Object.assign({}, Be),
      video: null,
      order: ``,
      events: [],
      tracks: [],
    },
    t = M(`voice`, { name: `voice` });
  [
    [0, `I am very proud of you.`],
    [32, `Good job.`],
    [64, `I quite like it.`],
    [96, `Keep going.`],
  ].forEach(([e, n]) => t.clips.push(Ht(t, e, n)));
  let n = M(`drums`, { name: `drums` });
  Gt(n, `boom bap`, e.bars);
  let r = [45, 41, 48, 43],
    i = [
      [57, 60, 64],
      [53, 57, 60],
      [55, 60, 64],
      [55, 59, 62],
    ],
    a = M(`synth`, { name: `bass` });
  for (let t = 0; t < e.bars; t++) {
    let e = r[Math.floor(t / 2) % 4],
      n = t * 16;
    [
      [0, e, 3],
      [6, e, 2],
      [8, e + 12, 1],
      [10, e, 2],
      [14, e + 7, 2],
    ].forEach(([e, t, r]) => a.notes.push({ s: n + e, l: r, n: t, v: e === 0 ? 0.9 : 0.7 }));
  }
  let o = M(`strings`, { name: `strings` });
  for (let t = 0; t < e.bars / 2; t++) i[t % 4].forEach((e) => o.notes.push({ s: t * 32, l: 32, n: e, v: 0.7 }));
  return (e.tracks.push(t, n, a, o), e);
}
var Wt = {
  muzak: () => {
    let e = Ut();
    ((e.bpm = 104), (e.swing = 0.08), (e.tracks = []), (e.fx.size = 1.2), (e.fx.rev = 0.8));
    let t = M(`keys`, { name: `electric piano` });
    ((t.p.inst = `epiano`), (t.rev = 0.3));
    let n = [
      [60, 64, 67, 71],
      [57, 60, 64, 67],
      [62, 65, 69, 72],
      [55, 59, 62, 67],
    ];
    for (let r = 0; r < e.bars; r++) {
      let e = n[r % 4],
        i = r * 16;
      [
        [0, 3],
        [6, 2],
        [10, 3],
      ].forEach(([n, r]) => e.forEach((e, a) => t.notes.push({ s: i + n, l: r, n: e, v: a === 0 ? 0.55 : 0.5 })));
    }
    let r = M(`keys`, { name: `slap bass` });
    ((r.p.inst = `slapbass`), (r.vol = 0.75));
    let i = [48, 45, 50, 43];
    for (let t = 0; t < e.bars; t++) {
      let e = i[t % 4],
        n = t * 16;
      [
        [0, e, 2],
        [3, e, 1],
        [6, e + 7, 2],
        [8, e, 2],
        [11, e + 12, 1],
        [14, e + 7, 2],
      ].forEach(([e, t, i]) => r.notes.push({ s: n + e, l: i, n: t, v: e === 0 ? 0.85 : 0.65 }));
    }
    let a = M(`drums`, { name: `brushes` });
    ((a.p.kit = `lofi`), (a.p.tone = 0.3), (a.vol = 0.55), Gt(a, `bossa`, e.bars));
    let o = M(`keys`, { name: `strings` });
    ((o.p.inst = `gmstrings`), (o.vol = 0.4), (o.rev = 0.45));
    for (let t = 0; t < e.bars / 2; t++) n[t % 4].slice(0, 3).forEach((e) => o.notes.push({ s: t * 32, l: 32, n: e + 12, v: 0.5 }));
    let s = M(`keys`, { name: `pan flute` });
    ((s.p.inst = `panflute`),
      (s.vol = 0.55),
      (s.rev = 0.4),
      (s.dly = 0.25),
      [
        [2, 76, 3],
        [6, 79, 2],
        [8, 83, 6],
        [18, 81, 2],
        [20, 79, 4],
        [26, 76, 6],
        [40, 74, 3],
        [44, 77, 2],
        [46, 81, 8],
        [66, 79, 2],
        [68, 76, 10],
        [98, 72, 4],
        [104, 74, 2],
        [106, 76, 8],
      ].forEach(([e, t, n]) => s.notes.push({ s: e, l: n, n: t, v: 0.6 })));
    let c = M(`voice`, { name: `announcement` });
    return (
      c.clips.push(Ht(c, 16, `Thank you for holding. Your call is important to us.`), Ht(c, 80, `Please stay on the line.`)),
      (c.vol = 0.8),
      (c.tape.band = `phone`),
      e.tracks.push(t, r, a, o, s, c),
      e
    );
  },
  "hold music": () => {
    let e = Wt.muzak();
    return (
      (e.bpm = 88),
      (e.tape.band = `phone`),
      (e.tape.hiss = 0.3),
      (e.tape.codec = 0.6),
      e.tracks.forEach((e) => {
        e.rev = Math.min(1, e.rev + 0.2);
      }),
      e
    );
  },
  "noise set": () => {
    let e = Ut();
    ((e.bpm = 40), (e.bars = 8), (e.loop.on = !0), (e.tracks = []), (e.fx.feed = 0.6), (e.fx.feedHz = 700), (e.fx.fb = 0.7), (e.fx.dsteps = 6));
    let t = M(`drone`, { name: `drone` });
    (Object.assign(t.p, Lt.drone.low), (t.drive = 0.4), (t.fuzz = 0.3));
    let n = M(`drone`, { name: `static` });
    (Object.assign(n.p, Lt.drone.static), (n.vol = 0.35), (n.dly = 0.5));
    let r = M(`drums`, { name: `broken machine` });
    ((r.p.kit = `808`), (r.p.broken = 0.7), (r.p.decay = 1.8), (r.drive = 0.6), (r.fold = 0.3), (r.len = 13), Gt(r, `half time`, 1), (r.tape.sat = 0.6));
    let i = M(`mic`, { name: `mic` });
    return ((i.p.drive = 0.8), (i.p.gain = 2), (i.dly = 0.6), (i.rev = 0.5), (i.fuzz = 0.4), e.tracks.push(t, n, r, i), (e.tape.sat = 0.5), (e.tape.wow = 0.2), e);
  },
  empty: () => {
    let e = Ut();
    return ((e.tracks = []), (e.bars = 8), (e.loop = { on: !0, a: 0, b: 8 }), e);
  },
  "small demo": () => Ut(),
  "slow ballad, one loop": () => {
    let e = Ut();
    ((e.bpm = 72),
      (e.bars = 16),
      (e.swing = 0),
      (e.speed = 0.96),
      (e.tracks = []),
      (e.loop = { on: !0, a: 0, b: 16 }),
      Object.assign(e.fx, { size: 3.6, damp: 0.7, rev: 1, dsteps: 6, fb: 0.45, dly: 0.8 }),
      Object.assign(e.tape, { wow: 0.25, flutter: 0.1, sat: 0.35, hiss: 0.2 }));
    let t = M(`loop`, { name: `drop a record here` });
    ((t.p.tune = -3), (t.vol = 0.7), (t.lp = 4500), (t.tape.wow = 0.3));
    let n = M(`strings`, { name: `strings, far` });
    (Object.assign(n.p, Lt.strings.dark), (n.vol = 0.45), (n.rev = 0.6), (n.lp = 3200), (n.chorus = 0.5));
    let r = [
      [45, 52, 56],
      [41, 48, 53],
      [43, 50, 55],
      [45, 52, 57],
    ];
    for (let e = 0; e < 8; e++) r[e % 4].forEach((t) => n.notes.push({ s: e * 32, l: 32, n: t, v: 0.6 }));
    let i = M(`synth`, { name: `bass` });
    (Object.assign(i.p, Lt.synth.bass, { cut: 380 }), (i.vol = 0.6));
    let a = [33, 29, 31, 33];
    for (let e = 0; e < 16; e++) {
      let t = a[Math.floor(e / 2) % 4],
        n = e * 16;
      i.notes.push({ s: n, l: 6, n: t, v: 0.85 }, { s: n + 10, l: 3, n: t, v: 0.6 });
    }
    let o = M(`drums`, { name: `drums, soft` });
    (Object.assign(o.p, { kit: `lofi`, tone: 0.25, decay: 0.9, broken: 0.12 }), (o.vol = 0.42), (o.tape.sat = 0.4), (o.nudge = 18), Gt(o, `half time`, 16));
    let s = M(`voice`, { name: `voice, low` });
    return (
      Object.assign(s.p, { variant: `m3`, pitch: 28, speed: 118, gap: 6, rate: 0.96 }),
      (s.rev = 0.35),
      (s.dly = 0.25),
      (s.vol = 0.85),
      [
        [16, `I quite like it.`],
        [72, `Good job.`],
        [136, `I am very proud of you.`],
        [200, `Keep going.`],
      ].forEach(([e, t]) => s.clips.push(Ht(s, e, t))),
      (e.events = [{ s: 192, kind: `stop`, len: 10 }]),
      e.tracks.push(t, n, i, o, s),
      e
    );
  },
  "sirens, strings sliding": () => {
    let e = Ut();
    ((e.bpm = 60),
      (e.bars = 16),
      (e.swing = 0),
      (e.speed = 0.94),
      (e.tracks = []),
      (e.loop = { on: !0, a: 0, b: 16 }),
      Object.assign(e.fx, { size: 4, damp: 0.4, rev: 1, feed: 0.2, feedHz: 500 }),
      Object.assign(e.tape, { wow: 0.45, flutter: 0.25, sat: 0.2 }));
    let t = M(`drone`, { name: `siren` });
    (Object.assign(t.p, { wave: `sawtooth`, hz: 110, det: 14, sub: 0.3, fm: 0, drift: 0.25, cut: 1800, res: 3, glide: 2.5, noiseAmt: 0 }),
      (t.vol = 0.5),
      (t.rev = 0.5),
      [
        [32, 58],
        [64, 55],
        [96, 59],
        [128, 56],
        [160, 61],
        [192, 57],
        [224, 54],
      ].forEach(([e, n]) => t.notes.push({ s: e, l: 4, n, v: 0.8 })));
    let n = M(`drone`, { name: `second siren` });
    (Object.assign(n.p, { wave: `sawtooth`, hz: 164.8, det: 22, sub: 0, fm: 0, drift: 0.3, cut: 1400, res: 2, glide: 3.5, noiseAmt: 0 }),
      (n.vol = 0.4),
      (n.rev = 0.6),
      [
        [48, 65],
        [112, 63],
        [176, 66],
        [240, 62],
      ].forEach(([e, t]) => n.notes.push({ s: e, l: 4, n: t, v: 0.8 })));
    let r = M(`strings`, { name: `strings, slow` });
    (Object.assign(r.p, Lt.strings.slow, { spread: 24, a: 2.2, r: 3, vib: 14, bright: 1700 }), (r.vol = 0.5), (r.rev = 0.55), (r.chorus = 0.9));
    let i = [
      [55, 56, 60],
      [54, 57, 59],
      [56, 57, 61],
      [53, 58, 60],
    ];
    for (let e = 0; e < 4; e++) i[e].forEach((t, n) => r.notes.push({ s: e * 64 + n * 10, l: 64 - n * 10, n: t, v: 0.65 }));
    let a = M(`drums`, { name: `pulse` });
    (Object.assign(a.p, { kit: `lofi`, decay: 1.6, tone: 0.2, broken: 0.2 }), (a.vol = 0.5), (a.tape.flutter = 0.4), (a.hp = 60));
    for (let e = 0; e < 16; e++) {
      let t = e * 16;
      a.notes.push({ s: t, l: 1, n: 0, v: 0.9 }, { s: t + 6, l: 1, n: 0, v: 0.6 }, { s: t + 8, l: 1, n: 1, v: 0.5 });
    }
    let o = M(`voice`, { name: `whispers` });
    return (
      Object.assign(o.p, { variant: `whisperf`, pitch: 70, speed: 120, gap: 10 }),
      (o.rev = 0.7),
      (o.dly = 0.3),
      (o.vol = 0.8),
      [
        [8, `Keep going.`],
        [96, `I quite like it.`],
        [176, `Good job.`],
      ].forEach(([e, t]) => {
        let n = Ht(o, e, t);
        (Object.assign(n, { at: 0.8, atKey: 9, atScale: `chromatic`, atSpeed: 0.3, copies: 3, spread: 40, scatter: 140 }), o.clips.push(n));
      }),
      e.tracks.push(t, n, r, a, o),
      e
    );
  },
  "voice in pieces": () => {
    let e = Ut();
    ((e.bpm = 84),
      (e.bars = 16),
      (e.swing = 0.2),
      (e.tracks = []),
      (e.loop = { on: !0, a: 0, b: 16 }),
      (e.order = `1-8 x2, 9-16, 5-6 x4`),
      Object.assign(e.fx, { size: 2.2, dsteps: 5, fb: 0.6, dly: 1 }),
      Object.assign(e.tape, { bits: 10, srate: 2, codec: 0.3 }));
    let t = M(`voice`, { name: `cut up` });
    (Object.assign(t.p, { variant: `f3`, pitch: 60, speed: 170, gap: 2 }),
      (t.rev = 0.3),
      (t.dly = 0.45),
      (t.vol = 0.9),
      [
        [0, `Good.`],
        [5, `job.`],
        [11, `I quite like it.`],
        [16, `Good job.`],
        [22, `proud`],
        [26, `of you`],
        [35, `I quite`],
        [40, `like`],
        [44, `it.`],
        [64, `I am very proud of you.`],
        [96, `good good good`],
        [112, `job`],
        [130, `like it like it`],
        [160, `Keep going.`],
        [200, `going`],
        [220, `going going`],
      ].forEach(([e, n], r) => {
        let i = Ht(t, e, n);
        (Object.assign(i, { at: 1, atKey: 2, atScale: `pentatonic`, atSpeed: 1, copies: 2, spread: 60, scatter: 180, rate: r % 2 ? 0.9 : 1.1 }), t.clips.push(i));
      }));
    let n = M(`sampler`, { name: `grains of the voice` });
    (Object.assign(n.p, Lt.sampler.grains, { gspray: 0.08, gscan: 0.5, root: 60 }), (n.vol = 0.6), (n.rev = 0.4));
    let r = t.clips[0];
    n.sample = { kind: `voice`, clipId: r.id, clip: Ri(r), name: `“Good.”` };
    let i = [60, 63, 67, 70, 58];
    [2, 3, 6, 7, 10, 11, 14, 15].forEach((e, t) => [0, 3, 7, 12].forEach((r, a) => n.notes.push({ s: e * 16 + r, l: 3, n: i[(t + a) % i.length], v: 0.8 })));
    let a = M(`keys`, { name: `choir` });
    (Object.assign(a.p, { inst: `choir`, det: 30, bright: 0.3, rel: 1.2 }), (a.vol = 0.5), (a.rev = 0.6));
    let o = [
      [57, 60, 64],
      [55, 59, 62],
      [53, 57, 60],
      [52, 55, 59],
    ];
    for (let e = 0; e < 8; e++) o[e % 4].forEach((t) => a.notes.push({ s: e * 32, l: 28, n: t, v: 0.6 }));
    let s = M(`drums`, { name: `drums, out of step` });
    (Object.assign(s.p, { kit: `lofi`, broken: 0.5, decay: 0.6, tone: 0.4 }), (s.len = 7), (s.crush = 0.3), (s.vol = 0.6), Gt(s, `breakbeat`, 1));
    let c = M(`synth`, { name: `sub` });
    (Object.assign(c.p, Lt.synth.bass, { cut: 260 }), (c.vol = 0.6));
    let l = [33, 31, 29, 28];
    for (let e = 0; e < 8; e++) {
      let t = l[e % 4],
        n = e * 32;
      c.notes.push({ s: n, l: 8, n: t, v: 0.85 }, { s: n + 24, l: 4, n: t, v: 0.6 });
    }
    return (
      (e.events = [
        { s: 96, kind: `stop`, len: 6 },
        { s: 200, kind: `stop`, len: 3 },
      ]),
      e.tracks.push(t, n, a, s, c),
      e
    );
  },
  "cheap keyboard, deadpan": () => {
    let e = Ut();
    ((e.bpm = 98),
      (e.bars = 16),
      (e.swing = 0),
      (e.tracks = []),
      (e.loop = { on: !0, a: 0, b: 16 }),
      Object.assign(e.fx, { size: 0.9, rev: 0.5, dly: 0.6, dsteps: 3, fb: 0.3 }),
      Object.assign(e.tape, { bits: 12, srate: 2, codec: 0.4 }));
    let t = M(`drums`, { name: `preset rhythm` });
    (Object.assign(t.p, { kit: `909`, tone: 0.3, decay: 0.55, lv: [1, 0.7, 0.6, 0.4, 0.4, 0.6, 0.6, 0.5] }),
      (t.vol = 0.6),
      (t.crush = 0.35),
      (t.nudge = 22),
      (t.drift = 0.25),
      Gt(t, `four on the floor`, 16));
    let n = M(`keys`, { name: `organ chords` });
    (Object.assign(n.p, { inst: `organ`, det: 18, bright: 0.7, rel: 0.2 }), (n.vol = 0.55));
    let r = [57, 60, 64, 67],
      i = [55, 59, 62, 67];
    for (let e = 0; e < 16; e++) {
      let t = e % 2 ? i : r,
        a = e * 16;
      [0, 4, 8, 12].forEach((e) => t.forEach((t) => n.notes.push({ s: a + e, l: 3, n: t, v: 0.5 })));
    }
    let a = M(`synth`, { name: `bass pluck` });
    (Object.assign(a.p, Lt.synth.pluck, { semi: 0, cut: 900 }), (a.vol = 0.65));
    for (let e = 0; e < 16; e++) {
      let t = e % 2 ? 43 : 45,
        n = e * 16;
      [
        [0, 2],
        [3, 1],
        [6, 2],
        [8, 2],
        [11, 1],
        [14, 2],
      ].forEach(([e, r]) => a.notes.push({ s: n + e, l: r, n: t, v: e === 0 ? 0.9 : 0.7 }));
    }
    let o = M(`keys`, { name: `bells` });
    (Object.assign(o.p, { inst: `bells`, det: 0, bright: 0.5, rel: 0.8 }),
      (o.vol = 0.4),
      (o.rev = 0.4),
      [
        [2, 76, 4],
        [18, 74, 2],
        [20, 72, 6],
        [40, 79, 2],
        [44, 76, 8],
        [72, 74, 4],
        [100, 72, 6],
        [136, 76, 2],
        [140, 79, 6],
        [168, 74, 8],
        [200, 72, 6],
        [232, 69, 12],
      ].forEach(([e, t, n]) => o.notes.push({ s: e, l: n, n: t, v: 0.6 })));
    let s = M(`voice`, { name: `deadpan` });
    return (
      Object.assign(s.p, { variant: `f1`, pitch: 40, speed: 128, gap: 4 }),
      (s.rev = 0.05),
      (s.dly = 0.1),
      (s.vol = 0.9),
      (s.nudge = 50),
      [
        [16, `I am very proud of you. Good job.`],
        [80, `I quite like it.`],
        [144, `Keep going.`],
        [208, `Good job.`],
      ].forEach(([e, t]) => s.clips.push(Ht(s, e, t))),
      e.tracks.push(t, n, a, o, s),
      e
    );
  },
  "operating system": () => {
    let e = Ut();
    ((e.bpm = 112),
      (e.bars = 16),
      (e.swing = 0.05),
      (e.tracks = []),
      (e.loop = { on: !0, a: 0, b: 16 }),
      Object.assign(e.fx, { size: 1.6, rev: 0.9, dly: 0.5 }),
      (e.tape.codec = 0.2));
    let t = M(`drums`, { name: `device sounds` });
    (Object.assign(t.p, { kit: `device`, decay: 1, tone: 0.6 }), (t.vol = 0.7), (t.rev = 0.3));
    for (let e = 0; e < 16; e++) {
      let n = e * 16;
      ([0, 2, 4, 6, 8, 10, 12, 14].forEach((e) => t.notes.push({ s: n + e, l: 1, n: 4, v: 0.5 })),
        [4, 12].forEach((e) => t.notes.push({ s: n + e, l: 1, n: 7, v: 0.7 })),
        t.notes.push({ s: n, l: 1, n: 0, v: 0.8 }, { s: n + 8, l: 1, n: 5, v: 0.7 }),
        e % 2 && t.notes.push({ s: n + 6, l: 1, n: 6, v: 0.6 }),
        e % 4 == 0 && t.notes.push({ s: n, l: 1, n: 2, v: 0.9 }),
        e % 4 == 3 && t.notes.push({ s: n, l: 1, n: 3, v: 0.8 }),
        e === 8 && t.notes.push({ s: n, l: 1, n: 1, v: 0.9 }));
    }
    let n = [
        [60, 64, 67, 71],
        [62, 65, 69, 72],
        [57, 60, 64, 67],
        [59, 62, 65, 69],
      ],
      r = M(`keys`, { name: `strings` });
    (Object.assign(r.p, { inst: `gmstrings`, det: 6, bright: 0.5, rel: 0.6 }), (r.vol = 0.45), (r.rev = 0.5));
    for (let e = 0; e < 8; e++) n[e % 4].forEach((t) => r.notes.push({ s: e * 32, l: 32, n: t + 12, v: 0.5 }));
    let i = M(`keys`, { name: `brass` });
    (Object.assign(i.p, { inst: `brass`, det: 6, bright: 0.6, rel: 0.3 }), (i.vol = 0.4), (i.rev = 0.3));
    for (let e = 0; e < 16; e++) {
      let t = n[Math.floor(e / 2) % 4],
        r = e * 16;
      [
        [0, 3],
        [6, 2],
      ].forEach(([e, n]) => t.slice(0, 3).forEach((t) => i.notes.push({ s: r + e, l: n, n: t, v: 0.55 })));
    }
    let a = M(`keys`, { name: `bells` });
    (Object.assign(a.p, { inst: `bells`, det: 0, bright: 0.6, rel: 0.6 }), (a.vol = 0.4), (a.rev = 0.4));
    for (let e = 0; e < 16; e++) {
      let t = n[Math.floor(e / 2) % 4],
        r = e * 16;
      [0, 4, 8, 12].forEach((e, n) => a.notes.push({ s: r + e, l: 3, n: t[n % t.length] + 12, v: 0.5 }));
    }
    let o = M(`voice`, { name: `announcement` });
    return (
      Object.assign(o.p, { variant: ``, pitch: 55, speed: 150 }),
      (o.vol = 0.85),
      (o.rev = 0.2),
      [
        [32, `Welcome.`],
        [96, `You have one new message.`],
        [160, `Your call is important to us.`],
        [224, `Good job.`],
      ].forEach(([e, t]) => o.clips.push(Ht(o, e, t))),
      e.tracks.push(t, r, i, a, o),
      e
    );
  },
};
function Gt(e, t, n) {
  let r = Rt[t];
  if (r) {
    e.notes = [];
    for (let t = 0; t < n; t++)
      for (let n in r)
        for (let i of r[n]) {
          let r = +n,
            a = 0.8;
          (r === 3 && (a = i % 4 == 0 ? 0.7 : 0.45), r === 0 && i === 0 && (a = 0.95), e.notes.push({ s: t * 16 + i, l: 1, n: r, v: a }));
        }
  }
}
var N = () => k.tracks.find((e) => e.id === A.cur) || null,
  Kt = () => {
    let e = N();
    return (e && w(e) && e.clips.find((e) => e.id === A.clip)) || null;
  },
  qt = (e) => (e.rec ? e.name || `take` : e.text || ``),
  P = () => k.bars * 16;
function Jt(e) {
  return Ze(k)(e);
}
var Yt = [],
  Xt = [];
function F() {
  (Yt.push(JSON.stringify(k)), Yt.length > 60 && Yt.shift(), (Xt.length = 0));
}
function Zt(e = !0) {
  let t = e ? Yt : Xt,
    n = e ? Xt : Yt;
  t.length &&
    (n.push(JSON.stringify(k)),
    (k = JSON.parse(t.pop())),
    j.notes.clear(),
    (j.region = null),
    N() || (A.cur = k.tracks[0] ? k.tracks[0].id : null),
    Kt() || (A.clip = null),
    _n(),
    $a(),
    Q());
}
var Qt = null,
  $t = 0,
  en = new Map();
function tn() {
  return (
    Qt ||
      ((Qt = new Worker(yt + `ggl/voice-worker.js`)),
      (Qt.onmessage = (e) => {
        let t = e.data,
          n = en.get(t.id);
        n && (en.delete(t.id), t.ok ? n.res(t.wav) : n.rej(Error(t.error)));
      }),
      (Qt.onerror = () => {
        for (let e of en.values()) e.rej(Error(`the voice did not start`));
        (en.clear(), (Qt = null));
      })),
    Qt
  );
}
function nn(e) {
  return new Promise((t, n) => {
    let r = ++$t;
    (en.set(r, { res: t, rej: n }), tn().postMessage(Object.assign({ id: r }, e)));
  });
}
var rn = new Map(),
  an = (e) => [e.text, e.lang, e.variant, e.pitch, e.speed, e.gap, e.amp, e.engine || ``, e.pv || ``, e.pspeed || 1, e.ppitch || 0].join(``),
  on = new Map();
function sn(e) {
  let t = on.get(e.id);
  return t
    ? t.p || Promise.resolve(t.buf)
    : ((t = { buf: null }),
      on.set(e.id, t),
      (t.p = (
        e.path
          ? T.storage
              .from(_t)
              .download(e.path)
              .then(async ({ data: e, error: n }) => {
                if (n) throw n;
                return ((t.buf = await hn(await e.arrayBuffer())), H(), t.buf);
              })
          : Promise.resolve(null)
      ).catch(() => ($(`a take could not be loaded.`), null))),
      t.p);
}
function cn(e) {
  if (e.rec) return sn(e);
  let t = an(e),
    n = rn.get(t);
  if (!n) {
    ((n = { buf: null }), rn.set(t, n));
    let r =
      e.engine === `piper`
        ? wt
            .speak(
              (e.text || ``).trim() || ` `,
              { engine: `piper`, voice: e.pv || Et[e.lang] || `en_US-lessac-medium`, speed: e.pspeed || 1, pitch: e.ppitch || 0 },
              (e, t) => $(`downloading the natural voice, ` + Math.round(e / 1048576) + (t ? ` of ` + Math.round(t / 1048576) : ``) + ` MB. only the first time.`),
            )
            .then((e) => ($(``), e.wav))
        : nn({ text: (e.text || ``).trim() || ` `, lang: e.lang, variant: e.variant, pitch: e.pitch, speed: e.speed, gap: e.gap, amp: e.amp });
    n.p = r.then(
      (e) => ((n.buf = pt(mt(e))), H(), n.buf),
      (e) => ((n.err = e.message), $(`the voice could not read this: ` + e.message), null),
    );
  }
  return n.p;
}
var ln = new Map(),
  un = new Map(),
  dn = (e) => [e.at || 0, e.atKey || 0, e.atScale || `major`, e.atSpeed == null ? 0.5 : e.atSpeed].join(`|`);
function fn(e, t) {
  if (!t || !(e.at > 0)) return t;
  let n = dn(e) + `|` + t.length,
    r = un.get(e.id);
  return (
    (!r || r.key !== n) &&
      ((r = { key: n, buf: Te(t, { strength: e.at, key: e.atKey || 0, scale: e.atScale || `major`, speed: e.atSpeed == null ? 0.5 : e.atSpeed }) }), un.set(e.id, r)),
    r.buf
  );
}
var pn = {
    voice: (e) => {
      let t = e.rec ? on.get(e.id) : rn.get(an(e));
      return t ? fn(e, t.buf) : null;
    },
    sample: (e) => {
      let t = ln.get(e.id);
      if (!t || !t.buf) return null;
      let n = t.buf,
        r = e.p.stretch || 1;
      return (
        Math.abs(r - 1) > 0.001 && ((!t.str || t.strK !== r) && ((t.str = Ce(n, 1 / r)), (t.strK = r)), (n = t.str)),
        e.p.rev ? (t.revOf !== n && ((t.rev = Oe(n)), (t.revOf = n)), t.rev) : n
      );
    },
  },
  mn = null;
async function hn(e) {
  return ((mn ||= new OfflineAudioContext(1, 1, 44100)), await mn.decodeAudioData(e));
}
function gn(e) {
  return e ? (e.kind === `voice` ? `v:` + (e.clip.rec ? `rec:` + e.clip.id : an(e.clip)) : `f:` + (e.path || e.local || ``)) : ``;
}
function _n() {
  let e = [];
  for (let t of k.tracks) {
    if (w(t)) for (let n of t.clips) e.push(cn(n));
    if ((t.kind === `sampler` || t.kind === `loop`) && t.sample) {
      let n = gn(t.sample),
        r = ln.get(t.id);
      if (r && r.key === n) {
        r.p && e.push(r.p);
        continue;
      }
      let i = { key: n, buf: null };
      ln.set(t.id, i);
      let a = () => {
        (H(), A.cur === t.id && Ti());
      };
      (t.sample.kind === `voice`
        ? (i.p = cn(t.sample.clip).then((e) => {
            ((i.buf = e), a());
          }))
        : t.sample.path &&
          (i.p = T.storage
            .from(_t)
            .download(t.sample.path)
            .then(async ({ data: e, error: t }) => {
              if (t) throw t;
              ((i.buf = await hn(await e.arrayBuffer())), a());
            })
            .catch(() => $(`could not load the sound of ` + t.name + `.`))),
        i.p && e.push(i.p));
    }
  }
  return Promise.all(e);
}
var I = null,
  vn = null,
  L = {},
  R = !1,
  yn = null,
  bn = 0,
  xn = new Map(),
  Sn = 0,
  Cn = 0,
  wn = 0,
  Tn = [],
  En = 0,
  Dn = 0,
  On = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1);
function kn() {
  if (!I) {
    try {
      navigator.audioSession && (navigator.audioSession.type = `playback`);
    } catch {}
    (On && !navigator.audioSession && $(`on iphone and ipad the silent switch also silences this page: turn it off to hear the sound.`),
      (I = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: `interactive` })),
      Re(I).then(() => An()),
      (vn = We(I)));
  }
  return (I.state === `suspended` && I.resume(), An(), I);
}
function An() {
  if (!I) return;
  Ge(vn, k);
  let e = Ze(k),
    t = new Set(k.tracks.map((e) => e.id));
  for (let e in L)
    if (!t.has(e)) {
      try {
        (L[e].vol.disconnect(), L[e].pan.disconnect());
      } catch {}
      delete L[e];
    }
  for (let t of k.tracks) (L[t.id] || (L[t.id] = Je(I, vn)), Ye(L[t.id], t, e(t)));
  ya();
}
function jn(e) {
  if (!yn.g[e]) {
    let t = I.createGain();
    (t.connect(L[e].input), (yn.g[e] = t));
  }
  return yn.g[e];
}
var Mn = () => {
  let e = D(k.loop.a, 0, k.bars - 1),
    t = D(k.loop.b, e + 1, k.bars);
  return [e * 16, t * 16];
};
function Nn(e, t) {
  let n = d(k),
    r = P();
  for (let i of k.tracks)
    if (w(i) && L[i.id])
      for (let a of nt(i, r)) {
        let r = a.c,
          o = pn.voice(r);
        !o || a.s >= e || (a.s + Me(r, o, k) > e && ke(I, jn(i.id), t, r, o, (e - a.s) * n, k.speed || 1));
      }
}
var Pn = [],
  Fn = 0;
function In() {
  return k.loop.on ? [] : st(k.order, k.bars);
}
function Ln() {
  (kn(), (xn = rt(k)), (yn = { g: {} }), (R = !0), (En = 0));
  let e = Math.floor(Dn),
    [t, n] = Mn();
  if ((k.loop.on && (e < t || e >= n) && (e = t), e >= P() && (e = 0), (Pn = In()), (Fn = 0), Pn.length)) {
    let t = Pn.findIndex(([t, n]) => e >= t && e < n);
    (t < 0 && ((t = 0), (e = Pn[0][0])), (Fn = t));
  }
  let r = I.currentTime + 0.06;
  if (((Sn = e), (Cn = r), (wn = e), (Tn = [{ t: r, s: e }]), (Rn = 0), Nn(e, r), zn(e, r), Un(), clearInterval(bn), (bn = setInterval(Un, 25)), Ka(), A.rec)) {
    let t = N();
    ($(`recording into ` + (t ? t.name : `the selected track`) + `. undo takes the whole take away.`), _a() && ba(e, r));
  }
  Ra(`play`);
}
var Rn = 0;
function zn(e, t) {
  let n = d(k);
  for (let r of k.tracks) {
    let i = L[r.id];
    i &&
      (r.kind === `drone` &&
        (i.st.drone && (tt(i.st.drone, t), (i.st.drone = null)),
        (i.st.droneHeld = !1),
        (i.st.dronePrev = !1),
        $e(Qe(I, jn(r.id), r, i.st, t), Object.assign({}, r.p, { hz: (r.p.hz || 55) * (k.speed || 1) }), t, 0.001)),
      r.kind === `loop` && Ae(I, jn(r.id), r, pn.sample(r), i.st, t, e * n, k.speed || 1));
  }
}
function Bn(e) {
  for (let t in L) {
    let n = L[t].st;
    ((n.drone &&= (tt(n.drone, e), null)), (n.loop &&= (je(n.loop, e), null)));
  }
}
function Vn(e) {
  if (!R || !L[e.id]) return;
  let t = L[e.id].st,
    n = I.currentTime;
  ((t.loop &&= (je(t.loop, n), null)), Ae(I, jn(e.id), e, pn.sample(e), t, n + 0.03, z() * d(k), k.speed || 1));
}
function Hn(e) {
  if (e <= Rn) return;
  let t = Math.max(Rn, I.currentTime);
  for (let n of k.tracks) L[n.id] && n.tape && n.tape.drop > 0 && Ue(L[n.id].tape, t, e + 1, n.tape.drop, n.id);
  (k.tape && k.tape.drop > 0 && Ue(vn.tape, t, e + 1, k.tape.drop, `master`), (Rn = e + 1));
}
function Un() {
  if (!R || En) return;
  let e = I.currentTime + 0.2,
    t = d(k);
  Hn(e + 2);
  for (let n = 0; n < 512; n++) {
    let n = Cn + (Sn - wn) * t;
    if (n >= e) break;
    let r = xn.get(Sn);
    if (r)
      for (let e of r) {
        if (!L[e.tr.id]) continue;
        let r = Zi.get(e.nt || e.c);
        if (r && n < r) continue;
        let i = n + e.off * t + _(k, Sn) + h(e.tr, Sn * t);
        ot(I, jn(e.tr.id), e, Math.max(I.currentTime, i), k, pn, L[e.tr.id].st);
      }
    if ((A.click && Sn % 4 == 0 && De(I, vn.sum, n, Sn % 16 == 0), !k.loop.on && k.events && k.events.length)) {
      let e = !1;
      for (let r of k.events)
        if (r.s === Sn) {
          if (r.kind === `end`) {
            ((En = n), (e = !0));
            break;
          }
          if (r.kind === `stop`) {
            let e = vn.gate.gain,
              i = Math.max(1, r.len || 4) * t;
            (e.setValueAtTime(1, n), e.linearRampToValueAtTime(0, n + 0.004), e.setValueAtTime(0, n + i), e.linearRampToValueAtTime(1, n + i + 0.004));
          }
        }
      if (e) break;
    }
    Sn++;
    let [i, a] = Mn(),
      o = Pn.length ? Pn[Fn] : null,
      s = k.loop.on ? a : o ? o[1] : P();
    if (Sn >= s) {
      let e = Cn + (Sn - wn) * t;
      if (k.loop.on) ((Sn = i), (Cn = e), (wn = i), Tn.push({ t: e, s: i }), Tn.length > 16 && Tn.shift(), Nn(i, e), X.take && (xa(e), ba(i, e)));
      else if (o && Fn < Pn.length - 1) {
        Fn++;
        let t = Pn[Fn][0];
        ((Sn = t), (Cn = e), (wn = t), Tn.push({ t: e, s: t }), Tn.length > 16 && Tn.shift(), Nn(t, e));
      } else {
        En = e;
        break;
      }
    }
  }
}
function Wn() {
  if (!R || !I) return;
  let e = z();
  for (let t of k.tracks) {
    if (!t.auto) continue;
    let n = !1,
      r = !1;
    for (let i in t.auto) {
      if (fa.has(t.id + `|` + i)) continue;
      let a = it(t.auto[i], e);
      if (a !== void 0) {
        if (i === `mute`) !!t.mute != !!a && ((t.mute = !!a), (r = !0));
        else if (i.startsWith(`p.`)) {
          let e = i.slice(2);
          t.p[e] !== a && ((t.p[e] = a), t.id === A.cur && Gn(`t:` + i, a));
        } else t[i] !== a && ((t[i] = a), (n = !0), t.id === A.cur && Gn(`t:` + i, a));
      }
    }
    r ? (An(), Qa()) : n && L[t.id] && Ye(L[t.id], t, Jt(t));
  }
}
function Gn(e, t) {
  let n = document.querySelector(`#panel [data-b="` + e + `"]`);
  if (!n || document.activeElement === n) return;
  if (n.dataset.log) {
    let [e, r] = n.dataset.log.split(`,`).map(Number);
    n.value = Math.log(D(t, e, r) / e) / Math.log(r / e);
  } else n.value = t;
  let r = n.parentElement && n.parentElement.querySelector(`.v`);
  r && n.dataset.fmt && (r.textContent = ki(n.dataset.fmt, t));
}
function Kn() {
  if (!R || !I) return;
  let e = Cn + (Sn - wn) * d(k);
  ((Cn = e), (wn = Sn), Tn.push({ t: e, s: Sn }));
}
function z() {
  if (!R || !I) return Dn;
  let e = I.currentTime,
    t = Tn[0];
  for (let n of Tn) n.t <= e && (t = n);
  return Math.max(t.s, t.s + (e - t.t) / d(k));
}
function qn(e = !0) {
  if (R) {
    let t = z();
    ((Dn = e ? Math.floor(t) : Dn), X.take && xa(I.currentTime), Ra(`pause`));
  }
  if ((fa.clear(), I && Bn(I.currentTime), (R = !1), clearInterval(bn), (En = 0), ua && ((ua = !1), Q()), yn && I)) {
    let e = I.currentTime;
    for (let t in yn.g) {
      let n = yn.g[t];
      (n.gain.setTargetAtTime(0, e, 0.012),
        setTimeout(() => {
          try {
            n.disconnect();
          } catch {}
        }, 250));
    }
  }
  ((yn = null), Ka(), H());
}
function Jn(e) {
  let t = R;
  (t && qn(!1), (Dn = D(e, 0, P() - 1)), t ? Ln() : (H(), Ra(`seek`)));
}
function Yn(e, t, n) {
  if (!e || R) return;
  kn();
  let r = L[e.id];
  if (!r) return;
  e.kind === `drone` &&
    (r.st.drone ||
      ($e(Qe(I, r.input, e, r.st, I.currentTime), e.p, I.currentTime, 0.001),
      (r.st.dronePrev = !0),
      setTimeout(() => {
        !R && r.st.drone && r.st.dronePrev && (tt(r.st.drone, I.currentTime), (r.st.drone = null), (r.st.dronePrev = !1));
      }, 1500)));
  let i = { tr: e, nt: { s: 0, l: n || (e.kind === `strings` || e.kind === `keys` ? 6 : 2), n: t, v: A.vel } };
  ot(I, r.input, i, I.currentTime + 0.01, k, pn, r.st);
}
var Xn = null;
async function Zn(e, t) {
  kn();
  let n = await cn(e);
  if (!n) return;
  if (Xn)
    try {
      Xn.stop();
    } catch {}
  let r = I.createBufferSource();
  ((r.buffer = n), (r.playbackRate.value = e.rate || 1), r.connect(L[t.id] ? L[t.id].input : vn.sum), r.start(), (Xn = r));
}
var B = {};
function Qn() {
  let e = getComputedStyle(document.documentElement);
  for (let t of [`bg`, `ink`, `ink2`, `mute`, `faint`, `rule`, `rule2`, `blue`, `stage`]) B[t] = e.getPropertyValue(`--` + t).trim() || `#888`;
}
function $n(e, t, n) {
  let r = window.devicePixelRatio || 1,
    i = Math.max(1, Math.round(t * r)),
    a = Math.max(1, Math.round(n * r));
  ((e.width !== i || e.height !== a) && ((e.width = i), (e.height = a)), (e.style.width = t + `px`), (e.style.height = n + `px`));
  let o = e.getContext(`2d`);
  return (o.setTransform(r, 0, 0, r, 0, 0), o);
}
var er = new WeakMap();
function tr(e, t) {
  let n = er.get(e);
  if (n && n.length === t) return n;
  let r = e.getChannelData(0),
    i = r.length / t;
  n = new Float32Array(t);
  for (let e = 0; e < t; e++) {
    let t = 0,
      a = Math.floor(e * i),
      o = Math.min(r.length, Math.floor((e + 1) * i));
    for (let e = a; e < o; e++) {
      let n = Math.abs(r[e]);
      n > t && (t = n);
    }
    n[e] = t;
  }
  return (er.set(e, n), n);
}
function nr(e, t, n, r, i, a, o, s = 0, c = 1) {
  if (!t || i < 2) return;
  let l = Math.max(2, Math.round(i / Math.max(0.001, c - s))),
    u = tr(t, Math.min(l, 6e3)),
    d = Math.floor(s * u.length),
    f = Math.ceil(c * u.length);
  e.fillStyle = o;
  let p = f - d,
    m = i / Math.max(1, p),
    h = r + a / 2,
    g = 0;
  for (let e = d; e < f; e++) u[e] > g && (g = u[e]);
  let _ = g > 0 ? (a / 2 - 1) / g : 0;
  for (let t = 0; t < p; t++) {
    let r = u[d + t] * _;
    e.fillRect(n + t * m, h - r, Math.max(1, m - 0.2), Math.max(1, r * 2));
  }
}
var V = { rul: 20, lane: 52 };
function rr(e) {
  if (e.kind === `drums` || (e.kind === `sampler` && e.p.mode === `slices`)) return [0, 7];
  let t = 127,
    n = 0;
  for (let r of e.notes) (r.n < t && (t = r.n), r.n > n && (n = r.n));
  if (t > n) return [48, 72];
  if (n - t < 12) {
    let e = (t + n) / 2;
    ((t = Math.floor(e - 6)), (n = Math.ceil(e + 6)));
  }
  return [t, n];
}
function ir() {
  let e = E(`#ov`),
    t = E(`#ovc`),
    n = E(`.ov .hd`),
    r = Math.max(80, e.clientWidth - (n ? n.offsetWidth : 0) - 1),
    i = V.rul + k.tracks.length * V.lane + 1,
    a = $n(t, r, i),
    o = P(),
    s = r / o;
  if (((a.fillStyle = B.bg), a.fillRect(0, 0, r, i), k.loop.on)) {
    let [e, t] = Mn();
    ((a.fillStyle = B.rule2), a.fillRect(e * s, 0, (t - e) * s, V.rul), (a.fillStyle = B.blue), a.fillRect(e * s, V.rul - 2, (t - e) * s, 2));
  }
  ((a.font = `11px ` + Ct), (a.textBaseline = `middle`));
  let c = s * 16 >= 26 ? 1 : s * 16 >= 12 ? 4 : 8;
  for (let e = 0; e <= k.bars; e++) {
    let t = Math.round(e * 16 * s) + 0.5;
    ((a.strokeStyle = B.rule),
      a.beginPath(),
      a.moveTo(t, e % 4 == 0 ? 0 : V.rul - 6),
      a.lineTo(t, i),
      a.stroke(),
      e < k.bars && e % c === 0 && ((a.fillStyle = B.mute), a.fillText(String(e + 1), t + 4, V.rul / 2)));
  }
  k.tracks.forEach((e, t) => {
    let n = V.rul + t * V.lane,
      i = kt(e);
    if (
      ((a.fillStyle = i),
      (a.globalAlpha = e.id === A.cur ? 0.22 : 0.08),
      a.fillRect(0, n, r, V.lane),
      (a.globalAlpha = 1),
      (a.strokeStyle = B.rule),
      a.beginPath(),
      a.moveTo(0, n + 0.5),
      a.lineTo(r, n + 0.5),
      a.stroke(),
      (a.globalAlpha = Jt(e) ? 1 : 0.35),
      w(e))
    )
      for (let t of nt(e, o)) {
        let r = t.c,
          o = pn.voice(r),
          c = Me(r, o, k),
          l = t.s * s,
          u = Math.max(2, c * s),
          d = r.id === A.clip || j.clips.has(r.id) || Er(e, r.s),
          f = t.s !== r.s;
        ((a.fillStyle = d ? B.blue : i),
          (a.globalAlpha = (Jt(e) ? 1 : 0.35) * (o ? 1 : 0.55) * (f ? 0.5 : 1)),
          a.fillRect(l, n + 3, u, V.lane - 6),
          u > 24 &&
            (a.save(),
            a.beginPath(),
            a.rect(l + 3, n, u - 6, V.lane),
            a.clip(),
            (a.fillStyle = d ? `#ffffff` : `#000000`),
            (a.font = `500 11px ` + Ct),
            a.fillText(qt(r).replace(/\s+/g, ` `), l + 5, n + 12),
            (a.font = `11px ` + Ct),
            a.restore()));
      }
    else {
      let [t, r] = rr(e),
        c = Math.max(1, r - t),
        l = n + 7,
        u = V.lane - 14,
        d = e.kind === `drums` || e.p.mode === `slices`,
        f = Jt(e) ? 1 : 0.35,
        p = nt(e, o);
      if (((a.fillStyle = i), (a.globalAlpha = f), e.kind === `loop`)) a.fillRect((e.p.from || 0) * s, n + 3, Math.max(2, (o - (e.p.from || 0)) * s), V.lane - 6);
      else if (e.kind === `drone`) a.fillRect(0, n + 3, o * s, V.lane - 6);
      else {
        let e = -1,
          t = -1,
          r = () => {
            e >= 0 && a.fillRect(e * s, n + 3, Math.max(2, (t - e) * s), V.lane - 6);
          };
        for (let n of p.slice().sort((e, t) => e.s - t.s)) {
          let i = n.s + n.nt.l;
          e < 0 ? ((e = n.s), (t = i)) : n.s > t + 8 ? (r(), (e = n.s), (t = i)) : (t = Math.max(t, i));
        }
        r();
      }
      let m = e.id === A.cur;
      for (let n of p) {
        let r = n.nt,
          i = (m && j.notes.has(r)) || Er(e, r.s);
        ((a.fillStyle = i ? `#ffffff` : `#000000`), (a.globalAlpha = f * (n.s === r.s ? 0.85 : 0.4)));
        let o = d ? l + (r.n / 7) * (u - 3) : l + (1 - (r.n - t) / c) * (u - 3);
        a.fillRect(n.s * s, o, Math.max(1.5, r.l * s - 0.5), 3);
      }
    }
    if (((a.globalAlpha = 1), j.tracks.has(e.id) && ((a.fillStyle = B.blue), a.fillRect(0, n + 1, 3, V.lane - 1)), j.region && j.region.ids.includes(e.id))) {
      let e = j.region;
      ((a.fillStyle = B.blue),
        (a.globalAlpha = 0.14),
        a.fillRect(e.a * s, n + 1, Math.max(2, (e.b - e.a) * s), V.lane - 1),
        (a.globalAlpha = 1),
        (a.strokeStyle = B.blue),
        a.strokeRect(Math.round(e.a * s) + 0.5, n + 1.5, Math.max(2, (e.b - e.a) * s) - 1, V.lane - 2));
    }
  });
  for (let e of k.events || []) {
    let t = Math.round(e.s * s) + 0.5;
    ((a.strokeStyle = `#c42b17`),
      (a.lineWidth = 1.5),
      a.beginPath(),
      a.moveTo(t, 0),
      a.lineTo(t, V.rul),
      a.stroke(),
      e.kind === `stop` && ((a.fillStyle = `#c42b17`), (a.globalAlpha = 0.18), a.fillRect(t, 0, Math.max(2, (e.len || 4) * s), V.rul), (a.globalAlpha = 1)),
      (a.fillStyle = `#c42b17`),
      (a.font = `10px ` + Ct),
      a.fillText(e.kind, t + 3, V.rul - 6),
      (a.lineWidth = 1));
  }
  let l = Math.round(z() * s) + 0.5;
  ((a.strokeStyle = B.blue), (a.lineWidth = 1.5), a.beginPath(), a.moveTo(l, 0), a.lineTo(l, i), a.stroke(), (a.lineWidth = 1));
}
function ar(e) {
  let t = A.zoom,
    n = (E(`#edwrap`).clientHeight || 300) - 18 - 2;
  return e
    ? e.kind === `drums` || (e.kind === `sampler` && e.p.mode === `slices`)
      ? { mode: `grid`, rows: 8, rh: Math.floor(D(n / 8, 22, 40)), gut: 92, sw: t, rul: 18 }
      : w(e)
        ? { mode: `voice`, rows: 1, rh: Math.floor(D(n, 100, 220)), gut: 92, sw: t, rul: 18 }
        : e.kind === `loop`
          ? { mode: `none`, rows: 1, rh: Math.floor(D(n, 60, 120)), gut: 92, sw: t, rul: 18 }
          : { mode: `roll`, rows: 72, rh: 13, gut: 52, sw: t, rul: 18, hi: 95 }
    : null;
}
var or = (e) => [1, 3, 6, 8, 10].includes(((e % 12) + 12) % 12);
function sr() {
  let e = E(`#edwrap`),
    t = E(`#edc`),
    n = N(),
    r = ar(n),
    i = e.clientWidth,
    a = e.clientHeight,
    o = $n(t, i, a);
  if (((o.fillStyle = B.bg), o.fillRect(0, 0, i, a), !r)) {
    ((E(`#edsz`).style.width = `1px`),
      (E(`#edsz`).style.height = `1px`),
      (o.fillStyle = B.mute),
      (o.font = `13px ` + Ct),
      o.fillText(`add a track on the left.`, 16, 28));
    return;
  }
  let [s, l] = cr(r),
    f = e.scrollLeft,
    p = e.scrollTop,
    m = (e) => r.gut + e * r.sw - f,
    h = (e) => r.rul + e * r.rh - p,
    g = Math.max(0, Math.floor(p / r.rh)),
    _ = Math.min(r.rows - 1, Math.ceil((p + a) / r.rh));
  for (let e = g; e <= _; e++) {
    let t = h(e);
    (r.mode === `roll` && or(r.hi - e) && ((o.fillStyle = B.rule2), o.fillRect(r.gut, t, i, r.rh)),
      r.mode === `grid` && e % 2 == 1 && ((o.fillStyle = B.rule2), o.fillRect(r.gut, t, i, r.rh)),
      (o.strokeStyle = B.rule2),
      r.mode === `roll` && (r.hi - e) % 12 == 0 && (o.strokeStyle = B.rule),
      o.beginPath(),
      o.moveTo(r.gut, t + r.rh + 0.5),
      o.lineTo(i, t + r.rh + 0.5),
      o.stroke());
  }
  if (
    (n.len > 0 && n.len < P() && ((o.fillStyle = B.rule2), (o.globalAlpha = 0.6), o.fillRect(Math.max(r.gut, m(n.len)), r.rul, Math.max(0, s), l), (o.globalAlpha = 1)),
    k.loop.on)
  ) {
    let [e, t] = Mn();
    ((o.fillStyle = B.blue), (o.globalAlpha = 0.04), o.fillRect(Math.max(r.gut, m(e)), r.rul, Math.max(0, m(t) - Math.max(r.gut, m(e))), l), (o.globalAlpha = 1));
  }
  let v = Math.max(0, Math.floor(f / r.sw)),
    y = Math.min(P(), Math.ceil((f + i) / r.sw));
  for (let e = v; e <= y; e++) {
    let t = Math.round(m(e)) + 0.5;
    t < r.gut ||
      ((o.strokeStyle = e % 16 == 0 ? B.faint : e % 4 == 0 ? B.rule : B.rule2),
      !(r.sw < 10 && e % 4 != 0) && (o.beginPath(), o.moveTo(t, r.rul), o.lineTo(t, Math.min(a, l - p)), o.stroke()));
  }
  (o.save(), o.beginPath(), o.rect(r.gut, r.rul, i - r.gut, a - r.rul), o.clip());
  let ee = nt(n, P());
  if (r.mode === `none`) {
    let e = pn.sample(n),
      t = h(0) + 8,
      a = r.rh - 16,
      s = m(n.p.from || 0);
    if (((o.fillStyle = B.rule2), o.fillRect(Math.max(r.gut, s), t, Math.max(0, m(P()) - Math.max(r.gut, s)), a), e)) {
      let s = (e.duration * (n.p.end - n.p.start)) / 2 ** ((n.p.tune || 0) / 12) / d(k);
      for (let c = n.p.from || 0; c < P(); c += Math.max(0.5, s)) {
        let l = m(c),
          u = Math.max(4, s * r.sw);
        l + u < r.gut ||
          l > i ||
          (nr(o, e, Math.max(r.gut, l) + 1, t + 4, u - 2, a - 8, B.ink2, n.p.start, n.p.end),
          (o.strokeStyle = B.faint),
          o.beginPath(),
          o.moveTo(Math.round(l) + 0.5, t),
          o.lineTo(Math.round(l) + 0.5, t + a),
          o.stroke());
      }
    } else
      ((o.fillStyle = B.mute),
        (o.font = `12px ` + Ct),
        (o.textBaseline = `middle`),
        o.fillText(n.sample ? `loading…` : `no sound yet: load one on the right`, r.gut + 10, t + a / 2));
  } else if (r.mode === `grid`) {
    for (let e of ee) {
      let t = e.nt,
        a = m(e.s),
        s = h(t.n);
      a + r.sw < r.gut ||
        a > i ||
        ((o.globalAlpha = (0.3 + 0.7 * (t.v == null ? 0.8 : t.v)) * (e.s === t.s ? 1 : 0.4)),
        (o.fillStyle = j.notes.has(t) || Er(n, t.s) ? B.blue : kt(n)),
        o.fillRect(a + 2, s + 3, Math.max(2, t.l * r.sw - 4), r.rh - 6));
    }
    o.globalAlpha = 1;
  } else if (r.mode === `roll`)
    for (let e of ee) {
      let t = e.nt,
        s = m(e.s),
        c = h(r.hi - t.n),
        l = Math.max(3, t.l * r.sw - 2);
      s + l < r.gut ||
        s > i ||
        c + r.rh < r.rul ||
        c > a ||
        ((o.globalAlpha = (0.45 + 0.55 * (t.v == null ? 0.8 : t.v)) * (e.s === t.s ? 1 : 0.4)),
        (o.fillStyle = (U && U.note === t) || j.notes.has(t) || Er(n, t.s) ? B.blue : kt(n)),
        o.fillRect(s + 1, c + 1, l, r.rh - 2),
        (o.globalAlpha = 1),
        (o.fillStyle = B.bg),
        o.fillRect(s + l - 2, c + 3, 1, r.rh - 6));
    }
  else {
    ((o.font = `12px ` + Ct), (o.textBaseline = `top`));
    for (let e of ee) {
      let t = e.c,
        a = pn.voice(t),
        s = Me(t, a, k),
        c = m(e.s),
        l = Math.max(6, s * r.sw),
        u = h(0) + 10,
        d = r.rh - 20,
        f = t.id === A.clip || j.clips.has(t.id) || Er(n, t.s),
        p = e.s !== t.s;
      c + l < r.gut ||
        c > i ||
        ((o.globalAlpha = p ? 0.45 : 1),
        (o.fillStyle = kt(n)),
        (o.globalAlpha = 0.18),
        o.fillRect(c, u, l, d),
        (o.globalAlpha = 1),
        (o.strokeStyle = f ? B.blue : kt(n)),
        (o.lineWidth = f ? 2 : 1),
        o.strokeRect(c + 0.5, u + 0.5, l - 1, d - 1),
        (o.lineWidth = 1),
        a ? nr(o, a, c + 2, u + 24, l - 4, d - 30, f ? B.blue : kt(n)) : ((o.fillStyle = B.mute), o.fillText(t.rec ? `loading…` : `reading…`, c + 6, u + 30)),
        o.save(),
        o.beginPath(),
        o.rect(c + 4, u, l - 8, d),
        o.clip(),
        (o.fillStyle = B.ink),
        o.fillText(qt(t).replace(/\s+/g, ` `), c + 6, u + 6),
        o.restore(),
        (o.globalAlpha = 1));
    }
    if (n.kind === `mic` && X.take && X.take.tr === n) {
      let e = m(X.take.step),
        t = m(z());
      ((o.fillStyle = B.blue), (o.globalAlpha = 0.18), o.fillRect(e, h(0) + 10, Math.max(2, t - e), r.rh - 20), (o.globalAlpha = 1));
    }
  }
  if (A.showAuto !== !1 && n.auto) {
    let e = Object.keys(n.auto).filter((e) => n.auto[e] && n.auto[e].length),
      t = 0;
    for (let i of e) {
      let e = n.auto[i],
        s = 1 / 0,
        c = -1 / 0;
      for (let t of e) (t[1] < s && (s = t[1]), t[1] > c && (c = t[1]));
      (i === `mute` && ((s = 0), (c = 1)), c - s < 1e-9 && (--s, (c += 1)));
      let l = r.rul + 8,
        u = Math.max(20, a - r.rul - 16),
        d = (e) => l + (1 - (e - s) / (c - s)) * u;
      ((o.strokeStyle = B.blue), (o.globalAlpha = 0.55), (o.lineWidth = 1.5), o.beginPath());
      let f = d(e[0][1]);
      o.moveTo(r.gut, f);
      for (let t of e) {
        let e = m(t[0]);
        (o.lineTo(e, f), (f = d(t[1])), o.lineTo(e, f));
      }
      (o.lineTo(m(P()), f),
        o.stroke(),
        (o.globalAlpha = 1),
        (o.lineWidth = 1),
        (o.font = `10px ` + Ct),
        (o.fillStyle = B.blue),
        o.fillText(i.replace(/^p\./, ``), r.gut + 6, l + 12 + t * 12),
        t++);
    }
  }
  if (j.region && j.region.ids.includes(n.id)) {
    let e = j.region,
      t = Math.max(r.gut, m(e.a)),
      n = m(e.b);
    n > t &&
      ((o.fillStyle = B.blue),
      (o.globalAlpha = 0.08),
      o.fillRect(t, r.rul, n - t, a - r.rul),
      (o.globalAlpha = 1),
      (o.strokeStyle = B.blue),
      o.strokeRect(Math.round(t) + 0.5, r.rul + 0.5, n - t - 1, a - r.rul - 1));
  }
  if (U && U.mode === `marquee` && U.moved) {
    let e = m(Math.min(U.s0, U.s1)),
      t = m(Math.max(U.s0, U.s1)),
      n = h(Math.min(U.r0, U.r1)),
      r = h(Math.max(U.r0, U.r1) + 1);
    ((o.strokeStyle = B.blue),
      o.setLineDash([3, 3]),
      o.strokeRect(Math.round(e) + 0.5, Math.round(n) + 0.5, t - e, r - n),
      o.setLineDash([]),
      (o.fillStyle = B.blue),
      (o.globalAlpha = 0.06),
      o.fillRect(e, n, t - e, r - n),
      (o.globalAlpha = 1));
  }
  let te = Math.round(m(z())) + 0.5;
  if (
    (te >= r.gut && ((o.strokeStyle = B.blue), (o.lineWidth = 1.5), o.beginPath(), o.moveTo(te, r.rul), o.lineTo(te, a), o.stroke(), (o.lineWidth = 1)),
    o.restore(),
    (o.fillStyle = B.bg),
    o.fillRect(0, 0, i, r.rul),
    (o.strokeStyle = B.rule),
    o.beginPath(),
    o.moveTo(0, r.rul - 0.5),
    o.lineTo(i, r.rul - 0.5),
    o.stroke(),
    k.loop.on)
  ) {
    let [e, t] = Mn(),
      n = Math.max(r.gut, m(e)),
      i = m(t);
    i > n && ((o.fillStyle = B.blue), o.fillRect(n, r.rul - 3, i - n, 2));
  }
  ((o.font = `11px ` + Ct), (o.textBaseline = `middle`));
  for (let e = v - (v % 4); e <= y; e += 4) {
    let t = m(e);
    t < r.gut ||
      (e % 16 == 0
        ? ((o.fillStyle = B.ink2), o.fillText(String(e / 16 + 1), t + 3, r.rul / 2))
        : r.sw >= 12 && ((o.fillStyle = B.faint), o.fillText(`·`, t - 2, r.rul / 2)));
  }
  ((o.fillStyle = B.bg),
    o.fillRect(0, r.rul, r.gut, a),
    (o.strokeStyle = B.rule),
    o.beginPath(),
    o.moveTo(r.gut - 0.5, r.rul),
    o.lineTo(r.gut - 0.5, a),
    o.stroke(),
    (o.font = `11px ` + Ct),
    (o.textBaseline = `middle`));
  for (let e = g; e <= _; e++) {
    let t = h(e);
    if (!(t + r.rh < r.rul)) {
      if (r.mode === `grid`) ((o.fillStyle = B.ink2), o.fillText(n.kind === `drums` ? c(n)[e] : `slice ` + (e + 1), 8, t + r.rh / 2));
      else if (r.mode === `roll`) {
        let n = r.hi - e;
        (or(n) && ((o.fillStyle = B.ink2), o.fillRect(r.gut - 22, t + 1, 21, r.rh - 2)), n % 12 == 0 && ((o.fillStyle = B.ink2), o.fillText(u(n), 6, t + r.rh / 2)));
      } else
        r.mode === `none`
          ? ((o.fillStyle = B.mute), o.fillText(`goes round`, 8, t + r.rh / 2 - 8), o.fillText(`on its own`, 8, t + r.rh / 2 + 8))
          : ((o.fillStyle = B.mute),
            o.fillText(n.kind === `mic` ? `rec, then play` : `double-click`, 8, t + r.rh / 2 - 8),
            o.fillText(n.kind === `mic` ? `for a take` : `for a clip`, 8, t + r.rh / 2 + 8));
    }
  }
  ((o.fillStyle = B.bg), o.fillRect(0, 0, r.gut, r.rul));
}
function cr(e) {
  let t = e.gut + P() * e.sw,
    n = e.rul + e.rows * e.rh;
  return ((E(`#edsz`).style.width = t + `px`), (E(`#edsz`).style.height = n + `px`), [t, n]);
}
function lr() {
  let e = ar(N());
  if (!e || !A.follow || !R) return;
  let t = E(`#edwrap`),
    n = e.gut + z() * e.sw - t.scrollLeft;
  (n > t.clientWidth - 40 || n < e.gut) && (t.scrollLeft = Math.max(0, e.gut + z() * e.sw - e.gut - t.clientWidth * 0.15));
}
function ur() {
  let e = N(),
    t = ar(e);
  if (!t || t.mode !== `roll` || A.scrolled[e.id]) return;
  cr(t);
  let n = e.notes.map((e) => e.n).sort((e, t) => e - t),
    r = n.length ? n[Math.floor(n.length / 2)] : 60,
    i = E(`#edwrap`);
  ((i.scrollTop = Math.max(0, (t.hi - r) * t.rh - i.clientHeight / 2)), (A.scrolled[e.id] = !0));
}
var dr = !1;
function H() {
  dr ||
    ((dr = !0),
    requestAnimationFrame(() => {
      ((dr = !1), k && (ir(), sr(), Ja()));
    }));
}
var U = null;
function fr(e) {
  let t = N(),
    n = ar(t),
    r = E(`#edc`).getBoundingClientRect(),
    i = E(`#edwrap`),
    a = e.clientX - r.left,
    o = e.clientY - r.top,
    s = a + i.scrollLeft - n.gut,
    c = o + i.scrollTop - n.rul;
  return {
    tr: t,
    G: n,
    ox: a,
    oy: o,
    cx: s,
    cy: c,
    step: Math.floor(s / n.sw),
    stepF: s / n.sw,
    stepR: Math.round(s / n.sw),
    row: Math.floor(c / n.rh),
    add: !!(e.shiftKey || e.metaKey || e.ctrlKey),
    alt: !!e.altKey,
  };
}
function pr(e, t, n) {
  let r = t + (Number.isInteger(t) ? 0.5 : 0);
  return e.notes.find((e) => e.n === n && r >= e.s && r < e.s + Math.max(0.5, e.l));
}
function mr(e, t) {
  let n = e.tr,
    r = e.G;
  if (!n) return !1;
  if (e.oy < r.rul) return e.cx >= 0 && ((U = { mode: `ruler`, x0: e.cx, step0: e.step, moved: !1 }), !0);
  if (e.ox < r.gut) return (r.mode === `grid` && e.row >= 0 && e.row < 8 ? Yn(n, e.row) : r.mode === `roll` && e.row >= 0 && e.row < r.rows && Yn(n, r.hi - e.row), !1);
  if (e.step < 0 || e.step >= P() || r.mode === `none`) return !1;
  if (r.mode === `grid`) {
    if (e.row < 0 || e.row > 7) return;
    if (A.tool === `select` || e.add) return gr(e);
    (F(), j.notes.clear(), (j.region = null));
    let t = pr(n, e.stepF, e.row);
    return (
      t
        ? (n.notes.splice(n.notes.indexOf(t), 1), (U = { mode: `paint`, add: !1 }))
        : (n.notes.push({ s: e.step, l: 1, n: e.row, v: A.vel }), Yn(n, e.row), (U = { mode: `paint`, add: !0 })),
      (U.last = e.step + `:` + e.row),
      Xa(),
      !0
    );
  }
  if (r.mode === `roll`) {
    if (e.row < 0 || e.row >= r.rows) return !1;
    let i = r.hi - e.row,
      a = pr(n, e.stepF, i);
    if (a) {
      if ((a.s + a.l) * r.sw - e.cx < (t ? 14 : 6) && a.l * r.sw > 10 && !e.add) return (F(), (U = { mode: `resize`, note: a }), Xa(), !0);
      if (!j.notes.has(a)) Dr(a, e.add);
      else if (e.add) return (j.notes.delete(a), H(), !1);
      return hr(e, a);
    }
    if (A.tool === `select` || e.add) return gr(e);
    (F(), j.notes.clear(), (j.region = null));
    let o = { s: e.step, l: Math.min(A.len, P() - e.step), n: i, v: A.vel };
    return (n.notes.push(o), Yn(n, i), (U = { mode: `resize`, note: o, fresh: !0 }), Xa(), !0);
  }
  let i = _r(n, e);
  if (i) {
    if (!j.clips.has(i.id)) Or(i, e.add);
    else if (e.add) return (j.clips.delete(i.id), (A.clip = null), J(), H(), !1);
    return ((A.clip = i.id), J(), hr(e, null));
  }
  return A.tool === `select` || e.add ? ((A.clip = null), J(), gr(e)) : ((A.clip = null), j.clips.clear(), (j.region = null), J(), H(), !1);
}
function hr(e, t) {
  F();
  let n = Ar();
  return (
    e.alt && (n = Fr(n, 0)),
    t && Yn(e.tr, t.n),
    (U = {
      mode: `items`,
      items: n.map((e) => ({ it: e, s0: e.note ? e.note.s : e.clip.s, n0: e.note ? e.note.n : 0 })),
      step0: e.G.mode === `voice` ? e.stepR : e.step,
      n1: e.G.mode === `roll` ? e.G.hi - e.row : 0,
      moved: !1,
      dup: e.alt,
      main: t,
    }),
    H(),
    !0
  );
}
function gr(e) {
  return (
    e.add || (j.notes.clear(), j.clips.clear()),
    (j.region = null),
    (U = { mode: `marquee`, s0: e.stepF, r0: e.row, s1: e.stepF, r1: e.row, add: e.add, base: { notes: new Set(j.notes), clips: new Set(j.clips) }, moved: !1 }),
    H(),
    !0
  );
}
var _r = (e, t) =>
    e.clips
      .slice()
      .reverse()
      .find((e) => {
        let n = Me(e, pn.voice(e), k);
        return t.cx >= e.s * t.G.sw && t.cx <= (e.s + n) * t.G.sw;
      }),
  vr = (e) => (e.len > 0 && e.len < P() ? e.len : P());
function yr(e) {
  if (!U) return;
  let t = e.tr,
    n = e.G;
  if (U.mode === `ruler`) {
    if (Math.abs(e.cx - U.x0) > 5) {
      U.moved = !0;
      let t = Math.floor(Math.min(U.x0, e.cx) / n.sw / 16),
        r = Math.ceil(Math.max(U.x0, e.cx) / n.sw / 16);
      ((k.loop = { on: !0, a: D(t, 0, k.bars - 1), b: D(r, t + 1, k.bars) }), Ya(), H());
    }
  } else if (U.mode === `paint`) {
    if (e.row < 0 || e.row > 7 || e.step < 0 || e.step >= P()) return;
    let n = e.step + `:` + e.row;
    if (n === U.last) return;
    U.last = n;
    let r = pr(t, e.step, e.row);
    U.add && !r ? (t.notes.push({ s: e.step, l: 1, n: e.row, v: A.vel }), Xa()) : !U.add && r && (t.notes.splice(t.notes.indexOf(r), 1), Xa());
  } else if (U.mode === `resize`) {
    let t = D(Math.floor(e.step - U.note.s) + 1, Number.isInteger(U.note.l) ? 1 : 0.25, P() - U.note.s);
    t !== U.note.l && ((U.note.l = t), Xa());
  } else if (U.mode === `items`) {
    let r = (n.mode === `voice` ? e.stepR : e.step) - U.step0,
      i = n.mode === `roll` ? n.hi - e.row - U.n1 : 0;
    if (!r && !i && !U.moved) return;
    U.moved = !0;
    let a = n.mode === `voice` ? vr(t) : P();
    for (let { it: e, s0: o, n0: s } of U.items)
      if (e.note) {
        if (((e.note.s = D(o + r, 0, a - e.note.l)), n.mode === `roll`)) {
          let r = D(s + i, n.hi - n.rows + 1, n.hi);
          (e.note === U.main && r !== e.note.n && Yn(t, r), (e.note.n = r));
        }
      } else e.clip.s = D(o + r, 0, a - 1);
    Xa();
  } else if (U.mode === `marquee`) {
    ((U.s1 = e.stepF), (U.r1 = e.row), (Math.abs(U.s1 - U.s0) * n.sw > 3 || U.r1 !== U.r0) && (U.moved = !0));
    let r = Math.min(U.s0, U.s1),
      i = Math.max(U.s0, U.s1),
      a = Math.min(U.r0, U.r1),
      o = Math.max(U.r0, U.r1);
    if (((j.notes = new Set(U.base.notes)), (j.clips = new Set(U.base.clips)), n.mode === `voice`))
      for (let e of t.clips) {
        let t = Me(e, pn.voice(e), k);
        e.s < i && e.s + t > r && j.clips.add(e.id);
      }
    else
      for (let e of t.notes) {
        let t = n.mode === `roll` ? n.hi - e.n : e.n;
        t >= a && t <= o && e.s < i && e.s + e.l > r && j.notes.add(e);
      }
    H();
  }
}
function br() {
  if (!U) return;
  let e = U;
  if (((U = null), e.mode === `ruler`)) e.moved ? Q() : Jn(Math.max(0, e.step0));
  else if (e.mode === `items`) {
    if (!e.moved) {
      (e.dup ? xr() : Yt.pop(), H());
      return;
    }
    (Li(), Q());
  } else e.mode === `marquee` ? (!e.moved && !e.add && (j.notes.clear(), j.clips.clear()), Li(), H()) : Q();
}
function xr() {
  Yt.length && ((k = JSON.parse(Yt.pop())), j.notes.clear(), (j.region = null), Kt() || (A.clip = null), (xn = rt(k)), J(), H());
}
var W = null;
function Sr(e) {
  if (W) return;
  let t = fr(e),
    n = E(`#edwrap`);
  ((W = { id: e.pointerId, x: e.clientX, y: e.clientY, sl: n.scrollLeft, st: n.scrollTop, c: t, mode: `wait` }),
    E(`#edc`).setPointerCapture(e.pointerId),
    t.oy < t.G.rul || t.ox < t.G.gut
      ? ((W.mode = `now`), mr(t))
      : (W.timer = setTimeout(() => {
          if (!W || W.mode !== `wait`) return;
          W.mode = `edit`;
          try {
            navigator.vibrate && navigator.vibrate(12);
          } catch {}
          let e = N();
          e && e.kind === `voice` && !_r(e, W.c) ? ((W.mode = `done`), di(e, D(W.c.step, 0, P() - 1))) : e && e.kind === `mic` ? (W.mode = `done`) : mr(W.c, !0);
        }, 380)));
}
function Cr(e) {
  if (!W || e.pointerId !== W.id) return;
  let t = e.clientX - W.x,
    n = e.clientY - W.y;
  if ((W.mode === `wait` && Math.hypot(t, n) > 8 && (clearTimeout(W.timer), (W.mode = `pan`)), W.mode === `pan`)) {
    let e = E(`#edwrap`);
    ((e.scrollLeft = W.sl - t), (e.scrollTop = W.st - n));
  } else (W.mode === `edit` || W.mode === `now`) && U && yr(fr(e));
}
function wr(e) {
  if (!W || e.pointerId !== W.id) return;
  let t = W;
  ((W = null), clearTimeout(t.timer), t.mode === `wait` ? mr(t.c) && br() : (t.mode === `edit` || t.mode === `now`) && br());
}
(E(`#edc`).addEventListener(`pointerdown`, (e) => {
  !N() || e.button > 0 || (e.pointerType === `touch` ? Sr(e) : (e.preventDefault(), mr(fr(e)) && E(`#edc`).setPointerCapture(e.pointerId)));
}),
  E(`#edc`).addEventListener(`pointermove`, (e) => {
    e.pointerType === `touch` ? Cr(e) : U && yr(fr(e));
  }),
  E(`#edc`).addEventListener(`pointerup`, (e) => {
    e.pointerType === `touch` ? wr(e) : br();
  }),
  E(`#edc`).addEventListener(`pointercancel`, (e) => {
    (W && e.pointerId === W.id && (clearTimeout(W.timer), (W = null)), U && ((U = null), Q()));
  }),
  E(`#edc`).addEventListener(`dblclick`, (e) => {
    let t = N();
    if (!t) return;
    let n = fr(e),
      r = n.G;
    if (!(n.ox < r.gut || n.oy < r.rul || n.step < 0)) {
      if (r.mode === `roll`) {
        let e = pr(t, n.stepF, r.hi - n.row);
        e && (F(), t.notes.splice(t.notes.indexOf(e), 1), j.notes.delete(e), Q());
      } else t.kind === `voice` && (_r(t, n) || di(t, D(n.step, 0, P() - 1)));
    }
  }),
  E(`#edc`).addEventListener(`contextmenu`, (e) => {
    let t = N();
    if (!t) return;
    let n = fr(e),
      r = n.G;
    if (n.ox < r.gut || n.oy < r.rul) return;
    e.preventDefault();
    let i = r.mode === `grid` ? pr(t, n.stepF, n.row) : r.mode === `roll` ? pr(t, n.stepF, r.hi - n.row) : r.mode === `voice` ? _r(t, n) : null;
    ((i && i.id ? !j.clips.has(i.id) : i && !j.notes.has(i)) && (i.id ? Or(i, !1) : Dr(i, !1), J(), H()), Zr(e.clientX, e.clientY, t));
  }),
  E(`#edwrap`).addEventListener(`scroll`, () => H(), { passive: !0 }));
var G = null;
function Tr(e) {
  let t = E(`#ovc`),
    n = t.getBoundingClientRect(),
    r = e.clientX - n.left,
    i = e.clientY - n.top,
    a = n.width / P(),
    o = Math.floor((i - V.rul) / V.lane);
  return { cv: t, x: r, y: i, px: a, i: o, tr: (i >= V.rul && k.tracks[o]) || null, step: D(Math.floor(r / a), 0, P() - 1) };
}
var Er = (e, t) => !!(j.region && j.region.ids.includes(e.id) && t >= j.region.a && t < j.region.b);
(E(`#ovc`).addEventListener(`pointerdown`, (e) => {
  if (e.button === 2) return;
  let t = Tr(e),
    { cv: n, x: r, y: i, px: a, i: o, tr: s } = t,
    c = !!(e.shiftKey || e.metaKey || e.ctrlKey);
  if (i < V.rul) {
    ((G = { mode: `ruler`, x0: r, px: a, moved: !1 }), n.setPointerCapture(e.pointerId));
    return;
  }
  if (!s) return;
  if (Er(s, t.step)) {
    F();
    let t = Ar();
    (e.altKey && (t = Fr(t, 0)),
      (G = { mode: `items`, items: t.map((e) => ({ it: e, s0: e.note ? e.note.s : e.clip.s })), r0: j.region, x0: r, px: a, moved: !1, dup: e.altKey }),
      n.setPointerCapture(e.pointerId));
    return;
  }
  if ((s.id !== A.cur && ((A.cur = s.id), (A.clip = null), j.notes.clear(), j.clips.clear(), K(), J(), Yi(), ur()), c || j.tracks.clear(), w(s))) {
    let t = s.clips
      .slice()
      .reverse()
      .find((e) => {
        let t = Me(e, pn.voice(e), k);
        return r >= e.s * a && r <= (e.s + t) * a;
      });
    if (t) {
      if (!j.clips.has(t.id)) Or(t, c);
      else if (c) {
        (j.clips.delete(t.id), (A.clip = null), J(), H());
        return;
      }
      ((A.clip = t.id), J(), F());
      let i = Ar();
      (e.altKey && (i = Fr(i, 0)),
        (G = { mode: `items`, items: i.map((e) => ({ it: e, s0: e.clip.s })), x0: r, px: a, moved: !1, dup: e.altKey }),
        n.setPointerCapture(e.pointerId),
        H());
      return;
    }
  }
  ((A.clip = null),
    c || (j.notes.clear(), j.clips.clear()),
    (j.region = null),
    J(),
    (G = { mode: `region`, i0: o, x0: r, px: a, moved: !1 }),
    n.setPointerCapture(e.pointerId));
  let l = ar(s),
    u = E(`#edwrap`),
    d = t.step;
  (l && (d * l.sw < u.scrollLeft || d * l.sw > u.scrollLeft + u.clientWidth - l.gut) && (u.scrollLeft = Math.max(0, d * l.sw - u.clientWidth * 0.3)), H());
}),
  E(`#ovc`).addEventListener(`pointermove`, (e) => {
    if (!G) return;
    let t = E(`#ovc`).getBoundingClientRect(),
      n = e.clientX - t.left,
      r = e.clientY - t.top,
      i = P();
    if (G.mode === `ruler`) {
      if (Math.abs(n - G.x0) > 5) {
        G.moved = !0;
        let e = Math.floor(Math.min(G.x0, n) / G.px / 16),
          t = Math.ceil(Math.max(G.x0, n) / G.px / 16);
        ((k.loop = { on: !0, a: D(e, 0, k.bars - 1), b: D(t, e + 1, k.bars) }), Ya(), H());
      }
    } else if (G.mode === `items`) {
      let e = Math.round((n - G.x0) / G.px);
      if (!e && !G.moved) return;
      G.moved = !0;
      for (let { it: t, s0: n } of G.items) t.note ? (t.note.s = D(n + e, 0, i - t.note.l)) : (t.clip.s = D(n + e, 0, i - 1));
      (G.r0 && (j.region = Object.assign({}, G.r0, { a: D(G.r0.a + e, 0, i - 1), b: D(G.r0.b + e, 1, i) })), Xa());
    } else if (G.mode === `region`) {
      if (Math.abs(n - G.x0) < 4 && !G.moved) return;
      G.moved = !0;
      let e = G.px * 4 >= 5 ? 4 : 16,
        t = Math.floor(Math.min(G.x0, n) / G.px / e) * e,
        a = Math.ceil(Math.max(G.x0, n) / G.px / e) * e,
        o = D(Math.floor((r - V.rul) / V.lane), 0, k.tracks.length - 1),
        s = Math.min(G.i0, o),
        c = Math.max(G.i0, o);
      ((j.region = { a: D(t, 0, i - 1), b: D(a, t + 1, i), ids: k.tracks.slice(s, c + 1).map((e) => e.id) }), H());
    }
  }),
  E(`#ovc`).addEventListener(`pointerup`, (e) => {
    if (!G) return;
    let t = G;
    ((G = null),
      t.mode === `ruler`
        ? t.moved
          ? Q()
          : Jn(Math.floor(t.x0 / t.px))
        : t.mode === `items`
          ? t.moved
            ? (Li(), Q())
            : (t.dup ? xr() : Yt.pop(), H())
          : t.mode === `region` && (t.moved || (j.region = null), H()));
  }),
  E(`#ovc`).addEventListener(`contextmenu`, (e) => {
    e.preventDefault();
    let t = Tr(e);
    if (t.tr) {
      if (!Er(t.tr, t.step)) {
        if ((t.tr.id !== A.cur && ((A.cur = t.tr.id), (A.clip = null), j.notes.clear(), j.clips.clear(), K(), J(), Yi()), w(t.tr))) {
          let e = t.tr.clips
            .slice()
            .reverse()
            .find((e) => {
              let n = Me(e, pn.voice(e), k);
              return t.x >= e.s * t.px && t.x <= (e.s + n) * t.px;
            });
          (e && !j.clips.has(e.id) && Or(e, !1), e && (A.clip = e.id), J());
        }
        H();
      }
      Zr(e.clientX, e.clientY, t.tr);
    }
  }));
function Dr(e, t) {
  (t || (j.notes.clear(), j.clips.clear(), (j.region = null)), j.notes.add(e));
}
function Or(e, t) {
  (t || (j.notes.clear(), j.clips.clear(), (j.region = null)), j.clips.add(e.id), (A.clip = e.id));
}
function kr() {
  (j.notes.clear(), j.clips.clear(), (j.region = null), j.tracks.clear());
}
function Ar() {
  let e = [];
  if (j.region) {
    let t = j.region;
    for (let n of t.ids) {
      let r = k.tracks.find((e) => e.id === n);
      r &&
        (w(r)
          ? r.clips.forEach((n) => {
              n.s >= t.a && n.s < t.b && e.push({ tr: r, clip: n });
            })
          : r.notes.forEach((n) => {
              n.s >= t.a && n.s < t.b && e.push({ tr: r, note: n });
            }));
    }
    return e;
  }
  let t = N();
  return (
    t &&
      (w(t)
        ? t.clips.forEach((n) => {
            j.clips.has(n.id) && e.push({ tr: t, clip: n });
          })
        : t.notes.forEach((n) => {
            j.notes.has(n) && e.push({ tr: t, note: n });
          })),
    e
  );
}
var jr = (e) => (e.note ? e.note.s : e.clip.s),
  Mr = (e) => (e.note ? e.note.s + e.note.l : e.clip.s + Me(e.clip, pn.voice(e.clip), k));
function Nr(e) {
  let t = 1 / 0,
    n = -1 / 0;
  for (let r of e) {
    let e = jr(r),
      i = Mr(r);
    (e < t && (t = e), i > n && (n = i));
  }
  return t === 1 / 0 ? null : ((t = Math.floor(t)), (n = Math.ceil(n)), [t, Math.max(n, t + 1)]);
}
function Pr(e, t) {
  if (e.note) {
    let n = Object.assign({}, e.note, { s: e.note.s + t });
    return (e.tr.notes.push(n), { tr: e.tr, note: n });
  }
  let n = St(e.clip);
  return ((n.id = xt()), (n.s = e.clip.s + t), e.tr.clips.push(n), cn(n), { tr: e.tr, clip: n });
}
function Fr(e, t) {
  let n = e.map((e) => Pr(e, t));
  (j.notes.clear(), j.clips.clear());
  for (let e of n) e.note ? j.notes.add(e.note) : (j.clips.add(e.clip.id), (A.clip = e.clip.id));
  return n;
}
var Ir = (e) => e + (e === 1 ? ` thing` : ` things`);
function Lr() {
  let e = Ar();
  if (e.length) {
    F();
    for (let t of e) t.note ? t.tr.notes.splice(t.tr.notes.indexOf(t.note), 1) : t.tr.clips.splice(t.tr.clips.indexOf(t.clip), 1);
    return (j.notes.clear(), j.clips.clear(), (j.region = null), (A.clip = null), J(), Q(), $(`removed ` + Ir(e.length) + `. undo brings them back.`), !0);
  }
  if (j.tracks.size) {
    F();
    let e = [];
    return (
      (k.tracks = k.tracks.filter((t) => !j.tracks.has(t.id) || (e.push(t.name), ln.delete(t.id), !1))),
      j.tracks.clear(),
      (j.region = null),
      N() || (A.cur = k.tracks[0] ? k.tracks[0].id : null),
      (A.clip = null),
      An(),
      $a(),
      Q(),
      $(`removed ` + e.join(`, `) + `. undo brings ` + (e.length === 1 ? `it` : `them`) + ` back.`),
      !0
    );
  }
  return !1;
}
function Rr(e) {
  for (let t of e) {
    let e = k.tracks.find((e) => e.id === t);
    if (!e) continue;
    let n = St(e);
    ((n.id = xt()),
      (n.name = e.name + ` copy`),
      n.clips &&
        n.clips.forEach((e) => {
          e.id = xt();
        }),
      k.tracks.splice(k.tracks.indexOf(e) + 1, 0, n),
      ln.get(e.id) && ln.set(n.id, Object.assign({}, ln.get(e.id))),
      j.tracks.add(n.id),
      (A.cur = n.id));
  }
}
function zr() {
  let e = Ar();
  if (e.length) {
    let t = j.region ? [j.region.a, j.region.b] : Nr(e),
      n = t[1] - t[0];
    (F(), t[1] + n > P() && ((k.bars = Math.min(512, Math.ceil((t[1] + n) / 16))), Ya()));
    let r = e.map((e) => Pr(e, n)).filter((e) => jr(e) < P());
    if (j.region) j.region = Object.assign({}, j.region, { a: Math.min(P() - 1, t[0] + n), b: Math.min(P(), t[1] + n) });
    else {
      (j.notes.clear(), j.clips.clear());
      for (let e of r) e.note ? j.notes.add(e.note) : (j.clips.add(e.clip.id), (A.clip = e.clip.id));
    }
    return (J(), Q(), $(`duplicated ` + Ir(e.length) + `, right after.`), !0);
  }
  if (j.tracks.size) {
    F();
    let e = k.tracks.filter((e) => j.tracks.has(e.id)).map((e) => e.id);
    return (j.tracks.clear(), Rr(e), An(), $a(), Q(), !0);
  }
  return !1;
}
var Br = null;
function Vr(e) {
  let t = Ar();
  if (!t.length) return !1;
  let n = j.region ? [j.region.a, j.region.b] : Nr(t);
  return (
    (Br = {
      len: n[1] - n[0],
      items: t.map((e) => ({
        id: e.tr.id,
        clips: w(e.tr),
        note: e.note ? Object.assign({}, e.note, { s: e.note.s - n[0] }) : null,
        clip: e.clip ? Object.assign(St(e.clip), { s: e.clip.s - n[0] }) : null,
      })),
    }),
    e ? Lr() : $(`copied ` + Ir(t.length) + `: paste puts them at the playhead.`),
    !0
  );
}
function Hr() {
  if (!Br) return ($(`nothing copied yet.`), !1);
  let e = Math.floor(z()),
    t = N(),
    n = new Set(Br.items.map((e) => e.id)).size === 1;
  (F(), j.notes.clear(), j.clips.clear(), (j.region = null));
  let r = 0,
    i = e;
  for (let a of Br.items) {
    let o = k.tracks.find((e) => e.id === a.id);
    if ((n && t && w(t) === a.clips && (o = t), o && w(o) === a.clips)) {
      if (a.note) {
        let n = a.note.s + e;
        if (n >= 8192) continue;
        let s = Object.assign({}, a.note, { s: n });
        (o.notes.push(s), o === t && j.notes.add(s), (i = Math.max(i, n + s.l)), r++);
      } else {
        let n = a.clip.s + e;
        if (n >= 8192) continue;
        let s = St(a.clip);
        ((s.id = xt()), (s.s = n), o.clips.push(s), cn(s), o === t && (j.clips.add(s.id), (A.clip = s.id)), (i = Math.max(i, n + 1)), r++);
      }
    }
  }
  return (
    i > P() && ((k.bars = Math.min(512, Math.ceil(i / 16))), Ya()),
    J(),
    Q(),
    $(r ? `pasted ` + Ir(r) + ` at ` + Ci(e) + `.` : `nothing fits here: select a track of the same kind first.`),
    !0
  );
}
function Ur() {
  let e = N();
  e && ((j.region = null), j.notes.clear(), j.clips.clear(), w(e) ? e.clips.forEach((e) => j.clips.add(e.id)) : e.notes.forEach((e) => j.notes.add(e)), Li(), H());
}
function Wr(e, t) {
  let n = Ar();
  if (!n.length) return !1;
  F();
  let r = P();
  for (let i of n)
    i.note
      ? ((i.note.s = D(i.note.s + e, 0, r - i.note.l)),
        t && i.tr.kind !== `drums` && (i.tr.kind !== `sampler` || i.tr.p.mode !== `slices`) && (i.note.n = D(i.note.n + t, 0, 127)))
      : (i.clip.s = D(i.clip.s + e, 0, r - 1));
  return ((j.region &&= Object.assign({}, j.region, { a: D(j.region.a + e, 0, r - 1), b: D(j.region.b + e, 1, r) })), Li(), Q(), !0);
}
function Gr(e) {
  let t = Ar().filter((e) => e.note);
  if (!t.length) return !1;
  F();
  for (let n of t) n.note.v = e;
  return (Q(), !0);
}
function Kr(e, t, n) {
  qr();
  let r = document.createElement(`div`);
  ((r.className = `ctxm`),
    r.setAttribute(`role`, `menu`),
    (r.innerHTML = n
      .map((e, t) =>
        e === `-`
          ? `<hr>`
          : `<button type="button" role="menuitem" data-i="${t}"${e.off ? ` disabled` : ``}>${O(e.t)}${e.k ? `<span class="k">${O(e.k)}</span>` : ``}</button>`,
      )
      .join(``)),
    document.body.appendChild(r));
  let i = r.getBoundingClientRect();
  ((r.style.left = Math.min(e, innerWidth - i.width - 8) + `px`),
    (r.style.top = Math.min(t, innerHeight - i.height - 8) + `px`),
    r.addEventListener(`click`, (e) => {
      let t = e.target.closest(`[data-i]`);
      if (!t) return;
      let r = n[+t.dataset.i];
      (qr(), r && r.f && r.f());
    }),
    setTimeout(() => {
      (document.addEventListener(`pointerdown`, Jr, !0), document.addEventListener(`keydown`, Yr, !0));
    }, 0));
}
function qr() {
  let e = E(`.ctxm`);
  (e && e.remove(), document.removeEventListener(`pointerdown`, Jr, !0), document.removeEventListener(`keydown`, Yr, !0));
}
function Jr(e) {
  e.target.closest(`.ctxm`) || qr();
}
function Yr(e) {
  e.key === `Escape` && (qr(), e.stopPropagation());
}
var Xr = /Mac|iPhone|iPad/.test(navigator.platform) ? `⌘` : `ctrl `;
function Zr(e, t, n) {
  let r = Ar(),
    i = r.length > 0,
    a = r.some((e) => e.note),
    o = j.tracks.size > 0 && !i;
  Kr(e, t, [
    { t: i ? `remove ` + Ir(r.length) : o ? `remove ` + (j.tracks.size === 1 ? `the track` : j.tracks.size + ` tracks`) : `remove`, k: `⌫`, off: !i && !o, f: Lr },
    { t: `duplicate, right after`, k: Xr + `d`, off: !i && !o, f: zr },
    { t: `cut`, k: Xr + `x`, off: !i, f: () => Vr(!0) },
    { t: `copy`, k: Xr + `c`, off: !i, f: () => Vr(!1) },
    { t: `paste at the playhead`, k: Xr + `v`, off: !Br, f: Hr },
    `-`,
    { t: `soft`, off: !a, f: () => Gr(0.45) },
    { t: `normal`, off: !a, f: () => Gr(0.75) },
    { t: `loud`, off: !a, f: () => Gr(1) },
    `-`,
    { t: `select all on ` + (n ? n.name : `the track`), k: Xr + `a`, off: !n, f: Ur },
    {
      t: `select nothing`,
      k: `esc`,
      f: () => {
        (kr(), (A.clip = null), K(), J(), H());
      },
    },
  ]);
}
function Qr(e, t, n) {
  let r = j.tracks.size > 1 && j.tracks.has(n.id),
    i = k.tracks.indexOf(n);
  Kr(e, t, [
    {
      t: `rename`,
      f: () => {
        let e = prompt(`name of the track`, n.name);
        e != null && e.trim() && (F(), (n.name = e.trim().slice(0, 40)), K(), J(), Yi(), Q());
      },
    },
    {
      t: r ? `duplicate ` + j.tracks.size + ` tracks` : `duplicate`,
      k: Xr + `d`,
      f: () => {
        (j.tracks.has(n.id) || (j.tracks.clear(), j.tracks.add(n.id)), zr());
      },
    },
    {
      t: r ? `remove ` + j.tracks.size + ` tracks` : `remove`,
      k: `⌫`,
      f: () => {
        (j.tracks.has(n.id) || (j.tracks.clear(), j.tracks.add(n.id)), j.notes.clear(), j.clips.clear(), (j.region = null), Lr());
      },
    },
    `-`,
    {
      t: n.mute ? `unmute` : `mute`,
      f: () => {
        ((n.mute = !n.mute), K(), Q());
      },
    },
    {
      t: n.solo ? `play with the others` : `play alone`,
      f: () => {
        ((n.solo = !n.solo), K(), Q());
      },
    },
    `-`,
    { t: `colour…`, f: () => $r(e, t, n) },
    `-`,
    { t: `move up`, off: i === 0, f: () => ei(n, i - 1) },
    { t: `move down`, off: i >= k.tracks.length - 1, f: () => ei(n, i + 1) },
    `-`,
    {
      t: `select all on it`,
      k: Xr + `a`,
      f: () => {
        (ii(n.id), Ur());
      },
    },
  ]);
}
function $r(e, t, n) {
  qr();
  let r = document.createElement(`div`);
  ((r.className = `ctxm sw`), r.setAttribute(`role`, `menu`));
  let i = j.tracks.has(n.id) ? [...j.tracks] : [n.id];
  ((r.innerHTML =
    `<div class="swr">` +
    Dt.map((e) => `<button type="button" data-c="${e}" style="background:${e}" aria-label="${e}"${kt(n) === e ? ` aria-pressed="true"` : ``}></button>`).join(``) +
    `</div>`),
    document.body.appendChild(r));
  let a = r.getBoundingClientRect();
  ((r.style.left = Math.min(e, innerWidth - a.width - 8) + `px`),
    (r.style.top = Math.min(t, innerHeight - a.height - 8) + `px`),
    r.addEventListener(`click`, (e) => {
      let t = e.target.closest(`[data-c]`);
      t &&
        (F(),
        i.forEach((e) => {
          let n = k.tracks.find((t) => t.id === e);
          n && (n.color = t.dataset.c);
        }),
        qr(),
        K(),
        J(),
        Q());
    }),
    setTimeout(() => {
      (document.addEventListener(`pointerdown`, Jr, !0), document.addEventListener(`keydown`, Yr, !0));
    }, 0));
}
function ei(e, t) {
  let n = k.tracks.indexOf(e);
  n < 0 || ((t = D(t, 0, k.tracks.length - 1)), t !== n && (F(), k.tracks.splice(n, 1), k.tracks.splice(t, 0, e), K(), Q()));
}
function ti(e) {
  return e.kind === `voice`
    ? e.clips.length + (e.clips.length === 1 ? ` clip` : ` clips`)
    : e.kind === `mic`
      ? e.clips.length + (e.clips.length === 1 ? ` take` : ` takes`) + (X.stream ? `, on` : ``)
      : e.kind === `drums`
        ? `kit ` + e.p.kit + `, ` + e.notes.length + ` hits`
        : e.kind === `sampler`
          ? (e.sample ? e.sample.name : `no sound yet`) + `, ` + (e.p.mode === `slices` ? `slices` : e.p.mode === `grain` ? `grains` : `pitched`)
          : e.kind === `loop`
            ? e.sample
              ? e.sample.name
              : `no sound yet`
            : e.kind === `drone`
              ? (ce.find(() => !1) || ``) +
                Math.round(e.p.hz || 55) +
                ` hz` +
                (e.p.noiseAmt > 0 ? `, ` + (e.p.noise || `white`) + ` noise` : ``) +
                (e.notes.length ? `, ` + e.notes.length + ` notes` : ``)
              : e.kind === `keys`
                ? (ce.find((t) => t[0] === e.p.inst) || [``, e.p.inst])[1] + `, ` + e.notes.length + (e.notes.length === 1 ? ` note` : ` notes`)
                : e.notes.length + (e.notes.length === 1 ? ` note` : ` notes`);
}
function K() {
  ((E(`#tracks`).innerHTML =
    k.tracks
      .map(
        (e) =>
          `<div class="trk" data-id="${e.id}" aria-current="${e.id === A.cur}" aria-selected="${j.tracks.has(e.id)}" style="--tc:${kt(e)}"><button class="pick" type="button" data-pick title="${jt[e.kind]} · ${O(ti(e))}"><span class="nm">${O(e.name)}</span></button><button class="ms" type="button" data-mute aria-pressed="${!!e.mute}" title="mute ${O(e.name)}">m</button><button class="ms" type="button" data-solo aria-pressed="${!!e.solo}" title="play ${O(e.name)} alone">s</button><input type="range" min="0" max="1.2" step="0.01" value="${e.vol}" data-vol aria-label="volume of ${O(e.name)}" title="volume"><div class="snd"><i>A</i><input type="range" min="0" max="1" step="0.01" value="${e.rev || 0}" data-send="rev" aria-label="send of ${O(e.name)} to the reverb" title="to A reverb"><i>B</i><input type="range" min="0" max="1" step="0.01" value="${e.dly || 0}" data-send="dly" aria-label="send of ${O(e.name)} to the delay" title="to B delay"></div></div>`,
      )
      .join(``) || `<p class="hint">no tracks yet.</p>`),
    (E(`#chans`).innerHTML = At.map((e) => {
      let t = e.id === `rev` ? k.fx.rev : e.id === `dly` ? k.fx.dly : k.master,
        n = e.id === `master` ? 1.2 : 1.5;
      return `<div class="trk ch" data-ch="${e.id}" aria-current="${A.ch === e.id}" style="--tc:${e.col}"><button class="pick" type="button" data-pickch><span class="nm">${e.name}</span></button><input type="range" min="0" max="${n}" step="0.01" value="${t}" data-chvol aria-label="level of ${e.name}" title="${e.id === `master` ? `volume` : `return`}"></div>`;
    }).join(``)),
    ui());
}
function ni(e) {
  ((A.ch = e), K(), J(), H());
}
(E(`#chans`).addEventListener(`pointerdown`, (e) => {
  let t = e.target.closest(`.trk`);
  t && A.ch !== t.dataset.ch && ni(t.dataset.ch);
}),
  E(`#chans`).addEventListener(`input`, (e) => {
    if (!e.target.matches(`[data-chvol]`)) return;
    let t = e.target.closest(`.trk`).dataset.ch,
      n = parseFloat(e.target.value);
    (t === `rev` ? (k.fx.rev = n) : t === `dly` ? (k.fx.dly = n) : (k.master = n), An(), fo(), H(), A.ch === t && Ai(E(`#panel`)), Ai(E(`.src`)));
  }),
  E(`#tracks`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`.trk`);
    if (!t) return;
    let n = k.tracks.find((e) => e.id === t.dataset.id);
    if (n) {
      if (e.target.closest(`[data-mute]`)) ((n.mute = !n.mute), pa(n, `mute`, +!!n.mute), K(), Q());
      else if (e.target.closest(`[data-solo]`)) ((n.solo = !n.solo), K(), Q());
      else if (e.detail === 2 && e.target.closest(`[data-pick]`) && !e.shiftKey && !e.metaKey && !e.ctrlKey) {
        let e = prompt(`name of the track`, n.name);
        e != null && e.trim() && (F(), (n.name = e.trim().slice(0, 40)), K(), J(), Yi(), Q());
      } else if (e.target.closest(`[data-pick]`) || e.target === t) {
        if (e.shiftKey && A.cur) {
          let e = k.tracks.findIndex((e) => e.id === A.cur),
            t = k.tracks.indexOf(n);
          (j.tracks.clear(), k.tracks.slice(Math.min(e, t), Math.max(e, t) + 1).forEach((e) => j.tracks.add(e.id)), K(), H());
          return;
        }
        if (e.metaKey || e.ctrlKey) {
          (j.tracks.has(n.id) ? j.tracks.delete(n.id) : j.tracks.add(n.id), !j.tracks.has(A.cur) && A.cur && j.tracks.add(A.cur), K(), H());
          return;
        }
        (j.tracks.clear(), j.tracks.add(n.id), j.notes.clear(), j.clips.clear(), (j.region = null), ii(n.id));
      }
    }
  }),
  E(`#ovc`).addEventListener(
    `pointerdown`,
    (e) => {
      A.ch && Tr(e).tr && ((A.ch = null), K(), J());
    },
    !0,
  ),
  E(`#tracks`).addEventListener(`contextmenu`, (e) => {
    let t = e.target.closest(`.trk`);
    if (!t) return;
    let n = k.tracks.find((e) => e.id === t.dataset.id);
    n && (e.preventDefault(), j.tracks.has(n.id) || (j.tracks.clear(), j.tracks.add(n.id)), n.id === A.cur ? K() : ii(n.id), Qr(e.clientX, e.clientY, n));
  }));
var ri = null;
(E(`#tracks`).addEventListener(`pointerdown`, (e) => {
  let t = e.target.closest(`[data-pick]`);
  if (!t || e.button !== 0) return;
  let n = t.closest(`.trk`);
  ri = { id: n.dataset.id, y0: e.clientY, on: !1, row: n };
}),
  document.addEventListener(`pointermove`, (e) => {
    if (!ri) return;
    if (!ri.on) {
      if (Math.abs(e.clientY - ri.y0) < 7) return;
      ((ri.on = !0), ri.row.classList.add(`lift`));
    }
    let t = bt(`#tracks .trk`),
      n = t.length;
    for (let r = 0; r < t.length; r++) {
      let i = t[r].getBoundingClientRect();
      if (e.clientY < i.top + i.height / 2) {
        n = r;
        break;
      }
    }
    (t.forEach((e, r) => {
      (e.classList.toggle(`drop`, r === n && e.dataset.id !== ri.id), e.classList.toggle(`drop-after`, n === t.length && r === t.length - 1 && e.dataset.id !== ri.id));
    }),
      (ri.to = n));
  }),
  document.addEventListener(`pointerup`, () => {
    if (!ri) return;
    let e = ri;
    if (((ri = null), bt(`#tracks .trk`).forEach((e) => e.classList.remove(`lift`, `drop`, `drop-after`)), !e.on)) return;
    let t = k.tracks.find((t) => t.id === e.id);
    if (!t || e.to == null) return;
    let n = k.tracks.indexOf(t);
    ei(t, e.to > n ? e.to - 1 : e.to);
  }),
  E(`#tracks`).addEventListener(`input`, (e) => {
    let t = e.target.closest(`.trk`),
      n = t && k.tracks.find((e) => e.id === t.dataset.id);
    if (n) {
      if (e.target.matches(`[data-send]`)) {
        let t = e.target.dataset.send;
        ((n[t] = parseFloat(e.target.value)), pa(n, t, n[t]), An(), fo(), n.id === A.cur && Ai(E(`#panel`)));
      } else e.target.matches(`[data-vol]`) && ((n.vol = parseFloat(e.target.value)), pa(n, `vol`, n.vol), An(), fo(), n.id === A.cur && Ai(E(`#panel`)));
    }
  }));
function ii(e) {
  (X.take && I && xa(I.currentTime),
    (A.cur = e),
    (A.ch = null),
    (A.clip = null),
    K(),
    J(),
    Yi(),
    ur(),
    H(),
    ya(),
    A.rec && R && _a() && X.stream && ba(z(), I.currentTime));
}
function ai() {
  F();
  let e = k.tracks.filter((e) => /^meme sound/.test(e.name)).length,
    t = M(`sampler`, { name: `meme sound` + (e ? ` ` + (e + 1) : ``) });
  ((t.p.mode = `pitch`), (t.p.root = 60), t.notes.push({ s: Math.floor(Dn), l: 4, n: 60, v: 0.9 }), k.tracks.push(t), An(), ii(t.id), Q(), Gi());
}
E(`#addfx`).addEventListener(`click`, ai);
function oi(e) {
  F();
  let t = k.tracks.filter((t) => t.kind === e).length,
    n = M(e, { name: e + (t ? ` ` + (t + 1) : ``) });
  if (
    (e === `drums` && Gt(n, `four on the floor`, k.bars),
    k.tracks.push(n),
    An(),
    ii(n.id),
    Q(),
    e === `voice` && di(n, Math.floor(Dn)),
    e === `mic` && va(),
    e === `drone` && (n.notes = []),
    e === `keys`)
  ) {
    let e = Math.floor(Dn / 16) * 16;
    ([
      [0, 60, 4],
      [4, 64, 4],
      [8, 67, 4],
      [12, 72, 4],
    ].forEach(([t, r, i]) => n.notes.push({ s: e + t, l: i, n: r, v: 0.7 })),
      Xa());
  }
  return n;
}
(bt(`[data-addtrack]`).forEach((e) => e.addEventListener(`click`, () => oi(e.dataset.addtrack))),
  E(`#addtrack`).addEventListener(`click`, (e) => {
    let t = e.currentTarget.getBoundingClientRect();
    Kr(
      t.left,
      t.bottom + 2,
      Object.keys(jt)
        .map((e) => ({ t: jt[e], f: () => oi(e) }))
        .concat([{ t: `meme sound`, f: ai }]),
    );
  }));
var si = [
  `small demo`,
  `muzak`,
  `hold music`,
  `noise set`,
  `slow ballad, one loop`,
  `sirens, strings sliding`,
  `voice in pieces`,
  `cheap keyboard, deadpan`,
  `operating system`,
].filter((e) => Wt[e]);
((E(`#tpl`).innerHTML =
  `<option value="">start from…</option>` +
  [`empty`]
    .concat(si)
    .map((e) => `<option value="${e}">${e}</option>`)
    .join(``)),
  E(`#tpl`).addEventListener(`change`, (e) => {
    let t = e.target.value;
    ((e.target.value = ``), ci(t));
  }));
function ci(e) {
  if (
    !e ||
    !Wt[e] ||
    (k.tracks.some((e) => (e.notes && e.notes.length) || (e.clips && e.clips.length)) &&
      !confirm(`replace the song with the "` + e + `" template? undo brings this one back.`))
  )
    return;
  (F(), R && qn());
  let t = Wt[e]();
  for (let e in t) e !== `video` && (k[e] = t[e]);
  ((A.cur = k.tracks[0] ? k.tracks[0].id : null),
    (A.clip = null),
    (A.oct = {}),
    j.tracks.clear(),
    j.notes.clear(),
    j.clips.clear(),
    (j.region = null),
    (xn = rt(k)),
    _n(),
    $a(),
    ur(),
    Q(),
    po(),
    $(e === `empty` ? `an empty song.` : `the song is now "` + e + `". ruin it.`));
}
var li = null;
function ui() {
  let e = k.tracks.length === 0 && !A.startOff;
  (k.tracks.length && (A.startOff = !1),
    li !== e &&
      ((li = e),
      (E(`#start`).hidden = !e),
      [`#edbar`, `#edwrap`, `#playbar`].forEach((t) => {
        E(t).hidden = e;
      }),
      e
        ? (E(`#start`).innerHTML =
            `<h2>start from</h2><div class="tpls">` +
            [`empty`]
              .concat(si)
              .map((e) => `<button class="tpl" type="button" data-tpl="${O(e)}">${O(e)}</button>`)
              .join(``) +
            `</div>`)
        : H()));
}
(E(`#start`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`[data-tpl]`);
  t &&
    (t.dataset.tpl === `empty`
      ? ((A.startOff = !0),
        (li = null),
        (E(`#start`).hidden = !0),
        [`#edbar`, `#edwrap`, `#playbar`].forEach((e) => {
          E(e).hidden = !1;
        }),
        H())
      : ci(t.dataset.tpl));
}),
  (() => {
    let e = E(`#ov`),
      t = E(`#ovgrip`),
      n = null;
    try {
      let t = +localStorage.getItem(`ggl.ovh`);
      t > 60 && ((e.style.height = t + `px`), (e.style.maxHeight = `none`));
    } catch {}
    (t.addEventListener(`pointerdown`, (r) => {
      ((n = { y: r.clientY, h: e.getBoundingClientRect().height }), t.classList.add(`on`), t.setPointerCapture(r.pointerId), r.preventDefault());
    }),
      t.addEventListener(`pointermove`, (t) => {
        if (!n) return;
        let r = E(`.stage`).clientHeight - 160,
          i = D(n.h + t.clientY - n.y, 60, Math.max(120, r));
        ((e.style.height = i + `px`), (e.style.maxHeight = `none`), H());
      }),
      t.addEventListener(`pointerup`, () => {
        if (n) {
          ((n = null), t.classList.remove(`on`));
          try {
            localStorage.setItem(`ggl.ovh`, String(Math.round(e.getBoundingClientRect().height)));
          } catch {}
          H();
        }
      }),
      t.addEventListener(`dblclick`, () => {
        ((e.style.height = ``), (e.style.maxHeight = ``));
        try {
          localStorage.removeItem(`ggl.ovh`);
        } catch {}
        H();
      }));
  })());
function di(e, t, n) {
  F();
  let r = Ht(e, t, n || `Good job.`);
  (e.clips.push(r),
    (A.clip = r.id),
    cn(r),
    J(),
    K(),
    Q(),
    setTimeout(() => {
      let e = E(`#panel textarea`);
      e && (e.focus(), e.select());
    }, 30));
}
var fi = 0,
  q = (e, t, n, r, i, a, o = ``) => {
    let s = `f` + ++fi;
    return `<div class="row"><label for="${s}">${e}</label><input type="range" id="${s}" data-b="${t}" min="${n}" max="${r}" step="${i}" data-fmt="${a}"${o}><span class="v"></span></div>`;
  },
  pi = (e, t, n, r, i) => {
    let a = `f` + ++fi;
    return `<div class="row"><label for="${a}">${e}</label><input type="range" id="${a}" data-b="${t}" min="0" max="1" step="0.001" data-log="${n},${r}" data-fmt="${i}"><span class="v"></span></div>`;
  },
  mi = (e, t, n, r) => {
    let i = `f` + ++fi;
    return `<div class="row"><label for="${i}">${e}</label><select id="${i}" data-b="${t}"${r ? ` data-num` : ``}>${n.map(([e, t]) => `<option value="${e}">${O(t)}</option>`).join(``)}</select></div>`;
  },
  hi = (e, t) => `<label class="chk"><input type="checkbox" data-b="${t}">${e}</label>`,
  gi = (e, t) =>
    `<div class="btns">${Object.keys(Lt[e])
      .map((e) => `<button class="btn" type="button" data-preset="${e}">${e}</button>`)
      .join(``)}</div>`,
  _i = [];
for (let e = 36; e <= 84; e++) _i.push([e, u(e)]);
function vi(e) {
  return e === `rev`
    ? `<div class="sec"><h3>A reverb <span class="x">send</span></h3>` +
        q(`size`, `s:fx.size`, 0.3, 6, 0.1, `s`) +
        q(`damping`, `s:fx.damp`, 0, 1, 0.01, `pct`) +
        q(`return`, `s:fx.rev`, 0, 1.5, 0.01, `pct`) +
        `</div>`
    : e === `dly`
      ? `<div class="sec"><h3>B delay <span class="x">send</span></h3>` +
        mi(
          `time`,
          `s:fx.dsteps`,
          [
            [1, `a sixteenth`],
            [2, `an eighth`],
            [3, `a dotted eighth`],
            [4, `a beat`],
            [6, `a dotted beat`],
            [8, `two beats`],
          ],
          !0,
        ) +
        q(`repeats`, `s:fx.fb`, 0, 0.9, 0.01, `pct`) +
        q(`return`, `s:fx.dly`, 0, 1.5, 0.01, `pct`) +
        `</div>`
      : `<div class="sec"><h3>master</h3>` +
        q(`volume`, `s:master`, 0, 1.2, 0.01, `pct`) +
        `<div class="sub">feedback</div>` +
        q(`amount`, `s:fx.feed`, 0, 1.6, 0.01, `pct`) +
        pi(`colour`, `s:fx.feedHz`, 80, 8e3, `hz`) +
        `</div>` +
        bi(`s:tape.`, k.tape || {});
}
function J() {
  let e = N(),
    t = E(`#panel`);
  if (((fi = 0), A.ch)) {
    ((t.innerHTML = vi(A.ch)), Ai(t));
    return;
  }
  if (!e) {
    t.innerHTML = `<div class="sec"><h3>track</h3></div>`;
    return;
  }
  let n = `<div class="sec"><h3>${jt[e.kind]} <span class="x">${O(ti(e))}</span></h3><div class="row"><label for="t-name">name</label><input type="text" id="t-name" data-b="t:name"></div>`;
  if ((Lt[e.kind] && (n += `<div class="sub">${e.kind === `drums` ? `kits` : `presets`}</div>` + gi(e.kind)), (n += `</div>`), e.kind === `mic`)) {
    let t = Kt();
    ((n +=
      `<div class="sec"><h3>microphone <span class="x">${X.stream ? `on` : `off`}</span></h3>` +
      (X.stream ? `` : `<div class="btns"><button class="btn p" type="button" id="mic-on">turn the microphone on</button></div>`) +
      q(`input gain`, `t:p.gain`, 0, 6, 0.05, `x2`) +
      q(`drive before`, `t:p.drive`, 0, 1, 0.01, `pct`) +
      `<div class="chks">${hi(`hear it while playing (monitor)`, `t:p.monitor`)}</div><canvas class="wave" id="miclevel" style="height:14px"></canvas></div>`),
      (n += `<div class="sec"><h3>takes</h3><div class="clips">${
        e.clips
          .slice()
          .sort((e, t) => e.s - t.s)
          .map(
            (e) =>
              `<button type="button" data-clip="${e.id}" aria-current="${e.id === A.clip}" aria-selected="${j.clips.has(e.id)}"><span class="d">${Ci(e.s)}</span>${O(qt(e))} · ${(e.dur || 0).toFixed(1)} s</button>`,
          )
          .join(``) || `<p class="hint">no takes yet.</p>`
      }</div></div>`),
      t && Vt(t),
      t &&
        (n +=
          `<div class="sec"><h3>selected take <span class="x">at ${Ci(t.s)}</span></h3><div class="row"><label for="c-name">name</label><input type="text" id="c-name" data-b="c:name"></div>` +
          q(`tape speed`, `c:rate`, 0.25, 4, 0.01, `x2`) +
          `<div class="sub">auto-tune</div>` +
          q(`strength`, `c:at`, 0, 1, 0.01, `pct`) +
          (t.at > 0
            ? mi(
                `key`,
                `c:atKey`,
                l.map((e, t) => [t, e]),
                !0,
              ) +
              mi(
                `scale`,
                `c:atScale`,
                Object.keys(we).map((e) => [e, e]),
              ) +
              q(`speed`, `c:atSpeed`, 0, 1, 0.01, `pct`)
            : ``) +
          `<div class="sub">choir</div>` +
          q(`copies`, `c:copies`, 0, 6, 1, `int`) +
          (t.copies > 0 ? q(`spread`, `c:spread`, 0, 100, 1, `c`) + q(`scatter`, `c:scatter`, 0, 400, 5, `msp`) : ``) +
          `<div class="btns"><button class="btn p" type="button" id="c-listen">listen</button><button class="btn" type="button" id="c-wav">save wav</button><button class="btn" type="button" id="c-samp">use in a sampler</button><button class="btn" type="button" id="c-del">remove take</button></div></div>`));
  } else if (e.kind === `voice`) {
    let t = Kt();
    ((n += `<div class="sec"><h3>clips <span class="x"><button class="btn" type="button" id="addclip" style="margin:0">+ clip at the playhead</button></span></h3><div class="clips">${
      e.clips
        .slice()
        .sort((e, t) => e.s - t.s)
        .map(
          (e) =>
            `<button type="button" data-clip="${e.id}" aria-current="${e.id === A.clip}" aria-selected="${j.clips.has(e.id)}"><span class="d">${Ci(e.s)}</span>${O(qt(e).replace(/\s+/g, ` `))}</button>`,
        )
        .join(``) || `<p class="hint">no clips yet.</p>`
    }</div></div>`),
      t
        ? ((t.engine ||= `espeak`),
          Vt(t),
          (n +=
            `<div class="sec"><h3>selected clip <span class="x">at ${Ci(t.s)}</span></h3><div class="row wide"><label class="vh" for="c-text">text to read</label><textarea id="c-text" data-b="c:text" rows="4" spellcheck="false"></textarea></div>` +
            mi(`kind of voice`, `c:engine`, [
              [`espeak`, `GG–L, robotic (espeak)`],
              [`piper`, `natural (piper)`],
            ]) +
            (t.engine === `piper`
              ? mi(`voice`, `c:pv`, Tt) +
                q(`speed`, `c:pspeed`, 0.5, 1.6, 0.05, `x2`) +
                q(`pitch`, `c:ppitch`, -8, 8, 1, `st`) +
                q(`tape speed`, `c:rate`, 0.5, 2, 0.01, `x2`)
              : mi(`language`, `c:lang`, Mt) +
                mi(`voice`, `c:variant`, Nt) +
                q(`pitch`, `c:pitch`, 0, 99, 1, `int`) +
                q(`speed`, `c:speed`, 80, 400, 1, `wpm`) +
                q(`word gap`, `c:gap`, 0, 40, 1, `gap`) +
                q(`loudness`, `c:amp`, 20, 200, 1, `int`) +
                q(`tape speed`, `c:rate`, 0.5, 2, 0.01, `x2`)) +
            `<div class="sub">auto-tune</div>` +
            q(`strength`, `c:at`, 0, 1, 0.01, `pct`) +
            (t.at > 0
              ? mi(
                  `key`,
                  `c:atKey`,
                  l.map((e, t) => [t, e]),
                  !0,
                ) +
                mi(
                  `scale`,
                  `c:atScale`,
                  Object.keys(we).map((e) => [e, e]),
                ) +
                q(`speed`, `c:atSpeed`, 0, 1, 0.01, `pct`)
              : ``) +
            `<div class="sub">choir</div>` +
            q(`copies`, `c:copies`, 0, 6, 1, `int`) +
            (t.copies > 0 ? q(`spread`, `c:spread`, 0, 100, 1, `c`) + q(`scatter`, `c:scatter`, 0, 400, 5, `msp`) : ``) +
            `<div class="btns"><button class="btn p" type="button" id="c-listen">listen</button><button class="btn" type="button" id="c-wav">save wav</button><button class="btn" type="button" id="c-samp">use in a sampler</button><button class="btn" type="button" id="c-del">remove clip</button></div></div>`))
        : (n += `<div class="sec"><p class="hint" style="margin:0">select a clip to change what it reads and how. double-click the lane of the editor to add one there.</p></div>`));
  } else
    e.kind === `synth`
      ? (n +=
          `<div class="sec"><h3>oscillators</h3>` +
          mi(`wave 1`, `t:p.w1`, Pt) +
          mi(`wave 2`, `t:p.w2`, Pt) +
          q(`pitch of 2`, `t:p.semi`, -24, 24, 1, `st`) +
          q(`detune`, `t:p.det`, 0, 50, 1, `c`) +
          q(`mix`, `t:p.mix`, 0, 1, 0.01, `mix`) +
          q(`vibrato`, `t:p.vib`, 0, 40, 1, `c`) +
          `</div><div class="sec"><h3>filter</h3>` +
          pi(`cutoff`, `t:p.cut`, 40, 18e3, `hz`) +
          q(`resonance`, `t:p.res`, 0.1, 20, 0.1, `x1`) +
          q(`envelope`, `t:p.env`, 0, 1, 0.01, `pct`) +
          q(`decay`, `t:p.fd`, 0.02, 2, 0.01, `s`) +
          `</div><div class="sec"><h3>amplifier</h3>` +
          q(`attack`, `t:p.a`, 0.002, 2, 0.001, `s`) +
          q(`decay`, `t:p.d`, 0.02, 2, 0.01, `s`) +
          q(`sustain`, `t:p.s`, 0, 1, 0.01, `pct`) +
          q(`release`, `t:p.r`, 0.01, 3, 0.01, `s`) +
          `</div>`)
      : e.kind === `strings`
        ? (n +=
            `<div class="sec"><h3>string machine</h3>` +
            q(`spread`, `t:p.spread`, 0, 30, 1, `c`) +
            q(`octave above`, `t:p.oct`, 0, 1, 0.01, `pct`) +
            pi(`brightness`, `t:p.bright`, 300, 1e4, `hz`) +
            q(`attack`, `t:p.a`, 0.01, 3, 0.01, `s`) +
            q(`sustain`, `t:p.s`, 0, 1, 0.01, `pct`) +
            q(`release`, `t:p.r`, 0.05, 4, 0.01, `s`) +
            q(`vibrato`, `t:p.vib`, 0, 30, 1, `c`) +
            `</div>`)
        : e.kind === `drums`
          ? (n +=
              `<div class="sec"><h3>kit</h3>` +
              mi(`kit`, `t:p.kit`, [
                [`808`, `808`],
                [`909`, `909`],
                [`lofi`, `lo-fi`],
                [`device`, `device: chimes, ringtones, errors`],
              ]) +
              q(`tune`, `t:p.tune`, -12, 12, 1, `st`) +
              q(`decay`, `t:p.decay`, 0.3, 2.5, 0.01, `x2`) +
              q(`tone`, `t:p.tone`, 0, 1, 0.01, `pct`) +
              q(`broken`, `t:p.broken`, 0, 1, 0.01, `pct`) +
              `<div class="sub">levels</div>` +
              c(e)
                .map((e, t) => q(e, `t:p.lv.` + t, 0, 1.5, 0.01, `pct`))
                .join(``) +
              `</div>`)
          : e.kind === `keys`
            ? (n +=
                `<div class="sec"><h3>cheap keyboard</h3>` +
                mi(`instrument`, `t:p.inst`, ce) +
                q(`out of tune`, `t:p.det`, -50, 50, 1, `c`) +
                q(`brightness`, `t:p.bright`, 0, 1, 0.01, `pct`) +
                q(`release`, `t:p.rel`, 0.05, 3, 0.01, `s`) +
                `</div>`)
            : e.kind === `drone`
              ? (n +=
                  `<div class="sec"><h3>oscillators</h3>` +
                  mi(`wave`, `t:p.wave`, Pt) +
                  pi(`pitch`, `t:p.hz`, 8, 2e3, `hz`) +
                  q(`second, detuned`, `t:p.det`, 0, 100, 1, `c`) +
                  q(`sub octave`, `t:p.sub`, 0, 1, 0.01, `pct`) +
                  q(`fm`, `t:p.fm`, 0, 3, 0.01, `x2`) +
                  q(`fm ratio`, `t:p.fmRatio`, 0.25, 8, 0.01, `x2`) +
                  q(`drift`, `t:p.drift`, 0, 1, 0.01, `pct`) +
                  q(`glide`, `t:p.glide`, 0.005, 3, 0.005, `s`) +
                  pi(`filter`, `t:p.cut`, 40, 18e3, `hz`) +
                  q(`resonance`, `t:p.res`, 0.1, 20, 0.1, `x1`) +
                  `</div><div class="sec"><h3>noise</h3>` +
                  mi(`kind`, `t:p.noise`, [
                    [`white`, `white`],
                    [`pink`, `pink`],
                    [`crackle`, `crackle`],
                  ]) +
                  q(`amount`, `t:p.noiseAmt`, 0, 1, 0.01, `pct`) +
                  pi(`colour`, `t:p.noiseHz`, 60, 12e3, `hz`) +
                  q(`narrowness`, `t:p.noiseQ`, 0.1, 20, 0.1, `x1`) +
                  `</div>`)
              : e.kind === `loop`
                ? (n +=
                    `<div class="sec"><h3>sound <span class="x">${O(e.sample ? e.sample.name : `none`)}</span></h3><canvas class="wave" id="swave"></canvas><div class="btns"><button class="btn p" type="button" id="s-load">load a sound…</button><button class="btn" type="button" id="s-mic">${X.samp ? `stop recording` : `record from the mic`}</button><button class="btn" type="button" id="s-fx">meme sounds…</button><button class="btn" type="button" id="s-link">from a link…</button>${
                      wi().length
                        ? `<select id="s-voice" class="btn" style="max-width:100%"><option value="">a voice clip or take…</option>${wi()
                            .map(([e, t]) => `<option value="${e.id}:${t.id}">${O(qt(t).replace(/\s+/g, ` `).slice(0, 40))}</option>`)
                            .join(``)}</select>`
                        : ``
                    }</div>` +
                    q(`start`, `t:p.start`, 0, 0.999, 5e-4, `pct1`) +
                    q(`end`, `t:p.end`, 0.001, 1, 5e-4, `pct1`) +
                    q(`pitch`, `t:p.tune`, -48, 48, 1, `st`) +
                    q(`stretch`, `t:p.stretch`, 0.25, 4, 0.01, `x2`) +
                    `<div class="row"><label for="l-from">starts at</label><input type="number" id="l-from" data-b="t:p.from" min="0" max="${P()}" step="1"><span class="u">step</span></div>` +
                    q(`fade in`, `t:p.fade`, 0, 4e3, 10, `msp`) +
                    `<div class="chks">${hi(`backwards`, `t:p.rev`)}</div></div>`)
                : e.kind === `sampler` &&
                  (n +=
                    `<div class="sec"><h3>sound <span class="x">${O(e.sample ? e.sample.name : `none`)}</span></h3><canvas class="wave" id="swave"></canvas><div class="btns"><button class="btn p" type="button" id="s-load">load a sound…</button><button class="btn" type="button" id="s-mic">${X.samp ? `stop recording` : `record from the mic`}</button><button class="btn" type="button" id="s-fx">meme sounds…</button><button class="btn" type="button" id="s-link">from a link…</button>${
                      wi().length
                        ? `<select id="s-voice" class="btn" style="max-width:100%"><option value="">a voice clip or take…</option>${wi()
                            .map(([e, t]) => `<option value="${e.id}:${t.id}">${O(t.text.replace(/\s+/g, ` `).slice(0, 40))}</option>`)
                            .join(``)}</select>`
                        : ``
                    }</div>` +
                    mi(`play as`, `t:p.mode`, [
                      [`pitch`, `notes, at their pitch`],
                      [`slices`, `eight slices, one per row`],
                      [`grain`, `grains: a cloud of small windows`],
                    ]) +
                    (e.p.mode === `slices` ? `` : mi(`root`, `t:p.root`, _i, !0)) +
                    q(`tune`, `t:p.tune`, -48, 48, 1, `st`) +
                    q(`stretch`, `t:p.stretch`, 0.25, 4, 0.01, `x2`) +
                    q(`start`, `t:p.start`, 0, 0.99, 0.001, `pct1`) +
                    q(`end`, `t:p.end`, 0.01, 1, 0.001, `pct1`) +
                    (e.p.mode === `grain`
                      ? `<div class="sub">grains</div>` +
                        q(`grain size`, `t:p.gsize`, 10, 400, 1, `msp`) +
                        q(`density`, `t:p.gdens`, 2, 80, 1, `ps`) +
                        q(`spray`, `t:p.gspray`, 0, 1, 0.01, `pct`) +
                        q(`scan`, `t:p.gscan`, 0, 2, 0.01, `x2`)
                      : ``) +
                    `<div class="chks">${hi(`backwards`, `t:p.rev`)}${e.p.mode === `pitch` ? hi(`loop while held`, `t:p.loop`) : ``}${e.p.mode === `grain` ? `` : hi(`stop at the end of the note`, `t:p.gate`)}</div>` +
                    q(`attack`, `t:p.a`, 0.002, 2, 0.001, `s`) +
                    q(`release`, `t:p.r`, 0.01, 3, 0.01, `s`) +
                    pi(`filter`, `t:p.cut`, 200, 18e3, `hz`) +
                    `</div>`);
  (e.kind !== `mic` &&
    e.kind !== `loop` &&
    (n +=
      `<div class="sec"><h3>time</h3><div class="row"><label for="t-len">own loop</label><input type="number" id="t-len" data-b="t:len" min="0" max="${P()}" step="1"><span class="u">steps</span></div>` +
      q(`nudge`, `t:nudge`, -100, 250, 1, `ms`) +
      q(`drift`, `t:drift`, 0, 1, 0.01, `pct`) +
      `</div>`),
    (n +=
      `<div class="sec"><h3>mix</h3>` +
      q(`volume`, `t:vol`, 0, 1.2, 0.01, `pct`) +
      q(`pan`, `t:pan`, -1, 1, 0.01, `pan`) +
      q(`reverb`, `t:rev`, 0, 1, 0.01, `pct`) +
      q(`delay`, `t:dly`, 0, 1, 0.01, `pct`) +
      q(`ensemble`, `t:chorus`, 0, 1, 0.01, `pct`) +
      q(`drive`, `t:drive`, 0, 1, 0.01, `pct`) +
      q(`fuzz`, `t:fuzz`, 0, 1, 0.01, `pct`) +
      q(`fold`, `t:fold`, 0, 1, 0.01, `pct`) +
      pi(`low cut`, `t:hp`, 20, 2e3, `hz`) +
      pi(`high cut`, `t:lp`, 200, 2e4, `hz`) +
      mi(
        `bits`,
        `t:crush`,
        [
          [0, `all of them`],
          [12, `12`],
          [8, `8`],
          [6, `6`],
          [4, `4`],
          [3, `3`],
        ],
        !0,
      ) +
      q(`robot`, `t:ring`, 0, 1, 0.01, `pct`) +
      pi(`robot pitch`, `t:ringHz`, 20, 800, `hz`) +
      `<div class="btns"><button class="btn" type="button" id="t-dup">duplicate track</button><button class="btn" type="button" id="t-del">remove track</button></div></div>`),
    (n += bi(`t:tape.`, e.tape || {})));
  let r = Object.keys(e.auto || {}).filter((t) => e.auto[t] && e.auto[t].length);
  ((n +=
    `<div class="sec"><h3>recorded moves <span class="x">${r.length ? r.length + (r.length === 1 ? ` knob` : ` knobs`) : `none`}</span></h3>` +
    (r.length
      ? `<div class="clips">${r.map((t) => `<button type="button" data-lane="${O(t)}"><span class="d">${e.auto[t].length}</span>${O(t.replace(/^p\./, ``).replace(/^tape\./, `tape `))} <span class="d">· clear</span></button>`).join(``)}</div><div class="btns" style="margin-top:6px"><button class="btn" type="button" id="a-clear">clear them all</button></div>`
      : ``) +
    `</div>`),
    (t.innerHTML = n),
    Ai(t),
    (e.kind === `sampler` || e.kind === `loop`) && Ti(),
    e.kind === `mic` && Si());
}
var yi = [
  [1, `all of them`],
  [2, `half`],
  [3, `a third`],
  [4, `a quarter`],
  [6, `a sixth`],
  [8, `an eighth`],
  [12, `a twelfth`],
  [16, `a sixteenth`],
];
function bi(e, t) {
  return (
    `<div class="sec"><h3>tape</h3>` +
    q(`wow`, e + `wow`, 0, 1, 0.01, `pct`) +
    q(`flutter`, e + `flutter`, 0, 1, 0.01, `pct`) +
    q(`saturation`, e + `sat`, 0, 1, 0.01, `pct`) +
    q(`hiss`, e + `hiss`, 0, 1, 0.01, `pct`) +
    q(`dropouts`, e + `drop`, 0, 1, 0.01, `pct`) +
    mi(`band`, e + `band`, [
      [`none`, `full`],
      [`phone`, `telephone`],
      [`radio`, `radio`],
      [`vhs`, `vhs`],
    ]) +
    mi(`samples`, e + `srate`, yi, !0) +
    mi(
      `bits`,
      e + `bits`,
      [
        [0, `all of them`],
        [12, `12`],
        [10, `10`],
        [8, `8`],
        [6, `6`],
        [5, `5`],
        [4, `4`],
      ],
      !0,
    ) +
    q(`codec`, e + `codec`, 0, 1, 0.01, `pct`) +
    `</div>`
  );
}
var xi = 0;
function Si() {
  let e = E(`#miclevel`);
  if (!e) return;
  let t = e.clientWidth || 260,
    n = $n(e, t, 14);
  ((n.fillStyle = B.rule2), n.fillRect(0, 0, t, 14));
  let r = Math.min(1, X.level * 1.4);
  ((n.fillStyle = r > 0.95 ? `#c42b17` : B.blue),
    n.fillRect(0, 0, t * r, 14),
    X.stream || ((n.fillStyle = B.mute), (n.font = `10px ` + Ct), (n.textBaseline = `middle`), n.fillText(`off`, 6, 7)),
    clearTimeout(xi),
    X.stream && (xi = setTimeout(Si, 90)));
}
var Ci = (e) => ((e = Math.floor(e)), Math.floor(e / 16) + 1 + `.` + (Math.floor((e % 16) / 4) + 1) + `.` + ((e % 4) + 1));
function wi() {
  let e = [];
  for (let t of k.tracks) if (w(t)) for (let n of t.clips) e.push([t, n]);
  return e;
}
function Ti() {
  let e = E(`#swave`),
    t = N();
  if (!e || !t) return;
  let n = e.clientWidth || 260,
    r = $n(e, n, 64),
    i = pn.sample(t);
  if (((r.fillStyle = B.rule2), r.fillRect(0, 0, n, 64), !i)) {
    ((r.fillStyle = B.mute), (r.font = `11px ` + Ct), (r.textBaseline = `middle`), r.fillText(t.sample ? `loading…` : `no sound`, 8, 32));
    return;
  }
  nr(r, i, 0, 2, n, 60, B.ink2);
  let a = t.p.start * n,
    o = t.p.end * n;
  if (
    ((r.fillStyle = B.bg),
    (r.globalAlpha = 0.7),
    r.fillRect(0, 0, a, 64),
    r.fillRect(o, 0, n - o, 64),
    (r.globalAlpha = 1),
    (r.fillStyle = B.blue),
    r.fillRect(a, 0, 1.5, 64),
    r.fillRect(o - 1.5, 0, 1.5, 64),
    t.kind === `sampler` && t.p.mode === `slices`)
  ) {
    r.fillStyle = B.blue;
    for (let e = 1; e < 8; e++) r.fillRect(a + ((o - a) * e) / 8, 54, 1, 10);
  }
}
function Ei(e) {
  let t = e.slice(0, 1),
    n = e.slice(2);
  return [t === `s` ? k : t === `c` ? Kt() : N(), n];
}
function Di(e, t) {
  return t.split(`.`).reduce((e, t) => (e == null ? e : e[t]), e);
}
function Oi(e, t, n) {
  let r = t.split(`.`),
    i = e;
  for (let e = 0; e < r.length - 1; e++) i = i[r[e]];
  i[r[r.length - 1]] = n;
}
function ki(e, t) {
  switch (e) {
    case `pct`:
      return Math.round(t * 100) + `%`;
    case `pct1`:
      return (t * 100).toFixed(1) + `%`;
    case `mix`:
      return Math.round((1 - t) * 100) + ` / ` + Math.round(t * 100);
    case `s`:
      return t < 1 ? Math.round(t * 1e3) + ` ms` : t.toFixed(2) + ` s`;
    case `hz`:
      return t >= 1e3 ? (t / 1e3).toFixed(t >= 1e4 ? 1 : 2) + ` khz` : Math.round(t) + ` hz`;
    case `st`:
      return (t > 0 ? `+` : ``) + t + ` st`;
    case `c`:
      return t + ` ct`;
    case `x1`:
      return (+t).toFixed(1);
    case `x2`:
      return `×` + (+t).toFixed(2);
    case `ms`:
      return (t > 0 ? `+` : ``) + Math.round(t) + ` ms`;
    case `msp`:
      return Math.round(t) + ` ms`;
    case `ps`:
      return Math.round(t) + ` / s`;
    case `int`:
      return String(Math.round(t));
    case `wpm`:
      return Math.round(t) + ` wpm`;
    case `gap`:
      return Math.round(t * 10) + ` ms`;
    case `pan`:
      return Math.abs(t) < 0.01 ? `centre` : (t < 0 ? `left ` : `right `) + Math.round(Math.abs(t) * 100);
  }
  return String(t);
}
function Ai(e) {
  e.querySelectorAll(`[data-b]`).forEach((e) => {
    let [t, n] = Ei(e.dataset.b);
    if (!t) return;
    let r = Di(t, n);
    if (e.type === `checkbox`) e.checked = !!r;
    else if (e.dataset.log) {
      let [t, n] = e.dataset.log.split(`,`).map(Number);
      e.value = Math.log(D(r, t, n) / t) / Math.log(n / t);
    } else e.hasAttribute(`data-plus1`) ? (e.value = r + 1) : (document.activeElement !== e || e.type !== `number`) && (e.value = r ?? ``);
    let i = e.parentElement && e.parentElement.querySelector(`.v`);
    i && e.dataset.fmt && (i.textContent = ki(e.dataset.fmt, r));
  });
}
function ji(e) {
  if (e.type === `checkbox`) return e.checked;
  if (e.dataset.log) {
    let [t, n] = e.dataset.log.split(`,`).map(Number);
    return Math.round(t * (n / t) ** +parseFloat(e.value));
  }
  if (e.type === `range` || e.type === `number` || e.hasAttribute(`data-num`)) {
    let t = parseFloat(e.value);
    return isFinite(t) ? (e.hasAttribute(`data-plus1`) && --t, t) : null;
  }
  return e.value;
}
var Mi = 0,
  Ni = 0,
  Pi = 0;
function Fi(e, t) {
  let n = e.dataset.b,
    [r, i] = Ei(n);
  if (!r) return;
  let a = ji(e);
  if (a == null) return;
  if (e.type === `number`) {
    if (!t) return;
    let n = parseFloat(e.min),
      r = parseFloat(e.max);
    (isFinite(n) && (a = Math.max(n - +!!e.hasAttribute(`data-plus1`), a)), isFinite(r) && (a = Math.min(r, a)), (a = Math.round(a)));
  }
  if (Di(r, i) === a) return;
  ((i === `bpm` || i === `speed`) && Kn(), Oi(r, i, a));
  let o = e.parentElement && e.parentElement.querySelector(`.v`);
  if ((o && e.dataset.fmt && (o.textContent = ki(e.dataset.fmt, a)), n.startsWith(`s:`)))
    (i === `bars` && ((k.loop.b = D(k.loop.b, 1, k.bars)), (k.loop.a = D(k.loop.a, 0, k.loop.b - 1)), (Dn = Math.min(Dn, P() - 1))),
      i === `speed` && Kn(),
      (i === `loop.a` || i === `loop.b`) && ((k.loop.on = !0), (k.loop.a = D(k.loop.a, 0, k.bars - 1)), (k.loop.b = D(k.loop.b, k.loop.a + 1, k.bars))),
      Ya(),
      An(),
      H(),
      fo(),
      (i === `bpm` || i === `bars`) && po());
  else if (n.startsWith(`c:`)) {
    let e = r;
    if (e.rec) {
      (i === `name` && Li(), H(), fo());
      return;
    }
    (i === `engine` && (a === `piper` && !e.pv && (e.pv = Et[e.lang] || `en_US-lessac-medium`), (e.pspeed ??= 1), (e.ppitch ??= 0), J()),
      clearTimeout(Mi),
      (Mi = setTimeout(
        () => {
          (cn(e).then(() => {
            H();
          }),
            Li());
        },
        i === `text` ? 500 : 150,
      )),
      i === `rate` && H());
    for (let t of k.tracks) t.kind === `sampler` && t.sample && t.sample.kind === `voice` && t.sample.clipId === e.id && ((t.sample.clip = Ri(e)), _n());
    fo();
  } else if (i === `name`) (K(), fo());
  else if (i === `len`)
    (a > 0 &&
      a < P() &&
      (w(N())
        ? N().clips.forEach((e) => {
            e.s >= a && (e.s %= a);
          })
        : N().notes.forEach((e) => {
            e.s >= a && (e.s %= a);
          })),
      Xa(),
      Q());
  else if (i === `nudge` || i === `drift`) (fo(), H());
  else if (N().kind === `mic` && i.startsWith(`p.`)) (ya(), fo());
  else if (N().kind === `drone` && i.startsWith(`p.`)) {
    let e = N(),
      t = L[e.id] && L[e.id].st;
    (t && t.drone && I && $e(t.drone, Object.assign({}, e.p, { hz: (e.p.hz || 55) * (k.speed || 1) }), I.currentTime, i === `p.hz` ? e.p.glide || 0.2 : 0.05),
      (i === `p.wave` || i === `p.noise`) &&
        R &&
        (tt(t.drone, I.currentTime),
        (t.drone = null),
        $e(Qe(I, jn(e.id), e, t, I.currentTime + 0.05), Object.assign({}, e.p, { hz: (e.p.hz || 55) * (k.speed || 1) }), I.currentTime + 0.05, 0.001)),
      pa(e, i, a),
      Qa(),
      fo());
  } else if (N().kind === `loop` && i.startsWith(`p.`)) {
    let e = N();
    (clearTimeout(Pi),
      (Pi = setTimeout(() => {
        i === `p.stretch` || i === `p.rev` ? _n().then(() => Vn(e)) : Vn(e);
      }, 200)),
      Ti(),
      H(),
      fo());
  } else
    (i.startsWith(`tape.`) || pa(N(), i, a),
      i.startsWith(`p.`) &&
        N().kind !== `voice` &&
        ![`p.mode`, `p.start`, `p.end`, `p.rev`].includes(i) &&
        (clearTimeout(Ni),
        (Ni = setTimeout(() => {
          let e = N();
          e && Yn(e, e.kind === `drums` ? (i.startsWith(`p.lv.`) ? +i.slice(5) : 0) : Ii(e));
        }, 260))),
      i === `p.mode` && (J(), Yi()),
      (i === `p.start` || i === `p.end` || i === `p.mode` || i === `p.rev`) && Ti(),
      An(),
      K(),
      H(),
      fo());
}
var Ii = (e) => {
  if (e.kind === `sampler` && e.p.mode === `slices`) return 0;
  let t = e.notes.map((e) => e.n);
  return t.length ? t[0] : 60;
};
(document.addEventListener(`input`, (e) => {
  e.target.matches(`[data-b]`) && Fi(e.target, !1);
}),
  document.addEventListener(`change`, (e) => {
    e.target.matches(`[data-b]`) && (Fi(e.target, !0), e.target.type === `number` && Ai(e.target.closest(`.sec, .bar`) || document));
  }));
function Li() {
  let e = N();
  if (!e || !w(e)) return;
  Ea();
  let t = E(`#panel .clips`);
  t &&
    (t.innerHTML = e.clips
      .slice()
      .sort((e, t) => e.s - t.s)
      .map(
        (e) =>
          `<button type="button" data-clip="${e.id}" aria-current="${e.id === A.clip}" aria-selected="${j.clips.has(e.id)}"><span class="d">${Ci(e.s)}</span>${O(qt(e).replace(/\s+/g, ` `))}</button>`,
      )
      .join(``));
}
var Ri = (e) =>
  e.rec
    ? { rec: !0, id: e.id, path: e.path, name: e.name, dur: e.dur }
    : {
        text: e.text,
        lang: e.lang,
        variant: e.variant,
        pitch: e.pitch,
        speed: e.speed,
        gap: e.gap,
        amp: e.amp,
        engine: e.engine || ``,
        pv: e.pv || ``,
        pspeed: e.pspeed || 1,
        ppitch: e.ppitch || 0,
      };
(E(`#panel`).addEventListener(`click`, async (e) => {
  let t = N();
  if (!t) return;
  let n = e.target,
    r = n.closest(`[data-preset]`);
  if (r) {
    F();
    let e = Lt[t.kind][r.dataset.preset];
    (Object.assign(t.p, St(e)), t.kind === `drums` && !t.p.lv && (t.p.lv = St(Ft.drums.lv)), J(), Yi(), An(), H(), Q(), Yn(t, t.kind === `drums` ? 0 : Ii(t)));
    return;
  }
  let i = n.closest(`[data-clip]`);
  if (i) {
    let n = t.clips.find((e) => e.id === i.dataset.clip);
    n && (e.shiftKey || e.metaKey || e.ctrlKey ? (j.clips.has(n.id) ? j.clips.delete(n.id) : j.clips.add(n.id), (A.clip = n.id)) : Or(n, !1));
    let r = Kt();
    if ((J(), r)) {
      let e = ar(t),
        n = E(`#edwrap`);
      n.scrollLeft = Math.max(0, r.s * e.sw - 40);
    }
    H();
    return;
  }
  if (n.id === `addclip`) {
    di(t, Math.floor(z()));
    return;
  }
  if (n.id === `mic-on`) {
    va();
    return;
  }
  if (n.id === `s-mic`) {
    Bi();
    return;
  }
  if (n.id === `s-link`) {
    zi();
    return;
  }
  if (n.id === `a-clear`) {
    ma(t);
    return;
  }
  let a = n.closest(`[data-lane]`);
  if (a) {
    ma(t, a.dataset.lane);
    return;
  }
  let o = Kt();
  if (n.id === `c-listen` && o) Zn(o, t);
  else if (n.id === `c-wav` && o) {
    let e = await cn(o);
    e && eo(ft(e, 1).blob, to(`wav`, qt(o).slice(0, 24)));
  } else if (n.id === `c-del` && o) (j.clips.size || Or(o, !1), Lr(), K());
  else if (n.id === `c-samp` && o) {
    F();
    let e = k.tracks.find((e) => e.kind === `sampler`);
    if (!e) {
      ((e = M(`sampler`, { name: `sampler` })), (e.p.mode = `slices`), k.tracks.push(e));
      for (let t = 3; t < k.bars; t += 4) {
        for (let n = 0; n < 8; n++) e.notes.push({ s: t * 16 + n, l: 1, n, v: 0.85 });
        [0, 1, 0, 1, 2, 3, 6, 7].forEach((n, r) => e.notes.push({ s: t * 16 + 8 + r, l: 1, n, v: 0.85 }));
      }
    }
    ((e.sample = { kind: `voice`, clipId: o.id, clip: Ri(o), name: `“` + qt(o).replace(/\s+/g, ` `).slice(0, 24) + `”` }),
      _n(),
      An(),
      ii(e.id),
      Q(),
      $(`the clip is now the sound of ` + e.name + `. in slices, each row plays an eighth of it.`));
  } else
    n.id === `s-load`
      ? E(`#sfile`).click()
      : n.id === `s-fx`
        ? Gi()
        : n.id === `t-del`
          ? (j.tracks.clear(), j.tracks.add(t.id), j.notes.clear(), j.clips.clear(), (j.region = null), Lr())
          : n.id === `t-dup` && (F(), j.tracks.clear(), Rr([t.id]), An(), ii(A.cur), Q());
}),
  E(`#panel`).addEventListener(`change`, (e) => {
    if (e.target.id !== `s-voice` || !e.target.value) return;
    let [t, n] = e.target.value.split(`:`),
      r = k.tracks.find((e) => e.id === t),
      i = r && r.clips.find((e) => e.id === n),
      a = N();
    i &&
      a &&
      (a.kind === `loop`
        ? (F(),
          (a.sample = { kind: `voice`, clipId: i.id, clip: Ri(i), name: `“` + qt(i).replace(/\s+/g, ` `).slice(0, 24) + `”` }),
          _n().then(() => Vn(a)),
          J(),
          K(),
          Q())
        : (F(), (a.sample = { kind: `voice`, clipId: i.id, clip: Ri(i), name: `“` + qt(i).replace(/\s+/g, ` `).slice(0, 24) + `”` }), _n(), J(), K(), Q()));
  }));
async function zi() {
  if (!N()) return;
  let e = prompt(
    `the address of an audio or video file (mp3, wav, m4a, mp4…), or a dropbox link to one. youtube and instagram pages do not work: download the file first.`,
  );
  if (!e) return;
  let t = e.trim();
  if (!/^https?:\/\//i.test(t)) $(`that is not a web address.`);
  else {
    (/dropbox\.com/.test(t) && (t = t.replace(/[?&]dl=0/, ``).replace(/[?&]raw=1/, ``) + (t.includes(`?`) ? `&` : `?`) + `dl=1`), $(`fetching…`));
    try {
      let { data: e } = await T.auth.getSession(),
        n = e && e.session ? e.session.access_token : ht.key,
        r = await fetch(ht.url + `/functions/v1/xfind?media=` + encodeURIComponent(t), { headers: { Authorization: `Bearer ` + n, apikey: ht.key } });
      if (!r.ok) {
        let e = ``;
        try {
          e = (await r.json()).error || ``;
        } catch {}
        throw Error(e || `could not fetch it (` + r.status + `)`);
      }
      let i = await r.blob(),
        a = (r.headers.get(`X-File-Name`) || decodeURIComponent((t.split(`?`)[0].split(`/`).pop() || `link`).slice(0, 50)) || `link`).slice(0, 60);
      await Vi(new File([i], a, { type: i.type || `audio/mpeg` }));
    } catch (e) {
      $(e.message || String(e));
    }
  }
}
async function Bi() {
  let e = N();
  if (!(!e || (e.kind !== `sampler` && e.kind !== `loop`))) {
    if (X.samp) {
      let e = X.samp;
      ((X.samp = null), (X.hold = !1));
      let t = X.chunks;
      X.chunks = [];
      let n = I.sampleRate,
        r = e.f0,
        i = Math.round(I.currentTime * n),
        a = i - r;
      if ((J(), a < n * 0.1)) {
        $(`too short.`);
        return;
      }
      let o = new Float32Array(a);
      for (let e of t) {
        let t = Math.max(r, e.f),
          n = Math.min(i, e.f + e.d.length);
        n <= t || o.set(e.d.subarray(t - e.f, n - e.f), t - r);
      }
      let s = new AudioBuffer({ length: a, numberOfChannels: 1, sampleRate: n });
      (s.copyToChannel(o, 0), await Vi(new File([ft(s, 1).blob], `mic ` + new Date().toISOString().slice(11, 19).replace(/:/g, `.`) + `.wav`, { type: `audio/wav` })));
    } else
      (await va()) &&
        ((X.chunks = []),
        (X.hold = !0),
        (X.samp = { f0: Math.round(I.currentTime * I.sampleRate) }),
        J(),
        $(`recording from the microphone: press the button again to stop (30 s at most).`),
        setTimeout(() => {
          X.samp && Bi();
        }, 3e4));
  }
}
E(`#sfile`).addEventListener(`change`, async (e) => {
  let t = e.target.files && e.target.files[0];
  ((e.target.value = ``), await Vi(t));
});
async function Vi(e) {
  let t = N();
  if (!e || !t || (t.kind !== `sampler` && t.kind !== `loop`)) return;
  if (e.size > vt) {
    $(`this file is larger than 50 mb.`);
    return;
  }
  let n;
  try {
    n = await hn(await e.arrayBuffer());
  } catch {
    $(`this file could not be read as sound.`);
    return;
  }
  F();
  let r = `local-` + xt();
  ((t.sample = { kind: `file`, name: e.name, mime: e.type || ``, local: r }),
    /^meme sound/.test(t.name) && (t.name = e.name.replace(/\.[a-z0-9]+$/i, ``).slice(0, 40)),
    ln.set(t.id, { key: gn(t.sample), buf: n }),
    J(),
    K(),
    H(),
    $(`keeping the sound with the piece…`));
  let i = ((e.name || ``).match(/\.([a-z0-9]+)$/i) || [0, `wav`])[1].toLowerCase(),
    a = gt + `/ggl-` + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + `.` + i,
    { error: o } = await T.storage.from(_t).upload(a, e, { contentType: e.type || void 0, upsert: !1 });
  o
    ? ($(`the sound could not be kept with the piece; it stays for this session only.`), Q())
    : ((t.sample = { kind: `file`, name: e.name, mime: e.type || ``, path: a }), (ln.get(t.id).key = gn(t.sample)), $(`kept with the piece.`), Q());
}
var Y = { q: `meme`, page: 0, results: [], more: !1, busy: !1, src: null, playing: -1, loading: -1, bufs: new Map() };
function Hi() {
  if (Y.src) {
    try {
      ((Y.src.onended = null), Y.src.stop());
    } catch {}
    Y.src = null;
  }
  ((Y.playing = -1), (Y.loading = -1));
}
async function Ui(e) {
  let { data: t } = await T.auth.getSession(),
    n = t && t.session ? t.session.access_token : ht.key,
    r = await fetch(ht.url + `/functions/v1/xfind?snd=` + encodeURIComponent(e), { headers: { Authorization: `Bearer ` + n, apikey: ht.key } });
  if (!r.ok) {
    let e = ``;
    try {
      e = (await r.json()).error || ``;
    } catch {}
    throw Error(`could not get the sound` + (e ? ` (` + e + `)` : ``));
  }
  return r.blob();
}
async function Wi(e) {
  Hi();
  let t = Y.results[e];
  if (t) {
    ((Y.loading = e), qi());
    try {
      let n = kn(),
        r = Y.bufs.get(t.url);
      if ((r || ((r = await hn(await (await Ui(t.url)).arrayBuffer())), Y.bufs.size > 24 && Y.bufs.clear(), Y.bufs.set(t.url, r)), Y.loading !== e)) return;
      let i = n.createBufferSource();
      ((i.buffer = r),
        i.connect(n.destination),
        (i.onended = () => {
          Y.src === i && ((Y.src = null), (Y.playing = -1), qi());
        }),
        i.start(),
        (Y.src = i),
        (Y.playing = e),
        (Y.loading = -1),
        qi());
    } catch (e) {
      ((Y.loading = -1), $(`this sound does not play: ` + (e.message || e)), qi());
    }
  }
}
function Gi() {
  let e = E(`#fxbox`);
  (e || ((e = document.createElement(`div`)), (e.id = `fxbox`), (e.className = `fxbox`), document.body.appendChild(e)), (e.hidden = !1), qi(), Y.results.length || Ji());
}
function Ki() {
  Hi();
  let e = E(`#fxbox`);
  e && (e.hidden = !0);
}
function qi() {
  let e = E(`#fxbox`);
  e &&
    !e.hidden &&
    (e.innerHTML =
      `<div class="fxin" role="dialog" aria-label="meme sounds"><div class="fxh"><span>meme sounds</span><button class="btn" type="button" data-fx="x">close</button></div><form class="fxq" data-fx="form"><input type="search" value="${O(Y.q)}" aria-label="search sounds" placeholder="search"><button class="btn p" type="submit">search</button></form>` +
      (Y.busy ? `<p class="hint">searching…</p>` : ``) +
      `<div class="fxl">${Y.results.map((e, t) => `<div class="fxr"><button class="btn" type="button" data-fxp="${t}">${Y.playing === t ? `stop` : Y.loading === t ? `wait…` : `listen`}</button><span>${O(e.title || `sound`)}</span><button class="btn p" type="button" data-fxu="${t}">use</button></div>`).join(``)}</div>` +
      (Y.more && Y.results.length ? `<div class="btns"><button class="btn" type="button" data-fx="more">more</button></div>` : ``) +
      `</div>`);
}
async function Ji(e) {
  if (Y.q.trim()) {
    ((Y.busy = !0), e ? Y.page++ : ((Y.page = 0), (Y.results = []), Hi()), qi());
    try {
      let { data: t, error: n } = await T.functions.invoke(`xfind`, { body: { q: Y.q, kind: `sound`, page: Y.page } });
      if (n) throw n;
      let r = (t && t.results) || [];
      ((Y.results = e ? Y.results.concat(r) : r), (Y.more = !!(t && t.more)), t && t.error && !r.length && $(t.error));
    } catch (e) {
      $(`search failed: ` + (e.message || e));
    }
    ((Y.busy = !1), qi());
  }
}
(document.addEventListener(`click`, async (e) => {
  let t = E(`#fxbox`);
  if (!t || t.hidden || !t.contains(e.target)) return;
  let n = e.target.closest(`[data-fx],[data-fxp],[data-fxu]`);
  if (!n) e.target === t && Ki();
  else {
    if (n.dataset.fx === `x`) return Ki();
    if (n.dataset.fx === `more`) return Ji(!0);
    if (n.dataset.fxp != null) {
      let e = +n.dataset.fxp;
      Y.playing === e || Y.loading === e ? (Hi(), qi()) : Wi(e);
    } else if (n.dataset.fxu != null) {
      let e = Y.results[+n.dataset.fxu];
      ((n.disabled = !0), (n.textContent = `getting it…`));
      try {
        let t = await Ui(e.url);
        (Ki(), await Vi(new File([t], (e.title || `sound`).replace(/[\\/:*?"<>|]+/g, ` `).slice(0, 50) + `.mp3`, { type: t.type || `audio/mpeg` })));
      } catch (e) {
        ($(e.message || String(e)), (n.disabled = !1), (n.textContent = `use`));
      }
    }
  }
}),
  document.addEventListener(`submit`, (e) => {
    if (e.target.closest && e.target.closest(`#fxbox`)) {
      e.preventDefault();
      let t = e.target.querySelector(`input`);
      ((Y.q = t ? t.value : Y.q), Ji());
    }
  }),
  document.addEventListener(`keydown`, (e) => {
    let t = E(`#fxbox`);
    t && !t.hidden && e.key === `Escape` && Ki();
  }));
function Yi() {
  let e = N(),
    t = ar(e),
    n = E(`#edbar`);
  if ((Ea(), !e)) {
    n.innerHTML = ``;
    return;
  }
  let r = (e, t) => e.map(([e, n]) => `<option value="${e}"${String(e) === String(t) ? ` selected` : ``}>${n}</option>`).join(``),
    i = `<span class="t">${O(e.name)}</span>`;
  (t.mode === `roll` && (i += `<label>new notes <select id="e-len">${r(zt, A.len)}</select></label>`),
    t.mode !== `voice` && (i += `<label>loudness <select id="e-vel">${r(Bt, A.vel)}</select></label>`),
    e.kind === `drums` &&
      (i += `<span class="grp"><select id="e-pat" aria-label="pattern">${r(
        Object.keys(Rt).map((e) => [e, e]),
        A.pat,
      )}</select><button class="btn" type="button" id="e-fill">fill the song</button></span>`),
    t.mode === `roll` &&
      (i += `<span class="grp">transpose <button class="btn" type="button" data-tr="-12">−oct</button><button class="btn" type="button" data-tr="-1">−1</button><button class="btn" type="button" data-tr="1">+1</button><button class="btn" type="button" data-tr="12">+oct</button></span>`),
    t.mode === `voice`
      ? e.kind === `voice`
        ? (i += `<button class="btn" type="button" id="e-addclip">+ clip at the playhead</button>`)
        : (i += `<span class="hint" style="margin:0">${X.stream ? `rec, then play: each pass is a take` : `the microphone is off: turn it on in the settings`}</span>`)
      : (i += `<span class="grp">repeat the first <select id="e-rep" aria-label="bars to repeat">${r(
          [
            [1, `1 bar`],
            [2, `2 bars`],
            [4, `4 bars`],
            [8, `8 bars`],
          ],
          A.rep,
        )}</select><button class="btn" type="button" id="e-repb">to the end</button></span><button class="btn" type="button" id="e-clear">clear</button>`),
    t.mode !== `none` &&
      (i += `<span class="grp tool" role="radiogroup" aria-label="tool"><button class="btn" type="button" data-tool="draw" aria-pressed="${A.tool !== `select`}" title="click to write notes; click a note to pick it, drag to move, double-click to remove">draw</button><button class="btn" type="button" data-tool="select" aria-pressed="${A.tool === `select`}" title="drag a rectangle to select; shift adds; alt-drag copies">select</button></span>`),
    (i += `<span class="grp"><button class="btn" type="button" id="e-undo" title="undo (ctrl z)">undo</button><button class="btn" type="button" id="e-redo" title="redo (ctrl shift z)">redo</button></span>`),
    (i += `<label><input type="checkbox" id="e-auto"${A.showAuto === !1 ? `` : ` checked`}> moves</label>`),
    (i += `<label>zoom <select id="e-zoom">${r(
      [
        [8, `far`],
        [12, `medium`],
        [18, `near`],
        [28, `close`],
      ],
      A.zoom,
    )}</select></label><label><input type="checkbox" id="e-follow"${A.follow ? ` checked` : ``}> follow</label>`),
    (n.innerHTML = i));
}
(E(`#edbar`).addEventListener(`change`, (e) => {
  let t = e.target.id;
  if (t === `e-len`) A.len = +e.target.value;
  else if (t === `e-vel`) A.vel = +e.target.value;
  else if (t === `e-pat`) A.pat = e.target.value;
  else if (t === `e-rep`) A.rep = +e.target.value;
  else if (t === `e-zoom`) {
    let t = E(`#edwrap`),
      n = ar(N()),
      r = n ? t.scrollLeft / n.sw : 0;
    ((A.zoom = +e.target.value), n && (t.scrollLeft = r * A.zoom), H());
  } else t === `e-follow` ? (A.follow = e.target.checked) : t === `e-auto` && ((A.showAuto = e.target.checked), H());
}),
  E(`#edbar`).addEventListener(`click`, (e) => {
    let t = N();
    if (!t) return;
    let n = e.target;
    if (n.id === `e-undo`) return Zt(!0);
    if (n.id === `e-redo`) return Zt(!1);
    if (n.dataset.tool) ((A.tool = n.dataset.tool), Yi(), E(`#edc`).classList.toggle(`sel`, A.tool === `select`));
    else {
      if (n.id === `e-addclip`) return di(t, Math.floor(z()));
      if (n.id === `e-fill`) (F(), Gt(t, A.pat, k.bars), Xa(), Q(), R || Ln());
      else if (n.dataset.tr) {
        F();
        let e = +n.dataset.tr;
        (t.notes.forEach((t) => {
          t.n = D(t.n + e, 24, 95);
        }),
          Xa(),
          Q(),
          Yn(t, Ii(t)));
      } else if (n.id === `e-repb`) {
        F();
        let e = A.rep * 16,
          n = t.notes.filter((t) => t.s < e),
          r = [];
        for (let t = 0; t < P(); t += e) for (let e of n) e.s + t < P() && r.push(Object.assign({}, e, { s: e.s + t }));
        ((t.notes = r), Xa(), Q());
      } else n.id === `e-clear` && (F(), (t.notes = []), Xa(), Q(), $(`cleared. undo brings it back.`));
    }
  }));
var Xi = new Map(),
  Zi = new WeakMap(),
  Qi = {
    KeyA: 0,
    KeyW: 1,
    KeyS: 2,
    KeyE: 3,
    KeyD: 4,
    KeyF: 5,
    KeyT: 6,
    KeyG: 7,
    KeyY: 8,
    KeyH: 9,
    KeyU: 10,
    KeyJ: 11,
    KeyK: 12,
    KeyO: 13,
    KeyL: 14,
    KeyP: 15,
    Semicolon: 16,
  },
  $i = [`a`, `w`, `s`, `e`, `d`, `f`, `t`, `g`, `y`, `h`, `u`, `j`, `k`, `o`, `l`, `p`, `;`],
  ea = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4, Digit6: 5, Digit7: 6, Digit8: 7, KeyA: 0, KeyS: 1, KeyD: 2, KeyF: 3, KeyG: 4, KeyH: 5, KeyJ: 6, KeyK: 7 },
  ta = (e) => !!e && (e.kind === `drums` || w(e) || (e.kind === `sampler` && e.p.mode === `slices`)),
  na = (e) => e.clips.slice().sort((e, t) => e.s - t.s);
function ra(e) {
  if (A.oct[e.id] == null) {
    let t = (e.notes || []).map((e) => e.n).sort((e, t) => e - t),
      n = t.length ? t[Math.floor(t.length / 2)] : 60;
    A.oct[e.id] = D(Math.floor((n - 6) / 12) * 12, 24, 84);
  }
  return A.oct[e.id];
}
function ia(e, t, n, r) {
  if (((r ||= N()), !r)) return;
  kn();
  let i = L[r.id];
  if (!i) return;
  Xi.has(e) && aa(e);
  let a = I.currentTime + 0.003,
    o = null,
    s = null;
  if (w(r)) {
    if (((s = na(r)[t]), !s)) return;
    let e = pn.voice(s);
    if (!e) {
      cn(s);
      return;
    }
    ke(I, i.input, a, s, e, 0, k.speed || 1);
  } else
    r.kind === `drone`
      ? (i.st.drone || ($e(Qe(I, i.input, r, i.st, a), Object.assign({}, r.p, { hz: (r.p.hz || 55) * (k.speed || 1) }), a, 0.001), (i.st.droneHeld = !0)),
        ot(I, i.input, { tr: r, nt: { s: 0, l: 1, n: t, v: n } }, a, k, pn, i.st),
        (o = { drone: !0 }))
      : (o = ot(I, i.input, { tr: r, nt: { s: 0, l: 1024, n: t, v: n } }, a, k, pn, i.st));
  let c = { tr: r, n: t, h: o, v: n, rec: null };
  (Xi.set(e, c), sa(), A.rec && R && Sa(c, s));
}
function aa(e) {
  let t = Xi.get(e);
  if (t) {
    if ((Xi.delete(e), t.h && t.h.drone)) {
      let e = L[t.tr.id];
      e && e.st.droneHeld && !R && ![...Xi.values()].some((e) => e.tr === t.tr) && (tt(e.st.drone, I.currentTime), (e.st.drone = null), (e.st.droneHeld = !1));
    } else t.h && I && Ee(t.h, I.currentTime);
    (t.rec && Ca(t), sa());
  }
}
function oa() {
  for (let e of [...Xi.keys()]) aa(e);
}
function sa() {
  let e = new Set();
  for (let t of Xi.values()) t.tr.id === A.cur && e.add(t.n);
  bt(`#playbar [data-n]`).forEach((t) => t.classList.toggle(`on`, e.has(+t.dataset.n)));
}
function ca(e) {
  let t = N();
  if (!t) return !1;
  if (e.code === `KeyR`) return (e.repeat || wa(), !0);
  if (e.code === `KeyM`) return (e.repeat || Ta(), !0);
  if ((e.code === `KeyZ` || e.code === `KeyX`) && !ta(t)) return (e.preventDefault(), e.repeat || la(e.code === `KeyZ` ? -12 : 12), !0);
  let n = ta(t) ? ea[e.code] : Qi[e.code] == null ? void 0 : ra(t) + Qi[e.code];
  return n != null && (e.preventDefault(), e.repeat || ia(`k` + e.code, n, A.vel), !0);
}
function la(e) {
  let t = N();
  t && !ta(t) && (oa(), (A.oct[t.id] = D(ra(t) + e, 12, 96)), Ea());
}
var ua = !1;
function da() {
  let e = A.q,
    [t, n] = Mn(),
    r = k.loop.on ? n : P(),
    i = e ? Math.round(z() / e) * e : Math.round(z() * 1e3) / 1e3;
  return (i >= r && (i = k.loop.on ? t : r - 0.001), D(i, 0, P() - 0.001));
}
var fa = new Map();
function pa(e, t, n) {
  if (!A.rec || !R) return !1;
  ((ua ||= (F(), !0)), (e.auto = e.auto || {}));
  let r = (e.auto[t] = e.auto[t] || []),
    i = Math.round(z() * 1e3) / 1e3,
    a = e.id + `|` + t,
    o = fa.get(a),
    s = o == null || o > i ? i - 0.001 : o;
  for (let e = r.length - 1; e >= 0; e--) r[e][0] > s && r[e][0] <= i + 0.001 && r.splice(e, 1);
  let c = r.findIndex((e) => e[0] > i);
  return (c < 0 && (c = r.length), r.splice(c, 0, [i, n]), fa.set(a, i), H(), !0);
}
function ma(e, t) {
  e.auto && (F(), t ? delete e.auto[t] : (e.auto = {}), Q(), J());
}
var X = { stream: null, src: null, gain: null, drive: null, tap: null, mute: null, chunks: [], take: null, routed: null, asking: !1, level: 0 },
  ha = `class T extends AudioWorkletProcessor{constructor(){super();this.buf=new Float32Array(2048);this.n=0;this.f0=0;this.pk=0;}process(I){const x=I[0]&&I[0][0];if(!x)return true;if(!this.n)this.f0=currentFrame;for(let i=0;i<x.length;i++){const a=Math.abs(x[i]);if(a>this.pk)this.pk=a;}this.buf.set(x,this.n);this.n+=x.length;if(this.n>=2048){this.port.postMessage({f:this.f0,d:this.buf.slice(0,this.n),pk:this.pk},[]);this.n=0;this.pk=0;}return true;}}registerProcessor('ggl-tap',T);`;
function ga() {
  let e = N();
  return e && e.kind === `mic` ? e : k.tracks.find((e) => e.kind === `mic`) || null;
}
var _a = () => {
  let e = N();
  return e && e.kind === `mic` ? e : null;
};
async function va() {
  if (X.stream) return !0;
  if (X.asking) return !1;
  X.asking = !0;
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Error(`no microphone in this browser`);
    X.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !1, noiseSuppression: !1, autoGainControl: !1 } });
  } catch (e) {
    return ((X.asking = !1), $(`the microphone was not allowed: ` + (e.message || e.name) + `.`), !1);
  }
  (kn(),
    (X.src = I.createMediaStreamSource(X.stream)),
    (X.gain = I.createGain()),
    (X.drive = I.createWaveShaper()),
    (X.mute = I.createGain()),
    (X.mute.gain.value = 0),
    X.src.connect(X.gain),
    X.gain.connect(X.drive));
  try {
    if (!I.audioWorklet) throw Error(`no worklet`);
    (await I.audioWorklet.addModule(URL.createObjectURL(new Blob([ha], { type: `text/javascript` }))),
      (X.tap = new AudioWorkletNode(I, `ggl-tap`, { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1 })),
      (X.tap.port.onmessage = (e) => {
        let t = e.data;
        ((X.level = t.pk), (X.take || X.hold) && X.chunks.push(t));
      }));
  } catch {
    let e = I.createScriptProcessor(2048, 1, 1),
      t = 0;
    ((e.onaudioprocess = (e) => {
      let n = e.inputBuffer.getChannelData(0).slice(0),
        r = 0;
      for (let e = 0; e < n.length; e++) {
        let t = Math.abs(n[e]);
        t > r && (r = t);
      }
      ((X.level = r), (X.take || X.hold) && X.chunks.push({ f: Math.round(e.playbackTime * I.sampleRate) || t, d: n, pk: r }), (t += n.length));
    }),
      (X.tap = e));
  }
  return (
    X.drive.connect(X.tap),
    X.tap.connect(X.mute),
    X.mute.connect(I.destination),
    (X.asking = !1),
    ya(),
    $(`the microphone is on. with speakers, turn its monitor off or wear headphones.`),
    J(),
    !0
  );
}
function ya() {
  if (!X.drive || !I) return;
  let e = ga();
  if (X.routed) {
    try {
      X.drive.disconnect(X.routed);
    } catch {}
    X.routed = null;
  }
  e &&
    (X.gain.gain.setTargetAtTime(e.p.gain == null ? 1 : e.p.gain, I.currentTime, 0.02),
    X.driveK !== e.p.drive && ((X.drive.curve = Ne(e.p.drive)), (X.driveK = e.p.drive)),
    e.p.monitor !== !1 && L[e.id] && (X.drive.connect(L[e.id].input), (X.routed = L[e.id].input)));
}
function ba(e, t) {
  if (!X.stream) return;
  let n = _a();
  n && ((X.chunks = []), (X.take = { tr: n, step: e, t, f0: Math.round(t * I.sampleRate) }));
}
function xa(e) {
  let t = X.take;
  if (!t) return;
  ((X.take = null), (X.hold = !0));
  let n = Math.round(e * I.sampleRate),
    r = I.sampleRate;
  setTimeout(() => {
    X.hold = !1;
    let e = X.chunks;
    X.chunks = [];
    let i = Math.round(((I.outputLatency || 0) + (I.baseLatency || 0)) * r),
      a = t.f0 + i,
      o = n + i,
      s = o - a;
    if (s < r * 0.25) return;
    let c = new Float32Array(s);
    for (let t of e) {
      let e = Math.max(a, t.f),
        n = Math.min(o, t.f + t.d.length);
      n <= e || c.set(t.d.subarray(e - t.f, n - t.f), e - a);
    }
    let l = 0;
    for (let e = 0; e < s; e += 7) {
      let t = Math.abs(c[e]);
      t > l && (l = t);
    }
    if (l < 0.004) {
      $(`the take was silent and was not kept.`);
      return;
    }
    let u = new AudioBuffer({ length: s, numberOfChannels: 1, sampleRate: r });
    u.copyToChannel(c, 0);
    let d = t.tr,
      f = xt(),
      p = { id: f, s: t.step, rec: !0, name: `take ` + (d.clips.filter((e) => e.rec).length + 1), dur: s / r, rate: 1 };
    (on.set(f, { buf: u }), ua || F(), d.clips.push(p), (A.clip = f), Xa(), J(), Ea(), Qa(), fo());
    let m = ft(u, 1),
      h = gt + `/mic-` + f + `.wav`;
    T.storage
      .from(_t)
      .upload(h, m.blob, { contentType: `audio/wav`, upsert: !1 })
      .then(({ error: e }) => {
        e ? $(`the take could not be kept with the piece; it stays for this session only.`) : ((p.path = h), fo());
      });
  }, 220);
}
function Sa(e, t) {
  ua ||= (F(), !0);
  let n = e.tr,
    r = da(),
    i = I.currentTime + 0.3;
  if (w(n)) {
    let e = Object.assign(St(t), { id: xt(), s: r });
    (n.clips.push(e), Zi.set(e, i), Xa(), Qa());
    return;
  }
  let a = ta(n),
    o = n.notes.find((t) => Math.abs(t.s - r) < 0.001 && t.n === e.n);
  (o ? (o.v = e.v) : ((o = { s: r, l: a ? 1 : A.q || 1, n: e.n, v: Math.round(e.v * 100) / 100 }), n.notes.push(o)),
    Zi.set(o, i),
    a || (e.rec = { nt: o, p0: z(), s: r }),
    Xa(),
    Qa());
}
function Ca(e) {
  let t = e.rec,
    n = A.q,
    [r, i] = Mn(),
    a = z() - t.p0;
  a < 0 && (a += k.loop.on ? i - r : P());
  let o = Math.max(0.1, Math.min(P() - t.s, k.loop.on ? i - r : P()));
  ((t.nt.l = n ? D(Math.max(n, Math.round(a / n) * n), 1, Math.max(1, o)) : D(Math.round(a * 1e3) / 1e3, 0.1, o)), Xa(), fo());
}
function wa() {
  ((A.rec = !A.rec),
    !A.rec && ua && ((ua = !1), Q()),
    !A.rec && X.take && xa(I.currentTime),
    A.rec && R && _a() && X.stream && !X.take && ba(z(), I.currentTime),
    fa.clear(),
    Ka());
  let e = N();
  A.rec
    ? $(
        R
          ? `recording into ` + (e ? e.name : `the selected track`) + `.`
          : `rec is on: press play, then play. what you play goes into ` +
              (e ? e.name : `the selected track`) +
              `, aligned to the steps. undo takes the whole take away.`,
      )
    : $(``);
}
function Ta() {
  ((A.click = !A.click), Ka());
}
function Ea() {
  let e = N(),
    t = E(`#playbar`);
  if (!t) return;
  if (!e) {
    t.innerHTML = ``;
    return;
  }
  let n = ta(e),
    r = window.matchMedia && matchMedia(`(pointer: coarse)`).matches,
    i = `<div class="pbtools">`;
  if (
    (n ||
      (i += `<span class="grp"><button class="btn" type="button" data-oct="-12" title="an octave down (z)" aria-label="an octave down">−</button><span class="oc">${u(ra(e))}</span><button class="btn" type="button" data-oct="12" title="an octave up (x)" aria-label="an octave up">+</button></span>`),
    (i += `<label>rec aligned to <select id="p-q">${[
      [1, `sixteenths`],
      [2, `eighths`],
      [4, `beats`],
      [0, `nothing (free)`],
    ]
      .map(([e, t]) => `<option value="${e}"${e === A.q ? ` selected` : ``}>${t}</option>`)
      .join(``)}</select></label>`),
    (i += Aa ? `<span class="mid">${Ma()}</span>` : `<button class="btn" type="button" id="p-midi">use a midi keyboard</button>`),
    r || (i += `<span class="kh">${n ? `keys 1 to 8, or a to k` : `keys a w s e d f t g y h u j k, z and x for the octave`}; r records, m for the click</span>`),
    (i += `</div>`),
    n)
  ) {
    let t = (t) => (e.kind === `drums` ? c(e)[t] : w(e) ? (na(e)[t] ? qt(na(e)[t]) : ``) : `slice ` + (t + 1));
    i +=
      `<div class="pads">` +
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map((e) => {
          let n = t(e);
          return `<button type="button" class="pad" data-n="${e}"${n ? `` : ` disabled`}><span class="pl">${O(n.replace(/\s+/g, ` `)) || `·`}</span><span class="kk">${e + 1}</span></button>`;
        })
        .join(``) +
      `</div>`;
  } else {
    let n = ra(e),
      a = t.clientWidth || 700,
      o = D(Math.floor(a / 230), 1, 3),
      s = [],
      c = [];
    for (let e = n; e <= n + 12 * o; e++) (or(e) ? c : s).push(e);
    let l = s.length,
      d = (0.62 / l) * 100;
    i +=
      `<div class="kb">` +
      s.map((e) => `<div class="k w" data-n="${e}"><span>${r ? `` : $i[e - n] || ``}</span>${e % 12 == 0 ? `<b>${u(e)}</b>` : ``}</div>`).join(``) +
      c
        .map(
          (e) =>
            `<div class="k bk" data-n="${e}" style="left:${(((s.indexOf(e - 1) + 1) / l) * 100 - d / 2).toFixed(3)}%;width:${d.toFixed(3)}%"><span>${r ? `` : $i[e - n] || ``}</span></div>`,
        )
        .join(``) +
      `</div>`;
  }
  ((t.innerHTML = i), sa());
}
var Da = new Map();
(E(`#playbar`).addEventListener(`pointerdown`, (e) => {
  let t = e.target.closest(`[data-n]`);
  if (!t || t.disabled) return;
  e.preventDefault();
  let n = +t.dataset.n;
  Da.set(e.pointerId, n);
  try {
    E(`#playbar`).setPointerCapture(e.pointerId);
  } catch {}
  ia(`p` + e.pointerId, n, A.vel);
}),
  E(`#playbar`).addEventListener(`pointermove`, (e) => {
    if (!Da.has(e.pointerId) || ta(N())) return;
    let t = document.elementFromPoint(e.clientX, e.clientY),
      n = t && t.closest ? t.closest(`#playbar [data-n]`) : null;
    if (!n) return;
    let r = +n.dataset.n;
    r !== Da.get(e.pointerId) && (Da.set(e.pointerId, r), ia(`p` + e.pointerId, r, A.vel));
  }));
var Oa = (e) => {
  Da.has(e.pointerId) && (Da.delete(e.pointerId), aa(`p` + e.pointerId));
};
(E(`#playbar`).addEventListener(`pointerup`, Oa),
  E(`#playbar`).addEventListener(`pointercancel`, Oa),
  E(`#playbar`).addEventListener(`contextmenu`, (e) => {
    e.target.closest(`[data-n]`) && e.preventDefault();
  }),
  E(`#playbar`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-oct]`);
    t ? la(+t.dataset.oct) : e.target.id === `p-midi` && Na();
  }),
  E(`#playbar`).addEventListener(`change`, (e) => {
    e.target.id === `p-q` && (A.q = +e.target.value);
  }));
var ka = 0;
window.addEventListener(`resize`, () => {
  (clearTimeout(ka), (ka = setTimeout(Ea, 200)));
});
var Aa = null,
  ja = { 35: 0, 36: 0, 37: 7, 38: 1, 40: 1, 39: 2, 42: 3, 44: 3, 46: 4, 41: 5, 43: 5, 45: 5, 47: 6, 48: 6, 50: 6 };
function Ma() {
  let e = 0;
  return (Aa.inputs.forEach(() => e++), e ? e + (e === 1 ? ` midi keyboard` : ` midi keyboards`) : `no midi keyboard connected`);
}
async function Na() {
  if (!navigator.requestMIDIAccess) {
    $(`midi keyboards work in chrome and edge, on computers and on android. safari, on mac, iphone and ipad, does not support them.`);
    return;
  }
  try {
    Aa = await navigator.requestMIDIAccess({ sysex: !1 });
  } catch (e) {
    $(`midi was not allowed: ` + (e.message || e.name));
    return;
  }
  let e = () => {
    (Aa.inputs.forEach((e) => {
      e.onmidimessage = Pa;
    }),
      Ea());
  };
  ((Aa.onstatechange = e), e(), $(Ma() + `. it plays the selected track.`));
}
function Pa(e) {
  let [t, n, r] = e.data,
    i = t & 240,
    a = N();
  if (a) {
    if (i === 144 && r > 0) {
      let e = ta(a) ? (a.kind === `drums` && ja[n] != null ? ja[n] : (((n - 36) % 8) + 8) % 8) : n;
      ia(`m` + n, e, Math.max(0.15, r / 127));
    } else (i === 128 || (i === 144 && r === 0)) && aa(`m` + n);
  }
}
var Fa = () => {
  k && (kn(), [`pointerup`, `touchend`, `keydown`].forEach((e) => window.removeEventListener(e, Fa, !0)));
};
[`pointerup`, `touchend`, `keydown`].forEach((e) => window.addEventListener(e, Fa, !0));
var Z = { fr: null, el: null, dur: 0, ready: !1, lastSync: 0, sound: !1 },
  Ia = () => z() * d(k);
function La() {
  let e = E(`#vidbox`),
    t = E(`#vidin`);
  if (!e) return;
  let n = k.video;
  if (((Z.fr = null), (Z.el = null), (Z.ready = !1), (t.innerHTML = ``), !n)) e.hidden = !0;
  else if (
    ((e.hidden = !1),
    (E(`#vidname`).textContent = n.name || (n.kind === `xn` ? `x-n cut piece` : `video`)),
    (E(`#vid-snd`).checked = !!Z.sound),
    (E(`#vid-snd`).parentElement.hidden = n.kind !== `xn`),
    n.kind === `xn`)
  ) {
    let e = document.createElement(`iframe`);
    ((e.title = `x-n cut`), (e.src = yt + `?id=` + encodeURIComponent(n.id) + `&embed=1`), e.setAttribute(`allow`, `autoplay`), t.appendChild(e), (Z.fr = e));
  } else {
    let e = document.createElement(`video`);
    ((e.playsInline = !0),
      (e.preload = `auto`),
      (e.controls = !1),
      t.appendChild(e),
      (Z.el = e),
      T.storage
        .from(_t)
        .download(n.path)
        .then(({ data: t, error: n }) => {
          if (n) throw n;
          return (
            (e.src = URL.createObjectURL(t)),
            new Promise((t) => {
              ((e.onloadedmetadata = t), (e.onerror = t));
            })
          );
        })
        .then(() => {
          ((Z.dur = e.duration || n.dur || 0), (Z.ready = !0), n.fit && ((n.fit = !1), za()), Ra(R ? `play` : `seek`));
        })
        .catch(() => $(`the video could not be loaded.`)));
  }
}
addEventListener(`message`, (e) => {
  if (e.origin !== location.origin || !e.data || !e.data.xn || !Z.fr || e.source !== Z.fr.contentWindow) return;
  let t = e.data;
  t.xn === `ready` &&
    ((Z.dur = t.dur || 0),
    (Z.ready = !0),
    k.video && !k.video.name && t.name && ((k.video.name = t.name), (E(`#vidname`).textContent = t.name)),
    k.video && k.video.fit && ((k.video.fit = !1), za()),
    Ra(R ? `play` : `seek`),
    Z.fr.contentWindow.postMessage({ xn: `sound`, on: !!Z.sound }, location.origin));
});
function Ra(e) {
  if (!k || !k.video) return;
  let t = Ia();
  if (Z.fr && Z.ready) {
    Z.fr.contentWindow.postMessage({ xn: e === `tick` ? `sync` : e, t }, location.origin);
    return;
  }
  let n = Z.el;
  n &&
    Z.ready &&
    (e === `play`
      ? ((n.currentTime = Math.min(t, Z.dur || t)), n.play().catch(() => {}))
      : e === `pause` || e === `seek`
        ? (n.pause(), (n.currentTime = Math.min(t, Z.dur || t)))
        : Math.abs(n.currentTime - t) > 0.18 && (n.currentTime = t));
}
function za() {
  Z.dur
    ? (F(),
      (k.bars = D(Math.ceil(Z.dur / (d(k) * 16)), 1, 512)),
      (k.loop.on = !1),
      (k.loop.a = 0),
      (k.loop.b = k.bars),
      (Dn = 0),
      Ya(),
      Xa(),
      Q(),
      po(),
      $(`the song is now ` + k.bars + ` bars, ` + qa(P() * d(k)) + `, as long as the video. the loop is off.`))
    : $(`the video is still loading.`);
}
function Ba(e) {
  (F(), (k.video = e), (Z.sound = !1), La(), Q());
}
async function Va() {
  let e =
    E(`#fxbox`) ||
    (() => {
      let e = document.createElement(`div`);
      return ((e.id = `fxbox`), (e.className = `fxbox`), document.body.appendChild(e), e);
    })();
  ((e.hidden = !1),
    (e.innerHTML = `<div class="fxin" role="dialog" aria-label="x-n cut pieces"><div class="fxh"><span>an x-n cut piece</span><button class="btn" type="button" data-fx="x">close</button></div><p class="hint">loading…</p></div>`));
  let { data: t } = await T.from(`boards`)
      .select(`id,data,updated_at`)
      .eq(`data->>tool`, `xnihil`)
      .eq(`data->>mode`, `video`)
      .order(`updated_at`, { ascending: !1 })
      .limit(60),
    n = (t || []).map((e) => ({ id: e.id, name: (e.data && e.data.name) || `untitled` })),
    r = n.map((e) => e.id),
    i = {};
  if (r.length) {
    let { data: e } = await T.from(`xn_thumbs`).select(`id,data`).in(`id`, r);
    (e || []).forEach((e) => {
      i[e.id] = e.data && e.data.thumbs && e.data.thumbs[0];
    });
  }
  e.hidden ||
    (e.innerHTML =
      `<div class="fxin" role="dialog" aria-label="x-n cut pieces"><div class="fxh"><span>an x-n cut piece</span><button class="btn" type="button" data-fx="x">close</button></div>` +
      (n.length
        ? `<div class="xnl">${n.map((e) => `<button type="button" class="xnp" data-xn="${O(e.id)}">${i[e.id] ? `<img src="${O(i[e.id])}" alt="">` : `<i></i>`}<span>${O(e.name)}</span></button>`).join(``)}</div>`
        : `<p class="hint">no x-n cut pieces yet.</p>`) +
      `</div>`);
}
(E(`#vid-xn`).addEventListener(`click`, Va),
  E(`#s-order`).addEventListener(`change`, (e) => {
    k.order = e.target.value.trim();
    let t = st(k.order, k.bars);
    ((E(`#s-orderv`).textContent = k.order && !t.length ? `not understood: write like 1-8 x2, 9-11, 1-4` : t.length ? qa(ct(t) * d(k)) + ` in all` : ``),
      R && (qn(!1), Ln()),
      fo());
  }));
function Ha() {
  let e = E(`#s-events`);
  e &&
    (e.innerHTML =
      (k.events || [])
        .slice()
        .sort((e, t) => e.s - t.s)
        .map(
          (e, t) =>
            `<button type="button" data-ev="${t}"><span class="d">${Ci(e.s)}</span>${e.kind === `end` ? `the song ends here` : `stop for ` + (e.len >= 16 ? e.len / 16 + (e.len === 16 ? ` bar` : ` bars`) : e.len >= 4 ? e.len / 4 + (e.len === 4 ? ` beat` : ` beats`) : e.len + ` steps`)} <span class="d">· remove</span></button>`,
        )
        .join(``) || `<p class="hint" style="margin:0">no stops yet.</p>`);
}
(E(`#s-stop`).addEventListener(`click`, () => {
  F();
  let e = +E(`#s-stoplen`).value || 4;
  ((k.events = (k.events || []).filter((e) => e.s !== Math.floor(z()))), k.events.push({ s: Math.floor(z()), kind: `stop`, len: e }), Ha(), H(), fo());
}),
  E(`#s-end`).addEventListener(`click`, () => {
    (F(), (k.events = (k.events || []).filter((e) => e.kind !== `end`)), k.events.push({ s: Math.floor(z()), kind: `end` }), Ha(), H(), fo());
  }),
  E(`#s-events`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-ev]`);
    if (!t) return;
    F();
    let n = (k.events || []).slice().sort((e, t) => e.s - t.s)[+t.dataset.ev];
    ((k.events = k.events.filter((e) => e !== n)), Ha(), H(), fo());
  }),
  document.addEventListener(`click`, (e) => {
    let t = e.target.closest(`#fxbox [data-xn]`);
    if (!t) return;
    let n = t.querySelector(`span`).textContent;
    (Ki(), Ba({ kind: `xn`, id: t.dataset.xn, name: n, fit: !0 }));
  }),
  E(`#vid-file`).addEventListener(`click`, () => E(`#vfile`).click()),
  E(`#vfile`).addEventListener(`change`, async (e) => {
    let t = e.target.files && e.target.files[0];
    if (((e.target.value = ``), !t)) return;
    if (t.size > vt) {
      $(`this file is larger than 50 mb.`);
      return;
    }
    $(`keeping the video with the piece…`);
    let n = ((t.name || ``).match(/\.([a-z0-9]+)$/i) || [0, `mp4`])[1].toLowerCase(),
      r = gt + `/video-` + Date.now().toString(36) + `.` + n,
      { error: i } = await T.storage.from(_t).upload(r, t, { contentType: t.type || void 0, upsert: !1 });
    if (i) {
      $(`the video could not be kept: ` + i.message);
      return;
    }
    let a = document.createElement(`video`);
    ((a.preload = `metadata`), (a.src = URL.createObjectURL(t)));
    let o = await new Promise((e) => {
      ((a.onloadedmetadata = () => e({ dur: a.duration, w: a.videoWidth, h: a.videoHeight })), (a.onerror = () => e({ dur: 0, w: 0, h: 0 })));
    });
    (URL.revokeObjectURL(a.src),
      $(``),
      Ba({ kind: `file`, path: r, name: t.name.replace(/\.[a-z0-9]+$/i, ``), dur: o.dur || 0, w: o.w, h: o.h, mime: t.type || ``, fit: !0 }));
  }),
  E(`#vidbox`).addEventListener(`click`, (e) => {
    if (e.target.id === `vid-fit`) za();
    else if (e.target.id === `vid-x`) (F(), (k.video = null), La(), Q());
    else if (e.target.id === `vid-send`) Ua();
    else if (e.target.id === `vid-open`) {
      let e = k.video;
      e && e.kind === `xn` && window.open(yt + `?id=` + encodeURIComponent(e.id), `_blank`);
    }
  }),
  E(`#vid-snd`).addEventListener(`change`, (e) => {
    ((Z.sound = e.target.checked), Z.fr && Z.ready && Z.fr.contentWindow.postMessage({ xn: `sound`, on: Z.sound }, location.origin));
  }));
async function Ua() {
  let e = k.video;
  if (!e || no) return;
  no = !0;
  let t = E(`#vid-send`);
  t.disabled = !0;
  try {
    ($(`reading the voices and loading the sounds…`), await _n(), $(`rendering the song…`));
    let t = P(),
      n = st(k.order, k.bars),
      r = await lt(k, pn, 0, t, 44100, 2, 1, n),
      i = dt(r, Math.min(r.length, Math.round((n.length ? ct(n) : t) * d(k) * 44100))),
      a = ft(i),
      o = e.kind === `xn` ? e.id : await Wa(e),
      s = o + `/score-` + gt + `-` + Date.now().toString(36) + `.wav`;
    $(`sending the sound to x-n cut…`);
    let c = await T.storage.from(_t).upload(s, a.blob, { contentType: `audio/wav`, upsert: !1 });
    if (c.error) throw c.error;
    let { data: l, error: u } = await T.from(`xn_content`).select(`id,data`).eq(`id`, o).maybeSingle();
    if (u) throw u;
    let f = (l && l.data) || null;
    if (!f || f.mode !== `video`) throw Error(`the x-n cut piece could not be read`);
    ((f.media = f.media || {}), (f.audio = f.audio || []));
    let p = Object.keys(f.media).find((e) => f.media[e].ggl === gt),
      m = p || `m` + xt();
    if (p) {
      let e = f.media[p].path;
      e &&
        e !== s &&
        T.storage
          .from(_t)
          .remove([e])
          .then(
            () => {},
            () => {},
          );
    }
    f.media[m] = { path: s, kind: `audio`, name: `GG–L · ` + (io.name || `score`), dur: i.duration, w: 0, h: 0, mime: `audio/wav`, ggl: gt };
    let h = f.audio.find((e) => e.media === m);
    h ? ((h.out = i.duration), (h.in = 0)) : ((h = { id: `a` + xt(), media: m, start: 0, in: 0, out: i.duration, vol: 1, fadeIn: 0, fadeOut: 0 }), f.audio.push(h));
    let g = await T.from(`xn_content`).upsert({ id: o, data: f });
    if (g.error) throw g.error;
    $(`done: the sound (` + qa(i.duration) + `) is on the music lane of the x-n cut piece. open it there to export the video.`);
    let _ = E(`#vid-open`);
    _ && ((_.hidden = !1), e.kind !== `xn` && ((e.kind = `xn`), (e.id = o), La(), Q()));
  } catch (e) {
    $(`could not send it: ` + (e.message || e));
  } finally {
    ((no = !1), (t.disabled = !1));
  }
}
async function Wa(e) {
  let t = `w-` + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    n = e.w && e.h ? e.w / e.h : 9 / 16,
    r = n > 1.3 ? `wide` : n > 0.95 ? `square` : n > 0.7 ? `post45` : `story`,
    i = { wide: [1920, 1080], square: [1080, 1080], post45: [1080, 1350], story: [1080, 1920] }[r],
    { data: a } = await T.from(`members`)
      .select(`person`)
      .eq(`email`, (await T.auth.getUser()).data.user.email)
      .maybeSingle(),
    o = await T.from(`boards`).upsert({
      id: t,
      data: {
        name: (io.name || `score`) + ` · video`,
        tool: `xnihil`,
        mode: `video`,
        format: r,
        owner: (a && a.person) || ``,
        with: [],
        visibleTo: [],
        notes: ``,
        project: ``,
        branch: ``,
        folder: io.folder || ``,
      },
    });
  if (o.error) throw o.error;
  let s = `m` + xt(),
    c = {
      v: 1,
      mode: `video`,
      format: r,
      W: i[0],
      H: i[1],
      bg: `#000000`,
      fps: 30,
      fadeOut: 0,
      caption: ``,
      media: { [s]: { path: e.path, kind: `video`, name: e.name || `video`, dur: e.dur || 0, w: e.w || 0, h: e.h || 0, mime: e.mime || `video/mp4` } },
      clips: [
        {
          id: `c` + xt(),
          media: s,
          name: e.name || `video`,
          in: 0,
          out: e.dur || 3,
          speed: 1,
          fit: `contain`,
          zoom: 1,
          px: 0,
          py: 0,
          mute: !0,
          vol: 1,
          tin: ``,
          tout: ``,
          fx: {},
        },
      ],
      overlays: [],
      audio: [],
    },
    l = await T.from(`xn_content`).upsert({ id: t, data: c });
  if (l.error) throw l.error;
  return t;
}
var Ga = {
  play: `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 2l11 6-11 6z" fill="currentColor"/></svg>`,
  pause: `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z" fill="currentColor"/></svg>`,
};
function Ka() {
  ((E(`#tplay`).innerHTML = R ? Ga.pause : Ga.play),
    (E(`#tplay`).title = R ? `pause (space)` : `play (space)`),
    E(`#tplay`).setAttribute(`aria-label`, R ? `pause` : `play`),
    E(`#tplay`).setAttribute(`aria-pressed`, String(R)),
    E(`#tloop`).setAttribute(`aria-pressed`, String(!!k.loop.on)),
    E(`#trec`).setAttribute(`aria-pressed`, String(!!A.rec)),
    E(`#tclick`).setAttribute(`aria-pressed`, String(!!A.click)));
}
function qa(e) {
  let t = Math.floor(e / 60),
    n = e - t * 60;
  return t + `:` + (n < 10 ? `0` : ``) + n.toFixed(1);
}
function Ja() {
  let e = z(),
    t = Math.floor(e),
    n = d(k);
  E(`#tpos`).textContent = Ci(Math.min(t, P() - 1)) + ` · ` + qa(e * n) + ` / ` + qa(P() * n);
}
function Ya() {
  (Ai(E(`.src`)), Ai(E(`.bar`)), Ka());
  let e = E(`#s-order`);
  (e && document.activeElement !== e && (e.value = k.order || ``), Ha());
}
(E(`#tplay`).addEventListener(`click`, () => {
  R ? qn() : (_n(), Ln());
}),
  E(`#tstart`).addEventListener(`click`, () => {
    let [e] = Mn();
    Jn(k.loop.on ? e : 0);
  }),
  E(`#tloop`).addEventListener(`click`, () => {
    ((k.loop.on = !k.loop.on), Ka(), H(), fo());
  }),
  E(`#trec`).addEventListener(`click`, wa),
  E(`#tclick`).addEventListener(`click`, Ta),
  document.addEventListener(`keydown`, (e) => {
    let t = (e.target.tagName || ``).toLowerCase(),
      n = t === `textarea` || (t === `input` && ![`range`, `checkbox`, `button`].includes(e.target.type)) || t === `select`;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `z` && !n) (e.preventDefault(), Zt(!e.shiftKey));
    else if (!n && (e.metaKey || e.ctrlKey || e.altKey || !ca(e)) && (e.code !== `Space` || t !== `button`)) {
      if (e.code === `Space`) (e.preventDefault(), R ? qn() : (_n(), Ln()));
      else if (e.key === `Delete` || e.key === `Backspace`) (Kt() && !j.clips.size && !j.region && Or(Kt(), !1), Lr() && e.preventDefault());
      else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `d`) (Kt() && !j.clips.size && !j.region && Or(Kt(), !1), zr() && e.preventDefault());
      else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `c`) (Kt() && !j.clips.size && !j.region && Or(Kt(), !1), Vr(!1) && e.preventDefault());
      else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `x`) (Kt() && !j.clips.size && !j.region && Or(Kt(), !1), Vr(!0) && e.preventDefault());
      else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `v`) Hr() && e.preventDefault();
      else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `a`) (e.preventDefault(), Ur());
      else if (e.key === `Escape`) (kr(), (A.clip = null), qr(), K(), J(), H());
      else if (e.key === `ArrowLeft` || e.key === `ArrowRight`) Wr((e.key === `ArrowLeft` ? -1 : 1) * (e.shiftKey ? 16 : 1), 0) && e.preventDefault();
      else if (e.key === `ArrowUp` || e.key === `ArrowDown`) Wr(0, (e.key === `ArrowUp` ? 1 : -1) * (e.shiftKey ? 12 : 1)) && e.preventDefault();
      else if (e.key === `Enter`) {
        let [e] = Mn();
        Jn(k.loop.on ? e : 0);
      }
    }
  }),
  document.addEventListener(`keyup`, (e) => {
    Xi.has(`k` + e.code) && aa(`k` + e.code);
  }),
  window.addEventListener(`blur`, oa),
  document.addEventListener(`visibilitychange`, () => {
    document.hidden && oa();
  }));
function Xa() {
  ((xn = rt(k)), H());
}
function Q() {
  ((xn = rt(k)), An(), Qa(), H(), fo());
}
var Za = 0;
function Qa() {
  (clearTimeout(Za),
    (Za = setTimeout(() => {
      K();
      let e = E(`#panel h3 .x`),
        t = N();
      e && t && !e.querySelector(`button`) && (e.textContent = ti(t));
    }, 120)));
}
function $a() {
  (Qn(), K(), J(), Yi(), Ya(), H());
}
function $(e) {
  E(`#msg`).textContent = e || ``;
}
function eo(e, t) {
  let n = URL.createObjectURL(e),
    r = document.createElement(`a`);
  ((r.href = n), (r.download = t), document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 4e3));
}
function to(e, t) {
  return (
    (String((io.name || `gg-l`) + (t ? ` ` + t : ``))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, `-`)
      .replace(/^-|-$/g, ``) || `gg-l`) +
    `.` +
    e
  );
}
var no = !1;
async function ro() {
  if (no) return;
  no = !0;
  let e = [E(`#bexp`), E(`#xwav`)];
  e.forEach((e) => {
    e.disabled = !0;
  });
  try {
    ($(`reading the voices and loading the sounds…`), await _n());
    let e = E(`#x-range`).value,
      [t, n] = Mn(),
      r = e === `loop` ? t : 0,
      i = e === `loop` ? n : P(),
      a = k;
    if (e === `track`) {
      let e = N();
      if (!e) {
        $(`select a track first.`);
        return;
      }
      a = Object.assign({}, k, { tracks: [Object.assign({}, e, { mute: !1, solo: !1 })] });
    }
    $(`rendering…`);
    let o = performance.now(),
      s = D(k.fx.size + 1 + (k.fx.fb > 0.05 ? (d(k) * k.fx.dsteps * Math.log(0.01)) / Math.log(k.fx.fb) : 0), 1.5, 9),
      c;
    if (e === `loop`) {
      let e = Math.round((i - r) * d(k) * 44100),
        t = await lt(a, pn, r, i, 44100, 0, 2);
      c = ut(t, e, Math.min(t.length, 2 * e));
    } else {
      let e = st(k.order, k.bars),
        t = e.length ? ct(e) : i - r,
        n = await lt(a, pn, r, i, 44100, s, 1, e);
      c = dt(n, Math.min(n.length, Math.round(t * d(k) * 44100)));
    }
    let l = ft(c);
    (eo(l.blob, to(`wav`, e === `track` ? N().name : e === `loop` ? `loop` : ``)),
      $(
        `wav ready: ${qa(c.duration)}, rendered in ${((performance.now() - o) / 1e3).toFixed(1)} s${l.scaled ? `, lowered by ` + (20 * Math.log10(1 / (0.98 / l.peak))).toFixed(1) + ` db so that it does not clip` : ``}.`,
      ));
  } catch (e) {
    $(`the export did not work: ` + e.message);
  } finally {
    ((no = !1),
      e.forEach((e) => {
        e.disabled = !1;
      }));
  }
}
(E(`#bexp`).addEventListener(`click`, ro), E(`#xwav`).addEventListener(`click`, ro));
var io = {},
  ao = !1,
  oo = 0,
  so = 0,
  co = 0;
function lo(e) {
  let t = E(`#bst`);
  t && (t.textContent = e);
}
function uo() {
  let e = St(k);
  return (
    (e.v = 1),
    (e.mode = `ggl`),
    (e.ui = { cur: A.cur, zoom: A.zoom }),
    e.tracks.forEach((e) => {
      e.sample && e.sample.local && (e.sample = null);
    }),
    e
  );
}
function fo() {
  ao &&
    (clearTimeout(oo),
    lo(`editing`),
    (oo = setTimeout(async () => {
      let { error: e } = await T.from(`xn_content`).upsert({ id: gt, data: uo() });
      (lo(e ? `not saved: ` + e.message : `saved`), clearTimeout(so), (so = setTimeout(mo, 2500)));
    }, 900)));
}
function po() {
  (clearTimeout(co),
    (co = setTimeout(() => {
      T.rpc(`patch_doc`, { tbl: `boards`, doc_id: gt, patch: { format: k.bpm + ` bpm, ` + k.bars + (k.bars === 1 ? ` bar` : ` bars`) } }).then(
        () => {},
        () => {},
      );
    }, 1200)));
}
async function mo() {
  let e = document.createElement(`canvas`);
  ((e.width = 256), (e.height = 256));
  let t = e.getContext(`2d`),
    n = 232 / P();
  ((t.fillStyle = `#ffffff`), t.fillRect(0, 0, 256, 256));
  let r = Math.max(1, k.tracks.length),
    i = Math.min(48, 232 / r),
    a = (256 - i * r) / 2;
  (k.tracks.forEach((e, r) => {
    let o = a + r * i;
    if (((t.fillStyle = `#e6e6e6`), t.fillRect(12, o + i - 1, 232, 1), (t.fillStyle = `#0a0a0a`), w(e)))
      for (let r of e.clips) {
        let e = Me(r, pn.voice(r), k);
        t.fillRect(12 + r.s * n, o + i * 0.25, Math.max(2, e * n), i * 0.5);
      }
    else {
      let [r, a] = rr(e),
        s = Math.max(1, a - r),
        c = e.kind === `drums` || e.p.mode === `slices`;
      for (let a of e.notes) {
        let e = c ? o + 3 + (a.n / 7) * (i - 8) : o + 3 + (1 - (a.n - r) / s) * (i - 8);
        t.fillRect(12 + a.s * n, e, Math.max(1.5, a.l * n - 0.5), 2);
      }
    }
  }),
    await T.from(`xn_thumbs`).upsert({ id: gt, data: { kind: `audio`, thumbs: [e.toDataURL(`image/jpeg`, 0.85)], name: io.name || ``, tool: `ggl` } }));
}
async function ho() {
  Qn();
  let { data: e } = await T.auth.getSession();
  if (!e || !e.session) {
    location.href = `/`;
    return;
  }
  let [t, n] = await Promise.all([T.from(`boards`).select(`id,data`).eq(`id`, gt).maybeSingle(), T.from(`xn_content`).select(`id,data`).eq(`id`, gt).maybeSingle()]);
  if (!t.data) {
    $(`this piece does not exist, or it is not shared with you.`);
    return;
  }
  ((io = t.data.data || {}), (document.title = (io.name || `GG–L`) + ` · GG–L`));
  let r = E(`#b-name`);
  ((r.value = io.name || ``),
    r.addEventListener(`change`, async (e) => {
      ((io.name = e.target.value.trim() || `untitled`), (document.title = io.name + ` · GG–L`));
      let { error: t } = await T.rpc(`patch_doc`, { tbl: `boards`, doc_id: gt, patch: { name: io.name } });
      lo(t ? `not saved: ` + t.message : `saved`);
    }));
  let i = n.data && n.data.data;
  if (i && i.mode === `ggl`) {
    let e = Ut();
    ((k = Object.assign(e, i)),
      (k.fx = Object.assign(Ut().fx, i.fx || {})),
      (k.loop = Object.assign({ on: !0, a: 0, b: k.bars }, i.loop || {})),
      (k.tape = Object.assign({}, Be, i.tape || {})),
      (k.speed = i.speed || 1),
      (k.order = i.order || ``),
      (k.events = i.events || []),
      (k.tracks = (i.tracks || []).map((e) => {
        let t = M(e.kind || `synth`),
          n = Object.assign(t, e);
        return (
          (n.p = Object.assign(St(Ft[e.kind] || {}), e.p || {})),
          (n.tape = Object.assign({}, Be, e.tape || {})),
          (n.auto = e.auto || {}),
          n.kind === `voice`
            ? (n.clips = (n.clips || []).map((e) => (e.rec ? e : Object.assign(St(Ft.voice), e))))
            : n.kind === `mic`
              ? (n.clips = n.clips || [])
              : (n.notes = n.notes || []),
          n
        );
      })),
      i.ui && ((A.cur = i.ui.cur), (A.zoom = i.ui.zoom || A.zoom)),
      delete k.ui);
  } else ((k = Wt.empty()), po());
  N() || (A.cur = k.tracks[0] ? k.tracks[0].id : null);
  let a = new URLSearchParams(location.search).get(`video`);
  (a && !k.video && ((k.video = { kind: `xn`, id: a, name: ``, fit: !0 }), (k.loop.on = !1)),
    (xn = rt(k)),
    $a(),
    ur(),
    La(),
    $(`the voice is reading…`),
    _n().then(() => {
      ($(``), H());
    }),
    (ao = !0),
    (i && i.mode === `ggl`) || fo());
  let o = () => {
    if (R) {
      if (En && I.currentTime >= En) (qn(), (Dn = 0));
      else {
        Wn();
        let e = performance.now();
        e - Z.lastSync > 400 && ((Z.lastSync = e), Ra(`tick`));
      }
      (lr(), H());
    }
    requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
(window.addEventListener(`resize`, () => H()),
  new MutationObserver(() => {
    (Qn(), H(), J());
  }).observe(document.documentElement, { attributes: !0, attributeFilter: [`data-theme`] }),
  window.matchMedia &&
    matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`, () => {
      (Qn(), H());
    }),
  (window.ggl = {
    get S() {
      return k;
    },
    UI: A,
    rt: pn,
    VC: rn,
    SAMP: ln,
    play: Ln,
    stop: qn,
    exportWav: ro,
    loadSounds: _n,
    A: a,
  }),
  ho().catch((e) => $(`could not open the piece: ` + e.message)),
  n({
    sb: T,
    id: gt,
    name: () => (ao ? io.name || `` : null),
    setName: (e) => {
      io.name = e;
      let t = document.getElementById(`b-name`);
      (t && (t.value = e), (document.title = e + ` · GG–L`));
    },
  }));
