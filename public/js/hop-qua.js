/* Hop qua moi ngay (o #hopQua trong hang "Mới mỗi ngày" cua trang chu) — 2026-12-27.
   · Chua mo: hop dong lac lu + cham do; da mo: "Mai mở tiếp" + dem nguoc toi 0:00 (gio VN).
   · Bam -> khung qua: cham vao hop -> lac, nap bat len, phao giay (giam chuyen dong: hien dan) -> sao + the cau chuc tieng Trung.
   · 7 ngay lien tiep -> hop lon. Khach: giai thich can dang nhap + nut Dang nhap (/#dang-nhap — app.js mo khung dang nhap).
   May chu: hop-qua.js (GET /api/hop-qua, POST /api/hop-qua/mo, GET /api/hop-qua/bo). */
(function () {
  'use strict';
  var o = document.getElementById('hopQua');
  if (!o || !window.fetch) return;

  var giamDong = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function api(method, url) {
    var A = auth();
    return fetch(url, { method: method, headers: A ? { Authorization: 'Bearer ' + A.token, 'Content-Type': 'application/json' } : {}, body: method === 'POST' ? '{}' : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) { var e = new Error(j.error || 'Lỗi ' + r.status); e.status = r.status; throw e; }
          return j;
        });
      });
  }

  var S = null;        // trang thai tu may chu (null = khach / chua tai)
  var hetLuc = 0;      // ms luc sang ngay moi (dem nguoc)
  var henDem = 0;
  var khach = !auth();

  /* ---------------- hinh hop qua (SVG) ---------------- */
  function hinhHop(lon) {
    var than = lon ? '#7c3aed' : '#c8372d', than2 = lon ? '#5b21b6' : '#a82d24', no = lon ? '#f2bf6b' : '#f2bf6b';
    return '<svg class="hq-svg" viewBox="0 0 120 120" aria-hidden="true">' +
      '<ellipse cx="60" cy="108" rx="38" ry="6" fill="rgba(0,0,0,.12)"/>' +
      '<g class="hq-than"><rect x="20" y="52" width="80" height="54" rx="6" fill="' + than + '"/>' +
        '<rect x="20" y="52" width="80" height="10" fill="' + than2 + '" opacity=".55"/>' +
        '<rect x="53" y="52" width="14" height="54" fill="' + no + '"/>' +
        '<circle cx="34" cy="80" r="3" fill="#fff" opacity=".35"/><circle cx="86" cy="92" r="2.5" fill="#fff" opacity=".3"/></g>' +
      '<g class="hq-nap"><rect x="14" y="38" width="92" height="18" rx="5" fill="' + than + '"/>' +
        '<rect x="53" y="38" width="14" height="18" fill="' + no + '"/>' +
        '<path d="M60 38c-6-14-26-18-24-6 1 6 14 7 24 6z" fill="' + no + '"/><path d="M60 38c6-14 26-18 24-6-1 6-14 7-24 6z" fill="' + no + '"/>' +
        '<circle cx="60" cy="37" r="5" fill="#e9a23b"/></g>' +
    '</svg>';
  }

  /* ---------------- o tren trang chu ---------------- */
  function dongHo(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return h + ':' + (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x;
  }
  function veO() {
    o.setAttribute('role', 'button');
    o.setAttribute('tabindex', '0');
    var daMo = S && S.daMo;
    o.classList.toggle('hq-cho', !daMo);
    o.classList.toggle('hq-xong', !!daMo);
    o.classList.toggle('hq-lon', !!(S && S.homNayLon));
    var nho;
    if (khach) nho = 'Đăng nhập để mở';
    else if (!S) nho = 'Mỗi ngày 1 hộp';
    else if (daMo) nho = 'Mai mở tiếp · <span class="hq-dem">' + dongHo(hetLuc - Date.now()) + '</span>';
    else if (S.homNayLon) nho = '🎉 Hộp lớn hôm nay!';
    else nho = 'Chạm để mở hôm nay';
    o.innerHTML = '<span class="hm-ic hq-ic" aria-hidden="true">' + hinhHop(S && S.homNayLon) + (!daMo ? '<i class="hq-cham"></i>' : '') + '</span>' +
      '<b>' + (daMo ? 'Đã mở hộp quà' : 'Hộp quà') + '</b><small>' + nho + '</small>';
    o.setAttribute('aria-label', daMo ? 'Hộp quà hôm nay đã mở — mai mở tiếp. Bấm để xem lại quà.' : khach ? 'Hộp quà mỗi ngày — đăng nhập để mở' : 'Mở hộp quà hôm nay');
    clearInterval(henDem);
    if (daMo) henDem = setInterval(function () {
      var con = hetLuc - Date.now();
      var d = o.querySelector('.hq-dem');
      if (con <= 0) { clearInterval(henDem); tai(); return; }
      if (d) d.textContent = dongHo(con);
    }, 1000);
  }
  function tai() {
    khach = !auth();
    if (khach) { S = null; veO(); return Promise.resolve(); }
    return api('GET', '/api/hop-qua').then(function (d) {
      S = d; hetLuc = Date.now() + (d.giayToiMai || 0) * 1000; veO();
    }).catch(function (e) { if (e.status === 401) khach = true; S = null; veO(); });
  }
  o.addEventListener('click', function () { moKhung(); });
  o.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); moKhung(); } });

  /* ---------------- khung qua ---------------- */
  var K = null, truoc = null, dangMo = false;
  function taoKhung() {
    if (K) return K;
    K = document.createElement('div');
    K.className = 'hq-nen';
    K.hidden = true;
    K.innerHTML = '<div class="hq-khung" role="dialog" aria-modal="true" aria-labelledby="hqTieu" tabindex="-1">' +
      '<button type="button" class="hq-x" data-hq="dong" aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<div class="hq-noi"></div></div>';
    document.body.appendChild(K);
    K.addEventListener('click', function (e) {
      if (e.target === K) { dongKhung(); return; }
      var b = e.target.closest('[data-hq]');
      if (!b) return;
      var v = b.getAttribute('data-hq');
      if (v === 'dong') dongKhung();
      else if (v === 'mo') moHop();
      else if (v === 'dn') { dongKhung(); if (location.hash === '#dang-nhap') location.hash = ''; location.hash = '#dang-nhap'; }
      else if (v === 'bo') xemBo();
      else if (v === 'lai') veQua(S, false);
      else if (v === 'doc') doc(b.getAttribute('data-zh'));
    });
    K.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); dongKhung(); return; }
      if (e.key !== 'Tab') return;
      var ds = Array.prototype.filter.call(K.querySelectorAll('button, a[href]'), function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!ds.length) return;
      if (e.shiftKey && document.activeElement === ds[0]) { e.preventDefault(); ds[ds.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === ds[ds.length - 1]) { e.preventDefault(); ds[0].focus(); }
    });
    return K;
  }
  function noi() { return K.querySelector('.hq-noi'); }
  function moKhung() {
    taoKhung();
    truoc = document.activeElement;
    K.hidden = false;
    document.documentElement.classList.add('hq-mo');
    void K.offsetWidth; K.classList.add('is-hien');
    if (khach) veKhach();
    else if (!S) { noi().innerHTML = '<p class="hq-cho-tai">Đang mở…</p>'; tai().then(function () { if (!K.hidden) (khach ? veKhach() : S && S.daMo ? veQua(S, false) : veDong()); }); }
    else if (S.daMo) veQua(S, false);
    else veDong();
    var f = K.querySelector('[data-hq="mo"]') || K.querySelector('.hq-khung');
    try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); }
  }
  function dongKhung() {
    if (!K || K.hidden || dangMo) return;
    K.classList.remove('is-hien');
    K.hidden = true;
    document.documentElement.classList.remove('hq-mo');
    var ve = truoc && truoc !== document.body && document.contains(truoc) ? truoc : o;
    try { ve.focus({ preventScroll: true }); } catch (e) { ve.focus(); }
  }
  function doc(zh) {
    try {
      if (window.DocZh && window.DocZh.doc) { window.DocZh.doc(zh, { m: 'tu' }); return; }
      if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(zh); u.lang = 'zh-CN'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); }
    } catch (e) { /* bo qua */ }
  }

  function chuoi7(d, daMo) {
    // 7 cham: so ngay da mo trong vong 7 ngay hien tai
    var c = d.chuoi || 0;
    var trong = daMo ? (c % 7 === 0 && c ? 7 : c % 7) : c % 7;
    var html = '';
    for (var i = 1; i <= 7; i++) html += '<i class="' + (i <= trong ? 'co' : '') + (i === 7 ? ' lon' : '') + '">' + (i === 7 ? '🎁' : '') + '</i>';
    var chu = daMo
      ? (d.conLon === 7 ? 'Hôm nay là <b>Hộp lớn</b>! Chuỗi mới bắt đầu từ mai.' : 'Còn <b>' + d.conLon + ' ngày</b> nữa tới Hộp lớn 🎁')
      : (d.homNayLon ? 'Ngày thứ 7 liên tiếp — hôm nay là <b>Hộp lớn</b>!' : 'Mở ' + (d.conLon) + ' ngày nữa (liên tiếp) là tới <b>Hộp lớn</b> 🎁');
    return '<div class="hq-chuoi"><div class="hq-cham7" aria-hidden="true">' + html + '</div><p>' + chu +
      (c ? ' <span class="hq-ngay">🔥 ' + c + ' ngày liên tiếp</span>' : '') + '</p></div>';
  }

  function veKhach() {
    noi().innerHTML =
      '<h2 id="hqTieu" class="hq-tieu">Hộp quà mỗi ngày 🎁</h2>' +
      '<div class="hq-san la-khach">' + hinhHop(false) + '<span class="hq-khoa" aria-hidden="true">🔒</span></div>' +
      '<p class="hq-loi">Đăng nhập để mở hộp quà mỗi ngày và giữ sao nhé! Mỗi ngày một hộp: sao ⭐ và một câu chúc tiếng Trung để em sưu tầm.</p>' +
      '<button type="button" class="hq-nut" data-hq="dn">Đăng nhập</button>';
  }
  function veDong() {
    noi().innerHTML =
      '<h2 id="hqTieu" class="hq-tieu">' + (S.homNayLon ? 'Hộp lớn hôm nay! 🎉' : 'Hộp quà hôm nay') + '</h2>' +
      '<button type="button" class="hq-san hq-cham-mo" data-hq="mo" aria-label="Mở hộp quà">' + hinhHop(S.homNayLon) + '</button>' +
      '<p class="hq-goi">Chạm vào hộp để mở</p>' +
      chuoi7(S, false) +
      '<p class="hq-phu">Đã sưu tầm ' + S.boCo + '/' + S.boTong + ' câu chúc</p>';
  }

  function moHop() {
    if (dangMo) return;
    dangMo = true;
    var san = noi().querySelector('.hq-san');
    if (san) { san.disabled = true; san.classList.add('dang-lac'); }
    var goi = noi().querySelector('.hq-goi');
    if (goi) goi.textContent = 'Đang mở…';
    var batDau = Date.now();
    api('POST', '/api/hop-qua/mo').then(function (d) {
      S = d; hetLuc = Date.now() + (d.giayToiMai || 0) * 1000;
      var cho = giamDong ? 0 : Math.max(0, 750 - (Date.now() - batDau));
      setTimeout(function () {
        if (!giamDong && san) { san.classList.remove('dang-lac'); san.classList.add('bat-nap'); phao(); }
        setTimeout(function () { dangMo = false; veQua(d, true); veO(); if (window.hwStarRefresh) window.hwStarRefresh(); }, giamDong ? 0 : 650);
      }, cho);
    }).catch(function (e) {
      dangMo = false;
      if (san) { san.disabled = false; san.classList.remove('dang-lac'); }
      if (goi) goi.textContent = '⚠️ ' + (e.status === 401 ? 'Em cần đăng nhập lại.' : e.message || 'Chưa mở được, thử lại nhé.');
    });
  }
  function phao() {
    var khung = K.querySelector('.hq-khung');
    var mau = ['#c8372d', '#e9a23b', '#f2bf6b', '#db2777', '#7c3aed', '#1a7d44', '#2f5fdb'];
    var g = document.createElement('div');
    g.className = 'hq-phao';
    g.setAttribute('aria-hidden', 'true');
    var html = '';
    for (var i = 0; i < 46; i++) {
      var goc = Math.random() * Math.PI * 2, xa = 90 + Math.random() * 170;
      html += '<i style="--x:' + Math.round(Math.cos(goc) * xa) + 'px;--y:' + Math.round(Math.sin(goc) * xa - 80) + 'px;--r:' + Math.round(Math.random() * 720 - 360) + 'deg;' +
        'background:' + mau[i % mau.length] + ';animation-delay:' + Math.round(Math.random() * 120) + 'ms;' + (i % 3 ? '' : 'border-radius:50%;') + '"></i>';
    }
    g.innerHTML = html;
    khung.appendChild(g);
    setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 1800);
    try { if (navigator.vibrate) navigator.vibrate(30); } catch (e) { /* bo qua */ }
  }

  function veQua(d, vuaMo) {
    var q = d.qua;
    if (!q) { veDong(); return; }
    var c = q.chuc;
    noi().innerHTML =
      '<h2 id="hqTieu" class="hq-tieu">' + (vuaMo ? (q.lon ? 'Hộp lớn! 🎉' : 'Mở được rồi! 🎉') : 'Quà hôm nay của em') + '</h2>' +
      '<div class="hq-qua' + (vuaMo ? ' is-vao' : '') + '">' +
        '<p class="hq-sao' + (q.hiem ? ' hiem' : '') + '"><span class="hq-sao-so">+' + q.sao + '</span> ⭐' + (q.sao >= 10 ? '<small>Siêu hiếm!</small>' : q.hiem ? '<small>Hiếm!</small>' : '') + '</p>' +
        '<div class="hq-the' + (c.vang ? ' vang' : '') + '">' +
          '<span class="hq-the-nhan">' + (c.vang ? '✨ Thẻ chúc vàng' : 'Câu chúc') + (q.moi ? ' · <b>Thẻ mới!</b>' : ' · lần ' + q.lan) + '</span>' +
          '<p class="hq-the-zh" lang="zh">' + esc(c.zh) + '</p>' +
          '<p class="hq-the-py">' + esc(c.py) + '</p>' +
          '<p class="hq-the-vn">' + esc(c.vn) + '</p>' +
          '<button type="button" class="hq-loa" data-hq="doc" data-zh="' + esc(c.zh) + '" aria-label="Nghe đọc ' + esc(c.zh) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></button>' +
        '</div>' +
      '</div>' +
      chuoi7(d, true) +
      '<p class="hq-phu">Hộp mới sau <b class="hq-dem2">' + dongHo(hetLuc - Date.now()) + '</b> · Đã sưu tầm ' + d.boCo + '/' + d.boTong + ' câu chúc</p>' +
      '<div class="hq-hang-nut"><button type="button" class="hq-nut phu" data-hq="bo">Bộ sưu tập</button><button type="button" class="hq-nut" data-hq="dong">Tuyệt!</button></div>';
    var dem = noi().querySelector('.hq-dem2');
    var t = setInterval(function () {
      if (!dem.isConnected) { clearInterval(t); return; }
      dem.textContent = dongHo(hetLuc - Date.now());
    }, 1000);
    if (vuaMo) {
      var f = noi().querySelector('[data-hq="dong"]');
      try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); }
      if (!giamDong) demSao(noi().querySelector('.hq-sao-so'), q.sao);
    }
  }
  function demSao(el, n) {
    if (!el || n <= 1) return;
    var i = 0, buoc = Math.max(40, Math.round(500 / n));
    el.textContent = '+0';
    var t = setInterval(function () { i++; el.textContent = '+' + i; if (i >= n) clearInterval(t); }, buoc);
  }
  function xemBo() {
    noi().innerHTML = '<h2 id="hqTieu" class="hq-tieu">Bộ sưu tập câu chúc</h2><p class="hq-cho-tai">Đang tải…</p>';
    api('GET', '/api/hop-qua/bo').then(function (d) {
      var co = d.bo.filter(function (x) { return !x.chua; }).length;
      noi().innerHTML = '<h2 id="hqTieu" class="hq-tieu">Bộ sưu tập câu chúc</h2>' +
        '<p class="hq-phu">Em có ' + co + '/' + d.bo.length + ' thẻ · mỗi ngày mở hộp để có thêm</p>' +
        '<ul class="hq-luoi">' + d.bo.filter(function (x) { return !x.chua; }).concat(d.bo.filter(function (x) { return x.chua; })).map(function (x) {
          return x.chua ? '<li class="chua' + (x.vang ? ' vang' : '') + '" aria-label="Thẻ chưa có"><span aria-hidden="true">?</span></li>'
            : '<li class="' + (x.vang ? 'vang' : '') + '"><button type="button" data-hq="doc" data-zh="' + esc(x.zh) + '" title="' + esc(x.py + ' — ' + x.vn) + '">' +
              '<span lang="zh">' + esc(x.zh) + '</span><small>' + esc(x.vn) + '</small></button></li>';
        }).join('') + '</ul>' +
        '<div class="hq-hang-nut"><button type="button" class="hq-nut phu" data-hq="lai">← Quà hôm nay</button><button type="button" class="hq-nut" data-hq="dong">Đóng</button></div>';
      if (!S || !S.daMo) { var l = noi().querySelector('[data-hq="lai"]'); if (l) l.parentNode.removeChild(l); }
    }).catch(function (e) { noi().querySelector('.hq-cho-tai').textContent = '⚠️ ' + e.message; });
  }

  document.addEventListener('visibilitychange', function () { if (!document.hidden && (!K || K.hidden)) tai(); });
  // dang nhap / dang xuat: app.js phat 'hyv:auth' (cung trang), 'storage' (tab khac) — chi tai lai khi token doi
  var tokCu = (auth() || {}).token || '';
  function doiTok() { var t = (auth() || {}).token || ''; if (t !== tokCu) { tokCu = t; tai(); } }
  window.addEventListener('hyv:auth', doiTok);
  window.addEventListener('storage', function (e) { if (!e.key || e.key === 'hyv_auth') doiTok(); });
  veO();
  tai();
})();
