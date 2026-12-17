/* week: time blocks. every task, project or personal item can carry an estimate in hours; the week is filled with
   blocks of work in the free time around calls (function-system events and, when connected, google calendar).
   blocks that have passed count as worked unless skipped. blocks moved by hand stay where they are when the week
   is planned again. each person plans their own week; others see the blocks that belong to projects. */
(function(){
  var X = window.FSX(), S = X.S, D = X.D, DB = X.DB, W = X.W, app = X.app, esc = X.esc, gh = X.gh, list = X.list, pjname = X.pjname, schedule = X.schedule, today = X.today, uid = X.uid;
  var addDays = X.addDays, dow = X.dow, fmtDate = X.fmtDate, pathHtml = X.pathHtml;
  var WS = window.WS = { gopen:{}, week:'', sel:'', busy:{}, busyAt:{}, g:null, gLoading:false, sync:'', syncErr:'', short:{}, later:{}, planned:false, set:false, noest:false, day:-1, addPj:'', dirty:{} };
  var DAYS = ['sun','mon','tue','wed','thu','fri','sat'];
  try { WS.sort = localStorage.getItem('fs.wsort') || 'name'; } catch (e) {}

  function mins(t){ var p = String(t || '0:0').split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function hhmm(m){ m = Math.max(0, Math.min(24 * 60, Math.round(m))); return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  function hrs(m){ var h = Math.round(m / 30) / 2; return (h % 1 ? h.toFixed(1) : String(h)) + ' h'; }
  function monday(d){ return addDays(d, -((dow(d) + 6) % 7)); }
  function nowMin(){ var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function P(){ var p = (S.prefs && S.prefs.plan) || {}; return { days:p.days || [1, 2, 3, 4, 5], start:p.start || '10:00', end:p.end || '19:00', lunch:p.lunch === '' ? '' : (p.lunch || '13:00'), lunchLen:+p.lunchLen || 60, chunk:+p.chunk || 120, maxDay:+p.maxDay || 240 }; }
  function me(){ return S.me; }
  function modeOf(t){ return t.mode || (+t.est > 0 ? 'hours' : 'todo'); }
  function who(){ var p = X.effPerson(); return p || S.me; }
  function mine(o, p){ return o && (o.owner === p || (o['with'] || []).indexOf(p) >= 0); }
  function wk(){ if (!WS.week) WS.week = monday(today()); return WS.week; }
  function weekDays(){ var m = wk(), out = []; for (var i = 0; i < 7; i++) out.push(addDays(m, i)); return out; }
  function dur(b){ return Math.max(0, mins(b.end) - mins(b.start)); }
  function ended(b){ var t = today(); return b.date < t || (b.date === t && mins(b.end) <= nowMin()); }

  /* ---------- what there is to plan ---------- */
  function blocksOf(p){ return list('blocks').filter(function(b){ return b.owner === p && b.date; }); }
  function items(p){
    var out = [];
    X.tasksModel().forEach(function(t){
      if (!t.isOpen || t._hidden || !mine(t, p) || modeOf(t) !== 'hours') return;
      out.push({ kind:'task', id:t.id, ref:'task:' + t.id, name:t.name, project:t.project, branch:t.branch, due:t.due || '', pr:t.priority, doing:t.status === 'doing', est:(+t.est || 0) * 60 });
    });
    list('projects').forEach(function(x){
      if (x._hidden || x.stage === 'done' || x.stage === 'parked' || !mine(x, p) || !(+x.est > 0)) return;
      out.push({ kind:'project', id:x.id, ref:'project:' + x.id, name:x.name, project:x.id, branch:x.branch, due:x.target || '', pr:'medium', est:(+x.est || 0) * 60 });
    });
    if (p === me()) list('personal').forEach(function(x){
      if (x.done || modeOf(x) !== 'hours') return;
      out.push({ kind:'personal', id:x.id, ref:'personal:' + x.id, name:x.name, project:'', due:x.due || '', pr:'medium', est:(+x.est || 0) * 60, priv:true });
    });
    var bs = blocksOf(p);
    out.forEach(function(it){
      it.spent = 0; it.ahead = 0;
      bs.forEach(function(b){ if (b.ref !== it.ref || b.state === 'skipped') return; if (b.state === 'done' || ended(b)) it.spent += dur(b); else it.ahead += dur(b); });
      it.left = Math.max(0, it.est - it.spent);
      it.need = Math.max(0, it.left - it.ahead);
    });
    var PR = { high:0, medium:1, low:2 };
    out.sort(function(a, b){ return String(a.due || '9999').localeCompare(String(b.due || '9999')) || (b.doing ? 1 : 0) - (a.doing ? 1 : 0) || (PR[a.pr] || 1) - (PR[b.pr] || 1) || (a.kind === 'project') - (b.kind === 'project') || String(a.name).localeCompare(String(b.name)); });
    return out;
  }
  function liveName(b){
    var k = b.kind, id = b.refId;
    // the personal list stays private: someone else's personal block shows only as busy, and its name is never stored in the shared plan
    if (b['private'] || k === 'personal'){ if (b.owner !== me()) return 'busy'; return (D.personal && D.personal[id] && D.personal[id].name) || 'personal'; }
    if (k === 'task' && D.tasks[id]) return D.tasks[id].name;
    if (k === 'project' && D.projects[id]) return D.projects[id].name;
    if (k === 'personal' && D.personal && D.personal[id]) return D.personal[id].name;
    return b.name || 'work';
  }

  /* ---------- busy time: calls and events, google calendar ---------- */
  function busyOn(date, p){
    var out = [];
    list('events').forEach(function(e){
      if (!e.date || !e.time || e.end || e.date !== date) return;
      if (!(mine(e, p) || (!e.owner && !(e['with'] || []).length))) return;
      var s = mins(e.time); out.push({ s:s, e:s + (+e.dur || 60), title:e.name, src:'fs' });
    });
    if (p === me()) (WS.busy[wk()] || []).forEach(function(g){
      if (g.allDay || g.date !== date) return;
      var e = g.endDate && g.endDate !== date ? 24 * 60 : mins(g.end);
      out.push({ s:mins(g.start), e:e, title:g.title, src:'google', link:g.link });
    });
    return out.sort(function(a, b){ return a.s - b.s; });
  }
  function allDayOn(date){ return (WS.busy[wk()] || []).filter(function(g){ return g.allDay && g.date <= date && (g.end ? g.end > date : g.date === date); }); }

  /* ---------- the planner ---------- */
  function free(date, taken, from, to){
    var segs = [[from, to]];
    taken.forEach(function(t){
      var nx = [];
      segs.forEach(function(sg){
        if (t.e <= sg[0] || t.s >= sg[1]) { nx.push(sg); return; }
        if (t.s > sg[0]) nx.push([sg[0], t.s]);
        if (t.e < sg[1]) nx.push([t.e, sg[1]]);
      });
      segs = nx;
    });
    return segs.filter(function(sg){ return sg[1] - sg[0] >= 30; });
  }
  function plan(){
    var p = me(); if (!p) return;
    var pr = P(), t0 = today(), nm = Math.ceil(nowMin() / 30) * 30, days = weekDays().filter(function(d){ return d >= t0 && pr.days.indexOf(dow(d)) >= 0; });
    var all = blocksOf(p), drop = [];
    all.forEach(function(b){ if (b.date >= wk() && b.date <= addDays(wk(), 6) && b.state === 'planned' && !b.locked && !ended(b) && !(b.date === t0 && mins(b.start) < nowMin())) drop.push(b); });
    drop.forEach(function(b){ DB.del('blocks', b.id); });
    var its = items(p), short = {}, later = {}, made = 0;
    var taken = {}, perItem = {}, lastPut = {};
    days.forEach(function(d){
      var tk = busyOn(d, p).map(function(x){ return { s:x.s, e:x.e }; });
      blocksOf(p).forEach(function(b){ if (b.date === d && b.state !== 'skipped') { tk.push({ s:mins(b.start), e:mins(b.end) }); perItem[d + '|' + b.ref] = (perItem[d + '|' + b.ref] || 0) + dur(b); } });
      if (pr.lunch) tk.push({ s:mins(pr.lunch), e:mins(pr.lunch) + pr.lunchLen });
      if (d === t0) tk.push({ s:0, e:nm });
      taken[d] = free(d, tk.sort(function(a, b){ return a.s - b.s; }), mins(pr.start), mins(pr.end));
    });
    its.forEach(function(it){
      var need = Math.ceil(it.need / 30) * 30; if (!need) return;
      days.forEach(function(d){
        if (!need || (it.due && d > it.due)) return;
        var segs = taken[d], key = d + '|' + it.ref;
        for (var i = 0; i < segs.length && need > 0; ){
          var used = perItem[key] || 0, room = pr.maxDay - used; if (room < 30) break;
          var sg = segs[i], len = Math.min(need, pr.chunk, sg[1] - sg[0], room); len = Math.floor(len / 30) * 30;
          if (len < Math.min(need, 60)) { i++; continue; }
          var lp = lastPut[key];
          if (lp && lp.end === hhmm(sg[0])) { lp.end = hhmm(sg[0] + len); DB.set('blocks', lp.id, lp.data()); }
          else {
            var bid = uid('b'), rec = { owner:p, date:d, start:hhmm(sg[0]), end:hhmm(sg[0] + len), ref:it.ref, kind:it.kind, refId:it.id, project:it.project || '', name: it.priv ? '' : it.name, state:'planned', locked:false, 'private':!!it.priv };
            DB.set('blocks', bid, rec); made++;
            lastPut[key] = { id:bid, end:rec.end, data:(function(r){ return function(){ r.end = lastPut[key].end; return r; }; })(rec) };
          }
          need -= len; perItem[key] = used + len; sg[0] += len;
          if (sg[1] - sg[0] < 30) segs.splice(i, 1);
        }
      });
      if (need > 0) { if (it.due && it.due <= addDays(wk(), 6)) short[it.ref] = need; else later[it.ref] = need; }
    });
    WS.short = short; WS.later = later; WS.planned = true;
    S.notice = made ? made + (made === 1 ? ' block' : ' blocks') + ' planned.' + (Object.keys(short).length ? ' some work does not fit before its date: see the list.' : '') : (Object.keys(short).length ? 'no free time left before some dates: see the list.' : 'nothing to plan: add estimates to tasks or projects.');
    dirty(wk()); schedule();
  }

  /* ---------- google calendar ---------- */
  function fn(body){ return S.sb.functions.invoke('gcal', { body:body }).then(function(r){ if (r.error) { var c = r.error.context; return (c && c.json ? c.json() : Promise.resolve(null)).then(function(j){ throw new Error((j && j.error) || r.error.message || 'error'); }, function(){ throw r.error; }); } return r.data; }); }
  function gStatus(force){
    if (!S.me || WS.gLoading || (WS.g && !force)) return;
    WS.gLoading = true;
    fn({ action:'status' }).then(function(d){ WS.g = d || {}; }, function(e){ WS.g = { err:String(e.message || e) }; }).then(function(){ WS.gLoading = false; if (WS.g && WS.g.connected) loadBusy(wk(), true); schedule(); });
  }
  function loadBusy(m, force){
    if (!WS.g || !WS.g.connected) return;
    if (!force && WS.busyAt[m] && Date.now() - WS.busyAt[m] < 5 * 60000) return;
    WS.busyAt[m] = Date.now();
    fn({ action:'busy', from:m, to:addDays(m, 6) }).then(function(d){ WS.busy[m] = (d && d.busy) || []; schedule(); }, function(e){ WS.syncErr = String(e.message || e); schedule(); });
  }
  var syncT = 0;
  function dirty(m){ WS.dirty[m] = true; if (!WS.g || !WS.g.connected) return; clearTimeout(syncT); syncT = setTimeout(syncNow, 2500); }
  function syncNow(){
    var ws = Object.keys(WS.dirty); WS.dirty = {}; if (!ws.length || !WS.g || !WS.g.connected) return;
    WS.sync = 'syncing'; schedule();
    ws.reduce(function(pr, m){ return pr.then(function(){ return fn({ action:'sync', from:m, to:addDays(m, 6) }); }); }, Promise.resolve())
      .then(function(){ var d = new Date(); WS.sync = 'synced ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); WS.syncErr = ''; }, function(e){ WS.sync = ''; WS.syncErr = String(e.message || e); })
      .then(schedule);
  }

  /* ---------- writes ---------- */
  function putBlock(id, f){ var c = D.blocks[id]; if (!c) return; var o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; for (var g in f) o[g] = f[g]; DB.set('blocks', id, o); dirty(monday(o.date)); if (c.date !== o.date) dirty(monday(c.date)); }
  function setEst(kind, id, v){
    var n = Math.max(0, Math.round(parseFloat(String(v).replace(',', '.')) * 2) / 2 || 0);
    if (kind === 'task' && D.tasks[id]) DB.patch('tasks', id, { est:n });
    else if (kind === 'project' && D.projects[id]) DB.patch('projects', id, { est:n });
    else if (kind === 'personal' && D.personal[id]) { var c = D.personal[id], o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; o.est = n; DB.set('personal', id, o); }
  }
  function setMode(kind, id, mode){
    var f = { mode:mode };
    if (kind === 'task' && D.tasks[id]) { if (mode !== 'hours' && !D.tasks[id].due) f.due = today(); if (mode === 'reminder' && !D.tasks[id].time) f.time = '10:00'; DB.patch('tasks', id, f); }
    else if (kind === 'personal' && D.personal[id]) { var c = D.personal[id], o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; o.mode = mode; if (mode !== 'hours' && !o.due) o.due = today(); if (mode === 'reminder' && !o.time) o.time = '10:00'; DB.set('personal', id, o); }
    if (mode !== 'hours') blocksOf(me()).forEach(function(b){ if (b.ref === kind + ':' + id && b.state === 'planned' && !ended(b)) DB.del('blocks', b.id); });
    dirty(wk());
  }
  function setField(kind, id, k, v){
    if (kind === 'task' && D.tasks[id]) { var f = {}; f[k] = v; DB.patch('tasks', id, f); }
    else if (kind === 'personal' && D.personal[id]) { var c = D.personal[id], o = {}; for (var j in c) if (j.charAt(0) !== '_') o[j] = c[j]; o[k] = v; DB.set('personal', id, o); }
    dirty(wk());
  }
  function itemDone(kind, id){
    if (kind === 'task') X.setTaskStatus(id, 'done');
    else if (kind === 'project') DB.patch('projects', id, { est:0, estDone:today() });
    else if (kind === 'personal' && D.personal[id]) { var c = D.personal[id], o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; o.done = true; o.doneOn = today(); DB.set('personal', id, o); }
    // the blocks still ahead for it are not needed any more
    blocksOf(me()).forEach(function(b){ if (b.ref === kind + ':' + id && b.state === 'planned' && !ended(b)) { DB.del('blocks', b.id); dirty(monday(b.date)); } });
  }
  function addWork(v){
    var mH = v.match(/(?:^|\s)(\d+(?:[.,]\d+)?)\s*h\b/i), est = mH ? parseFloat(mH[1].replace(',', '.')) : 0;
    var mT = v.match(/(?:^|\s)(\d{1,2})[:.](\d{2})\b/), time = mT && +mT[1] < 24 ? ('0' + mT[1]).slice(-2) + ':' + mT[2] : '';
    var q = X.parseQuick(v.replace(/(?:^|\s)\d+(?:[.,]\d+)?\s*h\b/i, ' ').replace(/(?:^|\s)\d{1,2}[:.]\d{2}\b/, ' ').trim()); if (!q.name) return;
    if (time && /^(call|meeting|meet|incontro|chiamata)\b/i.test(q.name)) {
      var ed = q.due || today();
      DB.set('events', uid('e'), { name:q.name.slice(0, 200), kind:'event', date:ed, time:time, dur:'60', meet:'', end:'', owner:me(), 'with':[], project:q.project || '', branch:D.projects[q.project] ? D.projects[q.project].branch : '', call:'', notes:'', created:today(), src:'function-system' });
      S.notice = 'call added for ' + DAYS[dow(ed)] + ' ' + fmtDate(ed) + ' at ' + time + '.'; return;
    }
    var mode = est ? 'hours' : time ? 'reminder' : 'todo', due = q.due || (mode === 'hours' ? '' : today());
    var f = { mode:mode, est:est, time:time };
    if (q.project) DB.set('tasks', uid('t'), Object.assign({ name:q.name.slice(0, 200), project:q.project, branch:D.projects[q.project] ? D.projects[q.project].branch : '', priority:q.priority, due:due, status:'week', owner:me(), 'with':[], waitsFor:[], notes:'', created:today() }, f));
    else DB.set('personal', uid('q'), Object.assign({ name:q.name.slice(0, 200), due:due, done:false, notes:'', created:today() }, f));
    S.notice = mode === 'hours' ? 'added. press plan the week to give it time.' : mode === 'reminder' ? 'reminder added for ' + DAYS[dow(due)] + ' ' + fmtDate(due) + ' at ' + time + '.' : 'to-do added for ' + DAYS[dow(due)] + ' ' + fmtDate(due) + '.';
    dirty(monday(due || today()));
  }

  /* ---------- goals: something ready by a date, planned backwards ---------- */
  // a goal has steps (tasks with goal = its id, in order). from the date, minus a margin, the steps are laid back to front
  // over the working days at the hours a week given to the goal: each step gets a window and a due date.
  function workdays(a, b){ var out = [], ds = P().days, d = a, g = 0; while (d <= b && g++ < 800) { if (ds.indexOf(dow(d)) >= 0) out.push(d); d = addDays(d, 1); } return out; }
  function goalSteps(g){ return X.tasksModel().filter(function(t){ return t.goal === g.id && !t._hidden; }).sort(function(a, b){ return (+a.gord || 0) - (+b.gord || 0) || String(a.created || '').localeCompare(String(b.created || '')); }); }
  function spentOn(ref){ var m = 0; list('blocks').forEach(function(b){ if (b.ref === ref && b.state !== 'skipped' && (b.state === 'done' || ended(b))) m += dur(b); }); return m; }
  function backplan(g){
    var steps = goalSteps(g), t0 = today(), pr = P();
    var end = g.date ? addDays(g.date, -(g.buffer == null ? 1 : +g.buffer)) : '';
    var days = end && end >= t0 ? workdays(t0, end) : [];
    var cap = Math.max(30, (+g.hpw || 10) * 60 / Math.max(1, pr.days.length));
    var total = 0, done = 0, missing = 0, cur = days.length - 1;
    steps.forEach(function(s){ s.est60 = (+s.est || 0) * 60; s.spent = spentOn('task:' + s.id); s.rem = s.isOpen ? Math.max(0, s.est60 - s.spent) : 0; total += s.est60; done += s.isOpen ? Math.min(s.spent, s.est60) : s.est60; if (s.isOpen && !s.est60) missing++; });
    var open = steps.filter(function(s){ return s.isOpen; });
    for (var i = open.length - 1; i >= 0; i--) {
      var s = open[i], nd = Math.max(1, Math.ceil(s.rem / cap));
      s.fi = cur; s.si = cur - nd + 1; cur = s.si - 1;
      s.finish = s.fi >= 0 && days[s.fi] ? days[s.fi] : ''; s.start = s.si >= 0 && days[s.si] ? days[s.si] : (days[0] || '');
    }
    var remAll = open.reduce(function(a, s){ return a + s.rem; }, 0);
    var behind = open.length && open[0].si < 0;
    var needHpw = days.length ? Math.ceil(remAll / 60 / days.length * pr.days.length) : 0;
    return { steps:steps, end:end, days:days, total:total, done:done, rem:remAll, behind:behind, needHpw:needHpw, missing:missing };
  }
  function applyGoal(gid){
    var g = D.goals && D.goals[gid]; if (!g) return;
    var bp = backplan(Object.assign({ id:gid }, g)), t0 = today();
    bp.steps.forEach(function(s){
      if (!s.isOpen || !bp.end) return;
      var t = D.tasks[s.id]; if (!t || (t.due && !t.dueAuto)) return;
      var due = s.finish && s.finish >= t0 ? s.finish : (bp.days[0] || t0), f = {};
      if (t.due !== due) f.due = due;
      if (t.startBy !== s.start) f.startBy = s.start;
      if (!t.dueAuto) f.dueAuto = true;
      if (t.mode !== 'hours') f.mode = 'hours';
      if (Object.keys(f).length) DB.patch('tasks', s.id, f);
    });
  }
  function putGoal(id, f){ var c = (D.goals || {})[id] || {}, o = {}; for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k]; for (var g in f) o[g] = f[g]; DB.set('goals', id, o); }
  function goalsFor(p){ return list('goals').filter(function(g){ return !g.done && (g.owner === p || goalSteps(g).some(function(s){ return mine(s, p); })); }).sort(function(a, b){ return String(a.date || '9999').localeCompare(String(b.date || '9999')); }); }
  function dd(d){ return d ? DAYS[dow(d)] + ' ' + fmtDate(d) : ''; }
  function anchors(){ var t0 = today(); return list('events').filter(function(e){ return e.date && e.date > t0 && (e.kind === 'travel' || e.end); }).sort(function(a, b){ return a.date.localeCompare(b.date); }); }
  function goalCard(g, own){
    var bp = backplan(g), A = ' data-g="' + esc(g.id) + '"', open = WS.gopen[g.id] !== false;
    var st;
    if (!g.date) st = '<span class="red">give it a date</span>';
    else if (!bp.steps.length) st = 'add the steps it takes';
    else if (bp.missing) st = '<span class="red">' + bp.missing + (bp.missing === 1 ? ' step needs' : ' steps need') + ' hours</span>';
    else if (!bp.rem) st = 'all steps done';
    else if (bp.behind) st = '<span class="red">' + hrs(bp.rem) + ' left: it needs about ' + bp.needHpw + ' h a week from now (you give it ' + (+g.hpw || 10) + '), or a later date</span>';
    else { var first = bp.steps.filter(function(s){ return s.isOpen; })[0]; st = hrs(bp.rem) + ' left, on time if you start by ' + esc(dd(first && first.start)); }
    var h = '<div class="goal"><div class="gtop"><button type="button" class="gtog" data-wa="gtog"' + A + ' aria-expanded="' + open + '">' + (open ? '−' : '+') + '</button>'
      + (own ? '<input class="gname" data-wi="gname"' + A + ' value="' + esc(g.name) + '" aria-label="goal">' : '<span class="gname">' + esc(g.name) + '</span>')
      + '</div><div class="gline">ready by ' + (own ? '<input type="date" class="wdate" data-wi="gdate"' + A + ' value="' + esc(g.date || '') + '" aria-label="ready by">' : esc(dd(g.date))) + (g.label ? '' : '') + '</div>'
      + '<div class="gstat">' + st + '</div>';
    if (!open) return h + '</div>';
    if (own) {
      var an = anchors();
      h += '<div class="gopts">'
        + (an.length ? '<select data-wi="ganchor"' + A + ' aria-label="ready for a trip or event"><option value="">ready for a trip…</option>' + an.map(function(e){ return '<option value="' + esc(e.date) + '">' + esc(e.name.slice(0, 50)) + ' (' + esc(fmtDate(e.date)) + ')</option>'; }).join('') + '</select>' : '')
        + '<input class="glabel" data-wi="glabel"' + A + ' value="' + esc(g.label || '') + '" placeholder="for whom, why" aria-label="for whom">'
        + '<label><input class="west" data-wi="ghpw"' + A + ' value="' + esc(g.hpw || 10) + '" inputmode="decimal" aria-label="hours a week"> h a week</label>'
        + '<label>finish <input class="west" data-wi="gbuf"' + A + ' value="' + esc(g.buffer == null ? 1 : g.buffer) + '" inputmode="numeric" aria-label="days before"> ' + ((g.buffer == null ? 1 : +g.buffer) === 1 ? 'day' : 'days') + ' before</label>'
        + '</div>';
    }
    bp.steps.forEach(function(s, i){
      var SA = ' data-k="task" data-i="' + esc(s.id) + '"';
      h += '<div class="gs' + (s.isOpen ? '' : ' done') + '">'
        + (own ? '<button type="button" class="wck' + (s.isOpen ? '' : ' on') + '" data-wa="rdone"' + SA + ' aria-label="mark ' + esc(s.name) + ' as done"></button>' : '')
        + '<span class="wn"><span class="wnt">' + esc(s.name) + '</span>' + (s.isOpen && s.start ? '<span class="mute">' + esc(dd(s.start)) + (s.finish && s.finish !== s.start ? ' – ' + esc(dd(s.finish)) : '') + (s.si < 0 ? ' <span class="red">late</span>' : '') + '</span>' : '') + '</span>'
        + '<span class="whr">' + (own ? '<input class="west" data-wi="est"' + SA + ' value="' + esc(+s.est > 0 ? s.est : '') + '" placeholder="?" inputmode="decimal" aria-label="hours">' : esc(s.est || '?')) + ' h</span>'
        + (own ? '<span class="gmv"><button type="button" data-wa="gup"' + A + ' data-i="' + esc(s.id) + '" aria-label="earlier"' + (i ? '' : ' disabled') + '>↑</button><button type="button" data-wa="gdown"' + A + ' data-i="' + esc(s.id) + '" aria-label="later"' + (i < bp.steps.length - 1 ? '' : ' disabled') + '>↓</button><button type="button" data-wa="gunlink"' + A + ' data-i="' + esc(s.id) + '" aria-label="take out of the goal">×</button></span>' : '')
        + '</div>';
    });
    if (own) {
      var free = X.tasksModel().filter(function(t){ return t.isOpen && !t._hidden && !t.goal && (!g.project || t.project === g.project || mine(t, me())); }).sort(function(a, b){ return (a.project === g.project ? 0 : 1) - (b.project === g.project ? 0 : 1) || String(a.name).localeCompare(b.name); }).slice(0, 200);
      h += '<div class="gadd"><input data-wi="gstep"' + A + ' placeholder="add a step: name 6h" autocomplete="off" aria-label="add a step">'
        + '<select data-wi="glink"' + A + ' aria-label="add an existing task"><option value="">or an existing task…</option>' + free.map(function(t){ return '<option value="' + esc(t.id) + '">' + esc(t.name.slice(0, 70)) + '</option>'; }).join('') + '</select></div>'
        + '<div class="gfoot"><button type="button" class="tb" data-wa="gdone"' + A + '>goal reached</button><button type="button" class="tb" data-wa="gdel"' + A + '>delete the goal</button></div>';
    }
    return h + '</div>';
  }
  function reorder(gid, id, dir){
    var g = D.goals[gid]; if (!g) return;
    var st = goalSteps(Object.assign({ id:gid }, g)), i = st.findIndex(function(s){ return s.id === id; }), j = i + dir;
    if (i < 0 || j < 0 || j >= st.length) return;
    var x = st[i]; st[i] = st[j]; st[j] = x;
    st.forEach(function(s, k){ if (+s.gord !== k + 1) DB.patch('tasks', s.id, { gord:k + 1 }); });
    applyGoal(gid);
  }
  function addStep(gid, v){
    var g = D.goals[gid]; if (!g) return;
    var mH = v.match(/(?:^|\s)(\d+(?:[.,]\d+)?)\s*h\b/i), est = mH ? parseFloat(mH[1].replace(',', '.')) : 0, name = v.replace(/(?:^|\s)\d+(?:[.,]\d+)?\s*h\b/i, ' ').replace(/\s+/g, ' ').trim(); if (!name) return;
    var n = goalSteps(Object.assign({ id:gid }, g)).length;
    DB.set('tasks', uid('t'), { name:name.slice(0, 200), project:g.project || '', branch:D.projects[g.project] ? D.projects[g.project].branch : '', priority:'medium', due:'', status:'week', owner:me(), 'with':[], waitsFor:[], notes:'', created:today(), mode:'hours', est:est, goal:gid, gord:n + 1, dueAuto:true });
    applyGoal(gid);
  }
  function newGoal(v){
    var q = X.parseQuick(v); if (!q.name) return;
    var id = uid('g'); DB.set('goals', id, { name:q.name.slice(0, 200), date:q.due || '', label:'', project:q.project || '', owner:me(), hpw:10, buffer:1, created:today(), done:false });
    WS.gopen[id] = true;
  }

  /* ---------- drawing ---------- */
  function weekLabel(){ var a = wk(), b = addDays(a, 6); return fmtDate(a).replace(/ \d{4}$/, '') + ' – ' + fmtDate(b); }
  function shownDays(p){
    var pr = P(), bs = blocksOf(p);
    return weekDays().filter(function(d){ return pr.days.indexOf(dow(d)) >= 0 || bs.some(function(b){ return b.date === d; }) || busyOn(d, p).length; });
  }
  function itemRow(it, own){
    var pct = it.est ? Math.min(100, Math.round(it.spent / it.est * 100)) : 0, pct2 = it.est ? Math.min(100 - pct, Math.round(it.ahead / it.est * 100)) : 0;
    var st = '';
    if (WS.short[it.ref] && it.need > 0) st = '<span class="red">' + hrs(it.need) + ' do not fit before ' + esc(DAYS[dow(it.due)] + ' ' + fmtDate(it.due)) + '</span>';
    else if (!it.est) st = 'how many hours?';
    else if (it.left === 0) st = 'all hours worked';
    else if (it.need === 0) st = 'planned';
    else if (WS.later[it.ref]) st = hrs(it.need) + ' for the next weeks';
    else st = hrs(it.need) + ' not planned yet';
    var path = it.kind === 'personal' ? '<span class="mute">personal</span>' : pathHtml(it.project, it.branch);
    return '<div class="wi" data-ref="' + esc(it.ref) + '">'
      + (own ? '<button type="button" class="wck" data-wa="idone" data-k="' + it.kind + '" data-i="' + esc(it.id) + '" title="mark as done" aria-label="mark ' + esc(it.name) + ' as done"></button>' : '<span class="wck off"></span>')
      + '<span class="wn"><span class="wnt">' + esc(it.name) + (it.kind === 'project' ? ' <span class="mute">(whole project)</span>' : '') + '</span>' + path + (it.due ? '<span class="mute wdue">' + esc(DAYS[dow(it.due)] + ' ' + fmtDate(it.due)) + '</span>' : '') + '</span>'
      + '<span class="wpr"><span class="wbar" title="' + hrs(it.spent) + ' worked, ' + hrs(it.ahead) + ' planned"><i style="width:' + pct + '%"></i><b style="width:' + pct2 + '%"></b></span>'
      + '<span class="whr">' + hrs(it.spent) + ' of ' + (own ? '<input class="west" data-wi="est" data-k="' + it.kind + '" data-i="' + esc(it.id) + '" value="' + (it.est ? it.est / 60 : '') + '" placeholder="?" inputmode="decimal" aria-label="estimate in hours">' : (it.est / 60)) + ' h</span>'
      + '<span class="wst">' + st + '</span></span></div>';
  }
  // every open task and personal item, with its kind: to-do of the day, work in hours, reminder at a time
  function allRows(p){
    var q = String(WS.q || '').trim().toLowerCase(), rows = [];
    X.tasksModel().forEach(function(t){ if (t.isOpen && !t._hidden && mine(t, p)) rows.push({ k:'task', id:t.id, name:t.name, project:t.project, branch:t.branch, due:t.due || '', mode:modeOf(t), est:t.est, time:t.time || '', added:t.created || String(t._at || '').slice(0, 10) }); });
    if (p === me()) list('personal').forEach(function(x){ if (!x.done) rows.push({ k:'personal', id:x.id, name:x.name, due:x.due || '', mode:modeOf(x), est:x.est, time:x.time || '', added:x.created || String(x._at || '').slice(0, 10) }); });
    if (q) rows = rows.filter(function(r){ return (r.name + ' ' + pjname(r.project)).toLowerCase().indexOf(q) >= 0; });
    var so = WS.sort || 'name';
    rows.sort(function(a, b){
      if (so === 'added') return String(b.added || '').localeCompare(String(a.added || '')) || String(a.name).localeCompare(String(b.name));
      if (so === 'date') return String(a.due || '9999').localeCompare(String(b.due || '9999')) || String(a.name).localeCompare(String(b.name));
      return String(a.name).toLowerCase().localeCompare(String(b.name).toLowerCase());
    });
    var n = rows.length, lim = WS.allN || 25;
    var html = rows.slice(0, lim).map(function(r){
      var A = ' data-k="' + r.k + '" data-i="' + esc(r.id) + '"';
      return '<div class="wi ne"><button type="button" class="wck" data-wa="rdone"' + A + ' title="mark as done" aria-label="mark ' + esc(r.name) + ' as done"></button><span class="wn"><span class="wnt">' + esc(r.name) + '</span>' + (r.k === 'personal' ? '<span class="mute">personal</span>' : pathHtml(r.project, r.branch))
        + '<span class="wmode" role="group" aria-label="kind">' + [['todo', 'to-do'], ['hours', 'hours'], ['reminder', 'reminder']].map(function(m){ return '<button type="button" data-wa="mode" data-v="' + m[0] + '"' + A + ' aria-pressed="' + (r.mode === m[0]) + '">' + m[1] + '</button>'; }).join('') + '</span></span>'
        + '<span class="wopt">'
        + (r.mode === 'hours' ? '<span class="whr"><input class="west" data-wi="est"' + A + ' value="' + esc(+r.est > 0 ? r.est : '') + '" placeholder="?" inputmode="decimal" aria-label="hours"> h</span>' : '')
        + '<input class="wdate" type="date" data-wi="due"' + A + ' value="' + esc(r.due) + '" aria-label="date">'
        + (r.mode === 'reminder' ? '<input class="wtime" type="time" step="300" data-wi="time"' + A + ' value="' + esc(r.time) + '" aria-label="time">' : '')
        + '</span></div>';
    }).join('');
    if (n > lim) html += '<button type="button" class="tb" data-wa="allmore">show ' + Math.min(25, n - lim) + ' more of ' + (n - lim) + '</button>';
    return { n:n, html:html };
  }
  function todosOn(d, p){
    var t0 = today(), out = [];
    X.tasksModel().forEach(function(t){ if (t._hidden || !mine(t, p) || modeOf(t) !== 'todo' || !t.due) return; var on = t.isOpen && t.due < t0 ? t0 : t.due; if (on === d && (t.isOpen || t.doneOn === d)) out.push({ k:'task', id:t.id, name:t.name, done:!t.isOpen, late:t.isOpen && t.due < t0 }); });
    if (p === me()) list('personal').forEach(function(x){ if (modeOf(x) !== 'todo' || !x.due) return; var on = !x.done && x.due < t0 ? t0 : x.due; if (on === d && (!x.done || x.doneOn === d)) out.push({ k:'personal', id:x.id, name:x.name, done:!!x.done, late:!x.done && x.due < t0 }); });
    return out;
  }
  function remindersOn(d, p){
    var out = [];
    X.tasksModel().forEach(function(t){ if (!t._hidden && mine(t, p) && modeOf(t) === 'reminder' && t.due === d && t.time) out.push({ k:'task', id:t.id, name:t.name, time:t.time, done:!t.isOpen }); });
    if (p === me()) list('personal').forEach(function(x){ if (modeOf(x) === 'reminder' && x.due === d && x.time) out.push({ k:'personal', id:x.id, name:x.name, time:x.time, done:!!x.done }); });
    return out;
  }
  function toggleDone(k, id){
    if (k === 'task' && D.tasks[id]) X.setTaskStatus(id, D.tasks[id].status === 'done' ? 'week' : 'done');
    else if (k === 'personal' && D.personal[id]) { var c = D.personal[id], o = {}; for (var j in c) if (j.charAt(0) !== '_') o[j] = c[j]; o.done = !o.done; o.doneOn = o.done ? today() : ''; DB.set('personal', id, o); }
    dirty(wk());
  }
  function grid(p, own){
    var days = shownDays(p), pr = P(), bs = blocksOf(p), t0 = today();
    if (!days.length) days = weekDays().slice(0, 5);
    var lo = mins(pr.start), hi = mins(pr.end);
    days.forEach(function(d){ busyOn(d, p).forEach(function(x){ lo = Math.min(lo, x.s); hi = Math.max(hi, x.e); }); bs.forEach(function(b){ if (b.date === d) { lo = Math.min(lo, mins(b.start)); hi = Math.max(hi, mins(b.end)); } }); });
    lo = Math.max(0, Math.floor(lo / 60) * 60 - 60); hi = Math.min(24 * 60, Math.ceil(hi / 60) * 60 + 60);
    var H = 46, px = function(m){ return (m - lo) / 60 * H; };
    if (WS.day < 0 || WS.day >= days.length) { var ti = days.indexOf(t0); WS.day = ti >= 0 ? ti : 0; }
    var h = '<div class="wtabs" role="tablist">' + days.map(function(d, i){ return '<button type="button" class="fb" data-wa="day" data-v="' + i + '" aria-pressed="' + (WS.day === i) + '">' + DAYS[dow(d)] + ' ' + (+d.slice(8)) + '</button>'; }).join('') + '</div>';
    h += '<div class="wgrid' + (own ? ' mine' : '') + '" style="--cols:' + days.length + '"><div class="wax0"></div><div class="wax1"></div><div class="wax">' ;
    for (var m = lo; m < hi; m += 60) h += '<span style="top:' + px(m) + 'px">' + hhmm(m) + '</span>';
    h += '</div>';
    days.forEach(function(d, i){
      var ad = allDayOn(d);
      var tds = todosOn(d, p);
      h += '<div class="wcol' + (d === t0 ? ' now' : '') + (pr.days.indexOf(dow(d)) < 0 ? ' off' : '') + (WS.day === i ? ' cur' : '') + '" data-date="' + d + '" data-lo="' + lo + '" data-h="' + H + '" style="--c:' + (i + 2) + '">'
        + '<div class="wdh"><span>' + DAYS[dow(d)] + ' ' + (+d.slice(8)) + '</span>' + (ad.length ? '<span class="wad" title="' + esc(ad.map(function(x){ return x.title; }).join(', ')) + '">' + esc(ad[0].title) + (ad.length > 1 ? ' +' + (ad.length - 1) : '') + '</span>' : '') + '</div>'
        + '<div class="wtd">' + tds.map(function(x){ return '<label class="wtdi' + (x.done ? ' done' : '') + (x.late ? ' late' : '') + '"><input type="checkbox" data-wa="todo" data-k="' + x.k + '" data-i="' + esc(x.id) + '"' + (x.done ? ' checked' : '') + (own ? '' : ' disabled') + '><span>' + esc(x.name) + '</span></label>'; }).join('') + '</div>'
        + '<div class="wbody" style="height:' + px(hi) + 'px">';
      remindersOn(d, p).forEach(function(x){ var m = mins(x.time); if (m < lo || m > hi) return; h += '<div class="wrm' + (x.done ? ' done' : '') + '" style="top:' + px(m) + 'px" title="' + esc(x.time + ' ' + x.name) + '"><span class="wt">' + esc(x.time) + '</span> ' + esc(x.name) + '</div>'; });
      for (var mm = lo; mm < hi; mm += 60) h += '<i class="whl" style="top:' + px(mm) + 'px"></i>';
      if (pr.days.indexOf(dow(d)) >= 0) h += '<i class="wwork" style="top:' + px(mins(pr.start)) + 'px;height:' + (px(mins(pr.end)) - px(mins(pr.start))) + 'px"></i>';
      var lanes = laneMap(busyOn(d, p).map(function(x, i){ return { k:'c' + i, s:x.s, e:x.e }; }).concat(bs.filter(function(b){ return b.date === d; }).map(function(b){ return { k:b.id, s:mins(b.start), e:mins(b.end) }; })));
      var LS = function(k){ var l = lanes[k]; return l && l.n > 1 ? 'left:calc(' + (l.i / l.n * 100) + '% + 2px);right:auto;width:calc(' + (100 / l.n) + '% - 4px);' : ''; };
      busyOn(d, p).forEach(function(x, ci){ h += '<div class="wc' + (x.src === 'google' ? ' gg' : '') + '" style="' + LS('c' + ci) + 'top:' + px(x.s) + 'px;height:' + Math.max(16, px(x.e) - px(x.s)) + 'px" title="' + esc(hhmm(x.s) + '–' + hhmm(x.e) + ' ' + x.title) + '"><span class="wt">' + hhmm(x.s) + '</span> ' + esc(x.title) + '</div>'; });
      bs.filter(function(b){ return b.date === d; }).forEach(function(b){
        var sel = WS.sel === b.id && own, past = ended(b);
        h += '<div class="wb ' + (b.state || 'planned') + (b.locked ? ' locked' : '') + (past && b.state === 'planned' ? ' past' : '') + (sel ? ' sel' : '') + (own ? ' own' : '') + '" data-bid="' + esc(b.id) + '" style="' + (sel ? '' : LS(b.id)) + 'top:' + px(mins(b.start)) + 'px;height:' + Math.max(18, px(mins(b.end)) - px(mins(b.start))) + 'px">'
          + '<span class="wt">' + esc(b.start + '–' + b.end) + (b.state === 'done' || (past && b.state === 'planned') ? ' ✓' : '') + (b.state === 'skipped' ? ' skipped' : '') + '</span>'
          + '<span class="wbn">' + esc(liveName(b)) + '</span>' + (b.project && b.kind !== 'project' ? '<span class="wbp">' + esc(pjname(b.project)) + '</span>' : '')
          + (sel && (!b.ref || WS.pick === b.id) ? '<span class="wfor"><select data-wi="bfor" data-b="' + esc(b.id) + '" aria-label="what the block is for">' + forOptions(p) + '</select><input data-wi="bname" data-b="' + esc(b.id) + '" value="' + esc(b.ref ? '' : (b.name || '')) + '" placeholder="or write what" aria-label="name of the block"></span>' : '')
          + (sel && b.ref && WS.pick !== b.id ? '<button type="button" class="wchg" data-wa="bpick">change what it is for</button>' : '')
          + (sel ? '<span class="wba">'
            + (b.state === 'done' ? '<button type="button" data-wa="bstate" data-v="planned">not done</button>' : '<button type="button" data-wa="bstate" data-v="done">done</button>')
            + (b.state === 'skipped' ? '<button type="button" data-wa="bstate" data-v="planned">restore</button>' : '<button type="button" data-wa="bstate" data-v="skipped">skip</button>')
            + '<button type="button" data-wa="bmove" data-v="-30" title="30 minutes earlier">↑</button><button type="button" data-wa="bmove" data-v="30" title="30 minutes later">↓</button>'
            + '<button type="button" data-wa="bday" data-v="-1" title="day before">←</button><button type="button" data-wa="bday" data-v="1" title="day after">→</button>'
            + '<button type="button" data-wa="blen" data-v="-30" title="30 minutes shorter">−</button><button type="button" data-wa="blen" data-v="30" title="30 minutes longer">+</button>'
            + '<button type="button" data-wa="bdel" title="remove the block">×</button></span>' : '')
          + (own ? '<i class="wrs" data-wa="resize" aria-hidden="true"></i>' : '') + '</div>';
      });
      if (d === t0) { var n = nowMin(); if (n > lo && n < hi) h += '<i class="wnow" style="top:' + px(n) + 'px"></i>'; }
      h += '</div></div>';
    });
    return h + '</div>';
  }
  // things that overlap in a day sit side by side
  function laneMap(xs){
    xs.sort(function(a, b){ return a.s - b.s || b.e - a.e; });
    var out = {}, cl = [], end = -1;
    function close(){ if (!cl.length) return; var lanes = []; cl.forEach(function(x){ var i = 0; while (lanes[i] != null && lanes[i] > x.s) i++; lanes[i] = x.e; x.i = i; }); cl.forEach(function(x){ out[x.k] = { i:x.i, n:lanes.length }; }); cl = []; }
    xs.forEach(function(x){ if (x.s >= end) { close(); end = x.e; } else end = Math.max(end, x.e); cl.push(x); });
    close(); return out;
  }
  function settings(){
    var pr = P();
    return '<div class="wset">'
      + '<span class="grp"><span class="lab">days</span>' + [1, 2, 3, 4, 5, 6, 0].map(function(d){ return '<button type="button" class="fb" data-wa="pday" data-v="' + d + '" aria-pressed="' + (pr.days.indexOf(d) >= 0) + '">' + DAYS[d] + '</button>'; }).join('') + '</span>'
      + '<label class="grp"><span class="lab">from</span><input type="time" step="1800" data-wi="pstart" value="' + pr.start + '"></label>'
      + '<label class="grp"><span class="lab">to</span><input type="time" step="1800" data-wi="pend" value="' + pr.end + '"></label>'
      + '<label class="grp"><span class="lab">lunch</span><input type="time" step="1800" data-wi="plunch" value="' + pr.lunch + '"></label>'
      + '<label class="grp"><span class="lab">blocks of</span><select data-wi="pchunk">' + [60, 90, 120, 180, 240].map(function(v){ return '<option value="' + v + '"' + (pr.chunk === v ? ' selected' : '') + '>' + hrs(v) + '</option>'; }).join('') + '</select></label>'
      + '<label class="grp"><span class="lab">at most a day on one thing</span><select data-wi="pmax">' + [120, 180, 240, 300, 360, 480].map(function(v){ return '<option value="' + v + '"' + (pr.maxDay === v ? ' selected' : '') + '>' + hrs(v) + '</option>'; }).join('') + '</select></label>'
      + '</div>';
  }
  function gLine(){
    var g = WS.g;
    if (!g) return '<span class="mute">google calendar…</span>';
    if (g.err) return '<span class="mute">google calendar: ' + esc(g.err) + '</span>';
    if (!g.configured) return '<span class="mute">google calendar not set up yet</span>';
    if (!g.connected) return '<a class="lk" href="#settings" data-wa="gset">connect google calendar</a>';
    return '<span class="mute">google calendar' + (WS.syncErr ? ': <span class="red">' + esc(WS.syncErr) + '</span>' : WS.sync ? ': ' + esc(WS.sync) : ': connected') + '</span>';
  }
  window.viewWeek = function(){
    var p = who(), own = p === me() && W();
    gStatus(); loadBusy(wk());
    if (own && WS.g && WS.g.connected) { WS.syncedAt = WS.syncedAt || {}; if (!WS.syncedAt[wk()] || Date.now() - WS.syncedAt[wk()] > 10 * 60000) { WS.syncedAt[wk()] = Date.now(); dirty(wk()); } }
    var its = items(p), tot = 0, wkBlocks = blocksOf(p).filter(function(b){ return b.date >= wk() && b.date <= addDays(wk(), 6) && b.state !== 'skipped'; });
    wkBlocks.forEach(function(b){ tot += dur(b); });
    var h = '<div class="h"><h1>week</h1><span class="count">' + hrs(tot) + ' of work</span>' + X.personFilter(X.effPerson()) + '</div>';
    h += '<div class="wtop"><span class="wnav"><button type="button" class="tb" data-wa="wprev" aria-label="previous week">←</button><span class="wlab">' + esc(weekLabel()) + '</span><button type="button" class="tb" data-wa="wnext" aria-label="next week">→</button>' + (wk() !== monday(today()) ? '<button type="button" class="tb" data-wa="wthis">this week</button>' : '') + '</span>'
      + (own ? '<button type="button" class="tb p" data-wa="plan">plan the week</button><button type="button" class="tb" data-wa="wset" aria-expanded="' + WS.set + '">hours</button>' : '')
      + (own ? '<span class="wg">' + gLine() + '</span>' : '') + '</div>';
    if (own && WS.set) h += settings();
    h += '<div class="wlay"><div class="wleft">';
    var gs = goalsFor(p);
    if (own) { WS.gap = WS.gap || {}; gs.forEach(function(g){ if (!WS.gap[g.id]) { WS.gap[g.id] = 1; setTimeout(function(){ applyGoal(g.id); }, 0); } }); }
    h += gh('goals', gs.length || null);
    if (own) h += '<div class="wadd"><input id="gnew" data-wi="gnew" placeholder="new goal: something ready by a date ^dec 3 @project" autocomplete="off" aria-label="new goal"></div>';
    h += gs.map(function(g){ return goalCard(g, own); }).join('');
    h += '<div class="wsp"></div>' + gh('to plan', its.length || null);
    if (own) h += '<div class="wadd"><input id="wadd" data-wi="add" placeholder="add: name @project ^fri, with 6h for work or 10:30 for a reminder" autocomplete="off" aria-label="add work"></div>';
    h += its.length ? its.map(function(it){ return itemRow(it, own); }).join('') : '<div class="empty">nothing with an estimate yet. give hours to the tasks below, or add new work above.</div>';
    if (own) {
      var mp = list('projects').filter(function(x){ return !x._hidden && x.stage !== 'done' && x.stage !== 'parked' && mine(x, p) && !(+x.est > 0); }).sort(function(a, b){ return String(a.name).localeCompare(b.name); });
      if (mp.length) h += '<div class="wpj"><select data-wi="pjest" aria-label="give hours to a whole project"><option value="">hours for a whole project…</option>' + mp.map(function(x){ return '<option value="' + esc(x.id) + '">' + esc(x.name) + '</option>'; }).join('') + '</select>' + (WS.addPj && D.projects[WS.addPj] ? ' <input class="west" id="wpjh" data-wi="pjh" placeholder="h" inputmode="decimal" aria-label="hours for ' + esc(D.projects[WS.addPj].name) + '"> h for ' + esc(D.projects[WS.addPj].name) : '') + '</div>';
      var ar = allRows(p);
      h += '<button type="button" class="gh wne" data-wa="noest" aria-expanded="' + WS.noest + '">your tasks — ' + ar.n + '</button>';
      if (WS.noest) h += '<div class="wq"><input id="wq" data-wi="q" value="' + esc(WS.q || '') + '" placeholder="find" autocomplete="off" aria-label="find a task"><span class="filters" role="group" aria-label="order">' + [['name', 'by name'], ['added', 'newest'], ['date', 'by date']].map(function(o){ return '<button type="button" class="fb" data-wa="wsort" data-v="' + o[0] + '" aria-pressed="' + ((WS.sort || 'name') === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</span></div>' + ar.html;
    }
    h += '</div><div class="wright">' + grid(p, own) + '</div></div>';
    return h;
  };

  /* ---------- settings: connect google calendar ---------- */
  window.fsGcalSection = function(){
    gStatus();
    var g = WS.g, h = '<section class="set"><h2 class="gh">google calendar</h2><p class="mute">connects your own google calendar: your calls and appointments are read so that the week plan works around them, and your work blocks are written into it. each person connects their own.</p>';
    if (!g) return h + '<p class="mute">loading…</p></section>';
    if (g.err) return h + '<p class="askmsg">' + esc(g.err) + '</p></section>';
    if (!g.configured) return h + '<p class="mute">not available yet: the google keys still have to be added to the site.</p></section>';
    if (g.connected) return h + '<p>connected' + (g.email ? ' as ' + esc(g.email) : '') + '.</p><button type="button" class="tb" data-wa="gdis">disconnect</button></section>';
    return h + '<button type="button" class="tb p" data-wa="gcon">connect google calendar</button></section>';
  };

  /* ---------- events ---------- */
  document.addEventListener('click', function(ev){
    var el = ev.target.closest && ev.target.closest('[data-wa]');
    if (!el) {
      if (S.view !== 'week' || justActed) return;
      var tbk = ev.target.closest && ev.target.closest('.wb.own');
      if (tbk) { if (!(ev.target.closest('select,input'))) { WS.sel = WS.sel === tbk.dataset.bid ? '' : tbk.dataset.bid; schedule(); } return; }
      if (WS.sel && !(ev.target.closest && ev.target.closest('.wb'))) { WS.sel = ''; schedule(); }
      return;
    }
    var a = el.dataset.wa, bEl = el.closest('.wb'), bid = bEl && bEl.dataset.bid, b = bid && D.blocks[bid];
    if (a === 'resize') return;
    ev.preventDefault();
    if (a === 'wprev' || a === 'wnext') { WS.week = addDays(wk(), a === 'wprev' ? -7 : 7); WS.short = {}; WS.later = {}; WS.day = -1; WS.sel = ''; loadBusy(wk()); }
    else if (a === 'wthis') { WS.week = monday(today()); WS.day = -1; }
    else if (a === 'plan') { plan(); return; }
    else if (a === 'wset') WS.set = !WS.set;
    else if (a === 'noest') WS.noest = !WS.noest;
    else if (a === 'day') WS.day = +el.dataset.v;
    else if (a === 'gset') { X.setView('settings'); }
    else if (a === 'gcon') { fn({ action:'start' }).then(function(d){ if (d && d.url) location.href = d.url; }, function(e){ S.notice = String(e.message || e); schedule(); }); return; }
    else if (a === 'gdis') { fn({ action:'disconnect' }).then(function(){ WS.g = null; WS.busy = {}; WS.busyAt = {}; gStatus(true); }); return; }
    else if (a === 'pday') { var pr = P(), d = +el.dataset.v, ds = pr.days.slice(), i = ds.indexOf(d); if (i >= 0) ds.splice(i, 1); else ds.push(d); savePlan({ days:ds.sort() }); return; }
    else if (a === 'idone') { itemDone(el.dataset.k, el.dataset.i); }
    else if (a === 'mode') setMode(el.dataset.k, el.dataset.i, el.dataset.v);
    else if (a === 'todo') toggleDone(el.dataset.k, el.dataset.i);
    else if (a === 'allmore') WS.allN = (WS.allN || 25) + 25;
    else if (a === 'gtog') { var gi = el.dataset.g; WS.gopen[gi] = WS.gopen[gi] === false; }
    else if (a === 'gup' || a === 'gdown') reorder(el.dataset.g, el.dataset.i, a === 'gup' ? -1 : 1);
    else if (a === 'gunlink') { DB.patch('tasks', el.dataset.i, { goal:'', gord:0, dueAuto:false }); applyGoal(el.dataset.g); }
    else if (a === 'gdone') { putGoal(el.dataset.g, { done:true, doneOn:today() }); S.notice = 'goal reached.'; }
    else if (a === 'gdel') { if (WS.gdel === el.dataset.g) { goalSteps({ id:el.dataset.g }).forEach(function(s2){ DB.patch('tasks', s2.id, { goal:'', gord:0 }); }); DB.del('goals', el.dataset.g); WS.gdel = ''; S.notice = 'goal deleted; its steps stay as tasks.'; } else { WS.gdel = el.dataset.g; S.notice = 'press delete the goal again to confirm. its steps stay as tasks.'; } }
    else if (a === 'wsort') { WS.sort = el.dataset.v; try { localStorage.setItem('fs.wsort', WS.sort); } catch (e) {} }
    else if (a === 'rdone') { toggleDone(el.dataset.k, el.dataset.i); var tg = D.tasks[el.dataset.i]; if (tg && tg.goal) applyGoal(tg.goal); S.notice = D.tasks[el.dataset.i] && D.tasks[el.dataset.i].status === 'done' ? 'marked as done.' : 'open again.'; }
    else if (b && a === 'bstate') putBlock(bid, { state:el.dataset.v });
    else if (b && a === 'bmove') { var s = mins(b.start) + (+el.dataset.v), L = dur(b); if (s >= 0 && s + L <= 24 * 60) putBlock(bid, { start:hhmm(s), end:hhmm(s + L), locked:true }); }
    else if (b && a === 'bday') putBlock(bid, { date:addDays(b.date, +el.dataset.v), locked:true });
    else if (b && a === 'blen') { var e = mins(b.end) + (+el.dataset.v); if (e - mins(b.start) >= 30 && e <= 24 * 60) putBlock(bid, { end:hhmm(e), locked:true }); }
    else if (b && a === 'bpick') WS.pick = bid;
    else if (b && a === 'bdel') { DB.del('blocks', bid); WS.sel = ''; dirty(monday(b.date)); }
    schedule();
  });
  function savePlan(f){ var cur = (S.prefs && S.prefs.plan) || {}, o = {}; for (var k in cur) o[k] = cur[k]; for (var g in f) o[g] = f[g]; X.savePref('plan', o); }
  document.addEventListener('change', function(ev){
    var el = ev.target, k = el.dataset && el.dataset.wi; if (!k) return;
    if (k === 'est') { setEst(el.dataset.k, el.dataset.i, el.value); var te = D.tasks[el.dataset.i]; if (te && te.goal) applyGoal(te.goal); }
    else if (k === 'gname') putGoal(el.dataset.g, { name:el.value.trim() || 'goal' });
    else if (k === 'gdate') { putGoal(el.dataset.g, { date:el.value || '' }); applyGoal(el.dataset.g); }
    else if (k === 'ganchor') { if (el.value) { putGoal(el.dataset.g, { date:el.value }); applyGoal(el.dataset.g); } }
    else if (k === 'glabel') putGoal(el.dataset.g, { label:el.value.trim() });
    else if (k === 'ghpw') { putGoal(el.dataset.g, { hpw:Math.max(1, parseFloat(String(el.value).replace(',', '.')) || 10) }); applyGoal(el.dataset.g); }
    else if (k === 'gbuf') { putGoal(el.dataset.g, { buffer:Math.max(0, parseInt(el.value, 10) || 0) }); applyGoal(el.dataset.g); }
    else if (k === 'glink') { if (el.value) { var gg = D.goals[el.dataset.g], n0 = goalSteps(Object.assign({ id:el.dataset.g }, gg)).length; var lt = D.tasks[el.value]; DB.patch('tasks', el.value, { goal:el.dataset.g, gord:n0 + 1, mode:'hours', dueAuto:!(lt && lt.due) }); applyGoal(el.dataset.g); } }
    else if (k === 'bfor') { if (el.value) setFor(el.dataset.b, el.value); }
    else if (k === 'bname') { var nb = D.blocks[el.dataset.b]; if (nb) putBlock(el.dataset.b, { name:el.value.trim(), ref:'', kind:'free', refId:'' }); }
    else if (k === 'due') setField(el.dataset.k, el.dataset.i, 'due', el.value || '');
    else if (k === 'time') setField(el.dataset.k, el.dataset.i, 'time', el.value || '');
    else if (k === 'pstart') savePlan({ start:el.value || '10:00' });
    else if (k === 'pend') savePlan({ end:el.value || '19:00' });
    else if (k === 'plunch') savePlan({ lunch:el.value || '' });
    else if (k === 'pchunk') savePlan({ chunk:+el.value });
    else if (k === 'pmax') savePlan({ maxDay:+el.value });
    else if (k === 'pjest') { WS.addPj = el.value; schedule(); setTimeout(function(){ var n = document.getElementById('wpjh'); if (n) n.focus(); }, 40); }
    else if (k === 'pjh') { if (WS.addPj) setEst('project', WS.addPj, el.value); WS.addPj = ''; }
  });
  document.addEventListener('input', function(ev){ var el = ev.target; if (el.dataset && el.dataset.wi === 'q') { WS.q = el.value; WS.allN = 25; schedule(); } });
  document.addEventListener('keydown', function(ev){
    var el = ev.target, k = el.dataset && el.dataset.wi; if (!k || ev.key !== 'Enter') return;
    if (k === 'add') { ev.preventDefault(); var v = el.value.trim(); if (v) addWork(v); el.value = ''; schedule(); setTimeout(function(){ var n = document.getElementById('wadd'); if (n) n.focus(); }, 40); }
    else if (k === 'bname') { ev.preventDefault(); el.blur(); WS.pick = ''; WS.sel = ''; schedule(); }
    else if (k === 'est' || k === 'pjh' || k === 'ghpw' || k === 'gbuf' || k === 'gname' || k === 'glabel') { ev.preventDefault(); el.blur(); }
    else if (k === 'gnew') { ev.preventDefault(); var gv = el.value.trim(); if (gv) newGoal(gv); el.value = ''; schedule(); }
    else if (k === 'gstep') { ev.preventDefault(); var sv = el.value.trim(); if (sv) addStep(el.dataset.g, sv); el.value = ''; schedule(); var gid2 = el.dataset.g; setTimeout(function(){ var n = app.querySelector('input[data-wi="gstep"][data-g="' + gid2 + '"]'); if (n) n.focus(); }, 40); }
  });

  /* drag a block to another time or day (mouse and pen); drag its lower edge to change its length.
     on an empty part of a day: drag down to draw a new block, or tap to put a one-hour block there. */
  var dg = null, cr = null, justActed = false;
  function acted(){ justActed = true; setTimeout(function(){ justActed = false; }, 350); }
  document.addEventListener('pointerdown', function(ev){
    if (S.view !== 'week' || ev.button) return;
    var t = ev.target;
    var bEl = t.closest && t.closest('.wb.own');
    if (bEl) {
      if (t.closest('button,select,input')) return;
      var b = D.blocks[bEl.dataset.bid]; if (!b) return;
      if (ev.pointerType === 'touch' && !t.closest('.wrs')) return; // on a phone a tap selects; the arrows move it
      dg = { el:bEl, id:bEl.dataset.bid, b:b, x:ev.clientX, y:ev.clientY, moved:false, rs:!!t.closest('.wrs'), top:parseFloat(bEl.style.top), hgt:parseFloat(bEl.style.height) };
      return;
    }
    var body = t.closest && t.closest('.wgrid.mine .wbody');
    if (!body || t.closest('.wb,.wc,.wrm')) return;
    var col = body.closest('.wcol'), r = body.getBoundingClientRect();
    cr = { body:body, date:col.dataset.date, lo:+col.dataset.lo, H:+col.dataset.h, top:r.top, y0:ev.clientY, x0:ev.clientX, t0:Date.now(), touch:ev.pointerType === 'touch', ghost:null };
  });
  function snapMin(c, y){ return c.lo + Math.round((y - c.top) / c.H * 2) * 30; }
  document.addEventListener('pointermove', function(ev){
    if (cr) {
      if (cr.touch) { if (Math.abs(ev.clientY - cr.y0) > 8 || Math.abs(ev.clientX - cr.x0) > 8) cr = null; return; }
      if (Math.abs(ev.clientY - cr.y0) < 6) return;
      if (!cr.ghost) { S.holdRender = true; cr.ghost = document.createElement('div'); cr.ghost.className = 'wb own wghost'; cr.body.appendChild(cr.ghost); }
      var a = snapMin(cr, Math.min(cr.y0, ev.clientY)), b = Math.max(a + 30, snapMin(cr, Math.max(cr.y0, ev.clientY)));
      cr.ghost.style.top = (a - cr.lo) / 60 * cr.H + 'px'; cr.ghost.style.height = (b - a) / 60 * cr.H + 'px';
      cr.ghost.innerHTML = '<span class="wt">' + hhmm(a) + '\u2013' + hhmm(b) + '</span>';
      return;
    }
    if (!dg) return; var dx = ev.clientX - dg.x, dy = ev.clientY - dg.y;
    if (!dg.moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
    if (!dg.moved) { dg.moved = true; S.holdRender = true; dg.el.classList.add('drag'); try { dg.el.setPointerCapture(ev.pointerId); } catch (e) {} }
    var col = dg.el.closest('.wcol'), H = +col.dataset.h, step = H / 2;
    if (dg.rs) { dg.el.style.height = Math.max(step, Math.round((dg.hgt + dy) / step) * step) + 'px'; return; }
    dg.el.style.top = Math.round((dg.top + dy) / step) * step + 'px';
    dg.el.style.transform = 'translateX(' + dx + 'px)';
  });
  function newBlock(date, s, e){
    var id = uid('b');
    DB.set('blocks', id, { owner:me(), date:date, start:hhmm(s), end:hhmm(e), ref:'', kind:'free', refId:'', project:'', name:'', state:'planned', locked:true, 'private':false });
    WS.sel = id; WS.pick = id; dirty(monday(date)); acted();
  }
  document.addEventListener('pointerup', function(ev){
    if (cr) {
      var c = cr; cr = null;
      if (c.ghost) { S.holdRender = false; var a = snapMin(c, Math.min(c.y0, ev.clientY)), b = Math.max(a + 30, snapMin(c, Math.max(c.y0, ev.clientY))); c.ghost.remove(); newBlock(c.date, a, b); schedule(); return; }
      if (c.touch && Date.now() - c.t0 > 600) return;
      if (WS.sel) return; // the first tap only closes an open block
      var s0 = c.lo + Math.floor((c.y0 - c.top) / c.H * 2) * 30; newBlock(c.date, s0, s0 + 60); schedule(); return;
    }
    if (!dg) return; var g = dg; dg = null;
    if (!g.moved) return;
    S.holdRender = false; acted();
    var col0 = g.el.closest('.wcol'), lo = +col0.dataset.lo, H = +col0.dataset.h, L = dur(g.b);
    if (g.rs) { var nl = Math.round(parseFloat(g.el.style.height) / H * 60 / 30) * 30; putBlock(g.id, { end:hhmm(mins(g.b.start) + Math.max(30, nl)), locked:true }); schedule(); return; }
    var s = lo + Math.round(parseFloat(g.el.style.top) / H * 60 / 30) * 30;
    g.el.style.visibility = 'hidden';
    var under = document.elementFromPoint(ev.clientX, ev.clientY), col = under && under.closest ? under.closest('.wcol') : null;
    var date = col ? col.dataset.date : g.b.date;
    s = Math.max(0, Math.min(24 * 60 - L, s));
    putBlock(g.id, { date:date, start:hhmm(s), end:hhmm(s + L), locked:true });
    schedule();
  });
  // what a block is for: something with hours, any open task, or just a name
  function forOptions(p){
    var its = items(p), seen = {}, h = '<option value="">what is it for\u2026</option>';
    if (its.length) h += '<optgroup label="with hours">' + its.map(function(it){ seen[it.ref] = 1; return '<option value="' + esc(it.ref) + '">' + esc(it.name.slice(0, 60)) + '</option>'; }).join('') + '</optgroup>';
    var rest = X.tasksModel().filter(function(t){ return t.isOpen && !t._hidden && mine(t, p) && !seen['task:' + t.id]; }).sort(function(a, b){ return String(a.name).localeCompare(b.name); });
    if (rest.length) h += '<optgroup label="other tasks">' + rest.map(function(t){ return '<option value="task:' + esc(t.id) + '">' + esc(t.name.slice(0, 60)) + '</option>'; }).join('') + '</optgroup>';
    var ps = p === me() ? list('personal').filter(function(x){ return !x.done && !seen['personal:' + x.id]; }) : [];
    if (ps.length) h += '<optgroup label="personal">' + ps.map(function(x){ return '<option value="personal:' + esc(x.id) + '">' + esc(x.name.slice(0, 60)) + '</option>'; }).join('') + '</optgroup>';
    return h;
  }
  function setFor(bid, ref){
    var k = ref.split(':')[0], id = ref.slice(k.length + 1), f = { ref:ref, kind:k, refId:id };
    if (k === 'task' && D.tasks[id]) { f.name = D.tasks[id].name; f.project = D.tasks[id].project || ''; f['private'] = false; if ((D.tasks[id].mode || (+D.tasks[id].est > 0 ? 'hours' : 'todo')) !== 'hours') DB.patch('tasks', id, { mode:'hours' }); }
    else if (k === 'project' && D.projects[id]) { f.name = D.projects[id].name; f.project = id; f['private'] = false; }
    else if (k === 'personal' && D.personal[id]) { f.name = ''; f.project = ''; f['private'] = true; }
    putBlock(bid, f); WS.pick = '';
  }

  window.fsWeekAfterRender = function(){
    if (S.view !== 'week') return;
    if (S.renderPending && !S.holdRender) { S.renderPending = false; }
    // keep the working hours in view the first time
    var g = app.querySelector('.wright'); if (g && !g.dataset.sc) { g.dataset.sc = '1'; }
  };
  // the now line and passed blocks move with the clock
  setInterval(function(){ if (S.view === 'week' && !S.holdRender && !dg) schedule(); }, 5 * 60000);
})();
