/* /lop.html -> /lop (Che do lop hoc). CDN phuc vu thang duong dan co duoi .html nen trang khong duoc dong dau ?v=
   va trinh duyet giu mai ban CSS/JS cu. Chuyen sang /lop de luon qua may chu.
   Truoc day la the <script> viet thang trong <head> cua lop.html — bi Content-Security-Policy (script-src 'self',
   server.js / helmet) chan va bao loi o console moi lan mo trang; nay la file rieng nen chay duoc. */
(function () {
  'use strict';
  try {
    if (location.pathname.slice(-9) === '/lop.html') location.replace('/lop' + location.search + location.hash);
  } catch (e) { /* bo qua */ }
})();
