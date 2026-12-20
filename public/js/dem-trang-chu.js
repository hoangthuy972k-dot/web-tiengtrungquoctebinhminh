/* Dem luot bam o trang chu (2026-11-29): co giao muon biet hoc sinh co that su dung khoi "Tiếp tục học"
   va "Hôm nay em ôn gì" khong. Gui ve POST /api/farm/mo { k: 'tc-...' } (bo dem chung hoc-choi-tinhnang.js,
   xem o /admin -> "🎯 Học vs Chơi" -> "🧩 Tính năng … được dùng", nhom "🏠 Trang chủ").
   Chi dem khi da dang nhap; khong gui noi dung gi ngoai ten nut. */
(function () {
  'use strict';
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function dem(k) {
    var a = auth();
    if (!a) return;
    try {
      fetch('/api/farm/mo', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ k: k }) }).catch(function () {});
    } catch (e) { /* bo qua */ }
  }
  window.HyvDem = dem;

  // Mo trang chu: 1 lan / ngay / tai khoan (de so sanh: bao nhieu em vao trang chu thi bao nhieu em bam)
  function demXem() {
    var a = auth();
    if (!a || !a.user) return;
    var hom = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10), khoa = 'hyv_dem_tc_' + (a.user.id || '');
    try { if (localStorage.getItem(khoa) === hom) return; localStorage.setItem(khoa, hom); } catch (e) { return; }
    dem('tc-xem');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demXem); else demXem();

  var LUAT = [
    ['[data-resume="go"]', 'tc-hoctiep'],
    ['[data-resume="levels"]', 'tc-chonbai'],
    ['[data-ohn="go"]', 'tc-on-batdau'],
    ['[data-ohn="moi"]', 'tc-on-moi'],
    ['.assign-go, .khh-go, [data-viec-giao]', 'tc-baitap'],
    ['#navHomNay', 'tc-nav-on'],
    ['#navKhoaHoc', 'tc-nav-kh'],
    ['#levelsSubmenu [data-cap]', 'tc-nav-capdo'],
  ];
  // pha capture: dem truoc khi trang chuyen di
  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    for (var i = 0; i < LUAT.length; i++) { if (e.target.closest(LUAT[i][0])) { dem(LUAT[i][1]); return; } }
  }, true);
})();
