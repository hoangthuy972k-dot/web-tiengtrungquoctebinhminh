/* /lop-hoc: lop sap khai giang + cam nhan hoc vien do co dien o /admin tab "🎓 Lớp của cô" (GET /api/lop-hoc). */
(function () {
  'use strict';
  var ZALO = 'https://zalo.me/0377527486';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ngay(k) { var p = k.split('-'); return Number(p[2]) + '/' + Number(p[1]) + '/' + p[0]; }
  function dong(nhan, v) { return v ? '<div><dt>' + nhan + '</dt><dd>' + esc(v) + '</dd></div>' : ''; }
  var cap = (/[?&]cap=([a-z0-9]+)/.exec(location.search) || [])[1] || '';

  fetch('/api/lop-hoc').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    if (d.loiGioi) { $('lhLoi').textContent = d.loiGioi; $('lhLoi').hidden = false; }
    var ds = d.lop.slice().sort(function (a, b) { return (b.cap === cap && !!cap) - (a.cap === cap && !!cap); });
    $('lhLop').innerHTML = ds.length ? ds.map(function (l, i) {
      var hop = cap && l.cap === cap;
      return '<article class="lh-the' + (hop ? ' is-hop' : '') + '">' + (hop ? '<p class="lh-nhan">Hợp với kết quả kiểm tra của em</p>' : '') +
        '<h3>' + esc(l.ten) + '</h3>' +
        '<dl>' + dong(l.daMo ? 'Đã khai giảng' : 'Khai giảng', l.khaiGiang ? ngay(l.khaiGiang) : 'Cô sẽ báo ngày khi đủ lớp') + dong('Lịch học', l.lich) + dong('Học ở đâu', l.hinhThuc) +
          dong('Học phí', l.hocPhi || 'Nhắn cô để hỏi') + dong('Số chỗ', l.cho) + '</dl>' +
        (l.ghiChu ? '<p class="lh-mota">' + esc(l.ghiChu) + '</p>' : '') +
        '<button type="button" class="lh-nut" data-dk="' + i + '">' + (l.daMo ? 'Hỏi cô về lớp này' : 'Đăng ký qua Zalo') + '</button><p class="lh-tb" role="status"></p></article>';
    }).join('') : '<p class="lh-cho">Hiện chưa có lịch lớp mới. Em nhắn Zalo, cô báo khi có lớp hợp với em.</p>';
    $('lhLop').addEventListener('click', function (e) {
      var b = e.target.closest('[data-dk]');
      if (!b) return;
      var l = ds[+b.getAttribute('data-dk')], tb = b.nextElementSibling, loi = 'Em chào cô, em muốn hỏi về lớp ' + l.ten + (l.khaiGiang && !l.daMo ? ' khai giảng ' + ngay(l.khaiGiang) : '') + ' ạ.';
      window.open(ZALO, '_blank', 'noopener');
      var tay = function () { tb.textContent = 'Em nhắn cô câu này nhé: “' + loi + '”'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(loi).then(function () { tb.textContent = 'Đã chép sẵn lời nhắn, em dán vào Zalo rồi gửi cho cô: “' + loi + '”'; }, tay);
      else tay();
    });
    if (d.camNhan.length) {
      $('lhCn').innerHTML = d.camNhan.map(function (c) { return '<figure><blockquote>' + esc(c.nd) + '</blockquote><figcaption><b>' + esc(c.ten) + '</b>' + (c.lop ? ' · ' + esc(c.lop) : '') + '</figcaption></figure>'; }).join('');
      $('lhCnKhu').hidden = false;
    }
  }).catch(function () { $('lhLop').innerHTML = '<p class="lh-cho">Chưa tải được lịch lớp. Em tải lại trang, hoặc nhắn Zalo cho cô.</p>'; });
})();
