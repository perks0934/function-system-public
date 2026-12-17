// gnosys: relief drawing. a file is a row of boards (tool gnosys) and its content in xn_content:
// { v, mode: 'gnosys', fmt, w, h, paints: [{ c, f, dot }], ops: [stroke | image | clear], light, look, ground, under }.
// the picture is rebuilt from the ops on opening. history keeps the lists of ops (strokes are never changed in place,
// a moved stroke is a new object), and a rebuild starts from the nearest checkpoint before the first op that changed.
import { t as createClient } from './dist-2.js';
import { t as guardLeave } from './leave.js';
import { createEngine, BRUSHES, FORMATS } from './gnosys-engine.js';

const CFG = window.FS_CONFIG || {};
const sb = createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, lock: (a, b, f) => f() } });
const ID = new URLSearchParams(location.search).get('id') || '';
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LSK = 'gnosys.brush.v2';

// what a brush carries into a stroke, besides its preset
const EXTRA = { chisel: 0, weld: 0, melt: 0, flecks: 0, drops: 0, ribs: 0, crest: false, dot: 1, outline: 0, broken: 0 };
const brushPreset = (b) => ({ ...EXTRA, ...BRUSHES[b] });
const BRUSH0 = { b: 'plastic', ...brushPreset('plastic'), m: 'raise', r: 26, ht: 1, s0: 'blunt', s1: 'blunt', taper: 1, smooth: 0.4, c: '#e9e4da', mir: 'off', n: 1, cx: null, cy: null, guides: true, inv: false, per: {} };
const COLOUR0 = { plastic: '#e9e4da', molten: '#1d1d1f', carved: '#2b2b2d', recycled: '#ece8df', fused: '#c9ccd2', ribbed: '#c9ccd2', ink: '#1d1d1f' };
const INKS = [['black', '#1d1d1f'], ['sepia', '#704214'], ['indigo', '#2e3a87'], ['red', '#c0262d'], ['white', '#f2efe8']];
const METALS = [['mercury', '#c9ccd2'], ['gold', '#d4af37'], ['copper', '#b87333'], ['gunmetal', '#53565a'], ['rose gold', '#e0a899']];
const LIGHT0 = { az: 135, el: 38, int: 1, amb: 0.32, shadow: 0.65, ao: 0.7, depth: 1, bevel: 0, glow: 0, glowc: '#ffffff' };
const LOOK0 = { style: 'colour', grain: 0.12, ink: '#0a0a0a', paper: '#f2f0eb', con: 1.3, dot: 1, mid: 1, blk: 0 };
const GROUND0 = { on: true, c: '#ebe9e4', f: 'matte' };
const STROKE_KEYS = ['b', 'm', 'tip', 'r', 'ht', 'cvx', 'chaos', 'rough', 'dents', 'noise', 'chisel', 'weld', 'melt', 'flecks', 'drops', 'ribs', 'crest', 'dot', 'outline', 'broken', 's0', 's1', 'taper', 'mir', 'n', 'cx', 'cy'];

const G = {
  doc: null, meta: null, me: '', eng: null, ctx: null, cps: [], past: [], future: [], imgs: new Map(),
  brush: Object.assign({}, BRUSH0, (() => { try { return JSON.parse(localStorage.getItem(LSK) || '{}'); } catch { return {}; } })()),
  tool: 'draw', sel: -1, zoom: 1, scale: 1, busy: false, drawing: null, moving: null, pickCentre: false, penSeen: false,
  pend: null, raf: 0, lightRaf: 0, xsize: 1,
};
if (!BRUSHES[G.brush.b]) G.brush.b = 'plastic';

function blankDoc(fmt = 'post45') {
  const [w, h] = FORMATS[fmt];
  return { v: 2, mode: 'gnosys', fmt, w, h, paints: [], ops: [], light: { ...LIGHT0 }, look: { ...LOOK0 }, ground: { ...GROUND0 }, under: null };
}

// ---------- load and save ----------
async function load() {
  const { data } = await sb.auth.getSession();
  if (!data || !data.session) { location.href = '/'; return; }
  const email = String(data.session.user.email || '').toLowerCase();
  const [mm, bb, cc] = await Promise.all([
    sb.from('members').select('email,person'),
    sb.from('boards').select('id,data').eq('id', ID).maybeSingle(),
    sb.from('xn_content').select('id,data').eq('id', ID).maybeSingle(),
  ]);
  if (!bb.data) {
    $('#app').innerHTML = '<div class="bar" id="gbar"><a href="/#tools">&larr; tools</a><span class="t">gnosys</span></div><div class="msg">this piece does not exist, or it is not shared with you. &nbsp;<a href="/#tools">back to tools</a></div>';
    return;
  }
  G.me = ((mm.data || []).find((m) => String(m.email).toLowerCase() === email) || {}).person || email.split('@')[0];
  G.meta = bb.data.data || {};
  document.title = (G.meta.name || 'gnosys') + ' · gnosys';
  const d = cc.data && cc.data.data;
  G.doc = d && d.mode === 'gnosys' ? d : blankDoc();
  const D = G.doc;
  D.light = { ...LIGHT0, ...(D.light || {}) };
  D.look = { ...LOOK0, ...(D.look || {}) };
  D.ground = { ...GROUND0, ...(D.ground || {}) };
  D.paints = D.paints || [];
  D.ops = D.ops || [];
  setup();
  await rebuild(0);
}
let saveT = 0, thumbT = 0;
function save() {
  clearTimeout(saveT);
  status('editing');
  saveT = setTimeout(async () => {
    const { error } = await sb.from('xn_content').upsert({ id: ID, data: G.doc });
    status(error ? 'not saved: ' + error.message : 'saved');
  }, 900);
  clearTimeout(thumbT);
  thumbT = setTimeout(thumb, 5000);
}
async function thumb() {
  const c = $('#gc'); if (!c) return;
  const k = 360 / Math.max(c.width, c.height), t = document.createElement('canvas');
  t.width = Math.round(c.width * k); t.height = Math.round(c.height * k);
  const x = t.getContext('2d'); x.fillStyle = G.doc.ground.c || '#fff'; x.fillRect(0, 0, t.width, t.height); x.drawImage(c, 0, 0, t.width, t.height);
  await sb.from('xn_thumbs').upsert({ id: ID, data: { kind: 'image', thumbs: [t.toDataURL('image/jpeg', 0.85)], name: G.meta.name || '', tool: 'gnosys' } });
}
function status(s) { const e = $('#gst'); if (e) e.textContent = s; }

// ---------- the picture ----------
function setup() {
  const { w, h } = G.doc;
  G.eng = createEngine(w, h);
  const c = $('#gc');
  c.width = w; c.height = h;
  G.ctx = c.getContext('2d');
  G.eng.img = G.ctx.createImageData(w, h);
  G.cps = [];
  under();
  fit();
}
function paintIndex() {
  const b = G.brush, P = G.doc.paints, f = BRUSHES[b.b].f, dot = f === 'ink' ? Math.max(1, b.dot | 0) : undefined;
  let i = P.findIndex((p) => p.c.toLowerCase() === b.c.toLowerCase() && p.f === f && (p.dot || undefined) === dot);
  if (i < 0) {
    if (P.length >= 250) { status('too many paints'); return 0; }
    P.push(dot ? { c: b.c, f, dot } : { c: b.c, f }); i = P.length - 1;
  }
  return i;
}
function shadeRect(rc, live) {
  const d = G.doc;
  G.eng.shade(rc, d.light, d.look, d.paints, d.ground, live);
  const x0 = Math.max(0, rc.x0), y0 = Math.max(0, rc.y0);
  G.ctx.putImageData(G.eng.img, 0, 0, x0, y0, Math.min(d.w - 1, rc.x1) - x0 + 1, Math.min(d.h - 1, rc.y1) - y0 + 1);
}
function shadeAll() { shadeRect({ x0: 0, y0: 0, x1: G.doc.w - 1, y1: G.doc.h - 1 }); }
// the whole light: bevel, occlusion, shadows, picture
function relight(full = true) {
  const L = G.doc.light;
  if (full) { G.eng.bevel(L); G.eng.occlusion(L); }
  G.eng.shadows(L);
  shadeAll();
}
function imageOf(src) {
  if (G.imgs.has(src)) return G.imgs.get(src);
  const p = new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  G.imgs.set(src, p);
  return p;
}
async function pixelsFor(op, w, h, k = 1) {
  const im = await imageOf(op.src), c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  if (im) x.drawImage(im, op.x * k, op.y * k, op.w * k, op.h * k);
  return x.getImageData(0, 0, w, h);
}
async function apply(op, E = G.eng, k = 1) {
  if (op.k === 's') E.replay(k === 1 ? op : scaled(op, k));
  else if (op.k === 'i') E.image(k === 1 ? op : { ...op, hgt: op.hgt * k, soft: op.soft * k }, await pixelsFor(op, E.w, E.h, k));
  else if (op.k === 'c') E.reset();
}
function scaled(op, k) {
  return { ...op, r: op.r * k, cx: op.cx == null ? null : op.cx * k, cy: op.cy == null ? null : op.cy * k, pts: op.pts.map((v, i) => (i % 3 === 2 ? v : v * k)) };
}
function checkpoint(n) {
  if (!n || n % 12 || G.cps.some((c) => c.n === n)) return;
  G.cps.push({ n, H: G.eng.H.slice(), M: G.eng.M.slice(), F: G.eng.F.slice() });
  G.cps.sort((a, b) => a.n - b.n);
  if (G.cps.length > 6) G.cps.splice(1, 1); // keep the oldest and the newest ones
}
// draw the ops again from the nearest checkpoint at or before `from`
async function rebuild(from) {
  G.busy = true; status('drawing…');
  const ops = G.doc.ops;
  G.cps = G.cps.filter((c) => c.n <= Math.min(from, ops.length));
  const cp = G.cps[G.cps.length - 1];
  G.eng.reset();
  if (cp) { G.eng.H.set(cp.H); G.eng.M.set(cp.M); G.eng.F.set(cp.F); }
  for (let i = cp ? cp.n : 0; i < ops.length; i++) { await apply(ops[i]); checkpoint(i + 1); }
  relight();
  G.busy = false; status(ops.length ? '' : 'nothing yet');
  bar();
}
// a change to the list of ops: kept for undo; `from` is the first op that is not as before
function commit(ops, from) {
  G.past.push({ ops: G.doc.ops, from });
  if (G.past.length > 80) G.past.shift();
  G.future = [];
  G.doc.ops = ops;
  G.cps = G.cps.filter((c) => c.n <= from);
  save(); bar();
}
async function undo() {
  if (G.busy || G.drawing || !G.past.length) return;
  const s = G.past.pop();
  G.future.push({ ops: G.doc.ops, from: s.from });
  G.doc.ops = s.ops; G.sel = -1;
  await rebuild(s.from); save();
}
async function redo() {
  if (G.busy || G.drawing || !G.future.length) return;
  const s = G.future.pop();
  G.past.push({ ops: G.doc.ops, from: s.from });
  G.doc.ops = s.ops; G.sel = -1;
  await rebuild(s.from); save();
}

// ---------- the stage ----------
function fit() {
  const st = $('#gstage'), wr = $('#gwrap'); if (!st || !G.doc) return;
  const k = Math.min((st.clientWidth - 48) / G.doc.w, (st.clientHeight - 48) / G.doc.h);
  G.scale = Math.max(0.05, k) * G.zoom;
  wr.style.width = Math.round(G.doc.w * G.scale) + 'px';
  wr.style.height = Math.round(G.doc.h * G.scale) + 'px';
  guides();
}
function at(e) {
  const r = $('#gc').getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * G.doc.w, ((e.clientY - r.top) / r.height) * G.doc.h];
}
// the box of an op, for the move tool
function boxOf(op) {
  if (op.k === 'i') return { x0: op.x, y0: op.y, x1: op.x + op.w, y1: op.y + op.h };
  if (op.k !== 's' || !op.pts.length) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 2 < op.pts.length; i += 3) { x0 = Math.min(x0, op.pts[i]); x1 = Math.max(x1, op.pts[i]); y0 = Math.min(y0, op.pts[i + 1]); y1 = Math.max(y1, op.pts[i + 1]); }
  return { x0: x0 - op.r, y0: y0 - op.r, x1: x1 + op.r, y1: y1 + op.r };
}
function hit(x, y) {
  const ops = G.doc.ops;
  for (let j = ops.length - 1; j >= 0; j--) {
    const op = ops[j];
    if (op.k === 'c') return -1;
    if (op.k === 'i') { if (x >= op.x && x <= op.x + op.w && y >= op.y && y <= op.y + op.h) return j; continue; }
    if (op.k !== 's') continue;
    const r2 = op.r * op.r * 1.4;
    for (let i = 0; i + 2 < op.pts.length; i += 3) { const dx = op.pts[i] - x, dy = op.pts[i + 1] - y; if (dx * dx + dy * dy < r2) return j; }
  }
  return -1;
}
function guides(pt) {
  const ov = $('#gov'); if (!ov || !G.doc) return;
  const { w, h } = G.doc, b = G.brush, out = [];
  const cx = b.cx == null ? w / 2 : b.cx, cy = b.cy == null ? h / 2 : b.cy, n = Math.max(1, b.n | 0);
  if (b.guides && G.tool === 'draw' && (b.mir !== 'off' || n > 1)) {
    const R = Math.hypot(w, h);
    if (n > 1) for (let k = 0; k < n; k++) { const a = (k * Math.PI * 2) / n - Math.PI / 2; out.push(`<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * R}" y2="${cy + Math.sin(a) * R}"/>`); }
    if (b.mir === 'x' || b.mir === 'xy') out.push(`<line x1="${cx}" y1="0" x2="${cx}" y2="${h}"/>`);
    if (b.mir === 'y' || b.mir === 'xy') out.push(`<line x1="0" y1="${cy}" x2="${w}" y2="${cy}"/>`);
    out.push(`<circle class="c" cx="${cx}" cy="${cy}" r="${6 / G.scale}"/>`);
  }
  if (G.tool === 'move' && G.sel >= 0 && G.doc.ops[G.sel]) {
    const bx = boxOf(G.doc.ops[G.sel]), m = G.moving;
    if (bx) { const dx = m ? m.dx : 0, dy = m ? m.dy : 0; out.push(`<rect class="sel" x="${bx.x0 + dx}" y="${bx.y0 + dy}" width="${bx.x1 - bx.x0}" height="${bx.y1 - bx.y0}"/>`); }
  }
  if (pt && G.tool === 'draw' && !G.pickCentre) out.push(`<circle class="ring" cx="${pt[0]}" cy="${pt[1]}" r="${b.r}"/>`);
  ov.setAttribute('viewBox', `0 0 ${w} ${h}`);
  ov.style.setProperty('--sw', 1 / G.scale);
  ov.innerHTML = out.join('');
}
function under() {
  const u = G.doc && G.doc.under, im = $('#gund'); if (!im) return;
  if (u && u.src && u.on !== false) { im.src = u.src; im.style.opacity = u.op == null ? 0.35 : u.op; im.hidden = false; }
  else im.hidden = true;
}
function queue(rcs) {
  if (!rcs) return;
  G.pend = (G.pend || []).concat(rcs);
  if (!G.raf) G.raf = requestAnimationFrame(() => {
    G.raf = 0; const q = G.pend || []; G.pend = null;
    for (const r of q) shadeRect({ x0: r.x0 - 1, y0: r.y0 - 1, x1: r.x1 + 1, y1: r.y1 + 1 }, true);
  });
}
function lightFrom(e) {
  const [x, y] = at(e), { w, h } = G.doc, dx = x - w / 2, dy = y - h / 2, L = G.doc.light;
  L.az = Math.round(((Math.atan2(-dy, dx) * 180) / Math.PI + 360) % 360);
  L.el = Math.round(Math.max(3, Math.min(89, 90 - (Math.hypot(dx, dy) / (Math.min(w, h) / 2)) * 87)));
  lightLater();
}
function lightLater() {
  if (G.lightRaf) return;
  G.lightRaf = requestAnimationFrame(() => { G.lightRaf = 0; relight(false); dial(); });
}
const tiltOf = (e) => {
  if (e.pointerType !== 'pen') return 0;
  if (e.altitudeAngle != null && e.altitudeAngle < Math.PI / 2) return Math.max(0, Math.min(1, 1 - e.altitudeAngle / (Math.PI / 2)));
  const t = Math.max(Math.abs(e.tiltX || 0), Math.abs(e.tiltY || 0)); return Math.min(1, t / 90);
};
function stageEvents() {
  const c = $('#gc');
  let lightDrag = false;
  c.addEventListener('pointerdown', (e) => {
    if (G.busy || e.button > 0) return;
    if (e.pointerType === 'pen') G.penSeen = true;
    if (e.pointerType === 'touch' && G.penSeen) return; // a hand resting on the glass
    c.setPointerCapture(e.pointerId);
    const [x, y] = at(e);
    if (e.altKey) { lightDrag = true; lightFrom(e); return; }
    if (G.pickCentre) { G.brush.cx = Math.round(x); G.brush.cy = Math.round(y); G.pickCentre = false; keepBrush(); panel(); guides(); return; }
    if (G.tool === 'move') {
      G.sel = hit(x, y);
      if (G.sel >= 0) G.moving = { id: e.pointerId, x, y, dx: 0, dy: 0 };
      guides(); panel(); return;
    }
    const b = G.brush, pr = e.pointerType === 'pen' ? e.pressure || 0.5 : 1, tl = tiltOf(e);
    const op = { k: 's', p: paintIndex(), pts: [] };
    for (const k of STROKE_KEYS) op[k] = k in b ? b[k] : BRUSHES[b.b][k];
    op.tip = BRUSHES[b.b].tip;
    G.eng.begin(op);
    G.drawing = { op, id: e.pointerId, sx: x, sy: y, sp: pr, st: tl, tls: [tl] };
    op.pts.push(+x.toFixed(1), +y.toFixed(1), +pr.toFixed(2));
    queue(G.eng.stamp(x, y, pr, tl));
  });
  c.addEventListener('pointermove', (e) => {
    if (lightDrag) { lightFrom(e); return; }
    const mv = G.moving;
    if (mv && mv.id === e.pointerId) { const [x, y] = at(e); mv.dx = x - mv.x; mv.dy = y - mv.y; guides(); return; }
    const d = G.drawing;
    if (!d || d.id !== e.pointerId) { if (!G.busy && e.pointerType !== 'touch') guides(at(e)); return; }
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [], k = 1 - G.brush.smooth * 0.88;
    for (const ev of evs.length ? evs : [e]) {
      const [x, y] = at(ev), pr = ev.pointerType === 'pen' ? ev.pressure || d.sp : 1, tl = tiltOf(ev);
      d.sx += (x - d.sx) * k; d.sy += (y - d.sy) * k; d.sp += (pr - d.sp) * k; d.st += (tl - d.st) * k;
      d.op.pts.push(+d.sx.toFixed(1), +d.sy.toFixed(1), +d.sp.toFixed(2)); d.tls.push(+d.st.toFixed(2));
      queue(G.eng.stamp(d.sx, d.sy, d.sp, d.st));
    }
    guides([d.sx, d.sy]);
  });
  const up = async (e) => {
    if (lightDrag) { lightDrag = false; relight(); save(); return; }
    const mv = G.moving;
    if (mv && mv.id === e.pointerId) {
      G.moving = null;
      if (Math.abs(mv.dx) + Math.abs(mv.dy) > 0.5 && G.sel >= 0) {
        const j = G.sel, op = G.doc.ops[j], dx = Math.round(mv.dx * 10) / 10, dy = Math.round(mv.dy * 10) / 10;
        const moved = op.k === 'i' ? { ...op, x: Math.round(op.x + dx), y: Math.round(op.y + dy) } : { ...op, pts: op.pts.map((v, i) => (i % 3 === 0 ? +(v + dx).toFixed(1) : i % 3 === 1 ? +(v + dy).toFixed(1) : v)) };
        const ops = G.doc.ops.slice(); ops[j] = moved;
        commit(ops, j); await rebuild(j);
      }
      guides(); return;
    }
    const d = G.drawing; if (!d || d.id !== e.pointerId) return;
    G.drawing = null;
    if (d.tls.some((t) => t > 0.05)) d.op.tl = d.tls;
    G.eng.end();
    commit(G.doc.ops.concat([d.op]), G.doc.ops.length);
    checkpoint(G.doc.ops.length);
    relight();
    status('');
  };
  c.addEventListener('pointerup', up);
  c.addEventListener('pointercancel', up);
  c.addEventListener('pointerleave', () => { if (!G.drawing) guides(); });
  $('#gstage').addEventListener('wheel', (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    G.zoom = Math.max(0.25, Math.min(8, G.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
    fit(); bar();
  }, { passive: false });
  window.addEventListener('resize', fit);
}

// ---------- images: as relief, and under the drawing ----------
function readImage(file, max, done) {
  if (!file || !/^image\//.test(file.type)) return;
  const fr = new FileReader();
  fr.onload = async () => {
    const im = await imageOf(fr.result); if (!im) { status('not an image'); return; }
    const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    done(c);
  };
  fr.readAsDataURL(file);
}
function addImage(file) {
  readImage(file, 1600, async (c) => {
    const src = c.toDataURL('image/png');
    const { w, h } = G.doc, f = Math.min((w * 0.8) / c.width, (h * 0.8) / c.height), iw = Math.round(c.width * f), ih = Math.round(c.height * f);
    const b = G.brush, op = { k: 'i', b: b.b, m: b.m === 'erase' ? 'press' : b.m, p: paintIndex(), hgt: Math.round(28 * b.ht), inv: !!b.inv, soft: 2, src, x: Math.round((w - iw) / 2), y: Math.round((h - ih) / 2), w: iw, h: ih };
    for (const k of ['noise', 'dents', 'flecks', 'outline']) op[k] = b[k];
    await apply(op);
    commit(G.doc.ops.concat([op]), G.doc.ops.length); checkpoint(G.doc.ops.length); relight();
  });
}
function addUnder(file) {
  readImage(file, 1400, (c) => {
    G.doc.under = { src: c.toDataURL('image/jpeg', 0.82), op: (G.doc.under && G.doc.under.op) || 0.35, on: true };
    under(); panel(); save();
  });
}

// ---------- bar ----------
function bar() {
  const e = $('#gbar'); if (!e || !G.meta) return;
  const th = document.documentElement.getAttribute('data-theme') || 'light';
  e.innerHTML = '<a href="/#tools">&larr; tools</a><span class="t" data-about="gnosys" role="button" tabindex="0" title="about gnosys">gnosys</span>'
    + '<button type="button" class="newf" data-new="gnosys" title="a new gnosys file">new</button>'
    + `<input id="g-name" class="nm" value="${esc(G.meta.name || '')}" aria-label="name">`
    + `<button id="g-draw" aria-pressed="${G.tool === 'draw'}">draw</button><button id="g-move" aria-pressed="${G.tool === 'move'}">move</button>`
    + '<span class="sp"></span>'
    + `<button id="g-undo"${G.past.length ? '' : ' disabled'}>undo</button><button id="g-redo"${G.future.length ? '' : ' disabled'}>redo</button>`
    + `<button id="g-zoom" title="fit">${Math.round(G.zoom * 100)}%</button>`
    + `<span class="st" id="gst"></span><span class="st">${G.doc ? G.doc.ops.filter((o) => o.k === 's').length + ' strokes · ' + G.doc.w + '×' + G.doc.h : ''}</span>`
    + '<button id="g-png" class="p">png</button><button id="g-jpg">jpg</button>'
    + `<button id="g-theme">${th === 'light' ? 'dark' : th === 'dark' ? 'blue' : 'light'}</button>`;
  $('#g-name').onchange = async (ev) => {
    G.meta.name = ev.target.value.trim() || 'untitled';
    const { error } = await sb.rpc('patch_doc', { tbl: 'boards', doc_id: ID, patch: { name: G.meta.name } });
    status(error ? 'not saved: ' + error.message : 'saved');
    document.title = G.meta.name + ' · gnosys';
  };
  $('#g-draw').onclick = () => { G.tool = 'draw'; G.sel = -1; bar(); guides(); panel(); };
  $('#g-move').onclick = () => { G.tool = 'move'; bar(); guides(); panel(); };
  $('#g-undo').onclick = undo;
  $('#g-redo').onclick = redo;
  $('#g-zoom').onclick = () => { G.zoom = 1; fit(); bar(); };
  $('#g-png').onclick = () => exportImage('png');
  $('#g-jpg').onclick = () => exportImage('jpg');
  $('#g-theme').onclick = () => {
    const T = ['light', 'dark', 'blue'], t = document.documentElement.getAttribute('data-theme') || 'light', n = T[(T.indexOf(t) + 1) % 3];
    document.documentElement.setAttribute('data-theme', n);
    try { localStorage.setItem('fs.theme', n); } catch {}
    bar(); dial();
  };
}
// the picture as a file, at its size or twice it (drawn again at that size)
async function exportImage(kind) {
  let c = $('#gc');
  if (G.xsize > 1) {
    status('rendering…');
    const k = G.xsize, w = G.doc.w * k, h = G.doc.h * k, E = createEngine(w, h), L = { ...G.doc.light, bevel: (G.doc.light.bevel || 0) * k };
    for (const op of G.doc.ops) await apply(op, E, k);
    c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); E.img = x.createImageData(w, h);
    E.bevel(L); E.occlusion(L); E.shadows(L); E.shade({ x0: 0, y0: 0, x1: w - 1, y1: h - 1 }, L, G.doc.look, G.doc.paints, G.doc.ground);
    x.putImageData(E.img, 0, 0);
    status('');
  }
  if (kind === 'jpg') { const j = document.createElement('canvas'); j.width = c.width; j.height = c.height; const x = j.getContext('2d'); x.fillStyle = G.doc.ground.c || '#fff'; x.fillRect(0, 0, j.width, j.height); x.drawImage(c, 0, 0); c = j; }
  c.toBlob((b) => {
    if (!b) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = String(G.meta.name || 'gnosys').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-').toLowerCase() + (G.xsize > 1 ? '@' + G.xsize + 'x' : '') + '.' + kind;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, kind === 'jpg' ? 'image/jpeg' : 'image/png', 0.92);
}

// ---------- panel ----------
const seg = (key, opts, cur, attr = 'data-b') => '<span class="seg">' + opts.map(([v, l]) => `<button type="button" class="btn" ${attr}="${key}" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${esc(l)}</button>`).join('') + '</span>';
const range = (key, label, min, max, step, val, attr = 'data-b') => `<div class="row"><label>${label}</label><input type="range" ${attr}="${key}" min="${min}" max="${max}" step="${step}" value="${val}"><span class="gv" data-out="${attr}:${key}">${fmtv(key, val)}</span></div>`;
function fmtv(k, v) { return k === 'r' ? Math.round(v) + ' px' : k === 'n' || k === 'ribs' || k === 'dot' ? String(Math.round(v)) : (+v).toFixed(2).replace(/\.?0+$/, '') || '0'; }
function panel() {
  const p = $('#gpanel'); if (!p || !G.doc) return;
  const b = G.brush, L = G.doc.light, K = G.doc.look, Gr = G.doc.ground, U = G.doc.under, bk = b.b, f = BRUSHES[bk].f;
  const sw = (list) => list.map(([n, c]) => `<button type="button" class="gsw${c.toLowerCase() === String(b.c).toLowerCase() ? ' on' : ''}" data-col="${c}" style="--c:${c}" title="${n}"></button>`).join('');
  const own = G.doc.paints.map((x) => x.c).filter((c, i, a) => a.indexOf(c) === i && !INKS.concat(METALS).some((y) => y[1].toLowerCase() === c.toLowerCase())).slice(-8);
  let h = '';
  if (G.tool === 'move') {
    const op = G.doc.ops[G.sel];
    h += '<div class="sec"><h3>move</h3>' + (op ? `<div class="row"><span class="gv">${op.k === 'i' ? 'image' : esc(op.b || 'stroke')}</span><button type="button" class="btn" id="g-del">remove</button></div>` : '<div class="row"><span class="gv">nothing selected</span></div>') + '</div>';
  }
  h += '<div class="sec"><h3>brush</h3><div class="gbr">' + Object.keys(BRUSHES).map((k) => `<button type="button" class="gb${k === bk ? ' on' : ''}" data-brush="${k}"><i class="gbi gb-${k}"></i><span>${k === 'fused' ? 'fused drops' : k === 'ribbed' ? 'ribbed metal' : k}</span></button>`).join('') + '</div>'
    + '<div class="row">' + seg('m', [['raise', 'raise'], ['stack', 'stack'], ['plate', 'plate'], ['press', 'press'], ['erase', 'erase']], b.m) + '</div></div>';
  h += '<div class="sec"><h3>colour</h3><div class="row gsws">' + sw(f === 'metal' ? METALS : INKS) + (f === 'metal' ? '' : '') + sw(own.map((c) => [c, c]))
    + `<input type="color" class="gcol" data-b="c" value="${esc(b.c)}"></div>` + (f !== 'metal' ? '<div class="row gsws">' + sw(METALS) + '</div>' : '<div class="row gsws">' + sw(INKS) + '</div>') + '</div>';
  h += '<div class="sec"><h3>form</h3>' + range('r', 'size', 2, 240, 1, b.r) + range('ht', 'height', 0.1, 2.5, 0.05, b.ht)
    + range('cvx', 'convexity', 0.3, 2.5, 0.05, b.cvx) + range('chaos', 'chaos width', 0, 1, 0.05, b.chaos) + range('rough', 'edge rough', 0, 1, 0.05, b.rough)
    + range('dents', 'dents', 0, 1, 0.05, b.dents) + range('noise', 'noise', 0, 1, 0.05, b.noise) + range('smooth', 'smooth', 0, 1, 0.05, b.smooth) + '</div>';
  h += '<div class="sec"><h3>' + (bk === 'fused' ? 'fused drops' : bk === 'ribbed' ? 'ribbed metal' : bk) + '</h3>';
  if (bk === 'ink') h += range('dot', 'dot size', 1, 5, 1, b.dot) + range('outline', 'outline', 0, 1, 0.05, b.outline) + range('broken', 'broken', 0, 1, 0.05, b.broken);
  if (bk === 'ribbed') h += range('ribs', 'ribs', 1, 8, 1, b.ribs) + '<div class="row"><label>crests only</label>' + seg('crest', [['0', 'off'], ['1', 'on']], b.crest ? '1' : '0') + '</div>';
  if (bk === 'fused') h += range('drops', 'drops', 0, 1, 0.05, b.drops);
  if (bk === 'recycled') h += range('flecks', 'flecks', 0, 1, 0.05, b.flecks);
  if (bk === 'molten') h += range('melt', 'melt', 0, 1, 0.05, b.melt);
  h += range('chisel', 'spine ridge', 0, 1, 0.05, b.chisel) + range('weld', 'weld seams', 0, 1, 0.05, b.weld) + '</div>';
  h += '<div class="sec"><h3>ends</h3><div class="row"><label>start</label>' + seg('s0', [['sharp', 'sharp'], ['blunt', 'blunt'], ['bulb', 'bulb']], b.s0) + '</div>'
    + '<div class="row"><label>end</label>' + seg('s1', [['sharp', 'sharp'], ['blunt', 'blunt'], ['bulb', 'bulb']], b.s1) + '</div>' + range('taper', 'taper length', 0.2, 4, 0.1, b.taper) + '</div>';
  h += '<div class="sec"><h3>mirror</h3><div class="row">' + seg('mir', [['off', 'off'], ['x', '↔'], ['y', '↕'], ['xy', '✣']], b.mir) + '</div>' + range('n', 'radial copies', 1, 12, 1, b.n)
    + `<div class="row"><button type="button" class="btn" id="g-centre" aria-pressed="${G.pickCentre}">centre here</button><button type="button" class="btn" id="g-centre0">middle</button><button type="button" class="btn" id="g-guides" aria-pressed="${!b.guides}">${b.guides ? 'hide guides' : 'show guides'}</button></div></div>`;
  h += '<div class="sec"><h3>light <span class="gv" id="g-lv">' + L.az + '° · ' + L.el + '°</span></h3><div class="gdialrow"><canvas id="g-dial" width="264" height="264"></canvas></div>'
    + range('int', 'light', 0, 2, 0.05, L.int, 'data-l') + range('amb', 'ambient', 0, 1, 0.02, L.amb, 'data-l') + range('shadow', 'shadow', 0, 1, 0.05, L.shadow, 'data-l')
    + range('ao', 'occlusion', 0, 1.5, 0.05, L.ao, 'data-l') + range('depth', 'depth', 0.2, 3, 0.05, L.depth, 'data-l') + '</div>';
  h += '<div class="sec"><h3>surface</h3>' + range('bevel', 'bevel', 0, 8, 1, L.bevel, 'data-l') + range('glow', 'edge glow', 0, 1, 0.05, L.glow, 'data-l')
    + `<div class="row"><label>glow colour</label><input type="color" class="gcol" data-l="glowc" value="${esc(L.glowc)}"></div></div>`;
  h += '<div class="sec"><h3>look</h3><div class="row">' + seg('style', [['colour', 'colour'], ['mono', 'mono'], ['stipple', 'stipple']], K.style, 'data-k') + '</div>'
    + (K.style === 'colour'
      ? range('grain', 'grain', 0, 1, 0.05, K.grain, 'data-k')
      : `<div class="row"><label>ink</label><input type="color" class="gcol" data-k="ink" value="${esc(K.ink)}"><label class="gl2">paper</label><input type="color" class="gcol" data-k="paper" value="${esc(K.paper)}"></div>`
        + range('con', 'contrast', 0.5, 3, 0.05, K.con, 'data-k') + range('mid', 'midtones', 0.5, 4, 0.05, K.mid, 'data-k') + range('blk', 'blacks', 0, 0.8, 0.02, K.blk, 'data-k') + (K.style === 'stipple' ? range('dot', 'dot', 1, 4, 1, K.dot, 'data-k') : ''))
    + '</div>';
  h += '<div class="sec"><h3>background</h3><div class="row">' + seg('on', [['1', 'on'], ['0', 'transparent']], Gr.on ? '1' : '0', 'data-g')
    + `<input type="color" class="gcol" data-g="c" value="${esc(Gr.c)}"></div><div class="row">` + seg('f', [['matte', 'matte'], ['satin', 'satin'], ['gloss', 'gloss'], ['metal', 'metal']], Gr.f, 'data-g') + '</div></div>';
  h += '<div class="sec"><h3>sketch underlay</h3><div class="row"><button type="button" class="btn" id="g-ul">load</button>'
    + (U ? `<button type="button" class="btn" id="g-us" aria-pressed="${U.on !== false}">${U.on !== false ? 'hide' : 'show'}</button><button type="button" class="btn" id="g-ur">remove</button>` : '')
    + '<input type="file" id="g-ufile" accept="image/*" hidden></div>' + (U ? range('op', 'opacity', 0.05, 1, 0.05, U.op == null ? 0.35 : U.op, 'data-u') : '') + '</div>';
  h += '<div class="sec"><h3>canvas</h3><div class="row"><select id="g-fmt">' + Object.entries(FORMATS).map(([k, v]) => `<option value="${k}"${k === G.doc.fmt ? ' selected' : ''}>${v[2]} · ${v[0]}×${v[1]}</option>`).join('') + '</select></div>'
    + '<div class="row"><button type="button" class="btn" id="g-img">image as relief</button>' + seg('inv', [['0', 'dark high'], ['1', 'light high']], b.inv ? '1' : '0') + '<input type="file" id="g-file" accept="image/*" hidden></div>'
    + '<div class="row"><label>export</label>' + seg('xsize', [['1', G.doc.w + '×' + G.doc.h], ['2', G.doc.w * 2 + '×' + G.doc.h * 2]], String(G.xsize), 'data-x') + '</div>'
    + '<div class="row"><button type="button" class="btn" id="g-clear">clear</button></div></div>';
  const top = p.scrollTop;
  p.innerHTML = h;
  p.scrollTop = top;
  dial();
}
function setBrush(k) {
  const b = G.brush;
  b.per = b.per || {};
  // each brush keeps its own form and colour
  const keep = { c: b.c }; for (const x of Object.keys(brushPreset(b.b))) keep[x] = b[x];
  b.per[b.b] = keep;
  Object.assign(b, brushPreset(k), { c: COLOUR0[k] }, b.per[k] || {});
  b.b = k;
}
function panelEvents() {
  const p = $('#gpanel');
  p.addEventListener('click', async (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.brush) { setBrush(t.dataset.brush); keepBrush(); panel(); return; }
    if (t.dataset.col) { G.brush.c = t.dataset.col; keepBrush(); panel(); return; }
    if (t.id === 'g-img') { $('#g-file').click(); return; }
    if (t.id === 'g-ul') { $('#g-ufile').click(); return; }
    if (t.id === 'g-us') { G.doc.under.on = G.doc.under.on === false; under(); panel(); save(); return; }
    if (t.id === 'g-ur') { G.doc.under = null; under(); panel(); save(); return; }
    if (t.id === 'g-centre') { G.pickCentre = !G.pickCentre; panel(); return; }
    if (t.id === 'g-centre0') { G.brush.cx = null; G.brush.cy = null; keepBrush(); guides(); return; }
    if (t.id === 'g-guides') { G.brush.guides = !G.brush.guides; keepBrush(); panel(); guides(); return; }
    if (t.id === 'g-del') { const j = G.sel; if (j >= 0) { const ops = G.doc.ops.slice(); ops.splice(j, 1); G.sel = -1; commit(ops, j); await rebuild(j); panel(); guides(); } return; }
    if (t.id === 'g-clear') { if (G.doc.ops.length && confirm('clear the picture?')) { G.eng.reset(); commit(G.doc.ops.concat([{ k: 'c' }]), G.doc.ops.length); relight(); } return; }
    const v = t.dataset.v;
    if (t.dataset.b) { const k = t.dataset.b; G.brush[k] = k === 'inv' || k === 'crest' ? v === '1' : v; keepBrush(); panel(); guides(); }
    else if (t.dataset.k) { G.doc.look[t.dataset.k] = v; panel(); shadeAll(); save(); }
    else if (t.dataset.g) { G.doc.ground[t.dataset.g] = t.dataset.g === 'on' ? v === '1' : v; panel(); shadeAll(); save(); }
    else if (t.dataset.x) { G.xsize = +v; panel(); }
  });
  p.addEventListener('input', (e) => {
    const t = e.target, v = t.type === 'range' ? +t.value : t.value;
    const out = (a, k) => { const o = p.querySelector(`[data-out="${a}:${k}"]`); if (o) o.textContent = fmtv(k, v); };
    if (t.dataset.b) { G.brush[t.dataset.b] = v; keepBrush(); out('data-b', t.dataset.b); if (t.dataset.b === 'n') guides(); }
    else if (t.dataset.l) {
      const k = t.dataset.l; G.doc.light[k] = v; out('data-l', k);
      if (k === 'ao' || k === 'depth' || k === 'bevel') { clearTimeout(G.aoT); G.aoT = setTimeout(() => { relight(); save(); }, 60); }
      else if (k === 'shadow') { lightLater(); save(); }
      else { shadeAll(); save(); }
    }
    else if (t.dataset.k) { G.doc.look[t.dataset.k] = v; out('data-k', t.dataset.k); shadeAll(); save(); }
    else if (t.dataset.g) { G.doc.ground[t.dataset.g] = v; shadeAll(); save(); }
    else if (t.dataset.u) { G.doc.under.op = v; out('data-u', 'op'); under(); save(); }
  });
  p.addEventListener('change', (e) => {
    if (e.target.dataset.b === 'c') panel();
    if (e.target.id === 'g-file') { addImage(e.target.files[0]); e.target.value = ''; }
    if (e.target.id === 'g-ufile') { addUnder(e.target.files[0]); e.target.value = ''; }
    if (e.target.id === 'g-fmt') reformat(e.target.value);
  });
}
function keepBrush() { try { localStorage.setItem(LSK, JSON.stringify(G.brush)); } catch {} }
async function reformat(fmt) {
  if (!FORMATS[fmt] || fmt === G.doc.fmt) return;
  const [w, h] = FORMATS[fmt], dx = (w - G.doc.w) / 2, dy = (h - G.doc.h) / 2;
  // everything keeps its place around the middle
  G.doc.ops = G.doc.ops.map((op) => {
    if (op.k === 's') return { ...op, cx: op.cx == null ? null : op.cx + dx, cy: op.cy == null ? null : op.cy + dy, pts: op.pts.map((v, i) => (i % 3 === 0 ? +(v + dx).toFixed(1) : i % 3 === 1 ? +(v + dy).toFixed(1) : v)) };
    if (op.k === 'i') return { ...op, x: Math.round(op.x + dx), y: Math.round(op.y + dy) };
    return op;
  });
  Object.assign(G.doc, { fmt, w, h });
  G.past = []; G.future = [];
  setup(); await rebuild(0); panel(); save();
}
// the light as a dial: the dot is where the light comes from, nearer the middle is higher
function dial() {
  const c = $('#g-dial'); if (!c || !G.doc) return;
  const x = c.getContext('2d'), s = c.width, R = s / 2 - 10, L = G.doc.light, cs = getComputedStyle(document.documentElement);
  const ink = cs.getPropertyValue('--ink').trim() || '#0a0a0a', rule = cs.getPropertyValue('--rule').trim() || '#e6e6e6';
  x.clearRect(0, 0, s, s);
  x.lineWidth = 2; x.strokeStyle = rule;
  for (const k of [1, 2 / 3, 1 / 3]) { x.beginPath(); x.arc(s / 2, s / 2, R * k, 0, Math.PI * 2); x.stroke(); }
  const a = (L.az * Math.PI) / 180, d = R * (1 - L.el / 90), px = s / 2 + Math.cos(a) * d, py = s / 2 - Math.sin(a) * d;
  x.strokeStyle = ink; x.beginPath(); x.moveTo(s / 2, s / 2); x.lineTo(px, py); x.stroke();
  x.fillStyle = ink; x.beginPath(); x.arc(px, py, 9, 0, Math.PI * 2); x.fill();
  const lv = $('#g-lv'); if (lv) lv.textContent = L.az + '° · ' + L.el + '°';
}
function dialEvents() {
  let on = false;
  const set = (e) => {
    const c = $('#g-dial'), r = c.getBoundingClientRect(), R = r.width / 2 - 5;
    const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, L = G.doc.light;
    L.az = Math.round(((Math.atan2(-dy, dx) * 180) / Math.PI + 360) % 360);
    L.el = Math.round(Math.max(3, Math.min(89, 90 * (1 - Math.hypot(dx, dy) / R))));
    dial(); lightLater();
  };
  const p = $('#gpanel');
  p.addEventListener('pointerdown', (e) => { if (e.target.id !== 'g-dial') return; on = true; e.target.setPointerCapture(e.pointerId); set(e); });
  p.addEventListener('pointermove', (e) => { if (on && e.target.id === 'g-dial') set(e); });
  p.addEventListener('pointerup', () => { if (on) { on = false; relight(); save(); } });
}

// ---------- keys, drop, paste ----------
function keyEvents() {
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    const mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
    if (mod && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && k === 'y') { e.preventDefault(); redo(); return; }
    if (mod && k === '0') { e.preventDefault(); G.zoom = 1; fit(); bar(); return; }
    if (mod) return;
    if (e.key === '[' || e.key === ']') { G.brush.r = Math.max(2, Math.min(240, Math.round(G.brush.r * (e.key === '[' ? 0.85 : 1.18)))); keepBrush(); panel(); guides(); }
    // q w e r t: the modes, as in the panel
    const modes = { q: 'raise', w: 'stack', e: 'plate', r: 'press', t: 'erase' };
    if (modes[k]) { G.brush.m = modes[k]; keepBrush(); panel(); }
    if (k === 'v') { G.tool = 'move'; bar(); panel(); guides(); }
    if (k === 'b') { G.tool = 'draw'; G.sel = -1; bar(); panel(); guides(); }
    if ((e.key === 'Backspace' || e.key === 'Delete') && G.tool === 'move' && G.sel >= 0) { e.preventDefault(); $('#g-del') && $('#g-del').click(); }
  });
  const st = $('#gstage');
  st.addEventListener('dragover', (e) => { e.preventDefault(); });
  st.addEventListener('drop', (e) => { e.preventDefault(); const f = [...(e.dataTransfer.files || [])].find((f) => /^image\//.test(f.type)); if (f) addImage(f); });
  document.addEventListener('paste', (e) => {
    const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    const it = [...((e.clipboardData && e.clipboardData.items) || [])].find((i) => /^image\//.test(i.type));
    if (it) { e.preventDefault(); addImage(it.getAsFile()); }
  });
}

// ---------- start ----------
$('#app').innerHTML = '<div class="bar" id="gbar"></div><div class="gstage" id="gstage"><div class="gwrap" id="gwrap"><canvas id="gc"></canvas><img id="gund" class="gund" alt="" hidden><svg id="gov" class="gov" preserveAspectRatio="none"></svg></div></div><div class="panel gpanel" id="gpanel"></div>';
(async () => {
  await load();
  if (!G.doc) return;
  bar(); panel(); stageEvents(); panelEvents(); dialEvents(); keyEvents(); fit();
  if (!G.doc.ops.length) status('nothing yet');
})();
guardLeave({
  sb, id: ID,
  name: () => (G.meta ? G.meta.name || '' : null),
  setName: (n) => { G.meta.name = n; const e = document.getElementById('g-name'); if (e) e.value = n; },
});
window.__gnosys = G;
