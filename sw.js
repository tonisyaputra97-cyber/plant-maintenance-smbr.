
self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    self.clients.claim()
  );
});

// Menerima Push Notification
self.addEventListener('push', event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {
      title: 'Plant Maintenance',
      body: event.data ? event.data.text() : 'Ada aktivitas baru.'
    };
  }

  const title = data.title || 'Plant Maintenance SITE SMBR';

  const options = {
    body: data.body || 'Ada aktivitas baru.',
    icon: './assets/icon-192.png',
    badge: './assets/icon-192.png',
    data: {
      url: data.url || './'
    },
    vibrate: [200, 100, 200]
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Ketika notifikasi ditekan
self.addEventListener('notificationclick', event => {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || './',
    self.location.origin
  ).href;

  event.waitUntil(
    self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    }).then(clientsList => {
      for (const client of clientsList) {
        if (client.url.startsWith(self.location.origin)) {
          return client.navigate(targetUrl).then(() => client.focus());
        }
      }

      return self.clients.openWindow(targetUrl);
    })
  );
});
