
self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// Menerima Push Notification dari server
self.addEventListener('push', event => {
  event.waitUntil((async () => {
    let data = {};

    try {
      data = event.data ? event.data.json() : {};
    } catch (error) {
      data = {
        title: 'Plant Maintenance SITE SMBR',
        body: event.data ? event.data.text() : 'Ada aktivitas baru.'
      };
    }

    const title = data.title || 'Plant Maintenance SITE SMBR';

    const options = {
      body: data.body || 'Ada aktivitas baru.',
      icon: './assets/icon-192.png',
      badge: './assets/icon-192.png',
      tag: data.tag || 'pm-notification',
      data: {
        url: data.url || './'
      },
      vibrate: [200, 100, 200],
      renotify: true
    };

    await self.registration.showNotification(title, options);
  })());
});

// Ketika notifikasi ditekan
self.addEventListener('notificationclick', event => {
  event.notification.close();

  event.waitUntil((async () => {
    const targetUrl = new URL(
      event.notification.data?.url || './',
      self.location.origin
    ).href;

    const clientsList = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    });

    for (const client of clientsList) {
      if (client.url.startsWith(self.location.origin)) {
        await client.navigate(targetUrl);
        return client.focus();
      }
    }

    return self.clients.openWindow(targetUrl);
  })());
});
