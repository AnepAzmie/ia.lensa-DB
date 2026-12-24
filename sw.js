/* offline shell only; data always comes from the network */
const C='hq-v6';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.enc','logo-ialensa.png','icon-192.png','logo-intro.webp','bentuk-intro.webp'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hq-')&&k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/lense/'))return;   // LENS-E (3 MB): cache HTTP biasa sahaja
  if(/-intro\.webp$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return}   // aset intro dari peranti: logo keluar serta-merta (tukar aset = naikkan C)
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{if(!r.ok)return (r.status>=500&&await caches.match(e.request))||r;const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request)))});
