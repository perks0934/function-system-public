var e = [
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
  t = [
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
  n = [
    [`it_IT-paola-medium`, `paola`, `italiano`, `woman`, 64],
    [`it_IT-serena-medium`, `serena`, `italiano`, `woman`, 64],
    [`it_IT-riccardo-x_low`, `riccardo`, `italiano`, `man, lo-fi`, 28],
    [`en_US-lessac-medium`, `lessac`, `american english`, `woman`, 63],
    [`en_US-amy-medium`, `amy`, `american english`, `woman`, 63],
    [`en_US-kristin-medium`, `kristin`, `american english`, `woman`, 64],
    [`en_US-hfc_female-medium`, `hfc`, `american english`, `woman`, 63],
    [`en_US-ryan-medium`, `ryan`, `american english`, `man`, 63],
    [`en_US-joe-medium`, `joe`, `american english`, `man`, 63],
    [`en_US-john-medium`, `john`, `american english`, `man`, 64],
    [`en_US-norman-medium`, `norman`, `american english`, `man, older`, 64],
    [`en_US-bryce-medium`, `bryce`, `american english`, `man`, 64],
    [`en_GB-jenny_dioco-medium`, `jenny`, `british english`, `woman`, 63],
    [`en_GB-cori-medium`, `cori`, `british english`, `woman`, 64],
    [`en_GB-alba-medium`, `alba`, `scottish english`, `woman`, 63],
    [`en_GB-alan-medium`, `alan`, `british english`, `man`, 63],
    [`en_GB-northern_english_male-medium`, `northern`, `british english`, `man`, 63],
    [`fr_FR-siwis-medium`, `siwis`, `français`, `woman`, 63],
    [`fr_FR-tom-medium`, `tom`, `français`, `man`, 64],
    [`de_DE-thorsten-medium`, `thorsten`, `deutsch`, `man`, 63],
    [`de_DE-kerstin-low`, `kerstin`, `deutsch`, `woman`, 63],
    [`es_ES-davefx-medium`, `davefx`, `español`, `man`, 63],
    [`es_MX-claude-high`, `claude`, `español de méxico`, `woman`, 63],
    [`pt_BR-faber-medium`, `faber`, `português do brasil`, `man`, 63],
    [`pt_PT-tugão-medium`, `tugão`, `português`, `man`, 63],
  ];
function r(e, t) {
  let n = e.length,
    r = new ArrayBuffer(44 + n * 2),
    i = new DataView(r),
    a = (e, t) => {
      for (let n = 0; n < t.length; n++) i.setUint8(e + n, t.charCodeAt(n));
    };
  (a(0, `RIFF`),
    i.setUint32(4, 36 + n * 2, !0),
    a(8, `WAVE`),
    a(12, `fmt `),
    i.setUint32(16, 16, !0),
    i.setUint16(20, 1, !0),
    i.setUint16(22, 1, !0),
    i.setUint32(24, t, !0),
    i.setUint32(28, t * 2, !0),
    i.setUint16(32, 2, !0),
    i.setUint16(34, 16, !0),
    a(36, `data`),
    i.setUint32(40, n * 2, !0));
  for (let t = 0; t < n; t++) {
    let n = Math.max(-1, Math.min(1, e[t]));
    i.setInt16(44 + t * 2, n < 0 ? n * 32768 : n * 32767, !0);
  }
  return r;
}
function i(e) {
  let t = new DataView(e),
    n = 12,
    r = null,
    i = null;
  for (; n + 8 <= t.byteLength;) {
    let e = String.fromCharCode(t.getUint8(n), t.getUint8(n + 1), t.getUint8(n + 2), t.getUint8(n + 3)),
      a = t.getUint32(n + 4, !0);
    (e === `fmt `
      ? (r = { ch: t.getUint16(n + 10, !0), sr: t.getUint32(n + 12, !0), bits: t.getUint16(n + 22, !0) })
      : e === `data` && (i = { at: n + 8, sz: Math.min(a, t.byteLength - n - 8) }),
      (n += 8 + a + (a & 1)));
  }
  if (!r || !i) throw Error(`not a wav`);
  let a = (r.bits / 8) * r.ch,
    o = Math.floor(i.sz / a),
    s = new Float32Array(o);
  for (let e = 0; e < o; e++) {
    let n = i.at + e * a;
    s[e] = r.bits === 16 ? t.getInt16(n, !0) / 32768 : r.bits === 8 ? (t.getUint8(n) - 128) / 128 : t.getFloat32(n, !0);
  }
  return { pcm: s, sr: r.sr };
}
function a(e, t) {
  if (Math.abs(t - 1) < 0.001) return e;
  let n = Math.floor(e.length / t),
    r = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let n = i * t,
      a = Math.floor(n),
      o = n - a;
    r[i] = (e[a] || 0) * (1 - o) + (e[a + 1] || 0) * o;
  }
  return r;
}
function o(e, t) {
  let n = 0.006,
    r = Math.round(t * 0.04),
    i = 0,
    a = e.length - 1;
  for (; i < a && Math.abs(e[i]) < n;) i++;
  for (; a > i && Math.abs(e[a]) < n;) a--;
  return e.subarray(Math.max(0, i - r), Math.min(e.length, a + r));
}
function s(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = Math.max(t, Math.abs(e[n]));
  if (t > 0.01 && t < 0.9) {
    let n = 0.9 / t;
    for (let t = 0; t < e.length; t++) e[t] *= n;
  }
  return e;
}
function c(e) {
  let t = null,
    n = null,
    c = 0,
    l = new Map(),
    u = (e) => {
      let t = e.data,
        n = l.get(t.id);
      n && (t.progress ? n.onp && n.onp(t.loaded, t.total) : (l.delete(t.id), t.ok ? n.res(t) : n.rej(Error(t.error || `the voice failed`))));
    },
    d = (e) => () => {
      for (let [t, n] of l) n.w === e && (n.rej(Error(`the voice did not start`)), l.delete(t));
      e === `e` ? (t = null) : (n = null);
    },
    f = () => (t || ((t = new Worker(e + `ggl/voice-worker.js`)), (t.onmessage = u), (t.onerror = d(`e`))), t),
    p = () => (n || ((n = new Worker(e + `ggl/piper-worker.js`)), (n.onmessage = u), (n.onerror = d(`p`))), n),
    m = (e, t, n, r) =>
      new Promise((i, a) => {
        let o = ++c;
        (l.set(o, { res: i, rej: a, onp: r, w: t }), e.postMessage(Object.assign({ id: o }, n)));
      }),
    h = new Map();
  return {
    async speak(e, t, n) {
      let c = JSON.stringify([e, t]);
      if (h.has(c)) return h.get(c);
      let l, u;
      if (t.engine === `piper`) {
        let r = 2 ** ((t.pitch || 0) / 12),
          i = await m(p(), `p`, { text: e, voice: t.voice || `it_IT-paola-medium`, speed: t.speed || 1, stretch: r }, n);
        ((l = a(i.pcm, r)), (u = i.sr));
      } else {
        let n = await m(f(), `e`, {
          text: e || ` `,
          lang: t.lang || `en`,
          variant: t.variant || ``,
          pitch: t.pitch == null ? 50 : t.pitch,
          speed: t.speed || 150,
          gap: 0,
          amp: 100,
        });
        ({ pcm: l, sr: u } = i(n.wav));
      }
      l = s(Float32Array.from(o(l, u)));
      let d = { pcm: l, sr: u, dur: l.length / u, wav: r(l, u) };
      return (h.set(c, d), d);
    },
    async cached(e) {
      try {
        return (await m(p(), `p`, { cached: e })).have || [];
      } catch {
        return [];
      }
    },
  };
}
function l(e, t, n = 60) {
  let r = Math.max(1, Math.round(t / n)),
    i = Math.ceil(e.length / r),
    a = new Float32Array(i),
    o = 0;
  for (let t = 0; t < i; t++) {
    let n = 0,
      i = t * r,
      s = Math.min(e.length, i + r);
    for (let t = i; t < s; t++) n += e[t] * e[t];
    ((a[t] = Math.sqrt(n / Math.max(1, s - i))), a[t] > o && (o = a[t]));
  }
  if (o > 0) for (let e = 0; e < i; e++) a[e] /= o;
  return a;
}
export { c as a, l as i, t as n, i as o, n as r, e as t };
