const CACHE='purchasing-v13';
const CDN='https://cdnjs.cloudflare.com/ajax/libs/';
const DEXIE=CDN+'dexie/3.2.4/dexie.min.js';
const OPTIONAL=[CDN+'xlsx/0.18.5/xlsx.full.min.js',CDN+'html2canvas/1.4.1/html2canvas.min.js',CDN+'jspdf/2.5.1/jspdf.umd.min.js'];
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon-32.png','./Pyidaungsu-2_5_3_Regular.ttf'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(async c=>{
    await c.addAll(FILES);
    await c.add(new Request(DEXIE,{mode:'cors'}));
    await Promise.all(OPTIONAL.map(u=>c.add(new Request(u,{mode:'cors'})).catch(()=>{})));
  }).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
