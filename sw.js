// keeps the whole atlas on the device, so it opens without internet
const V='atlas-c664252c4c',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^atlas-[0-9a-f]{10}$/.test(x)&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// network first (to get updates), the saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin==location.origin){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
