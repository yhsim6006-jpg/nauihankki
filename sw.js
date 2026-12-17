// 주소가 바뀌어서 예전 서비스 워커는 스스로 지워요
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{const k=await caches.keys();await Promise.all(k.filter(x=>x.startsWith("nauihankki-")).map(x=>caches.delete(x)));await self.registration.unregister();const c=await self.clients.matchAll();c.forEach(x=>x.navigate(x.url))})()));
