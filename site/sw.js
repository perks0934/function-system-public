/* function-system service worker: makes the site installable and readable offline.
   network first, so a new version is always picked up when online. */
var CACHE = 'fs-v169';
var SHELL = ['/', '/style.css', '/app.js', '/config.js', '/vendor/supabase.js', '/manifest.webmanifest', '/icons/icon-192.png'];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL); }).catch(function(){}));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // one copy per address without its ?v=: the newest replaces the older ones, so offline gets the latest version and the cache does not grow
  var key = url.origin + url.pathname;
  e.respondWith(fetch(req).then(function(res){
    if (res && res.ok){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(key, copy); }); }
    return res;
  }).catch(function(){
    // offline: the copy we have; the shell only stands in for a page, never for a script or a picture
    return caches.match(key).then(function(r){ return r || caches.match(req, {ignoreSearch:true}); }).then(function(r){ return r || (req.mode === 'navigate' ? caches.match('/') : Response.error()); });
  }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window', includeUncontrolled:true}).then(function(ws){
    for (var i = 0; i < ws.length; i++){ if ('focus' in ws[i]){ ws[i].navigate('/#changes').catch(function(){}); return ws[i].focus(); } }
    return self.clients.openWindow('/#changes');
  }));
});
