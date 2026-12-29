const CACHE_NAME = "temple-poster-user-v12";
const ASSETS = [
  "./",
  "./index.html",
  "./user.html",
  "./user.js",
  "./admin.html",
  "./app.js",
  "./styles.css",
  "./manifest.json",
  "./manifest-admin.json",
  "./assets/Logo_temple_trans.png",
  "./assets/Temple_sideview.jpg",
  "./assets/templates/tmpnotice_img.jpg",
  "./assets/qr_wp.png",
  "./assets/qr_fb.png",
  "./assets/qr_insta.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(ASSETS.map((url) => cache.add(url).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Instant open from cache + background sync from GitHub (stale-while-revalidate)
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkUpdate = fetch(event.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkUpdate;
    })
  );
});
