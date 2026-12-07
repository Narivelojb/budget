// Budget - hors-ligne V7 Firebase v2 - CORRIGE - ne bloque jamais Google
const CACHE='budget-firebase-v7c';
const FILES=['./','./index.html','./manifest.json','./manifest.webmanifest','./icon.png','./icon-192.png','./icon-512.png','./icon-dollar.png'];
async function demanderPersistant(){ try{ if(navigator.storage && navigator.storage.persist){ await navigator.storage.persist(); } }catch(e){} }
self.addEventListener('install',e=>{ e.waitUntil((async()=>{ const c=await caches.open(CACHE); for(const f of FILES){ try{ await c.add(f); }catch(err){} } await demanderPersistant(); await self.skipWaiting(); })()); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ const ks=await caches.keys(); await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))); await demanderPersistant(); await self.clients.claim(); })()); });
// CORRECTION 1 : permettre la mise a jour quand l'appli envoie SKIP_WAITING (sinon l'ancienne version reste)
self.addEventListener('message',e=>{ if(e.data && e.data.type==='SKIP_WAITING'){ self.skipWaiting(); } });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=e.request.url;
  // Google / Firebase : toujours reseau, jamais cache, jamais bloque
  if(u.includes('gstatic')||u.includes('firebase')||u.includes('firestore')||u.includes('googleapis')||u.includes('identitytoolkit')){
    e.respondWith(fetch(e.request));
    return;
  }
  if(e.request.mode==='navigate' || e.request.destination==='document'){
    // CORRECTION 2 : Reseau d'abord, cache en secours.
    // Avant : cache d'abord, donc une nouvelle index.html publiee sur GitHub ne s'appliquait jamais.
    e.respondWith((async()=>{
      try{
        const res=await fetch(e.request);
        const c=res.clone();
        const ca=await caches.open(CACHE);
        await ca.put('./index.html',c);
        return res;
      }catch(err){
        const cached = await caches.match('./index.html') || await caches.match(e.request) || await caches.match('./');
        if(cached) return cached;
        throw err;
      }
    })());
    return;
  }
  e.respondWith(caches.match(e.request).then(cached=>{ const net=fetch(e.request).then(res=>{let c=res.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));return res;}).catch(()=>null); return cached||net; }));
});
