// Oyunu telefona saklar: internet olmasa da açılır. İnternet varsa yeni sürümü arkada indirir, bir sonraki açılışta gelir.
const C='gloamwick-2',F=['./','manifest.webmanifest','simge-180.png','simge-192.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("gloamwick")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const k=q.mode==='navigate'?'./':q;
 e.respondWith(caches.open(C).then(async c=>{const v=await c.match(k,{ignoreSearch:true}),yeni=fetch(k==='./'?new Request('./',{cache:'no-cache'}):q).then(r=>{if(r.ok&&!r.redirected)c.put(k,r.clone());return r});
  if(v){e.waitUntil(yeni.catch(()=>{}));return v}return yeni}))});
