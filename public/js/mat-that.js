/* 🔐 Mật thất chữ Hán (/mat-that) — mỗi ngày 1 căn phòng khóa kín / mức. Máy chủ: mat-that.js (gốc dự án)
   GET /api/mat-that?muc= (đề 4 ổ khóa, không có đáp án) · POST /bat-dau · POST /mo {k, tl} · POST /goi-y {k} · GET /lop (bảng lớp).
   4 đồ vật (tủ sách · bức tranh · rương · đèn lồng) = 4 ổ khóa; mỗi ổ mở được -> 1 mảnh giấy (1 chữ). Cửa: ghép 4 mảnh thành câu 4 chữ.
   Thời gian = lúc thoát − lúc bắt đầu + 15 giây / lần sai + 30 giây / ổ dùng gợi ý. Khách: máy tự tính giờ (hyv_mat_that), không có sao. */
(function () {
  'use strict';
  var KHOA = 'hyv_mat_that', KHOA_MUC = 'hyv_mat_that_muc';
  var $ = function (id) { return document.getElementById(id); };
  var S = { muc: 'de', d: null, em: null, lech: 0, mo: -1, tam: null, cho: false, gy: {} };
  try { if (localStorage.getItem(KHOA_MUC) === 'kho') S.muc = 'kho'; } catch (e) { /* bo qua */ }
  var TEN_O = ['Tủ sách', 'Bức tranh', 'Rương gỗ', 'Đèn lồng', 'Cửa ra'];
  var LOAI_O = ['Khóa số nét', 'Khóa thanh điệu', 'Khóa xếp câu', 'Khóa bộ thủ', 'Câu mật mã 4 chữ'];
  var IC_O = ['📚', '🖼️', '🧰', '🏮', '🚪'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function hdr(json) { var h = {}; var t = token(); if (t) h.Authorization = 'Bearer ' + t; if (json) h['Content-Type'] = 'application/json'; return h; }
  function docMay() { try { var x = JSON.parse(localStorage.getItem(KHOA) || 'null'); if (x && typeof x === 'object') return x; } catch (e) { /* bo qua */ } return {}; }
  function ghiMay(x) { try { localStorage.setItem(KHOA, JSON.stringify(x)); } catch (e) { /* bo qua */ } }
  function gio(s) { s = Math.max(0, Math.round(s)); var p = Math.floor(s / 60), g = s % 60; return p + ':' + (g < 10 ? '0' : '') + g; }
  function demDung(a) { var n = 0; a.forEach(function (v) { if (v) n++; }); return n; }
  function post(url, body) {
    return fetch(url, { method: 'POST', headers: hdr(true), body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }

  /* ── trang thai cua em ── */
  function emMoi() { return { bd: 0, xong: [false, false, false, false], manh: [null, null, null, null], sai: 0, gy: 0, ket: 0, giay: 0, sao: 0 }; }
  function luuKhach() {
    if (!S.d || S.d.dangNhap) return;
    var m = docMay();
    if (m.ngay !== S.d.ngay) m = { ngay: S.d.ngay, ky: m.ky };
    m[S.d.muc] = S.em;
    ghiMay(m);
  }
  function giayNay() {
    var e = S.em;
    if (!e || !e.bd) return 0;
    if (e.ket) return e.giay;
    return (Date.now() + S.lech - e.bd) / 1000 + e.sai * S.d.phatSai + e.gy * S.d.phatGoiY;
  }
  function kyLuc(giay) { // ky luc cua em tren may nay
    var m = docMay(), ky = m.ky || {};
    var cu = ky[S.d.muc];
    if (giay && (!cu || giay < cu)) { ky[S.d.muc] = giay; m.ky = ky; ghiMay(m); return { moi: true, giay: giay }; }
    return { moi: false, giay: cu || 0 };
  }

  function tai() {
    $('mtPhong').innerHTML = '<p class="mt-cho">Đang mở cửa phòng…</p>';
    $('mtLop').hidden = true;
    fetch('/api/mat-that?muc=' + S.muc, { headers: hdr() }).then(function (r) { return r.json(); }).then(function (d) {
      if (d.error) throw new Error(d.error);
      S.d = d; S.lech = d.now ? d.now - Date.now() : 0; S.gy = {};
      if (d.dangNhap) {
        var e = emMoi();
        if (d.cua) { e.bd = d.cua.bd; e.xong = d.cua.xong; e.sai = d.cua.sai; e.gy = d.cua.gy; e.ket = d.cua.ket; e.giay = d.cua.giay; e.manh = d.manh || e.manh; }
        S.em = e;
      } else {
        var m = docMay();
        S.em = (m.ngay === d.ngay && m[d.muc]) || emMoi();
      }
      try { var g = JSON.parse(sessionStorage.getItem('hyv_mat_that_gy') || '{}'); if (g.k === d.ngay + d.muc) S.gy = g.o || {}; } catch (e2) { /* bo qua */ }
      ve();
      taiLop();
    }).catch(function (e) {
      $('mtPhong').innerHTML = '<p class="mt-cho">' + esc(e.message && e.message.length < 120 ? e.message : 'Mất kết nối — em kiểm tra mạng rồi thử lại nhé.') + '</p>';
    });
  }
  function nhoGy(k, v) {
    S.gy[k] = v || true;
    try { sessionStorage.setItem('hyv_mat_that_gy', JSON.stringify({ k: S.d.ngay + S.d.muc, o: S.gy })); } catch (e) { /* bo qua */ }
  }

  /* ── can phong (SVG ve tay) ── */
  function huy(k, x, y) { // dau tren do vat: ✦ (chua mo) / ✓ (da mo)
    var mo = k < 4 ? S.em.xong[k] : S.em.ket;
    return '<g class="mt-huy' + (mo ? ' is-mo' : '') + '" transform="translate(' + x + ' ' + y + ')" aria-hidden="true">' +
      '<circle r="9"/><text y="4" text-anchor="middle">' + (mo ? '✓' : '✦') + '</text></g>';
  }
  function vat(k, ruot) {
    var mo = k < 4 ? S.em.xong[k] : S.em.ket;
    return '<g class="mt-vat' + (mo ? ' is-mo' : '') + '" data-k="' + k + '" role="button" tabindex="0" aria-label="' + esc(TEN_O[k] + ' — ' + LOAI_O[k] + (mo ? ' (đã mở)' : '')) + '">' + ruot + '</g>';
  }
  function canh() {
    var e = S.em, du = demDung(e.xong) === 4;
    var sach = '';
    [[56, 84], [90, 118], [124, 152]].forEach(function (k2, r) {
      var mau = [['#c8372d', '#e9a23b', '#3f6b5a', '#2f4a7a', '#efe2c4', '#c8372d'], ['#2f4a7a', '#efe2c4', '#c8372d', '#3f6b5a', '#e9a23b'], ['#e9a23b', '#3f6b5a', '#c8372d', '#efe2c4', '#2f4a7a', '#3f6b5a']][r];
      var x = 27;
      mau.forEach(function (c, i) {
        var w = 7 + ((i * 5 + r * 3) % 4), h = 22 + ((i * 7 + r) % 6);
        if (r === 1 && i === 4) { sach += '<path d="M' + (x + 2) + ' ' + (k2[1] - 4) + ' q5 -12 10 0 z" fill="#3f6b5a"/>'; x += 14; return; }
        sach += '<rect x="' + x + '" y="' + (k2[1] - h) + '" width="' + w + '" height="' + h + '" rx="1" fill="' + c + '"/>';
        x += w + 1;
      });
    });
    return '<svg class="mt-canh' + (e.ket ? ' is-thoat' : '') + (du && !e.ket ? ' is-du' : '') + '" viewBox="0 0 400 250" role="group" aria-label="Thư phòng ông đồ — chạm vào đồ vật để mở khóa">' +
      '<defs><linearGradient id="mtTuong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e6cc"/><stop offset="1" stop-color="#e5cfa6"/></linearGradient>' +
      '<radialGradient id="mtSang"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="mtCua"><circle cx="150" cy="78" r="31"/></clipPath></defs>' +
      // tuong, xa nha, ván chân tường, sàn
      '<rect width="400" height="190" fill="url(#mtTuong)"/>' +
      '<rect width="400" height="12" fill="#5a3620"/><rect y="12" width="400" height="3" fill="#7a4a2a"/>' +
      '<rect y="150" width="400" height="40" fill="#cba77c"/><rect y="149" width="400" height="3" fill="#8f6640"/>' +
      '<rect y="190" width="400" height="60" fill="#8a5a36"/>' +
      '<path d="M0 206H400M0 224H400M0 241H400M60 190V206M180 206V224M300 190V206M120 224V241M250 224V241M350 241V250" stroke="#774b2c" stroke-width="1.5"/>' +
      // cua so tron + trang + truc
      '<circle cx="150" cy="78" r="38" fill="#6b4226"/><circle cx="150" cy="78" r="31" fill="#27345a"/>' +
      '<g clip-path="url(#mtCua)"><circle cx="163" cy="66" r="9" fill="#f6e7b0"/><circle cx="133" cy="60" r="1.2" fill="#f6e7b0"/><circle cx="142" cy="52" r=".9" fill="#f6e7b0"/><circle cx="170" cy="88" r="1" fill="#f6e7b0"/>' +
      '<path d="M128 112V60M136 112V70" stroke="#3f5a3a" stroke-width="3"/><path d="M128 74l-10 -6M128 84l9 -7M136 82l10 -5M136 92l-9 -4" stroke="#4f7048" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '<path d="M119 78H181M150 47V109" stroke="#6b4226" stroke-width="2" opacity=".7"/>' +
      // binh hoa mai
      '<path d="M112 190l3 -18h18l3 18z" fill="#2f4a7a"/><path d="M124 172c-2 -14 -10 -20 -16 -30M124 172c2 -12 9 -18 12 -28M118 158c-6 -2 -10 -6 -12 -10" stroke="#5a3620" stroke-width="2" fill="none"/>' +
      '<g fill="#e88aa0"><circle cx="108" cy="142" r="3"/><circle cx="136" cy="144" r="3"/><circle cx="106" cy="148" r="2.5"/><circle cx="130" cy="152" r="2.5"/><circle cx="114" cy="152" r="2"/></g>' +
      // 0 tu sach
      vat(0, '<g class="mt-hinh"><rect x="20" y="48" width="74" height="142" rx="2" fill="#7a4a2a"/><rect x="25" y="53" width="64" height="132" fill="#5c351d"/>' + sach +
        '<rect x="25" y="84" width="64" height="5" fill="#8f5a33"/><rect x="25" y="118" width="64" height="5" fill="#8f5a33"/><rect x="25" y="152" width="64" height="5" fill="#8f5a33"/>' +
        '<rect x="25" y="160" width="64" height="25" fill="#6b3f22"/><circle cx="57" cy="172" r="3" fill="#e0a84a"/></g>' + huy(0, 90, 50)) +
      // 1 buc tranh
      vat(1, '<g class="mt-hinh"><rect x="190" y="26" width="68" height="7" rx="3" fill="#5b3a22"/><rect x="198" y="32" width="52" height="100" fill="#f6eedb" stroke="#d8c7a3"/>' +
        '<path d="M202 112l12 -22 8 12 10 -20 14 30z" fill="#9aa39a" opacity=".8"/><path d="M202 118c10 -4 30 -4 44 0" stroke="#9aa39a" stroke-width="2" fill="none"/>' +
        '<circle cx="238" cy="50" r="6" fill="#c8372d" opacity=".85"/><path d="M206 44v26M211 44v18" stroke="#3a2f2a" stroke-width="2.2" stroke-linecap="round"/>' +
        '<rect x="239" y="116" width="7" height="8" fill="#c8372d"/><rect x="190" y="131" width="68" height="8" rx="3" fill="#5b3a22"/></g>' + huy(1, 256, 28)) +
      // 3 den long
      vat(3, '<g class="mt-hinh" transform="translate(-14 0)"><circle cx="300" cy="64" r="42" fill="url(#mtSang)"/><path d="M300 15V41" stroke="#5a3620" stroke-width="2"/>' +
        '<rect x="290" y="40" width="20" height="6" rx="1" fill="#e9a23b"/><ellipse cx="300" cy="63" rx="23" ry="19" fill="#c8372d"/>' +
        '<path d="M300 44c-9 6 -9 32 0 38M300 44c9 6 9 32 0 38M290 47c-10 6 -10 26 0 32M310 47c10 6 10 26 0 32" stroke="#9f261e" stroke-width="1.5" fill="none"/>' +
        '<text x="300" y="69" text-anchor="middle" class="mt-chu-den">福</text>' +
        '<rect x="290" y="80" width="20" height="6" rx="1" fill="#e9a23b"/><path d="M295 86v18M300 86v22M305 86v18" stroke="#e9a23b" stroke-width="2"/></g>' + huy(3, 310, 46)) +
      // 2 ruong go
      vat(2, '<g class="mt-hinh"><ellipse cx="196" cy="222" rx="50" ry="5" fill="#5a3620" opacity=".35"/><rect x="150" y="180" width="92" height="40" rx="3" fill="#9b5e2e"/>' +
        '<rect x="148" y="166" width="96" height="18" rx="8" fill="#a8693a"/><rect x="165" y="166" width="7" height="54" fill="#e0a84a"/><rect x="220" y="166" width="7" height="54" fill="#e0a84a"/>' +
        '<rect x="188" y="180" width="16" height="18" rx="2" fill="#e0a84a"/><circle cx="196" cy="187" r="2.5" fill="#5a3620"/><rect x="195" y="188" width="2" height="6" fill="#5a3620"/></g>' + huy(2, 242, 166)) +
      // 4 cua ra
      vat(4, '<g class="mt-hinh"><rect x="312" y="40" width="82" height="152" fill="#5a3620"/><rect x="320" y="48" width="66" height="142" fill="#fff4c8"/>' +
        '<g class="mt-canh-cua"><rect x="320" y="48" width="66" height="142" fill="#7a3f22"/>' +
        '<rect x="327" y="76" width="22" height="46" fill="none" stroke="#5c2e17" stroke-width="2"/><rect x="357" y="76" width="22" height="46" fill="none" stroke="#5c2e17" stroke-width="2"/>' +
        '<rect x="327" y="132" width="22" height="48" fill="none" stroke="#5c2e17" stroke-width="2"/><rect x="357" y="132" width="22" height="48" fill="none" stroke="#5c2e17" stroke-width="2"/>' +
        '<rect x="331" y="55" width="44" height="15" rx="2" fill="#c8372d"/><text x="353" y="67" text-anchor="middle" class="mt-chu-cua">出口</text>' +
        '<circle cx="346" cy="126" r="5" fill="none" stroke="#e0a84a" stroke-width="2"/><circle cx="360" cy="126" r="5" fill="none" stroke="#e0a84a" stroke-width="2"/>' +
        (e.ket ? '' : '<g class="mt-o-khoa"><path d="M348 134v-5a5 5 0 0 1 10 0v5" stroke="#cfd3d6" stroke-width="2.5" fill="none"/><rect x="345" y="133" width="16" height="13" rx="2" fill="#e0a84a"/><circle cx="353" cy="139" r="1.8" fill="#5a3620"/></g>') +
        '</g></g>' + huy(4, 386, 46)) +
      '</svg>';
  }

  function ve() {
    var d = S.d, e = S.em;
    $('mtSo').textContent = 'Phòng số ' + d.so + ' · ' + d.ngay.slice(8) + '/' + d.ngay.slice(5, 7) + ' · Mức ' + d.tenMuc;
    Array.prototype.forEach.call(document.querySelectorAll('.mt-muc [data-muc]'), function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-muc') === S.muc));
    });
    var h = '';
    if (e.bd && !e.ket) {
      h += '<div class="mt-thanh" aria-live="off"><span class="mt-dong-ho" id="mtGio" aria-label="Thời gian">⏱ ' + gio(giayNay()) + '</span>' +
        '<span class="mt-manh-ds" aria-label="Mảnh giấy đã có: ' + demDung(e.xong) + ' trên 4">' + e.manh.map(function (c) {
          return '<span class="mt-manh' + (c ? ' is-co' : '') + '" lang="zh-CN">' + (c ? esc(c) : '?') + '</span>';
        }).join('') + '</span>' +
        '<span class="mt-phat">' + (e.sai ? '✗ ' + e.sai : '') + (e.gy ? ' 💡 ' + e.gy : '') + '</span></div>';
    }
    h += '<div class="mt-khung' + (e.bd ? '' : ' is-cho') + '">' + canh() + '</div>';
    if (!e.bd) {
      h += '<div class="mt-mo-man"><p>Em tỉnh dậy trong <b>thư phòng của ông đồ</b>. Cửa đã khóa!</p>' +
        '<p>Giấu trong phòng có <b>4 ổ khóa</b>. Mở mỗi ổ, em nhận <b>1 mảnh giấy có chữ</b>. Ghép 4 chữ thành câu mật mã để mở cửa.</p>' +
        '<button type="button" class="mt-nut mt-nut-chinh" id="mtBatDau">🔦 Bắt đầu — đồng hồ chạy</button>' +
        '<small>Sai 1 lần: +' + d.phatSai + ' giây · Dùng gợi ý: +' + d.phatGoiY + ' giây</small></div>';
    }
    if (e.bd && !e.ket) {
      h += '<ul class="mt-ds" aria-label="Đồ vật trong phòng">' + [0, 1, 2, 3, 4].map(function (k) {
        var mo = k < 4 ? e.xong[k] : false, khoa = k === 4 && demDung(e.xong) < 4;
        return '<li><button type="button" class="mt-ds-o' + (mo ? ' is-mo' : '') + (khoa ? ' is-khoa' : '') + '" data-k="' + k + '">' +
          '<span class="mt-ds-ic" aria-hidden="true">' + IC_O[k] + '</span><span><b>' + TEN_O[k] + '</b><small>' + LOAI_O[k] + '</small></span>' +
          '<span class="mt-ds-tt">' + (mo ? '✓ Đã mở' : k === 4 ? demDung(e.xong) + '/4 mảnh' : 'Mở khóa →') + '</span></button></li>';
      }).join('') + '</ul>';
    }
    if (e.ket) h += ketQua();
    if (!d.dangNhap) h += '<p class="mt-khach">Em đang chơi thử. <a href="/?ve=%2Fmat-that#dang-nhap">Đăng nhập</a> để nhận ⭐ và vào bảng thoát hiểm của lớp.</p>';
    $('mtPhong').innerHTML = h;
  }

  /* ── bang mo khoa ── */
  function moBang(k) {
    var e = S.em;
    if (!e.bd) { baoNhanh('Em bấm “Bắt đầu” trước nhé — đồng hồ sẽ chạy.'); return; }
    if (e.ket || S.cho) return;
    if (k < 4 && e.xong[k]) { baoNhanh('Ổ này em mở rồi — mảnh giấy 「' + e.manh[k] + '」 đang ở thanh trên.'); return; }
    if (k === 4 && demDung(e.xong) < 4) { baoNhanh('🚪 Cửa còn khóa. Em cần đủ 4 mảnh giấy (đang có ' + demDung(e.xong) + '/4) — tìm ở các đồ vật khác nhé.'); return; }
    S.mo = k;
    S.tam = { v: [0, 0, 0], t: [0, 0], chon: [], bo: [], dau: -1 };
    if (k === 2 && S.gy[2] && typeof S.gy[2] === 'object') { S.tam.chon = [S.gy[2].dau]; S.tam.dau = S.gy[2].dau; }
    if (k === 3 && S.gy[3] && typeof S.gy[3] === 'object') S.tam.bo = S.gy[3].bo || [];
    if (k === 4 && S.gy[4] && typeof S.gy[4] === 'object') { var j = e.manh.indexOf(S.gy[4].dau); if (j >= 0) { S.tam.chon = [j]; S.tam.dau = j; } }
    $('mtBang').hidden = false;
    document.body.classList.add('mt-dang-mo');
    veBang();
    var n = document.querySelector('#mtBangNd button'); if (n) n.focus();
  }
  function dongBang() {
    var k = S.mo;
    S.mo = -1;
    $('mtBang').hidden = true;
    document.body.classList.remove('mt-dang-mo');
    var v = document.querySelector('.mt-ds-o[data-k="' + k + '"]') || document.querySelector('.mt-vat[data-k="' + k + '"]');
    if (v && v.focus) v.focus();
  }
  function baoNhanh(t) {
    var el = $('mtBao');
    el.textContent = t;
    el.hidden = false;
    clearTimeout(S.henBao);
    S.henBao = setTimeout(function () { el.hidden = true; }, 3800);
  }

  function nutGoiY(k, ten) {
    var da = !!S.gy[k];
    return '<button type="button" class="mt-nut mt-goi-y" data-goi-y="' + k + '">' + ten + (da ? '' : ' <small>+' + S.d.phatGoiY + ' giây</small>') + '</button>';
  }
  function veBang() {
    var k = S.mo, d = S.d, kh = d.khoa[k], t = S.tam, h = '';
    $('mtBangTen').textContent = IC_O[k] + ' ' + TEN_O[k] + ' — ' + LOAI_O[k];
    if (k === 0) {
      h = '<p class="mt-de">Trên gáy 3 cuốn sách có 3 chữ. Mật mã là <b>số nét của từng chữ</b>.</p><div class="mt-net">' + kh.chu.map(function (c, i) {
        return '<div class="mt-net-o"><span class="mt-net-chu" id="mtNet' + i + '" lang="zh-CN">' + esc(c) + '</span>' +
          '<div class="mt-dem"><button type="button" data-net="' + i + '" data-buoc="-1" aria-label="Bớt 1 nét chữ ' + esc(c) + '">−</button>' +
          '<output aria-label="Số nét chữ ' + esc(c) + '">' + (t.v[i] || '?') + '</output>' +
          '<button type="button" data-net="' + i + '" data-buoc="1" aria-label="Thêm 1 nét chữ ' + esc(c) + '">+</button></div></div>';
      }).join('') + '</div>' +
        '<div class="mt-bang-nut">' + nutGoiY(0, '✍️ Xem viết từng nét') + '<button type="button" class="mt-nut mt-nut-chinh" data-gui>🔓 Mở khóa</button></div>';
    } else if (k === 1) {
      h = '<p class="mt-de">Bức tranh đề một từ, nhưng <b>dấu thanh</b> đã bị mờ. Em chọn thanh cho từng chữ.</p>' +
        '<div class="mt-tu"><span lang="zh-CN">' + esc(kh.zh) + '</span><small>' + esc(kh.py) + ' · ' + esc(kh.vn) + '</small></div><div class="mt-thanh-dieu">' +
        Array.prototype.map.call(kh.zh, function (c, i) {
          return '<div class="mt-td-hang"><span class="mt-td-chu" lang="zh-CN">' + esc(c) + '</span>' + [1, 2, 3, 4].map(function (n) {
            return '<button type="button" data-td="' + i + '" data-n="' + n + '" aria-pressed="' + (t.t[i] === n) + '" aria-label="Chữ ' + esc(c) + ' thanh ' + n + '">' +
              '<b>' + ['ˉ', 'ˊ', 'ˇ', 'ˋ'][n - 1] + '</b><small>Thanh ' + n + '</small></button>';
          }).join('') + '</div>';
        }).join('') + '</div>' +
        '<div class="mt-bang-nut">' + nutGoiY(1, '🔊 Nghe đọc') + '<button type="button" class="mt-nut mt-nut-chinh" data-gui>🔓 Mở khóa</button></div>';
    } else if (k === 2 || k === 4) {
      var o = k === 2 ? kh.o : S.em.manh;
      h = k === 2 ? '<p class="mt-de">Nắp rương có các mảnh chữ bị xáo trộn. Em xếp lại thành câu đúng:</p><p class="mt-nghia">“' + esc(kh.vn) + '”</p>'
        : '<p class="mt-de">Ổ khóa cửa cần một <b>câu 4 chữ</b>. Em ghép 4 mảnh giấy theo đúng thứ tự:</p><p class="mt-nghia">“' + esc(d.cuaVn) + '”</p>';
      h += '<div class="mt-xep" aria-label="Câu em đang xếp">' + (t.chon.length ? t.chon.map(function (i, j) {
        return '<button type="button" class="mt-the is-dat' + (j === 0 && t.dau === i ? ' is-ghim' : '') + '" data-bo-ra="' + j + '" lang="zh-CN">' + esc(o[i]) + '</button>';
      }).join('') : '<span class="mt-xep-trong">Chạm vào các mảnh bên dưới…</span>') + (k === 2 ? '<span class="mt-cuoi" lang="zh-CN">' + esc(kh.cuoi) + '</span>' : '') + '</div>' +
        '<div class="mt-kho-the">' + o.map(function (x, i) {
          var dung = t.chon.indexOf(i) >= 0;
          return '<button type="button" class="mt-the' + (dung ? ' is-an' : '') + '" data-lay="' + i + '" lang="zh-CN"' + (dung ? ' disabled' : '') + '>' + esc(x) + '</button>';
        }).join('') + '</div>' +
        '<div class="mt-bang-nut">' + nutGoiY(k, '💡 Gợi ý mảnh đầu') + '<button type="button" class="mt-nut mt-nut-chinh" data-gui' + (t.chon.length === o.length ? '' : ' disabled') + '>' + (k === 4 ? '🚪 Mở cửa' : '🔓 Mở khóa') + '</button></div>';
    } else if (k === 3) {
      h = '<p class="mt-de">Bốn chiếc đèn nhỏ treo bốn chữ. Chỉ <b>một chữ có bộ</b>:</p><p class="mt-bo" lang="zh-CN">' + esc(kh.bo) + '</p><div class="mt-chon4">' + kh.chon.map(function (c, i) {
        var bo = t.bo.indexOf(i) >= 0;
        return '<button type="button" data-chon="' + i + '" lang="zh-CN"' + (bo ? ' disabled class="is-bo"' : '') + '>' + esc(c) + '</button>';
      }).join('') + '</div><div class="mt-bang-nut">' + nutGoiY(3, '💡 Bỏ 2 chữ sai') + '</div>';
    }
    h += '<p class="mt-bang-bao" id="mtBangBao" aria-live="polite"></p>';
    $('mtBangNd').innerHTML = h;
  }
  function baoBang(t, loai) {
    var el = $('mtBangBao');
    if (!el) return;
    el.textContent = t;
    el.className = 'mt-bang-bao' + (loai ? ' is-' + loai : '');
    if (loai === 'sai') { var b = $('mtBangNd'); b.classList.remove('is-rung'); void b.offsetWidth; b.classList.add('is-rung'); }
  }

  function guiO() {
    var k = S.mo, t = S.tam, tl;
    if (k === 0) { if (t.v.some(function (v) { return !v; })) { baoBang('Em đặt đủ số nét cho cả 3 chữ nhé.'); return; } tl = t.v; }
    else if (k === 1) { if (t.t.some(function (v) { return !v; })) { baoBang('Em chọn thanh cho cả 2 chữ nhé.'); return; } tl = t.t; }
    else if (k === 2) tl = t.chon;
    else if (k === 4) tl = t.chon.map(function (i) { return S.em.manh[i]; }).join('');
    else tl = t.tl;
    if (S.cho) return;
    S.cho = true;
    post('/api/mat-that/mo', { muc: S.muc, k: k, tl: tl }).then(function (r) {
      if (r.error) { baoBang(r.error, 'sai'); return; }
      var e = S.em;
      if (r.cua) { e.sai = r.cua.sai; e.gy = r.cua.gy; }
      if (!r.dung) {
        if (!S.d.dangNhap) { e.sai++; luuKhach(); }
        var th = r.them || {};
        var loi = k === 0 ? 'Chưa đúng — em đếm đúng ' + (th.dungSo || 0) + '/3 chữ.' : k === 1 ? 'Chưa đúng — em đúng ' + (th.dungSo || 0) + '/2 thanh.'
          : k === 2 ? (th.dau ? 'Chưa đúng — ' + th.dau + ' mảnh đầu đã đúng chỗ.' : 'Chưa đúng — mảnh đầu tiên chưa đúng.') : k === 3 ? 'Chưa đúng — chữ này không có bộ đó.' : 'Cửa chưa mở — thứ tự chưa đúng.';
        baoBang(loi + ' (+' + S.d.phatSai + ' giây)', 'sai');
        if (k === 3 && typeof tl === 'number') { t.bo.push(tl); var b = document.querySelector('[data-chon="' + tl + '"]'); if (b) { b.disabled = true; b.className = 'is-sai'; } }
        veThanh();
        return;
      }
      if (k < 4) {
        e.xong[k] = true; e.manh[k] = r.manh;
        luuKhach();
        baoBang('🔓 Mở rồi! Em nhận được mảnh giấy 「' + r.manh + '」', 'dung');
        setTimeout(function () { dongBang(); ve(); if (demDung(e.xong) === 4) baoNhanh('🚪 Đủ 4 mảnh giấy rồi! Ra cửa ghép câu mật mã nào.'); }, 1100);
        return;
      }
      // thoat!
      e.ket = Date.now() + S.lech;
      e.giay = r.giay || Math.round(giayNay());
      e.sao = r.sao || 0;
      e.loiGiai = r.loiGiai;
      S.d.loiGiai = r.loiGiai;
      luuKhach();
      e.ky = kyLuc(e.giay);
      dongBang();
      ve();
      var kq = document.querySelector('.mt-kq'); if (kq && kq.scrollIntoView) kq.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (r.loiGiai && window.DocZh) try { window.DocZh.doc(r.loiGiai.cua.zh, { m: 'tu' }); } catch (er) { /* bo qua */ }
      taiLop();
    }).catch(function () { baoBang('Mất kết nối — em thử lại nhé.', 'sai'); })
      .then(function () { S.cho = false; });
  }

  function goiY(k) {
    var da = S.gy[k];
    if (k === 0) { if (!da) layGoiY(k); vietNet(); return; }
    if (k === 1) { if (!da) layGoiY(k); if (window.DocZh) try { window.DocZh.doc(S.d.khoa[1].zh, { m: 'tu' }); } catch (e) { /* bo qua */ } return; }
    if (da) { baoBang('Em đã dùng gợi ý ở ổ này rồi.'); return; }
    layGoiY(k, function (g) {
      var t = S.tam;
      if (k === 2 && g.dau >= 0) { t.chon = [g.dau]; t.dau = g.dau; }
      if (k === 4 && g.dau) { var j = S.em.manh.indexOf(g.dau); if (j >= 0) { t.chon = [j]; t.dau = j; } }
      if (k === 3 && g.bo) t.bo = t.bo.concat(g.bo);
      veBang();
      baoBang('💡 Đã mở gợi ý.');
    });
  }
  function layGoiY(k, xong) {
    post('/api/mat-that/goi-y', { muc: S.muc, k: k }).then(function (r) {
      if (r.error) { baoBang(r.error, 'sai'); return; }
      var g = r.goiY || {};
      nhoGy(k, k >= 2 ? g : true);
      if (r.cua) { S.em.gy = r.cua.gy; S.em.sai = r.cua.sai; } else if (!S.d.dangNhap) { S.em.gy++; luuKhach(); }
      var b = document.querySelector('[data-goi-y="' + k + '"] small'); if (b) b.remove();
      veThanh();
      if (xong) xong(g);
    }).catch(function () { baoBang('Mất kết nối — em thử lại nhé.', 'sai'); });
  }

  // goi y o so net: xem viet tung net (HanziWriter + /api/net-chu)
  var hwHua = null;
  function napHW() {
    if (typeof HanziWriter !== 'undefined') return Promise.resolve();
    if (hwHua) return hwHua;
    hwHua = new Promise(function (ok) { var s = document.createElement('script'); s.src = '/js/vendor/hanzi-writer.min.js'; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });
    return hwHua;
  }
  function vietNet() {
    var chu = S.d.khoa[0].chu;
    napHW().then(function () {
      return Promise.all(chu.map(function (c) { return fetch('/api/net-chu/' + encodeURIComponent(c)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }));
    }).then(function (ds) {
      if (S.mo !== 0 || typeof HanziWriter === 'undefined') return;
      var i = 0;
      (function tiep() {
        if (i >= chu.length || S.mo !== 0) return;
        var o = $('mtNet' + i), dl = ds[i], c = chu[i];
        i++;
        if (!o || !dl) { tiep(); return; }
        o.innerHTML = '';
        o.classList.add('is-viet');
        var w = HanziWriter.create(o, c, { width: 76, height: 76, padding: 4, showOutline: true, strokeAnimationSpeed: 1.1, delayBetweenStrokes: 260,
          strokeColor: '#2b211c', outlineColor: '#eadfce', charDataLoader: function () { return dl; } });
        w.animateCharacter({ onComplete: tiep });
      })();
      baoBang('Em đếm từng nét khi chữ được viết ra nhé.');
    });
  }

  function veThanh() { // cap nhat thanh tren (dong ho, phat) khi khong ve lai ca trang
    var p = document.querySelector('.mt-phat');
    if (p) p.textContent = (S.em.sai ? '✗ ' + S.em.sai : '') + (S.em.gy ? ' 💡 ' + S.em.gy : '');
  }

  /* ── ket qua ── */
  function saoTheo(g) { return g <= 180 ? 5 : g <= 300 ? 4 : g <= 480 ? 3 : g <= 720 ? 2 : 1; }
  function ketQua() {
    var e = S.em, lg = S.d.loiGiai || e.loiGiai;
    var ky = e.ky || kyLuc(0);
    var h = '<div class="mt-kq"><p class="mt-kq-dau">🎉 Em đã thoát khỏi mật thất!</p>' +
      '<p class="mt-kq-gio">⏱ <b>' + gio(e.giay) + '</b>' + (e.sai || e.gy ? ' <small>(gồm ' + (e.sai ? e.sai + ' lần sai' : '') + (e.sai && e.gy ? ', ' : '') + (e.gy ? e.gy + ' gợi ý' : '') + ')</small>' : '') + '</p>' +
      '<p class="mt-kq-sao" aria-label="' + saoTheo(e.giay) + ' trên 5 sao">' + new Array(saoTheo(e.giay) + 1).join('⭐') + '<span>' + new Array(6 - saoTheo(e.giay)).join('☆') + '</span></p>' +
      (e.sao ? '<p class="mt-kq-nhan">+' + e.sao + ' ⭐ vào tài khoản</p>' : '') +
      (ky.moi ? '<p class="mt-kq-ky">🏅 Kỷ lục mới của em!</p>' : ky.giay ? '<p class="mt-kq-ky is-cu">Kỷ lục của em: ' + gio(ky.giay) + '</p>' : '');
    if (lg) {
      var luu = function (zh, py, vn, u) {
        return window.SoTu && window.SoTu.nutHtml ? window.SoTu.nutHtml(zh).replace('<button ', '<button data-st-py="' + esc(py) + '" data-st-vn="' + esc(vn) + '"' + (u ? ' data-st-u="' + esc(u) + '"' : '') + ' ') : '';
      };
      h += '<div class="mt-cau-ma"><small>Câu mật mã</small><span lang="zh-CN">' + esc(lg.cua.zh) + '</span><b>' + esc(lg.cua.py) + '</b><em>' + esc(lg.cua.vn) + '</em>' +
        '<div class="mt-kq-nut"><button type="button" class="mt-nut" data-nghe="' + esc(lg.cua.zh) + '">🔊 Nghe</button>' + luu(lg.cua.zh, lg.cua.py, lg.cua.vn) + '</div></div>' +
        '<h3 class="mt-on">Ôn lại 4 ổ khóa</h3><ul class="mt-on-ds">' +
        '<li><span aria-hidden="true">📚</span><div><b>Số nét</b>' + lg.k0.map(function (x) { return '<span class="mt-on-zh" lang="zh-CN">' + esc(x.c) + '</span> ' + x.st + ' nét'; }).join(' · ') + '</div></li>' +
        '<li><span aria-hidden="true">🖼️</span><div><b>Thanh điệu</b><span class="mt-on-zh" lang="zh-CN">' + esc(lg.k1.zh) + '</span> ' + esc(lg.k1.py) + ' — ' + esc(lg.k1.vn) +
          '<div class="mt-kq-nut"><button type="button" class="mt-nut" data-nghe="' + esc(lg.k1.zh) + '">🔊</button>' + luu(lg.k1.zh, lg.k1.py, lg.k1.vn, '/lessons/' + lg.k1.link.replace('/?hoc=', '') + '.html') +
          '<a class="mt-nut" href="' + esc(lg.k1.link) + '">📖 ' + esc(lg.k1.cap) + ' · Bài ' + esc(lg.k1.so) + '</a></div></div></li>' +
        '<li><span aria-hidden="true">🧰</span><div><b>Câu</b><span class="mt-on-zh" lang="zh-CN">' + esc(lg.k2.cau) + '</span> <button type="button" class="mt-nut mt-nut-nho" data-nghe="' + esc(lg.k2.cau) + '" aria-label="Nghe câu">🔊</button><small>' + esc(lg.k2.vn) + '</small></div></li>' +
        '<li><span aria-hidden="true">🏮</span><div><b>Bộ thủ</b><span class="mt-on-zh" lang="zh-CN">' + esc(lg.k3.c) + '</span> có bộ ' + esc(lg.k3.rad) + '</div></li></ul>';
    }
    h += '<div class="mt-kq-nut mt-kq-cuoi"><button type="button" class="mt-nut mt-nut-chinh" id="mtKhoe">📣 Khoe kết quả</button>' +
      '<button type="button" class="mt-nut" data-muc-khac>' + (S.muc === 'de' ? 'Thử phòng mức Khó →' : 'Thử phòng mức Dễ →') + '</button></div>' +
      '<p class="mt-hen" id="mtHen"></p></div>';
    return h;
  }
  function khoe() {
    var d = S.d, e = S.em;
    var txt = '🔐 Mật thất chữ Hán #' + d.so + ' (' + d.tenMuc + ')\nEm thoát trong ' + gio(e.giay) + ' ' + new Array(saoTheo(e.giay) + 1).join('⭐') + '\nEm thoát nhanh hơn không? ' + location.origin + '/mat-that';
    if (navigator.share) { navigator.share({ text: txt }).catch(function () { /* bo qua */ }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { var b = $('mtKhoe'); if (b) b.textContent = '✓ Đã chép — dán gửi bạn nhé'; });
  }

  function taiLop() {
    var el = $('mtLop');
    if (!token()) { el.hidden = true; return; }
    fetch('/api/mat-that/lop', { headers: hdr() }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.lop) { el.hidden = true; return; }
      el.innerHTML = '<h2>👥 Bảng thoát hiểm lớp ' + esc(d.lop) + ' hôm nay</h2>' +
        (d.ds.length ? '<ol>' + d.ds.map(function (r) {
          return '<li class="' + (r.la ? 'is-em' : '') + '"><span class="mt-l-ten">' + esc(r.ten) + (r.la ? ' (em)' : '') + '</span>' +
            '<span class="mt-l-muc">' + (r.muc === 'kho' ? 'Khó' : 'Dễ') + '</span><span class="mt-l-gio">⏱ ' + gio(r.giay) + '</span></li>';
        }).join('') + '</ol>' : '<p class="mt-nho">Chưa bạn nào thoát ra hôm nay — em là người đầu tiên nhé!</p>') +
        '<p class="mt-nho">' + d.ds.length + ' lượt thoát · lớp có ' + d.tong + ' bạn</p>';
      el.hidden = false;
    }).catch(function () { /* bo qua */ });
  }

  function batDau() {
    if (S.cho) return;
    S.cho = true;
    post('/api/mat-that/bat-dau', { muc: S.muc }).then(function (r) {
      if (r.error) { baoNhanh(r.error); return; }
      if (S.d.dangNhap) { S.em.bd = r.bd; if (r.now) S.lech = r.now - Date.now(); }
      else { S.em.bd = Date.now(); luuKhach(); }
      ve();
      baoNhanh('🔦 Đồng hồ chạy rồi! Chạm vào đồ vật có dấu ✦ để tìm ổ khóa.');
    }).catch(function () { baoNhanh('Mất kết nối — em thử lại nhé.'); })
      .then(function () { S.cho = false; });
  }

  setInterval(function () {
    var g = $('mtGio');
    if (g && S.em && S.em.bd && !S.em.ket) g.textContent = '⏱ ' + gio(giayNay());
    var el = $('mtHen');
    if (el) {
      var vn = Date.now() + 7 * 3600000, con = 86400000 - (vn % 86400000);
      var h = Math.floor(con / 3600000), p = Math.floor(con / 60000) % 60, s = Math.floor(con / 1000) % 60;
      el.textContent = '⏳ Phòng mới mở sau ' + h + ':' + (p < 10 ? '0' : '') + p + ':' + (s < 10 ? '0' : '') + s;
    }
  }, 1000);

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var m = t.closest('.mt-muc [data-muc]');
    if (m) { if (S.mo >= 0) dongBang(); S.muc = m.getAttribute('data-muc'); try { localStorage.setItem(KHOA_MUC, S.muc); } catch (er) { /* bo qua */ } tai(); return; }
    if (t.closest('[data-muc-khac]')) { S.muc = S.muc === 'de' ? 'kho' : 'de'; try { localStorage.setItem(KHOA_MUC, S.muc); } catch (er) { /* bo qua */ } tai(); window.scrollTo(0, 0); return; }
    if (t.closest('#mtBatDau')) { batDau(); return; }
    var v = t.closest('.mt-vat, .mt-ds-o');
    if (v) { moBang(Number(v.getAttribute('data-k'))); return; }
    if (t.closest('#mtDong') || t === $('mtBang')) { dongBang(); return; }
    var n = t.closest('[data-nghe]');
    if (n) { if (window.DocZh) window.DocZh.doc(n.getAttribute('data-nghe'), { m: 'tu' }); return; }
    if (t.closest('#mtKhoe')) { khoe(); return; }
    if (S.mo < 0) return;
    var tam = S.tam;
    var b = t.closest('[data-net]');
    if (b) { var i = Number(b.getAttribute('data-net')); tam.v[i] = Math.max(1, Math.min(30, (tam.v[i] || 0) + Number(b.getAttribute('data-buoc')))); var o = b.parentNode.querySelector('output'); if (o) o.textContent = tam.v[i]; return; }
    b = t.closest('[data-td]');
    if (b) {
      var i2 = Number(b.getAttribute('data-td'));
      tam.t[i2] = Number(b.getAttribute('data-n'));
      Array.prototype.forEach.call(document.querySelectorAll('[data-td="' + i2 + '"]'), function (x) { x.setAttribute('aria-pressed', String(Number(x.getAttribute('data-n')) === tam.t[i2])); });
      return;
    }
    b = t.closest('[data-lay]');
    if (b) { tam.chon.push(Number(b.getAttribute('data-lay'))); veBang(); return; }
    b = t.closest('[data-bo-ra]');
    if (b) { var j = Number(b.getAttribute('data-bo-ra')); if (j === 0 && tam.dau >= 0) return; tam.chon.splice(j, 1); veBang(); return; }
    b = t.closest('[data-chon]');
    if (b) { tam.tl = Number(b.getAttribute('data-chon')); guiO(); return; }
    b = t.closest('[data-goi-y]');
    if (b) { goiY(Number(b.getAttribute('data-goi-y'))); return; }
    if (t.closest('[data-gui]')) guiO();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && S.mo >= 0) { dongBang(); return; }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('mt-vat')) { ev.preventDefault(); moBang(Number(ev.target.getAttribute('data-k'))); }
  });
  tai();
})();
