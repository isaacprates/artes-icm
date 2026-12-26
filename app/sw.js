const CACHE_NAME = 'artes-icm-pwa-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './tailwindcss.min.js',
  './biblia-arc.deflate',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  '../convite-icm/assets/fontes/Montserrat-VF.woff2',
  '../convite-icm/assets/fontes/Montserrat-Italic-VF.woff2',
  '../convite-icm/assets/fontes/LeagueGothic-Regular.woff2',
  '../convite-icm/assets/fontes/Lora-VF.woff2',
  '../convite-icm/assets/fontes/Lora-Italic-VF.woff2',
  '../convite-icm/assets/Logos/im-branco.png',
  '../convite-icm/assets/Logos/im-vermelho.png',
  '../convite-icm/assets/Grafismos/bancos-branco.png',
  '../convite-icm/assets/Grafismos/bancos-cinza.png',
  '../convite-icm/assets/Grafismos/pulpito-branco.png',
  '../convite-icm/assets/Grafismos/pulpito-cinza.png',
  '../convite-icm/assets/Grafismos/janela-branco.png',
  '../convite-icm/assets/Grafismos/janela-cinza.png',
  '../convite-icm/assets/Elementos/banco-madeira.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
