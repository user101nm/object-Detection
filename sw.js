const CACHE_NAME = "tm-pwa-cache-v1";

const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./my_model/model.json",
  "./my_model/metadata.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
