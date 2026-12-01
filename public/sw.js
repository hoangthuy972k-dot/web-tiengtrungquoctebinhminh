/* Service worker toi thieu cho app Hi Han (them vao man hinh chinh).
   - KHONG cache JS/CSS/API: web van luon lay ban moi tu may chu (da co ?v= + no-cache rieng).
   - Chi bat yeu cau MO TRANG (navigate): mat mang thi hien trang /offline.html thay vi loi trinh duyet.
   - 🔔 Thong bao day (thong-bao.js): 'push' hien thong bao (tieu de, noi dung, tag gop tin trung),
     bam vao thong bao -> mo / chuyen toi trang data.url (chi duong dan trong web). */
var BAN = 'hihan-offline-1';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(BAN).then(function (c) { return c.addAll(['/offline.html', '/images/app/icon-192.png']); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== BAN; }).map(function (k) { return caches.delete(k); }));
  }).then(function () {
    // Navigation preload: trinh duyet gui yeu cau trang NGAY khi mo, song song voi luc khoi dong
    // service worker (dien thoai Android tam trung mat ~50–300 ms de danh thuc SW)
    if (self.registration.navigationPreload) return self.registration.navigationPreload.enable().catch(function () {});
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.mode !== 'navigate') return; // moi yeu cau khac di thang ra mang nhu binh thuong
  e.respondWith(Promise.resolve(e.preloadResponse).then(function (truoc) {
    return truoc || fetch(r); // khong ho tro / chua bat preload -> tai nhu cu
  }).catch(function () { return caches.match('/offline.html'); }));
});

/* ---------- thong bao day ---------- */
function duongDan(u) { // chi nhan duong dan noi bo ("/khoa-hoc", "/#hom-nay")
  u = typeof u === 'string' ? u : '';
  return /^\/(?!\/)/.test(u) ? u : '/';
}
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  var title = String(d.title || 'Hi Hán 喜汉').slice(0, 120);
  var opt = {
    body: String(d.body || '').slice(0, 300),
    icon: '/images/app/icon-192.png',
    badge: '/images/app/badge-96.png',
    tag: String(d.tag || 'hihan'),
    renotify: !!d.tag,
    lang: 'vi',
    data: { url: duongDan(d.url) }
  };
  e.waitUntil(self.registration.showNotification(title, opt));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var dich = new URL(duongDan(e.notification.data && e.notification.data.url), self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ds) {
    // dang mo dung trang -> chi dua len truoc; dang mo trang khac cua web -> chuyen trang do toi dich
    for (var i = 0; i < ds.length; i++) if (ds[i].url === dich && 'focus' in ds[i]) return ds[i].focus();
    for (var j = 0; j < ds.length; j++) {
      var c = ds[j];
      if (c.url.indexOf(self.location.origin) === 0 && 'focus' in c) {
        return c.focus().then(function (w) { return w && 'navigate' in w ? w.navigate(dich) : w; }).catch(function () { return self.clients.openWindow(dich); });
      }
    }
    return self.clients.openWindow(dich);
  }));
});
