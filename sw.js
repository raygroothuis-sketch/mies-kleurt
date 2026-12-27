const CACHE = 'mies-kleurt-pwa-1.4-v1';
const BASE = new URL('./', self.location.href);
const FILES = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mies-kleurt-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{if(e.request.method!=='GET')return; const u=new URL(e.request.url); if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return; if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match(FILES[0])));return;} if(FILES.includes(u.href))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
