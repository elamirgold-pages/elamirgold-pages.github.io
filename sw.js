const C='sigil-v17';
const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req,{cache:'no-store'}).then(r=>{
      if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put('./index.html',cp)).catch(()=>{})}
      return r;
    }).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./'))));
    return;
  }
  e.respondWith(fetch(req).then(r=>{
    if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp)).catch(()=>{})}
    return r;
  }).catch(()=>caches.match(req)));
});
self.addEventListener('message',function(e){if(e.data&&e.data.type==='SKIP_WAITING'){self.skipWaiting()}});
