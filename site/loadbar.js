// a thin loading bar along the top of every page of function-system and its tools.
// it follows network requests by itself; tools can also call fsLoad.start() / fsLoad.done() around slow work,
// and fsLoad.set(0..1) when they know how far along they are (a model download, an export).
(function () {
  if (window.fsLoad) return;
  var bar, pending = 0, manual = 0, shown = false, pct = 0, known = null, trickle = 0, showT = 0, hideT = 0;
  function el() {
    if (bar) return bar;
    bar = document.createElement('div');
    bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', 'loading');
    bar.style.cssText = 'position:fixed;left:0;top:0;height:3px;width:0;z-index:2147483647;pointer-events:none;opacity:0;transition:width .25s ease,opacity .3s ease;background:var(--blue,#1a2bff);box-shadow:0 0 6px var(--blue,#1a2bff)';
    (document.body || document.documentElement).appendChild(bar);
    return bar;
  }
  function draw() { var b = el(); b.style.width = (known != null ? known * 100 : pct) + '%'; }
  function busy() { return pending + manual > 0 || known != null; }
  function begin() {
    clearTimeout(hideT);
    if (shown || showT) return;
    // short requests finish before the bar would show, so nothing flickers
    showT = setTimeout(function () {
      showT = 0; if (!busy()) return;
      shown = true; pct = 8; draw(); el().style.opacity = '1';
      clearInterval(trickle);
      trickle = setInterval(function () { if (known == null) { pct += (90 - pct) * 0.06; draw(); } }, 200);
    }, 180);
  }
  function end() {
    if (busy()) return;
    clearTimeout(showT); showT = 0;
    if (!shown) return;
    clearInterval(trickle); pct = 100; known = null; draw();
    hideT = setTimeout(function () { var b = el(); b.style.opacity = '0'; setTimeout(function () { if (!busy()) { b.style.transition = 'none'; b.style.width = '0'; void b.offsetWidth; b.style.transition = 'width .25s ease,opacity .3s ease'; } }, 320); shown = false; pct = 0; }, 200);
  }
  window.fsLoad = {
    start: function () { manual++; begin(); },
    done: function () { manual = Math.max(0, manual - 1); end(); },
    set: function (p) { if (p == null) { known = null; end(); return; } known = Math.max(0, Math.min(1, p)); begin(); if (shown) draw(); if (known >= 1) { known = null; setTimeout(end, 50); } },
    // wrap a promise: the bar runs until it settles
    track: function (pr) { window.fsLoad.start(); return Promise.resolve(pr).finally(window.fsLoad.done); }
  };
  if (window.fetch) {
    var f = window.fetch;
    window.fetch = function () {
      pending++; begin();
      var r;
      try { r = f.apply(this, arguments); } catch (e) { pending--; end(); throw e; }
      return r.then(function (res) { pending--; end(); return res; }, function (err) { pending--; end(); throw err; });
    };
  }
})();
