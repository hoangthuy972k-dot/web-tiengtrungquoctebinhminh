/* Hình đại diện tự ghép của học sinh (2026-12-28) — vẽ SVG từ cấu hình nhỏ, nét viền đậm #2b1d3a như tranh vẽ tay của web.
   Cấu hình: { nen, da, toc, mauToc, mat, mieng, ma, ao, phu } — mỗi khoá là số thứ tự trong bảng PHAN bên dưới.
   Không có ảnh thật (an toàn cho trẻ): chỉ ghép các phần vẽ sẵn.
   Dùng: HinhDaiDien.ve(cfg, { co: 48, nhan: 'Tên' }) -> chuỗi <svg>; HinhDaiDien.macDinh(seed) -> cfg cố định theo mã/tên;
         HinhDaiDien.chuan(cfg) -> cfg hợp lệ (số ngoài khoảng -> 0). Máy chủ ho-so.js kiểm tra cùng khoảng số (SO_LUA_CHON). */
(function () {
  'use strict';
  var VIEN = '#2b1d3a';
  var PHAN = {
    nen: { ten: 'Màu nền', ds: ['#ffd23f', '#ffb4a2', '#a8e6cf', '#9ad0ec', '#d7b5ff', '#ffe9a8', '#f7a6c8', '#c9e4ff', '#fde6bf', '#b8f2e6'] },
    da: { ten: 'Màu da', ds: ['#ffe0c7', '#f6cfa8', '#e8b48a', '#c98e62', '#8d5a3b'] },
    toc: { ten: 'Kiểu tóc', ds: ['Ngắn', 'Mái bằng', 'Hai búi', 'Đuôi ngựa', 'Xoăn', 'Dài', 'Dựng', 'Búi cao', 'Mái lệch'] },
    mauToc: { ten: 'Màu tóc', ds: ['#2b2230', '#5b3a29', '#8b5a2b', '#e0b040', '#c0392b', '#3b6fb6', '#7b4fa8'] },
    mat: { ten: 'Mắt', ds: ['Tròn', 'Cười', 'Nháy mắt', 'Đeo kính', 'Lấp lánh', 'Hiền'] },
    mieng: { ten: 'Miệng', ds: ['Cười', 'Cười tươi', 'Lè lưỡi', 'Chữ O', 'Mỉm', 'Răng thỏ'] },
    ma: { ten: 'Má hồng', ds: ['Không', 'Có'] },
    ao: { ten: 'Màu áo', ds: ['#c0392b', '#227580', '#ffd23f', '#7b4fa8', '#2f8a57', '#3b6fb6', '#f28c28', '#2b1d3a', '#ffffff'] },
    phu: { ten: 'Phụ kiện', ds: ['Không', 'Mũ len', 'Nơ', 'Tai nghe', 'Mũ quả dưa', 'Hoa mai', 'Mũ tốt nghiệp', 'Vương miện', 'Băng đô'] }
  };
  var KHOA = ['nen', 'da', 'toc', 'mauToc', 'mat', 'mieng', 'ma', 'ao', 'phu'];

  function chuan(c) {
    var o = {};
    c = c && typeof c === 'object' ? c : {};
    KHOA.forEach(function (k) {
      var n = Math.floor(Number(c[k]));
      o[k] = n >= 0 && n < PHAN[k].ds.length ? n : 0;
    });
    return o;
  }
  // cau hinh co dinh theo seed (ma tai khoan / ten) -> moi em co san mot hinh rieng truoc khi tu ghep
  function macDinh(seed) {
    var h = 2166136261, s = String(seed || 'hihan');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    var o = {};
    KHOA.forEach(function (k, j) {
      var x = (h >>> ((j * 3) % 24)) ^ (h >>> 7) ^ j * 2654435761;
      o[k] = Math.abs(x) % PHAN[k].ds.length;
    });
    o.mauToc = o.mauToc % 4; // mac dinh mau toc tu nhien
    o.phu = o.phu % 3 === 0 ? o.phu : 0; // phan lon chua co phu kien
    return o;
  }
  function ngauNhien() {
    var o = {};
    KHOA.forEach(function (k) { o[k] = Math.floor(Math.random() * PHAN[k].ds.length); });
    return o;
  }

  var dem = 0;
  function p(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + VIEN + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"' + (extra || '') + '/>'; }
  function c(cx, cy, r, fill, extra) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + VIEN + '" stroke-width="3"' + (extra || '') + '/>'; }
  function net(d, w) { return '<path d="' + d + '" fill="none" stroke="' + VIEN + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }

  var NGAN = 'M30 58 C27 34 42 21 60 21 C78 21 93 34 90 58 C85 45 75 39 60 40 C46 40 36 45 30 58 Z';
  function tocSau(t, m) {
    switch (t) {
      case 1: return p('M26 60 C25 33 40 19 60 19 C80 19 95 33 94 60 L95 84 L25 84 Z', m);
      case 2: return c(34, 26, 11, m) + c(86, 26, 11, m);
      case 3: return p('M85 38 C104 40 110 68 98 90 C96 72 93 58 84 50 Z', m);
      case 4: return [[30, 44, 10], [36, 30, 11], [50, 21, 11], [66, 20, 11], [81, 28, 11], [90, 43, 10], [28, 58, 8], [92, 58, 8]]
        .map(function (q) { return c(q[0], q[1], q[2], m); }).join('');
      case 5: return p('M24 60 C21 30 40 17 60 17 C80 17 99 30 96 60 L101 106 L19 106 Z', m);
      case 7: return c(60, 15, 11, m);
      default: return '';
    }
  }
  function tocTruoc(t, m) {
    switch (t) {
      case 1: return p('M30 52 C29 31 43 22 60 22 C77 22 91 31 90 52 Z', m);
      case 4: return p('M31 54 C28 36 42 24 60 24 C78 24 92 36 89 54 C80 44 70 40 60 41 C50 40 40 44 31 54 Z', m);
      case 5: return p('M30 56 C29 31 45 21 62 21 C80 21 93 34 90 56 C81 41 67 35 51 39 C41 43 35 48 30 56 Z', m);
      case 6: return p('M30 56 L27 36 L38 39 L39 22 L50 32 L56 15 L64 30 L72 17 L76 33 L87 25 L84 40 L93 38 L90 56 C80 43 40 43 30 56 Z', m);
      case 8: return p('M30 58 C27 33 44 20 62 20 C82 20 95 34 90 58 C86 47 80 41 72 39 C60 45 44 45 30 58 Z', m);
      default: return p(NGAN, m);
    }
  }
  function veMat(t) {
    var d = VIEN;
    switch (t) {
      case 1: return net('M42 62 Q48 55 54 62') + net('M66 62 Q72 55 78 62');
      case 2: return '<circle cx="48" cy="60" r="4.5" fill="' + d + '"/><circle cx="49.6" cy="58.4" r="1.4" fill="#fff"/>' + net('M66 61 Q72 56 78 61');
      case 3: return '<circle cx="48" cy="60" r="3" fill="' + d + '"/><circle cx="72" cy="60" r="3" fill="' + d + '"/>' +
        '<circle cx="48" cy="60" r="9" fill="rgba(255,255,255,.35)" stroke="' + d + '" stroke-width="3"/><circle cx="72" cy="60" r="9" fill="rgba(255,255,255,.35)" stroke="' + d + '" stroke-width="3"/>' + net('M57 60 L63 60');
      case 4: return '<circle cx="48" cy="60" r="6" fill="' + d + '"/><circle cx="72" cy="60" r="6" fill="' + d + '"/>' +
        '<circle cx="50.2" cy="57.6" r="2.2" fill="#fff"/><circle cx="74.2" cy="57.6" r="2.2" fill="#fff"/><circle cx="46.4" cy="62.4" r="1" fill="#fff"/><circle cx="70.4" cy="62.4" r="1" fill="#fff"/>';
      case 5: return net('M42 60 Q48 64 54 60') + net('M66 60 Q72 64 78 60');
      default: return '<circle cx="48" cy="60" r="4.5" fill="' + d + '"/><circle cx="72" cy="60" r="4.5" fill="' + d + '"/>' +
        '<circle cx="49.6" cy="58.4" r="1.4" fill="#fff"/><circle cx="73.6" cy="58.4" r="1.4" fill="#fff"/>';
    }
  }
  function veMieng(t) {
    switch (t) {
      case 1: return p('M50 73 Q60 88 70 73 Z', '#8a2b2b');
      case 2: return net('M51 74 Q60 82 69 74') + '<path d="M56 78 Q56 86 61 86 Q66 86 65 78 Z" fill="#ff7b8a" stroke="' + VIEN + '" stroke-width="2.5" stroke-linejoin="round"/>';
      case 3: return '<ellipse cx="60" cy="77" rx="4" ry="4.6" fill="#8a2b2b" stroke="' + VIEN + '" stroke-width="2.5"/>';
      case 4: return net('M54 76 Q60 80 66 76');
      case 5: return p('M50 73 Q60 86 70 73 Z', '#8a2b2b') + '<rect x="55.5" y="73" width="9" height="5.5" rx="1" fill="#fff" stroke="' + VIEN + '" stroke-width="2"/>';
      default: return net('M51 74 Q60 83 69 74');
    }
  }
  function vePhu(t, mauAo) {
    switch (t) {
      case 1: return p('M27 48 C27 22 43 13 60 13 C77 13 93 22 93 48 Z', '#c0392b') + p('M25 44 L95 44 L95 52 L25 52 Z', '#fff3c4') + c(60, 11, 6, '#fff3c4');
      case 2: return p('M80 26 L70 18 L70 34 Z', '#ff6f91') + p('M80 26 L90 18 L90 34 Z', '#ff6f91') + c(80, 26, 3.5, '#ffd23f');
      case 3: return net('M28 60 C26 22 94 22 92 60', 5) + p('M22 52 h10 v18 h-10 Z', mauAo === 7 ? '#c0392b' : '#2b1d3a') + p('M88 52 h10 v18 h-10 Z', mauAo === 7 ? '#c0392b' : '#2b1d3a');
      case 4: return p('M31 40 C31 21 45 15 60 15 C75 15 89 21 89 40 Z', '#c0392b') + net('M60 16 L60 40', 2) + net('M33 34 C45 31 75 31 87 34', 2) + c(60, 13, 4.5, '#ffd23f');
      case 5: return [0, 72, 144, 216, 288].map(function (g) {
        var r = g * Math.PI / 180, x = 82 + Math.cos(r) * 6.5, y = 28 + Math.sin(r) * 6.5;
        return c(x.toFixed(1), y.toFixed(1), 5, '#ffd23f', ' stroke-width="2"');
      }).join('') + c(82, 28, 3, '#e9a23b', ' stroke-width="2"');
      case 6: return p('M26 26 L60 12 L94 26 L60 40 Z', VIEN) + p('M42 32 L42 42 C50 46 70 46 78 42 L78 32 L60 40 Z', VIEN) + net('M88 28 L88 44', 2.5) + c(88, 46, 3, '#ffd23f', ' stroke-width="2"');
      case 7: return p('M38 30 L42 12 L51 24 L60 9 L69 24 L78 12 L82 30 Z', '#ffd23f') + c(60, 21, 2.5, '#c0392b', ' stroke-width="1.5"');
      case 8: return p('M30 40 C44 33 76 33 90 40 L90 47 C76 40 44 40 30 47 Z', '#c0392b') + c(60, 37, 4, '#ffd23f', ' stroke-width="2"');
      default: return '';
    }
  }

  function ve(cfg, o) {
    var x = chuan(cfg);
    o = o || {};
    var co = o.co || 48, id = 'hdd' + (++dem);
    var da = PHAN.da.ds[x.da], m = PHAN.mauToc.ds[x.mauToc], ao = PHAN.ao.ds[x.ao];
    var nhan = o.nhan ? ' role="img" aria-label="' + String(o.nhan).replace(/[&<>"]/g, '') + '"' : ' aria-hidden="true"';
    return '<svg class="hdd" viewBox="0 0 120 120" width="' + co + '" height="' + co + '"' + nhan + ' focusable="false">' +
      '<defs><clipPath id="' + id + '"><circle cx="60" cy="60" r="58"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')">' +
        '<rect width="120" height="120" fill="' + PHAN.nen.ds[x.nen] + '"/>' +
        '<circle cx="18" cy="22" r="7" fill="#fff" opacity=".35"/><circle cx="100" cy="96" r="10" fill="#fff" opacity=".25"/>' +
        tocSau(x.toc, m) +
        p('M52 76 L68 76 L68 94 L52 94 Z', da) +
        p('M16 126 C18 100 36 89 60 89 C84 89 102 100 104 126 Z', ao) +
        net('M50 90 Q60 99 70 90', 2.5) +
        c(31, 62, 6, da) + c(89, 62, 6, da) +
        '<ellipse cx="60" cy="58" rx="30" ry="32" fill="' + da + '" stroke="' + VIEN + '" stroke-width="3"/>' +
        tocTruoc(x.toc, m) +
        veMat(x.mat) + veMieng(x.mieng) +
        (x.ma ? '<ellipse cx="39" cy="71" rx="5.5" ry="3.4" fill="#ff7b7b" opacity=".55"/><ellipse cx="81" cy="71" rx="5.5" ry="3.4" fill="#ff7b7b" opacity=".55"/>' : '') +
        vePhu(x.phu, x.ao) +
      '</g>' +
      '<circle cx="60" cy="60" r="58" fill="none" stroke="' + VIEN + '" stroke-width="4"/>' +
    '</svg>';
  }

  window.HinhDaiDien = { PHAN: PHAN, KHOA: KHOA, ve: ve, chuan: chuan, macDinh: macDinh, ngauNhien: ngauNhien };
})();
