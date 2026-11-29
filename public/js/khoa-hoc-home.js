/* Trang chủ — thẻ "📚 Bài tập hôm nay" (học sinh đã đăng nhập và đã vào lớp).
   Lấy buổi học gần nhất của lớp (ngày ≤ hôm nay) từ GET /api/khoa-hoc/hom-nay: từng bài tập đã làm / chưa làm,
   cộng số bài của các buổi trước còn chưa xong; bấm để mở /khoa-hoc. Không có lớp / chưa có buổi nào → ẩn thẻ.
   Dùng lại kiểu thẻ "assign-card" của app.js (style.css) — không sửa app.js. Không phát âm thanh. */
(function () {
  'use strict';
  var box = document.getElementById('khhCard');
  if (!box) return;
  var daTai = '', dang = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function token() {
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; }
  }
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function ngay(k) { var d = new Date(k + 'T00:00:00Z'); return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }
  function xong(bt) { return ['xong', 'muon', 'cho', 'cham'].indexOf(bt.tt) >= 0; }
  function chu(bt) {
    if (bt.tt === 'cham') return ['is-done', 'Đã chấm ' + String(bt.diem).replace('.', ',') + '/10'];
    if (bt.tt === 'cho') return ['is-late', 'Chờ cô chấm'];
    if (bt.tt === 'xong' || bt.tt === 'muon') return ['is-done', bt.loai === 'sbt-web' && bt.diem != null ? 'Xong · ' + String(bt.diem).replace('.', ',') + '/10' : 'Đã làm'];
    if (bt.tt === 'lam-lai') return ['is-overdue', 'Làm lại'];
    if (bt.tt === 'qua-han') return ['is-overdue', 'Quá hạn'];
    if (bt.tt === 'nhap') return ['is-todo', 'Còn nộp phiếu'];
    return ['is-todo', 'Chưa làm'];
  }

  function ve(d) {
    if (!d || !d.lop) { box.hidden = true; box.innerHTML = ''; return; }
    if (!d.buoi) { // em da vao lop nhung co chua tao buoi hoc nao
      box.innerHTML = '<div class="assign-head"><div><h2>📚 Khóa học của tôi</h2><p>Lớp <b>' + esc(d.lop.ten || '') + '</b> chưa có buổi học nào. Khi cô ghi buổi học và giao bài tập, em sẽ thấy ở đây.</p></div></div>' +
        '<a class="btn btn-ghost khh-mo" href="/khoa-hoc">Mở Khóa học của tôi →</a>';
      box.hidden = false; return;
    }
    var b = d.buoi;
    var con = b.bt.filter(function (x) { return !xong(x); }).length;
    var bai = b.bai.map(function (x) { return x.cap + ' · Bài ' + x.so; }).join(', ');
    var tieuDe = b.ngay === d.homNay ? 'Bài tập hôm nay' : 'Bài tập buổi ' + ngay(b.ngay);
    var html = '<div class="assign-head"><div><h2>📚 ' + esc(tieuDe) + '</h2><p>' +
      (bai ? 'Đã học: ' + esc(bai) + '. ' : '') +
      (!b.bt.length ? 'Buổi này không có bài tập về nhà.' : con ? 'Còn <b>' + con + '</b>/' + b.bt.length + ' bài chưa xong.' : 'Em đã làm hết bài tập buổi này. Giỏi lắm! 🎉') +
      '</p></div></div>';
    if (b.bt.length) {
      html += '<ul class="khh-ds">' + b.bt.map(function (x) {
        var c = chu(x);
        return '<li class="khh-muc"><span class="khh-dau" aria-hidden="true">' + (xong(x) ? '✓' : '○') + '</span>' +
          '<span class="khh-ten">' + esc(x.ten) + '</span><span class="assign-chip ' + c[0] + '">' + esc(c[1]) + '</span></li>';
      }).join('') + '</ul>';
    }
    if (d.cuChua) html += '<p class="khh-cu">⚠ Còn ' + d.cuChua + ' bài của buổi trước chưa xong.</p>';
    html += '<a class="btn ' + (con || d.cuChua ? 'btn-primary' : 'btn-ghost') + ' khh-mo" href="/khoa-hoc">Mở Khóa học của tôi →</a>';
    box.innerHTML = html;
    box.hidden = false;
  }

  function tai() {
    var t = token();
    if (!t) { daTai = ''; ve(null); return; }
    if (dang) return;
    dang = true;
    fetch('/api/khoa-hoc/hom-nay', { headers: { Authorization: 'Bearer ' + t } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { daTai = t; ve(d); })
      .catch(function () { /* mang loi: giu nguyen */ })
      .then(function () { dang = false; });
  }

  function khoiDong() {
    tai();
    // đăng nhập / đăng xuất trên trang → token đổi thì tải lại (đọc localStorage rất nhẹ)
    setInterval(function () { if (token() !== daTai && !dang) tai(); }, 3000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tai(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', khoiDong);
  else khoiDong();
})();
