/* Cai Hi Han nhu 1 ung dung (PWA): dang ky service worker + nut "Cài app lên điện thoại" o thanh ben trang chu.
   - Android / Chrome / Edge: bat su kien beforeinstallprompt -> bam nut la hien hop "Cài đặt" cua trinh duyet.
   - iPhone (Safari): khong co hop tu dong -> hien huong dan Chia sẻ ⬆ -> "Thêm vào MH chính".
   - Mo trong Zalo / Facebook: nhac mo bang Safari / Chrome truoc (trinh duyet trong app khong cai duoc).
   Da mo bang app (standalone) thi khong hien nut. */
(function () {
  'use strict';
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () { /* bo qua */ }); });
  }
  var ua = navigator.userAgent || '';
  var laApp = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (laApp) { document.documentElement.classList.add('la-app'); return; }
  var iOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var trongApp = /Zalo|FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\//i.test(ua);
  var hoiCai = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); hoiCai = e; });
  window.addEventListener('appinstalled', function () { hoiCai = null; var n = document.getElementById('navCaiApp'); if (n) n.hidden = true; });

  function dong() { var m = document.getElementById('caiAppHop'); if (m) m.remove(); }
  function hop(html) {
    dong();
    var m = document.createElement('div');
    m.id = 'caiAppHop';
    m.className = 'cai-app-nen';
    m.innerHTML = '<div class="cai-app-hop" role="dialog" aria-modal="true" aria-labelledby="caiAppTit">' +
      '<img src="/images/app/icon-192.png" alt="" width="64" height="64">' +
      '<h2 id="caiAppTit">Cài Hi Hán lên màn hình chính</h2>' + html +
      '<button type="button" class="cai-app-dong">Đã hiểu</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m || e.target.classList.contains('cai-app-dong')) dong(); });
    var b = m.querySelector('.cai-app-dong'); if (b) b.focus();
  }
  function moHuongDan() {
    if (hoiCai) {
      var p = hoiCai; hoiCai = null;
      p.prompt();
      if (p.userChoice) p.userChoice.then(function () { /* xong */ }, function () {});
      return;
    }
    if (trongApp) {
      hop('<p>Em đang mở web trong <b>Zalo / Facebook</b> nên chưa cài được.</p><ol>' +
        '<li>Bấm dấu <b>⋯</b> (góc trên bên phải).</li>' +
        '<li>Chọn <b>' + (iOS ? 'Mở bằng Safari' : 'Mở bằng trình duyệt / Chrome') + '</b>.</li>' +
        '<li>Vào lại mục <b>📲 Cài app</b> này.</li></ol>');
      return;
    }
    if (iOS) {
      hop('<p>Trên iPhone / iPad, mở web bằng <b>Safari</b> rồi:</p><ol>' +
        '<li>Bấm nút <b>Chia sẻ</b> <span class="cai-app-ic" aria-hidden="true">⬆</span> ở thanh dưới (hoặc trên).</li>' +
        '<li>Kéo xuống, chọn <b>Thêm vào MH chính</b> (Add to Home Screen).</li>' +
        '<li>Bấm <b>Thêm</b>. Biểu tượng Hi Hán sẽ hiện trên màn hình chính.</li></ol>');
      return;
    }
    hop('<p>Mở web bằng <b>Chrome</b> rồi:</p><ol>' +
      '<li>Bấm dấu <b>⋮</b> ở góc trên bên phải.</li>' +
      '<li>Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.</li>' +
      '<li>Bấm <b>Cài đặt</b>. Biểu tượng Hi Hán sẽ hiện trên màn hình chính.</li></ol>');
  }
  window.HyvCaiApp = { mo: moHuongDan };

  function ganNut() {
    var tren = document.getElementById('navCaiDatMoc') || document.getElementById('navHomNay');
    if (!tren || document.getElementById('navCaiApp')) return;
    var a = document.createElement('a');
    a.href = '#cai-app';
    a.id = 'navCaiApp';
    a.className = 'app-nav-item';
    a.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/><path d="M12 6v7M9 10l3 3 3-3"/></svg> Cài app lên điện thoại';
    a.addEventListener('click', function (e) { e.preventDefault(); moHuongDan(); });
    tren.parentNode.insertBefore(a, tren.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ganNut); else ganNut();
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dong(); });
})();
