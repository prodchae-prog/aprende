// Permite abrir la app sin internet. Cambia VERSION al publicar cambios.
const VERSION = 'aprende-v27';
const FILES = [
  './', './index.html', './css/app.css', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png', './favicon-32.png',
  './js/app.js', './js/store.js', './js/cafe.js', './js/cafescene.js', './js/cafe3d.js', './js/ambient.js', './js/config.js', './js/sync.js', './js/check.js', './js/anims.js', './js/wheel.js', './js/panels.js', './js/brain.js',
  './js/drawer.js', './js/recall.js', './js/recplay.js', './js/content/recall.js', './js/analyze.js', './js/annot.js', './js/content/terms.js', './js/content/ade.js', './js/content/neuro.js', './js/content/extra.js', './js/content/eco.js', './js/content/legal.js', './js/content/neuro2.js', './js/content/neuro3.js', './js/scan.js', './js/content/voz.js', './js/voz.js', './js/vozui.js', './js/repaso.js', './js/content/onepiece.js', './js/content/ade4.js', './js/content/ade5.js', './js/content/neurosims.js', './js/content/adesims.js',
  './img/cartas/c01.webp', './img/cartas/c02.webp', './img/cartas/c03.webp', './img/cartas/c04.webp', './img/cartas/c05.webp', './img/cartas/c06.webp', './img/cartas/c07.webp', './img/cartas/c08.webp', './img/cartas/c09.webp', './img/cartas/c10.webp', './img/cartas/c11.webp', './img/cartas/c12.webp', './img/cartas/c13.webp', './img/cartas/c14.webp', './img/cartas/c15.webp', './img/cartas/c16.webp', './img/cartas/c17.webp', './img/cartas/c18.webp', './img/cartas/c19.webp', './img/cartas/c20.webp', './img/cartas/c21.webp', './img/cartas/c22.webp', './img/cartas/c23.webp', './img/cartas/c24.webp', './img/cartas/c25.webp', './img/cartas/c26.webp', './img/cartas/c27.webp', './img/cartas/c28.webp', './img/cartas/c29.webp', './img/cartas/c30.webp', './img/cartas/c31.webp', './img/cartas/c32.webp', './img/cartas/c33.webp', './img/cartas/c34.webp', './img/cartas/c35.webp', './img/cartas/c36.webp', './img/cartas/c37.webp', './img/cartas/c38.webp', './img/cartas/c39.webp', './img/cartas/c40.webp', './img/cartas/c41.webp', './img/cartas/c42.webp', './img/cartas/c43.webp', './img/cartas/c44.webp', './img/cartas/c45.webp', './img/cartas/c46.webp', './img/cartas/c47.webp', './img/cartas/c48.webp', './img/cartas/c49.webp', './img/cartas/c50.webp', './img/cartas/c51.webp', './img/cartas/c52.webp', './img/cartas/c53.webp', './img/cartas/c54.webp', './img/cartas/c55.webp', './img/cartas/c56.webp', './img/cartas/c57.webp', './img/cartas/c58.webp', './img/cartas/c59.webp', './img/cartas/c60.webp', './img/cartas/c61.webp', './img/cartas/c62.webp', './img/cartas/c63.webp', './img/cartas/c64.webp', './img/cartas/c65.webp', './img/cartas/c66.webp', './img/cartas/c67.webp', './img/cartas/c68.webp', './img/cartas/c69.webp', './img/cartas/c70.webp', './img/cartas/c71.webp', './img/cartas/c72.webp', './img/cartas/c73.webp', './img/cartas/c74.webp', './img/cartas/c75.webp', './img/cartas/c76.webp', './img/cartas/c77.webp', './img/cartas/c78.webp', './img/cartas/c79.webp', './img/cartas/c80.webp', './img/cartas/c81.webp', './img/cartas/c82.webp', './img/cartas/c83.webp', './img/cartas/c84.webp', './img/cartas/c85.webp', './img/cartas/c86.webp', './img/cartas/c87.webp', './img/cartas/c88.webp', './img/cartas/c89.webp', './img/cartas/c90.webp', './img/cartas/c91.webp', './img/cartas/c92.webp', './img/cartas/c93.webp', './img/cartas/c94.webp', './img/cartas/c95.webp', './img/cartas/c96.webp', './img/cartas/c97.webp', './img/cartas/c98.webp', './img/cartas/c99.webp', './img/cartas/c100.webp', './img/cartas/c101.webp', './img/cartas/c102.webp', './img/cartas/c103.webp', './img/cartas/c104.webp', './img/cartas/c105.webp', './img/cartas/c106.webp', './img/cartas/c107.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Nunca guardar en caché las llamadas a Google (Drive y acceso) ni a la API de Anthropic
  if (url.hostname === 'www.googleapis.com' || url.hostname === 'accounts.google.com' || url.hostname === 'oauth2.googleapis.com' || url.hostname === 'api.anthropic.com') return;
  // Archivos propios: primero la red (para tener lo último), si no hay red, la caché
  if (url.origin === location.origin) {
    e.respondWith(fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(VERSION).then((c) => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
    return;
  }
  // Fuentes: caché primero
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(VERSION).then((c) => c.put(e.request, copy));
      return r;
    })));
  }
});
