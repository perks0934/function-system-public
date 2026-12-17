// gnosys: the relief engine. every stroke writes heights, not colours; the picture is the height map lit by one light.
// persistent buffers, one value per pixel: H (height, in pixels of the picture), M (paint index, 255 = the ground),
// F (marks: 0 none, 1..5 a fleck of colour, 255 the outline of an ink stroke).
// while a stroke is drawn: B, BM, BF (H, M, F as they were when it began), S (the highest tip profile that touched
// the pixel), D (where across the stroke that was, 0 centre to 1 edge), A (how far along the stroke).
// a stroke is combined with what was there by its mode: raise (smooth union), stack (on top), plate (flat sheet),
// press (pushed in, also into the ground), erase (cut away). the brush decides the surface: ribs, crease, seams, dents,
// grain, flecks, drops, ink. the picture is shaded from H: normals, diffuse and specular by finish, a sky reflected by
// the shiny ones, occlusion in the hollows, shadows cast along the light, a glow on the edges.

export const BRUSHES = {
  plastic: { tip: 'round', cvx: 1, chaos: 0, rough: 0, dents: 0, noise: 0.1, f: 'satin' },
  molten: { tip: 'soft', cvx: 1.4, chaos: 0.35, rough: 0, dents: 0, noise: 0.05, f: 'gloss', melt: 0.5 },
  carved: { tip: 'round', cvx: 0.8, chaos: 0.15, rough: 0.5, dents: 0.45, noise: 0.6, f: 'matte', chisel: 0.4 },
  recycled: { tip: 'round', cvx: 1, chaos: 0.1, rough: 0.15, dents: 0.1, noise: 0.25, f: 'satin', flecks: 0.5 },
  fused: { tip: 'round', cvx: 1.3, chaos: 0, rough: 0, dents: 0, noise: 0, f: 'metal', drops: 0.6 },
  ribbed: { tip: 'round', cvx: 1, chaos: 0, rough: 0, dents: 0, noise: 0.05, f: 'metal', ribs: 5, crest: false },
  ink: { tip: 'round', cvx: 1, chaos: 0.1, rough: 0.2, dents: 0, noise: 0, f: 'ink', dot: 1, outline: 0.25, broken: 0 },
};
export const FINISH = {
  matte: { ks: 0.03, sh: 6, metal: 0 },
  satin: { ks: 0.22, sh: 16, metal: 0 },
  gloss: { ks: 0.85, sh: 64, metal: 0 },
  metal: { ks: 1.0, sh: 26, metal: 1 },
  ink: { ks: 0, sh: 1, metal: 0 },
};
export const FORMATS = {
  post45: [1080, 1350, 'post 4:5'],
  square: [1080, 1080, 'post 1:1'],
  story: [1080, 1920, 'story 9:16'],
  wide: [1920, 1080, 'screen 16:9'],
  a4: [1240, 1754, 'print A4'],
};
export const FLECKS = ['#e8463a', '#2a5bd7', '#f2c230', '#2f9e5b', '#f4f1ea'];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export function hex(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(c || '').trim());
  const n = m ? parseInt(m[1], 16) : 0x808080;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
const hash = (x, y) => {
  let q = (x * 374761393 + y * 668265263) | 0;
  q = (q ^ (q >>> 13)) * 1274126177;
  return ((q ^ (q >>> 16)) >>> 0) / 4294967296;
};

// a tileable grain, 256 × 256, four octaves of value noise, in about −1..1
const NT = 256;
const NOISE = (() => {
  const out = new Float32Array(NT * NT);
  let seed = 9341;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let amp = 1, tot = 0;
  for (const cell of [32, 16, 8, 4]) {
    const g = NT / cell, grid = new Float32Array(g * g);
    for (let i = 0; i < grid.length; i++) grid[i] = rnd() * 2 - 1;
    for (let y = 0; y < NT; y++) for (let x = 0; x < NT; x++) {
      const fx = x / cell, fy = y / cell, x0 = fx | 0, y0 = fy | 0, tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const a = grid[(y0 % g) * g + (x0 % g)], b = grid[(y0 % g) * g + ((x0 + 1) % g)];
      const c = grid[((y0 + 1) % g) * g + (x0 % g)], d = grid[((y0 + 1) % g) * g + ((x0 + 1) % g)];
      out[y * NT + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
    }
    tot += amp; amp *= 0.62;
  }
  for (let i = 0; i < out.length; i++) out[i] = (out[i] / tot) * 1.8;
  return out;
})();
const N2 = (x, y) => NOISE[(y & (NT - 1)) * NT + (x & (NT - 1))];
// along a line: smooth noise of one variable, −1..1
const N1 = (t) => { const i = Math.floor(t), f = t - i, s = f * f * (3 - 2 * f); return (hash(i, 7) * 2 - 1) * (1 - s) + (hash(i + 1, 7) * 2 - 1) * s; };

// the profile of a tip across its radius: d2 is the squared distance from the centre over the radius (0..1)
const TIP = {
  round: (d2) => Math.sqrt(1 - d2),
  soft: (d2) => (1 - d2) * (1 - d2),
  flat: (d2) => Math.min(1, (1 - Math.sqrt(d2)) * 5),
  cone: (d2) => 1 - Math.sqrt(d2),
};

// the copies of a point: mirrored (x, y or both, around the centre), then turned n times around it
export function copies(x, y, op, w, h) {
  const cx = op.cx == null ? w / 2 : op.cx, cy = op.cy == null ? h / 2 : op.cy, mir = op.mir || 'off', n = Math.max(1, op.n | 0 || 1);
  const base = [[x, y]];
  if (mir === 'x' || mir === 'xy') base.push([2 * cx - x, y]);
  if (mir === 'y' || mir === 'xy') base.push([x, 2 * cy - y]);
  if (mir === 'xy') base.push([2 * cx - x, 2 * cy - y]);
  if (n === 1) return base;
  const out = [];
  for (let k = 0; k < n; k++) {
    const a = (k * 2 * Math.PI) / n, c = Math.cos(a), s = Math.sin(a);
    for (const [px, py] of base) out.push([cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c]);
  }
  return out;
}

export function createEngine(w, h) {
  const N = w * h;
  const E = {
    w, h,
    H: new Float32Array(N), M: new Uint8Array(N).fill(255), F: new Uint8Array(N),
    B: new Float32Array(N), BM: new Uint8Array(N), BF: new Uint8Array(N),
    S: new Float32Array(N), D: new Float32Array(N), A: new Float32Array(N),
    NH: null, // the heights the normals are read from: H, or H softened by the bevel
    AO: new Float32Array(N).fill(1),
    shw: Math.ceil(w / 2), shh: Math.ceil(h / 2),
    img: null, stroke: null,
  };
  E.SH = new Float32Array(E.shw * E.shh).fill(1);
  E.NH = E.H;
  E.reset = () => { E.H.fill(0); E.M.fill(255); E.F.fill(0); };

  // ---------- strokes ----------
  // op: { b (brush), m (mode), tip, r, ht, cvx, chaos, rough, dents, noise, chisel, ribs, crest, weld, flecks, drops, melt,
  //       dot, outline, broken, s0, s1, taper, p (paint), mir, n, cx, cy, pts }
  E.begin = (op, total) => {
    E.B.set(E.H); E.BM.set(E.M); E.BF.set(E.F);
    E.stroke = { op, x0: w, y0: h, x1: -1, y1: -1, last: null, len: 0, total: total || 0, Hs: Math.max(1, op.r * op.ht), prof: TIP[op.tip] || TIP.round };
  };
  // how wide the stroke is at a length along it: chaos, drops, the shapes of its start and end
  const widthAt = (op, len, total, r) => {
    let f = 1;
    if (op.chaos) f *= 1 + op.chaos * 0.6 * N1(len / Math.max(6, r * 1.6));
    if (op.drops) f *= 1 - op.drops * 0.4 * (1 - Math.abs(Math.cos(len / Math.max(3, r * 0.9))));
    const tl = Math.max(1, (op.taper == null ? 1 : op.taper) * r * 2.5);
    const cap = (shape, d) => {
      if (d >= tl || shape === 'blunt' || !shape) return 1;
      const t = d / tl;
      return shape === 'sharp' ? 0.08 + 0.92 * Math.sqrt(t) : 1 + 0.55 * Math.sin(Math.PI * Math.min(1, t * 1.4)) * (1 - t);
    };
    f *= cap(op.s0, len);
    if (total) f *= cap(op.s1, total - len);
    return Math.max(0.05, f);
  };
  const dab = (x, y, rad, hgt, len, st, k) => {
    const r2 = rad * rad, xa = Math.max(0, Math.floor(x - rad)), xb = Math.min(w - 1, Math.ceil(x + rad));
    const ya = Math.max(0, Math.floor(y - rad)), yb = Math.min(h - 1, Math.ceil(y + rad));
    if (xa > xb || ya > yb) return;
    const { S, D, A } = E, op = st.op, prof = st.prof, cvx = op.cvx || 1, rough = op.rough || 0, plate = op.m === 'plate';
    for (let py = ya; py <= yb; py++) {
      const dy = py - y, row = py * w;
      for (let px = xa; px <= xb; px++) {
        const dx = px - x;
        let d2 = (dx * dx + dy * dy) / r2;
        if (rough) d2 *= 1 + rough * 0.45 * N2(px * 2, py * 2);
        if (d2 >= 1) continue;
        let v = plate ? hgt * Math.min(1, (1 - d2) * 6) : hgt * prof(d2);
        if (cvx !== 1 && !plate) v = hgt * Math.pow(v / hgt, 1 / cvx);
        const i = row + px;
        if (v > S[i]) { S[i] = v; D[i] = Math.sqrt(Math.max(0, d2)); A[i] = len; }
      }
    }
    if (xa < st.x0) st.x0 = xa; if (ya < st.y0) st.y0 = ya;
    if (xb > st.x1) st.x1 = xb; if (yb > st.y1) st.y1 = yb;
    if (cur) { const c = cur[k] || (cur[k] = { x0: w, y0: h, x1: -1, y1: -1 }); if (xa < c.x0) c.x0 = xa; if (ya < c.y0) c.y0 = ya; if (xb > c.x1) c.x1 = xb; if (yb > c.y1) c.y1 = yb; }
  };
  let cur = null;
  // a point of the stroke (x, y, pressure 0..1, tilt 0..1): dabs from the last point to this one, spaced by a fraction of
  // the radius; returns the rectangle it touched, for the redraw
  E.stamp = (x, y, pr, tl) => {
    const st = E.stroke; if (!st) return null;
    const op = st.op;
    cur = st.batch ? null : [];
    const radOf = (p, t, len) => { const r = op.r * (0.22 + 0.78 * p) * (1 + 0.6 * (t || 0)); return Math.max(0.6, r * widthAt(op, len, st.total, op.r)); };
    const put = (px, py, pp, tt) => {
      // a broken ink line leaves gaps along its length
      if (op.broken && N1(st.len / Math.max(4, op.r * 1.2)) < op.broken * 1.6 - 0.9) return;
      const r = radOf(pp, tt, st.len), hg = op.m === 'plate' ? op.r * op.ht * 0.5 : r * op.ht;
      const cs = copies(px, py, op, w, h);
      for (let k = 0; k < cs.length; k++) dab(cs[k][0], cs[k][1], r, hg, st.len, st, k);
    };
    if (!st.last) put(x, y, pr, tl);
    else {
      const [lx, ly, lp, lt] = st.last, d = Math.hypot(x - lx, y - ly);
      const step = Math.max(0.5, op.r * (0.22 + 0.78 * Math.min(lp, pr)) * 0.1), n = Math.ceil(d / step);
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        st.len += d / n;
        put(lx + (x - lx) * t, ly + (y - ly) * t, lp + (pr - lp) * t, (lt || 0) + ((tl || 0) - (lt || 0)) * t);
      }
    }
    st.last = [x, y, pr, tl || 0];
    const rs = cur; cur = null;
    if (!rs) return null;
    // only the parts touched by this point are combined again, one rectangle for each copy
    const out = rs.filter((r) => r && r.x1 >= 0);
    out.forEach(combine);
    return out.length ? out : null;
  };
  // the stroke onto what was there, inside a rectangle
  const combine = (rc) => {
    const st = E.stroke, op = st.op, Hs = st.Hs, p = op.p | 0, m = op.m, r = Math.max(1, op.r);
    const { H, M, F, B, BM, BF, S, D, A } = E, k = 0.35 * Hs;
    const ink = op.b === 'ink', ribs = op.ribs | 0, crest = !!op.crest, chisel = op.chisel || 0, weld = op.weld || 0;
    const dents = op.dents || 0, noise = op.noise || 0, flecks = op.flecks || 0, outline = op.outline || 0, melt = op.melt || 0;
    for (let y = rc.y0; y <= rc.y1; y++) {
      const row = y * w;
      for (let x = rc.x0; x <= rc.x1; x++) {
        const i = row + x, s0 = S[i];
        if (s0 <= 0) continue;
        const d = D[i], a = A[i];
        let s = s0;
        // the surface the brush leaves on the stroke
        if (ribs) {
          const rib = 0.5 + 0.5 * Math.cos(d * Math.PI * ribs);
          if (crest) s = s0 * (rib > 0.62 && Math.sin(a / (r * 0.55)) > -0.35 ? 1 : 0.18);
          else s = s0 * (0.74 + 0.26 * rib);
        }
        if (chisel) s += chisel * 0.32 * Hs * Math.max(0, 1 - d * 3.2);
        if (weld) s *= 1 + weld * 0.14 * Math.sin(a / (r * 0.32)) * (1 - d);
        if (melt) s *= 1 + melt * 0.18 * N2((x >> 2) + 64, (y >> 1) + 7) * (1 - d * 0.5);
        if (dents) { const dn = N2((x >> 2) + 31, (y >> 2) + 17); if (dn > 0.15) s *= 1 - dents * 0.4 * Math.min(1, (dn - 0.15) * 2.5); }
        if (noise) s *= 1 + noise * 0.22 * N2(x, y);
        const b = B[i], wgt = s0 >= 0.2 * Hs ? 1 : s0 / (0.2 * Hs);
        let took = false;
        if (m === 'stack') { H[i] = b + s; took = s0 > 0.12 * Hs; }
        else if (m === 'plate') { H[i] = Math.max(b, s); took = s >= b; }
        else if (m === 'press') { H[i] = b - s * 0.7; }
        else if (m === 'erase') { H[i] = b * (1 - wgt); M[i] = wgt > 0.6 ? 255 : BM[i]; F[i] = wgt > 0.6 ? 0 : BF[i]; continue; }
        else {
          // raise: a smooth maximum, faded in at the edge of the stroke so the ground around it stays flat
          const t = clamp(0.5 + (0.5 * (s - b)) / k, 0, 1), sm = b + (s - b) * t + k * t * (1 - t);
          H[i] = b + (sm - b) * wgt;
          took = s >= b - 0.5;
        }
        if (took) {
          M[i] = p;
          let f = 0;
          if (flecks && N2(x * 3 + 11, y * 3 + 5) > 1.15 - flecks * 0.6) f = 1 + ((hash(x >> 2, y >> 2) * 5) | 0);
          if (ink && d > 1 - outline * 0.6) f = 255;
          F[i] = f;
        } else { M[i] = BM[i]; F[i] = BF[i]; }
      }
    }
  };
  // the end of a stroke. a stroke whose end has a shape is drawn again once its length is known
  E.end = () => {
    const st = E.stroke; if (!st) return null;
    const rect = st.x1 >= 0 ? { x0: st.x0, y0: st.y0, x1: st.x1, y1: st.y1 } : null;
    const clear = () => { if (rect) for (let y = rect.y0; y <= rect.y1; y++) { const a = y * w + rect.x0, b = y * w + rect.x1 + 1; E.S.fill(0, a, b); } };
    clear();
    E.stroke = null;
    if (rect && st.op.s1 && st.op.s1 !== 'blunt' && !st.total && st.len > 0) {
      for (let y = rect.y0; y <= rect.y1; y++) {
        const a = y * w + rect.x0, b = y * w + rect.x1 + 1;
        E.H.set(E.B.subarray(a, b), a); E.M.set(E.BM.subarray(a, b), a); E.F.set(E.BF.subarray(a, b), a);
      }
      const r2 = E.replay(st.op, st.len);
      return r2 ? { x0: Math.min(rect.x0, r2.x0), y0: Math.min(rect.y0, r2.y0), x1: Math.max(rect.x1, r2.x1), y1: Math.max(rect.y1, r2.y1) } : rect;
    }
    return rect;
  };
  // the length of a saved stroke, as stamp() measures it
  const lengthOf = (pts) => { let L = 0; for (let i = 3; i + 2 < pts.length; i += 3) L += Math.hypot(pts[i] - pts[i - 3], pts[i + 1] - pts[i - 2]); return L; };
  // a saved stroke: the same dabs, without drawing
  E.replay = (op, total) => {
    const pts = op.pts || [];
    E.begin(op, total || (op.s1 && op.s1 !== 'blunt' ? lengthOf(pts) : 0));
    E.stroke.batch = true;
    for (let i = 0; i + 2 < pts.length; i += 3) E.stamp(pts[i], pts[i + 1], pts[i + 2], op.tl ? op.tl[i / 3] || 0 : 0);
    const st = E.stroke, rect = st && st.x1 >= 0 ? { x0: st.x0, y0: st.y0, x1: st.x1, y1: st.y1 } : null;
    if (rect) combine(rect);
    if (rect) for (let y = rect.y0; y <= rect.y1; y++) E.S.fill(0, y * w + rect.x0, y * w + rect.x1 + 1);
    E.stroke = null;
    return rect;
  };
  // an image as relief: dark is high (or light, inverted), transparent is nothing; softened by a few pixels
  E.image = (op, pixels) => {
    const o = { ...op, r: 40, ht: 1, tip: 'round', pts: [] };
    E.begin(o);
    E.stroke.Hs = Math.max(1, op.hgt);
    const d = pixels.data, S = E.S, D = E.D, A = E.A;
    for (let i = 0; i < N; i++) {
      const al = d[i * 4 + 3] / 255; if (!al) continue;
      const l = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
      S[i] = (op.inv ? l : 1 - l) * al * op.hgt; D[i] = 0.3; A[i] = 0;
    }
    if (op.soft > 0) blur(S, w, h, Math.round(op.soft));
    combine({ x0: 0, y0: 0, x1: w - 1, y1: h - 1 });
    S.fill(0); E.stroke = null;
  };

  // ---------- light ----------
  // the bevel softens the heights the normals are read from; the shadows and the occlusion keep the real ones
  E.bevel = (L) => {
    const b = Math.round(L.bevel || 0);
    if (!b) { E.NH = E.H; return; }
    if (!E._nh || E._nh.length !== N) E._nh = new Float32Array(N);
    E._nh.set(E.H); blur(E._nh, w, h, b); E.NH = E._nh;
  };
  // occlusion: how far a pixel sits below the average around it
  E.occlusion = (L) => {
    const Ao = E.AO, amt = L.ao || 0;
    if (!amt) { Ao.fill(1); return; }
    Ao.set(E.H); blur(Ao, w, h, 10); blur(Ao, w, h, 10);
    const sc = (amt * (L.depth || 1)) / 14;
    for (let i = 0; i < N; i++) Ao[i] = clamp(1 - (Ao[i] - E.H[i]) * sc, 0.25, 1);
  };
  // shadows at half size: a ray from each pixel towards the light, through the height map
  E.shadows = (L) => {
    const SH = E.SH, sw = E.shw, sh = E.shh, amt = L.shadow || 0;
    if (!amt) { SH.fill(1); return; }
    const depth = L.depth || 1, az = (L.az * Math.PI) / 180, el = (clamp(L.el, 3, 89) * Math.PI) / 180;
    const dx = Math.cos(az), dy = -Math.sin(az), rise = Math.tan(el) * 2;
    const Hh = new Float32Array(sw * sh);
    let max = 0;
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
      const v = E.H[Math.min(h - 1, y * 2) * w + Math.min(w - 1, x * 2)] * depth;
      Hh[y * sw + x] = v; if (v > max) max = v;
    }
    const soft = 6;
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
      let occ = 0, ray = Hh[y * sw + x], px = x, py = y;
      for (let s = 0; s < 90; s++) {
        px += dx; py += dy; ray += rise;
        if (ray > max) break;
        const ix = px | 0, iy = py | 0;
        if (ix < 0 || iy < 0 || ix >= sw || iy >= sh) break;
        const o = Hh[iy * sw + ix] - ray;
        if (o > occ) { occ = o; if (occ >= soft) break; }
      }
      SH[y * sw + x] = 1 - amt * clamp(occ / soft, 0, 1);
    }
    blur(SH, sw, sh, 1);
  };

  // ---------- picture ----------
  // shade a rectangle into E.img (ImageData). live: read the normals from H itself (a stroke being drawn)
  E.shade = (rc, L, look, paints, ground, live) => {
    const d = E.img.data, { M, F, AO, SH } = E, H = live ? E.H : E.NH, sw = E.shw;
    const az = (L.az * Math.PI) / 180, el = (clamp(L.el, 1, 89) * Math.PI) / 180;
    const lx = Math.cos(el) * Math.cos(az), ly = -Math.cos(el) * Math.sin(az), lz = Math.sin(el);
    let hx = lx, hy = ly, hz = lz + 1; const hn = Math.hypot(hx, hy, hz); hx /= hn; hy /= hn; hz /= hn;
    const depth = (L.depth || 1) * 0.5, I = L.int == null ? 1 : L.int, amb = L.amb == null ? 0.35 : L.amb;
    const glow = L.glow || 0, gc = hex(L.glowc || '#ffffff');
    const mk = (pt) => {
      const a = hex(pt.c), f = FINISH[pt.f] || FINISH.satin;
      if (pt.f === 'ink') return { ink: true, a, dot: Math.max(1, pt.dot | 0 || 1) };
      return f.metal
        ? { a: a.map((v) => v * 0.35), s: a.map((v) => Math.min(1, v * 1.15 + 0.08)), ks: f.ks, sh: f.sh, env: 0.6, base: a }
        : { a, s: [1, 1, 1], ks: f.ks, sh: f.sh, env: f.ks * 0.12, base: a };
    };
    const P = paints.map(mk), G = mk({ ...(ground || {}), f: (ground && ground.f) || 'matte', c: (ground && ground.c) || '#ebe9e4' }), gOn = !ground || ground.on !== false;
    const FL = FLECKS.map(hex);
    const style = (look && look.style) || 'colour', grain = (look && look.grain) || 0;
    const mid = (look && look.mid) || 1, blk = Math.min(0.9, (look && look.blk) || 0);
    const inkc = hex((look && look.ink) || '#0a0a0a'), paper = hex((look && look.paper) || '#f2f0eb'), con = (look && look.con) || 1, dot = Math.max(1, ((look && look.dot) || 1) | 0);
    // mono and stipple are measured against the flat background under the light, so it stays paper
    const flat = Math.max(0.05, (0.2126 * G.a[0] + 0.7152 * G.a[1] + 0.0722 * G.a[2]) * (amb + I * lz)) / 0.96;
    const x0 = Math.max(0, rc.x0), y0 = Math.max(0, rc.y0), x1 = Math.min(w - 1, rc.x1), y1 = Math.min(h - 1, rc.y1);
    for (let y = y0; y <= y1; y++) {
      const row = y * w, yu = y > 0 ? row - w : row, yd = y < h - 1 ? row + w : row, srow = (y >> 1) * sw;
      for (let x = x0; x <= x1; x++) {
        const i = row + x, mi = M[i], o = i * 4;
        if (mi === 255 && !gOn && E.H[i] <= 0.01) { d[o] = d[o + 1] = d[o + 2] = d[o + 3] = 0; continue; }
        const xl = x > 0 ? i - 1 : i, xr = x < w - 1 ? i + 1 : i;
        let nx = (H[xl] - H[xr]) * depth, ny = (H[yu + x] - H[yd + x]) * depth, nz = 1;
        const nl = Math.sqrt(nx * nx + ny * ny + 1); nx /= nl; ny /= nl; nz /= nl;
        const m = mi === 255 ? G : P[mi] || G, sh = SH[srow + (x >> 1)], ao = AO[i], fl = F[i];
        const df = Math.max(0, nx * lx + ny * ly + nz * lz) * sh;
        let r, g, b;
        if (fl === 255 || m.ink) {
          // ink: the light decides how many dots; the outline is solid
          const ground0 = G.ink ? paper : G.a;
          // the side towards the light is paper, the side away is dense dots
          const ndl = Math.max(0, nx * lx + ny * ly + nz * lz) * sh * ao;
          const l = clamp((1.3 * ndl - 0.12) * (0.6 + 0.4 * I), 0, 1);
          const on = fl === 255 || l < hash((x / (m.dot || 1)) | 0, (y / (m.dot || 1)) | 0);
          const ic = m.ink ? m.a : inkc;
          if (on) { r = ic[0]; g = ic[1]; b = ic[2]; }
          else if (!gOn) { d[o] = d[o + 1] = d[o + 2] = d[o + 3] = 0; continue; }
          else { r = ground0[0]; g = ground0[1]; b = ground0[2]; }
        } else {
          const al = fl ? FL[fl - 1] : m.a;
          const sp = Math.pow(Math.max(0, nx * hx + ny * hy + nz * hz), m.sh) * m.ks * sh;
          const env = m.env * (0.55 + 0.45 * -ny) * ao;
          r = al[0] * (amb * ao + I * df) + I * sp * m.s[0] + env * m.base[0];
          g = al[1] * (amb * ao + I * df) + I * sp * m.s[1] + env * m.base[1];
          b = al[2] * (amb * ao + I * df) + I * sp * m.s[2] + env * m.base[2];
        }
        if (glow && mi !== 255) { const e = Math.pow(1 - nz, 1.5) * glow * 2.2; r += gc[0] * e; g += gc[1] * e; b += gc[2] * e; }
        if (style !== 'colour') {
          let l = clamp((0.2126 * r + 0.7152 * g + 0.0722 * b) / flat, 0, 1);
          l = clamp(1 - (1 - l) * con, 0, 1);
          // blacks: everything under the point is solid ink; midtones: a curve that darkens the middle, the paper stays paper
          if (l > 0.965) l = 1;
          if (blk) l = clamp((l - blk) / (1 - blk), 0, 1);
          if (mid !== 1) l = Math.pow(l, mid);
          if (style === 'stipple') l = l > hash((x / dot) | 0, (y / dot) | 0) ? 1 : 0;
          r = inkc[0] + (paper[0] - inkc[0]) * l; g = inkc[1] + (paper[1] - inkc[1]) * l; b = inkc[2] + (paper[2] - inkc[2]) * l;
        } else if (grain) {
          const n = (hash(x, y) - 0.5) * grain * 0.35; r += n; g += n; b += n;
        }
        d[o] = clamp(r, 0, 1) * 255; d[o + 1] = clamp(g, 0, 1) * 255; d[o + 2] = clamp(b, 0, 1) * 255; d[o + 3] = 255;
      }
    }
  };
  return E;
}

// box blur, in place, horizontal then vertical
export function blur(A, w, h, r) {
  if (r < 1) return;
  const tmp = new Float32Array(Math.max(w, h)), n = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    const row = y * w; let s = 0;
    for (let x = -r; x <= r; x++) s += A[row + clamp(x, 0, w - 1)];
    for (let x = 0; x < w; x++) { tmp[x] = s / n; s += A[row + Math.min(w - 1, x + r + 1)] - A[row + Math.max(0, x - r)]; }
    A.set(tmp.subarray(0, w), row);
  }
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let y = -r; y <= r; y++) s += A[clamp(y, 0, h - 1) * w + x];
    for (let y = 0; y < h; y++) { tmp[y] = s / n; s += A[Math.min(h - 1, y + r + 1) * w + x] - A[Math.max(0, y - r) * w + x]; }
    for (let y = 0; y < h; y++) A[y * w + x] = tmp[y];
  }
}
