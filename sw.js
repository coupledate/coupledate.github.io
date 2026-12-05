// Couple♥Date service worker: shows push notifications sent by the GitHub Action in CoupleDate-dados.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil((async () => {
    // If the app is open on screen, the page already refreshes itself and shows a toast.
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (open.some(c => c.visibilityState === 'visible')) return;
    await self.registration.showNotification(d.title || 'Couple♥Date', {
      body: d.body || 'A agenda de vocês foi atualizada 💕',
      icon: 'icon-192.png',
      tag: 'coupledate',
      renotify: true,
      data: { url: './' }
    });
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (open[0]) return open[0].focus();
    return self.clients.openWindow('./');
  })());
});
