// Perpend: newest copy from the internet first; the last saved copy when there is no connection
const C='perpend-v1';
const CORE=['./','index.html','app.js','cards.js','config.js','season.js','testimonies.js','words.json','digest.json','manifest.webmanifest','logo.png','icon-192.png','portrait.webp','ui.woff2','title.woff2','heading.woff2','serif.woff2','serif-italic.woff2','sans.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('perpend-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  // Login checks and anything sent with the private code are never saved
  if(r.method!=='GET'||r.headers.has('X-Code')||!(u.origin===location.origin||/^\/posts(\/|$)/.test(u.pathname)))return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(a=>{
    if(a.status===200){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)).catch(()=>{}))}
    return a;
  }).catch(async()=>await caches.match(r,{ignoreSearch:u.origin===location.origin})||(r.mode==='navigate'?await caches.match('index.html'):null)||Response.error()));
});
