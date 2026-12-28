/* Bạn cùng lớp (/ban-lop) — máy chủ ban-lop.js, GET /api/ban-lop:
   { lop: { ten, siSo, daHoc } | null, ds: [{ ma, ten, cap, chuoi, saoTuan, baiHoc, homNay, laEm }] }
   Thẻ mỗi bạn: chữ cái đầu tên gọi trong vòng tròn màu, cấp đang học, 🔥 chuỗi ngày, ⭐ sao tuần, 📘 bài đã học.
   Bấm thẻ -> hộp nhỏ: số liệu + nút "Tặng lời chúc" (Cây chúc Tết). Không có ô nhắn tin. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var MAU = ['#c0392b', '#227580', '#7b4fa8', '#d9822b', '#2f8a57', '#b8336a', '#3b6fb6', '#8a6a1f'];
  var DS = [];

  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function goi(ten) { var p = String(ten || '').trim().split(/\s+/); return p[p.length - 1] || 'Bạn'; }
  function chuDau(ten) { return goi(ten).charAt(0).toUpperCase(); }
  function mau(ma) { var h = 0; for (var i = 0; i < ma.length; i++) h = (h * 31 + ma.charCodeAt(i)) >>> 0; return MAU[h % MAU.length]; }

  function veDau(d) {
    var lop = d.lop;
    $('blLop').textContent = '👥 Lớp ' + lop.ten;
    var n = lop.daHoc, si = lop.siSo;
    $('blHom').innerHTML = n === si && si > 1 ? '🎉 Cả lớp <b>' + si + '/' + si + '</b> bạn đã học hôm nay!'
      : n ? 'Hôm nay <b>' + n + '/' + si + '</b> bạn đã học' + (d.ds.some(function (x) { return x.laEm && !x.homNay; }) ? ' — còn em nữa thôi, vào học vài phút nhé!' : '.')
      : 'Hôm nay lớp chưa ai học. Em mở hàng đầu tiên nhé!';
    // hang den long: moi ban 1 chiec, ban da hoc hom nay thi den sang
    $('blDen').innerHTML = d.ds.map(function (x) { return '<span class="bl-den-o' + (x.homNay ? ' is-sang' : '') + (x.laEm ? ' is-em' : '') + '"></span>'; }).join('');
  }

  function soHtml(x) {
    return '<span title="Chuỗi ngày học liên tiếp"><b>🔥 ' + x.chuoi + '</b> ngày</span>' +
      '<span title="Sao tuần này"><b>⭐ ' + x.saoTuan + '</b> sao</span>' +
      '<span title="Số bài đã học"><b>📘 ' + x.baiHoc + '</b> bài</span>';
  }

  // hinh dai dien tu ghep (hinh-dai-dien.js) — chua ghep thi hinh mac dinh theo hat (giong thanh tren cua ban do)
  function anh(x, co) { return window.HinhDaiDien ? HinhDaiDien.ve(x.hdd || HinhDaiDien.macDinh(x.hat || x.ma), { co: co }) : esc(chuDau(x.ten)); }
  function tenHien(x) { return x.bietDanh || x.ten; }

  function veLuoi() {
    $('blLuoi').innerHTML = DS.map(function (x, i) {
      return '<button type="button" class="bl-the' + (x.laEm ? ' is-em' : '') + (x.homNay ? ' is-hoc' : '') + '" data-i="' + i + '" aria-label="' +
        esc((x.laEm ? 'Em — ' : '') + tenHien(x) + (x.bietDanh ? ' (' + x.ten + ')' : '') + (x.homNay ? ', hôm nay đã học' : ', hôm nay chưa học')) + '">' +
        '<span class="bl-anh' + (window.HinhDaiDien ? ' co-hdd' : '') + '" style="--mau:' + mau(x.ma) + '" aria-hidden="true">' + anh(x, 52) + (x.homNay ? '<i class="bl-cham"></i>' : '') + '</span>' +
        (x.laEm ? '<span class="bl-em">Em</span>' : '') + '<span class="bl-ten">' + esc(tenHien(x)) + (x.bietDanh ? '<small>' + esc(x.ten) + '</small>' : '') + '</span>' +
        (x.cap ? '<span class="bl-cap">' + esc(x.cap) + '</span>' : '<span class="bl-cap is-trong">Chưa chọn cấp</span>') +
        '<span class="bl-so">' + soHtml(x) + '</span>' +
        '<span class="bl-trang">' + (x.homNay ? '✓ Hôm nay đã học' : 'Hôm nay chưa học') + '</span>' +
      '</button>';
    }).join('');
  }

  var truoc = null;
  function moThe(i) {
    var x = DS[i];
    if (!x) return;
    truoc = document.activeElement;
    var a = $('blMoAnh');
    a.innerHTML = anh(x, 92);
    a.classList.toggle('co-hdd', !!window.HinhDaiDien);
    a.style.setProperty('--mau', mau(x.ma));
    $('blMoTen').textContent = (x.laEm ? tenHien(x) + ' (em)' : tenHien(x)) + (x.bietDanh ? ' · ' + x.ten : '');
    $('blMoCap').textContent = x.cap ? 'Đang học ' + x.cap : 'Chưa chọn cấp đang học';
    $('blMoSo').innerHTML =
      '<li><b>🔥 ' + x.chuoi + '</b><span>ngày học liên tiếp</span></li>' +
      '<li><b>⭐ ' + x.saoTuan + '</b><span>sao tuần này</span></li>' +
      '<li><b>📘 ' + x.baiHoc + '</b><span>bài đã học</span></li>';
    var g = goi(x.ten);
    $('blMoLoi').textContent = x.laEm
      ? (x.homNay ? 'Hôm nay em đã học rồi, giỏi lắm! Mai nhớ quay lại giữ chuỗi nhé.' : 'Hôm nay em chưa học — vào học vài phút để đèn của em sáng lên nhé.')
      : x.chuoi >= 7 ? g + ' đã học ' + x.chuoi + ' ngày liền rồi — gửi một lời chúc cổ vũ bạn nhé!'
      : x.homNay ? g + ' đã học hôm nay. Em có muốn chúc bạn một câu tiếng Trung không?'
      : 'Hôm nay ' + g + ' chưa học. Một lời chúc nhỏ có thể làm bạn muốn vào học đấy!';
    $('blMoNut').innerHTML = x.laEm
      ? '<a class="bl-nut" href="/">📚 Học tiếp</a><a class="bl-nut bl-nut-phu" href="/tai-khoan">🎨 Đổi hình</a>'
      : '<a class="bl-nut" href="/cay-chuc">🧧 Tặng lời chúc</a>';
    $('blMo').hidden = false;
    $('blMoDong').focus();
  }
  function dongMo() {
    $('blMo').hidden = true;
    if (truoc && truoc.focus) truoc.focus();
  }

  function thongBao(html) {
    $('blHom').innerHTML = html;
    $('blLuoi').innerHTML = '';
    $('blDen').innerHTML = '';
  }

  function tai() {
    if (!token()) { thongBao('👋 <a href="/?ve=' + encodeURIComponent('/ban-lop') + '#dang-nhap">Đăng nhập</a> để xem các bạn cùng lớp.'); return; }
    fetch('/api/ban-lop', { headers: { Authorization: 'Bearer ' + token() } }).then(function (r) {
      if (r.status === 401) throw { dn: 1 };
      if (!r.ok) throw {};
      return r.json();
    }).then(function (d) {
      if (!d.lop) { thongBao('🏫 Em chưa vào lớp nào trên Hi Hán. Nhờ thầy cô thêm em vào lớp, hoặc vào <a href="/khoa-hoc">Khóa học của tôi</a> để tham gia lớp.'); return; }
      DS = d.ds || [];
      veDau(d);
      veLuoi();
    }).catch(function (e) {
      if (e && e.dn) thongBao('👋 <a href="/?ve=' + encodeURIComponent('/ban-lop') + '#dang-nhap">Đăng nhập</a> để xem các bạn cùng lớp.');
      else thongBao('Chưa tải được danh sách lớp — em thử tải lại trang nhé.');
    });
  }

  $('blLuoi').addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-i]');
    if (t) moThe(+t.getAttribute('data-i'));
  });
  $('blMoDong').addEventListener('click', dongMo);
  $('blMo').addEventListener('click', function (e) { if (e.target === $('blMo')) dongMo(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('blMo').hidden) dongMo(); });
  tai();
})();
