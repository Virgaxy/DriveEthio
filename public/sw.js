/**
 * DriveEthio 2026 - Workbox Service Worker
 * Enables comprehensive offline access for questions, courses, glossary, and exam engine.
 */

importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-sw.js');

if (self.workbox) {
  console.log('[Service Worker] Workbox loaded successfully.');

  // Force debugging off in production
  workbox.setConfig({ debug: false });

  const { core, routing, strategies, precaching, expiration, cacheableResponse } = workbox;

  // Take control immediately
  core.skipWaiting();
  core.clientsClaim();

  const CACHE_NAMES = {
    appShell: 'driveethio-app-shell-v1',
    questions: 'driveethio-questions-cache-v1',
    studyMaterials: 'driveethio-study-materials-v1',
    staticAssets: 'driveethio-static-assets-v1',
    images: 'driveethio-images-v1',
    fonts: 'driveethio-fonts-v1',
  };

  // 1. Navigation requests (App Shell) - Network First with Cache Fallback
  routing.registerRoute(
    ({ request }) => request.mode === 'navigate',
    new strategies.NetworkFirst({
      cacheName: CACHE_NAMES.appShell,
      networkTimeoutSeconds: 3,
      plugins: [
        new cacheableResponse.CacheableResponsePlugin({
          statuses: [0, 200],
        }),
      ],
    })
  );

  // 2. Questions API endpoint (/api/questions) - NetworkFirst with 30-day cache
  routing.registerRoute(
    ({ url }) => url.pathname.startsWith('/api/questions'),
    new strategies.NetworkFirst({
      cacheName: CACHE_NAMES.questions,
      networkTimeoutSeconds: 2.5,
      plugins: [
        new cacheableResponse.CacheableResponsePlugin({
          statuses: [0, 200],
        }),
        new expiration.ExpirationPlugin({
          maxEntries: 50,
          maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
        }),
      ],
    })
  );

  // 3. Study Materials & Site Settings API (/api/site-settings, /api/study-tip, /api/courses) - StaleWhileRevalidate
  routing.registerRoute(
    ({ url }) =>
      url.pathname.startsWith('/api/site-settings') ||
      url.pathname.startsWith('/api/study-tip') ||
      url.pathname.startsWith('/api/courses') ||
      url.pathname.startsWith('/api/glossary'),
    new strategies.StaleWhileRevalidate({
      cacheName: CACHE_NAMES.studyMaterials,
      plugins: [
        new cacheableResponse.CacheableResponsePlugin({
          statuses: [0, 200],
        }),
        new expiration.ExpirationPlugin({
          maxEntries: 30,
          maxAgeSeconds: 14 * 24 * 60 * 60, // 14 Days
        }),
      ],
    })
  );

  // 4. Static Scripts & Stylesheets (JS, CSS) - StaleWhileRevalidate
  routing.registerRoute(
    ({ request }) =>
      request.destination === 'script' ||
      request.destination === 'style',
    new strategies.StaleWhileRevalidate({
      cacheName: CACHE_NAMES.staticAssets,
      plugins: [
        new cacheableResponse.CacheableResponsePlugin({
          statuses: [0, 200],
        }),
        new expiration.ExpirationPlugin({
          maxEntries: 100,
          maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
        }),
      ],
    })
  );

  // 5. Images and Diagrams - CacheFirst
  routing.registerRoute(
    ({ request }) => request.destination === 'image',
    new strategies.CacheFirst({
      cacheName: CACHE_NAMES.images,
      plugins: [
        new cacheableResponse.CacheableResponsePlugin({
          statuses: [0, 200],
        }),
        new expiration.ExpirationPlugin({
          maxEntries: 80,
          maxAgeSeconds: 60 * 24 * 60 * 60, // 60 Days
        }),
      ],
    })
  );

  // 6. Web Fonts
  routing.registerRoute(
    ({ request }) => request.destination === 'font',
    new strategies.CacheFirst({
      cacheName: CACHE_NAMES.fonts,
      plugins: [
        new cacheableResponse.CacheableResponsePlugin({
          statuses: [0, 200],
        }),
        new expiration.ExpirationPlugin({
          maxEntries: 30,
          maxAgeSeconds: 365 * 24 * 60 * 60, // 1 Year
        }),
      ],
    })
  );

  // Handle explicit cache pre-warming message from client
  self.addEventListener('message', async (event) => {
    if (event.data && event.data.type === 'PRECACHE_ALL_STUDY_DATA') {
      try {
        const cache = await caches.open(CACHE_NAMES.questions);
        const categories = ['final', 'traffic-signs', 'mechanics', 'regulations', 'emergency'];
        const urlsToCache = [
          '/api/site-settings',
          '/api/study-tip',
          ...categories.map(c => `/api/questions?category=${c}&count=50`),
          ...categories.map(c => `/api/questions?category=${c}&count=100`),
        ];

        for (const url of urlsToCache) {
          try {
            const res = await fetch(url);
            if (res.ok) {
              await cache.put(url, res);
            }
          } catch (fetchErr) {
            console.warn('[SW] Could not pre-cache', url, fetchErr);
          }
        }

        if (event.ports && event.ports[0]) {
          event.ports[0].postMessage({ success: true, count: urlsToCache.length });
        }
      } catch (err) {
        console.error('[SW] Precache failed:', err);
        if (event.ports && event.ports[0]) {
          event.ports[0].postMessage({ success: false, error: String(err) });
        }
      }
    }
  });

} else {
  console.warn('[Service Worker] Workbox library failed to load.');
}
