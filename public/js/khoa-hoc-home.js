/* Trang chủ — bài tập "📚 Khóa học của tôi" (học sinh đã đăng nhập và đã vào lớp).
   Lấy buổi học gần nhất của lớp (ngày ≤ hôm nay) từ GET /api/khoa-hoc/hom-nay: từng bài tập đã làm / chưa làm,
   cộng số bài của các buổi trước còn chưa xong.
   2026-11-29: gộp vào thẻ "Lớp của em" (#assignCard do app.js vẽ): app.js gọi window.HyvKhh.items() để lấy các dòng
   bài tập (cùng kiểu dòng .assign-item), file này báo "khh:data" khi dữ liệu đổi. Khi thẻ lớp chưa có
   (app.js chưa tải xong /api/class/me hoặc lỗi) thì vẫn vẽ thẻ riêng #khhCard như cũ. Không phát âm thanh. */
(function () {
  'use strict';
  var box = document.getElementById('khhCard');
  if (!box) return;
  var daTai = '', dang = false, luot = 0, duLieu = null, chuoiCu = '';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function token() {
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; }
  }
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function ngay(k) { var d = new Date(k + 'T00:00:00Z'); return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }
  function xong(bt) { return ['xong', 'muon', 'cho', 'cham'].indexOf(bt.tt) >= 0; }
  function quaHan(bt) { return bt.tt === 'qua-han' || bt.tt === 'lam-lai'; }
  function chu(bt) {
    if (bt.tt === 'cham') return ['is-done', '✅ Đã chấm ' + String(bt.diem).replace('.', ',') + '/10'];
    if (bt.tt === 'cho') return ['is-late', '🕘 Chờ cô chấm'];
    if (bt.tt === 'xong' || bt.tt === 'muon') return ['is-done', bt.loai === 'sbt-web' && bt.diem != null ? '✅ Xong · ' + String(bt.diem).replace('.', ',') + '/10' : '✅ Đã làm'];
    if (bt.tt === 'lam-lai') return ['is-overdue', '🔁 Làm lại'];
    if (bt.nhap) return bt.tt === 'qua-han' ? ['is-overdue', '⚠️ Quá hạn · đang làm ' + bt.nhap.so + '/' + bt.nhap.tong] : ['is-todo', '✏️ Đang làm ' + bt.nhap.so + '/' + bt.nhap.tong + ' câu'];
    if (bt.tt === 'qua-han') return ['is-overdue', '⚠️ Quá hạn'];
    if (bt.tt === 'nhap') return ['is-todo', '📝 Còn nộp phiếu'];
    return ['is-todo', '⏳ Chưa làm'];
  }
  // han nop = het ngay (gio VN)
  function hanMs(k) { return Date.parse(k + 'T23:59:59+07:00') || 0; }
  function hanChu(bt) {
    if (!bt.han) return '';
    var h = 'Hạn ' + ngay(bt.han);
    if (xong(bt)) return h;
    var vn = function (ms) { return Math.floor((ms + 7 * 3600000) / 86400000); };
    var con = vn(hanMs(bt.han)) - vn(Date.now());
    if (con < 0) return h + ' · quá hạn ' + (-con) + ' ngày';
    if (con === 0) return 'Hạn hôm nay';
    if (con === 1) return 'Hạn ngày mai (' + ngay(bt.han) + ')';
    return h + ' · còn ' + con + ' ngày';
  }
  // Bai web giao nhieu phan: tung phan la 1 o bam (✓ = da xong) — bam la mo thang phan do
  function phanHtml(x) {
    var ds = x.phanDs;
    if (!ds || ds.length < 2) return '';
    var xongN = ds.filter(function (p) { return p.ok; }).length;
    return '<div class="assign-parts"><span class="assign-parts-label">Cần làm <b>' + xongN + '/' + ds.length + ' phần</b>:</span>' +
      ds.map(function (p) {
        return '<a class="assign-part' + (p.ok ? ' is-ok' : '') + '" href="' + esc(p.link) + '">' + (p.ok ? '✓ ' : '') + esc(p.ten) + '</a>';
      }).join('') + '</div>';
  }
  // Mot dong bai tap — cung kieu dong "bai giao" cua app.js (.assign-item), mot nut hanh dong
  function dong(x, b) {
    var c = chu(x), da = xong(x);
    var web = x.loai === 'bai-web' || x.loai === 'sbt-web';
    var de = x.loai === 'de-on';
    var href = web && x.link && !da ? x.link : '/khoa-hoc' + (de ? '#de-' + x.id : '');
    var nut = da ? 'Xem lại' : x.nhap ? 'Làm tiếp →' : web || (de && x.tt !== 'lam-lai') ? 'Làm bài →' : x.tt === 'lam-lai' ? 'Làm lại →' : 'Nộp bài →';
    return '<li class="assign-item khh-item ' + c[0] + '"><div class="assign-item-main">' +
      '<div class="assign-item-top"><span class="assign-session">📚 Buổi ' + esc(ngay(b.ngay)) + '</span>' +
        '<span class="assign-chip ' + c[0] + '">' + esc(c[1]) + '</span><span class="assign-due">' + esc(hanChu(x)) + '</span></div>' +
      '<div class="assign-title">' + esc(x.ten) + '</div>' + phanHtml(x) + '</div>' +
      '<a class="btn ' + (da ? 'btn-ghost' : 'btn-primary') + ' khh-go" href="' + esc(href) + '">' + nut + '</a></li>';
  }

  // Cho app.js: { open: [{qua, han, html}], done: [html], cuChua } hoac null (chua co du lieu / khong co lop)
  function items() {
    var d = duLieu;
    if (!d || !d.lop) return null;
    var b = d.buoi, mo = [], da = [];
    ((b && b.bt) || []).forEach(function (x) {
      if (xong(x)) da.push(dong(x, b));
      else mo.push({ qua: quaHan(x), han: hanMs(x.han), html: dong(x, b) });
    });
    return { open: mo, done: da, cuChua: d.cuChua || 0 };
  }
  // Cho on-hom-nay.js: bai co giao chua xong — qua han truoc, roi han gan nhat. Bai web: link mo thang phan chua lam
  function baiCo() {
    var d = duLieu;
    if (!d || !d.lop || !d.buoi) return null;
    var ds = (d.buoi.bt || []).filter(function (x) { return !xong(x); }).map(function (x) {
      var web = x.loai === 'bai-web' || x.loai === 'sbt-web';
      var tiep = (x.phanDs || []).filter(function (p) { return !p.ok; })[0];
      return { ten: x.ten, han: hanChu(x), qua: quaHan(x), hanMs: hanMs(x.han), phan: tiep ? tiep.ten : '',
        link: web && x.link ? x.link : '/khoa-hoc' + (x.loai === 'de-on' ? '#de-' + x.id : ''), nut: x.nhap ? 'Làm tiếp bài cô giao' : web || (x.loai === 'de-on' && x.tt !== 'lam-lai') ? 'Làm bài cô giao' : x.tt === 'lam-lai' ? 'Làm lại' : 'Nộp bài' };
    }).sort(function (a, b) { return (b.qua - a.qua) || (a.hanMs - b.hanMs); });
    return { ds: ds, cuChua: d.cuChua || 0 };
  }
  // Dai lo trinh nho (buoi k/N, buoi toi, bai can bu) cho the "Lop cua em" — '' khi lop chua co lo trinh
  function ltHtml() {
    var d = duLieu, x = d && d.lt;
    if (!x) return '';
    var pt = Math.min(100, Math.round(x.so / x.tong * 100));
    var toi = x.homNayHoc ? 'Hôm nay lớp có buổi học' + (x.gio ? ' · ' + esc(x.gio) : '') :
      x.toiNgay ? 'Buổi tới: ' + esc(ngay(x.toiNgay)) + (x.gio ? ' · ' + esc(x.gio) : '') : x.so >= x.tong ? '🎓 Lớp đã học đủ lộ trình' : '';
    return '<a class="khh-lt" href="/khoa-hoc"><span class="khh-lt-so"><b>' + x.so + '</b>/' + x.tong + '<small>buổi</small></span>' +
      '<span class="khh-lt-giua"><span class="khh-lt-thanh"><i style="width:' + pt + '%"></i></span>' +
      '<span class="khh-lt-chu">' + (toi ? '<b>' + toi + '</b>' : '') + (x.toi && !x.homNayHoc ? ' — ' + esc(x.toi.length > 60 ? x.toi.slice(0, 58) + '…' : x.toi) : '') + '</span>' +
      (x.vang ? '<span class="khh-lt-bu">🩹 ' + x.vang + ' buổi vắng cần học bù</span>' : '') + '</span>' +
      '<span class="khh-lt-mui" aria-hidden="true">›</span></a>';
  }
  // app.js goi khi em vua doi / roi lop
  function taiLai() { luot++; dang = false; nhan(null); tai(); }
  window.HyvKhh = { items: items, baiCo: baiCo, taiLai: taiLai, ltHtml: ltHtml };

  function theLop() {
    var t = document.getElementById('assignCard');
    // ca luc the do dang hien "Em la ai trong lop?" / nhap ma lop: truoc day the nay de len tren, che mat (2026-12-14)
    return t && !t.hidden;
  }

  // The rieng: chi khi the "Lop cua em" cua app.js chua hien
  function ve() {
    var d = duLieu;
    if (!d || !d.lop || theLop()) { box.hidden = true; box.innerHTML = ''; box.classList.remove('co-viec'); return; }
    var it = items();
    var html = '<div class="assign-head"><div><p class="lop-eyebrow">Lớp của em</p><h2>Lớp ' + esc(d.lop.ten || '') + '</h2></div></div>' + ltHtml();
    if (!d.buoi) html += '<p class="assign-empty">Lớp chưa có buổi học nào. Khi cô ghi buổi học và giao bài tập, em sẽ thấy ở đây.</p>';
    else if (it.open.length) html += '<ol class="assign-list">' + it.open.sort(function (x, y) { return (y.qua - x.qua) || (x.han - y.han); }).map(function (r) { return r.html; }).join('') + '</ol>';
    if (it.cuChua) html += '<p class="khh-cu">⚠ Còn ' + it.cuChua + ' bài của các buổi học trước chưa xong.</p>';
    html += '<div class="lop-foot">' + (d.buoi && !it.open.length ? '<span class="lop-xong">' + (it.done.length ? 'Em đã làm hết bài tập 🎉' : 'Buổi này không có bài tập về nhà.') + '</span>' : '') +
      '<a class="lop-khh" href="/ban-lop">👥 Bạn cùng lớp</a><a class="lop-khh lop-khh-2" href="/khoa-hoc">Mở Khóa học của tôi →</a></div>';
    box.innerHTML = html;
    box.classList.toggle('co-viec', it.open.length > 0);
    box.hidden = false;
  }

  function nhan(d) {
    duLieu = d;
    var s = JSON.stringify(d || null);
    var doi = s !== chuoiCu;
    chuoiCu = s;
    ve();
    if (doi) { try { document.dispatchEvent(new CustomEvent('khh:data')); } catch (e) { /* bo qua */ } }
  }

  function tai() {
    var t = token();
    if (!t) { daTai = ''; nhan(null); return; }
    if (dang) return;
    dang = true;
    var l = luot; // doi lop giua chung -> bo cau tra loi cu
    fetch('/api/khoa-hoc/hom-nay', { headers: { Authorization: 'Bearer ' + t } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (l !== luot) return; daTai = t; nhan(d); })
      .catch(function () { /* mang loi: giu nguyen */ })
      .then(function () { if (l === luot) dang = false; });
  }

  function khoiDong() {
    tai();
    // the lop cua app.js hien / an -> an / hien the rieng
    var lop = document.getElementById('assignCard');
    if (lop && window.MutationObserver) new MutationObserver(ve).observe(lop, { attributes: true, attributeFilter: ['class', 'hidden'] });
    // đăng nhập / đăng xuất trên trang → token đổi thì tải lại (đọc localStorage rất nhẹ)
    setInterval(function () { if (token() !== daTai && !dang) tai(); }, 3000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tai(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', khoiDong);
  else khoiDong();
})();
