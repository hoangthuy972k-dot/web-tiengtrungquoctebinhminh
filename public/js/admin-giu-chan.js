/* Trang Bao cao — tab "📈 Giữ chân": hoc sinh co quay lai khong, dang nghi bao lau, hay dung o buoc nao cua bai.
   Du lieu: GET /api/admin/giu-chan (xem giu-chan.js) — chi so tong hop, khong co ten hoc sinh.
   admin.js khong biet tab nay: theo doi class "active" cua nut tab data-tab="gc" de hien / an khung (giong tab bct). */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw';
  var S = { d: null, dang: false, loi: '' };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function hop() { return $('#trGiuChan'); }
  function nutTab() { return $('.tr-tab[data-tab="gc"]'); }
  function dangMo() { var b = nutTab(); return !!(b && b.classList.contains('active')); }
  function so(n) { return n == null ? '—' : Number(n).toLocaleString('vi-VN'); }
  function pt(a, b) { return b ? Math.round(100 * a / b) : null; }

  function tai(moi) {
    if (!pw()) return Promise.resolve();
    S.dang = true; S.loi = '';
    if (dangMo()) ve();
    return fetch('/api/admin/giu-chan' + (moi ? '?moi=1' : ''), { headers: { 'X-Admin-Password': pw() } })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 401) throw new Error('Sai mật khẩu quản trị — đăng nhập lại nhé.');
          if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ.');
          return j;
        });
      })
      .then(function (d) { S.d = d; })
      .catch(function (e) { S.loi = e.message || 'Không kết nối được máy chủ.'; })
      .then(function () { S.dang = false; ve(); });
  }

  function thanh(p, cls) { // thanh ngang nho cho 1 ti le
    var w = p == null ? 0 : Math.max(0, Math.min(100, p));
    return '<span class="gc-thanh' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><i style="width:' + w + '%"></i></span>';
  }
  function oTiLe(a, du, nhan) {
    if (!du) return '<td class="gc-so" data-n="' + nhan + '"><span class="tr-muted">chưa đủ ngày</span></td>';
    var p = pt(a, du);
    return '<td class="gc-so" data-n="' + nhan + '"><span class="gc-gt"><b>' + p + '%</b> <span class="tr-muted">(' + a + '/' + du + ')</span></span>' + thanh(p) + '</td>';
  }

  function veTuan(d) {
    var co = d.tuans.some(function (t) { return t.moi; });
    var h = '<h3 class="gc-h3">3. Tài khoản mới có quay lại không?</h3>' +
      '<p class="tr-hint">Mỗi dòng là những em tạo tài khoản trong tuần đó. <b>Hôm sau</b> = ngày ngay sau hôm tạo tài khoản em có học. ' +
      '<b>Tuần thứ hai</b> = em có học ít nhất 1 ngày trong khoảng 7–13 ngày sau khi tạo tài khoản. Tuần mới quá thì ghi “chưa đủ ngày”.</p>';
    if (!co) return h + '<p class="admin-empty">8 tuần qua chưa có tài khoản mới.</p>';
    return h + '<div class="admin-table-wrap"><table class="admin-table gc-table"><thead><tr>' +
      '<th>Tuần tạo tài khoản</th><th>Tài khoản mới</th><th>Học ngay hôm đầu</th><th>Quay lại hôm sau</th><th>Còn học tuần thứ hai</th>' +
      '</tr></thead><tbody>' + d.tuans.map(function (t, i) {
        return '<tr' + (t.moi ? '' : ' class="gc-tr-trong"') + '><td class="gc-tuan">' + (i === 0 ? 'Tuần này' : i === 1 ? 'Tuần trước' : i + ' tuần trước') + ' <span class="tr-muted">(' + esc(t.nhan) + ')</span></td>' +
          '<td class="gc-so" data-n="Tài khoản mới"><b>' + so(t.moi) + '</b></td>' +
          (t.moi ? oTiLe(t.hocNgay, t.moi, 'Học ngay hôm đầu') + oTiLe(t.d1, t.d1Du, 'Quay lại hôm sau') + oTiLe(t.d7, t.d7Du, 'Còn học tuần thứ hai') : '<td class="gc-so tr-muted gc-trong">—</td><td class="gc-so tr-muted gc-trong">—</td><td class="gc-so tr-muted gc-trong">—</td>') +
          '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  // ---- Bang do giu chan: ngay 1 / 7 / 30 theo tuan tao tai khoan + kieu CURR theo tuan, chia Hoc sinh lop / Tu hoc ----
  var NHOM_DO = [['lop', 'Học sinh lớp'], ['tu', 'Tự học']];
  function dongNhom(x, nhan, moc, soMoi) { // 1 dong nho trong o: nhom · % (co/du) · thanh
    if (!soMoi) return '<div class="gc-dn"><span class="gc-dn-ten">' + nhan + '</span><span class="tr-muted">—</span></div>';
    if (!x || !x.du) return '<div class="gc-dn"><span class="gc-dn-ten">' + nhan + '</span><span class="tr-muted">' + (moc ? 'chưa đủ ngày' : '—') + '</span></div>';
    var p = pt(x.co, x.du);
    return '<div class="gc-dn"><span class="gc-dn-ten">' + nhan + '</span><span class="gc-gt"><b>' + p + '%</b> <span class="tr-muted">(' + x.co + '/' + x.du + ')</span></span>' + thanh(p) + '</div>';
  }
  function oHaiNhom(o, nhan, moc, moi) {
    return '<td class="gc-so gc-o2" data-n="' + nhan + '">' + NHOM_DO.map(function (n) { return dongNhom(o[n[0]], n[1], moc, moi[n[0]]); }).join('') + '</td>';
  }
  function veBangDo(d) {
    var b = d.bangDo;
    if (!b) return '';
    var nganh = b.nganh || { moc: [] };
    var h = '<h3 class="gc-h3">2. Bảng đo giữ chân: em có quay lại ngày 1, ngày 7, ngày 30?</h3>' +
      '<p class="tr-hint">Mỗi dòng là những em tạo tài khoản trong tuần đó. <b>Ngày 1 / 7 / 30</b> = em có học <b>đúng</b> ngày thứ 1 / 7 / 30 sau hôm tạo tài khoản (cách tính giống số liệu ngành). ' +
      'Mỗi ô chia hai nhóm: <b>Học sinh lớp</b> (' + so(b.soLop) + ' tài khoản có trong lớp hoặc danh sách lớp của cô) và <b>Tự học</b> (' + so(b.soTu) + ' tài khoản còn lại). Ngày chưa trôi qua hết thì ghi “chưa đủ ngày”.</p>' +
      '<p class="gc-nganh">Tham khảo: ứng dụng giáo dục trung bình giữ được <b>' + nganh.moc.map(function (x) { return String(x).replace('.', ','); }).join('% / ') + '%</b> người dùng ở ngày ' + b.moc.join(' / ') +
      ' <span>(' + esc(nganh.nguon || '') + '). Web của cô nhỏ, mỗi nhóm ít em nên số nhảy mạnh — xem dòng <b>Cộng ' + b.tuans.length + ' tuần</b> là chắc nhất.</span></p>';
    var dong = function (nhanTuan, moi, moc, cls) {
      var tong = (moi.lop || 0) + (moi.tu || 0);
      return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td class="gc-tuan">' + nhanTuan + '</td>' +
        '<td class="gc-so" data-n="Tài khoản mới"><b>' + so(tong) + '</b><div class="tr-muted gc-moi-tach">lớp ' + so(moi.lop) + ' · tự học ' + so(moi.tu) + '</div></td>' +
        (tong ? moc.map(function (o, i) { return oHaiNhom(o, 'Ngày ' + b.moc[i] + ' (ngành ' + String(nganh.moc[i]).replace('.', ',') + '%)', true, moi); }).join('')
          : b.moc.map(function () { return '<td class="gc-so tr-muted gc-trong">—</td>'; }).join('')) + '</tr>';
    };
    h += '<div class="admin-table-wrap"><table class="admin-table gc-table gc-table-do"><thead><tr><th>Tuần tạo tài khoản</th><th>Tài khoản mới</th>' +
      b.moc.map(function (m, i) { return '<th>Ngày ' + m + ' <span class="gc-th-nganh">ngành ' + String(nganh.moc[i]).replace('.', ',') + '%</span></th>'; }).join('') + '</tr></thead><tbody>' +
      dong('<b>Cộng ' + b.tuans.length + ' tuần</b>', b.cong.moi, b.cong.moc, 'gc-tr-cong') +
      b.tuans.map(function (t, i) {
        var tong = t.moi.lop + t.moi.tu;
        return dong((i === 0 ? 'Tuần này' : i === 1 ? 'Tuần trước' : i + ' tuần trước') + ' <span class="tr-muted">(' + esc(t.nhan) + ')</span>', t.moi, t.moc, tong ? '' : 'gc-tr-trong');
      }).join('') + '</tbody></table></div>';

    h += '<h3 class="gc-h3">Em học đều có còn học tiếp không? (theo tuần)</h3>' +
      '<p class="tr-hint">Lấy những em <b>có học trong cả hai tuần liền trước</b>, xem bao nhiêu em <b>còn học trong tuần đó</b> (giống chỉ số CURR của Duolingo). Số càng gần 100% thì các em đang học đều càng ít bỏ ngang. Tuần này chưa hết nên số còn tăng. Dấu — là không có em nào học đều hai tuần trước đó.</p>' +
      '<div class="admin-table-wrap"><table class="admin-table gc-table gc-table-curr"><thead><tr><th>Tuần</th><th>Học sinh lớp</th><th>Tự học</th></tr></thead><tbody>' +
      b.curr.map(function (x, i) {
        return '<tr><td class="gc-tuan">' + (i === 0 ? 'Tuần này' : i === 1 ? 'Tuần trước' : i + ' tuần trước') + ' <span class="tr-muted">(' + esc(x.nhan) + ')</span>' + (x.dangDo ? ' <span class="tr-chip">chưa hết tuần</span>' : '') + '</td>' +
          NHOM_DO.map(function (n) {
            var o = x[n[0]];
            if (!o.du) return '<td class="gc-so" data-n="' + n[1] + '"><span class="tr-muted" title="Không có em nào học cả hai tuần liền trước">—</span></td>';
            var p = pt(o.co, o.du);
            return '<td class="gc-so" data-n="' + n[1] + '"><span class="gc-gt"><b>' + p + '%</b> <span class="tr-muted">(' + o.co + '/' + o.du + ' em)</span></span>' + thanh(p) + '</td>';
          }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
    return h;
  }

  function veTrangThai(d) {
    var s = d.trangThai;
    var the = function (nhan, gt, phu, cls) {
      return '<div class="admin-card' + (cls ? ' ' + cls : '') + '"><div class="admin-card-label">' + nhan + '</div><div class="admin-card-value">' + so(gt) + '</div>' +
        (phu ? '<div class="admin-card-sub">' + phu + '</div>' : '') + '</div>';
    };
    var ph = function (n) { var p = pt(n, s.tong); return p == null ? '' : p + '% tổng số tài khoản'; };
    return '<h3 class="gc-h3">1. Bây giờ còn bao nhiêu em đang học?</h3>' +
      '<p class="tr-hint">Tính theo ngày học gần nhất của mỗi tài khoản (tổng cộng ' + so(s.tong) + ' tài khoản).</p>' +
      '<section class="admin-cards gc-cards">' +
        the('✅ Có học trong 7 ngày qua', s.hoc7, ph(s.hoc7)) +
        the('📅 Có học trong 30 ngày qua', s.hoc30, ph(s.hoc30)) +
        the('⏸ Nghỉ 3 – 6 ngày', s.nghi36, 'Dễ kéo lại nhất — nhắc ngay', s.nghi36 ? 'is-warn' : '') +
        the('💤 Nghỉ 7 – 29 ngày', s.nghi729, ph(s.nghi729)) +
        the('🚪 Nghỉ từ 30 ngày', s.nghi30, ph(s.nghi30)) +
        the('🆕 Tạo tài khoản nhưng chưa học', s.chuaHoc, ph(s.chuaHoc)) +
      '</section>';
  }

  function vePheu(d) {
    var h = '<h3 class="gc-h3">4. Trong một bài, các em hay dừng ở bước nào?</h3>' +
      '<p class="tr-hint">Mỗi “lượt học bài” là một tài khoản đã làm ít nhất một bước của một bài. Cột bên phải: trong các lượt đó, bao nhiêu lượt đã làm tới bước này. ' +
      'Bước mà bài không có (ví dụ bài mở đầu không có Ngữ pháp) thì không tính cho bài đó. Bước Luyện viết / Kể lại (HSK 4 3.0, HSK 5 – 6) chưa được máy chủ ghi lại nên chưa có ở đây.</p>';
    if (!d.pheu.length) return h + '<p class="admin-empty">Chưa có tài khoản nào làm bài trên lộ trình.</p>';
    return h + '<div class="gc-pheus">' + d.pheu.map(function (f) {
      var nx = (f.boQua
          ? '<p class="gc-nx">⏭ Nhiều em <b>bỏ qua</b> bước <b>' + esc(f.boQua.ten) + '</b>: chỉ ' + f.boQua.pt + '% làm, trong khi ' + f.boQua.ptSau + '% vẫn làm bước ' + esc(f.boQua.sau) + ' phía sau.</p>' : '') +
        (f.rot
          ? '<p class="gc-nx">⚠️ Nhiều em dừng sau bước <b>' + esc(f.rot.sau) + '</b>: ' + f.rot.tu + '% làm bước ' + esc(f.rot.sau) + ', chỉ ' + f.rot.con + '% làm tiếp bước ' + esc(f.rot.toi) + '.</p>' : '');
      if (!nx) nx = '<p class="gc-nx is-ok">Không có bước nào bị bỏ hẳn (giữa hai bước liền nhau không giảm quá 10%).</p>';
      if (f.dung && (f.dung.length || f.xongBai != null)) {
        nx += '<p class="gc-dung">🏁 <b>' + (f.xongBai || 0) + '%</b> lượt học bài làm tới bước cuối.' +
          (f.dung.length ? ' Dừng hẳn (không làm bước nào sau nữa) nhiều nhất sau: ' + f.dung.map(function (x) { return '<b>' + esc(x.ten) + '</b> ' + x.pt + '%'; }).join(' · ') + '.' : '') + '</p>';
      }
      return '<section class="gc-pheu"><div class="gc-pheu-dau"><b>' + esc(f.ten) + '</b> <span class="tr-muted">' + so(f.luot) + ' lượt học bài · ' + so(f.tk) + ' tài khoản</span></div>' + nx +
        '<ol class="gc-buoc">' + f.buoc.map(function (b) {
          var rot = f.rot && f.rot.toi === b.ten;
          return '<li' + (rot ? ' class="is-rot"' : '') + '><span class="gc-buoc-ten">' + esc(b.ten) + '</span>' + thanh(b.pt, rot ? 'is-rot' : '') +
            '<span class="gc-buoc-so"><b>' + b.pt + '%</b> <span class="tr-muted">' + so(b.lam) + '/' + so(b.co) + '</span></span></li>';
        }).join('') + '</ol></section>';
    }).join('') + '</div>';
  }

  function ve() {
    var h = hop();
    if (!h) return;
    var d = S.d;
    var dau = '<section class="admin-section gc-wrap"><div class="admin-section-title">📈 Giữ chân học sinh</div>' +
      '<p class="tr-hint">Số liệu chung của cả web (không có tên em nào). Chỉ tính tài khoản đã đăng nhập — khách học không đăng nhập thì tiến độ chỉ nằm trong trình duyệt của em nên không đếm được. ' +
      '“Ngày có học” = ngày em làm bài, có câu đúng mới hoặc được tính sao.</p>' +
      '<div class="gc-cong-cu"><button type="button" class="btn btn-outline" data-gc-moi>🔄 Làm mới</button>' +
      (S.dang ? '<span class="tr-muted">Đang tải…</span>' : '') + (S.loi ? '<span class="tr-chip is-stale">⚠ ' + esc(S.loi) + '</span>' : '') +
      (d && d.homNay ? '<span class="tr-muted">Tính đến hôm nay ' + Number(d.homNay.slice(8, 10)) + '/' + Number(d.homNay.slice(5, 7)) + '</span>' : '') + '</div>';
    if (!d) {
      h.innerHTML = dau + '<p class="admin-empty">' + (S.loi ? '⚠️ ' + esc(S.loi) : S.dang ? 'Đang tải…' : 'Đăng nhập trang quản trị để xem.') + '</p></section>';
      return;
    }
    h.innerHTML = dau + veTrangThai(d) + veBangDo(d) + veTuan(d) + vePheu(d) + '</section>';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-gc-moi]');
    if (t && hop() && hop().contains(t)) tai(true);
  });

  // admin.js khong biet tab "gc": khi nut tab dang "active" thi hien khung nay, an danh sach / chi tiet hoc sinh
  function dongBo() {
    var h = hop();
    if (!h) return;
    var on = dangMo();
    h.hidden = !on;
    if (!on) return;
    var c = $('#trClass'), dt = $('#trDetail');
    if (c) c.hidden = true;
    if (dt) dt.hidden = true;
    ve();
    if (!S.d || Date.now() - (S.d.taoLuc || 0) > 5 * 60 * 1000) { if (!S.dang) tai(); }
  }
  var b = nutTab();
  if (b && window.MutationObserver) {
    new MutationObserver(dongBo).observe(b, { attributes: true, attributeFilter: ['class'] });
  }
  var dash = $('#adminDash');
  if (dash && window.MutationObserver) {
    new MutationObserver(function () { if (!dash.hidden && dangMo() && !S.d && !S.dang) tai(); }).observe(dash, { attributes: true, attributeFilter: ['hidden'] });
  }

  window.__trGiuChan = { render: dongBo };
})();
