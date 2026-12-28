// Guarda la página de prueba para usarla sin conexión. ARCHIVOS y VERSION se rellenan al compilar.
const VERSION = 'prueba-b74c6802a41d'
const ARCHIVOS = ["LICENCIAS.txt","app.webmanifest","assets/index-DQm9q0cp.js","assets/worker-bundle-Dx5mKZOL.js","assets/worker-gLvtdQkT.js","icono-180.png","icono-192.png","icono-512.png","./","libarchive/libarchive.wasm","libarchive/worker-bundle.js"]
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('prueba-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const buscado = e.request.mode === 'navigate' ? './' : e.request
  e.respondWith(caches.open(VERSION).then(c => c.match(buscado, { ignoreSearch: true })).then(r => r ?? fetch(e.request)))
})
