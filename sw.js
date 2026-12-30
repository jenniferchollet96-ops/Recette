// Réseau d'abord, copie locale si pas de connexion.
const C='recettes-3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith((async()=>{const c=await caches.open(C);const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
  const old=await c.match(e.request,{ignoreSearch:e.request.mode==='navigate'})||(e.request.mode==='navigate'?await c.match('./'):undefined);
  if(!old)return net;const ok=net.then(r=>r.ok||r.type==='opaque'?r:old,()=>old);return Promise.race([ok,new Promise(r=>setTimeout(()=>r(old),2500))])})())});
