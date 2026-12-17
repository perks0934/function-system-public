/* docs: function-system's own are.na. channels hold blocks (images, pdf, word files, links, google docs, texts,
   video, audio, other files); one block can sit in several channels. everything is shared with the whole team.
   files live in storage (bucket docs), small pictures in docs/thumbs. changes save by themselves. */
(function(){
  var X = window.FSX(), S = X.S, D = X.D, DB = X.DB, W = X.W, app = X.app, bname = X.bname, download = X.download, empty = X.empty, esc = X.esc, fmtDay = X.fmtDay, gh = X.gh, list = X.list, pjname = X.pjname, pname = X.pname, projectOpts = X.projectOpts, rel = X.rel, schedule = X.schedule, today = X.today, uid = X.uid;
  function famOpts(cur){ return '<option value="">none</option>' + list('branches').sort(function(a, b){ return (a.order || 99) - (b.order || 99); }).map(function(b){ return '<option value="' + esc(b.id) + '"' + (b.id === cur ? ' selected' : '') + '>' + esc((b.glyph ? b.glyph + ' ' : '') + b.name) + '</option>'; }).join(''); }
  var nn = function(n, w){ return n + ' ' + w + (n === 1 ? '' : 's'); };
  var BUCKET = 'docs', MAX = 50 * 1024 * 1024;
  var DS = window.DS = { ch:'', block:'', q:'', urls:{}, busy:0, newCh:null, adding:'', pick:'', drag:'', pickNew:'' };
  var CH = function(){ return D.docs_channels || {}; }, BL = function(){ return D.docs_blocks || {}; };
  function blocksIn(ch){ return list('docs_blocks').filter(function(b){ return !ch || (b.channels || []).indexOf(ch) >= 0; }).sort(function(a, b){ return String(b.created || b._at || '').localeCompare(String(a.created || a._at || '')); }); }
  function kindOfFile(f){ var t = f.type || '', n = (f.name || '').toLowerCase(); if (t.indexOf('image/') === 0) return 'image'; if (t === 'application/pdf' || /\.pdf$/.test(n)) return 'pdf'; if (/\.docx$/.test(n) || t.indexOf('wordprocessingml') >= 0) return 'doc'; if (t.indexOf('video/') === 0) return 'video'; if (t.indexOf('audio/') === 0) return 'audio'; return 'file'; }
  var GDOC = /^https:\/\/docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([\w-]+)/;

  /* ---------- signed addresses for stored files, cached for an hour ---------- */
  function signed(path){
    var c = DS.urls[path]; if (c && c.t > Date.now()) return Promise.resolve(c.u);
    return S.sb.storage.from(BUCKET).createSignedUrl(path, 3600).then(function(r){ var u = r.data && r.data.signedUrl; if (u) DS.urls[path] = { u:u, t:Date.now() + 3300 * 1000 }; return u; });
  }
  function fillImages(){
    var want = [].slice.call(app.querySelectorAll('img[data-sp]')).filter(function(im){ return !im.src || im.src === location.href; });
    if (!want.length) return;
    var paths = want.map(function(im){ return im.dataset.sp; }).filter(function(p, i, a){ return a.indexOf(p) === i && !(DS.urls[p] && DS.urls[p].t > Date.now()); });
    var apply = function(){ want.forEach(function(im){ var c = DS.urls[im.dataset.sp]; if (c) im.src = c.u; }); };
    if (!paths.length) return apply();
    S.sb.storage.from(BUCKET).createSignedUrls(paths, 3600).then(function(r){ (r.data || []).forEach(function(x){ if (x.signedUrl) DS.urls[x.path] = { u:x.signedUrl, t:Date.now() + 3300 * 1000 }; }); apply(); });
  }
  // the block panel lives outside the page so that saving (which redraws the page) does not reload its preview
  var modalFor = '';
  function syncModal(force){
    var root = document.getElementById('dmodal-root');
    if (S.view !== 'docs' || !DS.block || !BL()[DS.block]){ if (root) root.remove(); modalFor = ''; prevFor = ''; return; }
    if (!root){ root = document.createElement('div'); root.id = 'dmodal-root'; document.body.appendChild(root); }
    if (modalFor !== DS.block){ root.innerHTML = blockPanel(DS.block); modalFor = DS.block; prevFor = ''; openPreview(); return; }
    if (force){ var info = document.getElementById('d-info'); if (info){ var tmp = document.createElement('div'); tmp.innerHTML = blockPanel(DS.block); var ni = tmp.querySelector('#d-info'); var a = document.activeElement; if (ni && !(a && info.contains(a) && /input|textarea/i.test(a.tagName))) info.replaceWith(ni); } }
  }
  var pdfTried = {};
  function backfillPdfs(){
    if (!W()) return;
    var todo = list('docs_blocks').filter(function(b){ return b.type === 'pdf' && b.file && !b.thumb && !pdfTried[b.id]; }).slice(0, 2);
    todo.forEach(function(b){
      pdfTried[b.id] = 1;
      signed(b.file.path).then(function(u){ return u ? fetch(u).then(function(r){ return r.arrayBuffer(); }) : Promise.reject(); }).then(pdfFirst).then(function(r){
        var tp = 'thumbs/' + b.id + '.jpg';
        return S.sb.storage.from(BUCKET).upload(tp, r.thumb, { contentType:'image/jpeg', upsert:true }).then(function(){ patch(b.id, { thumb:tp, excerpt:b.excerpt || r.text, pages:r.pages }); });
      }).catch(function(){});
    });
  }
  window.fsDocsAfterRender = function(){ if (S.view === 'docs'){ fillImages(); backfillPdfs(); } syncModal(true); };

  /* ---------- making blocks ---------- */
  // pdf.js, loaded only when a pdf needs a first-page picture or its first lines
  function pdfjs(){ return window.pdfjsLib ? Promise.resolve(window.pdfjsLib) : new Promise(function(res, rej){ var s = document.createElement('script'); s.src = 'vendor/pdf.min.js'; s.onload = function(){ window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js'; res(window.pdfjsLib); }; s.onerror = rej; document.head.appendChild(s); }); }
  // first page as a jpeg (up to 480 px) and its first lines as text
  function pdfFirst(buf){
    return pdfjs().then(function(lib){ return lib.getDocument({ data:new Uint8Array(buf) }).promise; }).then(function(doc){
      return doc.getPage(1).then(function(pg){
        var v0 = pg.getViewport({ scale:1 }), k = 480 / Math.max(v0.width, v0.height), vp = pg.getViewport({ scale:k * 2 });
        var c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
        var cx = c.getContext('2d'); cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, c.width, c.height);
        return pg.render({ canvasContext:cx, viewport:vp }).promise.then(function(){ return pg.getTextContent(); }).then(function(tc){
          var txt = tc.items.map(function(it){ return it.str + (it.hasEOL ? '\n' : ' '); }).join('').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim().slice(0, 700);
          return new Promise(function(res){ c.toBlob(function(b){ res({ thumb:b, text:txt, pages:doc.numPages }); }, 'image/jpeg', 0.84); });
        });
      });
    });
  }
  function thumbOf(file, kind){
    return new Promise(function(res){
      if (kind === 'pdf') return file.arrayBuffer().then(pdfFirst).then(function(r){ res(r); }).catch(function(){ res(null); });
      if (kind !== 'image' && kind !== 'video') return res(null);
      var url = URL.createObjectURL(file), done = function(src, w, h){ var k = Math.min(1, 480 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); URL.revokeObjectURL(url); c.toBlob(function(b){ res(b); }, 'image/jpeg', 0.82); };
      if (kind === 'image'){ var im = new Image(); im.onload = function(){ done(im, im.naturalWidth, im.naturalHeight); }; im.onerror = function(){ res(null); }; im.src = url; }
      else { var v = document.createElement('video'); v.muted = true; v.preload = 'auto'; v.onloadeddata = function(){ v.currentTime = Math.min(1, (v.duration || 2) / 3); }; v.onseeked = function(){ done(v, v.videoWidth, v.videoHeight); }; v.onerror = function(){ res(null); }; v.src = url; }
    });
  }
  function mammoth(){ return window.mammoth ? Promise.resolve(window.mammoth) : new Promise(function(res, rej){ var s = document.createElement('script'); s.src = 'vendor/mammoth.min.js'; s.onload = function(){ res(window.mammoth); }; s.onerror = rej; document.head.appendChild(s); }); }
  function excerptOf(file, kind){
    if (kind !== 'doc') return Promise.resolve('');
    return file.arrayBuffer().then(function(buf){ return mammoth().then(function(m){ return m.extractRawText({ arrayBuffer:buf }); }); }).then(function(r){ return String(r.value || '').replace(/\s+\n/g, '\n').trim().slice(0, 700); }).catch(function(){ return ''; });
  }
  function addFiles(files){
    files = [].slice.call(files || []); if (!files.length) return;
    var big = files.filter(function(f){ return f.size > MAX; }); if (big.length){ S.notice = big[0].name + ' is over 50 MB and was left out.'; files = files.filter(function(f){ return f.size <= MAX; }); }
    DS.busy += files.length; schedule();
    files.reduce(function(p, f){ return p.then(function(){ return addFile(f); }); }, Promise.resolve()).then(function(){ schedule(); });
  }
  function addFile(f){
    var kind = kindOfFile(f), id = uid('k'), ext = ((f.name || '').match(/\.([a-z0-9]+)$/i) || [0, 'bin'])[1].toLowerCase(), path = 'files/' + id + '.' + ext;
    return S.sb.storage.from(BUCKET).upload(path, f, { contentType:f.type || undefined, upsert:false }).then(function(r){
      if (r.error) throw r.error;
      return Promise.all([thumbOf(f, kind), excerptOf(f, kind)]);
    }).then(function(x){
      var tb = x[0], ex = x[1], pages = 0;
      if (tb && !(tb instanceof Blob)){ ex = tb.text || ''; pages = tb.pages || 0; tb = tb.thumb; }
      var tp = tb ? 'thumbs/' + id + '.jpg' : '';
      return (tb ? S.sb.storage.from(BUCKET).upload(tp, tb, { contentType:'image/jpeg', upsert:true }) : Promise.resolve()).then(function(){
        DB.set('docs_blocks', id, { name:(f.name || kind).replace(/\.[^.]+$/, ''), type:kind, file:{ path:path, mime:f.type || '', size:f.size, name:f.name }, thumb:tp, excerpt:ex, pages:pages || undefined, channels:DS.ch ? [DS.ch] : [], by:S.me, created:new Date().toISOString(), text:'' });
      });
    }).catch(function(e){ S.notice = 'not saved: ' + (e.message || e); }).then(function(){ DS.busy = Math.max(0, DS.busy - 1); schedule(); });
  }
  function addText(t){
    t = String(t || '').trim(); if (!t) return;
    var id = uid('k'), isUrl = /^https?:\/\/\S+$/.test(t), base = { channels:DS.ch ? [DS.ch] : [], by:S.me, created:new Date().toISOString(), text:'' };
    if (!isUrl){ base.type = 'text'; base.name = t.split('\n')[0].slice(0, 60); base.text = t; DB.set('docs_blocks', id, base); return; }
    var g = t.match(GDOC);
    base.type = g ? 'gdoc' : 'link'; base.url = t; base.name = g ? 'google ' + (g[1] === 'document' ? 'doc' : g[1] === 'spreadsheets' ? 'sheet' : 'slides') : t.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60);
    DB.set('docs_blocks', id, base);
    S.sb.functions.invoke('xfind', { body:{ unfurl:t } }).then(function(r){
      var d = r.data; if (!d || d.error) return; var cur = BL()[id]; if (!cur) return;
      var o = {}; for (var k in cur) if (k.charAt(0) !== '_') o[k] = cur[k];
      o.name = d.title || o.name; o.text = o.text || d.description || ''; o.image = d.image || ''; o.site = d.site || ''; DB.set('docs_blocks', id, o);
    });
  }
  function patch(id, f){ var cur = BL()[id]; if (!cur) return; var o = {}; for (var k in cur) if (k.charAt(0) !== '_') o[k] = cur[k]; for (var g in f) o[g] = f[g]; DB.set('docs_blocks', id, o); }
  function removeBlock(id){
    var b = BL()[id]; if (!b) return;
    var paths = [b.file && b.file.path, b.thumb].filter(Boolean);
    DB.del('docs_blocks', id); DS.block = '';
    if (paths.length) S.sb.storage.from(BUCKET).remove(paths);
  }

  /* ---------- views ---------- */
  var ICON = { image:'image', pdf:'pdf', doc:'word', link:'link', gdoc:'google', text:'text', video:'video', audio:'audio', file:'file' };
  // are.na originals can be large: ask its image service for a 400 px version for the grid
  function small(u){
    var m = String(u || '').match(/^https:\/\/d2w9rnfcy7mm78\.cloudfront\.net\/(\d+\/[^?]+)/); if (!m) return u;
    try { return 'https://images.are.na/' + btoa(JSON.stringify({ bucket:'arena_images', key:m[1], edits:{ resize:{ width:400, height:400, fit:'inside', withoutEnlargement:true }, webp:{ quality:75 }, jpeg:{ quality:75 }, rotate:null } })); } catch (e) { return u; }
  }
  function card(b){
    var pic = b.thumb ? '<img data-sp="' + esc(b.thumb) + '" alt="" draggable="false">' : b.image ? '<img src="' + esc(small(b.image)) + '" alt="" loading="lazy" draggable="false" referrerpolicy="no-referrer">' : (b.type === 'image' && b.url) ? '<img src="' + esc(small(b.url)) + '" alt="" loading="lazy" draggable="false" referrerpolicy="no-referrer">' : '';
    var inner = pic || (b.type === 'text' ? '<div class="tx">' + esc(String(b.text || '').slice(0, 420)) + '</div>' : b.excerpt ? '<div class="tx">' + esc(b.excerpt.slice(0, 380)) + '</div>' : '<div class="ty">' + esc(ICON[b.type] || b.type) + '</div>');
    return '<div class="dblk t-' + esc(b.type) + (DS.pick === b.id ? ' picking' : '') + '"' + (W() ? ' draggable="true" data-bid="' + esc(b.id) + '"' : '') + '><button type="button" class="dopen" data-dact="open" data-id="' + esc(b.id) + '">' + '<span class="pic">' + inner + '</span><span class="cap"><span class="nm">' + esc(b.name || '') + '</span><span class="mute">' + esc(ICON[b.type] || b.type) + (b.pages ? ' · ' + nn(b.pages, 'page') : '') + ((b.channels || []).length > 1 ? ' · in ' + b.channels.length + ' channels' : '') + '</span></span></button>' + (W() ? '<button type="button" class="dpk" data-dact="pick" data-id="' + esc(b.id) + '" aria-expanded="' + (DS.pick === b.id) + '" title="add to channel">+ channel</button>' + (DS.pick === b.id ? pickMenu(b) : '') : '') + '</div>';
  }
  function chansSorted(){ return list('docs_channels').sort(function(a, z){ return String(a.name).localeCompare(String(z.name)); }); }
  // small list of channels under a card: tick to add or remove, or start a new one
  function pickMenu(b){
    var on = b.channels || [];
    return '<div class="dpop" data-stop="1">' + chansSorted().map(function(c){ var x = on.indexOf(c.id) >= 0; return '<button type="button" class="dpi" data-dact="tog" data-id="' + esc(b.id) + '" data-ch="' + esc(c.id) + '" aria-pressed="' + x + '"><span class="ck">' + (x ? '\u2713' : '') + '</span>' + esc(c.name) + '</button>'; }).join('')
      + '<div class="dpn"><input id="d-pnew" placeholder="new channel" value="' + esc(DS.pickNew) + '"><button type="button" class="tb p" data-dact="picknew" data-id="' + esc(b.id) + '">add</button></div></div>';
  }
  function addTo(id, ch){ var b = BL()[id]; if (!b || !ch) return; var cs = (b.channels || []).slice(); if (cs.indexOf(ch) < 0){ cs.push(ch); patch(id, { channels:cs }); S.notice = 'added to ' + ((CH()[ch] || {}).name || 'the channel') + '.'; } }
  function toggleIn(id, ch){ var b = BL()[id]; if (!b) return; var cs = (b.channels || []).slice(), i = cs.indexOf(ch); if (i >= 0) cs.splice(i, 1); else cs.push(ch); patch(id, { channels:cs }); }
  function newChannel(name){ var cid = uid('c'); DB.set('docs_channels', cid, { name:name, description:'', project:'', by:S.me, created:today() }); return cid; }
  // while a block is dragged, every channel shows up in a strip at the foot of the window to drop it on
  function showTray(){
    var t = document.getElementById('dtray'); if (t) t.remove();
    var b = BL()[DS.drag]; if (!b) return;
    t = document.createElement('div'); t.id = 'dtray';
    t.innerHTML = '<span class="mute">drop on a channel</span>' + chansSorted().map(function(c){ var x = (b.channels || []).indexOf(c.id) >= 0; return '<span class="dtc' + (x ? ' in' : '') + '" data-dropch="' + esc(c.id) + '">' + esc(c.name) + (x ? ' \u2713' : '') + '</span>'; }).join('') + '<span class="dtc new" data-dropch="+">+ new channel</span>';
    document.body.appendChild(t);
  }
  function hideTray(){ var t = document.getElementById('dtray'); if (t) t.remove(); DS.drag = ''; [].forEach.call(document.querySelectorAll('.dropover'), function(e){ e.classList.remove('dropover'); }); }
  function addBox(){
    return '<div class="dadd" data-drop="1"><textarea id="d-add" rows="2" placeholder="paste a link (web page, google doc), write a text, or drop files here: images, pdf, word, video, audio"></textarea><div class="row" style="border:0;padding:6px 0 0;gap:16px"><button type="button" class="tb p" data-dact="addtext">add</button><label class="tb" style="cursor:pointer">upload files<input type="file" id="d-files" multiple hidden></label>' + (DS.busy ? '<span class="mute">uploading ' + DS.busy + '…</span>' : '') + '</div></div>';
  }
  window.viewDocs = function(){
    var ch = DS.ch && CH()[DS.ch] ? DS.ch : '', q = DS.q.trim().toLowerCase(), h = '';
    if (!ch){
      var chans = list('docs_channels').sort(function(a, b){ return String(b._at || '').localeCompare(String(a._at || '')); });
      var bl = blocksIn('');
      h += '<div class="h"><h1>docs</h1><span class="count">' + chans.length + ' channels · ' + bl.length + ' blocks</span>' + (W() ? '<button type="button" class="tb p end" data-dact="newch">+ new channel</button>' : '') + '</div>';
      if (DS.newCh) h += '<div class="editing"><div class="eh"><span class="t">new channel</span></div><div class="form"><div class="f wide"><label for="d-chn">name</label><input id="d-chn" value="' + esc(DS.newCh.name) + '"></div><div class="f wide"><label for="d-chd">what it collects</label><textarea id="d-chd" rows="2">' + esc(DS.newCh.description) + '</textarea></div><div class="f"><label for="d-chp">project</label><select id="d-chp">' + projectOpts(DS.newCh.project) + '</select></div><div class="f"><label for="d-chf">family</label><select id="d-chf">' + famOpts(DS.newCh.family) + '</select></div></div><div class="acts"><button type="button" class="tb p" data-dact="savech">save</button><button type="button" class="tb" data-dact="cancelch">cancel</button></div></div>';
      h += '<div class="dsearch"><input id="d-q" type="search" value="' + esc(DS.q) + '" placeholder="search channels and blocks"></div>';
      var cs = chans.filter(function(c){ return !q || (c.name + ' ' + (c.description || '')).toLowerCase().indexOf(q) >= 0; });
      h += gh('channels', cs.length) + (cs.length ? cs.map(function(c){ var n = blocksIn(c.id).length; return '<div class="item" data-dropch="' + esc(c.id) + '"><div class="row brow"><span class="n"><button type="button" class="lk" style="background:none;border:0;padding:0;font:inherit;cursor:pointer" data-dact="ch" data-id="' + esc(c.id) + '">' + esc(c.name) + '</button>' + (c.description ? '<span class="lnote">' + esc(c.description) + '</span>' : '') + '</span><span class="c-o mute">' + (c.project && D.projects[c.project] ? esc(pjname(c.project)) : '') + '</span><span class="c-d mute">' + n + ' block' + (n === 1 ? '' : 's') + '</span></div></div>'; }).join('') : empty('no channels yet.'));
      var rb = bl.filter(function(b){ return !q || [b.name, b.text, b.excerpt, b.url, b.site].join(' ').toLowerCase().indexOf(q) >= 0; }).slice(0, q ? 120 : 24);
      h += gh(q ? 'blocks found' : 'latest blocks', rb.length) + addBox() + '<div class="dgrid">' + rb.map(card).join('') + '</div>';
    } else {
      var c = CH()[ch], bs = blocksIn(ch).filter(function(b){ return !q || [b.name, b.text, b.excerpt, b.url].join(' ').toLowerCase().indexOf(q) >= 0; });
      h += '<div class="h"><h1><button type="button" class="tb" style="font:inherit;padding:0" data-dact="ch" data-id="">docs</button> <span class="mute">/</span> <input id="d-cname" class="dtitle" value="' + esc(c.name) + '"' + (W() ? '' : ' readonly') + '></h1><span class="count">' + nn(bs.length, 'block') + (c.project && D.projects[c.project] ? ' · ' + esc(pjname(c.project)) : '') + '</span>'
        + (W() ? '<select id="d-cfam" class="fsel" aria-label="family" style="margin-left:14px">' + famOpts(c.family) + '</select>' : '') + '<span class="end"><input id="d-q" type="search" class="dq" value="' + esc(DS.q) + '" placeholder="search in this channel"></span></div>'
        + '<textarea id="d-cdesc" class="ddesc" rows="1" placeholder="what this channel collects"' + (W() ? '' : ' readonly') + '>' + esc(c.description || '') + '</textarea>'
        + (W() ? addBox() : '') + '<div class="dgrid">' + bs.map(card).join('') + '</div>' + (bs.length ? '' : empty('nothing in this channel yet.'))
        + (W() ? '<div class="row" style="border:0"><button type="button" class="tb" data-dact="delch">delete this channel</button><span class="mute">blocks stay in docs and in their other channels</span></div>' : '');
    }
    return h;
  };
  function blockPanel(id){
    var b = list('docs_blocks').filter(function(x){ return x.id === id; })[0]; if (!b) return '';
    var chans = list('docs_channels').sort(function(a, z){ return String(a.name).localeCompare(String(z.name)); });
    return '<div class="dmodal" data-dact="close"><div class="dbox" data-stop="1"><div class="dprev" id="d-prev"><span class="mute">loading…</span></div><div class="dinfo" id="d-info">'
      + '<div class="row" style="border:0;justify-content:space-between"><span class="mute">' + esc(ICON[b.type] || b.type) + '</span><button type="button" class="tb" data-dact="close">close</button></div>'
      + '<input id="d-bname" class="dtitle" value="' + esc(b.name || '') + '">'
      + '<textarea id="d-btext" rows="' + (b.type === 'text' ? 10 : 4) + '" placeholder="' + (b.type === 'text' ? 'text' : 'description, notes') + '">' + esc(b.text || '') + '</textarea>'
      + (b.url ? '<p><a class="lk" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.site || b.url.replace(/^https?:\/\//, '').slice(0, 60)) + ' ↗</a></p>' : '')
      + '<div class="fl" style="margin-top:10px">channels</div><div class="chips">' + chans.map(function(c){ var on = (b.channels || []).indexOf(c.id) >= 0; return '<button type="button" class="chip" data-dact="conn" data-ch="' + esc(c.id) + '" aria-pressed="' + on + '">' + esc(c.name) + '</button>'; }).join('') + '</div>'
      + '<p class="mute" style="font-size:12px;margin-top:10px">' + (b.by ? 'added by ' + esc(pname(b.by) || b.by) + ' · ' : '') + (b.created ? fmtDay(String(b.created).slice(0, 10)) : '') + (b.file ? ' · ' + esc(b.file.name || '') + ' · ' + Math.max(1, Math.round((b.file.size || 0) / 1024)) + ' KB' : '') + (b.src === 'arena' ? ' · from are.na' : '') + '</p>'
      + '<div class="row" style="border:0;gap:16px;flex-wrap:wrap">' + (b.file ? '<button type="button" class="tb p" data-dact="dl">download</button>' : '') + (b.cormac ? '<a class="tb" href="/x-nihil/cormac.html?id=' + encodeURIComponent(b.cormac) + '">open in cormac</a>' : '') + (b.type === 'image' ? '<a class="tb" href="/x-nihil/" title="in x-nihil: gifs, clipart & ascii, docs tab">use in x-nihil</a>' : '') + (DS.ch ? '<button type="button" class="tb" data-dact="unconn">remove from this channel</button>' : '') + '<button type="button" class="tb" data-dact="delb">delete everywhere</button></div>'
      + '</div></div></div>';
  }
  var prevFor = '';
  function openPreview(){
    var el = document.getElementById('d-prev'); if (!el || prevFor === DS.block) return;
    var b = BL()[DS.block]; if (!b) return; prevFor = DS.block;
    var show = function(html){ var e2 = document.getElementById('d-prev'); if (e2) e2.innerHTML = html; };
    if (b.type === 'text') return show('<div class="dtext">' + esc(b.text || '').replace(/\n/g, '<br>') + '</div>');
    if (b.type === 'gdoc'){ var g = String(b.url).match(GDOC); return show(g ? '<iframe src="https://docs.google.com/' + g[1] + '/d/' + g[2] + '/preview" title="google document"></iframe><p class="mute" style="font-size:12px">if it stays empty, the document is not shared with a link.</p>' : ''); }
    if (b.type === 'link') return show((b.image ? '<img src="' + esc(b.image) + '" alt="" referrerpolicy="no-referrer">' : '') + '<p><a class="lk" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.name) + ' ↗</a></p>');
    if (!b.file){ if (b.url && b.type === 'image') return show('<img src="' + esc(b.url) + '" alt="" referrerpolicy="no-referrer">'); if (b.url) return show('<p><a class="lk" href="' + esc(b.url) + '" target="_blank" rel="noopener">open ↗</a></p>'); return show(''); }
    signed(b.file.path).then(function(u){
      if (!u) return show('<span class="mute">the file is not available</span>');
      if (b.type === 'image') return show('<img src="' + u + '" alt="">');
      if (b.type === 'pdf') return show('<iframe src="' + u + '#view=FitH" title="pdf"></iframe>');
      if (b.type === 'video') return show('<video src="' + u + '" controls playsinline></video>');
      if (b.type === 'audio') return show('<audio src="' + u + '" controls></audio>');
      if (b.type === 'doc') return fetch(u).then(function(r){ return r.arrayBuffer(); }).then(function(buf){ return mammoth().then(function(m){ return m.convertToHtml({ arrayBuffer:buf }); }); }).then(function(r){ show('<div class="dtext docx">' + r.value + '</div>'); }).catch(function(){ show('<span class="mute">this word file cannot be shown here: download it</span>'); });
      show('<p><a class="lk" href="' + u + '" target="_blank" rel="noopener">open the file ↗</a></p>');
    });
  }

  /* ---------- events ---------- */
  var saveT = {};
  function later(key, fn){ clearTimeout(saveT[key]); saveT[key] = setTimeout(fn, 700); }
  document.addEventListener('click', function(ev){
    if (S.view !== 'docs') return;
    var el = ev.target.closest('[data-dact]');
    if (DS.pick && !ev.target.closest('.dpop') && !(el && el.dataset.dact === 'pick')){ DS.pick = ''; if (!el){ schedule(); return; } }
    if (!el) return;
    if (el.dataset.dact === 'close' && ev.target.closest('[data-stop]') && !ev.target.closest('[data-dact="close"].tb')) return;
    var a = el.dataset.dact, id = el.dataset.id;
    if (a === 'open'){ DS.block = id; }
    else if (a === 'close'){ DS.block = ''; }
    else if (a === 'ch'){ DS.ch = id || ''; DS.q = ''; DS.block = ''; window.scrollTo(0, 0); }
    else if (a === 'newch'){ DS.newCh = { name:'', description:'', project:'', family:'' }; }
    else if (a === 'cancelch'){ DS.newCh = null; }
    else if (a === 'savech'){ var n = String(DS.newCh.name || '').trim(); if (!n){ S.notice = 'a name is needed.'; schedule(); return; } var cid = uid('c'); DB.set('docs_channels', cid, { name:n, description:DS.newCh.description || '', project:DS.newCh.project || '', family:DS.newCh.family || '', by:S.me, created:today() }); DS.newCh = null; DS.ch = cid; }
    else if (a === 'delch'){ if (!confirm('delete this channel? its blocks stay in docs.')) return; var c0 = DS.ch; list('docs_blocks').forEach(function(b){ if ((b.channels || []).indexOf(c0) >= 0) patch(b.id, { channels:b.channels.filter(function(x){ return x !== c0; }) }); }); DB.del('docs_channels', c0); DS.ch = ''; }
    else if (a === 'addtext'){ var ta = document.getElementById('d-add'); if (ta){ addText(ta.value); ta.value = ''; } }
    else if (a === 'pick'){ DS.pick = DS.pick === id ? '' : id; DS.pickNew = ''; }
    else if (a === 'tog'){ toggleIn(id, el.dataset.ch); }
    else if (a === 'picknew'){ var pn = String((document.getElementById('d-pnew') || {}).value || '').trim(); if (!pn) return; addTo(id, newChannel(pn)); DS.pickNew = ''; }
    else if (a === 'conn'){ var b = BL()[DS.block]; if (!b) return; var cs = (b.channels || []).slice(), i = cs.indexOf(el.dataset.ch); if (i >= 0) cs.splice(i, 1); else cs.push(el.dataset.ch); patch(DS.block, { channels:cs }); }
    else if (a === 'unconn'){ var b2 = BL()[DS.block]; if (b2) patch(DS.block, { channels:(b2.channels || []).filter(function(x){ return x !== DS.ch; }) }); DS.block = ''; }
    else if (a === 'delb'){ if (confirm('delete this block from docs and from every channel?')) removeBlock(DS.block); }
    else if (a === 'dl'){ var b3 = BL()[DS.block]; if (b3 && b3.file) S.sb.storage.from(BUCKET).createSignedUrl(b3.file.path, 600, { download:b3.file.name || true }).then(function(r){ if (r.data) location.href = r.data.signedUrl; }); return; }
    schedule();
  });
  document.addEventListener('input', function(ev){
    if (S.view !== 'docs') return; var t = ev.target;
    if (t.id === 'd-q'){ DS.q = t.value; later('q', schedule); }
    else if (t.id === 'd-pnew') DS.pickNew = t.value;
    else if (t.id === 'd-chn' && DS.newCh) DS.newCh.name = t.value;
    else if (t.id === 'd-chd' && DS.newCh) DS.newCh.description = t.value;
    else if (t.id === 'd-cname' || t.id === 'd-cdesc'){ var c = CH()[DS.ch]; if (!c) return; later('c', function(){ var o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; o.name = document.getElementById('d-cname').value.trim() || o.name; o.description = document.getElementById('d-cdesc').value; DB.set('docs_channels', DS.ch, o); }); }
    else if (t.id === 'd-bname' || t.id === 'd-btext'){ var id = DS.block; later('b', function(){ var f = {}; var nm = document.getElementById('d-bname'), tx = document.getElementById('d-btext'); if (nm) f.name = nm.value; if (tx) f.text = tx.value; patch(id, f); }); }
  });
  document.addEventListener('change', function(ev){
    if (S.view !== 'docs') return; var t = ev.target;
    if (t.id === 'd-files'){ addFiles(t.files); t.value = ''; }
    else if (t.id === 'd-chp' && DS.newCh) DS.newCh.project = t.value;
    else if (t.id === 'd-chf' && DS.newCh) DS.newCh.family = t.value;
    else if (t.id === 'd-cfam'){ var cc = CH()[DS.ch]; if (cc){ var o3 = {}; for (var k4 in cc) if (k4.charAt(0) !== '_') o3[k4] = cc[k4]; o3.family = t.value; DB.set('docs_channels', DS.ch, o3); } }
  });
  document.addEventListener('keydown', function(ev){ if (S.view === 'docs' && ev.target.id === 'd-pnew' && ev.key === 'Enter'){ ev.preventDefault(); var bt = document.querySelector('[data-dact="picknew"]'); if (bt) bt.click(); return; } if (S.view === 'docs' && ev.key === 'Escape' && DS.pick){ DS.pick = ''; schedule(); return; } if (S.view === 'docs' && ev.target.id === 'd-add' && ev.key === 'Enter' && (ev.metaKey || ev.ctrlKey)){ ev.preventDefault(); addText(ev.target.value); ev.target.value = ''; } if (S.view === 'docs' && ev.key === 'Escape' && DS.block){ DS.block = ''; schedule(); } });
  document.addEventListener('dragstart', function(ev){
    if (S.view !== 'docs') return; var c = ev.target.closest && ev.target.closest('[data-bid]'); if (!c) return;
    DS.drag = c.dataset.bid; DS.pick = '';
    try { ev.dataTransfer.setData('application/x-fs-block', DS.drag); ev.dataTransfer.effectAllowed = 'copy'; } catch (e) {}
    c.classList.add('dragging'); setTimeout(showTray, 0);
  });
  document.addEventListener('dragend', function(ev){ var c = ev.target.closest && ev.target.closest('[data-bid]'); if (c) c.classList.remove('dragging'); hideTray(); });
  document.addEventListener('dragover', function(ev){
    if (!DS.drag) return; var t = ev.target.closest && ev.target.closest('[data-dropch]');
    [].forEach.call(document.querySelectorAll('.dropover'), function(e){ if (e !== t) e.classList.remove('dropover'); });
    if (t){ ev.preventDefault(); ev.dataTransfer.dropEffect = 'copy'; t.classList.add('dropover'); }
  });
  document.addEventListener('drop', function(ev){
    if (!DS.drag) return; var t = ev.target.closest && ev.target.closest('[data-dropch]'); var id = DS.drag;
    ev.preventDefault(); ev.stopPropagation(); hideTray();
    if (!t) return;
    var ch = t.dataset.dropch;
    if (ch === '+'){ DS.pick = id; DS.pickNew = ''; schedule(); setTimeout(function(){ var i = document.getElementById('d-pnew'); if (i) i.focus(); }, 60); return; }
    addTo(id, ch); schedule();
  }, true);
  app.addEventListener('dragover', function(ev){ if (S.view === 'docs' && W() && !DS.drag) ev.preventDefault(); });
  app.addEventListener('drop', function(ev){ if (S.view !== 'docs' || !W() || DS.drag) return; ev.preventDefault(); if (ev.dataTransfer.files && ev.dataTransfer.files.length) addFiles(ev.dataTransfer.files); else { var u = ev.dataTransfer.getData('text/uri-list') || ev.dataTransfer.getData('text/plain'); if (u) addText(u); } });
  document.addEventListener('paste', function(ev){
    if (S.view !== 'docs' || !W()) return; var t = ev.target; if (t && /input|textarea/i.test(t.tagName)) return;
    var cd = ev.clipboardData; if (!cd) return; var fs = [].slice.call(cd.files || []);
    if (fs.length){ ev.preventDefault(); addFiles(fs); return; }
    var txt = cd.getData('text/plain'); if (txt){ ev.preventDefault(); addText(txt); }
  });
})();
