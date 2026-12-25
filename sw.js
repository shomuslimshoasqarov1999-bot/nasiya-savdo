// Faqat ilovaning o'z fayllari keshlanadi. Serverdan kelgan hisob hech qachon keshga tushmaydi.
const CACHE = 'savdo-19cabd6919', here = (p) => new URL(p, self.registration.scope).href;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['aloqa-yoq.html', 'ikonka-192.png'].map(here)))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('savdo-') && x !== CACHE).map((x) => caches.delete(x))))));
self.addEventListener('message', (e) => { if (e.data === 'yangila') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const u = e.request.url;
  if (e.request.method !== 'GET' || !u.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match(here('aloqa-yoq.html')))); return; }
  if (u.startsWith(here('fayl/'))) e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })));
});
