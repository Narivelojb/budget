const C='mon-budget-v5';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.pathname.endsWith('index.html')||url.pathname.endsWith('/')||url.pathname.endsWith('/budget')||url.pathname.endsWith('/budget/')){
    e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html'))); return;
  }
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
