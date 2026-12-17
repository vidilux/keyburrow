/* sw.js — the service worker. The browser runs it in the background, between
   the app and the internet. It saves every file, so the app opens instantly
   and works offline.

   IMPORTANT: after changing any file, raise the number in CACHE. That is how
   iPads notice there's a new version. If you add a file, add it to FILES too. */

const CACHE = 'keyburrow-5';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'js/audio.js', 'js/store.js', 'js/keyboard.js', 'js/mascot.js', 'js/score.js', 'js/curriculum.js', 'js/builders.js',
  'js/units-3-to-10.js', 'js/units-11-to-17.js', 'js/sheet-1-to-6.js', 'js/sheet-7-to-12.js', 'js/units.js', 'js/lesson.js', 'js/celebrate.js', 'js/path.js', 'js/app.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

// A new version: download all of it before anything changes. If one file
// fails, none are used, so old and new files never get mixed up.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

// app.js sends this when it's a good moment to switch to the new version.
self.addEventListener('message', event => {
  if (event.data === 'switch') self.skipWaiting();
});

// Take over, and delete this app's older copies.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(n => n.startsWith('keyburrow-') && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim()));
});

// Answer from the saved copy. Anything not saved comes from the internet.
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE)
    .then(cache => cache.match(request.url, { ignoreSearch: true }))
    .then(saved => saved || fetch(request)));
});
