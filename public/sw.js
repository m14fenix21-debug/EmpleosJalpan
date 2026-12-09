// Service worker de Empleos Jalpan.
// - Páginas: red primero; si no hay conexión, la última copia guardada o /offline.
// - Archivos estáticos de Next (/_next/static), iconos y fuentes: caché primero (son inmutables).
// - Nunca intercepta peticiones a otros dominios (p. ej. Supabase): los datos siempre van a la red.
const VERSION = 'v1';
const PAGINAS = `ej-paginas-${VERSION}`;
const ESTATICOS = `ej-estaticos-${VERSION}`;
const PRECACHE = ['/offline', '/', '/favicon.svg', '/icons/icon-192.png', '/icons/icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(PAGINAS).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ej-') && ![PAGINAS, ESTATICOS].includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const esEstatico = url => url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/') || url.pathname === '/favicon.svg';

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) { const copia = res.clone(); caches.open(PAGINAS).then(c => c.put(req, copia)); }
          return res;
        })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || (await caches.match('/offline')))
    );
    return;
  }

  if (esEstatico(url)) {
    event.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copia = res.clone(); caches.open(ESTATICOS).then(c => c.put(req, copia)); }
        return res;
      }))
    );
  }
});

// Permite que la página pida activar una versión nueva al instante.
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
