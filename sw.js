/* network first so updates arrive; the saved copy is used when there is no connection */
const C='hochieu-v1';
/* save everything at install, so one visit with a connection is enough to go offline */
const FILES=['./','strokes.json','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'no-cache'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
