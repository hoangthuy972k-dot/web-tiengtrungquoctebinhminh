/* Service worker toi thieu cho app Hi Han (them vao man hinh chinh).
   - KHONG cache JS/CSS/API: web van luon lay ban moi tu may chu (da co ?v= + no-cache rieng).
   - Chi bat yeu cau MO TRANG (navigate): mat mang thi hien trang /offline.html thay vi loi trinh duyet. */
var BAN = 'hihan-offline-1';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(BAN).then(function (c) { return c.addAll(['/offline.html', '/images/app/icon-192.png']); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== BAN; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.mode !== 'navigate') return; // moi yeu cau khac di thang ra mang nhu binh thuong
  e.respondWith(fetch(r).catch(function () { return caches.match('/offline.html'); }));
});
