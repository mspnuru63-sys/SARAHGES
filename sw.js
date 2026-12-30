// La copie sur l'appareil s'ouvre tout de suite ; la mise à jour se fait en arrière-plan
const C='grill-v1',PLUS=['manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{await c.add(new Request('./',{cache:'reload'}));await Promise.allSettled(PLUS.map(u=>c.add(u)))}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('grill-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin)||r.url.includes('licence.json'))return;
  const key=r.mode==='navigate'?'./':r;
  const maj=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok&&!x.redirected)await(await caches.open(C)).put(key,x.clone());return x});
  e.respondWith(caches.match(key,{cacheName:C}).then(x=>x||maj));
  e.waitUntil(maj.catch(()=>{}))});