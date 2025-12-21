const CACHE_NAME = "portfolio-v6";

const APP_SHELL = [
  "./",
  "./index.html",
  "./css/style.css",
  "./projects.json",
  "./js/app.js",
  "./assest/images/cosmos.png",
  "./assest/images/gmail.png",
  "./assest/images/instagram.png",
  "./assest/images/github.png",
  "./assest/images/linkedin.png",
];

// Install
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(APP_SHELL)));
  self.skipWaiting();
});

// Activate
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch
self.addEventListener("fetch", event => {
  // Navigation requests (SPA)
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Network first for core SPA files
  if (
    event.request.url.endsWith("index.html") ||
    event.request.url.endsWith("app.js")
  ) {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, res.clone());
            return res;
          });
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache first for others
  event.respondWith(
    caches.match(event.request).then(res => {
      return (
        res ||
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
