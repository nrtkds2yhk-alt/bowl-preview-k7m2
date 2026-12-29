const cacheName='bowl-preview-v1:'+self.registration.scope;
const shell=['./','index.html','manifest.webmanifest','apple-touch-icon.png?v=bowl1','icon-192.png?v=bowl1','icon-512.png?v=bowl1'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(shell);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName);
  return await c.match(r,{ignoreSearch:r.mode==='navigate'})||fetch(r)
 })())
});
