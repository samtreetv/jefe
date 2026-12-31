/* keeps a copy of jefe in this browser, so the alone rooms open with no internet. online, the newest version always wins */
const BAG = 'jefe-1', ALL = ['./', 'index.html', 'ring.html', 'ring-alone.html', 'clay.html', 'door.js', 'ring.jpg', 'clay.jpg'];
addEventListener('install', e => { e.waitUntil(caches.open(BAG).then(c => c.addAll(ALL)).then(() => skipWaiting())); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(BAG).then(c => c.put(u.origin + u.pathname, k)); } return r; }).catch(() => caches.match(u.origin + u.pathname).then(r => r || Response.error()))); });
