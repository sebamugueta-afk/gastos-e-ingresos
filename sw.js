// Guarda la app en el teléfono para que abra rápido y sin internet.
// Siempre intenta bajar la última versión primero, así los cambios llegan solos.
const CACHE = 'gastos-v10';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const propio = url.origin === location.origin;
  const libreria = url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
  const fuente = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (propio) {
    // Primero la red (versión nueva); si no hay internet, lo guardado.
    // Con un parámetro único se saltea cualquier copia vieja (del celular o de GitHub).
    const fresca = new URL(req.url); fresca.searchParams.set('_', Date.now());
    e.respondWith(fetch(fresca, {cache: 'no-store'}).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
      return r;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
  } else if (libreria || fuente) {
    // Librerías y fuentes: lo guardado primero.
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => {
      const c = n.clone(); caches.open(CACHE).then(x => x.put(req, c)); return n;
    })));
  }
});
