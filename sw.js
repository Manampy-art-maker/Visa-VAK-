const C='visa-v12',A=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(c=>{
  const n=fetch(e.request).then(r=>{if(r&&r.ok){const k=r.clone();caches.open(C).then(x=>x.put(e.request,k))}return r}).catch(()=>c||caches.match('index.html'));
  return c||n;
 }));
});
