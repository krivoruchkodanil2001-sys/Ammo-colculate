```javascript
const CACHE_NAME = "ammo-colculator-v1.5";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

// Установка сервис-воркера и кэширование файлов
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Очистка старого кэша при обновлении версии
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Работа в оффлайн-режиме (сначала кэш, потом сеть)
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
```