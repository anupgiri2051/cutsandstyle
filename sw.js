// The Cuts & Style – shows phone notifications for the staff app.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.indexOf('/app') >= 0 && 'focus' in c) return c.focus(); }
    return self.clients.openWindow('/app/');
  }));
});
