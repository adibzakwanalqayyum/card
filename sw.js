/**
 * Kad Nama Digital UiTM — Bulletproof Offline Service Worker
 * Strategy:
 *   1. Network-First for HTML / navigation requests (always gets latest GitHub edits when online,
 *      instant offline fallback in basement lecture halls / conference venues).
 *   2. Cache-First with background refresh for card images (front.png, back.png, photo.png, contact.jpg).
 *   3. Automatic cleanup of stale cache versions on activation.
 */

const CACHE_NAME = 'uitm-card';

const CORE_SHELL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json'
];

const IMAGE_EXT_REGEX = /\.(?:png|jpe?g|webp|gif|svg|ico)$/i;

/**
 * Install: Pre-cache the core HTML shell and immediately activate the new worker.
 */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          CORE_SHELL_ASSETS.map((url) =>
            fetch(url, { cache: 'no-cache' })
              .then((response) => {
                if (response && response.ok) {
                  return cache.put(url, response.clone());
                }
              })
              .catch(() => {})
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

/**
 * Activate: Remove outdated caches (e.g., uitm-card-v1, uitm-card-v2) and claim all open tabs/PWAs.
 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

/**
 * Fetch: Apply Network-First for HTML navigations and Cache-First for card images.
 */
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only intercept same-origin GET requests
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch (_) {
    return;
  }

  if (url.origin !== self.location.origin) return;

  const isHtmlRequest =
    request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html');

  // 1. Network-First for HTML / Navigation (ensures latest GitHub updates load immediately)
  if (isHtmlRequest) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME)
              .then((cache) => cache.put('./index.html', copy))
              .catch(() => {});
          }
          return networkResponse;
        })
        .catch(() =>
          caches.match(request)
            .then((cached) => cached || caches.match('./index.html'))
            .then((fallback) => fallback || caches.match('./'))
        )
    );
    return;
  }

  // 2. Cache-First for Card Images (front.png, back.png, photo.png, contact.jpg)
  if (IMAGE_EXT_REGEX.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cachedResponse) => {
          // Silently revalidate in the background when online so updated images sync automatically
          const networkUpdate = fetch(request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.ok) {
                cache.put(request, networkResponse.clone()).catch(() => {});
              }
              return networkResponse;
            })
            .catch(() => null);

          return cachedResponse || networkUpdate;
        })
      )
    );
    return;
  }

  // 3. Network-First fallback for manifest.json and other local assets
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return networkResponse;
      })
      .catch(() => caches.match(request))
  );
});
