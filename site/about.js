/* function-system: the about window of a tool. the name of the tool in its bar (an element with data-about="<tool>") opens it:
   the version the tool has reached (the last release of the site that changed it), the version of the site, and what changed, release by release.
   the releases come from /changelog.json; a note belongs to a tool when it starts with the tool's name before a colon ("GG–L: …", "GG–L and x-n cut: …"). */
(function(){
  var NAME = { fling: 'fling', xnihil: 'x-nihil', xdeck: 'x–屏', xncut: 'x-n cut', jlt: 'JL–t', ggl: 'GG–L', cormac: 'cormac', burroughs: 'burroughs', bestand: 'bestand', axbe: 'ax(be', gnosys: 'gnosys' };
  var WHAT = { fling: 'boards for brainstorms, moodboards and plans', xnihil: 'posts, carousels and print pages', xdeck: 'slides: decks, treatments, presentations', xncut: 'video: cuts, reels, stories, titles', jlt: 'titles from a character generator, keyed on pictures and put through tape', ggl: 'a voice that reads texts, and a small studio around it', cormac: 'writing: articles, books, screenplays, notes', burroughs: 'wheels, dice, cards, i ching, cut-ups', bestand: 'the instagram grid: plan and order posts', axbe: 'the pieces of a website: write, edit, publish' , gnosys: 'relief drawing' };
  var FIRST = 'fs-v119'; // where the written history begins
  var logP = null, siteP = null;
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function log(){ return logP || (logP = fetch('/changelog.json', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : []; }).catch(function(){ return []; })); }
  function site(){ return siteP || (siteP = fetch('/sw.js', { cache: 'no-store' }).then(function(r){ return r.text(); }).then(function(t){ var m = t.match(/fs-v\d+/); return m ? m[0] : ''; }).catch(function(){ return ''; })); }
  // the notes of one release that concern a tool, without the tool's prefix. the prefix can list several tools ("x-nihil, x-n cut, GG–L, JL–t, cormac, burroughs and bestand: …"),
  // a tool can appear under its key or an older name (axbe, desk), and a part can carry a remark in brackets ("axbe (first called desk)")
  var ALIAS = { axbe: ['axbe', 'desk'], xdeck: ['x-deck', 'xdeck'], xnihil: ['xnihil'], xncut: ['xncut'] };
  function notesFor(entry, tool){
    var names = [NAME[tool], tool].concat(ALIAS[tool] || []), out = [];
    (entry.notes || []).forEach(function(n){
      var i = n.indexOf(':'); if (i < 1 || i > 100) return;
      var parts = n.slice(0, i).split(/\s*(?:,|\band\b|&)\s*/).map(function(p){ return p.replace(/\s+\([^)]*\)$/, '').trim(); });
      if (!parts.some(function(p){ return names.indexOf(p) >= 0; })) return;
      out.push(n.slice(i + 1).trim());
    });
    return out;
  }
  function history(tool){ return log().then(function(L){ return (Array.isArray(L) ? L : []).map(function(e){ return { v: e.v, date: e.date, notes: notesFor(e, tool) }; }).filter(function(e){ return e.notes.length; }); }); }
  // the version a tool has reached: the last release of the site that changed it
  function version(tool){ return history(tool).then(function(H){ return H.length ? H[0].v : ''; }); }
  var css = '.fsabout{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;padding:16px}'
    + '.fsabout .box{background:var(--bg,#fff);color:var(--ink,#0a0a0a);border:1px solid var(--rule,#e6e6e6);box-shadow:0 8px 40px rgba(0,0,0,.18);width:min(560px,100%);max-height:86vh;overflow:auto;padding:22px 24px 24px;font:13px/1.45 var(--sans,inherit)}'
    + '.fsabout h2{margin:0 0 2px;font-size:20px;font-weight:500;display:flex;justify-content:space-between;align-items:baseline;gap:12px}'
    + '.fsabout h2 button{background:none;border:0;color:var(--mute,#737373);font:inherit;font-size:13px;cursor:pointer;padding:0}'
    + '.fsabout .what{margin:0 0 14px;color:var(--mute,#737373)}'
    + '.fsabout .ver{margin:0 0 4px;font-size:15px}.fsabout .ver .v{font-family:var(--mono,ui-monospace,monospace);font-size:14px}'
    + '.fsabout .in{margin:0 0 18px;color:var(--mute,#737373)}'
    + '.fsabout h3{font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.16em;color:var(--ink2,var(--mute,#737373));margin:0 0 8px}'
    + '.fsabout .rel{margin:0 0 14px}.fsabout .rel h4{margin:0 0 3px;font-size:13px;font-weight:500}.fsabout .rel h4 span{color:var(--mute,#737373);font-weight:400;margin-left:8px}'
    + '.fsabout ul{margin:0;padding-left:18px}.fsabout li{margin:0 0 3px}'
    + '.fsabout .none{color:var(--mute,#737373)}'
    + '[data-about]{cursor:pointer}[data-about]:hover{text-decoration:underline;text-underline-offset:3px}'
    + '.bar .newf{background:none;border:1px solid var(--rule,#e6e6e6);border-radius:3px;padding:3px 9px;font:inherit;font-size:12px;line-height:1.2;color:var(--ink2,var(--ink,#0a0a0a));cursor:pointer;white-space:nowrap}.bar .newf:hover{border-color:var(--ink,#0a0a0a);color:var(--ink,#0a0a0a)}.bar .newf:disabled{opacity:.5;cursor:default}';
  function style(){ if (document.getElementById('fsabout-css')) return; var s = document.createElement('style'); s.id = 'fsabout-css'; s.textContent = css; document.head.appendChild(s); }
  function close(){ var m = document.querySelector('.fsabout'); if (m) m.remove(); document.removeEventListener('keydown', onKey, true); }
  function onKey(e){ if (e.key === 'Escape') { close(); e.stopPropagation(); } }
  function open(tool){
    if (!NAME[tool]) return; style(); close();
    var m = document.createElement('div'); m.className = 'fsabout'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'about ' + NAME[tool]);
    m.innerHTML = '<div class="box"><h2><span>' + esc(NAME[tool]) + '</span><button type="button" data-x>close</button></h2><p class="ver">…</p></div>';
    m.addEventListener('click', function(e){ if (e.target === m || e.target.closest('[data-x]')) close(); });
    document.body.appendChild(m); document.addEventListener('keydown', onKey, true);
    Promise.all([history(tool), site()]).then(function(r){
      var H = r[0], sv = r[1], box = m.querySelector('.box'); if (!box) return;
      var v = H.length ? H[0].v : '', h = '<p class="ver">version <span class="v">' + (v ? esc(v) : 'before ' + FIRST) + '</span></p>';
      h += '<p class="in">function-system ' + esc(sv || '') + '</p>';
      h += '<h3>what changed</h3>';
      if (!H.length) h += '<p class="none">nothing since ' + FIRST + '</p>';
      else H.forEach(function(e){ h += '<div class="rel"><h4>' + esc(e.v) + (e.date ? '<span>' + esc(e.date) + '</span>' : '') + '</h4><ul>' + e.notes.map(function(n){ return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>'; });
      box.querySelector('.ver').outerHTML = h;
    });
  }
  document.addEventListener('click', function(e){ var t = e.target.closest && e.target.closest('[data-about]'); if (!t) return; e.preventDefault(); open(t.getAttribute('data-about')); });
  document.addEventListener('keydown', function(e){ var t = e.target; if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('data-about') && t.tagName !== 'BUTTON') { e.preventDefault(); open(t.getAttribute('data-about')); } });
  // every tool's version from a log already loaded (the site's about page)
  function versions(L){ var out = {}; Object.keys(NAME).forEach(function(t){ var e = (Array.isArray(L) ? L : []).filter(function(x){ return notesFor(x, t).length; })[0]; out[t] = e ? e.v : ''; }); return out; }
  // new: a fresh file of the tool, made here and opened; the same row the tools page makes
  var MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  var PATH = { fling: '/boards/?id=', xnihil: '/x-nihil/?id=', xdeck: '/x-nihil/?id=', xncut: '/x-nihil/?id=', jlt: '/x-nihil/jlt.html?id=', ggl: '/x-nihil/ggl.html?id=', cormac: '/x-nihil/cormac.html?id=', burroughs: '/x-nihil/burroughs.html?id=', gnosys: '/x-nihil/gnosys.html?id=' };
  function session(){ try { var c = window.FS_CONFIG || {}, k = 'sb-' + (c.url || '').replace(/^https?:\/\//, '').split('.')[0] + '-auth-token', j = JSON.parse(localStorage.getItem(k) || 'null'); return j && j.access_token ? j : null; } catch (e) { return null; } }
  function rest(path, opts){ var c = window.FS_CONFIG || {}, ss = session(); opts = opts || {}; opts.headers = Object.assign({ apikey: c.key, Authorization: 'Bearer ' + (ss ? ss.access_token : c.key), 'Content-Type': 'application/json' }, opts.headers || {}); return fetch(c.url + '/rest/v1/' + path, opts); }
  var making = false;
  function newFile(tool){
    if (tool === 'bestand') { location.href = '/bestand/?new=1'; return; }
    if (tool === 'axbe') { location.href = '/axbe/'; return; }
    if (making || !PATH[tool]) return; making = true;
    var btn = document.querySelector('[data-new="' + tool + '"]'); if (btn) { btn.disabled = true; btn.textContent = 'opening…'; }
    var ss = session(), email = ss && ss.user && ss.user.email ? String(ss.user.email).toLowerCase() : '';
    var now = new Date(), id = 'w-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    var data = { visibleTo: [], name: 'untitled ' + NAME[tool] + ' ' + now.getDate() + ' ' + MON[now.getMonth()], project: '', branch: '', folder: '', owner: '', with: [], notes: '' };
    if (tool === 'xncut') { data.tool = 'xnihil'; data.mode = 'video'; } else if (tool === 'xdeck') { data.tool = 'xnihil'; data.format = 'slides'; } else if (tool !== 'fling') data.tool = tool;
    var who = email ? rest('members?select=person&email=eq.' + encodeURIComponent(email)).then(function(r){ return r.ok ? r.json() : []; }).then(function(m){ if (m && m[0] && m[0].person) data.owner = m[0].person; }).catch(function(){}) : Promise.resolve();
    who.then(function(){ return rest('boards', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify([{ id: id, data: data }]) }); })
      .then(function(r){ if (!r.ok) throw new Error('the database answered ' + r.status); location.href = PATH[tool] + encodeURIComponent(id); })
      .catch(function(e){ making = false; if (btn) { btn.disabled = false; btn.textContent = 'new'; } alert('could not make a new file: ' + (e && e.message || e)); });
  }
  document.addEventListener('click', function(e){ var t = e.target.closest && e.target.closest('[data-new]'); if (!t) return; e.preventDefault(); newFile(t.getAttribute('data-new')); });
  style();
  window.fsAbout = { open: open, close: close, version: version, versions: versions, history: history, names: NAME, first: FIRST, newFile: newFile };
})();
