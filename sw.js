const CACHE_NAME = 'tesis-iot-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  // Aquí puedes agregar tu modelo YOLO cuando lo tengas:
  // './assets/modelo.onnx' 
];

// 1. Instalación: Guarda los archivos en la caché
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

// 2. Activación: Borra cachés viejas si actualizas la versión
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) return caches.delete(key);
      }));
    })
  );
});

// 3. Fetch: Intercepta peticiones. Si falla internet, usa la caché
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
