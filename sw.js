const CACHE_NAME = 'daily-wish-v7';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/app.js',
  '/wishes.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== 'daily-wish-config').map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

async function checkAndShowBackgroundWish() {
  try {
    const cache = await caches.open('daily-wish-config');
    const res = await cache.match('/dw-notif-config.json');
    if (!res) return;
    const config = await res.json();
    if (!config.reminderEnabled) return;

    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (config.lastNotifiedDate === todayStr) return;

    const [targetH, targetM] = (config.reminderTime || '09:00').split(':').map(Number);
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const targetMins = targetH * 60 + targetM;

    if (nowMins >= targetMins) {
      const isTa = config.currentLang === 'ta';
      const body = isTa
        ? 'இன்றைய நாளுக்கான ஒரு அழகான வாழ்த்து உங்களுக்காகக் காத்திருக்கிறது. உள்ளே வந்து படியுங்கள் ✦'
        : 'A quiet wish is waiting for you today. Tap to open and read your note ✦';

      await self.registration.showNotification('Daily Wish', {
        body: body,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        tag: 'daily-wish-morning-teaser',
        renotify: true,
        vibrate: [150, 80, 150],
        data: { url: '/' }
      });

      config.lastNotifiedDate = todayStr;
      await cache.put('/dw-notif-config.json', new Response(JSON.stringify(config)));
    }
  } catch (e) {}
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.waitUntil(checkAndShowBackgroundWish());
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'daily-wish-check') {
    event.waitUntil(checkAndShowBackgroundWish());
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'daily-wish-check') {
    event.waitUntil(checkAndShowBackgroundWish());
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});