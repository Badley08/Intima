const CACHE_NAME = 'intima-v5';
const APP_ROOT = self.registration.scope;
const APP_FILES = [
  '',
  'index.html',
  'styles.css',
  'app.js',
  'firebase.js',
  'manifest.webmanifest',
  'assets/icons/icon-192x192.png',
  'assets/icons/icon-512x512.png'
].map(path => new URL(path, APP_ROOT).href);
const THIRD_PARTY_ASSETS = [
  'https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => caches.open(CACHE_NAME))
      .then(cache => Promise.all(THIRD_PARTY_ASSETS.map(url =>
        cache.add(url).catch(error => {
          console.warn('Could not pre-cache optional online asset:', url, error);
        })
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith('intima-') && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) {
    if (!THIRD_PARTY_ASSETS.some(asset => requestUrl.href.startsWith(asset.split('?')[0])) &&
        requestUrl.hostname !== 'cdnjs.cloudflare.com' &&
        requestUrl.hostname !== 'fonts.gstatic.com' &&
        requestUrl.hostname !== 'www.gstatic.com') return;
    event.respondWith(caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok || response.type === 'opaque') {
          const responseCopy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, responseCopy)));
        }
        return response;
      });
    }));
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && requestUrl.pathname.startsWith(new URL(APP_ROOT).pathname)) {
          const responseCopy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, responseCopy)));
        }
        return response;
      }).catch(error => {
        if (request.mode === 'navigate') {
          return caches.match(new URL('index.html', APP_ROOT).href);
        }
        throw error;
      });
    })
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(caches.delete(CACHE_NAME));
  }
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL(event.notification.data && event.notification.data.url || '', APP_ROOT);
  event.waitUntil(self.clients.openWindow(target.href));
});

self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(self.registration.showNotification(data.title || 'Intima', {
    body: data.body || 'Prends un moment pour écrire dans ton journal.',
    icon: new URL('assets/icons/icon-192x192.png', APP_ROOT).href,
    badge: new URL('assets/icons/icon-192x192.png', APP_ROOT).href,
    tag: 'intima-daily-reminder'
  }));
});
