/* Nong trai mua Tet: nghe bai 春风十里报新年 (video chinh thuc kenh "Release - Topic" tren YouTube).
   - Khong luu file nhac nao tren web: chi nhung trinh phat YouTube, va chi tao khung khi hoc sinh bam
     (truoc do khong tai gi tu YouTube).
   - Chi trong mua Tet (body.nt-tet): bam chip 🎵 tren thanh tren -> bang nho 2 lua chon
     (bat/tat nhac nen nhe cua may · nghe bai hat). Ngoai mua Tet chip 🎵 van bat/tat nhu cu.
   - Luc video mo: nhac nen may tam tat; dong khung thi nhac nen chay lai (neu em dang de bat).
   CSP: server.js cho phep frame-src https://www.youtube.com rieng trang /nong-trai.            */
(function () {
  'use strict';
  var VID = 'dApl7gn2tzQ';
  var BAI = { zh: '春风十里报新年', py: 'Chūnfēng shí lǐ bào xīnnián', vn: 'Gió xuân mười dặm báo năm mới' };
  var menu = null, khung = null;

  function chip() { return document.querySelector('.nt-chip-nhac'); }
  function veChip() {
    var c = chip(); if (!c || !window.NhacNen) return;
    var bat = NhacNen.batDuoc ? NhacNen.batDuoc() : true;
    c.textContent = khung ? '🎶' : (bat ? '🎵' : '🔇');
    c.setAttribute('aria-label', 'Nhạc nền và bài hát Tết');
    c.title = c.getAttribute('aria-label');
  }
  function dongMenu() { if (menu) { menu.remove(); menu = null; } }

  function moMenu(c) {
    dongMenu();
    var bat = NhacNen.batDuoc ? NhacNen.batDuoc() : true;
    menu = document.createElement('div');
    menu.className = 'tn-menu';
    menu.setAttribute('role', 'menu');
    menu.innerHTML =
      '<button type="button" role="menuitem" data-tn="bai"><span class="tn-ic">🧧</span><span><b lang="zh">' + BAI.zh + '</b>' +
        '<small>' + (khung ? 'Đang mở · bấm để xem khung phát' : 'Nghe bài hát Tết · ' + BAI.vn) + '</small></span></button>' +
      '<button type="button" role="menuitem" data-tn="nen"><span class="tn-ic">' + (bat ? '🔇' : '🎵') + '</span><span><b>' +
        (bat ? 'Tắt nhạc nền nhẹ' : 'Bật nhạc nền nhẹ') + '</b><small>Giai điệu 新年好 của máy</small></span></button>';
    document.body.appendChild(menu);
    var r = c.getBoundingClientRect();
    menu.style.top = Math.round(r.bottom + 8) + 'px';
    menu.style.right = Math.max(8, Math.round(window.innerWidth - r.right)) + 'px';
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tn]'); if (!b) return;
      var k = b.getAttribute('data-tn');
      dongMenu();
      if (k === 'nen') { NhacNen.datBat(!(NhacNen.batDuoc ? NhacNen.batDuoc() : true)); if (khung) NhacNen.tat(); veChip(); }
      else moKhung();
    });
    var nut = menu.querySelector('button'); if (nut) nut.focus();
  }

  function moKhung() {
    if (khung) { khung.classList.remove('tn-thu'); return; }
    if (window.NhacNen) NhacNen.tat();
    khung = document.createElement('section');
    khung.className = 'tn-khung';
    khung.setAttribute('aria-label', 'Bài hát Tết ' + BAI.zh);
    khung.innerHTML =
      '<div class="tn-dau"><span class="tn-dia" aria-hidden="true"><i></i></span>' +
      '<div class="tn-ten"><b lang="zh">' + BAI.zh + '</b><small>' + BAI.py + ' · ' + BAI.vn + '</small></div>' +
      '<span class="tn-song" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<button type="button" class="tn-nut" data-tn-thu aria-label="Thu nhỏ">–</button>' +
      '<button type="button" class="tn-nut" data-tn-dong aria-label="Đóng bài hát">✕</button></div>' +
      '<div class="tn-video"><iframe src="https://www.youtube.com/embed/' + VID + '?autoplay=1&playsinline=1&rel=0" title="' + BAI.zh + '"' +
        ' allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      '<p class="tn-chu">Video từ kênh chính thức trên YouTube · nhạc nền của máy tạm tắt. ' +
        '<a href="https://www.youtube.com/watch?v=' + VID + '" target="_blank" rel="noopener">Không phát được? Mở trên YouTube ↗</a></p>';
    document.body.appendChild(khung);
    khung.addEventListener('click', function (e) {
      if (e.target.closest('[data-tn-dong]')) dongKhung();
      else if (e.target.closest('[data-tn-thu]')) {
        var nho = khung.classList.toggle('tn-thu'), b = khung.querySelector('[data-tn-thu]');
        b.textContent = nho ? '▴' : '–'; b.setAttribute('aria-label', nho ? 'Mở rộng khung phát' : 'Thu nhỏ');
      }
    });
    document.body.classList.add('tn-dang-nghe');
    datCho();
    veChip();
  }
  // dat khung ngay tren thanh menu duoi cung (#ntDuoi) de khong che nut Cua hang / Kho...
  // (2026-12-26) ca thanh duoi khi sang tham ban, va nut cong cu noi (.nt-zoom, dien thoai: goc trai ngay tren thanh duoi) -> khung nam tren het
  function datCho() {
    if (!khung) return;
    var kr = khung.getBoundingClientRect(), tren = window.innerHeight;
    ['#ntDuoi', '.nt-tham-dock', '.nt-zoom'].forEach(function (sel) {
      var d = document.querySelector(sel);
      if (!d || getComputedStyle(d).display === 'none') return;
      var r = d.getBoundingClientRect();
      if (!r.height || r.top >= window.innerHeight || r.right <= kr.left || r.left >= kr.right) return; // khong cung cot voi khung
      tren = Math.min(tren, r.top);
    });
    if (tren < window.innerHeight) khung.style.setProperty('--tn-day', Math.round(window.innerHeight - tren + 10) + 'px');
    else khung.style.removeProperty('--tn-day');
  }
  window.addEventListener('resize', datCho);
  function dongKhung() {
    if (!khung) return;
    khung.remove(); khung = null;
    document.body.classList.remove('tn-dang-nghe');
    if (window.NhacNen && document.body.classList.contains('nt-tet')) NhacNen.bat({ kieu: 'tet', nut: false });
    veChip();
  }

  // Chip 🎵 cua nong-trai.js: trong mua Tet chan hanh vi bat/tat cu, mo bang lua chon thay vao
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.nt-chip-nhac');
    if (!c) { if (menu && !e.target.closest('.tn-menu')) dongMenu(); return; }
    if (!document.body.classList.contains('nt-tet') || !window.NhacNen) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (menu) dongMenu(); else moMenu(c);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu) { dongMenu(); var c = chip(); if (c) c.focus(); }
  });
  // het mua Tet (dong ho thu / qua ngay) thi dong khung
  new MutationObserver(function () {
    if (!document.body.classList.contains('nt-tet')) { dongMenu(); dongKhung(); }
    else if (khung) requestAnimationFrame(datCho); // sang tham / ve nha: thanh duoi doi -> dat lai cho khung
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();
