const CACHE_NAME = 'arcade-hub-v1';
const ASSETS = [
    '/',
    '/static/css/style.css',
    '/static/js/snake.js',
    '/static/js/tictactoe.js',
    '/static/js/rps.js',
    '/static/js/memory.js',
    '/static/icons/icon-192.png',
    '/static/icons/icon-512.png',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
