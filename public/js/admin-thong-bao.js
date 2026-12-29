/* Trang quản trị — tab "📚 Khóa học" › "🔔 Thông báo" (máy chủ: thong-bao.js).
   Cô chỉ bật / tắt 3 loại thông báo TỰ ĐỘNG (bài tập mới · bài đã chấm · nhắc học buổi tối), đổi giờ nhắc,
   và xem số liệu: bao nhiêu em đã bật (theo lớp), số tin đã gửi hôm nay / 7 ngày, tin lỗi.
   Không có ô soạn tin gửi tự do (cô giáo chọn vậy) — chỉ có nút "📨 Gửi thử" (1 tin có sẵn) để cô kiểm tra học sinh nhận được chưa. admin-khoa-hoc.js gọi HyvAdminThongBao.ve(ô, hàm lấy mật khẩu). */
(function () {
  'use strict';
  var S = { d: null, luc: 0, dang: false, loi: '', luu: false, el: null, pw: null, thu: '', dangThu: '' };
  var LOAI = [
    ['bai', '📚 Bài tập mới', 'Khi cô tạo / sửa buổi học có bài tập mới (cả lớp) và khi giao bài kiểu cũ.'],
    ['cham', '✅ Bài đã chấm', 'Khi cô chấm tay, yêu cầu làm lại hoặc trả lời câu hỏi (tab Hỏi đáp). Máy tự chấm phiếu thì không báo.'],
    ['nhac', '🌙 Nhắc học buổi tối', 'Em đã bật thông báo mà hôm đó chưa học gì. Lời nhắc xoay vòng 12 mẫu câu thân thiện, mỗi em không nhận lại mẫu vừa nhận.'],
    ['chuoi', '🔥 Nhắc giữ chuỗi', 'Em có chuỗi từ 3 ngày, hôm qua có học mà hôm nay chưa: 1 tin lúc 20:45 (trước giờ yên lặng) thay cho nhắc buổi tối. Luôn dành 1 trong 3 lượt/ngày cho tin này (tin bài mới / bài chấm thứ 3 trong ngày chờ sáng hôm sau).'],
    ['lich', '📅 Mai có buổi học', 'Lớp có lộ trình và đã chọn các thứ học trong tuần (tab 🗺️ Lộ trình): 20:00 tối hôm trước báo cả lớp “Mai học buổi k/N” kèm nội dung buổi. Em tắt bằng ô Bài tập mới.'],
    ['tu', '📖 3 từ vựng mỗi ngày', 'Mỗi em 3 từ trong chính các bài em đang học (theo cấp độ, bài đã học + bài được giao), ưu tiên từ em hay sai, không lặp lại. Không tính vào giới hạn 3 tin/ngày.'],
    ['quay', '👋 Nhắc em nghỉ lâu', 'Em nghỉ từ 3 ngày: thay cho nhắc mỗi tối, chỉ 1 tin riêng (kèm bài em đang học) ở mốc 3 · 7 · 14 · 30 ngày; nghỉ quá 45 ngày thì thôi nhắc. 12 mẫu câu xoay vòng, không trách móc.'],
    ['tuan', '📊 Tổng kết tuần', 'Sáng thứ Hai 8:00: số ngày học, số bài, số sao tuần trước (chỉ gửi em tuần trước có học).'],
    ['mail', '✉️ Email “Hi Hán nhớ em”', 'Em có email, nghỉ 7–30 ngày: 1 email mỗi lần nghỉ, lúc 10:00, tối đa 50 email/ngày, có link để em tự tắt. Không cần em bật thông báo. 12 mẫu thư xoay vòng.']
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function api(method, body, duong) {
    var h = { 'X-Admin-Password': S.pw ? S.pw() : '' };
    if (body) h['Content-Type'] = 'application/json';
    return fetch(duong || '/api/admin/thong-bao', { method: method, headers: h, body: body ? JSON.stringify(body) : undefined }).then(function (r) {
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

  // 📨 Gui thu: 1 tin co dinh toi cac em da bat cua 1 lop (khong phai o soan tin)
  function guiThu(lopId, ten, kieu) {
    var hoi = kieu === 'tu'
      ? 'Gửi NGAY 3 từ vựng hôm nay tới các em ĐÃ BẬT thông báo của lớp "' + ten + '"?\n\nMỗi em nhận 3 từ trong chính các bài em đang học.'
      : 'Gửi 1 thông báo thử tới các em ĐÃ BẬT thông báo của lớp "' + ten + '"?\n\nNội dung: "Cô đang thử thông báo. Em thấy tin này là đã bật thành công — không cần làm gì nhé!"';
    if (!window.confirm(hoi)) return;
    S.dangThu = lopId + (kieu || ''); S.thu = ''; S.loi = ''; veLai();
    api('POST', { lopId: lopId, kieu: kieu || '' }, '/api/admin/thong-bao/thu').then(function (r) {
      S.thu = (r.kieu === 'tu' ? '📖' : '📨') + ' Lớp ' + r.lop + ': đã gửi tới ' + r.hsNhan + '/' + r.hs + ' em (' + r.mayOk + '/' + r.may + ' máy nhận được).' +
        (r.mayOk < r.may ? ' Máy không nhận được thường là em đã gỡ app / tắt thông báo — em đó cần bật lại.' : '') +
        (r.khongTu ? ' ' + r.khongTu + ' em chưa có từ để gửi.' : '') + (r.loi ? ' ⚠ Lỗi máy chủ: ' + r.loi : '');
    }).catch(function (e) { S.loi = e.message; }).then(function () { S.dangThu = ''; tai(); });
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
      '<label class="tb-a-gio">Giờ gửi 3 từ vựng mỗi ngày: <input type="time" id="tbaGioTu" min="06:30" max="21:15" step="300" value="' + esc(d.cfg.gioTu || '07:00') + '"' + (S.luu ? ' disabled' : '') + '> ' +
      '<button type="button" class="btn btn-outline" id="tbaLuuGioTu"' + (S.luu ? ' disabled' : '') + '>Lưu giờ</button></label>' +
      '<p class="tr-muted">Giờ Việt Nam, từ 06:30 đến 21:15.' + (d.nhacGanNhat ? ' Lần nhắc gần nhất: ' + esc(d.nhacGanNhat.split('-').reverse().join('/')) + '.' : '') +
      (d.tuGanNhat ? ' Lần gửi từ vựng gần nhất: ' + esc(d.tuGanNhat.split('-').reverse().join('/')) + '.' : '') + '</p></div>';

    var g = d.gui;
    h += '<div class="tb-a-so">' +
      '<div><b>' + d.hsBat + '</b><span>em đã bật<br>(' + d.soMay + ' máy)</span></div>' +
      '<div><b>' + g.homNay + '</b><span>tin đã gửi<br>hôm nay</span></div>' +
      '<div><b>' + g.bayNgay + '</b><span>tin 7 ngày<br>📚 ' + g.theoLoai.bai + ' · ✅ ' + g.theoLoai.cham + ' · 🌙 ' + g.theoLoai.nhac + ' · 📖 ' + (g.theoLoai.tu || 0) + '<br>👋 ' + (g.theoLoai.quay || 0) + ' · 📊 ' + (g.theoLoai.tuan || 0) + ' · 🔥 ' + (g.theoLoai.chuoi || 0) + ' · 🧧 ' + (g.theoLoai.chuc || 0) + ' · 📅 ' + (g.theoLoai.lich || 0) + '</span></div>' +
      '<div><b>' + (g.loi7 + d.mayLoi) + '</b><span>lỗi 7 ngày<br>(' + g.loi7 + ' tin · ' + d.mayLoi + ' máy)</span></div>' +
      '</div>';
    if (d.mail) {
      var m = d.mail, mg = m.ganNhat;
      h += '<p class="' + (m.coDichVu ? 'tb-a-thu' : 'kh-a-loi') + '">✉️ Email nhắc quay lại: ' + (!m.coDichVu ? 'máy chủ chưa cấu hình dịch vụ email nên chưa gửi được.'
        : !d.cfg.mail ? 'đang tắt.' : mg && mg.ngay ? 'lần chạy gần nhất ' + esc(mg.ngay.split('-').reverse().join('/')) + ' — ' + mg.nghi + ' em đang nghỉ 7–30 ngày, đã gửi <b>' + mg.gui + '</b> email' + (mg.loi ? ', <b>' + mg.loi + '</b> lỗi (xem log máy chủ)' : '') + '.' : 'chưa chạy lần nào (chạy lúc 10:00 mỗi ngày).') +
        (m.soTat ? ' ' + m.soTat + ' em đã tự tắt thư.' : '') + '</p>';
    }
    if (d.tuHomNay && d.cfg.tu) h += '<p class="tb-a-thu">📖 3 từ hôm nay: <b>' + d.tuHomNay.co + '</b> em đã có bộ từ · <b>' + d.tuHomNay.mo + '</b> em đã mở trang học · <b>' + d.tuHomNay.xong + '</b> em làm xong đố nhanh. <a href="/tu-hom-nay" target="_blank" rel="noopener">Xem trang học</a></p>';
    if (g.bo7 || g.cho) h += '<p class="tr-muted">7 ngày: ' + g.bo7 + ' tin bỏ qua (quá 3 tin/ngày hoặc em đã tắt)' + (g.cho ? ' · ' + g.cho + ' tin đang chờ tới 6:30' : '') + '.</p>';

    if (S.thu) h += '<p class="tb-a-thu" role="status">' + esc(S.thu) + '</p>';
    h += '<table class="tb-a-bang"><thead><tr><th>Lớp</th><th>Học sinh</th><th>Đã bật thông báo</th><th>Thử</th></tr></thead><tbody>' +
      (d.lops.length ? d.lops.map(function (c) {
        var nut = c.soBat && d.bat
          ? '<button type="button" class="btn btn-outline tb-a-nutthu" data-thu="' + esc(c.id) + '" data-ten="' + esc(c.ten) + '"' + (S.dangThu ? ' disabled' : '') + '>' + (S.dangThu === String(c.id) ? 'Đang gửi…' : '📨 Gửi thử') + '</button> ' +
            '<button type="button" class="btn btn-outline tb-a-nutthu" data-thu="' + esc(c.id) + '" data-kieu="tu" data-ten="' + esc(c.ten) + '"' + (S.dangThu ? ' disabled' : '') + '>' + (S.dangThu === String(c.id) + 'tu' ? 'Đang gửi…' : '📖 Gửi 3 từ ngay') + '</button>'
          : '<span class="tr-muted">—</span>';
        return '<tr><td>' + esc(c.ten) + '</td><td>' + c.soHs + '</td><td>' + c.soBat + (c.soHs ? ' <span class="tr-muted">(' + Math.round(100 * c.soBat / c.soHs) + '%)</span>' : '') + '</td><td>' + nut + '</td></tr>';
      }).join('') : '<tr><td colspan="4" class="tr-muted">Chưa có lớp.</td></tr>') + '</tbody></table>' +
      '<p class="tr-muted">📨 Gửi thử: 1 tin có sẵn tới các em đã bật của lớp. 📖 Gửi 3 từ ngay: mỗi em nhận luôn 3 từ của riêng em. Không tính vào 3 tin/ngày, mỗi loại tối đa 3 lần/lớp/ngày, không gửi 21:30–6:30.</p>';
    h += '<button type="button" class="btn btn-outline" id="tbaTai"' + (S.dang ? ' disabled' : '') + '>🔄 Cập nhật số liệu</button>';
    h += '</div>';
    el.innerHTML = h;

    Array.prototype.forEach.call(el.querySelectorAll('input[data-tba]'), function (c) {
      c.addEventListener('change', function () { var b = {}; b[c.getAttribute('data-tba')] = c.checked; luu(b); });
    });
    var nut = el.querySelector('#tbaLuuGio');
    if (nut) nut.addEventListener('click', function () { var v = el.querySelector('#tbaGio').value; if (v) luu({ gioNhac: v }); });
    Array.prototype.forEach.call(el.querySelectorAll('[data-thu]'), function (b) {
      b.addEventListener('click', function () { guiThu(b.getAttribute('data-thu'), b.getAttribute('data-ten'), b.getAttribute('data-kieu')); });
    });
    var nutTu = el.querySelector('#tbaLuuGioTu');
    if (nutTu) nutTu.addEventListener('click', function () { var v = el.querySelector('#tbaGioTu').value; if (v) luu({ gioTu: v }); });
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
