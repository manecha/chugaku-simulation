// ネットがあるときは最新を読み、ないときは前回保存した分を使う
const N="chusim";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(["./","angle.js","chem.js","circuit.js","common.js","fields.js","force.js","index.html","induction.js","linear.js","manifest.json","motion.js","motor.js","quake.js","space.js","stars.js","style.css","icon.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put(e.request,k)).catch(()=>{}));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
