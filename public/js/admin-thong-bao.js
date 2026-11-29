/* Trang quản trị — tab "📚 Khóa học" › "🔔 Thông báo" (máy chủ: thong-bao.js).
   Cô chỉ bật / tắt 3 loại thông báo TỰ ĐỘNG (bài tập mới · bài đã chấm · nhắc học buổi tối), đổi giờ nhắc,
   và xem số liệu: bao nhiêu em đã bật (theo lớp), số tin đã gửi hôm nay / 7 ngày, tin lỗi.
   Không có ô soạn tin gửi tự do (cô giáo chọn vậy). admin-khoa-hoc.js gọi HyvAdminThongBao.ve(ô, hàm lấy mật khẩu). */
(function () {
  'use strict';
  var S = { d: null, luc: 0, dang: false, loi: '', luu: false, el: null, pw: null };
  var LOAI = [
    ['bai', '📚 Bài tập mới', 'Khi cô tạo / sửa buổi học có bài tập mới (cả lớp) và khi giao bài kiểu cũ.'],
    ['cham', '✅ Bài đã chấm', 'Khi cô chấm tay hoặc yêu cầu làm lại (máy tự chấm phiếu thì không báo).'],
    ['nhac', '🌙 Nhắc học buổi tối', 'Em đã bật thông báo mà hôm đó chưa học gì.']
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function api(method, body) {
    var h = { 'X-Admin-Password': S.pw ? S.pw() : '' };
    if (body) h['Content-Type'] = 'application/json';
    return fetch('/api/admin/thong-bao', { method: method, headers: h, body: body ? JSON.stringify(body) : undefined }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401) throw new Error('Sai mật khẩu quản trị — đăng nhập lại nhé.');
        if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ (' + r.status + ').');
        return j;
      });
    });
  }
  function tai() {
    S.dang = true; S.loi = ''; veLai();
    return api('GET').then(function (d) { S.d = d; S.luc = Date.now(); }).catch(function (e) { S.loi = e.message; })
      .then(function () { S.dang = false; veLai(); });
  }
  function luu(body) {
    S.luu = true; S.loi = ''; veLai();
    return api('POST', body).then(function (d) { S.d = d; S.luc = Date.now(); }).catch(function (e) { S.loi = e.message; })
      .then(function () { S.luu = false; veLai(); });
  }

  function veLai() {
    var el = S.el;
    if (!el || !el.isConnected) return;
    var d = S.d, h = '<div class="tb-a">';
    h += '<p class="kh-a-nho">🔔 Thông báo hiện trên <b>màn hình khóa điện thoại</b> của học sinh đã bật (ở trang <b>Khóa học của tôi</b> hoặc mục <b>Bật thông báo</b> trên trang chủ). ' +
      'Chỉ có thông báo tự động — tối đa <b>' + ((d && d.maxNgay) || 3) + ' tin / em / ngày</b>, không gửi từ <b>21:30 đến 6:30</b> ' +
      '(nhắc học bỏ qua; bài mới / bài đã chấm chờ tới 6:30 sáng mới gửi).</p>';
    if (S.loi) h += '<p class="kh-a-loi">' + esc(S.loi) + '</p>';
    if (!d) { el.innerHTML = h + '<p class="tr-muted">' + (S.dang ? 'Đang tải…' : '') + '</p></div>'; return; }
    if (!d.coThuVien) h += '<p class="kh-a-loi">⚠ Máy chủ chưa cài thư viện <b>web-push</b> nên chưa gửi được thông báo. Trên Hostinger: chạy lại <b>npm install</b> (hoặc Redeploy) rồi khởi động lại web.</p>';
    else if (!d.bat) h += '<p class="kh-a-loi">⚠ Thông báo chưa sẵn sàng trên máy chủ (xem log).</p>';

    h += '<div class="tb-a-o"><b>Loại thông báo</b>' + LOAI.map(function (l) {
      return '<label class="tb-a-loai"><input type="checkbox" data-tba="' + l[0] + '"' + (d.cfg[l[0]] ? ' checked' : '') + (S.luu ? ' disabled' : '') + '>' +
        '<span><b>' + l[1] + '</b><small>' + esc(l[2]) + '</small></span></label>';
    }).join('') +
      '<label class="tb-a-gio">Giờ nhắc học buổi tối: <input type="time" id="tbaGio" min="06:30" max="21:15" step="300" value="' + esc(d.cfg.gioNhac) + '"' + (S.luu ? ' disabled' : '') + '> ' +
      '<button type="button" class="btn btn-outline" id="tbaLuuGio"' + (S.luu ? ' disabled' : '') + '>Lưu giờ</button></label>' +
      '<p class="tr-muted">Giờ Việt Nam, từ 06:30 đến 21:15.' + (d.nhacGanNhat ? ' Lần nhắc gần nhất: ' + esc(d.nhacGanNhat.split('-').reverse().join('/')) + '.' : '') + '</p></div>';

    var g = d.gui;
    h += '<div class="tb-a-so">' +
      '<div><b>' + d.hsBat + '</b><span>em đã bật<br>(' + d.soMay + ' máy)</span></div>' +
      '<div><b>' + g.homNay + '</b><span>tin đã gửi<br>hôm nay</span></div>' +
      '<div><b>' + g.bayNgay + '</b><span>tin 7 ngày<br>📚 ' + g.theoLoai.bai + ' · ✅ ' + g.theoLoai.cham + ' · 🌙 ' + g.theoLoai.nhac + '</span></div>' +
      '<div><b>' + (g.loi7 + d.mayLoi) + '</b><span>lỗi 7 ngày<br>(' + g.loi7 + ' tin · ' + d.mayLoi + ' máy)</span></div>' +
      '</div>';
    if (g.bo7 || g.cho) h += '<p class="tr-muted">7 ngày: ' + g.bo7 + ' tin bỏ qua (quá 3 tin/ngày hoặc em đã tắt)' + (g.cho ? ' · ' + g.cho + ' tin đang chờ tới 6:30' : '') + '.</p>';

    h += '<table class="tb-a-bang"><thead><tr><th>Lớp</th><th>Học sinh</th><th>Đã bật thông báo</th></tr></thead><tbody>' +
      (d.lops.length ? d.lops.map(function (c) {
        return '<tr><td>' + esc(c.ten) + '</td><td>' + c.soHs + '</td><td>' + c.soBat + (c.soHs ? ' <span class="tr-muted">(' + Math.round(100 * c.soBat / c.soHs) + '%)</span>' : '') + '</td></tr>';
      }).join('') : '<tr><td colspan="3" class="tr-muted">Chưa có lớp.</td></tr>') + '</tbody></table>';
    h += '<button type="button" class="btn btn-outline" id="tbaTai"' + (S.dang ? ' disabled' : '') + '>🔄 Cập nhật số liệu</button>';
    h += '</div>';
    el.innerHTML = h;

    Array.prototype.forEach.call(el.querySelectorAll('input[data-tba]'), function (c) {
      c.addEventListener('change', function () { var b = {}; b[c.getAttribute('data-tba')] = c.checked; luu(b); });
    });
    var nut = el.querySelector('#tbaLuuGio');
    if (nut) nut.addEventListener('click', function () { var v = el.querySelector('#tbaGio').value; if (v) luu({ gioNhac: v }); });
    var t = el.querySelector('#tbaTai');
    if (t) t.addEventListener('click', tai);
  }

  window.HyvAdminThongBao = {
    ve: function (el, pw) {
      S.el = el; S.pw = pw;
      veLai();
      if (!S.dang && (!S.d || Date.now() - S.luc > 30000)) tai();
    }
  };
})();
