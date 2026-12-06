// Budget - hors-ligne V7 Firebase, sans modifier les donnees
const CACHE='budget-firebase-v7';
const FILES=['./','./index.html','./manifest.json','./manifest.webmanifest','./icon.png','./icon-192.png','./icon-512.png','./icon-dollar.png'];
async function demanderPersistant(){ try{ if(navigator.storage && navigator.storage.persist){ await navigator.storage.persist(); } }catch(e){} }
self.addEventListener('install',e=>{ e.waitUntil((async()=>{ const c=await caches.open(CACHE); for(const f of FILES){ try{ await c.add(f); }catch(err){} } await demanderPersistant(); await self.skipWaiting(); })()); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ const ks=await caches.keys(); await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))); await demanderPersistant(); await self.clients.claim(); })()); });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=e.request.url;
  if(u.includes('firestore')||u.includes('firebase')||u.includes('googleapis')){ e.respondWith(fetch(e.request).catch(()=>new Response('[]',{status:200,headers:{'Content-Type':'application/json'}}))); return; }
  if(u.includes('gstatic')){
    e.respondWith(caches.match(e.request).then(cached=>{ const net=fetch(e.request).then(res=>{let c=res.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));return res;}).catch(()=>cached); return cached||net; }));
    return;
  }
  if(e.request.mode==='navigate' || e.request.destination==='document'){
    e.respondWith((async()=>{ const cached = await caches.match('./index.html') || await caches.match(e.request) || await caches.match('./'); if(cached) return cached; try{ const res=await fetch(e.request); const c=res.clone(); const ca=await caches.open(CACHE); await ca.put('./index.html',c); return res; }catch(err){ return cached; } })());
    return;
  }
  e.respondWith(caches.match(e.request).then(cached=>{ const net=fetch(e.request).then(res=>{let c=res.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));return res;}).catch(()=>null); return cached||net; }));
});
