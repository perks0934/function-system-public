/* function-system
   data lives in supabase (one table per collection, each row {id, data}); access is by
   magic link and only for addresses on the members list. everything renders from S/D. */
(function(){
'use strict';

var CFG = window.FS_CONFIG || {};
var app = document.getElementById('app');
var LS = {
  get: function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set: function(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
};

/* ---------- vocabulary ---------- */
var VIEWS = ['today','week','calendar','projects','tasks','grants','intake','docs','links','tools','people','talk','changes'];
// the menu: one entry per idea; work and docs hold several views, picked from their own small list
var GROUPS = [['work', ['today','week','calendar','projects','tasks','grants','intake']], ['docs', ['docs','links']], ['tools', ['tools']], ['people', ['people','talk']]];
function groupOf(v){ for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][1].indexOf(v) >= 0) return GROUPS[i]; return null; }
var COLS = ['branches','people','projects','tasks','grants','recurring','events','polls','inbox','links','boards','docs_channels','docs_blocks','comments','avatars','personal','blocks','goals','xn_feeds'];
var LKIND = [['site','sites'],['account','accounts'],['folder','folders'],['document','documents'],['tool','backends and tools']];
var STATUS = [['week','this week'],['doing','in progress'],['blocked','blocked'],['next','next'],['done','done']];
var STATUS_L = {week:'this week', doing:'in progress', blocked:'blocked', next:'next', done:'done'};
var PRIO = ['high','medium','low'];
var PR = {high:0, medium:1, low:2};
var STAGES = ['upstream','production','edit','release','circulation','parked','done'];
var FORMATS = ['video','film','music','print','web','document','event'];
var GSTATUS = ['open','evaluating','preparing','submitted','won','lost','parked','dropped'];
var GLIVE = {open:1, evaluating:1, preparing:1, submitted:1};
var GKIND = ['grant','fund','residency','lab','fellowship','festival','commission','eu call','source'];
var PSTATUS = ['core','guest','external','prospect'];
var TRACKS = (window.FS_CONFIG && FS_CONFIG.tracks && FS_CONFIG.tracks.length) ? FS_CONFIG.tracks : ['main'];
var EKIND = [['travel','travel'],['event','event'],['delivery','delivery'],['release','release'],['deadline','deadline']];
var CADENCE = [['weekly','every week'],['biweekly','every other week'],['monthly','every month']];
var WD = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
var LEAD = [[0,'on the day itself'],[1,'the day before'],[2,'2 days before'],[3,'3 days before'],[7,'a week before']];
var COLORS = [['#0a0a0a','black'],['#1a2bff','blue'],['#6a26e0','purple'],['#c75100','orange'],['#0e7a63','green'],['#8a6a1e','ochre'],['#737373','grey'],['#b0004a','red'],['#3d6b8f','slate']];
var TYPE_L = {deadline:'deadline', grant:'grant', release:'release', delivery:'delivery', travel:'travel', event:'event', project:'project'};
var MON = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
var DOW = ['sun','mon','tue','wed','thu','fri','sat'];

var hash = (location.hash || '').replace('#',''); if (hash === 'fling') hash = 'tools';
var S = {
  sb:null, session:null, email:'', phase:'boot', loginSent:false, loginBusy:false, loginErr:'', loginEmail:LS.get('fs.lastEmail') || '', loginMode:LS.get('fs.loginMode') || '', pwMsg:'',
  data:{}, got:{}, members:{}, me:'', isAdmin:false, isMember:false,
  view: (VIEWS.indexOf(hash) >= 0 || hash === 'settings' || hash === 'about') ? hash : (VIEWS.indexOf(LS.get('fs.view')) >= 0 ? LS.get('fs.view') : LS.get('fs.view') === 'fling' ? 'tools' : 'today'),
  open:{}, edit:null, del:null, quick:'', notice:'', menu:false, scrollTo:'',
  f:{person:null, branch:'', fam:LS.get('fs.fam') || '', group:'status', done:false, pshow:'active', gshow:'live', cmode:'timeline', weeks:8},
  intake:'', access:{}, activity:[], seen:LS.get('fs.seen') || '', prefs:{}, bellSeen:LS.get('fs.bell') || '', bell:false, prevSeen:'', toast:''
};
COLS.forEach(function(c){ S.data[c] = {}; });
var D = S.data;
// shared with docs.js, which runs in its own scope
window.FSX = function(){ return {S:S, D:D, DB:DB, W:W, app:app, bname:bname, download:download, empty:empty, esc:esc, fmtDay:fmtDay, gh:gh, list:list, pjname:pjname, pname:pname, projectOpts:projectOpts, rel:rel, schedule:schedule, today:today, uid:uid, first:first, peopleSorted:peopleSorted, setView:setView, tasksModel:tasksModel, parseQuick:parseQuick, savePref:savePref, addDays:addDays, dow:dow, effPerson:effPerson, personFilter:personFilter, pathHtml:pathHtml, tb:tb, A:A, fmtDate:fmtDate, setTaskStatus:setTaskStatus}; };

/* ---------- helpers ---------- */
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function pad(n){ return (n < 10 ? '0' : '') + n; }
function today(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()); }
function addDays(s, n){ var p = s.split('-'); var d = new Date(Date.UTC(+p[0], +p[1]-1, +p[2] + n)); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth()+1) + '-' + pad(d.getUTCDate()); }
function dayDiff(s, base){ var a = s.split('-'), b = (base || today()).split('-'); return Math.round((Date.UTC(+a[0],+a[1]-1,+a[2]) - Date.UTC(+b[0],+b[1]-1,+b[2])) / 864e5); }
function dow(s){ var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1]-1, +p[2])).getUTCDay(); }
function monday(s){ return addDays(s, -((dow(s) + 6) % 7)); }
function fmtDate(s){ if (!s) return ''; var p = s.split('-'); return (+p[2]) + ' ' + MON[+p[1]-1] + (+p[0] !== new Date().getFullYear() ? ' ' + p[0] : ''); }
function fmtDay(s){ return s ? DOW[dow(s)] + ' ' + fmtDate(s) : ''; }
function fmtRange(a, b){ if (!b || b === a) return fmtDay(a); var x = a.split('-'), y = b.split('-'); return (+x[2]) + (x[1] !== y[1] ? ' ' + MON[+x[1]-1] : '') + '\u2013' + (+y[2]) + ' ' + MON[+y[1]-1]; }
function rel(s){ var n = dayDiff(s); return n === 0 ? 'today' : n === 1 ? 'tomorrow' : n > 0 ? n + ' days' : (-n) + ' days late'; }
function safeUrl(u){ u = String(u || '').trim(); return /^https?:\/\//i.test(u) ? u : ''; }
function uid(p){ return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function shorten(s, n){ s = String(s || ''); n = n || 46; return s.length > n ? s.slice(0, n - 1).trim() + '\u2026' : s; }
function list(col){ var m = D[col] || {}; return Object.keys(m).map(function(id){ var o = {id:id}, d = m[id]; for (var k in d) o[k] = d[k]; return o; }); }
function branchesSorted(){ return list('branches').sort(function(a,b){ return (a.order||99) - (b.order||99) || String(a.name).localeCompare(b.name); }); }
function peopleSorted(){ return list('people').sort(function(a,b){ return (a.order||99) - (b.order||99) || String(a.name).localeCompare(b.name); }); }
function first(name){ return String(name || '').split(' ')[0].toLowerCase(); }
function pname(id){ return D.people[id] ? first(D.people[id].name) : ''; }
function pcolor(id){ var c = D.people[id] && D.people[id].color; if (!c) return 'var(--grey)'; c = c.toLowerCase(); return c === '#0a0a0a' ? 'var(--ink)' : c === '#1a2bff' ? 'var(--pblue)' : c; }
function dot(id){ return '<span class="dot" aria-hidden="true" style="background:' + esc(pcolor(id)) + '"></span>'; }
function who(ids){ ids = (ids || []).filter(function(x){ return D.people[x]; }); if (!ids.length) return '<span class="mute">nobody</span>'; return ids.map(function(x){ return '<span class="who">' + dot(x) + esc(pname(x)) + '</span>'; }).join(''); }
function bname(id){ return D.branches[id] ? D.branches[id].name : ''; }
/* families (the branches table) hold projects; a project can sit inside another (an artist, a series) and be shared
   with other families or groups through `also`. a task belongs to the families of its project. */
function projHome(p){ var q = p, n = 0; while (q && q.parent && D.projects[q.parent] && n++ < 6) q = D.projects[q.parent]; return q && D.branches[q.branch] ? q.branch : ''; }
function famsOfProject(id, seen){
  var p = D.projects[id]; if (!p) return []; seen = seen || {}; if (seen[id]) return []; seen[id] = 1;
  var out = [], add = function(f){ if (f && out.indexOf(f) < 0) out.push(f); };
  add(projHome(p)); if (p.parent) famsOfProject(p.parent, seen).forEach(add);
  (p.also || []).forEach(function(x){ if (D.branches[x]) add(x); else famsOfProject(x, seen).forEach(add); });
  return out;
}
function projPath(id){ var p = D.projects[id]; if (!p) return []; var path = [p], n = 0; while (p.parent && D.projects[p.parent] && n++ < 6){ p = D.projects[p.parent]; path.unshift(p); } return path; }
function famLabel(id){ var b = D.branches[id]; return b ? (b.glyph ? b.glyph + ' ' : '') + b.name : ''; }
// where a task or a project sits: glyph, family, group, project (the full path in the tooltip)
function pathHtml(projectId, branchId){
  var path = projPath(projectId), fam = path.length ? projHome(path[path.length - 1]) : (D.branches[branchId] ? branchId : '');
  var b = D.branches[fam], parts = (b ? [b.name] : []).concat(path.map(function(x){ return x.name; }));
  if (!parts.length) return '';
  var shown = path.length ? path.map(function(x){ return x.name; }).slice(-2).join(' / ') : b.name;
  return '<span class="ppath" title="' + esc(parts.join(' / ')) + '">' + (b && b.glyph ? '<span class="pg">' + esc(b.glyph) + '</span>' : '') + '<span class="pt">' + esc(shown) + '</span></span>';
}
function isGroup(p){ return p.kind === 'group' || list('projects').some(function(x){ return x.parent === p.id; }); }
function pjname(id){ return D.projects[id] ? D.projects[id].name : ''; }
function byTask(a,b){ return String(a.due || '9999').localeCompare(String(b.due || '9999')) || ((PR[a.priority] == null ? 1 : PR[a.priority]) - (PR[b.priority] == null ? 1 : PR[b.priority])) || String(a.name).localeCompare(String(b.name)); }
function W(){ return S.isMember; }
function effPerson(){ return S.f.person === null ? (D.people[S.me] ? S.me : '') : S.f.person; }
function owners(o){ var a = []; if (o.owner) a.push(o.owner); (o['with'] || []).forEach(function(x){ if (a.indexOf(x) < 0) a.push(x); }); return a; }
function matchPerson(o, p){ return !p || o.owner === p || (o['with'] || []).indexOf(p) >= 0; }

function tasksModel(){
  var t0 = today();
  return list('tasks').map(function(t){
    t.waitsFor = t.waitsFor || []; t['with'] = t['with'] || []; t.status = t.status || 'next';
    t.waiting = t.waitsFor.filter(function(x){ return D.tasks[x] && D.tasks[x].status !== 'done'; });
    t.isOpen = t.status !== 'done';
    t.late = t.isOpen && !!t.due && t.due < t0;
    t.fams = D.projects[t.project] ? famsOfProject(t.project) : (D.branches[t.branch] ? [t.branch] : []);
    return t;
  });
}

/* recurring deadlines */
function recMatches(r, d){
  var p = d.split('-');
  if (r.cadence === 'monthly'){ var last = new Date(Date.UTC(+p[0], +p[1], 0)).getUTCDate(); return +p[2] === Math.min(+r.monthday || 1, last); }
  if (dow(d) !== (+r.weekday || 0)) return false;
  if (r.cadence === 'biweekly' && r.start){ return Math.floor(dayDiff(d, r.start) / 7) % 2 === 0; }
  return true;
}
function recOccurrences(r, from, to){
  var out = [], lead = +r.lead || 0, d = from, end = addDays(to, lead), guard = 0;
  if (r.paused) return out;
  while (d <= end && guard++ < 800){
    if ((!r.start || d >= r.start) && recMatches(r, d)) out.push({due:d, deliver:addDays(d, -lead)});
    d = addDays(d, 1);
  }
  return out;
}
function rhythmText(r){
  var a = r.cadence === 'monthly' ? 'on day ' + (+r.monthday || 1) + ' of each month' : (r.cadence === 'biweekly' ? 'every other ' : 'every ') + WD[+r.weekday || 0];
  var l = +r.lead || 0;
  return a + (l === 1 ? ', delivered the day before' : l > 1 ? ', delivered ' + l + ' days before' : '');
}
function recIsRelease(r){ return /publish|out|release|goes/i.test(r.what || ''); }

/* every dated thing, as calendar entries */
function entries(from, to, p, opt){
  opt = opt || {};
  var out = [];
  tasksModel().forEach(function(t){
    if (t.isOpen && t.due && t.due >= from && t.due <= to && matchPerson(t, p)) out.push({d:t.due, type:'deadline', kind:'tasks', id:t.id, name:t.name, sub:pjname(t.project), who:owners(t), late:t.late, hidden:!!t._hidden});
  });
  list('grants').forEach(function(g){
    if (GLIVE[g.status] && g.deadline && g.deadline >= from && g.deadline <= to && (!p || g.owner === p || g._hidden)) out.push({d:g.deadline, type:'grant', kind:'grants', id:g.id, name:g.name, sub:g.org || '', who:g.owner ? [g.owner] : [], hidden:!!g._hidden});
  });
  list('projects').forEach(function(x){
    if (x.stage !== 'done' && x.stage !== 'parked' && x.target && x.target >= from && x.target <= to && matchPerson(x, p)) out.push({d:x.target, type:'project', kind:'projects', id:x.id, name:x.name, sub:x.stage || '', who:owners(x), hidden:!!x._hidden});
  });
  list('events').forEach(function(e){
    var end = e.end && e.end > e.date ? e.end : e.date;
    if (e.date && end >= from && e.date <= to && matchPerson(e, p)) out.push({d:e.date, end:end, time:e.time || '', meet:e.meet || '', type:e.kind || 'event', kind:'events', id:e.id, name:e.name, sub:pjname(e.project), who:owners(e), call:e.call, hidden:!!e._hidden});
  });
  if (!opt.noRecurring) list('recurring').forEach(function(r){
    if (r.paused || (p && r.owner && !matchPerson(r, p))) return;
    recOccurrences(r, addDays(from, -7), addDays(to, 7)).forEach(function(o){
      var isDone = !!(r.done && r.done[o.due]);
      if (o.deliver !== o.due && o.deliver >= from && o.deliver <= to) out.push({d:o.deliver, type:'delivery', kind:'recurring', id:r.id, due:o.due, name:r.name + ', to deliver', sub:(r.what || 'due') + ' ' + fmtDay(o.due), who:owners(r), done:isDone, tick:true});
      if (o.due >= from && o.due <= to) out.push({d:o.due, type:recIsRelease(r) ? 'release' : 'deadline', kind:'recurring', id:r.id, due:o.due, name:r.name + (recIsRelease(r) ? ', ' + (r.what || 'out') : ''), sub:rhythmText(r), who:owners(r), done:isDone, tick:o.deliver === o.due});
    });
  });
  out.sort(function(x,y){ return x.d.localeCompare(y.d) || String(x.name).localeCompare(String(y.name)); });
  return out;
}

/* ---------- data layer ---------- */
/* writes: optimistic locally, retried twice if the network or the session hiccups */
function send(make, tries){
  tries = tries || 0;
  return Promise.resolve().then(make).then(function(r){
    if (r && r.error){ throw r.error; }
    return r;
  }).catch(function(err){
    console.warn('[fs] write failed', tries, err && (err.message || err));
    if (tries < 2) return new Promise(function(res){ setTimeout(res, tries ? 4000 : 1200); }).then(function(){ return send(make, tries + 1); });
    S.notice = 'not saved: ' + ((err && err.message) || 'connection problem') + '. check the connection and try again.'; schedule(); loadAll();
    return {error:err};
  });
}
var PEND = {}, PENDN = {}, prefsPending = 0;
// a retried write sends what the item is now, not what it was at the first try (a later change would otherwise be undone)
function plain(d){ var o = {}; for (var k in d) if (k !== '_at' && k !== '_by') o[k] = d[k]; return o; }
var DB = {
  set: function(col, id, data){
    D[col][id] = data; schedule();
    return send(function(){ return S.sb.from(col).upsert({id:id, data: plain(D[col][id] || data)}); });
  },
  patch: function(col, id, fields){
    var cur = D[col][id] || {}, o = {}; for (var k in cur) o[k] = cur[k]; for (var f in fields) o[f] = fields[f];
    D[col][id] = o; schedule();
    var key = col + '/' + id, p = PEND[key] = PEND[key] || {}; for (var g in fields) p[g] = fields[g]; PENDN[key] = (PENDN[key] || 0) + 1;
    // the local values win over what arrives from the server until every patch sent for this item has landed
    return send(function(){ return S.sb.rpc('patch_doc', {tbl:col, doc_id:id, patch:fields}); }).then(function(r){ PENDN[key]--; if (PENDN[key] <= 0 && PEND[key] === p){ delete PEND[key]; delete PENDN[key]; } return r; });
  },
  del: function(col, id){
    delete D[col][id]; schedule();
    return send(function(){ return S.sb.from(col).delete().eq('id', id); });
  }
};
function chk(r){ if (r && r.error){ S.notice = 'not saved: ' + (r.error.message || 'error') + '. reload and try again.'; schedule(); loadAll(); } return r; }

function loadCol(c){
  return S.sb.from(c).select('id,data,updated_at,updated_by').limit(5000).then(function(r){
    if (r.error){ S.notice = 'could not read ' + c + ' (' + r.error.message + ').'; return; }
    var m = {}; (r.data || []).forEach(function(row){ var d = row.data || {}; d._at = row.updated_at; d._by = row.updated_by; var pd = PEND[c + '/' + row.id]; if (pd) for (var k in pd) d[k] = pd[k]; m[row.id] = d; });
    D[c] = S.data[c] = m; S.got[c] = true;
  });
}
function loadMembers(){
  return S.sb.from('members').select('email,person,is_admin').then(function(r){
    var m = {}; (r.data || []).forEach(function(x){ m[x.email] = x; }); S.members = m;
    var mine = m[S.email]; S.isMember = !!mine; S.isAdmin = !!(mine && mine.is_admin); S.me = mine ? mine.person : '';
  });
}
function loadStubs(){
  return S.sb.rpc('hidden_stubs').then(function(r){
    if (r.error || !r.data) return;
    r.data.forEach(function(row){ if (!D[row.tbl]) return; var d = row.data || {}; d._hidden = true; d.name = ''; D[row.tbl][row.id] = d; });
  });
}
function loadActivity(){
  return S.sb.from('activity').select('id,at,by_email,tbl,doc_id,action,name,fields').order('at', {ascending:false}).limit(300).then(function(r){
    if (!r.error && r.data) S.activity = r.data;
  });
}
var reloadT = {};
function reloadSoon(c){
  clearTimeout(reloadT[c]);
  reloadT[c] = setTimeout(function(){ loadCol(c).then(loadStubs).then(function(){ S.remoteTick = true; schedule(); }); }, 1200);
}
function loadPrefs(){ if (!S.me) return Promise.resolve(); return S.sb.from('prefs').select('id,data').eq('id', S.me).then(function(r){ if (r && r.error){ S.prefsFailed = true; return; } var row = r && r.data && r.data[0]; if (prefsPending) return; S.prefsFailed = false; S.prefs = row && row.data ? row.data : {}; }).catch(function(){ S.prefsFailed = true; }); }
function savePref(k, v){ if (S.prefsFailed){ S.notice = 'your settings could not be read, so they are not saved now: reload the page.'; schedule(); return; } var d = JSON.parse(JSON.stringify(S.prefs || {})); d[k] = v; S.prefs = d; schedule(); prefsPending++; send(function(){ return S.sb.from('prefs').upsert({id:S.me, data:S.prefs}); }).then(function(){ prefsPending = Math.max(0, prefsPending - 1); }); }
function loadAll(){ return Promise.all([loadMembers()].concat(COLS.map(loadCol))).then(function(){ return Promise.all([loadStubs(), loadActivity(), loadPrefs()]); }).then(function(){ S.phase = 'ready'; if (!S.seen){ S.seen = new Date().toISOString(); LS.set('fs.seen', S.seen); } schedule(); }); }
var channel = null;
function listen(){
  if (channel) return;
  channel = S.sb.channel('fs-all');
  COLS.concat(['members']).forEach(function(c){
    channel.on('postgres_changes', {event:'*', schema:'public', table:c}, function(ev){
      if (c === 'members'){ loadMembers().then(schedule); return; }
      if (ev.eventType === 'DELETE'){ if (ev.old && ev.old.id) delete D[c][ev.old.id]; }
      else if (ev['new'] && ev['new'].id){ var d = ev['new'].data || {}; d._at = ev['new'].updated_at; d._by = ev['new'].updated_by; var pd = PEND[c + '/' + ev['new'].id]; if (pd) for (var pk in pd) d[pk] = pd[pk]; D[c][ev['new'].id] = d; }
      if (c === 'tasks' || c === 'projects' || c === 'grants' || c === 'events') reloadSoon(c);
      S.remoteTick = true; schedule();
    });
  });
  channel.on('postgres_changes', {event:'INSERT', schema:'public', table:'activity'}, function(ev){
    var a = ev['new']; if (!a) return;
    S.activity.unshift(a); if (S.activity.length > 300) S.activity.length = 300;
    if (String(a.by_email || '').toLowerCase() !== S.email){ announce(a); }
    S.remoteTick = true; schedule();
  });
  channel.subscribe();
}

/* ---------- small builders ---------- */
function opt(v, label, cur){ return '<option value="' + esc(v) + '"' + (String(v) === String(cur == null ? '' : cur) ? ' selected' : '') + '>' + esc(label) + '</option>'; }
function simple(a, cur){ return a.map(function(x){ return opt(x, x, cur); }).join(''); }
function peopleOpts(cur, none){ return opt('', none || 'nobody', cur) + peopleSorted().map(function(p){ return opt(p.id, first(p.name), cur); }).join(''); }
function branchOpts(cur, none){ return opt('', none || 'no family', cur) + branchesSorted().map(function(b){ return opt(b.id, b.name, cur); }).join(''); }
function parentOpts(cur, self){
  var bad = {}; if (self){ bad[self] = 1; var grow = true; while (grow){ grow = false; list('projects').forEach(function(p){ if (p.parent && bad[p.parent] && !bad[p.id]){ bad[p.id] = 1; grow = true; } }); } }
  var out = opt('', 'nothing, directly in the family', cur);
  branchesSorted().forEach(function(b){
    var ps = list('projects').filter(function(p){ return projHome(p) === b.id && !bad[p.id] && !p._hidden && isGroup(p); }).sort(function(a, c){ return String(a.name).localeCompare(c.name); });
    if (ps.length) out += '<optgroup label="' + esc(b.name) + '">' + ps.map(function(p){ return opt(p.id, p.name, cur); }).join('') + '</optgroup>';
  });
  return out;
}
function projectOpts(cur){
  var out = opt('', 'no project', cur);
  branchesSorted().forEach(function(b){
    var ps = list('projects').filter(function(p){ return p.branch === b.id && !p._hidden; }).sort(function(a,c){ return String(a.name).localeCompare(c.name); });
    if (ps.length) out += '<optgroup label="' + esc(b.name) + '">' + ps.map(function(p){ return opt(p.id, p.name, cur); }).join('') + '</optgroup>';
  });
  var loose = list('projects').filter(function(p){ return !D.branches[p.branch] && !p._hidden; });
  if (loose.length) out += '<optgroup label="no branch">' + loose.map(function(p){ return opt(p.id, p.name, cur); }).join('') + '</optgroup>';
  return out;
}
function grantOpts(cur){ return opt('', 'no grant', cur) + list('grants').filter(function(g){ return !g._hidden; }).sort(function(a,b){ return String(a.name).localeCompare(b.name); }).map(function(g){ return opt(g.id, g.name, cur); }).join(''); }
function F(label, inner, cls){ return '<div class="f' + (cls ? ' ' + cls : '') + '">' + label + inner + '</div>'; }
function L(f, t){ return '<label for="f-' + f + '">' + esc(t) + '</label>'; }
function fText(f, label, v, cls, type){ return F(L(f, label), '<input id="f-' + f + '" data-f="' + f + '" type="' + (type || 'text') + '" value="' + esc(v == null ? '' : v) + '">', cls); }
function fArea(f, label, v){ return F(L(f, label), '<textarea id="f-' + f + '" data-f="' + f + '" rows="3">' + esc(v || '') + '</textarea>', 'wide'); }
function fSel(f, label, inner, cls){ return F(L(f, label), '<select id="f-' + f + '" data-f="' + f + '">' + inner + '</select>', cls); }
function fChips(f, label, cur, options, cls){
  return F('<span class="fl">' + esc(label) + '</span>', '<div class="chips" role="group" aria-label="' + esc(label) + '">' + options.map(function(o){
    return '<button type="button" class="chip" data-act="chip" data-f="' + f + '" data-v="' + esc(o[0]) + '" aria-pressed="' + ((cur || []).indexOf(o[0]) >= 0) + '">' + o[1] + '</button>';
  }).join('') + '</div>', cls || 'wide');
}
function personChips(f, label, cur){ return fChips(f, label, cur, peopleSorted().map(function(p){ return [p.id, dot(p.id) + esc(first(p.name))]; })); }
function tb(act, label, attrs, cls){ return '<button type="button" class="tb' + (cls ? ' ' + cls : '') + '" data-act="' + act + '"' + (attrs || '') + '>' + label + '</button>'; }
function A(kind, id){ return ' data-kind="' + esc(kind) + '" data-id="' + esc(id) + '"'; }
function delBtn(kind, id){
  if (S.del === kind + ':' + id) return '<span class="mute">delete for everyone?</span>' + tb('delyes', 'delete', A(kind, id), 'p') + tb('delno', 'keep');
  return tb('del', 'delete', A(kind, id), 'right');
}
function gh(label, n, cls, extra){ return '<h2 class="gh' + (cls ? ' ' + cls : '') + '">' + label + (n != null ? ' \u2014 ' + n : '') + (extra || '') + '</h2>'; }
function empty(msg){ return '<div class="empty">' + msg + '</div>'; }
function calBtn(kind, id, due){ return '<button type="button" class="cal" data-act="ics"' + A(kind, id) + (due ? ' data-due="' + esc(due) + '"' : '') + ' aria-label="add to calendar" title="add to calendar">cal</button>'; }
function personFilter(p){
  var ps = peopleSorted().filter(function(x){ return x.status === 'core' || x.status === 'guest' || x.id === p; });
  return '<div class="filters" role="group" aria-label="filter by person">'
    + '<button type="button" class="fb" data-act="fperson" data-v="" aria-pressed="' + (!p) + '">all</button>'
    + ps.map(function(x){ return '<button type="button" class="fb" data-act="fperson" data-v="' + esc(x.id) + '" aria-pressed="' + (p === x.id) + '">' + dot(x.id) + esc(first(x.name)) + '</button>'; }).join('') + '</div>';
}

/* ---------- forms ---------- */
function blank(kind, pre){
  var me = D.people[S.me] ? S.me : '', d;
  if (kind === 'tasks') d = {visibleTo:[], name:'', status:'next', priority:'medium', owner:me, 'with':[], due:'', project:'', branch:'', grant:'', waitsFor:[], call:'', notes:'', review:false};
  else if (kind === 'projects') d = {visibleTo:[], name:'', kind:'', parent:'', also:[], branch:'', stage:'upstream', owner:me, 'with':[], target:'', format:[], link:'', notes:''};
  else if (kind === 'grants') d = {visibleTo:[], name:'', org:'', place:'', kind:'grant', status:'open', deadline:'', fit:0, track:TRACKS[0], branch:'', project:'', owner:me, url:'', caveat:'', notes:''};
  else if (kind === 'people') d = {name:'', role:'', status:'guest', branches:[], color:'#737373', note:''};
  else if (kind === 'recurring') d = {name:'', cadence:'weekly', weekday:5, monthday:1, what:'publishes', lead:1, start:today(), owner:'', 'with':[], branch:'', project:'', notes:'', paused:false};
  else if (kind === 'events') d = {visibleTo:[], name:'', kind:'event', date:today(), time:'', dur:'', end:'', owner:me, 'with':[], project:'', branch:'', call:'', meet:'', notes:''};
  else if (kind === 'boards') d = {visibleTo:[], name:'', project:'', branch:'', folder:'', owner:me, 'with':[], notes:''};
  else if (kind === 'links') d = {visibleTo:['all'], name:'', url:'', kind:'site', branch:'', login:'', keeper:'', notes:''};
  else if (kind === 'polls') d = {name:'', closes:addDays(today(), 3), project:'', 'with':[], dur:'60', meet:'yes', options:[0,1,2,3].map(function(){ return {date:'', time:'', label:'', votes:[]}; })};
  else d = {name:'', glyph:'\u25cf', track:TRACKS[0], order:Object.keys(D.branches).length + 1, team:[], note:''};
  for (var k in (pre || {})) d[k] = pre[k];
  return d;
}
function formHtml(){
  var e = S.edit, d = e.d, h = '';
  if (e.kind === 'tasks'){
    var others = tasksModel().filter(function(t){ return !t._hidden && t.id !== e.id && t.isOpen && d.waitsFor.indexOf(t.id) < 0; }).sort(function(a,b){ return String(a.name).localeCompare(b.name); });
    var unblocks = e.id ? tasksModel().filter(function(t){ return t.isOpen && t.waitsFor.indexOf(e.id) >= 0; }) : [];
    h = fText('name', 'name', d.name, 'wide')
      + fSel('project', 'project', projectOpts(d.project))
      + fSel('owner', 'owner', peopleOpts(d.owner))
      + fSel('priority', 'priority', simple(PRIO, d.priority))
      + fText('due', 'due', d.due, '', 'date')
      + fSel('mode', 'kind', [['todo', 'to-do of the day'], ['hours', 'work in hours'], ['reminder', 'reminder at a time']].map(function(m){ return opt(m[0], m[1], d.mode || (+d.est > 0 ? 'hours' : 'todo')); }).join(''))
      + ((d.mode || (+d.est > 0 ? 'hours' : 'todo')) === 'hours' ? fText('est', 'hours it takes', d.est, '', 'number') : (d.mode === 'reminder' ? fText('time', 'at', d.time, '', 'time') : ''))
      + fSel('status', 'status', STATUS.map(function(s){ return opt(s[0], s[1], d.status); }).join(''))
      + fText('call', 'call link', d.call, 'soft', 'url')
      + fSel('grant', 'for a grant', grantOpts(d.grant))
      + fSel('branch', 'family (if no project)', branchOpts(d.branch, 'from the project'))
      + personChips('with', 'with', d['with'])
      + F('<span class="fl">waits for</span>', '<div class="chips">' + d.waitsFor.map(function(x){ return D.tasks[x] ? '<button type="button" class="chip rm" data-act="unwait" data-v="' + esc(x) + '" title="remove">' + esc(shorten(D.tasks[x].name || 'a hidden task', 60)) + ' \u00d7</button>' : ''; }).join('') + '</div>'
          + '<select id="f-addwait" data-ch="addwait" aria-label="add a task this one waits for">' + opt('', 'add a task this one waits for', '') + others.map(function(t){ return opt(t.id, shorten(t.name, 80), ''); }).join('') + '</select>', 'wide waitf')
      + (unblocks.length ? F('<span class="fl">unblocks</span>', '<div class="mute">' + unblocks.map(function(t){ return esc(t.name); }).join('; ') + '</div>', 'wide') : '')
      + fArea('notes', 'notes', d.notes)
      + F('', '<label class="chk"><input id="f-review" data-f="review" type="checkbox"' + (d.review ? ' checked' : '') + '> to confirm (carried over, may already be done)</label>', 'wide');
  } else if (e.kind === 'projects'){
    h = fText('name', 'name', d.name, 'wide')
      + fSel('branch', 'family', branchOpts(d.branch))
      + fSel('kind', 'type', opt('', 'project', d.kind) + opt('group', 'group (an artist, a series, a line of work)', d.kind))
      + fSel('parent', 'inside', parentOpts(d.parent, e.id))
      + fChips('also', 'also shown in (shared with other families or groups)', d.also || [], branchesSorted().map(function(b){ return [b.id, esc(famLabel(b.id))]; }).concat(list('projects').filter(function(p){ return p.id !== e.id && isGroup(p); }).sort(function(a, c){ return String(a.name).localeCompare(c.name); }).map(function(p){ return [p.id, esc(p.name)]; })))
      + fSel('stage', 'phase', simple(STAGES, d.stage))
      + fSel('owner', 'owner', peopleOpts(d.owner))
      + fText('target', 'date', d.target, '', 'date')
      + personChips('with', 'with', d['with'])
      + fChips('format', 'format', d.format, FORMATS.map(function(x){ return [x, esc(x)]; }))
      + fText('link', 'link', d.link, 'wide', 'url')
      + fArea('notes', 'notes', d.notes);
  } else if (e.kind === 'grants'){
    h = fText('name', 'name', d.name, 'wide')
      + fText('org', 'body', d.org)
      + fText('deadline', 'deadline', d.deadline, '', 'date')
      + fSel('fit', 'fit, 1 to 5', [0,1,2,3,4,5].map(function(n){ return opt(n, n ? String(n) : 'not rated', d.fit); }).join(''))
      + fSel('status', 'status', simple(GSTATUS, d.status))
      + fSel('kind', 'kind', simple(GKIND, d.kind))
      + fText('place', 'place', d.place)
      + fSel('owner', 'owner', peopleOpts(d.owner))
      + fSel('track', 'track', simple(TRACKS, d.track))
      + fSel('branch', 'family', branchOpts(d.branch))
      + fSel('project', 'project', projectOpts(d.project))
      + fText('url', 'link', d.url, 'wide', 'url')
      + fText('caveat', 'caveat', d.caveat, 'wide')
      + fArea('notes', 'notes', d.notes);
  } else if (e.kind === 'people'){
    h = fText('name', 'name', d.name)
      + fText('role', 'role', d.role)
      + fSel('status', 'status', simple(PSTATUS, d.status))
      + F('<span class="fl">colour</span>', '<div class="sw" role="group" aria-label="colour">' + COLORS.map(function(c){ return '<button type="button" data-act="color" data-v="' + c[0] + '" aria-label="' + c[1] + '" aria-pressed="' + (String(d.color).toLowerCase() === c[0]) + '" style="background:' + (c[0] === '#0a0a0a' ? 'var(--ink)' : c[0]) + '"></button>'; }).join('') + '</div>')
      + fChips('branches', 'branches', d.branches, branchesSorted().map(function(b){ return [b.id, esc(b.name)]; }))
      + fArea('note', 'note', d.note);
  } else if (e.kind === 'recurring'){
    h = fText('name', 'what recurs', d.name, 'wide')
      + fSel('cadence', 'rhythm', CADENCE.map(function(x){ return opt(x[0], x[1], d.cadence); }).join(''))
      + fSel('weekday', 'day of the week', WD.map(function(x, i){ return opt(i, x, d.weekday); }).join(''))
      + fText('monthday', 'day of the month (monthly)', d.monthday, '', 'number')
      + fText('what', 'on that day it', d.what)
      + fSel('lead', 'to deliver', LEAD.map(function(x){ return opt(x[0], x[1], d.lead); }).join(''))
      + fText('start', 'starting from', d.start, '', 'date')
      + fSel('owner', 'owner', peopleOpts(d.owner))
      + fSel('project', 'project', projectOpts(d.project))
      + personChips('with', 'with', d['with'])
      + fArea('notes', 'notes', d.notes)
      + F('', '<label class="chk"><input id="f-paused" data-f="paused" type="checkbox"' + (d.paused ? ' checked' : '') + '> paused</label>', 'wide');
  } else if (e.kind === 'events'){
    h = fText('name', 'name', d.name, 'wide')
      + fSel('kind', 'type', EKIND.map(function(x){ return opt(x[0], x[1], d.kind); }).join(''))
      + fText('date', 'from', d.date, '', 'date')
      + fText('time', 'time (optional)', d.time, '', 'time')
      + fSel('dur', 'how long', [['','\u2014'],['30','30 min'],['60','1 hour'],['90','1h 30'],['120','2 hours']].map(function(x){ return opt(x[0], x[1], d.dur); }).join(''))
      + fText('end', 'to (optional)', d.end, '', 'date')
      + fSel('owner', 'owner', peopleOpts(d.owner))
      + fSel('project', 'project', projectOpts(d.project))
      + fText('call', 'call link', d.call, 'soft', 'url')
      + personChips('with', 'with', d['with'])
      + fArea('notes', 'notes', d.notes);
  } else if (e.kind === 'polls'){
    h = fText('name', 'what it is for (a call, a meeting, a shoot)', d.name, 'wide')
      + fText('closes', 'voting closes', d.closes, '', 'date')
      + fSel('project', 'project', projectOpts(d.project))
      + fSel('dur', 'how long', [['30','30 min'],['60','1 hour'],['90','1h 30'],['120','2 hours'],['','all day / not a call']].map(function(x){ return opt(x[0], x[1], d.dur); }).join(''))
      + fSel('meet', 'google meet', opt('yes', 'yes, create a meet link', d.meet) + opt('no', 'no, in person or elsewhere', d.meet))
      + personChips('with', 'who is invited (they get a reminder to vote)', d['with'])
      + d.options.map(function(o, i){ return fText('opt' + i, 'option ' + (i + 1) + ', day', o.date, '', 'date') + fText('optt' + i, 'time (optional)', o.time, '', 'time'); }).join('');
  } else if (e.kind === 'boards'){
    h = (d.tool === 'xnihil' && !e.id ? xnFormats(d) : '') + fText('name', d.tool === 'xnihil' || d.tool === 'jlt' || d.tool === 'ggl' || d.tool === 'cormac' ? 'name of the piece' : d.tool === 'burroughs' ? 'name (what it helps decide)' : 'name of the board', d.name, 'wide')
      + fSel('project', 'project', projectOpts(d.project))
      + fSel('branch', 'family (if no project)', branchOpts(d.branch))
      + F(L('folder', 'folder (optional)'), '<input id="f-folder" data-f="folder" type="text" list="fl-folders" value="' + esc(d.folder || '') + '" placeholder="e.g. october campaign"><datalist id="fl-folders">' + boardFolders().map(function(x){ return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>')
      + personChips('with', 'with', d['with'])
      + fArea('notes', 'what it is for', d.notes)
      + fChips('visibleTo', 'also visible to (whoever made it, the people with it, the project and the branch team see it anyway)', d.visibleTo, [['all', 'everyone']].concat(peopleSorted().map(function(p){ return [p.id, dot(p.id) + esc(first(p.name))]; })));
  } else if (e.kind === 'links'){
    h = fText('name', 'name', d.name, 'wide')
      + fText('url', 'address', d.url, 'wide', 'url')
      + fSel('kind', 'type', LKIND.map(function(x){ return opt(x[0], x[1].replace(/s$/, '').replace('backends and tool', 'backend or tool'), d.kind); }).join(''))
      + fSel('branch', 'family', branchOpts(d.branch))
      + fSel('project', 'project or group (optional)', projectOpts(d.project))
      + fText('login', 'account used to log in (email or username, never the password)', d.login, 'wide')
      + fSel('keeper', 'who has the password', peopleOpts(d.keeper, 'nobody / not needed'))
      + fArea('notes', 'notes', d.notes)
      + fChips('visibleTo', 'visible to (besides the branch team and admins)', d.visibleTo, [['all', 'everyone']].concat(peopleSorted().map(function(p){ return [p.id, dot(p.id) + esc(first(p.name))]; })));
  } else if (e.kind === 'branches'){
    h = fText('name', 'family', d.name)
      + fText('glyph', 'glyph', d.glyph)
      + fSel('track', 'track', simple(TRACKS, d.track))
      + fText('order', 'order', d.order, '', 'number')
      + personChips('team', 'team', d.team)
      + fArea('note', 'description (one or two lines)', d.note);
  }
  if (S.isAdmin && (e.kind === 'tasks' || e.kind === 'projects' || e.kind === 'grants' || e.kind === 'events')) h += fChips('visibleTo', 'also visible to (whoever owns it, works on it or is in the branch team sees it anyway; the others see a blurred line)', d.visibleTo, [['all', 'everyone']].concat(peopleSorted().map(function(p){ return [p.id, dot(p.id) + esc(first(p.name))]; })));
  return '<div class="fg">' + h + '</div><div class="acts" style="margin-top:20px">' + tb('save', 'save', '', 'p') + tb('cancel', 'cancel')
    + (e.id && (e.kind === 'tasks' || e.kind === 'events') ? tb('ics', 'add to calendar', A(e.kind, e.id)) : '')
    + (e.id ? delBtn(e.kind, e.id) : '')
    + (e.err ? '<span class="err">' + esc(e.err) + '</span>' : '') + '</div>';
}
function editBlock(title){ return '<div class="editing"><div class="eh"><span class="t">' + esc(title) + '</span><span class="lbl">' + (S.edit && S.edit.id ? (S.edit.savedAt ? 'saved' : 'changes save by themselves') : 'editing') + '</span></div>' + formHtml() + '</div>'; }
function newForm(kind, label){ if (!S.edit || S.edit.kind !== kind || S.edit.id) return ''; return editBlock('new ' + label); }

/* ---------- rows ---------- */
/* out-of-focus placeholder: invented syllables, never the real text, so a hidden line reads as soft type rather than a redaction bar */
var BLUR_SYL = ['ra','lo','me','ti','sa','no','ve','ca','di','pe','ur','an','os','el','mi','to','ri','ba','se','lu','en','co','ia','re'], blurN = 0;
function blurText(n){
  n = n || 14; var out = '', w = '', k = blurN++ * 7919;
  while (out.length < n){
    k = (k * 1103515245 + 12345) & 0x7fffffff;
    w += BLUR_SYL[k % BLUR_SYL.length];
    if (w.length >= 3 + (k >> 8) % 6 || out.length + w.length >= n){ out += (out ? ' ' : '') + w; w = ''; }
  }
  return out.slice(0, n).replace(/\s+$/, '');
}
function hiddenRow(layout, o){
  /* a line the viewer may not read: same columns as a normal row, text blurred, only date and status in clear */
  o = o || {};
  var B = function(n, cls){ return '<span class="' + cls + '"><span class="hid" aria-hidden="true">' + blurText(n) + '</span></span>'; };
  var d = esc(o.date || '—'), h = '<div class="item hidden-item"><div class="row">';
  if (layout === 'tasks') h += B(34, 'n static') + B(16, 'c-p') + B(12, 'c-o') + '<span class="c-pr"></span><span class="c-d">' + d + '</span><span class="c-s">' + esc(o.status || '') + '</span>';
  else if (layout === 'projects') h += '<span class="n static" style="flex-basis:300px"><span class="hid" aria-hidden="true">' + blurText(26) + '</span></span><span class="c-ph">' + esc(o.status || '') + '</span>' + B(8, 'c-o') + '<span class="c-d">' + d + '</span><span class="c-num"></span>';
  else if (layout === 'grants') h += '<span class="c-dl">' + d + '</span>' + B(36, 'n static') + B(14, 'c-body') + '<span class="c-fit"></span><span class="c-gs">' + esc(o.status || '') + '</span>';
  else h += B(34, 'n static') + B(16, 'c-p') + B(12, 'c-o') + '<span class="c-d">' + d + '</span><span class="cal" aria-hidden="true" style="visibility:hidden">cal</span>';
  return h + '<span class="sub"><span class="hid" aria-hidden="true">' + blurText(12) + '</span>' + (o.date ? ' · ' + d : '') + (o.status ? ' · ' + esc(o.status) : '') + '</span></div></div>';
}
function lockTag(o){ return o && o.visibleTo && o.visibleTo.length ? '<span class="lockt" title="visible to ' + esc(o.visibleTo.map(pname).join(', ')) + '">only ' + esc(o.visibleTo.map(pname).filter(Boolean).join(', ')) + '</span>' : ''; }
var FIELD_L = {status:'status', due:'due date', owner:'owner', 'with':'people', priority:'priority', name:'name', notes:'notes', project:'project', waitsFor:'dependencies', review:'confirmation', stage:'phase', target:'date', deadline:'deadline', visibleTo:'visibility', done:'delivered', options:'votes', closed:'closed', call:'call link', date:'date', end:'end date', kind:'type', fit:'fit', url:'link', caveat:'caveat', grant:'grant', branch:'branch', doneOn:'', created:'', src:'', ref:'', format:'format', link:'link'};
var TBL_L = {tasks:'task', projects:'project', grants:'grant', events:'calendar entry', recurring:'recurring deadline', polls:'date poll', links:'link', boards:'board'};
function actText(a){
  var obj = TBL_L[a.tbl] || a.tbl, f = (a.fields || []).map(function(k){ return FIELD_L[k] == null ? k : FIELD_L[k]; }).filter(Boolean);
  var cur = D[a.tbl] && D[a.tbl][a.doc_id];
  var nm = a.name || (cur && cur.name) || '';
  if (cur && cur._hidden) nm = '';
  var verb = a.action === 'insert' ? 'added ' + obj : a.action === 'delete' ? 'deleted ' + obj : (f.indexOf('status') >= 0 && cur && cur.status === 'done' ? 'completed ' + obj : 'changed ' + obj);
  return {verb:verb, name:nm, fields:a.action === 'update' ? f : [], hidden:!nm};
}
function announce(a){
  var t = actText(a), msg = memberName(a.by_email) + ' ' + t.verb + (t.name ? ': ' + t.name : '');
  showToast(msg);
  try {
    if (window.Notification && Notification.permission === 'granted' && document.visibilityState !== 'visible' && navigator.serviceWorker){
      navigator.serviceWorker.ready.then(function(reg){ reg.showNotification('function-system', {body:msg, icon:'/icons/icon-192.png', tag:'fs-' + a.id}); });
    }
  } catch(e){}
}
var toastT = 0;
function showToast(msg){
  var el = document.getElementById('toast'); if (!el) return;
  el.innerHTML = esc(msg) + '<button type="button" data-toast="open">see changes</button>'; el.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(function(){ el.hidden = true; }, 6000);
}
document.addEventListener('click', function(ev){ var b = ev.target.closest && ev.target.closest('[data-toast]'); if (!b) return; var el = document.getElementById('toast'); if (el) el.hidden = true; setView('changes'); schedule(); window.scrollTo(0, 0); });
function unseenCount(){ var me = S.email; return S.activity.filter(function(a){ return a.at > S.seen && String(a.by_email || '').toLowerCase() !== me; }).length; }

function taskRow(t, o){
  o = o || {};
  if (t._hidden) return (o.cols || 'today') === 'tasks' ? hiddenRow('tasks', {date:t.due ? fmtDate(t.due) : '', status:STATUS_L[t.status] || ''}) : hiddenRow('', {date:t.due ? fmtDay(t.due) : ''});
  if (S.edit && S.edit.kind === 'tasks' && S.edit.id === t.id) return editBlock(t.name);
  var key = 'tasks:' + t.id, op = !!S.open[key], done = t.status === 'done';
  var dateCls = t.late ? ' blue' : (t.due && dayDiff(t.due) <= 2 ? ' ink' : '');
  var tag = t.grant && D.grants[t.grant] && !o.inGrant ? '<span class="tag violet">grant</span>' : '';
  var call = safeUrl(t.call) ? '<a class="inline-link" href="' + esc(safeUrl(t.call)) + '" target="_blank" rel="noopener">join call</a>' : '';
  var cols = o.cols || 'today';
  var h = '<div class="item' + (done ? ' done' : '') + '" id="r-tasks-' + esc(t.id) + '"><div class="row">'
    + '<span class="n" style="cursor:default">' + tag + '<button type="button" class="n" style="display:inline;font-size:inherit;font-weight:inherit" data-act="toggle" data-key="' + esc(key) + '" aria-expanded="' + op + '">' + esc(t.name) + '</button>' + lockTag(t) + call + '</span>';
  if (cols === 'tasks'){
    h += '<span class="c-p">' + pathHtml(t.project, t.branch) + '</span><span class="c-o">' + who(owners(t)) + '</span><span class="c-pr">' + esc(t.priority || '') + '</span>'
      + '<span class="c-d' + dateCls + '">' + (t.due ? fmtDate(t.due) : (done && t.doneOn ? fmtDate(t.doneOn) : '\u2014')) + '</span>'
      + '<span class="c-s' + (t.status === 'doing' ? ' blue' : t.status === 'blocked' || t.waiting.length ? ' violet' : t.status === 'week' ? ' ink' : '') + '">' + esc(t.waiting.length && t.status !== 'done' ? 'waiting' : STATUS_L[t.status] || '') + '</span>';
  } else {
    if (!o.noProject) h += '<span class="c-p">' + pathHtml(t.project, t.branch) + '</span>';
    else h += '<span class="c-s' + (t.status === 'doing' ? ' blue' : '') + '" style="text-align:left;flex-basis:110px">' + esc(STATUS_L[t.status] || '') + '</span>';
    h += '<span class="c-o">' + who(owners(t)) + '</span><span class="c-d' + dateCls + '">' + (t.due ? fmtDay(t.due) : '\u2014') + '</span>' + calBtn('tasks', t.id);
  }
  h += '<span class="sub">' + [esc(pjname(t.project)), owners(t).map(function(x){ return dot(x) + esc(pname(x)); }).join(' '), t.due ? '<span class="' + dateCls + '">' + fmtDay(t.due) + '</span>' : ''].filter(Boolean).join(' \u00b7 ') + '</span>';
  h += '</div>';
  if (t.waiting.length && !done) h += '<div class="waitl">waits for: ' + t.waiting.map(function(x){ return esc(D.tasks[x].name || 'a hidden task'); }).join('; ') + '</div>';
  if (o.confirm && W() && !op) h += '<div class="acts" style="margin:-8px 0 8px">' + tb('keep', 'still open', A('tasks', t.id), 'p') + tb('tick', 'already done', A('tasks', t.id)) + '</div>';
  if (op) h += taskPanel(t);
  return h + '</div>';
}
function taskPanel(t){
  var unblocks = tasksModel().filter(function(x){ return x.isOpen && x.waitsFor.indexOf(t.id) >= 0; });
  var h = '<div class="panel"><div class="kv">';
  if (W()) h += '<span>status <select id="st-' + esc(t.id) + '" data-ch="tstatus" data-id="' + esc(t.id) + '">' + STATUS.map(function(s){ return opt(s[0], s[1], t.status); }).join('') + '</select></span>';
  else h += '<span>status <b>' + esc(STATUS_L[t.status]) + '</b></span>';
  h += '<span>priority <b>' + esc(t.priority || 'medium') + '</b></span>';
  if (t.due) h += '<span>due <b class="' + (t.late ? 'blue' : '') + '">' + fmtDay(t.due) + ', ' + rel(t.due) + '</b></span>';
  if (t.project && D.projects[t.project]) h += '<span>project <button type="button" class="tb" style="padding:0" data-act="goto"' + A('projects', t.project) + '>' + esc(pjname(t.project)) + '</button></span>';
  if (t.grant && D.grants[t.grant]) h += '<span>grant <button type="button" class="tb" style="padding:0" data-act="goto"' + A('grants', t.grant) + '>' + esc(D.grants[t.grant].name) + '</button></span>';
  if (t.doneOn && t.status === 'done') h += '<span>done <b>' + fmtDate(t.doneOn) + '</b></span>';
  h += '</div>';
  if (t.notes) h += '<p class="prose">' + esc(t.notes) + '</p>';
  if (unblocks.length) h += '<div class="mute">unblocks: ' + unblocks.map(function(x){ return esc(x.name); }).join('; ') + '</div>';
  var meta = [];
  if (t.created) meta.push('added ' + fmtDate(t.created));
  if (t.src) meta.push(safeUrl(t.ref) ? '<a href="' + esc(safeUrl(t.ref)) + '" target="_blank" rel="noopener">' + esc(t.src) + ' \u2197</a>' : esc(t.src));
  if (t._by && t._by !== 'import') meta.push('last change by ' + esc(memberName(t._by)));
  if (meta.length) h += '<div class="kv">' + meta.map(function(x){ return '<span>' + x + '</span>'; }).join('') + '</div>';
  if (W()) h += '<div class="acts">' + tb('tick', t.status === 'done' ? 'reopen' : 'mark done', A('tasks', t.id), 'p') + tb('edit', 'edit task', A('tasks', t.id)) + tb('ics', 'add to calendar', A('tasks', t.id)) + tb('toggle', 'close', ' data-key="tasks:' + esc(t.id) + '"') + '</div>';
  return h + '</div>';
}
function memberName(email){ if (String(email || '').toLowerCase() === 'claude') return 'function-system'; var m = S.members[String(email || '').toLowerCase()]; return m && D.people[m.person] ? pname(m.person) : String(email || '').split('@')[0]; }
function callLink(x){
  if (safeUrl(x.call)) return '<a class="inline-link" href="' + esc(safeUrl(x.call)) + '" target="_blank" rel="noopener">' + (x.time ? x.time + ' \u00b7 ' : '') + 'join call</a>';
  if (x.meet === 'pending') return '<span class="inline-link" style="border:0;color:var(--mute)">' + (x.time ? x.time + ' \u00b7 ' : '') + 'meet link coming</span>';
  return x.time ? '<span class="inline-link" style="border:0;color:var(--mute)">' + esc(x.time) + '</span>' : '';
}
function entryRow(x){
  if (x.hidden) return hiddenRow('', {date:x.end && x.end !== x.d ? fmtRange(x.d, x.end) : fmtDay(x.d)});
  var late = x.d < today() && !x.done;
  var tagc = {grant:'violet', travel:'', release:'', delivery:'', event:'', project:''}[x.type];
  var tag = x.type !== 'deadline' ? '<span class="tag tc-' + x.type + '">' + esc(x.type === 'project' ? 'date' : TYPE_L[x.type]) + '</span>' : '';
  var call = callLink(x);
  return '<div class="item' + (x.done ? ' done' : '') + '"><div class="row">'
    + '<span class="n" style="cursor:default">' + tag + '<button type="button" class="n" style="display:inline;font-size:inherit;font-weight:inherit" data-act="goto"' + A(x.kind, x.id) + '>' + esc(x.name) + '</button>' + call + '</span>'
    + '<span class="c-p">' + esc(x.sub || '') + '</span><span class="c-o">' + (x.who.length ? who(x.who) : '<span class="mute">everyone</span>') + '</span>'
    + '<span class="c-d' + (late || x.type === 'grant' ? ' blue' : '') + '">' + (x.end && x.end !== x.d ? fmtRange(x.d, x.end) : fmtDay(x.d)) + '</span>' + calBtn(x.kind, x.id, x.due)
    + '<span class="sub">' + [esc(x.sub || ''), x.who.map(function(p){ return dot(p) + esc(pname(p)); }).join(' '), '<span class="' + (late ? 'blue' : '') + '">' + (x.end && x.end !== x.d ? fmtRange(x.d, x.end) : fmtDay(x.d)) + '</span>'].filter(Boolean).join(' \u00b7 ') + '</span>'
    + '</div></div>';
}

/* ---------- views ---------- */
// the apps on the first page as well: a click opens a new file, the last files are one click away
function toolsStrip(p){
  // the last files, grouped by their app (the app used most recently first)
  var bs = list('boards').filter(function(b){ return !b._hidden && !isUntitled(b.name) && (!p || matchPerson(b, p)); }).concat(feedFiles()).sort(function(x, y){ return String(y._at || '').localeCompare(String(x._at || '')); }).slice(0, 8);
  var groups = [], gi = {};
  bs.forEach(function(b){ var t = toolOf(b); if (gi[t] == null){ gi[t] = groups.length; groups.push({ t:t, fs:[] }); } if (groups[gi[t]].fs.length < 3) groups[gi[t]].fs.push(b); });
  var apps = [['fling', 'fling'], ['xnihil', 'xnihil'], ['xdeck', 'xdeck'], ['xncut', 'xncut'], ['jlt', 'jlt'], ['ggl', 'ggl'], ['cormac', 'cormac'], ['burroughs', 'burroughs'], ['bestand', ''], ['axbe', ''], ['gnosys', 'gnosys']];
  return '<div class="tstrip"><span class="lab">tools</span><div class="tapps">' + apps.map(function(t){
      if (t[0] === 'bestand') return '<a class="tapp" href="/bestand/" title="open bestand, the instagram grid">' + appIcon('bestand', 24) + '<span>bestand</span></a>';
      if (t[0] === 'axbe') return '<a class="tapp" href="/axbe/" title="open ax(be, the pieces of a website">' + appIcon('axbe', 24) + '<span>ax(be</span></a>';
      return '<button type="button" class="tapp" data-act="quicknew" data-tool="' + t[1] + '"' + (W() ? '' : ' disabled') + ' title="new ' + TOOL_NAME[t[0]] + ' file">' + appIcon(t[0], 24) + '<span>' + TOOL_NAME[t[0]] + '</span></button>';
    }).join('') + '</div>'
    + '<div class="trecent"><span class="mute">recent</span>' + groups.map(function(g){ return '<span class="tgrp"><span class="tgn">' + toolIcon(g.t, 13) + esc(TOOL_NAME[g.t]) + '</span>' + g.fs.map(function(b){ return '<a href="' + boardUrl(b.id) + '" title="open ' + esc(b.name) + '">' + esc(shorten(b.name, 30)) + '</a>'; }).join('') + '</span>'; }).join('') + '<button type="button" class="lnk" data-act="nav" data-v="tools">all files</button></div></div>';
}
function viewToday(){
  var T = tasksModel(), p = effPerson(), t0 = today(), mon = monday(t0), we = addDays(mon, 6);
  var h = '<div class="h"><h1>today</h1><div class="end">' + personFilter(p) + '</div></div>';
  if (!S.got.tasks) return h + empty('loading.');
  migrateDay();
  h += toolsStrip(p);
  h += askBox();
  h += polls(true);
  var mode = S.f.tmode || LS.get('fs.tmode') || 'date';
  h += '<div class="tabs tmode" role="tablist">' + [['date','by date'],['status','by status'],['list','list']].map(function(x){ return '<button type="button" role="tab" data-act="tmode" data-v="' + x[0] + '" aria-selected="' + (mode === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
  var tasks = T.filter(function(t){ return matchPerson(t, p) && !t._hidden && !t.review && (t.isOpen || (t.doneOn && t.doneOn >= mon)); });
  var pers = (!p || p === S.me) ? list('personal').filter(function(x){ return !x.done || (x.doneOn && x.doneOn >= mon); }) : [];
  var items = tasks.map(function(t){ return {k:'t', id:t.id, o:t, due:t.due || '', done:!t.isOpen}; }).concat(pers.map(function(x){ return {k:'p', id:x.id, o:x, due:x.due || '', done:!!x.done}; }));
  var ents = entries(addDays(t0, -7), addDays(t0, 30), p).filter(function(x){ return x.kind !== 'tasks' && !x.done && !x.hidden && (x.kind === 'recurring' || x.d >= t0); }).map(function(x){ return {k:'e', id:x.kind + ':' + x.id + ':' + x.d, o:x, due:x.d, done:false}; });
  var bucket = function(it){ if (!it.due) return 'nodate'; if (it.due < t0) return 'late'; if (it.due === t0) return 'today'; if (it.due <= we) return 'week'; return 'later'; };
  var sortIt = function(a, b){ return (a.done ? 1 : 0) - (b.done ? 1 : 0) || String(a.due || '9').localeCompare(String(b.due || '9')) || (a.k === 'e' ? -1 : 0) - (b.k === 'e' ? -1 : 0) || ((PR[a.o.priority] == null ? 1 : PR[a.o.priority]) - (PR[b.o.priority] == null ? 1 : PR[b.o.priority])) || String(a.o.name).localeCompare(String(b.o.name)); };
  var DATECOLS = [['late','late'],['today','today · ' + fmtDay(t0)],['week','this week'],['later','later'],['nodate','no date']];
  if (mode === 'status'){
    var stOf = function(it){ if (it.done) return 'done'; if (it.k === 'p') return it.due && it.due <= we ? 'week' : 'next'; var st = it.o.status || 'next'; return it.o.waiting && it.o.waiting.length && st !== 'doing' ? 'blocked' : st; };
    var cols = [['next','next'],['week','this week'],['doing','doing'],['blocked','blocked'],['done','done this week']];
    h += '<div class="tboard">' + cols.map(function(c){
      var its = items.filter(function(it){ return stOf(it) === c[0]; }).sort(sortIt);
      return '<div class="tcol" data-dcol="status:' + c[0] + '"><h3><span class="lab">' + c[1] + '</span><span class="mute">' + its.length + '</span></h3>' + its.map(function(it){ return tcard(it, 'status'); }).join('') + (c[0] === 'week' && W() ? taddBox('week') : '') + '</div>';
    }).join('') + '</div>';
  } else if (mode === 'list'){
    h += '<div class="tlist">' + DATECOLS.map(function(c){
      var its = items.concat(ents).filter(function(it){ return bucket(it) === c[0] && (!it.done || c[0] === 'today' || it.k === 'p'); }).sort(sortIt);
      if (!its.length && c[0] !== 'today') return '';
      var shut = c[0] === 'nodate' && !S.open['tl:nodate'];
      return '<div class="tsec" data-dcol="date:' + c[0] + '"><div class="tsh"><span class="lab' + (c[0] === 'late' ? ' red' : '') + '">' + c[1] + '</span>' + (c[0] === 'nodate' ? '<button type="button" class="tb" data-act="tlopen" data-v="nodate">' + its.length + (shut ? ', show' : ', hide') + '</button>' : '<span class="mute">' + its.length + '</span>') + '</div>'
        + (shut ? '' : its.map(function(it){ return tcard(it, 'list'); }).join('')) + (c[0] === 'today' && W() ? taddBox('today') : '') + '</div>';
    }).join('') + '</div>';
  } else {
    h += '<div class="tboard">' + DATECOLS.map(function(c){
      var its = items.concat(ents).filter(function(it){ return bucket(it) === c[0] && (!it.done || c[0] === 'today'); }).sort(sortIt);
      var more = c[0] === 'nodate' && its.length > 12 && !S.open['tl:nodate'] ? its.length - 12 : 0;
      return '<div class="tcol' + (c[0] === 'today' ? ' tnow' : '') + '" data-dcol="date:' + c[0] + '"><h3><span class="lab' + (c[0] === 'late' ? ' red' : '') + '">' + c[1] + '</span><span class="mute">' + its.length + '</span></h3>'
        + (more ? its.slice(0, 12) : its).map(function(it){ return tcard(it, 'date'); }).join('')
        + (more ? '<button type="button" class="tb tmore" data-act="tlopen" data-v="nodate">and ' + more + ' more</button>' : '')
        + (c[0] === 'today' && W() ? taddBox('today') : '') + '</div>';
    }).join('') + '</div>';
  }
  return h;
}
// the old "my day" list becomes private tasks for today, once
function migrateDay(){
  if (S.phase !== 'ready' || S.dayMig || !S.me || !S.prefs || S.prefsFailed || S.prefs.dayMigrated || !S.got.personal) return; S.dayMig = true;
  var d = S.prefs.day || {}; (d.items || []).forEach(function(x){ if (!x.task && !x.done && x.t) DB.set('personal', uid('q'), {name:String(x.t).slice(0, 200), due:today(), done:false, notes:'from my day', created:today()}); });
  savePref('dayMigrated', true);
}
function taddBox(where){ return '<div class="tadd"><input data-in="tadd" data-v="' + where + '" type="text" placeholder="+ add ' + (where === 'today' ? 'for today' : 'for this week') + '" aria-label="add a task"></div>'; }
function taskComments(id){
  var key = 'r-tasks-' + id, cm = D.comments || {}, roots = Object.keys(cm).filter(function(k){ var c = cm[k]; return c && !c.root && c.target && c.target.key === key; });
  var out = []; roots.forEach(function(r){ out.push(Object.assign({id:r}, cm[r])); Object.keys(cm).forEach(function(k){ if (cm[k].root === r) out.push(Object.assign({id:k}, cm[k])); }); });
  return out.sort(function(a, b){ return String(a.at).localeCompare(String(b.at)); });
}
// one card: a task, a personal task, or a dated entry (call, recurring deadline, grant)
function tcard(it, mode){
  var t0 = today(), o = it.o, key = 'card:' + it.id, op = !!S.open[key], late = !it.done && it.due && it.due < t0;
  var dueTxt = it.due ? (it.due === t0 ? 'today' : fmtDay(it.due)) : '';
  if (it.k === 'e'){
    var x = o, tick = x.kind === 'recurring' ? '<button type="button" class="chk" data-act="rtick" data-id="' + esc(x.id) + '" data-due="' + esc(x.d) + '" aria-pressed="false" aria-label="done"></button>' : '<span class="tdot ty-' + esc(x.type) + '" aria-hidden="true"></span>';
    return '<div class="tcard tent' + (mode === 'list' ? ' trow' : '') + '">' + tick + '<div class="tt"><button type="button" class="tnm" data-act="goto"' + A(x.kind, x.id) + '>' + esc(x.name) + '</button><div class="tmeta"><span>' + esc(x.type === 'project' ? 'date' : (TYPE_L[x.type] || x.type)) + '</span>' + (x.sub ? '<span>' + esc(x.sub) + '</span>' : '') + '<span class="' + (x.d < t0 ? 'red' : '') + '">' + esc(x.end && x.end !== x.d ? fmtRange(x.d, x.end) : (x.d === t0 ? 'today' : fmtDay(x.d))) + '</span>' + callLink(x) + '</div></div></div>';
  }
  if (it.k === 'p'){
    return '<div class="tcard tpers' + (it.done ? ' tdone' : '') + (op ? ' topen' : '') + (mode === 'list' ? ' trow' : '') + '"' + (W() ? ' draggable="true"' : '') + ' data-pid="' + esc(it.id) + '"><button type="button" class="chk" data-act="pertick" data-id="' + esc(it.id) + '" aria-pressed="' + it.done + '" aria-label="' + (it.done ? 'not done' : 'done') + '"></button>'
      + '<div class="tt"><button type="button" class="tnm" data-act="topen" data-id="' + esc(it.id) + '">' + esc(o.name) + '</button><div class="tmeta"><span>personal, only you</span>' + (dueTxt ? '<span class="' + (late ? 'red' : '') + '">' + esc(dueTxt) + '</span>' : '') + '</div>'
      + (op ? '<div class="tex">' + (o.notes ? '<div class="mute">' + esc(o.notes) + '</div>' : '') + tdueChips('pdue', it.id) + '<input class="tline" data-in="pline" data-id="' + esc(it.id) + '" placeholder="a note, or ^fri to move it" aria-label="note or change"><button type="button" class="tb" data-act="perrm" data-id="' + esc(it.id) + '">delete</button></div>' : '')
      + '</div></div>';
  }
  var t = o, others = [t.owner].concat(t['with'] || []).filter(function(x){ return x && x !== S.me && D.people[x]; }), cms = taskComments(t.id);
  var st = t.isOpen && (t.status === 'doing' || t.status === 'blocked' || (t.waiting || []).length) ? (t.status === 'doing' ? 'doing' : 'waiting') : '';
  var h = '<div class="tcard' + (it.done ? ' tdone' : '') + (op ? ' topen' : '') + (mode === 'list' ? ' trow' : '') + '"' + (W() ? ' draggable="true"' : '') + ' data-tid="' + esc(t.id) + '">'
    + '<button type="button" class="chk" data-act="tcheck" data-id="' + esc(t.id) + '" aria-pressed="' + it.done + '" aria-label="' + (it.done ? 'not done' : 'done') + '"></button>'
    + '<div class="tt"><button type="button" class="tnm" data-act="topen" data-id="' + esc(t.id) + '">' + esc(t.name) + '</button>'
    + '<div class="tmeta">' + pathHtml(t.project, t.branch) + (dueTxt && mode !== 'nodue' ? '<span class="' + (late ? 'red' : '') + '">' + esc(dueTxt) + '</span>' : '') + (st && mode !== 'status' ? '<span>' + st + '</span>' : '') + (t.priority === 'high' ? '<span class="red">high</span>' : '') + (others.length ? '<span class="tppl">' + others.map(function(x){ return dot(x) + esc(first(pname(x))); }).join(' ') + '</span>' : '') + (cms.length ? '<span class="tcm">' + cms.length + ' comment' + (cms.length === 1 ? '' : 's') + '</span>' : '') + '</div>';
  if (op){
    h += '<div class="tex">' + (t.notes ? '<div class="tnotes">' + esc(t.notes).replace(/\n/g, '<br>') + '</div>' : '')
      + ((t.waitsFor || []).length ? '<div class="mute">waits for: ' + t.waitsFor.map(function(x){ return D.tasks[x] ? esc(D.tasks[x].name) : ''; }).filter(Boolean).join('; ') + '</div>' : '')
      + (cms.length ? '<div class="tcms">' + cms.slice(-6).map(function(c){ return '<div class="tcmi">' + (window.fsAvatar ? window.fsAvatar(c.by, 16) : '') + '<div><span class="mute">' + esc(first(pname(c.by) || c.by)) + '</span> ' + esc(c.body) + '</div></div>'; }).join('') + '</div>' : '')
      + (W() ? tdueChips('tdue', t.id) + '<div class="tchips">' + [['next','next'],['week','this week'],['doing','doing'],['blocked','blocked']].map(function(x){ return '<button type="button" class="chip" data-act="tstat" data-id="' + esc(t.id) + '" data-v="' + x[0] + '" aria-pressed="' + (t.status === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'
        + '<input class="tline" data-in="tline" data-id="' + esc(t.id) + '" placeholder="comment; ^fri @isa !high #doing change the task" aria-label="comment or change">'
        + '<div class="tacts"><button type="button" class="tb" data-act="task2ai" data-id="' + esc(t.id) + '" title="send what you wrote to function-system, which proposes the changes in words">ask function-system</button><button type="button" class="tb" data-act="edit"' + A('tasks', t.id) + ' data-goto="tasks">all fields</button></div>' : '')
      + '</div>';
  }
  return h + '</div></div>';
}
function tdueChips(act, id){ var t0 = today(), fri = addDays(monday(t0), 4), nm = addDays(monday(t0), 7); return '<div class="tchips">' + [['today', t0], ['tomorrow', addDays(t0, 1)], ['friday', fri >= t0 ? fri : addDays(fri, 7)], ['next week', nm], ['no date', '']].map(function(x){ return '<button type="button" class="chip" data-act="' + act + '" data-id="' + esc(id) + '" data-v="' + x[1] + '">' + x[0] + '</button>'; }).join('') + '</div>'; }
// a line typed on a card: ^date @person !priority #status change the task, the rest is a comment
function applyLine(id, text){
  var t = D.tasks[id]; if (!t) return;
  var s = String(text || ''), patch = {}, msg = [];
  var md = s.match(/(?:^|\s)\^(\S+(?:\s(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*)?)/i);
  if (md){ var dd = md[1] === '-' || md[1] === 'none' ? '' : parseDate(md[1]); if (dd || md[1] === '-' || md[1] === 'none'){ patch.due = dd; msg.push(dd ? 'due ' + fmtDay(dd) : 'no date'); s = s.replace(md[0], ' '); } }
  var mr = s.match(/(?:^|\s)!(high|h|medium|med|m|low|l)\b/i); if (mr){ var r = mr[1].toLowerCase()[0]; patch.priority = r === 'h' ? 'high' : r === 'l' ? 'low' : 'medium'; msg.push(patch.priority); s = s.replace(mr[0], ' '); }
  var ms = s.match(/(?:^|\s)#(done|fatto|doing|blocked|next|week)\b/i); if (ms){ var sv = ms[1].toLowerCase(); sv = sv === 'fatto' ? 'done' : sv; patch.status = sv; if (sv === 'done') patch.doneOn = today(); msg.push(sv === 'week' ? 'this week' : sv); s = s.replace(ms[0], ' '); }
  var mh = s.match(/(?:^|\s)(\d+(?:[.,]\d+)?)\s?h\b/i); if (mh){ patch.mode = 'hours'; patch.est = parseFloat(mh[1].replace(',', '.')); msg.push(patch.est + ' h of work'); s = s.replace(mh[0], ' '); }
  var mt = s.match(/(?:^|\s)(\d{1,2})[:.](\d{2})\b/); if (mt && +mt[1] < 24 && +mt[2] < 60){ patch.mode = 'reminder'; patch.time = ('0' + mt[1]).slice(-2) + ':' + mt[2]; msg.push('reminder at ' + patch.time); s = s.replace(mt[0], ' '); }
  var mo = s.match(/(?:^|\s)#(todo|to-do|reminder)\b/i); if (mo){ patch.mode = /rem/i.test(mo[1]) ? 'reminder' : 'todo'; msg.push(patch.mode === 'todo' ? 'to-do' : 'reminder'); s = s.replace(mo[0], ' '); }
  var wi = (t['with'] || []).slice(), re = /(?:^|\s)@([\wÀ-ſ.\-]+)/g, m2;
  while ((m2 = re.exec(s))){ var q = m2[1].toLowerCase(); var hit = peopleSorted().filter(function(p){ return p.id === q || first(p.name).normalize('NFD').replace(/[̀-ͯ]/g, '') === q.normalize('NFD').replace(/[̀-ͯ]/g, '') || first(p.name).indexOf(q) === 0; })[0]; if (hit && hit.id !== t.owner && wi.indexOf(hit.id) < 0){ wi.push(hit.id); msg.push('with ' + first(hit.name)); } }
  if (wi.length !== (t['with'] || []).length) patch['with'] = wi;
  if (Object.keys(patch).length) DB.patch('tasks', id, patch);
  var rest = s.replace(/\s+/g, ' ').trim(), body = rest || (msg.length ? 'changed: ' + msg.join(', ') : '');
  if (body){
    var roots = taskComments(id).filter(function(c){ return !c.root; }), mentions = [];
    String(text).replace(/@([\w.\-]+)/g, function(_, n){ peopleSorted().forEach(function(p){ if ((p.id === n.toLowerCase() || first(p.name) === n.toLowerCase()) && mentions.indexOf(p.id) < 0) mentions.push(p.id); }); });
    var c = {body:rest ? rest + (msg.length ? ' (' + msg.join(', ') + ')' : '') : body, by:S.me, at:new Date().toISOString(), mentions:mentions};
    if (roots.length) c.root = roots[roots.length - 1].id; else c.target = {key:'r-tasks-' + id, ctx:'tasks', view:'tasks', rx:0.6, ry:0.5, label:t.name};
    DB.set('comments', uid('m'), c);
  }
  S.notice = msg.length ? 'changed: ' + msg.join(', ') + '.' : '';
}
function moveTo(kind, id, col){
  var t0 = today(), mon = monday(t0), we = addDays(mon, 6), parts = col.split(':'), axis = parts[0], v = parts[1];
  var cur = kind === 't' ? D.tasks[id] : D.personal[id]; if (!cur) return;
  if (axis === 'date'){
    var due = cur.due || '', nd = null;
    if (v === 'today') nd = t0; else if (v === 'nodate') nd = ''; else if (v === 'week'){ nd = due > t0 && due <= we ? due : (addDays(t0, 1) <= we ? addDays(t0, 1) : we); } else if (v === 'later'){ nd = due > we ? due : addDays(we, 1); }
    if (nd === null || nd === due) return;
    if (kind === 't') DB.patch('tasks', id, {due:nd}); else perPatch(id, {due:nd});
  } else {
    if (kind === 'p'){ if (v === 'done') perPatch(id, {done:true, doneOn:t0}); return; }
    if (v === 'done') setTaskStatus(id, 'done'); else DB.patch('tasks', id, {status:v, doneOn:'', review:false});
  }
}
(function(){
  var drag = null;
  document.addEventListener('dragstart', function(ev){ var c = ev.target.closest && ev.target.closest('[data-tid],[data-pid]'); if (!c || S.view !== 'today') return; drag = c.dataset.tid ? ['t', c.dataset.tid] : ['p', c.dataset.pid]; try { ev.dataTransfer.setData('text/plain', drag[1]); ev.dataTransfer.effectAllowed = 'move'; } catch (e) {} c.classList.add('tdrag'); });
  document.addEventListener('dragend', function(ev){ var c = ev.target.closest && ev.target.closest('.tdrag'); if (c) c.classList.remove('tdrag'); [].forEach.call(document.querySelectorAll('.tover'), function(e){ e.classList.remove('tover'); }); drag = null; });
  document.addEventListener('dragover', function(ev){ if (!drag) return; var col = ev.target.closest && ev.target.closest('[data-dcol]'); [].forEach.call(document.querySelectorAll('.tover'), function(e){ if (e !== col) e.classList.remove('tover'); }); if (col && col.dataset.dcol !== 'date:late'){ ev.preventDefault(); col.classList.add('tover'); } });
  document.addEventListener('drop', function(ev){ if (!drag) return; var col = ev.target.closest && ev.target.closest('[data-dcol]'); if (!col) return; ev.preventDefault(); var d = drag; drag = null; moveTo(d[0], d[1], col.dataset.dcol); schedule(); });
})();

function viewCalendar(){
  var t0 = today(), mon = monday(t0), weeks = 8, end = addDays(mon, weeks * 7 - 1), p = effPerson();
  var all = entries(mon, end, p);
  var h = '<div class="h"><h1>calendar</h1><div class="filters" role="group" aria-label="calendar mode">'
    + '<button type="button" class="fb" data-act="cmode" data-v="timeline" aria-pressed="' + (S.f.cmode === 'timeline') + '">timeline</button>'
    + '<button type="button" class="fb" data-act="cmode" data-v="list" aria-pressed="' + (S.f.cmode === 'list') + '">list</button></div>'
    + (W() ? '<button type="button" class="tb p end" data-act="new" data-kind="events">+ add entry</button>' : '') + '</div>'
    + '<div class="fbar"><span class="grp">' + personFilter(p).replace('class="filters"', 'class="filters" style="gap:0"') + '</span></div>'
    + '<div class="legend">' + [['deadline','deadline'],['grant','grant'],['release','release'],['delivery','delivery'],['travel','travel'],['event','project / event']].map(function(x){ return '<span><span class="sq ty-' + x[0] + '" aria-hidden="true"></span>' + x[1] + '</span>'; }).join('') + '</div>';
  h += newForm('events', 'entry');
  if (S.f.cmode === 'timeline') h += timeline(mon, weeks, p);
  h += polls();
  /* list by week */
  var past = entries(addDays(t0, -60), addDays(t0, -1), p).filter(function(x){ return (x.kind === 'tasks') || (x.kind === 'recurring' && !x.done && x.d >= addDays(t0, -7)) || (x.kind === 'grants'); });
  var lst = all.filter(function(x){ return (x.end || x.d) >= t0; });
  if (past.length) h += gh('overdue', past.length, 'late') + '<div class="lst">' + past.map(listItem).join('') + '</div>';
  for (var i = 0; i < weeks; i++){
    var ws = addDays(mon, i * 7), wend = addDays(ws, 6);
    var wk = lst.filter(function(x){ var s = x.d < ws ? ws : x.d; return s >= ws && s <= wend && !(x.d < ws && i > 0 && x.d >= mon); });
    if (!wk.length) continue;
    h += gh((i === 0 ? 'this week \u00b7 ' : i === 1 ? 'next week \u00b7 ' : '') + fmtRange(ws, wend), wk.length) + '<div class="lst">' + wk.map(listItem).join('') + '</div>';
  }
  if (!lst.length && !past.length) h += empty('no dates in the next eight weeks.');
  /* recurring rules */
  var rs = list('recurring').sort(function(a,b){ return String(a.name).localeCompare(b.name); });
  h += gh('recurring', rs.length, '', W() ? '<button type="button" class="act" data-act="new" data-kind="recurring">+ add recurring</button>' : '') + newForm('recurring', 'recurring deadline');
  rs.forEach(function(r){
    if (S.edit && S.edit.kind === 'recurring' && S.edit.id === r.id){ h += editBlock(r.name); return; }
    var nx = recOccurrences(r, t0, addDays(t0, 62))[0];
    h += '<div class="item' + (r.paused ? ' done' : '') + '" id="r-recurring-' + esc(r.id) + '"><div class="row"><button type="button" class="n" data-act="edit"' + A('recurring', r.id) + '>' + esc(r.name) + '</button>'
      + '<span class="c-p" style="flex-basis:260px">' + esc(rhythmText(r)) + '</span><span class="c-o">' + (r.owner ? who(owners(r)) : '<span class="mute">everyone</span>') + '</span>'
      + '<span class="c-d">' + (r.paused ? 'paused' : nx ? fmtDay(nx.deliver) : '') + '</span>'
      + '<span class="sub">' + esc(rhythmText(r)) + (nx ? ' \u00b7 next ' + fmtDay(nx.deliver) : '') + '</span></div></div>';
  });
  if (!rs.length) h += empty('none yet.');
  return h;
}
function listItem(x){
  if (x.hidden) return '<div class="li bg-' + x.type + '"><span class="when">' + (x.end && x.end !== x.d ? fmtRange(x.d, x.end) : fmtDay(x.d)) + '</span><span class="ty tc-' + x.type + '">' + esc(TYPE_L[x.type] || x.type) + '</span><span class="n static"><span class="hid" aria-hidden="true">' + blurText(24) + '</span></span><span class="c-o"></span></div>';
  var late = x.d < today() && !x.done;
  var tick = x.tick && W() ? '<button type="button" class="tick" data-act="rtick"' + A('recurring', x.id) + ' data-due="' + esc(x.due) + '" title="' + (x.done ? 'not delivered' : 'mark delivered') + '">' + (x.done ? '\u25cf' : '\u25cb') + '</button>' : '';
  var call = callLink(x);
  return '<div class="li bg-' + x.type + (x.done ? ' isdone' : '') + '"><span class="when' + (late ? ' blue' : '') + '">' + (x.end && x.end !== x.d ? fmtRange(x.d, x.end) : fmtDay(x.d)) + '</span>'
    + '<span class="ty tc-' + x.type + '">' + esc(x.type === 'project' ? 'project' : TYPE_L[x.type] || x.type) + '</span>'
    + '<span class="n" style="cursor:default"><button type="button" class="n" style="display:inline;font-size:inherit;font-weight:inherit" data-act="goto"' + A(x.kind, x.id) + '>' + esc(x.name) + '</button>' + call + tick + '</span>'
    + '<span class="c-o">' + (x.who.length ? who(x.who) : '<span class="mute">everyone</span>') + '</span>'
    + '<button type="button" class="cal" data-act="ics"' + A(x.kind, x.id) + (x.due ? ' data-due="' + esc(x.due) + '"' : '') + ' aria-label="add to calendar">cal</button></div>';
}
function timeline(mon, weeks, p){
  var end = addDays(mon, weeks * 7 - 1), t0 = today();
  function col(d){ return Math.max(0, Math.min(weeks - 1, Math.floor(dayDiff(d, mon) / 7))); }
  var rows = [];
  list('projects').forEach(function(x){
    if (x.stage === 'done' || x.stage === 'parked' || !x.target || x.target < t0 || !matchPerson(x, p)) return;
    var st = x.target > end ? end : x.target;
    rows.push({sort:x.target, hidden:!!x._hidden, lab:x.name, sub:bname(x.branch), kind:'projects', id:x.id, a:0, b:col(st), type:'project', text:(x.stage || '') + ' \u2192 ' + fmtDate(x.target)});
  });
  entries(mon, end, p, {noRecurring:true}).forEach(function(x){
    if (x.kind === 'projects') return;
    var a = col(x.d < mon ? mon : x.d), b = col(x.end || x.d);
    var text = x.type === 'grant' ? 'due ' + fmtDate(x.d) : x.end && x.end !== x.d ? fmtRange(x.d, x.end) : (x.type === 'release' ? 'out ' : '\u2192 ') + fmtDate(x.d);
    rows.push({sort:x.d, hidden:!!x.hidden, lab:x.name, sub:x.type === 'deadline' ? (pjname(D.tasks[x.id] && D.tasks[x.id].project) || 'task') : x.type, kind:x.kind, id:x.id, a:a, b:b, type:x.type, text:text});
  });
  rows.sort(function(x,y){ return x.sort.localeCompare(y.sort) || String(x.lab).localeCompare(String(y.lab)); });
  var h = '<h2 class="gh">timeline \u00b7 ' + MON[+mon.split('-')[1]-1] + ' \u2013 ' + MON[+end.split('-')[1]-1] + '</h2><div class="tl-wrap"><div class="tl">';
  var nowLeft = 'calc(220px + (100% - 220px) * ' + (dayDiff(t0, mon) / (weeks * 7)).toFixed(4) + ')';
  h += '<div class="now" aria-hidden="true" style="left:' + nowLeft + '"></div>';
  h += '<div class="tr head"><span></span>' + Array.apply(null, Array(weeks)).map(function(_, i){ var d = addDays(mon, i * 7); var p2 = d.split('-'); return '<span' + (i === 0 ? ' class="blue"' : '') + '>' + (+p2[2]) + (i === 0 || +p2[2] <= 7 ? ' ' + MON[+p2[1]-1] : '') + '</span>'; }).join('') + '</div>';
  rows.forEach(function(r){
    if (r.hidden){ h += '<div class="tr"><span class="lab"><span class="hid" aria-hidden="true">' + blurText(18) + '</span></span><div class="bar ty-' + r.type + '" style="grid-column:' + (r.a + 2) + ' / ' + (r.b + 3) + '"><span class="hid" aria-hidden="true">' + blurText(6) + '</span></div></div>'; return; }
    h += '<div class="tr"><button type="button" class="lab" data-act="goto"' + A(r.kind, r.id) + ' title="' + esc(r.lab) + '">' + esc(shorten(r.lab, 34)) + ' <span class="mute">\u00b7 ' + esc(r.sub || '') + '</span></button>'
      + '<div class="bar ty-' + r.type + '" style="grid-column:' + (r.a + 2) + ' / ' + (r.b + 3) + '">' + esc(r.text) + '</div></div>';
  });
  list('recurring').forEach(function(r){
    if (r.paused || (p && r.owner && !matchPerson(r, p))) return;
    var occ = recOccurrences(r, mon, end).filter(function(o){ return o.due >= mon && o.due <= end; });
    if (!occ.length) return;
    h += '<div class="tr"><button type="button" class="lab" data-act="goto"' + A('recurring', r.id) + '>' + esc(shorten(r.name, 30)) + ' <span class="mute">\u00b7 ' + esc(r.cadence === 'weekly' ? 'every ' + WD[+r.weekday || 0] : r.cadence) + '</span></button>'
      + occ.map(function(o){ return '<span class="pip ' + (recIsRelease(r) ? 'ty-release' : 'ty-deadline') + '" aria-hidden="true" style="grid-column:' + (col(o.due) + 2) + ';grid-row:1"></span>'; }).join('') + '</div>';
  });
  if (!rows.length) h += '<div class="tr"><span class="lab mute">nothing dated in these weeks</span></div>';
  return h + '</div></div>';
}
function polls(only){
  var ps = (only ? pollsToVote() : list('polls')).filter(function(x){ return !x.closed; }).sort(function(a,b){ return String(a.closes || '').localeCompare(String(b.closes || '')); });
  if (only && !ps.length) return '';
  var h = only ? gh('your vote is needed', ps.length, 'late') : gh('date polls', ps.length, '', W() ? '<button type="button" class="act" data-act="new" data-kind="polls">+ propose dates</button>' : '') + newForm('polls', 'date poll');
  if (!only && !ps.length && !(S.edit && S.edit.kind === 'polls')) h += empty('no open polls. propose dates when a meeting or a shoot needs several people.');
  ps.forEach(function(pl){
    var voters = {}; (pl.options || []).forEach(function(o){ (o.votes || []).forEach(function(v){ voters[v] = 1; }); });
    var max = Math.max.apply(null, (pl.options || []).map(function(o){ return (o.votes || []).length; }).concat([0]));
    var invited = pl['with'] || [], missing = invited.filter(function(v){ return !voters[v]; }), mustVote = S.me && !voters[S.me] && (invited.indexOf(S.me) >= 0 || (!invited.length && pl.by !== S.me));
    h += '<div class="poll' + (mustVote ? ' mine' : '') + '" id="' + (only ? 'vote-' : 'poll-') + esc(pl.id) + '"><div class="ph"><span class="t">' + esc(pl.name) + '</span><span class="m">proposed by ' + esc(pname(pl.by) || memberName(pl._by)) + ' \u00b7 ' + Object.keys(voters).length + ' voted' + (pl.closes ? ' \u00b7 closes ' + fmtDay(pl.closes) : '') + (pl.dur ? ' \u00b7 ' + (+pl.dur >= 60 ? (+pl.dur / 60) + 'h' : pl.dur + ' min') : '') + (pl.meet === 'yes' ? ' \u00b7 google meet' : '') + '</span>'
      + (invited.length ? '<span class="m">invited: ' + invited.map(function(v){ return dot(v) + esc(pname(v)) + (voters[v] ? '' : ' <span class="mute">(not yet)</span>'); }).join(', ') + '</span>' : '')
      + (mustVote ? '<span class="m blue">your vote is missing: tick every option that works for you.</span>' : '') + '</div><div class="opts">'
      + (pl.options || []).map(function(o, i){
        var vs = o.votes || [], mine = vs.indexOf(S.me) >= 0;
        return '<div class="o"><span class="d">' + esc(o.date ? fmtDay(o.date) : o.label) + (o.time ? ' <span class="mute">' + esc(o.time) + '</span>' : '') + '</span><span class="v">' + (vs.length ? vs.map(function(v){ return '<span class="who">' + dot(v) + esc(pname(v)) + '</span>'; }).join('') : '<span style="color:var(--faint)">no votes yet</span>') + '</span>'
          + '<span class="k' + (vs.length && vs.length === max ? ' blue' : '') + '">' + vs.length + (vs.length === 1 ? ' vote' : ' votes') + '</span>'
          + (W() && S.me ? tb('vote', mine ? 'works for me \u2713' : 'works for me', A('polls', pl.id) + ' data-i="' + i + '"', mine ? 'p' : '') : '') + '</div>';
      }).join('') + '</div>'
      + (W() ? '<div class="acts" style="padding-top:8px">' + (pl.by === S.me || S.isAdmin ? tb('closepoll', pl.meet === 'yes' ? 'close and schedule the meet' : 'close poll and add winner to calendar', A('polls', pl.id), 'p') : '') + delBtn('polls', pl.id) + '</div>' : '') + '</div>';
  });
  return h;
}

function viewProjects(){
  var T = tasksModel(), show = S.f.pshow, all = list('projects');
  var byP = {}; T.forEach(function(t){ if (t.project) (byP[t.project] = byP[t.project] || []).push(t); });
  var act = all.filter(function(p){ return p.stage !== 'done' && p.stage !== 'parked'; });
  var vis = function(p){ return show === 'all' || (show === 'active' ? (p.stage !== 'done' && p.stage !== 'parked') : p.stage === show); };
  var kids = function(id){ return all.filter(function(p){ return p.parent === id; }); };
  var into = function(id){ return all.filter(function(p){ return (p.also || []).indexOf(id) >= 0; }); };
  var shown = function(p, d){ d = d || 0; if (d > 4) return false; return vis(p) || kids(p.id).concat(into(p.id)).some(function(x){ return shown(x, d + 1); }); };
  var order = function(a, b){ return (isGroup(b) ? 1 : 0) - (isGroup(a) ? 1 : 0) || STAGES.indexOf(a.stage) - STAGES.indexOf(b.stage) || String(a.name).localeCompare(b.name); };
  var h = '<div class="h"><h1>projects</h1><span class="count">' + act.length + ' active in ' + Object.keys(D.branches).length + ' families</span>'
    + '<div class="filters">' + [['active','active'],['parked','parked'],['done','done'],['all','all']].map(function(x){ return '<button type="button" class="fb" data-act="fset" data-k="pshow" data-v="' + x[0] + '" aria-pressed="' + (show === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'
    + (W() ? '<button type="button" class="tb p end" data-act="new" data-kind="projects">+ add project</button>' : '') + '</div>';
  h += newForm('projects', 'project');
  var row = function(p, depth, ctx, from){
    if (p._hidden) return hiddenRow('projects', {date:p.target ? fmtDate(p.target) : '', status:p.stage || ''});
    if (S.edit && S.edit.kind === 'projects' && S.edit.id === p.id && !from) return editBlock(p.name);
    var ts = byP[p.id] || [], n = ts.filter(function(t){ return t.isOpen; }).length, key = 'projects:' + p.id, op = !!S.open[key], grp = isGroup(p);
    var soon = p.target && dayDiff(p.target) <= 7 && dayDiff(p.target) >= 0;
    var mark = from ? '<span class="pshare" title="shared from ' + esc(bname(projHome(p))) + '">from ' + esc(famLabel(projHome(p)) || 'elsewhere') + '</span>'
      : ((p.also || []).length ? '<span class="pshare">also in ' + esc((p.also || []).map(function(x){ return D.branches[x] ? D.branches[x].name : (D.projects[x] ? D.projects[x].name : ''); }).filter(Boolean).join(', ')) + '</span>' : '');
    var out = '<div class="item' + (p.stage === 'done' ? ' done' : '') + (grp ? ' pgroup' : '') + (depth ? ' pd' + Math.min(depth, 2) : '') + '" id="r-projects-' + esc(p.id) + (ctx ? '--' + esc(ctx) : '') + '"><div class="row">'
      + '<button type="button" class="n" data-act="toggle" data-key="' + esc(key) + '" aria-expanded="' + op + '" style="flex-basis:300px">' + esc(p.name) + (grp ? '<span class="pcount">' + (kids(p.id).length + into(p.id).length) + '</span>' : '') + lockTag(p) + mark + '</button>'
      + '<span class="c-ph">' + esc(grp && !p.stage ? 'group' : (p.stage || '')) + '</span><span class="c-o">' + (p.owner ? who([p.owner]) : '<span class="mute">nobody</span>') + '</span>'
      + '<span class="c-d' + (soon ? ' blue' : '') + '">' + (p.target ? fmtDate(p.target) : '—') + '</span><span class="c-num">' + n + '</span>'
      + '<span class="sub">' + esc(p.stage || '') + ' · ' + (p.owner ? dot(p.owner) + esc(pname(p.owner)) + ' · ' : '') + n + ' open' + (p.target ? ' · ' + fmtDate(p.target) : '') + '</span></div>'
      + (op ? projectPanel(p, ts) : '') + '</div>';
    if (grp && depth < 3) kids(p.id).concat(into(p.id).filter(function(x){ return x.parent !== p.id; })).filter(function(x){ return shown(x); }).sort(order).forEach(function(x){ out += row(x, depth + 1, (ctx || '') + 'g' + p.id, x.parent !== p.id); });
    return out;
  };
  h += '<div class="colh"><span style="flex:1 1 300px">project</span><span style="flex:0 1 130px">phase</span><span style="flex:0 1 130px">owner</span><span style="flex:0 0 88px;text-align:right">date</span><span style="flex:0 0 80px;text-align:right">open tasks</span></div>';
  branchesSorted().concat([{id:'', name:'unsorted', team:[]}]).forEach(function(b){
    var top = all.filter(function(p){ return projHome(p) === b.id && !(p.parent && D.projects[p.parent]); });
    var shared = b.id ? all.filter(function(p){ return (p.also || []).indexOf(b.id) >= 0 && projHome(p) !== b.id; }) : [];
    var items = top.filter(function(p){ return shown(p); }).sort(order), sh = shared.filter(function(p){ return shown(p); }).sort(order);
    if (!b.id && !items.length) return;
    var fold = 'fam:' + b.id, closed = !!S.open['famc:' + b.id];
    var team = (b.team || []).filter(function(x){ return D.people[x]; });
    h += '<h2 class="gh fam"><button type="button" class="famt" data-act="famfold" data-id="' + esc(b.id) + '" aria-expanded="' + !closed + '">' + (b.glyph ? '<span class="pg">' + esc(b.glyph) + '</span>' : '') + esc(b.name) + '</button> — ' + (items.length + sh.length)
      + (team.length ? '<span class="team">' + team.map(function(x){ return '<span class="who">' + dot(x) + esc(pname(x)) + '</span>'; }).join('') + '</span>' : '') + '</h2>';
    if (closed) return;
    if (b.id) h += famCard(b);
    items.forEach(function(p){ h += row(p, 0, '', false); });
    sh.forEach(function(p){ h += row(p, 0, 'f' + b.id, true); });
    if (!items.length && !sh.length && b.id) h += '<p class="mute" style="margin:6px 0 18px;font-size:13px">no ' + (show === 'all' ? '' : show + ' ') + 'projects here.</p>';
  });
  h += gh('families', Object.keys(D.branches).length, '', W() ? '<button type="button" class="act" data-act="new" data-kind="branches">+ add family</button>' : '') + newForm('branches', 'family');
  h += '<p class="mute" style="font-size:13px;margin:0 0 24px">each family is edited from its card above: description, sites, folders and documents, glyph and team.</p>';
  return h;
}
// the card at the head of a family: what it is, where it lives online, where its documents are
function famCard(b){
  if (S.edit && S.edit.kind === 'branches' && S.edit.id === b.id) return editBlock(b.name);
  var ls = list('links').filter(function(l){ return l.branch === b.id && !l.project && !l._hidden; });
  var sites = ls.filter(function(l){ return l.kind === 'site' || l.kind === 'account'; }), repos = ls.filter(function(l){ return l.kind === 'folder' || l.kind === 'document'; });
  var chans = list('docs_channels').filter(function(c){ return c.family === b.id || (c.project && famsOfProject(c.project).indexOf(b.id) >= 0); });
  var lk = function(l){
    if (S.edit && S.edit.kind === 'links' && S.edit.id === l.id) return '</div>' + editBlock(l.name) + '<div class="flinks">';
    return '<span class="fl1"><a class="lk" href="' + esc(safeUrl(l.url) || '#') + '" target="_blank" rel="noopener">' + esc(l.name) + ' ↗</a>' + (W() ? '<button type="button" class="tb fe" data-act="edit"' + A('links', l.id) + ' title="edit">edit</button>' : '') + '</span>';
  };
  var addForm = S.edit && S.edit.kind === 'links' && !S.edit.id && S.edit.d && S.edit.d.branch === b.id && !S.edit.d.project ? editBlock('new link for ' + b.name) : '';
  return '<div class="famc">'
    + '<textarea class="famd" id="famd-' + esc(b.id) + '" data-famdesc="' + esc(b.id) + '" rows="1" placeholder="what this family is, in a line or two"' + (W() ? '' : ' readonly') + '>' + esc(b.note || '') + '</textarea>'
    + '<div class="famr"><span class="fl">sites</span><div class="flinks">' + (sites.length ? sites.map(lk).join('') : '<span class="mute">none yet</span>') + (W() ? '<button type="button" class="tb" data-act="famlink" data-id="' + esc(b.id) + '" data-k="site">+ site</button>' : '') + '</div></div>'
    + '<div class="famr"><span class="fl">documents</span><div class="flinks">' + repos.map(lk).join('') + chans.map(function(c){ return '<span class="fl1"><button type="button" class="tb lk" data-act="famch" data-id="' + esc(c.id) + '">' + esc(c.name) + '</button><span class="mute"> in docs</span></span>'; }).join('') + (!repos.length && !chans.length ? '<span class="mute">none yet</span>' : '') + (W() ? '<button type="button" class="tb" data-act="famlink" data-id="' + esc(b.id) + '" data-k="folder">+ folder or document</button>' : '') + '</div></div>'
    + addForm
    + (W() ? '<div class="famr"><span class="fl"></span><div class="flinks"><button type="button" class="tb" data-act="edit"' + A('branches', b.id) + '>glyph, team, order</button></div></div>' : '')
    + '</div>';
}
function projectPanel(p, ts){
  var open = ts.filter(function(t){ return t.isOpen; }).sort(byTask), done = ts.filter(function(t){ return !t.isOpen; });
  var showDone = !!S.open['pdone:' + p.id];
  var h = '<div class="panel">';
  if (p.notes) h += '<p class="prose">' + esc(p.notes) + '</p>';
  var kv = [];
  if ((p['with'] || []).length) kv.push('with ' + who(p['with']));
  if ((p.format || []).length) kv.push('format <b>' + esc(p.format.join(', ')) + '</b>');
  if (safeUrl(p.link)) kv.push('<a class="ext" style="padding:0" href="' + esc(safeUrl(p.link)) + '" target="_blank" rel="noopener">link \u2197</a>');
  var gs = list('grants').filter(function(g){ return g.project === p.id; });
  gs.forEach(function(g){ kv.push('grant <button type="button" class="tb" style="padding:0" data-act="goto"' + A('grants', g.id) + '>' + esc(g.name) + '</button>'); });
  if (kv.length) h += '<div class="kv">' + kv.map(function(x){ return '<span>' + x + '</span>'; }).join('') + '</div>';
  h += '<div class="sublist">' + open.concat(showDone ? done : []).map(function(t){
    if (t._hidden) return '<div class="r"><span class="t"><span class="hid" aria-hidden="true">' + blurText(30) + '</span></span><span class="s">' + esc(STATUS_L[t.status] || '') + '</span><span class="d">' + (t.due ? fmtDate(t.due) : '\u2014') + '</span></div>';
    return '<div class="r"><button type="button" class="t" data-act="goto"' + A('tasks', t.id) + '>' + esc(t.name) + lockTag(t) + (owners(t).length ? ' <span class="mute">\u00b7 ' + owners(t).map(function(x){ return dot(x) + esc(pname(x)); }).join(' ') + '</span>' : '') + (t.waiting.length ? ' <span class="violet">\u00b7 waits for: ' + t.waiting.map(function(x){ return esc(shorten(D.tasks[x].name || 'a hidden task', 40)); }).join('; ') + '</span>' : '') + '</button>'
      + '<span class="s' + (t.status === 'doing' ? ' blue' : '') + '">' + esc(STATUS_L[t.status]) + '</span><span class="d">' + (t.due ? fmtDate(t.due) : '\u2014') + '</span></div>';
  }).join('') + (open.length ? '' : '<div class="r"><span class="t mute" style="cursor:default">no open tasks</span></div>') + '</div>';
  if (W()) h += '<div class="quick" style="border:0;padding:0"><label for="q-p-' + esc(p.id) + '">new</label><input id="q-p-' + esc(p.id) + '" data-in="quickp" data-id="' + esc(p.id) + '" type="text" placeholder="add a task to this project, enter to save"></div>';
  h += '<div class="acts">' + (W() ? tb('edit', 'edit project', A('projects', p.id), 'p') : '') + (done.length ? tb('toggle', showDone ? 'hide done' : 'show ' + done.length + ' done', ' data-key="pdone:' + esc(p.id) + '"') : '') + tb('toggle', 'close', ' data-key="projects:' + esc(p.id) + '"') + '</div>';
  return h + '</div>';
}

function viewTasks(){
  var T = tasksModel(), p = effPerson(), g = S.f.group, showDone = S.f.done;
  var ts = T.filter(function(t){ return matchPerson(t, p) && (!S.f.fam || t.fams.indexOf(S.f.fam) >= 0) && (showDone || t.isOpen); });
  var nOpen = T.filter(function(t){ return t.isOpen && matchPerson(t, p); }).length;
  var h = '<div class="h"><h1>tasks</h1><span class="count">' + nOpen + ' open</span>' + (W() ? '<button type="button" class="tb p end" data-act="new" data-kind="tasks">+ add with details</button>' : '') + '</div>';
  if (W()) h += '<div class="quick"><label for="quickadd">new</label><input id="quickadd" data-in="quick" type="text" value="' + esc(S.quick) + '" placeholder="add a task on the fly: name @project !priority ^due, enter to save" autocomplete="off"><span class="hint">' + esc(quickHint()) + '</span></div>';
  h += newForm('tasks', 'task');
  h += '<div class="fbar" style="padding-top:10px">'
    + '<span class="grp"><span class="lab">group</span>' + [['status','status'],['project','project'],['person','owner'],['branch','family']].map(function(x){ return '<button type="button" class="fb" data-act="fset" data-k="group" data-v="' + x[0] + '" aria-pressed="' + (g === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</span>'
    + '<span class="grp"><span class="lab">for</span><button type="button" class="fb" data-act="fperson" data-v="" aria-pressed="' + (!p) + '">all</button>' + peopleSorted().filter(function(x){ return x.status === 'core' || x.status === 'guest'; }).map(function(x){ return '<button type="button" class="fb" data-act="fperson" data-v="' + esc(x.id) + '" aria-pressed="' + (p === x.id) + '">' + dot(x.id) + esc(first(x.name)) + '</button>'; }).join('') + '</span>'
    + '<span class="grp"><span class="lab">family</span><select class="fsel" data-ch="ffam" aria-label="family">' + opt('', 'all', S.f.fam || '') + branchesSorted().map(function(b){ return opt(b.id, famLabel(b.id), S.f.fam || ''); }).join('') + '</select></span>'
    + '<span class="grp"><button type="button" class="fb" data-act="fset" data-k="done" data-v="' + (!showDone) + '" aria-pressed="' + showDone + '">show done</button></span></div>';
  h += '<div class="colh"><span style="flex:1 1 280px">task</span><span style="flex:0 1 160px">project</span><span style="flex:0 1 130px">owner</span><span style="flex:0 1 70px">priority</span><span style="flex:0 0 88px;text-align:right">due</span><span style="flex:0 0 96px;text-align:right">status</span></div>';
  var groups = [];
  if (g === 'status') STATUS.forEach(function(s){ groups.push([s[1], ts.filter(function(t){ return t.status === s[0]; }), s[0] === 'blocked' ? 'wait' : '']); });
  else if (g === 'branch') branchesSorted().concat([{id:'', name:'unsorted'}]).forEach(function(x){ groups.push([esc(x.id ? famLabel(x.id) : x.name), ts.filter(function(t){ return x.id ? t.fams.indexOf(x.id) >= 0 : !t.fams.length; })]); });
  else if (g === 'person') peopleSorted().concat([{id:'', name:'nobody'}]).forEach(function(x){ groups.push([(x.id ? dot(x.id) : '') + esc(first(x.name)), ts.filter(function(t){ return (D.people[t.owner] ? t.owner : '') === x.id; })]); });
  else {
    list('projects').sort(function(x,y){ return ((D.branches[x.branch] || {}).order || 99) - ((D.branches[y.branch] || {}).order || 99) || String(x.name).localeCompare(y.name); }).forEach(function(x){ groups.push([esc(x.name), ts.filter(function(t){ return t.project === x.id; })]); });
    groups.push(['no project', ts.filter(function(t){ return !D.projects[t.project]; })]);
  }
  var any = false;
  groups.forEach(function(gr){
    if (!gr[1].length) return; any = true;
    h += gh(gr[0], gr[1].length, gr[2]) + gr[1].sort(function(x,y){ return (x.isOpen ? 0 : 1) - (y.isOpen ? 0 : 1) || byTask(x,y); }).map(function(t){ return taskRow(t, {cols:'tasks'}); }).join('');
  });
  if (!any) h += empty(S.got.tasks ? 'no tasks match.' : 'loading.');
  return h;
}
/* quick add: name @project !priority ^due */
function parseQuick(s){
  var o = {name:s, project:'', priority:'medium', due:''};
  var mP = s.match(/(?:^|\s)@([^\s!^@]+)/), mR = s.match(/(?:^|\s)!(high|h|medium|med|m|low|l)\b/i), mD = s.match(/(?:^|\s)\^(\S+(?:\s(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*)?)/i);
  if (mP){ var q = mP[1].toLowerCase(); var hit = list('projects').filter(function(p){ return p.id === q; })[0] || list('projects').filter(function(p){ return p.stage !== 'done' && String(p.name).toLowerCase().replace(/\s+/g, '').indexOf(q.replace(/-/g, '')) === 0; })[0] || list('projects').filter(function(p){ return p.stage !== 'done' && String(p.name).toLowerCase().indexOf(q) >= 0; })[0]; if (hit) o.project = hit.id; }
  if (mR){ var r = mR[1].toLowerCase()[0]; o.priority = r === 'h' ? 'high' : r === 'l' ? 'low' : 'medium'; }
  if (mD) o.due = parseDate(mD[1]);
  o.name = s.replace(/(?:^|\s)@[^\s!^@]+/, ' ').replace(/(?:^|\s)![a-z]+\b/i, ' ').replace(/(?:^|\s)\^\S+(?:\s(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*)?/i, ' ').replace(/\s+/g, ' ').trim();
  return o;
}
function parseDate(s){
  s = String(s || '').toLowerCase().trim(); var t0 = today();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (s === 'today') return t0; if (s === 'tomorrow' || s === 'tmrw') return addDays(t0, 1);
  var wd = DOW.indexOf(s.slice(0, 3)); if (wd >= 0 && /^[a-z]+$/.test(s)){ var n = (wd - dow(t0) + 7) % 7 || 7; return addDays(t0, n); }
  var m = s.match(/^(\d{1,2})[\s\/.\-]?([a-z]{3})?[a-z]*[\s\/.\-]?(\d{1,2})?$/);
  if (m){ var day = +m[1], mon = m[2] ? MON.indexOf(m[2]) : (m[3] ? +m[3] - 1 : -1); if (mon < 0) return ''; var y = new Date().getFullYear(); var d = y + '-' + pad(mon + 1) + '-' + pad(day); if (d < addDays(t0, -60)) d = (y + 1) + '-' + pad(mon + 1) + '-' + pad(day); return d; }
  return '';
}
function quickHint(){
  if (!S.quick.trim()) return 'example: redo the covers @prototypes !high ^fri';
  var o = parseQuick(S.quick);
  return 'saves as: ' + (o.name || '\u2026') + (o.project ? ' \u00b7 ' + pjname(o.project) : '') + ' \u00b7 ' + o.priority + (o.due ? ' \u00b7 due ' + fmtDay(o.due) : '');
}

function viewGrants(){
  var T = tasksModel(), show = S.f.gshow, t0 = today();
  var gs = list('grants').filter(function(g){ return show === 'all' || GLIVE[g.status]; }).sort(function(a,b){ return (GLIVE[a.status] ? 0 : 1) - (GLIVE[b.status] ? 0 : 1) || String(a.deadline || '9999').localeCompare(String(b.deadline || '9999')) || (b.fit || 0) - (a.fit || 0); });
  var nLive = list('grants').filter(function(g){ return GLIVE[g.status]; }).length;
  var h = '<div class="h"><h1>grants</h1><span class="count">' + nLive + ' tracked</span>'
    + '<div class="filters"><button type="button" class="fb" data-act="fset" data-k="gshow" data-v="live" aria-pressed="' + (show === 'live') + '">live</button><button type="button" class="fb" data-act="fset" data-k="gshow" data-v="all" aria-pressed="' + (show === 'all') + '">all</button></div>'
    + (W() ? '<button type="button" class="tb p end" data-act="new" data-kind="grants">+ add grant</button>' : '') + '</div>';
  h += newForm('grants', 'grant');
  h += '<div class="colh"><span style="flex:0 0 130px">deadline</span><span style="flex:1 1 280px">grant</span><span style="flex:0 1 180px">body</span><span style="flex:0 1 50px">fit</span><span style="flex:0 0 110px;text-align:right">status</span></div>';
  gs.forEach(function(g){
    if (g._hidden){ h += hiddenRow('grants', {date:g.deadline ? fmtDate(g.deadline) : 'no date', status:g.status || ''}); return; }
    if (S.edit && S.edit.kind === 'grants' && S.edit.id === g.id){ h += editBlock(g.name); return; }
    var key = 'grants:' + g.id, op = !!S.open[key], live = GLIVE[g.status];
    var dl = g.deadline ? fmtDate(g.deadline) + (live ? ' \u00b7 ' + (g.deadline < t0 ? 'passed' : rel(g.deadline)) : '') : (g.caveat && /estimat/i.test(g.caveat) ? 'estimate' : 'no date');
    var near = live && g.deadline && dayDiff(g.deadline) <= 14 && dayDiff(g.deadline) >= 0;
    var blocked = T.filter(function(t){ return t.grant === g.id && t.isOpen && (t.status === 'blocked' || t.waiting.length); })[0];
    h += '<div class="item' + (live ? '' : ' done') + '" id="r-grants-' + esc(g.id) + '"><div class="row">'
      + '<span class="c-dl' + (near ? ' blue' : '') + '">' + esc(dl) + '</span>'
      + '<button type="button" class="n" data-act="toggle" data-key="' + esc(key) + '" aria-expanded="' + op + '">' + esc(g.name) + '</button>'
      + '<span class="c-body">' + esc(g.org || '') + '</span><span class="c-fit">' + (g.fit ? 'fit ' + g.fit : '\u2014') + '</span>'
      + '<span class="c-gs' + (g.status === 'preparing' || g.status === 'submitted' ? ' blue' : blocked ? ' violet' : '') + '">' + esc(blocked ? 'blocked' : g.status) + '</span>'
      + '<span class="sub">' + esc([g.org, g.status, g.fit ? 'fit ' + g.fit : ''].filter(Boolean).join(' \u00b7 ')) + '</span></div>';
    if (blocked && !op) h += '<div class="waitl">waits for: ' + blocked.waiting.map(function(x){ return esc(D.tasks[x].name || 'a hidden task'); }).join('; ') + '</div>';
    if (op) h += grantPanel(g, T);
    h += '</div>';
  });
  if (!gs.length) h += empty(S.got.grants ? 'no grants here.' : 'loading.');
  return h;
}
function grantPanel(g, T){
  var ts = T.filter(function(t){ return t.grant === g.id; }).sort(function(x,y){ return (x.isOpen ? 0 : 1) - (y.isOpen ? 0 : 1) || byTask(x,y); });
  var h = '<div class="panel">';
  if (g.notes) h += '<p class="prose">' + esc(g.notes) + '</p>';
  if (g.caveat) h += '<p class="prose violet" style="font-size:15px;font-family:var(--sans)">' + esc(g.caveat) + '</p>';
  h += '<div class="kv">' + [g.place ? '<b>' + esc(g.place) + '</b>' : '', 'kind <b>' + esc(g.kind || '') + '</b>', g.owner ? 'owner ' + who([g.owner]) : '', g.project && D.projects[g.project] ? 'project <button type="button" class="tb" style="padding:0" data-act="goto"' + A('projects', g.project) + '>' + esc(pjname(g.project)) + '</button>' : '', g.checked ? 'checked ' + fmtDate(g.checked) : '', g.src ? esc(g.src) : ''].filter(Boolean).map(function(x){ return '<span>' + x + '</span>'; }).join('') + '</div>';
  if (W()) h += '<div class="kv"><span>status <select id="gs-' + esc(g.id) + '" data-ch="gstatus" data-id="' + esc(g.id) + '">' + simple(GSTATUS, g.status) + '</select></span></div>';
  if (ts.length) h += '<div class="sublist">' + ts.map(function(t){ if (t._hidden) return '<div class="r"><span class="t"><span class="hid" aria-hidden="true">' + blurText(30) + '</span></span><span class="s">' + esc(STATUS_L[t.status] || '') + '</span><span class="d"></span></div>'; return '<div class="r"><button type="button" class="t" data-act="goto"' + A('tasks', t.id) + '>' + esc(t.name) + '</button><span class="s">' + esc(STATUS_L[t.status]) + '</span><span class="d">' + (t.due ? fmtDate(t.due) : '\u2014') + '</span></div>'; }).join('') + '</div>';
  h += '<div class="acts">' + (safeUrl(g.url) ? '<a class="ext" href="' + esc(safeUrl(g.url)) + '" target="_blank" rel="noopener">' + esc(String(safeUrl(g.url)).replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + ' \u2014 open call</a>' : '')
    + (W() ? tb('edit', 'edit grant', A('grants', g.id), 'p') + tb('addgtask', 'add a task for it', A('grants', g.id)) : '') + (g.deadline ? tb('ics', 'add to calendar', A('grants', g.id)) : '') + tb('toggle', 'close', ' data-key="grants:' + esc(g.id) + '"') + '</div>';
  return h + '</div>';
}

/* calendar feed: a private address with a secret token, to subscribe from google, apple or outlook calendar */
function calUrl(t){ return String(CFG.url || '').replace(/\/$/, '') + '/functions/v1/ics?t=' + t; }
function calLoad(){ if (S.cal || !S.me) return; S.cal = {loading:true}; S.sb.from('cal_tokens').select('token').maybeSingle().then(function(r){ S.cal = {token:r.data ? r.data.token : ''}; schedule(); }); }
function calMake(){
  var a = new Uint8Array(24); crypto.getRandomValues(a); var t = Array.prototype.map.call(a, function(b){ return ('0' + b.toString(16)).slice(-2); }).join('');
  S.cal = {loading:true};
  S.sb.from('cal_tokens').upsert({person:S.me, token:t}).then(function(r){ S.cal = r.error ? {token:'', err:r.error.message} : {token:t, fresh:true}; schedule(); });
}
function calSection(){
  if (!S.me) return '<section class="set"><h2 class="gh">your calendar</h2><p class="mute">available once your login is linked to a person.</p></section>';
  calLoad();
  var c = S.cal || {}, h = '<section class="set"><h2 class="gh">your calendar</h2><p class="mute">your tasks with a date, calls and events, recurring deadlines, grant deadlines you own and your personal list, in your own calendar (google, apple, outlook). it updates by itself, about once an hour; on google it can take longer. only you see it: the address is secret, so do not share it.</p>';
  if (c.loading) return h + '<p class="mute">loading…</p></section>';
  if (c.err) h += '<p class="askmsg">' + esc(c.err) + '</p>';
  if (!c.token) return h + tb('calmake', 'create my calendar address', '', 'p') + '</section>';
  var u = calUrl(c.token), web = u.replace(/^https:/, 'webcal:');
  h += '<div class="calrow"><input id="calurl" readonly value="' + esc(u) + '" aria-label="calendar address" onfocus="this.select()">' + tb('calcopy', S.calCopied ? 'copied' : 'copy', '', 'p') + '</div>'
    + '<ol class="calhow"><li>google calendar, on a computer: other calendars, +, from URL, paste the address. <a class="lk" href="https://calendar.google.com/calendar/r/settings/addbyurl" target="_blank" rel="noopener">open it ↗</a></li>'
    + '<li>apple calendar (mac, iphone): <a class="lk" href="' + esc(web) + '">subscribe ↗</a>, or file, new calendar subscription, paste the address.</li>'
    + '<li>outlook: add calendar, subscribe from web, paste the address.</li></ol>'
    + '<p class="mute" style="font-size:13px">' + tb('calmake', 'make a new address', '', '') + ' the old one stops working, useful if you shared it by mistake.</p>';
  return h + '</section>';
}
// dropbox: one connection for the whole group, made by an admin. x-nihil shows the pictures of the library folder,
// x-nihil and bestand put finished files in the export folder
var DBX = null;
function dbxStatus(force){
  if (!force && DBX && (DBX.busy || (DBX.t && Date.now() - DBX.t < 60000))) return;
  DBX = { busy:true };
  S.sb.functions.invoke('dropbox', { body:{ action:'status' } }).then(function(r){ DBX = r.error ? { err:r.error.message, t:Date.now() } : Object.assign(r.data || {}, { t:Date.now() }); schedule(); }, function(e){ DBX = { err:String(e && e.message || e), t:Date.now() }; schedule(); });
}
function dbxSection(){
  dbxStatus(); var d = DBX || {};
  var h = '<section class="set"><h2 class="gh">dropbox</h2><p class="mute">one connection for the whole team. x-nihil shows the pictures of the library folder; x-nihil and bestand put finished files in the export folder.</p>';
  if (d.busy) return h + '<p class="mute">loading…</p></section>';
  if (d.err) return h + '<p class="askmsg">' + esc(d.err) + '</p></section>';
  if (!d.configured) return h + '<p class="mute">not available yet: the app key of the dropbox app still has to be added in supabase.</p></section>';
  var r = d.roots || {}, folders = '<p class="mute" style="font-size:13px">library: ' + esc(r.library || '') + '<br>for instagram: ' + esc(r.export || '') + '</p>';
  if (d.connected) return h + '<p>connected' + (d.account && d.account.email ? ' as ' + esc(d.account.email) : '') + (d.by ? ', by ' + esc(pname(d.by) || d.by) : '') + '.</p>' + folders + (d.admin ? tb('dbxoff', 'disconnect', '', '') : '') + '</section>';
  return h + folders + (d.admin ? tb('dbxon', 'connect dropbox', '', 'p') : '<p class="mute">an admin connects it, once for everyone.</p>') + '</section>';
}
function viewSettings(){
  var p = S.prefs || {}, br = p.briefing || 'off', theme = document.documentElement.getAttribute('data-theme') || 'light';
  var canNotify = 'Notification' in window, perm = canNotify ? Notification.permission : 'unsupported';
  var bud = LS.get('fs.buddy') || 'dean';
  function choice(act, k, cur, opts){ return '<div class="filters setopts" role="group">' + opts.map(function(o){ return '<button type="button" class="fb" data-act="' + act + '" data-k="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  var h = '<div class="h"><h1>settings</h1><span class="count">' + esc(S.email) + '</span></div>';
  h += '<section class="set"><h2 class="gh first">your login</h2><p class="mute">you enter with your email and a 6-digit code sent by mail. if you prefer, choose a password and use it on every device: on the sign-in page tap "i have a password". at least 8 characters.</p>'
    + '<div class="pwrow"><input id="pw1" type="password" autocomplete="new-password" placeholder="new password" aria-label="new password"><input id="pw2" type="password" autocomplete="new-password" placeholder="repeat it" aria-label="repeat the password">' + tb('setpw', 'save password', '', 'p') + '</div>'
    + (S.pwMsg ? '<p class="askmsg">' + esc(S.pwMsg) + '</p>' : '') + '</section>';
  h += '<section class="set"><h2 class="gh">briefing by email</h2><p class="mute">a short email with what concerns you: what is due, what is overdue, votes you owe, calls coming up. sent to ' + esc(S.email) + '.</p>'
    + (S.me ? choice('pref', 'briefing', br, [['off','no email'],['daily','every morning'],['twice','morning and evening'],['weekly','monday morning']]) : '<p class="mute">available once your login is linked to a person.</p>')
    + (S.me && br !== 'off' ? '<p class="mute" style="font-size:13px">' + choice('pref', 'scope', p.scope || 'mine', [['mine','only my things'],['all','everything i can see']]) + '</p>' : '') + '</section>';
  h += calSection();
  if (window.fsGcalSection) h += window.fsGcalSection();
  h += dbxSection();
  h += '<section class="set"><h2 class="gh">notifications on this device</h2><p class="mute">a notification when someone changes something that concerns you, while function-system is open or installed. on a phone, add the site to the home screen first.</p>'
    + (perm === 'granted' ? '<p class="mute">on for this device.</p>' : perm === 'denied' ? '<p class="mute">blocked in this browser’s settings.</p>' : canNotify ? tb('notify', 'turn on for this device', '', 'p') : '<p class="mute">this browser does not support notifications.</p>') + '</section>';
  h += '<section class="set"><h2 class="gh">assistant</h2><p class="mute">the character in the corner. click it to ask how to do things.</p>'
    + choice('buddy', 'buddy', bud, [['dean','Dean'],['folio','G.P.'],['clinton','Clinton'],['dolores','Dolores'],['nexo','Missy Nip'],['lou','Lou Gandler'],['belinda','Belinda5'],['bussy','Dr. Bussy'],['mdk','MDK'],['off','none']]) + '</section>';
  if (SR) h += '<section class="set"><h2 class="gh">voice</h2><p class="mute">the language you speak in when you press "speak" in the blue box. the browser transcribes it, so it costs nothing.</p>' + choice('vlang', 'vlang', voiceLang(), [['it-IT','italiano'],['en-US','english'],['fr-FR','fran\u00e7ais'],['lt-LT','lietuvi\u0173']]) + '</section>';
  h += '<section class="set"><h2 class="gh">look</h2>' + choice('settheme', 'theme', theme, [['light','light'],['dark','dark'],['blue','blue']]) + '</section>';
  h += '<section class="set"><h2 class="gh">session</h2>' + tb('signout', 'sign out of this device', '', '') + '</section>';
  return h;
}
// about: the mark, the version that is running, and what changed in each version (changelog.json)
function viewAbout(){
  if (!S.changelog && !S.changelogBusy){ S.changelogBusy = true; fetch('/changelog.json?v=' + Date.now(), {cache:'no-store'}).then(function(r){ return r.ok ? r.json() : []; }).then(function(j){ S.changelog = j || []; S.changelogBusy = false; schedule(); }).catch(function(){ S.changelog = []; S.changelogBusy = false; schedule(); }); }
  var h = '<div class="about"><i class="tico mark" style="--m:url(/icons/tools/fs.png?v=' + TOOL_ICON_V + ')" aria-hidden="true"></i><h1>function-system</h1><p class="mute">' + (S.version ? esc(S.version) : '') + (S.newVersion ? ' · <button type="button" class="tb" style="padding:0" data-act="reloadapp">a newer one is online: reload</button>' : '') + '</p>';
  // each tool and the version it has reached: the last release that changed it (about.js reads the same log)
  if (S.changelog && S.changelog.length && window.fsAbout){ var TV = fsAbout.versions(S.changelog); h += '<h2 class="gh">the tools</h2><ul class="tv">' + ['fling', 'xnihil', 'xdeck', 'xncut', 'jlt', 'ggl', 'cormac', 'burroughs', 'bestand', 'axbe', 'gnosys'].map(function(t){ return '<li>' + toolIcon(t, 18) + '<span class="tn">' + esc(TOOL_NAME[t]) + '</span><span class="mute">' + (TV[t] ? esc(TV[t]) : 'before ' + fsAbout.first) + '</span></li>'; }).join('') + '</ul>'; }
  h += '<h2 class="gh">what changed</h2>';
  if (!S.changelog) h += '<p class="mute">loading…</p>';
  else if (!S.changelog.length) h += '<p class="mute">nothing written yet.</p>';
  else h += S.changelog.map(function(v){ return '<section class="rel"><h3>' + esc(v.v) + ' <span class="mute">' + esc(v.date || '') + '</span></h3><ul>' + (v.notes || []).map(function(n){ return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></section>'; }).join('');
  return h + '</div>';
}
function viewPeople(){
  var T = tasksModel(), ps = peopleSorted();
  var byPerson = {}; Object.keys(S.members).forEach(function(e){ var m = S.members[e]; if (m.person) (byPerson[m.person] = byPerson[m.person] || []).push(m); });
  var h = '<div class="h"><h1>people</h1><span class="count">' + ps.length + ' people</span>' + (W() ? '<button type="button" class="tb p end" data-act="new" data-kind="people">+ add person</button>' : '') + '</div>';
  h += newForm('people', 'person');
  h += '<p class="mute" style="margin:14px 0 0;font-size:13px">your login, password and daily email are in ' + tb('nav', 'settings', ' data-v="settings"', '') + '.</p>';
  if (S.isAdmin) h += accessSection();
  h += '<div class="colh" style="margin-top:30px"><span style="flex:1 1 200px">name</span><span style="flex:1 1 240px">role</span><span style="flex:0 0 80px;text-align:right">open tasks</span><span style="flex:0 1 240px;text-align:right">access</span></div>';
  PSTATUS.forEach(function(st){
    var g = ps.filter(function(p){ return (p.status || 'guest') === st; });
    if (!g.length) return;
    h += gh(st, g.length);
    g.forEach(function(p){
      if (S.edit && S.edit.kind === 'people' && S.edit.id === p.id){ h += editBlock(p.name); return; }
      var key = 'people:' + p.id, op = !!S.open[key], n = T.filter(function(t){ return t.isOpen && matchPerson(t, p.id); }).length;
      var acc = byPerson[p.id] || [];
      h += '<div class="item" id="r-people-' + esc(p.id) + '"><div class="row">'
        + '<button type="button" class="n" data-act="toggle" data-key="' + esc(key) + '" aria-expanded="' + op + '" style="flex-basis:200px">' + (window.fsAvatar ? '<span style="margin-right:10px;display:inline-block;vertical-align:-4px">' + window.fsAvatar(p.id, 18) + '</span>' : '<span class="dot" aria-hidden="true" style="margin-right:10px;width:8px;height:8px;background:' + esc(pcolor(p.id)) + '"></span>') + esc(p.name) + '</button>'
        + '<span class="c-role">' + esc(p.role || '') + '</span><span class="c-num">' + n + '</span>'
        + '<span class="c-acc' + (acc.length ? '' : ' mute') + '">' + (acc.length ? esc(acc.map(function(m){ return m.email; }).join(', ')) : 'no access') + '</span>'
        + '<span class="sub">' + esc(p.role || '') + ' \u00b7 ' + n + ' open</span></div>';
      if (op){
        h += '<div class="panel">';
        if (p.note) h += '<p class="prose">' + esc(p.note) + '</p>';
        h += '<div class="kv"><span>branches <b>' + ((p.branches || []).map(bname).filter(Boolean).join(', ') || 'none') + '</b></span></div>';
        if (S.isAdmin){
          var draft = S.access[p.id] != null ? S.access[p.id] : '';
          h += '<div><span class="lbl">access</span>'
            + (acc.length ? '<div class="sublist">' + acc.map(function(m){ return '<div class="r"><span class="t" style="cursor:default">' + esc(m.email) + (m.is_admin ? ' <span class="mute">\u00b7 can manage access</span>' : '') + '</span>' + (m.email !== S.email ? tb('revoke', 'remove access', ' data-email="' + esc(m.email) + '"') : '<span class="s mute">you</span>') + '</div>'; }).join('') + '</div>' : '<p class="mute" style="margin:8px 0 0">no address yet: this person cannot enter.</p>')
            + '<div class="quick" style="border:0;padding:10px 0 0"><label for="acc-' + esc(p.id) + '">add address</label><input id="acc-' + esc(p.id) + '" data-in="access" data-id="' + esc(p.id) + '" type="email" value="' + esc(draft) + '" placeholder="name@example.com" autocomplete="off"></div>'
            + '<div class="acts">' + tb('grant', 'let this address in', A('people', p.id), 'p') + '</div></div>';
        }
        h += '<div class="acts">' + (W() ? tb('edit', 'edit person', A('people', p.id), 'p') : '') + tb('toggle', 'close', ' data-key="' + esc(key) + '"') + '</div></div>';
      }
      h += '</div>';
    });
  });
  h += '<p class="mute" style="margin:24px 0 0;max-width:560px">people enter with the address listed here: they type it on the sign in page and receive a code, or use the password they chose. addresses that are not on the list get nothing.'
    + ' signed in as ' + esc(S.email) + '. <button type="button" class="tb" style="padding:0" data-act="signout">sign out</button></p>';
  return h;
}

function accessSection(){
  var ms = Object.keys(S.members).sort().map(function(e){ return S.members[e]; });
  var h = gh('access', ms.length, 'first') + '<p class="mute" style="margin:10px 0 4px;max-width:640px">only these addresses can enter. add one and send the invitation: the person receives a mail with the link to function-system and enters with that address from then on.</p>';
  ms.forEach(function(m){
    h += '<div class="item"><div class="row"><span class="n static" style="flex-basis:260px">' + esc(m.email) + '</span>'
      + '<span class="c-o"><select data-ch="memberperson" data-email="' + esc(m.email) + '" aria-label="person for ' + esc(m.email) + '" style="background:none;border:0;border-bottom:1px solid var(--rule);color:var(--ink);font-size:13px;padding:2px 0">' + peopleOpts(m.person, 'nobody yet') + '</select></span>'
      + '<span class="c-p">' + (m.is_admin ? 'manages access' : '') + '</span>'
      + (m.email !== S.email ? tb('invite', 'send invitation', ' data-email="' + esc(m.email) + '"', 'p') + tb('revoke', 'remove', ' data-email="' + esc(m.email) + '"') : '<span class="c-d">you</span>')
      + '<span class="sub">' + (m.person ? esc(pname(m.person)) : 'no person') + '</span></div></div>';
  });
  var draft = S.access._new || {email:'', person:''};
  h += '<div class="quick" style="padding-top:14px"><label for="acc-new">new address</label><input id="acc-new" data-in="accnew" type="email" value="' + esc(draft.email) + '" placeholder="name@example.com" autocomplete="off">'
    + '<select id="acc-new-p" data-ch="accnewp" aria-label="person" style="flex:0 1 200px;background:none;border:0;border-bottom:1px solid var(--ink);color:var(--ink);font-size:15px;padding:8px 0">' + peopleOpts(draft.person, 'choose the person') + '</select></div>'
    + '<div class="acts">' + tb('addinvite', 'add and send invitation', '', 'p') + tb('addonly', 'add without sending') + '</div>';
  return h;
}
function sendInvite(email){
  return S.sb.auth.signInWithOtp({email:email, options:{emailRedirectTo:location.origin + '/', shouldCreateUser:true}}).then(function(r){
    var msg = r && r.error && r.error.message;
    S.notice = msg ? 'invitation to ' + email + ' not sent: ' + msg : 'invitation sent to ' + email + '.';
    schedule();
  });
}
function addMember(send){
  var d = S.access._new || {}, em = String(d.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ S.notice = 'that does not look like an email address.'; schedule(); return; }
  S.sb.from('members').upsert({email:em, person:d.person || '', is_admin:false}).then(function(r){
    if (r.error){ S.notice = 'not saved: ' + r.error.message; schedule(); return; }
    S.access._new = {email:'', person:''};
    loadMembers().then(function(){ if (send) sendInvite(em); else { S.notice = em + ' added. send the invitation when ready.'; schedule(); } });
  });
}

function propRow(x){
  var h = '';
    var p = x.p;
    if (p.type === 'update'){
      var tg = D[p.tbl] && D[p.tbl][p.id], tname = tg && !tg._hidden ? tg.name : (p.name || 'an item');
      var ch = Object.keys(p.patch || {}).filter(function(k){ return FIELD_L[k] !== ''; }).map(function(k){ var v = p.patch[k]; var shown = k === 'status' ? (STATUS_L[v] || v) : /due|date|deadline|target|doneOn|end/.test(k) && v ? fmtDay(v) : (v === '' || v == null ? 'empty' : String(v)); return (FIELD_L[k] || k) + ' \u2192 ' + shown; }).join(', ');
      h += '<div class="item"><div class="row" style="padding-bottom:6px"><span class="n" style="cursor:default"><span class="tag mute">change</span>' + (tg ? '<button type="button" class="n" style="display:inline;font-size:inherit;font-weight:inherit" data-act="goto"' + A(p.tbl, p.id) + '>' + esc(tname) + '</button>' : esc(tname)) + '</span>'
        + '<span class="c-p" style="flex-basis:300px">' + esc(ch) + '</span><span class="sub">' + esc(ch) + '</span></div>'
        + (p.notes ? '<p class="mute" style="margin:0 0 4px">' + esc(p.notes) + '</p>' : '')
        + (W() ? '<div class="acts" style="padding-bottom:8px">' + (tg ? tb('approve', 'approve', ' data-inbox="' + esc(x.inbox) + '" data-i="' + x.i + '"', 'p') : '<span class="mute">the item no longer exists</span>') + tb('discard', 'discard', ' data-inbox="' + esc(x.inbox) + '" data-i="' + x.i + '"') + '</div>' : '') + '</div>';
      return h;
    }
    h += '<div class="item"><div class="row" style="padding-bottom:6px"><span class="n" style="cursor:default"><span class="tag mute">' + esc(p.type || 'task') + '</span>' + esc(p.name) + '</span>'
      + '<span class="c-p">' + esc(pjname(p.project) || p.projectName || 'no project') + '</span><span class="c-o">' + (p.owner ? who([p.owner]) : '<span class="mute">nobody</span>') + '</span>'
      + '<span class="c-d' + (p.due ? ' blue' : '') + '">' + (p.due ? fmtDay(p.due) : '\u2014') + '</span>'
      + '<span class="sub">' + esc(pjname(p.project) || 'no project') + (p.due ? ' \u00b7 ' + fmtDay(p.due) : '') + '</span></div>'
      + (p.notes ? '<p class="mute" style="margin:0 0 4px">' + esc(p.notes) + '</p>' : '')
      + (W() ? '<div class="acts" style="padding-bottom:8px">' + tb('approve', 'approve', ' data-inbox="' + esc(x.inbox) + '" data-i="' + x.i + '"', 'p') + tb('approveedit', 'edit', ' data-inbox="' + esc(x.inbox) + '" data-i="' + x.i + '"') + tb('discard', 'discard', ' data-inbox="' + esc(x.inbox) + '" data-i="' + x.i + '"') + '</div>' : '') + '</div>';
  return h;
}
function viewIntake(){
  var items = list('inbox').sort(function(a,b){ return String(b.created || b._at || '').localeCompare(String(a.created || a._at || '')); });
  var props = []; items.forEach(function(it){ (it.proposals || []).forEach(function(p, i){ if (!p.state) props.push({inbox:it.id, i:i, p:p}); }); });
  var waiting = items.filter(function(it){ return it.status !== 'processed'; });
  var h = '<div class="h"><h1>intake</h1></div>';
  if (W()){
    h += '<label for="paste" class="gh" style="padding:18px 0 8px">paste</label><textarea id="paste" class="paste" data-in="intake" rows="9" placeholder="notes, an email, a list of things to do">' + esc(S.intake) + '</textarea>'
      + '<div class="acts" style="padding-top:10px">' + tb('intakesend', 'send to intake', '', 'p') + tb('intakeclear', 'clear') + '</div>'
      + '<p class="mute" style="margin:4px 0 0;max-width:620px">function-system reads what lands here, turns it into tasks, projects and dependencies, and lists them as proposals to approve.</p>';
  }
  h += gh('proposals', props.length);
  if (!props.length) h += empty('no proposals waiting.');
  props.forEach(function(x){ h += propRow(x); });
  h += gh('notes waiting to be read', waiting.length);
  if (!waiting.length) h += empty('nothing waiting.');
  waiting.forEach(function(it){
    h += '<div class="item"><div class="row"><span class="n static" style="font-weight:400;font-size:13px">' + esc(shorten(it.text, 220)) + '</span><span class="c-o">' + esc(memberName(it._by)) + '</span><span class="c-d">' + (it.created ? fmtDate(it.created.slice(0, 10)) : '') + '</span>'
      + (W() ? delBtn('inbox', it.id) : '') + '</div></div>';
  });
  return h;
}

function hostOf(u){ try { return new URL(u).hostname.replace(/^www\./, ''); } catch(e){ return ''; } }
var XNF = [['image','a4','print A4, facing pages',2480,1754],['image','a5','print A5, facing pages',1748,1240],['image','slides','slides 16:9',1920,1080],['image','post45','post 4:5',1080,1350],['image','square','post 1:1',1080,1080],['image','story','story 9:16',1080,1920],['image','wide','screen 16:9',1920,1080],['image','carousel','carousel 4:5, 3 slides',3240,1350],['image','grid','grid of 4:5 posts, 3×3',3240,4050],
  ['video','post45','video 4:5',1080,1350],['video','square','video 1:1',1080,1080],['video','story','reel / story 9:16',1080,1920],['video','wide','video 16:9',1920,1080]];
function xnFormats(d){
  var cell = function(x){ var s = 44 / Math.max(x[3], x[4]); return '<button type="button" class="xf" data-act="xfmt" data-v="' + x[0] + ':' + x[1] + '" aria-pressed="' + (d.mode === x[0] && d.format === x[1]) + '"><span class="sh" style="width:' + Math.round(x[3] * s) + 'px;height:' + Math.round(x[4] * s) + 'px"></span><span>' + esc(x[2]) + '</span></button>'; };
  return F('<span class="fl">x-nihil</span>', '<div class="xfs">' + XNF.filter(function(x){ return x[0] === 'image'; }).map(cell).join('') + '</div>', 'wide')
    + F('<span class="fl">x-n cut</span>', '<div class="xfs">' + XNF.filter(function(x){ return x[0] === 'video'; }).map(cell).join('') + '</div>', 'wide');
}
function boardFolders(){ var m = {}; list('boards').forEach(function(b){ if (b.folder) m[b.folder] = 1; }); return Object.keys(m).sort(); }
function boardUrl(id){ if (D.xn_feeds && D.xn_feeds[id]) return '/bestand/?f=' + encodeURIComponent(id); var b = D.boards && D.boards[id]; return (b && b.tool === 'xnihil' ? '/x-nihil/?id=' : b && b.tool === 'burroughs' ? '/x-nihil/burroughs.html?id=' : b && (b.tool === 'jlt' || b.tool === 'titulus') ? '/x-nihil/jlt.html?id=' : b && b.tool === 'ggl' ? '/x-nihil/ggl.html?id=' : b && b.tool === 'cormac' ? '/x-nihil/cormac.html?id=' : b && b.tool === 'gnosys' ? '/x-nihil/gnosys.html?id=' : '/boards/?id=') + encodeURIComponent(id); }
// tool icons: the drawings made for the tools, white on transparent, shown in the ink colour through a mask
var TOOL_ICON_V = '4';
// the drawings are vector (traced from the sheet); the mark of function-system keeps its halftone, so it stays a png
function toolIcon(t, size){ size = size || 48; var n = t === 'titulus' ? 'jlt' : t; return '<i class="tico ti-' + n + '" style="width:' + size + 'px;height:' + size + 'px;--m:url(/icons/tools/' + n + (n === 'fs' ? '.png' : '.svg') + '?v=' + TOOL_ICON_V + ')" aria-hidden="true"></i>'; }
var TOOL_ICON = {}; ['fling', 'xnihil', 'xdeck', 'xncut', 'jlt', 'ggl', 'cormac', 'burroughs', 'bestand', 'gnosys'].forEach(function(t){ TOOL_ICON[t] = toolIcon(t, 48); });
function appIcon(t, size){ return toolIcon(t, size); }
var TOOL_NAME = {fling:'fling', xnihil:'x-nihil', xncut:'x-n cut', xdeck:'x–屏', jlt:'JL–t', ggl:'GG–L', cormac:'cormac', burroughs:'burroughs', bestand:'bestand', axbe:'ax(be', gnosys:'gnosys'};
var TOOL_KIND = {fling:'board', xnihil:'graphics', xncut:'video', jlt:'titles', ggl:'sound', cormac:'writing', burroughs:'oracle'};
function feedFiles(){ return list('xn_feeds').filter(function(f){ return !f.archived; }).map(function(f){ return { id:f.id, name:f.name || f.handle || 'feed', handle:f.handle || '', _at:f._at, _feed:true, owner:'', 'with':[] }; }); }
function toolOf(b){ if (b._feed) return 'bestand'; return b.tool === 'xnihil' ? (b.mode === 'video' ? 'xncut' : /^slides/.test(b.format || '') ? 'xdeck' : 'xnihil') : b.tool === 'burroughs' ? 'burroughs' : b.tool === 'jlt' || b.tool === 'titulus' ? 'jlt' : b.tool === 'ggl' ? 'ggl' : b.tool === 'cormac' ? 'cormac' : b.tool === 'gnosys' ? 'gnosys' : 'fling'; }
// what burroughs pieces drew last: read from their content when the tools page opens
function loadBurroughs(){
  var ids = list('boards').filter(function(b){ return b.tool === 'burroughs' && !b._hidden; }).map(function(b){ return b.id; });
  var want = ids.filter(function(id){ return !(S.bur && S.bur[id]); }); if (!want.length || S.burBusy) return;
  S.burBusy = true; S.bur = S.bur || {};
  S.sb.from('xn_content').select('id,data').in('id', want).then(function(r){ S.burBusy = false; (r.data || []).forEach(function(x){ S.bur[x.id] = (x.data && x.data.log) || []; }); want.forEach(function(id){ if (!S.bur[id]) S.bur[id] = []; }); schedule(); });
}
// what each file looks like in the list: the first page of an x-nihil piece, a small map of a fling board
function loadPreviews(){
  if (S.pvBusy) return; S.pv = S.pv || {};
  var bs = list('boards').filter(function(b){ return !b._hidden && S.pv[b.id] === undefined; });
  var xs = bs.filter(function(b){ return b.tool === 'xnihil' || b.tool === 'jlt' || b.tool === 'titulus' || b.tool === 'ggl' || b.tool === 'cormac' || b.tool === 'gnosys'; }).map(function(b){ return b.id; }), fs = bs.filter(function(b){ return !b.tool; }).map(function(b){ return b.id; });
  if (!xs.length && !fs.length) return;
  S.pvBusy = true; var left = 0;
  var done = function(){ if (--left <= 0){ S.pvBusy = false; xs.concat(fs).forEach(function(id){ if (S.pv[id] === undefined) S.pv[id] = null; }); schedule(); } };
  if (xs.length){ left++; S.sb.from('xn_thumbs').select('id,t:data->thumbs->0,k:data->kind,n:data->thumbs').in('id', xs).then(function(r){ (r.data || []).forEach(function(x){ S.pv[x.id] = { img: x.t || '', kind: x.k, pages: Array.isArray(x.n) ? x.n.length : 0 }; }); done(); }, done); }
  if (fs.length){ left++; S.sb.from('board_scenes').select('id,e:data->elements').in('id', fs).then(function(r){ (r.data || []).forEach(function(x){ S.pv[x.id] = { map: boardMap(x.e || []) }; }); done(); }, done); }
}
// a fling board drawn as boxes: pictures grey, shapes outlined, text as lines
function boardMap(els){
  els = (els || []).filter(function(e){ return e && !e.isDeleted && e.width != null; });
  if (!els.length) return '';
  var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  els.forEach(function(e){ var w = Math.abs(e.width || 0), h = Math.abs(e.height || 0); x0 = Math.min(x0, e.x); y0 = Math.min(y0, e.y); x1 = Math.max(x1, e.x + w); y1 = Math.max(y1, e.y + h); });
  var W = Math.max(1, x1 - x0), H = Math.max(1, y1 - y0), k = 56 / Math.max(W, H), ox = (64 - W * k) / 2, oy = (64 - H * k) / 2, out = [];
  els.slice(0, 400).forEach(function(e){
    var x = (ox + (e.x - x0) * k).toFixed(1), y = (oy + (e.y - y0) * k).toFixed(1), w = Math.max(0.8, Math.abs(e.width || 0) * k).toFixed(1), h = Math.max(0.8, Math.abs(e.height || 0) * k).toFixed(1);
    if (e.type === 'image') out.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="pi"/>');
    else if (e.type === 'text') out.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + Math.min(+h, 1.6) + '" class="pt"/>');
    else out.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="ps"/>');
  });
  return '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">' + out.join('') + '</svg>';
}
var XN_FMT = {post45:'post 4:5', square:'post 1:1', story:'story 9:16', wide:'screen 16:9', carousel:'carousel 4:5', grid:'grid of posts', a4:'print A4', a5:'print A5', a3:'print A3', letter:'print letter', slides:'slides 16:9', slides43:'slides 4:3'};
function fileFormat(b, pv){
  var t = toolOf(b);
  if (t === 'jlt') return [({PAL:'pal 4:3', NTSC:'ntsc 4:3', P45:'4:5', P11:'1:1', P916:'9:16', P169:'16:9', A4:'A4', LETTER:'letter'})[b.format || 'PAL'] || '', 'titles'].filter(Boolean).join(', ');
  if (t === 'ggl') return [b.format || '', 'sound'].filter(Boolean).join(', ');
  if (t === 'cormac') return b.format || 'writing';
  if (t === 'xnihil' || t === 'xncut' || t === 'xdeck'){ var f = XN_FMT[b.format] || (t === 'xncut' ? 'video' : ''); var n = pv && pv.pages > 1 && t !== 'xncut' ? pv.pages + ' pages' : ''; return [f, n].filter(Boolean).join(', '); }
  return '';
}
var APP_ORDER = ['fling', 'xnihil', 'xdeck', 'xncut', 'jlt', 'ggl', 'cormac', 'burroughs', 'gnosys', 'bestand'];
function isUntitled(n){ var x = String(n || '').trim(); return !x || /^untitled\b/i.test(x); }
function viewBoards(){
  var p = effPerson(), all = list('boards').filter(function(b){ return !b._hidden; }).concat(feedFiles());
  var apps = String(S.f.apps || '').split(',').filter(Boolean);
  var mine = all.filter(function(b){ return b._feed || !p || matchPerson(b, p) || (D.projects[b.project] && matchPerson(D.projects[b.project], p)); });
  var bs = mine.filter(function(b){ return !apps.length || apps.indexOf(toolOf(b)) >= 0; })
    .sort(function(x, y){ return String(y._at || '').localeCompare(String(x._at || '')); });
  loadBurroughs(); loadPreviews();
  var h = '<div class="h"><h1>tools</h1><span class="count">' + all.length + (all.length === 1 ? ' file' : ' files') + '</span>' + personFilter(p) + '</div>';
  h += '<div class="desk">' + [['fling', 'boards for brainstorms, moodboards and plans', ''], ['xnihil', 'posts, carousels and print pages', 'xnihil'], ['xdeck', 'slides: decks, treatments, presentations', 'xdeck'], ['xncut', 'video: cuts, reels, stories, titles', 'xncut'], ['jlt', 'titles from a character generator, keyed on pictures and put through tape, as in godard\'s videos', 'jlt'], ['ggl', 'a voice that reads texts, and a small studio around it: synth, strings, drums, sampler', 'ggl'], ['cormac', 'writing: articles, books, screenplays, notes', 'cormac'], ['burroughs', 'wheels, dice, cards, i ching, cut-ups', 'burroughs'], ['bestand', 'the instagram grid: plan and order posts, mixed with what is already up', ''], ['axbe', 'the pieces of a website: write, edit, publish', ''], ['gnosys', 'relief drawing', 'gnosys']].map(function(t){
    if (t[0] === 'bestand') return '<div class="app"><a class="ico" href="/bestand/" title="open bestand" style="text-decoration:none">' + appIcon('bestand', 52) + '<span class="nm">bestand</span></a></div>';
    if (t[0] === 'axbe') return '<div class="app"><a class="ico" href="/axbe/" title="open ax(be" style="text-decoration:none">' + appIcon('axbe', 52) + '<span class="nm">ax(be</span></a></div>';
    return '<div class="app"><button type="button" class="ico" data-act="quicknew" data-tool="' + (t[2] || 'fling') + '"' + (W() ? '' : ' disabled') + ' title="new ' + TOOL_NAME[t[0]] + ' file">' + appIcon(t[0], 52) + '<span class="nm">' + TOOL_NAME[t[0]] + '</span></button></div>';
  }).join('') + '</div>';
  h += newForm('boards', S.edit && S.edit.d && S.edit.d.tool === 'xnihil' ? (S.edit.d.mode === 'video' ? 'x-n cut file' : 'x-nihil file') : S.edit && S.edit.d && S.edit.d.tool === 'burroughs' ? 'burroughs file' : S.edit && S.edit.d && S.edit.d.tool === 'jlt' ? 'JL–t file' : S.edit && S.edit.d && S.edit.d.tool === 'ggl' ? 'GG–L file' : S.edit && S.edit.d && S.edit.d.tool === 'cormac' ? 'cormac file' : 'fling board');
  // types: click one to see only that kind, click more to add them; "all" shows everything again
  var cnt = function(t){ return mine.filter(function(b){ return toolOf(b) === t; }).length; };
  h += '<div class="fbar tfil"><span class="filters"><button type="button" class="chip" data-act="appf" data-v="" aria-pressed="' + (!apps.length) + '">all <span class="cn">' + mine.length + '</span></button>'
    + ['fling', 'xnihil', 'xdeck', 'xncut', 'jlt', 'ggl', 'cormac', 'burroughs', 'gnosys', 'bestand'].map(function(t){ var n = cnt(t); return '<button type="button" class="chip tchip t-' + t + '" data-act="appf" data-v="' + t + '" aria-pressed="' + (apps.indexOf(t) >= 0) + '"' + (n ? '' : ' disabled') + '>' + toolIcon(t, 16) + TOOL_NAME[t] + ' <span class="cn">' + n + '</span></button>'; }).join('') + '</span></div>';
  if (!bs.length && !(S.edit && S.edit.kind === 'boards')) return h + empty(all.length ? 'no files of this kind.' : 'no files yet. click an app above to make the first one.');
  function fileRow(b){
    if (b._feed){
      // a grid of bestand: a row of its own, opened in bestand
      h += '<div class="item" id="r-feeds-' + esc(b.id) + '"><div class="row brow frow"><a class="fpv t-bestand" href="' + boardUrl(b.id) + '" title="open ' + esc(b.name) + '" tabindex="-1"><span class="pico">' + appIcon('bestand', 34) + '</span></a>'
        + '<span class="n" style="cursor:default"><a class="lk" href="' + boardUrl(b.id) + '">' + esc(b.name) + ' ↗</a><span class="fmeta"><span class="ttag t-bestand">' + toolIcon('bestand', 13) + 'bestand</span><span>grid</span>' + (b.handle ? '<span>@' + esc(b.handle) + '</span>' : '') + '</span></span>'
        + '<span class="c-o"></span><span class="c-d mute">' + (b._at ? 'changed ' + fmtDay(String(b._at).slice(0, 10)) : '') + '</span></div></div>';
      return;
    }
    if (S.edit && S.edit.kind === 'boards' && S.edit.id === b.id){ h += editBlock(b.name); return; }
    var t = toolOf(b), ppl = [b.owner].concat(b['with'] || []).filter(Boolean), where = [b.project && D.projects[b.project] ? pjname(b.project) : '', b.folder || ''].filter(Boolean).join(' / ');
    var recap = '', pv = S.pv ? S.pv[b.id] : undefined;
    if (t === 'burroughs'){ var lg = (S.bur && S.bur[b.id]) || null; recap = lg == null ? 'loading what was drawn…' : lg.length ? lg.slice(0, 3).map(function(l){ return l.item + ': ' + String(l.result).split('\n')[0]; }).join(' · ') : 'nothing drawn yet'; }
    var prev = pv && pv.img ? '<img src="' + esc(pv.img) + '" alt="" loading="lazy">' : pv && pv.map ? pv.map : '<span class="pico">' + appIcon(t, 34) + '</span>';
    var fmt = fileFormat(b, pv);
    var sw = W() ? ' swp' + (S.swOpen === b.id ? ' open' : '') : '';
    h += '<div class="item' + sw + '" id="r-boards-' + esc(b.id) + '" data-sw="' + esc(b.id) + '">' + (sw ? '<button type="button" class="swdel" data-act="swdel"' + A('boards', b.id) + ' tabindex="-1">delete</button>' : '') + '<div class="row brow frow swr">'
      + '<a class="fpv t-' + t + '" href="' + boardUrl(b.id) + '" title="open ' + esc(b.name) + '" tabindex="-1">' + prev + '</a>'
      + '<span class="n" style="cursor:default"><a class="lk" href="' + boardUrl(b.id) + '">' + esc(b.name) + ' ↗</a>'
      + '<span class="fmeta"><span class="ttag t-' + t + '">' + toolIcon(t, 13) + TOOL_NAME[t] + '</span>' + (fmt ? '<span>' + esc(fmt) + '</span>' : '') + (where ? '<span>' + esc(where) + '</span>' : '') + '</span>'
      + (recap ? '<span class="lnote rc">' + esc(recap) + '</span>' : (b.notes ? '<span class="lnote">' + esc(b.notes) + '</span>' : ''))
      + (t === 'xdeck' ? '<span class="fshare"><a href="/x-nihil/?id=' + encodeURIComponent(b.id) + '&view=1" target="_blank">preview ↗</a>' + (b.share && b.share.on ? '<button type="button" class="tb" data-act="xcopy" data-id="' + esc(b.id) + '">copy public link</button><a href="/x-nihil/?share=' + esc(b.share.token) + '" target="_blank">public page ↗</a>' : (W() ? '<button type="button" class="tb" data-act="xshare" data-id="' + esc(b.id) + '">share by link</button>' : '')) + '</span>' : '') + '</span>'
      // edit, and delete with its question in the row, where the owner and the date were (on a phone the row also swipes left to delete)
      + (W() && S.del === 'boards:' + b.id ? '<span class="dconf"><span class="mute">delete ' + esc(shorten(b.name, 40)) + ' for everyone?</span>' + tb('delyes', 'delete', A('boards', b.id), 'p') + tb('delno', 'keep') + '</span>'
        : '<span class="c-o">' + (ppl.length ? who(ppl) : '') + '</span>'
        + '<span class="c-d mute">' + (b._at ? 'changed ' + fmtDay(String(b._at).slice(0, 10)) : '') + '</span>'
        + (W() ? '<button type="button" class="cal le" data-act="edit"' + A('boards', b.id) + '>edit</button><button type="button" class="cal le dl" data-act="del"' + A('boards', b.id) + '>delete</button>' : '')) + '</div></div>';
    }
  // the files by app, newest first in each; the untitled ones apart, to keep or to discard
  var saved = bs.filter(function(b){ return !isUntitled(b.name); }), drafts = bs.filter(function(b){ return isUntitled(b.name); });
  if (apps.length === 1){ h += gh(TOOL_NAME[apps[0]] || 'files', saved.length); saved.forEach(fileRow); }
  else (function(){ var o = []; saved.forEach(function(b){ var t = toolOf(b); if (o.indexOf(t) < 0) o.push(t); }); return o; })().forEach(function(t){
    // the apps in the order of their newest file, so the most recent files are at the top
    var fs = saved.filter(function(b){ return toolOf(b) === t; }); if (!fs.length) return;
    var key = 'tg:' + t, open = !!S.open[key], shown = open ? fs : fs.slice(0, 4);
    h += '<h2 class="gh tgh">' + toolIcon(t, 15) + '<span>' + esc(TOOL_NAME[t]) + '</span><span class="n">' + fs.length + '</span>' + (fs.length > 4 ? '<button type="button" class="lnk end" data-act="toggle" data-key="' + key + '">' + (open ? 'show fewer' : 'show all ' + fs.length) + '</button>' : '') + '</h2>';
    shown.forEach(fileRow);
  });
  if (drafts.length){
    h += '<h2 class="gh tgh"><span>not saved yet</span><span class="n">' + drafts.length + '</span></h2><p class="mute" style="font-size:13px;margin:6px 0 4px">files left untitled. give them a name to keep them, or discard the tests.</p>';
    drafts.forEach(function(b){
      var t = toolOf(b);
      h += '<div class="item draft"><div class="row brow"><span class="n"><a class="lk" href="' + boardUrl(b.id) + '">' + esc(b.name || 'untitled') + ' ↗</a><span class="fmeta"><span class="ttag t-' + t + '">' + toolIcon(t, 13) + TOOL_NAME[t] + '</span>' + (b._at ? '<span>' + esc('changed ' + fmtDay(String(b._at).slice(0, 10))) + '</span>' : '') + '</span></span>'
        + (W() ? '<span class="dkeep"><input type="text" data-draftname="' + esc(b.id) + '" placeholder="name" aria-label="name for ' + esc(b.name || 'the file') + '">' + tb('draftkeep', 'keep', ' data-id="' + esc(b.id) + '"', '') + tb('draftdel', 'discard', ' data-id="' + esc(b.id) + '"', '') + '</span>' : '') + '</div></div>';
    });
  }
  return h;
}
function viewLinks(){
  var q = String(S.lq || '').trim().toLowerCase(), k = S.f.lkind || '', all = list('links');
  var ls = all.filter(function(l){ return (!k || l.kind === k) && (!q || [l.name, l.url, l.login, l.notes, bname(l.branch), pname(l.keeper)].join(' ').toLowerCase().indexOf(q) >= 0); })
    .sort(function(a, b){ return ((D.branches[a.branch] || {}).order || 0) - ((D.branches[b.branch] || {}).order || 0) || String(a.name).localeCompare(b.name); });
  var h = '<div class="h"><h1>links</h1><span class="count">' + all.length + (all.length === 1 ? ' link' : ' links') + '</span>'
    + '<div class="filters"><button type="button" class="fb" data-act="fset" data-k="lkind" data-v="" aria-pressed="' + (!k) + '">all</button>' + LKIND.map(function(x){ return '<button type="button" class="fb" data-act="fset" data-k="lkind" data-v="' + x[0] + '" aria-pressed="' + (k === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'
    + (W() ? '<button type="button" class="tb p end" data-act="new" data-kind="links">+ add link</button>' : '') + '</div>';
  h += '<div class="quick"><label for="lsearch">find</label><input id="lsearch" data-in="lsearch" type="search" value="' + esc(S.lq || '') + '" placeholder="name, address, account, branch" autocomplete="off"></div>';
  h += '<p class="mute" style="margin:10px 0 0;max-width:640px">passwords are not kept here: each line says which account logs in and who has the password. drive and dropbox folders open only for whoever they are shared with.</p>';
  h += newForm('links', 'link');
  LKIND.forEach(function(g){
    var rows = ls.filter(function(l){ return (l.kind || 'site') === g[0]; }); if (!rows.length) return;
    h += gh(g[1], rows.length);
    rows.forEach(function(l){
      if (S.edit && S.edit.kind === 'links' && S.edit.id === l.id){ h += editBlock(l.name); return; }
      var u = safeUrl(l.url), hs = hostOf(u);
      h += '<div class="item" id="r-links-' + esc(l.id) + '"><div class="row lrow">'
        + '<span class="n" style="cursor:default">' + (u ? '<a class="lk" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(l.name) + ' ↗</a>' : esc(l.name)) + (l.notes ? '<span class="lnote">' + esc(l.notes) + '</span>' : '') + '</span>'
        + '<span class="c-p">' + esc(hs) + '</span><span class="c-o">' + esc(bname(l.branch)) + '</span>'
        + '<span class="c-l">' + (l.login ? '<button type="button" class="cp" data-act="copy" data-v="' + esc(l.login) + '" title="copy">' + esc(l.login) + '</button>' : '') + '</span>'
        + '<span class="c-k">' + (l.keeper ? '<span class="mute">password: </span>' + dot(l.keeper) + esc(first(pname(l.keeper))) : '') + '</span>'
        + (W() ? '<button type="button" class="cal le" data-act="edit"' + A('links', l.id) + '>edit</button>' : '')
        + '<span class="sub">' + [esc(hs), esc(bname(l.branch)), l.login ? esc(l.login) : '', l.keeper ? 'password: ' + esc(first(pname(l.keeper))) : ''].filter(Boolean).join(' · ') + '</span>'
        + '</div></div>';
    });
  });
  if (!ls.length) h += empty(all.length ? 'nothing matches.' : (S.got.links ? 'no links yet.' : 'loading.'));
  return h;
}

function viewChanges(){
  var acts = S.activity, me = S.email, prev = S.prevSeen || S.seen;
  var canNotify = 'Notification' in window, perm = canNotify ? Notification.permission : 'unsupported';
  var h = '<div class="h"><h1>changes</h1></div>';
  h += '<div class="acts" style="padding-bottom:6px">'
    + (perm === 'granted' ? '<span class="mute">notifications are on for this device.</span>' : perm === 'denied' ? '<span class="mute">notifications are blocked in this browser’s settings.</span>' : canNotify ? tb('notify', 'notify me on this device', '', 'p') : '<span class="mute">this browser does not support notifications.</span>')
    + '</div>';
  if (!acts.length) return h + empty('nothing yet. changes appear here as soon as someone makes them.');
  var day = '';
  acts.forEach(function(a){
    var d = new Date(a.at), dk = d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate());
    if (dk !== day){ day = dk; h += gh(dk === today() ? 'today' : dk === addDays(today(), -1) ? 'yesterday' : fmtDay(dk)); }
    var t = actText(a), mine = String(a.by_email || '').toLowerCase() === me, isNew = !mine && a.at > prev;
    var pid = S.members[String(a.by_email || '').toLowerCase()] ? S.members[String(a.by_email || '').toLowerCase()].person : '';
    var exists = D[a.tbl] && D[a.tbl][a.doc_id] && !D[a.tbl][a.doc_id]._hidden && a.action !== 'delete';
    h += '<div class="act-row' + (isNew ? ' new' : '') + '"><span class="tm">' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</span>'
      + '<span class="wh">' + (pid ? dot(pid) : '') + esc(mine ? 'you' : memberName(a.by_email)) + '</span>'
      + '<span class="wt"><span class="mute">' + esc(t.verb) + '</span> ' + (t.hidden ? '<span class="hid" aria-hidden="true">' + blurText(14) + '</span>' : exists ? '<button type="button" class="what" data-act="goto"' + A(a.tbl, a.doc_id) + '>' + esc(t.name) + '</button>' : esc(t.name)) + '</span>'
      + (t.fields.length ? '<span class="fx">' + esc(t.fields.join(', ')) + '</span>' : '') + '</div>';
  });
  return h;
}

/* ---------- sign in ---------- */
function viewSignin(){
  var d = new Date(), ghost = 'background:none;color:#fff;border:1px solid #fff';
  return '<div class="signin"><div class="bar"><span>function-system</span><span class="soft">' + esc(CFG.org || '') + '</span></div><div class="mid">'
    + '<form id="loginf" novalidate><div style="display:flex;flex-direction:column;gap:10px"><h1>sign in</h1>'
    + '<p>' + (S.loginMode === 'pw' ? 'write your address and the password you chose inside function-system.' : 'write your address and ask for a code: it arrives by email. then write the code below. if you already have one, write it directly. once in, you stay signed in on this device.') + '</p></div>'
    + '<div style="display:flex;flex-direction:column;gap:6px"><label for="l-mail">email</label><input id="l-mail" type="email" autocomplete="email" placeholder="name@example.org" value="' + esc(S.loginEmail) + '"></div>'
    + (S.loginMode === 'pw' ? '' : '<div style="display:flex;align-items:baseline;gap:18px;flex-wrap:wrap"><button type="button" class="go" data-act="sendcode" style="' + ghost + '"' + (S.loginBusy === 'send' ? ' disabled' : '') + '>' + (S.loginBusy === 'send' ? 'sending…' : S.loginSent ? 'send again' : 'send code') + '</button>'
    + (S.loginSent ? '<span style="font-size:13px;color:rgba(255,255,255,.75)">sent to ' + esc(S.loginSent) + '. check your email.</span>' : '') + '</div>')
    + (S.loginMode === 'pw' ? '<div style="display:flex;flex-direction:column;gap:6px;padding-top:8px"><label for="l-pw">password</label><input id="l-pw" type="password" autocomplete="current-password"></div>' : '<div style="display:flex;flex-direction:column;gap:6px;padding-top:8px"><label for="l-code">code</label><input id="l-code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="10" placeholder="000000" style="font-size:22px;letter-spacing:.3em;font-variant-numeric:tabular-nums"></div>')
    + '<div><button type="submit" class="go"' + (S.loginBusy === 'verify' ? ' disabled' : '') + '>' + (S.loginBusy === 'verify' ? 'checking…' : 'enter') + '</button></div>' + '<div><button type="button" data-act="loginmode" style="background:none;border:0;color:#fff;font-size:13px;padding:0;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.5)">' + (S.loginMode === 'pw' ? 'use a code instead' : 'i have a password') + '</button></div>'
    + (S.loginErr ? '<p style="color:#fff">' + esc(S.loginErr) + '</p>' : '')
    + '</form></div><div class="bar soft"><span>' + (CFG.contact ? 'no access? <a href="mailto:' + esc(CFG.contact) + '?subject=function-system%20access" style="color:#fff;border-bottom:1px solid rgba(255,255,255,.5)">ask here</a>.' : '') + '</span><span>' + DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() + '</span></div></div>';
}
function viewNotMember(){
  return '<div class="signin"><div class="bar"><span>function-system</span><span class="soft">' + esc(CFG.org || '') + '</span></div><div class="mid"><div style="max-width:380px;display:flex;flex-direction:column;gap:18px">'
    + '<h1>not on the list</h1><p>' + esc(S.email) + ' is signed in but is not among the people allowed in.' + (CFG.contact ? ' ask for access at ' + esc(CFG.contact) + '.' : '') + '</p>'
    + '<button type="button" class="go" data-act="signout">sign out</button></div></div><div class="bar soft"><span></span><span></span></div></div>';
}

/* ---------- render ---------- */
var raf = 0;
function schedule(){ if (raf) return; raf = requestAnimationFrame(function(){ raf = 0; render(); }); }
// swipe a file row to the left on a phone to show delete; tap delete to remove it
(function(){
  var st = null, OPEN = 88;
  function rowOf(t){ var r = t && t.closest && t.closest('.swp .swr'); return r; }
  document.addEventListener('touchstart', function(ev){
    var r = rowOf(ev.target);
    if (!r){ if (S.swOpen && !(ev.target.closest && ev.target.closest('.swdel'))){ S.swOpen = null; document.querySelectorAll('.swp.open').forEach(function(x){ x.classList.remove('open'); }); } return; }
    var it = r.parentNode, t = ev.touches[0];
    st = {r:r, it:it, x:t.clientX, y:t.clientY, base:it.classList.contains('open') ? -OPEN : 0, dx:0, lock:''};
  }, {passive:true});
  document.addEventListener('touchmove', function(ev){
    if (!st) return; var t = ev.touches[0], dx = t.clientX - st.x, dy = t.clientY - st.y;
    if (!st.lock){ if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; st.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; if (st.lock === 'x') st.it.classList.add('drag'); }
    if (st.lock !== 'x') return;
    if (ev.cancelable) ev.preventDefault();
    st.dx = dx; var v = Math.min(0, Math.max(-OPEN * 1.6, st.base + dx));
    st.r.style.transform = 'translateX(' + v + 'px)';
  }, {passive:false});
  document.addEventListener('touchend', function(){
    if (!st) return; var s0 = st; st = null;
    if (s0.lock !== 'x') return;
    s0.it.classList.remove('drag'); s0.r.style.transform = '';
    var open = s0.base + s0.dx < -OPEN / 2, id = s0.it.getAttribute('data-sw');
    document.querySelectorAll('.swp.open').forEach(function(x){ if (x !== s0.it) x.classList.remove('open'); });
    s0.it.classList.toggle('open', open); S.swOpen = open ? id : null;
    s0.it.dataset.moved = '1'; setTimeout(function(){ delete s0.it.dataset.moved; }, 400);
  });
  document.addEventListener('click', function(ev){
    var it = ev.target.closest && ev.target.closest('.swp');
    if (it && it.dataset.moved && !ev.target.closest('.swdel')){ ev.preventDefault(); ev.stopPropagation(); }
    else if (it && it.classList.contains('open') && !ev.target.closest('.swdel')){ ev.preventDefault(); ev.stopPropagation(); it.classList.remove('open'); S.swOpen = null; }
  }, true);
})();
function render(){
  blurN = 0;
  var ae = document.activeElement, fid = ae && ae.id, sel = null;
  if (fid && ae.selectionStart != null){ try { sel = [ae.selectionStart, ae.selectionEnd]; } catch(e){} }
  if (S.phase === 'boot'){ app.innerHTML = '<div class="boot">function-system</div>'; return; }
  if (S.phase === 'signin'){ app.innerHTML = viewSignin(); restore(fid, sel); return; }
  if (S.phase === 'ready' && !S.isMember){ app.innerHTML = viewNotMember(); return; }
  if (S.holdRender){ S.renderPending = true; return; }
  if (S.phase !== 'ready'){ app.innerHTML = '<div class="boot">function-system <span class="mute" style="font-weight:400;font-size:13px">loading</span></div>'; return; }
  var d = new Date(), theme = document.documentElement.getAttribute('data-theme');
  var dark = theme ? theme === 'dark' : (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  var top = '<header class="top' + (S.menu ? ' open' : '') + '"><div class="in"><button type="button" class="brand" data-act="nav" data-v="today">function-system</button>'
    + '<nav class="nav" aria-label="views">' + GROUPS.map(function(g){
        var here = g[1].indexOf(S.view) >= 0, last = LS.get('fs.g.' + g[0]), v = here ? S.view : (g[1].indexOf(last) >= 0 ? last : g[1][0]);
        if (g[1].length === 1) return '<button type="button" data-act="nav" data-v="' + v + '"' + (here ? ' aria-current="page"' : '') + '>' + g[0] + '</button>';
        return '<span class="ng' + (S.navOpen === g[0] ? ' open' : '') + '"><button type="button" data-act="nav" data-v="' + v + '"' + (here ? ' aria-current="page"' : '') + '>' + v + '</button><button type="button" class="car" data-act="navg" data-g="' + g[0] + '" aria-expanded="' + (S.navOpen === g[0]) + '" aria-label="other ' + g[0] + ' views">\u25BE\uFE0E</button>'
          + (S.navOpen === g[0] ? '<span class="ngl">' + g[1].map(function(x){ return '<button type="button" data-act="nav" data-v="' + x + '"' + (S.view === x ? ' aria-current="page"' : '') + '>' + x + '</button>'; }).join('') + '</span>' : '') + '</span>';
      }).join('') + '</nav>'
    + '<span class="today">' + DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() + '</span>'
    + (function(){ var n = bellCount(); return '<button type="button" class="lnk bell' + (n ? ' on' : '') + '" data-act="bell" aria-expanded="' + S.bell + '" aria-label="for you' + (n ? ', ' + n + ' new' : '') + '">for you' + (n ? '<span class="dot" aria-hidden="true"></span>' : '') + '</button>'; })()
    + '<span class="fsm' + (S.fsMenu ? ' open' : '') + '"><button type="button" class="lnk fsb" data-act="fsmenu" aria-expanded="' + !!S.fsMenu + '" aria-haspopup="menu" aria-label="function-system: settings, theme, about"' + (S.view === 'settings' || S.view === 'about' ? ' aria-current="page"' : '') + '><i class="tico" style="width:24px;height:24px;--m:url(/icons/tools/fs.png?v=' + TOOL_ICON_V + ')" aria-hidden="true"></i></button>'
    + (S.fsMenu ? '<div class="fsml" role="menu"><button type="button" role="menuitem" data-act="nav" data-v="settings">settings</button>'
      + '<div class="fsmt"><span>theme</span>' + [['light','light'],['dark','dark'],['blue','blue']].map(function(o){ return '<button type="button" role="menuitem" data-act="settheme" data-k="theme" data-v="' + o[0] + '" aria-pressed="' + ((theme || (dark ? 'dark' : 'light')) === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'
      + (S.isMember ? '<button type="button" role="menuitem" class="cmode" data-act="cmode" aria-pressed="' + !!(window.CS && window.CS.mode) + '">comment mode <span class="k">c</span><span class="cnum"></span></button>' : '')
      + '<button type="button" role="menuitem" data-act="nav" data-v="about">about · ' + (S.version || 'version') + '</button>'
      + '<button type="button" role="menuitem" data-act="signout">sign out</button></div>' : '') + '</span>'
    + '<button type="button" class="lnk menu" data-act="menu" aria-expanded="' + S.menu + '">' + (S.menu ? 'close' : 'menu') + '</button></div></header>';
  var note0 = !S.newVersion ? '' : '<div class="note" role="status"><span>a newer version of function-system is online</span><button type="button" class="tb" style="padding:0" data-act="reloadapp">reload</button></div>';
  var note = note0 + (S.notice ? '<div class="note" role="status"><span>' + esc(S.notice) + '</span><button type="button" class="tb" style="padding:0" data-act="unnote">close</button></div>' : '');
  var body = S.view === 'today' ? viewToday() : S.view === 'week' ? (window.viewWeek ? window.viewWeek() : '') : S.view === 'calendar' ? viewCalendar() : S.view === 'projects' ? viewProjects() : S.view === 'tasks' ? viewTasks() : S.view === 'grants' ? viewGrants() : S.view === 'people' ? viewPeople() : S.view === 'intake' ? viewIntake() : S.view === 'links' ? viewLinks() : S.view === 'tools' ? viewBoards() : S.view === 'docs' ? (window.viewDocs ? window.viewDocs() : '') : S.view === 'talk' ? (window.viewTalk ? window.viewTalk() : '') : S.view === 'settings' ? viewSettings() : S.view === 'about' ? viewAbout() : viewChanges();
  var grp = groupOf(S.view), sub = grp && grp[1].length > 1 ? '<div class="subnav" role="tablist" aria-label="' + grp[0] + '">' + grp[1].map(function(x){ var un = x === 'talk' && S.view !== 'talk' && window.fsTalkUnread ? window.fsTalkUnread() : 0; return '<button type="button" role="tab" data-act="nav" data-v="' + x + '" aria-selected="' + (S.view === x) + '">' + x + (un ? ' <span class="tun">' + un + '</span>' : '') + '</button>'; }).join('') + '</div>' : '';
  var typed = S.remoteTick ? keepTyped() : []; S.remoteTick = false;
  app.innerHTML = top + (S.bell ? bellPanel() : '') + '<main class="main' + (S.view === 'week' ? ' wide' : '') + '">' + sub + note + body + '</main>';
  putTyped(typed);
  if (window.fsDocsAfterRender) window.fsDocsAfterRender();
  if (window.fsCommentsAfterRender) window.fsCommentsAfterRender();
  if (window.fsWeekAfterRender) window.fsWeekAfterRender();
  restore(fid, sel);
  if (S.scrollTo){ var el = document.getElementById(S.scrollTo); S.scrollTo = ''; if (el) el.scrollIntoView({block:'center'}); }
}
// what someone is typing in a field that is not saved as they type (a comment, a quick add, a note) survives a redraw
// caused by somebody else's change: fields are matched by id or by their data attributes
function fieldKey(n){ if (n.id) return '#' + n.id; var a = [], ds = n.dataset || {}; for (var k in ds) a.push(k + '=' + ds[k]); if (n.name) a.push('name=' + n.name); return a.length ? n.tagName + '|' + a.sort().join('|') : ''; }
function keepTyped(){
  var out = [], ae = document.activeElement;
  app.querySelectorAll('textarea, input:not([type]), input[type=text], input[type=search], input[type=email], input[type=url], input[type=number]').forEach(function(n){
    var k = fieldKey(n); if (!k || n.value === n.defaultValue) return;
    var o = {k:k, v:n.value, focus: n === ae}; if (o.focus){ try { o.sel = [n.selectionStart, n.selectionEnd]; } catch(e){} }
    out.push(o);
  });
  return out;
}
function putTyped(list){
  list.forEach(function(o){
    var hit = null; app.querySelectorAll('textarea, input').forEach(function(n){ if (!hit && fieldKey(n) === o.k) hit = n; });
    if (!hit) return;
    // a field the new view already fills with what was typed (because it was saved) is left alone
    if (hit.value === hit.defaultValue && hit.value !== o.v) hit.value = o.v;
    if (o.focus){ try { hit.focus({preventScroll:true}); if (o.sel) hit.setSelectionRange(o.sel[0], o.sel[1]); } catch(e){} }
  });
}
function restore(fid, sel){ if (!fid) return; var n = document.getElementById(fid); if (n){ try { n.focus({preventScroll:true}); if (sel) n.setSelectionRange(sel[0], sel[1]); } catch(e){} } }

/* ---------- writes ---------- */
function setTaskStatus(id, st){ var t = D.tasks[id]; if (!t) return; DB.patch('tasks', id, {status:st, doneOn: st === 'done' ? (t.doneOn || today()) : '', review:false}); }
function cleanTask(d){
  var o = {name:String(d.name || '').trim(), status:d.status || 'next', priority:d.priority || 'medium', owner:d.owner || '', 'with':(d['with'] || []).filter(function(x){ return x !== d.owner; }), due:d.due || '', project:d.project || '',
    branch:d.branch || '', grant:d.grant || '', waitsFor:(d.waitsFor || []).slice(), call:String(d.call || '').trim(), notes:d.notes || '', review:!!d.review};
  if (!o.branch && D.projects[o.project]) o.branch = D.projects[o.project].branch || '';
  if (!o.branch && D.grants[o.grant]) o.branch = D.grants[o.grant].branch || '';
  return o;
}
// changes to something that already exists save by themselves a moment after typing stops
function autoSave(){ if (!S.edit || !S.edit.id) return; clearTimeout(S.asT); S.asT = setTimeout(function(){ if (S.edit && S.edit.id) saveEdit(true); }, 900); }
function saveEdit(keep){
  var e = S.edit; if (!e) return;
  var d = e.d, name = String(d.name || '').trim();
  if (!name){ e.err = 'a name is needed.'; schedule(); return; }
  var base = e.id ? (D[e.kind][e.id] || {}) : {created:today(), src:'function-system'};
  var o = {}; for (var k in base) if (k.charAt(0) !== '_') o[k] = base[k];
  var c;
  if (e.kind === 'tasks'){ c = cleanTask(d); c.doneOn = c.status === 'done' ? (base.doneOn || today()) : ''; }
  else if (e.kind === 'projects') c = {name:name, kind:d.kind || '', parent:D.projects[d.parent] && d.parent !== e.id ? d.parent : '', also:(d.also || []).slice(), branch:(D.projects[d.parent] && d.parent !== e.id ? projHome(D.projects[d.parent]) : '') || d.branch || '', stage:d.stage || 'upstream', owner:d.owner || '', 'with':(d['with'] || []).filter(function(x){ return x !== d.owner; }), target:d.target || '', format:(d.format || []).slice(), link:String(d.link || '').trim(), notes:d.notes || ''};
  else if (e.kind === 'grants') c = {name:name, org:d.org || '', place:d.place || '', kind:d.kind || 'grant', status:d.status || 'open', deadline:d.deadline || '', fit:+d.fit || 0, track:d.track || TRACKS[0], branch:d.branch || '', project:d.project || '', owner:d.owner || '', url:String(d.url || '').trim(), caveat:d.caveat || '', notes:d.notes || '', checked:base.checked || today()};
  else if (e.kind === 'recurring'){ c = {name:name, cadence:d.cadence || 'weekly', weekday:+d.weekday || 0, monthday:Math.min(31, Math.max(1, +d.monthday || 1)), what:String(d.what || 'is due').trim(), lead:+d.lead || 0, start:d.start || '', owner:d.owner || '', 'with':(d['with'] || []).slice(), branch:d.branch || (D.projects[d.project] ? D.projects[d.project].branch : '') || '', project:d.project || '', notes:d.notes || '', paused:!!d.paused}; }
  else if (e.kind === 'events'){ if (!d.date){ e.err = 'a date is needed.'; schedule(); return; } c = {name:name, kind:d.kind || 'event', date:d.date, time:d.time || '', dur:d.dur || '', meet:d.meet || '', end:d.end && d.end > d.date ? d.end : '', owner:d.owner || '', 'with':(d['with'] || []).filter(function(x){ return x !== d.owner; }), project:d.project || '', branch:D.projects[d.project] ? D.projects[d.project].branch : '', call:String(d.call || '').trim(), notes:d.notes || ''}; }
  else if (e.kind === 'polls'){ var opts = d.options.filter(function(x){ return x.date; }); if (opts.length < 2){ e.err = 'at least two dates.'; schedule(); return; } c = {name:name, closes:d.closes || '', project:d.project || '', by:base.by || S.me, 'with':(d['with'] || []).slice(), dur:d.dur || '', meet:d.meet === 'no' ? 'no' : 'yes', options:opts.map(function(x){ return {date:x.date, time:x.time || '', label:'', votes:x.votes || []}; }).sort(function(a,b){ return (a.date + a.time).localeCompare(b.date + b.time); }), closed:false}; }
  else if (e.kind === 'boards') c = {name:name, project:d.project || '', branch:d.branch || (D.projects[d.project] ? D.projects[d.project].branch : ''), owner:d.owner || base.owner || S.me || '', 'with':(d['with'] || []).slice(), notes:d.notes || '', visibleTo:(d.visibleTo || []).slice(), folder:String(d.folder || '').trim()};
  else if (e.kind === 'links'){ var u = String(d.url || '').trim(); if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u; c = {name:name, url:u, kind:d.kind || 'site', project:D.projects[d.project] ? d.project : '', branch:d.branch || (D.projects[d.project] ? projHome(D.projects[d.project]) : '') || '', login:String(d.login || '').trim(), keeper:d.keeper || '', notes:d.notes || '', visibleTo:(d.visibleTo || []).slice()}; }
  else if (e.kind === 'people') c = {name:name, role:d.role || '', status:d.status || 'guest', branches:(d.branches || []).slice(), color:d.color || '#737373', note:d.note || '', order:base.order || (Object.keys(D.people).length + 1)};
  else c = {name:name, glyph:String(d.glyph || '').trim().slice(0, 2), track:d.track || TRACKS[0], order:+d.order || 99, team:(d.team || []).slice(), note:d.note || ''};
  if (S.isAdmin && (e.kind === 'tasks' || e.kind === 'projects' || e.kind === 'grants' || e.kind === 'events')) c.visibleTo = (d.visibleTo || []).slice();
  if (e.kind === 'boards' && (d.tool || base.tool)){ c.tool = d.tool || base.tool; if (c.tool === 'xnihil'){ c.mode = d.mode || base.mode || 'image'; c.format = d.format || base.format || 'post45'; } }
  for (var k2 in c) o[k2] = c[k2];
  var prefix = {tasks:'t', projects:'p', grants:'g', people:'u', recurring:'r', events:'e', polls:'v', branches:'b', links:'l', boards:'w'}[e.kind];
  var id = e.id || (e.kind === 'people' || e.kind === 'branches' ? slugId(e.kind, name) : uid(prefix));
  var kind = e.kind;
  if (keep){ e.err = ''; e.savedAt = Date.now(); DB.set(kind, id, o); return; }
  S.edit = null;
  if (!e.id && (kind === 'tasks' || kind === 'projects' || kind === 'grants' || kind === 'people')) { S.open[kind + ':' + id] = true; S.scrollTo = 'r-' + kind + '-' + id; }
  if (e.after) e.after(id);
  var pr = DB.set(kind, id, o);
  if (!e.id && kind === 'boards' && (o.tool === 'xnihil' || o.tool === 'burroughs' || o.tool === 'jlt' || o.tool === 'ggl' || o.tool === 'cormac') && pr && pr.then) pr.then(function(r){ if (!r || !r.error) location.href = (o.tool === 'burroughs' ? '/x-nihil/burroughs.html?id=' : o.tool === 'jlt' ? '/x-nihil/jlt.html?id=' : o.tool === 'ggl' ? '/x-nihil/ggl.html?id=' : o.tool === 'cormac' ? '/x-nihil/cormac.html?id=' : '/x-nihil/?id=') + encodeURIComponent(id); });
}
function slugId(kind, name){ var s = String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'x'; var id = s, n = 2; while (D[kind][id]) id = s + '-' + (n++); return id; }
function quickAdd(text, pre){
  var q = parseQuick(String(text || '').trim()); if (!q.name) return;
  var d = blank('tasks', {name:q.name, project:q.project, priority:q.priority, due:q.due});
  var p = effPerson(); if (p && !pre) d.owner = p;
  for (var k in (pre || {})) d[k] = pre[k];
  var o = cleanTask(d); o.created = today(); o.src = 'function-system'; o.doneOn = '';
  DB.set('tasks', uid('t'), o);
}
function icsFor(kind, id, due){
  var x = D[kind][id]; if (!x) return null;
  var name = x.name, start = '', end = '', desc = x.notes || '';
  if (kind === 'tasks'){ start = x.due; } else if (kind === 'grants'){ start = x.deadline; name = name + ' (deadline)'; desc = [x.org, safeUrl(x.url)].filter(Boolean).join('\n'); }
  else if (kind === 'projects'){ start = x.target; } else if (kind === 'events'){ start = x.date; end = x.end; if (safeUrl(x.call)) desc = (desc ? desc + '\n' : '') + safeUrl(x.call); }
  else if (kind === 'recurring'){ start = due ? addDays(due, -(+x.lead || 0)) : ''; name = name + (x.lead ? ', to deliver' : ''); }
  if (!start) return null;
  function f(s){ return s.replace(/-/g, ''); }
  var timed = kind === 'events' && /^\d\d:\d\d$/.test(x.time || '');
  if (timed){ var mins = +(x.dur || 60), st = new Date(start + 'T' + x.time + ':00'), en = new Date(st.getTime() + mins * 60000); var fl = function(dt){ return dt.getFullYear() + ('0' + (dt.getMonth() + 1)).slice(-2) + ('0' + dt.getDate()).slice(-2) + 'T' + ('0' + dt.getHours()).slice(-2) + ('0' + dt.getMinutes()).slice(-2) + '00'; }; }
  var lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//function-system//EN','BEGIN:VEVENT','UID:' + kind + '-' + id + (due ? '-' + due : '') + '@function-system','DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
    timed ? 'DTSTART;TZID=Europe/Rome:' + fl(st) : 'DTSTART;VALUE=DATE:' + f(start), timed ? 'DTEND;TZID=Europe/Rome:' + fl(en) : 'DTEND;VALUE=DATE:' + f(addDays(end && end > start ? end : start, 1)), 'SUMMARY:' + String(name).replace(/[,;]/g, '\\$&'), 'DESCRIPTION:' + String(desc).replace(/\n/g, '\\n').replace(/[,;]/g, '\\$&'), 'END:VEVENT','END:VCALENDAR'];
  return {name:name, text:lines.join('\r\n')};
}
function download(filename, text){
  try { var b = new Blob([text], {type:'text/calendar'}); var u = URL.createObjectURL(b); var a = document.createElement('a'); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); }, 500); }
  catch(e){ S.notice = 'the calendar file could not be created in this browser.'; schedule(); }
}

/* ---------- events ---------- */
document.addEventListener('click', function(ev){ if (S.navOpen && !ev.target.closest('.ng')){ S.navOpen = ''; schedule(); } if (S.fsMenu && !ev.target.closest('.fsm')){ S.fsMenu = false; schedule(); } });
function setView(v){ var g = groupOf(v); if (g) LS.set('fs.g.' + g[0], v); if (v === 'changes' && S.view !== 'changes'){ S.prevSeen = S.seen; S.seen = new Date().toISOString(); LS.set('fs.seen', S.seen); } S.view = v; S.edit = null; S.del = null; S.menu = false; LS.set('fs.view', v); try { history.replaceState(null, '', '#' + v); } catch(e){} }
app.addEventListener('click', function(ev){
  var el = ev.target.closest('[data-act]'); if (!el || !app.contains(el)) return;
  var a = el.dataset.act, id = el.dataset.id, kind = el.dataset.kind;
  if (a === 'nav'){ S.navOpen = ''; S.fsMenu = false; setView(el.dataset.v); window.scrollTo(0, 0); }
  else if (a === 'fsmenu'){ S.fsMenu = !S.fsMenu; }
  else if (a === 'famfold'){ S.open['famc:' + id] = !S.open['famc:' + id]; }
  else if (a === 'famlink'){ S.edit = {kind:'links', id:null, d:blank('links', {branch:id, kind:el.dataset.k || 'site'})}; S.del = null; }
  else if (a === 'famch'){ if (window.DS){ window.DS.ch = id; window.DS.block = ''; } setView('docs'); window.scrollTo(0, 0); }
  else if (a === 'tmode'){ S.f.tmode = el.dataset.v; LS.set('fs.tmode', el.dataset.v); }
  else if (a === 'topen'){ S.open['card:' + id] = !S.open['card:' + id]; if (S.open['card:' + id]) setTimeout(function(){ var n = app.querySelector('.topen .tline'); if (n && window.innerWidth > 700) n.focus(); }, 40); }
  else if (a === 'tcheck'){ var tk2 = D.tasks[id]; if (tk2) setTaskStatus(id, tk2.status === 'done' ? 'week' : 'done'); }
  else if (a === 'tstat'){ DB.patch('tasks', id, {status:el.dataset.v, doneOn:'', review:false}); }
  else if (a === 'tdue'){ DB.patch('tasks', id, {due:el.dataset.v}); }
  else if (a === 'pdue'){ perPatch(id, {due:el.dataset.v}); }
  else if (a === 'tlopen'){ S.open['tl:' + el.dataset.v] = !S.open['tl:' + el.dataset.v]; }
  else if (a === 'task2ai'){ var tl = app.querySelector('.tline[data-id="' + id + '"]'), tv = tl ? tl.value.trim() : '', tk3 = D.tasks[id]; if (!tv){ S.notice = 'write what should change first, in words.'; } else if (tk3){ S.ask = 'About the task "' + tk3.name + '" (' + id + '): ' + tv; askSend(); window.scrollTo(0, 0); } }
  else if (a === 'calmake'){ calMake(); }
  else if (a === 'calcopy'){ var cu = document.getElementById('calurl'); if (cu){ var done = function(){ S.calCopied = true; schedule(); setTimeout(function(){ S.calCopied = false; schedule(); }, 1500); }; if (navigator.clipboard) navigator.clipboard.writeText(cu.value).then(done, function(){ cu.select(); }); else { cu.select(); } } return; }
  else if (a === 'navg'){ S.navOpen = S.navOpen === el.dataset.g ? '' : el.dataset.g; }
  else if (a === 'daytick'){ var its = dayItems(), it = its.filter(function(x){ return x.id === id; })[0]; if (it){ if (it.task && D.tasks[it.task]){ var tk = D.tasks[it.task]; setTaskStatus(it.task, tk.status === 'done' ? 'week' : 'done'); } else it.done = !it.done; saveDay(its); } return; }
  else if (a === 'pertick'){ var pc = D.personal[id]; if (pc) perPatch(id, {done:!pc.done, doneOn:pc.done ? '' : today()}); return; }
  else if (a === 'perrm'){ DB.del('personal', id); return; }
  else if (a === 'dayrm'){ saveDay(dayItems().filter(function(x){ return x.id !== id; })); return; }
  else if (a === 'dayadd'){ var its2 = dayItems(); its2.push({id:uid('d'), t:'', task:id, done:false}); saveDay(its2); return; }
  else if (a === 'askmic'){ toggleMic(); return; }
  else if (a === 'vlang'){ LS.set('fs.vlang', el.dataset.v); }
  else if (a === 'pref'){ savePref(el.dataset.k, el.dataset.v); return; }
  else if (a === 'buddy'){ if (window.fsBuddyPick) window.fsBuddyPick(el.dataset.v); else LS.set('fs.buddy', el.dataset.v); }
  else if (a === 'settheme'){ document.documentElement.setAttribute('data-theme', el.dataset.v); LS.set('fs.theme', el.dataset.v); }
  else if (a === 'bell'){ S.bell = !S.bell; if (!S.bell){ S.bellSeen = new Date().toISOString(); LS.set('fs.bell', S.bellSeen); } }
  else if (a === 'bellgo'){ S.bell = false; S.bellSeen = new Date().toISOString(); LS.set('fs.bell', S.bellSeen); setView(el.dataset.v); if (el.dataset.to) S.scrollTo = el.dataset.to; else window.scrollTo(0, 0); }
  else if (a === 'menu'){ S.menu = !S.menu; }
  else if (a === 'theme'){ var cur = document.documentElement.getAttribute('data-theme'); var isDark = cur ? cur === 'dark' : (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); var nx = cur === 'blue' ? 'light' : (isDark ? 'blue' : 'dark'); document.documentElement.setAttribute('data-theme', nx); LS.set('fs.theme', nx); }
  else if (a === 'toggle'){ var k = el.dataset.key; S.open[k] = !S.open[k]; }
  else if (a === 'fperson'){ S.f.person = el.dataset.v; }
  else if (a === 'fset'){ var v = el.dataset.v; S.f[el.dataset.k] = v === 'true' ? true : v === 'false' ? false : v; }
  else if (a === 'cmode'){ S.f.cmode = el.dataset.v; }
  else if (a === 'goto'){
    var dest = {tasks:'tasks', projects:'projects', grants:'grants', events:'calendar', recurring:'calendar', polls:'calendar', people:'people', links:'links', boards:'tools'}[kind] || 'today';
    setView(dest);
    if (kind === 'tasks'){ S.f.person = ''; S.f.branch = ''; if (D.tasks[id] && D.tasks[id].status === 'done') S.f.done = true; }
    if (kind === 'grants' && D.grants[id] && !GLIVE[D.grants[id].status]) S.f.gshow = 'all';
    if (kind === 'projects' && D.projects[id]){ var st = D.projects[id].stage; if (st === 'done' || st === 'parked') S.f.pshow = 'all'; }
    if (kind === 'events' || kind === 'recurring'){ var src = D[kind][id]; if (src && W()){ startEdit(kind, id); } }
    else { S.open[kind + ':' + id] = true; S.scrollTo = 'r-' + kind + '-' + id; }
  }
  else if (a === 'tick'){ var t = D.tasks[id]; if (t) setTaskStatus(id, t.status === 'done' ? 'next' : 'done'); }
  else if (a === 'keep'){ DB.patch('tasks', id, {review:false}); }
  else if (a === 'rtick'){ var r = D.recurring[id], due = el.dataset.due; if (r && due){ var dn = {}; var old = r.done || {}; for (var x in old) dn[x] = old[x]; if (dn[due]) delete dn[due]; else dn[due] = S.me || 'done'; DB.patch('recurring', id, {done:dn}); } }
  else if (a === 'quicknew'){
    // a click on an app opens a new file in it straight away; name, folder and the rest can be set later
    var tl = el.dataset.tool, now = new Date(), nm = 'untitled ' + (TOOL_NAME[tl] || tl) + ' ' + now.getDate() + ' ' + MON[now.getMonth()];
    var bd = blank('boards', tl === 'fling' ? {name:nm} : tl === 'xncut' ? {name:nm, tool:'xnihil', mode:'video'} : tl === 'xdeck' ? {name:nm, tool:'xnihil', format:'slides'} : {name:nm, tool:tl}), bid = uid('w');
    if (D.people[S.me]) bd.owner = S.me;
    el.disabled = true; S.notice = 'opening a new ' + (TOOL_NAME[tl] || tl) + ' file…';
    var pr2 = DB.set('boards', bid, bd);
    var go = function(){ location.href = (tl === 'xnihil' || tl === 'xncut' || tl === 'xdeck' ? '/x-nihil/?id=' : tl === 'burroughs' ? '/x-nihil/burroughs.html?id=' : tl === 'jlt' ? '/x-nihil/jlt.html?id=' : tl === 'ggl' ? '/x-nihil/ggl.html?id=' : tl === 'cormac' ? '/x-nihil/cormac.html?id=' : tl === 'gnosys' ? '/x-nihil/gnosys.html?id=' : '/boards/?id=') + encodeURIComponent(bid); };
    if (pr2 && pr2.then) pr2.then(function(r){ if (r && r.error){ S.notice = 'could not create the file: ' + r.error.message; el.disabled = false; schedule(); } else go(); }); else go();
  }
  else if (a === 'new'){ S.edit = {kind:kind, id:null, d:blank(kind, el.dataset.tool === 'xnihil' ? {tool:'xnihil', mode:'image', format:'post45'} : el.dataset.tool ? {tool:el.dataset.tool} : null)}; S.del = null; }
  else if (a === 'xshare' || a === 'xcopy'){
    // a public, read-only link to the slides of an x–屏 file
    var bid = el.dataset.id, bb = D.boards[bid]; if (!bb) return;
    var tok = bb.share && bb.share.token && bb.share.token.length >= 20 ? bb.share.token : Array.from(crypto.getRandomValues(new Uint8Array(18))).map(function(x){ return x.toString(16).padStart(2, '0'); }).join('');
    var url = location.origin + '/x-nihil/?share=' + tok;
    var copy = function(){ (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function(){ S.notice = 'public link copied: anyone with it sees the slides, read only'; schedule(); }, function(){ prompt('the public link', url); }); };
    if (a === 'xcopy') { copy(); return; }
    S.sb.rpc('patch_doc', { tbl: 'boards', doc_id: bid, patch: { share: { on: true, token: tok } } }).then(function(r){ if (r && r.error){ S.notice = 'could not share: ' + r.error.message; schedule(); return; } bb.share = { on: true, token: tok }; copy(); schedule(); });
    return;
  }
  else if (a === 'appf'){ var av = el.dataset.v || '', cur = String(S.f.apps || '').split(',').filter(Boolean); if (!av) cur = []; else if (cur.indexOf(av) >= 0) cur = cur.filter(function(x){ return x !== av; }); else cur.push(av); S.f.apps = cur.join(','); S.f.app = ''; }
  else if (a === 'xfmt'){ if (S.edit){ var xv = el.dataset.v.split(':'); S.edit.d.mode = xv[0]; S.edit.d.format = xv[1]; } }
  else if (a === 'edit'){ if (el.dataset.goto){ setView(el.dataset.goto); S.open[kind + ':' + id] = true; S.scrollTo = 'r-' + kind + '-' + id; } startEdit(kind, id); }
  else if (a === 'cancel'){ S.edit = null; }
  else if (a === 'save'){ saveEdit(); return; }
  else if (a === 'chip'){ if (S.edit){ var arr = S.edit.d[el.dataset.f] = (S.edit.d[el.dataset.f] || []).slice(), cv = el.dataset.v, i = arr.indexOf(cv); if (i >= 0) arr.splice(i, 1); else arr.push(cv); autoSave(); } }
  else if (a === 'color'){ if (S.edit){ S.edit.d.color = el.dataset.v; autoSave(); } }
  else if (a === 'unwait'){ if (S.edit) S.edit.d.waitsFor = S.edit.d.waitsFor.filter(function(x){ return x !== el.dataset.v; }); }
  else if (a === 'del'){ S.del = kind + ':' + id; }
  else if (a === 'delno'){ S.del = null; }
  else if (a === 'swdel'){ S.swOpen = null; var gone = D[kind] && D[kind][id] ? (D[kind][id].name || 'file') : 'file'; DB.del(kind, id); S.notice = gone + ' deleted.'; }
  else if (a === 'delyes'){ S.del = null; if (S.edit && S.edit.id === id) S.edit = null; delete S.open[kind + ':' + id]; var dn2 = D[kind] && D[kind][id] && D[kind][id].name; DB.del(kind, id); if (kind === 'boards') S.notice = (dn2 || 'file') + ' deleted.'; }
  else if (a === 'ics'){ var ic = icsFor(kind, id, el.dataset.due); if (ic) download(String(ic.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) + '.ics', ic.text); else S.notice = 'no date to put in a calendar yet.'; }
  else if (a === 'vote'){ var pl = D.polls[id]; if (pl && S.me){ var opts = JSON.parse(JSON.stringify(pl.options || [])), oi = +el.dataset.i, vs = opts[oi].votes || []; var j = vs.indexOf(S.me); if (j >= 0) vs.splice(j, 1); else vs.push(S.me); opts[oi].votes = vs; DB.patch('polls', id, {options:opts}); } }
  else if (a === 'closepoll'){ var pq = D.polls[id]; if (pq){ var best = (pq.options || []).slice().sort(function(x,y){ return (y.votes || []).length - (x.votes || []).length || String(x.date).localeCompare(y.date); })[0]; if (best && best.date){ var voters = best.votes || []; var inv = (pq['with'] || []).concat(voters).filter(function(v, k, a){ return v && v !== pq.by && a.indexOf(v) === k; }); DB.set('events', uid('e'), {name:pq.name, kind:'event', date:best.date, time:best.time || '', dur:pq.dur || '', meet:pq.meet === 'yes' && best.time ? 'pending' : '', end:'', owner:pq.by || voters[0] || '', 'with':inv, project:pq.project || '', branch:D.projects[pq.project] ? D.projects[pq.project].branch : '', call:'', notes:'', created:today(), src:'date poll'}); } DB.patch('polls', id, {closed:true, winner:best ? best.date : '', winnerTime:best ? best.time || '' : ''}); S.notice = best && best.date ? pq.name + ' added to the calendar on ' + fmtDay(best.date) + (best.time ? ' at ' + best.time : '') + '.' + (pq.meet === 'yes' && best.time ? ' the google meet link and the invitations arrive within the hour.' : '') : 'poll closed.'; } }
  else if (a === 'addgtask'){ var g = D.grants[id]; if (g){ S.edit = {kind:'tasks', id:null, d:blank('tasks', {grant:id, project:g.project || '', branch:g.branch || '', due:g.deadline || ''})}; setView('tasks'); S.edit = {kind:'tasks', id:null, d:blank('tasks', {grant:id, project:g.project || '', branch:g.branch || '', due:g.deadline || ''})}; window.scrollTo(0, 0); } }
  else if (a === 'grant'){ var em = String(S.access[id] || '').trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ S.notice = 'that does not look like an email address.'; } else { S.access[id] = ''; S.sb.from('members').upsert({email:em, person:id, is_admin:false}).then(function(r){ if (r.error) S.notice = 'not saved: ' + r.error.message; else S.notice = em + ' can now enter. tell them the address of the site.'; loadMembers().then(schedule); }); } }
  else if (a === 'invite'){ sendInvite(el.dataset.email); return; }
  else if (a === 'addinvite'){ addMember(true); return; }
  else if (a === 'addonly'){ addMember(false); return; }
  else if (a === 'revoke'){ var re = el.dataset.email; S.sb.from('members').delete().eq('email', re).then(function(r){ S.notice = r.error ? 'not removed: ' + r.error.message : re + ' can no longer enter.'; loadMembers().then(schedule); }); }
  else if (a === 'intakesend'){ var txt = String(S.intake || '').trim(); if (txt){ DB.set('inbox', uid('i'), {text:txt.slice(0, 60000), status:'new', created:new Date().toISOString(), by:S.me, proposals:[]}); S.intake = ''; S.notice = 'sent to intake. function-system turns it into proposals.'; } }
  else if (a === 'intakeclear'){ S.intake = ''; }
  else if (a === 'approve' || a === 'discard' || a === 'approveedit'){ approveProp(a, el.dataset.inbox, +el.dataset.i); }
  else if (a === 'approveall'){ var aib = D.inbox[el.dataset.inbox]; if (aib) (aib.proposals || []).forEach(function(pp, k){ if (!pp.state && (pp.type !== 'update' || (D[pp.tbl] && D[pp.tbl][pp.id]))) approveProp('approve', el.dataset.inbox, k); }); S.notice = 'all applied.'; }
  else if (a === 'discardall'){ var dib = D.inbox[el.dataset.inbox]; if (dib){ var dps = JSON.parse(JSON.stringify(dib.proposals || [])); dps.forEach(function(pp){ if (!pp.state) pp.state = 'discarded'; }); DB.patch('inbox', el.dataset.inbox, {proposals:dps}); } }
  else if (a === 'asksend'){ askSend(); return; }
  else if (a === 'dbxon'){ S.notice = 'opening dropbox…'; S.sb.functions.invoke('dropbox', { body:{ action:'start' } }).then(function(r){ if (r.error || !r.data || !r.data.url){ S.notice = 'could not start: ' + ((r.data && r.data.error) || (r.error && r.error.message) || 'no answer'); schedule(); return; } location.href = r.data.url; }); }
  else if (a === 'dbxoff'){ if (!confirm('disconnect dropbox for everyone?')) return; S.sb.functions.invoke('dropbox', { body:{ action:'disconnect' } }).then(function(){ dbxStatus(true); }); }
  else if (a === 'draftkeep'){ var inp = document.querySelector('[data-draftname="' + id + '"]'), nm = inp ? inp.value.trim() : ''; if (isUntitled(nm)){ S.notice = 'write a name first.'; if (inp) inp.focus(); schedule(); return; } DB.patch('boards', id, {name:nm}); S.notice = nm + ' kept.'; }
  else if (a === 'draftdel'){ var dn = D.boards[id] ? D.boards[id].name || 'untitled' : 'the file'; if (!confirm('discard ' + dn + '? it cannot be brought back.')) return; DB.del('boards', id); S.notice = dn + ' discarded.'; }
  else if (a === 'signout'){ S.fsMenu = false; S.sb.auth.signOut().then(function(){ location.hash = ''; location.reload(); }); return; }
  else if (a === 'relogin'){ S.loginSent = false; S.loginErr = ''; }
  else if (a === 'sendcode'){ sendCode(); return; }
  else if (a === 'loginmode'){ loginMail(); S.loginMode = S.loginMode === 'pw' ? '' : 'pw'; S.loginErr = ''; LS.set('fs.loginMode', S.loginMode); }
  else if (a === 'setpw'){ var p1 = document.getElementById('pw1'), p2 = document.getElementById('pw2'), v1 = String(p1 && p1.value || ''), v2 = String(p2 && p2.value || '');
    if (v1.length < 8){ S.pwMsg = 'at least 8 characters.'; }
    else if (v1 !== v2){ S.pwMsg = 'the two passwords are different.'; }
    else { S.pwMsg = 'saving\u2026'; S.sb.auth.updateUser({password:v1}).then(function(r){ S.pwMsg = r && r.error ? 'not saved: ' + r.error.message : 'password saved. on a new device: your email, then "i have a password".'; schedule(); }); }
  }
  else if (a === 'notify'){ try { Notification.requestPermission().then(function(r){ S.notice = r === 'granted' ? 'notifications on: you get one when someone changes something and function-system is open or installed on this device.' : 'notifications not enabled.'; schedule(); }); } catch(e){} return; }
  else if (a === 'unnote'){ S.notice = ''; }
  else if (a === 'reloadapp'){ location.reload(); return; }
  else if (a === 'copy'){ var cv = el.dataset.v || ''; var done = function(){ S.notice = 'copied: ' + cv; schedule(); }; try { navigator.clipboard.writeText(cv).then(done, function(){ S.notice = cv; schedule(); }); } catch(e){ S.notice = cv; } return; }
  schedule();
});
function approveProp(a, ibid, pi){
  var ib = D.inbox[ibid]; if (!ib) return;
    var ps = JSON.parse(JSON.stringify(ib.proposals || [])), pr = ps[pi]; if (!pr || pr.state) return;
    if (a === 'discard'){ pr.state = 'discarded'; DB.patch('inbox', ibid, {proposals:ps}); }
    else if (pr.type === 'update'){
      if (D[pr.tbl] && D[pr.tbl][pr.id] && pr.patch){ DB.patch(pr.tbl, pr.id, pr.patch); pr.state = 'approved'; DB.patch('inbox', ibid, {proposals:ps}); S.notice = 'change applied.'; }
    }
    else {
      var after = function(newId){ (pr.blocks || []).forEach(function(bid){ var bt = D.tasks[bid]; if (bt && newId && (bt.waitsFor || []).indexOf(newId) < 0) DB.patch('tasks', bid, {waitsFor:(bt.waitsFor || []).concat([newId])}); }); var ps2 = JSON.parse(JSON.stringify((D.inbox[ibid] || ib).proposals || [])); if (ps2[pi]){ ps2[pi].state = 'approved'; ps2[pi].created = newId; } DB.patch('inbox', ibid, {proposals:ps2}); };
      if (pr.type === 'project'){ var pd = blank('projects', {name:pr.name, branch:pr.branch || '', owner:pr.owner || '', target:pr.due || '', notes:pr.notes || ''}); if (a === 'approveedit'){ S.edit = {kind:'projects', id:null, d:pd, after:after}; setView('projects'); S.edit = {kind:'projects', id:null, d:pd, after:after}; } else { var pid = uid('p'); var po = {}; for (var kk in pd) po[kk] = pd[kk]; po.created = today(); po.src = 'intake'; DB.set('projects', pid, po); after(pid); } }
      else { var td = blank('tasks', {name:pr.name, project:D.projects[pr.project] ? pr.project : '', owner:D.people[pr.owner] ? pr.owner : '', 'with':(pr['with'] || []).filter(function(x){ return D.people[x]; }), due:pr.due || '', priority:pr.priority || 'medium', waitsFor:(pr.waitsFor || []).filter(function(x){ return D.tasks[x]; }), notes:pr.notes || '', status:pr.status || 'next'}); if (a === 'approveedit'){ S.edit = {kind:'tasks', id:null, d:td, after:after}; setView('tasks'); S.edit = {kind:'tasks', id:null, d:td, after:after}; window.scrollTo(0, 0); } else { var tid = uid('t'); var to = cleanTask(td); to.created = today(); to.src = 'intake'; to.doneOn = ''; DB.set('tasks', tid, to); after(tid); } }
    }
}
function askSend(){
  var txt = String(S.ask || '').trim(); if (!txt || S.askBusy) return;
  var id = uid('i');
  S.askBusy = true; S.askMsg = ''; S.ask = ''; schedule();
  DB.set('inbox', id, {text:txt.slice(0, 8000), status:'new', created:new Date().toISOString(), by:S.me, via:'ask', proposals:[]}).then(function(){
    return S.sb.functions.invoke('interpret', {body:{inbox:id}});
  }).then(function(r){
    S.askBusy = false;
    var d = r && r.data;
    if (d && d.proposals){
      var cur = D.inbox[id] || {}; var o = {}; for (var k in cur) o[k] = cur[k];
      o.status = 'processed'; o.summary = d.summary || ''; o.proposals = (cur.proposals || []).concat(d.proposals); D.inbox[id] = o;
      S.askMsg = d.proposals.length ? '' : (d.summary || 'nothing to turn into tasks.');
    } else {
      S.askMsg = 'saved. function-system reads it this evening at the 19:21 round and the proposals appear here.';
    }
    schedule();
  }, function(){ S.askBusy = false; S.askMsg = 'saved. function-system reads it this evening at the 19:21 round and the proposals appear here.'; schedule(); });
}
var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null, rec = null;
function voiceLang(){ return LS.get('fs.vlang') || ((navigator.language || 'it').slice(0, 2) === 'it' ? 'it-IT' : 'en-US'); }
function toggleMic(){
  if (!SR) return;
  if (rec){ try { rec.stop(); } catch(e){} return; }
  var base = String(S.ask || ''); if (base && !/\s$/.test(base)) base += ' ';
  rec = new SR(); rec.lang = voiceLang(); rec.continuous = true; rec.interimResults = true;
  rec.onresult = function(ev){
    var fin = '', tmp = '';
    for (var i = 0; i < ev.results.length; i++){ var t = ev.results[i][0].transcript; if (ev.results[i].isFinal) fin += t; else tmp += t; }
    S.ask = base + fin + tmp; var ta = document.getElementById('ask'); if (ta) ta.value = S.ask;
  };
  rec.onerror = function(ev){ S.askMsg = ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? 'the browser did not allow the microphone. allow it in the site settings, or use the dictation key on the phone keyboard.' : 'voice stopped (' + ev.error + ').'; };
  rec.onend = function(){ rec = null; S.listening = false; schedule(); };
  try { rec.start(); S.listening = true; S.askMsg = ''; } catch(e){ rec = null; S.listening = false; }
  schedule();
}
/* my day: a personal checklist, private to each person (stored in prefs) */
function dayItems(){
  var d = (S.prefs && S.prefs.day) || {}, t0 = today();
  var items = (d.items || []).slice();
  if (d.date !== t0){
    // a new day: keep what was not done, drop what was ticked
    items = items.filter(function(x){ return x.task ? (D.tasks[x.task] && D.tasks[x.task].status !== 'done') : !x.done; }).map(function(x){ return {id:x.id, t:x.t, task:x.task || '', done:false}; });
  }
  return items;
}
function saveDay(items){ savePref('day', {date:today(), items:items}); }
function daySuggest(items){
  if (!S.me) return [];
  var have = {}; items.forEach(function(x){ if (x.task) have[x.task] = 1; });
  var t1 = addDays(today(), 1);
  return tasksModel().filter(function(t){ return t.isOpen && !t._hidden && matchPerson(t, S.me) && !have[t.id] && ((t.due && t.due <= t1) || t.status === 'doing'); })
    .sort(function(a, b){ return String(a.due || '9').localeCompare(String(b.due || '9')); }).slice(0, 6);
}
function dayBox(){
  if (!S.me) return '';
  var items = dayItems(), sug = daySuggest(items), left = items.filter(function(x){ return !(x.task ? (D.tasks[x.task] && D.tasks[x.task].status === 'done') : x.done); }).length;
  var h = '<div class="day">' + gh('my day', items.length ? left + ' left of ' + items.length : null, '', '<span class="mute" style="font-size:12px;letter-spacing:0;text-transform:none;margin-left:10px">only you see this list</span>');
  h += '<div class="dl">' + items.map(function(x){
    var t = x.task ? D.tasks[x.task] : null, done = t ? t.status === 'done' : !!x.done, name = t ? t.name : x.t;
    if (x.task && !t) return '';
    return '<div class="di' + (done ? ' ok' : '') + '"><button type="button" class="chk" data-act="daytick" data-id="' + esc(x.id) + '" aria-pressed="' + done + '" aria-label="' + (done ? 'not done' : 'done') + '"></button>'
      + '<span class="dt">' + esc(name) + (t ? ' <span class="mute">' + esc([pjname(t.project), t.due ? fmtDay(t.due) : ''].filter(Boolean).join(' · ')) + '</span>' : '') + '</span>'
      + '<button type="button" class="tb dx" data-act="dayrm" data-id="' + esc(x.id) + '" aria-label="remove from my day">×</button></div>';
  }).join('') + '</div>';
  h += '<div class="dadd"><input id="dayin" data-in="day" type="text" placeholder="add something for today and press enter" aria-label="add to my day"></div>';
  if (sug.length) h += '<div class="dsug"><span class="mute">from your tasks:</span> ' + sug.map(function(t){ return '<button type="button" class="tb" data-act="dayadd" data-id="' + esc(t.id) + '">+ ' + esc(shorten(t.name, 48)) + '</button>'; }).join('') + '</div>';
  return h + '</div>';
}
/* personal: a private list for each person; the database shows these rows to their owner only, admins included */
function personalBox(){
  if (!S.me) return '';
  var t0 = today(), ps = list('personal').filter(function(p){ return !p.done || p.doneOn === t0; }).sort(function(a, b){ return (a.done ? 1 : 0) - (b.done ? 1 : 0) || String(a.due || '9').localeCompare(String(b.due || '9')); });
  var open = ps.filter(function(p){ return !p.done; }).length;
  var h = '<div class="day pers">' + gh('personal', open || null, '', '<span class="mute" style="font-size:12px;letter-spacing:0;text-transform:none;margin-left:10px">nobody else sees these, admins included</span>');
  h += '<div class="dl">' + ps.map(function(p){
    var late = !p.done && p.due && p.due < t0;
    return '<div class="di' + (p.done ? ' ok' : '') + '"><button type="button" class="chk" data-act="pertick" data-id="' + esc(p.id) + '" aria-pressed="' + !!p.done + '" aria-label="' + (p.done ? 'not done' : 'done') + '"></button>'
      + '<span class="dt">' + esc(p.name) + (p.due ? ' <span class="' + (late ? 'red' : 'mute') + '">' + esc(fmtDay(p.due)) + (p.due === t0 ? ', today' : late ? ', late' : '') + '</span>' : '') + (p.notes ? '<span class="mute pn"> · ' + esc(shorten(p.notes, 90)) + '</span>' : '') + '</span>'
      + '<button type="button" class="tb dx" data-act="perrm" data-id="' + esc(p.id) + '" aria-label="delete">×</button></div>';
  }).join('') + '</div>';
  h += '<div class="dadd"><input id="perin" data-in="per" type="text" placeholder="add a personal task and press enter; ^fri or ^25 oct for a date" aria-label="add a personal task"></div>';
  return h + '</div>';
}
function perAdd(v){ var q = parseQuick(String(v || '').trim()); if (!q.name) return; DB.set('personal', uid('q'), {name:q.name.slice(0, 200), due:q.due || '', done:false, notes:'', created:today()}); }
function perPatch(id, f){ var c = D.personal && D.personal[id]; if (!c) return; var o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; for (var g in f) o[g] = f[g]; DB.set('personal', id, o); }
function dayAddText(v){ v = String(v || '').trim(); if (!v) return; var items = dayItems(); items.push({id:uid('d'), t:v.slice(0, 200), task:'', done:false}); saveDay(items); }
function askBox(){
  if (!W()) return '';
  var mine = list('inbox').filter(function(it){ return it.by === S.me && (it.proposals || []).some(function(p){ return !p.state; }); }).sort(function(a, b){ return String(b.created || '').localeCompare(String(a.created || '')); });
  var h = '<div class="ask"><label for="ask" class="lab">tell function-system</label>'
    + '<textarea id="ask" data-in="ask" rows="2" placeholder="que pasa, what you did or needs to be doing">' + esc(S.ask || '') + '</textarea>'
    + '<div class="acts">' + tb('asksend', S.askBusy ? 'reading…' : 'send', S.askBusy ? ' disabled' : '', 'p') + (SR ? tb('askmic', S.listening ? '\u25cf stop' : 'speak', ' aria-pressed="' + !!S.listening + '"', S.listening ? 'rec' : '') : '') + '<span class="mute">function-system turns it into tasks done, new tasks and changes; nothing changes until you approve</span></div>'
    + (S.askMsg ? '<p class="askmsg">' + esc(S.askMsg) + '</p>' : '') + '</div>';
  mine.forEach(function(it){
    var pend = (it.proposals || []).map(function(p, i){ return {inbox:it.id, i:i, p:p}; }).filter(function(x){ return !x.p.state; });
    h += '<div class="askres"><p class="asksum"><span class="mute">you wrote: </span>' + esc(shorten(it.text, 160)) + (it.summary ? '<br>' + esc(it.summary) : '') + '</p>'
      + pend.map(propRow).join('')
      + (pend.length > 1 ? '<div class="acts" style="padding:8px 0 4px">' + tb('approveall', 'approve all ' + pend.length, ' data-inbox="' + esc(it.id) + '"', 'p') + tb('discardall', 'discard all', ' data-inbox="' + esc(it.id) + '"') + '</div>' : '') + '</div>';
  });
  return h;
}
function startEdit(kind, id){
  var src = D[kind][id]; if (!src || src._hidden) return;
  var d = blank(kind); for (var f in d) if (src[f] != null) d[f] = Array.isArray(src[f]) ? JSON.parse(JSON.stringify(src[f])) : src[f];
  if (kind === 'polls'){ d.options = JSON.parse(JSON.stringify(src.options || [])); while (d.options.length < 4) d.options.push({date:'', time:'', label:'', votes:[]}); }
  S.edit = {kind:kind, id:id, d:d}; S.del = null; S.scrollTo = '';
}
app.addEventListener('change', function(ev){
  var el = ev.target, ch = el.dataset.ch;
  if (ch === 'tstatus'){ setTaskStatus(el.dataset.id, el.value); }
  else if (ch === 'gstatus'){ DB.patch('grants', el.dataset.id, {status:el.value}); }
  else if (ch === 'memberperson'){ S.sb.from('members').update({person:el.value}).eq('email', el.dataset.email).then(function(r){ if (r.error) S.notice = 'not saved: ' + r.error.message; loadMembers().then(schedule); }); }
  else if (ch === 'accnewp'){ S.access._new = S.access._new || {email:'', person:''}; S.access._new.person = el.value; }
  else if (ch === 'ffam'){ S.f.fam = el.value; LS.set('fs.fam', el.value); schedule(); }
  else if (ch === 'addwait'){ if (S.edit && el.value){ S.edit.d.waitsFor = S.edit.d.waitsFor.concat([el.value]); schedule(); } }
  else if (el.dataset.f && S.edit){ setField(el); if (el.tagName === 'SELECT' || el.type === 'checkbox') schedule(); autoSave(); }
});
function setField(el){
  var f = el.dataset.f, v = el.type === 'checkbox' ? el.checked : el.value;
  if (S.edit.kind === 'polls' && /^opt\d$/.test(f)){ S.edit.d.options[+f.slice(3)].date = v; return; }
  if (S.edit.kind === 'polls' && /^optt\d$/.test(f)){ S.edit.d.options[+f.slice(4)].time = v; return; }
  S.edit.d[f] = v;
}
app.addEventListener('input', function(ev){
  var el = ev.target;
  if (el.dataset.f && S.edit){ setField(el); autoSave(); }
  else if (el.dataset.famdesc != null){ var fid = el.dataset.famdesc, fv = el.value; el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; clearTimeout(S.famT); S.famT = setTimeout(function(){ var bb = D.branches[fid]; if (!bb) return; var o2 = {}; for (var k3 in bb) if (k3.charAt(0) !== '_') o2[k3] = bb[k3]; o2.note = fv; DB.set('branches', fid, o2); }, 700); }
  else if (el.dataset.in === 'quick'){ S.quick = el.value; var hint = app.querySelector('.quick .hint'); if (hint) hint.textContent = quickHint(); }
  else if (el.dataset.in === 'intake') S.intake = el.value;
  else if (el.dataset.in === 'ask') S.ask = el.value;
  else if (el.dataset.in === 'lsearch'){ S.lq = el.value; schedule(); }
  else if (el.dataset.in === 'access') S.access[el.dataset.id] = el.value;
  else if (el.dataset.in === 'accnew'){ S.access._new = S.access._new || {email:'', person:''}; S.access._new.email = el.value; }
});
app.addEventListener('keydown', function(ev){
  if (ev.key === 'Escape' && S.edit){ S.edit = null; schedule(); return; }
  if (ev.key !== 'Enter') return;
  var el = ev.target;
  if (el.dataset.in === 'ask' && (ev.metaKey || ev.ctrlKey)){ ev.preventDefault(); S.ask = el.value; askSend(); return; }
  if (el.dataset.in === 'tline'){ ev.preventDefault(); if (el.value.trim()) applyLine(el.dataset.id, el.value); el.value = ''; schedule(); return; }
  if (el.dataset.in === 'pline'){ ev.preventDefault(); var pv = el.value, pid2 = el.dataset.id, pc2 = D.personal[pid2]; if (pc2){ var pm = pv.match(/(?:^|\s)\^(\S+(?:\s(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*)?)/i), pf = {}; if (pm){ var pd2 = parseDate(pm[1]); if (pd2) pf.due = pd2; pv = pv.replace(pm[0], ' '); } pv = pv.replace(/\s+/g, ' ').trim(); if (pv) pf.notes = (pc2.notes ? pc2.notes + ' \u00b7 ' : '') + pv; if (Object.keys(pf).length) perPatch(pid2, pf); } el.value = ''; return; }
  if (el.dataset.in === 'tadd'){ ev.preventDefault(); var av = el.value.trim(); if (av){ var aq = parseQuick(av); var pmine = effPerson(); if (aq.project){ var nd2 = blank('tasks', {name:aq.name, project:aq.project, priority:aq.priority, due:aq.due || (el.dataset.v === 'today' ? today() : ''), status:'week', owner:pmine || S.me}); DB.set('tasks', uid('t'), cleanTask(nd2)); } else { DB.set('personal', uid('q'), {name:aq.name.slice(0, 200), due:aq.due || (el.dataset.v === 'today' ? today() : addDays(today(), 1)), done:false, notes:'', created:today()}); } } el.value = ''; setTimeout(function(){ var n = app.querySelector('input[data-in="tadd"]'); if (n) n.focus(); }, 40); return; }
  if (el.dataset.in === 'per'){ ev.preventDefault(); perAdd(el.value); el.value = ''; S.scrollTo = ''; setTimeout(function(){ var n = document.getElementById('perin'); if (n) n.focus(); }, 30); return; }
  if (el.dataset.in === 'day'){ ev.preventDefault(); dayAddText(el.value); el.value = ''; S.scrollTo = ''; setTimeout(function(){ var n = document.getElementById('dayin'); if (n) n.focus(); }, 30); return; }
  if (el.dataset.in === 'quick'){ ev.preventDefault(); quickAdd(S.quick); S.quick = ''; schedule(); }
  else if (el.dataset.in === 'quickp'){ ev.preventDefault(); var v = el.value; el.value = ''; quickAdd(v, {project:el.dataset.id, owner:D.people[S.me] ? S.me : ''}); }
  else if (el.dataset.in === 'accnew'){ ev.preventDefault(); addMember(true); }
  else if (el.dataset.in === 'access'){ ev.preventDefault(); var b = app.querySelector('[data-act="grant"][data-id="' + el.dataset.id + '"]'); if (b) b.click(); }
  else if (el.dataset.f && el.tagName === 'INPUT' && el.type !== 'checkbox' && S.edit){ ev.preventDefault(); setField(el); saveEdit(); }
});
function loginMail(){ var inp = document.getElementById('l-mail'); var em = String(inp && inp.value || S.loginEmail || '').trim().toLowerCase(); S.loginEmail = em; return em; }
function sendCode(){
  var em = loginMail();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ S.loginErr = 'write a full email address.'; schedule(); return; }
  LS.set('fs.lastEmail', em);
  S.loginBusy = 'send'; S.loginErr = ''; schedule();
  S.sb.auth.signInWithOtp({email:em, options:{emailRedirectTo:location.origin + location.pathname, shouldCreateUser:true}}).then(function(r){
    S.loginBusy = false;
    var msg = r && r.error && (r.error.message || '');
    if (msg && /rate|security purposes|too many/i.test(msg)) S.loginErr = 'a code was sent a moment ago. wait a minute before asking again.';
    else S.loginSent = em; /* same answer for listed and unlisted addresses */
    schedule();
    setTimeout(function(){ var c = document.getElementById('l-code'); if (c) c.focus(); }, 60);
  });
}
app.addEventListener('submit', function(ev){
  if (ev.target.id !== 'loginf') return;
  ev.preventDefault();
  var em = loginMail();
  if (S.loginMode === 'pw'){
    var pwi = document.getElementById('l-pw'), pw = String(pwi && pwi.value || '');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) || !pw){ S.loginErr = 'write your email and your password.'; schedule(); return; }
    LS.set('fs.lastEmail', em);
    S.loginBusy = 'verify'; S.loginErr = ''; schedule();
    S.sb.auth.signInWithPassword({email:em, password:pw}).then(function(r){
      S.loginBusy = false;
      if (r && r.error){ S.loginErr = 'wrong email or password. if you never set one, use a code.'; schedule(); return; }
      if (r && r.data && r.data.session && S.phase === 'signin') startApp(r.data.session);
    });
    return;
  }
  var ci = document.getElementById('l-code'), code = String(ci && ci.value || '').replace(/\D/g, '');
  if (!code){ sendCode(); return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ S.loginErr = 'write your email address above the code.'; schedule(); return; }
  if (code.length < 6){ S.loginErr = 'the code has 6 digits.'; schedule(); return; }
  LS.set('fs.lastEmail', em);
  S.loginBusy = 'verify'; S.loginErr = ''; schedule();
  S.sb.auth.verifyOtp({email:em, token:code, type:'email'}).then(function(r){
    S.loginBusy = false;
    if (r && r.error){ S.loginErr = /expired|invalid/i.test(r.error.message || '') ? 'that code is wrong or expired. ask for a new one.' : 'could not sign in: ' + r.error.message; schedule(); return; }
    if (r && r.data && r.data.session && S.phase === 'signin'){ S.loginSent = false; startApp(r.data.session); }
  });
});

/* what concerns the signed-in person: feeds the bell and the buddy */
function pollsToVote(){
  if (!S.me) return [];
  return list('polls').filter(function(pl){
    if (pl.closed || pl._hidden) return false;
    var voted = (pl.options || []).some(function(o){ return (o.votes || []).indexOf(S.me) >= 0; });
    var inv = pl['with'] || [];
    return !voted && (inv.indexOf(S.me) >= 0 || (!inv.length && pl.by !== S.me));
  });
}
function forYou(){
  if (S.phase !== 'ready') return [];
  var me = D.people[S.me] ? S.me : '', t0 = today(), t1 = addDays(t0, 1), out = [], mail = S.email;
  pollsToVote().forEach(function(pl){ out.push({u:1, nw:true, at:pl.created || '', t:'vote on when to do: ' + pl.name + (pl.closes ? ' (closes ' + fmtDay(pl.closes) + ')' : ''), v:'today', id:'vote-' + pl.id, say:(pname(pl.by) ? pname(pl.by).split(' ')[0].toLowerCase() + ' is looking for a date for "' + pl.name + '". your vote is missing: it\'s at the top of today.' : '"' + pl.name + '" needs a date and your vote is missing.')}); });
  list('polls').forEach(function(pl){ if (!pl.closed && pl.by === S.me && pl.closes && pl.closes <= t0) out.push({u:1, nw:true, t:'your poll "' + pl.name + '" can be closed now.', v:'calendar', id:'poll-' + pl.id}); });
  list('events').forEach(function(e){ if (!e._hidden && me && matchPerson(e, me) && (e.date === t0 || e.date === t1)) out.push({u:2, nw:false, t:(e.date === t0 ? 'today' : 'tomorrow') + (e.time ? ' at ' + e.time : '') + ': ' + e.name + (e.meet === 'pending' ? ' (meet link coming)' : ''), v:'calendar'}); });
  if (me){
    var T = tasksModel().filter(function(t){ return t.isOpen && matchPerson(t, me) && !t._hidden; });
    T.filter(function(t){ return t.late; }).slice(0, 4).forEach(function(t){ out.push({u:2, nw:false, t:'overdue: ' + t.name, v:'tasks', id:'t-' + t.id}); });
    T.filter(function(t){ return t.due === t0; }).slice(0, 3).forEach(function(t){ out.push({u:3, nw:false, t:'due today: ' + t.name, v:'tasks', id:'t-' + t.id}); });
  }
  var props = 0; list('inbox').forEach(function(it){ if (it.by === S.me) (it.proposals || []).forEach(function(p){ if (!p.state) props++; }); });
  if (props) out.push({u:3, nw:false, t:props === 1 ? 'one proposal waits for your ok, under the box.' : props + ' proposals wait for your ok, under the box.', v:'today'});
  if (me) S.activity.filter(function(a){ return String(a.by_email || '').toLowerCase() !== mail && a.at > (S.bellSeen || S.seen); }).forEach(function(a){
    var x = D[a.tbl] && D[a.tbl][a.doc_id]; if (!x || x._hidden || !matchPerson(x, me)) return;
    var verb = a.action === 'insert' ? 'added' : a.action === 'delete' ? 'removed' : (x.status === 'done' && (a.fields || []).indexOf('status') >= 0 ? 'closed' : 'changed');
    out.push({u:4, nw:true, at:a.at, t:memberName(a.by_email) + ' ' + verb + ' ' + (TBL_L[a.tbl] || a.tbl) + ' "' + (x.name || a.name || '') + '"', v:'changes'});
  });
  list('personal').forEach(function(p){ if (!p.done && p.due && p.due <= t1) out.push({u:2, nw:false, t:(p.due < t0 ? 'late, personal: ' : p.due === t0 ? 'today, personal: ' : 'tomorrow, personal: ') + p.name, v:'today', id:''}); });
  if (window.fsCommentsForYou) out = out.concat(window.fsCommentsForYou());
  return out.sort(function(a, b){ return a.u - b.u; });
}
function bellCount(){ return forYou().filter(function(x){ return x.nw; }).length; }
function bellPanel(){
  var it = forYou();
  return '<div class="bellp" role="dialog" aria-label="for you"><div class="bh"><span>for you</span><button type="button" class="tb" data-act="bell">close</button></div>'
    + (it.length ? it.slice(0, 14).map(function(x){ return '<button type="button" class="bi' + (x.nw ? ' nw' : '') + '" data-act="bellgo" data-v="' + x.v + '" data-to="' + esc(x.id || '') + '">' + esc(x.t) + '</button>'; }).join('') : '<p class="mute" style="margin:0;padding:8px 0">nothing for you right now.</p>')
    + '<div class="bf"><button type="button" class="tb" data-act="bellgo" data-v="changes">all changes' + (unseenCount() ? ' (' + unseenCount() + ' new)' : '') + '</button></div></div>';
}

/* lines for the buddy in the corner */
window.fsBuddy = {
  urgent: function(){
    return forYou().filter(function(x){ return x.u <= 2; }).map(function(x){ return x.say || (x.t + (/[.)]$/.test(x.t) ? '' : '.')); });
  },
  msgs: function(){
    if (S.phase !== 'ready') return [];
    var T = tasksModel(), me = D.people[S.me] ? S.me : '', t0 = today(), t1 = addDays(t0, 1), out = [];
        var mine = T.filter(function(t){ return t.isOpen && (!me || matchPerson(t, me)); });
    var late = mine.filter(function(t){ return t.late; });
    if (late.length) out.push(late.length === 1 ? 'one thing is overdue: ' + shorten(late[0].name, 60) + '. maybe move it?' : late.length + ' things are overdue. maybe move a couple?');
    var tom = mine.filter(function(t){ return t.due === t1; });
    if (tom.length) out.push('tomorrow: ' + shorten(tom[0].name, 70) + (tom.length > 1 ? ' and ' + (tom.length - 1) + ' more.' : '.'));
    var tod = mine.filter(function(t){ return t.due === t0; });
    if (tod.length) out.push('today: ' + shorten(tod[0].name, 70) + '.');
    list('events').forEach(function(e){ if (!e._hidden && me && matchPerson(e, me) && e.date === t0 && e.time) out.push('today at ' + e.time + ': ' + shorten(e.name, 50) + (safeUrl(e.call) ? '. the link is in the calendar.' : '.')); });
    var di = S.me ? dayItems() : [], dl = di.filter(function(x){ return !(x.task ? (D.tasks[x.task] && D.tasks[x.task].status === 'done') : x.done); }).length;
    if (di.length) out.push(dl ? 'my day: ' + dl + ' of ' + di.length + ' still to tick.' : 'everything in my day is ticked.');
    else if (S.me) out.push('nothing in my day yet. add a couple of things on today, under the box.');
    var props = 0; list('inbox').forEach(function(it){ if (it.by === S.me) (it.proposals || []).forEach(function(p){ if (!p.state) props++; }); });
    if (props) out.push(props === 1 ? 'one proposal is waiting under the box.' : props + ' proposals are waiting under the box.');
    var n = unseenCount(); if (n) out.push(n === 1 ? 'someone changed something. it\'s in changes.' : n + ' changes since you last looked.');
    var blocked = mine.filter(function(t){ return t.status === 'blocked' || t.waiting.length; });
    if (blocked.length) out.push(blocked.length + ' things are waiting on something else.');
    if (!out.length) out.push('all quiet. i\'ll be here.');
    return out;
  },
  state: function(){ return {notif: ('Notification' in window) ? Notification.permission : 'unsupported', standalone: !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches), me: S.me, admin: !!S.isAdmin}; },
  go: function(v, to){ setView(v); if (to) S.scrollTo = to; else window.scrollTo(0, 0); schedule(); }
};

/* ---------- boot ---------- */
function startApp(session){
  S.session = session; S.email = String(session.user && session.user.email || '').toLowerCase();
  S.phase = 'loading'; schedule();
  loadAll().then(function(){ if (S.isMember) listen(); });
}
function boot(){
  if ('serviceWorker' in navigator && location.protocol === 'https:'){ navigator.serviceWorker.register('/sw.js').catch(function(){}); }
  if (!window.supabase || !CFG.url){ app.innerHTML = '<div class="boot">function-system <span class="mute" style="font-weight:400;font-size:13px">could not load. reload the page.</span></div>'; return; }
  S.sb = window.supabase.createClient(CFG.url, CFG.key, {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true, flowType:'implicit', lock:function(name, timeout, fn){ return fn(); }}});
  S.sb.auth.getSession().then(function(r){
    var s = r && r.data && r.data.session;
    if (s) startApp(s); else { S.phase = 'signin'; schedule(); }
  });
  S.sb.auth.onAuthStateChange(function(evt, session){
    if (evt === 'SIGNED_IN' && session && S.phase === 'signin'){ try { history.replaceState(null, '', location.pathname + (S.view ? '#' + S.view : '')); } catch(e){} startApp(session); }
    if (evt === 'SIGNED_OUT'){ S.phase = 'signin'; schedule(); }
  });
}
window.addEventListener('hashchange', function(){ var h = (location.hash || '').replace('#',''); if (h === 'fling') h = 'tools'; if ((VIEWS.indexOf(h) >= 0 || h === 'settings' || h === 'about') && h !== S.view){ setView(h); schedule(); } });
boot();
// a page left open keeps the code it was opened with: it checks which version the site has now (the ?v= of app.js in the page)
// and, when there is a newer one, says so with a reload button
(function(){
  var cs = document.currentScript, me = cs && (cs.src.match(/[?&]v=(\d+)/) || [])[1];
  if (!me) return;
  fetch('/sw.js?x=' + Date.now(), {cache:'no-store'}).then(function(r){ return r.ok ? r.text() : ''; }).then(function(t){ var m = t.match(/CACHE = '([^']+)'/); if (m){ S.version = m[1]; if (S.view === 'about' && S.phase === 'ready') schedule(); } }).catch(function(){});
  var busy = false, check = function(){
    if (busy || document.hidden || S.newVersion) return; busy = true;
    fetch('/?vcheck=' + Date.now(), {cache:'no-store'}).then(function(r){ return r.ok ? r.text() : ''; }).then(function(h){
      var m = h.match(/app\.js\?v=(\d+)/); if (m && m[1] !== me){ S.newVersion = true; if (S.phase === 'ready') render(); }
    }).catch(function(){}).then(function(){ busy = false; });
  };
  setInterval(check, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) check(); });
  window.addEventListener('focus', check);
})();
})();
