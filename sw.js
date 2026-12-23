const C='studio-v1';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',...["https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.js", "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js", "https://cdn.jsdelivr.net/npm/motion@11.11.13/dist/motion.js", "https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"]];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),own=u.origin===location.origin,cdn=u.hostname==='cdn.jsdelivr.net';
if(r.method!=='GET'||!(own||cdn))return;
const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
e.respondWith(cdn?caches.match(r).then(m=>m||net()):net().catch(()=>caches.match(r)))});
