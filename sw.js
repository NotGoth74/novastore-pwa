/* NovaStore PWA: rutas relativas al alcance; compatible con localhost y GitHub Pages */
const CACHE_NAME = 'novastore-pwa-v1';
const STATIC_FILES = [
  "index.html",
  "catalogo.html",
  "producto.html",
  "carrito.html",
  "contacto.html",
  "404.html",
  "data/productos.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "css/base.css",
  "css/components.css",
  "css/pages.css",
  "css/variables.css",
  "js/carrito.js",
  "js/catalogo.js",
  "js/contacto.js",
  "js/datos.js",
  "js/inicio.js",
  "js/main.js",
  "js/producto.js",
  "img/p1.svg",
  "img/p2.svg",
  "img/p3.svg",
  "img/p4.svg",
  "img/p5.svg",
  "img/p6.svg",
  "img/p7.svg",
  "img/p8.svg"
];
const base = new URL('./', self.location.href);
const offlinePage = new URL('index.html', base).href;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) =>
    cache.addAll(STATIC_FILES.map((path) => new URL(path, base).href))
  ));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith('novastore-pwa-') && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(base.pathname)) return;
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try { return await fetch(req); }
      catch { return (await caches.match(req)) || (await caches.match(offlinePage)) || Response.error(); }
    })());
  } else {
    event.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      try { return await fetch(req); }
      catch { return Response.error(); }
    })());
  }
});
