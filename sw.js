// ===== PWA SERVICE WORKER =====
// Cache-first strategy for lesson content and static shell

const CACHE_NAME = 'blockchain-academy-v1';

// Static shell files to cache on install
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/module.html',
  '/css/styles.css',
  '/js/course.js',
  '/manifest.json'
];

// Module directories — cache lesson.md and mind-map.json for offline access
const MODULE_DIRS = [
  'module-1-intro', 'module-2-technical', 'module-3-bitcoin',
  'module-4-smart-contracts', 'module-5-defi-nfts', 'module-6-enterprise',
  'module-7-future', 'module-stellar-1', 'module-stellar-2', 'module-stellar-3',
  'module-stellar-4', 'module-stellar-5', 'module-stellar-6', 'module-stellar-7',
  'module-stellar-8'
];

const MODULE_CONTENT = MODULE_DIRS.flatMap(dir => [
  `/${dir}/content/lesson.md`,
  `/${dir}/content/mind-map.json`
]);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Cache shell immediately; silently skip missing module content
      return cache.addAll(SHELL_ASSETS).then(() =>
        Promise.allSettled(MODULE_CONTENT.map(url => cache.add(url)))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // Only handle GET requests to same origin
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  // For HTML pages: network-first (so updates propagate)
  if (event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then(resp => {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          return resp;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // For everything else: cache-first
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        if (resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        }
        return resp;
      });
    })
  );
});
