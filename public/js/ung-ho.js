/* Hop "Ung ho Hi Han" (2026-12-26): QR BIDV cua co, chep so tai khoan / noi dung chuyen khoan.
   Mo tu o nho cuoi thanh ben, link cuoi trang va dia chi #ung-ho. Anh QR chi tai khi mo hop. */
(function () {
  'use strict';
  var hop = document.getElementById('ungHoModal');
  if (!hop) return;
  var nutDong = document.getElementById('ungHoClose');
  var bao = document.getElementById('ungHoBao');
  var truoc = null;

  function mo(e) {
    if (e) e.preventDefault();
    truoc = document.activeElement;
    var anh = document.getElementById('ungHoQr');
    if (anh && !anh.getAttribute('src')) anh.setAttribute('src', anh.getAttribute('data-src'));
    // menu tren dien thoai dang mo thi dong lai cho khoi che hop
    var ben = document.getElementById('appSidebar'), man = document.getElementById('appScrim'), nutMenu = document.getElementById('sidebarToggle');
    if (ben && ben.classList.contains('is-open')) { ben.classList.remove('is-open'); if (man) man.classList.remove('is-visible'); if (nutMenu) nutMenu.setAttribute('aria-expanded', 'false'); }
    hop.classList.add('is-open');
    setTimeout(function () { nutDong.focus(); }, 30);
  }
  function dong() {
    hop.classList.remove('is-open');
    if (bao) bao.textContent = '';
    if (location.hash === '#ung-ho') history.replaceState(null, '', location.pathname + location.search);
    if (truoc && truoc.focus) truoc.focus();
  }

  document.addEventListener('click', function (e) {
    var n = e.target.closest && e.target.closest('[data-ung-ho]');
    if (n) mo(e);
  });
  nutDong.addEventListener('click', dong);
  hop.addEventListener('click', function (e) { if (e.target === hop) dong(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && hop.classList.contains('is-open')) dong();
  });

  function chep(chu, nut) {
    function xong() {
      var cu = nut.textContent;
      nut.textContent = 'Đã chép ✓';
      nut.classList.add('is-xong');
      if (bao) bao.textContent = 'Đã chép: ' + chu;
      setTimeout(function () { nut.textContent = cu; nut.classList.remove('is-xong'); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(chu).then(xong, function () { chepCu(chu); xong(); });
    } else { chepCu(chu); xong(); }
  }
  function chepCu(chu) {
    var t = document.createElement('textarea');
    t.value = chu;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    try { document.execCommand('copy'); } catch (e) { /* bo qua */ }
    t.remove();
  }
  hop.addEventListener('click', function (e) {
    var n = e.target.closest('[data-chep]');
    if (n) chep(n.getAttribute('data-chep'), n);
  });

  if (location.hash === '#ung-ho') mo();
})();
