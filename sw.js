const prefix='hana:'+self.registration.scope+':', version=prefix+'2';
const files=['./','index.html','poems.js','sakura.mp3','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);u.search='';
if(e.request.method==='GET'&&files.some(f=>new URL(f,self.registration.scope).href===u.href))
e.respondWith(caches.open(version).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)))
})
