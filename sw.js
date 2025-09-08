const CACHE_NAME = 'calculadora-cache-v1';
const urlsToCache = [
  '/calculadora-pwa/',
  '/calculadora-pwa/index.html',
  '/calculadora-pwa/style.css',
  '/calculadora-pwa/script.js',
  '/calculadora-pwa/manifest.json',
  '/calculadora-pwa/icon-192x192.png',
  '/calculadora-pwa/icon-512x512.png'
];

// Abre o cache e armazena os arquivos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aberto');
        return cache.addAll(urlsToCache);
      })
  );
});

// Intercepta as requisições e serve os arquivos do cache se disponíveis
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Se a resposta estiver no cache, retorna ela
        if (response) {
          return response;
        }
        // Se não, faz a requisição a rede
        return fetch(event.request);
      }
    )
  );
});

// Limpa caches antigos
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});