/* Cascarón offline de la app. No sincroniza formularios ni datos de salud. */
var CACHE = "smile-colombia-app-v3";
var ASSETS = [
  "./index.html",
  "./servicios.html",
  "./cotizar.html",
  "./valoracion.html",
  "./plan.html",
  "./viaje.html",
  "./mensajes.html",
  "./documentos.html",
  "./pagos.html",
  "./perfil.html",
  "./manifest.webmanifest",
  "../css/fonts.css",
  "../css/site.css",
  "../css/components.css",
  "../css/app.css",
  "../js/catalog.js",
  "../js/prices.js",
  "../js/site.js",
  "../js/solicitud.js",
  "../js/app.js",
  "../fonts/archivo-latin.woff2",
  "../fonts/archivo-latin-ext.woff2",
  "../fonts/jb-500.woff2",
  "../fonts/jb-700.woff2",
  "../brand/logo-horizontal.svg",
  "../brand/favicon.svg",
  "../brand/icono-app-180.png",
  "../brand/icono-app-192.png",
  "../brand/icono-app-512.png",
  "../brand/icono-maskable-192.png",
  "../brand/icono-maskable-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(ASSETS);
  }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
      return caches.delete(k);
    }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var accept = req.headers.get("accept") || "";
  var isHTML = req.mode === "navigate" || accept.indexOf("text/html") !== -1;
  if (isHTML) {
    event.respondWith(fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || caches.match("./index.html");
      });
    }));
    return;
  }
  event.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      }
      return res;
    });
  }));
});
