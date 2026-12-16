/* sw.js — the service worker. The browser runs it in the background, between
   the app and the internet.

   Online:  fetch the newest file and keep a copy, so updates just appear.
   Offline: use the saved copy.

   If you add a new file to the app, add it to FILES too. */

const CACHE = 'keyburrow-1';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'js/audio.js', 'js/store.js', 'js/keyboard.js', 'js/mascot.js', 'js/curriculum.js',
  'js/lesson.js', 'js/celebrate.js', 'js/path.js', 'js/app.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];
const PATIENCE = 3000;   // on slow wifi, use the saved copy after 3 seconds

// First visit: save every file.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()));
});

// Take over straight away, and delete this app's older caches.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(n => n.startsWith('keyburrow-') && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;

  const fromWeb = fetch(request.url, { cache: 'no-cache' }).then(async response => {
    if (response.ok) {
      const cache = await caches.open(CACHE);
      await cache.put(request.url, response.clone());
    }
    return response;
  });
  event.waitUntil(fromWeb.catch(() => {}));   // finish saving even if we answered from the cache

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request.url, { ignoreSearch: true });
    if (!saved) return fromWeb;
    const tooSlow = new Promise(done => setTimeout(() => done(saved), PATIENCE));
    return Promise.race([fromWeb.then(r => (r.ok ? r : saved)).catch(() => saved), tooSlow]);
  })());
});
