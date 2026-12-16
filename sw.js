/* Fichaje Manterola: funciona sin conexión. La app se sirve desde la caché y se actualiza en segundo plano.
   Al publicar cambios, sube el número de CACHE para que los móviles descarguen la versión nueva. */
var CACHE = "fichaje-manterola-v1";
var SHELL = ["./", "index.html", "manifest.webmanifest",
  "vendor/jspdf-2.5.1.umd.min.js", "vendor/jspdf-autotable-3.8.2.min.js",
  "fonts/libre-franklin-latin-400-normal.woff2", "fonts/libre-franklin-latin-600-normal.woff2",
  "fonts/libre-franklin-latin-800-normal.woff2", "fonts/jetbrains-mono-latin-500-normal.woff2",
  "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) { if (res && res.ok) c.put(req, res.clone()); return res; })
        .catch(function () { return hit || (req.mode === "navigate" ? c.match("index.html") : undefined); });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  }));
});
