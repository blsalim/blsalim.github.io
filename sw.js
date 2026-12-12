// Keeps the site usable on weak connections: pages = network first (fallback to cache),
// images/fonts/code = cache, refreshed in the background. Videos stream from the network.
const V = 'v2';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range') || /\.mp4$/.test(u.pathname)) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((res) => { const c = res.clone(); caches.open(V).then((x) => x.put(r, c)); return res; }).catch(() => caches.match(r).then((m) => m || caches.match('./'))));
    return;
  }
  if (/\.(webp|avif|jpg|png|svg|woff2|js|css|webmanifest|pdf)$/.test(u.pathname)) {
    e.respondWith(caches.open(V).then((x) => x.match(r).then((m) => {
      const net = fetch(r).then((res) => { if (res.ok) x.put(r, res.clone()); return res; }).catch(() => m);
      return m || net;
    })));
  }
});
