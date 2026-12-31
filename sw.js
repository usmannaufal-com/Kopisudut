// Ambil dari internet dulu; kalau offline, pakai salinan tersimpan
const CACHE = 'kopisudut-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
    e.respondWith((async () => {
        const cache = await caches.open(CACHE);
        try {
            const res = await fetch(e.request);
            if (res.ok || res.type === 'opaque') cache.put(e.request, res.clone());
            return res;
        } catch (err) {
            return (await cache.match(e.request)) || Response.error();
        }
    })());
});
