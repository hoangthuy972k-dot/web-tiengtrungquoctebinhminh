/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — tai som trang thai (2026-11-29, dien thoai yeu): goi /api/farm?cat=1 ngay khi trang bat dau tai
   (<script async> trong <head>), song song voi ~25 file JS/CSS, thay vi doi chay het JS moi goi.
   nong-trai.js goi() lay lai ket qua nay cho lan goi dau tien cung URL (1 lan duy nhat); file nay chua kip chay
   hoac loi -> goi() tu goi nhu cu. Chi gui dung header nhu goi(); khong dang nhap thi khong lam gi.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  try {
    if (window.NT_SOM || window.NT_SOM_MUON) return; // nong-trai.js da goi truoc (file nay tai cham) -> khong goi trung
    var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null');
    if (!a || !a.token) return;
    var url = '/api/farm?cat=1';
    var som = { url: url, t: 0 };
    som.p = fetch(url, { headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token } })
      .then(function (r) { som.t = Date.now(); return r; });
    som.p.catch(function () { /* goi() tu xu ly / goi lai */ });
    window.NT_SOM = som;
  } catch (e) { /* bo qua: goi() goi nhu cu */ }
})();
