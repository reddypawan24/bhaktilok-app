// Bhaktilok Home 2.0: keeps the app working offline after the first open.
const CACHE='bhaktilok-v2';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png',
 'assets/baba-sitaram.jpg','assets/d-ganesha.jpg','assets/d-krishna.jpg','assets/d-radha.jpg','assets/fb-pongal.jpg','assets/fb-saraswati.jpg','assets/fb-shivaratri.jpg','assets/fi-alarm.png','assets/fi-bhajan.png','assets/fi-face.png','assets/fi-mantra.png','assets/fi-palm.png','assets/fi-ring.png','assets/fi-tv.png','assets/fi-wall.png','assets/hs-wheel.jpg','assets/ish-krishna-swing.jpg','assets/krishna-flute.jpg','assets/krishna-gayatri.jpg','assets/krishna-sea.jpg','assets/krishna-standing.jpg','assets/krishna-swing.jpg','assets/logo.png','assets/rk-ringtone.jpg','assets/th-ganesh.jpg','assets/th-shiva.jpg','assets/tv-1.jpg','assets/tv-2.jpg','assets/tv-hero.jpg','assets/tv-kailash.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
