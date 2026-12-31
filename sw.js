self.addEventListener("fetch", e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
self.addEventListener("install", e => {
  e.waitUntil(caches.open("calc-v1").then(c => c.addAll(["/", "/manifest.json"])));
});
