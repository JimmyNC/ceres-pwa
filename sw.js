const CACHE = 'ceres-v1';
const ASSETS = [
  '/ceres-pwa/',
  '/ceres-pwa/index.html',
  '/ceres-pwa/manifest.json',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
