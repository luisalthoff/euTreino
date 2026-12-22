const CACHE_PREFIX = 'euTreino-';
const CACHE_NAME = 'euTreino-v2.5';
const ASSETS = [
  "./",
  "index.html",
  "css/style.css",
  "js/config.js",
  "js/app.js",
  "js/supabase.js",
  "manifest.json",
  "img/add.png",
  "img/agenda.png",
  "img/ajustes.png",
  "img/avulso.png",
  "img/cal.png",
  "img/clientes.png",
  "img/day.png",
  "img/fechamento.png",
  "img/foto.png",
  "img/i192.png",
  "img/i512.png",
  "img/imgBWAvulsa.png",
  "img/imgBWAjuda.png",
  "img/imgBWOpcionais.jpg",
  "img/imgBWAvaliacoes1.jpg",
  "img/imgBWAvaliacoes2.jpg"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('supabase.co')) return;

  // Bypass Safari's HTTP disk cache when online, fall back to SW cache offline
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'GET_VERSION') {
    self.clients.matchAll({ includeUncontrolled: true }).then((clients) => {
      clients.forEach((client) => {
        client.postMessage({ type: 'APP_VERSION', version: CACHE_NAME });
      });
    });
  }
});

