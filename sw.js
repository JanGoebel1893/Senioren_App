// Offline-Betrieb. Nach Änderungen CACHE hochzählen.
const CACHE = 'aktivwoche-v15';
const FILES = ['./', 'index.html', 'shared.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Erst aus dem Netz (damit Updates sofort ankommen), ohne Internet aus dem Zwischenspeicher
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, {cache: 'no-cache'}).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req.mode === 'navigate' ? './' : req, c)); }
    return r;
  }).catch(() => caches.match(req.mode === 'navigate' ? './' : req, {ignoreSearch: true})));
});
