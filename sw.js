const CACHE_NAME = "temple-poster-user-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./user.html",
  "./user.js",
  "./styles.css",
  "./manifest.json",
  "./assets/Logo_temple_trans.png",
  "./assets/Temple_sideview.jpg",
  "./assets/templates/tmpnotice_img.jpg",
  "./assets/qr_wp.png",
  "./assets/qr_fb.png",
  "./assets/qr_insta.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first so GitHub updates sync automatically when online, falling back to cache offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
