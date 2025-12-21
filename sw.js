const CACHE_NAME = "portfolio-cache-v3";

const APP_SHELL = [
  "/",
  "/index.html",
  "/css/style.css",
  "/projects.json",
  "/assest/images/cosmos.png",
  "/assest/images/gmail.png",
  "/assest/images/instagram.png",
  "/assest/images/github.png",
  "/assest/images/linkedin.png",
];

// Install
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

// Activate
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  if (
    url.pathname.endsWith("index.html") ||
    url.pathname.endsWith("app.js") ||
    url.hash.startsWith("#")
  ) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match("/index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      return (
        cached ||
        fetch(event.request).then(response => {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, response.clone());
            return response;
          });
        })
      );
    })
  );
});
