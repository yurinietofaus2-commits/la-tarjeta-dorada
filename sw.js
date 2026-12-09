// Guarda el juego en el móvil para que funcione aunque falle la cobertura en el pueblo.
const CACHE = "tarjeta-dorada-v6";
const ARCHIVOS = ["./", "index.html", "css/estilo.css", "js/estaciones.js", "js/juego.js", "manifest.webmanifest",
  "img/portada.jpg", "img/palomas.jpg", "img/regadera.jpg", "img/pescador.jpg", "img/gato.jpg",
  "img/bicis.jpg", "img/carretilla.jpg", "img/columpio.jpg", "img/final.jpg", "img/vagon.jpg", "img/billete.webp", "audio/ambiente.mp3", "audio/final.mp3"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Red primero (para que veas tus cambios), caché si no hay conexión.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const copia = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia)).catch(() => {});
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
