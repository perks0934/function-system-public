import { t as e } from "./dist-2.js";
/* empty css           */ import { t } from "./ctxmenu.js";
import { t as n } from "./leave.js";
var r = [
    `the fool`,
    `the magician`,
    `the high priestess`,
    `the empress`,
    `the emperor`,
    `the hierophant`,
    `the lovers`,
    `the chariot`,
    `strength`,
    `the hermit`,
    `wheel of fortune`,
    `justice`,
    `the hanged man`,
    `death`,
    `temperance`,
    `the devil`,
    `the tower`,
    `the star`,
    `the moon`,
    `the sun`,
    `judgement`,
    `the world`,
  ],
  i = [`0`, `I`, `II`, `III`, `IV`, `V`, `VI`, `VII`, `VIII`, `IX`, `X`, `XI`, `XII`, `XIII`, `XIV`, `XV`, `XVI`, `XVII`, `XVIII`, `XIX`, `XX`, `XXI`],
  a = [
    [`a beginning, a leap, innocence`, `recklessness, a hesitation`],
    [`skill, will, the means are at hand`, `trickery, talent left unused`],
    [`intuition, what is hidden, waiting`, `secrets, staying on the surface`],
    [`abundance, making, care`, `dependence, growth held back`],
    [`structure, authority, order`, `rigidity, too much control`],
    [`tradition, teaching, the institution`, `dissent, a way of your own`],
    [`a choice, a union, what you value`, `imbalance, a wrong choice`],
    [`will, direction, a victory`, `scattered forces, no direction`],
    [`patience, courage, gentleness`, `doubt, force where it is not needed`],
    [`solitude, looking inward`, `isolation, withdrawal`],
    [`change, cycles, chance`, `bad luck, resisting the change`],
    [`fairness, cause and effect, clarity`, `unfairness, avoiding the consequences`],
    [`a pause, another point of view, letting go`, `stalling, a useless sacrifice`],
    [`an end, a transformation`, `refusing the end, stagnation`],
    [`balance, mixing, measure`, `excess, imbalance`],
    [`attachment, temptation`, `release, breaking free`],
    [`sudden change, a collapse, a revelation`, `a disaster avoided, fear of change`],
    [`hope, renewal, calm`, `discouragement`],
    [`illusion, dreams, uncertainty`, `the confusion lifts`],
    [`joy, success, clarity`, `a cloud, a delay`],
    [`awakening, a call, a reckoning`, `self-doubt, refusing the call`],
    [`completion, wholeness, arrival`, `unfinished, one step missing`],
  ],
  o = [`wands`, `cups`, `swords`, `pentacles`],
  s = [`ace`, `two`, `three`, `four`, `five`, `six`, `seven`, `eight`, `nine`, `ten`, `page`, `knight`, `queen`, `king`],
  c = [`A`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `P`, `Kn`, `Q`, `K`],
  l = [
    [
      `a spark, a new project`,
      `planning, looking ahead`,
      `expansion, waiting for the ships`,
      `celebration, a home`,
      `competition, friction`,
      `recognition, a win`,
      `holding your ground`,
      `speed, news arriving`,
      `resilience, the last stand`,
      `a burden, too much taken on`,
      `enthusiasm, a message`,
      `impulse, setting off`,
      `confidence, warmth`,
      `vision, leading`,
    ],
    [
      `a new feeling, an opening`,
      `a bond, a partnership`,
      `friendship, celebration`,
      `apathy, an offer not seen`,
      `loss, regret`,
      `memory, childhood`,
      `choices, illusions`,
      `walking away`,
      `satisfaction, a wish granted`,
      `harmony, family`,
      `a tender message, imagination`,
      `an offer, romance`,
      `compassion, intuition`,
      `calm in the feelings`,
    ],
    [
      `clarity, a breakthrough`,
      `a stalemate, a hard choice`,
      `heartbreak, sorrow`,
      `rest, recovery`,
      `a hollow win, conflict`,
      `a passage, leaving trouble behind`,
      `strategy, deception`,
      `feeling trapped`,
      `worry, sleepless nights`,
      `an ending, the bottom`,
      `curiosity, vigilance`,
      `haste, charging ahead`,
      `clear judgement, independence`,
      `intellect, authority`,
    ],
    [
      `an opportunity, a gift`,
      `juggling, adapting`,
      `craft, working together`,
      `holding on, saving`,
      `hardship, being left out`,
      `generosity, giving and receiving`,
      `patience, the long view`,
      `diligence, practice`,
      `independence, comfort`,
      `legacy, wealth`,
      `study, a new skill`,
      `method, steady work`,
      `practical care`,
      `security, abundance`,
    ],
  ];
function u(e) {
  return e < 22 ? r[e] : s[(e - 22) % 14] + ` of ` + o[Math.floor((e - 22) / 14)];
}
function d(e, t) {
  if (e < 22) return a[e][+!!t];
  let n = l[Math.floor((e - 22) / 14)][(e - 22) % 14];
  return t ? n + `, blocked or turned inward` : n;
}
function ee(e) {
  return e < 22 ? i[e] : c[(e - 22) % 14];
}
var f = (e) => +e.toFixed(2),
  p = (e, t, n, r, i = `l`) => `<line class="${i}" x1="${f(e)}" y1="${f(t)}" x2="${f(n)}" y2="${f(r)}"/>`,
  m = (e, t, n, r = `l`) => `<circle class="${r}" cx="${f(e)}" cy="${f(t)}" r="${f(n)}"/>`,
  h = (e, t, n, r, i = `l`) => `<rect class="${i}" x="${f(e)}" y="${f(t)}" width="${f(n)}" height="${f(r)}"/>`,
  g = (e, t = `l`) => `<path class="${t}" d="${e}"/>`,
  _ = (e, t = `l`) => `<polygon class="${t}" points="${e.map((e) => f(e[0]) + `,` + f(e[1])).join(` `)}"/>`;
function v(e, t, n, r, i, a = -Math.PI / 2) {
  let o = [];
  for (let s = 0; s < i * 2; s++) {
    let c = s % 2 ? r : n,
      l = a + (s * Math.PI) / i;
    o.push([e + c * Math.cos(l), t + c * Math.sin(l)]);
  }
  return o;
}
var y = (e, t, n) =>
    g(
      `M${e} ${t} C${e - n * 0.4} ${t - n * 0.48},${e - n} ${t - n * 0.48},${e - n} ${t} C${e - n} ${t + n * 0.48},${e - n * 0.4} ${t + n * 0.48},${e} ${t} C${e + n * 0.4} ${t - n * 0.48},${e + n} ${t - n * 0.48},${e + n} ${t} C${e + n} ${t + n * 0.48},${e + n * 0.4} ${t + n * 0.48},${e} ${t} Z`,
    ),
  b = (e, t, n, r = `l`) =>
    g(`M${e - 8 * n} ${t - 10 * n} L${e + 8 * n} ${t - 10 * n} L${e + 5 * n} ${t + 2 * n} L${e - 5 * n} ${t + 2 * n} Z`, r) +
    p(e, t + 2 * n, e, t + 9 * n) +
    p(e - 5 * n, t + 10 * n, e + 5 * n, t + 10 * n),
  te = [
    () => m(110, 52, 9) + g(`M14 176 L92 176 L92 198`) + g(`M60 172 Q 84 108 104 130`, `l d`) + m(104, 136, 11, `b`) + h(38, 162, 11, 14, `f`),
    () =>
      y(70, 56, 22) +
      p(70, 76, 70, 132) +
      m(70, 76, 4, `b`) +
      h(24, 160, 92, 8, `f`) +
      p(32, 168, 32, 198) +
      p(108, 168, 108, 198) +
      b(38, 150, 0.7) +
      p(58, 138, 58, 158) +
      p(52, 152, 64, 152) +
      p(80, 138, 80, 158) +
      m(99, 150, 7) +
      m(99, 150, 2, `f`),
    () =>
      h(22, 46, 18, 152, `f`) +
      h(100, 46, 18, 152) +
      `<text class="tw" x="31" y="64" text-anchor="middle">B</text><text class="t" x="109" y="64" text-anchor="middle">J</text>` +
      h(52, 84, 36, 50) +
      p(70, 92, 70, 126) +
      p(58, 106, 82, 106) +
      m(70, 172, 14, `b`) +
      m(77, 167, 12, `w`),
    () =>
      Array.from({ length: 12 }, (e, t) => {
        let n = ((-160 + (t * 140) / 11) * Math.PI) / 180;
        return m(70 + 50 * Math.cos(n), 104 + 50 * Math.sin(n), 2.2, `f`);
      }).join(``) +
      m(70, 104, 22) +
      m(70, 104, 6, `b`) +
      p(70, 126, 70, 178) +
      p(54, 154, 86, 154) +
      [22, 34, 46, 94, 106, 118].map((e) => p(e, 198, e + 5, 184)).join(``),
    () => h(34, 62, 72, 112) + g(`M34 62 L44 48 L54 62`) + g(`M86 62 L96 48 L106 62`) + h(54, 82, 32, 32, `b`) + p(70, 114, 70, 172) + p(24, 188, 116, 188),
    () => p(70, 42, 70, 196) + p(60, 60, 80, 60) + p(54, 76, 86, 76) + p(48, 92, 92, 92) + p(44, 148, 96, 192) + p(96, 148, 44, 192) + m(44, 148, 6) + m(96, 148, 6, `b`),
    () =>
      _(
        [
          [70, 44],
          [44, 88],
          [96, 88],
        ],
        `b`,
      ) +
      p(26, 104, 114, 104) +
      m(48, 150, 18) +
      m(92, 150, 18, `f`) +
      p(22, 188, 118, 188),
    () =>
      [40, 55, 70, 85, 100].map((e) => m(e, 62, 2.4, `f`)).join(``) +
      p(34, 72, 106, 72) +
      h(38, 84, 64, 58) +
      m(70, 113, 10, `b`) +
      m(46, 160, 13) +
      m(94, 160, 13) +
      p(33, 160, 107, 160) +
      h(36, 182, 20, 12, `f`) +
      h(84, 182, 20, 12),
    () =>
      y(70, 58, 18) +
      m(70, 136, 26) +
      Array.from({ length: 18 }, (e, t) => {
        let n = (t * Math.PI) / 9;
        return p(70 + 30 * Math.cos(n), 136 + 30 * Math.sin(n), 70 + 40 * Math.cos(n), 136 + 40 * Math.sin(n));
      }).join(``) +
      m(60, 128, 3, `f`) +
      m(80, 128, 3, `f`) +
      p(60, 148, 80, 148) +
      h(54, 140, 32, 7, `b`),
    () =>
      p(44, 50, 44, 198) +
      p(84, 56, 84, 74) +
      _(Array.from({ length: 6 }, (e, t) => [84 + 22 * Math.cos((t * Math.PI) / 3), 96 + 22 * Math.sin((t * Math.PI) / 3)])) +
      _(v(84, 96, 13, 7.5, 6), `b`) +
      p(14, 198, 126, 198),
    () =>
      m(70, 118, 46) +
      m(70, 118, 24) +
      Array.from({ length: 8 }, (e, t) => {
        let n = (t * Math.PI) / 4;
        return p(70 + 24 * Math.cos(n), 118 + 24 * Math.sin(n), 70 + 46 * Math.cos(n), 118 + 46 * Math.sin(n));
      }).join(``) +
      m(70, 118, 6, `b`) +
      m(22, 46, 5, `f`) +
      m(118, 46, 5, `f`) +
      m(22, 192, 5, `f`) +
      m(118, 192, 5, `f`),
    () =>
      p(70, 54, 70, 176) +
      m(70, 52, 4, `b`) +
      h(48, 176, 44, 12, `f`) +
      p(28, 74, 112, 74) +
      p(28, 74, 18, 110) +
      p(28, 74, 38, 110) +
      g(`M14 110 Q 28 126 42 110`) +
      p(112, 74, 102, 110) +
      p(112, 74, 122, 110) +
      g(`M98 110 Q 112 126 126 110 Z`, `b`),
    () =>
      p(20, 46, 120, 46) +
      p(28, 46, 28, 198) +
      p(112, 46, 112, 198) +
      p(70, 46, 70, 112) +
      g(`M70 84 L88 84 L88 102`) +
      _([
        [54, 112],
        [86, 112],
        [70, 146],
      ]) +
      m(70, 160, 18, `l d`) +
      m(70, 160, 11, `b`),
    () =>
      p(34, 46, 34, 118) +
      h(34, 46, 46, 30, `f`) +
      m(57, 61, 7, `w`) +
      p(14, 166, 126, 166) +
      g(`M52 166 A 18 18 0 0 1 88 166 Z`, `b`) +
      h(22, 128, 14, 38) +
      h(104, 128, 14, 38),
    () =>
      g(`M28 68 L52 68 L48 88 L32 88 Z`) +
      g(`M88 118 L112 118 L108 138 L92 138 Z`, `b`) +
      g(`M48 88 C 70 96, 68 112, 92 120`, `l d`) +
      h(54, 160, 32, 32) +
      _(
        [
          [70, 166],
          [82, 188],
          [58, 188],
        ],
        `b`,
      ),
    () =>
      m(70, 94, 40) +
      _(v(70, 94, 36, 14, 5, Math.PI / 2)) +
      m(70, 94, 4, `b`) +
      h(60, 150, 20, 12, `f`) +
      p(60, 156, 50, 166) +
      p(80, 156, 90, 166) +
      m(48, 174, 9) +
      m(92, 174, 9),
    () =>
      h(54, 76, 32, 122) +
      h(64, 98, 12, 16, `f`) +
      h(64, 134, 12, 16) +
      _(
        [
          [48, 62],
          [54, 46],
          [80, 42],
          [86, 58],
        ],
        `f`,
      ) +
      _(
        [
          [122, 34],
          [98, 62],
          [108, 64],
          [84, 94],
          [100, 68],
          [90, 66],
        ],
        `b`,
      ) +
      h(30, 96, 6, 6, `f`) +
      h(24, 130, 5, 5, `f`) +
      h(104, 118, 6, 6, `f`) +
      h(110, 152, 5, 5, `f`),
    () =>
      _(v(70, 86, 28, 11, 8), `b`) +
      [
        [28, 50],
        [112, 50],
        [24, 98],
        [116, 98],
        [34, 140],
        [106, 140],
        [70, 132],
      ]
        .map(([e, t]) => _(v(e, t, 7, 2.6, 8), `f`))
        .join(``) +
      g(`M58 154 L82 154 L78 168 L62 168 Z`) +
      g(`M14 184 Q 28 176 42 184 T 70 184 T 98 184 T 126 184`),
    () =>
      m(70, 68, 24, `b`) +
      m(81, 60, 20, `w`) +
      m(52, 104, 2.2, `f`) +
      m(70, 110, 2.2, `f`) +
      m(88, 104, 2.2, `f`) +
      h(16, 122, 16, 58) +
      h(108, 122, 16, 58) +
      g(`M70 186 C 58 168, 84 154, 70 128`) +
      g(`M42 198 Q 70 180 98 198`),
    () =>
      m(70, 92, 26, `b`) +
      Array.from({ length: 16 }, (e, t) => {
        let n = (t * Math.PI) / 8;
        return p(70 + 32 * Math.cos(n), 92 + 32 * Math.sin(n), 70 + (t % 2 ? 40 : 48) * Math.cos(n), 92 + (t % 2 ? 40 : 48) * Math.sin(n));
      }).join(``) +
      h(14, 168, 112, 28) +
      p(14, 182, 126, 182) +
      [42, 70, 98].map((e) => p(e, 168, e, 182)).join(``) +
      [28, 56, 84, 112].map((e) => p(e, 182, e, 196)).join(``),
    () =>
      _(
        [
          [20, 44],
          [26, 38],
          [96, 88],
          [90, 96],
        ],
        `f`,
      ) +
      h(56, 72, 18, 16, `b`) +
      h(22, 172, 96, 16) +
      m(42, 154, 8) +
      m(70, 148, 8, `f`) +
      m(98, 154, 8) +
      p(36, 140, 30, 128) +
      p(48, 140, 54, 128) +
      p(64, 134, 58, 120) +
      p(76, 134, 82, 120) +
      p(92, 140, 86, 128) +
      p(104, 140, 110, 128),
    () =>
      `<ellipse class="l lw" cx="70" cy="118" rx="36" ry="58"/>` +
      p(62, 56, 78, 64) +
      p(62, 64, 78, 56) +
      p(62, 172, 78, 180) +
      p(62, 180, 78, 172) +
      m(70, 96, 7, `b`) +
      p(70, 103, 70, 140) +
      p(70, 112, 58, 104) +
      p(70, 112, 82, 120) +
      p(70, 140, 62, 158) +
      p(70, 140, 82, 150) +
      m(22, 46, 5, `f`) +
      m(118, 46, 5) +
      m(22, 192, 5) +
      m(118, 192, 5, `f`),
  ];
function x(e, t, n, r, i) {
  return e === 0
    ? p(t, n - 12 * r, t, n + 12 * r) + m(t, n - 12 * r, 2.8 * r, i ? `b` : `f`) + p(t, n - 3 * r, t + 6 * r, n - 8 * r)
    : e === 1
      ? b(t, n, r, i ? `b` : `l`)
      : e === 2
        ? p(t, n - 13 * r, t, n + 9 * r) + p(t - 6.5 * r, n + 4 * r, t + 6.5 * r, n + 4 * r) + m(t, n + 12 * r, 2.4 * r, i ? `b` : `f`)
        : m(t, n, 9 * r) + _(v(t, n, 6.5 * r, 2.6 * r, 5), i ? `b` : `f`);
}
var ne = {
    2: [
      [70, 70],
      [70, 166],
    ],
    3: [
      [70, 60],
      [70, 118],
      [70, 176],
    ],
    4: [
      [44, 70],
      [96, 70],
      [44, 166],
      [96, 166],
    ],
    5: [
      [44, 70],
      [96, 70],
      [70, 118],
      [44, 166],
      [96, 166],
    ],
    6: [
      [44, 62],
      [96, 62],
      [44, 118],
      [96, 118],
      [44, 174],
      [96, 174],
    ],
    7: [
      [44, 62],
      [96, 62],
      [70, 90],
      [44, 118],
      [96, 118],
      [44, 174],
      [96, 174],
    ],
    8: [
      [44, 60],
      [96, 60],
      [70, 88],
      [44, 118],
      [96, 118],
      [70, 148],
      [44, 176],
      [96, 176],
    ],
    9: [
      [44, 56],
      [96, 56],
      [44, 96],
      [96, 96],
      [70, 118],
      [44, 140],
      [96, 140],
      [44, 180],
      [96, 180],
    ],
    10: [
      [44, 54],
      [96, 54],
      [70, 76],
      [44, 100],
      [96, 100],
      [44, 136],
      [96, 136],
      [70, 160],
      [44, 182],
      [96, 182],
    ],
  },
  re = [
    () => h(62, 54, 16, 16),
    () => p(50, 62, 88, 62) + g(`M80 54 L90 62 L80 70`),
    () => g(`M54 72 L54 54 L62 64 L70 50 L78 64 L86 54 L86 72 Z`),
    () => g(`M50 72 L50 52 L58 62 L64 50 L70 60 L76 50 L82 62 L90 52 L90 72 Z`, `f`),
  ];
function ie(e) {
  let t = Math.floor((e - 22) / 14),
    n = (e - 22) % 14;
  if (n === 0) return x(t, 70, 118, 2.6, !0);
  if (n < 10) {
    let e = n + 1 <= 6 ? 1.3 : 1.08;
    return ne[n + 1].map(([n, r]) => x(t, n, r, e, !1)).join(``);
  }
  return re[n - 10]() + x(t, 70, 128, 2.2, n === 13);
}
function S(e) {
  let t = e < 22 ? te[e]() : ie(e),
    n = u(e).toUpperCase();
  return (
    `<svg viewBox="0 0 140 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${u(e)}"><rect class="bg" x="0" y="0" width="140" height="240"/><rect class="fr" x="4" y="4" width="132" height="232"/><text class="num" x="12" y="22">${ee(e)}</text>` +
    (e >= 22 ? `<text class="num" x="128" y="22" text-anchor="end">${o[Math.floor((e - 22) / 14)]}</text>` : ``) +
    t +
    `<line class="fr" x1="4" y1="206" x2="136" y2="206"/><text class="nm" x="70" y="224" text-anchor="middle"${n.length > 16 ? ` textLength="116" lengthAdjust="spacingAndGlyphs"` : ``}>${n}</text></svg>`
  );
}
function C() {
  let e = ``;
  for (let t = 0; t < 12; t++) for (let n = 0; n < 7; n++) (n + t) % 2 == 0 && (e += h(18 + n * 15, 18 + t * 17, 9, 9, `f`));
  return `<svg viewBox="0 0 140 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect class="bg" x="0" y="0" width="140" height="240"/><rect class="fr" x="4" y="4" width="132" height="232"/>${e}${h(36, 86, 68, 68, `w`)}${m(70, 120, 20, `b`)}${m(70, 120, 28)}</svg>`;
}
var ae = [
    `a figure already in the air past the edge of the cliff, the sun behind, a small dog at the edge. the step into the unknown, taken lightly.`,
    `the sign of infinity above a raised wand, and on the table the four suits: cup, sword, wand, pentacle. everything needed is already there.`,
    `two pillars, one black and one white (B and J, the pillars of the temple), a closed scroll between them, the moon at her feet. what is known and not said.`,
    `a crown of twelve stars, the sign of venus, wheat growing at the foot. things that grow when they are tended.`,
    `a throne with rams at its corners, a square of power, the sceptre. structure, rules, the father.`,
    `the triple cross and two crossed keys. the institution, what is handed down.`,
    `an angel as a triangle above two figures, one white and one black. a union, and a choice between two.`,
    `a car under a canopy of stars, two wheels, two sphinxes of opposite colours. opposites held together by will.`,
    `the sign of infinity above a lion, its mouth held shut by a hand. force tamed by gentleness.`,
    `a staff and a lantern with a six-pointed star inside. a light that shows a few steps at a time.`,
    `the wheel turning, a creature in each corner. what goes up comes down.`,
    `the scales on their post, one pan heavier. cause and effect, a fair measure.`,
    `a figure hung by one foot, the other leg bent, hands behind the back, a halo around the head. upside down and calm: another point of view.`,
    `a black flag with a white rose, the sun between two towers on the horizon. an end that clears the way; almost never a death.`,
    `water poured from one cup into the other, a triangle in a square. mixing, measure, patience.`,
    `a reversed pentagram, two figures chained to a block, the chains loose enough to slip off. what binds us with our consent.`,
    `a tower struck by lightning, the crown thrown off, bricks falling. the sudden collapse of what was not solid.`,
    `a great star and seven small ones above the water, a jug pouring. hope, after the tower.`,
    `the moon dripping, two towers, a path rising from a pool. a way lit only by reflected light.`,
    `the sun and its rays above a wall. clarity, warmth, being seen.`,
    `a trumpet with its banner, figures rising from their coffins. a call that wakes.`,
    `a figure dancing inside a wreath, a creature in each corner. a cycle completed.`,
  ],
  oe = [
    `what would you do if you were not afraid of looking foolish?`,
    `what do you already have in hand that you are not using?`,
    `what do you know that you have not said, even to yourself?`,
    `what needs care to grow?`,
    `where do you need a structure, and where is it too rigid?`,
    `whose rules are you following, and do you agree with them?`,
    `what choice is this really about?`,
    `where do you want to go, and what pulls you two ways?`,
    `where could gentleness do more than force?`,
    `what would you see if you stepped away for a while?`,
    `what is changing that you cannot control, and what can you?`,
    `what is the fair thing here, also towards yourself?`,
    `what happens if you stop pushing and look at it upside down?`,
    `what has already ended, even if you have not let it go?`,
    `what needs to be mixed, slowly and in the right measure?`,
    `what keeps you tied, and do you want it to?`,
    `what is falling apart that was not solid?`,
    `what gives you hope now?`,
    `what are you unsure of, and what is only a fear?`,
    `what is clear and simple here?`,
    `what is calling you, and are you answering?`,
    `what is complete, and what comes after it?`,
  ],
  se = [
    `wands are fire: will, work, desire, starting things.`,
    `cups are water: feelings, relations, dreams.`,
    `swords are air: thought, words, conflict, decisions.`,
    `pentacles are earth: money, the body, time, things made by hand.`,
  ],
  ce = [
    `what do you want to start or push forward?`,
    `what do you feel about it, and towards whom?`,
    `what are you telling yourself about it, and is it true?`,
    `what does it cost or give you, in time, money or energy?`,
  ],
  le = [
    `the reading is about will, work and what you want to start.`,
    `the reading is about feelings and the people close to you.`,
    `the reading is about thoughts, words and conflict.`,
    `the reading is about money, the body and things made by hand.`,
  ],
  ue = [
    `the ace, a seed`,
    `two, a pair or a choice`,
    `three, a first result`,
    `four, stability or a pause`,
    `five, a crisis`,
    `six, a balance found again`,
    `seven, a test`,
    `eight, movement and practice`,
    `nine, close to the end`,
    `ten, the end of a cycle, its full weight`,
    `the page, a beginner or a message`,
    `the knight, someone who moves`,
    `the queen, someone who holds and understands`,
    `the king, someone who rules and decides`,
  ];
function de(e) {
  if (e < 22) return ae[e];
  let t = Math.floor((e - 22) / 14),
    n = (e - 22) % 14;
  return se[t] + ` ` + ue[n] + `.` + (n >= 10 ? ` a court card is often a person in the matter, or a side of you.` : ``);
}
function fe(e) {
  if (e < 22) return oe[e];
  let t = Math.floor((e - 22) / 14);
  return (e - 22) % 14 >= 10 ? `who in your life is this, or which side of you?` : ce[t];
}
var pe = (e) => (e < 22 ? -1 : (e - 22) % 14),
  me = (e) => (e < 22 ? -1 : Math.floor((e - 22) / 14)),
  he = [`heaven`, `thunder`, `water`, `mountain`, `earth`, `wind`, `fire`, `lake`],
  ge = [
    `the creative, strength`,
    `the arousing, movement`,
    `the abysmal, danger`,
    `keeping still, a stop`,
    `the receptive, devotion`,
    `the gentle, what penetrates`,
    `the clinging, clarity`,
    `the joyous, an opening`,
  ],
  _e = [
    `the beginning, what is still below the surface`,
    `your own place, the inner side of the matter`,
    `the passage from inside to outside, often difficult`,
    `the threshold of the outer world, close to those who decide`,
    `the centre of action, the strongest place`,
    `the end, what goes beyond the matter`,
  ],
  ve =
    `strength that starts things. act, keep going, choose the right moment.(yield and follow. success comes from supporting rather than leading.(a confused start, like a seed breaking the ground. persevere, gather help, do not force.(you do not know yet. ask, learn, accept guidance; do not ask the same question twice.(the time is not ripe. wait with confidence, eat and rest, be ready.(a dispute. stop halfway, look for someone to mediate, do not push it to the end.(organisation and discipline under a good lead. the group counts more than the single.(union. join others, or let them gather around you; do not come late.(small restraints. gentle influence, patience with details; the rain is not here yet.(careful conduct. walk with tact, as on the tail of a tiger.(harmony: heaven and earth meet. a good time to grow and share.(stagnation: heaven and earth apart. withdraw, keep your integrity, wait.(fellowship with others, in the open, towards a shared aim.(abundance. use it with modesty and generosity.(keep low. balance and moderation bring the matter to its end.(energy that moves people. prepare, then move with it.(adapt to the times. to lead, first follow.(repair what has gone bad. think before acting, and after.(something good draws near. use the time, it will not last.(step back and look. what you do is watched, be an example.(an obstacle has to be bitten through. decide, act, be just.(grace, form, beauty. pleasant, and right for small matters.(things fall apart. do not act; let it pass and keep what is solid.(the turning point. what had gone comes back; start again slowly.(act without hidden aims. the unexpected can come, good or bad.(great strength held back. study, accumulate, then act.(nourishment. watch what you feed yourself and others, in food and in words.(too much weight on the beam, it bends. act soon, find a way out.(danger, repeated. keep your heart steady and flow like water.(clarity, light, fire that clings to what it burns. depend on what is right.(mutual attraction. be open and receptive.(constancy. keep the course over time.(withdraw in time, without bitterness. retreat is not defeat.(strength at its height. use it rightly, do not overreach.(progress, recognition. advance in the light.(hard times. hide your light, keep it burning inside.(the family, the group: everyone in their place, loyalty.(opposition, estrangement. small things can still work.(an obstacle ahead. stop, turn to others, look inside.(release after tension. forgive, put things right, move on quickly.(decrease. less is more now; simplify, give something up.(increase. gain and growth; use it to help, act now.(breakthrough. say the truth openly, without force.(an unexpected encounter. be wary of what seems harmless.(gathering. people assemble around a shared centre; prepare.(pushing upward, like a tree. steady effort brings you up.(exhaustion, constraint. keep your spirit; words count little now.(the well: a source that does not change. draw from it and keep it clean.(revolution, moulting. change at the right moment, and say why.(the cauldron: nourishment and transformation. a vessel for what matters.(shock, thunder. fear first, then laughter; stay collected.(keeping still, the mountain. stop, quiet the mind.(development, step by step, like a tree on a mountain.(a subordinate position. act with tact, know where you stand.(abundance, a peak. enjoy it without worry, it will not last.(the wanderer, the guest. be careful, modest, keep moving.(the gentle, the wind. a small steady influence goes everywhere.(joy shared, open exchange, lakes that feed each other.(dispersion. dissolve what is rigid, gather around something shared.(limitation. set limits, but not too harsh ones.(inner truth. sincerity reaches even the stubborn.(attend to small things. this is not the time for great ones.(after completion. things are in order; stay alert, decline begins.(before completion. almost there; careful, the crossing is not over.`.split(
      `(`,
    ),
  ye = [
    `think of your question, then cast the coins. each throw of three coins makes one line: heads count 3, tails 2.`,
    `7 is an unbroken line, 8 a broken one. 9 and 6 are old lines, unbroken and broken, that are changing into their opposite.`,
    `six throws build the hexagram from the bottom up: the lower three lines are one trigram, the upper three another.`,
    `read the first hexagram: it is the situation. then the changing lines, if there are any: they are the points where it moves. the second hexagram, made by changing them, is where it is going.`,
    `the texts here are short summaries. for the judgements and the texts of each line, a translation such as richard wilhelm's is the classic.`,
  ],
  be = window.FS_CONFIG || {},
  w = e(be.url, be.key, { auth: { persistSession: !0, autoRefreshToken: !0, detectSessionInUrl: !1, lock: (e, t, n) => n() } }),
  T = new URLSearchParams(location.search).get(`id`) || ``,
  E = (e, t = document) => t.querySelector(e),
  D = (e, t = document) => [...t.querySelectorAll(e)],
  O = (e) => String(e ?? ``).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  k = (e = ``) => e + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3),
  A = (e) => {
    let t = new Uint32Array(1);
    return (crypto.getRandomValues(t), t[0] % e);
  },
  j = [
    [`iching`, `i ching`],
    [`tarot`, `tarot`],
    [`die`, `dice`],
    [`ball`, `8-ball`],
    [`cutup`, `cut-up`],
    [`wheel`, `wheel`],
    [`deck`, `deck of cards`],
  ],
  M = { one: [`the card`], three: [`before`, `now`, `after`], cross: [`the matter`, `what crosses it`, `what lies under it`, `what is behind`, `what is ahead`] },
  xe = [
    `yes`,
    `without a doubt`,
    `go ahead`,
    `it is already happening`,
    `the signs say yes`,
    `most likely`,
    `do it today`,
    `yes, but smaller`,
    `count on it`,
    `better than you think`,
    `ask again tomorrow`,
    `not clear yet`,
    `the answer is in the room`,
    `ask someone else`,
    `hard to say from here`,
    `no`,
    `not like this`,
    `do not count on it`,
    `the signs say no`,
    `let it go`,
  ],
  N =
    `the creative.the receptive.difficulty at the beginning.youthful folly.waiting.conflict.the army.holding together.small taming.treading.peace.standstill.fellowship.great possession.modesty.enthusiasm.following.work on what has been spoiled.approach.contemplation.biting through.grace.splitting apart.return.innocence.great taming.nourishment.preponderance of the great.the abysmal.the clinging.influence.duration.retreat.great power.progress.darkening of the light.the family.opposition.obstruction.deliverance.decrease.increase.breakthrough.coming to meet.gathering together.pushing upward.oppression.the well.revolution.the cauldron.the arousing.keeping still.development.the marrying maiden.abundance.the wanderer.the gentle.the joyous.dispersion.limitation.inner truth.preponderance of the small.after completion.before completion`.split(
      `.`,
    ),
  P = { 111: 0, 100: 1, "010": 2, "001": 3, "000": 4, "011": 5, 101: 6, 110: 7 },
  Se = [
    [1, 34, 5, 26, 11, 9, 14, 43],
    [25, 51, 3, 27, 24, 42, 21, 17],
    [6, 40, 29, 4, 7, 59, 64, 47],
    [33, 62, 39, 52, 15, 53, 56, 31],
    [12, 16, 8, 23, 2, 20, 35, 45],
    [44, 32, 48, 18, 46, 57, 50, 28],
    [13, 55, 63, 22, 36, 37, 30, 49],
    [10, 54, 60, 41, 19, 61, 38, 58],
  ],
  F = (e) => Se[P[e.slice(0, 3).join(``)]][P[e.slice(3, 6).join(``)]],
  Ce = {
    wheel: { name: `yes, no, not yet`, entries: [`yes`, `no`, `not yet`, `do the opposite`, `ask someone else`, `yes, smaller`] },
    die: { name: `d6`, entries: [`1`, `2`, `3`, `4`, `5`, `6`], opts: { count: 1 } },
    tarot: { name: `tarot`, entries: [], opts: { spread: `three`, deck: `all`, rev: !0 } },
    ball: { name: `8-ball`, entries: xe },
    deck: {
      name: `constraints`,
      entries: [
        `only black and white`,
        `remove the title`,
        `make it twice as slow`,
        `use the first take`,
        `one colour only`,
        `put the important part at the edge`,
        `cut it in half`,
        `start from the end`,
        `no images`,
        `only images`,
        `repeat one element nine times`,
        `make it smaller than you think`,
        `ask the person next to you`,
        `leave a mistake in`,
        `use the oldest material you have`,
        `turn it upside down`,
      ],
    },
    iching: { name: `i ching`, entries: [] },
    cutup: {
      name: `cut-up`,
      entries: [
        `paste one or more texts here, one per paragraph.`,
        `the cut-up takes them apart in fragments of a few words and puts the fragments back in a new order.`,
      ],
      opts: { size: 3, lines: 8, per: 3 },
    },
  },
  I = { doc: null, meta: null, me: ``, email: ``, sel: ``, busy: !1, last: {}, people: {} };
async function we() {
  let { data: e } = await w.auth.getSession();
  if (!e || !e.session) {
    location.href = `/`;
    return;
  }
  I.email = String(e.session.user.email || ``).toLowerCase();
  let [t, n, r] = await Promise.all([
    w.from(`members`).select(`email,person`),
    w.from(`boards`).select(`id,data`).eq(`id`, T).maybeSingle(),
    w.from(`xn_content`).select(`id,data`).eq(`id`, T).maybeSingle(),
  ]);
  n.data
    ? ((I.me = ((t.data || []).find((e) => String(e.email).toLowerCase() === I.email) || {}).person || I.email.split(`@`)[0]),
      (I.meta = n.data.data || {}),
      (document.title = (I.meta.name || `burroughs`) + ` · burroughs`),
      (I.doc = r.data && r.data.data && r.data.data.mode === `burroughs` ? r.data.data : { v: 1, mode: `burroughs`, items: [], log: [], drawn: {} }),
      I.doc.items.length || ([`iching`, `tarot`, `die`, `ball`, `cutup`, `wheel`, `deck`].forEach((e) => Te(e, !0)), R()),
      (I.sel = I.doc.items[0] && I.doc.items[0].id),
      q())
    : (E(`#app`).innerHTML =
        `<div class="bar" id="bbar"></div><div class="msg">this piece does not exist, or it is not shared with you. &nbsp;<a href="/#tools">back to tools</a></div>`);
}
var L = 0;
function R() {
  (clearTimeout(L),
    (L = setTimeout(async () => {
      let { error: e } = await w.from(`xn_content`).upsert({ id: T, data: I.doc });
      z(e ? `not saved: ` + e.message : `saved`);
    }, 700)),
    z(`editing`));
}
function z(e) {
  let t = E(`#bst`);
  t && (t.textContent = e);
}
function Te(e, t) {
  let n = Ce[e],
    r = { id: k(`b`), kind: e, name: n.name, entries: n.entries.slice(), opts: { ...(n.opts || {}) } };
  return (I.doc.items.push(r), (I.sel = r.id), t || (R(), q()), r);
}
var B = () => {
  let e = I.doc.items.find((e) => e.id === I.sel);
  return (e && !e.opts && (e.opts = {}), e);
};
function Ee(e, t) {
  (I.doc.log.unshift({ at: new Date().toISOString(), by: I.me, item: e.name, kind: e.kind, result: t }), (I.doc.log = I.doc.log.slice(0, 80)), R());
}
function De() {
  let e = [];
  for (let t = 0; t < 6; t++) {
    let t = 0;
    for (let e = 0; e < 3; e++) t += A(2) ? 3 : 2;
    e.push(t);
  }
  let t = e.map((e) => +(e === 7 || e === 9)),
    n = e.map((e) => (e === 9 ? 0 : e === 6 ? 1 : +(e === 7))),
    r = F(t),
    i = e.map((e, t) => (e === 6 || e === 9 ? t + 1 : 0)).filter(Boolean),
    a = i.length ? F(n) : 0;
  return { throws: e, a: r, b: a, changing: i, text: r + `, ` + N[r - 1] + (a ? ` → ` + a + `, ` + N[a - 1] + ` (changing ` + i.join(`, `) + `)` : ``) };
}
function Oe(e) {
  let t = e.opts || {},
    n = Math.max(1, t.size || 3),
    r = Math.max(1, t.lines || 8),
    i = Math.max(1, t.per || 3),
    a = e.entries.join(` `).split(/\s+/).filter(Boolean);
  if (!a.length) return ``;
  let o = [];
  for (let e = 0; e < a.length; e += n) o.push(a.slice(e, e + n).join(` `));
  for (let e = o.length - 1; e > 0; e--) {
    let t = A(e + 1);
    [o[e], o[t]] = [o[t], o[e]];
  }
  let s = Math.min(o.length, r * i),
    c = [];
  for (let e = 0; e < s; e += i) c.push(o.slice(e, Math.min(s, e + i)).join(` `));
  return c.join(`
`);
}
function V(e) {
  let t = e.opts || {},
    n = M[t.spread] || M.one,
    r = Array.from({ length: t.deck === `major` ? 22 : 78 }, (e, t) => t);
  for (let e = r.length - 1; e > 0; e--) {
    let t = A(e + 1);
    [r[e], r[t]] = [r[t], r[e]];
  }
  let i = n.map((e, n) => ({ i: r[n], rev: t.rev !== !1 && A(2) === 1 }));
  return {
    cards: i,
    text: i.map((e, t) => (n.length > 1 ? n[t] + `: ` : ``) + u(e.i) + (e.rev ? `, reversed` : ``) + `. ` + d(e.i, e.rev)).join(`
`),
  };
}
var ke = (e) => e.entries.length === 6 && e.entries.every((e, t) => e === String(t + 1)),
  Ae = {
    1: [[50, 50]],
    2: [
      [28, 28],
      [72, 72],
    ],
    3: [
      [28, 28],
      [50, 50],
      [72, 72],
    ],
    4: [
      [28, 28],
      [72, 28],
      [28, 72],
      [72, 72],
    ],
    5: [
      [28, 28],
      [72, 28],
      [50, 50],
      [28, 72],
      [72, 72],
    ],
    6: [
      [28, 24],
      [72, 24],
      [28, 50],
      [72, 50],
      [28, 76],
      [72, 76],
    ],
  },
  je = (e) =>
    `<svg viewBox="0 0 100 100" class="pips" role="img" aria-label="` +
    e +
    `">` +
    Ae[e].map(([t, n]) => `<rect class="` + (e === 1 ? `b` : `f`) + `" x="` + (t - 8) + `" y="` + (n - 8) + `" width="16" height="16"/>`).join(``) +
    `</svg>`,
  H = (e, t) => (ke(e) ? je(+e.entries[t]) : O(e.entries[t]));
function Me(e) {
  if (e.kind === `iching`) return De();
  if (e.kind === `cutup`) return { text: Oe(e) };
  if (e.kind === `tarot`) return V(e);
  let t = e.entries.length;
  if (!t) return { text: `(no entries)` };
  if (e.kind === `die`) {
    let n = Math.max(1, Math.min(6, (e.opts && e.opts.count) || 1)),
      r = Array.from({ length: n }, () => A(t)),
      i = r.map((t) => e.entries[t]),
      a = i.every((e) => /^-?\d+$/.test(e));
    return { faces: r, index: r[0], text: n === 1 ? i[0] : a ? i.join(` + `) + ` = ` + i.reduce((e, t) => e + +t, 0) : i.join(` · `) };
  }
  if (e.kind === `ball`) {
    let n = A(t),
      r = (I.q || ``).trim();
    return { index: n, text: e.entries[n], q: r, logText: r ? `“` + r + `” ` + e.entries[n] : e.entries[n] };
  }
  if (e.kind === `deck` && e.opts && e.opts.keep) {
    let t = (I.doc.drawn[e.id] = I.doc.drawn[e.id] || []),
      n = e.entries.map((e, t) => t).filter((e) => !t.includes(e));
    n.length || ((I.doc.drawn[e.id] = []), (n = e.entries.map((e, t) => t)));
    let r = n[A(n.length)];
    return (I.doc.drawn[e.id].push(r), { index: r, text: e.entries[r] });
  }
  let n = A(t);
  return { index: n, text: e.entries[n] };
}
async function U(e, t) {
  let n = Me(e);
  return ((I.last[e.id] = n), t || ((I.busy = !0), await Pe(e, n), (I.busy = !1)), Ee(e, n.logText || n.text), n);
}
async function Ne() {
  if (I.busy) return;
  I.busy = !0;
  let e = [];
  for (let t of I.doc.items) {
    let n = Me(t);
    ((I.last[t.id] = n), e.push([t.name, n.text]));
  }
  (I.doc.log.unshift({
    at: new Date().toISOString(),
    by: I.me,
    item: `everything`,
    kind: `all`,
    result: e.map((e) => e[0] + `: ` + e[1].replace(/\n/g, ` / `)).join(`
`),
  }),
    (I.doc.log = I.doc.log.slice(0, 80)),
    R(),
    (I.answer = e),
    (I.busy = !1),
    q());
}
var W = (e) => getComputedStyle(document.documentElement).getPropertyValue(e).trim();
function G(e, t, n) {
  let r = e.getContext(`2d`),
    i = e.width,
    a = i / 2 - 14,
    o = Math.max(1, t.entries.length),
    s = W(`--ink`) || `#0a0a0a`,
    c = W(`--bg`) || `#fff`,
    l = W(`--blue`) || `#1a2bff`;
  (r.clearRect(0, 0, i, i), r.save(), r.translate(i / 2, i / 2), r.rotate(n));
  for (let e = 0; e < o; e++) {
    let n = (e / o) * Math.PI * 2 - Math.PI / 2,
      i = ((e + 1) / o) * Math.PI * 2 - Math.PI / 2;
    (r.beginPath(), r.moveTo(0, 0), r.arc(0, 0, a, n, i), r.closePath());
    let u = e % 4;
    if (((r.fillStyle = u === 0 ? c : u === 1 ? s : u === 2 ? c : l), r.fill(), u === 2)) {
      (r.save(), r.clip(), (r.strokeStyle = s), (r.lineWidth = 1));
      for (let e = -a; e < a; e += 7) (r.beginPath(), r.moveTo(e, -a), r.lineTo(e + a, a), r.stroke());
      (r.restore(), r.beginPath(), r.moveTo(0, 0), r.arc(0, 0, a, n, i), r.closePath());
    }
    ((r.strokeStyle = s),
      (r.lineWidth = 1.5),
      r.stroke(),
      r.save(),
      r.rotate((n + i) / 2),
      (r.fillStyle = u === 1 || u === 3 ? c : s),
      u === 2 && (r.fillStyle = c),
      (r.font = Math.max(11, Math.min(22, 260 / o)) + `px ` + (W(`--sans`) || `sans-serif`)),
      (r.textAlign = `right`),
      (r.textBaseline = `middle`));
    let d = t.entries[e].length > 26 ? t.entries[e].slice(0, 25) + `…` : t.entries[e];
    if (u === 2) {
      let e = r.measureText(d).width;
      ((r.fillStyle = s), r.fillRect(a - 14 - e - 4, -10, e + 8, 20), (r.fillStyle = c));
    }
    (r.fillText(d, a - 14, 0), r.restore());
  }
  (r.beginPath(),
    r.arc(0, 0, a, 0, Math.PI * 2),
    (r.strokeStyle = s),
    (r.lineWidth = 2),
    r.stroke(),
    r.beginPath(),
    r.arc(0, 0, 10, 0, Math.PI * 2),
    (r.fillStyle = s),
    r.fill(),
    r.restore(),
    r.beginPath(),
    r.moveTo(i / 2 - 12, 2),
    r.lineTo(i / 2 + 12, 2),
    r.lineTo(i / 2, 28),
    r.closePath(),
    (r.fillStyle = l),
    r.fill(),
    (r.strokeStyle = s),
    r.stroke());
}
function Pe(e, t) {
  return new Promise((n) => {
    if ((E(`#bview`), e.kind === `wheel`)) {
      let r = E(`#wheel`);
      if (!r) return n();
      let i = e.entries.length,
        a = (Math.PI * 2) / i,
        o = I.angle || 0,
        s = -((t.index + 0.2 + Math.random() * 0.6) * a),
        c = s - (5 + A(3)) * Math.PI * 2 + Math.ceil((o - s) / (Math.PI * 2)) * Math.PI * 2,
        l = performance.now(),
        u = (i) => {
          let a = Math.min(1, (i - l) / 4200),
            s = 1 - (1 - a) ** 4;
          ((I.angle = o + (c - o) * s), G(r, e, I.angle), a < 1 ? requestAnimationFrame(u) : ((I.angle = c % (Math.PI * 2)), K(e, t), n()));
        };
      requestAnimationFrame(u);
    } else if (e.kind === `die`) {
      let r = D(`.dface`);
      if (!r.length) return n();
      let i = 0,
        a = () => {
          i++ < 14
            ? (r.forEach((t) => {
                ((t.innerHTML = H(e, A(e.entries.length))), (t.style.transform = `rotate(` + (A(30) - 15) + `deg)`));
              }),
              setTimeout(a, 40 + i * i * 1.8))
            : (r.forEach((n, r) => {
                ((n.style.transform = ``), (n.innerHTML = H(e, t.faces[r])));
              }),
              K(e, t),
              n());
        };
      a();
    } else if (e.kind === `ball`) {
      let r = E(`#ball`),
        i = E(`#bwin`);
      if (!r) return n();
      (i.classList.remove(`open`),
        (i.innerHTML = ``),
        r.classList.remove(`shake`),
        r.offsetWidth,
        r.classList.add(`shake`),
        setTimeout(() => {
          (r.classList.remove(`shake`), i.classList.add(`open`), (i.innerHTML = `<div class="tri"><span>` + O(t.text) + `</span></div>`), K(e, t), n());
        }, 950));
    } else if (e.kind === `tarot`) {
      let r = D(`.tslot`);
      if (!r.length) return n();
      r.forEach((e) => {
        let t = e.querySelector(`.tcard`);
        (t.classList.add(`noanim`),
          t.classList.remove(`up`, `rev`),
          t.offsetWidth,
          t.classList.remove(`noanim`),
          (e.querySelector(`.tn`).textContent = ``),
          (e.querySelector(`.tm`).textContent = ``));
      });
      let i = 0,
        a = () => {
          if (i >= t.cards.length || !r[i]) return (K(e, t), n());
          let o = r[i],
            s = t.cards[i],
            c = o.querySelector(`.tcard`);
          ((o.querySelector(`.tfront`).innerHTML = S(s.i)),
            c.classList.toggle(`rev`, s.rev),
            c.offsetWidth,
            c.classList.add(`up`),
            setTimeout(() => {
              ((o.querySelector(`.tn`).textContent = u(s.i) + (s.rev ? `, reversed` : ``)),
                (o.querySelector(`.tm`).textContent = d(s.i, s.rev)),
                i++,
                setTimeout(a, 160));
            }, 520));
        };
      setTimeout(a, 200);
    } else if (e.kind === `deck`) {
      let r = E(`#face`);
      if (!r) return n();
      let i = 0,
        a = () => {
          i++ < 10
            ? ((r.textContent = e.entries[A(e.entries.length)]), (r.style.transform = `translateY(` + (A(10) - 5) + `px)`), setTimeout(a, 40 + i * i * 1.6))
            : ((r.style.transform = ``), (r.textContent = t.text), K(e, t), n());
        };
      a();
    } else if (e.kind === `iching`) {
      let r = E(`#hexa`);
      if (!r) return n();
      let i = 0,
        a = () => {
          if (i < 6) (Le(r, t.throws.slice(0, ++i)), setTimeout(a, 380));
          else {
            K(e, t);
            let r = E(`#igloss`);
            (r && (r.innerHTML = Ie(t)), n());
          }
        };
      ((r.innerHTML = ``), a());
    } else (K(e, t), n());
  });
}
var Fe = (e) => P[e.join(``)];
function Ie(e) {
  if (!e || !e.throws) return `<p class="hint">` + ye.map(O).join(`</p><p class="hint">`) + `</p>`;
  let t = e.throws.map((e) => +(e === 7 || e === 9)),
    n = e.throws.map((e) => (e === 9 ? 0 : e === 6 ? 1 : +(e === 7))),
    r = (e) => {
      let t = Fe(e);
      return he[t] + ` (` + ge[t] + `)`;
    },
    i =
      `<span class="hint">the situation</span><h4>` +
      e.a +
      `. ` +
      O(N[e.a - 1]) +
      `</h4><p class="hint">` +
      O(r(t.slice(3))) +
      ` above ` +
      O(r(t.slice(0, 3))) +
      `</p><p>` +
      O(ve[e.a - 1]) +
      `</p>`;
  return (
    e.changing.length
      ? (i +=
          `<span class="hint">changing lines, counted from the bottom</span><ul>` +
          e.changing.map((e) => `<li>line ` + e + `: ` + O(_e[e - 1]) + `</li>`).join(``) +
          `</ul><p>they are the points where the situation moves.</p><span class="hint">where it is going</span><h4>` +
          e.b +
          `. ` +
          O(N[e.b - 1]) +
          `</h4><p class="hint">` +
          O(r(n.slice(3))) +
          ` above ` +
          O(r(n.slice(0, 3))) +
          `</p><p>` +
          O(ve[e.b - 1]) +
          `</p>`)
      : (i += `<p class="hint">no changing lines: the situation is steady. read this hexagram alone.</p>`),
    i
  );
}
function Le(e, t) {
  e.innerHTML = t
    .map(
      (e, t) =>
        `<div class="hl` +
        (e === 7 || e === 9 ? ` yang` : ` yin`) +
        (e === 6 || e === 9 ? ` ch` : ``) +
        `"><i></i><i></i><span>` +
        (e === 6 || e === 9 ? (e === 9 ? `○` : `×`) : ``) +
        `</span></div>`,
    )
    .reverse()
    .join(``);
}
function K(e, t) {
  let n = E(`#result`);
  (n && ((n.textContent = t.text), n.classList.remove(`flash`), n.offsetWidth, n.classList.add(`flash`)), X());
}
function q() {
  (Re(), ze(), J(), Y());
}
function Re() {
  let e = E(`#bbar`);
  if (!e) return;
  let t = document.documentElement.getAttribute(`data-theme`) || `light`;
  ((e.innerHTML =
    `<a href="/#tools">&larr; tools</a><span class="t" data-about="burroughs" role="button" tabindex="0" title="about burroughs">burroughs</span><button type="button" class="newf" data-new="burroughs" title="a new burroughs file">new</button><input id="b-name" class="nm" value="` +
    O(I.meta.name || ``) +
    `" aria-label="name"><span class="sp"></span><button id="b-all" class="p" title="every instrument at once">throw everything</button><span class="st" id="bst"></span><button id="b-theme">` +
    (t === `light` ? `dark` : t === `dark` ? `blue` : `light`) +
    `</button>`),
    (E(`#b-name`).onchange = async (e) => {
      I.meta.name = e.target.value.trim() || `untitled`;
      let { error: t } = await w.rpc(`patch_doc`, { tbl: `boards`, doc_id: T, patch: { name: I.meta.name } });
      z(t ? `not saved: ` + t.message : `saved`);
    }),
    (E(`#b-all`).onclick = Ne),
    (E(`#b-theme`).onclick = () => {
      let e = [`light`, `dark`, `blue`],
        t = document.documentElement.getAttribute(`data-theme`) || `light`,
        n = e[(e.indexOf(t) + 1) % 3];
      document.documentElement.setAttribute(`data-theme`, n);
      try {
        localStorage.setItem(`fs.theme`, n);
      } catch {}
      q();
    }));
}
function ze() {
  let e = E(`#blist`);
  e &&
    ((e.innerHTML =
      `<div class="sec"><h3>instruments</h3>` +
      I.doc.items
        .map(
          (e) =>
            `<div class="bi" data-bi="` +
            e.id +
            `" aria-current="` +
            (e.id === I.sel) +
            `"><span class="nm">` +
            O(e.name) +
            `</span><span class="hint">` +
            O(j.find((t) => t[0] === e.kind)[1]) +
            `</span></div>`,
        )
        .join(``) +
      `</div><div class="sec"><h3>add</h3>` +
      j.map((e) => `<button class="btn small" data-add="` + e[0] + `">+ ` + e[1] + `</button>`).join(`<br>`) +
      `</div>`),
    D(`[data-bi]`, e).forEach((e) => {
      ((e.onclick = () => {
        ((I.sel = e.dataset.bi), (I.answer = null), q());
      }),
        (e.oncontextmenu = (t) => {
          (t.preventDefault(), (I.sel = e.dataset.bi), q(), Be(t, B()));
        }));
    }),
    D(`[data-add]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          Te(e.dataset.add);
        }),
    ));
}
function Be(e, n) {
  n &&
    t(e.clientX, e.clientY, [
      { label: `throw`, fn: () => U(n) },
      {
        label: `duplicate`,
        fn: () => {
          let e = JSON.parse(JSON.stringify(n));
          ((e.id = k(`b`)), (e.name += ` (copy)`), I.doc.items.splice(I.doc.items.indexOf(n) + 1, 0, e), (I.sel = e.id), R(), q());
        },
      },
      {
        label: `move up`,
        fn: () => {
          let e = I.doc.items,
            t = e.indexOf(n);
          t > 0 && (([e[t - 1], e[t]] = [e[t], e[t - 1]]), R(), q());
        },
      },
      {
        label: `move down`,
        fn: () => {
          let e = I.doc.items,
            t = e.indexOf(n);
          t < e.length - 1 && (([e[t + 1], e[t]] = [e[t], e[t + 1]]), R(), q());
        },
      },
      `-`,
      {
        label: `remove`,
        fn: () => {
          ((I.doc.items = I.doc.items.filter((e) => e !== n)), (I.sel = (I.doc.items[0] || {}).id), R(), q());
        },
      },
    ]);
}
function J() {
  let e = E(`#bview`);
  if (!e) return;
  let t = B();
  if (I.answer) {
    ((e.innerHTML =
      `<div class="answer"><h2>the answer</h2>` +
      I.answer.map(([e, t]) => `<div class="ar"><span class="hint">` + O(e) + `</span><div>` + O(t).replace(/\n/g, `<br>`) + `</div></div>`).join(``) +
      `<div class="row" style="justify-content:center;margin-top:18px"><button class="btn p" id="b-again">throw everything again</button><button class="btn" id="b-copy">copy</button><button class="btn" id="b-back">back</button></div></div>`),
      (E(`#b-again`).onclick = Ne),
      (E(`#b-back`).onclick = () => {
        ((I.answer = null), J());
      }),
      (E(`#b-copy`).onclick = () =>
        navigator.clipboard
          .writeText(
            I.answer.map(([e, t]) => e + `: ` + t).join(`
`),
          )
          .catch(() => {})));
    return;
  }
  if (!t) {
    e.innerHTML = `<div class="msgin">add an instrument on the left.</div>`;
    return;
  }
  let n = I.last[t.id],
    r = `<div class="inst">`;
  if (t.kind === `wheel`) r += `<canvas id="wheel" width="560" height="560"></canvas>`;
  else if (t.kind === `die`) {
    let e = Math.max(1, Math.min(6, (t.opts && t.opts.count) || 1));
    r +=
      `<div class="dice` +
      (e > 1 ? ` many` : ``) +
      `">` +
      Array.from(
        { length: e },
        (e, r) =>
          `<div class="die"><div class="dface">` + (n && n.faces && n.faces[r] != null && t.entries[n.faces[r]] != null ? H(t, n.faces[r]) : `?`) + `</div></div>`,
      ).join(``) +
      `</div>`;
  } else if (t.kind === `ball`)
    r +=
      `<div class="ball" id="ball"><div class="win` +
      (n ? ` open` : ``) +
      `" id="bwin">` +
      (n ? `<div class="tri"><span>` + O(n.text) + `</span></div>` : `<span class="eight">8</span>`) +
      `</div></div><input class="q" id="b-q" placeholder="ask a question, or only think of it" aria-label="your question" value="` +
      O(I.q || ``) +
      `">`;
  else if (t.kind === `tarot`) {
    let e = M[(t.opts || {}).spread] || M.one,
      i = (t.opts || {}).spread || `one`;
    r +=
      `<div class="spread sp-` +
      O(i) +
      `">` +
      e
        .map((t, r) => {
          let i = n && n.cards ? n.cards[r] : null;
          return (
            `<figure class="tslot ts` +
            r +
            `"><div class="tcard` +
            (i ? ` up` : ``) +
            (i && i.rev ? ` rev` : ``) +
            `"><div class="tin"><div class="tface tback">` +
            C() +
            `</div><div class="tface tfront">` +
            (i ? S(i.i) : ``) +
            `</div></div></div><figcaption>` +
            (e.length > 1 ? `<span class="hint">` + O(t) + `</span>` : ``) +
            `<span class="tn">` +
            (i ? O(u(i.i) + (i.rev ? `, reversed` : ``)) : ``) +
            `</span><span class="tm">` +
            (i ? O(d(i.i, i.rev)) : ``) +
            `</span></figcaption></figure>`
          );
        })
        .join(``) +
      `</div>`;
  } else
    t.kind === `deck`
      ? (r += `<div class="deck"><div class="card back"></div><div class="card" id="face">` + O(n ? n.text : `draw a card`) + `</div></div>`)
      : t.kind === `iching` && (r += `<div class="hexa" id="hexa"></div>`);
  if (t.kind === `tarot` && t.opts.guide !== !1) {
    ((e.innerHTML = Je(t)), Ye(t));
    return;
  }
  (t.kind === `cutup` && (r += `<pre class="cut" id="result">` + O(n ? n.text : `cut the texts on the right`) + `</pre>`),
    (r +=
      (t.kind !== `cutup` && t.kind !== `tarot` && t.kind !== `ball` ? `<div class="res" id="result">` + O(n ? n.text : ``) + `</div>` : ``) +
      `<div class="row" style="justify-content:center"><button class="btn p big" id="b-throw">` +
      { wheel: `spin`, die: `roll`, deck: `draw`, iching: `cast the coins`, cutup: `cut`, tarot: `draw the cards`, ball: `shake` }[t.kind] +
      `</button></div>` +
      (t.kind === `iching` ? `<div class="gloss" id="igloss">` + Ie(n) + `</div>` : ``) +
      `</div>`),
    (e.innerHTML = r),
    t.kind === `wheel` && G(E(`#wheel`), t, I.angle || 0),
    t.kind === `iching` && n && n.throws && Le(E(`#hexa`), n.throws));
  let i = E(`#b-q`);
  (i &&
    ((i.oninput = () => {
      I.q = i.value;
    }),
    (i.onkeydown = (e) => {
      e.key === `Enter` && (e.preventDefault(), I.busy || U(t));
    })),
    (E(`#b-throw`).onclick = () => {
      I.busy || U(t);
    }));
}
function Y() {
  let e = E(`#bpanel`);
  if (!e) return;
  let t = B(),
    n = ``;
  if (
    (t &&
      ((n +=
        `<div class="sec"><h3>` +
        O(j.find((e) => e[0] === t.kind)[1]) +
        `</h3><div class="row"><label>name</label><input type="text" id="p-name" value="` +
        O(t.name) +
        `"></div>`),
      t.kind === `iching`
        ? (n +=
            `<details class="how" open><summary>how it works</summary>` +
            ye.map((e) => `<p>` + O(e) + `</p>`).join(``) +
            `<p>the six places of the lines, from the bottom:</p><ol>` +
            _e.map((e) => `<li>` + O(e) + `</li>`).join(``) +
            `</ol><p>the eight trigrams: ` +
            he.map((e, t) => O(e) + `, ` + O(ge[t])).join(`; `) +
            `.</p></details>`)
        : t.kind === `tarot`
          ? (n +=
              `<div class="row"><label>spread</label><select id="p-spread">` +
              [
                [`one`, `one card`],
                [`three`, `three cards: before, now, after`],
                [`cross`, `five cards in a cross`],
              ]
                .map(([e, n]) => `<option value="` + e + `"` + ((t.opts.spread || `one`) === e ? ` selected` : ``) + `>` + n + `</option>`)
                .join(``) +
              `</select></div><div class="row"><label>deck</label><select id="p-deck"><option value="all"` +
              (t.opts.deck === `major` ? `` : ` selected`) +
              `>all 78 cards</option><option value="major"` +
              (t.opts.deck === `major` ? ` selected` : ``) +
              `>the 22 major arcana</option></select></div><label class="row"><input type="checkbox" id="p-rev"` +
              (t.opts.rev === !1 ? `` : ` checked`) +
              `> cards can come out reversed</label><label class="row"><input type="checkbox" id="p-guide"` +
              (t.opts.guide === !1 ? `` : ` checked`) +
              `> guided reading, step by step</label><details class="how" open><summary>how to read the tarot</summary><p>the deck has 22 major arcana, the large themes and passages of a life, and 56 minor arcana in four suits, the everyday.</p><p>wands are fire: will, work, starting things. cups are water: feelings and relations. swords are air: thought, words and conflict. pentacles are earth: money, the body, things made by hand.</p><p>inside each suit the numbers tell a story: the ace is a seed, five a crisis, ten the end of a cycle. pages, knights, queens and kings are often people, or sides of you.</p><p>a reversed card is not the opposite: its energy is blocked, delayed or turned inward.</p><p>look at the drawing first, then read the words. then read the cards together, as one sentence. if a card says nothing to you, leave it and come back to it.</p><p>the tarot does not tell what will happen. it gives you images to think with; the answer is what you notice in them.</p></details>`)
          : t.kind === `cutup`
            ? (n +=
                `<label class="hint">texts (paste lyrics, notes, articles)</label><textarea id="p-entries" style="min-height:220px">` +
                O(
                  t.entries.join(`

`),
                ) +
                `</textarea><div class="row"><label>words per fragment</label><input type="number" id="p-size" min="1" max="12" value="` +
                (t.opts.size || 3) +
                `"></div><div class="row"><label>lines</label><input type="number" id="p-lines" min="1" max="40" value="` +
                (t.opts.lines || 8) +
                `"></div><div class="row"><label>fragments per line</label><input type="number" id="p-per" min="1" max="8" value="` +
                (t.opts.per || 3) +
                `"></div>`)
            : ((n +=
                `<label class="hint">` +
                (t.kind === `ball` ? `answers, one per line` : `entries, one per line` + (t.kind === `die` ? ` (one per face)` : ``)) +
                `</label><textarea id="p-entries" style="min-height:220px">` +
                O(
                  t.entries.join(`
`),
                ) +
                `</textarea>`),
              t.kind === `ball` && (n += ``),
              t.kind === `die` &&
                (n +=
                  `<div class="row"><label>dice</label>` +
                  [1, 2, 3, 4, 5, 6]
                    .map((e) => `<button class="btn small" data-dc="` + e + `" aria-pressed="` + ((t.opts.count || 1) === e) + `">` + e + `</button>`)
                    .join(``) +
                  `</div><div class="row"><button class="btn small" data-dn="4">d4</button><button class="btn small" data-dn="6">d6</button><button class="btn small" data-dn="8">d8</button><button class="btn small" data-dn="12">d12</button><button class="btn small" data-dn="20">d20</button></div>`),
              t.kind === `deck` &&
                (n +=
                  `<div class="row"><label>drawn cards</label><button class="btn small" id="p-keep" aria-pressed="` +
                  !!(t.opts && t.opts.keep) +
                  `">` +
                  (t.opts && t.opts.keep ? `stay out until reshuffled` : `go back in the deck`) +
                  `</button><button class="btn small" id="p-shuf">reshuffle</button></div>`)),
      (n += `</div>`)),
    (n += `<div class="sec"><h3>log <button class="btn small" id="p-clear">clear</button></h3><div id="blog"></div></div>`),
    (e.innerHTML = n),
    X(),
    !t)
  ) {
    E(`#p-clear`).onclick = Ve;
    return;
  }
  E(`#p-name`).oninput = (e) => {
    ((t.name = e.target.value), R(), ze());
  };
  let r = E(`#p-entries`);
  (r &&
    (r.oninput = () => {
      ((t.entries =
        t.kind === `cutup`
          ? r.value
              .split(/\n\s*\n/)
              .map((e) => e.trim())
              .filter(Boolean)
          : r.value
              .split(
                `
`,
              )
              .map((e) => e.trim())
              .filter(Boolean)),
        R(),
        t.kind === `wheel` && G(E(`#wheel`), t, I.angle || 0));
    }),
    [`size`, `lines`, `per`].forEach((e) => {
      let n = E(`#p-` + e);
      n &&
        (n.oninput = () => {
          ((t.opts[e] = +n.value), R());
        });
    }),
    D(`[data-dn]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          let n = +e.dataset.dn;
          ((t.entries = Array.from({ length: n }, (e, t) => String(t + 1))), (t.name = `d` + n), R(), q());
        }),
    ),
    D(`[data-dc]`, e).forEach(
      (e) =>
        (e.onclick = () => {
          ((t.opts.count = +e.dataset.dc), R(), q());
        }),
    ));
  let i = E(`#p-spread`);
  i &&
    (i.onchange = () => {
      ((t.opts.spread = i.value), delete I.last[t.id], delete Z[t.id], R(), q());
    });
  let a = E(`#p-deck`);
  a &&
    (a.onchange = () => {
      ((t.opts.deck = a.value), R());
    });
  let o = E(`#p-rev`);
  o &&
    (o.onchange = () => {
      ((t.opts.rev = o.checked), R());
    });
  let s = E(`#p-guide`);
  s &&
    (s.onchange = () => {
      ((t.opts.guide = s.checked), R(), J());
    });
  let c = E(`#p-keep`);
  c &&
    (c.onclick = () => {
      ((t.opts.keep = !t.opts.keep), R(), Y());
    });
  let l = E(`#p-shuf`);
  (l &&
    (l.onclick = () => {
      ((I.doc.drawn[t.id] = []), R(), z(`reshuffled`));
    }),
    (E(`#p-clear`).onclick = Ve));
}
function Ve() {
  ((I.doc.log = []), R(), X());
}
function X() {
  let e = E(`#blog`);
  e &&
    (e.innerHTML = I.doc.log.length
      ? I.doc.log
          .slice(0, 40)
          .map(
            (e) =>
              `<div class="lg"><span class="hint">` +
              O(new Date(e.at).toLocaleString(`en-GB`, { day: `numeric`, month: `short`, hour: `2-digit`, minute: `2-digit` }).toLowerCase()) +
              ` · ` +
              O(e.by) +
              ` · ` +
              O(e.item) +
              `</span><div>` +
              O(e.result).replace(/\n/g, `<br>`) +
              `</div></div>`,
          )
          .join(``)
      : `<p class="hint">nothing thrown yet.</p>`);
}
document.addEventListener(`keydown`, (e) => {
  if (!/input|textarea|select|button/i.test((e.target && e.target.tagName) || ``) && (e.key === ` ` || e.key === `Enter`)) {
    let t = B();
    t && !I.busy && !I.answer && (t.kind !== `tarot` || t.opts.guide === !1) && (e.preventDefault(), U(t));
  }
});
var Z = {},
  He = (e) => Z[e.id] || (Z[e.id] = { step: `ask` }),
  Ue = [
    [`ask`, `the question`],
    [`shuffle`, `shuffle`],
    [`cut`, `cut`],
    [`lay`, `turn the cards`],
    [`read`, `read them together`],
  ],
  We = [
    [`one`, `one card`, `a theme for the day, or a quick look at the question`],
    [`three`, `three cards`, `a short story: what led here, where you are, where it goes`],
    [`cross`, `five in a cross`, `a fuller picture: the heart of the matter, what crosses it, what lies under it, what is behind, what is ahead`],
  ],
  Ge = {
    one: [`the theme of the moment, or the answer to the question`],
    three: [`what led here`, `where you are`, `where it goes if nothing changes`],
    cross: [`the heart of the question`, `an obstacle, or a help`, `the ground under it, often unseen`, `what is passing`, `what is coming`],
  },
  Ke = (e) => String(e).split(`,`)[0];
function qe(e) {
  let t = Ue.findIndex((t) => t[0] === e);
  return `<ol class="steps">` + Ue.map(([e, n], r) => `<li class="` + (r === t ? `on` : r < t ? `done` : ``) + `">` + (r + 1) + ` ` + n + `</li>`).join(``) + `</ol>`;
}
function Q(e, t, n) {
  let r = e.opts.spread || `three`,
    i = t.cards[n],
    a = M[r];
  return (
    `<div class="gl"><span class="hint">` +
    O((a.length > 1 ? a[n] + `: ` : ``) + Ge[r][n]) +
    `</span><h4>` +
    O(u(i.i) + (i.rev ? `, reversed` : ``)) +
    `</h4><p>` +
    O(de(i.i)) +
    `</p><p><span class="hint">meaning</span><br>` +
    O(d(i.i, i.rev)) +
    (i.rev && i.i < 22 ? `. reversed, the energy of the card is blocked, delayed or turned inward.` : `.`) +
    `</p><p class="ask">` +
    O(fe(i.i)) +
    `</p></div>`
  );
}
function $(e, t) {
  let n = t.length,
    r = e.opts.spread || `three`,
    i = [],
    a = (e) => u(e.i) + (e.rev ? ` reversed` : ``) + ` (` + Ke(d(e.i, e.rev)) + `)`;
  if (
    (n === 1
      ? i.push(`one card does not tell what will happen: it gives you a theme. ` + Ke(d(t[0].i, t[0].rev)) + ` is the image to carry with you; watch where it shows up.`)
      : r === `three`
        ? i.push(`a story in three moments. ` + a(t[0]) + ` led here; now ` + a(t[1]) + `; it goes towards ` + a(t[2]) + `.`)
        : i.push(
            `at the heart of the question, ` +
              a(t[0]) +
              `. crossing it, ` +
              a(t[1]) +
              `. under it, ` +
              a(t[2]) +
              `. behind you, ` +
              a(t[3]) +
              `; ahead, ` +
              a(t[4]) +
              `.`,
          ),
    n > 1)
  ) {
    let e = t.filter((e) => e.i < 22).length;
    e === 0
      ? i.push(`no major arcana: the matter is in the everyday, and in your hands.`)
      : e * 2 >= n && i.push(`mostly major arcana: the question touches something larger than the everyday, a passage rather than a detail.`);
    let r = [0, 0, 0, 0];
    t.forEach((e) => {
      e.i >= 22 && r[me(e.i)]++;
    });
    let a = Math.max(...r);
    if (a >= 2) {
      let e = r.indexOf(a);
      i.push(a + ` ` + o[e] + `: ` + le[e]);
    }
    let s = {};
    (t.forEach((e) => {
      let t = pe(e.i);
      t >= 0 && (s[t] = (s[t] || 0) + 1);
    }),
      Object.keys(s).forEach((e) => {
        s[e] >= 2 && +e < 10 && i.push(`the same number comes back ` + s[e] + ` times: ` + ue[e] + `.`);
      }));
    let c = t.filter((e) => pe(e.i) >= 10).length;
    c === 1 ? i.push(`a court card: often a person in the matter, or a role you take.`) : c > 1 && i.push(`several court cards: other people weigh on this.`);
    let l = t.filter((e) => e.rev).length;
    l * 2 > n
      ? i.push(`most cards are reversed: things are blocked, delayed or turned inward. what resists is part of the answer.`)
      : l === 1
        ? i.push(`one card is reversed: look there for what is held back.`)
        : l > 1 && i.push(l + ` cards are reversed: look there for what is held back.`);
  }
  return (
    i.push(`now read them again with your question in mind. which card speaks to you first? the answer is usually there. then write one sentence: what will you do?`),
    i
  );
}
function Je(e) {
  let t = He(e),
    n = e.opts.spread || `three`,
    r = M[n],
    i = `<div class="inst tg">` + qe(t.step);
  if (t.step === `ask`)
    i +=
      `<div class="gtext"><p>think of what you want to ask. an open question works better than a yes or a no: “what do I need to see about…”, “how can I…”. write it here, or keep it in mind.</p></div><input class="q" id="t-q" placeholder="your question" aria-label="your question" value="` +
      O(I.q || ``) +
      `"><div class="spreads">` +
      We.map(
        ([e, t, r]) =>
          `<button type="button" class="spo" data-sp="` +
          e +
          `" aria-pressed="` +
          (e === n) +
          `"><span class="sl">` +
          t +
          `</span><span class="sd">` +
          r +
          `</span></button>`,
      ).join(``) +
      `</div><div class="row c"><button class="btn p big" id="t-next">shuffle the deck</button></div>`;
  else if (t.step === `shuffle`)
    i +=
      `<div class="gtext"><p>shuffle while you think of the question. press as many times as you like, and stop when it feels right.</p></div><div class="stack" id="t-stack">` +
      C() +
      C() +
      C() +
      `</div><div class="row c"><button class="btn big" id="t-shuf">shuffle</button><button class="btn p big" id="t-cut">cut the deck</button></div>`;
  else if (t.step === `cut`)
    i +=
      `<div class="gtext"><p>the deck is cut in three. choose a pile: tradition says with the left hand. it goes on top, and the cards are dealt from it.</p></div><div class="piles">` +
      [0, 1, 2].map((e) => `<button type="button" class="pile" data-pile="` + e + `" aria-label="pile ` + (e + 1) + `">` + C() + `</button>`).join(``) +
      `</div>`;
  else {
    let a = t.cards.findIndex((e, n) => !t.turned.includes(n));
    i +=
      `<div class="gtext"><p>` +
      (t.step === `read`
        ? `all the cards are turned. click one to read it again.`
        : a === 0
          ? `the cards are dealt face down. turn them one at a time, in order. look at the drawing before you read the words.`
          : `turn the next card: ` + O(r[a]) + `.`) +
      `</p>` +
      (I.q ? `<p class="hint">“` + O(I.q) + `”</p>` : ``) +
      `</div><div class="spread sp-` +
      O(n) +
      `">` +
      r
        .map((e, n) => {
          let i = t.cards[n],
            o = t.turned.includes(n);
          return (
            `<figure class="tslot ts` +
            n +
            `"><div class="tcard turn` +
            (o ? ` up` : ``) +
            (i.rev ? ` rev` : ``) +
            (n === a ? ` next` : ``) +
            (t.focus === n ? ` focus` : ``) +
            `" data-turn="` +
            n +
            `" role="button" tabindex="0" aria-label="` +
            (o ? O(u(i.i)) : `turn the card: ` + O(e)) +
            `"><div class="tin"><div class="tface tback">` +
            C() +
            `</div><div class="tface tfront">` +
            (o ? S(i.i) : ``) +
            `</div></div></div><figcaption>` +
            (r.length > 1 ? `<span class="hint">` + O(e) + `</span>` : ``) +
            `<span class="tn">` +
            (o ? O(u(i.i) + (i.rev ? `, reversed` : ``)) : ``) +
            `</span></figcaption></figure>`
          );
        })
        .join(``) +
      `</div><div class="gloss" id="tgloss">` +
      (t.step === `read`
        ? `<span class="hint">the reading</span>` +
          $(e, t.cards)
            .map((e) => `<p>` + O(e) + `</p>`)
            .join(``) +
          (t.focus == null ? `` : Q(e, t, t.focus))
        : t.focus == null
          ? ``
          : Q(e, t, t.focus)) +
      `</div>` +
      (t.step === `read` ? `<div class="row c"><button class="btn p big" id="t-new">a new reading</button></div>` : ``);
  }
  return i + `</div>`;
}
function Ye(e) {
  let t = He(e),
    n = E(`#bview`),
    r = E(`#t-q`);
  (r &&
    ((r.oninput = () => {
      I.q = r.value;
    }),
    (r.onkeydown = (e) => {
      e.key === `Enter` && (e.preventDefault(), (t.step = `shuffle`), J());
    })),
    D(`[data-sp]`, n).forEach(
      (t) =>
        (t.onclick = () => {
          ((e.opts.spread = t.dataset.sp), R(), Y(), J());
        }),
    ));
  let i = E(`#t-next`);
  i &&
    (i.onclick = () => {
      ((t.step = `shuffle`), J());
    });
  let a = E(`#t-shuf`);
  a &&
    (a.onclick = () => {
      let e = E(`#t-stack`);
      (e.classList.remove(`shuf`), e.offsetWidth, e.classList.add(`shuf`), (t.shuffles = (t.shuffles || 0) + 1));
    });
  let o = E(`#t-cut`);
  (o &&
    (o.onclick = () => {
      ((t.step = `cut`), J());
    }),
    D(`[data-pile]`, n).forEach(
      (n) =>
        (n.onclick = () => {
          let n = V(e);
          ((t.cards = n.cards), (t.text = n.text), (t.turned = []), (t.focus = null), (t.step = `lay`), (I.last[e.id] = n), J());
        }),
    ));
  let s = (n) => {
    let r = +n.dataset.turn,
      i = t.cards[r];
    if (t.turned.includes(r)) {
      t.focus = r;
      let n = E(`#tgloss`);
      n && t.step !== `read` ? (n.innerHTML = Q(e, t, r)) : J();
    } else
      ((n.querySelector(`.tfront`).innerHTML = S(i.i)),
        n.offsetWidth,
        n.classList.add(`up`),
        n.classList.remove(`next`),
        t.turned.push(r),
        (t.focus = r),
        setTimeout(() => {
          let a = n.closest(`.tslot`).querySelector(`.tn`);
          a && (a.textContent = u(i.i) + (i.rev ? `, reversed` : ``));
          let o = E(`#tgloss`);
          if ((o && (o.innerHTML = Q(e, t, r)), t.turned.length >= t.cards.length)) {
            t.step = `read`;
            let n = $(e, t.cards).join(` `);
            (I.doc.log.unshift({
              at: new Date().toISOString(),
              by: I.me,
              item: e.name,
              kind: `tarot`,
              result:
                (I.q
                  ? `“` +
                    I.q +
                    `”
`
                  : ``) +
                t.text +
                `
` +
                n,
            }),
              (I.doc.log = I.doc.log.slice(0, 80)),
              R(),
              setTimeout(() => {
                (J(), X());
              }, 900));
          } else {
            let n = t.cards.findIndex((e, n) => !t.turned.includes(n)),
              r = E(`[data-turn="` + n + `"]`);
            r && r.classList.add(`next`);
            let i = E(`.tg .gtext p`);
            i && (i.textContent = `turn the next card: ` + M[e.opts.spread || `three`][n] + `.`);
          }
        }, 520));
  };
  D(`[data-turn]`, n).forEach((e) => {
    ((e.onclick = () => s(e)),
      (e.onkeydown = (t) => {
        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), s(e));
      }));
  });
  let c = E(`#t-new`);
  c &&
    (c.onclick = () => {
      ((Z[e.id] = { step: `ask` }), J());
    });
}
((E(`#app`).innerHTML =
  `<div class="bar" id="bbar"></div><div class="blist" id="blist"></div><div class="bview" id="bview"><div class="msgin">loading…</div></div><div class="panel" id="bpanel"></div>`),
  we(),
  n({
    sb: w,
    id: T,
    name: () => (I.meta ? I.meta.name || `` : null),
    setName: (e) => {
      I.meta.name = e;
      let t = document.getElementById(`b-name`);
      t && (t.value = e);
    },
  }));
