const V='peterburg-b821e1f4ae',F=['./','istorii.json','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('peterburg-')&&n!=V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
