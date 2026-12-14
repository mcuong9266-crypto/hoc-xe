// Ưu tiên mạng (luôn lấy bản mới), mất mạng thì dùng bản đã lưu
const C='hocxe-v2',F=['./','index.html','app.js','art-moto.js','art-car.js','data-moto.js','data-car.js','manifest.json','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(n=>{if(n.ok&&new URL(e.request.url).origin===location.origin){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
