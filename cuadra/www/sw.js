// Sube V en cada versión para que los móviles actualicen la app.
const V='cuadra-v2',SHELL=["./", "index.html", "manifest.webmanifest", "css/styles.css", "js/config.js", "js/util.js", "js/state.js", "js/storage.js", "js/files.js", "js/native.js", "js/auth.js", "js/zones.js", "js/views.js", "js/app.js", "js/main.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/icon.svg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>{const n=fetch(r).then(res=>{if(res.ok)caches.open(V).then(x=>x.put(r,res.clone()));return res}).catch(()=>c||caches.match('index.html'));return c||n}))});
