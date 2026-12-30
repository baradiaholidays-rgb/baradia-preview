// Keeps only an offline notice. Pages, answers and documents are never stored on the device.
const CACHE = 'visaos-offline-1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.add('./offline.html')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('visaos-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./offline.html'))); });
