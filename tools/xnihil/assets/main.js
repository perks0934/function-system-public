import { o as e, r as t, t as n } from "./rolldown-runtime.js";
import { t as r } from "./dist-2.js";
/* empty css           */ import { t as i } from "./jszip.min.js";
import { t as a } from "./preload-helper.js";
import { i as o, n as s, r as c, t as l } from "./dbx.js";
import { i as u, n as d, r as f, t as p } from "./dither.js";
import { t as m } from "./ctxmenu.js";
import { n as h, t as g } from "./mp4-muxer.js";
import { t as _ } from "./leave.js";
var v = e(i()),
  y = (e, t, n) => ({ up: e, lo: t, dig: n }),
  b = {
    bold: y(119808, 119834, 120782),
    italic: y(119860, 119886, null),
    "bold italic": y(119912, 119938, 120782),
    script: y(119964, 119990, null),
    "bold script": y(120016, 120042, 120782),
    gothic: y(120068, 120094, null),
    "bold gothic": y(120172, 120198, 120782),
    "double struck": y(120120, 120146, 120792),
    sans: y(120224, 120250, 120802),
    "sans bold": y(120276, 120302, 120812),
    "sans italic": y(120328, 120354, null),
    "sans bold italic": y(120380, 120406, 120812),
    monospace: y(120432, 120458, 120822),
    fullwidth: y(65313, 65345, 65296),
  },
  x = {
    119893: 8462,
    119965: 8492,
    119968: 8496,
    119969: 8497,
    119971: 8459,
    119972: 8464,
    119975: 8466,
    119976: 8499,
    119981: 8475,
    119994: 8495,
    119996: 8458,
    120004: 8500,
    120070: 8493,
    120075: 8460,
    120076: 8465,
    120085: 8476,
    120093: 8488,
    120122: 8450,
    120127: 8461,
    120133: 8469,
    120135: 8473,
    120136: 8474,
    120137: 8477,
    120145: 8484,
  },
  S = `ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ`,
  C = {
    a: `ɐ`,
    b: `q`,
    c: `ɔ`,
    d: `p`,
    e: `ǝ`,
    f: `ɟ`,
    g: `ƃ`,
    h: `ɥ`,
    i: `ᴉ`,
    j: `ɾ`,
    k: `ʞ`,
    l: `l`,
    m: `ɯ`,
    n: `u`,
    o: `o`,
    p: `d`,
    q: `b`,
    r: `ɹ`,
    s: `s`,
    t: `ʇ`,
    u: `n`,
    v: `ʌ`,
    w: `ʍ`,
    x: `x`,
    y: `ʎ`,
    z: `z`,
    A: `∀`,
    B: `ꓭ`,
    C: `Ɔ`,
    D: `ꓷ`,
    E: `Ǝ`,
    F: `Ⅎ`,
    G: `ꓨ`,
    H: `H`,
    I: `I`,
    J: `ſ`,
    K: `ꓘ`,
    L: `˥`,
    M: `W`,
    N: `N`,
    O: `O`,
    P: `Ԁ`,
    Q: `Ꝺ`,
    R: `ꓤ`,
    S: `S`,
    T: `ꓕ`,
    U: `∩`,
    V: `Λ`,
    W: `M`,
    X: `X`,
    Y: `⅄`,
    Z: `Z`,
    1: `Ɩ`,
    2: `ᄅ`,
    3: `Ɛ`,
    4: `ㄣ`,
    5: `ϛ`,
    6: `9`,
    7: `ㄥ`,
    8: `8`,
    9: `6`,
    0: `0`,
    ".": `˙`,
    ",": `'`,
    "'": `,`,
    '"': `„`,
    "?": `¿`,
    "!": `¡`,
    "(": `)`,
    ")": `(`,
    "[": `]`,
    "]": `[`,
    "{": `}`,
    "}": `{`,
    "<": `>`,
    ">": `<`,
    "&": `⅋`,
    _: `‾`,
  },
  w = (e) => String.fromCodePoint(x[e] || e);
function T(e, t) {
  let n = e.codePointAt(0),
    r = n >= 65 && n <= 90,
    i = n >= 97 && n <= 122,
    a = n >= 48 && n <= 57,
    o = r ? n - 65 : i ? n - 97 : -1;
  if (t === `circled`) {
    if (r) return w(9398 + o);
    if (i) return w(9424 + o);
    if (a) return n === 48 ? `⓪` : w(9312 + n - 49);
  }
  if (t === `circled black`) {
    if (o >= 0) return w(127312 + o);
    if (a) return n === 48 ? `⓿` : w(10102 + n - 49);
  }
  if (t === `squared` && o >= 0) return w(127280 + o);
  if (t === `squared black` && o >= 0) return w(127344 + o);
  if (t === `parenthesized`) {
    if (o >= 0) return w(9372 + o);
    if (a && n > 48) return w(9332 + n - 49);
  }
  return e;
}
var ee = { strikethrough: `̶`, underlined: `̲`, slashed: `̸`, dotted: `̇`, overlined: `̅`, "crossed with x": `̽` },
  te = [...Object.keys(b), `circled`, `circled black`, `squared`, `squared black`, `parenthesized`, `small caps`, `upside down`, `wide spaced`, ...Object.keys(ee)];
function E(e, t) {
  let n = String(e || ``);
  if (b[t]) {
    let e = b[t];
    return [...n]
      .map((n) => {
        let r = n.codePointAt(0);
        return r >= 65 && r <= 90
          ? w(e.up + r - 65)
          : r >= 97 && r <= 122
            ? w(e.lo + r - 97)
            : r >= 48 && r <= 57 && e.dig
              ? w(e.dig + r - 48)
              : t === `fullwidth` && r === 32
                ? `　`
                : n;
      })
      .join(``);
  }
  return /^(circled|squared|parenthesized)/.test(t)
    ? [...n].map((e) => T(e, t)).join((t.startsWith(`squared`), ``))
    : t === `small caps`
      ? [...n]
          .map((e) => {
            let t = e.toLowerCase().charCodeAt(0);
            return t >= 97 && t <= 122 ? S[t - 97] : e;
          })
          .join(``)
      : t === `upside down`
        ? [...n]
            .reverse()
            .map((e) => C[e] || e)
            .join(``)
        : t === `wide spaced`
          ? [...n].join(` `)
          : ee[t]
            ? [...n]
                .map((e) =>
                  e === ` ` ||
                  e ===
                    `
`
                    ? e
                    : e + ee[t],
                )
                .join(``)
            : n;
}
var ne = [
    [
      `happy`,
      [
        `(◕‿◕)`,
        `(＾▽＾)`,
        `(✿◠‿◠)`,
        "(´｡• ᵕ •｡`)",
        `( ˶ˆᗜˆ˵ )`,
        `(๑˃ᴗ˂)ﻭ`,
        `٩(◕‿◕｡)۶`,
        `(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧`,
        `ヽ(・∀・)ﾉ`,
        `(≧◡≦)`,
        `(*^▽^*)`,
        `(⌒‿⌒)`,
        `(〃＾▽＾〃)`,
        `＼(＾▽＾)／`,
        `(•‿•)`,
        `(ᵔᴥᵔ)`,
      ],
    ],
    [`love`, [`(♡˙︶˙♡)`, `(´∀｀)♡`, `(っ˘з(˘⌣˘ ) ♡`, `(◍•ᴗ•◍)❤`, `♡(◡‿◡✿)`, `(灬º‿º灬)♡`, `(｡♥‿♥｡)`, `(●♡∀♡)`, `( ˘ ³˘)♥`, `(づ￣ ³￣)づ`, "(っ´ω`)っ♡", `٩(♡ε♡)۶`]],
    [`sad`, [`(╥﹏╥)`, `(｡•́︿•̀｡)`, `(ಥ﹏ಥ)`, `(っ˘̩╭╮˘̩)っ`, "( ´•̥̥̥ω•̥̥̥` )", `(T_T)`, "(;´༎ຶД༎ຶ`)", `(ノ_<。)`, "(´；ω；`)", `(︶︹︺)`, `(-_-;)`, `( ˃̣̣̥⌓˂̣̣̥)`]],
    [
      `angry`,
      [`(╬ Ò﹏Ó)`, `(ノಠ益ಠ)ノ彡┻━┻`, `(¬_¬)`, `(눈_눈)`, `(｀Д´)`, `(ꐦ°᷄д°᷅)`, "ヽ(`⌒´メ)ノ", `(╯°□°）╯︵ ┻━┻`, `(ง •̀_•́)ง`, `(｀ε´)`, `┬─┬ノ( º _ ºノ)`, `(⩺_⩹)`],
    ],
    [`surprised`, [`(⊙_⊙)`, `(°ロ°)`, `(ʘᗩʘ’)`, `Σ(°△°|||)`, `(○o○)`, `(☉_☉)`, `(⊙o⊙)`, `w(°ｏ°)w`, `(・□・;)`, `(°o°)`, `(ﾟДﾟ;)`, `(〇_ｏ)`]],
    [`shrug and meh`, [`¯\\_(ツ)_/¯`, `┐(￣ヘ￣)┌`, `╮(╯_╰)╭`, `(￣ー￣)`, `(・_・)`, `(-_-)`, `(￢_￢)`, `¯\\(°_o)/¯`, `(˘･_･˘)`, `( ˘･з･)`, `(=_=)`, `(ーー;)`]],
    [
      `animals`,
      [
        `ʕ•ᴥ•ʔ`,
        `ʕ ·ᴥ·ʔ`,
        `(=^･ω･^=)`,
        `(^・ω・^ )`,
        `/ᐠ｡ꞈ｡ᐟ\\`,
        `(=①ω①=)`,
        `∪･ω･∪`,
        `(ᵔᴥᵔ)`,
        `(・θ・)`,
        `>°))))彡`,
        `くコ:彡`,
        `(•ㅅ•)`,
        `ᘛ⁐̤ᕐᐷ`,
        `(｀･ω･´)ゞ`,
        `૮ ˶ᵔ ᵕ ᵔ˶ ა`,
        `(\\_/)
( •_•)
/ >♡`,
      ],
    ],
    [
      `dancing and cheering`,
      [`└(＾＾)┐`, `┌(＾＾)┘`, `♪(┌・。・)┌`, `ヾ(⌐■_■)ノ♪`, "(ノ´ヮ`)ノ*: ･ﾟ", `\\(^o^)/`, `(っ˘ڡ˘ς)`, `ᕕ( ᐛ )ᕗ`, `⊂(◉‿◉)つ`, `(ﾉ≧∀≦)ﾉ`, `~(˘▾˘~)`, `(~˘▾˘)~`],
    ],
    [
      `sparkles and magic`,
      [
        `(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧`,
        `✧･ﾟ: *✧･ﾟ:*`,
        `(∩｀-´)⊃━☆ﾟ.*･｡ﾟ`,
        `･ﾟ✧*:･ﾟ✧`,
        `☆*:.｡.o(≧▽≦)o.｡.:*☆`,
        "(ﾉ´ヮ`)ﾉ*: ･ﾟ✧",
        `✩°｡⋆⸜(ˊᗜˋ*)`,
        `⋆｡°✩`,
        `₊˚⊹♡`,
        `.・゜゜・`,
        `｡ﾟ☆: *.☽ .* :☆ﾟ.`,
        `(*ﾟ▽ﾟ)ﾉ✧`,
      ],
    ],
    [
      `sleepy and tired`,
      [
        `(－_－) zzZ`,
        `(´〜｀*) zzz`,
        `(￣o￣) zzZZzzZZ`,
        `(-_-) zzz`,
        `( ˘ω˘ )ｽﾔｧ…`,
        `(_ _*) Z z z`,
        `(∪｡∪)｡｡｡zzz`,
        `(=ω=;)`,
        `(￣～￣;)`,
        `(｡-ω-)zzz`,
        `(ᴗ˳ᴗ)`,
        `(¦3[▓▓]`,
      ],
    ],
    [`hiding and shy`, [`(/ω＼)`, `(⁄ ⁄•⁄ω⁄•⁄ ⁄)`, `|ω･)`, `┬┴┬┴┤(･_├┬┴┬┴`, `(*/ω＼*)`, `(〃▽〃)`, `(｡•́‿•̀｡)`, `(◡ ‿ ◡ *)`, `(*ﾉωﾉ)`, `|･ω･)ﾉ`, `(ﾉ*°▽°*)`, `(〃ω〃)`]],
    [
      `lines and dividers`,
      [
        `･ﾟ･｡･ﾟ･｡･ﾟ･｡`,
        `⋆｡ﾟ☁︎｡⋆｡ ﾟ☾ ﾟ｡⋆`,
        `-ˋˏ ༻❁༺ ˎˊ-`,
        `✿.｡.:* ☆:**:. .:**:.☆*:. .｡.✿`,
        `══════ ∘◦❁◦∘ ══════`,
        `༺═──────────────═༻`,
        `⊹˚₊‧───────‧₊˚⊹`,
        `⋆⁺₊⋆ ☾ ⋆⁺₊⋆`,
        `୨୧ ┈┈┈┈ ୨୧`,
        `❀⊱┄┄┄┄┄┄┄┄┄⊰❀`,
        `·.¸¸.·♩♪♫ ♫♪♩·.¸¸.·`,
        `★彡 彡★`,
      ],
    ],
  ],
  re = t({ glare: () => oe, glitch: () => se, kaleido: () => de, mirror: () => ue, reflect: () => ae, rgbSplit: () => ce, scanlines: () => le }),
  ie = (e, t) => {
    let n = document.createElement(`canvas`);
    return ((n.width = Math.max(1, Math.round(e))), (n.height = Math.max(1, Math.round(t))), n);
  };
function ae(e, { depth: t = 0.6, ripple: n = 1 } = {}) {
  let r = e.width,
    i = e.height,
    a = Math.round(i * t),
    o = ie(r, i + a),
    s = o.getContext(`2d`);
  s.drawImage(e, 0, 0);
  let c = ie(r, i),
    l = c.getContext(`2d`);
  (l.translate(0, i), l.scale(1, -1), l.drawImage(e, 0, 0));
  let u = Math.max(1, r / 120) * n;
  for (let e = 0; e < a; e++) {
    let n = e / a,
      o = Math.min(i - 1, Math.round((e / t) * 0.98)),
      l = Math.sin(e * 0.35 + Math.sin(e * 0.05) * 3) * u * (0.3 + n * 1.6);
    s.drawImage(c, 0, o, r, 1, l, i + e, r, 1);
  }
  let d = s.createLinearGradient(0, i, 0, i + a);
  (d.addColorStop(0, `rgba(20,50,90,0.25)`),
    d.addColorStop(1, `rgba(10,30,60,0.75)`),
    (s.fillStyle = d),
    s.fillRect(0, i, r, a),
    (s.globalCompositeOperation = `screen`),
    (s.fillStyle = `rgba(255,255,255,0.10)`));
  for (let e = 0; e < 18; e++) {
    let e = i + Math.random() ** 1.6 * a,
      t = r * (0.1 + Math.random() * 0.4);
    s.fillRect(Math.random() * (r - t), e, t, Math.max(1, i / 400));
  }
  return o;
}
function oe(e, { x: t = 0.72, y: n = 0.24, power: r = 1 } = {}) {
  let i = e.width,
    a = e.height,
    o = ie(i, a),
    s = o.getContext(`2d`);
  s.drawImage(e, 0, 0);
  let c = i * t,
    l = a * n,
    u = Math.max(i, a);
  s.globalCompositeOperation = `screen`;
  let d = (e, t, n) => {
    let r = s.createRadialGradient(c, l, 0, c, l, e);
    (r.addColorStop(0, t), r.addColorStop(1, n), (s.fillStyle = r), s.fillRect(0, 0, i, a));
  };
  (d(u * 0.5 * r, `rgba(255,240,210,0.55)`, `rgba(255,200,120,0)`),
    d(u * 0.08 * r, `rgba(255,255,255,1)`, `rgba(255,255,255,0)`),
    s.save(),
    s.translate(c, l),
    [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4].forEach((e, t) => {
      (s.save(), s.rotate(e));
      let n = u * (t < 2 ? 0.9 : 0.35) * r,
        i = Math.max(1, u / (t < 2 ? 260 : 500)),
        a = s.createLinearGradient(-n, 0, n, 0);
      (a.addColorStop(0, `rgba(255,255,255,0)`),
        a.addColorStop(0.5, `rgba(255,255,255,0.9)`),
        a.addColorStop(1, `rgba(255,255,255,0)`),
        (s.fillStyle = a),
        s.fillRect(-n, -i, n * 2, i * 2),
        s.restore());
    }),
    s.restore());
  let f = i - c,
    p = a - l,
    m = [`120,200,255`, `255,160,90`, `160,255,170`, `255,120,200`, `200,180,255`];
  return (
    [0.35, 0.55, 0.8, 1.1, 1.3].forEach((e, t) => {
      let n = c + (f - c) * e,
        i = l + (p - l) * e,
        a = u * [0.03, 0.06, 0.02, 0.09, 0.04][t] * r,
        o = s.createRadialGradient(n, i, a * 0.2, n, i, a);
      (o.addColorStop(0, `rgba(` + m[t] + `,0.05)`),
        o.addColorStop(0.85, `rgba(` + m[t] + `,0.28)`),
        o.addColorStop(1, `rgba(` + m[t] + `,0)`),
        (s.fillStyle = o),
        s.beginPath(),
        s.arc(n, i, a, 0, Math.PI * 2),
        s.fill());
    }),
    o
  );
}
function se(e, { amount: t = 1 } = {}) {
  let n = e.width,
    r = e.height,
    i = ie(n, r),
    a = i.getContext(`2d`);
  a.drawImage(e, 0, 0);
  let o = 10 + Math.round(Math.random() * 14);
  for (let i = 0; i < o; i++) {
    let i = Math.max(2, (Math.random() * r) / 14),
      o = Math.random() * (r - i),
      s = (Math.random() - 0.5) * n * 0.12 * t;
    a.drawImage(e, 0, o, n, i, s, o, n, i);
  }
  return ce(i, { shift: Math.max(2, n / 160) * t });
}
function ce(e, { shift: t } = {}) {
  t ??= Math.max(4, e.width / 140);
  let n = e.width,
    r = e.height,
    i = e.getContext(`2d`).getImageData(0, 0, n, r).data,
    a = new ImageData(n, r),
    o = a.data,
    s = Math.round(t);
  for (let e = 0; e < r; e++)
    for (let t = 0; t < n; t++) {
      let r = (e * n + t) * 4,
        a = Math.min(n - 1, t + s),
        c = Math.max(0, t - s);
      ((o[r] = i[(e * n + a) * 4]),
        (o[r + 1] = i[r + 1]),
        (o[r + 2] = i[(e * n + c) * 4 + 2]),
        (o[r + 3] = Math.max(i[r + 3], i[(e * n + a) * 4 + 3], i[(e * n + c) * 4 + 3])));
    }
  let c = ie(n, r);
  return (c.getContext(`2d`).putImageData(a, 0, 0), c);
}
function le(e) {
  let t = e.width,
    n = e.height,
    r = ie(t, n),
    i = r.getContext(`2d`);
  i.drawImage(e, 0, 0);
  let a = Math.max(3, Math.round(n / 240));
  i.fillStyle = `rgba(0,0,0,0.32)`;
  for (let e = 0; e < n; e += a) i.fillRect(0, e, t, Math.max(1, a / 2.5));
  ((i.globalCompositeOperation = `screen`), (i.globalAlpha = 0.18), (i.filter = `blur(` + Math.max(1, t / 300) + `px)`), i.drawImage(e, 0, 0), (i.filter = `none`));
  let o = i.createRadialGradient(t / 2, n / 2, Math.min(t, n) * 0.3, t / 2, n / 2, Math.max(t, n) * 0.75);
  return (
    (i.globalCompositeOperation = `source-over`),
    (i.globalAlpha = 1),
    o.addColorStop(0, `rgba(0,0,0,0)`),
    o.addColorStop(1, `rgba(0,0,0,0.45)`),
    (i.fillStyle = o),
    i.fillRect(0, 0, t, n),
    r
  );
}
function ue(e) {
  let t = e.width,
    n = e.height,
    r = ie(t, n),
    i = r.getContext(`2d`),
    a = Math.floor(t / 2);
  return (i.drawImage(e, 0, 0, a, n, 0, 0, a, n), i.save(), i.translate(t, 0), i.scale(-1, 1), i.drawImage(e, 0, 0, a, n, 0, 0, a, n), i.restore(), r);
}
function de(e) {
  let t = e.width,
    n = e.height,
    r = ie(t, n),
    i = r.getContext(`2d`),
    a = t / 2,
    o = n / 2,
    s = Math.hypot(t, n) / 2,
    c = (Math.PI * 2) / 6;
  for (let r = 0; r < 6; r++) {
    (i.save(), i.translate(a, o), i.rotate(r * c), r % 2 && i.scale(1, -1), i.beginPath(), i.moveTo(0, 0), i.arc(0, 0, s, -c / 2, c / 2), i.closePath(), i.clip());
    let l = s / Math.min(a, o);
    (i.drawImage(e, -a * l, -o * l, t * l, n * l), i.restore());
  }
  return r;
}
function fe(e) {
  let t = e.data;
  for (let e = 0; e < t.length; e += 4) {
    let n = 0.2126 * t[e] + 0.7152 * t[e + 1] + 0.0722 * t[e + 2];
    t[e] = t[e + 1] = t[e + 2] = n;
  }
  return e;
}
function pe(e, t = 4) {
  let n = e.data,
    r = 255 / (Math.max(2, t | 0) - 1);
  for (let e = 0; e < n.length; e += 4) for (let t = 0; t < 3; t++) n[e + t] = Math.round(Math.round(n[e + t] / r) * r);
  return e;
}
function me(e, { width: t = 2, bright: n = 1.6 } = {}) {
  let r = e.width,
    i = e.height,
    a = e.data,
    o = new Float32Array(r * i),
    s = new Float32Array(r * i),
    c = new Float32Array(r * i);
  for (let e = 0, t = 0; t < r * i; e += 4, t++) o[t] = 0.299 * a[e] + 0.587 * a[e + 1] + 0.114 * a[e + 2];
  let l = Math.max(1, Math.round(t));
  he(o, s, r, i, l);
  let u = 1;
  for (let e = 1; e < i - 1; e++)
    for (let t = 1; t < r - 1; t++) {
      let n = e * r + t,
        i = -s[n - r - 1] - 2 * s[n - 1] - s[n + r - 1] + s[n - r + 1] + 2 * s[n + 1] + s[n + r + 1],
        a = -s[n - r - 1] - 2 * s[n - r] - s[n - r + 1] + s[n + r - 1] + 2 * s[n + r] + s[n + r + 1],
        o = Math.hypot(i, a);
      ((c[n] = o), o > u && (u = o));
    }
  let d = new Float32Array(r * i);
  he(c, d, r, i, l * 3);
  for (let e = 0, t = 0; t < r * i; e += 4, t++) {
    let r = Math.min(1, (c[t] / u) * n * 2.2 + (d[t] / u) * n * 1.5),
      i = a[e],
      o = a[e + 1],
      s = a[e + 2],
      l = 255 / Math.max(i, o, s, 1);
    ((a[e] = Math.min(255, i * l * r + 40 * r)), (a[e + 1] = Math.min(255, o * l * r + 40 * r)), (a[e + 2] = Math.min(255, s * l * r + 40 * r)));
  }
  return e;
}
function he(e, t, n, r, i) {
  let a = new Float32Array(n * r),
    o = i * 2 + 1;
  for (let t = 0; t < r; t++) {
    let r = 0;
    for (let a = -i; a <= i; a++) r += e[t * n + Math.min(n - 1, Math.max(0, a))];
    for (let s = 0; s < n; s++) ((a[t * n + s] = r / o), (r += e[t * n + Math.min(n - 1, s + i + 1)] - e[t * n + Math.max(0, s - i)]));
  }
  for (let e = 0; e < n; e++) {
    let s = 0;
    for (let t = -i; t <= i; t++) s += a[Math.min(r - 1, Math.max(0, t)) * n + e];
    for (let c = 0; c < r; c++) ((t[c * n + e] = s / o), (s += a[Math.min(r - 1, c + i + 1) * n + e] - a[Math.max(0, c - i) * n + e]));
  }
}
function ge(e) {
  let t = e.data;
  for (let e = 0; e < t.length; e += 4) ((t[e] = 255 - t[e]), (t[e + 1] = 255 - t[e + 1]), (t[e + 2] = 255 - t[e + 2]));
  return e;
}
function _e(e, t = 0, n = 1, r = 255) {
  let i = e.data,
    a = new Uint8ClampedArray(256),
    o = Math.max(1, r - t),
    s = 1 / Math.max(0.05, n);
  for (let e = 0; e < 256; e++) {
    let n = Math.min(1, Math.max(0, (e - t) / o));
    a[e] = Math.round(n ** +s * 255);
  }
  for (let e = 0; e < i.length; e += 4) ((i[e] = a[i[e]]), (i[e + 1] = a[i[e + 1]]), (i[e + 2] = a[i[e + 2]]));
  return e;
}
function ve(e, t = 0, n = 1) {
  if (!t && n === 1) return e;
  let r = (t * Math.PI) / 180,
    i = Math.cos(r),
    a = Math.sin(r),
    o = [
      0.213 + i * 0.787 - a * 0.213,
      0.715 - i * 0.715 - a * 0.715,
      0.072 - i * 0.072 + a * 0.928,
      0.213 - i * 0.213 + a * 0.143,
      0.715 + i * 0.285 + a * 0.14,
      0.072 - i * 0.072 - a * 0.283,
      0.213 - i * 0.213 - a * 0.787,
      0.715 - i * 0.715 + a * 0.715,
      0.072 + i * 0.928 + a * 0.072,
    ],
    s = [
      0.213 + 0.787 * n,
      0.715 - 0.715 * n,
      0.072 - 0.072 * n,
      0.213 - 0.213 * n,
      0.715 + 0.285 * n,
      0.072 - 0.072 * n,
      0.213 - 0.213 * n,
      0.715 - 0.715 * n,
      0.072 + 0.928 * n,
    ],
    c = Array(9);
  for (let e = 0; e < 3; e++) for (let t = 0; t < 3; t++) c[e * 3 + t] = s[e * 3] * o[t] + s[e * 3 + 1] * o[3 + t] + s[e * 3 + 2] * o[6 + t];
  let l = e.data,
    u = c[0],
    d = c[1],
    f = c[2],
    p = c[3],
    m = c[4],
    h = c[5],
    g = c[6],
    _ = c[7],
    v = c[8];
  for (let e = 0; e < l.length; e += 4) {
    let t = l[e],
      n = l[e + 1],
      r = l[e + 2];
    ((l[e] = u * t + d * n + f * r), (l[e + 1] = p * t + m * n + h * r), (l[e + 2] = g * t + _ * n + v * r));
  }
  return e;
}
function ye(e, t = 1, n = 1) {
  let r = e.width,
    i = e.height,
    a = e.data,
    o = new Uint8ClampedArray(a),
    s = Math.max(1, Math.round(n)),
    c = (2 * s + 1) ** 2,
    l = new Float32Array(r * i * 3);
  for (let e = 0; e < i; e++)
    for (let t = 0; t < 3; t++) {
      let n = 0;
      for (let i = -s; i <= s; i++) n += o[(e * r + Math.min(r - 1, Math.max(0, i))) * 4 + t];
      for (let i = 0; i < r; i++) ((l[(e * r + i) * 3 + t] = n), (n += o[(e * r + Math.min(r - 1, i + s + 1)) * 4 + t] - o[(e * r + Math.max(0, i - s)) * 4 + t]));
    }
  for (let e = 0; e < r; e++)
    for (let n = 0; n < 3; n++) {
      let u = 0;
      for (let t = -s; t <= s; t++) u += l[(Math.min(i - 1, Math.max(0, t)) * r + e) * 3 + n];
      for (let d = 0; d < i; d++) {
        let f = (d * r + e) * 4 + n,
          p = u / c;
        ((a[f] = o[f] + t * (o[f] - p)), (u += l[(Math.min(i - 1, d + s + 1) * r + e) * 3 + n] - l[(Math.max(0, d - s) * r + e) * 3 + n]));
      }
    }
  return e;
}
function be(e, t = `#1a1206`, n = `#c69a56`) {
  let r = (e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16)),
    i = r(t),
    a = r(n),
    o = e.data;
  for (let e = 0; e < o.length; e += 4) {
    let t = (0.299 * o[e] + 0.587 * o[e + 1] + 0.114 * o[e + 2]) / 255;
    ((o[e] = i[0] + (a[0] - i[0]) * t), (o[e + 1] = i[1] + (a[1] - i[1]) * t), (o[e + 2] = i[2] + (a[2] - i[2]) * t));
  }
  return e;
}
function xe(e) {
  let t = e.width,
    n = e.height,
    r = e.data,
    i = 7,
    a = () => ((i = (i * 16807) % 2147483647), i / 2147483647),
    o = [];
  for (let e = 0; e < 100; e++) o.push(a());
  let s = (e, r) => {
    let i = (e / t) * 9,
      a = (r / n) * 9,
      s = Math.floor(i),
      c = Math.floor(a),
      l = i - s,
      u = a - c,
      d = (e, t) => o[Math.min(9, t) * 10 + Math.min(9, e)];
    return d(s, c) * (1 - l) * (1 - u) + d(s + 1, c) * l * (1 - u) + d(s, c + 1) * (1 - l) * u + d(s + 1, c + 1) * l * u;
  };
  for (let e = 0, i = 0; e < n; e++)
    for (let o = 0; o < t; o++, i += 4) {
      let c = 0.299 * r[i] + 0.587 * r[i + 1] + 0.114 * r[i + 2],
        l = Math.min(o / t, 1 - o / t, e / n, 1 - e / n),
        u = l < 0.07 ? (0.07 - l) / 0.07 : 0,
        d = (c - 135) * 1.8 + 128 + (a() - 0.5) * 70 - u * 170 * (0.4 + s(o, e)) - (s(o, e) > 0.82 ? 40 : 0);
      (a() < 0.0012 && (d = 0), (d = d < 60 ? 12 : d > 215 ? 248 : 12 + ((d - 60) / 155) * 236), (r[i] = r[i + 1] = r[i + 2] = d));
    }
  return e;
}
function Se(e) {
  let t = e.data;
  for (let e = 0; e < t.length; e += 4) {
    let n = t[e],
      r = t[e + 1],
      i = t[e + 2],
      a = 0.299 * n + 0.587 * r + 0.114 * i;
    for (let n = 0; n < 3; n++) {
      let r = t[e + n];
      ((r = a + (r - a) * 2.1), (r = (r - 128) * 1.35 + 140), (t[e + n] = r < 0 ? 0 : r > 255 ? 255 : r));
    }
  }
  return e;
}
function Ce(e) {
  return (e.italic ? `italic ` : ``) + (e.weight || 400) + ` ` + e.size + `px "` + e.font + `", sans-serif`;
}
function we(e, t) {
  let n = Math.round(+t.cap || 0),
    r = t.fx || {};
  if (n < 2 || t.align === `center` || t.align === `right` || r.warp === `arc` || r.warp === `wave`) return null;
  let i = [...String(t.text || ``).replace(/^==/, ``)][0];
  if (!i || /\s/.test(i)) return null;
  let a = t.upper ? i.toUpperCase() : i,
    o = t.size * (t.lh || 1.15),
    s = t.capFont || t.font,
    c = t.capWeight || t.weight || 400,
    l = !t.capFont && !!t.italic,
    u = (l ? `italic ` : ``) + c + ` 100px "` + s + `", serif`;
  (e.save(), (e.font = u));
  try {
    e.letterSpacing = `0px`;
  } catch {}
  let d = e.measureText(a),
    f = Math.max(0.3, (d.actualBoundingBoxAscent || 72) / 100),
    p = ((n - 1) * o + t.size * 0.72) / f,
    m = (l ? `italic ` : ``) + c + ` ` + p + `px "` + s + `", serif`;
  e.font = m;
  let h = e.measureText(a),
    g = Math.max(h.width, h.actualBoundingBoxRight || 0);
  return (e.restore(), { ch: a, chLen: i.length, size: p, font: m, w: g, indent: g + t.size * 0.3, lines: n, color: t.capColor || null, h: (n - 1) * o + t.size * 0.72 });
}
var Te = 0.76,
  Ee = (e, t) => !!e.sc1 && t === 0 && !e.upper && (e.fx || {}).warp !== `arc` && (e.fx || {}).warp !== `wave`,
  De = (e, t) => e.replace(/[\d.]+px/, t + `px`);
function Oe(e) {
  let t = [];
  for (let n of e) {
    let e = n.toUpperCase(),
      r = n !== e,
      i = t[t.length - 1];
    i && i.small === r ? (i.s += e) : t.push({ s: e, small: r });
  }
  return t;
}
function ke(e, t, n, r) {
  let i = e.font,
    a = 0;
  for (let i of Oe(t)) ((e.font = i.small ? De(n, r * Te) : n), (a += e.measureText(i.s).width));
  return ((e.font = i), a);
}
function Ae(e, t, n, r, i, a, o) {
  let s = e.font;
  for (let s of Oe(t)) ((e.font = s.small ? De(i, a * Te) : i), o === `stroke` ? e.strokeText(s.s, n, r) : e.fillText(s.s, n, r), (n += e.measureText(s.s).width));
  return ((e.font = s), n);
}
function je(e, t) {
  let n = e.w > 0 ? e.w : 1e9,
    r = e.flow ? Math.min(n, Math.max(e.size * 3.5, n * 0.15)) : Math.min(e.size * 2.2, n),
    i = (i) => {
      let a = t && i < t.lines ? t.indent : 0;
      return (e.flow && e.flow[i] ? e.flow[i] : [[0, n]]).map(([e, t]) => [Math.max(e, a), Math.min(t, n)]).filter(([t, n]) => n - t >= (i === 0 && !e.flow ? 1 : r));
    },
    a = 0,
    o = 0,
    s = i(0),
    c = () => {
      let e = 0;
      for (; o >= s.length && e++ < 400;) (a++, (o = 0), (s = i(a)));
      o >= s.length && ((s = [[0, n]]), (o = 0));
    };
  return (
    c(),
    {
      cur: () => ({ row: a, x: s[o][0], w: s[o][1] - s[o][0] }),
      next: () => {
        (o++, c());
      },
      newline: () => {
        (a++, (o = 0), (s = i(a)), c());
      },
    }
  );
}
function Me(e, t) {
  e.font = Ce(t);
  try {
    e.letterSpacing = (t.letter || 0) + `px`;
  } catch {}
  let n = we(e, t),
    r = String(t.upper ? t.text.toUpperCase() : t.text || ``).replace(/==/g, ``);
  n && (r = r.slice(n.chLen));
  let i = [],
    a = je(t, n),
    o = t.w > 0,
    s = (e, t) => {
      let n = a.cur();
      i.push({ text: e, row: n.row, x: n.x, room: o ? n.w : null, end: t });
    };
  return (
    r
      .split(
        `
`,
      )
      .forEach((n, r) => {
        if ((r && a.newline(), !o)) {
          s(n, !0);
          return;
        }
        let i = ``;
        ((t.breakAll ? [...n] : n.split(/(\s+)/)).forEach((n) => {
          if (!n) return;
          let r = i + n,
            o = Ee(t, a.cur().row) ? ke(e, r.trimEnd(), e.font, t.size) : e.measureText(r.trimEnd()).width;
          !i || o <= a.cur().w ? (i = r) : (s(i.trimEnd(), !1), a.next(), (i = /^\s+$/.test(n) ? `` : n));
        }),
          s(i.trimEnd(), !0));
      }),
    i
  );
}
function Ne(e) {
  let t = e.fx || {};
  return Array.isArray(e.runs) && e.runs.length > 0 && t.warp !== `arc` && t.warp !== `wave` && e.align !== `justify`;
}
var Pe = [`font`, `weight`, `italic`, `color`, `underline`, `hl`];
function Fe(e) {
  let t = String(e.text || ``),
    n = [],
    r = t.includes(`==`),
    i = !1;
  for (let a = 0; a < t.length; a++) {
    if (t[a] === `=` && t[a + 1] === `=`) {
      ((i = !i), a++);
      continue;
    }
    let o = { font: e.font, weight: e.weight || 400, italic: !!e.italic, color: null, underline: !!e.underline, hl: r ? (i ? e.hl || `#ff3b1f` : null) : e.hl || null };
    for (let t of e.runs)
      a >= t.s &&
        a < t.e &&
        Pe.forEach((e) => {
          t[e] !== void 0 && (o[e] = t[e]);
        });
    n.push({ ch: e.upper ? t[a].toUpperCase() : t[a], st: o });
  }
  return n;
}
var Ie = (e) => Pe.map((t) => e[t]).join(`|`),
  Le = (e, t) => (t.italic ? `italic ` : ``) + (t.weight || 400) + ` ` + e.size + `px "` + t.font + `", sans-serif`;
function Re(e) {
  let t = [];
  return (
    e.forEach((e) => {
      let n = Ie(e.st),
        r = t[t.length - 1];
      r && r.k === n ? (r.text += e.ch) : t.push({ k: n, st: e.st, text: e.ch });
    }),
    t
  );
}
function ze(e, t, n, r) {
  let i = 0;
  return (
    n.forEach((n) => {
      ((e.font = Le(t, n.st)), (n.w = r ? ke(e, n.text, e.font, t.size) : e.measureText(n.text).width), (i += n.w));
    }),
    i
  );
}
var Be = (e) => /\s/.test(e.ch);
function Ve(e, t) {
  try {
    e.letterSpacing = (t.letter || 0) + `px`;
  } catch {}
  let n = [],
    r = (e) => {
      let t = e.length;
      for (; t > 0 && Be(e[t - 1]);) t--;
      return e.slice(0, t);
    },
    i = we(e, t),
    a = je(t, i),
    o = t.w > 0,
    s = (e, t) => {
      let r = a.cur();
      n.push({ chars: e, row: r.row, x: r.x, room: o ? r.w : null, end: t });
    },
    c = [],
    l = 0,
    u = () => {
      if ((l++ && a.newline(), !o)) {
        (s(c, !0), (c = []));
        return;
      }
      let n = [],
        i = [];
      (c.forEach((e) => {
        (i.length && (t.breakAll || Be(i[0]) !== Be(e)) && (n.push(i), (i = [])), i.push(e));
      }),
        i.length && n.push(i));
      let u = [];
      (n.forEach((n) => {
        let i = u.concat(n);
        !u.length || ze(e, t, Re(r(i)), Ee(t, a.cur().row)) <= a.cur().w ? (u = i) : (s(r(u), !1), a.next(), (u = Be(n[0]) ? [] : n));
      }),
        s(r(u), !0),
        (c = []));
    },
    d = Fe(t);
  (i && d.splice(0, i.chLen),
    d.forEach((e) => {
      e.ch ===
      `
`
        ? u()
        : c.push(e);
    }),
    u());
  let f = n.map((n) => {
    let r = Re(n.chars);
    return { segs: r, sc: Ee(t, n.row), w: ze(e, t, r, Ee(t, n.row)), text: n.chars.map((e) => e.ch).join(``), row: n.row, x: n.x, room: n.room, end: n.end };
  });
  return ((e.font = Ce(t)), f);
}
var He = (e) => [Math.max(0.2, (+e.stretchX || 100) / 100), Math.max(0.2, (+e.stretchY || 100) / 100)];
function Ue(e, t) {
  return {
    ...e,
    x: 0,
    y: 0,
    w: e.w > 0 ? e.w / t : e.w,
    stretchX: 100,
    stretchY: 100,
    flow: e.flow ? e.flow.map((e) => e && e.map(([e, n]) => [e / t, n / t])) : void 0,
  };
}
function We(e, t) {
  let [n, r] = He(t);
  if (n !== 1 || r !== 1) {
    let i = We(e, Ue(t, n));
    return { ...i, w: i.w * n, h: i.h * r };
  }
  return Ge(e, t);
}
function Ge(e, t) {
  let n = Ne(t) ? Ve(e, t) : null,
    r = n || Me(e, t);
  n || (e.font = Ce(t));
  let i = r.map((e) => e.text),
    a = t.size * (t.lh || 1.15),
    o = n ? n.map((e) => e.w) : i.map((n, i) => (Ee(t, r[i].row) ? ke(e, n, e.font, t.size) : e.measureText(n).width)),
    s = t.fx || {},
    c = (s.depth || 0) + Math.abs(s.shadowX || 0) + ((s.outline || 0) + (s.outline2 || 0)) * 2 + (s.glow || 0) * 2,
    l = s.warp === `wave` ? Math.abs(s.amount || 0) * 2 : s.warp === `arc` ? Math.abs(s.amount || 0) * 1.2 : 0,
    u = we(e, t),
    d = r.map((e) => e.row),
    f = r.map((e) => e.x),
    p = r.map((e) => e.end),
    m = Math.max(t.w || 0, ...o.map((e, t) => e + f[t]), u ? u.indent : 0, 10),
    h = Math.max(...o, 0),
    g = r.map((e, t) => (e.room == null ? h - f[t] : e.room)),
    _ = d.length ? Math.max(...d) + 1 : 1,
    v = Math.max(_ * a, u ? (u.lines - 1) * a + t.size * 1 : 0);
  return { lines: i, lh: a, widths: o, rich: n, cap: u, rows: d, xs: f, ends: p, room: g, w: m + c, h: v + c + l + Math.abs(s.shadowY || 0) };
}
function Ke(e, t, n, r, i, a) {
  let o = n.fx || {},
    s = [...t],
    c = [],
    l = i,
    u = r || 1;
  return (
    s.forEach((t) => {
      let r = e.measureText(t).width + (n.letter || 0),
        s = (l + r / 2 - i) / u,
        d = 0,
        f = 0;
      if (o.warp === `wave`)
        ((d = Math.sin(s * Math.PI * 2 * (o.freq || 1.5)) * (o.amount || 20)), (f = Math.cos(s * Math.PI * 2 * (o.freq || 1.5)) * (o.amount || 20) * 0.01));
      else if (o.warp === `arc`) {
        let e = o.amount || 40;
        ((d = -Math.sin(s * Math.PI) * e + e), (f = -Math.cos(s * Math.PI) * e * 0.006 * -1));
      }
      (c.push({ ch: t, x: l + r / 2, y: a + d, rot: f }), (l += r));
    }),
    c
  );
}
function qe(e, t) {
  let [n, r] = He(t);
  if (n !== 1 || r !== 1) {
    (e.save(), e.translate(t.x, t.y), e.scale(n, r));
    let i = Xe(e, Ue(t, n));
    return (e.restore(), { x: t.x, y: t.y, w: i.w * n, h: i.h * r });
  }
  return Xe(e, t);
}
function Je(e) {
  let t = Math.sin(e * 12.9898 + 78.233) * 43758.5453;
  return t - Math.floor(t);
}
function Ye(e, t, n, r, i, a, o) {
  let s = (+o.wobble || 0) / 100,
    c = 0;
  for (let l of t) {
    let t = e.measureText(l).width;
    if (l.trim()) {
      let u = (Je(a + c) - 0.5) * 0.5 * s,
        d = (Je(a + c + 0.5) - 0.5) * o.size * 0.22 * s,
        f = 1 + (Je(a + c + 0.25) - 0.5) * 0.18 * s;
      (e.save(), e.translate(n + t / 2, r + d), e.rotate(u), e.scale(f, f), i === `stroke` ? e.strokeText(l, -t / 2, 0) : e.fillText(l, -t / 2, 0), e.restore());
    }
    ((n += t), c++);
  }
  return n;
}
function Xe(e, t) {
  let n = e,
    r = t.fx || {},
    i = We(e, t);
  (e.save(), (e.font = Ce(t)));
  try {
    e.letterSpacing = (t.letter || 0) + `px`;
  } catch {}
  ((e.textBaseline = `alphabetic`), (e.lineJoin = `round`));
  let a = t.size * 0.8,
    o = (r.outline || 0) + (r.outline2 || 0) + (r.glow || 0),
    s = (n = 0) => {
      if (!r.grad) return t.color || `#000`;
      let a = e.createLinearGradient(0, t.y - n, 0, t.y + i.h - n);
      return (
        r.grad === `rainbow`
          ? [`#ff0000`, `#ff9900`, `#ffee00`, `#33cc33`, `#3366ff`, `#9933ff`].forEach((e, t) => a.addColorStop(t / 5, e))
          : r.grad === `chrome`
            ? [
                [`#fbfcfe`, 0],
                [`#c9ced6`, 0.38],
                [`#8d95a1`, 0.5],
                [`#f4f6f9`, 0.62],
                [`#aab1bb`, 1],
              ].forEach(([e, t]) => a.addColorStop(t, e))
            : r.grad === `pastel`
              ? [`#ffd1e8`, `#fff3c4`, `#d4f5e2`, `#d6e6ff`, `#ead9ff`].forEach((e, t) => a.addColorStop(t / 4, e))
              : r.grad === `sunset`
                ? [`#ffe9a8`, `#ffb3c7`, `#ff6fa8`].forEach((e, t) => a.addColorStop(t / 2, e))
                : (a.addColorStop(0, t.color || `#000`), a.addColorStop(1, r.color2 || `#ffffff`)),
        a
      );
    },
    c = (e, n) => t.x + o + i.xs[e] + (t.align === `center` ? (i.room[e] - n) / 2 : t.align === `right` ? i.room[e] - n : 0),
    l = (e) => t.y + o + a + i.rows[e] * i.lh,
    u = (e, u, d, f, p, m) => {
      let h = p || n;
      if (i.cap) {
        let n = h.fillStyle,
          s = h.font;
        ((h.font = i.cap.font), (h.textAlign = `left`));
        try {
          h.letterSpacing = `0px`;
        } catch {}
        m && i.cap.color && !r.grad && (h.fillStyle = i.cap.color);
        let c = t.y + o + a + (i.cap.lines - 1) * i.lh + u;
        (d === `stroke` ? h.strokeText(i.cap.ch, t.x + o + e, c) : h.fillText(i.cap.ch, t.x + o + e, c), (h.font = s), (h.fillStyle = n));
        try {
          h.letterSpacing = (t.letter || 0) + `px`;
        } catch {}
      }
      if (i.rich) {
        let n = h.fillStyle;
        (i.rich.forEach((i, a) => {
          let o = c(a, i.w),
            s = l(a);
          ((h.textAlign = `left`),
            i.segs.forEach((c) => {
              ((h.font = Le(t, c.st)),
                m && (h.fillStyle = c.st.color && !r.grad ? c.st.color : n),
                i.sc
                  ? Ae(h, c.text, o + e, s + u, h.font, t.size, d)
                  : +t.wobble
                    ? Ye(h, c.text, o + e, s + u, d, a * 1e3 + o, t)
                    : d === `stroke`
                      ? h.strokeText(c.text, o + e, s + u)
                      : h.fillText(c.text, o + e, s + u),
                (o += c.w));
            }));
        }),
          (h.font = Ce(t)),
          m && (h.fillStyle = n));
      } else
        i.lines.forEach((n, a) => {
          let p = i.widths[a],
            m = c(a, p),
            g = i.room[a],
            _ = l(a);
          if (r.warp === `arc` || r.warp === `wave`)
            ((h.textAlign = `center`),
              Ke(h, n, t, p, m, _ + (r.warp === `wave` ? Math.abs(r.amount || 20) : 0)).forEach((t) => {
                (h.save(),
                  h.translate(t.x + e, t.y + u),
                  h.rotate(t.rot),
                  f && (h.fillStyle = s(t.y + u)),
                  d === `stroke` ? h.strokeText(t.ch, 0, 0) : h.fillText(t.ch, 0, 0),
                  h.restore());
              }),
              (h.textAlign = `left`));
          else {
            h.textAlign = `left`;
            let r = n.split(` `).filter(Boolean),
              s = Ee(t, i.rows[a]),
              c = h.font;
            if (t.align === `justify` && t.w > 0 && !i.ends[a] && r.length > 1) {
              let n = r.map((e) => (s ? ke(h, e, c, t.size) : h.measureText(e).width)),
                l = (g - n.reduce((e, t) => e + t, 0)) / (r.length - 1),
                f = t.x + o + i.xs[a];
              r.forEach((r, i) => {
                (s
                  ? Ae(h, r, f + e, _ + u, c, t.size, d)
                  : +t.wobble
                    ? Ye(h, r, f + e, _ + u, d, a * 1e3 + i * 50, t)
                    : d === `stroke`
                      ? h.strokeText(r, f + e, _ + u)
                      : h.fillText(r, f + e, _ + u),
                  (f += n[i] + l));
              });
            } else
              s
                ? Ae(h, n, m + e, _ + u, c, t.size, d)
                : +t.wobble
                  ? Ye(h, n, m + e, _ + u, d, a * 1e3, t)
                  : d === `stroke`
                    ? h.strokeText(n, m + e, _ + u)
                    : h.fillText(n, m + e, _ + u);
          }
        });
    };
  if (i.rich) {
    e.save();
    let n = t.size * 0.08;
    (i.rich.forEach((r, i) => {
      let a = c(i, r.w),
        o = l(i) - t.size * 0.86;
      r.segs.forEach((r) => {
        (r.st.hl && r.text.trim() && ((e.fillStyle = r.st.hl), e.fillRect(a - n, o, r.w + n * 2, t.size * 1.08)), (a += r.w));
      });
    }),
      e.restore());
  } else if (t.hl) {
    (e.save(), (e.fillStyle = t.hl));
    let n = t.size * 0.08,
      r = String(t.upper ? t.text.toUpperCase() : t.text || ``),
      a = [];
    {
      let e = 0;
      r.split(`==`).forEach((t, n) => {
        (n % 2 == 1 && a.push([e, e + t.length]), (e += t.length));
      });
    }
    let o = r.replace(/==/g, ``),
      s = 0;
    (i.lines.forEach((r, u) => {
      if (!r.trim()) return;
      let d = o.indexOf(r, s),
        f = d >= 0 ? d : s;
      s = f + r.length;
      let p = i.widths[u],
        m = c(u, p),
        h = l(u) - t.size * 0.86;
      a.length
        ? a.forEach(([i, a]) => {
            let o = Math.max(i, f),
              s = Math.min(a, f + r.length);
            if (s <= o) return;
            let c = e.measureText(r.slice(0, o - f)).width,
              l = e.measureText(r.slice(o - f, s - f)).width;
            e.fillRect(m + c - n, h, l + n * 2, t.size * 1.08);
          })
        : e.fillRect(m - n, h, p + n * 2, t.size * 1.08);
    }),
      e.restore());
  }
  function d() {
    let n = f(`#000`),
      i = n.cv.width,
      a = n.cv.height,
      o = n.cv.getContext(`2d`).getImageData(0, 0, i, a).data,
      s = Math.max(5, Math.min(100, +r.spray || 50)) / 100,
      c = Math.max(1, t.size * 0.12 * s),
      l = document.createElement(`canvas`);
    ((l.width = i), (l.height = a));
    let u = l.getContext(`2d`);
    ((u.filter = `blur(` + c + `px)`), u.drawImage(n.cv, 0, 0));
    let d = u.getImageData(0, 0, i, a).data;
    l.width = 0;
    let p = /^#([0-9a-f]{6})$/i.test(t.color || ``) ? t.color : `#000000`,
      m = parseInt(p.slice(1, 3), 16),
      h = parseInt(p.slice(3, 5), 16),
      g = parseInt(p.slice(5, 7), 16),
      _ = new ImageData(i, a),
      v = _.data,
      y = Math.max(1, Math.round(t.size / 70)),
      b = 7,
      x = (e, t) => {
        for (let n = t; n < t + y && n < a; n++)
          for (let t = e; t < e + y && t < i; t++) {
            let e = (n * i + t) * 4;
            ((v[e] = m), (v[e + 1] = h), (v[e + 2] = g), (v[e + 3] = 255));
          }
      };
    for (let e = 0; e < a; e += y)
      for (let t = 0; t < i; t += y) {
        let n = (e * i + t) * 4,
          r = o[n + 3] > 128,
          a = d[n + 3] / 255;
        if (!r && a < 0.02) continue;
        let c = r ? 0.9 + 0.08 * (1 - s) : a ** 1.4 * 0.75 * s;
        Je(b++) < c && x(t, e);
      }
    let S = document.createElement(`canvas`);
    ((S.width = i), (S.height = a + (r.drips ? Math.ceil(t.size * 1.4) : 0)));
    let C = S.getContext(`2d`);
    if ((C.putImageData(_, 0, 0), r.drips)) {
      ((C.strokeStyle = p), (C.fillStyle = p), (C.lineCap = `round`), (C.lineWidth = Math.max(1.5, t.size / 22)));
      let e = Math.max(4, Math.round(t.size / 5));
      for (let n = e; n < i; n += e) {
        if (Je(n * 3.1) > 0.4) continue;
        let e = a - 1;
        for (; e > 0 && o[(e * i + n) * 4 + 3] < 128;) e--;
        if (e <= 0) continue;
        let r = t.size * (0.15 + Je(n * 1.7) * 1.1);
        (C.beginPath(), C.moveTo(n, e), C.lineTo(n, e + r), C.stroke(), C.beginPath(), C.arc(n, e + r, C.lineWidth * 0.9, 0, Math.PI * 2), C.fill());
      }
    }
    (e.drawImage(S, n.ox, n.oy), (S.width = 0));
  }
  let f = (e, n = 0) => {
    let a = Math.ceil(t.size * 0.6 + n + Math.abs(r.amount || 0) + 8),
      o = document.createElement(`canvas`);
    ((o.width = Math.ceil(i.w + a * 2)), (o.height = Math.ceil(i.h + a * 2)));
    let s = o.getContext(`2d`);
    (s.translate(a - t.x, a - t.y), (s.font = Ce(t)));
    try {
      s.letterSpacing = (t.letter || 0) + `px`;
    } catch {}
    return (
      (s.textBaseline = `alphabetic`),
      (s.lineJoin = `round`),
      (s.fillStyle = e),
      u(0, 0, `fill`, !1, s),
      n && ((s.strokeStyle = e), (s.lineWidth = n), u(0, 0, `stroke`, !1, s)),
      { cv: o, ox: t.x - a, oy: t.y - a }
    );
  };
  if (r.depth) {
    let t = f(r.dcolor || `#000`),
      n = Math.ceil(r.depth) + 2,
      i = ((r.dangle == null ? 45 : r.dangle) * Math.PI) / 180,
      a = Math.cos(i),
      o = Math.sin(i),
      s = document.createElement(`canvas`);
    ((s.width = t.cv.width + n * 2), (s.height = t.cv.height + n * 2));
    let c = s.getContext(`2d`);
    c.drawImage(t.cv, n + a, n + o);
    let l = 1;
    for (; l < r.depth;) {
      let e = Math.min(l, r.depth - l);
      (c.drawImage(s, a * e, o * e), (l += e));
    }
    e.drawImage(s, t.ox - n, t.oy - n);
  }
  if (r.shadowX || r.shadowY) {
    let t = f(`#000`, ((r.outline || 0) + (r.outline2 || 0)) * 2),
      n = e.getTransform().a || 1,
      i = 2e4;
    (e.save(),
      (e.shadowColor = r.scolor || `rgba(0,0,0,.5)`),
      (e.shadowBlur = (r.sblur || 0) * 2 * n),
      (e.shadowOffsetX = ((r.shadowX || 0) + i) * n),
      (e.shadowOffsetY = (r.shadowY || 0) * n),
      e.drawImage(t.cv, t.ox - i, t.oy),
      e.restore());
  }
  if (r.glow) {
    let t = f(r.gcolor || `#ff8fc8`, Math.max(1, r.glow / 4));
    (e.save(),
      (e.shadowColor = r.gcolor || `#ff8fc8`),
      (e.shadowBlur = r.glow),
      e.drawImage(t.cv, t.ox, t.oy),
      (e.shadowBlur = r.glow / 2),
      e.drawImage(t.cv, t.ox, t.oy),
      e.restore());
  }
  if (
    (r.outline2 && ((e.strokeStyle = r.ocolor2 || `#000`), (e.lineWidth = ((r.outline || 0) + r.outline2) * 2), u(0, 0, `stroke`)),
    r.outline && ((e.strokeStyle = r.ocolor || `#000`), (e.lineWidth = r.outline * 2), u(0, 0, `stroke`)),
    !r.hollow && r.spray ? d() : r.hollow || ((e.fillStyle = s()), u(0, 0, `fill`, !!r.grad, null, !0)),
    r.bevel && !r.hollow)
  ) {
    let t = r.bevel,
      n = (t, n, r) => {
        let i = f(t),
          a = f(`#000`),
          o = document.createElement(`canvas`);
        ((o.width = i.cv.width), (o.height = i.cv.height));
        let s = o.getContext(`2d`);
        (s.drawImage(i.cv, 0, 0), (s.globalCompositeOperation = `destination-out`), s.drawImage(a.cv, n, r), e.drawImage(o, i.ox, i.oy));
      };
    (n(r.bcolor || `rgba(255,255,255,0.9)`, t, t), n(r.bcolor2 || `rgba(0,0,0,0.45)`, -t, -t));
  } else !r.outline && !r.outline2 && ((e.strokeStyle = t.color || `#000`), (e.lineWidth = Math.max(1, t.size / 40)), u(0, 0, `stroke`));
  if (i.rich) {
    let n = Math.max(1, t.size / 18);
    i.rich.forEach((r, i) => {
      let a = c(i, r.w),
        o = l(i) + n * 1.6;
      r.segs.forEach((r) => {
        (r.st.underline && r.text.trim() && ((e.fillStyle = r.st.color || t.color || `#000`), e.fillRect(a, o, r.w, n)), (a += r.w));
      });
    });
  } else if (t.underline) {
    e.fillStyle = t.color || `#000`;
    let n = Math.max(1, t.size / 18);
    i.lines.forEach((r, a) => {
      if (!r.trim()) return;
      let o = i.widths[a],
        s = c(a, o),
        u = l(a) + n * 1.6;
      e.fillRect(s, u, t.align === `justify` && t.w && !i.ends[a] ? i.room[a] : o, n);
    });
  }
  return (e.restore(), { x: t.x, y: t.y, w: i.w, h: i.h });
}
var Ze = new Map(),
  Qe = new Map(),
  $e = 300,
  et = 6e7,
  tt = new Map(),
  nt = 0;
function rt(e) {
  let { x: t, y: n, opacity: r, blend: i, visible: a, name: o, locked: s, id: c, rot: l, ...u } = e;
  return JSON.stringify(u);
}
function it(e, t, n) {
  return (e.set(t, n), e.size > $e && e.delete(e.keys().next().value), n);
}
function at(e) {
  let t = Ze.get(e);
  t && (Ze.delete(e), (nt -= t.cv.width * t.cv.height), (t.cv.width = 0), (t.cv.height = 0));
}
function ot(e, t) {
  for (Ze.set(e, t), nt += t.cv.width * t.cv.height; (nt > et || Ze.size > $e) && Ze.size > 1;) at(Ze.keys().next().value);
  return t;
}
function st() {
  ([...Ze.keys()].forEach(at), Qe.clear(), tt.clear(), (nt = 0));
}
if (typeof document < `u` && document.fonts)
  try {
    document.fonts.addEventListener(`loadingdone`, st);
  } catch {}
function ct(e, t) {
  let n = rt(t);
  return Qe.get(n) || it(Qe, n, We(e, t));
}
function lt(e, t) {
  let n = ut(e, t);
  n ? e.drawImage(n.cv, t.x - n.M, t.y - n.M) : qe(e, t);
}
function ut(e, t) {
  let n = rt(t),
    r = Ze.get(n);
  if (r) (Ze.delete(n), Ze.set(n, r));
  else {
    let i = t.fx || {},
      a = ct(e, t),
      o = Math.max(1, (+t.stretchX || 100) / 100, (+t.stretchY || 100) / 100),
      s = Math.ceil(
        (t.size * 0.6 +
          (i.glow || 0) * 2 +
          (i.depth || 0) +
          Math.abs(i.shadowX || 0) +
          Math.abs(i.shadowY || 0) +
          (i.sblur || 0) * 3 +
          (i.bevel || 0) +
          Math.abs(i.amount || 0) +
          (i.drips ? t.size * 1.4 : 0) +
          (+t.wobble ? t.size * 0.3 : 0) +
          16) *
          o,
      ),
      c = Math.ceil(a.w + s * 2),
      l = Math.ceil(a.h + s * 2);
    if (c * l > 36e6) return null;
    let u = document.createElement(`canvas`);
    if (((u.width = c), (u.height = l), qe(u.getContext(`2d`), { ...t, x: s, y: s }), t.id)) {
      let e = tt.get(t.id);
      (e && e !== n && at(e), tt.set(t.id, n));
    }
    r = ot(n, { cv: u, M: s, k: n });
  }
  return r;
}
var dt = n((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.loop = e.conditional = e.parse = void 0),
      (e.parse = function e(t, n) {
        var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
          i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : r;
        if (Array.isArray(n))
          n.forEach(function (n) {
            return e(t, n, r, i);
          });
        else if (typeof n == `function`) n(t, r, i, e);
        else {
          var a = Object.keys(n)[0];
          Array.isArray(n[a]) ? ((i[a] = {}), e(t, n[a], r, i[a])) : (i[a] = n[a](t, r, i, e));
        }
        return r;
      }),
      (e.conditional = function (e, t) {
        return function (n, r, i, a) {
          t(n, r, i) && a(n, e, r, i);
        };
      }),
      (e.loop = function (e, t) {
        return function (n, r, i, a) {
          for (var o = [], s = n.pos; t(n, r, i);) {
            var c = {};
            if ((a(n, e, r, c), n.pos === s)) break;
            ((s = n.pos), o.push(c));
          }
          return o;
        };
      }));
  }),
  ft = n((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.readBits = e.readArray = e.readUnsigned = e.readString = e.peekBytes = e.readBytes = e.peekByte = e.readByte = e.buildStream = void 0),
      (e.buildStream = function (e) {
        return { data: e, pos: 0 };
      }));
    var t = function () {
      return function (e) {
        return e.data[e.pos++];
      };
    };
    ((e.readByte = t),
      (e.peekByte = function () {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0;
        return function (t) {
          return t.data[t.pos + e];
        };
      }));
    var n = function (e) {
      return function (t) {
        return t.data.subarray(t.pos, (t.pos += e));
      };
    };
    ((e.readBytes = n),
      (e.peekBytes = function (e) {
        return function (t) {
          return t.data.subarray(t.pos, t.pos + e);
        };
      }),
      (e.readString = function (e) {
        return function (t) {
          return Array.from(n(e)(t))
            .map(function (e) {
              return String.fromCharCode(e);
            })
            .join(``);
        };
      }),
      (e.readUnsigned = function (e) {
        return function (t) {
          var r = n(2)(t);
          return e ? (r[1] << 8) + r[0] : (r[0] << 8) + r[1];
        };
      }),
      (e.readArray = function (e, t) {
        return function (r, i, a) {
          for (var o = typeof t == `function` ? t(r, i, a) : t, s = n(e), c = Array(o), l = 0; l < o; l++) c[l] = s(r);
          return c;
        };
      }));
    var r = function (e, t, n) {
      for (var r = 0, i = 0; i < n; i++) r += e[t + i] && 2 ** (n - i - 1);
      return r;
    };
    e.readBits = function (e) {
      return function (n) {
        for (var i = t()(n), a = Array(8), o = 0; o < 8; o++) a[7 - o] = !!(i & (1 << o));
        return Object.keys(e).reduce(function (t, n) {
          var i = e[n];
          return ((t[n] = i.length ? r(a, i.index, i.length) : a[i.index]), t);
        }, {});
      };
    };
  }),
  pt = n((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = void 0));
    var t = dt(),
      n = ft(),
      r = {
        blocks: function (e) {
          for (var t = 0, r = [], i = e.data.length, a = 0, o = (0, n.readByte)()(e); o !== t && o; o = (0, n.readByte)()(e)) {
            if (e.pos + o >= i) {
              var s = i - e.pos;
              (r.push((0, n.readBytes)(s)(e)), (a += s));
              break;
            }
            (r.push((0, n.readBytes)(o)(e)), (a += o));
          }
          for (var c = new Uint8Array(a), l = 0, u = 0; u < r.length; u++) (c.set(r[u], l), (l += r[u].length));
          return c;
        },
      },
      i = (0, t.conditional)(
        {
          gce: [
            { codes: (0, n.readBytes)(2) },
            { byteSize: (0, n.readByte)() },
            {
              extras: (0, n.readBits)({
                future: { index: 0, length: 3 },
                disposal: { index: 3, length: 3 },
                userInput: { index: 6 },
                transparentColorGiven: { index: 7 },
              }),
            },
            { delay: (0, n.readUnsigned)(!0) },
            { transparentColorIndex: (0, n.readByte)() },
            { terminator: (0, n.readByte)() },
          ],
        },
        function (e) {
          var t = (0, n.peekBytes)(2)(e);
          return t[0] === 33 && t[1] === 249;
        },
      ),
      a = (0, t.conditional)(
        {
          image: [
            { code: (0, n.readByte)() },
            {
              descriptor: [
                { left: (0, n.readUnsigned)(!0) },
                { top: (0, n.readUnsigned)(!0) },
                { width: (0, n.readUnsigned)(!0) },
                { height: (0, n.readUnsigned)(!0) },
                {
                  lct: (0, n.readBits)({
                    exists: { index: 0 },
                    interlaced: { index: 1 },
                    sort: { index: 2 },
                    future: { index: 3, length: 2 },
                    size: { index: 5, length: 3 },
                  }),
                },
              ],
            },
            (0, t.conditional)(
              {
                lct: (0, n.readArray)(3, function (e, t, n) {
                  return 2 ** (n.descriptor.lct.size + 1);
                }),
              },
              function (e, t, n) {
                return n.descriptor.lct.exists;
              },
            ),
            { data: [{ minCodeSize: (0, n.readByte)() }, r] },
          ],
        },
        function (e) {
          return (0, n.peekByte)()(e) === 44;
        },
      ),
      o = (0, t.conditional)(
        {
          text: [
            { codes: (0, n.readBytes)(2) },
            { blockSize: (0, n.readByte)() },
            {
              preData: function (e, t, r) {
                return (0, n.readBytes)(r.text.blockSize)(e);
              },
            },
            r,
          ],
        },
        function (e) {
          var t = (0, n.peekBytes)(2)(e);
          return t[0] === 33 && t[1] === 1;
        },
      ),
      s = (0, t.conditional)(
        {
          application: [
            { codes: (0, n.readBytes)(2) },
            { blockSize: (0, n.readByte)() },
            {
              id: function (e, t, r) {
                return (0, n.readString)(r.blockSize)(e);
              },
            },
            r,
          ],
        },
        function (e) {
          var t = (0, n.peekBytes)(2)(e);
          return t[0] === 33 && t[1] === 255;
        },
      ),
      c = (0, t.conditional)({ comment: [{ codes: (0, n.readBytes)(2) }, r] }, function (e) {
        var t = (0, n.peekBytes)(2)(e);
        return t[0] === 33 && t[1] === 254;
      });
    e.default = [
      { header: [{ signature: (0, n.readString)(3) }, { version: (0, n.readString)(3) }] },
      {
        lsd: [
          { width: (0, n.readUnsigned)(!0) },
          { height: (0, n.readUnsigned)(!0) },
          { gct: (0, n.readBits)({ exists: { index: 0 }, resolution: { index: 1, length: 3 }, sort: { index: 4 }, size: { index: 5, length: 3 } }) },
          { backgroundColorIndex: (0, n.readByte)() },
          { pixelAspectRatio: (0, n.readByte)() },
        ],
      },
      (0, t.conditional)(
        {
          gct: (0, n.readArray)(3, function (e, t) {
            return 2 ** (t.lsd.gct.size + 1);
          }),
        },
        function (e, t) {
          return t.lsd.gct.exists;
        },
      ),
      {
        frames: (0, t.loop)([i, s, c, a, o], function (e) {
          var t = (0, n.peekByte)()(e);
          return t === 33 || t === 44;
        }),
      },
    ];
  }),
  mt = n((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.deinterlace = void 0),
      (e.deinterlace = function (e, t) {
        for (
          var n = Array(e.length),
            r = e.length / t,
            i = function (r, i) {
              var a = e.slice(i * t, (i + 1) * t);
              n.splice.apply(n, [r * t, t].concat(a));
            },
            a = [0, 4, 2, 1],
            o = [8, 8, 4, 2],
            s = 0,
            c = 0;
          c < 4;
          c++
        )
          for (var l = a[c]; l < r; l += o[c]) (i(l, s), s++);
        return n;
      }));
  }),
  ht = n((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.lzw = void 0),
      (e.lzw = function (e, t, n) {
        var r = 4096,
          i = -1,
          a = n,
          o,
          s,
          c,
          l,
          u,
          d,
          f,
          p,
          m,
          h,
          g,
          _,
          v,
          y,
          b,
          x,
          S = Array(n),
          C = Array(r),
          w = Array(r),
          T = Array(r + 1);
        for (_ = e, s = 1 << _, u = s + 1, o = s + 2, f = i, l = _ + 1, c = (1 << l) - 1, m = 0; m < s; m++) ((C[m] = 0), (w[m] = m));
        var g = (p = v = y = x = b = 0),
          p,
          v,
          y,
          x,
          b;
        for (h = 0; h < a;) {
          if (y === 0) {
            if (p < l) {
              ((g += t[b] << p), (p += 8), b++);
              continue;
            }
            if (((m = g & c), (g >>= l), (p -= l), m > o || m == u)) break;
            if (m == s) {
              ((l = _ + 1), (c = (1 << l) - 1), (o = s + 2), (f = i));
              continue;
            }
            if (f == i) {
              ((T[y++] = w[m]), (f = m), (v = m));
              continue;
            }
            for (d = m, m == o && ((T[y++] = v), (m = f)); m > s;) ((T[y++] = w[m]), (m = C[m]));
            ((v = w[m] & 255), (T[y++] = v), o < r && ((C[o] = f), (w[o] = v), o++, (o & c) === 0 && o < r && (l++, (c += o))), (f = d));
          }
          (y--, (S[x++] = T[y]), h++);
        }
        for (h = x; h < a; h++) S[h] = 0;
        return S;
      }));
  }),
  gt = n((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }), (e.decompressFrames = e.decompressFrame = e.parseGIF = void 0));
    var t = o(pt()),
      n = dt(),
      r = ft(),
      i = mt(),
      a = ht();
    function o(e) {
      return e && e.__esModule ? e : { default: e };
    }
    e.parseGIF = function (e) {
      var i = new Uint8Array(e);
      return (0, n.parse)((0, r.buildStream)(i), t.default);
    };
    var s = function (e) {
        for (var t = e.pixels.length, n = new Uint8ClampedArray(t * 4), r = 0; r < t; r++) {
          var i = r * 4,
            a = e.pixels[r],
            o = e.colorTable[a] || [0, 0, 0];
          ((n[i] = o[0]), (n[i + 1] = o[1]), (n[i + 2] = o[2]), (n[i + 3] = a === e.transparentIndex ? 0 : 255));
        }
        return n;
      },
      c = function (e, t, n) {
        if (!e.image) console.warn(`gif frame does not have associated image.`);
        else {
          var r = e.image,
            o = r.descriptor.width * r.descriptor.height,
            c = (0, a.lzw)(r.data.minCodeSize, r.data.blocks, o);
          r.descriptor.lct.interlaced && (c = (0, i.deinterlace)(c, r.descriptor.width));
          var l = { pixels: c, dims: { top: e.image.descriptor.top, left: e.image.descriptor.left, width: e.image.descriptor.width, height: e.image.descriptor.height } };
          return (
            (l.colorTable = r.descriptor.lct && r.descriptor.lct.exists ? r.lct : t),
            e.gce &&
              ((l.delay = (e.gce.delay || 10) * 10),
              (l.disposalType = e.gce.extras.disposal),
              e.gce.extras.transparentColorGiven && (l.transparentIndex = e.gce.transparentColorIndex)),
            n && (l.patch = s(l)),
            l
          );
        }
      };
    ((e.decompressFrame = c),
      (e.decompressFrames = function (e, t) {
        return e.frames
          .filter(function (e) {
            return e.image;
          })
          .map(function (n) {
            return c(n, e.gct, t);
          });
      }));
  }),
  _t = n((e) => {
    var t = Object.defineProperty;
    (((e) => t(e, `__esModule`, { value: !0 }))(e),
      ((e, n) => {
        for (var r in n) t(e, r, { get: n[r], enumerable: !0 });
      })(e, {
        GIFEncoder: () => re,
        applyPalette: () => S,
        default: () => pe,
        nearestColor: () => ne,
        nearestColorIndex: () => te,
        nearestColorIndexWithDistance: () => E,
        prequantize: () => x,
        quantize: () => _,
        snapColorsToPalette: () => T,
      }));
    var n = {
      signature: `GIF`,
      version: `89a`,
      trailer: 59,
      extensionIntroducer: 33,
      applicationExtensionLabel: 255,
      graphicControlExtensionLabel: 249,
      imageSeparator: 44,
      signatureSize: 3,
      versionSize: 3,
      globalColorTableFlagMask: 128,
      colorResolutionMask: 112,
      sortFlagMask: 8,
      globalColorTableSizeMask: 7,
      applicationIdentifierSize: 8,
      applicationAuthCodeSize: 3,
      disposalMethodMask: 28,
      userInputFlagMask: 2,
      transparentColorFlagMask: 1,
      localColorTableFlagMask: 128,
      interlaceFlagMask: 64,
      idSortFlagMask: 32,
      localColorTableSizeMask: 7,
    };
    function r(e = 256) {
      let t = 0,
        n = new Uint8Array(e);
      return {
        get buffer() {
          return n.buffer;
        },
        reset() {
          t = 0;
        },
        bytesView() {
          return n.subarray(0, t);
        },
        bytes() {
          return n.slice(0, t);
        },
        writeByte(e) {
          (r(t + 1), (n[t] = e), t++);
        },
        writeBytes(e, i = 0, a = e.length) {
          r(t + a);
          for (let r = 0; r < a; r++) n[t++] = e[r + i];
        },
        writeBytesView(e, i = 0, a = e.byteLength) {
          (r(t + a), n.set(e.subarray(i, i + a), t), (t += a));
        },
      };
      function r(e) {
        var r = n.length;
        if (r >= e) return;
        ((e = Math.max(e, (r * (r < 1048576 ? 2 : 1.125)) >>> 0)), r != 0 && (e = Math.max(e, 256)));
        let i = n;
        ((n = new Uint8Array(e)), t > 0 && n.set(i.subarray(0, t), 0));
      }
    }
    var i = 12,
      a = 5003,
      o = [0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535];
    function s(e, t, n, s, c = r(512), l = new Uint8Array(256), u = new Int32Array(a), d = new Int32Array(a)) {
      let f = u.length,
        p = Math.max(2, s);
      (l.fill(0), d.fill(0), u.fill(-1));
      let m = 0,
        h = 0,
        g = p + 1,
        _ = g,
        v = !1,
        y = _,
        b = (1 << y) - 1,
        x = 1 << (g - 1),
        S = x + 1,
        C = x + 2,
        w = 0,
        T = n[0],
        ee = 0;
      for (let e = f; e < 65536; e *= 2) ++ee;
      ((ee = 8 - ee), c.writeByte(p), E(x));
      let te = n.length;
      for (let e = 1; e < te; e++)
        next_block: {
          let t = n[e],
            r = (t << i) + T,
            a = (t << ee) ^ T;
          if (u[a] === r) {
            T = d[a];
            break next_block;
          }
          let o = a === 0 ? 1 : f - a;
          for (; u[a] >= 0;)
            if (((a -= o), a < 0 && (a += f), u[a] === r)) {
              T = d[a];
              break next_block;
            }
          (E(T), (T = t), C < 1 << i ? ((d[a] = C++), (u[a] = r)) : (u.fill(-1), (C = x + 2), (v = !0), E(x)));
        }
      return (E(T), E(S), c.writeByte(0), c.bytesView());
      function E(e) {
        for (m &= o[h], h > 0 ? (m |= e << h) : (m = e), h += y; h >= 8;)
          ((l[w++] = m & 255), w >= 254 && (c.writeByte(w), c.writeBytesView(l, 0, w), (w = 0)), (m >>= 8), (h -= 8));
        if (((C > b || v) && (v ? ((y = _), (b = (1 << y) - 1), (v = !1)) : (++y, (b = y === i ? 1 << y : (1 << y) - 1))), e == S)) {
          for (; h > 0;) ((l[w++] = m & 255), w >= 254 && (c.writeByte(w), c.writeBytesView(l, 0, w), (w = 0)), (m >>= 8), (h -= 8));
          w > 0 && (c.writeByte(w), c.writeBytesView(l, 0, w), (w = 0));
        }
      }
    }
    var c = s;
    function l(e, t, n) {
      return ((e << 8) & 63488) | ((t << 2) & 992) | (n >> 3);
    }
    function u(e, t, n, r) {
      return (e >> 4) | (t & 240) | ((n & 240) << 4) | ((r & 240) << 8);
    }
    function d(e, t, n) {
      return ((e >> 4) << 8) | (t & 240) | (n >> 4);
    }
    function f(e, t, n) {
      return e < t ? t : e > n ? n : e;
    }
    function p(e) {
      return e * e;
    }
    function m(e, t, n) {
      var r = 0,
        i = 1e100;
      let a = e[t],
        o = a.cnt,
        s = a.ac,
        c = a.rc,
        l = a.gc,
        u = a.bc;
      for (var d = a.fw; d != 0; d = e[d].fw) {
        let t = e[d],
          a = t.cnt,
          m = (o * a) / (o + a);
        if (!(m >= i)) {
          var f = 0;
          (n && ((f += m * p(t.ac - s)), f >= i)) ||
            ((f += m * p(t.rc - c)), !(f >= i) && ((f += m * p(t.gc - l)), !(f >= i) && ((f += m * p(t.bc - u)), !(f >= i) && ((i = f), (r = d)))));
        }
      }
      ((a.err = i), (a.nn = r));
    }
    function h() {
      return { ac: 0, rc: 0, gc: 0, bc: 0, cnt: 0, nn: 0, fw: 0, bk: 0, tm: 0, mtm: 0, err: 0 };
    }
    function g(e, t) {
      let n = Array(t === `rgb444` ? 4096 : 65536),
        r = e.length;
      if (t === `rgba4444`)
        for (let t = 0; t < r; ++t) {
          let r = e[t],
            i = (r >> 24) & 255,
            a = (r >> 16) & 255,
            o = (r >> 8) & 255,
            s = r & 255,
            c = u(s, o, a, i),
            l = c in n ? n[c] : (n[c] = h());
          ((l.rc += s), (l.gc += o), (l.bc += a), (l.ac += i), l.cnt++);
        }
      else if (t === `rgb444`)
        for (let t = 0; t < r; ++t) {
          let r = e[t],
            i = (r >> 16) & 255,
            a = (r >> 8) & 255,
            o = r & 255,
            s = d(o, a, i),
            c = s in n ? n[s] : (n[s] = h());
          ((c.rc += o), (c.gc += a), (c.bc += i), c.cnt++);
        }
      else
        for (let t = 0; t < r; ++t) {
          let r = e[t],
            i = (r >> 16) & 255,
            a = (r >> 8) & 255,
            o = r & 255,
            s = l(o, a, i),
            c = s in n ? n[s] : (n[s] = h());
          ((c.rc += o), (c.gc += a), (c.bc += i), c.cnt++);
        }
      return n;
    }
    function _(e, t, n = {}) {
      let { format: r = `rgb565`, clearAlpha: i = !0, clearAlphaColor: a = 0, clearAlphaThreshold: o = 0, oneBitAlpha: s = !1 } = n;
      if (!e || !e.buffer || (!(e instanceof Uint8Array) && !(e instanceof Uint8ClampedArray))) throw Error(`quantize() expected RGBA Uint8Array data`);
      let c = new Uint32Array(e.buffer),
        l = n.useSqrt !== !1,
        u = r === `rgba4444`,
        d = g(c, r),
        h = d.length,
        _ = h - 1,
        y = new Uint32Array(h + 1);
      for (var b = 0, x = 0; x < h; ++x) {
        let e = d[x];
        if (e != null) {
          var S = 1 / e.cnt;
          (u && (e.ac *= S), (e.rc *= S), (e.gc *= S), (e.bc *= S), (d[b++] = e));
        }
      }
      p(t) / b < 0.022 && (l = !1);
      for (var x = 0; x < b - 1; ++x) ((d[x].fw = x + 1), (d[x + 1].bk = x), l && (d[x].cnt = Math.sqrt(d[x].cnt)));
      l && (d[x].cnt = Math.sqrt(d[x].cnt));
      var C, w, T;
      for (x = 0; x < b; ++x) {
        m(d, x, !1);
        var ee = d[x].err;
        for (w = ++y[0]; w > 1 && ((T = w >> 1), !(d[(C = y[T])].err <= ee)); w = T) y[w] = C;
        y[w] = x;
      }
      var te = b - t;
      for (x = 0; x < te;) {
        for (var E; ;) {
          var ne = y[1];
          if (((E = d[ne]), E.tm >= E.mtm && d[E.nn].mtm <= E.tm)) break;
          E.mtm == _ ? (ne = y[1] = y[y[0]--]) : (m(d, ne, !1), (E.tm = x));
          var ee = d[ne].err;
          for (w = 1; (T = w + w) <= y[0] && (T < y[0] && d[y[T]].err > d[y[T + 1]].err && T++, !(ee <= d[(C = y[T])].err)); w = T) y[w] = C;
          y[w] = ne;
        }
        var re = d[E.nn],
          ie = E.cnt,
          ae = re.cnt,
          S = 1 / (ie + ae);
        (u && (E.ac = S * (ie * E.ac + ae * re.ac)),
          (E.rc = S * (ie * E.rc + ae * re.rc)),
          (E.gc = S * (ie * E.gc + ae * re.gc)),
          (E.bc = S * (ie * E.bc + ae * re.bc)),
          (E.cnt += re.cnt),
          (E.mtm = ++x),
          (d[re.bk].fw = re.fw),
          (d[re.fw].bk = re.bk),
          (re.mtm = _));
      }
      let oe = [];
      var se = 0;
      for (x = 0; ; ++se) {
        let e = f(Math.round(d[x].rc), 0, 255),
          t = f(Math.round(d[x].gc), 0, 255),
          n = f(Math.round(d[x].bc), 0, 255),
          r = 255;
        u && ((r = f(Math.round(d[x].ac), 0, 255)), s && (r = r <= (typeof s == `number` ? s : 127) ? 0 : 255), i && r <= o && ((e = t = n = a), (r = 0)));
        let c = u ? [e, t, n, r] : [e, t, n];
        if ((v(oe, c) || oe.push(c), (x = d[x].fw) == 0)) break;
      }
      return oe;
    }
    function v(e, t) {
      for (let n = 0; n < e.length; n++) {
        let r = e[n],
          i = r[0] === t[0] && r[1] === t[1] && r[2] === t[2],
          a = r.length >= 4 && t.length >= 4 ? r[3] === t[3] : !0;
        if (i && a) return !0;
      }
      return !1;
    }
    function y(e, t) {
      for (var n = 0, r = 0; r < e.length; r++) {
        let i = e[r] - t[r];
        n += i * i;
      }
      return n;
    }
    function b(e, t) {
      return t > 1 ? Math.round(e / t) * t : e;
    }
    function x(e, { roundRGB: t = 5, roundAlpha: n = 10, oneBitAlpha: r = null } = {}) {
      let i = new Uint32Array(e.buffer);
      for (let e = 0; e < i.length; e++) {
        let a = i[e],
          o = (a >> 24) & 255,
          s = (a >> 16) & 255,
          c = (a >> 8) & 255,
          l = a & 255;
        ((o = b(o, n)),
          r && (o = o <= (typeof r == `number` ? r : 127) ? 0 : 255),
          (l = b(l, t)),
          (c = b(c, t)),
          (s = b(s, t)),
          (i[e] = (o << 24) | (s << 16) | (c << 8) | l));
      }
    }
    function S(e, t, n = `rgb565`) {
      if (!e || !e.buffer || (!(e instanceof Uint8Array) && !(e instanceof Uint8ClampedArray))) throw Error(`quantize() expected RGBA Uint8Array data`);
      if (t.length > 256) throw Error(`applyPalette() only works with 256 colors or less`);
      let r = new Uint32Array(e.buffer),
        i = r.length,
        a = n === `rgb444` ? 4096 : 65536,
        o = new Uint8Array(i),
        s = Array(a);
      if (n === `rgba4444`)
        for (let e = 0; e < i; e++) {
          let n = r[e],
            i = (n >> 24) & 255,
            a = (n >> 16) & 255,
            c = (n >> 8) & 255,
            l = n & 255,
            d = u(l, c, a, i),
            f = d in s ? s[d] : (s[d] = C(l, c, a, i, t));
          o[e] = f;
        }
      else {
        let e = n === `rgb444` ? d : l;
        for (let n = 0; n < i; n++) {
          let i = r[n],
            a = (i >> 16) & 255,
            c = (i >> 8) & 255,
            l = i & 255,
            u = e(l, c, a),
            d = u in s ? s[u] : (s[u] = w(l, c, a, t));
          o[n] = d;
        }
      }
      return o;
    }
    function C(e, t, n, r, i) {
      let a = 0,
        o = 1e100;
      for (let s = 0; s < i.length; s++) {
        let c = i[s],
          l = c[3],
          u = ee(l - r);
        if (u > o) continue;
        let d = c[0];
        if (((u += ee(d - e)), u > o)) continue;
        let f = c[1];
        if (((u += ee(f - t)), u > o)) continue;
        let p = c[2];
        ((u += ee(p - n)), !(u > o) && ((o = u), (a = s)));
      }
      return a;
    }
    function w(e, t, n, r) {
      let i = 0,
        a = 1e100;
      for (let o = 0; o < r.length; o++) {
        let s = r[o],
          c = s[0],
          l = ee(c - e);
        if (l > a) continue;
        let u = s[1];
        if (((l += ee(u - t)), l > a)) continue;
        let d = s[2];
        ((l += ee(d - n)), !(l > a) && ((a = l), (i = o)));
      }
      return i;
    }
    function T(e, t, n = 5) {
      if (!e.length || !t.length) return;
      let r = e.map((e) => e.slice(0, 3)),
        i = n * n,
        a = e[0].length;
      for (let n = 0; n < t.length; n++) {
        let o = t[n];
        o = o.length < a ? [o[0], o[1], o[2], 255] : o.length > a ? o.slice(0, 3) : o.slice();
        let s = E(r, o.slice(0, 3), y),
          c = s[0],
          l = s[1];
        l > 0 && l <= i && (e[c] = o);
      }
    }
    function ee(e) {
      return e * e;
    }
    function te(e, t, n = y) {
      let r = 1 / 0,
        i = -1;
      for (let a = 0; a < e.length; a++) {
        let o = e[a],
          s = n(t, o);
        s < r && ((r = s), (i = a));
      }
      return i;
    }
    function E(e, t, n = y) {
      let r = 1 / 0,
        i = -1;
      for (let a = 0; a < e.length; a++) {
        let o = e[a],
          s = n(t, o);
        s < r && ((r = s), (i = a));
      }
      return [i, r];
    }
    function ne(e, t, n = y) {
      return e[te(e, t, n)];
    }
    function re(e = {}) {
      let { initialCapacity: t = 4096, auto: i = !0 } = e,
        a = r(t),
        o = 5003,
        s = new Uint8Array(256),
        c = new Int32Array(o),
        l = new Int32Array(o),
        u = !1;
      return {
        reset() {
          (a.reset(), (u = !1));
        },
        finish() {
          a.writeByte(n.trailer);
        },
        bytes() {
          return a.bytes();
        },
        bytesView() {
          return a.bytesView();
        },
        get buffer() {
          return a.buffer;
        },
        get stream() {
          return a;
        },
        writeHeader: d,
        writeFrame(e, t, n, r = {}) {
          let { transparent: o = !1, transparentIndex: f = 0, delay: p = 0, palette: m = null, repeat: h = 0, colorDepth: g = 8, dispose: _ = -1 } = r,
            v = !1;
          if ((i ? (u ||= ((v = !0), d(), !0)) : (v = !!r.first), (t = Math.max(0, Math.floor(t))), (n = Math.max(0, Math.floor(n))), v)) {
            if (!m) throw Error(`First frame must include a { palette } option`);
            (ae(a, t, n, m, g), se(a, m), h >= 0 && oe(a, h));
          }
          let y = Math.round(p / 10);
          ie(a, _, y, o, f);
          let b = !!m && !v;
          (ce(a, t, n, b ? m : null), b && se(a, m), le(a, e, t, n, g, s, c, l));
        },
      };
      function d() {
        de(a, `GIF89a`);
      }
    }
    function ie(e, t, n, r, i) {
      (e.writeByte(33), e.writeByte(249), e.writeByte(4), i < 0 && ((i = 0), (r = !1)));
      var a, o;
      (r ? ((a = 1), (o = 2)) : ((a = 0), (o = 0)), t >= 0 && (o = t & 7), (o <<= 2), e.writeByte(o | 0 | a), ue(e, n), e.writeByte(i || 0), e.writeByte(0));
    }
    function ae(e, t, n, r, i = 8) {
      let a = fe(r.length) - 1,
        o = ((i - 1) << 4) | 128 | a;
      (ue(e, t), ue(e, n), e.writeBytes([o, 0, 0]));
    }
    function oe(e, t) {
      (e.writeByte(33), e.writeByte(255), e.writeByte(11), de(e, `NETSCAPE2.0`), e.writeByte(3), e.writeByte(1), ue(e, t), e.writeByte(0));
    }
    function se(e, t) {
      let n = 1 << fe(t.length);
      for (let r = 0; r < n; r++) {
        let n = [0, 0, 0];
        (r < t.length && (n = t[r]), e.writeByte(n[0]), e.writeByte(n[1]), e.writeByte(n[2]));
      }
    }
    function ce(e, t, n, r) {
      if ((e.writeByte(44), ue(e, 0), ue(e, 0), ue(e, t), ue(e, n), r)) {
        let t = fe(r.length) - 1;
        e.writeByte(128 | t);
      } else e.writeByte(0);
    }
    function le(e, t, n, r, i = 8, a, o, s) {
      c(n, r, t, i, e, a, o, s);
    }
    function ue(e, t) {
      (e.writeByte(t & 255), e.writeByte((t >> 8) & 255));
    }
    function de(e, t) {
      for (var n = 0; n < t.length; n++) e.writeByte(t.charCodeAt(n));
    }
    function fe(e) {
      return Math.max(Math.ceil(Math.log2(e)), 1);
    }
    var pe = re;
  }),
  vt = gt(),
  yt = _t();
function bt(e) {
  let t = (0, vt.parseGIF)(e),
    n = (0, vt.decompressFrames)(t, !0),
    r = t.lsd.width,
    i = t.lsd.height,
    a = document.createElement(`canvas`);
  ((a.width = r), (a.height = i));
  let o = a.getContext(`2d`),
    s = document.createElement(`canvas`),
    c = s.getContext(`2d`),
    l = [],
    u = null;
  return (
    n.forEach((e) => {
      let { width: t, height: n, top: d, left: f } = e.dims;
      (u && u.disposalType === 2 && o.clearRect(u.dims.left, u.dims.top, u.dims.width, u.dims.height), (s.width = t), (s.height = n));
      let p = c.createImageData(t, n);
      (p.data.set(e.patch), c.putImageData(p, 0, 0), o.drawImage(s, f, d));
      let m = document.createElement(`canvas`);
      ((m.width = r), (m.height = i), m.getContext(`2d`).drawImage(a, 0, 0), l.push({ canvas: m, delay: Math.max(20, e.delay || 100) }), (u = e));
    }),
    { width: r, height: i, frames: l, duration: l.reduce((e, t) => e + t.delay, 0) }
  );
}
function xt(e, t) {
  if (!e || !e.frames.length) return null;
  let n = t % e.duration;
  for (let t of e.frames) {
    if (n < t.delay) return t.canvas;
    n -= t.delay;
  }
  return e.frames[e.frames.length - 1].canvas;
}
function St(e, t, n = 256) {
  let r = (0, yt.GIFEncoder)();
  return (
    e.forEach((e) => {
      let { width: i, height: a } = e,
        o = e.getContext(`2d`).getImageData(0, 0, i, a).data,
        s = (0, yt.quantize)(o, n, { format: `rgb444` }),
        c = (0, yt.applyPalette)(o, s, `rgb444`);
      r.writeFrame(c, i, a, { palette: s, delay: t });
    }),
    r.finish(),
    new Blob([r.bytes()], { type: `image/gif` })
  );
}
var Ct = [
    { name: `Archivo Black`, faces: [{ w: `400`, s: `normal`, f: `archivo-black-latin-400-normal.woff2` }] },
    {
      name: `Archivo Narrow`,
      faces: [
        { w: `400`, s: `normal`, f: `archivo-narrow-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `archivo-narrow-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `archivo-narrow-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `archivo-narrow-latin-700-italic.woff2` },
      ],
    },
    {
      name: `Bodoni Moda`,
      faces: [
        { w: `400`, s: `normal`, f: `bodoni-moda-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `bodoni-moda-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `bodoni-moda-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `bodoni-moda-latin-700-italic.woff2` },
      ],
    },
    {
      name: `Comic Neue`,
      faces: [
        { w: `400`, s: `normal`, f: `comic-neue-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `comic-neue-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `comic-neue-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `comic-neue-latin-700-italic.woff2` },
      ],
    },
    {
      name: `Cormorant Garamond`,
      faces: [
        { w: `300`, s: `normal`, f: `cormorant-garamond-latin-300-normal.woff2` },
        { w: `300`, s: `italic`, f: `cormorant-garamond-latin-300-italic.woff2` },
        { w: `400`, s: `normal`, f: `cormorant-garamond-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `cormorant-garamond-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `cormorant-garamond-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `cormorant-garamond-latin-700-italic.woff2` },
      ],
    },
    {
      name: `Courier Prime`,
      faces: [
        { w: `400`, s: `normal`, f: `courier-prime-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `courier-prime-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `courier-prime-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `courier-prime-latin-700-italic.woff2` },
      ],
    },
    { name: `Dingbats (Noto Symbols)`, faces: [{ w: `400`, s: `normal`, f: `noto-sans-symbols-2-symbols-400-normal.woff2` }] },
    {
      name: `EB Garamond`,
      faces: [
        { w: `400`, s: `normal`, f: `eb-garamond-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `eb-garamond-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `eb-garamond-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `eb-garamond-latin-700-italic.woff2` },
      ],
    },
    { name: `Great Vibes`, faces: [{ w: `400`, s: `normal`, f: `great-vibes-latin-400-normal.woff2` }] },
    {
      name: `IBM Plex Mono`,
      faces: [
        { w: `400`, s: `normal`, f: `ibm-plex-mono-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `ibm-plex-mono-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `ibm-plex-mono-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `ibm-plex-mono-latin-700-italic.woff2` },
      ],
    },
    {
      name: `Instrument Serif`,
      faces: [
        { w: `400`, s: `normal`, f: `instrument-serif-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `instrument-serif-latin-400-italic.woff2` },
      ],
    },
    {
      name: `Inter Tight`,
      faces: [
        { w: `400`, s: `normal`, f: `inter-tight-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `inter-tight-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `inter-tight-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `inter-tight-latin-700-italic.woff2` },
      ],
    },
    {
      name: `Libre Caslon Text`,
      faces: [
        { w: `400`, s: `normal`, f: `libre-caslon-text-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `libre-caslon-text-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `libre-caslon-text-latin-700-normal.woff2` },
      ],
    },
    { name: `Lobster`, faces: [{ w: `400`, s: `normal`, f: `lobster-latin-400-normal.woff2` }] },
    { name: `Major Mono Display`, faces: [{ w: `400`, s: `normal`, f: `major-mono-display-latin-400-normal.woff2` }] },
    {
      name: `Pixelify Sans`,
      faces: [
        { w: `400`, s: `normal`, f: `pixelify-sans-latin-400-normal.woff2` },
        { w: `700`, s: `normal`, f: `pixelify-sans-latin-700-normal.woff2` },
      ],
    },
    { name: `Press Start 2P`, faces: [{ w: `400`, s: `normal`, f: `press-start-2p-latin-400-normal.woff2` }] },
    { name: `Rubik Mono One`, faces: [{ w: `400`, s: `normal`, f: `rubik-mono-one-latin-400-normal.woff2` }] },
    {
      name: `Silkscreen`,
      faces: [
        { w: `400`, s: `normal`, f: `silkscreen-latin-400-normal.woff2` },
        { w: `700`, s: `normal`, f: `silkscreen-latin-700-normal.woff2` },
      ],
    },
    {
      name: `Space Mono`,
      faces: [
        { w: `400`, s: `normal`, f: `space-mono-latin-400-normal.woff2` },
        { w: `400`, s: `italic`, f: `space-mono-latin-400-italic.woff2` },
        { w: `700`, s: `normal`, f: `space-mono-latin-700-normal.woff2` },
        { w: `700`, s: `italic`, f: `space-mono-latin-700-italic.woff2` },
      ],
    },
    {
      name: `Syne`,
      faces: [
        { w: `400`, s: `normal`, f: `syne-latin-400-normal.woff2` },
        { w: `700`, s: `normal`, f: `syne-latin-700-normal.woff2` },
      ],
    },
    { name: `UnifrakturMaguntia`, faces: [{ w: `400`, s: `normal`, f: `unifrakturmaguntia-latin-400-normal.woff2` }] },
    { name: `VT323`, faces: [{ w: `400`, s: `normal`, f: `vt323-latin-400-normal.woff2` }] },
    { name: `Yellowtail`, faces: [{ w: `400`, s: `normal`, f: `yellowtail-latin-400-normal.woff2` }] },
    // free fonts from the are.na channel free-fonts (omar careaga), 5 nov 2026: velvetyne, collletttivo, fontshare and a few from github; licences in site/x-nihil/fonts/LICENSES.txt
    { name: `Apfel Grotezk`, faces: [{ w: `400`, s: `normal`, f: `apfel-grotezk-400-normal.woff2` }, { w: `700`, s: `normal`, f: `apfel-grotezk-700-normal.woff2` }] },
    { name: `Avara`, faces: [{ w: `400`, s: `normal`, f: `avara-400-normal.woff2` }, { w: `400`, s: `italic`, f: `avara-400-italic.woff2` }, { w: `700`, s: `normal`, f: `avara-700-normal.woff2` }] },
    { name: `Basteleur`, faces: [{ w: `400`, s: `normal`, f: `basteleur-400-normal.woff2` }, { w: `700`, s: `normal`, f: `basteleur-700-normal.woff2` }] },
    { name: `BluuNext`, faces: [{ w: `400`, s: `normal`, f: `bluu-next-400-normal.woff2` }, { w: `400`, s: `italic`, f: `bluu-next-400-italic.woff2` }] },
    { name: `Boska`, faces: [{ w: `400`, s: `normal`, f: `boska-400-normal.woff2` }, { w: `400`, s: `italic`, f: `boska-400-italic.woff2` }, { w: `700`, s: `normal`, f: `boska-700-normal.woff2` }, { w: `700`, s: `italic`, f: `boska-700-italic.woff2` }] },
    { name: `Cabinet Grotesk`, faces: [{ w: `400`, s: `normal`, f: `cabinet-grotesk-400-normal.woff2` }, { w: `700`, s: `normal`, f: `cabinet-grotesk-700-normal.woff2` }] },
    { name: `Cantique`, faces: [{ w: `400`, s: `normal`, f: `cantique-400-normal.woff2` }] },
    { name: `Clash Display`, faces: [{ w: `400`, s: `normal`, f: `clash-display-400-normal.woff2` }, { w: `700`, s: `normal`, f: `clash-display-700-normal.woff2` }] },
    { name: `Compagnon`, faces: [{ w: `400`, s: `normal`, f: `compagnon-400-normal.woff2` }, { w: `400`, s: `italic`, f: `compagnon-400-italic.woff2` }, { w: `700`, s: `normal`, f: `compagnon-700-normal.woff2` }] },
    { name: `Daubenton`, faces: [{ w: `400`, s: `normal`, f: `daubenton-400-normal.woff2` }] },
    { name: `Erode`, faces: [{ w: `400`, s: `normal`, f: `erode-400-normal.woff2` }, { w: `400`, s: `italic`, f: `erode-400-italic.woff2` }, { w: `700`, s: `normal`, f: `erode-700-normal.woff2` }, { w: `700`, s: `italic`, f: `erode-700-italic.woff2` }] },
    { name: `Format 1452`, faces: [{ w: `400`, s: `normal`, f: `format-1452-400-normal.woff2` }] },
    { name: `Fraunces`, faces: [{ w: `400`, s: `normal`, f: `fraunces-400-normal.woff2` }, { w: `400`, s: `italic`, f: `fraunces-400-italic.woff2` }, { w: `700`, s: `normal`, f: `fraunces-700-normal.woff2` }] },
    { name: `General Sans`, faces: [{ w: `400`, s: `normal`, f: `general-sans-400-normal.woff2` }, { w: `400`, s: `italic`, f: `general-sans-400-italic.woff2` }, { w: `700`, s: `normal`, f: `general-sans-700-normal.woff2` }, { w: `700`, s: `italic`, f: `general-sans-700-italic.woff2` }] },
    { name: `Gulax`, faces: [{ w: `400`, s: `normal`, f: `gulax-400-normal.woff2` }] },
    { name: `JetBrains Mono`, faces: [{ w: `400`, s: `normal`, f: `jetbrains-mono-400-normal.woff2` }, { w: `400`, s: `italic`, f: `jetbrains-mono-400-italic.woff2` }, { w: `700`, s: `normal`, f: `jetbrains-mono-700-normal.woff2` }] },
    { name: `Jgs Font`, faces: [{ w: `400`, s: `normal`, f: `jgs-400-normal.woff2` }] },
    { name: `Jost`, faces: [{ w: `400`, s: `normal`, f: `jost-400-normal.woff2` }, { w: `700`, s: `normal`, f: `jost-700-normal.woff2` }] },
    { name: `Lack`, faces: [{ w: `400`, s: `normal`, f: `lack-400-normal.woff2` }, { w: `400`, s: `italic`, f: `lack-400-italic.woff2` }] },
    { name: `Le Murmure`, faces: [{ w: `400`, s: `normal`, f: `le-murmure-400-normal.woff2` }] },
    { name: `Lineal`, faces: [{ w: `400`, s: `normal`, f: `lineal-400-normal.woff2` }, { w: `700`, s: `normal`, f: `lineal-700-normal.woff2` }] },
    { name: `Mazius Display`, faces: [{ w: `400`, s: `normal`, f: `mazius-400-normal.woff2` }, { w: `400`, s: `italic`, f: `mazius-400-italic.woff2` }, { w: `700`, s: `normal`, f: `mazius-700-normal.woff2` }, { w: `700`, s: `italic`, f: `mazius-700-italic.woff2` }] },
    { name: `Ouroboros`, faces: [{ w: `400`, s: `normal`, f: `ouroboros-400-normal.woff2` }] },
    { name: `Redaction`, faces: [{ w: `400`, s: `normal`, f: `redaction-400-normal.woff2` }, { w: `400`, s: `italic`, f: `redaction-400-italic.woff2` }, { w: `700`, s: `normal`, f: `redaction-700-normal.woff2` }] },
    { name: `Résistance`, faces: [{ w: `400`, s: `normal`, f: `resistance-400-normal.woff2` }] },
    { name: `Satoshi`, faces: [{ w: `400`, s: `normal`, f: `satoshi-400-normal.woff2` }, { w: `400`, s: `italic`, f: `satoshi-400-italic.woff2` }, { w: `700`, s: `normal`, f: `satoshi-700-normal.woff2` }, { w: `700`, s: `italic`, f: `satoshi-700-italic.woff2` }] },
    { name: `Sporting Grotesque`, faces: [{ w: `400`, s: `normal`, f: `sporting-grotesque-400-normal.woff2` }, { w: `700`, s: `normal`, f: `sporting-grotesque-700-normal.woff2` }] },
    { name: `Standard`, faces: [{ w: `400`, s: `normal`, f: `standard-400-normal.woff2` }, { w: `400`, s: `italic`, f: `standard-400-italic.woff2` }, { w: `700`, s: `normal`, f: `standard-700-normal.woff2` }, { w: `700`, s: `italic`, f: `standard-700-italic.woff2` }] },
    { name: `Steps Mono`, faces: [{ w: `400`, s: `normal`, f: `steps-mono-400-normal.woff2` }] },
    { name: `Tanker`, faces: [{ w: `400`, s: `normal`, f: `tanker-400-normal.woff2` }] },
    { name: `Terminal Grotesque`, faces: [{ w: `400`, s: `normal`, f: `terminal-grotesque-400-normal.woff2` }] },
    { name: `Trickster`, faces: [{ w: `400`, s: `normal`, f: `trickster-400-normal.woff2` }] },
    { name: `Typefesse`, faces: [{ w: `400`, s: `normal`, f: `typefesse-400-normal.woff2` }] },
    { name: `VG5000`, faces: [{ w: `400`, s: `normal`, f: `vg5000-400-normal.woff2` }] },
    { name: `Zodiak`, faces: [{ w: `400`, s: `normal`, f: `zodiak-400-normal.woff2` }, { w: `400`, s: `italic`, f: `zodiak-400-italic.woff2` }, { w: `700`, s: `normal`, f: `zodiak-700-normal.woff2` }, { w: `700`, s: `italic`, f: `zodiak-700-italic.woff2` }] },
  ],
  D = (e, t) => e.repeat(Math.max(1, Math.ceil(t / e.length))).slice(0, t),
  O = 48,
  wt = {
    dividers: [
      [`plain line`, `line simple minimal`, D(`-`, O)],
      [`double line`, `line double`, D(`=`, O)],
      [`underscores`, `line low`, D(`_`, O)],
      [`dots`, `dot dotted minimal`, D(`. `, O)],
      [`bullets`, `dot bullet round`, D(`• `, O)],
      [`stars`, `star sky`, D(`* `, O)],
      [`sparkle stars`, `star sparkle cute`, D(`✦ ✧ `, O)],
      [`zigzag`, `zigzag wave sharp`, D(`/\\`, O)],
      [`wave`, `wave sea water`, D(`~`, O)],
      [`wave double`, `wave sea water`, D(`≈`, O)],
      [`chain`, `chain link`, D(`-o-`, O)],
      [`barbed wire`, `wire barbed fence punk`, D(`--x-`, O)],
      [`arrows right`, `arrow right direction`, D(`>> `, O)],
      [`arrows left`, `arrow left direction`, D(` <<`, O)],
      [`chevrons`, `arrow chevron`, D(`<> `, O)],
      [`brackets`, `bracket code`, D(`[ ] `, O)],
      [`blocks`, `block solid heavy`, D(`█`, O)],
      [`shade light`, `block shade texture`, D(`░`, O)],
      [`shade medium`, `block shade texture`, D(`▒`, O)],
      [`shade heavy`, `block shade texture`, D(`▓`, O)],
      [`gradient`, `block shade fade gradient`, `░░░░░░▒▒▒▒▒▒▓▓▓▓▓▓██████▓▓▓▓▓▓▒▒▒▒▒▒░░░░░░`],
      [`checker`, `check checker chess grid`, D(`▚`, O)],
      [`box rule`, `box line thin`, D(`─`, O)],
      [`box rule double`, `box line double`, D(`═`, O)],
      [`box rule heavy`, `box line heavy`, D(`━`, O)],
      [`dashed`, `line dash`, D(`- `, O)],
      [`dash heavy`, `line dash heavy`, D(`╍`, O)],
      [`diamonds`, `diamond shape`, D(`◇ `, O)],
      [`diamonds filled`, `diamond shape`, D(`◆ `, O)],
      [`hearts`, `heart love`, D(`♡ `, O)],
      [`flowers`, `flower nature cute`, D(`✿ `, O)],
      [`crosses`, `cross plus`, D(`+ `, O)],
      [`x marks`, `x cross`, D(`× `, O)],
      [`scissors`, `cut scissors coupon`, `✂ ` + D(`- `, 46)],
      [`triangles`, `triangle shape`, D(`▲▼`, O)],
      [`circles`, `circle round`, D(`○●`, O)],
      [`pipes`, `pipe vertical bars`, D(`|`, O)],
      [`hash`, `hash grid`, D(`#`, O)],
      [`tildes and dots`, `wave dot`, D(`~.~`, O)],
      [`scroll`, `ornament scroll classic`, `~{` + D(`=`, 44) + `}~`],
      [`ornament`, `ornament classic book`, D(`-`, 18) + ` ❧ ` + D(`-`, 18)],
      [`fleuron`, `ornament flower classic`, `-=-=-=-=-=-=-=-  ✤  -=-=-=-=-=-=-=-`],
      [`end of text`, `end stop fin`, `                    ∎`],
      [`three stars`, `asterism section break`, `                  *   *   *`],
      [`asterism`, `asterism section break`, `                     ⁂`],
      [`brackets title`, `title header frame`, `[ ` + D(`.`, 18) + ` title ` + D(`.`, 18) + ` ]`],
      [`ticket`, `ticket coupon perforation`, `o` + D(`-`, 46) + `o`],
      [`bitmap`, `pixel bit binary computer`, D(`01`, O)],
      [`loading bar`, `loading progress computer`, `[` + D(`#`, 30) + D(`.`, 14) + `] 68%`],
      [`ruler`, `ruler measure`, `|` + D(`....|`, 47)],
      [`equalizer`, `music audio sound`, `▁▂▃▅▆▇▆▅▃▂▁▂▃▅▇▅▃▂▁▂▃▅▆▇▆▅▃▂▁▂▃▅▇▅▃▂▁`],
    ].map(([e, t, n], r) => ({ id: `d` + r, name: e, tags: t, text: n })),
    drawings: [
      [
        `cat`,
        `cat animal pet`,
        ` /\\_/\\
( o.o )
 > ^ <`,
      ],
      [`fish`, `fish sea animal`, `><(((º>`],
      [
        `bird`,
        `bird animal`,
        `  __
<(o )___
 ( ._> /
  \`---'`,
      ],
      [
        `rabbit`,
        `rabbit bunny animal`,
        `(\\(\\
( -.-)
o_(")(")`,
      ],
      [`bear`, `bear animal`, `ʕ•ᴥ•ʔ`],
      [`shrug`, `face shrug emoticon`, `¯\\_(ツ)_/¯`],
      [`table flip`, `face angry emoticon table`, `(╯°□°)╯︵ ┻━┻`],
      [
        `smiley`,
        `face smile happy`,
        ` .-""-.
/ o  o \\
|  \\/  |
\\ '--' /
 '-..-'`,
      ],
      [
        `skull`,
        `skull death goth`,
        `   _____
  /     \\
 | () () |
  \\  ^  /
   |||||
   |||||`,
      ],
      [
        `heart`,
        `heart love`,
        ` ** **
*******
 *****
  ***
   *`,
      ],
      [
        `star`,
        `star`,
        `    /\\
___/  \\___
\\        /
 /  /\\  \\
/__/  \\__\\`,
      ],
      [
        `sun`,
        `sun weather summer`,
        `   \\ | /
 -- (O) --
   / | \\`,
      ],
      [
        `moon`,
        `moon night`,
        `   _..._
 .'   .::'
:    ::::
:    ::::
 \`.   '::.
   \`-..-'`,
      ],
      [
        `cloud`,
        `cloud weather sky`,
        `   .--.
.-(    ).
(___.__)__)`,
      ],
      [
        `rain`,
        `rain weather cloud`,
        `   .--.
.-(    ).
(___.__)__)
 ' ' ' ' '`,
      ],
      [
        `lightning`,
        `lightning storm energy`,
        `   __
  / /
 / /_
/_  /
 / /
/_/`,
      ],
      [
        `house`,
        `house home building`,
        `    /\\
   /  \\
  /____\\
  | [] |
  |  _ |
  |_| ||`,
      ],
      [
        `tree`,
        `tree nature plant`,
        `    *
   /|\\
  /*|*\\
 /*/|\\*\\
    |`,
      ],
      [
        `flower`,
        `flower nature plant`,
        `  _(_)_
 (_)@(_)
   (_)\\
      |`,
      ],
      [
        `cactus`,
        `cactus plant desert`,
        `  _  _
 | || | _
 | || || |
  \\_  _/
    ||
    ||`,
      ],
      [
        `mountain`,
        `mountain landscape nature`,
        `        /\\
       /  \\  /\\
  /\\  /    \\/  \\
 /  \\/          \\`,
      ],
      [
        `wave`,
        `wave sea water`,
        `   .-''-.
 .'      \`.
'  ~~  ~~  '
~~~~~~~~~~~~~~`,
      ],
      [
        `boat`,
        `boat sea travel`,
        `    |\\
    | \\
    |__\\
____|______
\\_________/
 ~~~~~~~~~~`,
      ],
      [
        `rocket`,
        `rocket space`,
        `    /\\
   |  |
   |  |
  /|/\\|\\
 /_||||_\\
   ^^^^`,
      ],
      [
        `planet`,
        `planet space saturn`,
        `      .-.
  .--(   )--.
 (___'---'___)
      '-'`,
      ],
      [
        `computer`,
        `computer screen tech`,
        ` ________
|.------.|
||      ||
||______||
'--------'
[________]`,
      ],
      [
        `floppy`,
        `floppy disk computer save`,
        ` ________
| |____| |
|        |
|  ____  |
| |    | |
|_|____|_|`,
      ],
      [
        `cassette`,
        `tape cassette music`,
        ` ____________
|  ________  |
| (o)    (o) |
|____________|`,
      ],
      [
        `phone`,
        `phone telephone call`,
        `  _______
 /       \\
|  [___]  |
| 1  2  3 |
| 4  5  6 |
| 7  8  9 |
 \\_______/`,
      ],
      [
        `envelope`,
        `mail letter email`,
        ` _________
|\\       /|
| \\     / |
|  \\___/  |
|_________|`,
      ],
      [
        `coffee`,
        `coffee cup drink`,
        `   ( (
    ) )
  ........
  |      |]
  \\      /
   \`----'`,
      ],
      [
        `eye`,
        `eye see watch`,
        `   .-"-.
  /  _  \\
 |  (o)  |
  \\     /
   '-.-'`,
      ],
      [`hand pointing`, `hand point arrow`, "   ___\n  (   )=====>\n   ```"],
      [
        `arrow right`,
        `arrow right direction`,
        `      |\\
------| >
      |/`,
      ],
      [
        `speech bubble`,
        `speech bubble talk say`,
        ` ______________
/              \\
|   say it     |
\\______  ______/
       \\/`,
      ],
      [
        `box`,
        `box frame border`,
        `+--------------------+
|                    |
|                    |
+--------------------+`,
      ],
      [
        `frame double`,
        `frame border box double`,
        `╔════════════════════╗
║                    ║
║                    ║
╚════════════════════╝`,
      ],
      [
        `frame round`,
        `frame border box round`,
        `╭────────────────────╮
│                    │
│                    │
╰────────────────────╯`,
      ],
      [
        `window`,
        `window computer gui`,
        `┌─[ x-nihil ]──────[x]┐
│                    │
│                    │
└────────────────────┘`,
      ],
      [
        `error dialog`,
        `error computer gui dialog`,
        `┌──────────────────────┐
│ /!\\ error            │
│ nothing happened.    │
│        [ ok ]        │
└──────────────────────┘`,
      ],
      [
        `under construction`,
        `construction web 90s`,
        ` _____________________
| /// UNDER  ///////// |
| /// CONSTRUCTION /// |
|_____________________|
    ||           ||`,
      ],
      [
        `barcode`,
        `barcode product shop`,
        `║║│║││║║│║│║║││║│║║│║
 0 12345 67890 5`,
      ],
      [
        `dna`,
        `dna science`,
        ` o---o
  o-o
   o
  o-o
 o---o
  o-o
   o`,
      ],
      [
        `spiral`,
        `spiral hypnotic`,
        `  .-""-.
 /  .-. \\
|  ( @ ) |
 \\  \`-' /
  \`-..-'`,
      ],
      [`eyes`, `eyes face look`, `(o)(o)`],
      [
        `crown`,
        `crown king queen`,
        ` _.+._
(^\\/^\\/^)
 \\@*@*@/
 {_____}`,
      ],
      [
        `dog`,
        `dog animal pet`,
        `  __      _
o'')}____//
 \`_/      )
 (_(_/-(_/`,
      ],
      [
        `owl`,
        `owl bird night animal`,
        ` ,___,
 (O,O)
 /)__)
--"-"--`,
      ],
      [
        `snail`,
        `snail slow animal`,
        `    @
   (_\\
  .-@-.
 (_____)~`,
      ],
      [
        `butterfly`,
        `butterfly insect nature cute`,
        ` .-.   .-.
(   \\ /   )
 '-.(o).-'
 .-'/ \\'-.
(__/   \\__)`,
      ],
      [
        `spider`,
        `spider insect goth halloween`,
        `    |
    |
  /\\o/\\
 //(_)\\\\
 /     \\`,
      ],
      [
        `snake`,
        `snake animal`,
        `   __
  {0O}
  \\__/
  /^/
 ( (
  \\_\\_____
  (_______)`,
      ],
      [
        `duck`,
        `duck bird animal pond`,
        `   __
 <(o )___
  ( ._> /
~~~\`---'~~~`,
      ],
      [
        `frog`,
        `frog animal pond`,
        `  @..@
 (----)
( >__< )
^^ ~~ ^^`,
      ],
      [
        `bee`,
        `bee insect honey`,
        `   \\ /
 _(o)_
(_|||_)>
  ' '`,
      ],
      [
        `mouse`,
        `mouse animal small`,
        `  ()()
  (..)
 c(")(")`,
      ],
      [
        `pig`,
        `pig animal farm`,
        ` ^..^
( oo )~
 (__)`,
      ],
      [
        `penguin`,
        `penguin bird cold`,
        `   _
  (o>
 //\\
 V_/_`,
      ],
      [
        `jellyfish`,
        `jellyfish sea animal`,
        `  .-""-.
 /      \\
 \\_.--._/
  ( ( ) )
   ) ( (`,
      ],
      [
        `whale`,
        `whale sea animal`,
        `       .
      ":"
    ___:____     |"\\/"|
  ,'        \`.    \\  /
  |  O        \\___/  |
~^~^~^~^~^~^~^~^~^~^~^~^~`,
      ],
      [`cat sleeping`, `cat animal pet sleep`, "      |\\      _,,,---,,_\nZZZzz /,`.-'`'    -.  ;-;;,_\n     |,4-  ) )-,_. ,\\ (  `'-'\n    '---''(_/--'  `-'\\_)"],
      [
        `key`,
        `key lock door`,
        ` ,o.
:   :===n=n=,
 \`o'`,
      ],
      [
        `lock`,
        `lock padlock secret`,
        `  .--.
 /.-. \\
 \\'-' /
 |====|
 | [] |
 '----'`,
      ],
      [
        `glasses`,
        `glasses eyes look`,
        ` .--.   .--.
(    )-(    )
 '--'   '--'`,
      ],
      [
        `umbrella`,
        `umbrella rain weather`,
        `   .-""""-.
  /________\\
       |
       |
      _|`,
      ],
      [
        `camera`,
        `camera photo photography`,
        `  ____
 |____|__________
 |   .------.   |
 |  /  .--.  \\  |
 |  \\  '--'  /  |
 |___'------'___|`,
      ],
      [
        `lamp`,
        `lamp light idea`,
        `   .--.
  /    \\
 /______\\
    ||
    ||
  __||__`,
      ],
      [
        `book`,
        `book read library`,
        `   ______ ______
 _/      Y      \\_
// ~~ ~~ | ~~ ~  \\\\
// ~ ~ ~~| ~~~ ~~ \\\\
//________.________\\\\
\`----------\`-'----------'`,
      ],
      [
        `candle`,
        `candle light fire`,
        `   (
    )
   ()
  |--|
  |  |
  |  |
 _|__|_`,
      ],
      [
        `bottle`,
        `bottle drink`,
        `   _
  | |
  | |
 /   \\
|     |
|_____|`,
      ],
      [
        `wine glass`,
        `wine glass drink party`,
        ` \\     /
  \\___/
    |
    |
  __|__`,
      ],
      [
        `cocktail`,
        `cocktail drink party bar`,
        `\\_______/
 \\  o  /
  \\   /
   \\ /
    |
  __|__`,
      ],
      [
        `music notes`,
        `music note song`,
        `   _____
  |     |
  |     |
 (_)   (_)`,
      ],
      [
        `headphones`,
        `headphones music listen`,
        `   .-""-.
  /      \\
 |        |
[]        []`,
      ],
      [
        `television`,
        `tv television screen`,
        `   \\  /
 ___\\/___
|  ____  |
| |    | |o
| |____| |o
|________|`,
      ],
      [
        `radio`,
        `radio music sound`,
        `      /
 ____/_____
|  ____ o o|
| |::::|   |
|__________|`,
      ],
      [
        `clock`,
        `clock time hour`,
        `  .-----.
 /   |   \\
|    o--  |
 \\       /
  '-----'`,
      ],
      [
        `hourglass`,
        `hourglass time wait`,
        ` _____
 \\:::/
  \\:/
  /.\\
 /:::\\
 -----`,
      ],
      [
        `bell`,
        `bell ring notification`,
        `   _
  / \\
 /   \\
/_____\\
   o`,
      ],
      [
        `gift`,
        `gift present birthday`,
        `  _\\/_
 |_||_|
 |  ||  |
 |__||__|`,
      ],
      [
        `balloon`,
        `balloon party birthday`,
        `  .-.
 (   )
  '-'
   \\
   /
   \\`,
      ],
      [
        `anchor`,
        `anchor sea boat`,
        `    o
  --|--
    |
 \\  |  /
  '-+-'`,
      ],
      [
        `sword`,
        `sword fight knight`,
        `     /\\
     ||
     ||
     ||
   o=||=o
     ||
     ()`,
      ],
      [
        `gem`,
        `gem diamond jewel`,
        `  ______
 /\\    /\\
/__\\__/__\\
\\  /  \\  /
 \\/    \\/`,
      ],
      [
        `ring`,
        `ring wedding jewel`,
        `   <>
  .--.
 /    \\
 \\    /
  '--'`,
      ],
      [
        `palm tree`,
        `palm tree beach summer`,
        `  __ _.--.
 /  '  _  \\
     /' '\\
     |
     |
  ~~~|~~~`,
      ],
      [
        `mushroom`,
        `mushroom nature forest`,
        `  .-"""-.
 / o  o  \\
'-.______.'
    | |
    |_|`,
      ],
      [
        `leaf`,
        `leaf nature plant`,
        `    __
   /  \\
  / /\\ \\
  \\ \\/ /
   \\/\\/
    \\`,
      ],
      [
        `snowflake`,
        `snow winter cold`,
        `  \\  |  /
 --  *  --
  /  |  \\`,
      ],
      [
        `fire`,
        `fire flame hot`,
        `    (
   ) )
  ( ( (
 ) ) ) )
(_______)`,
      ],
      [
        `rainbow`,
        `rainbow sky colour`,
        `   .-------.
  / .-----. \\
 / / .---. \\ \\
| | |     | | |`,
      ],
      [
        `peace`,
        `peace sign hippie`,
        `  .---.
 / /|\\ \\
| / | \\ |
 \\  |  /
  '---'`,
      ],
      [
        `yin yang`,
        `yin yang balance`,
        `  .---.
 /  o  \\
|  /    |
 \\ . | /
  '---'`,
      ],
      [
        `ghost`,
        `ghost halloween spooky`,
        `  .-.
 (o o)
 | O |
 |   |
 '~~~'`,
      ],
      [
        `robot`,
        `robot computer future`,
        `  [o_o]
 /|___|\\
  |   |
  d   b`,
      ],
      [
        `alien`,
        `alien space ufo`,
        `  .-""-.
 / o  o \\
 \\  --  /
  '-..-'`,
      ],
      [
        `ufo`,
        `ufo space alien`,
        `     _.---._
  .-'  ooo  '-.
 '-.__________.-'
     /  |  \\`,
      ],
      [
        `satellite`,
        `satellite space signal`,
        ` [==]-(o)-[==]
       |
      ))`,
      ],
      [
        `globe`,
        `globe world earth`,
        `   .-""-.
  / .--. \\
 | (    ) |
  \\ '--' /
   '-..-'`,
      ],
      [
        `wifi`,
        `wifi internet signal`,
        ` .--------.
'  .----.  '
  '  ..  '
     ()`,
      ],
      [
        `cursor`,
        `cursor mouse computer pointer`,
        `|\\
| \\
|  \\
| |\\\\
|/  \\\\`,
      ],
      [
        `folder`,
        `folder file computer`,
        ` ____
|    \\______
|           |
|           |
|___________|`,
      ],
      [
        `battery`,
        `battery energy low`,
        ` ___________
|           |_
| ||||      | |
|___________|`,
      ],
      [
        `chat`,
        `chat message talk`,
        ` .--------.
| hi.      |
 '----.  .-'
       \\|`,
      ],
      [
        `heart outline`,
        `heart love`,
        `  .-.  .-.
 /   \\/   \\
 \\        /
  '.    .'
    '..'`,
      ],
      [
        `broken heart`,
        `heart broken sad love`,
        `  .-.  .-.
 /   \\/   \\
 \\    /   /
  '. \\  .'
    '.\\'`,
      ],
      [
        `kiss`,
        `kiss lips love`,
        `  .-""-.
 ( ~~~~ )
  '-..-'`,
      ],
      [
        `crown small`,
        `crown king queen`,
        ` \\^/\\^/\\^/
  |_____|`,
      ],
      [
        `trophy`,
        `trophy winner prize`,
        ` ___________
'._==_==_=_.'
.-\\:      /-.
| (|:.     |) |
'-|:.     |-'
  \\::.    /
   '::. .'
     ) (
   _.' '._`,
      ],
      [
        `medal`,
        `medal winner prize`,
        ` \\   /
  \\ /
  .-.
 ( 1 )
  '-'`,
      ],
      [
        `flag`,
        `flag country`,
        `|~~~~~~~|
|~~~~~~~|
|
|`,
      ],
      [
        `map pin`,
        `pin map location place`,
        `  .-.
 ( o )
  \\ /
   v`,
      ],
      [
        `hand wave`,
        `hand hello wave`,
        `   _ _ _
  | | | |_
  | | | | |
  |       |
   \\     /`,
      ],
      [
        `thumbs up`,
        `thumbs up like ok`,
        `     _
    ( |
  ___\\ \\
 (____)  \`|
(____)    |
 (____).__|
  (___)__.|`,
      ],
      [`lenny`, `face emoticon kaomoji`, `( ͡° ͜ʖ ͡°)`],
      [`happy`, `face emoticon kaomoji happy`, `(◕‿◕)`],
      [`sad`, `face emoticon kaomoji sad`, `(╥_╥)`],
      [`love`, `face emoticon kaomoji love`, `(♥‿♥)`],
      [`bear wave`, `bear emoticon kaomoji hello`, `ʕ•ᴥ•ʔノ`],
      [`sparkle eyes`, `face emoticon kaomoji excited`, `(✧ω✧)`],
      [`dance`, `dance emoticon kaomoji party`, `♪┏(・o･)┛♪┗ ( ･o･) ┓♪`],
      [`cat face`, `cat face emoticon kaomoji`, `(=^･ω･^=)`],
      [`fight`, `fight emoticon kaomoji angry`, `(ง'̀-'́)ง`],
      [`sleepy`, `sleep emoticon kaomoji tired`, `(－_－) zzZ`],
      [
        `lightbulb`,
        `idea light bulb`,
        `   .-.
  (   )
   | |
   |=|
   '-'`,
      ],
      [
        `magnifier`,
        `search magnifier find`,
        `  .--.
 /    \\
 \\    /
  '--'\\
       \\\\`,
      ],
      [
        `pencil`,
        `pencil write draw`,
        ` ____________________
|____________________|>`,
      ],
      [
        `scissors`,
        `scissors cut`,
        ` _
(_)\\
    \\/
    /\\
 _ /
(_)`,
      ],
      [
        `paperclip`,
        `paperclip office`,
        ` .--.
| .. |
| || |
| || |
| '' |
 '--'`,
      ],
      [
        `stamp`,
        `stamp post letter`,
        `.-.-.-.-.-.
|         |
|  lorem  |
|         |
'-'-'-'-'-'`,
      ],
      [
        `ticket stub`,
        `ticket cinema event`,
        ` _________________
|  ADMIT ONE   ||  |
|  ____________||  |
|_____________ ||__|`,
      ],
      [
        `cd`,
        `cd disc music record`,
        `  .-"""-.
 /  .-.  \\
|  ( o )  |
 \\  '-'  /
  '-...-'`,
      ],
      [
        `vinyl`,
        `vinyl record music`,
        `   _______
  /  ___  \\  /
 |  / o \\  |/
 |  \\___/  |
  \\_______/`,
      ],
      [
        `microphone`,
        `microphone sing music`,
        `  .--.
 (::::)
  '--'
   ||
   ||
  _||_`,
      ],
      [
        `guitar`,
        `guitar music instrument`,
        `      __
  ___/  \\
 ( |||   |========|-
  '--\\__/`,
      ],
      [
        `car`,
        `car drive road`,
        `   ______
 _/  |  \\\\___
|  _     _  _|
 '(_)---(_)-'`,
      ],
      [
        `bicycle`,
        `bicycle bike ride`,
        `    __o
  _ \\<_
 (_)/(_)`,
      ],
      [
        `train`,
        `train travel`,
        `  ____
 |    |___
 |____|___|
  o  o  o`,
      ],
      [
        `plane`,
        `plane travel flight`,
        `       __|__
--o--o--(_)--o--o--`,
      ],
      [
        `city`,
        `city building skyline`,
        `    _    |~|
   | |   | |  ___
 __| |___| |_|   |
|  . . . . . . . |`,
      ],
      [
        `castle`,
        `castle king fairy tale`,
        ` |>          |>
 |  _  _  _  |
 [_] [_] [_] |
 |  .----.   |
 |  |    |   |`,
      ],
      [
        `tent`,
        `tent camping nature`,
        `     /\\
    /  \\
   / /\\ \\
  /_/  \\_\\`,
      ],
      [
        `wave big`,
        `wave sea surf`,
        `       _.====.._
     ,:._       ~-_
         \`\\        ~-_
           |          \`.
         ,/             ~-_
-..__..-''                 ~~--..__...`,
      ],
      [
        `sun big`,
        `sun summer weather`,
        `      \\   |   /
    .  .-""-.  .
  --  /      \\  --
  --  \\      /  --
    '  '-..-'  '
      /   |   \\`,
      ],
      [
        `stars sky`,
        `stars night sky`,
        ` *    .  *       .
    .      *  .
 .     *        *`,
      ],
      [
        `fireworks`,
        `fireworks party celebration`,
        `   .  ' .
 ' \\  |  / '
 -- *  * --
 . /  |  \\ .
   '  .  '`,
      ],
      [`confetti`, `confetti party celebration`, " ' , . ` ' , . `\n . ` * , ' . ` *\n ` ' . * , ' . `"],
      [
        `sparkles`,
        `sparkles shine magic`,
        `   .    *
 *   ✦     .
   .    ✧  *`,
      ],
      [
        `signature line`,
        `signature sign form`,
        `x__________________________
   signature`,
      ],
      [`fold here`, `fold cut coupon paper`, `- - - - - - - fold here - - - - - - -`],
      [
        `table`,
        `table grid data`,
        `+--------+--------+--------+
|        |        |        |
+--------+--------+--------+
|        |        |        |
+--------+--------+--------+`,
      ],
      [
        `checkbox list`,
        `checkbox list todo`,
        `[x] done
[ ] to do
[ ] later`,
      ],
      [`progress`, `progress loading bar`, `[██████████░░░░░░░░░░] 50%`],
      [
        `arrow up`,
        `arrow up direction`,
        `   /\\
  /  \\
 /_  _\\
   ||
   ||`,
      ],
      [
        `arrow down`,
        `arrow down direction`,
        `   ||
   ||
 _ || _
 \\    /
  \\  /
   \\/`,
      ],
      [
        `arrow curved`,
        `arrow curve direction`,
        `  .--.
 /    \\
|      v`,
      ],
      [
        `infinity`,
        `infinity loop forever`,
        `  .-.   .-.
 /   \\ /   \\
 \\   / \\   /
  '-'   '-'`,
      ],
      [
        `chess`,
        `chess pawn game`,
        `  _
 ( )
 / \\
(___)`,
      ],
      [
        `dice`,
        `dice game luck`,
        ` _______
| o   o |
|   o   |
| o   o |
'-------'`,
      ],
      [
        `cards`,
        `cards game poker`,
        ` _____  _____
|A    ||K    |
|  ♠  ||  ♥  |
|    A||    K|
'-----''-----'`,
      ],
      [
        `8 ball`,
        `ball pool game`,
        `  .-"-.
 / .-. \\
|  (8)  |
 \\ '-' /
  '-.-'`,
      ],
    ].map(([e, t, n], r) => ({ id: `a` + r, name: e, tags: t, text: n })),
  };
function Tt(e, t, n = []) {
  let r = (wt[e] || []).concat(n),
    i = String(t || ``)
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
  return i.length
    ? r.filter((e) => {
        let t = (e.name + ` ` + (e.tags || ``)).toLowerCase();
        return i.every((e) => t.includes(e));
      })
    : r;
}
var Et = (e, t = ``) =>
    `<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"` +
    t +
    `>` +
    e +
    `</svg>`,
  Dt = {
    move: Et(`<path d="M10 2v16M2 10h16M10 2l-2.5 2.5M10 2l2.5 2.5M10 18l-2.5-2.5M10 18l2.5-2.5M2 10l2.5-2.5M2 10l2.5 2.5M18 10l-2.5-2.5M18 10l-2.5 2.5"/>`),
    select: Et(`<path d="M3 3h3M8 3h4M14 3h3v3M17 8v4M17 14v3h-3M12 17H8M6 17H3v-3M3 12V8M3 6V3"/>`),
    pencil: Et(`<path d="M4 16l1-4L13.5 3.5l3 3L8 15z"/><path d="M11.5 5.5l3 3"/>`),
    spray: Et(`<rect x="5" y="8" width="7" height="10"/><path d="M7 8V5h3v3M10 5h2"/><path d="M15 3h.5M17 5h.5M15 7h.5M17.5 2h.5" stroke-width="1.8"/>`),
    eraser: Et(`<path d="M7 17l-4-4 8-8 6 6-6 6z"/><path d="M7 9l6 6M10 17h8"/>`),
    line: Et(`<path d="M4 16L16 4"/>`),
    rect: Et(`<rect x="3.5" y="5.5" width="13" height="9"/>`),
    ellipse: Et(`<ellipse cx="10" cy="10" rx="7" ry="5"/>`),
    fill: Et(`<path d="M4 9l6-6 6 6-6 6z"/><path d="M4 9h12"/><path d="M17 12c0 0 1.5 2 1.5 3a1.5 1.5 0 0 1-3 0c0-1 1.5-3 1.5-3z"/>`),
    pick: Et(`<path d="M12.5 4.5l3 3M11 6l3 3-7.5 7.5H3.5v-3z"/><path d="M13 3.5a1.8 1.8 0 0 1 3.5 3.5"/>`),
    box: Et(`<rect x="3" y="4" width="11" height="9"/><path d="M14 7h3v10H6v-4" stroke-width="2.2"/>`),
    text: Et(`<path d="M4 4h12M10 4v13M7 17h6"/>`),
    swap: Et(`<path d="M5 7h11l-3-3M15 13H4l3 3"/>`),
  },
  Ot = (e) => Math.max(2, Math.round(e / 2) * 2);
async function kt(e, t, n) {
  if (!(`VideoEncoder` in window)) return null;
  let r = Math.round(e * t * n * 0.15);
  for (let i of [`avc1.640034`, `avc1.640028`, `avc1.4d0034`, `avc1.4d0028`, `avc1.42e034`, `avc1.42e028`, `avc1.42e01f`])
    try {
      if ((await VideoEncoder.isConfigSupported({ codec: i, width: e, height: t, bitrate: r, framerate: n })).supported) return { codec: i, bitrate: r };
    } catch {}
  return null;
}
async function At({ W: e, H: t, fps: n = 25, seconds: r, draw: i, onProgress: a = () => {}, stop: o = () => !1 }) {
  ((e = Ot(e)), (t = Ot(t)));
  let s = Math.max(1, Math.ceil(r * n)),
    c = document.createElement(`canvas`);
  ((c.width = e), (c.height = t));
  let l = c.getContext(`2d`, { willReadFrequently: !0 }),
    u = await kt(e, t, n);
  if (u) {
    let r = null,
      d = new h({ target: new g(), video: { codec: `avc`, width: e, height: t, frameRate: n }, fastStart: `in-memory`, firstTimestampBehavior: `offset` }),
      f = new VideoEncoder({ output: (e, t) => d.addVideoChunk(e, t), error: (e) => (r = e) });
    f.configure({ codec: u.codec, width: e, height: t, bitrate: u.bitrate, framerate: n });
    for (let e = 0; e < s; e++) {
      if (o()) {
        try {
          f.close();
        } catch {}
        throw Error(`stopped`);
      }
      if (r) throw r;
      await i(l, e, e / n);
      let t = new VideoFrame(c, { timestamp: Math.round((e * 1e6) / n), duration: Math.round(1e6 / n) });
      for (f.encode(t, { keyFrame: e % (n * 2) == 0 }), t.close(); f.encodeQueueSize > 6;) await new Promise((e) => setTimeout(e, 4));
      e % 5 == 0 && a(e / s);
    }
    if ((await f.flush(), r)) throw r;
    return (d.finalize(), { blob: new Blob([d.target.buffer], { type: `video/mp4` }), ext: `mp4` });
  }
  let d = [`video/mp4;codecs=avc1.42E01E`, `video/mp4;codecs=avc1`, `video/webm;codecs=vp9`, `video/webm`].find(
    (e) => window.MediaRecorder && MediaRecorder.isTypeSupported(e),
  );
  if (!d) throw Error(`this browser cannot make video; try chrome or safari`);
  let f = new MediaRecorder(c.captureStream(n), { mimeType: d, videoBitsPerSecond: 8e6 }),
    p = [
  ];
  f.ondataavailable = (e) => {
    e.data.size && p.push(e.data);
  };
  let m = new Promise((e) => (f.onstop = e));
  f.start(500);
  let _ = performance.now();
  if (
    (await new Promise((e) => {
      let t = async () => {
        let s = (performance.now() - _) / 1e3;
        if (s >= r || o()) return e();
        (await i(l, Math.floor(s * n), s), a(s / r), requestAnimationFrame(t));
      };
      t();
    }),
    f.stop(),
    await m,
    o())
  )
    throw Error(`stopped`);
  return { blob: new Blob(p, { type: d.split(`;`)[0] }), ext: d.includes(`mp4`) ? `mp4` : `webm` };
}
var jt = (e) =>
    `#` +
    e
      .map((e) =>
        Math.round(e * 255)
          .toString(16)
          .padStart(2, `0`),
      )
      .join(``),
  Mt = {
    giallo: { base: [1, 0.804, 0.055], hi: [1, 0.906, 0.478], lo: [0.784, 0.451, 0.043], sc: [1, 0.545, 0.055] },
    carta: { base: [0.941, 0.933, 0.906], hi: [0.984, 0.98, 0.965], lo: [0.761, 0.706, 0.604], sc: [0.91, 0.78, 0.608] },
    osso: { base: [0.902, 0.863, 0.808], hi: [0.961, 0.937, 0.902], lo: [0.702, 0.596, 0.459], sc: [0.878, 0.659, 0.471] },
    sabbia: { base: [0.831, 0.745, 0.6], hi: [0.922, 0.863, 0.753], lo: [0.612, 0.451, 0.267], sc: [0.851, 0.604, 0.306] },
    taupe: { base: [0.839, 0.702, 0.639], hi: [0.941, 0.878, 0.831], lo: [0.612, 0.427, 0.373], sc: [0.902, 0.51, 0.408] },
    moonrock: { base: [0.604, 0.573, 0.529], hi: [0.753, 0.722, 0.675], lo: [0.42, 0.353, 0.282], sc: [0.659, 0.506, 0.361] },
    ardesia: { base: [0.494, 0.506, 0.518], hi: [0.659, 0.671, 0.682], lo: [0.29, 0.278, 0.247], sc: [0.494, 0.416, 0.345] },
    cuoio: { base: [0.69, 0.478, 0.275], hi: [0.835, 0.659, 0.463], lo: [0.416, 0.235, 0.09], sc: [0.769, 0.4, 0.11] },
    cacao: { base: [0.431, 0.306, 0.235], hi: [0.612, 0.451, 0.349], lo: [0.227, 0.129, 0.086], sc: [0.647, 0.322, 0.165] },
    militare: { base: [0.416, 0.42, 0.314], hi: [0.573, 0.576, 0.478], lo: [0.259, 0.227, 0.133], sc: [0.541, 0.431, 0.18] },
    acido: { base: [0.718, 0.776, 0.235], hi: [0.851, 0.886, 0.471], lo: [0.431, 0.396, 0.086], sc: [0.761, 0.604, 0.102] },
    lilla: { base: [0.647, 0.58, 0.706], hi: [0.784, 0.737, 0.824], lo: [0.42, 0.29, 0.369], sc: [0.69, 0.369, 0.525] },
    rosso: { base: [0.831, 0.196, 0.114], hi: [0.941, 0.451, 0.318], lo: [0.475, 0.078, 0.086], sc: [0.949, 0.22, 0.098] },
    oxblood: { base: [0.369, 0.125, 0.141], hi: [0.561, 0.267, 0.251], lo: [0.18, 0.051, 0.063], sc: [0.62, 0.141, 0.094] },
    blu: { base: [0.176, 0.275, 0.659], hi: [0.4, 0.486, 0.808], lo: [0.176, 0.114, 0.322], sc: [0.478, 0.247, 0.659] },
    nero: { base: [0.106, 0.106, 0.11], hi: [0.29, 0.29, 0.31], lo: [0.043, 0.031, 0.027], sc: [0.196, 0.129, 0.11] },
  },
  Nt = (e) => (e[0] * 0.3 + e[1] * 0.59 + e[2] * 0.11 > 0.5 ? `#161513` : `#f3f1ec`),
  Pt = [
    { key: `bwb`, name: `black, white and blue`, colors: [`#000000`, `#ffffff`, `#1a2bff`], bg: `#ffffff`, ink: `#000000`, strict: !0 },
    { key: `print`, name: `print`, colors: [`#161513`, `#5c5a55`, `#ffffff`, `#e9e6df`, `#1a2bff`], bg: `#ffffff`, ink: `#161513` },
    { key: `grey`, name: `grey`, colors: [`#14161a`, `#565b63`, `#43474e`, `#c6cad1`, `#eceef1`, `#1a2bff`, `#266bbb`], bg: `#eceef1`, ink: `#14161a` },
    { key: `dark-paper`, name: `dark paper`, colors: [`#dedcd6`, `#b3b0a7`, `#c9c6bd`, `#4d493e`, `#29251b`, `#1d1a12`], bg: `#1d1a12`, ink: `#dedcd6` },
    { key: `blue-paper`, name: `blue paper`, colors: [`#ecebe6`, `#c4c9ff`, `#dcdfff`, `#5562ff`, `#2636ff`, `#1a2bff`], bg: `#1a2bff`, ink: `#ecebe6` },
    { key: `pastel`, name: `pastels`, colors: [`#ffd6e7`, `#ffe4cc`, `#fff4c2`, `#e2f5d6`, `#d6ebff`, `#e3dcff`, `#ff6fae`, `#161513`], bg: `#ffd6e7`, ink: `#161513` },
    { key: `superstar`, name: `superstar (cream and pink)`, colors: [`#fbf3d0`, `#ff8cc6`, `#ff6fae`, `#e8f6ff`, `#ffffff`, `#111111`], bg: `#ffffff`, ink: `#111111` },
    { key: `internet`, name: `internet blue`, colors: [`#0b3bff`, `#ffd400`, `#e5160a`, `#ffffff`, `#111111`, `#8fd3ff`], bg: `#ffffff`, ink: `#111111` },
    { key: `fs`, name: `function-system`, colors: [`#0a0a0a`, `#737373`, `#e6e6e6`, `#ffffff`, `#1a2bff`, `#e8eaff`], bg: `#ffffff`, ink: `#0a0a0a` },
    ...Object.entries(Mt).map(([e, t]) => ({
      key: `emboss-` + e,
      name: `emboss ` + e,
      colors: [jt(t.base), jt(t.hi), jt(t.lo), jt(t.sc), Nt(t.base)],
      bg: jt(t.base),
      ink: Nt(t.base),
      emboss: e,
    })),
  ],
  Ft =
    `lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum`.split(
      ` `,
    );
function It(e, t = 1) {
  let n = t * 7,
    r = (e) => {
      for (let t = 0; t < Ft.length; t++) {
        let r = Ft[(n + t) % Ft.length];
        if (Math.abs(r.length - e) <= 1 || (e > 11 && r.length >= 10)) return ((n += t + 1), r);
      }
      return (n++, Ft[n % Ft.length]);
    },
    i = (e) =>
      e
        .split(/(\s+|[\/.:-]+)/)
        .map((e) =>
          /^(\s+|[\/.:-]+)$/.test(e) || !e || !/[a-z]/i.test(e) || /\d/.test(e)
            ? e
            : (() => {
                let t = e.match(/^[^a-z]*/i)[0],
                  n = e.match(/[^a-z]*$/i)[0],
                  i = e.slice(t.length, e.length - n.length),
                  a = r(i.length);
                return (i === i.toUpperCase() && i.length > 1 ? (a = a.toUpperCase()) : /^[A-Z]/.test(i) && (a = a.charAt(0).toUpperCase() + a.slice(1)), t + a + n);
              })(),
        )
        .join(``);
  return String(e)
    .split(
      `
`,
    )
    .map((e) =>
      e
        .split(/(==|\{[a-z]+\})/i)
        .map((e) => (e === `==` || /^\{[a-z]+\}$/i.test(e) ? e : i(e)))
        .join(``),
    ).join(`
`);
}
var Lt = new Set(Ft);
function Rt(e) {
  let t = String(e || ``)
    .toLowerCase()
    .match(/[a-z]+/g);
  return !!t && t.join(``).length >= 4 && t.every((e) => Lt.has(e));
}
var zt = `Satoshi`,
  Bt = `General Sans`,
  Vt = `Courier Prime`,
  Ht = `Libre Caslon Text`,
  Ut = [
    [`opening`, `opening: title, framed image, label`],
    [`project`, `project: name band, big name, credits`],
    [`quote`, `quote page: caps quote and image`],
    [`pullquote`, `pull quote, quiet`],
    [`standfirst`, `title and standfirst`],
    [`announcement`, `announcement, pitch lines and boxes`],
    [`gallery-2`, `gallery, two figures`],
    [`gallery-3`, `gallery, three figures`],
    [`gallery-4`, `gallery, four figures`],
    [`cover`, `cover: full image and title`],
    [`index`, `index cells`],
    [`emboss`, `word for the emboss`],
    [`e-tiles`, `event poster: letters in tiles`],
    [`e-nolist`, `event poster: a list of NO`],
    [`e-typewriter`, `event poster: typewriter screening`],
    [`e-boxes`, `event poster: typewriter in boxes`],
    [`e-stack`, `event poster: stacked caps column`],
    [`e-headline`, `event poster: big serif title and credits`],
    [`e-marquee`, `event poster: theatre bill`],
    [`h-article`, `review: article opening`],
    [`h-caption`, `review: picture with a loud caption`],
    [`h-stacked`, `review: stacked serif title on a picture`],
    [`h-pixel`, `review: pixel event night`],
    [`h-lineup`, `review: line-up on a dark picture`],
    [`h-masthead`, `review: masthead, quote and contact box`],
    [`h-paper`, `review: quote on pink paper`],
    [`s-title`, `forum: literary title on cream`],
    [`s-post`, `forum: a post with handle and date`],
    [`s-gradient`, `forum: big words on a gradient`],
    [`s-ad`, `forum: wanted ad on a warm gradient`],
    [`s-persona`, `forum: persona, text and picture on sage`],
    [`s-flyer`, `forum: red reading flyer`],
    [`s-email`, `forum: an email`],
    [`g-work`, `gallery: one work, title and frame`],
    [`g-wall`, `gallery: picture on the wall with a label`],
    [`g-caption`, `gallery: picture and full caption`],
    [`g-diptych`, `gallery: two works side by side`],
    [`g-bleed`, `posting: one picture, edge to edge`],
    [`g-border`, `posting: one picture with a white border`],
    [`g-game`, `web 1.0: game page, picture and text box`],
    [`g-blog`, `web 1.0: blue link title and a row of pictures`],
    [`w-biuro`, `catalogue site: an item with view and inquire`],
    [`w-biuro2`, `catalogue site: welcome and services list`],
    [`w-gallo`, `mustard home page: hearts menu`],
    [`w-gallo2`, `mustard home page: merchandise for sale`],
    [`w-cl`, `classifieds: list of postings`],
    [`w-cl2`, `classifieds: one posting`],
    [`w-chan`, `imageboard: thread with picture`],
    [`w-chan2`, `imageboard: replies and greentext`],
    [`f-full`, `picture: full page`],
    [`f-fulltext`, `picture: full page with text on it`],
    [`f-collage`, `picture: full page, more pictures and a white text on top`],
    [`f-half`, `picture: half page and text below`],
    [`f-band`, `picture: a band across a white page`],
    [`f-cinema`, `picture: a band across a black page, as a film still`],
    [`f-screening`, `picture: top two thirds and a screening in coloured text`],
    [`f-detail`, `picture: a detail and its caption`],
    [`m-headline`, `magazine: yellow question on a dark picture`],
    [`m-goingout`, `magazine: bold title, picture, credits`],
    [`m-statement`, `magazine: one sentence in heavy type`],
    [`m-quote`, `magazine: serif quote and a small caption`],
    [`m-cover`, `magazine: review cover, serif over a picture`],
    [`m-highlight`, `magazine: quote with red highlights and a book`],
    [`m-context`, `magazine: highlighted titles over a printed page`],
    [`c-sceneggiature`, `cover: one line on top, square picture, mark in the corner`],
    [`c-griglia`, `cover: title in capitals, the same picture repeated in a grid`],
    [`c-filetto`, `cover: serif in a thin frame, no picture`],
    [`c-biblioteca`, `cover: bodoni, series with a rule, big mark`],
    [`c-struzzi`, `cover: mark and boxed series, empty framed square`],
    [`c-documents`, `cover: serif, frame, small figure`],
    [`c-targhetta`, `cover: full picture, title and author on a two-colour band`],
    [`c-quaderno`, `cover: double frame, ruled series, framed figure`],
    [`c-verticale`, `cover: names on top, picture underneath`],
    [`c-polaroid`, `cover: print with a white border, title below`],
    [`c-lapide`, `cover: condensed red on black, picture between`],
    [`c-vuoto`, `cover: two hollow words, picture band between`],
    [`c-inchiostro`, `cover: red serif title, painting, white author`],
    [`c-sussurro`, `cover: full picture, tiny title in the middle`],
    [`c-fluo`, `cover: full picture, fluorescent title`],
    [`c-didascalia`, `cover: full picture, small block of white text`],
    [`c-finestra`, `cover: bright ground, inset picture, small title`],
    [`c-profumo`, `cover: full picture, big title at the bottom`],
    [`c-condensato`, `cover: condensed text only`],
    [`c-angolo`, `cover: full picture, tiny title in the corner`],
    [`c-fuoristrada`, `cover: full picture, huge title with hard shadow`],
    [`c-almanacco`, `cover: columns on top, huge title`],
    [`c-insegna`, `cover: bright ground, outlined italic title`],
    [`c-respiro`, `cover: full picture, one line in the middle`],
    [`k-cover`, `x–屏: cover, serif capitals, figure, four credits`],
    [`k-text`, `x–屏: numbered text in columns, two figures`],
    [`k-bleed`, `x–屏: one picture edge to edge, small caption`],
    [`url`, `address over a photo: thin condensed letters, broken anywhere`],
    [`thin`, `thin title over a photo`],
    [`t-timeline`, `type: a timeline of red bars on black`],
    [`t-dotted`, `type: big serif lines joined by dots, stepped`],
    [`t-nav`, `type: three words across the top, a centred picture`],
    [`t-strip`, `type: a small serif line, pictures on a black band`],
    [`t-caption`, `type: a name running off the edges, numbered captions`],
    [`t-columns`, `type: three columns, lists between thin rules`],
    [`t-list`, `type: a small list in capitals, the page left empty`],
    [`t-data`, `type: figures in tight grotesk, a table with arrows`],
    [`t-grey`, `type: lists with arrows on grey`],
    [`t-red`, `type: white paragraphs on red, first words underlined`],
    [`t-blue`, `type: an archive in blue, two columns`],
    [`t-split`, `type: half picture, one line of small mono capitals`],
    [`t-stack`, `type: stacked condensed name, mono labels, barcode`],
    [`t-table`, `type: a table in mono on black`],
    [`t-html`, `type: a plain page of blue links`],
    [`t-press`, `type: press release, picture and serif columns`],
    [`t-centre`, `type: a centred list and a signature`],
    [`t-ticker`, `type: green capitals, a row of facts, a ticker`],
    [`k-figures`, `x–屏: text on the left, two pictures`],
    [`k-grid`, `x–屏: three columns of text, six pictures`],
    [`k-stills`, `x–屏: text and two strips of stills`],
    [`k-table`, `x–屏: a table, a checklist and a picture`],
    [`k-end`, `x–屏: closing page, figure and mark`],
  ],
  Wt = [`k-cover`, `k-text`, `k-bleed`, `k-figures`, `k-grid`, `k-stills`, `k-table`, `k-end`];
`lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum`.split(
  ` `,
);
function Gt() {
  let e = new Date();
  return (
    e.getDate() +
    ` ` +
    [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`][e.getMonth()] +
    ` ` +
    e.getFullYear()
  );
}
function Kt(e, t, n, r) {
  return Qt(qt(e, t, n, r), r);
}
function qt(e, t, n, r) {
  let i = Math.min(t, n) / 1080,
    a = t > n * 1.2,
    o = n > t * 1.5,
    s = r.ink,
    c = r.grey,
    l = [],
    u = (e, t) => l.push({ kind: `text`, text: e, font: Bt, size: 30 * i, weight: 400, italic: !1, color: s, align: `left`, lh: 1.2, letter: 0, upper: !1, w: 0, ...t }),
    d = (e, t, n, r, i = `image`, a = !0) => l.push({ kind: `image`, x: e, y: t, w: n, h: r, label: i, frame: a }),
    f = (e, t, n, r, a = {}) => l.push({ kind: `rule`, x1: e, y1: t, x2: n, y2: r, lw: 2 * i, color: s, ...a }),
    p = (e, t, n, r, a = {}) => l.push({ kind: `box`, x: e, y: t, w: n, h: r, lw: 2 * i, color: s, ...a }),
    m = (e, t, n, r, i = {}) => l.push({ kind: `fbox`, x: e, y: t, w: n, h: r, fill: s, stroke: s, sw: 0, ...i }),
    h = r.paper || `#ffffff`,
    g = `Courier Prime`,
    _ = `Archivo Narrow`,
    v = `Archivo Black`,
    y = `Libre Caslon Text`,
    b = `LOREM, VIA IPSUM 3, DOLOR`,
    x = `LOREM-IPSUM.ORG`,
    S = 64 * i,
    C = t - S * 2,
    w = (e) => (e.length <= 70 ? 58 : e.length <= 130 ? 50 : e.length <= 220 ? 42 : 36) * i;
  if (e === `opening`) {
    u(`THE TITLE OF THE PIECE`, { font: zt, weight: 500, size: 58 * i, upper: !0, align: `center`, w: C, x: S, y: S, letter: -1.16 * i, lh: 1 });
    let e = S + 120 * i,
      r = n - S - 190 * i;
    (d(S, e, C, r - e),
      u(`CHAPTER 1`, { font: zt, weight: 500, size: 58 * i, upper: !0, align: `center`, w: C, x: S, y: r + 34 * i, letter: -1.16 * i, lh: 1 }),
      u(`lorem, issue one, october 2026`, { size: 22 * i, color: c, x: S, y: n - S - 26 * i }),
      u(`lorem ipsum`, { font: Vt, size: 22 * i, color: c, x: t - S - 140 * i, y: n - S - 26 * i, w: 140 * i, align: `right` }));
  } else if (e === `project`) {
    for (let e = 0; e < 6; e++)
      u(Array(14).fill(`project`).join(` `), { font: Vt, size: 26 * i, lh: 0.62, letter: -1.56 * i, x: S - e * 12 * i, y: S + e * 16 * i, color: s });
    let e = Math.min(300 * i, (t - S * 2) / 4.34);
    (u(`PROJECT`, { font: zt, weight: 500, size: e, upper: !0, x: S, y: S + 130 * i, letter: -0.035 * e, lh: 0.8 }),
      u(`A TAGLINE IN CAPS, ONE LINE`, { font: Vt, size: 24 * i, upper: !0, x: S, y: S + 150 * i + e, w: C }),
      u(`with names of the people who made it`, { font: Vt, size: 36 * i, x: S, y: S + 190 * i + e, w: C, lh: 1.1 }));
    let r = S + 290 * i + e,
      a = Math.max(160 * i, n - r - S - 220 * i);
    (d(S + C * 0.1, r, C * 0.8, a),
      u(`LOREM, ISSUE 1, PROJECT 3 .... IPSUM DOLOR`, { font: Vt, size: 22 * i, upper: !0, x: S, y: n - S - 120 * i, w: C }),
      u(`OCTOBER 2026, FIRST VERSION`, { font: zt, weight: 500, size: 64 * i, upper: !0, x: S, y: n - S - 76 * i, w: C, letter: -1.28 * i, lh: 1 }));
  } else if (e === `quote`) {
    let e = `THE SENTENCE THAT CARRIES THE PIECE, SET IN CAPS AND CENTRED`,
      t = w(e);
    u(e, { font: zt, weight: 500, size: t, upper: !0, align: `center`, w: C, x: S, y: S + 20 * i, letter: 0.06 * t, lh: 1.08 });
    let r = S + 320 * i,
      a = n - r - S - 230 * i;
    (d(S + C * 0.08, r, C * 0.84, Math.max(a, 200 * i), `image`, !1),
      u(
        `NAME OF THE SPEAKER
FROM THE PIECE, OCTOBER 2026`,
        { font: zt, weight: 500, size: 30 * i, upper: !0, align: `center`, w: C, x: S, y: n - S - 120 * i, letter: 2.4 * i, lh: 1.25 },
      ));
  } else if (e === `pullquote`) {
    let e = o ? n * 0.3 : a ? S * 1.5 : n * 0.18;
    (f(S, e - 40 * i, S + C, e - 40 * i, { lw: 2 * i }),
      u(`“A quiet quote from the piece, in the text face, a little larger than the running text, as it would sit on the page.”`, {
        size: (a ? 56 : 66) * i,
        lh: 1.24,
        w: a ? C * 0.7 : C,
        x: S,
        y: e,
      }),
      u(`from the piece, page 12`, { size: 26 * i, color: c, x: S, y: n - S - 60 * i }),
      u(`lorem`, { font: Vt, size: 26 * i, color: c, x: t - S - 200 * i, w: 200 * i, align: `right`, y: n - S - 60 * i }));
  } else if (e === `standfirst`) {
    (u(`SECTION, NUMBER`, { size: 26 * i, upper: !0, x: S, y: S, color: s }),
      f(S, S + 44 * i, S + C, S + 44 * i, { color: c, lw: 2 * i }),
      u(`14.10.2026`, { font: Vt, size: 26 * i, x: t - S - 260 * i, w: 260 * i, align: `right`, y: S }),
      u(`The headline of the piece, in two or three lines`, { size: (a ? 70 : 86) * i, lh: 1.04, letter: -0.86 * i, w: a ? C * 0.6 : C, x: S, y: S + 90 * i }));
    let e = S + (a ? 330 : 390) * i;
    (u(`The standfirst describes what happens in the piece, plainly, with the facts a reader can check, in a few lines under the title.`, {
      size: 36 * i,
      lh: 1.3,
      w: a ? C * 0.5 : C,
      x: S,
      y: e,
      color: s,
    }),
      a ? d(S + C * 0.64, S + 90 * i, C * 0.36, n - S * 2 - 90 * i) : d(S, e + 250 * i, C, Math.max(200 * i, n - e - 250 * i - S - 70 * i)),
      u(`by name surname`, { size: 26 * i, color: c, x: S, y: n - S - 34 * i }));
  } else if (e === `announcement`) {
    let e = [
        [`LOREM PRESENTS`, 46],
        [`THE TITLE OF THE EVENT`, 54],
        [`A LINE IN A BOX`, 42],
        [`with names, and more names`, 38],
        [`THURSDAY 23 OCTOBER, 19:00`, 42],
        [`VIA IPSUM DOLOR 3`, 38],
      ],
      t = e.length,
      r = (n - S * 2 - 120 * i) / t;
    (e.forEach(([e, t], n) => {
      let a = S + n * r + r * 0.3;
      (u(e, { font: Vt, size: t * i, upper: e === e.toUpperCase(), align: `center`, w: C, x: S, y: a, lh: 1.05 }),
        n === 1 && f(S + C * 0.2, a + t * i * 1.2, S + C * 0.8, a + t * i * 1.2, { lw: 2 * i }),
        n === 2 && p(S + C * 0.15, a - 14 * i, C * 0.7, t * i * 1.05 + 28 * i, { lw: 3 * i }),
        n === 3 &&
          (f(S, a + r * 0.62, S + C, a + r * 0.62, { lw: 3 * i }), f(S, a + r * 0.62 + 12 * i, S + C, a + r * 0.62 + 12 * i, { lw: 2 * i, dash: [12 * i, 8 * i] })));
    }),
      p(S, n - S - 104 * i, C, 50 * i, { lw: 3 * i }),
      p(S, n - S - 54 * i, C, 50 * i, { lw: 3 * i }),
      u(`FREE ENTRY, NO BOOKING`, { font: Vt, size: 28 * i, upper: !0, align: `center`, w: C, x: S, y: n - S - 94 * i }),
      u(`LOREM IPSUM .... LOREM-IPSUM.ORG`, { font: Vt, size: 28 * i, upper: !0, align: `center`, w: C, x: S, y: n - S - 44 * i }));
  } else if (e.startsWith(`gallery`)) {
    let t = +e.split(`-`)[1],
      r = t === 2 ? (a ? 2 : 1) : t === 3 ? (a ? 3 : 1) : 2,
      o = Math.ceil(t / r),
      s = 40 * i,
      l = S,
      f = 44 * i,
      m = (C - s * (r - 1)) / r,
      h = (n - S * 2 - (o - 1) * s) / o - f;
    for (let e = 0; e < t; e++) {
      let t = S + (e % r) * (m + s),
        n = l + Math.floor(e / r) * (h + f + s);
      (p(t, n, m, h, { lw: 2 * i }),
        d(t + 14 * i, n + 50 * i, m - 28 * i, h - 64 * i, `image`, !1),
        p(t, n, 120 * i, 40 * i, { lw: 2 * i }),
        u(`FIG. ` + (e + 1) + String.fromCharCode(97 + e), { keep: !0, font: Vt, size: 20 * i, x: t + 12 * i, y: n + 9 * i }),
        u(`page ` + (e + 1) + `, title of the work`, { size: 22 * i, color: c, x: t, y: n + h + 10 * i }));
    }
  } else if (e === `url`) {
    d(0, 0, t, n, `photo`, !1);
    let e = Math.round(Math.min(t, n) * (o ? 0.15 : 0.165));
    u(`https://lorem-ipsum.org/firstnamelastname-thetitleofthepiece-theinterview-threepoems-personallife`, {
      font: `Roboto Condensed`,
      weight: 300,
      size: e,
      lh: 0.96,
      color: `#ffffff`,
      x: -0.045 * t,
      y: -0.035 * e,
      w: t * 1.09,
      extra: { breakAll: !0, clipPage: !0, opacity: 0.88, stretchX: 90 },
    });
  } else if (e === `thin`)
    (d(0, 0, t, n, `photo`, !1),
      u(`the title of the piece`, {
        font: `Helvetica Neue`,
        weight: 300,
        size: 96 * i,
        lh: 1.02,
        color: `#ffffff`,
        x: S,
        y: S,
        w: t - S * 2,
        letter: -0.96 * i,
        extra: { opacity: 0.95 },
      }),
      u(`a name, a place, a date`, {
        font: `Helvetica Neue`,
        weight: 300,
        size: 30 * i,
        lh: 1.2,
        color: `#ffffff`,
        x: S,
        y: n - S - 36 * i,
        w: t - S * 2,
        extra: { opacity: 0.95 },
      }));
  else if (e === `cover`)
    (d(0, 0, t, n, `full image (dithered works best)`, !1),
      u(`TITLE`, { font: zt, weight: 500, size: 150 * i, upper: !0, x: S, y: S, letter: -4.5 * i, lh: 0.85, color: r.paper || `#ffffff` }),
      u(`LOREM`, { font: zt, weight: 500, size: 44 * i, upper: !0, x: S, y: n - S - 46 * i, letter: 3.52 * i, color: r.paper || `#ffffff` }));
  else if (e === `index`) {
    let e = o ? 6 : a ? 3 : 4,
      t = (n - S * 2) / e;
    for (let n = 0; n < e; n++) {
      let e = S + n * t;
      (f(S, e, S + C, e, { lw: 2 * i }),
        u([`feature`, `review`, `fiction`, `digest`, `insert`, `feature`][n % 6], { size: 26 * i, x: S, y: e + 18 * i }),
        u(`14.10.26`, { font: Vt, size: 24 * i, x: S, y: e + 56 * i, color: c }),
        d(S + C * 0.22, e + 18 * i, C * 0.24, t - 36 * i, `image`, !1),
        u(`Title of the piece in the index`, { size: 40 * i, lh: 1.1, w: C * 0.48, x: S + C * 0.52, y: e + 16 * i }),
        u(`author name`, { size: 26 * i, color: c, x: S + C * 0.52, y: e + t - 52 * i }));
    }
    f(S, n - S, S + C, n - S, { lw: 2 * i });
  } else if (e === `e-tiles`) {
    let e = [
        [`LOREM`, `AN EVENING OF LIVE PSYCHOANALYSIS`],
        [`IPSUM`, `NAME SURNAME          NAME SURNAME`],
        [`DOLOR`, `WEDNESDAY  OCTOBER  7TH  7PM`],
        [`AMET`, b],
      ],
      t = Math.max(...e.map((e) => e[0].length)),
      r = 6 * i,
      a = Math.min((C - r * (t - 1)) / t, (n - S * 2 - 280 * i - 60 * i) / 4),
      o = Math.max(0, (n - S * 2 - 70 * i - e.length * (a + 70 * i)) / e.length),
      c = S + o / 2;
    e.forEach(([e, t], n) => {
      let l = e.length,
        d = l * a + (l - 1) * r,
        f = S + (C - d) / 2;
      ([...e].forEach((e, t) => {
        let o = (n + t) % 5 == 3,
          l = f + t * (a + r);
        (m(l, c, a, a, o ? { fill: h, stroke: s, sw: 4 * i } : {}),
          u(e, { font: v, size: a * 0.78, upper: !0, align: `center`, w: a, x: l, y: c + a * 0.05, color: o ? s : h, lh: 1 }));
      }),
        (c += a + 14 * i),
        u(t, { font: _, weight: 700, size: 24 * i, upper: !0, align: `center`, w: C, x: S, y: c, letter: 0.96 * i }),
        (c += 56 * i + o));
    });
    let l = 300 * i;
    (m(S + (C - l) / 2, n - S - 46 * i, l, 46 * i),
      u(x, { font: y, weight: 700, size: 30 * i, align: `center`, w: l, x: S + (C - l) / 2, y: n - S - 40 * i, color: h, lh: 1 }));
  } else if (e === `e-nolist`) {
    (u(`LIVE SUBMISSIONS`, { font: y, size: 34 * i, upper: !0, align: `center`, w: C * 0.5, x: S + C * 0.25, y: S, lh: 1 }),
      p(S + C * 0.25, S - 6 * i, C * 0.5, 46 * i, { lw: 2 * i }),
      u(`Loser`, { font: `UnifrakturMaguntia`, size: 230 * i, align: `center`, w: C, x: S, y: S + 50 * i, lh: 1 }),
      u(`VIII`, { keep: !0, font: y, size: 30 * i, align: `center`, w: 80 * i, x: S + C / 2 - 40 * i, y: S + 300 * i, lh: 1 }),
      p(S + C / 2 - 40 * i, S + 294 * i, 80 * i, 42 * i, { lw: 2 * i }));
    let e = [`REJECTIONS`, `IMAGES`, `MONEY`, `RIGHTS`, `PERMANENCE`],
      t = S + 370 * i,
      r = 82 * i;
    e.forEach((e, n) => {
      let a = t + n * r;
      (p(S, a, 150 * i, 64 * i, { lw: 3 * i }),
        u(`NO`, { font: y, size: 52 * i, align: `center`, w: 150 * i, x: S, y: a + 6 * i, lh: 1 }),
        u(e, { font: y, size: 62 * i, align: `right`, w: C - 170 * i, x: S + 170 * i, y: a + 2 * i, lh: 1 }));
    });
    let a = t + e.length * r + 8 * i;
    (p(S + C * 0.1, a, C * 0.8, 70 * i, { lw: 4 * i }),
      u(`BE NEGATIVE`, { font: y, size: 56 * i, align: `center`, w: C * 0.8, x: S + C * 0.1, y: a + 8 * i, lh: 1 }),
      f(S, n - S - 120 * i, S + C, n - S - 120 * i, { lw: 3 * i }),
      u(
        `THURSDAY, OCTOBER 23RD, 7PM
` + b,
        { font: y, size: 36 * i, align: `center`, w: C, x: S, y: n - S - 108 * i, lh: 1.1 },
      ),
      p(S + C * 0.3, n - S - 30 * i, C * 0.4, 40 * i, { lw: 3 * i }),
      u(x, { font: y, size: 30 * i, align: `center`, w: C * 0.4, x: S + C * 0.3, y: n - S - 25 * i, lh: 1 }));
  } else if (e === `e-typewriter`)
    (u(`INCEST MOVIE NIGHT`, { font: g, size: 48 * i, upper: !0, align: `center`, w: C, x: S, y: S, letter: 1.92 * i, lh: 1 }),
      f(S, S + 66 * i, S + C, S + 66 * i, { lw: 2 * i, dash: [10 * i, 8 * i] }),
      u(`LOREM I`, { font: v, size: 210 * i, upper: !0, align: `center`, w: C, x: S, y: S + 100 * i, lh: 1, letter: -4.2 * i }),
      u(`BY`, { font: v, size: 130 * i, upper: !0, align: `center`, w: C, x: S, y: S + 330 * i, lh: 1 }),
      u(
        `LEOS
CARAX`,
        { font: v, size: 170 * i, upper: !0, align: `center`, w: C, x: S, y: S + 480 * i, lh: 0.95 },
      ),
      f(S, n - S - 210 * i, S + C, n - S - 210 * i, { lw: 2 * i, dash: [10 * i, 8 * i] }),
      u(
        `TONITE! Doors open 7PM.
LOREM, Via Ipsum Dolor 3.
lorem-ipsum.org`,
        { font: g, size: 44 * i, align: `center`, w: C, x: S, y: n - S - 180 * i, lh: 1.15 },
      ));
  else if (e === `e-boxes`) {
    (u(
      `MOVIE NIGHT
A MONTHLY SCREENING.
VOL. 3`,
      { font: g, weight: 700, size: 52 * i, upper: !1, align: `center`, w: C, x: S, y: S, lh: 1.1 },
    ),
      p(S + C * 0.08, S + 210 * i, C * 0.84, 130 * i, { lw: 3 * i }),
      u(
        `FILM TO BE REVEALED
THE NIGHT OF`,
        { font: g, size: 50 * i, upper: !0, align: `center`, w: C * 0.84, x: S + C * 0.08, y: S + 224 * i, lh: 1.1 },
      ));
    let e = S + 380 * i;
    ([
      [
        `Created by`,
        `Name Surname &
Name Surname`,
      ],
      [
        `Hosted by`,
        `Name Surname &
Name Surname`,
      ],
    ].forEach(([t, n]) => {
      (u(t, { font: g, size: 40 * i, align: `center`, w: C, x: S, y: e, lh: 1.1 }),
        u(n, { font: g, size: 40 * i, align: `center`, w: C, x: S, y: e + 50 * i, lh: 1.15 }),
        (e += 170 * i),
        f(S, e - 14 * i, S + C, e - 14 * i, { lw: 2 * i }));
    }),
      p(S + C * 0.08, e + 10 * i, C * 0.84, 120 * i, { lw: 3 * i }),
      u(
        `SUNDAY, OCTOBER 26
Doors open 7PM.`,
        { font: g, size: 46 * i, align: `center`, w: C * 0.84, x: S + C * 0.08, y: e + 22 * i, lh: 1.15 },
      ),
      p(S, n - S - 120 * i, C, 120 * i, { lw: 3 * i }),
      u(
        `LOREM, Via Ipsum Dolor 3.
lorem-ipsum.org`,
        { font: g, size: 44 * i, align: `center`, w: C, x: S, y: n - S - 106 * i, lh: 1.15 },
      ));
  } else if (e === `e-stack`) {
    let e = [
        `A`,
        `TRIPTYCH`,
        `SHOW:`,
        `AN`,
        `EVENING`,
        `WRITTEN`,
        `AND`,
        `DIRECTED`,
        `BY`,
        `WITH`,
        `LIVE`,
        `JAZZ`,
        `THEATRE,`,
        `FILM,`,
        `POETRY`,
        `WITH`,
        `NAME SURNAME,`,
        `NAME SURNAME,`,
        `SATURDAY,`,
        `OCTOBER`,
        `25TH,`,
        `7PM`,
        `LOREM,`,
        `IPSUM`,
        x,
      ],
      r = (n - S * 2) / e.length / 0.92;
    (u(
      e.join(`
`),
      { font: _, weight: 700, size: r, upper: !0, x: S * 0.5, y: S, lh: 0.92, letter: -0.01 * r },
    ),
      u(`NAME OF THE AUTHOR`, { font: _, weight: 700, size: 34 * i, upper: !0, align: `right`, w: C * 0.5, x: t - S * 0.5 - C * 0.5, y: n * 0.42, lh: 1 }),
      m(S * 0.5, S + r * 0.92 * 1, 270 * i, r * 0.92 * 2, { fill: `transparent`, stroke: s, sw: 3 * i }));
  } else if (e === `e-headline`)
    (u(`Issue 5 Launch`, { font: y, weight: 700, size: 38 * i, align: `right`, w: C, x: S, y: S, lh: 1 }),
      u(`Arcane`, { font: y, weight: 700, size: 230 * i, x: S - 6 * i, y: S + 40 * i, lh: 0.9, letter: -0.03 * 230 * i }),
      u(
        `Conversations
& Readings`,
        { font: y, weight: 700, size: 92 * i, x: S, y: S + 270 * i, lh: 0.95, letter: -1.84 * i },
      ),
      u(`starring`, { font: y, size: 34 * i, x: S + C * 0.18, y: S + 480 * i, lh: 1 }),
      u(
        `Name Surname
Name Surname
Name Surname
Name Surname
Name Surname`,
        { font: y, weight: 700, size: 48 * i, x: S + C * 0.18, y: S + 530 * i, lh: 1.15 },
      ),
      u(`with a reading curated by`, { font: y, size: 32 * i, align: `right`, w: C, x: S, y: n - S - 270 * i, lh: 1 }),
      u(`Name Surname`, { font: y, weight: 700, size: 52 * i, align: `right`, w: C, x: S, y: n - S - 225 * i, lh: 1 }),
      u(
        `Friday, October 24th 6-9PM
Lorem, Via Ipsum Dolor 3
` + x,
        { font: y, weight: 700, size: 34 * i, align: `right`, w: C, x: S, y: n - S - 128 * i, lh: 1.15 },
      ));
  else if (e === `e-marquee`) {
    (p(S * 0.6, S * 0.6, t - S * 1.2, n - S * 1.2, { lw: 4 * i }),
      p(S * 0.6 + 12 * i, S * 0.6 + 12 * i, t - S * 1.2 - 24 * i, n - S * 1.2 - 24 * i, { lw: 2 * i }),
      l.push({
        kind: `text`,
        text: `LOREM PRESENTS`,
        font: y,
        size: 40 * i,
        weight: 700,
        italic: !1,
        color: s,
        align: `center`,
        lh: 1,
        letter: 8 * i,
        upper: !0,
        w: C,
        x: S,
        y: S + 10 * i,
        fx: { warp: `arc`, amount: 40 * i },
      }),
      u(`ON THE`, { font: v, size: 100 * i, upper: !0, align: `center`, w: C, x: S, y: S + 90 * i, lh: 1 }),
      u(`MARIONETTE`, { font: v, size: 110 * i, upper: !0, align: `center`, w: C, x: S, y: S + 200 * i, lh: 1, letter: -2.2 * i }),
      m(S, S + 330 * i, C, 86 * i, { fill: `transparent`, stroke: s, sw: 4 * i }),
      u(`·T·H·E·A·T·E·R·`, { font: y, weight: 700, size: 64 * i, upper: !0, align: `center`, w: C, x: S, y: S + 344 * i, lh: 1 }),
      u(`ISSUE LAUNCH`, { font: v, size: 90 * i, upper: !0, align: `center`, w: C, x: S, y: S + 450 * i, lh: 1, fx: { hollow: !0, outline: 3 * i, ocolor: s } }),
      u(`with`, { font: `Great Vibes`, size: 64 * i, align: `center`, w: C, x: S, y: S + 560 * i, lh: 1 }),
      u(`A PUPPET SHOW`, { font: v, size: 88 * i, upper: !0, align: `center`, w: C, x: S, y: S + 640 * i, lh: 1 }));
    let e = n - S - 170 * i,
      r = C / 3;
    (p(S, e, r - 10 * i, 150 * i, { lw: 3 * i }),
      p(S + r * 2 + 10 * i, e, r - 10 * i, 150 * i, { lw: 3 * i }),
      u(
        `DOORS
AT
6PM.`,
        { font: y, weight: 700, size: 40 * i, upper: !0, align: `center`, w: r - 10 * i, x: S, y: e + 14 * i, lh: 1.05 },
      ),
      u(
        `PERFOR-
MANCE
AT 7PM`,
        { font: y, weight: 700, size: 40 * i, upper: !0, align: `center`, w: r - 10 * i, x: S + r * 2 + 10 * i, y: e + 14 * i, lh: 1.05 },
      ),
      u(
        `FRIDAY,
OCTOBER 24`,
        { font: y, weight: 700, size: 34 * i, upper: !0, align: `center`, w: r, x: S + r, y: e + 6 * i, lh: 1.05 },
      ),
      m(S + r + 10 * i, e + 90 * i, r - 20 * i, 56 * i, { fill: `transparent`, stroke: s, sw: 3 * i }),
      u(x, { font: v, size: 30 * i, upper: !0, align: `center`, w: r - 20 * i, x: S + r + 10 * i, y: e + 102 * i, lh: 1 }));
  } else if (e === `h-article`) {
    (u(`"Lorem ipsum dolor sit amet, consectetur adipiscing elit" lorem ipsum`, { font: y, weight: 700, size: 40 * i, w: C, x: S, y: S, lh: 1.12 }),
      u(`Essay`, { font: y, size: 30 * i, x: S, y: S + 120 * i, underline: !0, lh: 1, keep: !0 }),
      u(`/ ` + Gt() + ` / By: Lorem Ipsum`, { font: y, size: 30 * i, x: S + 84 * i, y: S + 120 * i, lh: 1, keep: !0 }),
      u(
        `Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.`,
        { font: y, size: 30 * i, w: C, x: S, y: S + 190 * i, lh: 1.18, align: `justify`, keep: !0 },
      ));
    let e = n - S - 330 * i,
      t = (C - 24 * i) / 3;
    for (let n = 0; n < 3; n++) d(S + n * (t + 12 * i), e, t, 330 * i, `image`, !1);
  } else if (e === `h-caption`)
    (d(0, 0, t, n, `picture`, !1),
      m(0, 0, t, 150 * i, { fill: `#ffffff` }),
      u(`Lorem-Ipsum Theorem of the Dolor Sit`, { font: y, weight: 700, size: 40 * i, x: S * 0.5, y: 26 * i, w: t - S, lh: 1 }),
      u(`Blog / ` + Gt() + ` / By: Lorem Ipsum, Dolor Amet`, { font: y, size: 30 * i, x: S * 0.5, y: 88 * i, lh: 1, keep: !0 }),
      u(`*LOREM*`, {
        font: v,
        size: 190 * i,
        upper: !0,
        align: `center`,
        w: t,
        x: 0,
        y: n - 260 * i,
        lh: 1,
        color: `#ffffff`,
        fx: { outline: 9 * i, ocolor: `#000000` },
      }));
  else if (e === `h-stacked`)
    (d(0, 0, t, n, `picture`, !1),
      u(
        `Lorem/Ipsum
with
Dolor Sit
Amet`,
        { font: y, size: 160 * i, align: `center`, w: t, x: 0, y: n * 0.13, lh: 0.78, letter: -0.03 * 180 * i, color: `#000000` },
      ));
  else if (e === `h-pixel`)
    (m(0, 0, t, n, { fill: `#050505` }),
      u(
        `LOREM IPSUM X DOLOR SIT
X AMET CONSECTETUR X 243`,
        { font: `Silkscreen`, size: 50 * i, upper: !0, align: `center`, w: t, x: 0, y: 40 * i, lh: 1.05, color: `#f3ef8e` },
      ),
      u(
        `FRIDAY, 24TH OCTOBER, A NIGHT OF LOREM.

FREE ENTRY 10PM - 3AM

VIA LOREM IPSUM 3

MILANO`,
        { font: `Silkscreen`, size: 26 * i, upper: !0, align: `center`, w: t, x: 0, y: 230 * i, lh: 1.25, color: `#ffffff`, keep: !0 },
      ),
      d(t * 0.18, n * 0.5, t * 0.64, n * 0.44, `picture (dither it)`, !1));
  else if (e === `h-lineup`)
    (d(0, 0, t, n, `dark picture`, !1),
      u(
        `Lorem DJ's
No Ipsum
Dolor Section
LS
Amet Consect
Adipisc
Team Elitsed
DoEiusmod
TMPR`,
        {
          font: `Silkscreen`,
          size: 54 * i,
          align: `center`,
          w: t,
          x: 0,
          y: n * 0.1,
          lh: 1.6,
          color: `#f2f0e6`,
          fx: { shadowX: 3 * i, shadowY: 3 * i, sblur: 4 * i, scolor: `rgba(0,0,0,0.6)` },
        },
      ));
  else if (e === `h-masthead`)
    (l.push({
      kind: `text`,
      text: `LOREM IPSUM
SUPERDOLOR`,
      font: `Cormorant Garamond`,
      size: 128 * i,
      weight: 300,
      italic: !1,
      color: `#fbf3d0`,
      align: `center`,
      lh: 0.95,
      letter: 0,
      upper: !0,
      w: C,
      x: S,
      y: S,
      fx: { glow: 26 * i, gcolor: `#ff8cc6`, outline: 2 * i, ocolor: `#f0b8d4` },
    }),
      u(`Review`, { font: `Yellowtail`, size: 110 * i, color: `#ff6fae`, x: S + C * 0.5, y: S + 190 * i, lh: 1 }),
      u(
        `“If lorem is a spectrum,
we’re ipsum!”`,
        { font: y, size: 72 * i, italic: !0, align: `center`, w: C, x: S, y: n * 0.38, lh: 1.15, keep: !0 },
      ),
      m(S + 30 * i, n * 0.6, C - 60 * i, n * 0.33, { fill: `#ffffff`, stroke: s, sw: 2 * i, sx: 10 * i, sy: 12 * i, sblur: 14 * i, scolor: `rgba(0,0,0,0.45)` }),
      u(
        `Lorem ipsum is transparent; the lorem has no dolor training.

If you’d like to write for us, DM us on Instagram or email us here:

@lorem_ipsum
info@loremipsum.co`,
        { font: y, size: 30 * i, w: C - 140 * i, x: S + 70 * i, y: n * 0.6 + 50 * i, lh: 1.25, keep: !0 },
      ));
  else if (e === `h-paper`)
    (m(0, 0, t, n, { fill: `#f7d5d8` }),
      u(`“Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod, you are mistaken.”`, {
        font: `Inter Tight`,
        size: 62 * i,
        w: C * 0.92,
        x: S,
        y: n * 0.3,
        lh: 1.25,
        keep: !0,
      }),
      u(
        `Lorem Ipsum Dolor,
senior attorney for Lorem, from her ipsum and dolor letter to Amet Consectetur co.`,
        { font: `Inter Tight`, size: 26 * i, w: C * 0.8, x: S, y: n * 0.62, lh: 1.25, keep: !0 },
      ));
  else if (e === `s-title`)
    (m(0, 0, t, n, { fill: `#f6ecd8` }),
      u(
        `LOREM Magazine
Ipsum Dolor Sit
Literary Amet`,
        { font: `Cormorant Garamond`, weight: 600, size: 104 * i, align: `center`, w: t, x: 0, y: n * 0.16, lh: 1.15 },
      ),
      u(`Rules & Regulations`, { font: `Cormorant Garamond`, weight: 600, size: 52 * i, align: `center`, w: t, x: 0, y: n * 0.58, lh: 1 }),
      f(S * 0.5, n * 0.68, t - S * 0.5, n * 0.68, { lw: 3 * i }));
  else if (e === `s-post`)
    (m(0, 0, t, n, { fill: `#f8efdc` }),
      u(`Lorem is clearly a real girl and ipsum her with dolor`, { font: `Inter Tight`, weight: 700, size: 62 * i, w: C, x: S, y: S + 30 * i, lh: 1.1 }),
      u(
        `Opinionated, funny, and 100% not fake. Lorem pretending to be a girl online and not ever doing a good job of it. Ipsum has heart, she has vibes, she has that kinda glow up that makes you go oh. Dolor sit, she’s probably my main crush now.`,
        { font: `EB Garamond`, size: 38 * i, w: C, x: S, y: S + 230 * i, lh: 1.35, keep: !0 },
      ),
      u(`@loremgirl`, { font: `Inter Tight`, size: 38 * i, color: `#3157d6`, x: S, y: n - S - 190 * i, lh: 1, keep: !0 }),
      u(`2      ` + Gt() + `, 9:19 p.m.`, { font: `EB Garamond`, size: 30 * i, color: c, x: S, y: n - S - 130 * i, lh: 1, keep: !0 }),
      f(S, n - S - 70 * i, S + C, n - S - 70 * i, { lw: 2 * i, color: c }),
      u(`☆ 10`, { font: `Inter Tight`, size: 34 * i, color: c, x: S, y: n - S - 40 * i, lh: 1, keep: !0 }));
  else if (e === `s-gradient`)
    (m(0, 0, t, n, { fill: `#3b5bff`, fill2: `#c03cff`, gangle: 30 }),
      u(
        `It’s really unfair that I have to post on Lorem to make my Ipsum Personas popular.

I would rather do pretty much anything else.

I HATE Lorem.`,
        { font: `Inter Tight`, weight: 700, size: 66 * i, align: `center`, w: C, x: S, y: n * 0.14, lh: 1.18, color: `#ffffff`, keep: !0 },
      ));
  else if (e === `s-ad`)
    (m(0, 0, t, n, { fill: `#ffd400`, fill2: `#ff5a1f`, gangle: 160 }),
      u(
        `Need lorem ipsum intern

Former or current meme page admin. Writes for lorem

iPhone knowledge

Low pay. No ego

Start now`,
        {
          font: `Cormorant Garamond`,
          weight: 600,
          size: 66 * i,
          align: `center`,
          w: C,
          x: S,
          y: n * 0.1,
          lh: 1.08,
          color: `#ffffff`,
          fx: { shadowX: 3 * i, shadowY: 3 * i, sblur: 6 * i, scolor: `rgba(120,40,0,0.55)` },
          keep: !0,
        },
      ));
  else if (e === `s-persona`)
    (m(0, 0, t, n, { fill: `#c7d1b3` }),
      u(`Lorem Personas`, { font: `Inter Tight`, size: 62 * i, x: S * 0.6, y: S * 0.6, lh: 1 }),
      u(
        `Hi. I’m Lorem.

I became a digital visionary when I started a petty feud with a semi-notorious alt-lit figure in order to draw attention to myself by copying his idea and launching an online anonymous message board that garnered over fifty thousand posts and millions of clicks.`,
        { font: `EB Garamond`, size: 32 * i, w: t - S * 1.2, x: S * 0.6, y: S * 0.6 + 100 * i, lh: 1.3, keep: !0 },
      ),
      d(0, n * 0.55, t, n * 0.45, `picture`, !1));
  else if (e === `s-flyer`)
    (u(`Please Join Us For The Lorem`, { font: `Great Vibes`, size: 76 * i, align: `center`, w: t, x: 0, y: 30 * i, lh: 1 }),
      m(0, 130 * i, t, 440 * i, { fill: `#e3221a` }),
      d(t * 0.2, 170 * i, t * 0.6, 280 * i, `skyline (white on red)`, !1),
      m(t * 0.24, 470 * i, t * 0.52, 76 * i, { fill: `#e3221a`, stroke: `#ffffff`, sw: 3 * i }),
      u(`The Second Lorem Reading`, { font: y, size: 42 * i, align: `center`, w: t * 0.52, x: t * 0.24, y: 486 * i, color: `#ffffff`, lh: 1 }),
      u(
        `Lorem Ipsum ($300)
Dolor Sit
Amet Consect
Adipiscing
Elit Sed
Eiusmod
Tempor
Incididunt`,
        { font: y, italic: !0, size: 34 * i, x: S * 0.5, y: 610 * i, lh: 1.3, keep: !0 },
      ),
      u(
        `Reading the writing of
L O R E M Magazine
“Anyone can read for free”
https://lorem.ip`,
        { font: `Great Vibes`, size: 46 * i, color: `#e3221a`, w: t * 0.5, x: t * 0.46, y: 600 * i, lh: 1.2, keep: !0 },
      ),
      m(t * 0.46, n - 330 * i, t * 0.54, 330 * i, { fill: `#e3221a` }),
      u(
        `October 22nd, 8PM
Lorem Ipsum Bar
77 Dolor Street
and streamed live`,
        { font: y, italic: !0, size: 38 * i, color: `#ffffff`, x: t * 0.49, y: n - 300 * i, lh: 1.3, keep: !0 },
      ));
  else if (e === `s-email`)
    (m(0, 0, t, n, { fill: `#ffffff` }),
      u(`LoremAI`, { font: `Inter Tight`, weight: 700, size: 70 * i, x: S, y: S, lh: 1, keep: !0 }),
      u(
        `Hi there,

We’re happy to share that we’ve automatically moved your organization from Lorem Tier 1 to Lorem Tier 2 based on your usage history. For most organizations, this comes with an increase in ipsum limits across several dolors. You can review your new tier in your account settings.

For a complete overview of how limits work, please refer to our documentation.

Thank you,
The Lorem team`,
        { font: `Inter Tight`, size: 34 * i, w: C * 0.9, x: S, y: S + 170 * i, lh: 1.4, keep: !0 },
      ));
  else if (e === `g-work`) {
    (m(0, 0, t, n, { fill: `#f5f5f4` }),
      u(`Lorem Ipsum Dolor (2026) - Name Surname`, { font: y, weight: 700, italic: !0, size: 44 * i, align: `center`, w: C, x: S, y: S + 20 * i, lh: 1.1 }),
      u(`image 1 of 1`, { font: `Arial`, size: 28 * i, align: `center`, w: C, x: S, y: S + 90 * i, lh: 1, color: `#444444` }));
    let e = C * 0.86,
      r = n - S * 2 - 260 * i,
      a = S + (C - e) / 2,
      o = S + 190 * i;
    (m(a, o, e, r, { fill: `#8c8c8c` }),
      m(a + 6 * i, o + 6 * i, e - 12 * i, r - 12 * i, { fill: `#111111` }),
      d(a + 26 * i, o + 26 * i, e - 52 * i, r - 52 * i, `work`, !1));
  } else if (e === `g-wall`)
    (m(0, 0, t, n, { fill: `#efede8` }),
      d(t * 0.22, n * 0.16, t * 0.56, n * 0.5, `work`, !1),
      m(t * 0.64, n * 0.74, t * 0.22, n * 0.09, { fill: `#ffffff`, sx: 2 * i, sy: 3 * i, sblur: 6 * i, scolor: `rgba(0,0,0,0.18)` }),
      u(
        `Name Surname
Lorem ipsum, 2026
oil on canvas`,
        { font: `Inter Tight`, size: 17 * i, x: t * 0.65, y: n * 0.75, w: t * 0.2, lh: 1.3, keep: !0 },
      ));
  else if (e === `g-caption`)
    (d(0, 0, t, n * 0.78, `installation view`, !1),
      u(
        `Name Surname, Lorem Ipsum Dolor, 2026. Installation view, Lorem Gallery, Milan.
Courtesy the artist and Lorem. Photo: Name Surname.`,
        { font: `Inter Tight`, size: 24 * i, x: S * 0.6, y: n * 0.8, w: t - S * 1.2, lh: 1.35, keep: !0 },
      ),
      u(`LOREM IPSUM`, { font: `Inter Tight`, weight: 700, size: 24 * i, upper: !0, x: S * 0.6, y: n - S * 0.6 - 24 * i, lh: 1, keep: !0 }),
      u(`lorem-ipsum.org`, { font: `Inter Tight`, size: 24 * i, align: `right`, w: 300 * i, x: t - S * 0.6 - 300 * i, y: n - S * 0.6 - 24 * i, lh: 1, keep: !0 }));
  else if (e === `g-diptych`) {
    m(0, 0, t, n, { fill: `#ffffff` });
    let e = (t - S * 1.2 - 30 * i) / 2,
      r = e * 1.35,
      a = (n - r) / 2 - 40 * i;
    (d(S * 0.6, a, e, r, `work 1`, !1),
      d(S * 0.6 + e + 30 * i, a, e, r, `work 2`, !1),
      u(
        `Lorem ipsum (left), 2025
Dolor sit amet (right), 2026`,
        { font: y, italic: !0, size: 24 * i, x: S * 0.6, y: a + r + 24 * i, w: t - S * 1.2, lh: 1.3, keep: !0 },
      ));
  } else if (e === `g-bleed`) d(0, 0, t, n, `picture`, !1);
  else if (e === `g-border`) (m(0, 0, t, n, { fill: `#ffffff` }), d(70 * i, 70 * i, t - 140 * i, n - 140 * i, `picture`, !1));
  else if (e === `g-game`) {
    (m(0, 0, t, n, { fill: `#ffffff` }),
      m(14 * i, 14 * i, t - 28 * i, n - 28 * i, { fill: `#ffffff`, stroke: `#8a8f96`, sw: 3 * i }),
      d(16 * i, 16 * i, t - 32 * i, n * 0.66, `picture`, !1),
      m(16 * i, 16 * i + n * 0.66, t - 32 * i, n * 0.34 - 32 * i, { fill: `#eef1f1` }));
    let e = 16 * i + n * 0.66 + 50 * i;
    (u(`Lorem’s Bedroom: Find Three “B”s......`, { font: `Arial`, weight: 700, size: 30 * i, x: 40 * i, y: e, w: t - 80 * i, lh: 1.2, keep: !0 }),
      u(
        `Discover lorem’s bedroom and test your observation skills to find all three hidden letters... Will you be able to find them all? Focus and look closely, time starts now!

<< Back to Lorem Ipsum Games`,
        { font: `Arial`, size: 27 * i, x: 40 * i, y: e + 64 * i, w: t - 80 * i, lh: 1.3, keep: !0 },
      ),
      u(
        `Dress up Games | Makeover games | Games for lorem | Simulation | Other Games
1999-2026 © Lorem Games`,
        { font: `Arial`, size: 25 * i, align: `center`, x: 40 * i, y: n - 110 * i, w: t - 80 * i, lh: 1.3, keep: !0 },
      ));
  } else if (e === `g-blog`) {
    (m(0, 0, t, n, { fill: `#ffffff` }),
      u(`Fashion pictures for Lorem Ipsum!`, {
        font: y,
        weight: 700,
        size: 60 * i,
        x: 40 * i,
        y: 50 * i,
        w: t - 80 * i,
        lh: 1.1,
        color: `#1f1fe0`,
        underline: !0,
        keep: !0,
      }),
      u(`Submitted by lorem on Thu, 22/10/2026 - 10:47`, { font: y, size: 34 * i, x: 40 * i, y: 160 * i, lh: 1, keep: !0 }));
    let e = 240 * i,
      r = 420 * i;
    (d(40 * i, e, 560 * i, r, `picture`, !1),
      d(620 * i, e, 240 * i, r, `picture`, !1),
      d(880 * i, e, t - 920 * i, r, `pic`, !1),
      u(`Cool fashion pictures of Lorem by Ipsum and Ipsum by Lorem for dolor, styled by Lorem and Ipsum, post-produced by Lorem and Ipsum.`, {
        font: y,
        size: 34 * i,
        x: 40 * i,
        y: e + r + 50 * i,
        w: t - 80 * i,
        lh: 1.25,
        keep: !0,
      }),
      u(`Subscribe to our E-mail to find out the latest fashions news!`, { font: y, size: 34 * i, x: 40 * i, y: e + r + 210 * i, w: t - 80 * i, lh: 1.25, keep: !0 }),
      u(`Our Online Shop,  Ad Campaign Ideas,  Lorem Parties & Events`, {
        font: y,
        weight: 700,
        size: 32 * i,
        x: 40 * i,
        y: e + r + 300 * i,
        w: t - 80 * i,
        lh: 1.3,
        color: `#1f1fe0`,
        underline: !0,
        keep: !0,
      }));
  } else if (e === `w-biuro` || e === `w-biuro2`) {
    let r = `#1e3a7c`,
      a = `#333333`,
      o = 70 * i,
      s = t - 140 * i,
      c = o + 50 * i,
      f = s - 100 * i;
    (m(0, 0, t, n, { fill: `#f0eeee` }),
      m(o, 0, s, n, { fill: `#ffffff` }),
      m(o + 14 * i, 18 * i, s - 28 * i, 120 * i, { fill: `#eeeeee` }),
      u(`Lorem`, { font: `Arial`, weight: 700, size: 30 * i, color: r, underline: !0, x: o + 40 * i, y: 34 * i, lh: 1, keep: !0 }),
      u(`The Golden Web of Lorem and Ipsum!`, { font: `Arial`, size: 24 * i, color: `#555555`, x: o + 40 * i, y: 74 * i, lh: 1, keep: !0 }),
      u(`Browse and Enjoy`, { font: `Arial`, size: 15 * i, color: `#555555`, underline: !0, x: o + 40 * i, y: 106 * i, lh: 1, keep: !0 }),
      e === `w-biuro`
        ? (u(`Lorem: Ipsum Dolor Sit Amet Jacket`, { font: y, weight: 700, size: 34 * i, color: `#000000`, x: c, y: 190 * i, w: f, lh: 1.15, keep: !0 }),
          u(`22/10/2026   No. 0042`, { font: y, size: 26 * i, color: a, x: c, y: 246 * i, lh: 1, keep: !0 }),
          d(c, 300 * i, f * 0.72, 560 * i, `item`, !1),
          u(`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Found online, sed do eiusmod tempor, worn twice!!! Ut enim ad minim veniam :)`, {
            font: y,
            size: 26 * i,
            color: a,
            x: c,
            y: 890 * i,
            w: f,
            lh: 1.3,
            keep: !0,
          }),
          u(`[View]   [Inquire]`, { font: y, weight: 700, size: 28 * i, color: r, underline: !0, x: c, y: 1010 * i, lh: 1, keep: !0 }),
          l.push({ kind: `fbox`, shape: `ellipse`, x: c, y: 1090 * i, w: 56 * i, h: 56 * i, fill: `#c9c4c4`, stroke: `#c9c4c4`, sw: 0 }),
          u(`loremipsum99   22/10/2026 10:47`, { font: y, weight: 700, size: 22 * i, color: `#000000`, x: c + 74 * i, y: 1094 * i, lh: 1, keep: !0 }),
          u(
            `Like: the sleeves
Hate: the price`,
            { font: y, size: 22 * i, color: r, underline: !0, x: c + 74 * i, y: 1126 * i, lh: 1.35, keep: !0 },
          ),
          u(
            `Contact | Instagram | Youtube | Soundcloud
© 2026 Lorem`,
            { font: y, size: 20 * i, color: a, align: `center`, x: o, w: s, y: n - 80 * i, lh: 1.3, keep: !0 },
          ))
        : (u(`Welcome to lorem’s webpage...`, { font: y, weight: 700, size: 34 * i, color: `#000000`, x: c, y: 190 * i, w: f, lh: 1.15, keep: !0 }),
          u(
            `Lorem provides numerous creative services for clients working in arts and fashion.
Here’s a list of things you can enquire about by email.`,
            { font: y, size: 25 * i, color: a, x: c, y: 260 * i, w: f, lh: 1.3, keep: !0 },
          ),
          u(
            `•  Creative advisory and direction
•  Production and post-production of lorem
•  Event planning, hosting, and ipsum
•  Image research
•  Art advisory (curation and dolor)
•  Graphic design
•  Website design and prototype
•  Item sourcing
•  Personal shopping / styling
•  Items listings / sales`,
            { font: y, size: 25 * i, color: a, x: c, y: 380 * i, w: f, lh: 1.32, keep: !0 },
          ),
          u(
            `We can design, create, and assemble anything for anyone, anywhere, anytime...
Everything? Email here.`,
            { font: y, size: 25 * i, color: a, x: c, y: 760 * i, w: f, lh: 1.3, keep: !0 },
          ),
          u(`ENJOY SCROLLING AND BROWSING!!!`, { font: y, weight: 700, size: 25 * i, color: `#000000`, x: c, y: 880 * i, lh: 1, keep: !0 }),
          d(c, 940 * i, f * 0.55, n - 940 * i - 50 * i, `picture`, !1)));
  } else if (e === `w-gallo` || e === `w-gallo2`) {
    let r = `#ff0000`,
      a = (e, t, n, r = `#000000`) => {
        (l.push({ kind: `fbox`, shape: `heart`, x: e, y: t, w: n, h: n * 0.92, fill: r, stroke: r, sw: 0 }),
          u(`CLICK`, {
            font: `Courier Prime`,
            size: n * 0.17,
            color: r === `#000000` ? `#bbbbbb` : `#ff6f8a`,
            align: `center`,
            w: n,
            x: e,
            y: t + n * 0.3,
            lh: 1,
            keep: !0,
          }));
      };
    if (
      (m(0, 0, t, n, { fill: `#cc9900` }),
      u(`loremipsum.com`, { font: `Courier Prime`, weight: 700, size: 44 * i, color: `#ffffff`, x: 24 * i, y: 24 * i, lh: 1, keep: !0 }),
      u(`The official website for Lorem Ipsum by Lorem Ipsum`, {
        font: `Courier Prime`,
        size: 26 * i,
        color: `#ffffff`,
        x: 24 * i,
        y: 84 * i,
        w: t - 48 * i,
        lh: 1.2,
        keep: !0,
      }),
      e === `w-gallo`)
    ) {
      u(`SPECIAL NEW MERCHANDISE AVAILABLE NOW!`, {
        font: `Courier Prime`,
        weight: 700,
        size: 46 * i,
        color: r,
        align: `center`,
        w: t - 48 * i,
        x: 24 * i,
        y: 180 * i,
        lh: 1.1,
        keep: !0,
      });
      let e = [`acting`, `directing`, `music`, `artwork`, `writing`, `photographs`, `biography`],
        o = [`instagram`, `links`, `announcements`, `intergalactic`, `contact`, `classifieds`, `merchandise`],
        s = [`#0000ee`, `#000000`, r, `#ffffff`, `#000000`, `#000000`, `#000000`],
        c = 74 * i,
        l = 330 * i,
        d = 98 * i;
      (e.forEach((e, n) => {
        let r = l + n * d;
        (u(e, { font: `Courier Prime`, weight: 700, size: 38 * i, color: `#000000`, align: `right`, w: t / 2 - c - 40 * i, x: 0, y: r + 14 * i, lh: 1, keep: !0 }),
          a(t / 2 - c - 16 * i, r, c),
          a(t / 2 + 16 * i, r, c, n === 6 ? `#ffd9df` : `#000000`),
          u(o[n], { font: `Courier Prime`, weight: 700, size: 38 * i, color: s[n], x: t / 2 + c + 36 * i, y: r + 14 * i, lh: 1, keep: !0 }));
      }),
        u(`join the official Lorem Ipsum mailing list`, {
          font: `Courier Prime`,
          weight: 700,
          size: 26 * i,
          color: `#ffffff`,
          align: `center`,
          w: t,
          x: 0,
          y: n - 200 * i,
          lh: 1,
          keep: !0,
        }),
        m(t / 2 - 160 * i, n - 150 * i, 320 * i, 40 * i, { fill: `#ffffff`, stroke: `#555555`, sw: 2 * i }));
    } else
      (u(`MERCHANDISE`, { font: `Courier Prime`, weight: 700, size: 52 * i, color: r, align: `center`, w: t, x: 0, y: 180 * i, lh: 1, keep: !0 }),
        d(t * 0.2, 270 * i, t * 0.6, 560 * i, `item`, !1),
        u(`Lorem Ipsum’s personal dolor sit amet, worn on the set of Lorem (1998). Signed. One of a kind. Certificate of authenticity included.`, {
          font: `Courier Prime`,
          weight: 700,
          size: 30 * i,
          color: `#000000`,
          align: `center`,
          w: t * 0.8,
          x: t * 0.1,
          y: 870 * i,
          lh: 1.25,
          keep: !0,
        }),
        u(`$1,500,000.00`, { font: `Courier Prime`, weight: 700, size: 54 * i, color: r, align: `center`, w: t, x: 0, y: 1080 * i, lh: 1, keep: !0 }),
        a(t / 2 - 50 * i, 1160 * i, 100 * i),
        u(`back to main page`, {
          font: `Courier Prime`,
          weight: 700,
          size: 24 * i,
          color: `#ffffff`,
          underline: !0,
          align: `center`,
          w: t,
          x: 0,
          y: n - 50 * i,
          lh: 1,
          keep: !0,
        }));
  } else if (e === `w-cl` || e === `w-cl2`) {
    let r = `#0000ee`,
      a = `#551a8b`,
      o = `#777777`;
    if (
      (m(0, 0, t, n, { fill: `#ffffff` }),
      u(`CL`, { font: y, size: 34 * i, color: a, x: 30 * i, y: 26 * i, lh: 1, keep: !0 }),
      u(`milan > for sale > lorem ipsum`, { font: y, size: 30 * i, color: r, x: 100 * i, y: 28 * i, lh: 1, keep: !0 }),
      m(0, 84 * i, t, 54 * i, { fill: `#eeeeee`, stroke: `#cccccc`, sw: 1 * i }),
      u(`post   account   search lorem ipsum`, { font: `Arial`, size: 24 * i, color: o, x: 30 * i, y: 98 * i, lh: 1, keep: !0 }),
      e === `w-cl`)
    )
      [
        [`Oct 22`, `Lorem ipsum dolor sit amet, barely used`, `$40`, `(porta romana)`],
        [`Oct 22`, `FREE ipsum couch must go TODAY`, ``, `(navigli)`],
        [`Oct 21`, `Vintage lorem (1970s) works great`, `$120`, `(isola)`],
        [`Oct 21`, `ISO: someone to dolor my sit`, ``, `(città studi)`],
        [`Oct 20`, `Box of 200 lorem ipsum magazines`, `$15`, `(lambrate)`],
        [`Oct 20`, `Moving sale, everything ipsum must go`, ``, `(bocconi)`],
        [`Oct 19`, `Amet consectetur bike, flat tire`, `$60`, `(loreto)`],
        [`Oct 19`, `Lorem lamp, works sometimes`, `$5`, `(brera)`],
        [`Oct 18`, `Wanted: dolor sit amet, cash only`, ``, `(centrale)`],
        [`Oct 18`, `Ipsum mirror, slightly cracked, no lowballers`, `$25`, `(ticinese)`],
      ].forEach((e, n) => {
        let s = 180 * i + n * 112 * i;
        (u(`☆`, { font: `Arial`, size: 26 * i, color: `#aaaaaa`, x: 30 * i, y: s, lh: 1, keep: !0 }),
          u(e[0], { font: y, size: 28 * i, color: `#222222`, x: 70 * i, y: s, lh: 1, keep: !0 }),
          u(e[1], { font: y, size: 30 * i, color: n % 3 == 1 ? a : r, x: 190 * i, y: s, w: t - 230 * i, lh: 1.15, keep: !0 }),
          u((e[2] ? e[2] + `  ` : ``) + e[3] + (n % 2 ? `` : `  pic`), { font: y, size: 24 * i, color: o, x: 190 * i, y: s + 44 * i, lh: 1, keep: !0 }));
      });
    else {
      (u(`Lorem ipsum dolor sit amet, barely used - $40 (porta romana)`, {
        font: y,
        weight: 700,
        size: 40 * i,
        color: `#222222`,
        x: 30 * i,
        y: 170 * i,
        w: t - 60 * i,
        lh: 1.15,
        keep: !0,
      }),
        d(30 * i, 290 * i, t * 0.62, 520 * i, `picture`, !1));
      for (let e = 0; e < 4; e++) d(30 * i + t * 0.62 + 20 * i, 290 * i + e * 133 * i, t - t * 0.62 - 80 * i, 120 * i, `pic`, !1);
      (u(
        `Lorem ipsum dolor sit amet. Selling because I am moving. Works perfectly, small scratch on the side (see pics). Pick up only, cash. Serious inquiries please.

do NOT contact me with unsolicited services or offers`,
        { font: y, size: 29 * i, color: `#222222`, x: 30 * i, y: 850 * i, w: t - 60 * i, lh: 1.3, keep: !0 },
      ),
        u(`post id: 7781234567   posted: 2026-10-22 10:47   ♥ favourite   ⚑ flag`, {
          font: y,
          size: 22 * i,
          color: o,
          x: 30 * i,
          y: n - 60 * i,
          w: t - 60 * i,
          lh: 1,
          keep: !0,
        }));
    }
  } else if (e === `w-chan` || e === `w-chan2`) {
    let r = `#800000`,
      a = `#789922`,
      o = `#000080`,
      s = `#f0e0d6`,
      c = `#d9bfb7`;
    (m(0, 0, t, n, { fill: `#ffffee` }),
      m(0, 0, t, 34 * i, { fill: `#fed6af` }),
      u(`[a / b / c / lor / em / ip / sum]`, { font: `Arial`, size: 20 * i, color: r, x: 16 * i, y: 8 * i, lh: 1, keep: !0 }),
      u(`/lor/ - Lorem Ipsum`, { font: `Arial`, weight: 700, size: 52 * i, color: r, align: `center`, w: t, x: 0, y: 70 * i, lh: 1, letter: -1 * i, keep: !0 }),
      l.push({ kind: `rule`, x1: t * 0.2, y1: 150 * i, x2: t * 0.8, y2: 150 * i, lw: 2 * i, color: c }));
    let f = (e, t, n, r, a = 24) => {
      let o = (a * i) / 24,
        s = e;
      (n && (u(n, { font: `Arial`, weight: 700, size: a * i, color: `#cc1105`, x: e, y: t, lh: 1, keep: !0 }), (s += (n.length * 13 + 12) * o)),
        u(`Anonymous`, { font: `Arial`, weight: 700, size: a * i, color: `#117743`, x: s, y: t, lh: 1, keep: !0 }),
        u(`10/22/26(Thu)10:47:` + String(r % 60).padStart(2, `0`) + ` No.` + r, { font: `Arial`, size: a * i, color: `#000000`, x: s + 152 * o, y: t, lh: 1, keep: !0 }));
    };
    if (e === `w-chan`) {
      (u(`File: lorem_ipsum.jpg (148 KB, 800x1000)`, { font: `Arial`, size: 20 * i, color: `#000000`, underline: !0, x: 30 * i, y: 180 * i, lh: 1, keep: !0 }),
        d(30 * i, 215 * i, 380 * i, 470 * i, `picture`, !1),
        f(440 * i, 220 * i, `lorem general`, 48151623, 19),
        u(
          `>be me
>lorem ipsum dolor sit amet
>consectetur adipiscing
>sed do eiusmod tempor`,
          { font: `Arial`, size: 27 * i, color: a, x: 440 * i, y: 270 * i, w: t - 470 * i, lh: 1.3, keep: !0 },
        ),
        u(`ut enim ad minim veniam, quis nostrud exercitation. what did lorem mean by this?`, {
          font: `Arial`,
          size: 27 * i,
          color: r,
          x: 440 * i,
          y: 430 * i,
          w: t - 470 * i,
          lh: 1.3,
          keep: !0,
        }));
      let e = (e, n, a, l, d) => {
        (m(60 * i, e, t - 90 * i, d, { fill: s, stroke: c, sw: 2 * i }),
          f(80 * i, e + 16 * i, ``, n),
          u(`>>` + a, { font: `Arial`, size: 26 * i, color: o, underline: !0, x: 80 * i, y: e + 58 * i, lh: 1, keep: !0 }),
          u(l, { font: `Arial`, size: 26 * i, color: r, x: 80 * i, y: e + 96 * i, w: t - 140 * i, lh: 1.3, keep: !0 }));
      };
      (u(`>>`, { font: `Arial`, size: 24 * i, color: c, x: 26 * i, y: 760 * i, lh: 1, keep: !0 }),
        e(740 * i, 48151630, 48151623, `duis aute irure dolor in reprehenderit, this is the one`, 190 * i),
        u(`>>`, { font: `Arial`, size: 24 * i, color: c, x: 26 * i, y: 970 * i, lh: 1, keep: !0 }),
        e(950 * i, 48151642, 48151630, `excepteur sint occaecat cupidatat non proident lmao`, 190 * i),
        u(`[Reply]   23 replies and 4 images omitted. Click here to view.`, {
          font: `Arial`,
          size: 22 * i,
          color: `#707070`,
          x: 30 * i,
          y: n - 70 * i,
          lh: 1,
          keep: !0,
        }));
    } else {
      let e = 180 * i;
      [
        [
          48151623,
          ``,
          `>lorem ipsum
>dolor sit amet
anyone else?`,
          !0,
        ],
        [48151631, `48151623`, `consectetur adipiscing elit, sed do eiusmod`, !1],
        [
          48151644,
          `48151631`,
          `>implying lorem
ut labore et dolore magna aliqua`,
          !1,
        ],
        [48151650, `48151623`, `nulla pariatur. checked`, !1],
      ].forEach(([n, l, p, h], g) => {
        let _ = h ? 330 * i : 220 * i;
        (m(30 * i, e, t - 60 * i, _, { fill: s, stroke: c, sw: 2 * i }), f(50 * i, e + 16 * i, ``, n));
        let v = e + 60 * i,
          y = 50 * i;
        (h && (d(50 * i, v, 200 * i, 240 * i, `pic`, !1), (y = 280 * i)),
          l && (u(`>>` + l, { font: `Arial`, size: 26 * i, color: o, underline: !0, x: y, y: v, lh: 1, keep: !0 }), (v += 40 * i)),
          p
            .split(
              `
`,
            )
            .forEach((e) => {
              (u(e, { font: `Arial`, size: 26 * i, color: e.startsWith(`>`) ? a : r, x: y, y: v, w: t - y - 60 * i, lh: 1.3, keep: !0 }), (v += 36 * i));
            }),
          (e += _ + 26 * i));
      });
    }
  } else if (e === `f-full`) d(0, 0, t, n, `picture`, !1);
  else if (e === `f-fulltext`)
    (d(0, 0, t, n, `picture`, !1),
      u(
        `Name Surname
Lorem Ipsum Dolor
14 October - 22 November 2026`,
        {
          font: `Arial`,
          size: 54 * i,
          color: `#ffffff`,
          x: S,
          y: n - S - 200 * i,
          w: C,
          lh: 1.15,
          fx: { shadowX: 0, shadowY: 2 * i, sblur: 6 * i, scolor: `rgba(0,0,0,0.35)` },
          keep: !0,
        },
      ));
  else if (e === `f-collage`)
    (d(0, 0, t, n, `background picture`, !1),
      d(t * 0.11, n * 0.23, t * 0.8, n * 0.36, `picture 2`, !1),
      d(t * 0.43, n * 0.52, t * 0.55, n * 0.33, `picture 3`, !1),
      d(0, n * 0.71, t * 0.54, n * 0.29, `picture 4`, !1),
      u(
        `Name Surname
3 New Lorem
Ipsum Dolor Gallery, Milan
14 October - ?? 2026`,
        { font: `Arial`, size: 46 * i, color: `#ffffff`, align: `right`, x: t * 0.2, y: n * 0.18, w: t * 0.71, lh: 1.17, keep: !0 },
      ),
      u(
        `IPSUM DOLOR GALLERY
VIA IPSUM DOLOR 3
LOREM 00000`,
        { font: `Arial`, weight: 700, size: 10 * i, color: `#ffffff`, x: t * 0.91 + 4 * i, y: n * 0.315, w: t * 0.09 - 8 * i, lh: 1.25, keep: !0 },
      ));
  else if (e === `f-half`)
    (m(0, 0, t, n, { fill: `#ffffff` }),
      d(0, 0, t, n * 0.5, `picture`, !1),
      u(`Lorem Ipsum Dolor`, { font: `Arial`, weight: 700, size: 48 * i, color: `#111111`, x: S, y: n * 0.5 + 60 * i, w: C, lh: 1.1, keep: !0 }),
      u(
        `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.`,
        { font: `Arial`, size: 32 * i, color: `#111111`, x: S, y: n * 0.5 + 140 * i, w: C, lh: 1.35, keep: !0 },
      ),
      u(`14.10.2026`, { font: `Arial`, size: 26 * i, color: `#777777`, x: S, y: n - S - 26 * i, lh: 1, keep: !0 }));
  else if (e === `f-band`) {
    m(0, 0, t, n, { fill: `#ffffff` });
    let e = n * 0.455,
      r = (n - e) / 2;
    (m(0, r, t, e, { fill: `#2a2a2a` }), d(t * 0.118, r, t * 0.752, e, `picture`, !1));
  } else if (e === `f-cinema`) {
    m(0, 0, t, n, { fill: `#000000` });
    let e = ((t * 9) / 16) * 0.98;
    d(0, (n - e) / 2, t, e, `film still`, !1);
  } else if (e === `f-screening`) {
    (m(0, 0, t, n, { fill: `#ffffff` }), d(0, 20 * i, t, n * 0.62, `film still`, !1));
    let e = n * 0.62 + 80 * i;
    (u(`Lorem Ipsum`, { font: `Arial`, weight: 700, italic: !0, size: 40 * i, color: `#111111`, align: `center`, x: 0, w: t, y: e, lh: 1, keep: !0 }),
      u(`Name Surname & Name Surname`, { font: `Arial`, size: 40 * i, color: `#ee2222`, align: `center`, x: 0, w: t, y: e + 85 * i, lh: 1, keep: !0 }),
      u(
        `Sunday, October 25th
2pm matinee`,
        { font: `Arial`, size: 40 * i, color: `#2222dd`, align: `center`, x: 0, w: t, y: e + 175 * i, lh: 1.2, underline: !0, keep: !0 },
      ),
      u(`Runtime: 1 hr., 21 min.`, { font: `Arial`, size: 40 * i, color: `#2222dd`, align: `center`, x: 0, w: t, y: e + 330 * i, lh: 1, keep: !0 }));
  } else if (e === `f-detail`) {
    m(0, 0, t, n, { fill: `#ffffff` });
    let e = t * 0.62,
      r = e * 1.15;
    (d((t - e) / 2, n * 0.14, e, r, `detail`, !1),
      u(`Name Surname, Lorem Ipsum (detail), 2026. Oil on linen, 120 x 90 cm.`, {
        font: y,
        italic: !0,
        size: 26 * i,
        color: `#111111`,
        align: `center`,
        x: t * 0.15,
        w: t * 0.7,
        y: n * 0.14 + r + 34 * i,
        lh: 1.3,
        keep: !0,
      }));
  } else if (e === `m-headline`)
    (d(0, 0, t, n, `picture`, !1),
      m(0, 0, t, n, { fill: `#000000`, opacity: 0.38 }),
      u(
        `LOREM IPSUM
DOLOR SIT AMET
CONSECTETUR
ADIPISCING?`,
        { font: `Archivo Narrow`, weight: 700, size: 128 * i, color: `#fff200`, align: `center`, x: 0, w: t, y: n * 0.29, lh: 0.98, letter: -1 * i, keep: !0 },
      ),
      u(`@lorem_ipsum`, { font: `Space Mono`, size: 26 * i, color: `#fff200`, align: `center`, x: 0, w: t, y: n * 0.87, lh: 1, keep: !0 }));
  else if (e === `m-goingout`)
    (m(0, 0, t, n, { fill: `#ffffff` }),
      u(`LOREM IPSUM IN MILAN`, { font: `Archivo Black`, size: 58 * i, color: `#000000`, align: `center`, x: 0, w: t, y: 70 * i, lh: 1, keep: !0 }),
      d(115 * i, 212 * i, t - 230 * i, n - 212 * i - 215 * i, `picture`, !1),
      u(`BY NAME SURNAME & NAME SURNAME`, { font: `Archivo Black`, size: 50 * i, color: `#000000`, align: `center`, x: 0, w: t, y: n - 135 * i, lh: 1, keep: !0 }));
  else if (e === `m-statement`)
    (m(0, 0, t, n, { fill: `#ffffff` }),
      u(`LOREM IPSUM`, { font: `IBM Plex Mono`, size: 34 * i, color: `#000000`, align: `center`, x: 0, w: t, y: 55 * i, lh: 1, keep: !0 }),
      u(
        `Visual lorem, increasingly ipsum through dolor-sit amet systems, has attained a kind of curated emptiness, an uncannily context-less conception of what’s nice.`,
        { font: `Archivo Black`, size: 78 * i, color: `#000000`, align: `center`, x: S * 1.4, w: t - S * 2.8, y: 165 * i, lh: 1.12, letter: -1 * i, keep: !0 },
      ),
      u(`Name Surname`, { font: `IBM Plex Mono`, size: 34 * i, color: `#000000`, align: `center`, x: 0, w: t, y: n - 95 * i, lh: 1, keep: !0 }));
  else if (e === `m-quote`)
    (m(0, 0, t, n, { fill: `#ffffff` }),
      u(
        `“The lorem of Ipsum’s sculptures is a mute one. Casts of mouths recur, although their lips are often sealed, suggesting a dolor turned inward, an embodied trace of experiences that resist articulation yet are held, contained, and entombed within material forms.”`,
        { font: `EB Garamond`, size: 58 * i, color: `#111111`, x: 18 * i, w: t - 36 * i, y: 20 * i, lh: 1.12, keep: !0 },
      ),
      u(`NAME SURNAME`, { font: `EB Garamond`, size: 26 * i, color: `#111111`, x: 30 * i, y: n - 245 * i, lh: 1, letter: 1 * i, keep: !0 }),
      u(`Title of the Exhibition`, { font: `EB Garamond`, italic: !0, size: 26 * i, color: `#111111`, x: 30 * i, y: n - 215 * i, lh: 1, keep: !0 }),
      u(
        `at Lorem Gallery, Milan
by NAME SURNAME`,
        { font: `EB Garamond`, size: 26 * i, color: `#111111`, x: 30 * i, y: n - 185 * i, lh: 1.15, keep: !0 },
      ),
      u(`REVIEWS`, { font: `EB Garamond`, size: 26 * i, color: `#111111`, x: 30 * i, y: n - 80 * i, lh: 1, letter: 1 * i, keep: !0 }));
  else if (e === `m-cover`)
    (d(0, 0, t, n, `picture`, !1),
      u(`REVIEWS`, { font: `EB Garamond`, size: 66 * i, color: `#111111`, align: `center`, x: 0, w: t, y: 40 * i, lh: 1, letter: 6 * i, keep: !0 }),
      u(`NAME SURNAME`, { font: `EB Garamond`, size: 62 * i, color: `#111111`, align: `center`, x: 0, w: t, y: n * 0.39, lh: 1, letter: 3 * i, keep: !0 }),
      u(`Title of the Exhibition`, {
        font: `EB Garamond`,
        italic: !0,
        size: 64 * i,
        color: `#111111`,
        align: `center`,
        x: 0,
        w: t,
        y: n * 0.39 + 78 * i,
        lh: 1,
        keep: !0,
      }),
      u(
        `at Lorem Gallery,
Milan`,
        { font: `EB Garamond`, size: 64 * i, color: `#111111`, align: `center`, x: 0, w: t, y: n * 0.39 + 156 * i, lh: 1.08, keep: !0 },
      ),
      u(`BY`, { font: `EB Garamond`, size: 42 * i, color: `#111111`, align: `center`, x: 0, w: t, y: n - 200 * i, lh: 1, letter: 3 * i, keep: !0 }),
      u(`NAME SURNAME`, { font: `EB Garamond`, size: 64 * i, color: `#111111`, align: `center`, x: 0, w: t, y: n - 130 * i, lh: 1, letter: 4 * i, keep: !0 }));
  else if (e === `m-highlight`) {
    let e = `#ff3b1f`;
    (m(0, 0, t, n, { fill: `#ffffff` }),
      u(
        `==Lorem== is a critical thing, a more general social understanding that includes a physical site. The Lorem of Ipsum was trying to deal with that. ==Dolor== is limited to space as I understand it. By “lorem,” you mean every possible thing.`,
        { font: `Inter Tight`, weight: 700, size: 44 * i, color: `#000000`, hl: e, x: 36 * i, w: t - 72 * i, y: 32 * i, lh: 1.12, keep: !0 },
      ),
      u(`—Name Surname`, { font: `Inter Tight`, weight: 700, size: 44 * i, color: `#000000`, x: 36 * i, y: 420 * i, lh: 1, keep: !0 }),
      u(`Originally published in`, { font: `Inter Tight`, weight: 700, size: 34 * i, color: `#000000`, x: 36 * i, y: n - 220 * i, lh: 1, keep: !0 }),
      u(
        `Lorem Ipsum: Seven Dolors on
Their Landmark Exhibitions`,
        { font: `Inter Tight`, weight: 700, size: 34 * i, color: `#000000`, hl: e, x: 36 * i, y: n - 178 * i, lh: 1.12, keep: !0 },
      ),
      u(`(Milan: Lorem Publishing, 2019)`, { font: `Inter Tight`, weight: 700, size: 34 * i, color: `#000000`, x: 36 * i, y: n - 92 * i, lh: 1, keep: !0 }),
      d(t - 230 * i, n - 330 * i, 196 * i, 290 * i, `book`, !1));
  } else if (e === `m-context`) {
    let e = `#ff3b1f`;
    (m(0, 0, t, n, { fill: `#f7f6f2` }),
      u(
        `a moment to dolor of lorem and ipsum, an independent life. It wasn’t a sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid ex ea commodi consequatur quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem eum fugiat quo voluptas nulla pariatur at vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident similique sunt in culpa qui officia deserunt mollitia animi id est laborum et dolorum fuga`,
        { font: `Libre Caslon Text`, size: 36 * i, color: `#d2d0ca`, align: `justify`, under: !0, x: 36 * i, w: t - 72 * i, y: 30 * i, lh: 1.22, keep: !0 },
      ),
      d(36 * i, n * 0.24, t - 72 * i, n * 0.49, `picture`, !1),
      u(`Lorem in Ipsum`, { font: `Inter Tight`, weight: 700, size: 62 * i, color: `#000000`, hl: e, x: 40 * i, y: 38 * i, lh: 1.1, keep: !0 }),
      u(
        `Name Surname and Name
Surname in Conversation`,
        { font: `Inter Tight`, weight: 700, size: 62 * i, color: `#000000`, hl: e, x: 40 * i, y: n - 190 * i, lh: 1.1, keep: !0 },
      ));
  } else if (e.startsWith(`c-`)) {
    let r = `Inter Tight`,
      i = `EB Garamond`,
      a = `Bodoni Moda`,
      o = `Archivo Narrow`,
      s = (e) => (e / 100) * t,
      c = (e) => (e / 100) * n,
      d = (e) => (e / 100) * t * 1.05,
      h = (e) => m(0, 0, t, n, { fill: e }),
      g = (e, r, i, a = `picture`, o = {}) => {
        let u = s(e),
          d = Math.min(u * i, n - c(r) - s(4)),
          f = o.x == null ? (t - u) / 2 : o.x;
        return (l.push({ kind: `image`, x: f, y: c(r), w: u, h: d, label: a, frame: !1, ...(o.grid ? { grid: o.grid } : {}) }), { x: f, y: c(r), w: u, h: d });
      },
      _ = (e = `picture`) => l.push({ kind: `image`, x: 0, y: 0, w: t, h: n, label: e, frame: !1 }),
      v = (e, r, i, a) => {
        let o = s(e);
        (p(o, o, t - o * 2, n - o * 2, { lw: Math.max(1, s(r)), color: i }),
          a && p(o + s(1.3), o + s(1.3), t - (o + s(1.3)) * 2, n - (o + s(1.3)) * 2, { lw: Math.max(1, s(r)), color: i }));
      },
      y = (e, t, n, r) => l.push({ kind: `fbox`, shape: `ellipse`, x: e, y: t, w: n, h: n, fill: r, stroke: r, sw: 0 }),
      b = (e, t) => u(e, { lh: 1.15, ...t }),
      x = (e, n, r) => b(e, { align: `center`, x: s(r.m || 6), w: t - s(r.m || 6) * 2, y: c(n), ...r });
    if (e === `c-sceneggiature`) {
      h(`#000000`);
      let e = g(59.3, 33.4, 1, `picture`, { x: s(3.8) });
      (b(`Name Surname`, { font: r, weight: 700, size: d(4.9), color: `#ffffff`, x: s(3.8), y: e.y - d(4.9) * 2.6 }),
        b(`The Title of the Book`, { font: r, size: d(4.9), color: `#ffffff`, x: s(3.8), y: e.y - d(4.9) * 1.4 }),
        b(
          `a caption in two short lines
under the picture`,
          { font: r, size: d(2.65), color: `#ffffff`, x: s(3.8), y: e.y + e.h + s(3.4) },
        ),
        y(t - s(3.8) - s(7.6), n - s(3.8) - s(7.6), s(7.6), `#ffffff`));
    } else if (e === `c-griglia`) {
      h(`#C69A56`);
      let e = `#1A1206`;
      (b(`Name Surname`, { font: r, size: d(3), color: e, x: s(6.5), y: c(5) }),
        b(
          `THE TITLE OF THE
BOOK IN CAPITALS`,
          { font: r, weight: 700, size: d(5.4), color: e, x: s(6.5), y: c(5) + d(3) * 1.6, lh: 1.08 },
        ),
        x(`edited by Name Surname`, 24, { font: r, size: d(2.5), color: e }),
        x(`with an introduction by Name Surname`, 27, { font: r, size: d(2.5), color: e }),
        g(84, 33, 0.66, `picture, repeated`, { grid: { cols: 3, rows: 4, gap: Math.round(s(1)) } }),
        b(`Publisher`, { font: r, size: d(2.4), color: e, align: `right`, x: t - s(6.5) - s(40), w: s(40), y: c(94) }),
        y(s(6.5), n - s(6.5) - s(9), s(9), e));
    } else if (e === `c-filetto`) {
      h(`#FCFBF7`);
      let e = `#1C1CC8`;
      (v(4.8, 0.15, e),
        x(`NAME SURNAME`, 17, { font: i, size: d(3.2), color: e, letter: d(3.2) * 0.06 }),
        x(
          `THE TITLE
OF THE BOOK`,
          30,
          { font: i, size: d(4.6), color: e, letter: d(4.6) * 0.06, lh: 1.2 },
        ),
        x(`novel`, 44, { font: i, italic: !0, size: d(2.3), color: e }),
        y((t - s(7)) / 2, c(62), s(7), e),
        x(`Publisher`, 88, { font: i, size: d(2.5), color: `#16161C` }));
    } else if (e === `c-biblioteca`) {
      h(`#E9524C`);
      let e = `#131313`;
      (v(2.6, 0.2, e),
        x(`Series Name`, 3.6, { font: a, size: d(2.8), color: `#ffffff` }),
        f(s(2.6), c(3.6) + d(2.8) * 1.6, t - s(2.6), c(3.6) + d(2.8) * 1.6, { lw: Math.max(1, s(0.2)), color: `#ffffff` }),
        x(`Name Surname`, 22, { font: a, size: d(3.2), color: e }),
        x(
          `THE TITLE OF
THE BOOK`,
          28,
          { font: a, weight: 700, size: d(5), color: e, letter: d(5) * 0.02, lh: 1.14 },
        ),
        y((t - s(22)) / 2, c(50), s(22), e),
        x(`PUBLISHER`, 90, { font: a, size: d(3), color: e, letter: d(3) * 0.08 }));
    } else if (e === `c-struzzi`) {
      h(`#F0EDE4`);
      let e = `#141414`;
      (y(s(7), s(7), s(9), e),
        p(s(7) + s(9) + s(2.5), c(4.8) - s(1), s(36), d(2.4) + s(2), { lw: Math.max(1, s(0.2)), color: e }),
        b(`SERIES NAME`, { font: r, weight: 700, size: d(2.4), color: e, letter: d(2.4) * 0.04, x: s(7) + s(9) + s(3.5), y: c(4.8) }),
        x(`Name Surname`, 21, { font: r, weight: 700, size: d(4.4), color: e }),
        x(`The Title of the Book`, 26, { font: r, weight: 700, size: d(4.4), color: e, lh: 1.18 }));
      let n = s(62);
      (p((t - n) / 2, c(33), n, n * 0.55, { lw: Math.max(1, s(0.14)), color: e }),
        x(`PUBLISHER`, 78, { font: r, weight: 700, size: d(2.4), color: e, letter: d(2.4) * 0.06 }));
    } else if (e === `c-documents`) {
      h(`#FFFFFF`);
      let e = `#141414`;
      (v(3.4, 0.12, e),
        x(`Name Surname`, 11, { font: i, size: d(3.6), color: e }),
        x(`The Title of the Book`, 17, { font: i, weight: 700, size: d(5.6), color: e, lh: 1.14 }),
        g(42, 38, 1, `figure`),
        x(`Publisher`, 89, { font: i, size: d(2.8), color: e }));
    } else if (e === `c-targhetta`) {
      _();
      let e = s(74),
        n = (t - e) / 2,
        i = c(46),
        a = d(3) * 2.4;
      (m(n, i, e / 2, a, { fill: `#F2DE2B`, stroke: `#111111`, sw: 2 }),
        m(n + e / 2, i, e / 2, a, { fill: `#0A0A0A`, stroke: `#111111`, sw: 2 }),
        b(`TITLE`, { font: r, weight: 700, size: d(3), color: `#111111`, align: `center`, x: n, w: e / 2, y: i + a * 0.28, letter: d(3) * 0.18 }),
        b(`AUTHOR`, { font: r, weight: 700, size: d(3), color: `#FFFFFF`, align: `center`, x: n + e / 2, w: e / 2, y: i + a * 0.28, letter: d(3) * 0.18 }),
        x(`photograph by Name Surname`, 92, { font: r, size: d(1.7), color: `#ffffff` }));
    } else if (e === `c-quaderno`) {
      h(`#0B0B0B`);
      let e = `#F4F2ED`;
      (v(2.4, 0.12, e, !0),
        x(`SERIES NAME`, 6.2, { font: i, size: d(2.1), color: e, letter: d(2.1) * 0.09 }),
        f(s(22), c(6.2) - s(1), t - s(22), c(6.2) - s(1), { lw: 1, color: e }),
        f(s(22), c(6.2) + d(2.1) * 1.5, t - s(22), c(6.2) + d(2.1) * 1.5, { lw: 1, color: e }));
      let r = g(40, 13, 1.05, `figure`);
      (p(r.x, r.y, r.w, r.h, { lw: 1, color: e }),
        x(`Name Surname`, ((r.y + r.h + s(4.8)) / n) * 100, { font: i, size: d(2.6), color: e }),
        x(
          `THE TITLE
OF THE BOOK`,
          ((r.y + r.h + s(4.8) + d(2.6) * 1.8) / n) * 100,
          { font: i, size: d(4), color: e, letter: d(4) * 0.05, lh: 1.24 },
        ),
        x(`PUBLISHER`, 84, { font: i, size: d(2.2), color: e, letter: d(2.2) * 0.08 }));
    } else if (e === `c-verticale`) {
      h(`#FBFBF9`);
      let e = `#141414`;
      (b(
        `Name
Surname`,
        { font: r, weight: 700, size: d(3.6), color: e, x: s(6), y: c(5), lh: 1.05 },
      ),
        b(
          `The Title
of the Book`,
          { font: r, weight: 700, size: d(3.6), color: e, x: s(52), y: c(5), lh: 1.05 },
        ),
        g(88, 24, 1.28));
    } else if (e === `c-polaroid`) {
      h(`#F7F5F0`);
      let e = `#101010`,
        n = s(86),
        i = (t - n) / 2,
        a = c(4),
        o = Math.min(n * 1.12, c(70));
      (m(i, a, n, o, { fill: `#ffffff`, sx: 0, sy: 4, sblur: 12, scolor: `rgba(0,0,0,0.18)` }),
        l.push({ kind: `image`, x: i + s(2.2), y: a + s(2.2), w: n - s(4.4), h: o - s(2.2) - s(9), label: `photograph`, frame: !1 }),
        x(`THE TITLE OF THE BOOK`, 80, { font: r, weight: 700, size: d(5.6), color: e, lh: 1.08 }),
        x(`Name Surname`, 93, { font: r, size: d(2.4), color: e }));
    } else if (e === `c-lapide`) {
      h(`#0A0A0A`);
      let e = `#C9231C`;
      (x(`THE TITLE`, 3, { font: o, weight: 700, size: d(11), color: e, lh: 1.02, m: 5 }),
        g(90, 19, 0.7),
        x(`NAME SURNAME`, 86, { font: o, weight: 700, size: d(9), color: e, m: 5 }));
    } else if (e === `c-vuoto`) {
      h(`#8D8D8B`);
      let e = `#F2F2F0`;
      (x(`FIRST`, 3, { font: r, weight: 700, size: d(19), color: e, m: 4, fx: { hollow: !0, outline: Math.max(2, s(0.5)), ocolor: e } }),
        g(100, 33, 0.48, `picture, black and white`, { x: 0 }),
        x(`SECOND`, 76, { font: r, weight: 700, size: d(19), color: e, m: 4, fx: { hollow: !0, outline: Math.max(2, s(0.5)), ocolor: e } }));
    } else if (e === `c-inchiostro`)
      (h(`#050505`),
        x(`The Title`, 5, { font: i, weight: 700, size: d(10), color: `#D3261B`, lh: 1.02 }),
        g(40, 24, 1.16, `painting`),
        x(`Name Surname`, 76, { font: i, weight: 700, size: d(7), color: `#FFFFFF` }));
    else if (e === `c-sussurro`)
      (_(),
        x(`The Title of the Book`, 47, { font: r, weight: 700, size: d(2.6), color: `#ffffff` }),
        b(
          `Name Surname
photograph by Name Surname`,
          { font: r, size: d(1.6), color: `#ffffff`, align: `right`, x: t - s(5) - s(50), w: s(50), y: c(4), lh: 1.3 },
        ));
    else if (e === `c-fluo`) {
      _();
      let e = `#F0179B`;
      (b(`THE TITLE`, { font: r, weight: 700, size: d(12), color: e, x: s(5), y: c(60), letter: d(12) * 0.04 }),
        b(`a subtitle in one line`, { font: r, size: d(2.6), color: `#ffffff`, x: s(5), y: c(60) + d(12) * 1.15 }),
        b(`NAME SURNAME`, { font: r, weight: 700, size: d(3.8), color: e, x: s(5), y: c(60) + d(12) * 1.15 + d(2.6) * 1.8, letter: d(3.8) * 0.1 }),
        b(`photograph by Name Surname`, { font: r, size: d(1.7), color: `#ffffff`, x: s(5), y: n - s(5) - d(1.7) * 1.4 }),
        y(t - s(5) - s(5.5), n - s(5) - s(5.5), s(5.5), `#ffffff`));
    } else if (e === `c-didascalia`)
      (_(),
        x(`THE TITLE OF THE BOOK`, 24, { font: r, weight: 700, size: d(2), color: `#ffffff`, letter: d(2) * 0.04, m: 22 }),
        x(
          `a short subtitle, in two lines, set
quietly under the title`,
          24 + ((d(2) * 1.8) / n) * 100,
          { font: r, size: d(1.8), color: `#ffffff`, lh: 1.35, m: 22 },
        ),
        x(`Name Surname`, 24 + ((d(2) * 5.2) / n) * 100, { font: r, size: d(1.8), color: `#ffffff`, m: 22 }));
    else if (e === `c-finestra`) {
      h(`#3BD425`);
      let e = g(80, 16, 0.86);
      (b(`The Title of the Book`, { font: r, size: d(2.6), color: `#ffffff`, align: `right`, x: e.x + s(2), w: e.w - s(4), y: e.y + s(2) }),
        b(`Publisher`, { font: r, size: d(2.1), color: `#101010`, x: s(7), y: c(92) }),
        y(t - s(7) - s(6), c(92) - s(1), s(6), `#101010`));
    } else if (e === `c-profumo`)
      (_(),
        b(
          `THE TITLE
OF THE BOOK`,
          { font: r, weight: 700, size: d(9), color: `#ffffff`, x: s(5), y: c(66), lh: 1.02 },
        ),
        x(`a subtitle in one line`, 92, { font: r, size: d(2.9), color: `#ffffff` }));
    else if (e === `c-condensato`) {
      h(`#F2F0E9`);
      let e = `#141414`;
      (b(`Name Surname`, { font: o, weight: 700, size: d(4.6), color: e, x: s(8), y: c(7) }),
        x(`The Title of the Book`, 34, { font: o, size: d(3.6), color: e, lh: 1.5, m: 8 }),
        x(`a subtitle in one line`, 34 + ((d(3.6) * 1.6) / n) * 100, { font: o, size: d(3.6), color: e, m: 8 }),
        x(`and a second line`, 34 + ((d(3.6) * 3.1) / n) * 100, { font: o, size: d(3.6), color: e, m: 8 }),
        b(`Publisher`, { font: o, weight: 700, size: d(4.6), color: e, x: s(8), y: c(87) }),
        y(t - s(8) - s(7), c(87), s(7), e));
    } else if (e === `c-angolo`)
      (_(),
        b(
          `The Title of the Book
Name Surname`,
          { font: r, size: d(2.2), color: `#ffffff`, align: `right`, x: t - s(5) - s(60), w: s(60), y: c(4), lh: 1.3 },
        ));
    else if (e === `c-fuoristrada`)
      (_(),
        b(`Name Surname`, { font: r, weight: 700, size: d(5.6), color: `#ffffff`, x: s(5.5), y: c(46) }),
        b(`Title`, {
          font: r,
          weight: 700,
          italic: !0,
          size: d(30),
          color: `#ffffff`,
          x: s(4),
          y: c(52),
          lh: 1,
          fx: { outline: Math.max(2, s(0.6)), ocolor: `#0A0A0A`, shadowX: s(1.8), shadowY: s(1.8), sblur: 0, scolor: `#0A0A0A` },
        }));
    else if (e === `c-almanacco`) {
      _();
      let e = (t - s(10) - s(2.4) * 3) / 4;
      ([
        `FIRST COLUMN OF
SMALL CAPITALS
IN FOUR LINES
OF TEXT`,
        `SECOND COLUMN
WITH A FEW
MORE WORDS
IN IT`,
        `THIRD COLUMN
OF THE SAME
KIND OF
TEXT`,
        `FOURTH AND
LAST COLUMN
CLOSING THE
ROW`,
      ].forEach((t, n) => b(t, { font: r, weight: 700, size: d(1.6), color: `#ffffff`, x: s(5) + n * (e + s(2.4)), w: e, y: c(5), lh: 1.45 })),
        x(`TITLE`, 60, { font: r, weight: 700, size: d(22), color: `#ffffff`, m: 4, lh: 1 }),
        b(`NAME SURNAME`, { font: r, weight: 700, size: d(1.7), color: `#ffffff`, x: s(5), y: c(92), letter: d(1.7) * 0.05 }),
        b(`PUBLISHER`, { font: r, weight: 700, size: d(1.7), color: `#ffffff`, align: `right`, x: t - s(5) - s(40), w: s(40), y: c(92), letter: d(1.7) * 0.05 }));
    } else
      e === `c-insegna`
        ? (h(`#A81F16`),
          x(
            `The Title
of the Book`,
            30,
            { font: r, weight: 700, italic: !0, size: d(12), color: `#62D6F2`, lh: 1.3, m: 6, fx: { outline: Math.max(3, s(1.2)), ocolor: `#FFFFFF` } },
          ))
        : e === `c-respiro` && (_(), x(`The Title   a subtitle   Name Surname`, 47, { font: r, size: d(2.4), color: `#ffffff`, m: 6 }));
  } else if (e.startsWith(`k-`)) {
    let r = t / 1920,
      i = n / 1080,
      a = 58 * r,
      o = 16 * r,
      d = (t - a * 2 - o * 5) / 6,
      p = (e) => a + e * (d + o),
      m = (e, t) => d * t + o * (t - 1),
      h = Bt,
      g = Ht,
      _ = 19 * Math.min(r, i),
      v = 13 * Math.min(r, i),
      y = (e, t, n, r, i = {}) => u(e, { font: h, size: _, lh: 1.45, color: s, x: t, y: n, w: r, ...i }),
      b = (e, t, n, r, i = {}) => u(e, { font: h, size: v, lh: 1.35, color: s, x: t, y: n, w: r, ...i }),
      x = (e, t, n, r, i = `picture`) => l.push({ kind: `image`, x: e, y: t, w: n, h: r, label: i, frame: !1 }),
      S = (e) => {
        (b(e.toUpperCase(), a, 46 * i, m(0, 3)), b(`PROJECT`, t - a - m(0, 2), 46 * i, m(0, 2), { align: `right` }));
      },
      C = (e) => u(String(e), { font: h, size: 15 * Math.min(r, i), color: s, x: a, y: n - 52 * i, w: 60 * r }),
      w = (e, t) => e + ` ` + t,
      T = `The first element of the work is the light of noon. The film leaves the night behind and keeps the rooms as the negative space where the light is kept out, while the exteriors are its territory. Whatever still moves in these places moves under it.`,
      ee = `The houses are kept clean to a degree that goes beyond hygiene: a matter of heat, of dignity and above all of appearance, and it intensifies the moment a camera is present.`,
      te = `Each scene follows a short written instruction that the figures carry out without comment.`;
    if (e === `k-cover`) {
      let e = t * 0.36;
      u(
        `ON THE PHOTOGRAPHIC
AND FILMIC DIRECTION OF
AN UNTITLED PROJECT`,
        { font: g, weight: 700, size: 46 * Math.min(r, i), lh: 1.22, upper: !0, align: `center`, x: (t - e) / 2, y: n * 0.105, w: e, color: s },
      );
      let a = t * 0.2,
        o = n * 0.31;
      x((t - a) / 2, n * 0.42, a, o, `figure`);
      let c = t * 0.46,
        l = (t - c) / 2;
      [`Working draft`, `Publisher`, `Place and area`, `Month 2026`].forEach((e, t) =>
        u(e, { font: g, size: 15 * Math.min(r, i), color: s, align: `center`, x: l + (c / 4) * t, y: n * 0.865, w: c / 4 }),
      );
    } else if (e === `k-text`)
      (S(`introduction`),
        y(
          w(`1.1`, T) +
            `

` +
            w(`1.2`, ee),
          p(0),
          210 * i,
          d,
        ),
        y(
          w(`1.3`, T) +
            `

` +
            w(`1.4`, ee),
          p(1),
          120 * i,
          d,
        ),
        y(
          w(`1.5`, T) +
            `

` +
            w(`1.6`, te + ` ` + ee),
          p(2),
          120 * i,
          d,
        ),
        y(w(`1.7`, ee + ` ` + te), p(3), 520 * i, d),
        y(te + ` ` + ee, p(4), 520 * i, d),
        x(p(3), 120 * i, m(3, 3), 330 * i, `picture`),
        b(`Overexposed, with artifacts. Distortion and high frequencies of the track.`, p(5), 480 * i, d),
        x(p(0), 690 * i, d, 300 * i, `detail`),
        b(`Detail. Chandelier.`, p(0), 1e3 * i, d),
        C(1));
    else if (e === `k-bleed`) (x(0, 0, t, n, `picture, full page`), b(`Still from the film, one line of caption.`, a, n - 50 * i, m(0, 3), { color: `#d8d8d8` }));
    else if (e === `k-figures`)
      (S(`space`),
        y(
          w(`2.1`, ee) +
            `

` +
            w(`2.2`, te) +
            `

` +
            w(`2.3`, ee),
          p(0),
          210 * i,
          d,
        ),
        y(`The look is far from these territories and from the practices that went before them. ` + ee, p(1), 120 * i, d),
        y(w(`2.4`, T), p(1), 600 * i, d),
        x(p(2), 120 * i, m(2, 2), 420 * i, `picture`),
        b(`Caption of the first picture, in two short lines.`, p(2), 552 * i, m(2, 2)),
        x(p(4), 120 * i, m(4, 2), 780 * i, `picture`),
        C(2));
    else if (e === `k-grid`) {
      (S(`references`),
        y(w(`3.1`, T), p(0), 210 * i, d),
        y(
          w(`3.2`, ee) +
            `

` +
            w(`3.3`, te),
          p(1),
          120 * i,
          d,
        ),
        y(w(`3.4`, T + ` ` + te), p(2), 120 * i, d));
      let e = m(3, 1),
        t = 300 * i;
      for (let n = 0; n < 2; n++) for (let r = 0; r < 3; r++) x(p(3 + r), 120 * i + n * (t + 60 * i), e, t, `figure`);
      (b(`Name Surname`, p(3), 120 * i + t + 10 * i, e), b(`Name Surname`, p(3), 120 * i + t * 2 + 70 * i, e), C(3));
    } else if (e === `k-stills`) {
      (S(`editing`),
        y(
          w(`5.1`, ee) +
            `

` +
            w(`5.2`, te),
          p(0),
          210 * i,
          d,
        ),
        y(w(`5.3`, T), p(1), 120 * i, d));
      let e = m(2, 3),
        t = 200 * i;
      (x(p(2), 230 * i, e, t, `stills`),
        b(
          `Overlapping frames.
The same room, three times.`,
          p(5),
          230 * i,
          d,
        ),
        x(p(2), 560 * i, e, t, `stills`),
        b(
          `The second strip,
the light changes.`,
          p(5),
          560 * i,
          d,
        ),
        C(5));
    } else if (e === `k-table`) {
      S(`production`);
      let e = p(0),
        t = m(0, 3),
        n = 34 * i,
        a = 130 * i,
        l = [0.18, 0.3, 0.22, 0.3];
      for (let i = 0; i <= 7; i++) f(e, a + i * n, e + t, a + i * n, { lw: Math.max(1, 1 * r), color: c });
      let g = [`Kit`, `Body`, `Support`, `Assigned to`];
      for (let o = 0; o < 7; o++) {
        let s = e;
        l.forEach((e, c) => {
          (b(o === 0 ? g[c] : [`Item`, `Camera`, `Tripod`, `Name`][c] + ` ` + o, s + 4 * r, a + o * n + 9 * i, t * e - 8 * r, o === 0 ? { weight: 700 } : {}),
            (s += t * e));
        });
      }
      (u(`Capture checklist`, { font: h, size: _, weight: 700, color: s, x: e, y: a + 7 * n + 70 * i, w: d }),
        y(
          [te, ee, te].join(`

`),
          e,
          a + 7 * n + 110 * i,
          d,
        ),
        x(p(1) + o, a + 7 * n + 110 * i, m(1, 2) - o, 320 * i, `picture`),
        C(7));
    } else if (e === `k-end`) {
      let e = t * 0.08,
        a = n * 0.22;
      (x(t * 0.29, (n - a) / 2, e, a, `portrait`),
        u(`NUMBER 0000`, { font: h, size: 9 * Math.min(r, i), color: s, x: t * 0.29 + e + 12 * r, y: (n - a) / 2 + 4 * i, w: 120 * r, letter: 2 * r }),
        u(`Mark`, { font: h, weight: 700, size: 44 * Math.min(r, i), color: s, x: t * 0.62, y: n / 2 - 26 * i, w: t * 0.25 }));
    }
  } else if (e.startsWith(`t-`)) {
    let r = `Helvetica Neue`,
      o = `Times New Roman`,
      s = `Inter Tight`,
      c = `IBM Plex Mono`,
      l = S * 0.45,
      p = t - l * 2;
    if (e === `t-timeline`) {
      (m(0, 0, t, n, { fill: `#000000` }),
        u(`Name Surname is an architect and educator, director of a small studio and assistant professor at a school of architecture.`, {
          font: r,
          weight: 600,
          size: 30 * i,
          lh: 1.12,
          color: `#ffffff`,
          x: l,
          y: l,
          w: p * 0.8,
        }),
        u(`Index of selected work, 2012 to 2026: projects, writing, exhibitions, talks`, {
          font: r,
          size: 22 * i,
          lh: 1.15,
          color: `#9a9a9a`,
          x: l,
          y: l + 118 * i,
          w: p * 0.8,
        }));
      let e = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
        a = n * 0.27,
        o = n - l,
        s = p / (e.length - 0.4),
        c = (e) => l + e * s;
      (e.forEach((e, t) => {
        (u(String(e), { font: r, size: 20 * i, color: `#ffffff`, x: c(t), y: a - 30 * i }), f(c(t), a, c(t), o, { lw: 1 * i, color: `#3a3a3a` }));
      }),
        f(l, a, t - l, a, { lw: 1.5 * i, color: `#ffffff` }),
        [
          [0, 7.5, 0],
          [1.1, 2.6, 1],
          [3.8, 4.7, 2],
          [4.8, 6.3, 2],
          [5.4, 7.5, 3],
        ].forEach(([e, t, n]) => m(c(e), a + 22 * i + n * 30 * i, (t - e) * s, 20 * i, { fill: `#ff0000` })),
        u(`Major 26`, { font: r, size: 20 * i, color: `#ff0000`, x: l, y: a + 160 * i }),
        [
          [0.2, `Revolution house`],
          [1.3, `Exhibition catalogue`],
          [2.2, `Graduated, master in architecture`],
          [3.4, `House in a garden`],
          [4.4, `Book award, special mention`],
          [5.5, `Prize nominee, best of practice`],
          [6.4, `Architecture of almost`],
          [0.9, `House within a house`],
          [3, `Speculations on timber`],
        ].forEach(([e, n], o) => {
          let s = c(e),
            d = a + 200 * i + (o % 5) * 50 * i + (o >= 5 ? 22 * i : 0);
          (m(s - 6 * i, d + 6 * i, 12 * i, 12 * i, { fill: `#ff0000`, shape: `ellipse` }),
            u(n, { font: r, weight: 600, size: 20 * i, lh: 1.1, color: `#ffffff`, x: s + 12 * i, y: d, w: Math.min(p * 0.34, t - l - s - 12 * i) }));
        }),
        u(`Selected entries with a year, a place and a short note, kept small and grey as in an index`, {
          font: r,
          size: 18 * i,
          lh: 1.2,
          color: `#9a9a9a`,
          x: l,
          y: o - 50 * i,
          w: p * 0.6,
        }));
    } else if (e === `t-dotted`) {
      u(`Firstname.Lastname.studio`, { font: o, size: 40 * i, lh: 1, color: `#000000`, x: l * 0.6, y: l * 0.6 });
      let e = (a ? 0.058 : 0.086) * t,
        r = n * 0.12,
        s = (n, i) => {
          (u(n, { font: o, size: e, lh: 0.95, color: `#000000`, x: t * i, y: r, extra: { clipPage: !0 } }), (r += e * 0.98));
        };
      (s(`GG01.Lorem.Furniture.`, 0.12),
        s(`Bench.`, 0.04),
        s(`Steel304.Brushed`, 0.07),
        s(`160x40x40.Venice.`, 0.15),
        s(`2025`, 0.5),
        (r += e * 1.1),
        s(`GG02.Ipsum.`, 0.04),
        s(`Furniture.Stool.`, 0.36),
        s(`Oak.Oiled.`, 0.2),
        s(`45x45x30.Milan.`, 0.09));
    } else if (e === `t-nav`) {
      let e = 26 * i;
      (u(`Name Surname`, { font: o, size: e, x: l, y: l }),
        u(`About`, { font: o, size: e, align: `center`, x: t / 2 - 150 * i, w: 300 * i, y: l }),
        u(`Contact`, { font: o, size: e, align: `right`, x: t - l - 300 * i, w: 300 * i, y: l }),
        d(t * 0.3, n * 0.11, t * 0.4, n * 0.52, `poster`, !1),
        d(t * 0.335, n * 0.64, t * 0.33, n * 0.36, `picture`, !1));
    } else if (e === `t-strip`) {
      let e = 24 * i,
        r = `EB Garamond`;
      (u(`Name Surname`, { font: r, size: e, x: l * 0.6, y: l * 0.5 }),
        [
          [`work`, 0.6],
          [`info`, 0.72],
          [`email`, 0.83],
        ].forEach(([n, i]) => u(n, { font: r, size: e, x: t * i, y: l * 0.5 })),
        u(`instagram`, { font: r, size: e, align: `right`, x: t - l * 0.6 - 200 * i, w: 200 * i, y: l * 0.5 }),
        m(0, n * 0.07, t, n * 0.6, { fill: `#000000` }),
        d(t * 0.04, n * 0.14, t * 0.42, n * 0.45, `publication`, !1),
        d(t * 0.5, n * 0.12, t * 0.46, n * 0.48, `publication`, !1),
        d(0, n * 0.71, t, n * 0.29, `picture`, !1));
    } else if (e === `t-caption`) {
      let e = 84 * i,
        r = 22 * i;
      (u(`SURNAME`, { font: s, weight: 700, size: e, lh: 1, letter: -0.01 * e, x: -t * 0.07, y: l * 0.5, extra: { clipPage: !0 } }),
        u(`NAME S`, { font: s, weight: 700, size: e, lh: 1, letter: -0.01 * e, x: t * 0.46, y: l * 0.5, extra: { clipPage: !0 } }),
        u(`CV   About   Instagram   Email`, { font: s, weight: 500, size: r, align: `right`, x: t - l - 520 * i, w: 520 * i, y: l * 0.5 + e * 1.08 }));
      let a = n * 0.13,
        o = n * 0.47;
      (d(t * 0.05, a, t * 0.41, o, `work`, !1),
        d(t * 0.47, a, t * 0.48, o, `work`, !1),
        u(`001   Turf War`, { font: s, weight: 500, size: r, x: t * 0.05, y: a + o + 14 * i }),
        u(`Spring 2026`, { font: s, weight: 500, size: r, color: `#999999`, x: t * 0.25, y: a + o + 14 * i }),
        u(`002   Down to Dusk`, { font: s, weight: 500, size: r, x: t * 0.47, y: a + o + 14 * i }),
        u(`Fall 2025`, { font: s, weight: 500, size: r, color: `#999999`, x: t * 0.71, y: a + o + 14 * i }),
        d(t * 0.27, n * 0.7, t * 0.23, n * 0.3, `work`, !1),
        d(t * 0.51, n * 0.7, t * 0.21, n * 0.3, `work`, !1),
        u(`NAMECORP© 2026`, { font: s, weight: 500, size: 16 * i, x: l, y: n - l - 16 * i }));
    } else if (e === `t-columns`) {
      let e = l,
        a = t * 0.27,
        o = t * 0.31,
        s = t * 0.38,
        c = t * 0.72,
        p = t - l - t * 0.72,
        m = 22 * i,
        h = 17 * i,
        g = (e, t, n) => {
          (u(`works`, { font: r, size: m, x: e, y: l, w: t }), f(e, l + 32 * i, e + t, l + 32 * i, { lw: 1.5 * i, color: `#000000` }));
          let a = l + 44 * i;
          [
            [`Nonfinito coffee`, `2026.8, interior design`],
            [`Sidewinder`, `2026.6, magazine interview`],
            [`Pastel teacups`, `2026.2, exhibition design`],
            [`Water office`, `2025.11, interior design`],
            [`A small library for children`, `2025.9, workshop`],
            [`Market building`, `2025.4, renovation`],
            [`Apartment in the hills`, `2024.12, interior design`],
          ].forEach(([o, s]) => {
            (u(o, { font: r, weight: 300, size: m, italic: n, color: `#222222`, x: e, y: a, w: t }),
              u(s, { font: r, weight: 300, size: h, color: `#8a8a8a`, x: e, y: a + m * 1.25, w: t }),
              (a += m * 1.25 + h * 1.3 + 12 * i),
              f(e, a - 6 * i, e + t, a - 6 * i, { lw: 1 * i, color: `#000000` }));
          });
        };
      (g(e, a, !1),
        g(c, p, !0),
        d(o, l, s, n * 0.44, `picture`, !1),
        u(`name, installation`, { font: r, weight: 300, size: h, align: `center`, color: `#666666`, x: o, w: s, y: l + n * 0.44 + 10 * i }),
        d(o, n * 0.53, s, n * 0.47 - l, `picture`, !1));
    } else if (e === `t-list`)
      (u(
        `NAME SURNAME
CONTACT FORM
+00 (0) 00 000 00 00


WORK 01
WORK 02
WORK 03
WORK 04
WORK 05
WORK 06
WORK 07
WORK 08
WORK 09
WORK 10
WORK 11
WORK 12
WORK 13

WRITINGS

ONLY THAT WHICH NEVER
SLEEPS CAN BE TRACED

SIGNS OF THE TIMES

YOU AND I?`,
        { font: r, weight: 500, size: 24 * i, lh: 1, upper: !0, x: l, y: l, w: t * 0.42 },
      ),
        d(t * 0.64, n * 0.66, t * 0.3, n * 0.3, `picture`, !1));
    else if (e === `t-data`) {
      let e = (a ? 0.05 : 0.084) * t;
      (u(`(A)`, { font: s, weight: 500, size: 28 * i, align: `center`, x: t / 2 - 60 * i, w: 120 * i, y: l * 0.6 }),
        u(
          `1850 5.3 km² (5:30)
1900 4.4 km² (4:40)
1950 3.7 km² (4:10)
2000 3.2 km² (3:20)
2050 1.0 km² (1:00)
2100 0.2 km² (0:20)`,
          { font: s, weight: 500, size: e, lh: 1, letter: -0.05 * e, x: l, y: l * 0.6 + 50 * i, w: p },
        ));
      let r = l * 0.6 + 50 * i + e * 6 + 24 * i;
      d(t * 0.3, r, t * 0.4, n * 0.14, `picture`, !1);
      let o = 20 * i,
        c = o * 1.35,
        m = r + n * 0.14 + 30 * i;
      [
        [
          `1850 →`,
          `The end of the little ice age. The glacier reaches its widest extent.`,
          `5.3 km²
75 m
397.2 Mio m³
−2.0° C`,
        ],
        [
          `1950 →`,
          `The glacier shrinks slowly but without pause, a reaction to the warming.`,
          `3.7 km²
63 m
231.4 Mio m³
−1.0° C`,
        ],
        [
          `2050 →`,
          `The ice has been melting fast for years and cannot be saved.`,
          `1.0 km²
14 m
28 Mio m³
1.3° C`,
        ],
      ].forEach(([e, r, a]) => {
        if (!(m + c * 4 > n - l)) {
          (u(e, { font: s, weight: 500, size: o, lh: 1.35, x: l, y: m }),
            u(r, { font: s, weight: 500, size: o, lh: 1.35, x: l + 90 * i, y: m, w: p * 0.4 }),
            u(
              `Area →
Thickness →
Volume →
Temperature →`,
              { font: s, weight: 500, size: o, lh: 1.35, x: t * 0.56, y: m },
            ),
            u(a, { font: s, weight: 500, size: o, lh: 1.35, x: t * 0.76, y: m }));
          for (let e = 1; e <= 4; e++) f(l, m + c * e - 3 * i, t - l, m + c * e - 3 * i, { lw: 1 * i, color: `#000000` });
          m += c * 4 + 26 * i;
        }
      });
    } else if (e === `t-grey`) {
      m(0, 0, t, n, { fill: `#e6e6e6` });
      let e = 21 * i,
        a = p * 0.47;
      (u(
        `→ Name Surname
→ The name of the practice

→ On going`,
        { font: r, size: e, lh: 1.3, color: `#161616`, x: l, y: l, w: a },
      ),
        u(
          `A garden house, Seoul, South Korea, 2026
A room in the hills, Daegu, South Korea, 2026
Sausage project, Busan, South Korea, 2026
Quarter house, Seoul, South Korea, 2026

Paper Seoul, Seoul, South Korea, 2025
The unfolding atlas, Changwon, South Korea, 2025
Studio six, Seoul, South Korea, 2025
Bread and butter, Copenhagen, Denmark, 2025
Maple house, Seoul, South Korea, 2025
Little tree, Seoul, South Korea, 2025
Venice design pavilion, Venice, Italy, 2025
House of practice, The Hague, 2025
Aluminium lounge chair, Seoul, 2024`,
          { font: r, size: e, lh: 1.3, italic: !0, color: `#161616`, x: l, y: l + e * 1.3 * 5, w: a },
        ),
        u(
          `→ Name Surname (@handle)
mail@domain.com
+00 10 0000 0000

Based in Seoul, South Korea and Antwerp, Belgium`,
          { font: r, size: e, lh: 1.3, color: `#161616`, x: t / 2 + 10 * i, y: l, w: a },
        ),
        u(
          `Name Surname founded the practice in 2019, a design studio that works across interior architecture, furniture and the objects of a room. The work looks at materials and how a space can be read slowly. In 2023 the studio moved to Antwerp, where it keeps a small workshop and a reading room open to visitors.`,
          { font: r, size: e, lh: 1.3, color: `#161616`, x: t / 2 + 10 * i, y: l + e * 1.3 * 7, w: a },
        ));
    } else if (e === `t-red`) {
      m(0, 0, t, n, { fill: `#ff1500` });
      let e = 25 * i,
        a = { font: r, weight: 500, size: e, lh: 1.28, letter: -0.01 * e, color: `#ffffff`, x: l, w: p };
      (u(`(OSS) — matrix connects and expands all things, embracing the special and unfamiliar while we support and preserve the afterimages and ephemera of our time.`, {
        ...a,
        y: l,
      }),
        u(
          `Practice is rooted in work with a new generation of creators. Based in one city and working across many, we work with artists and practitioners across the globe, integrating visual direction, image production, concept development, exhibitions and publishing.

Special attention is given to the individuality of each creator we work with. Our network includes photographers, stylists, hair and makeup artists and creative directors.

Support is provided through full production services in any location: consulting, project management and production on set, through to the finished image.`,
          { ...a, y: l + e * 1.28 * 4 + 30 * i, ulFirst: !0 },
        ),
        u(
          `For general inquiries: mail@domain.com
For artist support inquiries: support@domain.com`,
          { ...a, y: n * 0.74 },
        ),
        u(
          `OSS  City +00 0 0000 0000
000, Street-ro, District, City`,
          { ...a, y: n - l - e * 1.28 * 2 },
        ));
    } else if (e === `t-blue`) {
      let e = 21 * i,
        t = { font: r, size: e, lh: 1.15, letter: -0.008 * e, color: `#0734ef` },
        a = (p - 16 * i) / 2;
      [
        [
          l,
          `Recent Archive`,
          `Title`,
          `Issue 547
March 2023`,
        ],
        [
          l + a + 16 * i,
          `Vintage Archive`,
          `Another Title`,
          `Issue 14
May 1996`,
        ],
      ].forEach(([e, r, o, s]) => {
        (u(`folio.`, { ...t, weight: 700, italic: !0, x: e, y: l * 0.6 }),
          u(`— ` + r, { ...t, italic: !0, x: e + 70 * i, y: l * 0.6 }),
          u(`(View All)`, { ...t, weight: 700, align: `right`, x: e + a - 140 * i, w: 140 * i, y: l * 0.6 }),
          d(e, l * 0.6 + 40 * i, a, n * 0.62, `magazine cover`, !1),
          u(o, { ...t, italic: !0, x: e, y: l * 0.6 + 52 * i + n * 0.62 }),
          u(s, { ...t, x: e + a * 0.52, y: l * 0.6 + 52 * i + n * 0.62, w: a * 0.48 }),
          d(e, n * 0.84, a, n * 0.16, `magazine cover`, !1));
      });
    } else if (e === `t-split`)
      (d(0, 0, t / 2, n, `photo`, !1),
        m(t * 0.75 - 10 * i, n / 2 - 30 * i, 20 * i, 13 * i, { fill: `#ffffff`, stroke: `#000000`, sw: Math.max(1, Math.round(1 * i)) }),
        u(`LOGIN_SEQUENCE();`, { font: c, size: 18 * i, upper: !0, align: `center`, letter: 0.72 * i, x: t / 2, w: t / 2, y: n / 2 - 6 * i }));
    else if (e === `t-stack`) {
      let e = `Roboto Condensed`,
        r = `VT323`,
        a = 19 * i,
        o = 36 * i;
      (u(`NAME`, { font: r, size: a, upper: !0, x: l * 0.6, y: l * 0.5 }),
        u(
          `FIRST
MIDDLE
LAST`,
          { font: e, weight: 700, size: 76 * i, lh: 0.86, upper: !0, x: l * 0.6, y: l * 0.5 + 26 * i, extra: { stretchX: 82 } },
        ));
      let s = t * 0.34,
        c = l * 0.5;
      (u(`FOR PORTFOLIO AND REQUESTS`, { font: r, size: a, x: s, y: c }),
        u(`MAIL@DOMAIN.COM`, { font: e, weight: 700, size: o, upper: !0, underline: !0, x: s + 30 * i, y: c + 20 * i }),
        (c += 90 * i),
        u(`INSTAGRAM`, { font: r, size: a, x: s, y: c }),
        u(`@HANDLE9000`, { font: e, weight: 700, size: o * 0.9, upper: !0, x: s + 110 * i, y: c + 22 * i }),
        (c += 78 * i));
      let p = s;
      ([1, 3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 1, 3, 1, 2, 2, 4, 1, 3, 1, 1, 2, 3, 1, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2].forEach((e, t) => {
        let n = e * 2.4 * i;
        (t % 2 == 0 && f(p + n / 2, c, p + n / 2, c + 80 * i, { lw: n, color: `#000000` }), (p += n + 2.4 * i));
      }),
        u(`FOR PROMOTIONAL USE ONLY`, { font: r, size: a * 0.9, x: s, y: c + 86 * i }),
        u(
          `COPYRIGHT © 2026
ALL RIGHTS RESERVED`,
          { font: r, size: a * 0.9, lh: 0.95, x: s, y: c + 124 * i },
        ),
        u(`INFORMATION`, { font: r, size: a, x: t * 0.8, y: l * 0.5 }),
        u(`ABOUT`, { font: e, weight: 700, size: o, underline: !0, x: t * 0.8, y: l * 0.5 + 20 * i }),
        d(t * 0.05, n * 0.33, t * 0.9, n * 0.67 - l * 0.5, `portrait`, !1));
    } else if (e === `t-table`) {
      m(0, 0, t, n, { fill: `#000000` });
      let e = 24 * i,
        r = 20 * i,
        a = `#ffffff`,
        o = { font: s, weight: 700, size: e, upper: !0, color: a },
        d = { font: c, size: r, lh: 1.25, color: a };
      (u(`NAME SURNAME`, { ...o, x: l, y: l }),
        u(`CV`, { ...o, x: t * 0.5, y: l }),
        u(`CONTACT`, { ...o, x: t * 0.74, y: l }),
        u(`UPCOMING & RECENT EXHIBITIONS`, { ...o, x: l, y: n * 0.1 }),
        u(`16. – 21. June 2026, Design Awards, Basel`, { ...d, x: l, y: n * 0.1 + 36 * i, w: p }));
      let h = [l, t * 0.37, t * 0.55],
        g = n * 0.21,
        _ = r * 1.25 * 2 + 14 * i;
      ([`PERSONAL PROJECTS`, `YEAR`, `TAGS`].forEach((e, t) => u(e, { ...o, x: h[t], y: g })),
        f(l, g + 36 * i, t - l, g + 36 * i, { lw: 1.5 * i, color: a }),
        [
          [`CLYMERA INC.`, `2022–ONGOING`, `technical installation, photography, video, research`],
          [`AEON`, `2018–ONGOING`, `documentary photography, 3d, installation`],
          [`SISYPHEAN`, `2023`, `performance, photography`],
          [`ENTITY`, `2024`, `3d scanning, animation, soundscape`],
          [`ALBEDO CITY`, `2023–2024`, `cyanotype, photography`],
          [`RUPTURE`, `2025`, `video`],
          [`AMBIVALENT`, `2017–2018`, `documentary photography`],
        ].forEach((e, r) => {
          let a = g + 48 * i + r * _;
          a + _ > n - l ||
            (u(e[0], { ...d, x: h[0], y: a, w: h[1] - h[0] - 16 * i }),
            u(e[1], { ...d, x: h[1], y: a }),
            u(e[2], { ...d, x: h[2], y: a, w: t - l - h[2] }),
            f(l, a + _ - 8 * i, t - l, a + _ - 8 * i, { lw: 1 * i, color: `#777777` }));
        }));
    } else if (e === `t-html`) {
      let e = (a ? 0.06 : 0.085) * t;
      (u(`yourname12.com`, { font: o, size: e, lh: 1.05, letter: -0.01 * e, color: `#000000`, x: l, y: l * 1.2 }),
        u(
          `reverie
reverie II
reverie III
appendages/badges
les entretiens
analects`,
          { font: o, size: e, lh: 1.05, letter: -0.01 * e, color: `#3e01ff`, underline: !0, x: l, y: l * 1.2 + e * 1.1 },
        ));
    } else if (e === `t-press`) {
      let e = 21 * i,
        r = { font: o, size: e, lh: 1.2, color: `#111111` },
        a = t * 0.19,
        s = t * 0.5,
        c = t * 0.72,
        f = t - l * 0.6 - c;
      (u(
        `The City & the City
Public image
clockwork
The Longest Sleep
Clover
Ball

Selected Works
Publications

Bibliography
Contact / CV`,
        { ...r, x: l * 0.6, y: l * 0.6, w: a - l * 0.6 - 14 * i },
      ),
        u(
          `Name Surname: Title of the Show
Gallery Name
March 31 – April 25, 2026`,
          { ...r, x: a, y: l * 0.6, w: s },
        ),
        d(a, l * 0.6 + e * 1.2 * 3 + 20 * i, s, n * 0.58, `work`, !1),
        u(
          `clockwork, 2026
Gelatin silver print on glossy baryta paper
30.3 × 31.1 cm
Framed 50.8 × 37.4 cm`,
          { ...r, size: e * 0.92, x: a, y: l * 0.6 + e * 1.2 * 3 + 34 * i + n * 0.58, w: s },
        ),
        d(a, n * 0.87, s, n * 0.13, `work`, !1),
        u(`Press Release`, { ...r, x: c, y: l * 0.6, w: f }),
        u(
          `The gallery is pleased to present a two person exhibition of the works of two artists. The show will feature sculptural works, new paintings and photographic installations. The ideas come from their experience in cities where common routes, sealed with seed pods and discarded objects, become the material.

Their work is a multidisciplinary practice, where works shift around sculpture, painting, poetry and performance, collecting the things that drift away from lines of objects and from the hands of others.`,
          { ...r, size: e * 0.92, x: c, y: l * 0.6 + e * 1.2 * 3 + 20 * i, w: f },
        ));
    } else if (e === `t-centre`) {
      let e = (a ? 46 : 62) * i;
      (u(
        `Young in Bern
Balkani
38,5 Grad
The Dog of the Sea
Anchovies and Red Wine
Motorways of Flowers
Second Row
Overflow
Rail`,
        { font: r, weight: 500, size: e, lh: 1, letter: -0.01 * e, align: `center`, x: l, w: p, y: n / 2 - (e * 9) / 2 - 20 * i },
      ),
        u(`Firstname Surname`, { font: `Great Vibes`, size: 46 * i, align: `center`, x: t / 2 - 260 * i, w: 520 * i, y: n - l - 100 * i }),
        u(`Mail   Instagram`, { font: o, size: 20 * i, underline: !0, align: `center`, x: t / 2 - 200 * i, w: 400 * i, y: n - l - 30 * i }));
    } else if (e === `t-ticker`) {
      let e = `#2aa937`,
        a = { font: r, weight: 700, upper: !0, color: e, lh: 1.05 };
      (u(`NAME'S`, { font: `Yellowtail`, size: 68 * i, color: e, x: l * 0.6, y: l * 0.2 }),
        u(`CURRENT  UPCOMING  ARCHIVE  ARTISTS  ABOUT  PRESS`, { ...a, size: 19 * i, letter: -0.19 * i, align: `right`, x: t * 0.3, w: t * 0.7 - l * 0.6, y: l * 0.45 }));
      let o = (t - l * 1.2) / 5;
      ([
        `UPCOMING:`,
        `FILM CLUB III`,
        `APR 17, 2026 &
APR 18, 2026`,
        `CURATED BY NAME SURNAME`,
        `CINEMA NAME
NEW YORK, NY`,
      ].forEach((e, t) => u(e, { ...a, size: 18 * i, letter: -0.18 * i, color: `#272727`, x: l * 0.6 + t * o, y: n * 0.17, w: o - 14 * i })),
        d(t * 0.13, n * 0.27, t * 0.74, n * 0.58, `video still`, !1),
        u(`NEW YORK, NEW YORK / INFO@DOMAIN.WORLD / @DOMAIN.WORLDWIDE / NEW YORK, NEW YORK / INFO@DOMAIN.WORLD / @DOMAIN.WORLDWIDE /`, {
          ...a,
          size: 24 * i,
          letter: -0.24 * i,
          x: -t * 0.06,
          y: n - l - 24 * i,
          w: t * 2.4,
          extra: { clipPage: !0 },
        }));
    }
  } else
    e === `emboss` &&
      u(`lorem`, { font: zt, weight: 500, size: 300 * i, align: `center`, w: C, x: S, y: n / 2 - 160 * i, letter: -0.035 * 300 * i, lh: 1, color: `#000000` });
  return (
    l.forEach((e, t) => {
      if ((e.kind === `text` && (e.text = It(e.text, t + 1)), delete e.keep, e.ulFirst)) {
        let t = [],
          n = 0;
        (e.text
          .split(
            `

`,
          )
          .forEach((e) => {
            let r = e.match(/^\s*(\S+)/);
            if (r) {
              let i = n + e.indexOf(r[1]);
              t.push({ s: i, e: i + r[1].length, underline: !0 });
            }
            n += e.length + 2;
          }),
          (e.extra = { ...(e.extra || {}), runs: t }),
          delete e.ulFirst);
      }
    }),
    l
  );
}
function Jt(e) {
  if (!e || typeof e != `string`) return null;
  let t;
  if ((t = e.match(/^#([0-9a-f]{3})$/i))) return [...t[1]].map((e) => parseInt(e + e, 16)).concat(1);
  if ((t = e.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i))) return [0, 2, 4].map((e) => parseInt(t[1].slice(e, e + 2), 16)).concat(t[2] ? parseInt(t[2], 16) / 255 : 1);
  if ((t = e.match(/^rgba?\(([^)]+)\)$/i))) {
    let e = t[1].split(`,`).map((e) => parseFloat(e));
    return [e[0], e[1], e[2], e[3] == null ? 1 : e[3]];
  }
  return null;
}
var Yt = (e, t, n, r) =>
  `#` +
  [e, t, n].map((e) => Math.round(e).toString(16).padStart(2, `0`)).join(``) +
  (r < 0.999
    ? Math.round(r * 255)
        .toString(16)
        .padStart(2, `0`)
    : ``);
function Xt(e) {
  let t = Jt(e);
  if (!t) return e;
  let [n, r, i, a] = t,
    o = Math.max(n, r, i),
    s = o ? (o - Math.min(n, r, i)) / o : 0,
    c = (0.299 * n + 0.587 * r + 0.114 * i) / 255;
  return s > 0.3 && o > 64
    ? Yt(26, 43, 255, a * (c > 0.72 ? Math.max(0.25, (1 - c) * 2.4) : 1))
    : c > 0.93
      ? Yt(255, 255, 255, a)
      : c < 0.22
        ? Yt(0, 0, 0, a)
        : Yt(0, 0, 0, a * Math.max(0.08, 1 - c));
}
var Zt = { sans: `Inter Tight`, serif: `EB Garamond`, mono: `IBM Plex Mono` };
function Qt(e, t) {
  if (!t || (!t.strict && !Zt[t.type])) return e;
  let n = (e) => (t.strict ? Xt(e) : e);
  return (
    e.forEach((e) => {
      (t.strict &&
        ([`color`, `fill`, `fill2`, `stroke`, `scolor`, `hl`].forEach((t) => {
          e[t] && (e[t] = n(e[t]));
        }),
        e.fx &&
          ([`gcolor`, `ocolor`, `ocolor2`, `scolor`, `dcolor`, `color2`].forEach((t) => {
            e.fx[t] && (e.fx[t] = n(e.fx[t]));
          }),
          e.fx.grad && e.fx.grad !== `two` && delete e.fx.grad)),
        e.kind === `text` &&
          Zt[t.type] &&
          ((e.font = Zt[t.type]), t.type === `mono` && ((e.size *= 0.82), (e.letter = 0)), e.weight && e.weight < 400 && (e.weight = 400)));
    }),
    e
  );
}
var $t = [``, `#0a0a0a`, `#1a2bff`, `#ffffff`],
  en = (e) => String(e ?? ``).replace(/[&<>"']/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` })[e]);
function tn(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++) ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
  return t >>> 0;
}
function nn(e) {
  let t = tn(String(e || `x`)),
    n = ``,
    r = [];
  for (let e = 0; e < 40; e++) ((t = Math.imul(t ^ (t >>> 15), 2246822507) >>> 0), r.push(t & 1));
  for (let e = 0; e < 16; e++)
    for (let t = 0; t < 16; t++) {
      let i = t >= 3 && t <= 12 && e >= 3 && e <= 12,
        a = t < 8 ? t : 15 - t;
      n += i && r[((e - 3) >> 1) * 5 + ((a - 3) >> 1)] ? `2` : `3`;
    }
  return n;
}
var rn = {};
function an(e) {
  if (rn[e]) return rn[e];
  let t = document.createElement(`canvas`);
  ((t.width = 16), (t.height = 16));
  let n = t.getContext(`2d`);
  for (let t = 0; t < 256; t++) {
    let r = +e[t];
    r && ((n.fillStyle = $t[r]), n.fillRect(t % 16, (t / 16) | 0, 1, 1));
  }
  return (rn[e] = t.toDataURL());
}
var on = `
#pin-layer{position:fixed;inset:0;z-index:900;pointer-events:none;font-family:inherit}
#pin-layer > *{pointer-events:auto}
#pin-cap{position:fixed;cursor:crosshair;background:transparent}
.pin-hint{position:fixed;left:50%;transform:translateX(-50%);bottom:16px;background:#1a2bff;color:#fff;font-size:12px;padding:8px 12px;pointer-events:none!important}
.pin-av{image-rendering:pixelated;display:block;flex:none;border:1px solid var(--ink,#0a0a0a);background:#fff;box-sizing:content-box}
.pin{position:fixed;transform:translate(0,-100%);display:flex;align-items:center;gap:2px;padding:3px;background:var(--bg,#fff);border:1px solid var(--ink,#0a0a0a);border-radius:12px 12px 12px 0;cursor:pointer;box-shadow:0 2px 0 var(--ink,#0a0a0a);font:inherit}
.pin .pin-av{border:0}.pin .n{font-size:11px;padding:0 3px;color:var(--ink,#0a0a0a)}
.pin.on{background:#1a2bff;border-color:#1a2bff}.pin.on .n{color:#fff}.pin.draft{pointer-events:none!important}
.pin-th{position:fixed;width:min(320px,calc(100vw - 20px));max-height:min(460px,calc(100vh - 20px));overflow:auto;background:var(--bg,#fff);color:var(--ink,#0a0a0a);border:1px solid var(--ink,#0a0a0a);box-shadow:0 3px 0 var(--ink,#0a0a0a);padding:10px 12px;font-size:13px;display:flex;flex-direction:column;gap:8px;text-align:left}
.pin-th button{background:none!important;border:0!important;padding:0!important;box-shadow:none!important;min-height:0!important;font:inherit;font-size:12px;color:var(--mute,#737373);cursor:pointer}
.pin-th button.p{color:var(--blue,#1a2bff)}
.pin-th .hd{display:flex;gap:10px;align-items:baseline;font-size:12px;color:var(--mute,#737373)}.pin-th .hd .e{margin-left:auto;display:flex;gap:12px}
.pin-th textarea{width:100%;box-sizing:border-box;font:inherit;font-size:13px;border:1px solid var(--rule,#e6e6e6);background:var(--bg,#fff);color:var(--ink,#0a0a0a);padding:8px;resize:vertical}
.pin-th .it{display:flex;gap:10px;align-items:flex-start}.pin-th .b{min-width:0;flex:1}
.pin-th .h{display:flex;gap:8px;align-items:baseline;font-size:12px;color:var(--mute,#737373)}.pin-th .h .nm{color:var(--ink,#0a0a0a)}.pin-th .h .x{margin-left:auto;font-size:11px}
.pin-th .t{line-height:1.45;word-break:break-word;margin-top:2px}.pin-th .men{color:var(--blue,#1a2bff)}
.pin-th .mb{display:flex;flex-wrap:wrap;gap:2px 10px}.pin-th .ft{display:flex;gap:12px;align-items:baseline;font-size:12px;color:var(--mute,#737373)}
`;
function sn(e) {
  let t = { cm: {}, av: {}, people: {}, mode: !1, open: ``, draft: null };
  if (!document.getElementById(`pin-css`)) {
    let e = document.createElement(`style`);
    ((e.id = `pin-css`), (e.textContent = on), document.head.appendChild(e));
  }
  let n = document.createElement(`div`);
  ((n.id = `pin-layer`), document.body.appendChild(n));
  let r = () => e.me() || `someone`,
    i = (e) => (t.people[e] && t.people[e].name) || e || `someone`,
    a = (e) =>
      String(e || ``)
        .split(` `)[0]
        .toLowerCase(),
    o = (e, n = 20) =>
      `<img class="pin-av" src="${an(t.av[e] && t.av[e].px && t.av[e].px.length === 256 ? t.av[e].px : nn(e))}" width="${n}" height="${n}" alt="" title="${en(i(e))}">`,
    s = () =>
      Object.entries(t.cm)
        .filter(([, t]) => !t.root && t.target && t.target.key === e.key)
        .map(([e, t]) => ({ id: e, ...t })),
    c = (e) =>
      Object.entries(t.cm)
        .filter(([, t]) => t.root === e)
        .map(([e, t]) => ({ id: e, ...t }))
        .sort((e, t) => String(e.at).localeCompare(String(t.at))),
    l = () => Object.entries(t.people).map(([e, t]) => ({ id: e, ...t })),
    u = (e) => {
      let t = [];
      return (
        String(e).replace(/@([\w.\-]+)/g, (e, n) => {
          ((n = n.toLowerCase()),
            l().forEach((e) => {
              (e.id === n || a(e.name) === n) && !t.includes(e.id) && t.push(e.id);
            }));
        }),
        t
      );
    },
    d = (e) =>
      en(e)
        .replace(/@([\w.\-]+)/g, (e, t) => (l().some((e) => e.id === t.toLowerCase() || a(e.name) === t.toLowerCase()) ? `<span class="men">${e}</span>` : e))
        .replace(/(https?:\/\/[^\s<]+)/g, `<a href="$1" target="_blank" rel="noopener">$1</a>`)
        .replace(/\n/g, `<br>`),
    f = (e) => {
      let t = (Date.now() - new Date(e)) / 1e3;
      if (t < 60) return `now`;
      if (t < 3600) return Math.floor(t / 60) + ` min`;
      if (t < 86400) return Math.floor(t / 3600) + ` h`;
      let n = new Date(e);
      return n.getDate() + ` ` + [`jan`, `feb`, `mar`, `apr`, `may`, `jun`, `jul`, `aug`, `sep`, `oct`, `nov`, `dec`][n.getMonth()];
    },
    p = () => `m-` + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  async function m(n, r) {
    ((t.cm[n] = r), x());
    let { error: i } = await e.sb.from(`comments`).upsert({ id: n, data: r });
    i && console.warn(`comment not saved`, i.message);
  }
  async function h(n) {
    let r = t.cm[n];
    if (!r) return;
    let i = [n, ...(r.root ? [] : c(n).map((e) => e.id))];
    (i.forEach((e) => delete t.cm[e]), t.open === n && (t.open = ``), x(), await e.sb.from(`comments`).delete().in(`id`, i));
  }
  function g(e, t, n) {
    if (((e = String(e || ``).trim()), !e)) return null;
    let i = p(),
      a = { body: e, by: r(), at: new Date().toISOString(), mentions: u(e) };
    return (t && (a.target = t), n && (a.root = n), m(i, a), i);
  }
  let _ = (e) =>
      `<div class="mb">` +
      l()
        .filter((e) => e.id !== r())
        .slice(0, 8)
        .map((t) => `<button data-pa="men" data-for="${e}" data-n="${en(a(t.name))}">@${en(a(t.name))}</button>`)
        .join(``) +
      `</div>`,
    v = (e) =>
      `<div class="it">${o(e.by, 22)}<div class="b"><div class="h"><span class="nm">${en(i(e.by))}</span><span>${f(e.at)}</span>${e.by === r() ? `<button class="x" data-pa="del" data-id="${en(e.id)}">delete</button>` : ``}</div><div class="t">${d(e.body)}</div></div></div>`;
  function y() {
    if (t.draft)
      return `<div class="pin-th"><div class="hd"><span>new comment on ${en(e.label())}</span><span class="e"><button data-pa="close">close</button></span></div><textarea id="pin-new" rows="3" placeholder="write a comment; @name to tell someone"></textarea>${_(`pin-new`)}<div class="ft"><button class="p" data-pa="post">post</button><span>enter posts, shift enter for a new line</span></div></div>`;
    let n = t.cm[t.open];
    return n
      ? `<div class="pin-th"><div class="hd"><span>on ${en(e.label())}</span><span class="e"><button data-pa="resolve">${n.resolved ? `reopen` : `resolve`}</button><button data-pa="close">close</button></span></div>${v({ id: t.open, ...n })}${c(t.open).map(v).join(``)}<textarea id="pin-rep" rows="2" placeholder="reply"></textarea>${_(`pin-rep`)}<div class="ft"><button class="p" data-pa="reply">reply</button></div></div>`
      : ``;
  }
  let b = ``;
  function x() {
    let i = ``;
    if (
      (t.mode && (i += `<div id="pin-cap"></div><div class="pin-hint">click on the drawing to leave a comment · esc to stop</div>`),
      s()
        .filter((e) => !e.resolved || e.id === t.open)
        .forEach((e) => {
          let n = c(e.id).length;
          i += `<button class="pin${t.open === e.id ? ` on` : ``}" data-pa="pin" data-id="${en(e.id)}">${o(e.by, 18)}${n ? `<span class="n">${n + 1}</span>` : ``}</button>`;
        }),
      t.draft && (i += `<div class="pin on draft">${o(r(), 18)}</div>`),
      (i += y()),
      i !== b)
    ) {
      let e = document.activeElement,
        t = e && n.contains(e) && e.tagName === `TEXTAREA` ? { id: e.id, v: e.value } : null;
      if (((n.innerHTML = i), (b = i), t)) {
        let e = document.getElementById(t.id);
        e && ((e.value = t.v), e.focus());
      }
    }
    if ((S(), e.button)) {
      e.button.setAttribute(`aria-pressed`, String(t.mode));
      let n = s().filter((e) => !e.resolved).length;
      e.button.dataset.count = n || ``;
      let r = e.button.querySelector(`.pn`);
      r && (r.textContent = n ? ` ` + n : ``);
    }
  }
  function S() {
    let r = document.getElementById(`pin-cap`),
      i = e.area && e.area();
    if (r && i) {
      let e = i.getBoundingClientRect();
      Object.assign(r.style, { left: e.left + `px`, top: e.top + `px`, width: e.width + `px`, height: e.height + `px` });
    }
    let a = i ? i.getBoundingClientRect() : null,
      o = (e) => e && a && e.x >= a.left - 2 && e.x <= a.right + 2 && e.y >= a.top - 2 && e.y <= a.bottom + 2;
    n.querySelectorAll(`.pin[data-id]`).forEach((n) => {
      let r = t.cm[n.dataset.id],
        i = r && e.toScreen(r.target);
      o(i) ? ((n.hidden = !1), (n.style.left = i.x + `px`), (n.style.top = i.y + `px`)) : (n.hidden = !0);
    });
    let s = n.querySelector(`.pin.draft`);
    if (s && t.draft) {
      let n = e.toScreen(t.draft);
      n && ((s.style.left = n.x + `px`), (s.style.top = n.y + `px`));
    }
    let c = n.querySelector(`.pin-th`);
    if (c) {
      let n = t.draft || (t.cm[t.open] || {}).target,
        r = n && e.toScreen(n);
      if (!r) {
        c.hidden = !0;
        return;
      }
      c.hidden = !1;
      let i = c.offsetWidth,
        a = c.offsetHeight,
        o = r.x + 22,
        s = r.y - 30;
      (o + i > innerWidth - 10 && (o = Math.max(10, r.x - i - 12)),
        s + a > innerHeight - 10 && (s = Math.max(10, innerHeight - a - 10)),
        (c.style.left = o + `px`),
        (c.style.top = Math.max(10, s) + `px`));
    }
  }
  function C(n) {
    ((t.mode = n), n || (t.draft = null), x(), e.onMode && e.onMode(n));
  }
  (n.addEventListener(`click`, (n) => {
    if (n.target.id === `pin-cap`) {
      let r = e.fromScreen(n.clientX, n.clientY);
      if (!r) return;
      ((t.draft = { key: e.key, view: e.view, label: e.label(), ...r }),
        (t.open = ``),
        x(),
        setTimeout(() => {
          let e = document.getElementById(`pin-new`);
          e && e.focus();
        }, 20));
      return;
    }
    let i = n.target.closest(`[data-pa]`);
    if (!i) return;
    let a = i.dataset.pa;
    if (a === `pin`) ((t.draft = null), (t.open = t.open === i.dataset.id ? `` : i.dataset.id));
    else if (a === `close`) ((t.open = ``), (t.draft = null));
    else if (a === `post`) {
      let e = g(document.getElementById(`pin-new`).value, t.draft);
      e && ((t.draft = null), (t.open = e));
    } else if (a === `reply`) {
      let e = t.cm[t.open];
      (g(document.getElementById(`pin-rep`).value, null, t.open), e && e.resolved && m(t.open, { ...e, resolved: !1 }));
    } else if (a === `resolve`) {
      let e = t.cm[t.open];
      e && (m(t.open, e.resolved ? { ...e, resolved: !1 } : { ...e, resolved: !0, resolvedBy: r(), resolvedAt: new Date().toISOString() }), e.resolved || (t.open = ``));
    } else if (a === `del`) h(i.dataset.id);
    else if (a === `men`) {
      let e = document.getElementById(i.dataset.for);
      if (e) {
        let t = e.selectionStart || e.value.length,
          n = (t && !/\s$/.test(e.value.slice(0, t)) ? ` ` : ``) + `@` + i.dataset.n + ` `;
        ((e.value = e.value.slice(0, t) + n + e.value.slice(t)), e.focus());
      }
      return;
    }
    x();
  }),
    document.addEventListener(
      `keydown`,
      (e) => {
        let r = e.target;
        if (e.key === `Escape` && (t.mode || t.open || t.draft)) ((t.open = ``), C(!1), e.stopPropagation());
        else if ((r.id === `pin-new` || r.id === `pin-rep`) && e.key === `Enter` && !e.shiftKey) {
          (e.preventDefault(), e.stopPropagation());
          let t = n.querySelector(r.id === `pin-new` ? `[data-pa="post"]` : `[data-pa="reply"]`);
          t && t.click();
        } else (r.id === `pin-new` || r.id === `pin-rep`) && e.stopPropagation();
      },
      !0,
    ),
    e.button &&
      e.button.addEventListener(`click`, () => {
        ((t.open = ``), C(!t.mode));
      }));
  let w = 0,
    T = () => {
      w ||= requestAnimationFrame(() => {
        ((w = 0), S());
      });
    };
  return (
    addEventListener(`resize`, T),
    addEventListener(`scroll`, T, !0),
    setInterval(S, 250),
    (async () => {
      let [n, r, i] = await Promise.all([
        e.sb.from(`comments`).select(`id,data`).limit(3e3),
        e.sb.from(`avatars`).select(`id,data`),
        e.sb.from(`people`).select(`id,data`),
      ]);
      ((n.data || []).forEach((e) => (t.cm[e.id] = e.data || {})),
        (r.data || []).forEach((e) => (t.av[e.id] = e.data || {})),
        (i.data || []).forEach((e) => (t.people[e.id] = e.data || {})));
      let a = new URLSearchParams(location.search).get(`c`);
      (a && t.cm[a] && (t.open = a),
        x(),
        e.sb
          .channel(`pins-` + e.key)
          .on(`postgres_changes`, { event: `*`, schema: `public`, table: `comments` }, (e) => {
            (e.eventType === `DELETE` ? e.old && e.old.id && delete t.cm[e.old.id] : e.new && e.new.id && (t.cm[e.new.id] = e.new.data || {}), x());
          })
          .subscribe());
    })(),
    {
      toggle: () => {
        ((t.open = ``), C(!t.mode));
      },
      place: S,
      isOn: () => t.mode,
    }
  );
}
var cn = [
    [`rect`, `rectangle`],
    [`round`, `rounded`],
    [`pill`, `pill`],
    [`ellipse`, `oval`],
    [`heart`, `heart`],
    [`star`, `star`],
    [`star8`, `star, 8 points`],
    [`sparkle`, `sparkle`],
    [`burst`, `burst`],
    [`flower`, `flower`],
    [`daisy`, `daisy`],
    [`clover`, `clover`],
    [`scallop`, `scalloped circle`],
    [`cloud`, `cloud`],
    [`blob`, `blob`],
    [`moon`, `moon`],
    [`drop`, `drop`],
    [`diamond`, `diamond`],
    [`triangle`, `triangle`],
    [`hexagon`, `hexagon`],
    [`octagon`, `octagon`],
    [`cross`, `cross`],
    [`shield`, `shield`],
    [`bubble`, `speech bubble`],
    [`arch`, `arch`],
    [`ticket`, `ticket`],
    [`tape`, `tape`],
    [`window`, `window`],
  ],
  ln = {
    flower: (e) => 0.6 + 0.4 * Math.abs(Math.cos(3 * e)) ** 0.7,
    daisy: (e) => 0.42 + 0.58 * Math.abs(Math.cos(6 * e)) ** 1.4,
    clover: (e) => 0.25 + 0.75 * Math.abs(Math.cos(2 * e)) ** 0.45,
    scallop: (e) => 0.9 + 0.1 * Math.abs(Math.sin(9 * e)),
    cloud: (e) => 0.8 + 0.2 * Math.abs(Math.sin(4 * e + 0.4)),
    blob: (e) => (1 + 0.09 * Math.sin(3 * e + 0.7) + 0.06 * Math.cos(5 * e + 1.3) + 0.04 * Math.sin(2 * e)) / 1.17,
  },
  un = {};
function dn(e, t, n, r, i, a) {
  let o = ln[a],
    s = un[a];
  if (!s) {
    s = 0;
    for (let e = 0; e < 360; e++) s = Math.max(s, o((e / 360) * Math.PI * 2));
    un[a] = s;
  }
  for (let a = 0; a <= 360; a++) {
    let c = (a / 360) * Math.PI * 2 - Math.PI / 2,
      l = o(c + Math.PI / 2) / s,
      u = t + r / 2 + ((Math.cos(c) * r) / 2) * l,
      d = n + i / 2 + ((Math.sin(c) * i) / 2) * l;
    a ? e.lineTo(u, d) : e.moveTo(u, d);
  }
  e.closePath();
}
function fn(e, t, n, r, i, a) {
  (a.forEach(([a, o], s) => (s ? e.lineTo(t + a * r, n + o * i) : e.moveTo(t + a * r, n + o * i))), e.closePath());
}
var pn = [`#ffd6e7`, `#ffe4cc`, `#fff4c2`, `#e2f5d6`, `#d3f1ea`, `#d6ebff`, `#e3dcff`, `#f5dcff`, `#f3f0ea`, `#ffffff`],
  mn = [
    [`none`, `none`, null],
    [`hard`, `hard`, { sx: 14, sy: 14, sblur: 0, scolor: `#000000` }],
    [`soft`, `soft`, { sx: 10, sy: 12, sblur: 14, scolor: `rgba(0,0,0,0.45)` }],
    [`float`, `floating`, { sx: 0, sy: 22, sblur: 40, scolor: `rgba(0,0,0,0.35)` }],
  ];
function hn(e, t, n = 0) {
  let r = t.x + n,
    i = t.y + n,
    a = Math.max(1, t.w - n * 2),
    o = Math.max(1, t.h - n * 2),
    s = t.shape || `rect`;
  if ((e.beginPath(), s === `rect`)) e.rect(r, i, a, o);
  else if (s === `round` || s === `pill`) {
    let n = s === `pill` ? Math.min(a, o) / 2 : Math.min(t.radius == null ? 40 : t.radius, a / 2, o / 2);
    e.roundRect ? e.roundRect(r, i, a, o, n) : e.rect(r, i, a, o);
  } else if (s === `ellipse`) e.ellipse(r + a / 2, i + o / 2, a / 2, o / 2, 0, 0, Math.PI * 2);
  else if (s === `heart`)
    (e.moveTo(r + a / 2, i + o * 0.98),
      e.bezierCurveTo(r + a * 0.08, i + o * 0.66, r - a * 0.02, i + o * 0.3, r + a * 0.2, i + o * 0.1),
      e.bezierCurveTo(r + a * 0.36, i - o * 0.03, r + a * 0.5, i + o * 0.08, r + a / 2, i + o * 0.22),
      e.bezierCurveTo(r + a * 0.5, i + o * 0.08, r + a * 0.64, i - o * 0.03, r + a * 0.8, i + o * 0.1),
      e.bezierCurveTo(r + a * 1.02, i + o * 0.3, r + a * 0.92, i + o * 0.66, r + a / 2, i + o * 0.98),
      e.closePath());
  else if (s === `star` || s === `burst`) {
    let t = s === `star` ? 5 : 14,
      n = s === `star` ? 0.42 : 0.78;
    for (let s = 0; s < t * 2; s++) {
      let c = -Math.PI / 2 + (s * Math.PI) / t,
        l = s % 2 ? n : 1,
        u = r + a / 2 + ((Math.cos(c) * a) / 2) * l,
        d = i + o / 2 + ((Math.sin(c) * o) / 2) * l;
      s ? e.lineTo(u, d) : e.moveTo(u, d);
    }
    e.closePath();
  } else if (ln[s]) dn(e, r, i, a, o, s);
  else if (s === `star8`) {
    for (let t = 0; t < 16; t++) {
      let n = -Math.PI / 2 + (t * Math.PI) / 8,
        s = t % 2 ? 0.6 : 1,
        c = r + a / 2 + ((Math.cos(n) * a) / 2) * s,
        l = i + o / 2 + ((Math.sin(n) * o) / 2) * s;
      t ? e.lineTo(c, l) : e.moveTo(c, l);
    }
    e.closePath();
  } else if (s === `sparkle`) {
    let t = r + a / 2,
      n = i + o / 2,
      s = 0.12;
    (e.moveTo(t, i),
      e.quadraticCurveTo(t + a * s, n - o * s, r + a, n),
      e.quadraticCurveTo(t + a * s, n + o * s, t, i + o),
      e.quadraticCurveTo(t - a * s, n + o * s, r, n),
      e.quadraticCurveTo(t - a * s, n - o * s, t, i),
      e.closePath());
  } else if (s === `moon`) {
    let t = r + a / 2,
      n = i + o / 2,
      s = a / 2,
      c = o / 2,
      l = Math.atan2(0.837, 0.547),
      u = Math.atan2(0.837, 0.147);
    (e.ellipse(t, n, s, c, 0, l, Math.PI * 2 - l, !1), e.ellipse(t + 0.4 * s, n, 0.85 * s, 0.85 * c, 0, -u, u, !0), e.closePath());
  } else if (s === `drop`) {
    let t = r + a / 2;
    (e.moveTo(t, i),
      e.bezierCurveTo(t + a * 0.18, i + o * 0.28, r + a, i + o * 0.48, r + a, i + o * 0.66),
      e.bezierCurveTo(r + a, i + o * 0.88, r + a * 0.78, i + o, t, i + o),
      e.bezierCurveTo(r + a * 0.22, i + o, r, i + o * 0.88, r, i + o * 0.66),
      e.bezierCurveTo(r, i + o * 0.48, t - a * 0.18, i + o * 0.28, t, i),
      e.closePath());
  } else if (s === `diamond`)
    fn(e, r, i, a, o, [
      [0.5, 0],
      [1, 0.5],
      [0.5, 1],
      [0, 0.5],
    ]);
  else if (s === `triangle`)
    fn(e, r, i, a, o, [
      [0.5, 0],
      [1, 1],
      [0, 1],
    ]);
  else if (s === `hexagon`)
    fn(e, r, i, a, o, [
      [0.25, 0],
      [0.75, 0],
      [1, 0.5],
      [0.75, 1],
      [0.25, 1],
      [0, 0.5],
    ]);
  else if (s === `octagon`)
    fn(e, r, i, a, o, [
      [0.29, 0],
      [0.71, 0],
      [1, 0.29],
      [1, 0.71],
      [0.71, 1],
      [0.29, 1],
      [0, 0.71],
      [0, 0.29],
    ]);
  else if (s === `cross`)
    fn(e, r, i, a, o, [
      [0.33, 0],
      [0.67, 0],
      [0.67, 0.33],
      [1, 0.33],
      [1, 0.67],
      [0.67, 0.67],
      [0.67, 1],
      [0.33, 1],
      [0.33, 0.67],
      [0, 0.67],
      [0, 0.33],
      [0.33, 0.33],
    ]);
  else if (s === `shield`)
    (e.moveTo(r, i),
      e.lineTo(r + a, i),
      e.lineTo(r + a, i + o * 0.45),
      e.bezierCurveTo(r + a, i + o * 0.75, r + a * 0.7, i + o * 0.9, r + a / 2, i + o),
      e.bezierCurveTo(r + a * 0.3, i + o * 0.9, r, i + o * 0.75, r, i + o * 0.45),
      e.closePath());
  else if (s === `bubble`) {
    let t = o * 0.8,
      n = Math.min(a, t) * 0.18;
    (e.moveTo(r + n, i),
      e.lineTo(r + a - n, i),
      e.quadraticCurveTo(r + a, i, r + a, i + n),
      e.lineTo(r + a, i + t - n),
      e.quadraticCurveTo(r + a, i + t, r + a - n, i + t),
      e.lineTo(r + a * 0.42, i + t),
      e.lineTo(r + a * 0.22, i + o),
      e.lineTo(r + a * 0.26, i + t),
      e.lineTo(r + n, i + t),
      e.quadraticCurveTo(r, i + t, r, i + t - n),
      e.lineTo(r, i + n),
      e.quadraticCurveTo(r, i, r + n, i),
      e.closePath());
  } else if (s === `tape`) {
    let t = Math.max(3, o / 5),
      n = Math.max(3, Math.round(o / t));
    (e.moveTo(r, i), e.lineTo(r + a, i));
    for (let s = 1; s <= n; s++) e.lineTo(r + a - (s % 2 ? t * 0.6 : 0), i + (o * s) / n);
    e.lineTo(r, i + o);
    for (let a = n - 1; a >= 0; a--) e.lineTo(r + (a % 2 ? t * 0.6 : 0), i + (o * a) / n);
    e.closePath();
  } else if (s === `window`) e.rect(r, i, a, o);
  else if (s === `arch`) {
    let t = a / 2;
    (e.moveTo(r, i + o), e.lineTo(r, i + Math.min(t, o)), e.ellipse(r + t, i + Math.min(t, o), t, Math.min(t, o), 0, Math.PI, 0), e.lineTo(r + a, i + o), e.closePath());
  } else if (s === `ticket`) {
    let t = Math.min(a, o) * 0.12;
    (e.moveTo(r, i),
      e.lineTo(r + a, i),
      e.lineTo(r + a, i + o / 2 - t),
      e.arc(r + a, i + o / 2, t, -Math.PI / 2, Math.PI / 2, !0),
      e.lineTo(r + a, i + o),
      e.lineTo(r, i + o),
      e.lineTo(r, i + o / 2 + t),
      e.arc(r, i + o / 2, t, Math.PI / 2, -Math.PI / 2, !0),
      e.closePath());
  }
}
function gn(e, t, n) {
  let r = t.fill && t.fill !== `transparent`,
    i = +t.sw || 0;
  if (
    (e.save(),
    (t.sx || t.sy || t.sblur) &&
      (e.save(),
      (e.shadowColor = t.scolor || `rgba(0,0,0,.45)`),
      (e.shadowOffsetX = +t.sx || 0),
      (e.shadowOffsetY = +t.sy || 0),
      (e.shadowBlur = +t.sblur || 0),
      hn(e, t),
      r || n ? ((e.fillStyle = r ? t.fill : `#ffffff`), e.fill()) : i && ((e.lineWidth = i), (e.strokeStyle = t.stroke || `#000`), e.stroke()),
      e.restore()),
    r)
  ) {
    if ((hn(e, t), t.fill2 && t.gtype === `radial`)) {
      let n = t.x + t.w / 2,
        r = t.y + t.h / 2,
        i = e.createRadialGradient(n, r, 0, n, r, Math.hypot(t.w, t.h) / 2);
      (i.addColorStop(0, t.fill), i.addColorStop(1, t.fill2), (e.fillStyle = i));
    } else if (t.fill2) {
      let n = (((+t.gangle || 0) - 90) * Math.PI) / 180,
        r = t.x + t.w / 2,
        i = t.y + t.h / 2,
        a = Math.hypot(t.w, t.h) / 2,
        o = e.createLinearGradient(r - Math.cos(n) * a, i - Math.sin(n) * a, r + Math.cos(n) * a, i + Math.sin(n) * a);
      (o.addColorStop(0, t.fill), o.addColorStop(1, t.fill2), (e.fillStyle = o));
    } else e.fillStyle = t.fill;
    e.fill();
  }
  if (n && t.tile) {
    (e.save(), hn(e, t), e.clip());
    let r = Math.max(4, +t.tile),
      i = (r * n.height) / Math.max(1, n.width),
      a = ((+t.px || 0) / 100) * r,
      o = ((+t.py || 0) / 100) * i;
    for (let s = t.y - i + (((o % i) + i) % i); s < t.y + t.h; s += i) for (let o = t.x - r + (((a % r) + r) % r); o < t.x + t.w; o += r) e.drawImage(n, o, s, r, i);
    e.restore();
  } else if (n) {
    (e.save(), hn(e, t), e.clip());
    let r = n.width,
      i = n.height,
      a = +t.pz || 1,
      o = Math.max(t.w / r, t.h / i) * a,
      s = r * o,
      c = i * o,
      l = t.x + (t.w - s) / 2 + ((+t.px || 0) * t.w) / 100,
      u = t.y + (t.h - c) / 2 + ((+t.py || 0) * t.h) / 100;
    (e.drawImage(n, l, u, s, c), e.restore());
  }
  if (i && (hn(e, t), (e.lineWidth = i), (e.strokeStyle = t.stroke || `#000`), (e.lineJoin = `miter`), t.dash && e.setLineDash([i * 3, i * 2]), e.stroke(), t.sketch)) {
    let n = t.x + t.w / 2,
      r = t.y + t.h / 2,
      a = Math.max(2, i * 0.8 + Math.min(t.w, t.h) * 0.012);
    ((e.lineJoin = `round`),
      (e.lineWidth = Math.max(1, i * 0.7)),
      [
        [a, -a * 0.6, 0.012],
        [-a * 0.7, a, -0.009],
      ].forEach(([i, a, o]) => {
        (e.save(), e.translate(n + i, r + a), e.rotate(o), e.translate(-n, -r), hn(e, t), e.stroke(), e.restore());
      }));
  }
  e.restore();
}
var _n = `Libre Caslon Text`,
  vn = [
    `ellipse`,
    `heart`,
    `star`,
    `star8`,
    `sparkle`,
    `burst`,
    `flower`,
    `daisy`,
    `clover`,
    `scallop`,
    `cloud`,
    `blob`,
    `moon`,
    `diamond`,
    `hexagon`,
    `octagon`,
    `cross`,
  ];
function yn(e, t) {
  return bn(e, t).map((e) => ({ ...e, items: e.items.map((e, t) => (e.type === `text` ? { ...e, text: It(e.text, t + 3) } : e)) }));
}
function bn(e, t) {
  return [
    {
      key: `blogline`,
      name: `blog / date / by`,
      items: [
        {
          type: `text`,
          x: 0,
          y: 0,
          w: 0,
          text: `Blog / {date} / By: {name}`,
          font: _n,
          size: 34 * e,
          weight: 400,
          italic: !1,
          color: t,
          align: `left`,
          lh: 1.2,
          letter: 0,
          upper: !1,
          fx: {},
        },
        {
          type: `text`,
          x: 0,
          y: 70 * e,
          w: 0,
          text: `"Title of the piece": subtitle`,
          font: _n,
          size: 34 * e,
          weight: 400,
          italic: !1,
          color: t,
          align: `left`,
          lh: 1.2,
          letter: 0,
          upper: !1,
          underline: !0,
          fx: {},
        },
      ],
    },
    {
      key: `contact`,
      name: `box with shadow and text`,
      items: [
        {
          type: `box`,
          shape: `rect`,
          x: 0,
          y: 0,
          w: 640 * e,
          h: 380 * e,
          fill: `#ffffff`,
          stroke: t,
          sw: 2 * e,
          sx: 10 * e,
          sy: 12 * e,
          sblur: 14 * e,
          scolor: `rgba(0,0,0,0.45)`,
        },
        {
          type: `text`,
          x: 44 * e,
          y: 40 * e,
          w: 552 * e,
          text: `The superstar is transparent.

If you would like to write for us, DM us on Instagram or email us here:

@account
mail@domain.com`,
          font: _n,
          size: 30 * e,
          weight: 400,
          italic: !1,
          color: t,
          align: `left`,
          lh: 1.25,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `quote`,
      name: `quote, italic`,
      items: [
        {
          type: `text`,
          x: 0,
          y: 0,
          w: 760 * e,
          text: `“If art is a spectrum,
we’re on it!”`,
          font: _n,
          size: 72 * e,
          weight: 400,
          italic: !0,
          color: t,
          align: `center`,
          lh: 1.15,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `masthead`,
      name: `masthead with glow`,
      items: [
        {
          type: `text`,
          x: 0,
          y: 0,
          w: 0,
          text: `HOLLYWOOD
SUPERSTAR`,
          font: `Cormorant Garamond`,
          size: 130 * e,
          weight: 300,
          italic: !1,
          color: `#fbf3d0`,
          align: `left`,
          lh: 0.95,
          letter: 0,
          upper: !0,
          fx: { glow: 26 * e, gcolor: `#ff8cc6`, outline: 2 * e, ocolor: `#f0b8d4` },
        },
        {
          type: `text`,
          x: 360 * e,
          y: 200 * e,
          w: 0,
          text: `Review`,
          font: `Yellowtail`,
          size: 120 * e,
          weight: 400,
          italic: !1,
          color: `#ff6fae`,
          align: `left`,
          lh: 1,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `script`,
      name: `script title, double outline`,
      items: [
        {
          type: `text`,
          x: 0,
          y: 0,
          w: 0,
          text: `"Striptease"`,
          font: `Lobster`,
          size: 150 * e,
          weight: 400,
          italic: !1,
          color: `#111111`,
          align: `left`,
          lh: 1.1,
          letter: 0,
          upper: !1,
          fx: { outline: 7 * e, ocolor: `#ff5fa2`, outline2: 2 * e, ocolor2: `#111111` },
        },
      ],
    },
    {
      key: `copyright`,
      name: `© line, chrome`,
      items: [
        {
          type: `text`,
          x: 0,
          y: 0,
          w: 900 * e,
          text: `©Blog of "{title}"
by {name}
All rights reserved.`,
          font: _n,
          size: 54 * e,
          weight: 700,
          italic: !1,
          color: `#ffffff`,
          align: `center`,
          lh: 1.05,
          letter: 0,
          upper: !1,
          fx: { grad: `chrome`, bevel: 2 * e, shadowX: 3 * e, shadowY: 4 * e, sblur: 3 * e, scolor: `rgba(60,60,90,0.45)` },
        },
      ],
    },
    {
      key: `photoheart`,
      name: `photo in a heart`,
      items: [{ type: `box`, shape: `heart`, x: 0, y: 0, w: 620 * e, h: 560 * e, fill: `#ffd6e7`, stroke: `#ffffff`, sw: 0, sx: 0, sy: 0, sblur: 0 }],
    },
    {
      key: `imageboard`,
      name: `imageboard post`,
      items: [
        { type: `box`, shape: `rect`, x: 0, y: 0, w: 940 * e, h: 470 * e, fill: `#f0e0d6`, stroke: `#d9bfb7`, sw: 2 * e },
        {
          type: `text`,
          x: 24 * e,
          y: 22 * e,
          w: 0,
          text: `Anonymous`,
          font: `Arial`,
          size: 26 * e,
          weight: 700,
          italic: !1,
          color: `#117743`,
          align: `left`,
          lh: 1.2,
          letter: 0,
          upper: !1,
          fx: {},
        },
        {
          type: `text`,
          x: 168 * e,
          y: 22 * e,
          w: 0,
          text: `10/26/26(Mon)19:06:12 No.84629173`,
          font: `Arial`,
          size: 26 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1.2,
          letter: 0,
          upper: !1,
          fx: {},
        },
        {
          type: `text`,
          x: 24 * e,
          y: 64 * e,
          w: 0,
          text: `File: 1729965972.jpg (118 KB, 800x600)`,
          font: `Arial`,
          size: 20 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1.2,
          letter: 0,
          upper: !1,
          underline: !1,
          fx: {},
        },
        { type: `box`, shape: `rect`, x: 24 * e, y: 98 * e, w: 250 * e, h: 250 * e, fill: `#d6d0cc`, stroke: `#000000`, sw: 0 },
        {
          type: `text`,
          x: 300 * e,
          y: 104 * e,
          w: 610 * e,
          text: `>be me
>write something here
>the green lines quote`,
          font: `Arial`,
          size: 26 * e,
          weight: 400,
          italic: !1,
          color: `#789922`,
          align: `left`,
          lh: 1.35,
          letter: 0,
          upper: !1,
          fx: {},
        },
        {
          type: `text`,
          x: 300 * e,
          y: 230 * e,
          w: 610 * e,
          text: `and the black ones answer, in plain words, as long as they need to be.`,
          font: `Arial`,
          size: 26 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1.35,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `button8831`,
      name: `88×31 button`,
      items: [
        { type: `box`, shape: `rect`, x: 0, y: 0, w: 352 * e, h: 124 * e, fill: `#1a2bff`, stroke: `#000000`, sw: 4 * e },
        {
          type: `text`,
          x: 0,
          y: 30 * e,
          w: 352 * e,
          text: `BEST VIEWED`,
          font: `Silkscreen`,
          size: 34 * e,
          weight: 400,
          italic: !1,
          color: `#ffffff`,
          align: `center`,
          lh: 1.1,
          letter: 0,
          upper: !1,
          fx: {},
        },
        {
          type: `text`,
          x: 0,
          y: 70 * e,
          w: 352 * e,
          text: `with eyes`,
          font: `Silkscreen`,
          size: 24 * e,
          weight: 400,
          italic: !1,
          color: `#ffd400`,
          align: `center`,
          lh: 1.1,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `blinkie`,
      name: `blinkie, glitter`,
      items: [
        { type: `box`, shape: `rect`, x: 0, y: 0, w: 600 * e, h: 80 * e, fill: `#ffd6eb`, stroke: `#ff5fa8`, sw: 4 * e },
        {
          type: `text`,
          x: 0,
          y: 18 * e,
          w: 600 * e,
          text: `i love the internet`,
          font: `Silkscreen`,
          size: 36 * e,
          weight: 400,
          italic: !1,
          color: `#ff2d95`,
          align: `center`,
          lh: 1.1,
          letter: 0,
          upper: !1,
          fx: { glitter: `pink` },
        },
      ],
    },
    {
      key: `stamp`,
      name: `stamp 99×56`,
      items: [
        { type: `box`, shape: `rect`, x: 0, y: 0, w: 396 * e, h: 224 * e, fill: `#ffffff`, stroke: `#000000`, sw: 3 * e },
        { type: `box`, shape: `rect`, x: 12 * e, y: 12 * e, w: 150 * e, h: 200 * e, fill: `#e3e3e3`, stroke: `#000000`, sw: 0 },
        {
          type: `text`,
          x: 180 * e,
          y: 30 * e,
          w: 200 * e,
          text: `a small thing to put on your page`,
          font: `Times New Roman`,
          size: 30 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1.15,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `dialog`,
      name: `dialog window`,
      items: [
        {
          type: `box`,
          shape: `rect`,
          x: 0,
          y: 0,
          w: 700 * e,
          h: 300 * e,
          fill: `#c0c0c0`,
          stroke: `#000000`,
          sw: 3 * e,
          sx: 8 * e,
          sy: 8 * e,
          sblur: 0,
          scolor: `#000000`,
        },
        { type: `box`, shape: `rect`, x: 6 * e, y: 6 * e, w: 688 * e, h: 46 * e, fill: `#000080`, stroke: `#000000`, sw: 0 },
        {
          type: `text`,
          x: 20 * e,
          y: 14 * e,
          w: 0,
          text: `Message.exe`,
          font: `Arial`,
          size: 25 * e,
          weight: 700,
          italic: !1,
          color: `#ffffff`,
          align: `left`,
          lh: 1.1,
          letter: 0,
          upper: !1,
          fx: {},
        },
        { type: `box`, shape: `rect`, x: 648 * e, y: 14 * e, w: 32 * e, h: 30 * e, fill: `#c0c0c0`, stroke: `#000000`, sw: 2 * e },
        {
          type: `text`,
          x: 648 * e,
          y: 15 * e,
          w: 32 * e,
          text: `×`,
          font: `Arial`,
          size: 26 * e,
          weight: 700,
          italic: !1,
          color: `#000000`,
          align: `center`,
          lh: 1,
          letter: 0,
          upper: !1,
          fx: {},
        },
        {
          type: `text`,
          x: 40 * e,
          y: 82 * e,
          w: 0,
          text: `⚠`,
          font: `Arial`,
          size: 70 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1,
          letter: 0,
          upper: !1,
          fx: {},
        },
        {
          type: `text`,
          x: 140 * e,
          y: 96 * e,
          w: 520 * e,
          text: `something happened and nothing can be done about it.`,
          font: `Arial`,
          size: 25 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1.3,
          letter: 0,
          upper: !1,
          fx: {},
        },
        { type: `box`, shape: `rect`, x: 290 * e, y: 226 * e, w: 120 * e, h: 48 * e, fill: `#c0c0c0`, stroke: `#000000`, sw: 3 * e },
        {
          type: `text`,
          x: 290 * e,
          y: 237 * e,
          w: 120 * e,
          text: `OK`,
          font: `Arial`,
          size: 25 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `center`,
          lh: 1,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `counter`,
      name: `visitor counter`,
      items: [
        {
          type: `text`,
          x: 0,
          y: 0,
          w: 420 * e,
          text: `you are visitor number`,
          font: `Times New Roman`,
          size: 26 * e,
          weight: 400,
          italic: !1,
          color: t,
          align: `center`,
          lh: 1.2,
          letter: 0,
          upper: !1,
          fx: {},
        },
        { type: `box`, shape: `rect`, x: 0, y: 44 * e, w: 420 * e, h: 84 * e, fill: `#000000`, stroke: `#555555`, sw: 4 * e },
        {
          type: `text`,
          x: 0,
          y: 52 * e,
          w: 420 * e,
          text: `0012345`,
          font: `VT323`,
          size: 72 * e,
          weight: 400,
          italic: !1,
          color: `#39ff14`,
          align: `center`,
          lh: 1,
          letter: 6 * e,
          upper: !1,
          fx: {},
        },
      ],
    },
    {
      key: `profile`,
      name: `magazine profile`,
      items: [
        { type: `box`, shape: `rect`, x: 0, y: 0, w: 760 * e, h: 760 * e, fill: `#dcdcdc`, stroke: `#000000`, sw: 0 },
        {
          type: `text`,
          x: 18 * e,
          y: 806 * e,
          w: 0,
          text: `FIRSTNAME LASTNAME`,
          font: `Arial`,
          size: 54 * e,
          weight: 700,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1.1,
          letter: 0,
          upper: !1,
          fx: {},
          boxOn: !0,
          boxFill: `#ffffff`,
          boxStroke: `#000000`,
          boxSw: 5 * e,
          boxPad: 16 * e,
        },
        {
          type: `text`,
          x: 0,
          y: 910 * e,
          w: 760 * e,
          text: `1. a record you keep playing
2. a book you lend to everyone
3. a place to eat after midnight
4. a shop for old clothes
5. a film you watch every winter`,
          font: `Times New Roman`,
          size: 32 * e,
          weight: 400,
          italic: !1,
          color: `#000000`,
          align: `left`,
          lh: 1.4,
          letter: 0,
          upper: !1,
          fx: {},
        },
      ],
    },
  ];
}
function xn(e, t) {
  let n = new Date();
  return String(e || ``)
    .replace(
      /\{date\}|\{today\}/gi,
      n.getDate() +
        ` ` +
        [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`][n.getMonth()] +
        ` ` +
        n.getFullYear(),
    )
    .replace(/\{name\}|\{by\}/gi, t || `name`)
    .replace(/\{title\}/gi, `title`);
}
var Sn =
    `♡.♥.❤.★.☆.✦.✧.⋆.✿.❀.✾.☘.☾.☼.☀.☁.♪.♫.©.®.™.°.•.·.※.†.‡.§.¶.←.→.↑.↓.↗.✓.✗.∞.≈.≠.✉.☎.☺.☻.✌.☞.✂.❝.❞.«.».‹.›.„.“.”.‘.’.№.⁂.✴.✳.❈.●.○.■.□.▲.▼.◆.◇.⭐.⌒.⌂.⌘.⌥.⌨.⏏.☠.☯.☢.⚡.♠.♣.♦`.split(
      `.`,
    ),
  Cn = window.FS_CONFIG || {},
  k = r(Cn.url, Cn.key, { auth: { persistSession: !0, autoRefreshToken: !0, detectSessionInUrl: !1, lock: (e, t, n) => n() } }),
  wn = l(k, Cn),
  Tn = new URLSearchParams(location.search).get(`id`) || ``,
  En = `/x-nihil/`,
  A = (e, t = document) => t.querySelector(e),
  j = (e) => String(e ?? ``).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  M = (e = ``) => e + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4),
  N = (e, t, n) => Math.max(t, Math.min(n, e)),
  Dn = {
    post45: { label: `post 4:5`, tile: [1080, 1350], cols: 1, rows: 1 },
    square: { label: `post 1:1`, tile: [1080, 1080], cols: 1, rows: 1 },
    story: { label: `story 9:16`, tile: [1080, 1920], cols: 1, rows: 1 },
    wide: { label: `screen 16:9`, tile: [1920, 1080], cols: 1, rows: 1 },
    carousel: { label: `carousel 4:5`, tile: [1080, 1350], cols: 3, rows: 1 },
    grid: { label: `grid of 4:5 posts`, tile: [1080, 1350], cols: 3, rows: 3 },
    a4: { label: `print A4`, tile: [1240, 1754], cols: 2, rows: 3, kind: `print`, mm: [210, 297] },
    a5: { label: `print A5`, tile: [874, 1240], cols: 2, rows: 3, kind: `print`, mm: [148, 210] },
    a3: { label: `print A3`, tile: [1754, 2480], cols: 2, rows: 3, kind: `print`, mm: [297, 420] },
    letter: { label: `print letter`, tile: [1275, 1650], cols: 2, rows: 3, kind: `print`, mm: [215.9, 279.4] },
    slides: { label: `slides 16:9`, tile: [1920, 1080], cols: 1, rows: 5, kind: `slides` },
    slides43: { label: `slides 4:3`, tile: [1440, 1080], cols: 1, rows: 5, kind: `slides` },
  },
  On = [
    [`move`, `move`, `V`],
    [`select`, `select`, `M`],
    [`pencil`, `pencil`, `B`],
    [`spray`, `spray`, `A`],
    [`eraser`, `eraser`, `E`],
    [`line`, `line`, `L`],
    [`rect`, `rect`, `R`],
    [`ellipse`, `oval`, `O`],
    [`box`, `box`, `K`],
    [`fill`, `fill`, `G`],
    [`pick`, `pick`, `I`],
    [`text`, `text`, `T`],
  ],
  P = {
    phase: `loading`,
    err: ``,
    meta: null,
    doc: null,
    L: new Map(),
    active: ``,
    tool: `pencil`,
    fg: `#000000`,
    bg: `#ffffff`,
    size: 4,
    fillMode: `outline`,
    tol: 24,
    zoom: 1,
    sel: null,
    hist: [],
    fut: [],
    fonts: [],
    lib: [],
    me: ``,
    email: ``,
    status: ``,
    dirty: !1,
    dirtyLayers: new Set(),
    deadLayers: new Set(),
    stored: new Set(),
    dith: { algo: `atkinson`, palette: `bw`, pixel: 2, contrast: 0, brightness: 0, threshold: 128, smooth: 8, grain: 20 },
    boxShape: `rect`,
    boxStyle: { fill: `#ffffff`, stroke: `#000000`, sw: 3, sx: 10, sy: 12, sblur: 14, scolor: `rgba(0,0,0,0.45)`, radius: 40 },
    modal: null,
    find: { kind: `web`, q: ``, results: [], busy: !1 },
    libTab: `dropbox`,
    dbx: { path: ``, entries: null, cursor: ``, thumbs: {}, asked: {}, busy: !1, err: ``, q: ``, st: null },
    t0: performance.now(),
  };
try {
  ((P.tplMode = localStorage.getItem(`xn.tplMode`) || `update`), (P.onePost = localStorage.getItem(`xn.onePost`) === `1`));
} catch {
  P.tplMode = `update`;
}
var F,
  kn,
  An,
  jn,
  Mn,
  I,
  Nn = 0;
function L(e, t) {
  let n = document.createElement(`canvas`);
  return ((n.width = Math.max(1, e | 0)), (n.height = Math.max(1, t | 0)), n);
}
function Pn(e, t, n, r = `png`) {
  let i = L(t, n),
    a = { id: e, canvas: i, ctx: i.getContext(`2d`, { willReadFrequently: !0 }), kind: r, anim: null, src: null };
  return (P.L.set(e, a), a);
}
var Fn = 25e5;
async function In(e) {
  if (c(e))
    try {
      e = await o(e);
    } catch (e) {
      return (q(`could not open this .heic picture: ` + (e.message || e)), null);
    }
  let t = await ((e) =>
    new Promise((t) => {
      let n = new FileReader();
      ((n.onload = () => t(n.result)), n.readAsDataURL(e));
    }))(e);
  if (t.length <= Fn) return t;
  if (/gif/.test(e.type)) return (q(`this gif is too large (max about 4 MB): make it smaller first`), null);
  try {
    let n = await zn(t),
      r = /png|webp/.test(e.type),
      i = Math.min(3200, Math.max(n.naturalWidth, n.naturalHeight)),
      a = 0.9,
      o = t;
    for (let e = 0; e < 8 && o.length > Fn; e++) {
      let e = i / Math.max(n.naturalWidth, n.naturalHeight),
        t = L(Math.round(n.naturalWidth * e), Math.round(n.naturalHeight * e));
      (t.getContext(`2d`).drawImage(n, 0, 0, t.width, t.height), (o = t.toDataURL(r ? `image/webp` : `image/jpeg`, a)), (i *= 0.8), (a = Math.max(0.7, a - 0.04)));
    }
    return o.length > Fn
      ? (q(`the picture is still too large after compressing it`), null)
      : (q(`the picture was large: compressed to ` + ((o.length * 0.75) / 1e6).toFixed(1) + ` MB`), o);
  } catch {
    return (q(`this picture could not be read`), null);
  }
}
function Ln(e) {
  let t = e.toDataURL(`image/png`);
  if (t.length <= Fn) return t;
  let n = e.toDataURL(`image/webp`, 0.9);
  return n.startsWith(`data:image/webp`) ? n : Rn(e) ? t : e.toDataURL(`image/jpeg`, 0.9);
}
function Rn(e) {
  let t = document.createElement(`canvas`);
  ((t.width = 96), (t.height = 96));
  let n = t.getContext(`2d`, { willReadFrequently: !0 });
  n.drawImage(e, 0, 0, 96, 96);
  let r = n.getImageData(0, 0, 96, 96).data;
  for (let e = 3; e < r.length; e += 4) if (r[e] < 250) return !0;
  return !1;
}
function zn(e) {
  return new Promise((t, n) => {
    let r = new Image();
    ((r.onload = () => t(r)), (r.onerror = n), (r.src = e));
  });
}
async function Bn(e, t, n) {
  if (n === `gif`) {
    let n = await (await fetch(t)).arrayBuffer();
    try {
      let r = bt(n),
        i = Pn(e, r.width, r.height, `gif`);
      return ((i.anim = r.frames.length > 1 ? r : null), (i.src = t), i.ctx.drawImage(r.frames[0].canvas, 0, 0), i);
    } catch {}
  }
  let r = await zn(t),
    i = Pn(e, r.naturalWidth, r.naturalHeight, `png`);
  return (i.ctx.drawImage(r, 0, 0), /^data:image\/jpeg/.test(t) && (i.photo = !0), i);
}
function R(e) {
  P.dirtyLayers.add(e);
  let t = P.L.get(e);
  (t && (t.v = (t.v || 0) + 1), !P.adjBusy && P.lvl && P.lvl.layer === e && (P.lvl = null), z());
}
function z() {
  ((P.dirty = !0), (P.gen = (P.gen || 0) + 1), (P.status = `editing`), J(), clearTimeout(Nn), (Nn = setTimeout(Ka, 1600)));
}
function Vn(e, t, n) {
  let r = Dn[e];
  if (r.kind) {
    let t = {
      v: 1,
      format: e,
      tileW: r.tile[0],
      tileH: r.tile[1],
      layout: r.kind,
      pages: r.kind === `print` ? 4 : 5,
      facing: r.kind === `print`,
      mm: r.mm || null,
      margins: { t: 15, b: 20, i: 20, o: 15 },
      colgrid: { n: 2, gutter: 5 },
      bg: `#ffffff`,
      items: [],
      trace: null,
      palette: Pt[0].colors.slice(),
    };
    return (Object.assign(t, No(t, t.pages, t.facing)), t);
  }
  let i = t || r.cols,
    a = n || r.rows;
  return {
    v: 1,
    format: e,
    tileW: r.tile[0],
    tileH: r.tile[1],
    cols: i,
    rows: a,
    W: r.tile[0] * i,
    H: r.tile[1] * a,
    split: i * a > 1,
    bg: `#ffffff`,
    items: [],
    trace: null,
    palette: Pt[0].colors.slice(),
  };
}
var B = () => (P.doc ? P.doc.items : []),
  V = (e) => B().find((t) => t.id === e);
function Hn(e) {
  let t = M(`L`);
  Pn(t, P.doc.W, P.doc.H);
  let n = { id: M(`i`), type: `paint`, name: e || `paint ` + (B().filter((e) => e.type === `paint`).length + 1), layer: t, opacity: 1, visible: !0 };
  return (B().push(n), (P.active = n.id), R(t), n);
}
function Un(e = !0) {
  let t = V(P.active);
  if ((t && t.type === `paint` && t.visible) || (t && t.type === `image` && P.tool !== `pencil` && P.tool !== `spray`)) return t;
  let n = [...B()].reverse().find((e) => e.type === `paint` && e.visible);
  return n ? ((P.active = n.id), n) : e ? Hn() : null;
}
function Wn(e, t, n) {
  H(
    B()
      .filter((e) => e.type === `paint`)
      .map((e) => e.layer),
  );
  let r = P.doc,
    i = Dn[n || r.format];
  ((r.format = n || r.format), (r.tileW = i.tile[0]), (r.tileH = i.tile[1]), (r.cols = N(e, 1, 10)), (r.rows = N(t, 1, 10)));
  let a = r.tileW * r.cols,
    o = r.tileH * r.rows;
  (B().forEach((e) => {
    if (e.type !== `paint`) return;
    let t = P.L.get(e.layer);
    t ||= Pn(e.layer, r.W, r.H);
    let n = t.canvas,
      i = L(a, o);
    (i.getContext(`2d`, { willReadFrequently: !0 }).drawImage(n, 0, 0),
      (t.canvas = i),
      (t.ctx = i.getContext(`2d`, { willReadFrequently: !0 })),
      (n.width = 0),
      (n.height = 0),
      R(e.layer));
  }),
    (r.W = a),
    (r.H = o),
    r.cols * r.rows === 1 && (r.split = !1),
    Pr(),
    W(),
    X(),
    z());
}
var Gn = 6e8;
function Kn(e) {
  let t = L(e.width, e.height);
  return (t.getContext(`2d`, { willReadFrequently: !0 }).drawImage(e, 0, 0), t);
}
function qn(e) {
  let t = 0;
  for (let n of Object.values(e.layers || {})) t += n.width * n.height * 4;
  return t;
}
function Jn(e) {
  for (let t of Object.values(e.layers || {})) ((t.width = 0), (t.height = 0));
}
function Yn(e) {
  let t = e.reduce((e, t) => e + qn(t), 0);
  for (; e.length > 1 && (e.length > 30 || t > Gn);) {
    let n = e.shift();
    ((t -= qn(n)), Jn(n));
  }
}
function H(e = []) {
  let t = { doc: JSON.stringify(P.doc), active: P.active, layers: {} };
  (e.forEach((e) => {
    let n = P.L.get(e);
    n && (t.layers[e] = Kn(n.canvas));
  }),
    P.hist.push(t),
    Yn(P.hist),
    P.fut.forEach(Jn),
    (P.fut = []));
}
function Xn(e, t) {
  let n = { doc: JSON.stringify(P.doc), active: P.active, layers: {} };
  (Object.keys(e.layers).forEach((e) => {
    let t = P.L.get(e);
    t && (n.layers[e] = Kn(t.canvas));
  }),
    t.push(n),
    Yn(t),
    (P.doc = JSON.parse(e.doc)),
    (P.active = e.active));
  let r = (e) => {
    e && P.L.get(e) && (P.deadLayers.delete(e), P.stored.has(e) || P.dirtyLayers.add(e));
  };
  (P.doc.items.forEach((e) => r(e.layer)),
    P.doc.trace && r(P.doc.trace.layer),
    Object.keys(e.layers).forEach((t) => {
      let n = e.layers[t],
        r = P.L.get(t);
      ((r ||= Pn(t, n.width, n.height)),
        (r.canvas.width = n.width),
        (r.canvas.height = n.height),
        r.ctx.clearRect(0, 0, n.width, n.height),
        r.ctx.drawImage(n, 0, 0),
        R(t));
    }),
    Jn(e),
    Pr(),
    W(),
    X(),
    z());
}
function Zn() {
  let e = P.hist.pop();
  e && Xn(e, P.fut);
}
function Qn() {
  let e = P.fut.pop();
  e && Xn(e, P.hist);
}
var $n = null,
  er = () => ($n ||= L(8, 8).getContext(`2d`));
function U(e) {
  if (e.type === `image` || e.type === `box`) return { x: e.x, y: e.y, w: e.w, h: e.h };
  if (e.type === `text`) {
    let t = ct(jn || er(), pr(e)),
      n = gr(e);
    return { x: e.x - n, y: e.y - n, w: (e.w > 0 ? Math.max(e.w, t.w) : t.w) + n * 2, h: t.h + n * 2 };
  }
  return { x: 0, y: 0, w: P.doc.W, h: P.doc.H };
}
var tr = [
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
  nr = [
    [`left`, `left`, `against the left edge`],
    [`hcenter`, `centre`, `centred horizontally`],
    [`right`, `right`, `against the right edge`],
    [`top`, `top`, `against the top edge`],
    [`vmiddle`, `middle`, `centred vertically`],
    [`bottom`, `bottom`, `against the bottom edge`],
  ];
function rr(e, t, n = 0) {
  if (!e || e.type === `paint`) return;
  let r = P.doc,
    i = U(e),
    a = N(Math.floor((i.x + i.w / 2) / r.tileW), 0, r.cols - 1),
    o = N(Math.floor((i.y + i.h / 2) / r.tileH), 0, r.rows - 1),
    s = a * r.tileW,
    c = o * r.tileH;
  (H(),
    t === `left`
      ? (e.x = s + n)
      : t === `right`
        ? (e.x = s + r.tileW - i.w - n)
        : t === `hcenter`
          ? (e.x = Math.round(s + (r.tileW - i.w) / 2))
          : t === `top`
            ? (e.y = c + n)
            : t === `bottom`
              ? (e.y = c + r.tileH - i.h - n)
              : t === `vmiddle` && (e.y = Math.round(c + (r.tileH - i.h) / 2)),
    z(),
    W(),
    X());
}
function ir(e, { exportMode: t = !1, t: n = performance.now() - P.t0 } = {}) {
  let r = P.doc;
  if (
    (e.save(),
    (e.globalAlpha = 1),
    (e.globalCompositeOperation = `source-over`),
    e.clearRect(0, 0, r.W, r.H),
    r.bg !== `transparent` && ((e.fillStyle = r.bg), e.fillRect(0, 0, r.W, r.H)),
    !t && r.trace && r.trace.visible)
  ) {
    let t = P.L.get(r.trace.layer);
    t && ((e.globalAlpha = r.trace.opacity), e.drawImage(t.canvas, r.trace.x, r.trace.y, r.trace.w, r.trace.h), (e.globalAlpha = 1));
  }
  (B().forEach((t) => {
    if (!t.visible) return;
    let r = t.type !== `paint` && +t.rot ? +t.rot : 0;
    if (r) {
      let n = U(t),
        i = n.x + n.w / 2,
        a = n.y + n.h / 2;
      (e.save(), e.translate(i, a), e.rotate((r * Math.PI) / 180), e.translate(-i, -a));
    }
    (sr(e, t, n), r && e.restore());
  }),
    e.restore());
}
function ar(e) {
  if (!e || ![`text`, `box`].includes(e.type)) return;
  let t = U(e),
    n = Math.round(Math.max(40, (e.size || 0) * 0.6, Math.hypot(t.w, t.h) * 0.25)),
    r = Math.max(1, Math.min(2, 4e3 / Math.max(t.w + n * 2, t.h + n * 2))),
    i = Math.ceil((t.w + n * 2) * r),
    a = Math.ceil((t.h + n * 2) * r),
    o = L(i, a),
    s = o.getContext(`2d`),
    c = t.x - n,
    l = t.y - n,
    u = { ...e, opacity: 1, blend: void 0 };
  (s.scale(r, r), s.translate(-c, -l));
  let d = +e.rot || 0;
  if (d) {
    let e = t.x + t.w / 2,
      n = t.y + t.h / 2;
    (s.translate(e, n), s.rotate((d * Math.PI) / 180), s.translate(-e, -n));
  }
  let f = P.sharpText;
  P.sharpText = !0;
  try {
    sr(s, u, performance.now() - P.t0);
  } finally {
    P.sharpText = f;
  }
  let p = s.getImageData(0, 0, i, a).data,
    m = i,
    h = a,
    g = -1,
    _ = -1;
  for (let e = 0; e < a; e++) for (let t = 0; t < i; t++) p[(e * i + t) * 4 + 3] > 2 && (t < m && (m = t), t > g && (g = t), e < h && (h = e), e > _ && (_ = e));
  if (g < 0) {
    q(`nothing to turn into a picture`);
    return;
  }
  let v = g - m + 1,
    y = _ - h + 1,
    b = M(`L`);
  (Pn(b, v, y).ctx.drawImage(o, m, h, v, y, 0, 0, v, y), H());
  let x = {
      id: M(`i`),
      type: `image`,
      name:
        (e.type === `text`
          ? String(e.text || `text`)
              .split(
                `
`,
              )[0]
              .slice(0, 24)
          : `shape`) + ` (picture)`,
      layer: b,
      x: Math.round(c + m / r),
      y: Math.round(l + h / r),
      w: Math.round(v / r),
      h: Math.round(y / r),
      opacity: e.opacity == null ? 1 : e.opacity,
      blend: e.blend,
      visible: e.visible !== !1,
      pixelated: !1,
    },
    S = B(),
    C = S.indexOf(e);
  (S.splice(C, 1, x),
    (P.active = x.id),
    (P.multi = []),
    (P.tool = `move`),
    R(b),
    z(),
    so(),
    X(),
    W(),
    q(`now a picture: filters, cut-out and eraser work on it; undo gives the text back`));
}
function or(e, t) {
  let n = e.crop;
  return n ? { x: n.x * t.width, y: n.y * t.height, w: Math.max(1, n.w * t.width), h: Math.max(1, n.h * t.height) } : { x: 0, y: 0, w: t.width, h: t.height };
}
function sr(e, t, n) {
  if (((e.globalAlpha = t.opacity == null ? 1 : t.opacity), (e.globalCompositeOperation = t.blend || `source-over`), t.type === `paint`)) {
    let n = P.L.get(t.layer);
    n && e.drawImage(n.canvas, 0, 0);
  } else if (t.type === `image`) {
    let r = P.L.get(t.layer);
    if (!r) return;
    let i = r.anim ? xt(r.anim, n) : r.canvas;
    (e.save(),
      (e.imageSmoothingEnabled = !t.pixelated),
      (t.sx || t.sy || t.sblur) &&
        ((e.shadowColor = t.scolor || `rgba(0,0,0,.45)`), (e.shadowOffsetX = +t.sx || 0), (e.shadowOffsetY = +t.sy || 0), (e.shadowBlur = +t.sblur || 0)));
    let a = t.grid && t.grid.cols * t.grid.rows > 1 ? t.grid : null,
      o = or(t, i),
      s = P.crop && P.crop.id === t.id && P.crop.F;
    if (s) t.flipX ? (e.save(), e.translate(s.x + s.w, s.y), e.scale(-1, 1), e.drawImage(i, 0, 0, s.w, s.h), e.restore()) : e.drawImage(i, s.x, s.y, s.w, s.h);
    else if (a) {
      let n = +a.gap || 0,
        r = (t.w - n * (a.cols - 1)) / a.cols,
        s = (t.h - n * (a.rows - 1)) / a.rows,
        c = o.w,
        l = o.h,
        u = Math.max(r / c, s / l),
        d = r / u,
        f = s / u,
        p = o.x + (c - d) / 2,
        m = o.y + (l - f) / 2;
      for (let o = 0; o < a.rows; o++)
        for (let c = 0; c < a.cols; c++) {
          let l = t.x + c * (r + n),
            u = t.y + o * (s + n);
          (t.flipX ? !(a.mirror && c % 2) : a.mirror && c % 2)
            ? (e.save(), e.translate(l + r, u), e.scale(-1, 1), e.drawImage(i, p, m, d, f, 0, 0, r, s), e.restore())
            : e.drawImage(i, p, m, d, f, l, u, r, s);
        }
    } else if (t.cover) {
      let n = o.w,
        r = o.h,
        a = Math.max(t.w / n, t.h / r),
        s = t.w / a,
        c = t.h / a,
        l = (n - s) / 2 + ((+t.px || 0) * s) / 100,
        u = (r - c) / 2 + ((+t.py || 0) * c) / 100,
        d = o.x + N(l, 0, n - s),
        f = o.y + N(u, 0, r - c);
      t.flipX
        ? (e.save(), e.translate(t.x + t.w, t.y), e.scale(-1, 1), e.drawImage(i, d, f, s, c, 0, 0, t.w, t.h), e.restore())
        : e.drawImage(i, d, f, s, c, t.x, t.y, t.w, t.h);
    } else
      t.flipX
        ? (e.save(), e.translate(t.x + t.w, t.y), e.scale(-1, 1), e.drawImage(i, o.x, o.y, o.w, o.h, 0, 0, t.w, t.h), e.restore())
        : e.drawImage(i, o.x, o.y, o.w, o.h, t.x, t.y, t.w, t.h);
    let c = +t.sw || 0;
    (c &&
      ((e.shadowColor = `transparent`),
      (e.lineWidth = c),
      (e.strokeStyle = t.stroke || `#000000`),
      (e.lineJoin = `miter`),
      t.dash && e.setLineDash([c * 3, c * 2]),
      e.strokeRect(t.x + c / 2, t.y + c / 2, t.w - c, t.h - c),
      e.setLineDash([])),
      e.restore());
  } else if (t.type === `text`) {
    if (P.editing === t.id && e === jn) {
      t.boxOn && _r(e, t);
      return;
    }
    let r = pr(t);
    (Er(r), t.boxOn && _r(e, t));
    let i = (r.fx || {}).glitter ? br(e, r, n) : null,
      a = !1;
    if (t.clipPage) {
      let n = Q(vo({ x: t.x + Math.max(10, (t.w || 0) / 2), y: t.y + t.size }));
      (e.save(), e.beginPath(), e.rect(n.x, n.y, n.w, n.h), e.clip(), (a = !0));
    }
    (i ? e.drawImage(i.cv, r.x - i.M, r.y - i.M) : P.sharpText ? qe(e, r) : lt(e, r), a && e.restore());
  } else if (t.type === `box`) {
    let r = t.layer && P.L.get(t.layer);
    gn(e, t, r ? (r.anim ? xt(r.anim, n) : r.canvas) : null);
  }
}
var cr = new Map(),
  lr = new Map();
function ur(e) {
  let t = ((+e.rot || 0) * Math.PI) / 180;
  if (!t) return { x: e.x, y: e.y, w: e.w, h: e.h };
  let n = Math.abs(Math.cos(t)),
    r = Math.abs(Math.sin(t)),
    i = e.w * n + e.h * r,
    a = e.w * r + e.h * n;
  return { x: e.x + e.w / 2 - i / 2, y: e.y + e.h / 2 - a / 2, w: i, h: a, rot: !0 };
}
function dr(e) {
  let t = e.layer && P.L.get(e.layer),
    n = e.type === `image` && e.grid && e.grid.cols * e.grid.rows > 1,
    r = [e.type, e.shape || ``, e.layer || ``, Math.round(e.w), Math.round(e.h), +!!e.flipX, +!!n, t ? t.v || 0 : ``, e.radius || ``].join(`|`),
    i = cr.get(r);
  if (i) return i;
  let a = N(Math.round((128 * e.w) / Math.max(1, e.h)), 8, 512),
    o = L(a, 128),
    s = o.getContext(`2d`, { willReadFrequently: !0 });
  e.type === `box`
    ? (hn(s, { ...e, x: 0, y: 0, w: a, h: 128, radius: e.radius == null ? null : (e.radius * a) / Math.max(1, e.w) }), (s.fillStyle = `#000`), s.fill())
    : !t || n
      ? s.fillRect(0, 0, a, 128)
      : (e.flipX && (s.translate(a, 0), s.scale(-1, 1)), s.drawImage(t.canvas, 0, 0, a, 128));
  let c = s.getImageData(0, 0, a, 128).data,
    l = [];
  for (let e = 0; e < 128; e++) {
    let t = -1,
      n = -1;
    for (let r = 0; r < a; r++) c[(e * a + r) * 4 + 3] > 24 && (t < 0 && (t = r), (n = r));
    l.push(t < 0 ? null : [t / a, (n + 1) / a]);
  }
  return ((o.width = 0), (i = { rows: l }), cr.set(r, i), cr.size > 200 && cr.delete(cr.keys().next().value), i);
}
function fr(e) {
  let t = P.doc,
    n = e.fx || {};
  if (!t || !e.around || !(e.w > 0) || n.warp === `arc` || n.warp === `wave`) return null;
  let r = Math.max(0.2, (+e.stretchY || 100) / 100),
    i = e.size * (e.lh || 1.15) * r,
    a = (n.outline || 0) + (n.outline2 || 0) + (n.glow || 0),
    o = e.aroundGap == null ? Math.round(e.size * 0.6) : +e.aroundGap,
    s = e.x + a,
    c = e.y + a,
    l = e.w,
    u = Math.max(i, e.size * 1.05 * r),
    d = N(Math.ceil((t.H - c) / i) + 1, 1, 400),
    f = B()
      .filter((t) => t !== e && t.visible !== !1 && (t.type === `image` || (t.type === `box` && !t.ground && !t.wash)))
      .map((e) => ({ o: e, b: ur(e) }))
      .filter(({ b: e }) => e.x < s + l + o && e.x + e.w > s - o && e.y + e.h > c - o && e.y < c + d * i + o)
      .filter(({ b: e }) => !(e.x <= s && e.x + e.w >= s + l && e.y <= c && e.y + e.h >= c + u));
  if (!f.length) return null;
  let p =
      Math.round(e.x) +
      `,` +
      Math.round(e.y) +
      `,` +
      l +
      `,` +
      e.size +
      `,` +
      e.lh +
      `,` +
      o +
      `|` +
      f
        .map(({ o: e }) =>
          [
            Math.round(e.x),
            Math.round(e.y),
            Math.round(e.w),
            Math.round(e.h),
            e.rot || 0,
            e.shape || ``,
            e.layer || ``,
            (e.layer && P.L.get(e.layer) && P.L.get(e.layer).v) || 0,
          ].join(`,`),
        )
        .join(`;`) +
      `|` +
      t.H,
    m = lr.get(e.id);
  if (m && m.sig === p) return m.flow;
  let h = [],
    g = !1;
  for (let e = 0; e < d; e++) {
    let t = c + e * i - o,
      n = c + e * i + u + o,
      r = [];
    for (let { o: e, b: i } of f) {
      if (n <= i.y || t >= i.y + i.h) continue;
      let a = i.x,
        c = i.x + i.w;
      if (!i.rot) {
        let r = dr(e),
          i = r.rows.length,
          o = N(Math.floor(((t - e.y) / e.h) * i), 0, i - 1),
          s = N(Math.ceil(((n - e.y) / e.h) * i), 0, i - 1),
          l = 2,
          u = -1;
        for (let e = o; e <= s; e++) {
          let t = r.rows[e];
          t && ((l = Math.min(l, t[0])), (u = Math.max(u, t[1])));
        }
        if (u < 0) continue;
        ((a = e.x + l * e.w), (c = e.x + u * e.w));
      }
      r.push([a - o - s, c + o - s]);
    }
    if (!r.length) continue;
    r.sort((e, t) => e[0] - t[0]);
    let a = [],
      d = 0;
    for (let [e, t] of r) if ((e > d && a.push([Math.round(d), Math.round(Math.min(e, l))]), (d = Math.max(d, t)), d >= l)) break;
    (d < l && a.push([Math.round(d), Math.round(l)]), (h[e] = a.filter(([e, t]) => t > e)), (g = !0));
  }
  let _ = g ? h : null;
  return (lr.set(e.id, { sig: p, flow: _ }), lr.size > 300 && lr.delete(lr.keys().next().value), _);
}
function pr(e) {
  if (!e.around) return e;
  let t = fr(e);
  return t ? { ...e, flow: t } : e;
}
function mr() {
  return B().some(
    (e) =>
      ((e.type === `image` || e.type === `box`) && e.layer && e.visible && P.L.get(e.layer) && P.L.get(e.layer).anim) ||
      (e.type === `text` && e.visible && e.fx && e.fx.glitter),
  );
}
var hr = () => B().some((e) => e.type === `text` && e.visible && e.fx && e.fx.glitter);
function gr(e) {
  return e.boxOn ? Math.max(0, +e.boxPad || 0) + Math.max(0, +e.boxSw || 0) / 2 : 0;
}
function _r(e, t) {
  let n = ct(jn || er(), pr(t)),
    r = Math.max(0, +t.boxPad || 0),
    i = Math.max(0, +t.boxSw || 0),
    a = (t.w > 0 ? Math.max(t.w, n.w) : n.w) + r * 2,
    o = n.h + r * 2,
    s = t.x - r,
    c = t.y - r;
  if ((e.save(), t.boxShadow)) {
    e.fillStyle = t.boxStroke || `#000000`;
    let n = Math.max(4, Math.round(t.size * 0.18));
    e.fillRect(s + n, c + n, a, o);
  }
  (t.boxFill && t.boxFill !== `transparent` && ((e.fillStyle = t.boxFill), e.fillRect(s, c, a, o)),
    i && ((e.lineWidth = i), (e.strokeStyle = t.boxStroke || `#000000`), (e.lineJoin = `miter`), e.strokeRect(s, c, a, o)),
    e.restore());
}
var vr = new Map(),
  yr = {
    silver: [`#ffffff`, `#e6e9ee`, `#b9c0c9`, `#8a929c`, `#f7f9fc`],
    gold: [`#fff8d6`, `#ffe08a`, `#f2b93b`, `#b07a1c`, `#fffbe9`],
    pink: [`#fff0f7`, `#ffc2e0`, `#ff86c2`, `#e0428f`, `#ffffff`],
    blue: [`#eef3ff`, `#a9bcff`, `#5b7bff`, `#1a2bff`, `#ffffff`],
    rainbow: [`#ff5c5c`, `#ffd23f`, `#5cff8a`, `#4fc3ff`, `#c77dff`, `#ffffff`],
  };
function br(e, t, n) {
  let r = ut(jn || er(), t);
  if (!r) return null;
  let i = vr.get(r.k);
  if (!i || i.cv !== r.cv) {
    let e = yr[t.fx.glitter] || yr.silver,
      n = r.cv.width,
      a = r.cv.height,
      o = r.cv.getContext(`2d`).getImageData(0, 0, n, a).data,
      s = Math.max(1, Math.round(t.size / 45)),
      c = [];
    for (let r = 0; r < 3; r++) {
      let r = new ImageData(n, a),
        i = r.data;
      for (let t = 0; t < a; t += s)
        for (let r = 0; r < n; r += s) {
          if (o[(t * n + r) * 4 + 3] < 20) continue;
          let c = e[(Math.random() * e.length) | 0],
            l = parseInt(c.slice(1, 3), 16),
            u = parseInt(c.slice(3, 5), 16),
            d = parseInt(c.slice(5, 7), 16);
          for (let e = t; e < t + s && e < a; e++)
            for (let t = r; t < r + s && t < n; t++) {
              let r = (e * n + t) * 4;
              o[r + 3] < 20 || ((i[r] = l), (i[r + 1] = u), (i[r + 2] = d), (i[r + 3] = o[r + 3]));
            }
        }
      let l = L(n, a),
        u = l.getContext(`2d`);
      u.putImageData(r, 0, 0);
      let d = Math.max(3, Math.round((n * a) / 6e4));
      for (let e = 0; e < d * 4 && e < 400; e++) {
        let e = Math.random() * n,
          r = Math.random() * a;
        if (o[((r | 0) * n + (e | 0)) * 4 + 3] < 120 || Math.random() > 0.3) continue;
        let i = t.size * (0.12 + Math.random() * 0.22);
        (u.save(),
          u.translate(e, r),
          (u.fillStyle = `#ffffff`),
          (u.shadowColor = `#ffffff`),
          (u.shadowBlur = i * 0.6),
          u.beginPath(),
          u.moveTo(0, -i),
          u.quadraticCurveTo(0, 0, i, 0),
          u.quadraticCurveTo(0, 0, 0, i),
          u.quadraticCurveTo(0, 0, -i, 0),
          u.quadraticCurveTo(0, 0, 0, -i),
          u.fill(),
          u.restore());
      }
      c.push(l);
    }
    if (
      (i &&
        i.frames.forEach((e) => {
          ((e.width = 0), (e.height = 0));
        }),
      (i = { cv: r.cv, M: r.M, frames: c }),
      vr.set(r.k, i),
      vr.size > 30)
    ) {
      let e = vr.keys().next().value;
      (vr.get(e).frames.forEach((e) => {
        e.width = 0;
      }),
        vr.delete(e));
    }
  }
  return { cv: i.frames[Math.floor((n || 0) / 150) % 3], M: i.M };
}
var xr = {
    "Noto Sans JP": `100;300;400;500;700;900`,
    "Zen Maru Gothic": `300;400;500;700;900`,
    "Roboto Condensed": `100;200;300;400;500;700;900`,
    "Barlow Condensed": `100;200;300;400;500;700;900`,
    Inter: `100;200;300;400;500;700;900`,
    "Work Sans": `100;200;300;400;500;700;900`,
    "IBM Plex Sans Condensed": `100;200;300;400;500;700`,
    "Pixelify Sans": `400;500;700`,
  },
  Sr = [
    `Barlow Condensed`,
    `DotGothic16`,
    `Hachi Maru Pop`,
    `IBM Plex Sans Condensed`,
    `Inter`,
    `Noto Sans JP`,
    `Press Start 2P`,
    `Pixelify Sans`,
    `Roboto Condensed`,
    `Silkscreen`,
    `VT323`,
    `Work Sans`,
    `Zen Maru Gothic`,
  ],
  Cr = null,
  wr = new Set();
function Tr() {
  Cr ||
    ((Cr = document.createElement(`link`)),
    (Cr.rel = `stylesheet`),
    (Cr.href = `https://fonts.googleapis.com/css2?` + Sr.map((e) => `family=` + e.replace(/ /g, `+`) + (xr[e] ? `:wght@` + xr[e] : ``)).join(`&`) + `&display=swap`),
    document.head.appendChild(Cr));
}
function Er(e) {
  let t = [e.font, e.capFont].concat((e.runs || []).map((e) => e.font)).filter((e) => e && Sr.includes(e));
  if (t.length) {
    Tr();
    for (let n of new Set(t)) {
      let t = n + `|` + e.text;
      if (wr.has(t)) continue;
      wr.add(t);
      let r = () =>
        document.fonts
          .load((e.weight || 400) + ` 32px "` + n + `"`, String(e.text || `a`).slice(0, 2e3))
          .then((e) => {
            e && e.length && (st(), vr.clear(), W());
          })
          .catch(() => {});
      Cr.sheet ? r() : Cr.addEventListener(`load`, r, { once: !0 });
    }
  }
}
var Dr = 0,
  Or = 0,
  kr = () => !!(P.doc && ((P.doc.layout === `slides` && !P.allSlides) || (!P.doc.layout && P.onePost && Z() > 1)));
function Ar() {
  let e = P.doc;
  return kr() ? Q(N(P.curPost || 1, 1, Z())) : { x: 0, y: 0, w: e.W, h: e.H };
}
function jr() {
  if (((Or = 0), !P.doc || !jn)) return;
  let e = Ar();
  (jn.save(), jn.translate(-e.x, -e.y), ir(jn), jn.restore(), Nr(), kr() && So());
}
function W() {
  Or ||= requestAnimationFrame(jr);
}
function Mr(e) {
  (mr() && e - Dr > (hr() && !B().some((e) => e.layer && e.visible && P.L.get(e.layer) && P.L.get(e.layer).anim) ? 150 : 60) && ((Dr = e), jr()),
    requestAnimationFrame(Mr));
}
function Nr(e) {
  let t = P.doc,
    n = Ar();
  (I.setTransform(1, 0, 0, 1, -n.x, -n.y), I.clearRect(n.x, n.y, n.w, n.h));
  let r = 1 / P.zoom;
  if (((I.lineWidth = Math.max(1, 1.5 * r)), t.layout && !kr())) ss(r);
  else if (P.gapsOn && t.cols * t.rows > 1) {
    let e = 4 * r;
    I.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--stage`).trim() || `#f0f0f0`;
    for (let n = 1; n < t.cols; n++) I.fillRect(n * t.tileW - e / 2, 0, e, t.H);
    for (let n = 1; n < t.rows; n++) I.fillRect(0, n * t.tileH - e / 2, t.W, e);
  }
  (P.multi || []).map(V).forEach((e) => {
    if (!e || e.type === `paint`) return;
    let t = U(e);
    ((I.strokeStyle = `#1a2bff`), I.setLineDash([6 * r, 4 * r]), I.strokeRect(t.x, t.y, t.w, t.h), I.setLineDash([]));
  });
  let i = V(P.active);
  if (i && i.type !== `paint` && i.visible) {
    let e = U(i);
    if ((I.save(), +i.rot)) {
      let t = e.x + e.w / 2,
        n = e.y + e.h / 2;
      (I.translate(t, n), I.rotate((i.rot * Math.PI) / 180), I.translate(-t, -n));
    }
    ((I.strokeStyle = `#1a2bff`), I.setLineDash([6 * r, 4 * r]), I.strokeRect(e.x, e.y, e.w, e.h), I.setLineDash([]), I.restore(), (I.fillStyle = `#1a2bff`));
    let t = 12 * r;
    I.fillRect(e.x + e.w - t / 2, e.y + e.h - t / 2, t, t);
  }
  if (
    (P.sel &&
      ((I.strokeStyle = `#000`),
      I.setLineDash([5 * r, 5 * r]),
      I.strokeRect(P.sel.x, P.sel.y, P.sel.w, P.sel.h),
      (I.strokeStyle = `#fff`),
      (I.lineDashOffset = 5 * r),
      I.strokeRect(P.sel.x, P.sel.y, P.sel.w, P.sel.h),
      I.setLineDash([]),
      (I.lineDashOffset = 0)),
    P.guides &&
      ((I.strokeStyle = `#ff2fa8`),
      (I.lineWidth = Math.max(1, 1 * r)),
      P.guides.x != null && (I.beginPath(), I.moveTo(P.guides.x, 0), I.lineTo(P.guides.x, t.H), I.stroke()),
      P.guides.y != null && (I.beginPath(), I.moveTo(0, P.guides.y), I.lineTo(t.W, P.guides.y), I.stroke())),
    P.crop)
  ) {
    let e = P.crop,
      t = V(e.id);
    if (t) {
      let n = e.F || t;
      ((I.fillStyle = `rgba(0,0,0,0.55)`),
        I.beginPath(),
        I.rect(n.x, n.y, n.w, n.h),
        I.rect(e.x + e.w, e.y, -e.w, e.h),
        I.fill(`evenodd`),
        (I.strokeStyle = `#ffffff`),
        (I.lineWidth = Math.max(1, 1.5 * r)),
        I.strokeRect(e.x, e.y, e.w, e.h),
        (I.strokeStyle = `rgba(255,255,255,0.5)`),
        (I.lineWidth = Math.max(1, r)),
        I.beginPath());
      for (let t = 1; t < 3; t++)
        (I.moveTo(e.x + (e.w * t) / 3, e.y), I.lineTo(e.x + (e.w * t) / 3, e.y + e.h), I.moveTo(e.x, e.y + (e.h * t) / 3), I.lineTo(e.x + e.w, e.y + (e.h * t) / 3));
      (I.stroke(), (I.fillStyle = `#ffffff`));
      let i = 12 * r;
      [
        [e.x, e.y],
        [e.x + e.w / 2, e.y],
        [e.x + e.w, e.y],
        [e.x, e.y + e.h / 2],
        [e.x + e.w, e.y + e.h / 2],
        [e.x, e.y + e.h],
        [e.x + e.w / 2, e.y + e.h],
        [e.x + e.w, e.y + e.h],
      ].forEach(([e, t]) => I.fillRect(e - i / 2, t - i / 2, i, i));
    }
  }
  e && e(I);
}
function Pr() {
  if (!P.doc || !An) return;
  li && setTimeout(di, 0);
  let e = Ar();
  ((An.width !== e.w || An.height !== e.h) && ((An.width = e.w), (An.height = e.h), (Mn.width = e.w), (Mn.height = e.h)),
    (kn.style.width = Math.round(e.w * P.zoom) + `px`),
    (kn.style.height = Math.round(e.h * P.zoom) + `px`),
    document.body.classList.toggle(`slideview`, kr()),
    wo());
}
function Fr(e, t, n) {
  if (!P.doc || !An) return;
  let r = F.getBoundingClientRect();
  t ?? ((t = r.left + r.width / 2), (n = r.top + r.height / 2));
  let i = An.getBoundingClientRect(),
    a = (t - i.left) / i.width,
    o = (n - i.top) / i.height;
  ((P.zoom = N(e, 0.05, 8)), Pr(), W());
  let s = An.getBoundingClientRect();
  ((F.scrollLeft += s.left + a * s.width - t), (F.scrollTop += s.top + o * s.height - n), J());
}
function Ir(e) {
  if (!P.doc) return;
  if (((e = N(e, 1, Z())), kr())) {
    bo(e);
    return;
  }
  P.curPost = e;
  let t = Q(e),
    n = F.clientWidth - 60,
    r = F.clientHeight - 60;
  ((P.zoom = N(Math.min(n / t.w, r / t.h), 0.05, 8)),
    Pr(),
    W(),
    (F.scrollLeft = kn.offsetLeft + t.x * P.zoom - (F.clientWidth - t.w * P.zoom) / 2),
    (F.scrollTop = kn.offsetTop + t.y * P.zoom - (F.clientHeight - t.h * P.zoom) / 2),
    J());
}
function Lr() {
  if (!P.doc) return;
  let e = Ar(),
    t = F.clientWidth - 80,
    n = F.clientHeight - 80;
  ((P.zoom = N(Math.min(t / e.w, n / e.h), 0.05, 4)), Pr(), W(), J());
}
function Rr() {
  let e = P.doc;
  if (!e) return 1;
  let t = Z();
  if (t <= 1) return 1;
  let n = N(P.curPost || 1, 1, t);
  if (kr()) return n;
  let r = F || An;
  if (!r || !An) return n;
  let i = r.getBoundingClientRect(),
    a = An.getBoundingClientRect(),
    o = Math.max(i.left, a.left),
    s = Math.min(i.right, a.right),
    c = Math.max(i.top, a.top),
    l = Math.min(i.bottom, a.bottom);
  if (s <= o || l <= c) return n;
  let u = (t, n) => ({ x: ((t - a.left) / a.width) * e.W, y: ((n - a.top) / a.height) * e.H }),
    d = u(o, c),
    f = u(s, l),
    p = Q(n);
  return Math.max(0, Math.min(f.x, p.x + p.w) - Math.max(d.x, p.x)) * Math.max(0, Math.min(f.y, p.y + p.h) - Math.max(d.y, p.y)) > p.w * p.h * 0.25
    ? n
    : vo({ x: (d.x + f.x) / 2, y: (d.y + f.y) / 2 });
}
function zr() {
  return Q(Rr());
}
function Br(e) {
  let t = An.getBoundingClientRect(),
    n = Ar();
  return { x: n.x + ((e.clientX - t.left) / t.width) * n.w, y: n.y + ((e.clientY - t.top) / t.height) * n.h };
}
function Vr() {
  let e = [P.active, ...(P.multi || [])].filter(Boolean);
  return [...new Set(e)].map(V).filter((e) => e && e.type !== `paint`);
}
function Hr(e) {
  let t = e.filter((e) => e && e.type !== `paint`);
  ((P.active = t.length ? t[t.length - 1].id : ``), (P.multi = t.slice(0, -1).map((e) => e.id)));
}
function Ur(e) {
  let t = Vr();
  t.includes(e) ? Hr(t.filter((t) => t !== e)) : Hr([...t, e]);
}
function Wr(e) {
  let t = [...B()].reverse();
  for (let n of t) {
    if (!n.visible || n.type === `paint` || n.ground || n.wash || (n.type === `box` && !n.layer && n.w >= P.doc.tileW - 1 && n.h >= P.doc.tileH - 1)) continue;
    let t = U(n);
    if (e.x >= t.x && e.x <= t.x + t.w && e.y >= t.y && e.y <= t.y + t.h) return n;
  }
  return null;
}
function Gr(e, t) {
  if (e.type !== `image`) return t;
  let n = P.L.get(e.layer),
    r = ((t.x - e.x) / e.w) * n.canvas.width;
  return (e.flipX && (r = n.canvas.width - r), { x: r, y: ((t.y - e.y) / e.h) * n.canvas.height });
}
function Kr(e, t, n, r, i, a) {
  let o = e.ctx;
  (o.save(), (o.globalCompositeOperation = i ? `destination-out` : `source-over`), (o.fillStyle = i ? `#000` : a));
  let s = Math.max(1, r | 0);
  (o.fillRect(Math.round(t - s / 2), Math.round(n - s / 2), s, s), o.restore());
}
function qr(e, t, n, r, i, a) {
  let o = n.x - t.x,
    s = n.y - t.y,
    c = Math.max(1, Math.ceil(Math.hypot(o, s) / Math.max(1, r / 3)));
  for (let n = 1; n <= c; n++) Kr(e, t.x + (o * n) / c, t.y + (s * n) / c, r, i, a);
}
function Jr(e, t, n, r) {
  if (P.sprayStyle === `paint` || P.sprayStyle === `paint2`) {
    let i = n * 3,
      a = e.ctx,
      o = P.sprayStyle === `paint2` ? 2 : 1;
    a.fillStyle = r;
    for (let e = 0; e < n * 3; e++) {
      let e = Math.random() * Math.PI * 2,
        n = i * Math.sqrt(Math.random());
      a.fillRect(Math.round(t.x + Math.cos(e) * n), Math.round(t.y + Math.sin(e) * n), o, o);
    }
    return;
  }
  let i = n * 3,
    a = e.ctx;
  a.fillStyle = r;
  for (let e = 0; e < n * 4; e++) {
    let e = Math.random() * Math.PI * 2,
      r = Math.random() * i;
    a.fillRect(Math.round(t.x + Math.cos(e) * r), Math.round(t.y + Math.sin(e) * r), 1 + +(n > 12), 1 + +(n > 12));
  }
}
function Yr(e, t, n, r, i) {
  let a = e.canvas.width,
    o = e.canvas.height;
  if (((t |= 0), (n |= 0), t < 0 || n < 0 || t >= a || n >= o)) return;
  let s = e.ctx.getImageData(0, 0, a, o),
    c = s.data,
    l = (n * a + t) * 4,
    u = [c[l], c[l + 1], c[l + 2], c[l + 3]],
    [d, p, m] = f(r);
  if (u[0] === d && u[1] === p && u[2] === m && u[3] === 255) return;
  let h = (e) => Math.abs(c[e] - u[0]) <= i && Math.abs(c[e + 1] - u[1]) <= i && Math.abs(c[e + 2] - u[2]) <= i && Math.abs(c[e + 3] - u[3]) <= i,
    g = [[t, n]],
    _ = new Uint8Array(a * o);
  for (; g.length;) {
    let [e, t] = g.pop(),
      n = t * a + e;
    for (; e >= 0 && !_[n] && h(n * 4);) (e--, n--);
    (e++, n++);
    let r = !1,
      i = !1;
    for (; e < a && !_[n] && h(n * 4);) {
      _[n] = 1;
      let s = n * 4;
      if (((c[s] = d), (c[s + 1] = p), (c[s + 2] = m), (c[s + 3] = 255), t > 0)) {
        let i = n - a;
        !_[i] && h(i * 4) ? (r ||= (g.push([e, t - 1]), !0)) : (r = !1);
      }
      if (t < o - 1) {
        let r = n + a;
        !_[r] && h(r * 4) ? (i ||= (g.push([e, t + 1]), !0)) : (i = !1);
      }
      (e++, n++);
    }
  }
  e.ctx.putImageData(s, 0, 0);
}
var Xr = (e) => {
  let t = Math.sin(e * 12.9898 + 78.233) * 43758.5453;
  return t - Math.floor(t);
};
function Zr(e, t, n, r) {
  let i = P.shake * (1.2 + r * 0.35),
    a = P.shakeSeed || 1,
    o = 0,
    s = 0;
  (t.forEach((t, n) => {
    ((o = o * 0.75 + (Xr(a + n * 2) - 0.5) * i), (s = s * 0.75 + (Xr(a + n * 2 + 1) - 0.5) * i), n ? e.lineTo(t.x + o, t.y + s) : e.moveTo(t.x + o, t.y + s));
  }),
    n && e.closePath());
}
function Qr(e, t, n) {
  let r = Math.max(2, Math.ceil(Math.hypot(t.x - e.x, t.y - e.y) / n)),
    i = [];
  for (let n = 0; n <= r; n++) i.push({ x: e.x + ((t.x - e.x) * n) / r, y: e.y + ((t.y - e.y) * n) / r });
  return i;
}
function $r(e, t, n, r, i) {
  (e.save(),
    (e.lineWidth = Math.max(1, i)),
    (e.strokeStyle = P.fg),
    (e.fillStyle = P.fillMode === `both` ? P.bg : P.fg),
    (e.lineCap = `square`),
    (e.imageSmoothingEnabled = !1));
  let a = Math.min(n.x, r.x),
    o = Math.min(n.y, r.y),
    s = Math.abs(r.x - n.x),
    c = Math.abs(r.y - n.y);
  if ((e.beginPath(), P.shake)) {
    let l = Math.max(6, i * 2.5);
    if (t === `line`) {
      ((e.lineCap = `round`), (e.lineJoin = `round`), Zr(e, Qr(n, r, l), !1, i), e.stroke(), e.restore());
      return;
    }
    let u;
    if (t === `rect`) {
      let e = { x: a, y: o },
        t = { x: a + s, y: o },
        n = { x: a + s, y: o + c },
        r = { x: a, y: o + c };
      u = [...Qr(e, t, l), ...Qr(t, n, l).slice(1), ...Qr(n, r, l).slice(1), ...Qr(r, e, l).slice(1)];
    } else {
      let e = Math.max(24, Math.round((Math.PI * (s + c)) / l));
      u = [];
      for (let t = 0; t < e; t++) {
        let n = (t / e) * Math.PI * 2;
        u.push({ x: a + s / 2 + (Math.cos(n) * s) / 2, y: o + c / 2 + (Math.sin(n) * c) / 2 });
      }
    }
    ((e.lineJoin = `round`), Zr(e, u, !0, i), P.fillMode !== `outline` && e.fill(), P.fillMode !== `fill` && e.stroke(), e.restore());
  } else
    t === `line`
      ? (e.moveTo(n.x, n.y), e.lineTo(r.x, r.y), e.stroke(), e.restore())
      : (t === `rect` ? e.rect(a, o, s, c) : e.ellipse(a + s / 2, o + c / 2, s / 2, c / 2, 0, 0, Math.PI * 2),
        P.fillMode !== `outline` && e.fill(),
        P.fillMode !== `fill` && e.stroke(),
        e.restore());
}
function ei(e, t) {
  let n = Math.min(e.x, t.x),
    r = Math.min(e.y, t.y),
    i = Math.abs(t.x - e.x),
    a = Math.abs(t.y - e.y);
  if (i < 12 || a < 12) {
    let t = P.doc;
    ((i = Math.round(t.tileW * 0.5)), (a = Math.round(t.tileH * 0.3)), (n = e.x - i / 2), (r = e.y - a / 2));
  }
  return { type: `box`, shape: P.boxShape, x: Math.round(n), y: Math.round(r), w: Math.round(i), h: Math.round(a), ...P.boxStyle };
}
function ti(e, t) {
  H();
  let n = { id: M(`i`), name: `box`, opacity: 1, visible: !0, ...ei(e, t) };
  return (B().push(n), (P.active = n.id), (P.tool = `move`), z(), so(), X(), W(), n);
}
async function ni(e, t) {
  let n = await In(t);
  if (!n) return;
  let r = M(`L`);
  (await Bn(r, n, /gif/.test(t.type) ? `gif` : `png`),
    H(),
    e.layer && P.deadLayers.add(e.layer),
    (e.layer = r),
    (e.pz = 1),
    (e.px = 0),
    (e.py = 0),
    R(r),
    W(),
    X(),
    q(`photo put inside the ` + (e.shape || `box`)));
}
function ri(e, t) {
  if (!e || e.type !== `image` || !P.L.get(e.layer)) return;
  if ((H(), e.crop || e.cover)) {
    e.cover && Hi(e);
    let t = P.L.get(e.layer),
      n = or(e, t.canvas),
      r = M(`L`),
      i = Pn(r, Math.max(1, Math.round(n.w)), Math.max(1, Math.round(n.h)));
    (i.ctx.drawImage(t.canvas, n.x, n.y, n.w, n.h, 0, 0, i.canvas.width, i.canvas.height), (e.layer = r), delete e.crop, R(r));
  }
  let { x: n, y: r, w: i, h: a } = e;
  if (vn.includes(t)) {
    let e = Math.min(i, a);
    ((n += (i - e) / 2), (r += (a - e) / 2), (i = a = e));
  }
  let o = {
      id: M(`i`),
      type: `box`,
      name: e.name,
      shape: t,
      x: Math.round(n),
      y: Math.round(r),
      w: Math.round(i),
      h: Math.round(a),
      fill: `transparent`,
      stroke: `#000000`,
      sw: 0,
      layer: e.layer,
      px: 0,
      py: 0,
      pz: 1,
      opacity: e.opacity == null ? 1 : e.opacity,
      blend: e.blend,
      rot: e.rot,
      visible: !0,
    },
    s = B();
  (s.splice(s.indexOf(e), 1, o),
    (P.active = o.id),
    (P.multi = []),
    z(),
    W(),
    X(),
    q(`the picture is inside the ` + (cn.find((e) => e[0] === t) || [0, t])[1] + `; change the shape or zoom it from the panel`));
}
function ii(e, t, n) {
  let r = { stars: [`star`, `star8`], sparkles: [`sparkle`], hearts: [`heart`], flowers: [`flower`, `daisy`], mix: [`star`, `sparkle`, `star8`, `heart`, `flower`] }[
      e
    ] || [`star`],
    i = P.doc,
    a = Rr(),
    o = Q(a),
    s = String(i.bg || ``).toLowerCase(),
    c = n ? [P.fg] : (i.palette || []).filter((e) => String(e).toLowerCase() !== s);
  (c.length || (c = [P.fg]), H());
  for (let e = 0; e < t; e++) {
    let e = r[(Math.random() * r.length) | 0],
      t = Math.round(o.w * (0.025 + Math.random() ** 2 * 0.11));
    B().push({
      id: M(`i`),
      type: `box`,
      name: e,
      shape: e,
      x: Math.round(o.x + Math.random() * (o.w - t)),
      y: Math.round(o.y + Math.random() * (o.h - t)),
      w: t,
      h: t,
      fill: c[(Math.random() * c.length) | 0],
      stroke: `#000000`,
      sw: 0,
      rot: Math.round((Math.random() - 0.5) * 50),
      opacity: 1,
      visible: !0,
    });
  }
  (z(), W(), X(), q(t + ` ` + e + ` on page ` + a + `; undo takes them away`));
}
var ai = Ti(async function (e) {
  if (!e || !e.layer || !P.L.get(e.layer) || (e.type !== `image` && e.type !== `box`)) {
    q(`select a picture first`);
    return;
  }
  let t = P.L.get(e.layer);
  if (t.anim) {
    q(`not on animated gifs`);
    return;
  }
  H([e.layer]);
  let n = t.canvas.width,
    r = t.canvas.height;
  t.ctx.putImageData(Se(t.ctx.getImageData(0, 0, n, r)), 0, 0);
  for (let e = 0; e < 5; e++) {
    let i = e === 2 ? 0.4 : 1,
      a = Math.max(1, Math.round(n * i)),
      o = Math.max(1, Math.round(r * i)),
      s = L(a, o),
      c = s.getContext(`2d`);
    ((c.fillStyle = `#ffffff`), c.fillRect(0, 0, a, o), c.drawImage(t.canvas, 0, 0, a, o));
    let l = await zn(s.toDataURL(`image/jpeg`, 0.05 + e * 0.02));
    ((s.width = 0), t.ctx.clearRect(0, 0, n, r), (t.ctx.imageSmoothingEnabled = !1), t.ctx.drawImage(l, 0, 0, n, r), (t.ctx.imageSmoothingEnabled = !0));
  }
  (t.ctx.putImageData(ye(t.ctx.getImageData(0, 0, n, r), 1.6, 1), 0, 0), (t.kind = `png`), (t.src = null), R(e.layer), W(), q(`deep fried; undo brings it back`));
});
function oi(e) {
  if (!e || e.type !== `image` || !P.L.get(e.layer)) {
    q(`select a picture first`);
    return;
  }
  let t = P.L.get(e.layer);
  if (t.anim) {
    q(`not on animated gifs`);
    return;
  }
  H([e.layer]);
  let n = t.canvas.width,
    r = t.canvas.height,
    i = Math.min(n, r),
    a = i * 0.025,
    o = i * 0.018,
    s = Math.max(3, i / 70),
    c = ((e, t) => {
      let i = [],
        a = [
          [0, 0, n, 0],
          [n, 0, n, r],
          [n, r, 0, r],
          [0, r, 0, 0],
        ],
        c = t,
        l = 0;
      return (
        a.forEach(([t, n, r, a], u) => {
          let d = Math.hypot(r - t, a - n),
            f = Math.ceil(d / s);
          for (let s = 0; s < f; s++) {
            let d = s / f;
            l = l * 0.55 + (Xr(c++) - 0.5) * o * 1.6;
            let p = e + Math.abs(l) + Xr(c++) * o * 0.4,
              m = t + (r - t) * d,
              h = n + (a - n) * d,
              g = u === 1 ? -p : u === 3 ? p : 0,
              _ = u === 0 ? p : u === 2 ? -p : 0;
            i.push([m + g + 0, h + _]);
          }
        }),
        i
      );
    })(a, 11),
    l = c.map(([e, t]) => [e + (n / 2 - e) * 0.012, t + (r / 2 - t) * 0.012]),
    u = Kn(t.canvas),
    d = t.ctx;
  d.clearRect(0, 0, n, r);
  let f = (e) => {
    (d.beginPath(), e.forEach(([e, t], n) => (n ? d.lineTo(e, t) : d.moveTo(e, t))), d.closePath());
  };
  (d.save(),
    f(c),
    (d.fillStyle = `#fbfaf5`),
    d.fill(),
    d.restore(),
    d.save(),
    f(l),
    d.clip(),
    d.drawImage(u, 0, 0),
    d.restore(),
    (u.width = 0),
    (t.kind = `png`),
    (t.src = null),
    (t.photo = !1),
    R(e.layer),
    W(),
    q(`edges torn; undo brings them back`));
}
function si(e) {
  if (!e || e.x == null) {
    q(`select a picture first`);
    return;
  }
  H();
  let t = U(e),
    n = Math.round(Math.max(60, t.w * 0.3)),
    r = Math.round(n * 0.3),
    i = B().indexOf(e),
    a = (e, t, i) => ({
      id: M(`i`),
      type: `box`,
      name: `tape`,
      shape: `tape`,
      x: Math.round(e - n / 2),
      y: Math.round(t - r / 2),
      w: n,
      h: r,
      fill: `rgba(238,230,206,0.82)`,
      stroke: `#000000`,
      sw: 0,
      rot: i,
      opacity: 1,
      visible: !0,
    });
  (B().splice(i + 1, 0, a(t.x + t.w * 0.08, t.y + t.h * 0.02, -38), a(t.x + t.w * 0.92, t.y + t.h * 0.02, 36)),
    z(),
    W(),
    X(),
    q(`tape added: each piece can be moved or turned`));
}
function ci(e) {
  if (!e || e.type !== `image` || !P.L.get(e.layer)) {
    q(`select a picture first`);
    return;
  }
  H();
  let t = U(e),
    n = Q(vo({ x: t.x + t.w / 2, y: t.y + t.h / 2 })),
    r = {
      id: M(`i`),
      type: `box`,
      name: `wallpaper`,
      shape: `rect`,
      x: n.x,
      y: n.y,
      w: n.w,
      h: n.h,
      fill: `transparent`,
      stroke: `#000000`,
      sw: 0,
      layer: e.layer,
      tile: Math.round(n.w / 6),
      px: 0,
      py: 0,
      pz: 1,
      opacity: e.opacity == null ? 1 : e.opacity,
      blend: e.blend,
      visible: !0,
    },
    i = B();
  i.splice(i.indexOf(e), 1);
  let a = 0;
  for (; a < i.length && (i[a].type === `paint` || i[a].ground || i[a].wash);) a++;
  (i.splice(a, 0, r), (P.active = r.id), (P.multi = []), z(), W(), X(), q(`wallpaper: change the size of the tiles from the panel`));
}
var li = null;
function ui(e, t) {
  if (!e || e.type !== `text` || !kn) return;
  fi();
  let n = document.createElement(`textarea`);
  ((n.className = `intext`),
    (n.value = e.text || ``),
    (n.spellcheck = !1),
    n.setAttribute(`aria-label`, `text`),
    kn.appendChild(n),
    (li = { it: e, ta: n, hist: !1 }),
    (P.editing = e.id),
    di(),
    W(),
    n.focus(),
    t ? n.select() : n.setSelectionRange(n.value.length, n.value.length),
    n.addEventListener(`input`, () => {
      if (!li || li.ta !== n) return;
      (li.hist || (H(), (li.hist = !0)),
        e.runs && e.runs.length && (e.runs = Xs(e.runs, e.text, n.value)),
        (e.text = n.value),
        (e.name = `text`),
        delete e.tpl,
        z(),
        di());
      let t = A(`#t-text`);
      t && (t.value = e.text);
    }),
    n.addEventListener(`keydown`, (e) => {
      (e.stopPropagation(), (e.key === `Escape` || ((e.metaKey || e.ctrlKey) && e.key === `Enter`)) && (e.preventDefault(), fi()));
    }),
    n.addEventListener(`pointerdown`, (e) => e.stopPropagation()),
    n.addEventListener(`blur`, () =>
      setTimeout(() => {
        li && li.ta === n && document.activeElement !== n && fi();
      }, 150),
    ));
}
function di() {
  if (!li) return;
  let { it: e, ta: t } = li,
    n = P.zoom,
    r = Ar(),
    i = e.fx || {},
    a = (i.outline || 0) + (i.outline2 || 0) + (i.glow || 0),
    o = Math.max(0.2, (+e.stretchX || 100) / 100),
    s = Math.max(0.2, (+e.stretchY || 100) / 100),
    c = e.lh || 1.15;
  ((t.style.font = (e.italic ? `italic ` : ``) + (e.weight || 400) + ` ` + e.size * n + `px "` + e.font + `", sans-serif`),
    (t.style.lineHeight = String(c)),
    (t.style.letterSpacing = (e.letter || 0) * n + `px`),
    (t.style.color = /^#/.test(e.color || ``) ? e.color : `#000`),
    (t.style.caretColor = t.style.color),
    (t.style.textAlign = e.align || `left`),
    (t.style.textTransform = e.upper ? `uppercase` : `none`));
  let l = e.y + a + e.size * (0.46 - c / 2);
  ((t.style.left = (e.x + a - r.x) * n + `px`),
    (t.style.top = (l - r.y) * n + `px`),
    e.w > 0
      ? ((t.style.whiteSpace = `pre-wrap`), (t.style.width = (e.w / o) * n + `px`))
      : ((t.style.whiteSpace = `pre`), (t.style.width = `10px`), (t.style.width = Math.max(t.scrollWidth + e.size * n * 0.6, e.size * n) + `px`)),
    (t.style.height = `0px`),
    (t.style.height = t.scrollHeight + `px`));
  let u = U(e),
    d = (u.x + u.w / 2 - e.x - a) * n,
    f = (u.y + u.h / 2 - l) * n,
    p = +e.rot || 0;
  ((t.style.transformOrigin = `0 0`),
    (t.style.transform =
      (p ? `translate(` + d + `px,` + f + `px) rotate(` + p + `deg) translate(` + -d + `px,` + -f + `px) ` : ``) +
      (o !== 1 || s !== 1 ? `scale(` + o + `,` + s + `)` : ``)));
}
function fi() {
  if (!li) return;
  let { it: e, ta: t } = li;
  if (((li = null), (P.editing = null), t.remove(), !String(e.text || ``).trim())) {
    let t = B(),
      n = t.indexOf(e);
    n >= 0 && (t.splice(n, 1), P.active === e.id && (P.active = ``), z(), q(`empty text removed; undo brings it back`));
  }
  (W(), X());
}
function pi(e) {
  let t = document.createElement(`input`);
  ((t.type = `file`),
    (t.accept = `image/*,.heic,.heif`),
    (t.onchange = () => {
      let n = t.files[0];
      n && ni(e, n);
    }),
    t.click());
}
async function mi(e, t) {
  (P.doc, H());
  let n = Math.min(...e.items.map((e) => e.x || 0)),
    r = Math.min(...e.items.map((e) => e.y || 0)),
    i = e.items.map((e) => ({ ...JSON.parse(JSON.stringify(e)), x: (e.x || 0) - n, y: (e.y || 0) - r })),
    a = 0,
    o = 0;
  i.forEach((e) => {
    let t = e.type === `text` ? We(jn || er(), e) : { w: e.w, h: e.h };
    ((a = Math.max(a, e.x + t.w)), (o = Math.max(o, e.y + t.h)));
  });
  let s = Q(t ? vo(t) : Rr()),
    c = Math.round(s.x + (s.w - a) / 2),
    l = Math.round(s.y + (s.h - o) / 2),
    u = {};
  for (let t of Object.keys(e.layers || {})) {
    let n = M(`L`);
    ((u[t] = n), await Bn(n, e.layers[t].dataURL || e.layers[t], e.layers[t].kind || `png`), R(n));
  }
  let d = null;
  for (let e of i) {
    let t = { ...e, id: M(`i`), name: e.name || e.type, x: c + e.x, y: l + e.y, opacity: e.opacity == null ? 1 : e.opacity, visible: !0 };
    ((t.layer &&= u[t.layer]),
      t.type === `text` && ((t.text = xn(t.text, P.me ? P.me.charAt(0).toUpperCase() + P.me.slice(1) : `name`)), await K(t.font)),
      B().push(t),
      (d = t));
  }
  (d && (P.active = d.id), (P.tool = `move`), z(), so(), X(), W());
}
async function hi() {
  let e = P.sel,
    t = V(P.active),
    n = e
      ? B().filter(
          (t) =>
            t.type !== `paint` &&
            t.visible &&
            (() => {
              let n = U(t);
              return n.x < e.x + e.w && n.x + n.w > e.x && n.y < e.y + e.h && n.y + n.h > e.y;
            })(),
        )
      : t && t.type !== `paint`
        ? [t]
        : [];
  if (!n.length) {
    q(`select a text or a box, or draw a selection around several`);
    return;
  }
  let r = {};
  n.forEach((e) => {
    if (e.layer) {
      let t = P.L.get(e.layer);
      t && (r[e.layer] = { dataURL: t.kind === `gif` && t.src ? t.src : t.canvas.toDataURL(`image/png`), kind: t.kind === `gif` && t.src ? `gif` : `png` });
    }
  });
  let i = n.map((e) => {
      let t = JSON.parse(JSON.stringify(e));
      return (delete t.id, t);
    }),
    a = Math.min(...n.map((e) => U(e).x)),
    o = Math.min(...n.map((e) => U(e).y)),
    s = Math.max(
      ...n.map((e) => {
        let t = U(e);
        return t.x + t.w;
      }),
    ),
    c = Math.max(
      ...n.map((e) => {
        let t = U(e);
        return t.y + t.h;
      }),
    ),
    l = 240 / Math.max(s - a, c - o, 1),
    u = L((s - a) * l + 8, (c - o) * l + 8),
    d = u.getContext(`2d`);
  (d.translate(4, 4), d.scale(l, l), d.translate(-a, -o));
  let f = P.doc.items,
    p = P.doc.bg;
  ((P.doc.items = n), (P.doc.bg = `transparent`));
  let m = L(P.doc.W, P.doc.H);
  (ir(m.getContext(`2d`), { exportMode: !0 }),
    (P.doc.items = f),
    (P.doc.bg = p),
    d.drawImage(m, 0, 0),
    await ha(`form`, { items: i, layers: r, thumb: u.toDataURL(`image/png`) }));
}
var gi = Ti(function (e, t = 34) {
    if (!e || e.type !== `image`) return;
    let n = P.L.get(e.layer);
    if (n.anim) {
      q(`not on animated gifs`);
      return;
    }
    H([e.layer]);
    let r = n.canvas.width,
      i = n.canvas.height,
      a = n.ctx.getImageData(0, 0, r, i),
      o = a.data,
      s = new Uint8Array(r * i),
      c = [],
      l = (e, n, r, i) => Math.abs(o[e] - n) + Math.abs(o[e + 1] - r) + Math.abs(o[e + 2] - i) <= t * 3,
      u = (e, t) => {
        let n = t * r + e;
        s[n] || ((s[n] = 1), c.push(n, n));
      };
    for (let e = 0; e < r; e++) (u(e, 0), u(e, i - 1));
    for (let e = 0; e < i; e++) (u(0, e), u(r - 1, e));
    for (; c.length;) {
      let e = c.pop(),
        t = c.pop(),
        n = t * 4,
        a = e * 4;
      if (o[n + 3] && !l(n, o[a], o[a + 1], o[a + 2])) continue;
      o[n + 3] = 0;
      let u = t % r,
        d = (t / r) | 0;
      [
        [u + 1, d],
        [u - 1, d],
        [u, d + 1],
        [u, d - 1],
      ].forEach(([e, n]) => {
        if (e < 0 || n < 0 || e >= r || n >= i) return;
        let a = n * r + e;
        s[a] || ((s[a] = 1), c.push(a, t));
      });
    }
    (n.ctx.putImageData(a, 0, 0), (n.kind = `png`), (n.src = null), R(e.layer), W(), q(`plain background removed; undo if it took too much`));
  }),
  _i = null,
  vi = `https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js`;
async function yi() {
  let e = [];
  if (navigator.gpu) {
    let t = await navigator.gpu.requestAdapter().catch(() => null);
    t &&
      (e.push({
        id: `onnx-community/BiRefNet_lite-ONNX`,
        device: `webgpu`,
        dtype: t.features && t.features.has(`shader-f16`) ? `fp16` : `fp32`,
        mb: t.features && t.features.has(`shader-f16`) ? 115 : 225,
      }),
      e.push({ id: `onnx-community/ormbg-ONNX`, device: `webgpu`, dtype: `fp32`, mb: 176 }));
  }
  return (e.push({ id: `onnx-community/ormbg-ONNX`, device: `wasm`, dtype: `uint8`, mb: 45 }), e);
}
var bi = Ti(async function (e) {
    if (!e || e.type !== `image`) return;
    let t = P.L.get(e.layer);
    if (t.anim) {
      q(`not on animated gifs`);
      return;
    }
    let n = (e) => {
        ((P.rmbg = e), X());
      },
      r = null;
    try {
      let i = (_i && _i.T) || (await a(() => import(vi), []));
      i.env &&
        i.env.backends &&
        i.env.backends.onnx &&
        i.env.backends.onnx.wasm &&
        (i.env.backends.onnx.wasm.numThreads = Math.min(4, navigator.hardwareConcurrency || 1));
      let o = _i && _i.way ? [_i.way] : await yi(),
        s = await i.RawImage.fromURL(t.canvas.toDataURL(`image/png`));
      for (let a of o)
        try {
          ((!_i || _i.way !== a) &&
            (_i && _i.model && _i.model.dispose && (await _i.model.dispose().catch(() => {})),
            (_i = null),
            n(`loading the cut-out model (about ` + a.mb + ` MB the first time, then it stays in the browser)…`),
            (_i = {
              T: i,
              model: await i.AutoModel.from_pretrained(a.id, {
                dtype: a.dtype,
                device: a.device,
                progress_callback: (e) => {
                  e.status === `progress` && e.total > 5e6 && (wi.set(e.progress / 100), n(`loading the cut-out model: ` + Math.round(e.progress || 0) + `%`));
                },
              }),
              processor: await i.AutoProcessor.from_pretrained(a.id),
              way: a,
            })),
            n(`cutting out…`));
          let { model: r, processor: o } = _i,
            { pixel_values: c } = await o(s),
            l = await r({ [(r.sessions && r.sessions.model && r.sessions.model.inputNames && r.sessions.model.inputNames[0]) || `input_image`]: c }),
            u = (l.output_image || Object.values(l)[0])[0],
            d = u.data,
            f = 1 / 0,
            p = -1 / 0;
          for (let e = 0; e < d.length; e += 97) (d[e] < f && (f = d[e]), d[e] > p && (p = d[e]));
          (f < -0.01 || p > 1.01) && (u = u.sigmoid());
          let m = await i.RawImage.fromTensor(u.mul(255).to(`uint8`)).resize(t.canvas.width, t.canvas.height);
          H([e.layer]);
          let h = t.ctx.getImageData(0, 0, t.canvas.width, t.canvas.height),
            g = m.data,
            _ = m.channels || 1;
          for (let e = 0; e < h.width * h.height; e++) h.data[e * 4 + 3] = Math.min(h.data[e * 4 + 3], g[e * _]);
          (t.ctx.putImageData(h, 0, 0), (t.kind = `png`), (t.src = null), R(e.layer), (P.rmbg = ``), W(), X(), q(`subject cut out; undo brings the background back`));
          return;
        } catch (e) {
          (console.error(`cut-out`, a, e), (r = e), _i && _i.model && _i.model.dispose && (await _i.model.dispose().catch(() => {})), (_i = null));
        }
      throw r || Error(`no way to run it`);
    } catch (e) {
      (console.error(e),
        (_i = null),
        n(
          `the cut-out did not work here (` +
            (typeof e == `number` || /^\d+$/.test(String((e && e.message) || e)) ? `the browser ran out of memory` : (e && e.message) || String(e)) +
            `). close other tabs and try again, or use "remove plain".`,
        ));
    }
  }),
  xi = [
    [
      `emoji faces`,
      [
        [128512, 128591],
        [129296, 129327],
        [129392, 129402],
      ],
    ],
    [
      `emoji hearts and hands`,
      [
        [10083, 10084],
        [128147, 128159],
        [129293, 129295],
        [128074, 128080],
        [129304, 129311],
        [129776, 129784],
      ],
    ],
    [
      `emoji nature`,
      [
        [127792, 127871],
        [128e3, 128063],
      ],
    ],
    [
      `emoji objects`,
      [
        [127872, 127994],
        [128160, 128255],
        [128256, 128317],
      ],
    ],
    [
      `emoji places and transport`,
      [
        [128640, 128767],
        [127744, 127791],
      ],
    ],
    [
      `emoji more`,
      [
        [129328, 129535],
        [129648, 129791],
      ],
    ],
    [`symbols`, [[9728, 9983]]],
    [`dingbats`, [[9984, 10175]]],
    [
      `arrows`,
      [
        [8592, 8703],
        [10224, 10239],
        [10496, 10623],
        [11008, 11263],
      ],
    ],
    [`shapes`, [[9632, 9727]]],
    [`box drawing and blocks`, [[9472, 9631]]],
    [`braille`, [[10240, 10495]]],
    [
      `maths`,
      [
        [8704, 8959],
        [10176, 10223],
        [10624, 10751],
      ],
    ],
    [`technical`, [[8960, 9215]]],
    [
      `letterlike and numbers`,
      [
        [8448, 8587],
        [9312, 9471],
        [8528, 8543],
      ],
    ],
    [
      `punctuation and currency`,
      [
        [8208, 8286],
        [8352, 8384],
        [161, 191],
      ],
    ],
    [
      `playing cards and chess`,
      [
        [127136, 127221],
        [9812, 9823],
        [129536, 129619],
      ],
    ],
    [`alchemy`, [[128768, 128883]]],
    [
      `greek and coptic`,
      [
        [913, 969],
        [976, 1023],
      ],
    ],
    [`cyrillic`, [[1024, 1279]]],
    [
      `runes and ogham`,
      [
        [5792, 5880],
        [5760, 5788],
      ],
    ],
    [
      `japanese kana and cjk signs`,
      [
        [12288, 12351],
        [12353, 12438],
        [12448, 12543],
      ],
    ],
    [`fancy letters (maths alphabets)`, [[119808, 120483]]],
    [
      `enclosed letters`,
      [
        [127280, 127369],
        [127312, 127337],
      ],
    ],
  ];
function Si(e) {
  let t = [];
  return (
    e[1].forEach(([e, n]) => {
      for (let r = e; r <= n; r++) {
        let e = String.fromCodePoint(r);
        /\p{Cn}|\p{Cs}|\p{Co}/u.test(e) || t.push(e);
      }
    }),
    t
  );
}
function Ci(e) {
  let t = P.doc,
    n = Q(Z() > 1 ? N(P.curPost || 1, 1, Z()) : 1),
    r = [...e].length > 2,
    i = Math.round(t.tileW / (r ? Math.min(14, 4 + [...e].length / 3) : 3));
  H();
  let a = {
    id: M(`i`),
    type: `text`,
    name: `glyph`,
    x: Math.round(n.x + (n.w - i) / 2),
    y: Math.round(n.y + (n.h - i) / 2),
    w: 0,
    text: e,
    font: r || /\p{Extended_Pictographic}/u.test(e) ? `Inter Tight` : `Dingbats (Noto Symbols)`,
    size: i,
    weight: 400,
    italic: !1,
    color: P.fg,
    align: `left`,
    lh: 1.1,
    letter: 0,
    upper: !1,
    opacity: 1,
    visible: !0,
    fx: {},
  };
  (K(a.font).then(W), B().push(a), (P.active = a.id), (P.tool = `move`), z(), so(), X(), W());
}
var G = null,
  wi = { start: () => window.fsLoad && window.fsLoad.start(), done: () => window.fsLoad && window.fsLoad.done(), set: (e) => window.fsLoad && window.fsLoad.set(e) };
function Ti(e) {
  return async function (...t) {
    (wi.start(), await new Promise((e) => setTimeout(e, 30)));
    try {
      return await e.apply(this, t);
    } finally {
      wi.done();
    }
  };
}
var Ei = { classic: ` .:-=+*#%@`, dense: ` .'\`^",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$`, blocks: ` ░▒▓█`, dots: ` ·•●`, binary: ` 01` };
async function Di(e) {
  if (!e || !e.layer || !P.L.get(e.layer)) {
    q(`select a picture first`);
    return;
  }
  let t = P.L.get(e.layer).canvas,
    n = N(Math.round(P.ascCols || 60), 10, 240),
    r = Ei[P.ascSet || `classic`] || Ei.classic,
    i = Math.max(1, Math.round(n * (t.height / t.width) * 0.5)),
    a = L(n, i).getContext(`2d`);
  ((a.fillStyle = `#ffffff`), a.fillRect(0, 0, n, i), a.drawImage(t, 0, 0, n, i));
  let o = a.getImageData(0, 0, n, i).data,
    s = !P.ascInv,
    c = [];
  for (let e = 0; e < i; e++) {
    let t = ``;
    for (let i = 0; i < n; i++) {
      let a = (e * n + i) * 4,
        c = (0.299 * o[a] + 0.587 * o[a + 1] + 0.114 * o[a + 2]) / 255,
        l = s ? 1 - c : c;
      t += r[Math.min(r.length - 1, Math.floor(l * r.length))];
    }
    c.push(t.replace(/\s+$/, ``));
  }
  await K(`IBM Plex Mono`);
  let l = L(10, 10).getContext(`2d`);
  l.font = `100px "IBM Plex Mono", monospace`;
  let u = l.measureText(`M`).width / 100 || 0.6;
  H();
  let d = Math.max(4, Math.round((e.w / (n * u)) * 10) / 10),
    f = {
      id: M(`i`),
      type: `text`,
      name: `ascii`,
      x: Math.round(e.x),
      y: Math.round(e.y),
      w: 0,
      text: c.join(`
`),
      font: `IBM Plex Mono`,
      size: d,
      weight: 400,
      italic: !1,
      color: P.ascInv ? `#ffffff` : P.fg === `#ffffff` ? `#000000` : P.fg,
      align: `left`,
      lh: (1 * (e.h / i)) / d,
      letter: 0,
      upper: !1,
      opacity: 1,
      visible: !0,
      fx: {},
    };
  ((f.lh = Math.max(0.5, Math.round(f.lh * 100) / 100)),
    B().splice(B().indexOf(e) + 1, 0, f),
    (e.visible = !1),
    K(f.font).then(W),
    (P.active = f.id),
    (P.multi = []),
    z(),
    W(),
    X(),
    q(`the picture is now ascii text; the picture is hidden in the layers list`));
}
var Oi = Ti(function (e, t) {
    if (!e || !e.layer || !P.L.get(e.layer) || (e.type !== `image` && e.type !== `box`)) {
      q(`select a picture first`);
      return;
    }
    let n = P.L.get(e.layer);
    if (n.anim) {
      q(`these effects do not work on animated gifs yet`);
      return;
    }
    let r = re[t];
    if (!r) return;
    H([e.layer]);
    let i = r(n.canvas);
    (i.height !== n.canvas.height && e.type === `image` && (e.h = Math.round((e.h * i.height) / n.canvas.height)),
      (n.canvas.width = i.width),
      (n.canvas.height = i.height),
      n.ctx.clearRect(0, 0, i.width, i.height),
      n.ctx.drawImage(i, 0, 0),
      R(e.layer),
      z(),
      W(),
      X());
  }),
  ki = { lv: [0, 1, 255], hs: [0, 1] };
function Ai(e) {
  let t = P.lvl && e && P.lvl.id === e.id;
  return { lv: t && P.lvlVals ? P.lvlVals : ki.lv, hs: t && P.hsVals ? P.hsVals : ki.hs };
}
function ji(e, t) {
  if (!e || !e.layer || !P.L.get(e.layer)) return;
  let n = P.L.get(e.layer);
  if (n.anim) {
    q(`levels, hue and saturation do not work on animated gifs yet`);
    return;
  }
  ((!P.lvl || P.lvl.id !== e.id) &&
    (H([e.layer]),
    (P.lvl = { id: e.id, layer: e.layer, orig: n.ctx.getImageData(0, 0, n.canvas.width, n.canvas.height) }),
    (P.lvlVals = ki.lv.slice()),
    (P.hsVals = ki.hs.slice())),
    t && t.lv && (P.lvlVals = t.lv),
    t && t.hs && (P.hsVals = t.hs));
  let r = P.lvl.orig,
    i = new ImageData(new Uint8ClampedArray(r.data), r.width, r.height),
    a = P.lvlVals,
    o = P.hsVals;
  P.adjBusy = !0;
  try {
    (n.ctx.putImageData(ve(_e(i, a[0], a[1], a[2]), o[0], o[1]), 0, 0), R(e.layer));
  } finally {
    P.adjBusy = !1;
  }
  (z(), W());
}
function Mi(e, t, n, r) {
  ji(e, { lv: [t, n, r] });
}
function Ni(e, t, n) {
  ji(e, { hs: [t, n] });
}
function Pi(e) {
  (P.lvl && P.lvl.id === e.id && ji(e, { lv: ki.lv.slice(), hs: ki.hs.slice() }), X());
}
var Fi = [
  [`#ff6fae`, `#ffd400`],
  [`#1a2bff`, `#ff6fae`],
  [`#ffd6e7`, `#d6ebff`],
  [`#00c2a8`, `#1a2bff`],
  [`#ff5a1f`, `#7a00ff`],
  [`#ffe9a8`, `#ff6fa8`],
  [`#000000`, `#ffffff`],
  [`#c7d1b3`, `#f3f0ea`],
];
function Ii(e) {
  let t = P.doc;
  return e || Z() === 1 ? { x: 0, y: 0, w: t.W, h: t.H } : Q(N(P.curPost || 1, 1, Z()));
}
function Li(e) {
  return B().find((t) => t.wash && t.x === e.x && t.y === e.y && t.w === e.w && t.h === e.h);
}
function Ri(e, t, n = !0) {
  let r = Ii(t);
  n && H();
  let i = Li(r);
  return (
    i
      ? (B().splice(B().indexOf(i), 1), B().push(i))
      : ((i = {
          id: M(`i`),
          type: `box`,
          name: `colour wash`,
          wash: !0,
          shape: `rect`,
          x: r.x,
          y: r.y,
          w: r.w,
          h: r.h,
          fill: P.washColor || `#ff6fae`,
          sw: 0,
          blend: P.washMode || `multiply`,
          opacity: P.washOp == null ? 0.7 : P.washOp,
          visible: !0,
        }),
        B().push(i)),
    Object.assign(i, e),
    i.fill2 || (delete i.fill2, delete i.gtype),
    z(),
    W(),
    i
  );
}
function zi(e) {
  let t = P.doc,
    n = [],
    r = [];
  if (t.layout)
    for (let e = 1; e <= Z(); e++) {
      let i = Q(e);
      if ((n.push(i.x, i.x + i.w / 2, i.x + i.w), r.push(i.y, i.y + i.h / 2, i.y + i.h), t.layout === `print`)) {
        let i = Ro(t, e);
        (r.push(i.y, i.y + i.h), n.push(...zo(t, e)));
      }
    }
  else {
    for (let e = 0; e <= t.cols; e++) (n.push(e * t.tileW), e < t.cols && n.push(e * t.tileW + t.tileW / 2));
    for (let e = 0; e <= t.rows; e++) (r.push(e * t.tileH), e < t.rows && r.push(e * t.tileH + t.tileH / 2));
  }
  return (
    B().forEach((i) => {
      if (!i.visible || i.type === `paint` || i.wash || e.includes(i)) return;
      let a = U(i);
      (a.w >= t.W && a.h >= t.H) || (n.push(a.x, a.x + a.w / 2, a.x + a.w), r.push(a.y, a.y + a.h / 2, a.y + a.h));
    }),
    { xs: n, ys: r }
  );
}
function Bi(e, t, n) {
  let r = null;
  return (
    e.forEach((e, i) =>
      t.forEach((t) => {
        let a = t - e;
        Math.abs(a) <= n && (!r || Math.abs(a) < Math.abs(r.d)) && (r = { d: a, line: t, k: i });
      }),
    ),
    r
  );
}
function Vi(e, t, n = `all`) {
  if (P.snapOff) return ((P.guides = null), { dx: 0, dy: 0 });
  let r = 8 / P.zoom,
    i = zi(t),
    a = n === `end` ? [e.x + e.w] : [e.x, e.x + e.w / 2, e.x + e.w],
    o = n === `end` ? [e.y + e.h] : [e.y, e.y + e.h / 2, e.y + e.h],
    s = Bi(a, i.xs, r),
    c = Bi(o, i.ys, r);
  return ((P.guides = { x: s ? s.line : null, y: c ? c.line : null }), { dx: s ? s.d : 0, dy: c ? c.d : 0 });
}
function Hi(e) {
  let t = P.L.get(e.layer);
  if (!t) return;
  let n = t.canvas,
    r = or(e, n),
    i = Math.max(e.w / r.w, e.h / r.h),
    a = e.w / i,
    o = e.h / i,
    s = r.x + N((r.w - a) / 2 + ((+e.px || 0) * a) / 100, 0, r.w - a),
    c = r.y + N((r.h - o) / 2 + ((+e.py || 0) * o) / 100, 0, r.h - o);
  ((e.crop = { x: s / n.width, y: c / n.height, w: a / n.width, h: o / n.height }), (e.cover = !1), (e.px = 0), (e.py = 0));
}
function Ui(e) {
  let t = P.L.get(e.layer);
  if (!t) return;
  if (t.anim) {
    q(`animated gifs cannot be cropped yet`);
    return;
  }
  e.cover && (H(), Hi(e));
  let n = t.canvas,
    r = or(e, n),
    i = e.w / r.w,
    a = e.h / r.h,
    o = { x: e.flipX ? e.x - (n.width - r.x - r.w) * i : e.x - r.x * i, y: e.y - r.y * a, w: n.width * i, h: n.height * a };
  ((P.crop = { id: e.id, x: e.x, y: e.y, w: e.w, h: e.h, F: o }),
    (P.active = e.id),
    (P.multi = []),
    X(),
    W(),
    q(`crop: drag the edges, also outside to show more of the picture; enter or double click to finish, esc to leave`));
}
function Wi(e) {
  let t = P.crop,
    n = 14 / P.zoom,
    r = { l: t.x, c: t.x + t.w / 2, r: t.x + t.w },
    i = { t: t.y, m: t.y + t.h / 2, b: t.y + t.h };
  for (let [t, a] of Object.entries(r))
    for (let [r, o] of Object.entries(i)) if ((t !== `c` || r !== `m`) && Math.abs(e.x - a) < n && Math.abs(e.y - o) < n) return t + r;
  return e.x > t.x && e.x < t.x + t.w && e.y > t.y && e.y < t.y + t.h ? `move` : null;
}
function Gi() {
  let e = P.crop;
  P.crop = null;
  let t = V(e && e.id);
  if (!t || !e.F) {
    W();
    return;
  }
  if (Math.abs(e.x - t.x) < 0.5 && Math.abs(e.y - t.y) < 0.5 && Math.abs(e.w - t.w) < 0.5 && Math.abs(e.h - t.h) < 0.5) {
    (W(), X());
    return;
  }
  H();
  let n = e.F,
    r = N(e.w / n.w, 5e-4, 1),
    i = N(e.h / n.h, 5e-4, 1),
    a = (e.x - n.x) / n.w,
    o = N((e.y - n.y) / n.h, 0, 1 - i);
  (t.flipX && (a = 1 - a - r),
    (a = N(a, 0, 1 - r)),
    a < 0.001 && o < 0.001 && r > 0.999 && i > 0.999 ? delete t.crop : (t.crop = { x: a, y: o, w: r, h: i }),
    (t.x = Math.round(e.x)),
    (t.y = Math.round(e.y)),
    (t.w = Math.round(e.w)),
    (t.h = Math.round(e.h)),
    z(),
    W(),
    X());
}
function Ki(e) {
  if (!P.doc || P.modal || e.button === 2) return;
  An.setPointerCapture(e.pointerId);
  let t = Br(e),
    n = P.tool;
  if ((Z() > 1 && (P.curPost = vo(t)), P.crop)) {
    let e = Wi(t);
    if (e) {
      G = { kind: `crop`, h: e, p0: t, c0: { ...P.crop } };
      return;
    }
    Gi();
    return;
  }
  if (n === `move`) {
    let n = V(P.active);
    if (n && n.type !== `paint`) {
      let e = U(n),
        r = 16 / P.zoom;
      if (Math.abs(t.x - (e.x + e.w)) < r && Math.abs(t.y - (e.y + e.h)) < r) {
        (H(), (G = { kind: `resize`, it: n, p0: t, b0: { ...e }, size0: n.size, w0: n.w }));
        return;
      }
    }
    let r = Wr(t);
    if (r && e.shiftKey) {
      (Ur(r), X(), W());
      return;
    }
    if (r) {
      let n = Vr();
      if ((n.includes(r) ? ((P.multi = n.filter((e) => e !== r).map((e) => e.id)), (P.active = r.id)) : (Hr([r]), (n = [r])), H(), e.altKey)) {
        let e = n.map((e) => {
            let t = JSON.parse(JSON.stringify(e));
            if (((t.id = M(`i`)), e.layer)) {
              let n = P.L.get(e.layer),
                r = M(`L`),
                i = Pn(r, n.canvas.width, n.canvas.height, n.kind);
              (i.ctx.drawImage(n.canvas, 0, 0), (i.anim = n.anim), (i.src = n.src), (t.layer = r), R(r));
            }
            return (B().splice(B().indexOf(e) + 1, 0, t), t);
          }),
          t = e[n.indexOf(r)];
        ((n = e), (P.multi = e.filter((e) => e !== t).map((e) => e.id)), (P.active = t.id), (r = t), z());
      }
      ((G = { kind: `move`, it: r, p0: t, x0: r.x, y0: r.y, group: n.filter((e) => e.x != null).map((e) => ({ it: e, x0: e.x, y0: e.y })) }), X(), W());
    } else
      P.doc.trace && P.doc.trace.visible && e.altKey
        ? (H(), (G = { kind: `trace`, p0: t, x0: P.doc.trace.x, y0: P.doc.trace.y }))
        : (e.shiftKey || Hr([]), (G = { kind: `msel`, p0: t, keep: Vr() }), (P.sel = { x: t.x, y: t.y, w: 0, h: 0 }), X(), W());
    return;
  }
  if (((P.multi = []), n === `box`)) {
    G = { kind: `newbox`, a: t, b: t };
    return;
  }
  if (n === `select`) {
    ((G = { kind: `sel`, p0: t }), (P.sel = { x: t.x, y: t.y, w: 0, h: 0 }));
    return;
  }
  if (n === `pick`) {
    Or && (cancelAnimationFrame(Or), jr());
    let n = Ar(),
      r = jn.getImageData((t.x - n.x) | 0, (t.y - n.y) | 0, 1, 1).data,
      i = u(r[0], r[1], r[2]);
    (e.altKey ? (P.bg = i) : (P.fg = i), so(), X());
    return;
  }
  if (n === `text`) {
    H();
    let e = {
      id: M(`i`),
      type: `text`,
      name: `text`,
      x: t.x,
      y: t.y,
      w: 0,
      text: `text`,
      font: `Times New Roman`,
      size: Math.round(P.doc.tileW / 12),
      weight: 400,
      italic: !1,
      color: P.fg,
      align: `left`,
      lh: 1.1,
      letter: 0,
      upper: !1,
      opacity: 1,
      visible: !0,
      fx: {},
    };
    (K(e.font).then(W), B().push(e), (P.active = e.id), (P.tool = `move`), so(), X(), W(), z(), setTimeout(() => ui(e, !0), 30));
    return;
  }
  let r = Un(!0),
    i = P.L.get(r.layer);
  H([r.layer]);
  let a = Gr(r, t),
    o = n === `eraser`,
    s = r.type === `image` ? i.canvas.width / r.w : 1,
    c = P.size * s;
  n === `fill`
    ? (Yr(i, a.x, a.y, e.altKey ? P.bg : P.fg, P.tol), R(r.layer), W())
    : n === `pencil` || n === `eraser`
      ? (Kr(i, a.x, a.y, c, o, P.fg), (G = { kind: `paint`, l: i, last: a, target: r, erase: o, size: c }), W())
      : n === `spray`
        ? (Jr(i, a, c, P.fg),
          (G = {
            kind: `spray`,
            l: i,
            target: r,
            size: c,
            last: a,
            iv: setInterval(() => {
              (Jr(i, G.last, c, P.fg), W());
            }, 40),
          }),
          W())
        : (n === `line` || n === `rect` || n === `ellipse`) &&
          ((P.shakeSeed = Math.floor(Math.random() * 1e6)), (G = { kind: `shape`, shape: n, a: t, b: t, target: r, l: i }));
}
function qi(e) {
  if (!G) return;
  let t = Br(e);
  if (G.kind === `move`) {
    let n = t.x - G.p0.x,
      r = t.y - G.p0.y,
      i = G.group && G.group.length ? G.group : [{ it: G.it, x0: G.x0, y0: G.y0 }];
    if (!G.bb) {
      let e = i.map((e) => U(e.it)),
        t = Math.min(...e.map((e) => e.x)),
        n = Math.min(...e.map((e) => e.y));
      G.bb = { x: t, y: n, w: Math.max(...e.map((e) => e.x + e.w)) - t, h: Math.max(...e.map((e) => e.y + e.h)) - n };
    }
    if (e.metaKey || e.ctrlKey) P.guides = null;
    else {
      let e = Vi(
        { x: G.bb.x + n, y: G.bb.y + r, w: G.bb.w, h: G.bb.h },
        i.map((e) => e.it),
      );
      ((n += e.dx), (r += e.dy));
    }
    (i.forEach((e) => {
      ((e.it.x = Math.round(e.x0 + n)), (e.it.y = Math.round(e.y0 + r)));
    }),
      W());
  } else if (G.kind === `crop`) {
    let e = G.c0,
      n = P.crop.F || V(P.crop.id),
      r = t.x - G.p0.x,
      i = t.y - G.p0.y,
      a = { ...e },
      o = G.h;
    (o === `move`
      ? ((a.x = N(e.x + r, n.x, n.x + n.w - e.w)), (a.y = N(e.y + i, n.y, n.y + n.h - e.h)))
      : (o[0] === `l` && ((a.x = N(e.x + r, n.x, e.x + e.w - 10)), (a.w = e.x + e.w - a.x)),
        o[0] === `r` && (a.w = N(e.w + r, 10, n.x + n.w - e.x)),
        o[1] === `t` && ((a.y = N(e.y + i, n.y, e.y + e.h - 10)), (a.h = e.y + e.h - a.y)),
        o[1] === `b` && (a.h = N(e.h + i, 10, n.y + n.h - e.y))),
      (P.crop = { ...P.crop, ...a }),
      Nr());
  } else if (G.kind === `msel`) ((P.sel = { x: Math.min(G.p0.x, t.x), y: Math.min(G.p0.y, t.y), w: Math.abs(t.x - G.p0.x), h: Math.abs(t.y - G.p0.y) }), Nr());
  else if (G.kind === `trace`) ((P.doc.trace.x = G.x0 + t.x - G.p0.x), (P.doc.trace.y = G.y0 + t.y - G.p0.y), W());
  else if (G.kind === `resize`) {
    let n = G.it,
      r = G.b0;
    if ((n.type === `box` || n.type === `image`) && !(e.metaKey || e.ctrlKey)) {
      let e = Vi({ x: r.x, y: r.y, w: t.x - r.x, h: t.y - r.y }, [n], `end`);
      ((t.x += e.dx), (t.y += e.dy));
    }
    if (n.type === `box`) {
      let i = Math.max(8, t.x - r.x),
        a = Math.max(8, t.y - r.y);
      if (e.shiftKey) {
        let e = r.w / r.h;
        i / a > e ? (i = a * e) : (a = i / e);
      }
      ((n.w = Math.round(i)), (n.h = Math.round(a)));
    } else if (n.type === `image`) {
      let i = Math.max(8, t.x - r.x),
        a = Math.max(8, t.y - r.y);
      if (!e.altKey) {
        let e = r.w / r.h;
        i / a > e ? (i = a * e) : (a = i / e);
      }
      ((n.w = Math.round(i)), (n.h = Math.round(a)));
    } else
      n.type === `text` &&
        (e.shiftKey || !n.w ? (n.size = Math.max(6, Math.round((G.size0 * (t.x - r.x)) / Math.max(1, r.w)))) : (n.w = Math.max(40, Math.round(t.x - r.x))));
    W();
  } else if (G.kind === `sel`) ((P.sel = { x: Math.min(G.p0.x, t.x), y: Math.min(G.p0.y, t.y), w: Math.abs(t.x - G.p0.x), h: Math.abs(t.y - G.p0.y) }), Nr());
  else if (G.kind === `paint`) {
    let e = Gr(G.target, t);
    (P.shake &&
      !G.erase &&
      ((G.jx = (G.jx || 0) * 0.8 + (Math.random() - 0.5) * P.shake * (1 + G.size * 0.3)),
      (G.jy = (G.jy || 0) * 0.8 + (Math.random() - 0.5) * P.shake * (1 + G.size * 0.3)),
      (e = { x: e.x + G.jx, y: e.y + G.jy })),
      qr(G.l, G.last, e, G.size, G.erase, P.fg),
      (G.last = e),
      W());
  } else if (G.kind === `spray`) G.last = Gr(G.target, t);
  else if (G.kind === `newbox`) {
    G.b = e.shiftKey ? Ji(G.a, t, `rect`) : t;
    let n = ei(G.a, G.b);
    Nr((e) => gn(e, n, null));
  } else G.kind === `shape` && ((G.b = e.shiftKey ? Ji(G.a, t, G.shape) : t), Nr((e) => $r(e, G.shape, G.a, G.b, P.size)));
}
function Ji(e, t, n) {
  let r = t.x - e.x,
    i = t.y - e.y;
  if (n === `line`) {
    if (Math.abs(r) > Math.abs(i) * 2) return { x: t.x, y: e.y };
    if (Math.abs(i) > Math.abs(r) * 2) return { x: e.x, y: t.y };
    let n = Math.max(Math.abs(r), Math.abs(i));
    return { x: e.x + Math.sign(r) * n, y: e.y + Math.sign(i) * n };
  }
  let a = Math.max(Math.abs(r), Math.abs(i));
  return { x: e.x + Math.sign(r) * a, y: e.y + Math.sign(i) * a };
}
function Yi() {
  if (!G) return;
  let e = G;
  if (((G = null), P.guides && ((P.guides = null), Nr()), e.kind === `crop`)) W();
  else if ((e.kind === `spray` && clearInterval(e.iv), e.kind === `newbox`)) ti(e.a, e.b);
  else if (e.kind === `shape`) {
    let t = e.target;
    if (t.type === `image`) {
      let n = Gr(t, e.a),
        r = Gr(t, e.b);
      $r(e.l.ctx, e.shape, n, r, (P.size * e.l.canvas.width) / t.w);
    } else $r(e.l.ctx, e.shape, e.a, e.b, P.size);
    (R(t.layer), W());
  } else if (e.kind === `paint` || e.kind === `spray`) (R(e.target.layer), W());
  else if (e.kind === `move` || e.kind === `resize` || e.kind === `trace`) (z(), X(), W());
  else if (e.kind === `msel`) {
    let t = P.sel;
    if (((P.sel = null), t && t.w > 3 && t.h > 3)) {
      let n = B().filter(
        (e) =>
          e.visible &&
          e.type !== `paint` &&
          !e.ground &&
          !e.wash &&
          (() => {
            let n = U(e);
            return n.x < t.x + t.w && n.x + n.w > t.x && n.y < t.y + t.h && n.y + n.h > t.y;
          })(),
      );
      Hr([...e.keep, ...n.filter((t) => !e.keep.includes(t))]);
    }
    (X(), W());
  } else e.kind === `sel` && (P.sel && (P.sel.w < 3 || P.sel.h < 3) && (P.sel = null), X(), W());
}
var Xi = new Set();
function K(e) {
  if (Xi.has(e)) return Promise.resolve();
  let t = Ct.find((t) => t.name === e),
    n = P.fonts.find((t) => t.name === e),
    r = [];
  if (
    (t &&
      t.faces.forEach((t) => {
        let n = new FontFace(e, `url(${En}fonts/${t.f})`, { weight: t.w, style: t.s });
        r.push(
          n
            .load()
            .then((e) => document.fonts.add(e))
            .catch(() => {}),
        );
      }),
    n)
  ) {
    let t = new FontFace(e, `url(${n.dataURL})`);
    r.push(
      t
        .load()
        .then((e) => document.fonts.add(e))
        .catch(() => {}),
    );
  }
  return (Xi.add(e), Promise.all(r));
}
var Zi = [
    `Arial`,
    `Arial Black`,
    `Arial Narrow`,
    `Comic Sans MS`,
    `Courier New`,
    `Helvetica`,
    `Helvetica Neue`,
    `Impact`,
    `Times New Roman`,
    `Webdings`,
    `Wingdings`,
    `Zapf Dingbats`,
  ],
  Qi = () =>
    [
      ...new Set(
        Ct.map((e) => e.name)
          .concat(P.fonts.map((e) => e.name))
          .concat(Zi)
          .concat(Sr),
      ),
    ].sort((e, t) => e.toLowerCase().localeCompare(t.toLowerCase()));
async function $i(e) {
  if (!e) return;
  if (e.size > 3e6) {
    q(`font too large (max 3 MB)`);
    return;
  }
  let t = prompt(`name of the font as it will appear in the list`, e.name.replace(/\.(woff2?|ttf|otf)$/i, ``).replace(/[-_]/g, ` `)) || ``;
  if (!t.trim()) return;
  let n = await new Promise((t) => {
    let n = new FileReader();
    ((n.onload = () => t(n.result)), n.readAsDataURL(e));
  });
  try {
    let e = new FontFace(t.trim(), `url(${n})`);
    (await e.load(), document.fonts.add(e));
  } catch {
    q(`this file is not a font the browser can read`);
    return;
  }
  let r = { id: M(`F`), data: { name: t.trim(), dataURL: n, mime: e.type, by: P.me, file: e.name } },
    { error: i } = await k.from(`xn_fonts`).insert(r);
  i ? q(`not saved: ` + i.message) : (P.fonts.push({ id: r.id, ...r.data }), Xi.add(t.trim()), q(`font added for everyone: ` + t.trim()), X());
}
async function ea(e, t, n) {
  let r = /gif/.test(e.type),
    i = await In(e);
  if (!i) return null;
  let a = M(`L`),
    o = await Bn(a, i, r ? `gif` : `png`);
  (r && (o.src = i), H());
  let s = P.doc,
    c = o.canvas.width,
    l = o.canvas.height,
    u = n ? null : zr(),
    d = c,
    f = l,
    p = s.tileW * 0.8,
    m = s.tileH * 0.8,
    h = c < 200 && l < 200;
  if (h) {
    let e = Math.max(1, Math.floor(Math.min(p / c, m / l) / 2));
    ((d = c * e), (f = l * e));
  } else if (d > p || f > m) {
    let e = Math.min(p / d, m / f);
    ((d *= e), (f *= e));
  }
  let g = {
    id: M(`i`),
    type: `image`,
    name: t || `image`,
    layer: a,
    x: Math.round(n ? n.x - d / 2 : u.x + (s.tileW - d) / 2),
    y: Math.round(n ? n.y - f / 2 : u.y + (s.tileH - f) / 2),
    w: Math.round(d),
    h: Math.round(f),
    opacity: 1,
    visible: !0,
    pixelated: h,
  };
  return (B().push(g), (P.active = g.id), (P.tool = `move`), R(a), so(), X(), W(), g);
}
async function ta(e) {
  try {
    return await na(e);
  } catch (t) {
    let { data: n } = await k.functions.invoke(`xfind`, { body: { unfurl: e } });
    if (n && n.image) return na(n.image);
    throw t;
  }
}
async function na(e) {
  if (/^https:\/\/(upload\.wikimedia\.org|openclipart\.org)\//.test(e))
    try {
      let t = await fetch(e, { mode: `cors` });
      if (t.ok) return t.blob();
    } catch {}
  let { data: t } = await k.auth.getSession(),
    n = t && t.session ? t.session.access_token : Cn.key,
    r = await fetch(Cn.url + `/functions/v1/xfind?img=` + encodeURIComponent(e), { headers: { Authorization: `Bearer ` + n, apikey: Cn.key } });
  if (!r.ok) {
    let e = ``;
    try {
      e = (await r.json()).error || ``;
    } catch {}
    throw Error(`could not fetch the image` + (e ? ` (` + e + `)` : ``));
  }
  return r.blob();
}
async function ra(e) {
  let [{ data: t }, { data: n }] = await Promise.all([
      k.from(`docs_blocks`).select(`id,data`).order(`updated_at`, { ascending: !1 }).limit(400),
      k.from(`docs_channels`).select(`id,data`),
    ]),
    r = {};
  (n || []).forEach((e) => (r[e.id] = (e.data && e.data.name) || ``));
  let i = e.toLowerCase().split(/\s+/).filter(Boolean),
    a = (t || [])
      .map((e) => ({ id: e.id, ...e.data }))
      .filter(
        (e) =>
          (e.type === `image` || (e.type === `link` && e.image)) &&
          i.every((t) => [e.name, e.text, ...(e.channels || []).map((e) => r[e])].join(` `).toLowerCase().includes(t)),
      )
      .slice(0, 80),
    o = a.flatMap((e) => [e.thumb, e.file && e.file.path]).filter(Boolean),
    s = {};
  if (o.length) {
    let { data: e } = await k.storage.from(`docs`).createSignedUrls(o, 3600);
    (e || []).forEach((e) => (s[e.path] = e.signedUrl));
  }
  return a.map((e) => ({
    url: (e.thumb && s[e.thumb]) || (e.file && s[e.file.path]) || e.url || e.image,
    full: (e.file && s[e.file.path]) || e.url || e.image,
    title: e.name,
    src: `docs`,
  }));
}
async function ia() {
  let e = P.find;
  if (e.q.trim() || e.kind === `docs`) {
    if (((e.busy = !0), (e.results = []), $(), e.kind === `docs`)) {
      try {
        ((e.results = await ra(e.q)), (e.done = !0));
      } catch (e) {
        q(`search failed: ` + (e.message || e));
      }
      ((e.busy = !1), $());
    } else {
      try {
        if (/^https?:\/\/\S+$/i.test(e.q.trim()) && (e.kind !== `arena` || !/are\.na\/[^/]+\/[^/]+/.test(e.q) || /\/block\//.test(e.q))) {
          (await ea(await ta(e.q.trim()), `from the web`), (e.busy = !1), (P.modal = null), $());
          return;
        }
        let { data: t, error: n } = await k.functions.invoke(`xfind`, {
          body: { q: e.q, kind: e.kind === `clip` ? `clipart` : e.kind === `web` ? `web` : e.kind === `arena` ? `arena` : `gif` },
        });
        if (n) throw n;
        ((e.results = (t && t.results) || []), (e.done = !0), t && t.error && q(t.error));
      } catch (e) {
        q(`search failed: ` + (e.message || e));
      }
      ((e.busy = !1), $());
    }
  }
}
async function aa(e) {
  let t = await In(e);
  if (!t) return;
  let n = M(`L`),
    r = await Bn(n, t, `png`),
    i = P.doc,
    a = Math.min(i.W / r.canvas.width, i.H / r.canvas.height);
  (i.trace && P.deadLayers.add(i.trace.layer),
    (i.trace = { layer: n, opacity: 0.3, visible: !0, w: Math.round(r.canvas.width * a), h: Math.round(r.canvas.height * a), x: 0, y: 0 }),
    (i.trace.x = Math.round((i.W - i.trace.w) / 2)),
    (i.trace.y = Math.round((i.H - i.trace.h) / 2)),
    R(n),
    W(),
    X());
}
function oa() {
  let e = P.dith.palette;
  return e === `fgbg` ? [f(P.fg), f(P.bg)] : e === `doc` ? P.doc.palette.map(f) : p[e] || p.bw;
}
function sa() {
  return { ...P.dith, palette: oa() };
}
function ca(e) {
  if (!e || (e.type !== `image` && e.type !== `paint`)) {
    q(`select an image or a paint layer first`);
    return;
  }
  let t = P.L.get(e.layer);
  (H([e.layer]),
    t.anim &&
      (t.anim.frames.forEach((e) => {
        let t = e.canvas.getContext(`2d`);
        t.putImageData(d(t.getImageData(0, 0, e.canvas.width, e.canvas.height), sa()), 0, 0);
      }),
      (t.kind = `gif-dithered`)),
    t.ctx.putImageData(d(t.ctx.getImageData(0, 0, t.canvas.width, t.canvas.height), sa()), 0, 0),
    e.type === `image` && (e.pixelated = !0),
    R(e.layer),
    W());
}
var la = Ti(function (e, t) {
  if (!e || !e.layer || !P.L.get(e.layer) || (e.type !== `image` && e.type !== `box`)) {
    q(`select a picture first`);
    return;
  }
  let n = P.L.get(e.layer);
  H([e.layer]);
  let r = (e) =>
      t === `xerox`
        ? xe(e)
        : t === `duo`
          ? be(e, P.duoLo || `#1a1206`, P.duoHi || `#c69a56`)
          : t === `bw`
            ? fe(e)
            : t === `inv`
              ? ge(e)
              : t === `sharp`
                ? ye(e, P.sharpAmt == null ? 1 : P.sharpAmt, Math.max(1, Math.round(Math.min(e.width, e.height) / 900)))
                : t === `glow`
                  ? me(e, { width: Math.max(1, Math.round(Math.min(e.width, e.height) / 400)) })
                  : pe(e, P.posterN || 4),
    i = (e) => {
      let t = e.getContext(`2d`);
      t.putImageData(r(t.getImageData(0, 0, e.width, e.height)), 0, 0);
    };
  (n.anim && n.anim.frames.forEach((e) => i(e.canvas)), i(n.canvas), R(e.layer), z(), W());
});
function ua(e, t) {
  let n = P.doc;
  e ||= { x: 0, y: 0, w: n.W, h: n.H };
  let r = Math.max(0, e.x | 0),
    i = Math.max(0, e.y | 0),
    a = Math.min(n.W - r, e.w | 0),
    o = Math.min(n.H - i, e.h | 0);
  if (a < 2 || o < 2) return;
  let s = L(n.W, n.H);
  ir(s.getContext(`2d`), { exportMode: !0 });
  let c = s.getContext(`2d`).getImageData(r, i, a, o);
  (H(
    B()
      .filter((e) => e.type === `paint`)
      .map((e) => e.layer),
  ),
    t &&
      (B().forEach((e) => {
        e.layer && P.deadLayers.add(e.layer);
      }),
      (P.doc.items = [])));
  let l = Hn(t ? `flattened, dithered` : `dithered area`);
  (P.L.get(l.layer).ctx.putImageData(d(c, sa()), r, i), R(l.layer), W(), X());
}
function da(e) {
  let t = e.getContext(`2d`).getImageData(0, 0, e.width, e.height).data,
    n = e.width,
    r = e.height,
    i = -1,
    a = -1;
  for (let o = 0; o < e.height; o++)
    for (let s = 0; s < e.width; s++) t[(o * e.width + s) * 4 + 3] > 8 && (s < n && (n = s), o < r && (r = o), s > i && (i = s), o > a && (a = o));
  if (i < 0) return e;
  let o = L(i - n + 1, a - r + 1);
  return (o.getContext(`2d`).drawImage(e, -n, -r), o);
}
function fa(e, t) {
  let n = t + 8,
    r = L(e.width + n * 2, e.height + n * 2),
    i = r.getContext(`2d`);
  if (t > 0) {
    let a = L(r.width, r.height),
      o = a.getContext(`2d`);
    (o.drawImage(e, n, n),
      (o.globalCompositeOperation = `source-in`),
      (o.fillStyle = `#fff`),
      o.fillRect(0, 0, r.width, r.height),
      i.save(),
      (i.shadowColor = `rgba(0,0,0,.35)`),
      (i.shadowBlur = t),
      (i.shadowOffsetY = t / 3));
    for (let e = 0; e < 32; e++) {
      let n = (e / 32) * Math.PI * 2;
      i.drawImage(a, Math.cos(n) * t, Math.sin(n) * t);
    }
    i.restore();
    for (let e = 0; e < 32; e++) {
      let n = (e / 32) * Math.PI * 2;
      i.drawImage(a, Math.cos(n) * t, Math.sin(n) * t);
    }
  }
  return (i.drawImage(e, n, n), da(r));
}
function pa() {
  let e = P.doc,
    t = L(e.W, e.H),
    n = t.getContext(`2d`),
    r = e.bg;
  if (((e.bg = `transparent`), ir(n, { exportMode: !0 }), (e.bg = r), P.sel)) {
    let e = L(P.sel.w, P.sel.h);
    return (e.getContext(`2d`).drawImage(t, -P.sel.x, -P.sel.y), e);
  }
  let i = V(P.active);
  if (i && i.type === `image`) {
    let e = P.L.get(i.layer),
      t = L(e.canvas.width, e.canvas.height);
    return (t.getContext(`2d`).drawImage(e.canvas, 0, 0), t);
  }
  if (i && i.type === `text`) {
    let e = U(i),
      t = L(e.w + 4, e.h + 4);
    return (qe(t.getContext(`2d`), { ...i, x: 2, y: 2 }), t);
  }
  return null;
}
async function ma(e) {
  let t = pa();
  if (!t) {
    q(`select an area, an image or a text first`);
    return;
  }
  let n = fa(da(t), e);
  if (n.width > 1600 || n.height > 1600) {
    let e = 1600 / Math.max(n.width, n.height),
      t = L(n.width * e, n.height * e);
    return (t.getContext(`2d`).drawImage(n, 0, 0, t.width, t.height), ha(`sticker`, { dataURL: t.toDataURL(`image/png`), w: t.width, h: t.height }));
  }
  return ha(`sticker`, { dataURL: n.toDataURL(`image/png`), w: n.width, h: n.height });
}
async function ha(e, t, n) {
  let r = n || prompt(`name for the ` + e, e + ` ` + (P.lib.filter((t) => t.kind === e).length + 1));
  if (r == null) return;
  let i = { id: M(`X`), data: { kind: e, name: r || e, by: P.me, ...t } },
    { error: a } = await k.from(`xn_library`).insert(i);
  a ? q(`not saved: ` + a.message) : (P.lib.unshift({ id: i.id, ...i.data }), q(e + ` saved in the shared library`), X(), P.modal === `library` && $());
}
function ga() {
  let e = P.dbx,
    t = e.st;
  if (e.err) return `<p class="hint">` + j(e.err) + `</p><div class="row"><button class="btn small" id="dbx-re">try again</button></div>`;
  if (!t || (e.busy && !e.entries)) return (!e.busy && !e.err && setTimeout(_a, 0), `<p class="hint">opening the dropbox folder…</p>`);
  if (!t.connected) return `<p class="hint">dropbox is not connected yet: an admin connects it once for everyone in function-system, settings, dropbox.</p>`;
  let n = e.path ? e.path.split(`/`) : [],
    r =
      `<div class="dbxbar"><span class="crumbs"><button data-dbxp="">library</button>` +
      n.map((e, t) => ` / <button data-dbxp="` + j(n.slice(0, t + 1).join(`/`)) + `">` + j(e) + `</button>`).join(``) +
      `</span><input type="search" id="dbx-q" placeholder="filter by name" value="` +
      j(e.q) +
      `"><button class="btn small" id="dbx-re" title="read the folder again">refresh</button></div>`,
    i = e.q.trim().toLowerCase(),
    a = (e.entries || []).filter((e) => !i || e.name.toLowerCase().includes(i)),
    o = a.filter((e) => e.kind === `folder`).sort((e, t) => e.name.localeCompare(t.name)),
    s = a.filter((e) => e.kind !== `folder`).sort((e, t) => String(t.modified).localeCompare(String(e.modified)));
  return (
    a.length || (r += `<p class="hint">` + (e.busy ? `reading…` : i ? `nothing with this name here.` : `this folder is empty.`) + `</p>`),
    (r +=
      `<div class="grid dbxgrid">` +
      o.map((e) => `<div class="it dir" data-dbxdir="` + j(e.path) + `" title="` + j(e.name) + `"><b>` + j(e.name) + `</b><span>folder</span></div>`).join(``) +
      s
        .map((t) =>
          t.kind === `image`
            ? `<div class="it" data-dbxf="` +
              j(t.path) +
              `" title="` +
              j(t.name) +
              `">` +
              (e.thumbs[t.path] ? `<img src="` + e.thumbs[t.path] + `" alt="">` : `<i class="ph"></i>`) +
              `<span>` +
              j(t.name) +
              `</span></div>`
            : `<div class="it off" title="` +
              j(t.name) +
              `: only pictures can go in a piece"><b>` +
              j((t.name.split(`.`).pop() || ``).toUpperCase()) +
              `</b><span>` +
              j(t.name) +
              `</span></div>`,
        )
        .join(``) +
      `</div>`),
    e.cursor && (r += `<div class="row"><button class="btn small" id="dbx-more">more</button></div>`),
    (r += ``),
    r
  );
}
async function _a(e) {
  let t = P.dbx;
  if (!t.busy) {
    ((t.busy = !0), (t.err = ``));
    try {
      if (((t.st ||= await wn.status()), t.st.connected)) {
        let n = await wn.list(t.path, e ? t.cursor : ``);
        ((t.entries = e ? (t.entries || []).concat(n.entries) : n.entries), (t.cursor = n.cursor || ``));
      }
    } catch (e) {
      t.err = `dropbox: ` + (e.message || e);
    }
    ((t.busy = !1), P.modal === `library` && P.libTab === `dropbox` && ($(), va()));
  }
}
async function va() {
  let e = P.dbx,
    t = (e.entries || []).filter((t) => t.kind === `image` && !e.thumbs[t.path] && !e.asked[t.path]).slice(0, 75);
  for (let n = 0; n < t.length; n += 25) {
    let r = t.slice(n, n + 25);
    r.forEach((t) => {
      e.asked[t.path] = 1;
    });
    try {
      ((await wn.thumbs(r.map((e) => e.path))).thumbs || []).forEach((t) => {
        t.data &&
          ((e.thumbs[t.path] = t.data),
          document.querySelectorAll(`.dbxgrid [data-dbxf]`).forEach((e) => {
            if (e.dataset.dbxf === t.path) {
              let n = e.querySelector(`.ph`);
              if (n) {
                let e = new Image();
                ((e.alt = ``), (e.src = t.data), n.replaceWith(e));
              }
            }
          }));
      });
    } catch {
      break;
    }
  }
  (e.entries || []).some((t) => t.kind === `image` && !e.asked[t.path]) &&
    setTimeout(() => {
      P.modal === `library` && P.libTab === `dropbox` && va();
    }, 50);
}
function ya(e) {
  let t = P.dbx;
  (e.querySelectorAll(`[data-dbxp]`).forEach(
    (e) =>
      (e.onclick = () => {
        ((t.path = e.dataset.dbxp), (t.entries = null), (t.cursor = ``), (t.q = ``), $(), _a());
      }),
  ),
    e.querySelectorAll(`[data-dbxdir]`).forEach(
      (e) =>
        (e.onclick = () => {
          ((t.path = e.dataset.dbxdir), (t.entries = null), (t.cursor = ``), (t.q = ``), $(), _a());
        }),
    ),
    e.querySelectorAll(`[data-dbxf]`).forEach(
      (e) =>
        (e.onclick = async () => {
          let n = (t.entries || []).find((t) => t.path === e.dataset.dbxf);
          if (n) {
            (e.classList.add(`busy`), q(`bringing ` + n.name + ` from dropbox…`));
            try {
              (await ea(await wn.blob(n.path), n.name.replace(/\.[^.]+$/, ``).slice(0, 40))) !== null && ((P.modal = null), $());
            } catch (t) {
              (q(t.message || String(t)), e.classList.remove(`busy`));
            }
          }
        }),
    ));
  let n = A(`#dbx-q`, e);
  n &&
    (n.oninput = () => {
      ((t.q = n.value),
        clearTimeout(n.t),
        (n.t = setTimeout(() => {
          $();
          let e = A(`#dbx-q`);
          e && (e.focus(), e.setSelectionRange(e.value.length, e.value.length));
        }, 200)));
    });
  let r = A(`#dbx-re`, e);
  r &&
    (r.onclick = () => {
      ((t.st = null), (t.entries = null), (t.thumbs = {}), (t.asked = {}), $(), _a());
    });
  let i = A(`#dbx-more`, e);
  (i && (i.onclick = () => _a(!0)), t.entries && va());
}
async function ba(e) {
  let { error: t } = await k.from(`xn_library`).delete().eq(`id`, e);
  t ? q(`not deleted: ` + t.message) : ((P.lib = P.lib.filter((t) => t.id !== e)), $());
}
var xa = [`font`, `size`, `weight`, `italic`, `color`, `align`, `lh`, `letter`, `upper`, `fx`];
function Sa(e) {
  let t = {};
  return (xa.forEach((n) => (t[n] = JSON.parse(JSON.stringify(e[n] == null ? null : e[n])))), t);
}
async function Ca(e) {
  if (e.kind === `sticker`) {
    let t = await ea(await (await fetch(e.dataURL)).blob(), e.name);
    t && (t.pixelated = !1);
  } else if (e.kind === `palette`) ((P.doc.palette = e.colors.slice()), z(), X(), q(`palette applied`));
  else if (e.kind === `style`) {
    let t = V(P.active);
    if (!t || t.type !== `text`) {
      q(`select a text first`);
      return;
    }
    (H(), Object.assign(t, JSON.parse(JSON.stringify(e.style))), await K(t.font), z(), W(), X());
  } else e.kind === `template` ? await Ta(e) : e.kind === `form` && (await mi(e, null));
  ((P.modal = null), $());
}
async function wa() {
  let e = await ka(),
    t = Oa(240);
  await ha(`template`, { doc: e.doc, layers: e.layers, thumb: t });
  let n = P.lib.find((e) => e.kind === `template`);
  (n && ((P.doc.fromTemplate = n.id), z()), P.modal === `templates` && $());
}
async function Ta(e) {
  let t = e.doc || {},
    n = t.layout ? t.pages || 1 : Math.round((t.W / t.tileW) * (t.H / t.tileH)) || 1,
    r = P.tplMode || `update`;
  if (n === 1 && (Z() > 1 ? !P.tplAll : r !== `replace`)) {
    let t = N(Rr(), 1, Z());
    if (r === `new`) {
      let e = Cs(t);
      e
        ? q(e === `grid` ? `a grid has no room for a page beside: the layout changes on this page` : `no room for another page: the layout changes on this page`)
        : ((t += 1), P.doc.layout === `slides` ? ((P.zoomedSlide = !1), bo(t)) : ((P.curPost = t), Lr()));
    }
    await Ea(e, t, r === `replace` ? `replace` : `update`, r === `new`);
  } else (await ja({ doc: e.doc, layers: e.layers }, !0), (P.doc.fromTemplate = e.id), z(), q(`template "` + e.name + `" applied; undo brings back what was there`));
}
async function Ea(e, t, n = `replace`, r = !1) {
  let i = P.doc,
    a = e.doc,
    o = Q(t),
    s = i.tileW / a.tileW,
    c = i.tileH / a.tileH,
    l = Math.min(s, c);
  r ||
    H(
      B()
        .filter((e) => e.type === `paint`)
        .map((e) => e.layer),
    );
  let u = Ho(t),
    d = n === `update`,
    f = d ? u.filter((e) => (e.type === `text` && !e.tpl && !Rt(e.text) && String(e.text || ``).trim()) || bs(e, o)) : [],
    p = d ? u.filter((e) => xs(e) && !f.includes(e)) : u;
  (p.forEach((e) => {
    e.layer && P.deadLayers.add(e.layer);
  }),
    (i.items = B().filter((e) => !p.includes(e))),
    d ||
      B().forEach((e) => {
        e.type === `paint` && P.L.get(e.layer) && (P.L.get(e.layer).ctx.clearRect(o.x, o.y, o.w, o.h), R(e.layer));
      }));
  let m = {};
  for (let t of Object.keys(e.layers || {})) {
    let n = e.layers[t],
      r = M(`L`);
    ((m[t] = r), await Bn(r, typeof n == `string` ? n : n.dataURL, (n && n.kind) || `png`), R(r));
  }
  let h = [];
  a.bg &&
    a.bg !== i.bg &&
    h.push({ id: M(`i`), type: `box`, name: `page ground`, ground: !0, shape: `rect`, x: o.x, y: o.y, w: o.w, h: o.h, fill: a.bg, sw: 0, opacity: 1, visible: !0 });
  for (let e of a.items || []) {
    let t = JSON.parse(JSON.stringify(e));
    if (((t.id = M(`i`)), (t.layer &&= m[t.layer]), t.type === `paint`)) {
      if (!t.layer) continue;
      (Object.assign(t, { type: `image`, x: o.x, y: o.y, w: o.w, h: o.h }), h.push(t));
    } else
      ((t.x = Math.round(o.x + (t.x || 0) * s)),
        (t.y = Math.round(o.y + (t.y || 0) * c)),
        t.w != null && (t.w = Math.round(t.w * s)),
        t.h != null && (t.h = Math.round(t.h * c)),
        t.type === `text` &&
          ((t.size = Math.max(4, Math.round(t.size * l))),
          t.runs &&
            t.runs.forEach((e) => {
              e.size &&= Math.max(4, Math.round(e.size * l));
            }),
          await K(t.font)),
        h.push(t));
  }
  let g = 0;
  if (
    (h.forEach((e) => {
      e.type === `text` && (e.tpl = 1);
    }),
    d)
  ) {
    let e = ys(
      f,
      o,
      h.filter((e) => e.type === `text`),
      h.filter((e) => e.type === `image` && e.placeholder),
      !0,
    );
    (e.pour.forEach((t, n) => {
      let r = h.indexOf(n);
      if (!(r < 0)) {
        if (n.type === `text`) {
          let r = n.text;
          vs(n, r, n.x - o.x, t, e.fit.get(n));
        } else (n.layer && P.deadLayers.add(n.layer), (h[r] = hs({ kind: `image`, x: n.x - o.x, y: n.y - o.y, w: n.w, h: n.h, grid: n.grid }, o.x, o.y, t)));
      }
    }),
      (i.items = B().filter((t) => !e.moved.has(t))),
      (g = e.kept));
  }
  (B().push(...h),
    (P.active = ``),
    (P.tool = `move`),
    (P.doc.fromTemplate = e.id),
    z(),
    W(),
    X(),
    q(
      `template "` +
        e.name +
        `" put on page ` +
        t +
        (d ? ` with your texts and pictures in it` + (g ? `; ` + g + ` did not fit and stayed where they were` : ``) : ``) +
        `; undo brings back what was there`,
    ));
}
async function Da(e) {
  let t = P.lib.find((t) => t.id === e);
  if (!t) return;
  let n = await ka(),
    r = Oa(240),
    i = { ...t, doc: n.doc, layers: n.layers, thumb: r };
  delete i.id;
  let { error: a } = await k.from(`xn_library`).update({ data: i }).eq(`id`, e);
  a
    ? q(`not saved: ` + a.message)
    : (Object.assign(t, { doc: n.doc, layers: n.layers, thumb: r }), q(`template "` + t.name + `" updated for everyone`), P.modal === `templates` && $());
}
function Oa(e) {
  let t = P.doc,
    n = e / Math.max(t.W, t.H),
    r = L(t.W * n, t.H * n),
    i = r.getContext(`2d`),
    a = L(t.W, t.H);
  return (ir(a.getContext(`2d`), { exportMode: !0 }), i.drawImage(a, 0, 0, r.width, r.height), r.toDataURL(`image/png`));
}
async function ka() {
  let e = {},
    t = new Set(
      B()
        .map((e) => e.layer)
        .filter(Boolean),
    );
  return (
    P.doc.trace && t.add(P.doc.trace.layer),
    t.forEach((t) => {
      let n = P.L.get(t);
      n && (e[t] = { dataURL: n.kind === `gif` && n.src ? n.src : Ln(n.canvas), kind: n.kind === `gif` && n.src ? `gif` : `png` });
    }),
    { type: `x-nihil`, version: 1, doc: JSON.parse(JSON.stringify(P.doc)), layers: e }
  );
}
async function Aa(e, t, n) {
  let r = n ? Math.max(1, n[0]) : 0,
    i = n ? Math.max(1, n[1]) : 0;
  try {
    let a = await na(t),
      o = await zn(
        await new Promise((e) => {
          let t = new FileReader();
          ((t.onload = () => e(t.result)), t.readAsDataURL(a));
        }),
      ),
      s = o.naturalWidth,
      c = o.naturalHeight;
    if (!n) {
      let t = Math.min(1, 2e3 / Math.max(s, c)),
        n = Pn(e, Math.round(s * t), Math.round(c * t));
      return (
        (n.ctx.fillStyle = `#ffffff`),
        n.ctx.fillRect(0, 0, n.canvas.width, n.canvas.height),
        n.ctx.drawImage(o, 0, 0, n.canvas.width, n.canvas.height),
        (n.photo = !0),
        n
      );
    }
    let l = Math.max(r / s, i / c),
      u = r / l,
      d = i / l,
      f = Math.min(2, Math.max(1, 1 / l), 2e3 / Math.max(r, i)),
      p = Math.round(r * f),
      m = Math.round(i * f),
      h = Pn(e, Math.max(1, p), Math.max(1, m));
    return (
      (h.ctx.fillStyle = `#ffffff`),
      h.ctx.fillRect(0, 0, p, m),
      h.ctx.drawImage(o, (s - u) / 2, (c - d) / 2, u, d, 0, 0, h.canvas.width, h.canvas.height),
      (h.photo = !0),
      h
    );
  } catch {
    let t = Math.round(r || 400),
      n = Math.round(i || 300),
      a = Pn(e, t, n);
    return (a.ctx.drawImage(ps(t, n, `picture not found`), 0, 0), a);
  }
}
async function ja(e, t) {
  t && H();
  let n = {},
    r = Object.keys(e.layers || {}),
    i = 0;
  for (let t of r) {
    let a = M(`L`);
    n[t] = a;
    let o = e.layers[t];
    o && o.url
      ? (window.fsLoad && window.fsLoad.set && window.fsLoad.set(++i / r.length), await Aa(a, o.url, o.cover), R(a))
      : (await Bn(a, typeof o == `string` ? o : o.dataURL, (o && o.kind) || `png`), R(a));
  }
  B().forEach((e) => {
    e.layer && P.deadLayers.add(e.layer);
  });
  let a = JSON.parse(JSON.stringify(e.doc));
  (a.items.forEach((e) => {
    ((e.layer &&= n[e.layer]), (e.id = M(`i`)));
  }),
    a.trace && (a.trace.layer = n[a.trace.layer]),
    (P.doc = a),
    (P.active = ``),
    (a.layout || a.items.some((e) => e.type === `text`)) && (P.tool = `move`));
  for (let e of a.items)
    if (e.type === `text`) {
      await K(e.font);
      for (let t of e.runs || []) t.font && (await K(t.font));
    }
  (Pr(), Lr(), X(), z());
}
async function Ma(e) {
  if (!window.showSaveFilePicker) return null;
  try {
    return await window.showSaveFilePicker({ suggestedName: e });
  } catch (e) {
    if (e && e.name === `AbortError`) throw e;
    return null;
  }
}
async function Na(e, t) {
  if (P.toDbx) return Ia([{ name: t, blob: e }], ``).catch((e) => q(`dropbox: ` + (e.message || e)));
  let n = P.saveHandle;
  if (((P.saveHandle = null), n))
    try {
      let t = await n.createWritable();
      (await t.write(e), await t.close(), q(`saved as ` + n.name));
      return;
    } catch {
      q(`could not write there, downloading instead`);
    }
  let r = URL.createObjectURL(e),
    i = document.createElement(`a`);
  ((i.href = r),
    (i.download = t),
    document.body.appendChild(i),
    i.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(r), i.remove());
    }, 1500));
}
var Pa = () =>
  String((P.meta && P.meta.name) || `x-nihil`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, `-`)
    .replace(/^-|-$/g, ``) || `x-nihil`;
async function Fa(e) {
  if (P.toDbx) return Ia(e, Pa() + `_` + new Date().toISOString().slice(0, 10));
  let t = new v.default();
  return (e.forEach((e) => t.file(e.name, e.blob)), Na(await t.generateAsync({ type: `blob` }), Pa() + `.zip`));
}
async function Ia(e, t) {
  let n = 0;
  ((P.status = `dropbox 0 / ` + e.length), J());
  try {
    for (let r of e)
      (await wn.put((t ? t + `/` : ``) + s(r.name), r.blob instanceof Blob ? r.blob : new Blob([r.blob], { type: `text/plain` })),
        n++,
        (P.status = `dropbox ` + n + ` / ` + e.length),
        J());
  } finally {
    ((P.status = ``), J());
  }
  q(e.length === 1 ? `in dropbox, export folder: ` + e[0].name : e.length + ` files in dropbox, export folder / ` + t);
}
async function La(e) {
  try {
    if (!(await wn.status()).connected) {
      q(`dropbox is not connected yet: an admin connects it in function-system settings`);
      return;
    }
  } catch (e) {
    q(`dropbox: ` + (e.message || e));
    return;
  }
  P.toDbx = !0;
  try {
    await Va(e);
  } catch (e) {
    q(`dropbox: ` + (e.message || e));
  } finally {
    P.toDbx = !1;
  }
}
function Ra(e) {
  let t = L(P.doc.W, P.doc.H);
  return (ir(t.getContext(`2d`), { exportMode: !0, t: e }), t);
}
function za(e) {
  let t = P.doc,
    n = [];
  for (let r = 0; r < t.rows; r++)
    for (let i = 0; i < t.cols; i++) {
      let a = L(t.tileW, t.tileH);
      (a.getContext(`2d`).drawImage(e, -i * t.tileW, -r * t.tileH), n.push({ r, c: i, canvas: a }));
    }
  return n;
}
var Ba = (e, t, n) => new Promise((r) => e.toBlob(r, t, n)),
  Va = Ti(async function (e) {
    let t = /-long$/.test(e);
    t && (e = e.replace(/-long$/, ``));
    let n = P.doc,
      r = e === `jpg` ? `image/jpeg` : `image/png`,
      i = e === `jpg` ? `jpg` : `png`,
      a = Pa() + `.` + (e === `xnihil` ? `xnihil` : e === `gif` || e === `mp4` || e === `mov` || e === `pdf` ? e : Z() > 1 && !t ? `zip` : i);
    if (!P.toDbx)
      try {
        P.saveHandle = await Ma(a);
      } catch {
        return;
      }
    if ((q(P.toDbx ? `exporting to dropbox…` : `exporting…`), e === `xnihil`)) {
      Na(new Blob([JSON.stringify(await ka())], { type: `application/json` }), Pa() + `.xnihil`);
      return;
    }
    if (e === `gif`) {
      await Ua();
      return;
    }
    if (e === `mp4` || e === `mov`) {
      await Ha(e);
      return;
    }
    if (e === `pdf`) {
      await Xo();
      return;
    }
    if (n.layout) {
      let t = n.layout === `print` ? 2 : 1;
      if (Z() === 1) {
        Na(await Ba(Jo(1, t, e === `jpg`), r, 0.92), Pa() + `.` + i);
        return;
      }
      let a = [];
      for (let o = 1; o <= Z(); o++)
        a.push({ name: String(o).padStart(2, `0`) + (n.layout === `print` ? `_page-` : `_slide-`) + o + `.` + i, blob: await Ba(Jo(o, t, e === `jpg`), r, 0.92) });
      await Fa(a);
      return;
    }
    let o = Ra();
    if (n.cols * n.rows === 1 || t) {
      Na(await Ba(o, r, 0.92), Pa() + `.` + i);
      return;
    }
    let s = {
        files: [],
        file(e, t) {
          this.files.push({ name: e, blob: t });
        },
      },
      c = za(o),
      l = c.length;
    for (let e of c) {
      let t = e.r * n.cols + e.c + 1,
        a = n.format === `grid` ? l - t + 1 : t;
      s.file(
        String(a).padStart(2, `0`) + (n.format === `grid` ? `_post-` + a + `_row` + (e.r + 1) + `-col` + (e.c + 1) : `_slide-` + t) + `.` + i,
        await Ba(e.canvas, r, 0.92),
      );
    }
    n.format === `grid` && s.file(`full.` + i, await Ba(o, r, 0.92));
    let u = n.captions || {};
    (Object.values(u).some((e) => e && e.trim()) &&
      s.file(
        `captions.txt`,
        c
          .map((e) => {
            let t = e.r * n.cols + e.c + 1;
            return [n.format === `grid` ? l - t + 1 : t, t];
          })
          .sort((e, t) => e[0] - t[0])
          .map(
            ([e, t]) =>
              String(e).padStart(2, `0`) +
              (n.format === `grid` ? ` (post ` + t + ` on the grid)` : ``) +
              `
` +
              (u[t] || ``) +
              `
`,
          ).join(`
`),
      ),
      n.format === `grid` &&
        s.file(
          `README.txt`,
          `post the files in numeric order: 01 first. the bottom-right tile goes up first, so that the grid reads correctly on the profile.
`,
        ),
      await Fa(s.files));
  });
async function Ha(e) {
  let t = P.doc,
    n = B()
      .filter((e) => e.type === `image` && e.visible && P.L.get(e.layer) && P.L.get(e.layer).anim)
      .map((e) => P.L.get(e.layer).anim),
    r = n.length ? Math.max(...n.map((e) => e.duration)) : hr() ? 450 : 0,
    i = r ? Math.min(15e3, r * Math.max(1, Math.ceil(3e3 / r))) : 5e3,
    a = Math.min(1, 1920 / Math.max(t.W, t.H));
  q(`making the video…`);
  try {
    let { blob: n, ext: r } = await At({
      W: t.W * a,
      H: t.H * a,
      fps: 25,
      seconds: i / 1e3,
      stop: () => !1,
      onProgress: (e) => {
        ((P.status = `video ` + Math.round(e * 100) + `%`), J());
      },
      draw: (e, t, n) => {
        let r = Ra(n * 1e3);
        ((e.imageSmoothingEnabled = !0), e.drawImage(r, 0, 0, e.canvas.width, e.canvas.height), (r.width = 0), (r.height = 0));
      },
    });
    if (((P.status = ``), J(), r === `webm`))
      return (q(`this browser makes webm only; for .mp4 or .mov use chrome or safari`), (P.saveHandle = null), Na(n, Pa() + `.webm`));
    await Na(e === `mov` ? new Blob([n], { type: `video/quicktime` }) : n, Pa() + `.` + e);
  } catch (e) {
    ((P.status = ``), J(), q(`video failed: ` + (e.message || e)));
  }
}
async function Ua() {
  let e = P.doc,
    t = B()
      .filter((e) => e.type === `image` && e.visible && P.L.get(e.layer) && P.L.get(e.layer).anim)
      .map((e) => P.L.get(e.layer).anim),
    n = t.length ? Math.min(8e3, Math.max(...t.map((e) => e.duration), hr() ? 450 : 0)) : hr() ? 450 : 100,
    r = hr() && !t.length ? 150 : 80,
    i = Math.min(1, 1080 / Math.max(e.W, e.H)),
    a = [];
  for (let t = 0; t < n; t += r) {
    let n = Ra(t),
      r = L(e.W * i, e.H * i),
      o = r.getContext(`2d`);
    ((o.imageSmoothingEnabled = !1), o.drawImage(n, 0, 0, r.width, r.height), (n.width = 0), (n.height = 0), a.push(r));
  }
  Na(St(a, r), Pa() + `.gif`);
}
var Wa = null,
  Ga = !1;
function Ka() {
  return Wa
    ? ((Ga = !0), Wa)
    : ((Wa = qa().finally(() => {
        ((Wa = null), Ga && ((Ga = !1), Ka()));
      })),
      Wa);
}
async function qa() {
  if (!P.doc || !Tn) return;
  if (P.readonly) {
    ((P.status = P.readonly), J());
    return;
  }
  ((P.status = `saving…`), J());
  let e = P.gen || 0,
    t = [...P.deadLayers];
  P.deadLayers.clear();
  let n = [...P.dirtyLayers];
  P.dirtyLayers.clear();
  let r = 0;
  try {
    let i = new Set(
      B()
        .map((e) => e.layer)
        .filter(Boolean),
    );
    for (P.doc.trace && i.add(P.doc.trace.layer); r < n.length; r++) {
      let e = n[r];
      if (!i.has(e)) {
        P.dirtyLayers.add(e);
        continue;
      }
      let t = P.L.get(e);
      if (!t) continue;
      let a = t.kind === `gif` && t.src ? `gif` : `png`,
        o = a === `gif` ? t.src : t.photo ? t.canvas.toDataURL(`image/jpeg`, 0.88) : Ln(t.canvas),
        { error: s } = await k.from(`xn_layers`).upsert({ id: e, board: Tn, data: { dataURL: o, kind: a, w: t.canvas.width, h: t.canvas.height } });
      if (
        (s &&
          (s.code === `57014` || /timeout|fetch|5\d\d/i.test(String(s.message || s.code || ``))) &&
          (await new Promise((e) => setTimeout(e, 2500)),
          ({ error: s } = await k.from(`xn_layers`).upsert({ id: e, board: Tn, data: { dataURL: o, kind: a, w: t.canvas.width, h: t.canvas.height } }))),
        s)
      )
        throw s;
      P.stored.add(e);
    }
    let { error: a } = await k.from(`xn_content`).upsert({ id: Tn, data: P.doc });
    if (a) throw a;
    let o = new Set(
      B()
        .map((e) => e.layer)
        .filter(Boolean),
    );
    P.doc.trace && o.add(P.doc.trace.layer);
    let s = t.filter((e) => !o.has(e));
    if (s.length) {
      let { error: e } = await k.from(`xn_layers`).delete().in(`id`, s);
      if (e) s.forEach((e) => P.deadLayers.add(e));
      else {
        s.forEach((e) => P.stored.delete(e));
        let e = B()
          .map((e) => e.layer)
          .filter((e) => e && s.includes(e));
        e.length && (e.forEach((e) => P.dirtyLayers.add(e)), (P.dirty = !0), (P.gen = (P.gen || 0) + 1), (Ga = !0));
      }
    }
    ((P.gen || 0) === e && (P.dirty = !1), (P.status = `saved`), Ya());
  } catch (e) {
    (n.slice(r).forEach((e) => P.dirtyLayers.add(e)),
      t.forEach((e) => P.deadLayers.add(e)),
      (P.dirty = !0),
      (P.status = `not saved: ` + (e.message || e)),
      setTimeout(Ka, 5e3));
  }
  J();
}
var Ja = 0;
function Ya() {
  (clearTimeout(Ja), (Ja = setTimeout(Xa, 6e3)));
}
// bestand asked for the files instagram will get (?render=<feed item>): the pages at full size as jpeg, next to the feed's files in storage, written into the item.
// renderOf is the thumbs timestamp after this render: a later save moves it on, and bestand shows the render as older than the piece.
async function renderForFeed(e) {
  let { data: t, error: n } = await k.from(`xn_feed_items`).select(`id,data`).eq(`id`, e).maybeSingle();
  if (n || !t) {
    q(`bestand: the post was not found`);
    return;
  }
  let r = t.data || {},
    i = P.doc,
    a = r.slide == null ? [...Array(Z()).keys()].map((e) => e + 1) : [N(r.slide + 1, 1, Z())];
  ((P.status = `render 0 / ` + a.length), J());
  try {
    let t = i.layout ? null : Ra(0),
      n = [],
      o = 0;
    for (let s of a) {
      let a;
      if (t) {
        let e = Q(s);
        a = L(e.w, e.h);
        let n = a.getContext(`2d`);
        ((n.fillStyle = `#ffffff`), n.fillRect(0, 0, a.width, a.height), n.drawImage(t, e.x, e.y, e.w, e.h, 0, 0, e.w, e.h));
      } else a = Jo(s, i.layout === `print` ? 2 : 1, !0);
      let c = await Ba(a, `image/jpeg`, 0.92),
        l = `feed/` + r.feed + `/render/` + e + `/` + String(++o).padStart(2, `0`) + `.jpg`,
        { error: u } = await k.storage.from(`xnihil-media`).upload(l, c, { contentType: `image/jpeg`, upsert: !0 });
      if (u) throw u;
      (n.push({ path: l, kind: `image`, mime: `image/jpeg`, w: a.width, h: a.height }), (P.status = `render ` + o + ` / ` + a.length), J());
    }
    (t && ((t.width = 0), (t.height = 0)), await Xa());
    let { data: s } = await k.from(`xn_thumbs`).select(`updated_at`).eq(`id`, Tn).maybeSingle(),
      { error: c } = await k.rpc(`patch_doc`, { tbl: `xn_feed_items`, doc_id: e, patch: { render: n, renderAt: new Date().toISOString(), renderOf: (s && s.updated_at) || new Date().toISOString(), renderBy: P.me } });
    if (c) throw c;
    q(`rendered for bestand: ` + n.length + (n.length === 1 ? ` file` : ` files`));
  } catch (e) {
    q(`render: ` + (e.message || e));
  }
  ((P.status = ``), J());
}
async function Xa() {
  try {
    let e = P.doc,
      t = [],
      n = e.layout ? null : Ra(0);
    for (let r = 1; r <= Z(); r++) {
      let i = Q(r),
        a = 360 / e.tileW,
        o;
      if (n) {
        o = L(e.tileW * a, e.tileH * a);
        let t = o.getContext(`2d`);
        ((t.fillStyle = `#ffffff`), t.fillRect(0, 0, o.width, o.height), t.drawImage(n, i.x, i.y, i.w, i.h, 0, 0, o.width, o.height));
      } else o = Jo(r, a);
      if ((t.push(o.toDataURL(`image/jpeg`, 0.8)), t.length >= 40)) break;
    }
    (n && ((n.width = 0), (n.height = 0)),
      await k
        .from(`xn_thumbs`)
        .upsert({
          id: Tn,
          data: {
            kind: `image`,
            format: e.format,
            layout: e.layout || null,
            cols: e.cols,
            rows: e.rows,
            tileW: e.tileW,
            tileH: e.tileH,
            thumbs: t,
            caption: e.captions || {},
            name: (P.meta && P.meta.name) || ``,
          },
        }));
  } catch {}
}
async function Za(e) {
  (Object.assign(P.meta, e), (document.title = (P.meta.name || `x-nihil`) + ` · x-nihil`));
  let { error: t } = await k.rpc(`patch_doc`, { tbl: `boards`, doc_id: Tn, patch: e });
  return (q(t ? `not saved: ` + t.message : `saved`), !t);
}
var Qa = new URLSearchParams(location.search).get(`share`) || ``;
async function $a() {
  document.body.classList.add(`shared`);
  let { data: e, error: t } = await k.rpc(`shared_xn`, { tok: Qa });
  if (t || !e || !e.doc || !e.doc.items) {
    document.getElementById(`app`).innerHTML = `<div class="msg" style="top:0">this link does not open anything: sharing may have been turned off.</div>`;
    return;
  }
  ((P.meta = { name: e.name || `` }), (document.title = e.name || `x-nihil`));
  let { data: n } = await k.rpc(`shared_xn_layers`, { tok: Qa });
  P.doc = e.doc;
  for (let e of n || [])
    try {
      await Bn(e.id, e.data.dataURL, e.data.kind);
    } catch {}
  P.doc.items.forEach((e) => {
    e.type === `paint` && !P.L.get(e.layer) && Pn(e.layer, P.doc.W, P.doc.H);
  });
  for (let e of P.doc.items)
    if (e.type === `text`) {
      await K(e.font);
      for (let t of e.runs || []) t.font && (await K(t.font));
    }
  ((P.phase = `shared`), (document.getElementById(`app`).innerHTML = ``), Zo(1, `shared`));
}
async function eo() {
  if (Qa) return $a();
  let { data: e } = await k.auth.getSession();
  if (!e || !e.session) {
    location.href = `/`;
    return;
  }
  if (((P.email = String(e.session.user.email || ``).toLowerCase()), !Tn)) return ((P.phase = `error`), (P.err = `no piece given.`), ro());
  let t = null;
  for (let e = 0; e < 5 && ((t = await k.from(`boards`).select(`id,data`).eq(`id`, Tn).maybeSingle()), !(t.data || (t.error && t.error.code !== `PGRST116`))); e++)
    await new Promise((e) => setTimeout(e, 900));
  let [n, r, i, o, s] = await Promise.all([
    k.from(`members`).select(`email,person`),
    k.from(`xn_content`).select(`id,data`).eq(`id`, Tn).maybeSingle(),
    k.from(`xn_layers`).select(`id`).eq(`board`, Tn),
    k.from(`xn_fonts`).select(`id,data`),
    k.from(`xn_library`).select(`id,data`).order(`updated_at`, { ascending: !1 }).limit(400),
  ]);
  if (!t.data) return ((P.phase = `error`), (P.err = `this piece does not exist, or it is not shared with you.`), ro());
  if ((r.error && r.error.code !== `PGRST116`) || i.error)
    return (
      (P.phase = `error`),
      (P.err = `the piece could not be loaded (` + ((r.error || i.error).message || `network`) + `). reload the page to try again; nothing was changed.`),
      ro()
    );
  ((P.me = ((n.data || []).find((e) => String(e.email).toLowerCase() === P.email) || {}).person || ``),
    (P.meta = t.data.data || {}),
    k
      .from(`boards`)
      .select(`data`)
      .then((e) => {
        P.folders = [...new Set((Array.isArray(e.data) ? e.data : []).map((e) => e.data && e.data.folder).filter(Boolean))].sort();
        let t = A(`#b-folders`);
        t && (t.innerHTML = P.folders.map((e) => `<option value="` + j(e) + `">`).join(``));
      }),
    (document.title = (P.meta.name || `x-nihil`) + ` · x-nihil`),
    (P.fonts = (o.data || []).map((e) => ({ id: e.id, ...e.data }))),
    (P.lib = (s.data || []).map((e) => ({ id: e.id, ...e.data }))));
  let c = () => ({
    sb: k,
    BID: Tn,
    CFG: Cn,
    S: P,
    ensureFont: K,
    allFontNames: Qi,
    proxied: na,
    toast: q,
    esc: j,
    rid: M,
    saveLib: ha,
    openMenu: m,
    ICONS: Dt,
    searchAscii: Tt,
  });
  if (r.data && r.data.data && r.data.data.mode === `video`) (await a(() => import(`./video.js`), [])).startVideo(c(), r.data.data);
  else if (((P.ctxV = c), !(r.data && r.data.data && r.data.data.items) && P.meta.mode === `video`)) {
    if (P.meta.format) {
      (await a(() => import(`./video.js`), [])).startVideo(c(), null, P.meta.format);
      return;
    }
    ((P.phase = `new`), ro());
  } else {
    if (((P.ctxV = c), r.data && r.data.data && r.data.data.items)) {
      P.doc = r.data.data;
      let e = (i.data || []).map((e) => e.id),
        t = [];
      for (let n = 0; n < e.length; n += 3) {
        let r = e.slice(n, n + 3),
          i = null;
        for (let e = 0; e < 3 && !i; e++) {
          let t = await k.from(`xn_layers`).select(`id,data`).in(`id`, r);
          t.error ? await new Promise((t) => setTimeout(t, 800 * (e + 1))) : (i = t.data || []);
        }
        window.fsLoad && window.fsLoad.set && window.fsLoad.set(Math.min(1, (n + 3) / e.length));
        for (let e of r) {
          let n = (i || []).find((t) => t.id === e);
          try {
            if (!n) throw Error(`missing`);
            (await Bn(n.id, n.data.dataURL, n.data.kind), P.stored.add(n.id));
          } catch {
            t.push(e);
          }
        }
      }
      P.doc.items.forEach((e) => {
        e.type === `paint` && !P.L.get(e.layer) && !t.includes(e.layer) && (Pn(e.layer, P.doc.W, P.doc.H), P.dirtyLayers.add(e.layer));
      });
      let n = new Set(P.doc.items.map((e) => e.layer).filter(Boolean)),
        a = t.filter((e) => n.has(e));
      a.length &&
        ((P.readonly = a.length + (a.length === 1 ? ` picture` : ` pictures`) + ` did not load: nothing is saved in this window. reload the page`),
        P.doc.items.forEach((e) => {
          e.type === `paint` && !P.L.get(e.layer) && Pn(e.layer, P.doc.W, P.doc.H);
        }));
      for (let e of P.doc.items)
        if (e.type === `text`) {
          await K(e.font);
          for (let t of e.runs || []) t.font && (await K(t.font));
        }
      ((P.doc.layout || P.doc.items.some((e) => e.type === `text`)) && (P.tool = `move`), (P.phase = `ready`));
    } else if (P.meta.seed && Dn[P.meta.format]) {
      await to(P.meta.seed, P.meta.format);
      return;
    } else if (P.meta.format && Dn[P.meta.format]) {
      no(P.meta.format);
      return;
    } else P.phase = `new`;
    (ro(),
      P.phase === `ready` &&
        P.doc &&
        P.doc.items.length &&
        !Qa &&
        !P.readonly &&
        setTimeout(() => {
          P.doc && P.L.size && !P.readonly && Xa();
        }, 5e3),
      P.readonly && ((P.status = P.readonly), J(), q(P.readonly)),
      P.phase === `ready` && P.doc && P.doc.layout === `slides` && new URLSearchParams(location.search).get(`view`) && Zo(1, !0));
    let rq = new URLSearchParams(location.search).get(`render`);
    P.phase === `ready` && P.doc && rq && setTimeout(() => renderForFeed(rq), 600);
  }
}
async function to(e, t) {
  let n = Math.max(1, e.n || (e.media || []).length);
  ((P.doc = Vn(t, t === `carousel` ? n : 1, 1)),
    (P.size = Math.max(4, Math.round(P.doc.W / 400))),
    Hn(`paint 1`),
    (P.tool = `move`),
    (P.phase = `ready`),
    ro(),
    e.caption && (P.doc.captions = { 1: e.caption }),
    q(`bringing in the pictures of the post…`));
  for (let t = 0; t < n; t++) {
    let r = (e.media || [])[t],
      i = null;
    try {
      if (r && r.path && r.kind !== `video`) {
        let e = await k.storage.from(`xnihil-media`).download(r.path);
        e.data && (i = e.data);
      }
      (!i && e.thumbs && e.thumbs[t] && (i = await (await fetch(e.thumbs[t])).blob()),
        i && (window.fsLoad && window.fsLoad.set && window.fsLoad.set((t + 1) / n), await cs(i, t + 1)));
    } catch (e) {
      console.error(`seed`, t, e);
    }
  }
  ((P.active = ``),
    z(),
    W(),
    X(),
    await Za({ seed: null }),
    q((e.media || []).some((e) => e.kind === `video`) ? `the post is here; videos come in as their still frame` : `the post is here, one picture per page`));
}
function no(e, t) {
  (P.meta && P.meta.format !== e && Za({ format: e }),
    (P.doc = Vn(e)),
    (P.size = Math.max(4, Math.round(P.doc.W / 400))),
    Hn(`paint 1`),
    P.doc.layout && (P.tool = `move`),
    (P.phase = `ready`),
    ro(),
    t && ja({ doc: t.doc, layers: t.layers }),
    z());
}
function q(e) {
  let t = A(`.toast`);
  (t || ((t = document.createElement(`div`)), (t.className = `toast`), document.body.appendChild(t)),
    (t.textContent = e),
    (t.hidden = !1),
    clearTimeout(q.t),
    (q.t = setTimeout(() => (t.hidden = !0), 2600)));
}
function ro() {
  let e = A(`#app`);
  if (P.phase === `loading`) {
    e.innerHTML = ao() + `<div class="msg">loading…</div>`;
    return;
  }
  if (P.phase === `error`) {
    e.innerHTML = ao() + `<div class="msg">` + j(P.err) + ` &nbsp;<a href="/#tools">back to tools</a></div>`;
    return;
  }
  if (P.phase === `new`) {
    let t = P.lib.filter((e) => e.kind === `template`),
      n = (e) => {
        let t = Dn[e],
          n = t.kind === `print`,
          r = t.kind ? t.tile[0] * (n ? 2 : 1) : t.tile[0] * t.cols,
          i = t.kind ? t.tile[1] : t.tile[1] * t.rows,
          a = 70 / Math.max(r, i),
          o = n
            ? `<span class="spread"><span class="shape" style="width:` +
              Math.round(t.tile[0] * a) +
              `px;height:` +
              Math.round(i * a) +
              `px"></span><span class="shape" style="width:` +
              Math.round(t.tile[0] * a) +
              `px;height:` +
              Math.round(i * a) +
              `px"></span></span>`
            : `<span class="shape" style="width:` + Math.round(r * a) + `px;height:` + Math.round(i * a) + `px"></span>`,
          s =
            t.kind === `print`
              ? t.mm[0] + ` × ` + t.mm[1] + ` mm, facing pages`
              : t.kind === `slides`
                ? t.tile[0] + `×` + t.tile[1] + `, one under the other`
                : r + `×` + i + (t.cols * t.rows > 1 ? `, ` + t.cols + `×` + t.rows : ``);
        return `<button data-fmt="` + e + `">` + o + t.label + `<br><span class="hint">` + s + `</span></button>`;
      },
      r = (e) =>
        Object.keys(Dn)
          .filter((t) => (Dn[t].kind || ``) === e)
          .map(n)
          .join(``),
      i =
        `<div class="formats">` +
        [
          [`story`, `reel / story 9:16`, 1080, 1920],
          [`post45`, `video 4:5`, 1080, 1350],
          [`square`, `video 1:1`, 1080, 1080],
          [`wide`, `video 16:9`, 1920, 1080],
        ]
          .map((e) => {
            let t = 70 / Math.max(e[2], e[3]);
            return (
              `<button data-vfmt="` +
              e[0] +
              `"><span class="shape" style="width:` +
              Math.round(e[2] * t) +
              `px;height:` +
              Math.round(e[3] * t) +
              `px"></span>` +
              e[1] +
              `<br><span class="hint">` +
              e[2] +
              `×` +
              e[3] +
              `</span></button>`
            );
          })
          .join(``) +
        `</div>`;
    ((e.innerHTML =
      P.meta && P.meta.mode === `video`
        ? ao() + `<div class="modal" style="top:var(--hb)"><div class="box"><h2>new x-n cut video: choose a format</h2>` + i + `</div></div>`
        : ao() +
          `<div class="modal" style="top:var(--hb)"><div class="box"><h2>new piece: choose a format</h2><h3 class="fgh">social</h3><div class="formats">` +
          r(``) +
          `</div><h3 class="fgh">print</h3><div class="formats">` +
          r(`print`) +
          `</div><h3 class="fgh">slides, x–屏</h3><div class="formats">` +
          r(`slides`) +
          `</div><p class="hint" style="margin-top:14px">videos have their own tool, x-n cut, in tools.</p>` +
          (t.length
            ? `<h2 style="margin-top:16px">or start from a template</h2><div class="grid">` +
              t
                .map((e) => `<div class="it" data-tpl="` + e.id + `">` + (e.thumb ? `<img src="` + e.thumb + `" alt="">` : ``) + `<span>` + j(e.name) + `</span></div>`)
                .join(``) +
              `</div>`
            : ``) +
          `</div></div>`),
      e.querySelectorAll(`[data-fmt]`).forEach((e) => (e.onclick = () => no(e.dataset.fmt))),
      e.querySelectorAll(`[data-vfmt]`).forEach(
        (e) =>
          (e.onclick = async () => {
            (Za({ mode: `video`, format: e.dataset.vfmt }), (await a(() => import(`./video.js`), [])).startVideo(P.ctxV(), null, e.dataset.vfmt));
          }),
      ),
      e.querySelectorAll(`[data-tpl]`).forEach(
        (e) =>
          (e.onclick = () => {
            let t = P.lib.find((t) => t.id === e.dataset.tpl);
            no(t.doc.format || `post45`, t);
          }),
      ),
      oo());
    return;
  }
  ((e.innerHTML =
    ao() +
    `<div class="tools" id="tools"></div><div class="strip" id="strip"></div><div class="stage" id="stage"><div class="wrap" id="wrap"><canvas id="cv"></canvas><canvas id="ov" class="ov"></canvas></div></div><div class="panel" id="panel"></div><div id="modal"></div><input type="file" id="f-img" accept="image/*,.heic,.heif" hidden><input type="file" id="f-trace" accept="image/*" hidden><input type="file" id="f-proj" accept=".xnihil,application/json" hidden><input type="file" id="f-font" accept=".woff2,.woff,.ttf,.otf" hidden>`),
    (P.pins ||= sn({
      sb: k,
      key: `xn:` + Tn,
      view: `tools`,
      label: () => (P.meta && P.meta.name) || `piece`,
      onMode: () => J(),
      me: () => P.me || P.email.split(`@`)[0],
      area: () => A(`#stage`),
      toScreen: (e) => {
        let t = A(`#cv`);
        if (!t || e.rx == null) return null;
        if (kr()) {
          let n = t.getBoundingClientRect(),
            r = Ar(),
            i = e.rx * P.doc.W,
            a = e.ry * P.doc.H;
          return i < r.x || i > r.x + r.w || a < r.y || a > r.y + r.h ? null : { x: n.left + ((i - r.x) / r.w) * n.width, y: n.top + ((a - r.y) / r.h) * n.height };
        }
        let n = t.getBoundingClientRect();
        return { x: n.left + e.rx * n.width, y: n.top + e.ry * n.height };
      },
      fromScreen: (e, t) => {
        let n = A(`#cv`);
        if (!n) return null;
        let r = n.getBoundingClientRect();
        if (kr() && e >= r.left && e <= r.right && t >= r.top && t <= r.bottom) {
          let n = Ar();
          return { rx: (n.x + ((e - r.left) / r.width) * n.w) / P.doc.W, ry: (n.y + ((t - r.top) / r.height) * n.h) / P.doc.H };
        }
        return e < r.left || e > r.right || t < r.top || t > r.bottom ? null : { rx: (e - r.left) / r.width, ry: (t - r.top) / r.height };
      },
    })),
    (F = A(`#stage`)),
    (kn = A(`#wrap`)),
    (An = A(`#cv`)),
    (Mn = A(`#ov`)),
    (jn = An.getContext(`2d`, { willReadFrequently: !0 })),
    (I = Mn.getContext(`2d`)),
    An.addEventListener(`contextrestored`, () => jr()),
    Mn.addEventListener(`contextrestored`, () => Nr()),
    An.addEventListener(`pointerdown`, Ki),
    window.addEventListener(`pointermove`, qi),
    window.addEventListener(`pointerup`, Yi),
    An.addEventListener(`contextmenu`, (e) => {
      (e.preventDefault(), Us(e));
    }),
    F.addEventListener(`dragover`, (e) => e.preventDefault()),
    F.addEventListener(
      `wheel`,
      (e) => {
        (e.ctrlKey || e.metaKey) && !P.modal && (e.preventDefault(), Fr(P.zoom * Math.exp(-e.deltaY * 0.0025), e.clientX, e.clientY));
      },
      { passive: !1 },
    ));
  let t = null;
  (F.addEventListener(
    `pointerdown`,
    (e) => {
      (P.panKey || e.button === 1) &&
        (e.preventDefault(),
        e.stopPropagation(),
        (t = { x: e.clientX, y: e.clientY, sl: F.scrollLeft, st: F.scrollTop }),
        F.classList.add(`panning`),
        F.setPointerCapture(e.pointerId));
    },
    !0,
  ),
    F.addEventListener(`pointermove`, (e) => {
      t && ((F.scrollLeft = t.sl - (e.clientX - t.x)), (F.scrollTop = t.st - (e.clientY - t.y)));
    }),
    F.addEventListener(`pointerup`, () => {
      t && ((t = null), F.classList.remove(`panning`));
    }));
  let n = null;
  (F.addEventListener(
    `touchstart`,
    (e) => {
      if (e.touches.length === 2) {
        let [t, r] = e.touches;
        n = { d: Math.hypot(t.clientX - r.clientX, t.clientY - r.clientY), z: P.zoom };
      }
    },
    { passive: !0 },
  ),
    F.addEventListener(
      `touchmove`,
      (e) => {
        if (!n || e.touches.length !== 2) return;
        e.preventDefault();
        let [t, r] = e.touches,
          i = Math.hypot(t.clientX - r.clientX, t.clientY - r.clientY);
        Fr((n.z * i) / n.d, (t.clientX + r.clientX) / 2, (t.clientY + r.clientY) / 2);
      },
      { passive: !1 },
    ),
    F.addEventListener(`touchend`, (e) => {
      e.touches.length < 2 && (n = null);
    }),
    An.addEventListener(`dblclick`, (e) => {
      if (P.crop) {
        Gi();
        return;
      }
      let t = Wr(Br(e));
      t && t.type === `image` && t.placeholder
        ? Ds(t)
        : t && t.type === `image` && P.tool === `move`
          ? Ui(t)
          : t && t.type === `text` && ((P.active = t.id), (P.multi = []), (P.tool = `move`), so(), X(), W(), ui(t, !1));
    }),
    F.addEventListener(`drop`, async (e) => {
      e.preventDefault();
      let t = e.dataTransfer.files && e.dataTransfer.files[0];
      if (!t) {
        let n = e.dataTransfer.getData(`text/html`),
          r = (e.dataTransfer.getData(`text/uri-list`) || ``)
            .split(
              `
`,
            )
            .find((e) => /^https?:/.test(e.trim())),
          i = (n && (n.match(/<img[^>]+src="([^"]+)"/i) || [])[1]) || r || ``;
        if (((i = i.replace(/&amp;/g, `&`).trim()), !i)) return;
        try {
          if ((q(`fetching the picture…`), (t = i.startsWith(`data:`) ? await (await fetch(i)).blob() : await na(i)), !/^image\//.test(t.type)))
            throw Error(`that is not a picture`);
          t = new File([t], `from the web`, { type: t.type });
        } catch (e) {
          q((e.message || `could not fetch it`) + `. save the picture and drop the file instead`);
          return;
        }
      }
      let n = Wr(Br(e));
      if (n && n.type === `image` && n.placeholder && /^image\//.test(t.type)) {
        Es(n, t);
        return;
      }
      let r = Br(e),
        i = [...B()].reverse().find((e) => e.type === `box` && e.visible && !e.ground && !e.wash && r.x >= e.x && r.x <= e.x + e.w && r.y >= e.y && r.y <= e.y + e.h);
      i && /^image\//.test(t.type) && !e.altKey ? ni(i, t) : Z() > 1 && /^image\//.test(t.type) && !e.altKey ? cs(t, vo(Br(e))) : io(t, Br(e));
    }),
    (A(`#f-img`).onchange = (e) => {
      let t = e.target.files[0];
      ((e.target.value = ``), t && io(t));
    }),
    (A(`#f-trace`).onchange = (e) => {
      let t = e.target.files[0];
      ((e.target.value = ``), t && aa(t));
    }),
    (A(`#f-proj`).onchange = async (e) => {
      let t = e.target.files[0];
      ((e.target.value = ``), t && io(t));
    }),
    (A(`#f-font`).onchange = (e) => {
      let t = e.target.files[0];
      ((e.target.value = ``), $i(t));
    }),
    oo(),
    so(),
    X(),
    Pr(),
    requestAnimationFrame(() => {
      Lr();
    }));
}
async function io(e, t) {
  if (/\.(xnihil|json)$/i.test(e.name) || /json/.test(e.type))
    try {
      let t = JSON.parse(await e.text());
      if (t.type !== `x-nihil`) throw Error(`not an x-nihil file`);
      (await ja(t, !0), q(`piece loaded`));
    } catch (e) {
      q(e.message);
    }
  else /^image\//.test(e.type) && (await ea(e, e.name.replace(/\.[^.]+$/, ``), t));
}
/* ---------------- a page copied to another piece ---------------- */
// the page goes on the system clipboard as text: its items with their positions, the pictures they use as data urls,
// the drawing on it as one picture, its caption. it is pasted after a page of any piece, in this tab or another
function pageItemsOf(n) {
  let r = Q(n);
  return B().filter((e) => {
    if (e.type === `paint` || e.x == null) return !1;
    let t = U(e), x = t.x + t.w / 2, y = t.y + t.h / 2;
    return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
  });
}
async function copyPage(n) {
  let d = P.doc, r = Q(n), its = pageItemsOf(n), layers = {};
  its.forEach((e) => {
    if (e.layer && !layers[e.layer]) { let l = P.L.get(e.layer); if (l) layers[e.layer] = l.src ? { dataURL: l.src, kind: `gif` } : { dataURL: l.canvas.toDataURL(`image/png`), kind: `png` }; }
  });
  // the drawing: every paint layer cropped to the page, in order, kept only if something is on it
  let paint = null, pc = L(r.w, r.h), pg = pc.getContext(`2d`);
  B().filter((e) => e.type === `paint` && e.visible !== !1).forEach((e) => { let l = P.L.get(e.layer); if (!l) return; pg.globalAlpha = e.opacity == null ? 1 : e.opacity; pg.drawImage(l.canvas, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h); });
  let px = pg.getImageData(0, 0, r.w, r.h).data;
  for (let i = 3; i < px.length; i += 4) if (px[i]) { paint = pc.toDataURL(`image/png`); break; }
  let payload = { xnihilPage: 1, rect: r, items: its.map((e) => ({ ...e })), layers, paint, caption: (d.captions && d.captions[n]) || `` };
  try { await navigator.clipboard.writeText(JSON.stringify(payload)); q(`page ` + n + ` copied: paste it after a page of any piece`); } catch (e) { q(`could not copy the page: ` + ((e && e.message) || e)); }
}
function isPageClip(t) { return typeof t === `string` && t.startsWith(`{"xnihilPage":1`); }
async function pastePageAfter(n, payload) {
  let d = P.doc, before = Z();
  if (d.layout) Uo(n); else if (d.rows === 1 && [`post45`, `square`, `carousel`].includes(d.format)) go(n); else { q(`this format has one page: the page cannot be pasted here`); return; }
  if (Z() === before) return;
  let t = n + 1, r = Q(t), dx = r.x - payload.rect.x, dy = r.y - payload.rect.y, idmap = {};
  for (let [id, L0] of Object.entries(payload.layers || {})) { let nid = M(`L`); let l = await Bn(nid, L0.dataURL, L0.kind === `gif` ? `gif` : `png`); if (L0.kind === `gif`) l.src = L0.dataURL; R(nid); idmap[id] = nid; }
  if (payload.paint) { let nid = M(`L`); await Bn(nid, payload.paint, `png`); R(nid); B().push({ id: M(`i`), type: `image`, name: `drawing`, layer: nid, x: r.x, y: r.y, w: r.w, h: r.h, opacity: 1, visible: !0 }); }
  (payload.items || []).forEach((e) => { let it = { ...e, id: M(`i`) }; if (it.layer) it.layer = idmap[it.layer] || it.layer; if (it.x != null) { it.x += dx; it.y += dy; } if (it.font) K(it.font).then(W); B().push(it); });
  if (payload.caption) { d.captions = d.captions || {}; d.captions[t] = payload.caption; }
  (P.curPost = t), (P.active = ``), W(), X(), J(), z(), q(`page pasted after page ` + n);
}
async function pastePageFromClipboard(n) {
  let t = ``;
  try { t = await navigator.clipboard.readText(); } catch (e) { q(`the clipboard could not be read: copy the page again, then cmd v`); return; }
  if (!isPageClip(t)) { q(`no page on the clipboard: right click a page and copy page first`); return; }
  try { await pastePageAfter(n, JSON.parse(t)); } catch (e) { q(`the page could not be pasted: ` + ((e && e.message) || e)); }
}
document.addEventListener(`paste`, async (e) => {
  if (P.phase !== `ready` || /input|textarea/i.test((e.target && e.target.tagName) || ``)) return;
  let t = e.clipboardData;
  if (!t) return;
  let n =
    [...(t.files || [])].find((e) => /^image\//.test(e.type)) ||
    [...(t.items || [])]
      .filter((e) => e.kind === `file` && /^image\//.test(e.type))
      .map((e) => e.getAsFile())
      .find(Boolean);
  if (n) {
    (e.preventDefault(), ea(n, `pasted`));
    return;
  }
  let r = t.getData(`text/html`),
    i = r && (r.match(/<img[^>]+src="([^"]+)"/i) || [])[1];
  if (i && /^https?:|^data:/.test(i)) {
    e.preventDefault();
    try {
      await ea(i.startsWith(`data:`) ? await (await fetch(i)).blob() : await na(i).catch(async () => (await fetch(i, { mode: `cors` })).blob()), `pasted`);
    } catch {
      q(`the picture could not be pasted: save it and import it`);
    }
    return;
  }
  let a = t.getData(`text/plain`);
  if (isPageClip(a)) {
    e.preventDefault();
    try { await pastePageAfter(Z() > 1 ? N(P.curPost || 1, 1, Z()) : 1, JSON.parse(a)); } catch (t) { q(`the page could not be pasted: ` + ((t && t.message) || t)); }
    return;
  }
  if (a && a.trim()) {
    e.preventDefault();
    let t = P.doc;
    H();
    let n = {
      id: M(`i`),
      type: `text`,
      name: `text`,
      x: Math.round(t.tileW * 0.08),
      y: Math.round(t.tileH * 0.08),
      w: a.length > 40 ? Math.round(t.tileW * 0.84) : 0,
      text: a.replace(
        /\r\n?/g,
        `
`,
      ),
      font: `Times New Roman`,
      size: Math.round(t.tileW / (a.length > 120 ? 28 : a.length > 40 ? 18 : 10)),
      weight: 400,
      italic: !1,
      color: P.fg,
      align: `left`,
      lh: 1.2,
      letter: 0,
      upper: !1,
      opacity: 1,
      visible: !0,
      fx: {},
    };
    (B().push(n), (P.active = n.id), (P.tool = `move`), K(n.font).then(W), z(), so(), X(), W(), q(`text pasted`));
  }
});
function ao() {
  let e = P.doc,
    t = document.documentElement.getAttribute(`data-theme`) || `light`,
    n =
      `<div class="bar"><a href="/#tools">&larr; tools</a>` +
      (function () {
        let e =
            P.meta && P.meta.mode === `video` ? `xncut` : (P.doc && P.doc.layout === `slides`) || (P.meta && /^slides/.test(P.meta.format || ``)) ? `xdeck` : `xnihil`,
          t = { xncut: `x-n cut`, xdeck: `x–屏`, xnihil: `x-nihil` }[e];
        return (
          `<span class="t" data-about="` +
          e +
          `" role="button" tabindex="0" title="about ` +
          t +
          `">` +
          t +
          `</span><button type="button" class="newf" data-new="` +
          e +
          `" title="a new ` +
          t +
          ` file">new</button>`
        );
      })() +
      (P.meta
        ? `<input id="b-name" class="nm" value="` +
          j(P.meta.name || ``) +
          `" title="name of the piece (also the name of exported files)" aria-label="name"><input id="b-folder" class="fo" list="b-folders" value="` +
          j(P.meta.folder || ``) +
          `" placeholder="folder" title="folder in tools" aria-label="folder"><datalist id="b-folders">` +
          (P.folders || []).map((e) => `<option value="` + j(e) + `">`).join(``) +
          `</datalist>`
        : ``);
  if (P.phase === `ready` && e) {
    let t = (t, n) =>
      `<optgroup label="` +
      t +
      `">` +
      n.map((t) => `<option value="` + t + `"` + (t === e.format ? ` selected` : ``) + `>` + Dn[t].label + `</option>`).join(``) +
      `</optgroup>`;
    ((n +=
      `<select id="b-fmt" title="format">` +
      t(
        `social`,
        Object.keys(Dn).filter((e) => !Dn[e].kind),
      ) +
      t(
        `print`,
        Object.keys(Dn).filter((e) => Dn[e].kind === `print`),
      ) +
      t(
        `slides`,
        Object.keys(Dn).filter((e) => Dn[e].kind === `slides`),
      ) +
      `</select>`),
      (e.format === `carousel` || e.format === `grid`) &&
        (n +=
          `<label>cols <input id="b-cols" type="number" min="1" max="10" value="` +
          e.cols +
          `" style="width:44px"></label>` +
          (e.format === `grid` ? `<label>rows <input id="b-rows" type="number" min="1" max="10" value="` + e.rows + `" style="width:44px"></label>` : ``)),
      (n +=
        `<button id="b-snap" aria-pressed="` +
        !P.snapOff +
        `" title="snap to the edges and centres of the pages and of the other items while you drag (hold cmd or ctrl to move freely; alt-drag makes a copy)">` +
        (P.snapOff ? `snap: off` : `snap: on`) +
        `</button>`),
      e.layout === `slides` &&
        (n +=
          `<button id="b-full" title="work with the whole screen (shift f); esc to leave">` +
          (document.fullscreenElement ? `leave full screen` : `full screen`) +
          `</button><button id="b-present" title="see the slides full screen, one at a time (p); arrows to go on, esc to leave">preview</button><button id="b-share" title="a public link to the slides, read only">` +
          (P.meta && P.meta.share && P.meta.share.on ? `shared: copy link` : `share`) +
          `</button>` +
          (P.allSlides ? `<button id="b-one" title="back to one slide at a time">one slide</button>` : ``)),
      !e.layout &&
        e.cols * e.rows > 1 &&
        (n +=
          `<button id="b-onepost" aria-pressed="` +
          !!P.onePost +
          `" title="see and work on one post at a time, the others in the strip below (arrows or page up and down to move)">` +
          (P.onePost ? `one post` : `all posts`) +
          `</button>`),
      !e.layout &&
        e.cols * e.rows > 1 &&
        (n +=
          `<button id="b-split" aria-pressed="` +
          !!P.gapsOn +
          `" title="a gap between the pages while you work; it never goes into the export">` +
          (P.gapsOn ? `gaps: on` : `gaps: off`) +
          `</button>`),
      (n +=
        `<button id="b-undo" title="undo (ctrl+z)">undo</button><button id="b-redo" title="redo">redo</button><button id="b-zo" title="zoom out (-)">−</button><span>` +
        Math.round(P.zoom * 100) +
        `%</span><button id="b-zi" title="zoom in (+)">+</button><button id="b-fit" title="see everything (0)">fit</button>` +
        (Z() > 1
          ? `<span class="pgnav"><button id="b-pp" title="previous page">‹</button><button id="b-pg" title="zoom to this page">page ` +
            N(P.curPost || 1, 1, Z()) +
            `/` +
            Z() +
            `</button><button id="b-pn" title="next page">›</button></span>`
          : ``) +
        `<span class="sp"></span><a href="/bestand/?add=` +
        encodeURIComponent(Tn) +
        `" target="fs-bestand" title="put this piece in bestand, the feed planner (always in the same bestand tab)">to bestand</a><button id="b-cap" aria-pressed="` +
        !!P.capOpen +
        `">caption</button><button id="b-cmt" aria-pressed="` +
        !!(P.pins && P.pins.isOn()) +
        `" title="pin a comment on the piece">comment</button><button id="b-import">import</button><button id="b-find">find images</button><button id="b-gly">emoji & glyphs</button><button id="b-lib">library</button><button id="b-tpl">templates</button><button id="b-emb">emboss</button><select id="b-export"><option value="">export…</option>` +
        (Z() > 1
          ? `<option value="here-png">png, only ` +
            (e.layout ? `page ` : `post `) +
            Rr() +
            `</option><option value="here-jpg">jpg, only ` +
            (e.layout ? `page ` : `post `) +
            Rr() +
            `</option>`
          : ``) +
        (e.layout
          ? `<option value="pdf">pdf (` +
            (e.layout === `print` ? `print, 300 dpi` : `one slide per page`) +
            `)</option>` +
            (e.layout === `slides` ? `<option value="html">html (slides in one file)</option>` : ``)
          : ``) +
        `<option value="png">png` +
        (Z() > 1 ? ` (one file per page, zip)` : ``) +
        `</option><option value="jpg">jpg` +
        (e.cols * e.rows > 1 ? ` (one file per page, zip)` : ``) +
        `</option>` +
        (!e.layout && Z() > 1
          ? `<option value="png-long">png, the whole ` +
            (e.format === `grid` ? `grid` : `carousel`) +
            ` as one long image</option><option value="jpg-long">jpg, the whole ` +
            (e.format === `grid` ? `grid` : `carousel`) +
            ` as one long image</option>`
          : ``) +
        `<option value="gif">gif (animated)</option><option value="mp4">video .mp4 (animated)</option><option value="mov">video .mov (animated)</option><option value="xnihil">.xnihil file</option><optgroup label="to dropbox, export folder"><option value="dbx-jpg">jpg` +
        (!e.layout && Z() > 1 ? `, one file per post` : ``) +
        `</option><option value="dbx-png">png` +
        (!e.layout && Z() > 1 ? `, one file per post` : ``) +
        `</option><option value="dbx-mp4">video .mp4</option></optgroup></select>`));
  } else n += `<span class="sp"></span>`;
  return ((n += `<span class="st">` + j(P.status) + `</span><button id="b-theme">` + (t === `light` ? `dark` : t === `dark` ? `blue` : `light`) + `</button></div>`), n);
}
function J() {
  let e = A(`.bar`);
  if (!e) return;
  let t = document.activeElement;
  if (t && e.contains(t) && t.tagName === `INPUT` && /^(text|search|number|)$/.test(t.type || ``)) {
    let t = A(`.st`, e);
    t && (t.textContent = P.status || ``);
    return;
  }
  let n = document.createElement(`div`);
  ((n.innerHTML = ao()), e.replaceWith(n.firstChild), oo());
}
function oo() {
  let e = (e, t, n) => {
    let r = A(`#` + e);
    r && r.addEventListener(t, n);
  };
  (e(`b-theme`, `click`, () => {
    let e = [`light`, `dark`, `blue`],
      t = document.documentElement.getAttribute(`data-theme`) || `light`,
      n = e[(e.indexOf(t) + 1) % 3];
    document.documentElement.setAttribute(`data-theme`, n);
    try {
      localStorage.setItem(`fs.theme`, n);
    } catch {}
    J();
  }),
    e(`b-name`, `change`, (e) => Za({ name: e.target.value.trim() || `untitled` })),
    e(`b-folder`, `change`, (e) => Za({ folder: e.target.value.trim() })),
    P.phase === `ready` &&
      (e(`b-fmt`, `change`, (e) => {
        let t = e.target.value,
          n = Dn[t];
        (qo(t) || (Wn(n.cols, n.rows, t), (P.doc.split = n.cols * n.rows > 1)), J(), Lr(), Za({ format: P.doc.format }));
      }),
      e(`b-cols`, `change`, (e) => {
        (Wn(+e.target.value || 1, P.doc.rows), J(), Lr());
      }),
      e(`b-rows`, `change`, (e) => {
        (Wn(P.doc.cols, +e.target.value || 1), J(), Lr());
      }),
      e(`b-snap`, `click`, () => {
        P.snapOff = !P.snapOff;
        try {
          localStorage.setItem(`xn.snapOff`, P.snapOff ? `1` : ``);
        } catch {}
        J();
      }),
      e(`b-present`, `click`, () => Zo(P.curPost || 1)),
      e(`b-full`, `click`, Qo),
      e(`b-share`, `click`, () => (P.meta && P.meta.share && P.meta.share.on ? $o(es(P.meta.share.token), !0) : ts().then(J))),
      e(`b-onepost`, `click`, () => {
        P.onePost = !P.onePost;
        try {
          localStorage.setItem(`xn.onePost`, P.onePost ? `1` : `0`);
        } catch {}
        ((yo.thumbs = {}), (P.zoomedSlide = !1), (P.curPost = N(Rr(), 1, Z())), Pr(), Lr(), J(), X());
      }),
      e(`b-one`, `click`, () => {
        ((P.allSlides = !1), (P.zoomedSlide = !1), Pr(), Lr(), J());
      }),
      e(`b-split`, `click`, () => {
        P.gapsOn = !P.gapsOn;
        try {
          localStorage.setItem(`xn.gaps`, P.gapsOn ? `1` : ``);
        } catch {}
        (J(), W());
      }),
      e(`b-undo`, `click`, Zn),
      e(`b-redo`, `click`, Qn),
      e(`b-zi`, `click`, () => Fr(P.zoom * 1.25)),
      e(`b-zo`, `click`, () => Fr(P.zoom / 1.25)),
      e(`b-pg`, `click`, () => Ir(P.curPost || 1)),
      e(`b-pp`, `click`, () => Ir((P.curPost || 1) - 1)),
      e(`b-pn`, `click`, () => Ir((P.curPost || 1) + 1)),
      e(`b-fit`, `click`, Lr),
      e(`b-import`, `click`, () => A(`#f-img`).click()),
      e(`b-cap`, `click`, () => {
        ((P.capOpen = !P.capOpen), fs(), J());
      }),
      e(`b-cmt`, `click`, () => {
        P.pins && P.pins.toggle();
      }),
      e(`b-gly`, `click`, () => {
        ((P.modal = `glyphs`), $());
      }),
      e(`b-find`, `click`, () => {
        ((P.modal = `find`),
          $(),
          setTimeout(() => {
            let e = A(`#m-q`);
            e && e.focus();
          }, 30));
      }),
      e(`b-lib`, `click`, () => {
        ((P.modal = `library`), $());
      }),
      e(`b-tpl`, `click`, () => {
        ((P.modal = `templates`), $());
      }),
      e(`b-emb`, `click`, () => Ls(`all`)),
      e(`b-export`, `change`, (e) => {
        let t = e.target.value;
        ((e.target.value = ``), t === `html` ? is() : t.startsWith(`dbx-`) ? La(t.slice(4)) : t.startsWith(`here-`) ? mo(Rr(), t.slice(5)) : t && Va(t));
      })));
}
function so() {
  let e = A(`#tools`);
  e &&
    ((e.innerHTML =
      On.map(
        ([e, t, n]) =>
          `<button data-tool="` +
          e +
          `" aria-pressed="` +
          (P.tool === e) +
          `" title="` +
          t +
          ` (` +
          n +
          `)" aria-label="` +
          t +
          `">` +
          Dt[e] +
          `<span>` +
          t +
          `</span></button>`,
      ).join(``) +
      `<div class="sw"><input type="color" class="fg" id="c-fg" value="` +
      P.fg +
      `" title="colour (left click)"><input type="color" class="bgc" id="c-bg" value="` +
      P.bg +
      `" title="second colour (right click)"></div><button id="t-swap" title="swap colours (X)" aria-label="swap colours">` +
      Dt.swap +
      `<span>swap</span></button>`),
    e.querySelectorAll(`[data-tool]`).forEach(
      (e) =>
        (e.onclick = () => {
          ((P.tool = e.dataset.tool), P.tool !== `select` && (P.sel = P.sel), so(), X(), W());
        }),
    ),
    (A(`#c-fg`).oninput = (e) => {
      ((P.fg = e.target.value), X());
    }),
    (A(`#c-bg`).oninput = (e) => {
      P.bg = e.target.value;
    }),
    (A(`#t-swap`).onclick = () => {
      (([P.fg, P.bg] = [P.bg, P.fg]), so());
    }));
}
function Y(e, t, n, r, i, a = 1) {
  return (
    `<div class="row"><label for="` +
    e +
    `">` +
    t +
    `</label><input type="range" id="` +
    e +
    `" min="` +
    r +
    `" max="` +
    i +
    `" step="` +
    a +
    `" value="` +
    n +
    `"><input type="number" data-mirror="` +
    e +
    `" min="` +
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
function co(e, t, n, r) {
  return (
    `<div class="row"><label for="` +
    e +
    `">` +
    t +
    `</label><select id="` +
    e +
    `">` +
    r.map((e) => `<option value="` + j(e[0]) + `"` + (String(e[0]) === String(n) ? ` selected` : ``) + `>` + j(e[1]) + `</option>`).join(``) +
    `</select></div>`
  );
}
function lo(e, t, n, r, i, a, o) {
  return (
    `<div class="row fxr"><label for="` +
    e +
    `">` +
    t +
    `</label><input type="range" id="` +
    e +
    `" min="` +
    r +
    `" max="` +
    i +
    `" value="` +
    n +
    `"><input type="number" data-mirror="` +
    e +
    `" min="` +
    r +
    `" max="` +
    i +
    `" value="` +
    n +
    `">` +
    (a ? `<input type="color" id="` + a + `" value="` + (o && o[0] === `#` ? o.slice(0, 7) : `#000000`) + `" title="` + t + ` colour">` : ``) +
    `</div>`
  );
}
function uo(e, t, n) {
  return (
    `<div class="row"><label for="` + e + `">` + t + `</label><input type="color" id="` + e + `" value="` + (n && n[0] === `#` ? n.slice(0, 7) : `#000000`) + `"></div>`
  );
}
function X() {
  let e = A(`#panel`);
  if (!e || !P.doc) return;
  let t = P.doc,
    n = V(P.active),
    r = P.tool,
    i =
      `<div class="sheet-h"><span>` +
      j(P.tool) +
      ` · layers · palette</span><button type="button" id="sheet-t">` +
      (document.body.classList.contains(`sheet-min`) ? `show` : `hide`) +
      `</button></div>`,
    a = Vr();
  if (
    (a.length > 1 &&
      (i +=
        `<div class="sec"><h3>` +
        a.length +
        ` selected</h3>` +
        Js() +
        `<div class="row"><label>align</label>` +
        nr
          .map(
            (e) =>
              `<button class="btn small" data-malign="` +
              e[0] +
              `" title="` +
              e[2].replace(`the edge`, `the edge of the group`).replace(`centred`, `centred in the group`) +
              `">` +
              e[1] +
              `</button>`,
          )
          .join(``) +
        `</div><div class="row"><button class="btn small" id="m-dup">duplicate</button><button class="btn small" id="m-del">delete</button><button class="btn small" id="m-none">deselect</button></div></div>`),
    (i += `<div class="sec"><h3>` + j(r) + `</h3>`),
    // the colour the tool draws with, and the second one, right under the tool's name; the palette of the piece beside them
    [`pencil`, `spray`, `line`, `rect`, `ellipse`, `fill`, `text`, `box`].includes(r) &&
      (i +=
        `<div class="row"><label>colour</label><input type="color" id="o-fg" value="` + P.fg + `" title="colour"><input type="color" id="o-bg" value="` + P.bg + `" title="second colour (right click, or the inside of outline + fill)"><button class="btn small" id="o-swap" title="swap the two colours (X)">swap</button></div>` +
        (P.doc.palette && P.doc.palette.length
          ? `<div class="row"><label></label><span class="pal">` + P.doc.palette.map((e, t) => `<button data-pi="` + t + `" style="background:` + e + `" title="` + e + ` (click: colour, right click: second colour)"></button>`).join(``) + `</span></div>`
          : ``)),
    [`pencil`, `eraser`, `spray`, `line`, `rect`, `ellipse`].includes(r) && (i += Y(`o-size`, `size`, P.size, 1, 200)),
    [`rect`, `ellipse`].includes(r) &&
      (i +=
        `<div class="row"><label>fill</label>` +
        [
          [`outline`, `outline`],
          [`fill`, `filled`],
          [`both`, `outline + fill`],
        ]
          .map(
            (e) =>
              `<button class="btn small" data-fillmode="` +
              e[0] +
              `" aria-pressed="` +
              (P.fillMode === e[0]) +
              `" title="` +
              (e[0] === `outline` ? `the colour as a line` : e[0] === `fill` ? `the colour as a solid shape` : `outline in the colour, inside in the second colour`) +
              `">` +
              e[1] +
              `</button>`,
          )
          .join(``) +
        `</div>`),
    [`pencil`, `line`, `rect`, `ellipse`].includes(r) && (i += Y(`o-shake`, `shaky hand`, P.shake || 0, 0, 10)),
    r === `spray` &&
      (i += co(`o-spray`, `dots`, P.sprayStyle || `soft`, [
        [`soft`, `denser in the middle`],
        [`paint`, `old paint airbrush, 1 px`],
        [`paint2`, `old paint airbrush, 2 px`],
      ])),
    r === `fill` && (i += Y(`o-tol`, `tolerance`, P.tol, 0, 255)),
    r === `box` && (i += co(`o-shape`, `shape`, P.boxShape, cn) + ``),
    r === `move` && (i += ``),
    r === `select` &&
      (i += P.sel
        ? `<div class="row"><button class="btn" id="s-dither">dither area</button><button class="btn" id="s-sticker">make sticker</button><button class="btn" id="s-cut">cut to image</button><button class="btn" id="s-clear">clear</button><button class="btn" id="s-none">deselect</button></div>`
        : ``),
    r === `text` && (i += ``),
    r === `pick` && (i += ``),
    [`pencil`, `eraser`, `spray`, `fill`, `line`, `rect`, `ellipse`].includes(r) &&
      (i +=
        `<p class="hint">draws on: ` + j(n && (n.type === `paint` || (n.type === `image` && r !== `pencil` && r !== `spray`)) ? n.name : `the top paint layer`) + `</p>`),
    (i += `</div>`),
    t.layout
      ? (i += as())
      : t.rows === 1 &&
        (t.format === `post45` || t.format === `square` || t.format === `carousel`) &&
        (i +=
          `<div class="sec"><h3>pages <span><button class="btn small" id="pg-add" title="add a page at the end">+ page</button>` +
          (t.cols > 1 ? ` <button class="btn small" id="pg-del" title="remove the last page">− last page</button>` : ``) +
          `</span></h3>` +
          (t.cols > 1
            ? `<div class="pglist">` +
              Array.from(
                { length: t.cols },
                (e, n) =>
                  `<div class="pg"><span>page ` +
                  (n + 1) +
                  `</span><span class="seg" title="move the page"><button class="btn small" data-pgmv="` +
                  (n + 1) +
                  `,-1"` +
                  (n === 0 ? ` disabled` : ``) +
                  ` title="move this page one place earlier">←</button><button class="btn small" data-pgmv="` +
                  (n + 1) +
                  `,1"` +
                  (n === t.cols - 1 ? ` disabled` : ``) +
                  ` title="move this page one place later">→</button></span><span class="seg"><button class="btn small" data-pgex="` +
                  (n + 1) +
                  `,png" title="export only this page as png">png</button><button class="btn small" data-pgex="` +
                  (n + 1) +
                  `,jpg" title="export only this page as jpg">jpg</button></span></div>`,
              ).join(``) +
              `<div class="pg all"><span>all pages, one long image</span><span></span><span class="seg"><button class="btn small" data-pgex="long,png" title="the whole carousel side by side as one png">png</button><button class="btn small" data-pgex="long,jpg" title="the whole carousel side by side as one jpg">jpg</button></span></div></div>`
            : ``) +
          `</div>`),
    Z() > 1 &&
      !t.layout &&
      (i +=
        `<div class="sec"><h3>posts</h3><div class="postgrid" style="grid-template-columns:repeat(` +
        t.cols +
        `,1fr)">` +
        Array.from(
          { length: Z() },
          (e, n) =>
            `<button data-pp="` +
            (n + 1) +
            `" title="a background picture for post ` +
            (n + 1) +
            `, exactly the size of the post" style="aspect-ratio:` +
            t.tileW +
            `/` +
            t.tileH +
            `"><span>` +
            (n + 1) +
            `</span>+ image</button>`,
        ).join(``) +
        `</div></div>`),
    (i +=
      `<div class="sec"><h3>scatter</h3><div class="row"><label>what</label><select id="sc-kind">` +
      [
        [`stars`, `stars`],
        [`sparkles`, `sparkles`],
        [`hearts`, `hearts`],
        [`flowers`, `flowers`],
        [`mix`, `a mix`],
      ]
        .map((e) => `<option value="` + e[0] + `"` + ((P.scKind || `stars`) === e[0] ? ` selected` : ``) + `>` + e[1] + `</option>`)
        .join(``) +
      `</select></div>` +
      Y(`sc-n`, `how many`, P.scN || 18, 1, 80) +
      `<div class="row"><label>colours</label><button class="btn small" id="sc-pal" aria-pressed="` +
      !P.scCur +
      `">palette</button><button class="btn small" id="sc-cur" aria-pressed="` +
      !!P.scCur +
      `">current colour</button></div><div class="row"><label></label><button class="btn small" id="sc-go">scatter on page ` +
      Rr() +
      `</button></div></div>`),
    (i +=
      `<div class="sec"><h3>palette <button class="btn small" id="p-add" title="add the current colour">+ colour</button></h3><div class="pal">` +
      t.palette
        .map(
          (e, t) => `<button data-pi="` + t + `" style="background:` + e + `" title="` + e + ` (click: colour, right click: second colour, alt click: remove)"></button>`,
        )
        .join(``) +
      `</div><div class="row" style="margin-top:6px">` +
      uo(`p-bgc`, `background`, t.bg === `transparent` ? `#ffffff` : t.bg) +
      `<button class="btn small" id="p-transp" aria-pressed="` +
      (t.bg === `transparent`) +
      `">transparent</button><button class="btn small" id="p-noground" title="take the colour off this page (alt-click: every page)">no colour</button></div><div class="pal pastel">` +
      pn
        .map(
          (e) =>
            `<button data-pbg="` +
            e +
            `" style="background:` +
            e +
            `" title="background ` +
            e +
            (Z() > 1 ? ` for this page (alt-click: every page)` : ``) +
            `"></button>`,
        )
        .join(``) +
      `</div>` +
      (Z(), ``) +
      (() => {
        let e = Li(Ii(!1)),
          t = Math.round(((e ? e.opacity : P.washOp) == null ? 0.7 : e ? e.opacity : P.washOp) * 100),
          n = (e && e.fill) || P.washColor || `#ff6fae`;
        return (
          `<div class="row" style="margin-top:8px"><label>colour wash</label><select id="w-mode">` +
          [
            [`multiply`, `multiply`],
            [`color`, `colour`],
            [`screen`, `screen`],
            [`overlay`, `overlay`],
            [`soft-light`, `soft light`],
            [`hard-light`, `hard light`],
            [`source-over`, `normal`],
            [`difference`, `difference`],
            [`hue`, `hue`],
            [`luminosity`, `luminosity`],
          ]
            .map((t) => `<option value="` + t[0] + `"` + (((e && e.blend) || P.washMode || `multiply`) === t[0] ? ` selected` : ``) + `>` + t[1] + `</option>`)
            .join(``) +
          `</select></div><div class="pal pastel">` +
          pn
            .concat([`#ff6fae`, `#1a2bff`, `#ffd400`, `#00c2a8`, `#ff5a1f`, `#7a00ff`, `#000000`])
            .map((e) => `<button data-wash="` + e + `" style="background:` + e + `" title="lay ` + e + ` over the page (alt-click: every page)"></button>`)
            .join(``) +
          `<button class="btn small" id="w-clear" title="take the wash off this page (alt-click: every page)">none</button></div><div class="pal">` +
          Fi.map(
            (e) =>
              `<button data-wgrad="` + e.join(`,`) + `" style="background:linear-gradient(90deg,` + e.join(`,`) + `)" title="gradient (alt-click: every page)"></button>`,
          ).join(``) +
          `</div><div class="row"><label>colour</label><input type="color" id="w-c1" value="` +
          (/^#[0-9a-f]{6}$/i.test(n) ? n : `#ff6fae`) +
          `"><button class="btn small" id="w-grad" aria-pressed="` +
          !!(e && e.fill2) +
          `">gradient</button>` +
          (e && e.fill2 ? `<input type="color" id="w-c2" value="` + e.fill2 + `">` : ``) +
          `</div>` +
          (e && e.fill2
            ? `<div class="row"><label>direction</label><button class="btn small" id="w-lin" aria-pressed="` +
              (e.gtype !== `radial`) +
              `">linear</button><button class="btn small" id="w-rad" aria-pressed="` +
              (e.gtype === `radial`) +
              `">radial</button></div>` +
              (e.gtype === `radial` ? `` : Y(`w-ang`, `angle`, e.gangle || 0, 0, 360))
            : ``) +
          Y(`w-op`, `strength %`, t, 0, 100)
        );
      })() +
      `<div class="row"><label>colour set</label><select id="p-set"><option value="">choose…</option>` +
      Pt.map((e) => `<option value="` + e.key + `">` + j(e.name) + `</option>`).join(``) +
      `</select></div><div class="row"><button class="btn small" id="p-save">save palette to library</button></div></div>`),
    n)
  ) {
    if (((i += `<div class="sec"><h3>` + j(n.type) + `: ` + j(n.name) + `</h3>` + (n.type === `paint` ? `` : Js())), n.type === `text`)) {
      let e = n.fx || {};
      i +=
        `<textarea id="t-text">` +
        j(n.text) +
        `</textarea><div class="row"><button class="btn small" id="t-pic" title="turn the text into a picture, to use filters, cut-out, eraser and crop on it">turn into picture</button></div><div class="row selrow"><label>selected words</label><button class="btn small" id="ts-hl" title="highlight the words selected in the box above">highlight</button><input type="color" id="ts-hlc" value="` +
        (P.selHl || `#ff3b1f`) +
        `" title="highlight colour"><button class="btn small" id="ts-u"><u>U</u></button><button class="btn small" id="ts-b"><b>B</b></button><button class="btn small" id="ts-i"><i>I</i></button></div><div class="row selrow"><label></label><input type="color" id="ts-c" value="` +
        (P.selCol || `#1a2bff`) +
        `" title="colour of the selected words"><button class="btn small" id="ts-col">colour</button><select id="ts-f" style="max-width:120px"><option value="">font…</option>` +
        Qi()
          .map((e) => `<option>` + j(e) + `</option>`)
          .join(``) +
        `</select><button class="btn small" id="ts-x" title="the selected words go back to the style of the whole text">plain</button></div><div class="row"><label>letters</label><select id="t-fancy"><option value="">restyle as unicode…</option>` +
        te.map((e) => `<option>` + e + `</option>`).join(``) +
        `</select><button class="btn small" id="t-gly">emoji & glyphs</button></div><details class="glyphs"><summary>special characters</summary><div>` +
        Sn.map((e) => `<button type="button" data-glyph="` + e + `" title="insert ` + e + `">` + e + `</button>`).join(``) +
        `</div></details><div class="row"><label>font</label><button class="fpick" id="t-fontbtn" style="font-family:&quot;` +
        j(n.font) +
        `&quot;,sans-serif;font-weight:` +
        (n.weight || 400) +
        `" aria-expanded="` +
        (P.fontPick === n.id) +
        `">` +
        j(n.font) +
        `</button></div>` +
        (P.fontPick === n.id
          ? `<div class="fplist"><input type="text" id="fp-q" placeholder="search fonts" value="` +
            j(P.fpQ || ``) +
            `" autocomplete="off"><div class="fpl" id="fpl">` +
            Qi()
              .filter((e) => !P.fpQ || e.toLowerCase().includes(P.fpQ.toLowerCase()))
              .map(
                (e) =>
                  `<button type="button" data-fp="` +
                  j(e) +
                  `" aria-pressed="` +
                  (e === n.font) +
                  `" style="font-family:&quot;` +
                  j(e) +
                  `&quot;,sans-serif;font-weight:` +
                  (n.weight || 400) +
                  `">` +
                  j(e) +
                  `</button>`,
              )
              .join(``) +
            `</div></div>`
          : ``) +
        co(`t-wt`, `weight`, String(n.weight || 400), [
          [`100`, `thin`],
          [`200`, `extra light`],
          [`300`, `light`],
          [`400`, `regular`],
          [`500`, `medium`],
          [`600`, `semibold`],
          [`700`, `bold`],
          [`800`, `extra bold`],
          [`900`, `black`],
        ]) +
        `<div class="row"><label>letters</label><button class="btn small" id="t-brk" aria-pressed="` +
        !!n.breakAll +
        `" title="the lines break at any letter, not between words, as a long address over a picture">break anywhere</button><button class="btn small" id="t-clip" aria-pressed="` +
        !!n.clipPage +
        `" title="what runs past the edge of its page is cut, instead of going on into the next one">cut at the page edge</button></div>` +
        Y(`t-size`, `size`, n.size, 6, 900) +
        `<div class="row"><label>style</label><button class="btn small" id="t-bold" aria-pressed="` +
        (n.weight >= 700) +
        `"><b>B</b></button><button class="btn small" id="t-ital" aria-pressed="` +
        !!n.italic +
        `"><i>I</i></button><button class="btn small" id="t-up" aria-pressed="` +
        !!n.upper +
        `">AA</button><button class="btn small" id="t-und" aria-pressed="` +
        !!n.underline +
        `"><u>U</u></button><button class="btn small" id="t-hl" aria-pressed="` +
        !!n.hl +
        `" title="a colour block behind each line, like a highlighter; write ==word== in the text to highlight only those words">highlight</button>` +
        (n.hl ? `<input type="color" id="t-hlc" value="` + (/^#[0-9a-f]{6}$/i.test(n.hl) ? n.hl : `#ff3b1f`) + `">` : ``) +
        `</div><div class="row"><label>align text</label>` +
        [
          [`left`, `left`],
          [`center`, `centre`],
          [`right`, `right`],
          [`justify`, `justify`],
        ]
          .map((e) => `<button class="btn small" data-align="` + e[0] + `" aria-pressed="` + ((n.align || `left`) === e[0]) + `">` + e[1] + `</button>`)
          .join(``) +
        `</div><div class="row"><label>drop cap</label><select id="t-cap" title="the first letter large, across the first lines, as in a magazine (text aligned left or justified)">` +
        [
          [0, `none`],
          [2, `2 lines`],
          [3, `3 lines`],
          [4, `4 lines`],
          [5, `5 lines`],
          [6, `6 lines`],
        ]
          .map((e) => `<option value="` + e[0] + `"` + ((+n.cap || 0) === e[0] ? ` selected` : ``) + `>` + e[1] + `</option>`)
          .join(``) +
        `</select>` +
        (+n.cap
          ? `<select id="t-capf" style="max-width:130px" title="font of the big letter"><option value="">same font</option>` +
            Qi()
              .map((e) => `<option` + (n.capFont === e ? ` selected` : ``) + `>` + j(e) + `</option>`)
              .join(``) +
            `</select><input type="color" id="t-capc" value="` +
            (/^#[0-9a-f]{6}$/i.test(n.capColor || ``) ? n.capColor : /^#[0-9a-f]{6}$/i.test(n.color || ``) ? n.color : `#000000`) +
            `" title="colour of the big letter">`
          : ``) +
        `</div>` +
        (+n.cap && (n.align === `center` || n.align), ``) +
        `<div class="row"><label>first line</label><button class="btn small" id="t-sc1" aria-pressed="` +
        !!n.sc1 +
        `" title="the first line in small capitals, as after a drop cap in a magazine">small caps</button></div><div class="row"><label>around</label><button class="btn small" id="t-around" aria-pressed="` +
        !!n.around +
        `" title="the lines move out of the way of the pictures and shapes that overlap the text, following cut-outs and shapes">flow around</button></div>` +
        (n.around ? Y(`t-agap`, `distance`, n.aroundGap == null ? Math.round(n.size * 0.6) : n.aroundGap, 0, 200) + `` : ``) +
        Y(`t-sx`, `width %`, n.stretchX || 100, 30, 300) +
        Y(`t-sy`, `height %`, n.stretchY || 100, 30, 300) +
        Y(`t-wob`, `wobble`, n.wobble || 0, 0, 100) +
        `<div class="row"><label>frame</label><button class="btn small" id="t-box" aria-pressed="` +
        !!n.boxOn +
        `" title="a box around the text that grows with it">frame</button>` +
        (n.boxOn
          ? `<input type="color" id="t-boxf" value="` +
            (/^#[0-9a-f]{6}$/i.test(n.boxFill || ``) ? n.boxFill : `#ffffff`) +
            `" title="fill"><button class="btn small" id="t-boxt" aria-pressed="` +
            (n.boxFill === `transparent`) +
            `">no fill</button><input type="color" id="t-boxs" value="` +
            (/^#[0-9a-f]{6}$/i.test(n.boxStroke || ``) ? n.boxStroke : `#000000`) +
            `" title="outline"><button class="btn small" id="t-boxsh" aria-pressed="` +
            !!n.boxShadow +
            `">hard shadow</button>`
          : ``) +
        `</div>` +
        (n.boxOn
          ? Y(`t-boxp`, `padding`, n.boxPad == null ? Math.round(n.size * 0.5) : n.boxPad, 0, 300) + Y(`t-boxw`, `outline`, n.boxSw == null ? 4 : n.boxSw, 0, 60)
          : ``) +
        uo(`t-color`, `colour`, n.color) +
        Y(`t-lh`, `line height`, n.lh, 0.6, 2.5, 0.05) +
        Y(`t-letter`, `letters`, n.letter || 0, -20, 80) +
        Y(`t-w`, `wrap width`, n.w || 0, 0, t.W, 10) +
        `<h3 style="margin-top:10px">wordart</h3>` +
        co(`x-grad`, `fill`, e.grad || ``, [
          [``, `flat`],
          [`two`, `gradient`],
          [`chrome`, `chrome`],
          [`pastel`, `pastel`],
          [`sunset`, `sunset`],
          [`rainbow`, `rainbow`],
        ]) +
        `<div class="row"><label></label><button class="btn small" id="x-hollow" aria-pressed="` +
        !!e.hollow +
        `">outline only</button></div>` +
        (e.grad === `two` ? uo(`x-c2`, `gradient to`, e.color2 || `#ffffff`) : ``) +
        lo(`x-glow`, `glow`, e.glow || 0, 0, 120, `x-gc`, e.gcolor || `#ff8cc6`) +
        lo(`x-outline`, `outline`, e.outline || 0, 0, 40, `x-oc`, e.ocolor || `#000000`) +
        lo(`x-outline2`, `second outline`, e.outline2 || 0, 0, 40, `x-oc2`, e.ocolor2 || `#000000`) +
        lo(`x-sx`, `shadow x`, e.shadowX || 0, -60, 60, `x-sc`, /^#/.test(e.scolor || ``) ? e.scolor : `#000000`) +
        lo(`x-sy`, `shadow y`, e.shadowY || 0, -60, 60) +
        lo(`x-sb`, `shadow blur`, e.sblur || 0, 0, 40) +
        lo(`x-depth`, `3d depth`, e.depth || 0, 0, 80, `x-dc`, e.dcolor || `#000000`) +
        lo(`x-dang`, `3d angle`, e.dangle == null ? 45 : e.dangle, 0, 360) +
        lo(`x-bevel`, `bevel`, e.bevel || 0, 0, 12, `x-bc`, /^#/.test(e.bcolor || ``) ? e.bcolor : `#ffffff`) +
        (e.bevel
          ? `<div class="row"><label>bevel dark</label><input type="color" id="x-bc2" value="` +
            (/^#/.test(e.bcolor2 || ``) ? e.bcolor2.slice(0, 7) : `#000000`) +
            `"></div>`
          : ``) +
        co(`x-warp`, `warp`, e.warp || ``, [
          [``, `none`],
          [`arc`, `arc`],
          [`wave`, `wave`],
        ]) +
        (e.warp ? Y(`x-amt`, `amount`, e.amount == null ? 30 : e.amount, -200, 200) : ``) +
        Y(`x-spray`, `spray paint`, e.spray || 0, 0, 100) +
        (e.spray ? `<div class="row"><label></label><button class="btn small" id="x-drips" aria-pressed="` + !!e.drips + `">drips</button></div>` : ``) +
        co(`x-glit`, `glitter`, e.glitter || ``, [
          [``, `none`],
          [`silver`, `silver`],
          [`gold`, `gold`],
          [`pink`, `pink`],
          [`blue`, `blue`],
          [`rainbow`, `rainbow`],
        ]) +
        (e.glitter, ``) +
        `<div class="row"><button class="btn small" id="t-style">save style</button><button class="btn small" id="t-styles">apply a style…</button></div>`;
    }
    if (n.type === `box`) {
      ((i += `<div class="row"><button class="btn small" id="t-pic" title="turn the shape into a picture, to use filters, cut-out, eraser and crop on it">turn into picture</button></div>`),
        n.layer &&
          (i +=
            `<div class="row"><label>filter</label><button class="btn small" id="i-bw">black and white</button><button class="btn small" id="i-post">posterize</button><select id="i-postn" title="levels per colour">` +
            [2, 3, 4, 5, 6, 8].map((e) => `<option value="` + e + `"` + ((P.posterN || 4) === e ? ` selected` : ``) + `>` + e + `</option>`).join(``) +
            `</select><button class="btn small" id="i-glow">glow edges</button><button class="btn small" id="i-xerox" title="grey, hard contrast, grain and dark edges, as a photocopy">photocopy</button><button class="btn small" id="i-fry" title="colours pushed and the picture crushed by jpeg, deep fried">deep fry</button><button class="btn small" id="i-inv">invert</button><button class="btn small" id="i-duo">duotone</button><input type="color" id="i-duo1" value="` +
            (P.duoLo || `#1a1206`) +
            `" title="dark"><input type="color" id="i-duo2" value="` +
            (P.duoHi || `#c69a56`) +
            `" title="light"></div>` +
            (n.type === `image`
              ? `<div class="row"><label>matrix</label></div>` +
                Y(`i-gc`, `columns`, (n.grid && n.grid.cols) || 1, 1, 10) +
                Y(`i-gr`, `rows`, (n.grid && n.grid.rows) || 1, 1, 10) +
                Y(`i-gg`, `gap`, (n.grid && n.grid.gap) || 0, 0, 80) +
                `<div class="row"><label></label><button class="btn small" id="i-gm" aria-pressed="` +
                !!(n.grid && n.grid.mirror) +
                `">mirror every other</button></div>`
              : ``) +
            `<div class="row"><label>ascii</label><input type="number" id="i-asc-c" min="10" max="240" value="` +
            (P.ascCols || 60) +
            `" title="characters per line" style="width:56px"><select id="i-asc-s">` +
            Object.keys(Ei)
              .map((e) => `<option` + ((P.ascSet || `classic`) === e ? ` selected` : ``) + `>` + e + `</option>`)
              .join(``) +
            `</select><button class="btn small" id="i-asc-i" aria-pressed="` +
            !!P.ascInv +
            `" title="light characters for a dark ground">light on dark</button><button class="btn small" id="i-asc">to ascii</button></div><div class="row funrow"><label>fun</label>` +
            [
              [`reflect`, `water`],
              [`glare`, `glare`],
              [`glitch`, `glitch`],
              [`rgbSplit`, `rgb split`],
              [`scanlines`, `old screen`],
              [`mirror`, `mirror`],
              [`kaleido`, `kaleidoscope`],
            ]
              .map((e) => `<button class="btn small" data-fun="` + e[0] + `">` + e[1] + `</button>`)
              .join(``) +
            `</div><div class="row"><label>sharpen</label><input type="range" id="i-shamt" min="0.2" max="3" step="0.1" value="` +
            (P.sharpAmt == null ? 1 : P.sharpAmt) +
            `"><button class="btn small" id="i-sharp">sharpen</button></div>` +
            (() => {
              let e = Ai(n),
                t = e.lv,
                r = e.hs;
              return (
                `<div class="row"><label>levels</label></div>` +
                Y(`i-lvb`, `blacks`, t[0], 0, 250) +
                Y(`i-lvg`, `midtones`, t[1], 0.1, 3, 0.01) +
                Y(`i-lvw`, `whites`, t[2], 5, 255) +
                Y(`i-hue`, `hue`, r[0], -180, 180) +
                Y(`i-sat`, `saturation`, r[1], 0, 2, 0.01) +
                `<div class="row"><label></label><button class="btn small" id="i-lvauto" title="stretch so the darkest part is black and the lightest white">auto</button><button class="btn small" id="i-lvreset">reset all</button></div>`
              );
            })()));
      let e = (mn.find((e) => e[2] && e[2].sx === n.sx && e[2].sy === n.sy && e[2].sblur === n.sblur) || (n.sx || n.sy || n.sblur ? [`custom`] : mn[0]))[0];
      i +=
        co(`b-shape`, `shape`, n.shape || `rect`, cn) +
        (n.shape === `round` ? Y(`b-rad`, `corners`, n.radius == null ? 40 : n.radius, 0, 400) : ``) +
        `<div class="row"><label>fill</label><input type="color" id="b-fill" value="` +
        (n.fill && n.fill[0] === `#` ? n.fill.slice(0, 7) : `#ffffff`) +
        `"><button class="btn small" id="b-nofill" aria-pressed="` +
        (!n.fill || n.fill === `transparent`) +
        `">none</button><button class="btn small" id="b-imgfill" aria-pressed="` +
        !!n.layer +
        `">` +
        (n.layer ? `other image` : `image`) +
        `</button></div><div class="pal pastel">` +
        pn.map((e) => `<button data-bfill="` + e + `" style="background:` + e + `" title="` + e + `"></button>`).join(``) +
        `</div>` +
        Y(`b-sw`, `outline`, n.sw || 0, 0, 80) +
        (n.sw
          ? uo(`b-stroke`, `outline col.`, n.stroke || `#000000`) +
            `<div class="row"><label></label><button class="btn small" id="b-dash" aria-pressed="` +
            !!n.dash +
            `">dashed</button>` +
            (n.type === `box`
              ? `<button class="btn small" id="b-sketch" aria-pressed="` + !!n.sketch + `" title="the outline drawn twice, a little off, as by hand">hand drawn</button>`
              : ``) +
            `</div>`
          : ``) +
        `<div class="row"><label>shadow</label>` +
        mn.map((t) => `<button class="btn small" data-bsh="` + t[0] + `" aria-pressed="` + (e === t[0]) + `">` + t[1] + `</button>`).join(``) +
        `</div>` +
        (n.sx || n.sy || n.sblur
          ? Y(`b-sx`, `shadow x`, n.sx || 0, -120, 120) +
            Y(`b-sy`, `shadow y`, n.sy || 0, -120, 120) +
            Y(`b-sb`, `blur`, n.sblur || 0, 0, 120) +
            uo(`b-sc`, `shadow col.`, /^#/.test(n.scolor || ``) ? n.scolor : `#000000`)
          : ``) +
        `<div class="row"><label>photo</label><button class="btn small" id="b-photo">` +
        (n.layer ? `replace` : `put a photo inside`) +
        `</button>` +
        (n.layer ? `<button class="btn small" id="b-nophoto">remove</button>` : ``) +
        `</div>` +
        (n.layer && n.tile
          ? Y(`b-tile`, `tile size`, n.tile, 16, Math.round(P.doc.tileW)) + Y(`b-px`, `move x`, n.px || 0, -100, 100) + Y(`b-py`, `move y`, n.py || 0, -100, 100)
          : n.layer
            ? Y(`b-pz`, `zoom`, Math.round((n.pz || 1) * 100), 100, 400) + Y(`b-px`, `move x`, n.px || 0, -100, 100) + Y(`b-py`, `move y`, n.py || 0, -100, 100)
            : ``);
    }
    if (n.type === `image`) {
      let e = (mn.find((e) => e[2] && e[2].sx === n.sx && e[2].sy === n.sy && e[2].sblur === n.sblur) || (n.sx || n.sy || n.sblur ? [`custom`] : mn[0]))[0];
      i +=
        Y(`b-sw`, `outline`, n.sw || 0, 0, 80) +
        (n.sw
          ? uo(`b-stroke`, `outline col.`, n.stroke || `#000000`) +
            `<div class="row"><label></label><button class="btn small" id="b-dash" aria-pressed="` +
            !!n.dash +
            `">dashed</button>` +
            (n.type === `box`
              ? `<button class="btn small" id="b-sketch" aria-pressed="` + !!n.sketch + `" title="the outline drawn twice, a little off, as by hand">hand drawn</button>`
              : ``) +
            `</div>`
          : ``) +
        `<div class="row"><label>shadow</label>` +
        mn.map((t) => `<button class="btn small" data-bsh="` + t[0] + `" aria-pressed="` + (e === t[0]) + `">` + t[1] + `</button>`).join(``) +
        `</div>` +
        (n.sx || n.sy || n.sblur
          ? Y(`b-sx`, `shadow x`, n.sx || 0, -120, 120) +
            Y(`b-sy`, `shadow y`, n.sy || 0, -120, 120) +
            Y(`b-sb`, `blur`, n.sblur || 0, 0, 120) +
            uo(`b-sc`, `shadow col.`, /^#/.test(n.scolor || ``) ? n.scolor : `#000000`)
          : ``);
    }
    (n.type === `image` &&
      n.cover &&
      (i +=
        `<div class="row"><label>cut to the box</label><button class="btn small" id="i-whole" title="the box takes the shape of the whole picture again">show it whole</button></div>` +
        Y(`i-px`, `move x`, n.px || 0, -50, 50) +
        Y(`i-py`, `move y`, n.py || 0, -50, 50)),
      n.type === `image` &&
        (i +=
          `<div class="row"><button class="btn small" id="i-flip">flip</button><button class="btn small" id="i-pix" aria-pressed="` +
          !!n.pixelated +
          `">hard pixels</button><button class="btn small" id="i-fit">fit to post</button><button class="btn small" id="i-bg" title="as high and wide as its post, cut to it, under everything else">background of the post</button><button class="btn small" id="i-crop" title="or double click the picture">crop</button><button class="btn small" id="i-sticker">make sticker</button></div><div class="row"><label>shape</label><select id="i-shp">` +
          cn
            .filter((e) => e[0] !== `rect`)
            .map((e) => `<option value="` + e[0] + `"` + ((P.imgShape || `heart`) === e[0] ? ` selected` : ``) + `>` + e[1] + `</option>`)
            .join(``) +
          `</select><button class="btn small" id="i-inshape" title="the picture goes inside the shape; zoom and move it inside from the panel">put in shape</button></div><div class="row"><label>collage</label><button class="btn small" id="i-torn" title="the edges torn, with a rim of paper">torn edges</button><button class="btn small" id="i-tape" title="two pieces of tape on the top corners">tape</button><button class="btn small" id="i-wall" title="the picture repeated in small tiles over the whole page, as an old web page background">wallpaper</button></div><div class="row"><label>background</label><button class="btn small" id="i-rmflat" title="removes a plain background that touches the edges">remove plain</button><button class="btn small" id="i-rmai" title="finds the subject and cuts it out; the first time it downloads a model of about 50 MB">cut out subject</button></div>` +
          (P.rmbg ? `<p class="hint">` + j(P.rmbg) + `</p>` : ``) +
          `<div class="row"><label></label><button class="btn small" id="i-emb">emboss</button></div><div class="row"><label>filter</label><button class="btn small" id="i-bw">black and white</button><button class="btn small" id="i-post">posterize</button><select id="i-postn" title="levels per colour">` +
          [2, 3, 4, 5, 6, 8].map((e) => `<option value="` + e + `"` + ((P.posterN || 4) === e ? ` selected` : ``) + `>` + e + `</option>`).join(``) +
          `</select><button class="btn small" id="i-glow">glow edges</button><button class="btn small" id="i-xerox" title="grey, hard contrast, grain and dark edges, as a photocopy">photocopy</button><button class="btn small" id="i-fry" title="colours pushed and the picture crushed by jpeg, deep fried">deep fry</button><button class="btn small" id="i-inv">invert</button><button class="btn small" id="i-duo">duotone</button><input type="color" id="i-duo1" value="` +
          (P.duoLo || `#1a1206`) +
          `" title="dark"><input type="color" id="i-duo2" value="` +
          (P.duoHi || `#c69a56`) +
          `" title="light"></div>` +
          (n.type === `image`
            ? `<div class="row"><label>matrix</label></div>` +
              Y(`i-gc`, `columns`, (n.grid && n.grid.cols) || 1, 1, 10) +
              Y(`i-gr`, `rows`, (n.grid && n.grid.rows) || 1, 1, 10) +
              Y(`i-gg`, `gap`, (n.grid && n.grid.gap) || 0, 0, 80) +
              `<div class="row"><label></label><button class="btn small" id="i-gm" aria-pressed="` +
              !!(n.grid && n.grid.mirror) +
              `">mirror every other</button></div>`
            : ``) +
          `<div class="row"><label>ascii</label><input type="number" id="i-asc-c" min="10" max="240" value="` +
          (P.ascCols || 60) +
          `" title="characters per line" style="width:56px"><select id="i-asc-s">` +
          Object.keys(Ei)
            .map((e) => `<option` + ((P.ascSet || `classic`) === e ? ` selected` : ``) + `>` + e + `</option>`)
            .join(``) +
          `</select><button class="btn small" id="i-asc-i" aria-pressed="` +
          !!P.ascInv +
          `" title="light characters for a dark ground">light on dark</button><button class="btn small" id="i-asc">to ascii</button></div><div class="row funrow"><label>fun</label>` +
          [
            [`reflect`, `water`],
            [`glare`, `glare`],
            [`glitch`, `glitch`],
            [`rgbSplit`, `rgb split`],
            [`scanlines`, `old screen`],
            [`mirror`, `mirror`],
            [`kaleido`, `kaleidoscope`],
          ]
            .map((e) => `<button class="btn small" data-fun="` + e[0] + `">` + e[1] + `</button>`)
            .join(``) +
          `</div><div class="row"><label>sharpen</label><input type="range" id="i-shamt" min="0.2" max="3" step="0.1" value="` +
          (P.sharpAmt == null ? 1 : P.sharpAmt) +
          `"><button class="btn small" id="i-sharp">sharpen</button></div>` +
          (() => {
            let e = Ai(n),
              t = e.lv,
              r = e.hs;
            return (
              `<div class="row"><label>levels</label></div>` +
              Y(`i-lvb`, `blacks`, t[0], 0, 250) +
              Y(`i-lvg`, `midtones`, t[1], 0.1, 3, 0.01) +
              Y(`i-lvw`, `whites`, t[2], 5, 255) +
              Y(`i-hue`, `hue`, r[0], -180, 180) +
              Y(`i-sat`, `saturation`, r[1], 0, 2, 0.01) +
              `<div class="row"><label></label><button class="btn small" id="i-lvauto" title="stretch so the darkest part is black and the lightest white">auto</button><button class="btn small" id="i-lvreset">reset all</button></div>`
            );
          })()),
      n.type !== `paint` &&
        (i +=
          Y(`a-rot`, `rotate`, Math.round(+n.rot || 0), -180, 180) +
          `<div class="row"><label></label><button class="btn small" data-rot="-90">↺ 90°</button><button class="btn small" data-rot="90">↻ 90°</button><button class="btn small" data-rot="0">straight</button></div>`),
      n.type !== `paint` &&
        (i +=
          `<div class="row"><label>place</label>` +
          nr.map((e) => `<button class="btn small" data-place="` + e[0] + `" title="` + e[2] + `">` + e[1] + `</button>`).join(``) +
          `</div>`),
      (i += co(`a-blend`, `blending`, n.blend || `source-over`, tr)),
      (i +=
        Y(`a-op`, `opacity`, Math.round((n.opacity == null ? 1 : n.opacity) * 100), 0, 100) +
        `<div class="row"><button class="btn small" id="a-up">up</button><button class="btn small" id="a-down">down</button><button class="btn small" id="a-dup">duplicate</button>` +
        (n.type === `text` ? `<button class="btn small" id="a-raster">to pixels</button>` : ``) +
        `<button class="btn small" id="a-del">delete</button></div></div>`));
  }
  let o = P.dith;
  ((i +=
    `<div class="sec"><h3>dither</h3>` +
    co(`d-algo`, `method`, o.algo, [
      [`atkinson`, `atkinson`],
      [`floyd`, `floyd–steinberg`],
      [`bayer4`, `ordered 4×4`],
      [`bayer8`, `ordered 8×8`],
      [`threshold`, `threshold`],
      [`blot`, `photocopy (smooth blots)`],
    ]) +
    co(`d-pal`, `colours`, o.palette, [
      [`bw`, `1-bit black/white`],
      [`fgbg`, `colour + second colour`],
      [`doc`, `this palette`],
      [`grey4`, `4 greys`],
      [`blue`, `blue/white`],
      [`redblack`, `red/black/white`],
      [`cga`, `cga`],
      [`gameboy`, `gameboy`],
    ]) +
    Y(`d-px`, `pixel size`, o.pixel, 1, 24) +
    Y(`d-con`, `contrast`, o.contrast, -100, 100) +
    Y(`d-bri`, `brightness`, o.brightness, -100, 100) +
    (o.algo === `threshold` || o.algo === `blot` ? Y(`d-thr`, `threshold`, o.threshold, 0, 255) : ``) +
    (o.algo === `blot` ? Y(`d-smooth`, `smoothness`, o.smooth == null ? 8 : o.smooth, 0, 60) + Y(`d-grain`, `grain`, o.grain == null ? 20 : o.grain, 0, 100) : ``) +
    `<div class="row"><button class="btn small" id="d-item">selected layer</button><button class="btn small" id="d-area"` +
    (P.sel ? `` : ` disabled`) +
    `>area</button><button class="btn small" id="d-all">flatten all</button></div></div>`),
    t.trace &&
      (i +=
        `<div class="sec"><h3>trace <button class="btn small" id="tr-load">` +
        (t.trace ? `replace` : `load image`) +
        `</button></h3>` +
        (t.trace
          ? Y(`tr-op`, `opacity`, Math.round(t.trace.opacity * 100), 5, 100) +
            `<div class="row"><button class="btn small" id="tr-vis" aria-pressed="` +
            t.trace.visible +
            `">` +
            (t.trace.visible ? `visible` : `hidden`) +
            `</button><button class="btn small" id="tr-del">remove</button></div>`
          : ``) +
        `</div>`),
    (i +=
      `<div class="sec layers"><h3>layers <span><button class="btn small" id="l-paint">+ paint</button> <button class="btn small" id="l-img">+ image</button></span></h3>` +
      [...B()]
        .reverse()
        .map(
          (e) =>
            `<div class="ly" draggable="true" data-ly="` +
            e.id +
            `" aria-current="` +
            (e.id === P.active || (P.multi || []).includes(e.id)) +
            `"><button data-vis="` +
            e.id +
            `" title="show/hide">` +
            (e.visible ? `●` : `○`) +
            `</button><span class="nm">` +
            j(e.type === `text` ? `“` + e.text.slice(0, 24) + `”` : e.name) +
            `</span><span class="hint">` +
            (e.blend ? (tr.find((t) => t[0] === e.blend) || [0, e.blend])[1] : e.type) +
            `</span></div>`,
        )
        .join(``) +
      `</div>`));
  let s = P.lib.filter((e) => e.kind === `form`);
  ((i +=
    `<div class="sec"><h3>forms <button class="btn small" id="f-save" title="save the selected text or box, or everything inside the selection">save as form</button></h3><div class="forms">` +
    yn(t.tileW / 1080, `#111111`)
      .map((e) => `<button class="btn small" data-form="` + e.key + `">` + j(e.name) + `</button>`)
      .join(``) +
    s.map((e) => `<button class="btn small" data-tform="` + e.id + `">` + j(e.name) + `</button>`).join(``) +
    `</div></div>`),
    (i += `<div class="sec"><h3>shared</h3><div class="row"><button class="btn small" id="sh-lib">library</button><button class="btn small" id="sh-tpl">save as template</button><button class="btn small" id="sh-font">upload a font</button><button class="btn small" id="sh-proj">open .xnihil</button></div></div>`),
    (e.innerHTML = i));
  let c = A(`#sheet-t`);
  (c &&
    (c.onclick = () => {
      (document.body.classList.toggle(`sheet-min`),
        (c.textContent = document.body.classList.contains(`sheet-min`) ? `show` : `hide`),
        typeof Lr == `function` && setTimeout(Lr, 30));
    }),
    fo());
}
function fo() {
  let e = A(`#panel`),
    t = V(P.active),
    n = (t, n, r) => {
      let i = A(`#` + t, e);
      i && i.addEventListener(n, r);
    };
  e.querySelectorAll(`[data-mirror]`).forEach((t) => {
    let n = A(`#` + t.dataset.mirror, e),
      r = +t.min,
      i = +t.max,
      a = !1,
      o = (e) => {
        ((n.value = e), (a = !0), n.dispatchEvent(new Event(`input`)), (a = !1));
      };
    (t.addEventListener(`input`, () => {
      let e = t.value === `` ? NaN : +t.value;
      !isNaN(e) && e >= r && e <= i && o(e);
    }),
      t.addEventListener(`change`, () => {
        let e = t.value === `` ? NaN : +t.value;
        if (isNaN(e)) {
          t.value = n.value;
          return;
        }
        let a = N(e, r, i);
        ((t.value = a), o(a));
      }),
      t.addEventListener(`keydown`, (e) => {
        e.key === `Enter` && (e.preventDefault(), t.blur());
      }),
      n.addEventListener(`input`, () => {
        a || (t.value = n.value);
      }));
  });
  let r =
      (e, n = !0) =>
      (i) => {
        t && (n && !r.busy && (H(), (r.busy = !0), setTimeout(() => (r.busy = !1), 600)), e(i), z(), W());
      },
    i = (e, n = (e) => e) =>
      r((r) => {
        ((t.fx = t.fx || {}), (t.fx[e] = n(r.target.value)));
      }),
    a = (e, n) =>
      r((r) => {
        ((t.fx = t.fx || {}), (t.fx[e] = r.target.value));
        let i = t.size || 100,
          o = {
            outline: Math.max(1, Math.round(i / 30)),
            outline2: Math.max(1, Math.round(i / 40)),
            glow: Math.round(i / 6),
            depth: Math.round(i / 10),
            bevel: Math.max(1, Math.round(i / 40)),
          };
        n === `shadow`
          ? !t.fx.shadowX && !t.fx.shadowY && ((t.fx.shadowX = Math.round(i / 20)), (t.fx.shadowY = Math.round(i / 20)), (a.redraw = !0))
          : n && !t.fx[n] && ((t.fx[n] = o[n]), (a.redraw = !0));
      });
  (n(`o-fg`, `input`, (e) => ((P.fg = e.target.value), so(), X())),
    n(`o-bg`, `input`, (e) => ((P.bg = e.target.value), so())),
    n(`o-swap`, `click`, () => (([P.fg, P.bg] = [P.bg, P.fg]), so(), W())),
    n(`o-size`, `input`, (e) => (P.size = +e.target.value)),
    n(`sc-kind`, `change`, (e) => (P.scKind = e.target.value)),
    n(`sc-n`, `input`, (e) => (P.scN = +e.target.value)),
    n(`sc-pal`, `click`, () => {
      ((P.scCur = !1), X());
    }),
    n(`sc-cur`, `click`, () => {
      ((P.scCur = !0), X());
    }),
    n(`sc-go`, `click`, () => ii(P.scKind || `stars`, P.scN || 18, !!P.scCur)),
    n(`o-shake`, `input`, (e) => (P.shake = +e.target.value)),
    n(`o-spray`, `change`, (e) => (P.sprayStyle = e.target.value)),
    document.querySelectorAll(`[data-fillmode]`).forEach(
      (e) =>
        (e.onclick = () => {
          ((P.fillMode = e.dataset.fillmode), X());
        }),
    ),
    n(`o-tol`, `input`, (e) => (P.tol = +e.target.value)),
    n(`s-dither`, `click`, () => ua(P.sel)),
    n(`s-sticker`, `click`, () => ma(18)),
    n(`s-cut`, `click`, async () => {
      let e = pa();
      if (!e) return;
      let t = { ...P.sel },
        n = await ea(await Ba(e, `image/png`), `cut`);
      n && ((n.x = Math.round(t.x)), (n.y = Math.round(t.y)), (n.w = e.width), (n.h = e.height), (n.pixelated = !0), (P.sel = null), W(), X());
    }),
    n(`s-clear`, `click`, () => {
      let e = Un(!1);
      e && P.sel && (H([e.layer]), P.L.get(e.layer).ctx.clearRect(P.sel.x, P.sel.y, P.sel.w, P.sel.h), R(e.layer), W());
    }),
    n(`s-none`, `click`, () => {
      ((P.sel = null), X(), W());
    }),
    e.querySelectorAll(`[data-pi]`).forEach((e) => {
      let t = +e.dataset.pi;
      ((e.onclick = (e) => {
        e.altKey ? (P.doc.palette.splice(t, 1), z(), X()) : ((P.fg = P.doc.palette[t]), so(), X(), A(`#o-fg`) && (A(`#o-fg`).value = P.fg));
      }),
        (e.oncontextmenu = (e) => {
          (e.preventDefault(), (P.bg = P.doc.palette[t]), so(), A(`#o-bg`) && (A(`#o-bg`).value = P.bg));
        }));
    }),
    n(`p-add`, `click`, () => {
      (P.doc.palette.includes(P.fg) || P.doc.palette.push(P.fg), z(), X());
    }),
    n(`p-bgc`, `input`, (e) => {
      if (Z() > 1) {
        let t = d(!1),
          n = p(t);
        (n.length
          ? (n[n.length - 1].fill = e.target.value)
          : B().unshift({
              id: M(`i`),
              type: `box`,
              name: `page ground`,
              ground: !0,
              shape: `rect`,
              x: t.x,
              y: t.y,
              w: t.w,
              h: t.h,
              fill: e.target.value,
              sw: 0,
              opacity: 1,
              visible: !0,
            }),
          z(),
          W());
      } else ((P.doc.bg = e.target.value), z(), W());
    }),
    n(`p-transp`, `click`, () => {
      ((P.doc.bg = P.doc.bg === `transparent` ? `#ffffff` : `transparent`), z(), W(), X());
    }),
    n(`p-set`, `change`, (e) => {
      let t = Pt.find((t) => t.key === e.target.value);
      t &&
        (H(),
        (P.doc.palette = t.colors.slice()),
        (P.fg = t.ink),
        z(),
        so(),
        X(),
        q(
          t.name + `: ` + (t.emboss ? `the emboss ground, its light, shadow and scattering` : `palette set`) + `. background stays; click a swatch with alt to remove it`,
        ));
    }),
    n(`p-save`, `click`, () => ha(`palette`, { colors: P.doc.palette.slice() })),
    n(
      `t-text`,
      `input`,
      r((e) => {
        (t.runs && t.runs.length && (t.runs = Xs(t.runs, t.text, e.target.value)), (t.text = e.target.value), (t.name = `text`), delete t.tpl);
      }),
    ));
  let o = () => {
      let e = A(`#t-text`);
      if (!e) return null;
      let t = e.selectionStart,
        n = e.selectionEnd;
      return n <= t ? (q(`select some words in the text box first`), null) : [t, n];
    },
    s = (e, n) => {
      for (let r = n[0]; r < n[1]; r++) {
        let n = e === `underline` ? !!t.underline : e === `italic` ? !!t.italic : e === `weight` ? t.weight || 400 : null;
        if (
          ((t.runs || []).forEach((t) => {
            r >= t.s && r < t.e && t[e] !== void 0 && (n = t[e]);
          }),
          e === `weight` ? n < 700 : !n)
        )
          return !1;
      }
      return !0;
    },
    c = (e) => {
      let n = o();
      if (!n) return;
      (H(), (t.runs = (t.runs || []).concat([{ s: n[0], e: n[1], ...e }])), z(), W());
      let r = A(`#t-text`);
      setTimeout(() => {
        (r.focus(), r.setSelectionRange(n[0], n[1]));
      }, 0);
    };
  if (
    (n(`ts-hl`, `click`, () => {
      let e = o();
      e && c({ hl: s(`hl`, e) ? null : P.selHl || `#ff3b1f` });
    }),
    n(`ts-hlc`, `input`, (e) => {
      P.selHl = e.target.value;
    }),
    n(`ts-u`, `click`, () => {
      let e = o();
      e && c({ underline: !s(`underline`, e) });
    }),
    n(`ts-b`, `click`, () => {
      let e = o();
      e && c({ weight: s(`weight`, e) ? 400 : 700 });
    }),
    n(`ts-i`, `click`, () => {
      let e = o();
      e && c({ italic: !s(`italic`, e) });
    }),
    n(`ts-c`, `input`, (e) => {
      P.selCol = e.target.value;
    }),
    n(`ts-col`, `click`, () => c({ color: P.selCol || `#1a2bff` })),
    n(`ts-f`, `change`, async (e) => {
      let t = e.target.value;
      ((e.target.value = ``), t && (await K(t), c({ font: t })));
    }),
    n(`ts-x`, `click`, () => {
      let e = o();
      e && t.runs && (H(), (t.runs = Zs(t.runs, e[0], e[1])), z(), W());
    }),
    n(
      `t-font`,
      `change`,
      r(async (e) => {
        ((t.font = e.target.value), await K(t.font), W());
      }),
    ),
    n(
      `t-wt`,
      `change`,
      r((e) => {
        ((t.weight = +e.target.value), W(), X());
      }),
    ),
    n(
      `t-brk`,
      `click`,
      r(() => {
        ((t.breakAll = !t.breakAll), X());
      }),
    ),
    n(
      `t-clip`,
      `click`,
      r(() => {
        ((t.clipPage = !t.clipPage), X());
      }),
    ),
    n(`t-fontbtn`, `click`, () => {
      ((P.fontPick = P.fontPick === t.id ? null : t.id), (P.fpQ = ``), X());
    }),
    t && t.type === `text` && P.fontPick === t.id)
  ) {
    Tr();
    let e = A(`#fpl`),
      n = t.font,
      r = !1;
    if (e) {
      let i = new IntersectionObserver(
        (e) =>
          e.forEach((e) => {
            e.isIntersecting && (K(e.target.dataset.fp), i.unobserve(e.target));
          }),
        { root: e },
      );
      (e.querySelectorAll(`[data-fp]`).forEach((e) => {
        (i.observe(e),
          e.addEventListener(`mouseenter`, () => {
            r || ((t.font = e.dataset.fp), K(t.font).then(W), W());
          }),
          e.addEventListener(`click`, () => {
            r = !0;
            let i = e.dataset.fp;
            ((t.font = n), H(), (t.font = i), (P.fontPick = null), K(i).then(W), z(), W(), X());
          }));
      }),
        e.addEventListener(`mouseleave`, () => {
          r || ((t.font = n), W());
        }));
      let a = e.querySelector(`[aria-pressed="true"]`);
      a && a.scrollIntoView({ block: `center` });
    }
    let i = A(`#fp-q`);
    i &&
      (i.addEventListener(`input`, () => {
        P.fpQ = i.value;
        let e = i.selectionStart;
        X();
        let t = A(`#fp-q`);
        t && (t.focus(), t.setSelectionRange(e, e));
      }),
      i.addEventListener(`keydown`, (e) => {
        e.key === `Escape` && ((P.fontPick = null), X());
      }));
  }
  (n(
    `t-size`,
    `input`,
    r((e) => (t.size = +e.target.value)),
  ),
    n(
      `t-bold`,
      `click`,
      r(() => {
        ((t.weight = t.weight >= 700 ? 400 : 700), X());
      }),
    ),
    n(
      `t-ital`,
      `click`,
      r(() => {
        ((t.italic = !t.italic), X());
      }),
    ),
    n(
      `t-up`,
      `click`,
      r(() => {
        ((t.upper = !t.upper), X());
      }),
    ),
    n(`a-blend`, `change`, (e) => {
      (H(), (t.blend = e.target.value === `source-over` ? void 0 : e.target.value), z(), W(), X());
    }),
    e.querySelectorAll(`[data-pp]`).forEach((e) => (e.onclick = () => ds(+e.dataset.pp))),
    e.querySelectorAll(`[data-place]`).forEach((e) => e.addEventListener(`click`, () => rr(t, e.dataset.place))),
    e.querySelectorAll(`[data-align]`).forEach((e) =>
      e.addEventListener(
        `click`,
        r(() => {
          ((t.align = e.dataset.align), X());
        }),
      ),
    ),
    n(
      `t-color`,
      `input`,
      r((e) => (t.color = e.target.value)),
    ),
    n(
      `t-lh`,
      `input`,
      r((e) => (t.lh = +e.target.value)),
    ),
    n(
      `t-sc1`,
      `click`,
      r(() => {
        ((t.sc1 = !t.sc1), X());
      }),
    ),
    n(
      `t-around`,
      `click`,
      r(() => {
        ((t.around = !t.around), t.around && (!t.w || t.w <= 0) && (t.w = Math.round(Math.min(P.doc.tileW * 0.8, Math.max(300, U(t).w)))), X());
      }),
    ),
    n(
      `t-agap`,
      `input`,
      r((e) => (t.aroundGap = +e.target.value)),
    ),
    n(
      `t-cap`,
      `change`,
      r((e) => {
        ((t.cap = +e.target.value || 0), t.cap && (!t.w || t.w <= 0) && (t.w = Math.round(Math.min(P.doc.tileW * 0.8, Math.max(300, U(t).w)))), X());
      }),
    ),
    n(
      `t-capf`,
      `change`,
      r((e) => {
        ((t.capFont = e.target.value || void 0), t.capFont && K(t.capFont).then(() => W()));
      }),
    ),
    n(
      `t-capc`,
      `input`,
      r((e) => (t.capColor = e.target.value)),
    ),
    n(
      `t-letter`,
      `input`,
      r((e) => (t.letter = +e.target.value)),
    ),
    n(
      `t-w`,
      `input`,
      r((e) => (t.w = +e.target.value)),
    ),
    n(
      `x-grad`,
      `change`,
      r((e) => {
        ((t.fx = t.fx || {}), (t.fx.grad = e.target.value), X());
      }),
    ),
    n(`x-c2`, `input`, i(`color2`)),
    n(`x-outline`, `input`, i(`outline`, Number)),
    n(`x-outline`, `change`, () => X()),
    n(`x-oc`, `input`, a(`ocolor`, `outline`)),
    n(`x-oc`, `change`, () => X()),
    n(`x-sx`, `input`, i(`shadowX`, Number)),
    n(`x-sy`, `input`, i(`shadowY`, Number)),
    n(`x-sx`, `change`, () => X()),
    n(`x-sy`, `change`, () => X()),
    n(`x-sc`, `input`, a(`scolor`, `shadow`)),
    n(`x-sc`, `change`, () => X()),
    n(`x-depth`, `input`, i(`depth`, Number)),
    n(`x-depth`, `change`, () => X()),
    n(`x-dang`, `input`, i(`dangle`, Number)),
    n(`x-dc`, `input`, a(`dcolor`, `depth`)),
    n(`x-dc`, `change`, () => X()),
    n(
      `x-warp`,
      `change`,
      r((e) => {
        ((t.fx = t.fx || {}), (t.fx.warp = e.target.value), t.fx.amount ?? (t.fx.amount = 30), X());
      }),
    ),
    n(`x-amt`, `input`, i(`amount`, Number)),
    n(`t-style`, `click`, () => t && ha(`style`, { style: Sa(t), preview: t.text.slice(0, 30) })),
    n(`t-styles`, `click`, () => {
      ((P.modal = `library`), (P.libTab = `style`), $());
    }),
    n(`o-shape`, `change`, (e) => {
      P.boxShape = e.target.value;
    }),
    n(`pg-add`, `click`, () => go(P.doc.cols)),
    P.doc.layout && os(e),
    e.querySelectorAll(`[data-pgmv]`).forEach((e) =>
      e.addEventListener(`click`, () => {
        let [t, n] = e.dataset.pgmv.split(`,`).map(Number);
        po(t, n);
      }),
    ),
    e.querySelectorAll(`[data-pgex]`).forEach((e) =>
      e.addEventListener(`click`, () => {
        let [t, n] = e.dataset.pgex.split(`,`);
        t === `long` ? Va(n + `-long`) : mo(+t, n);
      }),
    ),
    n(`pg-del`, `click`, () => _o(P.doc.cols)));
  let l = () => {
      t && t.type === `box` && (P.boxStyle = { fill: t.fill, stroke: t.stroke, sw: t.sw, sx: t.sx, sy: t.sy, sblur: t.sblur, scolor: t.scolor, radius: t.radius });
    },
    u = (e, n = (e) => e, i) =>
      r((r) => {
        ((t[e] = n(r.target.value)), l(), i && X());
      });
  (n(
    `b-shape`,
    `change`,
    r((e) => {
      ((t.shape = e.target.value), (P.boxShape = t.shape), X());
    }),
  ),
    n(`b-rad`, `input`, u(`radius`, Number)),
    n(`b-fill`, `input`, u(`fill`)),
    n(`b-fill`, `change`, () => X()),
    n(
      `b-nofill`,
      `click`,
      r(() => {
        ((t.fill = t.fill && t.fill !== `transparent` ? `transparent` : `#ffffff`), l(), X());
      }),
    ),
    e.querySelectorAll(`[data-bfill]`).forEach((e) =>
      e.addEventListener(
        `click`,
        r(() => {
          ((t.fill = e.dataset.bfill), l(), X());
        }),
      ),
    ),
    n(`b-sw`, `input`, u(`sw`, Number)),
    n(`b-sw`, `change`, () => X()),
    n(`b-stroke`, `input`, u(`stroke`)),
    n(
      `b-dash`,
      `click`,
      r(() => {
        ((t.dash = !t.dash), X());
      }),
    ),
    n(
      `b-sketch`,
      `click`,
      r(() => {
        ((t.sketch = !t.sketch), X());
      }),
    ),
    e.querySelectorAll(`[data-bsh]`).forEach((e) =>
      e.addEventListener(
        `click`,
        r(() => {
          let n = mn.find((t) => t[0] === e.dataset.bsh),
            r = n && n[2] ? n[2] : { sx: 0, sy: 0, sblur: 0 };
          (Object.assign(t, r), l(), X());
        }),
      ),
    ),
    n(`b-sx`, `input`, u(`sx`, Number)),
    n(`b-sy`, `input`, u(`sy`, Number)),
    n(`b-sb`, `input`, u(`sblur`, Number)),
    n(`b-sc`, `input`, u(`scolor`)),
    n(`b-photo`, `click`, () => t && pi(t)),
    n(`b-imgfill`, `click`, () => t && pi(t)),
    n(
      `b-nophoto`,
      `click`,
      r(() => {
        (t.layer && P.deadLayers.add(t.layer), (t.layer = void 0), X());
      }),
    ),
    n(
      `b-tile`,
      `input`,
      r((e) => (t.tile = +e.target.value)),
    ),
    n(
      `b-pz`,
      `input`,
      r((e) => (t.pz = e.target.value / 100)),
    ),
    n(
      `b-px`,
      `input`,
      r((e) => (t.px = +e.target.value)),
    ),
    n(
      `b-py`,
      `input`,
      r((e) => (t.py = +e.target.value)),
    ),
    e.querySelectorAll(`[data-glyph]`).forEach((e) =>
      e.addEventListener(`click`, () => {
        let n = A(`#t-text`);
        if (!n || !t) return;
        let r = n.selectionStart || n.value.length,
          i = n.selectionEnd || r;
        ((n.value = n.value.slice(0, r) + e.dataset.glyph + n.value.slice(i)),
          (n.selectionStart = n.selectionEnd = r + e.dataset.glyph.length),
          n.dispatchEvent(new Event(`input`)),
          n.focus());
      }),
    ),
    n(
      `t-fancy`,
      `change`,
      r((e) => {
        e.target.value && ((t.text = E(t.text, e.target.value)), delete t.tpl, X());
      }),
    ),
    n(`t-gly`, `click`, () => {
      ((P.modal = `glyphs`), (P.glyInto = !0), $());
    }),
    n(
      `t-und`,
      `click`,
      r(() => {
        ((t.underline = !t.underline), X());
      }),
    ),
    n(
      `t-hl`,
      `click`,
      r(() => {
        ((t.hl = t.hl ? `` : `#ff3b1f`), X());
      }),
    ),
    n(
      `t-hlc`,
      `input`,
      r((e) => {
        t.hl = e.target.value;
      }),
    ),
    n(
      `t-sx`,
      `input`,
      r((e) => (t.stretchX = +e.target.value)),
    ),
    n(
      `t-sy`,
      `input`,
      r((e) => (t.stretchY = +e.target.value)),
    ),
    n(
      `t-wob`,
      `input`,
      r((e) => (t.wobble = +e.target.value)),
    ),
    n(
      `t-box`,
      `click`,
      r(() => {
        ((t.boxOn = !t.boxOn),
          t.boxOn &&
            ((t.boxFill ??= `#ffffff`), (t.boxStroke ??= `#000000`), (t.boxSw ??= Math.max(2, Math.round(t.size / 12))), (t.boxPad ??= Math.round(t.size * 0.5))),
          X());
      }),
    ),
    n(
      `t-boxf`,
      `input`,
      r((e) => (t.boxFill = e.target.value)),
    ),
    n(
      `t-boxs`,
      `input`,
      r((e) => (t.boxStroke = e.target.value)),
    ),
    n(
      `t-boxt`,
      `click`,
      r(() => {
        ((t.boxFill = t.boxFill === `transparent` ? `#ffffff` : `transparent`), X());
      }),
    ),
    n(
      `t-boxsh`,
      `click`,
      r(() => {
        ((t.boxShadow = !t.boxShadow), X());
      }),
    ),
    n(
      `t-boxp`,
      `input`,
      r((e) => (t.boxPad = +e.target.value)),
    ),
    n(
      `t-boxw`,
      `input`,
      r((e) => (t.boxSw = +e.target.value)),
    ),
    n(
      `x-spray`,
      `input`,
      r((e) => {
        t.fx = t.fx || {};
        let n = !!t.fx.spray;
        ((t.fx.spray = +e.target.value), n !== !!t.fx.spray && X());
      }),
    ),
    n(
      `x-drips`,
      `click`,
      r(() => {
        ((t.fx = t.fx || {}), (t.fx.drips = !t.fx.drips), X());
      }),
    ),
    n(
      `x-glit`,
      `change`,
      r((e) => {
        ((t.fx = t.fx || {}), (t.fx.glitter = e.target.value || void 0), X());
      }),
    ),
    n(
      `x-hollow`,
      `click`,
      r(() => {
        ((t.fx = t.fx || {}), (t.fx.hollow = !t.fx.hollow), X());
      }),
    ),
    n(`x-glow`, `input`, i(`glow`, Number)),
    n(`x-glow`, `change`, () => X()),
    n(`x-gc`, `input`, a(`gcolor`, `glow`)),
    n(`x-gc`, `change`, () => X()),
    n(`x-bevel`, `input`, i(`bevel`, Number)),
    n(`x-bevel`, `change`, () => X()),
    n(`x-bc`, `input`, a(`bcolor`, `bevel`)),
    n(`x-bc`, `change`, () => X()),
    n(`x-bc2`, `input`, i(`bcolor2`)),
    n(`x-outline2`, `input`, i(`outline2`, Number)),
    n(`x-outline2`, `change`, () => X()),
    n(`x-oc2`, `input`, a(`ocolor2`, `outline2`)),
    n(`x-oc2`, `change`, () => X()),
    n(`x-sb`, `input`, i(`sblur`, Number)),
    e.querySelectorAll(`[data-form]`).forEach((e) =>
      e.addEventListener(`click`, () => {
        let t = yn(P.doc.tileW / 1080, P.fg === `#ffffff` ? `#111111` : P.fg).find((t) => t.key === e.dataset.form);
        t && mi(t, P.sel ? { x: P.sel.x + P.sel.w / 2, y: P.sel.y + P.sel.h / 2 } : null);
      }),
    ),
    e.querySelectorAll(`[data-tform]`).forEach((e) =>
      e.addEventListener(`click`, () => {
        let t = P.lib.find((t) => t.id === e.dataset.tform);
        t && mi(t, null);
      }),
    ),
    n(`f-save`, `click`, () => hi()));
  let d = (e) => {
      let t = P.doc;
      return e || Z() === 1 ? { x: 0, y: 0, w: t.W, h: t.H } : Q(N(P.curPost || 1, 1, Z()));
    },
    f = (e, t) =>
      e.type === `box` &&
      !e.wash &&
      !e.layer &&
      !e.fill2 &&
      !+e.sw &&
      (e.shape || `rect`) === `rect` &&
      (e.ground || e.name === `page ground` || e.name === `box`) &&
      e.x <= t.x + 1 &&
      e.y <= t.y + 1 &&
      e.x + e.w >= t.x + t.w - 1 &&
      e.y + e.h >= t.y + t.h - 1,
    p = (e) => B().filter((t) => f(t, e)),
    m = (e, t) => {
      if ((H(), t || Z() === 1)) {
        let t = { x: 0, y: 0, w: P.doc.W, h: P.doc.H },
          n = Z() > 1 ? Array.from({ length: Z() }, (e, t) => Q(t + 1)) : [t],
          r = new Set();
        (n.forEach((e) => p(e).forEach((e) => r.add(e))), p(t).forEach((e) => r.add(e)), (P.doc.items = B().filter((e) => !r.has(e))), (P.doc.bg = e));
      } else {
        let t = d(!1),
          n = p(t);
        e === null
          ? (P.doc.items = B().filter((e) => !n.includes(e)))
          : n.length
            ? ((n[n.length - 1].fill = e), (n[n.length - 1].ground = !0), (P.doc.items = B().filter((e) => !n.slice(0, -1).includes(e))))
            : B().unshift({
                id: M(`i`),
                type: `box`,
                name: `page ground`,
                ground: !0,
                shape: `rect`,
                x: t.x,
                y: t.y,
                w: t.w,
                h: t.h,
                fill: e,
                sw: 0,
                opacity: 1,
                visible: !0,
              });
      }
      (z(), W(), X());
    };
  (n(`p-noground`, `click`, (e) => {
    (Z() > 1 && !e.altKey ? m(null, !1) : m(`#ffffff`, !0),
      q(Z() > 1 && !e.altKey ? `colour taken off page ` + N(P.curPost || 1, 1, Z()) : `colour taken off every page`));
  }),
    n(`w-clear`, `click`, (e) => {
      let t = d(e.altKey),
        n = B().filter((n) => n.wash && (e.altKey || (n.x < t.x + t.w && n.x + n.w > t.x && n.y < t.y + t.h && n.y + n.h > t.y)));
      n.length ? (H(), (P.doc.items = B().filter((e) => !n.includes(e))), z(), W(), X()) : q(`no colour wash here`);
    }),
    e.querySelectorAll(`[data-pbg]`).forEach((e) => e.addEventListener(`click`, (t) => m(e.dataset.pbg, t.altKey))),
    n(`w-mode`, `change`, (e) => {
      ((P.washMode = e.target.value), Li(Ii(!1)) && Ri({ blend: P.washMode }));
    }),
    e.querySelectorAll(`[data-wash]`).forEach((e) =>
      e.addEventListener(`click`, (t) => {
        ((P.washColor = e.dataset.wash), Ri({ fill: e.dataset.wash, fill2: null }, t.altKey), X());
      }),
    ),
    e.querySelectorAll(`[data-wgrad]`).forEach((e) =>
      e.addEventListener(`click`, (t) => {
        let [n, r] = e.dataset.wgrad.split(`,`),
          i = Li(Ii(t.altKey));
        (Ri({ fill: n, fill2: r, gangle: (i && i.gangle) || 0, gtype: (i && i.gtype) || `linear` }, t.altKey), X());
      }),
    ));
  let h = () => !h.t && ((h.t = setTimeout(() => (h.t = 0), 600)), !0);
  (n(`w-c1`, `input`, (e) => {
    ((P.washColor = e.target.value), Ri({ fill: e.target.value }, !1, h()));
  }),
    n(`w-c2`, `input`, (e) => Ri({ fill2: e.target.value }, !1, h())),
    n(`w-grad`, `click`, () => {
      let e = Li(Ii(!1));
      (e && e.fill2 ? Ri({ fill2: null }) : Ri({ fill2: `#ffffff`, gtype: `linear`, gangle: 0 }), X());
    }),
    n(`w-lin`, `click`, () => {
      (Ri({ gtype: `linear` }), X());
    }),
    n(`w-rad`, `click`, () => {
      (Ri({ gtype: `radial` }), X());
    }),
    n(`w-ang`, `input`, (e) => Ri({ gangle: +e.target.value }, !1, h())),
    n(`w-op`, `input`, (e) => {
      ((P.washOp = e.target.value / 100), Li(Ii(!1)) && Ri({ opacity: P.washOp }, !1, h()));
    }),
    n(`i-xerox`, `click`, () => la(t, `xerox`)),
    n(`i-fry`, `click`, () => ai(t)),
    n(`i-torn`, `click`, () => oi(t)),
    n(`i-tape`, `click`, () => si(t)),
    n(`i-wall`, `click`, () => ci(t)),
    n(`i-bw`, `click`, () => la(t, `bw`)),
    n(`i-post`, `click`, () => la(t, `post`)),
    n(`i-glow`, `click`, () => la(t, `glow`)),
    n(`i-inv`, `click`, () => la(t, `inv`)),
    e.querySelectorAll(`[data-fun]`).forEach((e) => e.addEventListener(`click`, () => Oi(t, e.dataset.fun))));
  let g = () => {
    let e = +(A(`#i-gc`) || {}).value || 1,
      n = +(A(`#i-gr`) || {}).value || 1,
      r = +(A(`#i-gg`) || {}).value || 0;
    ((t.grid = e * n > 1 ? { cols: e, rows: n, gap: r, mirror: !!(t.grid && t.grid.mirror) } : null), t.grid || delete t.grid);
  };
  ([`i-gc`, `i-gr`, `i-gg`].forEach((e) =>
    n(
      e,
      `input`,
      r(() => g()),
    ),
  ),
    n(
      `i-gm`,
      `click`,
      r(() => {
        (g(), t.grid && (t.grid.mirror = !t.grid.mirror), X());
      }),
    ),
    n(`i-duo1`, `input`, (e) => {
      P.duoLo = e.target.value;
    }),
    n(`i-duo2`, `input`, (e) => {
      P.duoHi = e.target.value;
    }),
    n(`i-duo`, `click`, () => la(t, `duo`)),
    n(`i-asc-c`, `input`, (e) => {
      P.ascCols = +e.target.value;
    }),
    n(`i-asc-s`, `change`, (e) => {
      P.ascSet = e.target.value;
    }),
    n(`i-asc-i`, `click`, () => {
      ((P.ascInv = !P.ascInv), X());
    }),
    n(`i-asc`, `click`, () => Di(t)),
    n(`i-shamt`, `input`, (e) => {
      P.sharpAmt = +e.target.value;
    }),
    n(`i-sharp`, `click`, () => la(t, `sharp`)));
  let _ = () => [+A(`#i-lvb`).value, +A(`#i-lvg`).value, +A(`#i-lvw`).value];
  ([`i-lvb`, `i-lvg`, `i-lvw`].forEach((e) =>
    n(e, `input`, () => {
      if (!A(`#i-lvb`)) return;
      let [e, n, r] = _();
      (r <= e + 4 && (r = e + 5), (P.lvlVals = [e, n, r]), Mi(t, e, n, r));
    }),
  ),
    n(`i-lvreset`, `click`, () => Pi(t)));
  let v = () => [+A(`#i-hue`).value, +A(`#i-sat`).value];
  ([`i-hue`, `i-sat`].forEach((e) =>
    n(e, `input`, () => {
      if (!A(`#i-hue`)) return;
      let [e, n] = v();
      Ni(t, e, n);
    }),
  ),
    n(`i-lvauto`, `click`, () => {
      let e = t && t.layer && P.L.get(t.layer);
      if (!e) return;
      let n = (P.lvl && P.lvl.id === t.id ? P.lvl.orig : e.ctx.getImageData(0, 0, e.canvas.width, e.canvas.height)).data,
        r = new Uint32Array(256),
        i = 0;
      for (let e = 0; e < n.length; e += 4) n[e + 3] < 8 || (r[Math.round(0.299 * n[e] + 0.587 * n[e + 1] + 0.114 * n[e + 2])]++, i++);
      let a = 0,
        o = 0,
        s = 255;
      for (let e = 0; e < 256; e++)
        if (((a += r[e]), a > i * 0.005)) {
          o = e;
          break;
        }
      a = 0;
      for (let e = 255; e >= 0; e--)
        if (((a += r[e]), a > i * 0.005)) {
          s = e;
          break;
        }
      (s <= o + 4 && (s = o + 5), (P.lvlVals = [o, 1, s]), Mi(t, o, 1, s), X());
    }),
    n(`i-postn`, `change`, (e) => {
      P.posterN = +e.target.value;
    }),
    n(`i-crop`, `click`, () => Ui(t)),
    n(
      `i-flip`,
      `click`,
      r(() => (t.flipX = !t.flipX)),
    ),
    n(
      `i-bg`,
      `click`,
      r(() => {
        (ls(t, null, !0), X(), q(`the picture is the background of its post; move x and move y place it, crop shows the rest`));
      }),
    ),
    n(
      `i-px`,
      `input`,
      r((e) => (t.px = +e.target.value)),
    ),
    n(
      `i-py`,
      `input`,
      r((e) => (t.py = +e.target.value)),
    ),
    n(
      `i-whole`,
      `click`,
      r(() => {
        let e = P.L.get(t.layer);
        if (((t.cover = !1), (t.px = 0), (t.py = 0), e)) {
          let n = or(t, e.canvas);
          t.h = Math.round((t.w * n.h) / Math.max(1, n.w));
        }
        X();
      }),
    ),
    n(
      `i-pix`,
      `click`,
      r(() => {
        ((t.pixelated = !t.pixelated), X());
      }),
    ),
    n(
      `i-fit`,
      `click`,
      r(() => {
        let e = P.doc,
          n = t.w / t.h;
        n > e.tileW / e.tileH ? ((t.w = e.tileW), (t.h = Math.round(e.tileW / n))) : ((t.h = e.tileH), (t.w = Math.round(e.tileH * n)));
        let r = Q(vo({ x: t.x + t.w / 2, y: t.y + t.h / 2 }));
        ((t.x = Math.round(r.x + (e.tileW - t.w) / 2)), (t.y = Math.round(r.y + (e.tileH - t.h) / 2)));
      }),
    ),
    n(`i-sticker`, `click`, () => ma(18)),
    n(`i-shp`, `change`, (e) => {
      P.imgShape = e.target.value;
    }),
    n(`i-inshape`, `click`, () => ri(V(P.active), P.imgShape || `heart`)),
    n(`t-pic`, `click`, () => ar(V(P.active))),
    n(`i-rmflat`, `click`, () => t && gi(t)),
    n(`i-rmai`, `click`, () => t && bi(t)),
    n(`i-emb`, `click`, () => Ls(`item`)),
    n(
      `a-op`,
      `input`,
      r((e) => (t.opacity = e.target.value / 100)),
    ),
    n(`a-up`, `click`, () => Ks(1)),
    n(`a-down`, `click`, () => Ks(-1)),
    n(`a-dup`, `click`, () => qs()),
    n(
      `a-rot`,
      `input`,
      r((e) => {
        t.rot = +e.target.value;
      }),
    ),
    e.querySelectorAll(`[data-rot]`).forEach((e) =>
      e.addEventListener(
        `click`,
        r(() => {
          let n = +e.dataset.rot;
          ((t.rot = n === 0 ? 0 : (((+t.rot || 0) + n + 540) % 360) - 180), X());
        }),
      ),
    ),
    e.querySelectorAll(`[data-qsw]`).forEach((e) => e.addEventListener(`click`, (t) => Ys(e.dataset.qsw, t.shiftKey))),
    e.querySelectorAll(`[data-malign]`).forEach((e) => e.addEventListener(`click`, () => ec(e.dataset.malign))),
    n(`m-dup`, `click`, () => $s()),
    n(`m-del`, `click`, () => Qs()),
    n(`m-none`, `click`, () => {
      ((P.multi = []), (P.active = ``), X(), W());
    }),
    n(`a-raster`, `click`, () => nc()),
    n(`a-del`, `click`, () => tc()),
    n(`d-algo`, `change`, (e) => {
      ((P.dith.algo = e.target.value), X());
    }),
    n(`d-pal`, `change`, (e) => (P.dith.palette = e.target.value)),
    n(`d-px`, `input`, (e) => (P.dith.pixel = +e.target.value)),
    n(`d-con`, `input`, (e) => (P.dith.contrast = +e.target.value)),
    n(`d-bri`, `input`, (e) => (P.dith.brightness = +e.target.value)),
    n(`d-thr`, `input`, (e) => (P.dith.threshold = +e.target.value)),
    n(`d-smooth`, `input`, (e) => (P.dith.smooth = +e.target.value)),
    n(`d-grain`, `input`, (e) => (P.dith.grain = +e.target.value)),
    n(`d-item`, `click`, () => ca(V(P.active) || Un(!1))),
    n(`d-area`, `click`, () => ua(P.sel)),
    n(`d-all`, `click`, () => {
      confirm(`flatten everything into one dithered layer? texts become pixels. (undo brings them back)`) && ua(null, !0);
    }),
    n(`tr-load`, `click`, () => A(`#f-trace`).click()),
    n(`tr-op`, `input`, (e) => {
      ((P.doc.trace.opacity = e.target.value / 100), z(), W());
    }),
    n(`tr-vis`, `click`, () => {
      ((P.doc.trace.visible = !P.doc.trace.visible), z(), W(), X());
    }),
    n(`tr-del`, `click`, () => {
      (P.deadLayers.add(P.doc.trace.layer), (P.doc.trace = null), z(), W(), X());
    }),
    n(`l-paint`, `click`, () => {
      (H(), Hn(), W(), X());
    }),
    n(`l-img`, `click`, () => A(`#f-img`).click()),
    e.querySelectorAll(`[data-ly]`).forEach((e) => {
      ((e.onclick = (t) => {
        if (t.target.dataset.vis) return;
        let n = V(e.dataset.ly);
        (t.shiftKey && n && n.type !== `paint` ? Ur(n) : ((P.active = e.dataset.ly), (P.multi = [])), X(), W());
      }),
        (e.oncontextmenu = (t) => {
          (t.preventDefault(), (P.active = e.dataset.ly), X(), W(), Ws(t, V(P.active)));
        }),
        (e.ondragstart = (t) => {
          (t.dataTransfer.setData(`text/x-layer`, e.dataset.ly), (t.dataTransfer.effectAllowed = `move`), e.classList.add(`drag`));
        }),
        (e.ondragend = () => e.classList.remove(`drag`)),
        (e.ondragover = (t) => {
          if (![...t.dataTransfer.types].includes(`text/x-layer`)) return;
          t.preventDefault();
          let n = e.getBoundingClientRect(),
            r = t.clientY < n.top + n.height / 2;
          (e.classList.toggle(`above`, r), e.classList.toggle(`below`, !r));
        }),
        (e.ondragleave = () => e.classList.remove(`above`, `below`)),
        (e.ondrop = (t) => {
          (t.preventDefault(), e.classList.remove(`above`, `below`));
          let n = t.dataTransfer.getData(`text/x-layer`);
          if (!n || n === e.dataset.ly) return;
          let r = e.getBoundingClientRect(),
            i = t.clientY < r.top + r.height / 2,
            a = B(),
            o = V(n);
          (H(), a.splice(a.indexOf(o), 1));
          let s = a.indexOf(V(e.dataset.ly));
          (a.splice(i ? s + 1 : s, 0, o), (P.active = n), z(), W(), X());
        }));
    }),
    e.querySelectorAll(`[data-vis]`).forEach(
      (e) =>
        (e.onclick = () => {
          let t = V(e.dataset.vis);
          (H(), (t.visible = !t.visible), z(), W(), X());
        }),
    ),
    n(`sh-lib`, `click`, () => {
      ((P.modal = `library`), $());
    }),
    n(`sh-tpl`, `click`, () => wa()),
    n(`sh-font`, `click`, () => {
      (q(`upload only fonts you have a licence for: everyone in function-system will be able to use them`), A(`#f-font`).click());
    }),
    n(`sh-proj`, `click`, () => A(`#f-proj`).click()));
}
function po(e, t) {
  let n = P.doc,
    r = e + t;
  if (n.rows !== 1 || r < 1 || r > n.cols) return;
  H(
    B()
      .filter((e) => e.type === `paint`)
      .map((e) => e.layer),
  );
  let i = Q(e),
    a = Q(r),
    o = (r - e) * n.tileW,
    s = (e, t) => {
      let n = U(e),
        r = n.x + n.w / 2;
      return r >= t.x && r < t.x + t.w;
    },
    c = B().filter((e) => e.type !== `paint` && e.x != null && s(e, i)),
    l = B().filter((e) => e.type !== `paint` && e.x != null && s(e, a));
  if (
    (c.forEach((e) => (e.x += o)),
    l.forEach((e) => (e.x -= o)),
    B()
      .filter((e) => e.type === `paint`)
      .forEach((e) => {
        let t = P.L.get(e.layer);
        if (!t) return;
        let r = L(n.tileW, n.H),
          o = L(n.tileW, n.H);
        (r.getContext(`2d`).drawImage(t.canvas, i.x, 0, n.tileW, n.H, 0, 0, n.tileW, n.H),
          o.getContext(`2d`).drawImage(t.canvas, a.x, 0, n.tileW, n.H, 0, 0, n.tileW, n.H),
          t.ctx.clearRect(i.x, 0, n.tileW, n.H),
          t.ctx.clearRect(a.x, 0, n.tileW, n.H),
          t.ctx.drawImage(o, i.x, 0),
          t.ctx.drawImage(r, a.x, 0),
          R(e.layer));
      }),
    n.captions)
  ) {
    let t = n.captions[e],
      i = n.captions[r];
    ((n.captions[e] = i), (n.captions[r] = t));
  }
  ((P.curPost = r), z(), W(), X(), q(`page ` + e + ` is now page ` + r));
}
var mo = Ti(async function (e, t) {
    P.doc;
    let n = t === `jpg` ? `image/jpeg` : `image/png`,
      r = Pa() + `_page-` + e + `.` + t;
    try {
      P.saveHandle = await Ma(r);
    } catch {
      return;
    }
    let i = Ra(),
      a = Q(e),
      o = L(a.w, a.h),
      s = o.getContext(`2d`);
    (t === `jpg` && ((s.fillStyle = `#ffffff`), s.fillRect(0, 0, a.w, a.h)), s.drawImage(i, -a.x, -a.y), Na(await Ba(o, n, 0.92), r));
  }),
  ho = (e) => {
    let t = U(e);
    return t.x + t.w / 2;
  };
function go(e) {
  let t = P.doc;
  if (t.rows !== 1 || t.cols >= 10) {
    q(t.cols >= 10 ? `ten pages at most` : `pages work on a single row`);
    return;
  }
  H(
    B()
      .filter((e) => e.type === `paint`)
      .map((e) => e.layer),
  );
  let n = e * t.tileW,
    r = t.tileW * (t.cols + 1);
  if (
    (B().forEach((e) => {
      if (e.type === `paint`) {
        let i = P.L.get(e.layer);
        i ||= Pn(e.layer, t.W, t.H);
        let a = i.canvas,
          o = L(r, t.H),
          s = o.getContext(`2d`, { willReadFrequently: !0 });
        (s.drawImage(a, 0, 0, n, t.H, 0, 0, n, t.H),
          s.drawImage(a, n, 0, a.width - n, t.H, n + t.tileW, 0, a.width - n, t.H),
          (i.canvas = o),
          (i.ctx = o.getContext(`2d`, { willReadFrequently: !0 })),
          R(e.layer));
      } else e.x != null && ho(e) >= n && (e.x += t.tileW);
    }),
    t.captions)
  ) {
    let n = {};
    (Object.keys(t.captions).forEach((r) => {
      let i = +r;
      n[i > e ? i + 1 : i] = t.captions[r];
    }),
      (t.captions = n));
  }
  (t.format === `post45` && (t.format = `carousel`), (t.cols += 1), (t.W = r), (t.split = !0), Pr(), Lr(), W(), X(), J(), z(), q(`page ` + (e + 1) + ` added`));
}
function _o(e) {
  let t = P.doc;
  if (t.rows !== 1 || t.cols < 2) return;
  let n = (e - 1) * t.tileW,
    r = n + t.tileW,
    i = B().filter((e) => e.type !== `paint` && e.x != null && ho(e) >= n && ho(e) < r);
  if (i.length && !confirm(`page ` + e + ` has ` + i.length + ` layer(s) on it. remove the page and them? (undo brings them back)`)) return;
  H(
    B()
      .filter((e) => e.type === `paint`)
      .map((e) => e.layer),
  );
  let a = t.tileW * (t.cols - 1);
  if (
    (i.forEach((e) => {
      e.layer && P.deadLayers.add(e.layer);
    }),
    (t.items = B().filter((e) => !i.includes(e))),
    B().forEach((e) => {
      if (e.type === `paint`) {
        let i = P.L.get(e.layer);
        i ||= Pn(e.layer, t.W, t.H);
        let o = i.canvas,
          s = L(a, t.H),
          c = s.getContext(`2d`, { willReadFrequently: !0 });
        (c.drawImage(o, 0, 0, n, t.H, 0, 0, n, t.H),
          c.drawImage(o, r, 0, o.width - r, t.H, n, 0, o.width - r, t.H),
          (i.canvas = s),
          (i.ctx = s.getContext(`2d`, { willReadFrequently: !0 })),
          R(e.layer));
      } else e.x != null && ho(e) >= r && (e.x -= t.tileW);
    }),
    t.captions)
  ) {
    let n = {};
    (Object.keys(t.captions).forEach((r) => {
      let i = +r;
      i !== e && (n[i > e ? i - 1 : i] = t.captions[r]);
    }),
      (t.captions = n));
  }
  (--t.cols, (t.W = a), t.cols === 1 && ((t.split = !1), t.format === `carousel` && (t.format = `post45`)), Pr(), Lr(), W(), X(), J(), z(), q(`page ` + e + ` removed`));
}
var Z = () => (P.doc ? (P.doc.layout ? P.doc.pages : P.doc.cols * P.doc.rows) : 1);
function vo(e) {
  let t = P.doc;
  if (t.layout) {
    let n = N(Math.floor(e.y / (t.tileH + t.gap)), 0, t.rows - 1),
      r = N(Math.floor(e.x / t.tileW), 0, t.cols - 1),
      i = n * t.cols + r;
    return N(t.layout === `print` && t.facing ? i : i + 1, 1, t.pages);
  }
  let n = N(Math.floor(e.x / t.tileW), 0, t.cols - 1);
  return N(Math.floor(e.y / t.tileH), 0, t.rows - 1) * t.cols + n + 1;
}
function Q(e) {
  let t = P.doc;
  if (t.layout) return Fo(t, e);
  let n = e - 1,
    r = n % t.cols,
    i = Math.floor(n / t.cols);
  return { x: r * t.tileW, y: i * t.tileH, w: t.tileW, h: t.tileH };
}
var yo = { thumbs: {}, dirty: new Set(), t: 0 };
function bo(e) {
  if (((e = N(e, 1, Z())), e === P.curPost && P.zoomedSlide)) return;
  ((P.curPost = e), (P.zoomedSlide = !0), (P.active = ``), (P.multi = []), Pr(), Lr(), X());
  let t = document.querySelector(`#strip [data-sl="` + e + `"]`);
  t && t.scrollIntoView({ block: `nearest`, inline: `nearest` });
}
function xo(e) {
  return Jo(e, 220 / P.doc.tileW).toDataURL(`image/jpeg`, 0.8);
}
function So() {
  (yo.dirty.add(P.curPost || 1),
    clearTimeout(yo.t),
    (yo.t = setTimeout(() => {
      (yo.dirty.forEach((e) => {
        if (e <= Z()) {
          yo.thumbs[e] = xo(e);
          let t = document.querySelector(`#strip [data-sl="` + e + `"] img`);
          t && (t.src = yo.thumbs[e]);
        }
      }),
        yo.dirty.clear());
    }, 700)));
}
function Co() {
  yo.thumbs = {};
  for (let e = 1; e <= Z(); e++) yo.thumbs[e] = xo(e);
}
function wo() {
  let e = A(`#strip`);
  if (!e) return;
  if (!kr()) {
    e.innerHTML = ``;
    return;
  }
  Object.keys(yo.thumbs).length !== Z() && Co();
  let t = P.doc,
    n = N(P.curPost || 1, 1, Z()),
    r = !t.layout,
    i = r ? `post` : `slide`,
    a = !r || t.rows === 1;
  ((e.innerHTML =
    Vo()
      .map(
        (e) =>
          `<div class="sl` +
          (e === n ? ` on` : ``) +
          `" data-sl="` +
          e +
          `" draggable="true"><span class="no">` +
          e +
          `</span><img src="` +
          (yo.thumbs[e] || ``) +
          `" alt="" style="aspect-ratio:` +
          t.tileW +
          `/` +
          t.tileH +
          `"></div>`,
      )
      .join(``) +
    `<div class="slb">` +
    (a
      ? `<button class="btn small" id="sl-add" title="a new empty ` +
        i +
        ` after this one">+ ` +
        i +
        `</button><button class="btn small" id="sl-dup" title="a copy of this ` +
        i +
        ` after it">copy</button><button class="btn small" id="sl-del"` +
        (Z() < 2 ? ` disabled` : ``) +
        ` title="remove this ` +
        i +
        `">remove</button>`
      : ``) +
    `<button class="btn small" id="sl-all" title="all the ` +
    i +
    `s at once">see all</button><button class="btn small" id="sl-pv" title="full screen, from this slide (p)">preview</button></div>`),
    e.querySelectorAll(`[data-sl]`).forEach((e) => {
      let t = +e.dataset.sl;
      ((e.onclick = () => bo(t)),
        (e.oncontextmenu = (e) => {
          (e.preventDefault(),
            bo(t),
            a &&
              m(e.clientX, e.clientY, [
                { label: `new ` + i + ` after this`, fn: () => To(t) },
                { label: `copy this ` + i, fn: () => Eo(t) },
                {
                  label: r ? `move left` : `move up`,
                  fn: () => {
                    (Go(t, -1), (yo.thumbs = {}), (P.zoomedSlide = !1), bo(Math.max(1, t - 1)));
                  },
                },
                {
                  label: r ? `move right` : `move down`,
                  fn: () => {
                    (Go(t, 1), (yo.thumbs = {}), (P.zoomedSlide = !1), bo(Math.min(Z(), t + 1)));
                  },
                },
                `-`,
                { label: `remove this ` + i, fn: () => Do(t) },
              ]));
        }),
        a || (e.draggable = !1),
        (e.ondragstart = (n) => {
          a && (n.dataTransfer.setData(`text/x-slide`, String(t)), (n.dataTransfer.effectAllowed = `move`), e.classList.add(`drag`));
        }),
        (e.ondragend = () => e.classList.remove(`drag`)),
        (e.ondragover = (t) => {
          if (![...t.dataTransfer.types].includes(`text/x-slide`)) return;
          t.preventDefault();
          let n = e.getBoundingClientRect(),
            r = t.clientX < n.left + n.width / 2;
          (e.classList.toggle(`above`, r), e.classList.toggle(`below`, !r));
        }),
        (e.ondragleave = () => e.classList.remove(`above`, `below`)),
        (e.ondrop = (n) => {
          (n.preventDefault(), e.classList.remove(`above`, `below`));
          let r = +n.dataTransfer.getData(`text/x-slide`);
          if (!r || r === t) return;
          let i = e.getBoundingClientRect();
          Oo(r, n.clientX < i.left + i.width / 2 ? t : t + 1);
        }));
    }));
  let o = (t, n) => {
    let r = e.querySelector(`#` + t);
    r && (r.onclick = n);
  };
  (o(`sl-add`, () => To(n)),
    o(`sl-dup`, () => Eo(n)),
    o(`sl-del`, () => Do(n)),
    o(`sl-pv`, () => Zo(n)),
    o(`sl-all`, () => {
      if (r) {
        P.onePost = !1;
        try {
          localStorage.setItem(`xn.onePost`, `0`);
        } catch {}
      } else P.allSlides = !0;
      (Pr(), Lr(), J(), X());
    }));
}
function To(e) {
  P.doc.layout ? ko(e) : (go(e), (yo.thumbs = {}), (P.zoomedSlide = !1), bo(e + 1));
}
function Eo(e) {
  if (P.doc.layout) {
    jo(e);
    return;
  }
  let t = Cs(e);
  t
    ? q(t === `full` ? `ten posts at most` : `a grid cannot get a post in between`)
    : (z(), (yo.thumbs = {}), (P.zoomedSlide = !1), bo(e + 1), q(`post ` + e + ` copied`));
}
function Do(e) {
  if (P.doc.layout) {
    Ao(e);
    return;
  }
  let t = Z();
  (_o(e), Z() !== t && ((yo.thumbs = {}), (P.zoomedSlide = !1), bo(Math.min(e, Z()))));
}
function Oo(e, t) {
  let n = Vo();
  n.splice(e - 1, 1);
  let r = t > e ? t - 2 : t - 1;
  (n.splice(r, 0, e), Bo(n), (yo.thumbs = {}), (P.curPost = r + 1), (P.zoomedSlide = !1), bo(r + 1));
}
function ko(e) {
  (Uo(e), (yo.thumbs = {}), (P.zoomedSlide = !1), bo(e + 1));
}
function Ao(e) {
  let t = Z();
  (Wo(e), Z() !== t && ((yo.thumbs = {}), (P.zoomedSlide = !1), bo(Math.min(e, Z()))));
}
function jo(e) {
  let t = P.doc;
  if (Z() >= Po(t, t.facing)) {
    q(`no room for more slides`);
    return;
  }
  let n = Vo();
  (n.splice(e, 0, 0), Bo(n));
  let r = Q(e),
    i = Q(e + 1),
    a = i.y - r.y,
    o = i.x - r.x,
    s = Ho(e),
    c = [];
  (s.forEach((e) => {
    let t = JSON.parse(JSON.stringify(e));
    if (((t.id = M(`i`)), (t.x += o), (t.y += a), e.layer)) {
      let n = P.L.get(e.layer);
      if (n) {
        let e = M(`L`),
          r = Pn(e, n.canvas.width, n.canvas.height, n.kind);
        (r.ctx.drawImage(n.canvas, 0, 0), (r.photo = n.photo), (r.anim = n.anim), (r.src = n.src), (t.layer = e), R(e));
      }
    }
    c.push({ after: e, c: t });
  }),
    c.forEach(({ after: e, c: t }) => {
      let n = B().indexOf(e);
      B().splice(n + 1, 0, t);
    }),
    B().forEach((e) => {
      if (e.type !== `paint`) return;
      let t = P.L.get(e.layer);
      t && (t.ctx.drawImage(t.canvas, r.x, r.y, r.w, r.h, i.x, i.y, i.w, i.h), R(e.layer));
    }),
    z(),
    (yo.thumbs = {}),
    (P.zoomedSlide = !1),
    bo(e + 1),
    q(`slide ` + e + ` copied`));
}
var Mo = 3e4;
function No(e, t, n) {
  let r = Math.round(e.tileH * 0.07),
    i = e.layout === `print` && n ? 2 : 1,
    a = e.layout === `print` && n ? t + 1 : t,
    o = Math.max(1, Math.ceil(a / i));
  return { pages: t, facing: !!n, gap: r, cols: i, rows: o, W: i * e.tileW, H: o * e.tileH + (o - 1) * r, split: !0 };
}
function Po(e, t) {
  let n = e.tileH + Math.round(e.tileH * 0.07),
    r = Math.max(1, Math.floor((Mo + Math.round(e.tileH * 0.07)) / n));
  return e.layout === `print` && t ? r * 2 - 1 : r;
}
function Fo(e, t) {
  let n = e.layout === `print` && e.facing ? t : t - 1,
    r = n % e.cols,
    i = Math.floor(n / e.cols);
  return { x: r * e.tileW, y: i * (e.tileH + e.gap), w: e.tileW, h: e.tileH };
}
var Io = (e, t) => e.layout === `print` && e.facing && t % 2 == 0;
function Lo(e, t) {
  return e.mm ? (t / e.mm[0]) * e.tileW : 0;
}
function Ro(e, t) {
  let n = Fo(e, t),
    r = e.margins || { t: 0, b: 0, i: 0, o: 0 },
    i = Io(e, t),
    a = Lo(e, i ? r.o : r.i),
    o = Lo(e, i ? r.i : r.o);
  return { x: n.x + a, y: n.y + Lo(e, r.t), w: n.w - a - o, h: n.h - Lo(e, r.t) - Lo(e, r.b) };
}
function zo(e, t) {
  let n = Ro(e, t),
    r = e.colgrid || { n: 1, gutter: 0 },
    i = Math.max(1, r.n | 0),
    a = Lo(e, r.gutter || 0),
    o = (n.w - a * (i - 1)) / i,
    s = [];
  for (let e = 0; e < i; e++) {
    let t = n.x + e * (o + a);
    s.push(t, t + o);
  }
  return s;
}
function Bo(e, t) {
  yo.thumbs = {};
  let n = P.doc,
    r = { ...n },
    i = (e) => Q(e);
  H(
    B()
      .filter((e) => e.type === `paint`)
      .map((e) => e.layer),
  );
  let a = new Map();
  B().forEach((e) => {
    if (e.type === `paint` || e.x == null) return;
    let t = U(e),
      n = t.x + t.w / 2,
      r = t.y + t.h / 2;
    for (let t = 1; t <= Z(); t++) {
      let o = i(t);
      if (n >= o.x && n < o.x + o.w && r >= o.y && r < o.y + o.h) {
        a.set(e, t);
        break;
      }
    }
  });
  let o = {};
  for (let e = 1; e <= Z(); e++) o[e] = i(e);
  (Object.assign(n, t || {}),
    n.layout ? Object.assign(n, No(n, e.length, n.facing)) : ((n.cols = e.length), (n.rows = 1), (n.W = n.tileW * n.cols), (n.H = n.tileH), (n.split = n.cols > 1)));
  let s = [];
  if (
    (a.forEach((t, n) => {
      let r = e.indexOf(t);
      if (r < 0) {
        s.push(n);
        return;
      }
      let i = o[t],
        a = Q(r + 1);
      ((n.x += a.x - i.x), (n.y += a.y - i.y));
    }),
    s.forEach((e) => {
      e.layer && P.deadLayers.add(e.layer);
    }),
    (n.items = B().filter((e) => !s.includes(e))),
    B().forEach((t) => {
      if (t.type !== `paint`) return;
      let r = P.L.get(t.layer);
      if (!r) return;
      let i = r.canvas,
        a = L(n.W, n.H),
        s = a.getContext(`2d`, { willReadFrequently: !0 });
      (e.forEach((e, t) => {
        if (!e) return;
        let n = o[e],
          r = Q(t + 1);
        s.drawImage(i, n.x, n.y, n.w, n.h, r.x, r.y, Math.min(n.w, r.w), Math.min(n.h, r.h));
      }),
        (r.canvas = a),
        (r.ctx = a.getContext(`2d`, { willReadFrequently: !0 })),
        (i.width = 0),
        (i.height = 0),
        R(t.layer));
    }),
    r.captions)
  ) {
    let t = {};
    (e.forEach((e, n) => {
      e && r.captions[e] && (t[n + 1] = r.captions[e]);
    }),
      (n.captions = t));
  }
  (Pr(), W(), X(), J(), z());
}
var Vo = () => Array.from({ length: Z() }, (e, t) => t + 1);
function Ho(e) {
  let t = Q(e);
  return B().filter((e) => {
    if (e.type === `paint` || e.x == null) return !1;
    let n = U(e),
      r = n.x + n.w / 2,
      i = n.y + n.h / 2;
    return r >= t.x && r < t.x + t.w && i >= t.y && i < t.y + t.h;
  });
}
function Uo(e) {
  let t = P.doc,
    n = Po(t, t.facing);
  if (Z() >= n) {
    q(n + ` pages at most in this format`);
    return;
  }
  let r = Vo();
  (r.splice(e, 0, 0), Bo(r), (P.curPost = e + 1), q(`page ` + (e + 1) + ` added`));
}
function Wo(e) {
  if (Z() < 2) return;
  let t = Ho(e);
  (!t.length || confirm(`page ` + e + ` has ` + t.length + ` layer(s) on it. remove the page and them? (undo brings them back)`)) &&
    (Bo(Vo().filter((t) => t !== e)), q(`page ` + e + ` removed`));
}
function Go(e, t) {
  let n = e + t;
  if (n < 1 || n > Z()) return;
  let r = Vo();
  ((r[e - 1] = n), (r[n - 1] = e), Bo(r), (P.curPost = n), q(`page ` + e + ` is now page ` + n));
}
function Ko(e) {
  let t = P.doc;
  if (!!t.facing == !!e) return;
  let n = Po({ ...t, facing: e }, e);
  Z() > n ? q(`too many pages for that view`) : (Bo(Vo(), { facing: !!e }), Lr());
}
function qo(e) {
  let t = P.doc,
    n = Dn[e],
    r = Vo();
  if (!n.kind && !t.layout) return !1;
  let i = { format: e, tileW: n.tile[0], tileH: n.tile[1] };
  if (
    (n.kind
      ? Object.assign(i, {
          layout: n.kind,
          mm: n.mm || null,
          facing: t.layout === n.kind ? t.facing : n.kind === `print`,
          margins: t.margins || { t: 15, b: 20, i: 20, o: 15 },
          colgrid: t.colgrid || { n: 2, gutter: 5 },
        })
      : ((i.layout = null), (i.gap = 0)),
    n.kind)
  ) {
    let e = Po({ ...t, ...i }, i.facing);
    Bo(r.slice(0, e), i);
  } else {
    let t = e === `carousel` || e === `post45` || e === `square` ? r.slice(0, 10) : [1];
    (Bo(t, i), e === `post45` && t.length > 1 && (P.doc.format = `carousel`));
  }
  return (P.doc.layout || (delete P.doc.layout, delete P.doc.pages, delete P.doc.facing, delete P.doc.gap), Lr(), !0);
}
function Jo(e, t = 1, n = !0) {
  let r = P.doc,
    i = Q(e),
    a = L(Math.round(i.w * t), Math.round(i.h * t)),
    o = a.getContext(`2d`);
  (n && ((o.fillStyle = r.bg === `transparent` ? `#ffffff` : r.bg), o.fillRect(0, 0, a.width, a.height)), o.scale(t, t), o.translate(-i.x, -i.y), (P.sharpText = t > 1));
  try {
    ir(o, { exportMode: !0 });
  } finally {
    P.sharpText = !1;
  }
  return a;
}
var Yo = Ti(async function () {
  try {
    P.saveHandle = await Ma(Pa() + `.pdf`);
  } catch {
    return;
  }
  await Xo();
});
async function Xo() {
  let e = P.doc,
    t = Pa() + `.pdf`,
    { jsPDF: n } = await a(async () => {
      let { jsPDF: e } = await import(`./jspdf.es.min.js`);
      return { jsPDF: e };
    }, []),
    r = e.layout === `print`,
    i = r ? [e.mm[0], e.mm[1]] : [e.tileW * 0.75, e.tileH * 0.75],
    o = new n({ unit: r ? `mm` : `pt`, format: i, orientation: i[0] > i[1] ? `landscape` : `portrait`, compress: !0 }),
    s = Z();
  for (let e = 1; e <= s; e++) {
    window.fsLoad && window.fsLoad.set && window.fsLoad.set(e / s);
    let t = Jo(e, r ? 2 : 1.25);
    (e > 1 && o.addPage(i, i[0] > i[1] ? `landscape` : `portrait`),
      o.addImage(t.toDataURL(`image/jpeg`, 0.92), `JPEG`, 0, 0, i[0], i[1], void 0, `FAST`),
      await new Promise((e) => setTimeout(e, 0)));
  }
  Na(o.output(`blob`), t);
}
function Zo(e = 1, t = !1) {
  let n = P.doc,
    r = N(e, 1, Z()),
    i = document.createElement(`div`);
  ((i.className = `present` + (t ? ` embedded` : ``)), document.body.appendChild(i));
  let a = () => Math.min(2, Math.max(1, (Math.max(screen.width, innerWidth) * devicePixelRatio) / n.tileW)),
    o = {},
    s = () => {
      i.innerHTML = ``;
      let e = o[r] || (o[r] = Jo(r, a()));
      i.appendChild(e);
      let n = document.createElement(`span`);
      if (((n.className = `pn`), (n.textContent = r + ` / ` + Z()), i.appendChild(n), t)) {
        let e = document.createElement(`div`);
        ((e.className = `pvbar`),
          (e.innerHTML =
            `<span>` +
            j((P.meta && P.meta.name) || ``) +
            `</span><button data-pv="prev">‹</button><button data-pv="next">›</button><button data-pv="fs">full screen</button><button data-pv="copy">copy link</button>` +
            (t === `shared` ? `` : `<a href="?id=` + encodeURIComponent(Tn) + `">edit</a>`)),
          (e.onclick = (e) => {
            e.stopPropagation();
            let n = e.target.dataset.pv;
            (n === `prev` && l(-1),
              n === `next` && l(1),
              n === `fs` && i.requestFullscreen && i.requestFullscreen().catch(() => {}),
              n === `copy` && $o(location.href.split(`#`)[0], t === `shared`));
          }),
          i.appendChild(e));
      }
      setTimeout(() => {
        r < Z() && !o[r + 1] && (o[r + 1] = Jo(r + 1, a()));
      }, 60);
    },
    c = () => {
      (t || (removeEventListener(`keydown`, u, !0), i.remove()), document.fullscreenElement && document.exitFullscreen().catch(() => {}));
    },
    l = (e) => {
      let t = N(r + e, 1, Z());
      t !== r && ((r = t), s());
    },
    u = (e) => {
      if (e.key === `Escape`) c();
      else if ([`ArrowRight`, `ArrowDown`, ` `, `PageDown`, `Enter`].includes(e.key)) l(1);
      else if ([`ArrowLeft`, `ArrowUp`, `PageUp`, `Backspace`].includes(e.key)) l(-1);
      else if (e.key === `f` && t && i.requestFullscreen) i.requestFullscreen().catch(() => {});
      else return;
      (e.preventDefault(), e.stopPropagation());
    };
  (addEventListener(`keydown`, u, !0),
    (i.onclick = (e) => l(e.clientX < innerWidth / 3 ? -1 : 1)),
    t ||
      (document.addEventListener(`fullscreenchange`, function e() {
        document.fullscreenElement || (document.removeEventListener(`fullscreenchange`, e), i.isConnected && c());
      }),
      i.requestFullscreen && i.requestFullscreen().catch(() => {})),
    s());
}
function Qo() {
  document.fullscreenElement
    ? document.exitFullscreen().catch(() => {})
    : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => q(`this browser does not allow full screen here`));
}
document.addEventListener(`fullscreenchange`, () => {
  document.body.classList.toggle(`fullwork`, document.fullscreenElement === document.documentElement);
  try {
    J();
  } catch {}
});
async function $o(e, t) {
  try {
    (await navigator.clipboard.writeText(e), q(t ? `link copied: anyone with it can see the slides` : `link copied: whoever is in function-system can open it`));
  } catch {
    prompt(`the link`, e);
  }
}
var es = (e) => location.origin + location.pathname + `?share=` + e;
async function ts() {
  let e = (P.meta && P.meta.share) || {},
    t =
      e.token && e.token.length >= 20
        ? e.token
        : Array.from(crypto.getRandomValues(new Uint8Array(18)))
            .map((e) => e.toString(16).padStart(2, `0`))
            .join(``);
  (await Za({ share: { on: !0, token: t } })) ? ($o(es(t), !0), X()) : ((P.meta.share = e), X());
}
async function ns() {
  let e = (P.meta && P.meta.share) || {};
  (await Za({ share: { on: !1, token: `` } }))
    ? (q(`sharing turned off: the link no longer opens; sharing again makes a new link`), X())
    : ((P.meta.share = e), X(), q(`sharing could not be turned off: try again`));
}
var rs = () => location.origin + location.pathname + `?id=` + encodeURIComponent(Tn) + `&view=1`,
  is = Ti(async function () {
    let e = P.doc,
      t = Pa() + `.html`;
    try {
      P.saveHandle = await Ma(t);
    } catch {
      return;
    }
    let n = Math.min(1, 1920 / e.tileW),
      r = [];
    for (let e = 1; e <= Z(); e++)
      (window.fsLoad && window.fsLoad.set && window.fsLoad.set(e / Z()), r.push(Jo(e, n).toDataURL(`image/jpeg`, 0.86)), await new Promise((e) => setTimeout(e, 0)));
    let i = j((P.meta && P.meta.name) || `slides`),
      a =
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>` +
        i +
        `</title><style>html,body{margin:0;height:100%;background:#000;color:#888;font:12px system-ui,sans-serif}#s{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}#s img{max-width:100vw;max-height:100vh;display:block}#n{position:fixed;right:14px;bottom:10px}#h{position:fixed;left:14px;bottom:10px}</style></head><body><div id="s"><img id="i" alt=""></div><span id="h">` +
        i +
        ` · arrows or click to go on, f for full screen</span><span id="n"></span><script>var S=` +
        JSON.stringify(r) +
        `,i=0;function sh(){document.getElementById("i").src=S[i];document.getElementById("n").textContent=(i+1)+" / "+S.length;}function go(k){i=Math.max(0,Math.min(S.length-1,i+k));sh();}document.onkeydown=function(e){if(["ArrowRight","ArrowDown"," ","PageDown"].indexOf(e.key)>=0)go(1);else if(["ArrowLeft","ArrowUp","PageUp"].indexOf(e.key)>=0)go(-1);else if(e.key=="f"&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();};document.onclick=function(e){go(e.clientX<innerWidth/3?-1:1);};sh();<\/script></body></html>`;
    Na(new Blob([a], { type: `text/html` }), t);
  });
function as() {
  let e = P.doc,
    t = e.layout === `print`,
    n = Z(),
    r = e.margins || {},
    i = e.colgrid || {},
    a = (e, t, n, r, i = 1) => `<input type="number" id="` + e + `" value="` + t + `" min="` + n + `" max="` + r + `" step="` + i + `" style="width:54px">`,
    o =
      `<div class="sec"><h3>` +
      (t ? `pages` : `slides`) +
      ` <span><button class="btn small" id="lp-add" title="add one at the end">+ ` +
      (t ? `page` : `slide`) +
      `</button></span></h3>`;
  return (
    t &&
      (o +=
        `<div class="row"><button class="btn small" id="lp-facing" aria-pressed="` +
        !!e.facing +
        `">` +
        (e.facing ? `facing pages: on` : `facing pages: off`) +
        `</button><span class="hint">` +
        Dn[e.format].label +
        `, ` +
        e.mm[0] +
        ` × ` +
        e.mm[1] +
        ` mm</span></div>`),
    kr() ||
      (o +=
        `<div class="pglist">` +
        Vo()
          .map(
            (e) =>
              `<div class="row"><label>` +
              (t ? `page ` : `slide `) +
              e +
              `</label><button class="btn small" data-lpgo="` +
              e +
              `" title="show it">see</button><button class="btn small" data-lpmv="` +
              e +
              `,-1"` +
              (e === 1 ? ` disabled` : ``) +
              ` title="move it one place earlier">←</button><button class="btn small" data-lpmv="` +
              e +
              `,1"` +
              (e === n ? ` disabled` : ``) +
              ` title="move it one place later">→</button><button class="btn small" data-lpins="` +
              e +
              `" title="a new empty one after it">+</button><button class="btn small" data-lpdel="` +
              e +
              `"` +
              (n < 2 ? ` disabled` : ``) +
              ` title="remove it">−</button><button class="btn small" data-lpimg="` +
              e +
              `" title="a picture filling the whole page">img</button></div>`,
          )
          .join(``) +
        `</div>`),
    t &&
      (o +=
        `<h3 style="margin-top:12px">margins and columns, mm</h3><div class="mgrid"><label>top</label>` +
        a(`lm-t`, r.t, 0, 100, 0.5) +
        `<label>bottom</label>` +
        a(`lm-b`, r.b, 0, 100, 0.5) +
        `<label>` +
        (e.facing ? `inside` : `left`) +
        `</label>` +
        a(`lm-i`, r.i, 0, 100, 0.5) +
        `<label>` +
        (e.facing ? `outside` : `right`) +
        `</label>` +
        a(`lm-o`, r.o, 0, 100, 0.5) +
        `<label>columns</label>` +
        a(`lm-n`, i.n, 1, 12) +
        `<label>gutter</label>` +
        a(`lm-g`, i.gutter, 0, 50, 0.5) +
        `</div>`),
    (o +=
      `<div class="row" style="margin-top:8px"><button class="btn p" id="lp-pdf">export pdf</button>` +
      (t ? `` : `<button class="btn" id="lp-present">preview</button>`) +
      `</div>` +
      (t
        ? ``
        : `<h3 style="margin-top:12px">share</h3>` +
          (P.meta && P.meta.share && P.meta.share.on
            ? `<div class="row"><button class="btn p small" id="lp-share">copy public link</button><a class="btn small" href="` +
              es(P.meta.share.token) +
              `" target="_blank">open it</a><button class="btn small" id="lp-unshare">stop sharing</button></div>`
            : `<div class="row"><button class="btn p small" id="lp-share">share by link</button></div>`) +
          `<div class="row"><button class="btn small" id="lp-link" title="a page with only the slides, for whoever is in function-system">team preview link</button><button class="btn small" id="lp-html" title="one html file with the slides, to send to anyone">export html</button></div>`) +
      `</div>`),
    o
  );
}
function os(e) {
  let t = P.doc,
    n = (t, n, r) => {
      let i = e.querySelector(`#` + t);
      i && i.addEventListener(n, r);
    };
  (n(`lp-add`, `click`, () => Uo(Z())),
    n(`lp-facing`, `click`, () => Ko(!t.facing)),
    n(`lp-pdf`, `click`, () => Yo()),
    n(`lp-present`, `click`, () => Zo(P.curPost || 1)),
    n(`lp-link`, `click`, () => $o(rs())),
    n(`lp-share`, `click`, () => (P.meta && P.meta.share && P.meta.share.on ? $o(es(P.meta.share.token), !0) : ts())),
    n(`lp-unshare`, `click`, () => ns()),
    n(`lp-html`, `click`, () => is()),
    e.querySelectorAll(`[data-lpgo]`).forEach((e) => e.addEventListener(`click`, () => Ir(+e.dataset.lpgo))),
    e.querySelectorAll(`[data-lpmv]`).forEach((e) =>
      e.addEventListener(`click`, () => {
        let [t, n] = e.dataset.lpmv.split(`,`).map(Number);
        Go(t, n);
      }),
    ),
    e.querySelectorAll(`[data-lpins]`).forEach((e) => e.addEventListener(`click`, () => Uo(+e.dataset.lpins))),
    e.querySelectorAll(`[data-lpdel]`).forEach((e) => e.addEventListener(`click`, () => Wo(+e.dataset.lpdel))),
    e.querySelectorAll(`[data-lpimg]`).forEach((e) => e.addEventListener(`click`, () => ds(+e.dataset.lpimg))));
  let r = (e, r, i) =>
    n(e, `change`, (e) => {
      let n = Math.max(0, +e.target.value || 0);
      ((t[i] = t[i] || {}), (t[i][r] = i === `colgrid` && r === `n` ? Math.max(1, Math.round(n)) : n), z(), W());
    });
  (r(`lm-t`, `t`, `margins`), r(`lm-b`, `b`, `margins`), r(`lm-i`, `i`, `margins`), r(`lm-o`, `o`, `margins`), r(`lm-n`, `n`, `colgrid`), r(`lm-g`, `gutter`, `colgrid`));
}
function ss(e) {
  let t = P.doc,
    n = Z(),
    r = Vo().map((e) => Q(e));
  if (
    (I.save(),
    (I.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--stage`).trim() || `#f0f0f0`),
    (I.globalAlpha = 0.86),
    I.beginPath(),
    I.rect(0, 0, t.W, t.H),
    r.forEach((e) => {
      (I.moveTo(e.x, e.y), I.lineTo(e.x, e.y + e.h), I.lineTo(e.x + e.w, e.y + e.h), I.lineTo(e.x + e.w, e.y), I.closePath());
    }),
    I.fill(`evenodd`),
    I.restore(),
    I.save(),
    (I.lineWidth = Math.max(1, e)),
    r.forEach((e, t) => {
      ((I.strokeStyle = `rgba(0,0,0,0.25)`), I.strokeRect(e.x, e.y, e.w, e.h));
    }),
    t.layout === `print`)
  )
    for (let e = 1; e <= n; e++) {
      let n = Ro(t, e);
      ((I.strokeStyle = `#ff2fa8`), I.strokeRect(n.x, n.y, n.w, n.h));
      let r = zo(t, e);
      r.length > 2 &&
        ((I.strokeStyle = `#8a5cff`),
        I.beginPath(),
        r.slice(1, -1).forEach((e) => {
          (I.moveTo(e, n.y), I.lineTo(e, n.y + n.h));
        }),
        I.stroke());
    }
  ((I.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--mute`).trim() || `#888`),
    (I.font = Math.round(13 * e) + `px Inter Tight, system-ui, sans-serif`),
    (I.textBaseline = `top`),
    r.forEach((n, r) => {
      let i = String(r + 1),
        a = I.measureText(i).width;
      I.fillText(i, Io(t, r + 1) || t.layout !== `print` || !t.facing ? n.x + 2 * e : n.x + n.w - a - 2 * e, n.y + n.h + 6 * e);
    }),
    I.restore());
}
async function cs(e, t) {
  let n = await ea(e, `background ` + t);
  n && (ls(n, t, !0), z(), W(), X(), q(`background of post ` + t + `: cut to the post, move x and move y place it, crop shows the rest`));
}
function ls(e, t, n) {
  n || H();
  let r = Q(t || vo({ x: e.x + e.w / 2, y: e.y + e.h / 2 }));
  (Object.assign(e, { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h), cover: !0, px: 0, py: 0, pixelated: !1 }), delete e.grid);
  let i = B(),
    a = i.indexOf(e);
  a >= 0 && i.splice(a, 1);
  let o = 0;
  for (; o < i.length && (i[o].ground || i[o].wash);) o++;
  (i.splice(o, 0, e), (P.active = e.id));
}
function us(e) {
  let t = document.createElement(`input`);
  ((t.type = `file`),
    (t.accept = `image/*,.heic,.heif`),
    (t.onchange = () => {
      let n = t.files[0];
      n && cs(n, e);
    }),
    t.click());
}
function ds(e) {
  let t = document.createElement(`input`);
  ((t.type = `file`),
    (t.accept = `image/*,.heic,.heif`),
    (t.onchange = () => {
      let n = t.files[0];
      n && cs(n, e);
    }),
    t.click());
}
function fs() {
  let e = A(`#cap`),
    t = P.doc;
  if (!P.capOpen || !t) {
    e && e.remove();
    return;
  }
  (e || ((e = document.createElement(`div`)), (e.id = `cap`), (e.className = `cap`), document.body.appendChild(e)), (t.captions = t.captions || {}));
  let n = Z();
  P.capPost = N(P.capPost || 1, 1, n);
  let r = t.captions[P.capPost] || ``;
  ((e.innerHTML =
    `<div class="cap-h"><span>caption</span><span><button class="btn small" id="cap-copy">copy</button><button class="btn small" id="cap-x">close</button></span></div>` +
    (n > 1
      ? `<div class="cap-p">` +
        Array.from(
          { length: n },
          (e, n) =>
            `<button data-cp="` +
            (n + 1) +
            `" aria-pressed="` +
            (P.capPost === n + 1) +
            `" title="post ` +
            (n + 1) +
            `">` +
            (n + 1) +
            (t.captions[n + 1] ? `·` : ``) +
            `</button>`,
        ).join(``) +
        `</div>`
      : ``) +
    `<textarea id="cap-t" placeholder="` +
    (n > 1 ? `caption for post ` + P.capPost : `caption`) +
    `">` +
    j(r) +
    `</textarea><div class="hint" id="cap-n">` +
    r.length +
    ` / 2200</div>`),
    (A(`#cap-x`, e).onclick = () => {
      ((P.capOpen = !1), fs(), J());
    }),
    (A(`#cap-copy`, e).onclick = async () => {
      try {
        (await navigator.clipboard.writeText(A(`#cap-t`).value), q(`caption copied`));
      } catch {
        A(`#cap-t`).select();
      }
    }),
    e.querySelectorAll(`[data-cp]`).forEach(
      (e) =>
        (e.onclick = () => {
          ((P.capPost = +e.dataset.cp), fs());
        }),
    ),
    (A(`#cap-t`, e).oninput = (e) => {
      ((t.captions[P.capPost] = e.target.value), (A(`#cap-n`).textContent = e.target.value.length + ` / 2200`), z());
    }));
}
function ps(e, t, n) {
  let r = L(e, t),
    i = r.getContext(`2d`),
    a = [`#1a2bff`, `#3445ff`, `#1222e0`, `#4d5aff`],
    o = 0;
  for (let e of String(n || ``)) o = (o * 31 + e.charCodeAt(0)) >>> 0;
  if (
    ((i.fillStyle = a[o % a.length]),
    i.fillRect(0, 0, e, t),
    (i.strokeStyle = `rgba(255,255,255,0.55)`),
    (i.lineWidth = Math.max(1, Math.round(Math.min(e, t) / 300))),
    i.strokeRect(i.lineWidth / 2, i.lineWidth / 2, e - i.lineWidth, t - i.lineWidth),
    n)
  ) {
    let r = Math.round(Math.max(14, Math.min(e, t) / 16));
    ((i.font = r + `px "General Sans", "Inter Tight", sans-serif`),
      (i.textAlign = `center`),
      (i.textBaseline = `middle`),
      (i.fillStyle = `#ffffff`),
      i.fillText(n + `: double click or drop`, e / 2, t / 2, e - r));
  }
  return r;
}
function ms(e, t, n, r) {
  t.forEach((t) => {
    (e.save(),
      (e.strokeStyle = t.color || `#161513`),
      (e.lineWidth = t.lw || 2),
      t.dash && e.setLineDash(t.dash),
      t.kind === `rule`
        ? (e.beginPath(), e.moveTo(n + t.x1, r + t.y1), e.lineTo(n + t.x2, r + t.y2), e.stroke())
        : (t.kind === `box` || (t.kind === `image` && t.frame)) && e.strokeRect(n + t.x, r + t.y, t.w, t.h),
      e.restore());
  });
}
function hs(e, t, n, r, i) {
  let a = P.doc,
    o = Math.round(t + e.x),
    s = Math.round(n + e.y),
    c = Math.round(e.w || 0),
    l = Math.round(e.h || 0);
  if (e.kind === `image`) {
    if (r) {
      let t = JSON.parse(JSON.stringify(r));
      if ((Object.assign(t, { x: o, y: s, w: c, h: l }), t.type === `image`)) ((t.cover = !0), (t.placeholder = !1), e.grid ? (t.grid = { ...e.grid }) : delete t.grid);
      else if (vn.includes(t.shape)) {
        let e = Math.min(c, l);
        Object.assign(t, { x: Math.round(o + (c - e) / 2), y: Math.round(s + (l - e) / 2), w: e, h: e });
      }
      return t;
    }
    let t = M(`L`);
    return (
      Pn(t, c, l).ctx.drawImage(ps(c, l, e.label), 0, 0),
      R(t),
      { id: M(`i`), type: `image`, name: `image`, layer: t, x: o, y: s, w: c, h: l, opacity: 1, visible: !0, placeholder: !0, ...(e.grid ? { grid: { ...e.grid } } : {}) }
    );
  }
  if (e.kind === `fbox`)
    return {
      id: M(`i`),
      type: `box`,
      ...(e.x <= 0 && e.y <= 0 && e.w >= a.tileW - 1 && e.h >= a.tileH - 1 && !e.fill2 && !e.sw ? { name: `page ground`, ground: !0 } : { name: `box` }),
      shape: e.shape || `rect`,
      x: o,
      y: s,
      w: c,
      h: l,
      fill: e.fill,
      fill2: e.fill2,
      gangle: e.gangle,
      stroke: e.stroke,
      sw: Math.round(e.sw || 0),
      sx: e.sx,
      sy: e.sy,
      sblur: e.sblur,
      scolor: e.scolor,
      opacity: e.opacity == null ? 1 : e.opacity,
      visible: !0,
    };
  if (e.kind !== `text`) return null;
  let u = {
    id: M(`i`),
    type: `text`,
    name: `text`,
    tpl: 1,
    x: o,
    y: s,
    w: c,
    text: e.text,
    font: e.font,
    size: Math.round(e.size),
    weight: e.weight || 400,
    italic: !!e.italic,
    color: e.color,
    align: e.align || `left`,
    lh: e.lh || 1.2,
    letter: Math.round((e.letter || 0) * 10) / 10,
    upper: !!e.upper,
    underline: !!e.underline,
    hl: e.hl || ``,
    opacity: 1,
    visible: !0,
    fx: JSON.parse(JSON.stringify(e.fx || {})),
    ...(e.extra ? JSON.parse(JSON.stringify(e.extra)) : {}),
  };
  return (r && vs(u, e.text, e.x, r, i), u);
}
function gs(e, t, n) {
  let r = P.doc,
    i = e.size || 20,
    a = e.lh || 1.2,
    o = e.w || r.tileW * 0.93 - t;
  return Math.max(4, o / (i * 0.52)) * Math.max(1, Math.floor(Math.max(i * a, r.tileH * 0.96 - n) / (i * a)));
}
function _s(e, t, n, r) {
  let i = String(e.text || ``).length,
    a = String(r.text || ``).length,
    o = e.size || 20,
    s = N((P.doc.tileH * 0.016) / o, 0.3, 1),
    c = Math.min(1, Math.max(Math.sqrt((i + 8) / (a + 8)), s), Math.sqrt(gs(e, t, n) / Math.max(1, a)));
  return c < s * 0.98 ? 0 : c;
}
function vs(e, t, n, r, i) {
  let a = String(t || ``).length,
    o = String(r.text || ``).length,
    s = i || N(Math.sqrt((a + 8) / (o + 8)), 0.35, 1),
    c = e.size;
  if (((e.id = r.id), (e.text = r.text), (e.size = Math.max(6, Math.round(c * s))), delete e.runs, delete e.tpl, r.runs && r.runs.length)) {
    let t = e.size / Math.max(1, r.size || e.size);
    ((e.runs = JSON.parse(JSON.stringify(r.runs))),
      e.runs.forEach((e) => {
        e.size &&= Math.max(4, Math.round(e.size * t));
      }));
  }
  (!e.w && o > a * 2 && e.align === `left` && (e.w = Math.round(P.doc.tileW * 0.93 - n)), r.link && (e.link = r.link));
}
function ys(e, t, n, r, i) {
  let a = new Map(),
    o = new Map(),
    s = e.filter((e) => e.type === `text` && !e.tpl && !Rt(e.text) && String(e.text || ``).trim()),
    c = e.filter((e) => bs(e, t)).sort((e, t) => t.w * t.h - e.w * e.h),
    l = [],
    u = (e) => String(e.text || ``).length + 5,
    d = (e) => {
      let t = e.slice().sort((e, t) => (t.size || 0) - (e.size || 0) || e.y - t.y),
        n = new Map();
      return (t.forEach((e, r) => n.set(e, t.length > 1 ? r / (t.length - 1) : 0)), n);
    },
    f = d(s),
    p = d(n);
  (s.forEach((e) =>
    n.forEach((n) => {
      let r = _s(n, n.x - (i ? t.x : 0), n.y - (i ? t.y : 0), e);
      r && l.push([2 * Math.abs(f.get(e) - p.get(n)) + 0.6 * Math.abs(Math.log(u(e) / u(n))) - Math.log(r), e, n, r]);
    }),
  ),
    l.sort((e, t) => e[0] - t[0]));
  let m = new Set();
  (l.forEach(([e, t, n, r]) => {
    e > 3 || m.has(t) || a.has(n) || (m.add(t), a.set(n, t), o.set(n, r));
  }),
    r
      .slice()
      .sort((e, t) => t.w * t.h - e.w * e.h)
      .forEach((e, t) => {
        c[t] && a.set(e, c[t]);
      }));
  let h = new Set(a.values());
  return { pour: a, fit: o, moved: h, kept: s.filter((e) => !h.has(e)).length + c.filter((e) => !h.has(e)).length };
}
var bs = (e, t) => !e.placeholder && ((e.type === `image` && e.name !== `text pixels` && e.w * e.h >= 0.04 * t.w * t.h) || (e.type === `box` && e.layer && !e.tile)),
  xs = (e) => e.ground || e.placeholder || (e.type === `text` && (e.tpl || Rt(e.text))) || (e.type === `box` && !e.layer && e.name === `box`);
async function Ss(e, t, n, r, i) {
  let a = P.doc,
    o = Q(r),
    s = Ho(r),
    c = Kt(e, a.tileW, a.tileH, n),
    l = new Map(),
    u = s,
    d = 0,
    f = new Map(),
    p = B().find((e) => e.type === `paint` && e.name === `lines`);
  if (i === `replace`)
    B().forEach((e) => {
      e.type === `paint` && P.L.get(e.layer) && (P.L.get(e.layer).ctx.clearRect(o.x, o.y, o.w, o.h), R(e.layer));
    });
  else {
    let e = ys(
      s,
      o,
      c.filter((e) => e.kind === `text`),
      c.filter((e) => e.kind === `image`),
    );
    (e.pour.forEach((e, t) => l.set(t, e)),
      (f = e.fit),
      (d = e.kept),
      (u = s.filter((t) => e.moved.has(t) || xs(t))),
      p && P.L.get(p.layer) && (P.L.get(p.layer).ctx.clearRect(o.x, o.y, o.w, o.h), R(p.layer)));
  }
  let m = new Set(l.values());
  (u.forEach((e) => {
    e.layer && !m.has(e) && P.deadLayers.add(e.layer);
  }),
    (a.items = B().filter((e) => !u.includes(e))));
  let h = [],
    g = [];
  if (
    (t.bg !== a.bg &&
      h.push({ id: M(`i`), type: `box`, name: `page ground`, ground: !0, shape: `rect`, x: o.x, y: o.y, w: o.w, h: o.h, fill: t.bg, sw: 0, opacity: 1, visible: !0 }),
    c.forEach((e) => {
      let t = hs(e, o.x, o.y, l.get(e), f.get(e));
      t && (e.kind === `text` && !e.under ? g : h).push(t);
    }),
    !p)
  ) {
    let e = M(`L`);
    (Pn(e, a.W, a.H), (p = { id: M(`i`), type: `paint`, name: `lines`, layer: e, opacity: 1, visible: !0 }));
  }
  (ms(P.L.get(p.layer).ctx, c, o.x, o.y), R(p.layer));
  let _ = B().indexOf(p);
  _ >= 0 ? B().splice(_, 0, ...h) : B().push(...h, p);
  for (let e of [...g, ...h]) e.type === `text` && (await K(e.font));
  if ((B().push(...g), i !== `replace`)) {
    let e = Ho(r).filter((e) => !g.includes(e) && !h.includes(e) && (e.type === `text` || e.type === `image`));
    ((a.items = B().filter((t) => !e.includes(t))), B().push(...e));
  }
  return { poured: l.size, kept: d };
}
function Cs(e) {
  let t = P.doc;
  if (!t.layout && t.rows !== 1) return `grid`;
  let n = t.layout ? Po(t, t.facing) : 10;
  if (Z() >= n) return `full`;
  let r = Vo();
  (r.splice(e, 0, 0), Bo(r, !t.layout && t.format === `post45` ? { format: `carousel` } : null));
  let i = Q(e),
    a = Q(e + 1),
    o = a.x - i.x,
    s = a.y - i.y;
  return (
    Ho(e).forEach((e) => {
      let t = JSON.parse(JSON.stringify(e));
      if (((t.id = M(`i`)), (t.x += o), (t.y += s), e.layer)) {
        let n = P.L.get(e.layer);
        if (n) {
          let e = M(`L`),
            r = Pn(e, n.canvas.width, n.canvas.height, n.kind);
          (r.ctx.drawImage(n.canvas, 0, 0), (r.photo = n.photo), (r.anim = n.anim), (r.src = n.src), (t.layer = e), R(e));
        }
      }
      B().splice(B().indexOf(e) + 1, 0, t);
    }),
    B().forEach((e) => {
      if (e.type !== `paint`) return;
      let t = P.L.get(e.layer);
      t && (t.ctx.drawImage(t.canvas, i.x, i.y, i.w, i.h, a.x, a.y, a.w, a.h), R(e.layer));
    }),
    (yo.thumbs = {}),
    ``
  );
}
var ws = Ti(async function (e, t, n) {
  let r = Pt.find((e) => e.key === t) || Pt[0],
    i = P.doc,
    a = n || P.tplMode || `update`,
    o = Z() > 1,
    s = { ink: r.ink, grey: r.colors[1], paper: r.bg, strict: !!r.strict, type: P.tplType || `` },
    c = (e) => {
      ((P.active = ``), (P.tool = `move`), z(), so(), X(), W(), e && q(e));
    },
    l = (e) => (e.kept ? `; ` + e.kept + (e.kept === 1 ? ` thing did` : ` things did`) + ` not fit and stayed where ` + (e.kept === 1 ? `it was` : `they were`) : ``);
  if (a === `new` && !P.tplAll) {
    let t = N(P.forcePage || Rr(), 1, Z()),
      n = Cs(t);
    if (!n) {
      let n = await Ss(e, r, s, t + 1, `update`);
      (c(),
        i.layout === `slides` ? ((P.zoomedSlide = !1), bo(t + 1)) : ((P.curPost = t + 1), Lr()),
        q(`page ` + (t + 1) + ` is a copy of page ` + t + ` with the new layout; page ` + t + ` is as it was` + l(n)));
      return;
    }
    q(
      n === `grid`
        ? `a grid has no room for a page beside: the layout changes on this page, your texts and pictures stay`
        : `no room for another page: the layout changes on this page, your texts and pictures stay`,
    );
  }
  H(
    B()
      .filter((e) => e.type === `paint`)
      .map((e) => e.layer),
  );
  let u = a !== `replace`;
  if (!u && (!o || P.tplAll)) {
    (B().forEach((e) => {
      e.layer && P.deadLayers.add(e.layer);
    }),
      (i.items = []),
      (i.bg = r.bg),
      (i.palette = r.colors.slice()),
      (P.fg = r.ink),
      Hn(`drawing`));
    let t = [],
      n = [],
      a = M(`L`);
    Pn(a, i.W, i.H);
    let o = P.L.get(a).ctx,
      l = i.layout
        ? Vo().map((e) => {
            let t = Q(e);
            return [t.x, t.y];
          })
        : [].concat(...Array.from({ length: i.rows }, (e, t) => Array.from({ length: i.cols }, (e, n) => [n * i.tileW, t * i.tileH])));
    for (let [r, a] of l) {
      let c = Kt(e, i.tileW, i.tileH, s);
      (c.forEach((e) => {
        let i = hs(e, r, a, null);
        i && (e.kind === `text` && !e.under ? n : t).push(i);
      }),
        ms(o, c, r, a));
    }
    (B().push(...t), B().push({ id: M(`i`), type: `paint`, name: `lines`, layer: a, opacity: 1, visible: !0 }), R(a));
    for (let e of [...n, ...t]) e.type === `text` && (await K(e.font));
    (B().push(...n), c(`template applied; undo brings back what was there`));
    return;
  }
  (!o || P.tplAll) && ((i.bg = r.bg), (i.palette = r.colors.slice()), (P.fg = r.ink));
  let d = P.tplAll ? Vo() : [N(P.forcePage || Rr(), 1, Z())],
    f = { poured: 0, kept: 0 };
  for (let t of d) {
    let n = await Ss(e, r, s, t, u ? `update` : `replace`);
    ((f.poured += n.poured), (f.kept += n.kept));
  }
  let p = d.length > 1 ? `every page` : o ? `page ` + d[0] : `the page`;
  c(
    u
      ? `new layout on ` + p + (f.poured ? `, with your texts and pictures in it` : ``) + l(f) + `; undo brings back the old one`
      : `template applied to ` + p + `; undo brings back what was there`,
  );
});
async function Ts(e) {
  if (!P.doc.layout) return;
  if (Z() < Wt.length) {
    let e = Vo();
    for (; e.length < Wt.length;) e.push(0);
    Bo(e);
  }
  let t = P.tplAll;
  P.tplAll = !1;
  for (let t = 1; t <= Wt.length; t++) ((P.curPost = t), (P.forcePage = t), await ws(Wt[t - 1], e, `replace`));
  ((P.forcePage = 0),
    (P.tplAll = t),
    (P.curPost = 1),
    (P.doc.fromTemplate = ``),
    Lr(),
    q(`x–屏 laid out on ` + Wt.length + ` slides; double click a grey picture to put yours in`));
}
async function Es(e, t) {
  let n = await In(t);
  if (!n) return;
  let r = await zn(n),
    i = Math.max(e.w / r.naturalWidth, e.h / r.naturalHeight),
    a = Math.min(2, Math.max(1, 1 / i)),
    o = Math.round(e.w * a),
    s = Math.round(e.h * a),
    c = M(`L`),
    l = Pn(c, o, s),
    u = r.naturalWidth * i * a,
    d = r.naturalHeight * i * a;
  (l.ctx.drawImage(r, (o - u) / 2, (s - d) / 2, u, d),
    H(),
    e.layer && P.deadLayers.add(e.layer),
    (e.layer = c),
    (e.placeholder = !1),
    (e.name = `image`),
    (e.pixelated = !1),
    (e.flipX = !1),
    R(c),
    W(),
    X());
}
function Ds(e) {
  let t = document.createElement(`input`);
  ((t.type = `file`),
    (t.accept = `image/*,.heic,.heif`),
    (t.onchange = () => {
      let n = t.files[0];
      n && Es(e, n);
    }),
    t.click());
}
var Os = new Map(),
  ks = 0,
  As = 0,
  js = (e, t, n) => e + `|` + t + `|` + (P.tplType || ``) + `|` + n.tileW + `x` + n.tileH;
function Ms(e) {
  let t = ++ks,
    n = A(`#modal`);
  if (!n || P.modal !== `templates`) return;
  let r = P.doc,
    i = P.tplSet || `bwb`,
    a = Pt.find((e) => e.key === i) || Pt[0],
    o = n.querySelector(`.box`),
    s = [...n.querySelectorAll(`img[data-tth]`)].filter((t) => e || !t.getAttribute(`src`)),
    c = o ? o.getBoundingClientRect() : { top: 0, bottom: innerHeight };
  s.sort((e, t) => {
    let n = e.getBoundingClientRect(),
      r = t.getBoundingClientRect(),
      i = n.bottom > c.top && n.top < c.bottom;
    return (r.bottom > c.top && r.top < c.bottom) - +!!i || n.top - r.top;
  });
  let l = () => {
    if (t !== ks || P.modal !== `templates`) return;
    let e = performance.now();
    for (; s.length && performance.now() - e < 14;) {
      let e = s.shift(),
        t = e.dataset.tth,
        n = js(t, i, r),
        o = Os.get(n);
      (o || ((o = Ps(t, a, r.tileW, r.tileH)), Os.set(n, o)), (e.src = o));
    }
    s.length && requestAnimationFrame(l);
  };
  requestAnimationFrame(l);
}
function Ns() {
  P.modal === `templates` &&
    (clearTimeout(As),
    (As = setTimeout(() => {
      (Os.clear(), Ms(!0));
    }, 350)));
}
function Ps(e, t, n, r) {
  let i = 150 / n,
    a = L(n * i, r * i),
    o = a.getContext(`2d`),
    s = { ink: t.ink, grey: t.colors[1], paper: t.bg, strict: !!t.strict, type: P.tplType || `` };
  ((o.fillStyle = t.bg), o.fillRect(0, 0, a.width, a.height), o.scale(i, i));
  let c = Kt(e, n, r, s);
  return (
    c.forEach((e) => {
      e.kind === `fbox` && (o.save(), (o.globalAlpha = e.opacity == null ? 1 : e.opacity), gn(o, { ...e, shape: e.shape || `rect` }, null), o.restore());
    }),
    c
      .filter((e) => e.kind === `image`)
      .forEach((e) => {
        let t = e.grid || { cols: 1, rows: 1, gap: 0 },
          n = t.gap || 0,
          r = (e.w - n * (t.cols - 1)) / t.cols,
          i = (e.h - n * (t.rows - 1)) / t.rows,
          a = Math.min(1, 300 / Math.max(r, i)),
          s = ps(Math.max(8, r * a), Math.max(8, i * a), ``);
        for (let a = 0; a < t.rows; a++) for (let c = 0; c < t.cols; c++) o.drawImage(s, e.x + c * (r + n), e.y + a * (i + n), r, i);
      }),
    ms(o, c, 0, 0),
    c.forEach((e) => {
      e.kind === `text` && qe(o, { ...e, x: e.x, y: e.y, fx: e.fx || {} });
    }),
    a.toDataURL(`image/png`)
  );
}
var Fs = null;
function Is(e) {
  let t = P.doc,
    n = L(t.W, t.H),
    r = n.getContext(`2d`);
  if (((r.fillStyle = `#fff`), r.fillRect(0, 0, t.W, t.H), e === `item`)) {
    let e = V(P.active);
    if (e) {
      let n = t.items;
      t.items = [e];
      let i = t.bg;
      ((t.bg = `transparent`),
        ir(r, { exportMode: !0, t: 0 }),
        (t.items = n),
        (t.bg = i),
        (r.globalCompositeOperation = `destination-over`),
        (r.fillStyle = `#fff`),
        r.fillRect(0, 0, t.W, t.H));
    }
  } else ir(r, { exportMode: !0, t: 0 });
  let i = r.getImageData(0, 0, t.W, t.H),
    a = i.data,
    o = t.bg === `transparent` ? [255, 255, 255] : f(t.bg),
    s = o[0] * 0.3 + o[1] * 0.59 + o[2] * 0.11;
  for (let e = 0; e < a.length; e += 4) {
    let t = a[e] * 0.3 + a[e + 1] * 0.59 + a[e + 2] * 0.11,
      n = s > 128 ? t < s - 60 : t > s + 60;
    ((a[e] = a[e + 1] = a[e + 2] = n ? 0 : 255), (a[e + 3] = 255));
  }
  return (r.putImageData(i, 0, 0), n.toDataURL(`image/png`));
}
async function Ls(e = `all`) {
  ((P.modal = `emboss`),
    (P.emb = Object.assign(
      {
        palette: ((P.doc.palette && Pt.find((e) => e.colors[0] === P.doc.palette[0] && e.emboss)) || {}).emboss || `carta`,
        deboss: !0,
        depth: 2,
        stroke: 0,
        clean: 0.6,
        die: 2.2,
        membrane: 2.2,
        sheen: 0.16,
        hold: !1,
        src: e,
      },
      P.emb || {},
      { src: e },
    )),
    $());
}
function Rs() {
  let e = A(`#emb-host`);
  e &&
    a(async () => {
      let { createEmboss: e } = await import(`./emboss.js`);
      return { createEmboss: e };
    }, []).then(({ createEmboss: t }) => {
      Fs &&= (Fs.destroy(), null);
      let n = P.emb;
      Fs = t(e, {
        src: Is(n.src),
        palette: n.palette,
        fit: 1,
        deboss: n.deboss,
        depth: n.depth,
        stroke: n.stroke,
        clean: n.clean,
        die: n.die,
        membrane: n.membrane,
        sheen: n.sheen,
        gyro: !1,
        drift: `off`,
        hold: n.hold,
      });
    });
}
async function zs(e) {
  if (!Fs) return;
  let t = P.doc;
  try {
    let n = await Fs.exportPNG({ width: t.W });
    if (e) {
      let e = await ea(n, `emboss`);
      (e && ((e.x = 0), (e.y = 0), (e.w = t.W), (e.h = t.H), (e.pixelated = !1), W(), X()),
        (P.modal = null),
        (Fs &&= (Fs.destroy(), null)),
        $(),
        q(`emboss added as a layer`));
    } else ((P.saveHandle = await Ma(Pa() + `-emboss.png`).catch(() => null)), await Na(n, Pa() + `-emboss.png`));
  } catch (e) {
    q(`emboss failed: ` + (e.message || e));
  }
}
function Bs(e, t, n) {
  let r = P.doc;
  H();
  let i = e.split(`
`),
    a = Math.max(...i.map((e) => [...e].length), 1),
    o = Math.max(10, Math.min(120, Math.floor((r.tileW * 0.8) / (a * 0.6)))),
    s = {
      id: M(`i`),
      type: `text`,
      name: t || `ascii`,
      x: 0,
      y: 0,
      w: 0,
      text: e,
      font: `IBM Plex Mono`,
      size: o,
      weight: 400,
      italic: !1,
      color: P.fg,
      align: `left`,
      lh: 1.15,
      letter: 0,
      upper: !1,
      opacity: 1,
      visible: !0,
      fx: {},
    };
  (B().push(s), (P.active = s.id), (P.tool = `move`));
  let c = n ? null : zr();
  (K(s.font).then(() => {
    let e = U(s);
    ((s.x = Math.round(n ? n.x - e.w / 2 : c.x + (r.tileW - e.w) / 2)), (s.y = Math.round(n ? n.y - e.h / 2 : c.y + (r.tileH - e.h) / 2)), W(), X());
  }),
    z(),
    so(),
    X(),
    W());
}
var Vs = null;
function Hs(e, t) {
  let n = B(),
    r = n.indexOf(e);
  r < 0 || (H(), n.splice(r, 1), t ? n.push(e) : n.unshift(e), z(), W(), X());
}
function Us(e) {
  if (!P.doc) return;
  let t = Br(e),
    n = Wr(t);
  n && ((P.active = n.id), X(), W());
  let r = n || null,
    i = P.sel && t.x >= P.sel.x && t.x <= P.sel.x + P.sel.w && t.y >= P.sel.y && t.y <= P.sel.y + P.sel.h,
    a = [];
  if (
    (i &&
      a.push(
        { label: `dither the selection`, fn: () => ua(P.sel) },
        { label: `make sticker from the selection`, fn: () => ma(18) },
        { label: `cut the selection to an image`, fn: () => (A(`#s-cut`) ? A(`#s-cut`).click() : null) },
        { label: `clear the selection`, fn: () => (A(`#s-clear`) ? A(`#s-clear`).click() : null) },
        {
          label: `deselect`,
          fn: () => {
            ((P.sel = null), X(), W());
          },
        },
        `-`,
      ),
    r &&
      (r.type === `text` &&
        a.push({
          label: `edit text`,
          fn: () => {
            ((P.tool = `move`),
              so(),
              X(),
              setTimeout(() => {
                let e = A(`#t-text`);
                e && e.focus();
              }, 30));
          },
        }),
      a.push(
        { label: `bring to front`, fn: () => Hs(r, !0) },
        { label: `bring forward`, fn: () => Ks(1) },
        { label: `send backward`, fn: () => Ks(-1) },
        { label: `send to back`, fn: () => Hs(r, !1) },
        `-`,
      ),
      a.push(
        {
          label: `centre on the post`,
          fn: () => {
            (rr(r, `hcenter`), rr(r, `vmiddle`));
          },
        },
        { label: `align left`, fn: () => rr(r, `left`) },
        { label: `align right`, fn: () => rr(r, `right`) },
        { label: `align top`, fn: () => rr(r, `top`) },
        { label: `align bottom`, fn: () => rr(r, `bottom`) },
        `-`,
      ),
      r.type === `text` &&
        (a.push(
          {
            label: `text left`,
            fn: () => {
              (H(), (r.align = `left`), z(), W(), X());
            },
          },
          {
            label: `text centred`,
            fn: () => {
              (H(), (r.align = `center`), z(), W(), X());
            },
          },
          {
            label: `text right`,
            fn: () => {
              (H(), (r.align = `right`), z(), W(), X());
            },
          },
          {
            label: `text justified`,
            fn: () => {
              (H(), (r.align = `justify`), (r.w ||= Math.round(U(r).w)), z(), W(), X());
            },
          },
          `-`,
        ),
        a.push(
          {
            label: `copy style`,
            fn: () => {
              ((Vs = Sa(r)), q(`style copied`));
            },
          },
          {
            label: `paste style`,
            disabled: !Vs,
            fn: () => {
              (H(), Object.assign(r, JSON.parse(JSON.stringify(Vs))), K(r.font).then(W), z(), W(), X());
            },
          },
          { label: `save style to the library`, fn: () => ha(`style`, { style: Sa(r), preview: r.text.slice(0, 12) }) },
          { label: `save as ascii in the library`, fn: () => Gs(r) },
          { label: `turn into pixels`, fn: nc },
          `-`,
        )),
      r.type === `box` && a.push({ label: r.layer ? `replace the photo inside` : `put a photo inside`, fn: () => pi(r) }, { label: `save as form`, fn: hi }, `-`),
      r.type === `text` && a.push({ label: `save as form`, fn: hi }),
      (r.type === `text` || r.type === `box`) && a.push({ label: `turn into picture`, fn: () => ar(r) }),
      r.type === `image` && a.push({ label: r.placeholder ? `put an image here` : `replace the image (keeps the box)`, fn: () => Ds(r) }),
      r.type === `image` && !r.placeholder && a.push({ label: `crop`, fn: () => Ui(r) }),
      a.push({ label: `emboss this layer`, fn: () => Ls(`item`) }),
      r.type === `image` &&
        a.push(
          {
            label: `flip`,
            fn: () => {
              (H(), (r.flipX = !r.flipX), z(), W());
            },
          },
          { label: `fit to the post`, fn: () => (A(`#i-fit`) ? A(`#i-fit`).click() : null) },
          {
            label: r.pixelated ? `smooth pixels` : `hard pixels`,
            fn: () => {
              (H(), (r.pixelated = !r.pixelated), z(), W());
            },
          },
          { label: `dither it`, fn: () => ca(r) },
          { label: `remove a plain background`, fn: () => gi(r) },
          { label: `cut out the subject`, fn: () => bi(r) },
          { label: `make a sticker of it`, fn: () => (A(`#i-sticker`) ? A(`#i-sticker`).click() : null) },
          `-`,
        ),
      a.push(
        { label: `duplicate`, kbd: ``, fn: qs },
        {
          label: r.visible ? `hide` : `show`,
          fn: () => {
            ((r.visible = !r.visible), z(), W(), X());
          },
        },
        { label: `delete`, kbd: `del`, fn: tc },
        `-`,
      )),
    P.doc.layout)
  ) {
    let e = vo(t);
    (a.push({ label: `add a page after page ` + e, fn: () => Uo(e) }, { label: `copy page ` + e, fn: () => copyPage(e) }, { label: `paste page after page ` + e, fn: () => pastePageFromClipboard(e) }), Z() > 1 && a.push({ label: `remove page ` + e, fn: () => Wo(e) }));
  } else if (P.doc.rows === 1 && [`post45`, `square`, `carousel`].includes(P.doc.format)) {
    let e = vo(t);
    (a.push({ label: `add a page after page ` + e, fn: () => go(e) }, { label: `copy page ` + e, fn: () => copyPage(e) }, { label: `paste page after page ` + e, fn: () => pastePageFromClipboard(e) }), P.doc.cols > 1 && a.push({ label: `remove page ` + e, fn: () => _o(e) }));
  }
  {
    let e = Z() > 1 ? vo(t) : 1;
    a.push({ label: `background image for ` + (Z() > 1 ? `post ` + e : `the post`) + `…`, fn: () => us(e) });
  }
  if (Z() > 1) {
    let e = vo(t);
    a.push(
      {
        label: `caption of post ` + e,
        fn: () => {
          ((P.capOpen = !0), (P.capPost = e), fs(), J());
        },
      },
      `-`,
    );
  } else
    a.push({
      label: `caption`,
      fn: () => {
        ((P.capOpen = !0), fs(), J());
      },
    });
  (a.push(
    {
      label: `add text here`,
      fn: () => {
        let t = P.tool;
        ((P.tool = `text`), Ki({ button: 0, pointerId: 1, clientX: e.clientX, clientY: e.clientY, altKey: !1 }), P.tool === `text` && (P.tool = t));
      },
    },
    { label: `import an image`, fn: () => A(`#f-img`).click() },
    {
      label: `templates`,
      fn: () => {
        ((P.modal = `templates`), $());
      },
    },
    { label: `emboss the whole piece`, fn: () => Ls(`all`) },
    {
      label: `find images on the web`,
      fn: () => {
        ((P.modal = `find`), /dividers|drawings/.test(P.find.kind) && (P.find.kind = `web`), $());
      },
    },
    {
      label: `find ascii`,
      fn: () => {
        ((P.modal = `find`), (P.find.kind = `drawings`), $());
      },
    },
    {
      label: `library`,
      fn: () => {
        ((P.modal = `library`), $());
      },
    },
    `-`,
    { label: `undo`, kbd: `ctrl z`, disabled: !P.hist.length, fn: Zn },
    { label: `redo`, kbd: `ctrl ⇧ z`, disabled: !P.fut.length, fn: Qn },
    { label: `fit to window`, fn: Lr },
  ),
    m(e.clientX, e.clientY, a));
}
function Ws(e, t) {
  if (!t) return;
  let n = (e) => {
    (H(), (t.blend = e === `source-over` ? void 0 : e), z(), W(), X());
  };
  m(e.clientX, e.clientY, [
    {
      label: `rename`,
      fn: () => {
        let e = prompt(`name of the layer`, t.name || ``);
        e != null && e.trim() && ((t.name = e.trim()), z(), X());
      },
    },
    { label: `duplicate`, fn: qs },
    { label: `bring to front`, fn: () => Hs(t, !0) },
    { label: `bring forward`, fn: () => Ks(1) },
    { label: `send backward`, fn: () => Ks(-1) },
    { label: `send to back`, fn: () => Hs(t, !1) },
    {
      label: t.visible ? `hide` : `show`,
      fn: () => {
        ((t.visible = !t.visible), z(), W(), X());
      },
    },
    { label: `delete`, fn: tc },
    `-`,
    ...tr.map((e) => ({ label: ((t.blend || `source-over`) === e[0] ? `✓ ` : `   `) + `blend: ` + e[1], fn: () => n(e[0]) })),
  ]);
}
async function Gs(e) {
  let t = prompt(
    `name for this ascii`,
    e.text
      .split(
        `
`,
      )[0]
      .slice(0, 24)
      .trim() || `ascii`,
  );
  if (!t) return;
  let n = e.text.includes(`
`)
      ? `drawings`
      : `dividers`,
    r = { id: M(`X`), data: { kind: `ascii`, sub: n, name: t.trim(), tags: ``, text: e.text, by: P.me } },
    { error: i } = await k.from(`xn_library`).insert(r);
  i ? q(`not saved: ` + i.message) : (P.lib.unshift({ id: r.id, ...r.data }), q(`saved in the shared library, under ascii ` + n));
}
function Ks(e) {
  let t = B(),
    n = t.findIndex((e) => e.id === P.active),
    r = n + e;
  n < 0 || r < 0 || r >= t.length || (H(), ([t[n], t[r]] = [t[r], t[n]]), z(), W(), X());
}
function qs() {
  if ((P.multi || []).length) {
    $s();
    return;
  }
  let e = V(P.active);
  if (!e) return;
  H();
  let t = JSON.parse(JSON.stringify(e));
  if (((t.id = M(`i`)), e.layer)) {
    let n = P.L.get(e.layer),
      r = M(`L`),
      i = Pn(r, n.canvas.width, n.canvas.height, n.kind);
    (i.ctx.drawImage(n.canvas, 0, 0), (i.anim = n.anim), (i.src = n.src), (t.layer = r), R(r));
  }
  (t.x != null && ((t.x += 30), (t.y += 30)), B().splice(B().indexOf(e) + 1, 0, t), (P.active = t.id), z(), W(), X());
}
function Js() {
  return (
    `<div class="row qsw"><label>colour</label><div class="pal">` +
    [...new Set([...(P.doc.palette || []), `#000000`, `#ffffff`, `#1a2bff`].map((e) => String(e).toLowerCase()))]
      .slice(0, 14)
      .map((e) => `<button data-qsw="` + e + `" style="background:` + e + `" title="` + e + ` (shift: outline)"></button>`)
      .join(``) +
    `</div></div>`
  );
}
function Ys(e, t) {
  let n = Vr();
  n.length &&
    (H(),
    n.forEach((n) => {
      n.type === `text`
        ? t
          ? ((n.fx = n.fx || {}), (n.fx.ocolor = e), n.fx.outline || (n.fx.outline = Math.max(1, Math.round(n.size / 30))))
          : (n.color = e)
        : n.type === `box`
          ? t
            ? ((n.stroke = e), (n.sw ||= 4))
            : (n.fill = e)
          : n.type === `image` && ((n.stroke = e), (n.sw ||= 6));
    }),
    (P.fg = e),
    z(),
    W(),
    X(),
    so());
}
function Xs(e, t, n) {
  let r = 0;
  for (; r < t.length && r < n.length && t[r] === n[r];) r++;
  let i = t.length,
    a = n.length;
  for (; i > r && a > r && t[i - 1] === n[a - 1];) (i--, a--);
  let o = a - i,
    s = (e) => (e <= r ? e : e >= i ? e + o : r),
    c = (e) => (e <= r ? e : e >= i ? e + o : a);
  return e.map((e) => ({ ...e, s: s(e.s), e: c(e.e) })).filter((e) => e.e > e.s);
}
function Zs(e, t, n) {
  let r = [];
  return (
    e.forEach((e) => {
      e.e <= t || e.s >= n ? r.push(e) : (e.s < t && r.push({ ...e, e: t }), e.e > n && r.push({ ...e, s: n }));
    }),
    r
  );
}
function Qs() {
  let e = Vr();
  e.length &&
    (H(),
    e.forEach((e) => {
      e.layer && P.deadLayers.add(e.layer);
    }),
    (P.doc.items = B().filter((t) => !e.includes(t))),
    (P.active = ``),
    (P.multi = []),
    z(),
    W(),
    X());
}
function $s() {
  let e = Vr();
  if (!e.length) return;
  H();
  let t = [];
  (e.forEach((e) => {
    let n = JSON.parse(JSON.stringify(e));
    if (((n.id = M(`i`)), e.layer)) {
      let t = P.L.get(e.layer),
        r = M(`L`),
        i = Pn(r, t.canvas.width, t.canvas.height, t.kind);
      (i.ctx.drawImage(t.canvas, 0, 0), (i.anim = t.anim), (i.src = t.src), (n.layer = r), R(r));
    }
    (n.x != null && ((n.x += 30), (n.y += 30)), B().push(n), t.push(n));
  }),
    Hr(t),
    z(),
    W(),
    X());
}
function ec(e) {
  let t = Vr().filter((e) => e.x != null);
  if (t.length < 2) return;
  H();
  let n = t.map(U),
    r = Math.min(...n.map((e) => e.x)),
    i = Math.min(...n.map((e) => e.y)),
    a = Math.max(...n.map((e) => e.x + e.w)),
    o = Math.max(...n.map((e) => e.y + e.h));
  (t.forEach((t, s) => {
    let c = n[s];
    (e === `left` && (t.x += r - c.x),
      e === `right` && (t.x += a - (c.x + c.w)),
      e === `hcenter` && (t.x += Math.round((r + a) / 2 - (c.x + c.w / 2))),
      e === `top` && (t.y += i - c.y),
      e === `bottom` && (t.y += o - (c.y + c.h)),
      e === `vmiddle` && (t.y += Math.round((i + o) / 2 - (c.y + c.h / 2))),
      (t.x = Math.round(t.x)),
      (t.y = Math.round(t.y)));
  }),
    z(),
    W(),
    X());
}
function tc() {
  if ((P.multi || []).length) {
    Qs();
    return;
  }
  let e = V(P.active);
  e && (H(), e.layer && P.deadLayers.add(e.layer), (P.doc.items = B().filter((t) => t !== e)), (P.active = ``), z(), W(), X());
}
function nc() {
  let e = V(P.active);
  if (!e || e.type !== `text`) return;
  H();
  let t = U(e),
    n = L(t.w + 8, t.h + 8);
  qe(n.getContext(`2d`), { ...e, x: 4, y: 4 });
  let r = M(`L`);
  Pn(r, n.width, n.height).ctx.drawImage(n, 0, 0);
  let i = {
    id: M(`i`),
    type: `image`,
    name: `text pixels`,
    layer: r,
    x: Math.round(e.x - 4),
    y: Math.round(e.y - 4),
    w: n.width,
    h: n.height,
    opacity: e.opacity,
    visible: !0,
    pixelated: !0,
  };
  (B().splice(B().indexOf(e), 1, i), (P.active = i.id), R(r), W(), X());
}
function $() {
  let e = A(`#modal`);
  if (!e) return;
  if (!P.modal) {
    e.innerHTML = ``;
    return;
  }
  let t = e.querySelector(`.box`),
    n = t && e.dataset.m === P.modal ? t.scrollTop : 0;
  e.dataset.m = P.modal;
  let r = `<div class="modal" id="m-bg"><div class="box">`;
  if (P.modal === `find`) {
    let e = P.find,
      t = e.kind === `dividers` || e.kind === `drawings`,
      n = [
        [`web`, `web images`],
        [`arena`, `are.na`],
        [`docs`, `docs`],
        [`gif`, `gifs (gifcities)`],
        [`clip`, `clipart`],
        [`dividers`, `ascii dividers`],
        [`drawings`, `ascii drawings`],
      ],
      i = {
        web: `anything, or paste the address of an image or a page (a pinterest pin works)`,
        arena: `the address of a channel, are.na/user/channel`,
        docs: `the images in docs, by name or channel`,
        gif: `under construction, flames, email, welcome`,
        clip: `cat, telephone, hand, globe`,
        dividers: `wave, stars, block, ornament`,
        drawings: `cat, computer, frame, sun`,
      }[e.kind];
    if (
      ((r +=
        `<h2><span>find</span><button class="btn small" id="m-x">close</button></h2><div class="tabs">` +
        n.map((t) => `<button data-fk="` + t[0] + `" aria-pressed="` + (e.kind === t[0]) + `">` + t[1] + `</button>`).join(``) +
        `</div><form id="m-form" class="search"><input type="search" id="m-q" value="` +
        j(e.q) +
        `" placeholder="search ` +
        j(i) +
        `" autocomplete="off"><button class="btn p">search</button></form>`),
      t)
    ) {
      let t = P.lib.filter((t) => t.kind === `ascii` && t.sub === e.kind).map((e) => ({ id: e.id, name: e.name, tags: e.tags || ``, text: e.text, shared: !0 })),
        n = Tt(e.kind, e.q, t);
      ((e.ascii = n),
        (r +=
          (n.length ? `` : `<p class="hint">nothing found.</p>`) +
          `<div class="asc">` +
          n
            .map((e, t) => `<div class="it" data-ai="` + t + `"><pre>` + j(e.text) + `</pre><span>` + j(e.name) + (e.shared ? ` · shared` : ``) + `</span></div>`)
            .join(``) +
          `</div><p class="hint" style="margin-top:12px">click one to put it in as a text in a monospaced font. to add your own: write it in a text, then right click it and choose "save as ascii in the library".</p>`));
    } else
      r +=
        (e.busy ? `<p class="hint">searching…</p>` : e.done && !e.results.length ? `<p class="hint">nothing found.</p>` : ``) +
        `<div class="grid">` +
        e.results
          .map(
            (e, t) =>
              `<div class="it" data-ri="` +
              t +
              `"><img loading="lazy" src="` +
              j(e.url) +
              `" alt="">` +
              (e.title || e.license ? `<span>` + j((e.title || ``).slice(0, 50)) + (e.license ? ` · ` + j(e.license) : ``) + `</span>` : ``) +
              `</div>`,
          )
          .join(``) +
        `</div>` +
        (e.kind === `arena`
          ? `<p class="hint" style="margin-top:12px">image blocks from are.na. paste the address of a public channel (are.na/user/channel) to see its pictures; or type words to search all of are.na. the pictures belong to whoever made them.</p>`
          : ``) +
        (e.kind === `web`
          ? `<p class="hint" style="margin-top:12px">pinterest has no public search: paste the address of a pin here to try to bring in its picture, or drag the picture from a pinterest tab straight onto the page, which always works. openly licensed pictures from openverse (flickr, museums, archives) and wikimedia commons; the licence is under each one. for anything else, search on google images in another tab and drag the picture straight onto the page, or copy it and paste it here.</p>`
          : ``) +
        `<p class="hint" style="margin-top:12px">gifcities is the internet archive's collection of gifs from geocities pages; clipart comes from openclipart and wikimedia commons. check the licence before publishing anything that is not clearly free to use.</p>`;
  } else if (P.modal === `templates`) {
    let e = P.doc,
      t = P.tplSet || `bwb`,
      n = Pt.find((e) => e.key === t) || Pt[0];
    r +=
      `<h2><span>templates</span><button class="btn small" id="m-x">close</button></h2><div class="row"><label>colours</label><select id="m-set">` +
      Pt.map((e) => `<option value="` + e.key + `"` + (e.key === t ? ` selected` : ``) + `>` + j(e.name) + `</option>`).join(``) +
      `</select></div><div class="row"><label>type</label>` +
      [
        [``, `as designed`],
        [`sans`, `sans`],
        [`serif`, `serif`],
        [`mono`, `mono`],
      ]
        .map((e) => `<button class="btn small" data-ttype="` + e[0] + `" aria-pressed="` + ((P.tplType || ``) === e[0]) + `">` + e[1] + `</button>`)
        .join(``) +
      `</div>` +
      (() => {
        let e = P.lib.filter((e) => e.kind === `template`),
          t = P.doc.fromTemplate && e.find((e) => e.id === P.doc.fromTemplate);
        return (
          `<h3 class="mh">team templates</h3><div class="row"><button class="btn p" id="m-tsave">save this piece as a new template</button>` +
          (t ? `<button class="btn" id="m-tupd" data-id="` + t.id + `">update "` + j(t.name) + `" with this piece</button>` : ``) +
          `</div>` +
          (e.length
            ? `<div class="grid tpl">` +
              e
                .map(
                  (e) =>
                    `<div class="it" data-tt="` +
                    e.id +
                    `">` +
                    (e.thumb ? `<img src="` + e.thumb + `" alt="">` : ``) +
                    `<span>` +
                    j(e.name) +
                    (e.by === P.me ? ` · <a href="#" data-td="` + e.id + `">delete</a>` : ``) +
                    `</span></div>`,
                )
                .join(``) +
              `</div>`
            : `<p class="hint">none yet.</p>`) +
          `<h3 class="mh">starting points</h3>`
        );
      })() +
      `<div class="row"><label>how</label>` +
      [
        [`update`, `keep my texts and pictures`, `the layout changes; what you wrote and the pictures you put in go into it`],
        [`new`, `on a new page beside`, `a copy of the page goes after it with the new layout; this page stays as it is`],
        [`replace`, `start again`, `the page is cleared and the template comes in with its lorem ipsum`],
      ]
        .map(
          ([e, t, n]) => `<button class="btn small" data-tmode="` + e + `" aria-pressed="` + ((P.tplMode || `update`) === e) + `" title="` + n + `">` + t + `</button>`,
        )
        .join(``) +
      `</div>` +
      (Z() > 1
        ? `<div class="row"><label>apply to</label><button class="btn small" id="m-tone" aria-pressed="` +
          !P.tplAll +
          `">page ` +
          Rr() +
          ` only</button><button class="btn small" id="m-tall" aria-pressed="` +
          !!P.tplAll +
          `">every page</button></div>`
        : ``) +
      `<div class="grid tpl">` +
      (e.layout === `slides`
        ? `<div class="row" style="grid-column:1/-1"><button class="btn p" id="m-deck">a whole x–屏: ` + Wt.length + ` slides after the treatment layout</button></div>`
        : ``) +
      Ut.filter(([t]) => !t.startsWith(`k-`) || e.tileW > e.tileH)
        .sort((t, n) => (e.layout === `slides` ? +!!n[0].startsWith(`k-`) - !!t[0].startsWith(`k-`) : 0))
        .map(([r, i]) => {
          let a = Os.get(js(r, t, e));
          return (
            `<div class="it" data-tk="` +
            r +
            `" style="background:` +
            n.bg +
            `"><img data-tth="` +
            r +
            `"` +
            (a ? ` src="` + a + `"` : ``) +
            ` alt="" style="aspect-ratio:` +
            e.tileW +
            `/` +
            e.tileH +
            `"><span>` +
            j(i) +
            `</span></div>`
          );
        })
        .join(``) +
      `</div>`;
  } else if (P.modal === `emboss`) {
    let e = P.emb,
      t = P.doc;
    r +=
      `<h2><span>emboss</span><button class="btn small" id="m-x">close</button></h2><div class="emb"><div class="emb-l"><div id="emb-host" style="aspect-ratio:` +
      t.W +
      `/` +
      t.H +
      `;width:min(100%, calc(62vh * ` +
      (t.W / t.H).toFixed(4) +
      `))"></div></div><div class="emb-r"><div class="row"><label>from</label><select id="e-src"><option value="all"` +
      (e.src === `all` ? ` selected` : ``) +
      `>the whole piece</option><option value="item"` +
      (e.src === `item` ? ` selected` : ``) +
      `>the selected layer</option></select></div><div class="row"><label>ground</label><select id="e-pal">` +
      Object.keys(Mt)
        .map((t) => `<option` + (t === e.palette ? ` selected` : ``) + `>` + t + `</option>`)
        .join(``) +
      `</select></div><div class="row"><label>relief</label><button class="btn small" id="e-deb" aria-pressed="` +
      e.deboss +
      `">pressed in</button><button class="btn small" id="e-emb" aria-pressed="` +
      !e.deboss +
      `">raised</button></div>` +
      [
        [`depth`, `depth`, 0.5, 6, 0.1],
        [`stroke`, `stroke`, -6, 6, 1],
        [`clean`, `clean`, 0, 3, 0.1],
        [`die`, `die`, 0.5, 4, 0.1],
        [`membrane`, `membrane`, 0, 6, 0.1],
        [`sheen`, `sheen`, 0, 0.6, 0.02],
      ]
        .map(
          ([t, n, r, i, a]) =>
            `<div class="row"><label>` +
            n +
            `</label><input type="range" data-ek="` +
            t +
            `" min="` +
            r +
            `" max="` +
            i +
            `" step="` +
            a +
            `" value="` +
            e[t] +
            `"></div>`,
        )
        .join(``) +
      `<div class="row"><label>light</label><button class="btn small" id="e-hold" aria-pressed="` +
      e.hold +
      `">` +
      (e.hold ? `held` : `follows the pointer`) +
      `</button></div><div class="row"><button class="btn p" id="e-layer">put it in as a layer</button><button class="btn" id="e-png">save png</button></div></div></div>`;
  } else if (P.modal === `glyphs`) {
    let e = xi.find((e) => e[0] === (P.glyBlock || `emoji faces`)) || xi[0],
      t = V(P.active),
      n = t && t.type === `text` && P.glyInto,
      i = P.glyTab || `glyphs`;
    if (
      ((r +=
        `<h2><span>emoji & glyphs</span><button class="btn small" id="m-x">close</button></h2><div class="tabs">` +
        [
          [`glyphs`, `emoji & glyphs`],
          [`kaomoji`, `kaomoji`],
          [`styles`, `letter styles`],
        ]
          .map((e) => `<button data-gt="` + e[0] + `" aria-pressed="` + (i === e[0]) + `">` + e[1] + `</button>`)
          .join(``) +
        `</div><div class="row"><label>goes</label><button class="btn small" id="g-new" aria-pressed="` +
        !n +
        `">as a new text</button><button class="btn small" id="g-into" aria-pressed="` +
        !!n +
        `"` +
        (t && t.type === `text` ? `` : ` disabled`) +
        `>into the selected text</button></div>`),
      i === `glyphs` &&
        (r +=
          `<div class="row"><label>set</label><select id="g-blk">` +
          xi.map((t) => `<option` + (t[0] === e[0] ? ` selected` : ``) + `>` + j(t[0]) + `</option>`).join(``) +
          `</select></div><div class="row"><label>any character</label><input id="g-any" placeholder="paste or type it here" style="flex:1"><button class="btn small" id="g-anyb">put in</button></div><div class="glygrid">` +
          Si(e)
            .map((e) => `<button data-g="` + j(e) + `" title="U+` + e.codePointAt(0).toString(16).toUpperCase() + `">` + j(e) + `</button>`)
            .join(``) +
          `</div>`),
      i === `kaomoji` &&
        (r +=
          ne
            .map(
              ([e, t]) =>
                `<h3 class="mh">` +
                j(e) +
                `</h3><div class="kao">` +
                t.map((e) => `<button data-g="` + j(e) + `" title="click: put in · shift-click: copy">` + j(e).replace(/\n/g, `<br>`) + `</button>`).join(``) +
                `</div>`,
            )
            .join(``) + ``),
      i === `styles`)
    ) {
      let e = P.glyText == null ? `Lorem ipsum dolor 2026` : P.glyText;
      r +=
        `<div class="row"><label>text</label><input id="g-styin" value="` +
        j(e) +
        `" style="flex:1" placeholder="write something"></div><div class="sty">` +
        te
          .map((t) => {
            let n = E(e, t);
            return (
              `<div class="sty-r"><span class="sty-n">` +
              j(t) +
              `</span><span class="sty-t" data-sty="` +
              j(t) +
              `">` +
              j(n) +
              `</span><button class="btn small" data-stycopy="` +
              j(t) +
              `">copy</button><button class="btn small" data-styput="` +
              j(t) +
              `">put in</button></div>`
            );
          })
          .join(``) +
        `</div>`;
    }
  } else if (P.modal === `library`) {
    let e = [
        [`dropbox`, `dropbox`],
        [`sticker`, `stickers`],
        [`palette`, `palettes`],
        [`style`, `text styles`],
        [`form`, `forms`],
        [`template`, `templates`],
      ],
      t = P.lib.filter((e) => e.kind === P.libTab);
    ((r +=
      `<h2><span>shared library</span><button class="btn small" id="m-x">close</button></h2><div class="tabs">` +
      e
        .map(
          (e) =>
            `<button data-lt="` +
            e[0] +
            `" aria-pressed="` +
            (P.libTab === e[0]) +
            `">` +
            e[1] +
            (e[0] === `dropbox` ? `` : ` (` + P.lib.filter((t) => t.kind === e[0]).length + `)`) +
            `</button>`,
        )
        .join(``) +
      `</div>`),
      P.libTab === `dropbox` && (r += ga()),
      P.libTab === `sticker` &&
        (r += `<div class="row"><button class="btn small" id="m-st">make sticker from the selection</button><button class="btn small" id="m-st0">… without white border</button></div>`),
      !t.length && P.libTab !== `dropbox` && (r += `<p class="hint">nothing here yet.</p>`),
      (r +=
        `<div class="grid">` +
        t
          .map((e) => {
            let t = ``;
            return (
              e.kind === `sticker`
                ? (t = `<img src="` + e.dataURL + `" alt="">`)
                : e.kind === `palette`
                  ? (t =
                      `<div class="pal" style="justify-content:center">` +
                      e.colors.map((e) => `<button style="background:` + e + `" tabindex="-1"></button>`).join(``) +
                      `</div>`)
                  : e.kind === `style`
                    ? (t =
                        `<div style="font:` +
                        (e.style.italic ? `italic ` : ``) +
                        (e.style.weight || 400) +
                        ` 22px &quot;` +
                        j(e.style.font) +
                        `&quot;;color:` +
                        j(e.style.color) +
                        `;text-align:center;padding:4px">` +
                        j(e.preview || `Aa`) +
                        `</div>`)
                    : (e.kind === `template` || e.kind === `form`) && (t = e.thumb ? `<img src="` + e.thumb + `" alt="">` : ``),
              `<div class="it" data-li="` +
                e.id +
                `">` +
                t +
                `<span>` +
                j(e.name) +
                (e.by === P.me ? ` · <a href="#" data-ld="` + e.id + `">delete</a>` : ``) +
                `</span></div>`
            );
          })
          .join(``) +
        `</div>`),
      t.filter((e) => e.kind === `style`).forEach((e) => K(e.style.font)));
  }
  if (((r += `</div></div>`), (e.innerHTML = r), n)) {
    let t = e.querySelector(`.box`);
    t && (t.scrollTop = n);
  }
  let i = () => {
    ((P.modal = null), (Fs &&= (Fs.destroy(), null)), $());
  };
  A(`#m-x`, e).onclick = i;
  let a = A(`#m-bg`, e),
    o = !1;
  if (
    ((a.onpointerdown = (e) => {
      o = e.target === a;
    }),
    (a.onclick = (e) => {
      (e.target === a && o && i(), (o = !1));
    }),
    P.modal === `templates`)
  ) {
    ((A(`#m-set`, e).onchange = (e) => {
      ((P.tplSet = e.target.value), $());
    }),
      e.querySelectorAll(`[data-ttype]`).forEach(
        (e) =>
          (e.onclick = () => {
            ((P.tplType = e.dataset.ttype), $());
          }),
      ),
      e.querySelectorAll(`[data-tmode]`).forEach(
        (e) =>
          (e.onclick = () => {
            P.tplMode = e.dataset.tmode;
            try {
              localStorage.setItem(`xn.tplMode`, P.tplMode);
            } catch {}
            $();
          }),
      ));
    let t = A(`#m-tone`, e);
    t &&
      (t.onclick = () => {
        ((P.tplAll = !1), $());
      });
    let n = A(`#m-tall`, e);
    n &&
      (n.onclick = () => {
        ((P.tplAll = !0), $());
      });
    let r = e.querySelector(`#m-deck`);
    (r &&
      (r.onclick = () => {
        (i(), Ts(P.tplSet || `bwb`));
      }),
      e.querySelectorAll(`[data-tk]`).forEach(
        (e) =>
          (e.onclick = () => {
            (i(),
              ws(e.dataset.tk, P.tplSet || `bwb`).then(() => {
                P.doc.fromTemplate = ``;
              }));
          }),
      ),
      e.querySelectorAll(`[data-tt]`).forEach(
        (e) =>
          (e.onclick = (t) => {
            if (t.target.dataset.td) {
              (t.preventDefault(),
                confirm(`delete this template for everyone?`) &&
                  ba(t.target.dataset.td).then(() => {
                    ((P.modal = `templates`), $());
                  }));
              return;
            }
            let n = P.lib.find((t) => t.id === e.dataset.tt);
            (i(), n && Ta(n));
          }),
      ));
    let a = A(`#m-tsave`, e);
    a && (a.onclick = () => wa());
    let o = A(`#m-tupd`, e);
    (o && (o.onclick = () => Da(o.dataset.id)),
      Ct.filter(
        (e) =>
          e.name.startsWith(`BL `) ||
          [
            `Archivo Black`,
            `Archivo Narrow`,
            `Courier Prime`,
            `UnifrakturMaguntia`,
            `Great Vibes`,
            `Cormorant Garamond`,
            `Inter Tight`,
            `Silkscreen`,
            `EB Garamond`,
            `Yellowtail`,
            `Space Mono`,
            `IBM Plex Mono`,
            `Libre Caslon Text`,
            `Lobster`,
            `Bodoni Moda`,
          ].includes(e.name),
      ).forEach((e) => {
        Xi.has(e.name) || K(e.name).then(Ns);
      }),
      [`Roboto Condensed`, `VT323`, `Great Vibes`, `Yellowtail`, `Inter Tight`].forEach((e) => {
        Xi.has(e) || K(e).then(Ns);
      }),
      Ms(!1));
  } else if (P.modal === `emboss`) {
    let t = P.emb;
    (Rs(),
      (A(`#e-src`, e).onchange = (e) => {
        ((t.src = e.target.value), Rs());
      }),
      (A(`#e-pal`, e).onchange = (e) => {
        ((t.palette = e.target.value), Fs && Fs.setParams({ palette: t.palette }));
      }),
      (A(`#e-deb`, e).onclick = () => {
        ((t.deboss = !0), Fs && Fs.setParams({ deboss: !0 }), A(`#e-deb`).setAttribute(`aria-pressed`, `true`), A(`#e-emb`).setAttribute(`aria-pressed`, `false`));
      }),
      (A(`#e-emb`, e).onclick = () => {
        ((t.deboss = !1), Fs && Fs.setParams({ deboss: !1 }), A(`#e-deb`).setAttribute(`aria-pressed`, `false`), A(`#e-emb`).setAttribute(`aria-pressed`, `true`));
      }),
      e.querySelectorAll(`[data-ek]`).forEach(
        (e) =>
          (e.oninput = () => {
            ((t[e.dataset.ek] = +e.value), Fs && Fs.setParams({ [e.dataset.ek]: +e.value }));
          }),
      ),
      (A(`#e-hold`, e).onclick = (e) => {
        ((t.hold = !t.hold),
          Fs && Fs.setParams({ hold: t.hold }),
          e.target.setAttribute(`aria-pressed`, String(t.hold)),
          (e.target.textContent = t.hold ? `held` : `follows the pointer`));
      }),
      (A(`#e-layer`, e).onclick = () => zs(!0)),
      (A(`#e-png`, e).onclick = () => zs(!1)),
      (A(`#m-x`, e).onclick = i));
    {
      let t = A(`#m-bg`, e),
        n = !1;
      ((t.onpointerdown = (e) => {
        n = e.target === t;
      }),
        (t.onclick = (e) => {
          (e.target === t && n && i(), (n = !1));
        }));
    }
  } else if (P.modal === `glyphs`) {
    e.querySelectorAll(`[data-gt]`).forEach(
      (e) =>
        (e.onclick = () => {
          ((P.glyTab = e.dataset.gt), $());
        }),
    );
    let t = A(`#g-blk`, e);
    (t &&
      (t.onchange = (e) => {
        ((P.glyBlock = e.target.value), $());
      }),
      (A(`#g-new`, e).onclick = () => {
        ((P.glyInto = !1), $());
      }));
    let n = A(`#g-into`, e);
    n &&
      (n.onclick = () => {
        ((P.glyInto = !0), $());
      });
    let r = async (e) => {
        try {
          (await navigator.clipboard.writeText(e), q(`copied: ` + e.slice(0, 40)));
        } catch {
          q(`could not copy here: select it and copy by hand`);
        }
      },
      a = (e) => {
        if (!e) return;
        let t = V(P.active);
        P.glyInto && t && t.type === `text` ? (H(), (t.text += e), z(), W(), X(), q(e.slice(0, 30) + ` added to the text`)) : (Ci(e), i());
      };
    e.querySelectorAll(`[data-g]`).forEach((e) => (e.onclick = (t) => (t.shiftKey ? r(e.dataset.g) : a(e.dataset.g))));
    let o = A(`#g-anyb`, e);
    o && (o.onclick = () => a(A(`#g-any`, e).value.trim()));
    let s = A(`#g-any`, e);
    s &&
      (s.onkeydown = (e) => {
        e.key === `Enter` && a(e.target.value.trim());
      });
    let c = A(`#g-styin`, e);
    (c &&
      (c.oninput = () => {
        ((P.glyText = c.value), e.querySelectorAll(`[data-sty]`).forEach((e) => (e.textContent = E(c.value, e.dataset.sty))));
      }),
      e.querySelectorAll(`[data-stycopy]`).forEach((e) => (e.onclick = () => r(E(P.glyText == null ? `Lorem ipsum dolor 2026` : P.glyText, e.dataset.stycopy)))),
      e.querySelectorAll(`[data-styput]`).forEach((e) => (e.onclick = () => a(E(P.glyText == null ? `Lorem ipsum dolor 2026` : P.glyText, e.dataset.styput)))));
  } else if (P.modal === `find`) {
    (e.querySelectorAll(`[data-fk]`).forEach(
      (e) =>
        (e.onclick = () => {
          let t = P.find.kind;
          ((P.find.kind = e.dataset.fk),
            (P.find.results = []),
            (P.find.done = !1),
            $(),
            setTimeout(() => {
              let e = A(`#m-q`);
              e && e.focus();
            }, 20),
            (P.find.q || P.find.kind === `docs`) && !/dividers|drawings/.test(P.find.kind) && t !== P.find.kind && ia());
        }),
    ),
      (A(`#m-form`, e).onsubmit = (t) => {
        (t.preventDefault(), (P.find.q = A(`#m-q`, e).value), /dividers|drawings/.test(P.find.kind) ? $() : ia());
      }));
    let t = A(`#m-q`, e);
    (t &&
      /dividers|drawings/.test(P.find.kind) &&
      (t.oninput = () => {
        ((P.find.q = t.value),
          clearTimeout(t.t),
          (t.t = setTimeout(() => {
            $();
            let e = A(`#m-q`);
            e && (e.focus(), e.setSelectionRange(e.value.length, e.value.length));
          }, 160)));
      }),
      e.querySelectorAll(`[data-ai]`).forEach(
        (e) =>
          (e.onclick = () => {
            let t = P.find.ascii[+e.dataset.ai];
            (Bs(t.text, t.name), i());
          }),
      ),
      e.querySelectorAll(`[data-ri]`).forEach(
        (e) =>
          (e.onclick = async () => {
            let t = P.find.results[+e.dataset.ri];
            try {
              (q(`adding…`),
                await ea(
                  t.src === `docs`
                    ? await fetch(t.full)
                        .then((e) => {
                          if (!e.ok) throw Error(`not reachable`);
                          return e.blob();
                        })
                        .catch(() => na(t.full))
                    : await na(t.full || t.url),
                  (t.title || t.src).slice(0, 40),
                ),
                i());
            } catch (e) {
              q(e.message);
            }
          }),
      ));
  } else {
    (e.querySelectorAll(`[data-lt]`).forEach(
      (e) =>
        (e.onclick = () => {
          ((P.libTab = e.dataset.lt), $(), P.libTab === `dropbox` && _a());
        }),
    ),
      P.libTab === `dropbox` && ya(e),
      e.querySelectorAll(`[data-li]`).forEach(
        (e) =>
          (e.onclick = (t) => {
            t.target.dataset.ld
              ? (t.preventDefault(), confirm(`delete it from the shared library?`) && ba(t.target.dataset.ld))
              : Ca(P.lib.find((t) => t.id === e.dataset.li));
          }),
      ));
    let t = A(`#m-st`, e);
    t && (t.onclick = () => ma(18));
    let n = A(`#m-st0`, e);
    n && (n.onclick = () => ma(0));
  }
}
(document.addEventListener(`keydown`, (e) => {
  if (P.phase !== `ready` || /input|textarea|select/i.test((e.target && e.target.tagName) || ``) || document.querySelector(`.present`) || (P.modal && e.key !== `Escape`))
    return;
  let t = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && t === `z`) {
    (e.preventDefault(), e.shiftKey ? Qn() : Zn());
    return;
  }
  if ((e.ctrlKey || e.metaKey) && t === `y`) {
    (e.preventDefault(), Qn());
    return;
  }
  if ((e.ctrlKey || e.metaKey) && t === `a`) {
    e.preventDefault();
    let t = Z() > 1 ? Q(N(P.curPost || 1, 1, Z())) : { x: 0, y: 0, w: P.doc.W, h: P.doc.H };
    (Hr(
      B().filter(
        (e) =>
          e.visible &&
          e.type !== `paint` &&
          !e.ground &&
          !e.wash &&
          (() => {
            let n = U(e),
              r = n.x + n.w / 2,
              i = n.y + n.h / 2;
            return r >= t.x && r < t.x + t.w && i >= t.y && i < t.y + t.h;
          })(),
      ),
    ),
      (P.tool = `move`),
      so(),
      X(),
      W());
    return;
  }
  if (e.ctrlKey || e.metaKey) return;
  if (kr() && (e.key === `PageDown` || e.key === `PageUp`)) {
    (e.preventDefault(), bo((P.curPost || 1) + (e.key === `PageDown` ? 1 : -1)));
    return;
  }
  if (P.crop && t === `enter`) {
    (e.preventDefault(), Gi());
    return;
  }
  if (P.crop && t === `escape`) {
    ((P.crop = null), W());
    return;
  }
  if (t === `f` && e.shiftKey && !e.metaKey && !e.ctrlKey && P.doc && P.doc.layout === `slides`) {
    (e.preventDefault(), Qo());
    return;
  }
  if (t === `escape`) {
    P.modal ? ((P.modal = null), (Fs &&= (Fs.destroy(), null)), $()) : ((P.sel = null), (P.active = ``), (P.multi = []), X(), W());
    return;
  }
  if ((t === `delete` || t === `backspace`) && (P.multi || []).length) {
    (e.preventDefault(), Qs());
    return;
  }
  if ((P.multi || []).length && [`arrowleft`, `arrowright`, `arrowup`, `arrowdown`].includes(t)) {
    e.preventDefault();
    let n = e.shiftKey ? 10 : 1;
    (H(),
      Vr().forEach((e) => {
        e.x != null && (t === `arrowleft` && (e.x -= n), t === `arrowright` && (e.x += n), t === `arrowup` && (e.y -= n), t === `arrowdown` && (e.y += n));
      }),
      z(),
      W());
    return;
  }
  if (t === `enter` && P.active) {
    let t = V(P.active);
    if (t && t.type === `text`) {
      (e.preventDefault(), ui(t, !1));
      return;
    }
  }
  if ((t === `delete` || t === `backspace`) && P.active) {
    let t = V(P.active);
    t && t.type !== `paint` && (e.preventDefault(), tc());
    return;
  }
  if (t === ` `) {
    (e.preventDefault(), P.panKey || ((P.panKey = !0), F && F.classList.add(`canpan`)));
    return;
  }
  if (t === `+` || t === `=`) {
    Fr(P.zoom * 1.25);
    return;
  }
  if (t === `-` || t === `_`) {
    Fr(P.zoom / 1.25);
    return;
  }
  if (t === `0`) {
    Lr();
    return;
  }
  if (t === `1` && !e.shiftKey) {
    Fr(1);
    return;
  }
  if (t === `pagedown` || t === `.`) {
    Z() > 1 && Ir((P.curPost || 1) + 1);
    return;
  }
  if (t === `pageup` || t === `,`) {
    Z() > 1 && Ir((P.curPost || 1) - 1);
    return;
  }
  if (t === `x`) {
    (([P.fg, P.bg] = [P.bg, P.fg]), so());
    return;
  }
  if (t === `[`) {
    ((P.size = Math.max(1, P.size - 1)), X());
    return;
  }
  if (t === `]`) {
    ((P.size = Math.min(200, P.size + 1)), X());
    return;
  }
  let n = On.find((e) => e[2].toLowerCase() === t);
  n && ((P.tool = n[0]), so(), X());
  let r = V(P.active);
  if (r && r.x != null && [`arrowleft`, `arrowright`, `arrowup`, `arrowdown`].includes(t)) {
    e.preventDefault();
    let n = e.shiftKey ? 10 : 1;
    (P.nudgeT || H(),
      clearTimeout(P.nudgeT),
      (P.nudgeT = setTimeout(() => {
        P.nudgeT = 0;
      }, 800)),
      t === `arrowleft` && (r.x -= n),
      t === `arrowright` && (r.x += n),
      t === `arrowup` && (r.y -= n),
      t === `arrowdown` && (r.y += n),
      z(),
      W());
  }
  if (kr() && !(r && r.x != null) && !(P.multi || []).length) {
    if (t === `arrowdown` || t === `arrowright`) {
      (e.preventDefault(), bo((P.curPost || 1) + 1));
      return;
    }
    if (t === `arrowup` || t === `arrowleft`) {
      (e.preventDefault(), bo((P.curPost || 1) - 1));
      return;
    }
  }
  P.doc.layout === `slides` && t === `p` && !e.altKey && (e.preventDefault(), Zo(P.curPost || 1));
}),
  window.addEventListener(`resize`, () => {
    P.phase === `ready` && Lr();
  }),
  document.addEventListener(`keyup`, (e) => {
    e.key === ` ` && P.panKey && ((P.panKey = !1), F && F.classList.remove(`canpan`));
  }),
  document.addEventListener(`visibilitychange`, () => {
    document.visibilityState === `hidden` && P.dirty && Ka();
  }),
  window.addEventListener(`beforeunload`, (e) => {
    P.dirty && (Ka(), e.preventDefault(), (e.returnValue = ``));
  }));
try {
  ((P.snapOff = !!localStorage.getItem(`xn.snapOff`)), (P.gapsOn = !!localStorage.getItem(`xn.gaps`)));
} catch {}
((window.xnihil = P),
  ro(),
  eo().catch((e) => {
    ((P.phase = `error`), (P.err = String(e.message || e)), ro());
  }),
  requestAnimationFrame(Mr),
  _({
    sb: k,
    id: Tn,
    name: () => (P.meta && !Qa && P.phase === `ready` ? P.meta.name || `` : null),
    setName: (e) => {
      P.meta.name = e;
      let t = document.getElementById(`b-name`);
      t && (t.value = e);
    },
  }));
export { le as _, We as a, me as c, xe as d, oe as f, ce as g, ue as h, qe as i, _e as l, de as m, St as n, be as o, se as p, xt as r, Se as s, bt as t, ye as u };
