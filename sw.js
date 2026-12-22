const V='raskrytie-1797938415',A=['./', 'index.html', 'manifest.webmanifest', 'img/logo.png', 'img/icon-192.png', 'fonts/mont-500n-cyr.woff2', 'fonts/mont-500n-lat.woff2', 'fonts/mont-800i-cyr.woff2', 'fonts/mont-800i-lat.woff2', 'fonts/mont-800n-cyr.woff2', 'fonts/mont-800n-lat.woff2', 'fonts/pix-500n-cyr.woff2', 'fonts/pix-500n-lat.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put('index.html',c));return x}).catch(()=>caches.match('index.html')))}
 else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{const c=y.clone();caches.open(V).then(h=>h.put(r,c));return y})))});
