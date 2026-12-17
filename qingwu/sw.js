const CACHE='qingwu-offline-20261218-1'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 await c.addAll(['./','./icon.svg'])
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('qingwu-offline-')&&k!==CACHE)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return
 if(req.mode==='navigate')e.respondWith(fetch(req).then(r=>r.ok?r:caches.match('./')).catch(()=>caches.match('./')))
 else if(url.pathname.endsWith('/icon.svg'))e.respondWith(caches.match('./icon.svg').then(x=>x||fetch(req)))
})
