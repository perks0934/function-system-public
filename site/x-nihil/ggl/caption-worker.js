/* x-n cut captions: whisper (openai, mit) run in the browser by transformers.js (hugging face, apache 2) on onnx runtime.
   the model is downloaded once, from hugging face, and kept in the browser (origin private file system); the service
   worker of the site clears the ordinary caches, so the model cannot live there.
   message in: {id, audio (Float32Array at 16 khz), lang ('' for auto), model ('tiny'|'base'|'small')};
   out: {id, progress, ...} while loading, then {id, ok, chunks: [{text, start, end}]} or {id, ok: false, error}. */
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js';

const MODELS = { tiny: 'onnx-community/whisper-tiny', base: 'onnx-community/whisper-base', small: 'onnx-community/whisper-small' };
env.allowLocalModels = false; env.useBrowserCache = false; env.useCustomCache = true;
// files kept in the origin private file system, named by a hash of their address
let DIR = null;
async function dir() { if (DIR) return DIR; try { DIR = await (await navigator.storage.getDirectory()).getDirectoryHandle('captions', { create: true }); } catch (e) { DIR = null; } return DIR; }
const nameOf = (u) => { let h = 5381; for (let i = 0; i < u.length; i++) h = ((h << 5) + h + u.charCodeAt(i)) >>> 0; return h.toString(16) + '-' + u.split('/').pop().replace(/[^\w.-]+/g, '_').slice(0, 60); };
env.customCache = {
  async match(u) {
    const d = await dir(); if (!d) return undefined;
    try { const f = await (await d.getFileHandle(nameOf(String(u)))).getFile(); if (!f.size) return undefined; return new Response(await f.arrayBuffer(), { headers: { 'Content-Type': 'application/octet-stream' } }); } catch (e) { return undefined; }
  },
  async put(u, res) {
    const d = await dir(); if (!d) return;
    try { const ab = await res.clone().arrayBuffer(); const fh = await d.getFileHandle(nameOf(String(u)), { create: true }); const h = await fh.createSyncAccessHandle(); h.truncate(0); h.write(new Uint8Array(ab), { at: 0 }); h.flush(); h.close(); } catch (e) { /* kept in memory only */ }
  }
};
const PIPES = new Map();
async function pipe(model, id) {
  const name = MODELS[model] || MODELS.base; if (PIPES.has(name)) return PIPES.get(name);
  const p = pipeline('automatic-speech-recognition', name, { dtype: 'q8', device: 'wasm', progress_callback: (x) => { if (x && (x.status === 'progress' || x.status === 'download' || x.status === 'done')) postMessage({ id, progress: true, file: x.file || '', loaded: x.loaded || 0, total: x.total || 0, status: x.status }); } });
  PIPES.set(name, p); try { await p; } catch (e) { PIPES.delete(name); throw e; }
  return p;
}
onmessage = async (e) => {
  const m = e.data;
  if (m.cached) { const d = await dir(); const have = []; if (d) for (const k of m.cached) { try { const f = await (await d.getFileHandle(nameOf('https://huggingface.co/' + MODELS[k] + '/resolve/main/onnx/encoder_model_quantized.onnx'))).getFile(); if (f.size > 1e6) have.push(k); } catch (x) { /* no */ } } postMessage({ id: m.id, ok: true, have }); return; }
  try {
    const asr = await pipe(m.model, m.id);
    postMessage({ id: m.id, progress: true, status: 'listening', loaded: 0, total: 0 });
    const opts = { chunk_length_s: 30, stride_length_s: 5, return_timestamps: true, task: 'transcribe' };
    if (m.lang) opts.language = m.lang;
    const out = await asr(m.audio, opts);
    const chunks = (out.chunks || []).map((c) => ({ text: String(c.text || '').trim(), start: c.timestamp ? c.timestamp[0] : 0, end: c.timestamp ? c.timestamp[1] : null })).filter((c) => c.text);
    postMessage({ id: m.id, ok: true, chunks, text: out.text || '' });
  } catch (err) { postMessage({ id: m.id, ok: false, error: String((err && err.message) || err) }); }
};
