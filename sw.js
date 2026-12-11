/* Offline cache for PDF e-sign. Bump VERSION whenever any app file changes so phones pick up the update. */
const VERSION = 'pdfesign-v1';
const SHARE = 'pdfesign-share';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'lib/pdf.min.js', 'lib/pdf.worker.min.js', 'lib/pdf-lib.min.js',
  'fonts/great-vibes.woff2', 'fonts/dancing-script.woff2', 'fonts/caveat.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== SHARE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // A PDF shared into the app from another Android app: keep it in a cache, then open the app to read it.
  if (req.method === 'POST' && url.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const file = (await req.formData()).get('file');
        if (file && file.size) {
          const c = await caches.open(SHARE);
          await c.put('shared-file', new Response(file, { headers: { 'x-name': encodeURIComponent(file.name || 'shared.pdf') } }));
        }
      } catch (err) {}
      return Response.redirect('./?shared=1', 303);
    })());
    return;
  }
  if (req.method !== 'GET') return;

  // Cache first, so the app works with no connection at all.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
