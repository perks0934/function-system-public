/* GG–L natural voices: piper neural text to speech (rhasspy, MIT), run in the browser with onnxruntime-web (microsoft, MIT)
   and the piper phonemizer built for the web by diffusion studio (espeak-ng, GPL v3). the voices are the models of
   rhasspy/piper-voices on hugging face; each one is downloaded once and kept in the browser (origin private file system).
   message in: {id, text, voice, speed, base?}; out: {id, ok, pcm (Float32Array), sr} or progress {id, progress, loaded, total}. */
'use strict';
var ORT = 'https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/';
var PH_JS = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/dist/piper-DeOu3H9E.js';
var PH_BIN = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
var HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/';
importScripts(ORT + 'ort.wasm.min.js');
ort.env.wasm.wasmPaths = ORT;
ort.env.wasm.numThreads = 1;

var phon = null; // {create, mod, data}
var sessions = new Map(); // voice id -> {session, cfg}
var queue = Promise.resolve();

function voicePath(id) {
  // it_IT-paola-medium -> it/it_IT/paola/medium/it_IT-paola-medium
  var m = id.match(/^(([a-z]{2})_[A-Z]{2})-(.+)-(x_low|low|medium|high)$/);
  if (!m) throw new Error('unknown voice ' + id);
  return HF + m[2] + '/' + m[1] + '/' + m[3] + '/' + m[4] + '/' + id;
}

async function opfsDir() {
  try { var root = await navigator.storage.getDirectory(); return await root.getDirectoryHandle('piper-voices', { create: true }); } catch (e) { return null; }
}
async function readCached(dir, name) {
  if (!dir) return null;
  try { var fh = await dir.getFileHandle(name); var f = await fh.getFile(); if (f.size > 0) return await f.arrayBuffer(); } catch (e) { /* not there */ }
  return null;
}
async function writeCached(dir, name, buf) {
  if (!dir) return;
  try {
    var fh = await dir.getFileHandle(name, { create: true });
    if (fh.createWritable) { var w = await fh.createWritable(); await w.write(buf); await w.close(); return; }
    var h = await fh.createSyncAccessHandle(); h.truncate(0); h.write(new Uint8Array(buf), { at: 0 }); h.flush(); h.close();
  } catch (e) {
    try { var fh2 = await dir.getFileHandle(name, { create: true }); var h2 = await fh2.createSyncAccessHandle(); h2.truncate(0); h2.write(new Uint8Array(buf), { at: 0 }); h2.flush(); h2.close(); } catch (e2) { /* kept in memory only */ }
  }
}
async function download(url, onp) {
  var r = await fetch(url);
  if (!r.ok) throw new Error('the voice could not be downloaded (' + r.status + ')');
  var total = +r.headers.get('content-length') || 0;
  if (!r.body || !r.body.getReader) return await r.arrayBuffer();
  var rd = r.body.getReader(), parts = [], got = 0, last = 0;
  for (;;) {
    var x = await rd.read(); if (x.done) break;
    parts.push(x.value); got += x.value.length;
    if (onp && Date.now() - last > 150) { last = Date.now(); onp(got, total); }
  }
  var out = new Uint8Array(got), o = 0; for (var i = 0; i < parts.length; i++) { out.set(parts[i], o); o += parts[i].length; }
  return out.buffer;
}

async function phonemizer() {
  if (phon) return phon;
  var dir = await opfsDir();
  var wasm = await readCached(dir, 'piper_phonemize.wasm'), data = await readCached(dir, 'piper_phonemize.data');
  if (!wasm) { wasm = await download(PH_BIN + '.wasm'); await writeCached(dir, 'piper_phonemize.wasm', wasm); }
  if (!data) { data = await download(PH_BIN + '.data'); await writeCached(dir, 'piper_phonemize.data', data); }
  var m = await import(PH_JS);
  phon = { create: m.createPiperPhonemize, mod: await WebAssembly.compile(wasm), data: data };
  return phon;
}
// the phonemizer runs its main() once per instance: a fresh instance for every text, from the compiled module
async function phonemeIds(text, espeakVoice) {
  var P = await phonemizer(), out = null, err = '';
  var inst = await P.create({
    print: function (s) { try { var j = JSON.parse(s); if (j && j.phoneme_ids) out = (out || []).concat(j.phoneme_ids); } catch (e) { /* other output */ } },
    printErr: function (s) { err = String(s); },
    getPreloadedPackage: function () { return P.data.slice(0); },
    instantiateWasm: function (imports, cb) { WebAssembly.instantiate(P.mod, imports).then(function (i) { cb(i, P.mod); }); return {}; },
    locateFile: function (u) { return u.endsWith('.data') ? PH_BIN + '.data' : u.endsWith('.wasm') ? PH_BIN + '.wasm' : u; }
  });
  inst.callMain(['-l', espeakVoice, '--input', JSON.stringify([{ text: text }]), '--espeak_data', '/espeak-ng-data']);
  if (!out) throw new Error('the text could not be read' + (err ? ': ' + err : ''));
  return out;
}

async function voice(id, onp) {
  if (sessions.has(id)) return sessions.get(id);
  var dir = await opfsDir(), base = voicePath(id), name = id + '.onnx';
  var cfgBuf = await readCached(dir, id + '.json');
  if (!cfgBuf) { cfgBuf = await download(base + '.onnx.json'); await writeCached(dir, id + '.json', cfgBuf); }
  var cfg = JSON.parse(new TextDecoder().decode(cfgBuf));
  var model = await readCached(dir, name);
  if (!model) { model = await download(base + '.onnx', onp); await writeCached(dir, name, model); }
  var session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'] });
  // keep two voices in memory at most
  if (sessions.size >= 2) { var k = sessions.keys().next().value; try { sessions.get(k).session.release(); } catch (e) { /* gone */ } sessions.delete(k); }
  var v = { session: session, cfg: cfg }; sessions.set(id, v); return v;
}

async function speak(m) {
  var v = await voice(m.voice, function (loaded, total) { postMessage({ id: m.id, progress: true, loaded: loaded, total: total }); });
  var cfg = v.cfg, inf = cfg.inference || {};
  var text = String(m.text || '').trim() || ' ';
  var ids = await phonemeIds(text, (cfg.espeak && cfg.espeak.voice) || 'en-us');
  var len = (inf.length_scale || 1) / Math.max(0.3, Math.min(3, m.speed || 1)) * (m.stretch || 1);
  var feeds = {
    input: new ort.Tensor('int64', BigInt64Array.from(ids.map(function (x) { return BigInt(x); })), [1, ids.length]),
    input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale == null ? 0.667 : inf.noise_scale, len, inf.noise_w == null ? 0.8 : inf.noise_w]), [3])
  };
  if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([BigInt(m.speaker || 0)]), [1]);
  var res = await v.session.run(feeds);
  var pcm = res.output.data;
  return { pcm: new Float32Array(pcm), sr: (cfg.audio && cfg.audio.sample_rate) || 22050 };
}

onmessage = function (e) {
  var m = e.data;
  if (m.cached) { // which voices are already in this browser
    opfsDir().then(async function (dir) { var have = []; if (dir) { for (var i = 0; i < m.cached.length; i++) { try { var fh = await dir.getFileHandle(m.cached[i] + '.onnx'); var f = await fh.getFile(); if (f.size > 1e6) have.push(m.cached[i]); } catch (x) { /* no */ } } } postMessage({ id: m.id, ok: true, have: have }); });
    return;
  }
  queue = queue.then(function () {
    return speak(m).then(function (r) { postMessage({ id: m.id, ok: true, pcm: r.pcm, sr: r.sr }, [r.pcm.buffer]); }, function (err) { postMessage({ id: m.id, ok: false, error: String((err && err.message) || err) }); });
  });
};
