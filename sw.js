const CACHE_NAME = "aai-dinner-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./dishes.js",
  "./ai-engine.js",
  "./app.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
