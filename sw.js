// Keeps TreasureSpotter opening with no signal. Uses the newest version when online.
const CACHE = 'treasurespotter-v2';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './privacy.html'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('treasurespotter-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }
    return caches.match(e.request).then(m => m || r);
  }).catch(() => caches.match(e.request)));
});
