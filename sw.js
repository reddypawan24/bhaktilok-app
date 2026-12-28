// Bhaktilok Home 2.0: keeps the app working offline after the first open.
const CACHE='bhaktilok-v12';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png',
 'assets/d-krishna.jpg','assets/d-radha.jpg','assets/fb-pongal.jpg','assets/fb-saraswati.jpg','assets/fb-shivaratri.jpg','assets/fi-alarm.png','assets/fi-bhajan.png','assets/fi-face.png','assets/fi-mantra.png','assets/fi-palm.png','assets/fi-ring.png','assets/fi-tv.png','assets/fi-wall.png','assets/god-ganesha.jpg','assets/god-ram.jpg','assets/god-shiva.jpg','assets/hs-wheel.jpg','assets/ish-krishna-swing.jpg','assets/krishna-flute.jpg','assets/logo.png','assets/ph-aarti.jpg','assets/ph-ganesha.jpg','assets/ph-hanuman.jpg','assets/ph-jhula.jpg','assets/ph-kailasa.jpg','assets/ph-kmantra.jpg','assets/ph-krishna.jpg','assets/ph-murli.jpg','assets/ph-puja.jpg','assets/ph-radhakrishna.jpg','assets/ph-ram.jpg','assets/ph-sahara.jpg','assets/ph-saraswati.jpg','assets/ph-shiva.jpg','assets/rk-ringtone.jpg','assets/th-shiva.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
