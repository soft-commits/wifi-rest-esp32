const CACHE_NAME = 'tesis-iot-v2'; // Cambiamos versión para forzar actualización
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json'
  // NO agregues aquí rutas del ESP32 ni IPs locales
];

// Instalación: Guarda solo los archivos de la interfaz
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

// Fetch: Intercepta peticiones
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // TRUCO: Si la petición es a una IP local o localhost, IGNORA LA CACHÉ
  // Déjala pasar directamente por la red (WiFi local)
  if (url.hostname === 'localhost' || url.hostname.startsWith('192.168') || url.hostname.startsWith('10.')) {
    return fetch(e.request);
  }

  // Para el resto (tu HTML/JS de GitHub), usa la caché primero
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
