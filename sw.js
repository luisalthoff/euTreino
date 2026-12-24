
const CACHE_PREFIX = 'euTreino-';
const APP_VERSION = 'v2.79'; 
const CACHE_NAME = `${CACHE_PREFIX}${APP_VERSION}`;

const ASSETS = [
  "./",
  "index.html",
  "css/style.css",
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
  "img/imgBWAvulsa.jpg",
  "img/imgBWAvaliacoes.jpg",
  "img/share.png"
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
  if (e.request.url.endsWith('sw.js')) return;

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
        client.postMessage({ type: 'APP_VERSION', version: APP_VERSION });
      });
    });
  }
});

