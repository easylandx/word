const C='wordpro-87098d73';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-32.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('wordpro-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  // Only cache our own files and fonts, so analytics requests always reach Google.
  const u=new URL(r.url);if(!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const keep=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r).then(m=>m||caches.match('./'))));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)));
});
