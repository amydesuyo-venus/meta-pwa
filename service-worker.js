const CACHE_NAME = "metasphere-cache-v1";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll([
        "./",           // root
        "index.html",   // main file
        "manifest.json",
        "meta.png",
        "page2.png"
        // Note: hindi na kailangan ilista lahat ng mp3,
        // auto-cache sila kapag una silang na-play/fetched.
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request).then(fetchRes => {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, fetchRes.clone());
          return fetchRes;
        });
      });
    })
  );
});
