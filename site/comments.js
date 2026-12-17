/* comments: notes pinned on things, as in figma, plus talk, one shared channel where every comment also lands.
   a pin belongs to the object under the click (a task row, a docs block, a picture in a preview, or the page itself)
   and keeps its place inside it. avatars are 16 x 16 pixel drawings in black, blue and white. */
(function(){
  var X = window.FSX(), S = X.S, D = X.D, DB = X.DB, W = X.W, app = X.app, esc = X.esc, list = X.list, pname = X.pname, schedule = X.schedule, uid = X.uid, first = X.first, peopleSorted = X.peopleSorted, setView = X.setView;
  var CS = window.CS = { mode:false, open:'', draft:null, editAv:false, avTool:'pen', avColor:1, avMirror:false, talkDraft:'', seenTalk:'' };
  try { CS.seenTalk = localStorage.getItem('fs.talkseen') || ''; } catch (e) {}
  var CM = function(){ return D.comments || {}; };
  function get(id){ var c = CM()[id]; if (!c) return null; var o = { id:id }; for (var k in c) o[k] = c[k]; return o; }
  var me = function(){ return S.me || String(S.email || '').split('@')[0]; };
  var ctxNow = function(){ return S.view + (S.view === 'docs' && window.DS ? ':' + (window.DS.ch || '') : ''); };

  /* ---------- avatars ---------- */
  var PAL = ['', '#0a0a0a', '#1a2bff', '#ffffff'], avCache = {};
  function hash(s){ var h = 2166136261; for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  // a mirrored pattern made from the name, until the person draws one
  function defaultPx(id){
    var h = hash(String(id || 'x')), px = '', bits = [];
    for (var k = 0; k < 40; k++){ h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; bits.push(h & 1); }
    for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++){
      var inside = x >= 3 && x <= 12 && y >= 3 && y <= 12, mx = x < 8 ? x : 15 - x, b = inside ? bits[((y - 3) >> 1) * 5 + ((mx - 3) >> 1)] : 0;
      px += inside ? (b ? '2' : '3') : '3';
    }
    return px;
  }
  function pxOf(person){ var a = (D.avatars || {})[person]; return a && a.px && a.px.length === 256 ? a.px : defaultPx(person); }
  function avUrl(px){
    if (avCache[px]) return avCache[px];
    var c = document.createElement('canvas'); c.width = 16; c.height = 16; var cx = c.getContext('2d');
    for (var i = 0; i < 256; i++){ var v = +px[i]; if (!v) continue; cx.fillStyle = PAL[v]; cx.fillRect(i % 16, (i / 16) | 0, 1, 1); }
    return (avCache[px] = c.toDataURL());
  }
  function av(person, size){ return '<img class="cav" src="' + avUrl(pxOf(person)) + '" width="' + (size || 20) + '" height="' + (size || 20) + '" alt="" title="' + esc(who(person)) + '">'; }
  function who(p){ return pname(p) || p || 'someone'; }
  window.fsAvatar = av;

  /* ---------- reading comments ---------- */
  function all(){ return list('comments'); }
  function roots(){ return all().filter(function(c){ return !c.root && c.target; }); }
  function replies(id){ return all().filter(function(c){ return c.root === id; }).sort(function(a, b){ return String(a.at).localeCompare(String(b.at)); }); }
  function when(iso){
    if (!iso) return ''; var d = new Date(iso), s = (Date.now() - d) / 1000;
    if (s < 60) return 'now'; if (s < 3600) return Math.floor(s / 60) + ' min'; if (s < 86400) return Math.floor(s / 3600) + ' h';
    var M = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec']; return d.getDate() + ' ' + M[d.getMonth()] + (s > 300 * 86400 ? ' ' + d.getFullYear() : '');
  }
  var COLL = ['tasks','recurring','projects','grants','people','boards','links'];
  // what a pin is on, for talk and for you
  function objOf(t){
    if (!t) return null;
    var m = String(t.key).match(/^r-([a-z]+)-(.+)$/);
    if (m && COLL.indexOf(m[1]) >= 0){ var o = D[m[1]] && D[m[1]][m[2]]; return { col:m[1], id:m[2], o:o, name:o ? (o.name || o.title || m[2]) : '' }; }
    var bd = String(t.key).match(/^(xn|fl):(.+)$/);
    if (bd){ var obd = (D.boards || {})[bd[2]]; return { col:'boards', id:bd[2], o:obd, name:obd ? obd.name : '', url:(bd[1] === 'xn' ? '/x-nihil/?id=' : '/boards/?id=') + encodeURIComponent(bd[2]) }; }
    var b = String(t.key).match(/^(bid|dprev):(.+)$/);
    if (b){ var ob = (D.docs_blocks || {})[b[2]]; return { col:'docs_blocks', id:b[2], o:ob, name:ob ? ob.name : '' }; }
    return null;
  }
  function labelOf(t){ var o = objOf(t); if (o) return (o.name || t.label || 'something') + (o.o ? '' : ' (removed)'); return t.label || (t.view + ' page'); }
  function mentionsIn(text){
    var out = []; String(text || '').replace(/@([\w.\-]+)/g, function(_, n){ n = n.toLowerCase(); peopleSorted().forEach(function(p){ if ((p.id === n || first(p.name) === n) && out.indexOf(p.id) < 0) out.push(p.id); }); });
    return out;
  }
  function bodyHtml(t){
    return esc(t).replace(/@([\w.\-]+)/g, function(m0, n){ var hit = peopleSorted().some(function(p){ return p.id === n.toLowerCase() || first(p.name) === n.toLowerCase(); }); return hit ? '<span class="cmen">' + m0 + '</span>' : m0; })
      .replace(/(https?:\/\/[^\s<]+)/g, '<a class="lk" href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g, '<br>');
  }

  /* ---------- anchors ---------- */
  function anchorFrom(el){
    if (!el) return null;
    var prev = el.closest && el.closest('#d-prev');
    if (prev && window.DS && window.DS.block){ var media = prev.querySelector('img,video,iframe,.dtext') || prev; return { key:'dprev:' + window.DS.block, el:media.contains(el) || el === media ? media : prev }; }
    var b = el.closest && el.closest('[data-bid]'); if (b) return { key:'bid:' + b.dataset.bid, el:b };
    var r = el.closest && el.closest('[id^="r-"]'); if (r && /^r-[a-z]+-/.test(r.id)) return { key:r.id, el:r };
    var c = el.closest && el.closest('[data-cmt]'); if (c) return { key:'k:' + c.dataset.cmt, el:c };
    var mn = el.closest && el.closest('main.main'); if (mn) return { key:'view:' + ctxNow(), el:mn, abs:true };
    return null;
  }
  function elFor(t){
    var k = String(t.key);
    if (k.indexOf('dprev:') === 0){ if (!window.DS || window.DS.block !== k.slice(6)) return null; var p = document.getElementById('d-prev'); return p ? (p.querySelector('img,video,iframe,.dtext') || p) : null; }
    if (k.indexOf('bid:') === 0) return window.DS && window.DS.block ? null : document.querySelector('[data-bid="' + k.slice(4).replace(/"/g, '') + '"]');
    if (k.indexOf('k:') === 0) return document.querySelector('[data-cmt="' + k.slice(2).replace(/"/g, '') + '"]');
    if (k.indexOf('view:') === 0) return k.slice(5) === ctxNow() && !(window.DS && window.DS.block) ? app.querySelector('main.main') : null;
    var e = document.getElementById(k); return e && app.contains(e) && !(window.DS && window.DS.block) ? e : null;
  }
  function pointFor(t){
    var e = elFor(t); if (!e) return null; var r = e.getBoundingClientRect(); if (!r.width || !r.height) return null;
    return { x:r.left + t.rx * r.width, y:t.abs ? r.top + t.ry : r.top + t.ry * r.height };
  }

  /* ---------- the layer with pins and threads, outside the page so redraws leave it alone ---------- */
  function layer(){ var l = document.getElementById('cmt-layer'); if (!l){ l = document.createElement('div'); l.id = 'cmt-layer'; document.body.appendChild(l); } return l; }
  var lastHtml = '';
  function draw(){
    var l = layer(), h = '';
    if (S.phase !== 'ready' || !S.isMember || S.view === 'talk'){ if (lastHtml){ l.innerHTML = ''; lastHtml = ''; } placeAll(); return; }
    if (CS.mode) h += '<div id="ccap" title="click to leave a comment"></div><div class="chint">click anywhere to leave a comment · esc to stop</div>';
    var rs = roots().filter(function(c){ return !c.resolved || c.id === CS.open; });
    rs.forEach(function(c, i){ h += '<button type="button" class="cpin' + (CS.open === c.id ? ' on' : '') + '" data-cact="pin" data-id="' + esc(c.id) + '" aria-label="comment by ' + esc(who(c.by)) + '">' + av(c.by, 18) + (replies(c.id).length ? '<span class="cn">' + (replies(c.id).length + 1) + '</span>' : '') + '</button>'; });
    if (CS.draft) h += '<div class="cpin on draft">' + av(me(), 18) + '</div>' + thread(null);
    else if (CS.open && CM()[CS.open]) h += thread(CS.open);
    if (h !== lastHtml){
      var keep = document.activeElement && l.contains(document.activeElement) && document.activeElement.tagName === 'TEXTAREA' ? { id:document.activeElement.id, v:document.activeElement.value, s:document.activeElement.selectionStart } : null;
      l.innerHTML = h; lastHtml = h;
      if (keep){ var n = document.getElementById(keep.id); if (n){ n.value = keep.v; n.focus(); try { n.setSelectionRange(keep.s, keep.s); } catch (e) {} } }
    }
    placeAll();
  }
  function placeAll(){
    var l = document.getElementById('cmt-layer'); if (!l) return;
    [].forEach.call(l.querySelectorAll('.cpin[data-id]'), function(p){ var c = CM()[p.dataset.id], pt = c && pointFor(c.target); if (!pt){ p.hidden = true; return; } p.hidden = false; p.style.left = pt.x + 'px'; p.style.top = pt.y + 'px'; });
    var d = l.querySelector('.cpin.draft'); if (d && CS.draft){ var pd = pointFor(CS.draft); if (pd){ d.style.left = pd.x + 'px'; d.style.top = pd.y + 'px'; } }
    var th = l.querySelector('.cthread');
    if (th){
      var t = CS.draft || (CM()[CS.open] || {}).target, pt = t && pointFor(t);
      if (!pt){ th.hidden = true; return; } th.hidden = false;
      var w = th.offsetWidth, hh = th.offsetHeight, x = pt.x + 22, y = pt.y - 30;
      if (x + w > innerWidth - 10) x = Math.max(10, pt.x - w - 12);
      if (y + hh > innerHeight - 10) y = Math.max(10, innerHeight - hh - 10);
      th.style.left = x + 'px'; th.style.top = Math.max(10, y) + 'px';
    }
    var g = document.querySelector('.top .cmode .cnum'); if (g){ var n = roots().filter(function(c){ return !c.resolved && elFor(c.target); }).length; g.textContent = n ? n : ''; }
  }
  function mentionBar(id){ return '<div class="cmb">' + peopleSorted().filter(function(p){ return p.id !== me(); }).slice(0, 8).map(function(p){ return '<button type="button" class="tb" data-cact="men" data-for="' + id + '" data-n="' + esc(first(p.name)) + '">@' + esc(first(p.name)) + '</button>'; }).join('') + '</div>'; }
  function item(c){
    return '<div class="ci">' + av(c.by, 22) + '<div class="cb"><div class="ch"><span class="nm">' + esc(who(c.by)) + '</span><span class="mute">' + when(c.at) + (c.edited ? ' · edited' : '') + '</span>'
      + (c.by === me() ? '<button type="button" class="tb cx" data-cact="del" data-id="' + esc(c.id) + '" title="delete">delete</button>' : '') + '</div><div class="ct">' + bodyHtml(c.body) + '</div></div></div>';
  }
  function thread(id){
    if (!id) return '<div class="cthread" data-cstop="1"><div class="chd"><span class="mute">new comment on ' + esc(CS.draft.label) + '</span><button type="button" class="tb" data-cact="close">close</button></div>'
      + '<textarea id="c-new" rows="3" placeholder="write a comment; @name to tell someone"></textarea>' + mentionBar('c-new') + '<div class="cft"><button type="button" class="tb p" data-cact="post">post</button><span class="mute">enter posts, shift enter for a new line</span></div></div>';
    var c = CM()[id], rs = replies(id);
    return '<div class="cthread" data-cstop="1"><div class="chd"><span class="mute">on ' + esc(labelOf(c.target)) + '</span><span class="end"><button type="button" class="tb" data-cact="resolve" data-id="' + esc(id) + '">' + (c.resolved ? 'reopen' : 'resolve') + '</button><button type="button" class="tb" data-cact="close">close</button></span></div>'
      + '<div class="cl">' + item(c) + rs.map(item).join('') + '</div>'
      + (c.resolved ? '<p class="mute" style="margin:6px 0 0;font-size:12px">resolved' + (c.resolvedBy ? ' by ' + esc(who(c.resolvedBy)) : '') + '</p>' : '')
      + '<textarea id="c-rep" rows="2" placeholder="reply"></textarea>' + mentionBar('c-rep') + '<div class="cft"><button type="button" class="tb p" data-cact="reply" data-id="' + esc(id) + '">reply</button></div></div>';
  }

  /* ---------- writing ---------- */
  function post(body, target, root){
    body = String(body || '').trim(); if (!body) return null;
    var id = uid('m'), o = { body:body, by:me(), at:new Date().toISOString(), mentions:mentionsIn(body) };
    if (target) o.target = target; if (root) o.root = root;
    DB.set('comments', id, o); return id;
  }
  function patchC(id, f){ var c = CM()[id]; if (!c) return; var o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; for (var g in f) o[g] = f[g]; DB.set('comments', id, o); }
  function delC(id){ var c = CM()[id]; if (!c) return; if (!c.root) replies(id).forEach(function(r){ DB.del('comments', r.id); }); DB.del('comments', id); if (CS.open === id) CS.open = ''; }
  function setMode(on){ CS.mode = on; if (!on) CS.draft = null; document.documentElement.classList.toggle('cmode-on', on); schedule(); }

  document.addEventListener('click', function(ev){
    var t = ev.target;
    if (t.closest && t.closest('[data-act="cmode"]')){ ev.preventDefault(); ev.stopPropagation(); CS.open = ''; setMode(!CS.mode); return; }
    if (t.id === 'ccap'){
      ev.preventDefault(); ev.stopPropagation();
      var cap = t; cap.style.pointerEvents = 'none'; var under = document.elementFromPoint(ev.clientX, ev.clientY); cap.style.pointerEvents = '';
      if (under && under.closest('.top')){ var b = under.closest('button,a'); setMode(false); if (b) b.click(); return; }
      var a = anchorFrom(under); if (!a) return;
      var r = a.el.getBoundingClientRect();
      var tg = { key:a.key, ctx:ctxNow(), view:S.view, rx:Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), ry:a.abs ? ev.clientY - r.top : Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height)) };
      if (a.abs) tg.abs = true;
      var o = objOf(tg); tg.label = o ? o.name : (S.view === 'docs' && window.DS && window.DS.ch && D.docs_channels[window.DS.ch] ? 'docs / ' + D.docs_channels[window.DS.ch].name : S.view + ' page');
      CS.draft = tg; CS.open = ''; draw(); setTimeout(function(){ var n = document.getElementById('c-new'); if (n) n.focus(); }, 20); return;
    }
    var el = t.closest && t.closest('[data-cact]');
    if (!el){ if ((CS.open || CS.draft) && !(t.closest && t.closest('#cmt-layer')) && !CS.mode){ CS.open = ''; draw(); } return; }
    var a2 = el.dataset.cact, id = el.dataset.id;
    if (a2 === 'pin'){ CS.draft = null; CS.open = CS.open === id ? '' : id; }
    else if (a2 === 'close'){ CS.open = ''; CS.draft = null; }
    else if (a2 === 'post'){ var nv = document.getElementById('c-new'); var nid = post(nv && nv.value, CS.draft); if (nid){ CS.draft = null; CS.open = nid; } }
    else if (a2 === 'reply'){ var rv = document.getElementById('c-rep'); post(rv && rv.value, null, id); if (rv) rv.value = ''; if (CM()[id] && CM()[id].resolved) patchC(id, { resolved:false }); }
    else if (a2 === 'resolve'){ var c = CM()[id]; if (c) patchC(id, c.resolved ? { resolved:false } : { resolved:true, resolvedBy:me(), resolvedAt:new Date().toISOString() }); if (c && !c.resolved) CS.open = ''; }
    else if (a2 === 'del'){ delC(id); }
    else if (a2 === 'men'){ var ta = document.getElementById(el.dataset.for); if (ta){ var p0 = ta.selectionStart || ta.value.length, ins = (p0 && !/\s$/.test(ta.value.slice(0, p0)) ? ' ' : '') + '@' + el.dataset.n + ' '; ta.value = ta.value.slice(0, p0) + ins + ta.value.slice(p0); ta.focus(); ta.setSelectionRange(p0 + ins.length, p0 + ins.length); if (ta.id === 'c-talk') CS.talkDraft = ta.value; } return; }
    else if (a2 === 'goto'){ goTo(id); return; }
    else if (a2 === 'talksend'){ var tv = document.getElementById('c-talk'); if (post(tv && tv.value)){ CS.talkDraft = ''; CS.talkScrolled = 0; if (tv) tv.value = ''; } }
    else if (a2 === 'avedit'){ CS.editAv = !CS.editAv; }
    else if (a2 === 'avtool'){ CS.avTool = el.dataset.t; }
    else if (a2 === 'avcol'){ CS.avColor = +el.dataset.c; if (CS.avTool === 'fill' || CS.avTool === 'pen') {} else CS.avTool = 'pen'; }
    else if (a2 === 'avmirror'){ CS.avMirror = !CS.avMirror; }
    else if (a2 === 'avclear'){ avSave('3'.repeat(256)); }
    else if (a2 === 'avinvert'){ avSave(pxOf(me()).replace(/[123]/g, function(v){ return v === '1' ? '3' : v === '3' ? '1' : '2'; })); }
    else if (a2 === 'avreset'){ avSave(defaultPx(me())); }
    else return;
    ev.preventDefault(); schedule(); draw();
  }, true);
  document.addEventListener('keydown', function(ev){
    var t = ev.target;
    if (ev.key === 'Escape' && (CS.mode || CS.open || CS.draft)){ CS.open = ''; setMode(false); draw(); return; }
    if ((t.id === 'c-new' || t.id === 'c-rep' || t.id === 'c-talk') && ev.key === 'Enter' && !ev.shiftKey){ ev.preventDefault(); var b = t.id === 'c-new' ? '[data-cact="post"]' : t.id === 'c-rep' ? '[data-cact="reply"]' : '[data-cact="talksend"]'; var bt = document.querySelector(b); if (bt) bt.click(); return; }
    if ((ev.key === 'c' || ev.key === 'C') && !ev.metaKey && !ev.ctrlKey && !ev.altKey && !/input|textarea|select/i.test(t.tagName) && !t.isContentEditable && S.isMember && S.view !== 'talk'){ CS.open = ''; setMode(!CS.mode); }
  });
  document.addEventListener('input', function(ev){ if (ev.target.id === 'c-talk') CS.talkDraft = ev.target.value; });
  var rafP = 0; function soon(){ if (rafP) return; rafP = requestAnimationFrame(function(){ rafP = 0; placeAll(); }); }
  addEventListener('scroll', soon, true); addEventListener('resize', soon);
  setInterval(function(){ if (document.getElementById('cmt-layer') && (roots().length || CS.draft)) placeAll(); }, 800);

  // from talk or for you to the pin, on its page
  function goTo(id){
    var c = get(id); if (!c) return; var root = c.root ? get(c.root) : c; if (!root || !root.target){ setView('talk'); schedule(); return; }
    var t = root.target, ob = objOf(t); if (ob && ob.url){ location.href = ob.url + '&c=' + encodeURIComponent(root.id); return; }
    S.bell = false; setView(t.view || 'today');
    if (t.view === 'docs' && window.DS){ var ch = String(t.ctx || '').split(':')[1] || ''; window.DS.ch = D.docs_channels[ch] ? ch : ''; var m = String(t.key).match(/^dprev:(.+)$/); window.DS.block = m ? m[1] : ''; if (/^bid:/.test(t.key)) window.DS.ch = ''; }
    CS.open = root.id; CS.draft = null; CS.scroll = root.id; schedule();
  }
  window.fsCommentGo = goTo;

  window.fsCommentsAfterRender = function(){
    if (S.scrollTo && S.scrollTo.indexOf('cmt-') === 0){ var id = S.scrollTo.slice(4); S.scrollTo = ''; goTo(id); return; }
    draw();
    if (CS.scroll){ var c = CM()[CS.scroll]; CS.scroll = ''; var e = c && elFor(c.target); if (e){ if (c.target.abs) scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY + c.target.ry - innerHeight / 2)); else e.scrollIntoView({ block:'center' }); setTimeout(placeAll, 30); } }
  };

  /* ---------- for you ---------- */
  window.fsCommentsForYou = function(){
    var mine = me(), since = S.bellSeen || S.seen || '', out = [], cut = new Date(Date.now() - 14 * 864e5).toISOString();
    all().forEach(function(c){
      if (c.by === mine || String(c.at) < cut) return;
      var root = c.root ? get(c.root) : c; if (!root) return;
      var inThread = root.by === mine || replies(root.id).some(function(r){ return r.by === mine; });
      var o = root.target && objOf(root.target), owns = o && o.o && (o.o.owner === mine || o.o.by === mine);
      var tagged = (c.mentions || []).indexOf(mine) >= 0;
      if (!tagged && !inThread && !owns) return;
      var snip = String(c.body).replace(/\s+/g, ' ').slice(0, 70);
      out.push({ u:tagged ? 2 : 3, nw:String(c.at) > since, at:c.at, t:first(who(c.by)) + (tagged ? ' mentioned you' : c.root ? ' replied' : ' commented') + (root.target ? ' on ' + labelOf(root.target) : ' in talk') + ': ' + snip, v:root.target ? root.target.view : 'talk', id:'cmt-' + root.id });
    });
    return out.sort(function(a, b){ return String(b.at).localeCompare(String(a.at)); }).slice(0, 8);
  };
  window.fsTalkUnread = function(){ var mine = me(); return all().filter(function(c){ return c.by !== mine && String(c.at) > CS.seenTalk; }).length; };

  /* ---------- talk ---------- */
  window.viewTalk = function(){
    var mine = me(), cs = all().sort(function(a, b){ return String(a.at).localeCompare(String(b.at)); }).slice(-300), h = '', day = '';
    CS.seenTalk = new Date().toISOString(); try { localStorage.setItem('fs.talkseen', CS.seenTalk); } catch (e) {}
    h += '<div class="h"><h1>talk</h1><span class="count">every comment lands here too</span><span class="end"><button type="button" class="tb avb" data-cact="avedit">' + av(mine, 18) + ' ' + (CS.editAv ? 'close the avatar' : 'draw your avatar') + '</button></span></div>';
    if (CS.editAv) h += avEditor();
    h += '<div class="talk">';
    if (!cs.length) h += '<p class="mute">nothing yet. write below, or press c on any page to pin a comment on something.</p>';
    cs.forEach(function(c){
      var d = String(c.at).slice(0, 10); if (d !== day){ day = d; h += '<div class="tday">' + X.fmtDay(d) + '</div>'; }
      var root = c.root ? get(c.root) : c, on = root && root.target ? '<button type="button" class="tb ton" data-cact="goto" data-id="' + esc(root.id) + '">' + (c.root ? 'replied on ' : 'pinned on ') + esc(labelOf(root.target)) + (root.resolved ? ' · resolved' : '') + ' ↗</button>' : '';
      h += '<div class="tm' + (c.by === mine ? ' me' : '') + '">' + av(c.by, 28) + '<div class="cb"><div class="ch"><span class="nm">' + esc(who(c.by)) + '</span><span class="mute">' + when(c.at) + '</span>' + (c.by === mine ? '<button type="button" class="tb cx" data-cact="del" data-id="' + esc(c.id) + '">delete</button>' : '') + '</div>' + (on ? '<div>' + on + '</div>' : '') + '<div class="ct">' + bodyHtml(c.body) + '</div></div></div>';
    });
    h += '</div>';
    if (W()) h += '<div class="tcomp"><textarea id="c-talk" rows="2" placeholder="write to everyone; @name to tell someone">' + esc(CS.talkDraft) + '</textarea>' + mentionBar('c-talk') + '<div class="cft"><button type="button" class="tb p" data-cact="talksend">send</button><span class="mute">enter sends, shift enter for a new line</span></div></div>';
    setTimeout(function(){ var t = app.querySelector('.talk'); if (t && !CS.talkScrolled){ CS.talkScrolled = 1; scrollTo(0, document.body.scrollHeight); } }, 0);
    return h;
  };

  /* ---------- avatar editor ---------- */
  function avEditor(){
    var px = pxOf(me()), cells = '';
    for (var i = 0; i < 256; i++) cells += '<span data-i="' + i + '" class="v' + px[i] + '"></span>';
    return '<div class="aved"><div class="avgrid" id="avgrid">' + cells + '</div><div class="avside">'
      + '<div class="fl">colour</div><div class="avpal">' + [1, 2, 3, 0].map(function(c){ return '<button type="button" class="sw v' + c + '" data-cact="avcol" data-c="' + c + '" aria-pressed="' + (CS.avColor === c) + '" title="' + ['clear', 'black', 'blue', 'white'][c] + '"></button>'; }).join('') + '</div>'
      + '<div class="fl">tool</div><div class="chips">' + [['pen', 'pencil'], ['fill', 'fill']].map(function(t){ return '<button type="button" class="chip" data-cact="avtool" data-t="' + t[0] + '" aria-pressed="' + (CS.avTool === t[0]) + '">' + t[1] + '</button>'; }).join('') + '<button type="button" class="chip" data-cact="avmirror" aria-pressed="' + CS.avMirror + '">mirror</button></div>'
      + '<div class="chips"><button type="button" class="chip" data-cact="avinvert">swap black and white</button><button type="button" class="chip" data-cact="avclear">clear</button><button type="button" class="chip" data-cact="avreset">start from the pattern</button></div>'
      + '<div class="avprev">' + av(me(), 16) + av(me(), 32) + av(me(), 64) + '</div><p class="mute" style="font-size:12px;margin:6px 0 0">changes save by themselves.</p></div></div>';
  }
  var avT = 0, avBuf = null;
  function avSave(px){ var a = (D.avatars || {})[me()] || {}; DB.set('avatars', me(), { px:px, at:new Date().toISOString(), by:me(), name:a.name || '' }); }
  function avPaint(i){
    if (!avBuf) avBuf = pxOf(me()).split('');
    var c = String(CS.avColor), set = function(k){ avBuf[k] = c; var s = document.querySelector('#avgrid [data-i="' + k + '"]'); if (s) s.className = 'v' + c; };
    if (CS.avTool === 'fill'){
      var from = avBuf[i]; if (from === c) return; var st = [i];
      while (st.length){ var k = st.pop(); if (avBuf[k] !== from) continue; set(k); var x = k % 16, y = (k / 16) | 0; if (x > 0) st.push(k - 1); if (x < 15) st.push(k + 1); if (y > 0) st.push(k - 16); if (y < 15) st.push(k + 16); }
      if (CS.avMirror) for (var j = 0; j < 256; j++){ var mj = (j - j % 16) + 15 - j % 16; if (j % 16 < 8) { avBuf[mj] = avBuf[j]; var s2 = document.querySelector('#avgrid [data-i="' + mj + '"]'); if (s2) s2.className = 'v' + avBuf[j]; } }
    } else { set(i); if (CS.avMirror) set((i - i % 16) + 15 - i % 16); }
    clearTimeout(avT); avT = setTimeout(function(){ var px = avBuf.join(''); avBuf = null; avSave(px); }, 600);
  }
  var painting = false;
  document.addEventListener('pointerdown', function(ev){ var s = ev.target.closest && ev.target.closest('#avgrid [data-i]'); if (!s) return; ev.preventDefault(); painting = true; avPaint(+s.dataset.i); });
  document.addEventListener('pointermove', function(ev){ if (!painting || CS.avTool === 'fill') return; var s = document.elementFromPoint(ev.clientX, ev.clientY); s = s && s.closest && s.closest('#avgrid [data-i]'); if (s) avPaint(+s.dataset.i); });
  addEventListener('pointerup', function(){ painting = false; });
})();
