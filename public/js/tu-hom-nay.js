/* "📖 3 từ hôm nay 今日三词" — trang /tu-hom-nay (máy chủ: thong-bao.js › /api/tu-hom-nay).
   Học sinh bấm thông báo màn hình khóa → mở ra học luôn:
     1) 3 thẻ từ: mặt trước chữ Hán + pinyin + 🔊, chạm để lật → nghĩa, Hán Việt, câu ví dụ (có 🔊)
     2) Đố nhanh: nhìn chữ Hán chọn nghĩa (3 lựa chọn)
     3) Xong: số từ nhớ được, ôn lại 3 từ, nút học tiếp bài.
   3 từ lấy từ chính các bài em đang học (cùng bộ với thông báo hôm đó). Đọc bằng giọng chung của web (doc-zh.js). */
(function () {
  'use strict';
  // Dang nhap o trang chu xong thi quay lai dung trang nay (/?ve=<duong dan>#dang-nhap — app.js doc ?ve)
  function linkDangNhap() {
    if (location.pathname === '/') return '/#dang-nhap';
    return '/?ve=' + encodeURIComponent(location.pathname + location.search + location.hash) + '#dang-nhap';
  }
  var o = document.getElementById('thO'), tien = document.getElementById('thTien');
  var S = { d: null, buoc: 'the', i: 0, lat: false, q: 0, dung: 0, daChon: -1 };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  // fetch hong (mat wifi/4G, may chu khong toi duoc): bao loi de hieu thay vi "Failed to fetch" / "Load failed"
  function loiMang(e) {
    if (e && e.name === 'AbortError') throw e;
    var x = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); x.mang = true; throw x;
  }
  function goi(method, url, body) {
    var a = auth(), h = {};
    if (a) h.Authorization = 'Bearer ' + a.token;
    if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined }).catch(loiMang).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại sau nhé.'); e.status = r.status; throw e; }
        return d;
      });
    });
  }
  function doc(text, m, nut) {
    if (!window.DocZh || !text) return;
    if (nut) nut.classList.add('is-doc');
    window.DocZh.doc(text, { m: m || 'tu', onend: function () { if (nut) nut.classList.remove('is-doc'); }, onerror: function () { if (nut) nut.classList.remove('is-doc'); } });
  }
  function dem(k) { // bo dem tinh nang chung (admin › Học vs Chơi)
    var a = auth(); if (!a) return;
    try { fetch('/api/farm/mo', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ k: k }) }).catch(function () {}); } catch (e) { /* bo qua */ }
  }

  function veTien() {
    if (!S.d) { tien.hidden = true; return; }
    tien.hidden = false;
    var h = '';
    for (var k = 0; k < 4; k++) {
      var cls = S.buoc === 'xong' ? 'is-xong' : S.buoc === 'do' ? (k < 3 ? 'is-xong' : 'is-dang') : (k < S.i ? 'is-xong' : k === S.i ? 'is-dang' : '');
      h += '<li class="' + cls + '"><span class="visually-hidden">' + (k < 3 ? 'Thẻ ' + (k + 1) : 'Đố nhanh') + (cls === 'is-xong' ? ': xong' : cls === 'is-dang' ? ': đang làm' : '') + '</span></li>';
    }
    tien.innerHTML = h;
  }

  /* ───────── 1) thẻ từ ───────── */
  function veThe() {
    var t = S.d.tu[S.i], n = S.d.tu.length, cuoi = S.i === n - 1;
    var vd = t.vd ? '<div class="th-vd"><div class="th-vd-dau"><span>Câu ví dụ</span><button type="button" class="th-nghe is-nho" data-doc="vd">🔊 Nghe câu</button></div>' +
      '<div class="zh" lang="zh-CN">' + esc(t.vd.zh) + '</div>' + (t.vd.py ? '<div class="th-vd-py">' + esc(t.vd.py) + '</div>' : '') +
      (t.vd.vn ? '<div class="th-vd-vn">' + esc(t.vd.vn) + '</div>' : '') + '</div>' : '';
    o.innerHTML =
      '<div class="th-the-khung"><div class="th-the' + (S.lat ? ' is-lat' : '') + '" role="button" tabindex="0" aria-pressed="' + S.lat + '" aria-label="Thẻ từ ' + (S.i + 1) + ': chạm để lật">' +
        '<div class="th-mat th-truoc"><span class="th-so">Từ ' + (S.i + 1) + ' / ' + n + '</span>' +
          '<div class="th-chu-to" lang="zh-CN">' + esc(t.zh) + '</div>' +
          '<div class="th-py">' + esc(t.py) + '</div>' +
          '<button type="button" class="th-nghe" data-doc="tu">🔊 Nghe</button>' +
          '<div class="th-goi">Chạm vào thẻ để <b>xem nghĩa</b></div></div>' +
        '<div class="th-mat th-sau"><span class="th-so">Từ ' + (S.i + 1) + ' / ' + n + '</span>' +
          '<div class="th-sau-dau"><span class="zh" lang="zh-CN">' + esc(t.zh) + '</span><span class="th-py">' + esc(t.py) + '</span>' +
          '<button type="button" class="th-nghe is-nho" data-doc="tu">🔊</button></div>' +
          '<div class="th-nghia">' + esc(t.vn) + '</div>' +
          (t.hv ? '<span class="th-hv">Hán Việt: ' + esc(t.hv) + '</span>' : '') + vd + '</div>' +
      '</div></div>' +
      '<div class="th-hang">' +
        (S.i > 0 ? '<button type="button" class="th-nut is-phu" data-nut="lui" aria-label="Từ trước">←</button>' : '') +
        (S.lat ? '<button type="button" class="th-nut is-chinh" data-nut="tiep">' + (cuoi ? '🎯 Đố nhanh 3 câu' : 'Từ tiếp theo →') + '</button>'
          : '<button type="button" class="th-nut is-vang" data-nut="lat">🔄 Lật thẻ xem nghĩa</button>') +
      '</div>';
    var the = o.querySelector('.th-the');
    function lat() { S.lat = !S.lat; the.classList.toggle('is-lat', S.lat); the.setAttribute('aria-pressed', S.lat); veNut(); }
    the.addEventListener('click', function (e) { if (e.target.closest('[data-doc]')) return; lat(); });
    the.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('[data-doc]')) { e.preventDefault(); lat(); } });
    ganDoc(t);
    ganNut();
    function veNut() {
      var hang = o.querySelector('.th-hang');
      hang.innerHTML = (S.i > 0 ? '<button type="button" class="th-nut is-phu" data-nut="lui" aria-label="Từ trước">←</button>' : '') +
        (S.lat ? '<button type="button" class="th-nut is-chinh" data-nut="tiep">' + (cuoi ? '🎯 Đố nhanh 3 câu' : 'Từ tiếp theo →') + '</button>'
          : '<button type="button" class="th-nut is-vang" data-nut="lat">🔄 Lật thẻ xem nghĩa</button>');
      ganNut();
    }
    function ganNut() {
      Array.prototype.forEach.call(o.querySelectorAll('[data-nut]'), function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-nut');
          if (k === 'lat') lat();
          else if (k === 'tiep') { if (cuoi) { S.buoc = 'do'; S.q = 0; S.dung = 0; S.daChon = -1; } else { S.i++; S.lat = false; } ve(); }
          else if (k === 'lui') { S.i--; S.lat = true; ve(); }
        });
      });
    }
  }
  function ganDoc(t) {
    Array.prototype.forEach.call(o.querySelectorAll('[data-doc]'), function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        if (b.getAttribute('data-doc') === 'vd' && t.vd) doc(t.vd.zh, 'cau', b); else doc(t.zh, 'tu', b);
      });
    });
  }

  /* ───────── 2) đố nhanh ───────── */
  function veDo() {
    var t = S.d.tu[S.q], ky = ['A', 'B', 'C', 'D'];
    o.innerHTML = '<div class="th-do">' +
      '<p class="th-do-nhan">Đố nhanh · câu ' + (S.q + 1) + ' / ' + S.d.tu.length + '</p>' +
      '<p class="th-do-hoi">Từ này nghĩa là gì?</p>' +
      '<div class="th-chu-to" lang="zh-CN">' + esc(t.zh) + '</div>' +
      '<button type="button" class="th-nghe is-nho" data-doc="tu">🔊 Nghe</button>' +
      '<div class="th-ds">' + t.chon.map(function (c, k) {
        var cls = S.daChon < 0 ? '' : k === t.dung ? ' is-dung' : k === S.daChon ? ' is-sai' : '';
        return '<button type="button" class="th-chon' + cls + '" data-chon="' + k + '"' + (S.daChon >= 0 ? ' disabled' : '') + '><span class="th-ky">' + ky[k] + '</span>' + esc(c) + '</button>';
      }).join('') + '</div>' +
      '<p class="th-phan-hoi' + (S.daChon < 0 ? '' : S.daChon === t.dung ? ' is-dung' : ' is-sai') + '" role="status">' +
        (S.daChon < 0 ? '' : S.daChon === t.dung ? '✓ Đúng rồi! ' + esc(t.py) : '✗ Chưa đúng — ' + esc(t.zh) + ' là “' + esc(t.chon[t.dung]) + '”') + '</p>' +
      (S.daChon >= 0 ? '<div class="th-hang"><button type="button" class="th-nut is-chinh" data-nut="sau">' + (S.q === S.d.tu.length - 1 ? '🎉 Xem kết quả' : 'Câu tiếp →') + '</button></div>' : '') +
      '</div>';
    ganDoc(t);
    Array.prototype.forEach.call(o.querySelectorAll('[data-chon]'), function (b) {
      b.addEventListener('click', function () {
        if (S.daChon >= 0) return;
        S.daChon = Number(b.getAttribute('data-chon'));
        if (S.daChon === t.dung) { S.dung++; doc(t.zh, 'tu'); }
        veDo();
        var n = o.querySelector('[data-nut="sau"]'); if (n) n.focus();
      });
    });
    var sau = o.querySelector('[data-nut="sau"]');
    if (sau) sau.addEventListener('click', function () {
      if (S.q < S.d.tu.length - 1) { S.q++; S.daChon = -1; ve(); }
      else { S.buoc = 'xong'; goi('POST', '/api/tu-hom-nay/xong', { dung: S.dung }).catch(function () {}); dem('tc-tu-xong'); ve(); }
    });
  }

  /* ───────── 3) xong ───────── */
  var SAO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 13 14 1.5-10.5 9.5 3 14L24 35l-12.5 7 3-14L4 18.5 18 17z" fill="#f6c24a" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  function veXong() {
    var n = S.d.tu.length, d = S.dung;
    var loi = d === n ? 'Tuyệt vời! 太棒了！' : d >= n - 1 ? 'Giỏi lắm! 很好！' : 'Cố lên nhé! 加油！';
    var sao = '';
    for (var k = 0; k < n; k++) sao += '<span class="' + (k < d ? '' : 'is-tat') + '">' + SAO + '</span>';
    var bai = S.d.bai && S.d.bai.url ? '<a class="th-nut is-chinh" href="' + esc(S.d.bai.url) + '">📚 Học tiếp ' + (S.d.bai.so ? 'Bài ' + esc(S.d.bai.so) : 'bài') + '</a>' : '';
    o.innerHTML = '<div class="th-xong">' +
      '<div class="th-sao">' + sao + '</div>' +
      '<h2>' + loi + '</h2>' +
      '<p>Em nhớ <b>' + d + ' / ' + n + '</b> từ hôm nay. Mai có 3 từ mới nhé!</p>' +
      '<div class="th-on">' + S.d.tu.map(function (t) {
        return '<div class="th-on-dong"><span class="zh" lang="zh-CN">' + esc(t.zh) + '</span><div><small>' + esc(t.py) + '</small><span>' + esc(t.vn) + '</span></div></div>';
      }).join('') + '</div>' +
      '<div class="th-hang">' + bai + '<button type="button" class="th-nut" data-nut="lai">🔁 Xem lại thẻ</button></div>' +
      '</div>';
    o.querySelector('[data-nut="lai"]').addEventListener('click', function () { S.buoc = 'the'; S.i = 0; S.lat = false; ve(); });
    if (d === n && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      var khung = o.querySelector('.th-xong'), mau = ['#f6c24a', '#c8372d', '#2c8c97', '#2f8f6a', '#ff9a3c'];
      for (var j = 0; j < 22; j++) {
        var h = document.createElement('i');
        h.className = 'th-hoa';
        h.style.left = Math.round(Math.random() * 96) + '%';
        h.style.background = mau[j % mau.length];
        h.style.animationDelay = (Math.random() * 0.6).toFixed(2) + 's';
        khung.appendChild(h);
      }
    }
  }

  function ve() {
    veTien();
    if (S.buoc === 'do') veDo(); else if (S.buoc === 'xong') veXong(); else veThe();
  }

  function veO(html) { tien.hidden = true; o.innerHTML = '<div class="th-the-o">' + html + '</div>'; }

  function batDau() {
    if (!auth()) {
      veO('<p>Em đăng nhập để nhận <b>3 từ của riêng em</b> mỗi ngày nhé.</p><a class="th-nut is-chinh" href="' + linkDangNhap() + '">Đăng nhập</a>');
      return;
    }
    goi('GET', '/api/tu-hom-nay').then(function (d) {
      if (!d.tu || !d.tu.length) { veO('<p>Hôm nay chưa có từ cho em. Em học 1 bài trước rồi quay lại nhé!</p><a class="th-nut is-chinh" href="/">Về trang chủ</a>'); return; }
      S.d = d;
      if (d.cap) { var c = document.getElementById('thCap'); c.textContent = d.cap; c.hidden = false; }
      var p = d.ngay ? d.ngay.split('-').reverse().slice(0, 2).join('/') : '';
      document.getElementById('thPhu').textContent = (p ? 'Hôm nay ' + p + ' · ' : '') + 'Lật thẻ · nghe · đố vui — 1 phút thôi!';
      dem('tc-tu-mo');
      ve();
    }).catch(function (e) {
      if (e.status === 401) veO('<p>Em đăng nhập lại để xem 3 từ hôm nay nhé.</p><a class="th-nut is-chinh" href="' + linkDangNhap() + '">Đăng nhập</a>');
      else veO('<p>😕 ' + esc(e.message) + '</p><button type="button" class="th-nut" id="thLai">Thử lại</button>');
      var l = document.getElementById('thLai'); if (l) l.addEventListener('click', function () { location.reload(); });
    });
  }
  batDau();
})();
