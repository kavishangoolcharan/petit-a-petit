// Offline support: every app file is cached on install, so the app opens with no connection.
// Bump VERSION whenever any file changes so phones pick up the update.
const VERSION = 'pap-v6';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/ui.js',
  './js/store.js',
  './js/srs.js',
  './js/speech.js',
  './js/lexicon.js',
  './js/progress.js',
  './js/lang.js',
  './js/pack.js',
  './js/packs/build.js',
  './js/packs/es.js',
  './js/packs/audio-es.js',
  './js/packs/pt.js',
  './js/packs/audio-pt.js',
  './js/packs/it.js',
  './js/packs/audio-it.js',
  './js/packs/de.js',
  './js/packs/audio-de.js',
  './js/packs/nl.js',
  './js/packs/audio-nl.js',
  './js/packs/no.js',
  './js/packs/no-mid.js',
  './js/packs/no-adv.js',
  './js/packs/no-read.js',
  './js/packs/no-words.js',
  './js/packs/audio-no.js',
  './js/packs/sv.js',
  './js/packs/audio-sv.js',
  './js/packs/da.js',
  './js/packs/audio-da.js',
  './js/packs/ru.js',
  './js/packs/audio-ru.js',
  './js/packs/zh.js',
  './js/packs/audio-zh.js',
  './js/packs/ja.js',
  './js/packs/audio-ja.js',
  './js/packs/ko.js',
  './js/packs/audio-ko.js',
  './js/packs/ar.js',
  './js/packs/audio-ar.js',
  './js/packs/hi.js',
  './js/packs/audio-hi.js',
  './js/native.js',
  './js/build.js',
  './js/data/vocab.js',
  './js/data/verbs.js',
  './js/data/scenes.js',
  './js/data/lessons.js',
  './js/data/course.js',
  './js/data/course-advanced.js',
  './js/data/readings.js',
  './js/data/tcf.js',
  './js/data/audio.js',
  './js/views/today.js',
  './js/views/learn.js',
  './js/views/review.js',
  './js/views/watch.js',
  './js/views/practice.js',
  './js/views/me.js',
  './js/views/read.js',
  './js/views/languages.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' skips the browser's HTTP cache, so an update never stores stale files.
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // YouTube etc. go straight to the network
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const fresh = fetch(e.request, { cache: 'no-cache' }).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit || caches.match('./index.html'));
      return hit || fresh;
    }),
  );
});
