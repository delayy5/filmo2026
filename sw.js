self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url), base=new URL(self.registration.scope);
 if(u.origin!==base.origin||u.pathname!==base.pathname+'filmo-download.jpg'||!u.searchParams.has('id'))return;
 e.respondWith((async()=>{const c=await caches.open('filmo-local-download-v1');const r=await c.match(u.href);return r||new Response('Download expired',{status:404});})());
});
