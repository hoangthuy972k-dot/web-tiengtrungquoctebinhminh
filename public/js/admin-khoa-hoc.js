/* Trang quản trị — tab "📚 Khóa học": nhật ký buổi học + bài tập về nhà của từng lớp (máy chủ: khoa-hoc.js).
   - Chọn lớp → danh sách buổi học (mới nhất trước); tạo / sửa / xóa buổi: ngày, bài đã học (tìm trong mục lục data.js),
     lời dặn, bài tập: học trên web · SBT online (máy chấm) · SBT giấy + phiếu đáp án (máy chấm theo wbData, cô xem ảnh)
     · chép chữ Hán (cô chấm ảnh) · nộp ảnh khác (cô chấm) · đề ôn theo bài khóa (admin-de-on.js, máy soạn và chấm).
   - "Chấm bài": hàng chờ chấm của lớp — xem ảnh (bấm phóng to, xoay), điểm 0–10, nhận xét nhanh, yêu cầu làm lại.
     Nút "📚 Nhận xét mẫu" (admin-mau-nx.js): chèn mẫu lỗi điển hình (vì sao sai · cách sửa · ví dụ đúng), cô thêm / sửa mẫu riêng.
   - Bảng theo dõi từng buổi: học sinh × bài tập.
   - 🗺️ Lộ trình (2026-12-29): tổng số buổi (30/40…), lịch, mục tiêu, giai đoạn, nội dung dự kiến từng buổi — học sinh xem ở /khoa-hoc.
     Mỗi buổi có thêm 3 ô tổng kết cho học sinh: hôm nay học gì · trọng tâm cần nhớ · nhận xét chung.
   admin.js không biết tab này: theo dõi class "active" của nút tab data-tab="kh" (giống admin-bao-cao-tuan.js). */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw', LOP_KEY = 'hyv_kh_lop';
  var S = { d: null, lop: '', view: 'nk', dang: false, loi: '', sua: null, mo: {}, cham: null, chamTat: false, tu: {}, phieu: {}, anhUrl: {}, xem: null, modal: null };
  try { S.lop = localStorage.getItem(LOP_KEY) || ''; } catch (e) { /* bo qua */ }

  var LOAI = {
    'de-on': { ic: '📝', ten: 'Đề ôn theo bài khóa', ngan: 'Đề ôn' },
    'bai-web': { ic: '💻', ten: 'Học trên web', ngan: 'Web' },
    'sbt-web': { ic: '📓', ten: 'Sách bài tập online', ngan: 'SBT online' },
    'sbt-giay': { ic: '📒', ten: 'SBT giấy + phiếu đáp án', ngan: 'SBT giấy' },
    'chep-chu': { ic: '✍️', ten: 'Chép chữ Hán', ngan: 'Chép chữ' },
    anh: { ic: '📷', ten: 'Nộp ảnh khác', ngan: 'Ảnh' }
  };
  var PHAN = [['warmup', 'Khởi động'], ['vocab', 'Từ vựng'], ['flash', 'Thẻ nhớ'], ['grammar', 'Ngữ pháp'], ['dialog', 'Hội thoại'], ['roleplay', 'Nhập vai'],
    ['listen', 'Nghe'], ['game', 'Luyện tập'], ['speak', 'Nói'], ['translate', 'Dịch'], ['workbook', 'Sách bài tập'], ['final', 'Kiểm tra cuối']];
  var NHAN_XET = ['Chữ đẹp, đủ bài', 'Đủ bài, cố gắng viết đẹp hơn nhé', 'Thiếu dòng', 'Viết sai nét', 'Sai thứ tự nét', 'Ảnh mờ, chụp lại giúp cô', 'Làm bài cẩn thận, giỏi lắm!'];
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var KN = [['nghe', '🎧 Nghe'], ['noi', '🗣️ Nói'], ['doc', '📖 Đọc'], ['viet', '✍️ Viết'], ['chu', '字 Chữ Hán'], ['np', '🧩 Ngữ pháp']];
  function tenKn(k) { for (var i = 0; i < KN.length; i++) if (KN[i][0] === k) return KN[i][1]; return k; }

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function hop() { return $('#trKhoaHoc'); }
  function nutTab() { return $('.tr-tab[data-tab="kh"]'); }
  function dangMo() { var b = nutTab(); return !!(b && b.classList.contains('active')); }
  function ngayCong(k, n) { return new Date(Date.parse(k + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function ngayDep(k) { var d = new Date(k + 'T00:00:00Z'); return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1) + '/' + d.getUTCFullYear(); }
  function ngayNgan(k) { var d = new Date(k + 'T00:00:00Z'); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }
  function homNay() { return (S.d && S.d.homNay) || new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); }
  function diemDep(x) { return x == null ? '—' : String(x).replace('.', ','); }
  function boDau(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }

  function api(method, url, body) {
    return fetch(url, {
      method: method,
      headers: body ? { 'Content-Type': 'application/json', 'X-Admin-Password': pw() } : { 'X-Admin-Password': pw() },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401) throw new Error('Sai mật khẩu quản trị — đăng nhập lại nhé.');
        if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ (' + r.status + ').');
        return j;
      });
    });
  }

  /* ---------------- mục lục bài (data.js) ---------------- */
  var BAI = [], BAI_URL = {};
  (function () {
    if (typeof APP_DATA === 'undefined') return;
    var ten = {};
    (APP_DATA.levels || []).forEach(function (l) { ten[l.id] = l.name; });
    (APP_DATA.levels || []).forEach(function (l) {
      ((APP_DATA.lessons || {})[l.id] || []).forEach(function (b) {
        if (!b.fullPageUrl) return;
        var x = { url: b.fullPageUrl, lv: l.id, cap: ten[l.id] || l.id, so: b.number, ten: b.title || '', zh: b.titleHanzi || '' };
        x.tim = boDau(x.cap + ' ' + l.id + ' bai ' + x.so + ' ' + x.ten + ' ' + x.zh);
        BAI.push(x); BAI_URL[x.url] = x;
      });
    });
  })();
  function nhanBai(url) { var b = BAI_URL[url]; return b ? b.cap + ' · Bài ' + b.so : url; }
  function coSbt(url) { return !!(S.d && S.d.sbt && S.d.sbt.indexOf(url) >= 0); }
  function chonBaiHtml(val, chiSbt, attr) {
    var nhom = {}, thuTu = [];
    BAI.forEach(function (b) {
      if (chiSbt && !coSbt(b.url)) return;
      if (!nhom[b.cap]) { nhom[b.cap] = []; thuTu.push(b.cap); }
      nhom[b.cap].push(b);
    });
    var trongBuoi = (S.sua ? S.sua.bai : []).filter(function (u) { return !chiSbt || coSbt(u); });
    return '<select ' + attr + '><option value="">— Chọn bài —</option>' +
      (trongBuoi.length ? '<optgroup label="Bài của buổi này">' + trongBuoi.map(function (u) {
        return '<option value="' + esc(u) + '"' + (u === val ? ' selected' : '') + '>' + esc(nhanBai(u) + ': ' + (BAI_URL[u] || {}).ten) + '</option>';
      }).join('') + '</optgroup>' : '') +
      thuTu.map(function (c) {
        return '<optgroup label="' + esc(c) + '">' + nhom[c].map(function (b) {
          return '<option value="' + esc(b.url) + '"' + (b.url === val && trongBuoi.indexOf(val) < 0 ? ' selected' : '') + '>Bài ' + esc(b.so) + ': ' + esc(b.ten) + '</option>';
        }).join('') + '</optgroup>';
      }).join('') + '</select>';
  }

  /* ---------------- tải ---------------- */
  function tai() {
    if (!pw()) return Promise.resolve();
    S.dang = true; S.loi = '';
    if (dangMo()) ve();
    return api('GET', '/api/admin/khoa-hoc' + (S.lop ? '?lop=' + encodeURIComponent(S.lop) : ''))
      .then(function (d) {
        S.d = d;
        if (!d.lop && d.lops.length && !S.lop) { S.lop = d.lops[0].id; return tai(); }
        if (!d.lop) S.lop = '';
      })
      .catch(function (e) { S.loi = e.message; })
      .then(function () { S.dang = false; if (S.view === 'cham' && S.lop) return taiCham(); })
      .then(function () { ve(); });
  }
  function taiCham() {
    return api('GET', '/api/admin/khoa-hoc/cho-cham?lop=' + encodeURIComponent(S.lop) + (S.chamTat ? '&tat=1' : ''))
      .then(function (d) { S.cham = d.list; })
      .catch(function (e) { S.loi = e.message; });
  }

  /* ---------------- vẽ ---------------- */
  function ve() {
    var h = hop();
    if (!h || !dangMo()) return;
    var d = S.d;
    var html = '<div class="kh-a">';
    html += '<div class="admin-section-title">📚 Khóa học — nhật ký buổi học & bài tập về nhà</div>';
    if (S.loi) html += '<p class="kh-a-loi">' + esc(S.loi) + '</p>';
    if (!d) { h.innerHTML = html + '<p class="tr-muted">' + (S.dang ? 'Đang tải…' : '') + '</p></div>'; return; }
    if (!d.lops.length) {
      h.innerHTML = html + '<p>Chưa có lớp nào. Tạo lớp ở tab <b>🏫 Lớp &amp; bài giao</b> trước nhé.</p></div>';
      return;
    }
    html += '<div class="kh-a-cu">' +
      '<label class="tr-field"><span class="sr-only">Chọn lớp</span><select id="khaLop">' + d.lops.map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (c.id === S.lop ? ' selected' : '') + '>' + esc(c.ten) + ' (' + c.soHs + ' em · mã ' + esc(c.ma) + ')</option>';
      }).join('') + '</select></label>' +
      '<div class="kh-a-tabs" role="tablist">' +
        '<button type="button" role="tab" class="kh-a-tab' + (S.view === 'nk' ? ' active' : '') + '" data-view="nk" aria-selected="' + (S.view === 'nk') + '">📒 Nhật ký buổi học</button>' +
        '<button type="button" role="tab" class="kh-a-tab' + (S.view === 'cham' ? ' active' : '') + '" data-view="cham" aria-selected="' + (S.view === 'cham') + '">✅ Chấm bài' +
          ((d.choCham || 0) + (d.canXem || 0) ? ' <span class="gy-dem">' + ((d.choCham || 0) + (d.canXem || 0)) + '</span>' : '') + '</button>' +
        '<button type="button" role="tab" class="kh-a-tab' + (S.view === 'lt' ? ' active' : '') + '" data-view="lt" aria-selected="' + (S.view === 'lt') + '">🗺️ Lộ trình' + (d.loTrinh ? ' <span class="tr-muted">' + (d.buoi || []).length + '/' + d.loTrinh.tongBuoi + '</span>' : '') + '</button>' +
        (window.HyvAdminThongBao ? '<button type="button" role="tab" class="kh-a-tab' + (S.view === 'tb' ? ' active' : '') + '" data-view="tb" aria-selected="' + (S.view === 'tb') + '">🔔 Thông báo</button>' : '') +
      '</div>' +
      (S.view === 'nk' && !S.sua ? '<button type="button" class="btn btn-primary" id="khaMoi">＋ Buổi học mới</button>' : '') +
      '<button type="button" class="btn btn-outline" id="khaTaiLai">🔄</button>' +
      '</div>';
    if (S.view !== 'tb') html += '<p class="kh-a-nho">📷 Ảnh bài làm được giữ <b>' + (d.giuAnh || 60) + ' ngày sau khi chấm</b> rồi tự xóa để nhẹ máy chủ — điểm và nhận xét vẫn giữ mãi.</p>';
    if (S.view === 'cham') html += veCham();
    else if (S.view === 'lt') html += veLt();
    else if (S.view === 'tb' && window.HyvAdminThongBao) html += '<div id="khaTb"></div>';
    else html += (S.sua ? veSua() : '') + veNhatKy();
    html += '</div>';
    h.innerHTML = html;
    gan(h);
    if (S.view === 'lt') ganLt(h);
    napAnh(h);
    if (S.view === 'tb' && window.HyvAdminThongBao) window.HyvAdminThongBao.ve($('#khaTb', h), pw);
  }

  /* ----- nhật ký ----- */
  function veNhatKy() {
    var d = S.d;
    if (!d.buoi || !d.buoi.length) return '<p class="kh-a-trong">Lớp này chưa có buổi học nào. Bấm <b>＋ Buổi học mới</b> sau mỗi buổi để ghi bài đã học và giao bài về nhà.</p>';
    var thuTu = {};
    d.buoi.slice().sort(function (a, b) { return a.ngay < b.ngay ? -1 : a.ngay > b.ngay ? 1 : 0; }).forEach(function (b, i) { thuTu[b.id] = i + 1; });
    var N = d.loTrinh ? d.loTrinh.tongBuoi : 0;
    return d.buoi.map(function (b) {
      var bt = b.bt.map(function (x) {
        var L = LOAI[x.loai] || {};
        var dm = x.dem;
        var tom = [];
        if (dm.xong) tom.push('<span class="kh-a-so is-xong">✓ ' + dm.xong + ' xong</span>');
        if (dm.cham) tom.push(x.loai === 'de-on' ? '<button type="button" class="kh-a-so is-xong kh-a-sonut" data-diemlop="' + esc(x.id) + '">⭐ ' + dm.cham + ' đã nộp — xem điểm &amp; bài làm</button>' : '<span class="kh-a-so is-xong">⭐ ' + dm.cham + ' đã chấm</span>');
        if (dm.cho) tom.push('<span class="kh-a-so is-cho">⏳ ' + dm.cho + ' chờ chấm</span>');
        if (dm.lamLai) tom.push('<span class="kh-a-so is-lai">↺ ' + dm.lamLai + ' làm lại</span>');
        if (dm.dang) tom.push('<span class="kh-a-so is-cho">✏️ ' + dm.dang + ' đang làm</span>');
        if (dm.chua) tom.push('<span class="kh-a-so">○ ' + dm.chua + ' chưa làm</span>');
        return '<li><span class="kh-a-ic">' + (L.ic || '') + '</span><div><b>' + esc(x.loai === 'anh' ? x.tieuDe : x.ten) + '</b>' +
          '<span class="tr-muted"> · ' + (x.soCau ? x.soCau + ' câu · ' : '') + 'hạn ' + ngayNgan(x.han) + '</span>' + (x.ghiChu ? '<div class="tr-muted">📝 ' + esc(x.ghiChu) + '</div>' : '') +
          '<div class="kh-a-tom">' + tom.join('') + (x.loai === 'de-on' && (dm.cham || dm.dang || dm.lamLai) ? '<button type="button" class="kh-a-chip kh-a-chip-chinh" data-calop="' + esc(x.id) + '">📋 Xem bài cả lớp</button>' : '') + (x.loai === 'de-on' && dm.cham ? '<button type="button" class="kh-a-chip" data-thongke="' + esc(x.id) + '">Câu cả lớp hay sai</button>' : '') + '</div></div></li>';
      }).join('');
      var mo = !!S.mo[b.id];
      return '<section class="kh-a-buoi">' +
        '<div class="kh-a-buoi-dau"><h3><span class="kh-a-soBuoi">Buổi ' + thuTu[b.id] + (N ? '/' + N : '') + '</span> ' + ngayDep(b.ngay) + (b.kt ? ' <span class="kh-a-kt">📝 Kiểm tra</span>' : '') + '</h3><div class="kh-a-nut">' +
          (b.bt.length ? '<button type="button" class="btn btn-outline" data-bang="' + esc(b.id) + '">' + (mo ? '▾ Ẩn bảng theo dõi' : '📊 Bảng theo dõi') + '</button>' : '') +
          '<button type="button" class="btn btn-outline" data-sua="' + esc(b.id) + '">✏️ Sửa</button>' +
          '<button type="button" class="btn btn-outline kh-a-xoa" data-xoabuoi="' + esc(b.id) + '">🗑 Xóa</button></div></div>' +
        (b.bai.length ? '<div class="kh-a-bai">' + b.bai.map(function (x) { return '<span class="kh-a-chip">' + esc(x.cap + ' · Bài ' + x.so + ': ' + x.ten) + (x.zh ? ' <span class="kh-zh">' + esc(x.zh) + '</span>' : '') + '</span>'; }).join('') + '</div>' : '') +
        (b.tomTat || b.trongTam || b.nhanXet ? '<div class="kh-a-tk">' + (b.tomTat ? '<p><b>📖 Đã học:</b> ' + esc(b.tomTat) + '</p>' : '') + (b.trongTam ? '<p><b>⭐ Trọng tâm:</b> ' + esc(b.trongTam) + '</p>' : '') + (b.nhanXet ? '<p><b>💬 Nhận xét:</b> ' + esc(b.nhanXet) + '</p>' : '') + ((b.kn || []).length ? '<p class="kh-a-kn">' + b.kn.map(tenKn).join(' · ') + '</p>' : '') + '</div>'
          : '<p class="kh-a-thieu">Chưa có tổng kết buổi học cho học sinh — bấm ✏️ Sửa để ghi.</p>') +
        (b.ghiChu ? '<p class="kh-a-ghi">' + esc(b.ghiChu) + '</p>' : '') +
        (b.bt.length ? '<ul class="kh-a-bt">' + bt + '</ul>' : '<p class="tr-muted">Không có bài tập về nhà.</p>') +
        (mo ? veBang(b) : '') +
        '</section>';
    }).join('');
  }

  var O = {
    xong: ['✓', 'is-xong', 'Đã làm'], muon: ['✓', 'is-muon', 'Làm muộn'], chua: ['○', '', 'Chưa làm'], 'qua-han': ['✗', 'is-qua', 'Quá hạn'],
    cho: ['⏳', 'is-cho', 'Chờ chấm'], cham: ['', 'is-xong', 'Đã chấm'], 'lam-lai': ['↺', 'is-lai', 'Yêu cầu làm lại'], nhap: ['📝', 'is-nhap', 'Đã gửi ảnh, chưa nộp phiếu']
  };
  function veBang(b) {
    var hs = S.d.hs || [];
    if (!hs.length) return '<p class="tr-muted">Lớp chưa có học sinh.</p>';
    var head = '<tr><th>Học sinh</th>' + b.bt.map(function (x, i) {
      var L = LOAI[x.loai] || {};
      return '<th title="' + esc(x.ten) + '">' + (i + 1) + '. ' + (L.ic || '') + ' ' + esc(L.ngan || x.loai) + '</th>';
    }).join('') + '</tr>';
    var rows = hs.map(function (h) {
      return '<tr' + (h.tk ? '' : ' class="kh-a-tk"') + '><td>' + esc(h.ten) + (h.tk ? '' : ' <span class="tr-muted">(chưa vào lớp trên web)</span>') + '</td>' +
        b.bt.map(function (x) {
          if (!h.tk) return '<td class="kh-a-o">—</td>';
          var m = x.m[h.id] || { tt: 'chua' };
          var o = O[m.tt] || O.chua;
          var chu = m.tt === 'cham' ? diemDep(m.diem) : o[0];
          if (m.nhap) { chu = '✏️ ' + m.nhap.so + '/' + m.nhap.tong; o = [chu, m.tt === 'chua' ? 'is-cho' : o[1], o[2] + ' — đang làm dở ' + m.nhap.so + '/' + m.nhap.tong + ' câu, lần cuối ' + new Date(m.nhap.luc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' })]; }
          if ((m.tt === 'xong' || m.tt === 'muon') && x.loai === 'sbt-web' && m.diem != null) chu = '✓ ' + diemDep(m.diem);
          var anh = x.loai === 'de-on' ? m.diem != null : { 'chep-chu': 1, anh: 1, 'sbt-giay': 1 }[x.loai];
          var noi = '<span class="kh-a-oo ' + o[1] + '">' + esc(chu) + (m.muon ? '<small>muộn</small>' : '') + '</span>';
          return '<td class="kh-a-o">' + (anh ? '<button type="button" class="kh-a-onut" data-mocham="' + esc(x.id) + '|' + esc(h.id) + '"' + (x.loai === 'de-on' ? ' data-de' : '') + ' title="' + esc(o[2] + ' — bấm để chấm / xem') + '">' + noi + '</button>' : '<span title="' + esc(o[2]) + '">' + noi + '</span>') + '</td>';
        }).join('') + '</tr>';
    }).join('');
    return '<div class="admin-table-wrap kh-a-bang"><table class="admin-table"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="kh-a-nho">✓ đã làm · ○ chưa làm · ✏️ đang làm dở (số câu đã làm) · ✗ quá hạn · ⏳ chờ chấm · ↺ yêu cầu làm lại · 📝 đã gửi ảnh nhưng chưa nộp phiếu · số = điểm. Bấm ô bài nộp ảnh để chấm (chấm được cả em nộp vở trên lớp).</p>';
  }

  /* ----- trình soạn buổi học ----- */
  function hanMacDinh(ngay) {
    // "truoc buoi sau": uoc theo khoang cach voi buoi lien truoc cua lop (vd hoc T2–T5 -> han T4); khong biet thi +1 ngay
    var truoc = (S.d.buoi || []).filter(function (b) { return b.ngay < ngay && (!S.sua || b.id !== S.sua.id); }).map(function (b) { return b.ngay; }).sort().pop();
    if (!truoc) return ngayCong(ngay, 1);
    var gap = Math.round((Date.parse(ngay) - Date.parse(truoc)) / 864e5);
    return ngayCong(ngay, gap >= 2 && gap <= 14 ? gap - 1 : 1);
  }
  function moSua(b) {
    if (b) {
      S.sua = { id: b.id, ngay: b.ngay, bai: b.bai.map(function (x) { return x.url; }), ghiChu: b.ghiChu, tomTat: b.tomTat || '', trongTam: b.trongTam || '', nhanXet: b.nhanXet || '', kn: (b.kn || []).slice(), kt: !!b.kt, timBai: '',
        bt: b.bt.map(function (x) { var r = JSON.parse(JSON.stringify(x.raw)); r.coNop = x.dem.cho + x.dem.cham + x.dem.lamLai > 0; return r; }), idCu: b.bt.map(function (x) { return x.id; }) };
    } else {
      S.sua = { id: null, ngay: homNay(), bai: [], ghiChu: '', tomTat: '', trongTam: '', nhanXet: '', kn: [], kt: false, bt: [], timBai: '' };
    }
    S.view = 'nk';
    ve();
    var f = $('#khaSua');
    if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function btMoi(loai) {
    var s = S.sua;
    var it = { loai: loai, han: hanMacDinh(s.ngay), ghiChu: '' };
    var dauSbt = s.bai.filter(coSbt)[0] || '';
    if (loai === 'bai-web') { it.bai = s.bai[0] || ''; it.phan = []; }
    if (loai === 'sbt-web' || loai === 'sbt-giay') it.bai = dauSbt;
    if (loai === 'sbt-giay') it.kemDien = true;
    if (loai === 'chep-chu') { it.bai = s.bai[0] || ''; it.tu = []; it.dong = 3; }
    if (loai === 'anh') it.tieuDe = '';
    if (loai === 'de-on') window.HyvAdminDeOn.moi(it);
    s.bt.push(it);
  }
  function veSua() {
    var s = S.sua;
    var tim = boDau(s.timBai).trim();
    var kq = tim ? BAI.filter(function (b) { return tim.split(/\s+/).every(function (w) { return b.tim.indexOf(w) >= 0; }); }).slice(0, 24) : [];
    var html = '<section class="kh-a-sua" id="khaSua"><h3>' + (s.id ? '✏️ Sửa buổi học' : '＋ Buổi học mới') + '</h3>' +
      '<label class="kh-a-dong"><b>Ngày học</b><input type="date" id="khaNgay" value="' + esc(s.ngay) + '"></label>' +
      '<div class="kh-a-dong"><b>Bài đã học</b><div class="kh-a-bai">' + (s.bai.length ? s.bai.map(function (u) {
        return '<span class="kh-a-chip is-chon">' + esc(nhanBai(u) + ': ' + (BAI_URL[u] || {}).ten) + ' <button type="button" data-bobai="' + esc(u) + '" aria-label="Bỏ bài này">✕</button></span>';
      }).join('') : '<span class="tr-muted">Chưa chọn bài nào — tìm bên dưới rồi bấm để thêm.</span>') + '</div>' +
      '<input type="search" id="khaTim" placeholder="Tìm bài: vd “hsk1 3”, “HSK 2 3.0 bài 5”, “你好”…" value="' + esc(s.timBai) + '" autocomplete="off">' +
      (kq.length ? '<div class="kh-a-kq">' + kq.map(function (b) {
        var co = s.bai.indexOf(b.url) >= 0;
        return '<button type="button" class="kh-a-chip' + (co ? ' is-chon' : '') + '" data-thembai="' + esc(b.url) + '">' + (co ? '✓ ' : '＋ ') + esc(b.cap + ' · Bài ' + b.so + ': ' + b.ten) + (b.zh ? ' <span class="kh-zh">' + esc(b.zh) + '</span>' : '') + '</button>';
      }).join('') + '</div>' : (tim ? '<p class="tr-muted">Không thấy bài nào.</p>' : '')) + '</div>' +
      veTkSua(s) +
      '<label class="kh-a-dong"><b>Lời dặn / ghi chú buổi học</b><textarea id="khaGhi" rows="3" maxlength="2000" placeholder="Vd: Hôm nay học chào hỏi, ôn 5 từ mới…">' + esc(s.ghiChu) + '</textarea></label>' +
      '<div class="kh-a-dong"><b>Bài tập về nhà</b>' + s.bt.map(veBtSua).join('') +
      '<div class="kh-a-them">' + Object.keys(LOAI).map(function (k) {
        return '<button type="button" class="btn btn-outline" data-thembt="' + k + '">＋ ' + LOAI[k].ic + ' ' + esc(LOAI[k].ten) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="kh-a-luu"><button type="button" class="btn btn-primary" id="khaLuu">💾 Lưu buổi học</button>' +
      '<button type="button" class="btn btn-outline" id="khaHuy">Hủy</button><span class="kh-a-loi" id="khaLoiSua"></span></div></section>';
    return html;
  }
  // Tong ket buoi hoc (hoc sinh xem o /khoa-hoc): buoi thu k / N + noi dung du kien theo lo trinh
  function soBuoiSua(s) {
    var truoc = (S.d.buoi || []).filter(function (b) { return b.id !== s.id && b.ngay <= s.ngay; }).length;
    return truoc + 1;
  }
  function veTkSua(s) {
    var lt = S.d.loTrinh, k = soBuoiSua(s), kh = lt && lt.keHoach && lt.keHoach[k - 1];
    return '<fieldset class="kh-a-tkSua"><legend>📋 Tổng kết buổi học <span class="tr-muted">(học sinh xem trong Khóa học của tôi)</span></legend>' +
      '<p class="kh-a-nho">Đây là <b>buổi ' + k + (lt ? '/' + lt.tongBuoi : '') + '</b>' + (kh ? ' · theo lộ trình: <i>' + esc(kh) + '</i>' : '') + '</p>' +
      '<label class="kh-a-dong"><b>📖 Hôm nay lớp đã học gì</b><textarea id="khaTomTat" rows="3" maxlength="1500" placeholder="Vd: Học bài 3 — hỏi tên, giới thiệu bản thân; luyện thanh 3; chơi trò Nối chữ–âm.">' + esc(s.tomTat) + '</textarea></label>' +
      '<div class="kh-a-them"><button type="button" class="btn btn-outline" id="khaGoiY">✨ Điền nhanh từ bài đã chọn' + (kh ? ' + lộ trình' : '') + '</button></div>' +
      '<label class="kh-a-dong"><b>⭐ Trọng tâm cần nhớ</b><textarea id="khaTrongTam" rows="2" maxlength="800" placeholder="Vd: 你叫什么名字？ · 我叫… · thanh 3 + thanh 3 → thanh 2 + thanh 3">' + esc(s.trongTam) + '</textarea></label>' +
      '<div class="kh-a-dong"><b>🎯 Kỹ năng đã luyện trong buổi</b><div class="kh-a-kn-chon">' + KN.map(function (k) {
        return '<label class="kh-a-chip"><input type="checkbox" data-kn="' + k[0] + '"' + ((s.kn || []).indexOf(k[0]) >= 0 ? ' checked' : '') + '> ' + k[1] + '</label>';
      }).join('') + '</div></div>' +
      '<label class="kh-a-dong kh-a-ktChon"><input type="checkbox" id="khaKt"' + (s.kt ? ' checked' : '') + '> <b>📝 Đây là buổi kiểm tra</b> <span class="tr-muted">— điểm trung bình bài tập của buổi này hiện trên ô buổi trong lộ trình của từng em</span></label>' +
      '<label class="kh-a-dong"><b>💬 Nhận xét chung của cô</b><textarea id="khaNhanXet" rows="2" maxlength="1500" placeholder="Vd: Cả lớp phát âm tiến bộ; cần ôn thêm chữ 名 và 字.">' + esc(s.nhanXet) + '</textarea></label>' +
      '</fieldset>';
  }

  /* ----- 🗺️ lộ trình khóa ----- */
  function veLt() {
    var lt = S.ltSua || S.d.loTrinh || null;
    var lop = S.d.lop || {};
    var x = lt || { ten: '', tongBuoi: 30, batDau: '', lich: '', mucTieu: '', giaiDoan: [], keHoach: [] };
    var daHoc = (S.d.buoi || []).length;
    var gd = (x.giaiDoan || []).slice();
    while (gd.length < 4) gd.push({ ten: '', den: '' });
    return '<section class="kh-a-sua kh-a-lt" id="khaLt"><h3>🗺️ Lộ trình khóa học — ' + esc(lop.ten || '') + '</h3>' +
      '<p class="kh-a-nho">Học sinh thấy: tiến độ <b>buổi k/N</b>, các giai đoạn, ô từng buổi (màu theo điểm danh), nội dung buổi tới. Lớp đã có <b>' + daHoc + '</b> buổi được ghi.' + (lt ? '' : ' <b>Lớp này chưa có lộ trình.</b>') + '</p>' +
      '<div class="kh-a-hang">' +
        '<label class="kh-a-dong"><b>Tên khóa</b><input type="text" id="ltTen" maxlength="80" value="' + esc(x.ten) + '" placeholder="Vd: HSK 1 cấp tốc — tối T2/T4/T6"></label>' +
        '<label class="kh-a-dong"><b>Tổng số buổi</b><input type="number" id="ltTong" min="1" max="200" value="' + esc(x.tongBuoi) + '"> ' +
          '<button type="button" class="btn btn-outline" data-ltso="30">30</button> <button type="button" class="btn btn-outline" data-ltso="40">40</button></label>' +
        '<label class="kh-a-dong"><b>Ngày khai giảng</b><input type="date" id="ltBatDau" value="' + esc(x.batDau) + '"></label>' +
      '</div>' +
      '<div class="kh-a-dong"><b>Học vào các thứ</b> <span class="tr-muted">để 20:00 tối hôm trước web nhắc cả lớp “📅 Mai học buổi k/N” (em đã bật thông báo)</span><div class="kh-a-kn-chon">' +
        [1, 2, 3, 4, 5, 6, 0].map(function (t) { return '<label class="kh-a-chip"><input type="checkbox" data-thu="' + t + '"' + ((x.thu || []).indexOf(t) >= 0 ? ' checked' : '') + '> ' + (t ? 'Thứ ' + (t + 1) : 'Chủ nhật') + '</label>'; }).join('') +
        ' <label class="kh-a-chip">Giờ vào lớp <input type="time" id="ltGio" value="' + esc(x.gio || '') + '"></label></div></div>' +
      '<label class="kh-a-dong"><b>Lịch học (chữ hiện cho học sinh)</b><input type="text" id="ltLich" maxlength="120" value="' + esc(x.lich) + '" placeholder="Vd: Thứ 2 · 4 · 6, 19:00–20:30"></label>' +
      '<label class="kh-a-dong"><b>Mục tiêu khóa học</b><textarea id="ltMucTieu" rows="3" maxlength="800" placeholder="Vd: Học xong HSK 1 (3.0): 300 từ, tự giới thiệu, hỏi giờ, mua đồ; thi thử HSK 1 đạt 180+.">' + esc(x.mucTieu) + '</textarea></label>' +
      '<div class="kh-a-dong"><b>Giai đoạn</b> <span class="tr-muted">tên + học đến buổi số mấy (bỏ trống nếu không chia)</span>' +
        gd.map(function (g, i) { return '<div class="kh-a-gd"><input type="text" data-gdten="' + i + '" maxlength="60" value="' + esc(g.ten) + '" placeholder="Giai đoạn ' + (i + 1) + '"> <span>đến buổi</span> <input type="number" data-gdden="' + i + '" min="1" max="200" value="' + esc(g.den) + '"></div>'; }).join('') +
        '<div class="kh-a-them"><button type="button" class="btn btn-outline" id="ltMau">✨ Chia mẫu 3 giai đoạn + ôn tập / kiểm tra</button></div></div>' +
      '<label class="kh-a-dong"><b>Nội dung dự kiến từng buổi</b> <span class="tr-muted">mỗi dòng = 1 buổi (dòng 1 = buổi 1). Buổi đã học mà cô có ghi tổng kết thì học sinh thấy tổng kết thật.</span>' +
        '<textarea id="ltKeHoach" rows="12" placeholder="Bài 1 — Chào hỏi&#10;Bài 2 — Cảm ơn, xin lỗi&#10;Ôn tập bài 1–2&#10;…">' + esc((x.keHoach || []).join('\n')) + '</textarea></label>' +
      '<div class="kh-a-them"><button type="button" class="btn btn-outline" id="ltTuBai">📚 Điền dòng trống bằng bài đã dạy</button></div>' +
      '<div class="kh-a-luu"><button type="button" class="btn btn-primary" id="ltLuu">💾 Lưu lộ trình</button>' +
        (S.d.loTrinh ? '<button type="button" class="btn btn-outline kh-a-xoa" id="ltXoa">Bỏ lộ trình</button>' : '') +
        '<a class="btn btn-outline" href="/khoa-hoc" target="_blank" rel="noopener">👀 Xem trang học sinh</a><span class="kh-a-loi" id="ltLoi"></span></div>' +
      '</section>' + veNxHs();
  }
  // Nhan xet cuoi khoa tung em: in tren "Phiếu tổng kết" cua em do (moi em chi thay cua minh)
  function veNxHs() {
    var lt = S.d.loTrinh;
    var hs = (S.d.hs || []).filter(function (h) { return h.tk; });
    var h = '<section class="kh-a-sua kh-a-nxhs" id="khaNxHs"><h3>💬 Nhận xét từng em — in trên Phiếu tổng kết</h3>';
    if (!lt) return h + '<p class="tr-muted">Cô lưu lộ trình ở trên trước, rồi ghi nhận xét cho từng em.</p></section>';
    if (!hs.length) return h + '<p class="tr-muted">Lớp chưa có em nào vào lớp trên web.</p></section>';
    var nx = lt.nhanXetHs || {};
    return h + '<p class="kh-a-nho">Học sinh bấm <b>“🧾 Phiếu tổng kết”</b> ở trang Khóa học: chuyên cần, bài tập, điểm, kỹ năng, nhận xét của cô — in hoặc lưu PDF gửi phụ huynh. Mỗi em chỉ thấy nhận xét của mình.</p>' +
      hs.map(function (x) {
        return '<div class="kh-a-nxdong"><b>' + esc(x.ten) + '</b><textarea rows="2" maxlength="1000" data-nxhs="' + esc(x.id) + '" placeholder="Vd: Em chăm, phát âm chuẩn; cần luyện viết chữ Hán đều tay hơn.">' + esc(nx[x.id] || '') + '</textarea>' +
          '<button type="button" class="btn btn-outline" data-luunx="' + esc(x.id) + '">💾 Lưu</button><span class="kh-a-loi" data-nxloi="' + esc(x.id) + '"></span></div>';
      }).join('') + '</section>';
  }
  function docLt(h) {
    var gd = [];
    $all('[data-gdten]', h).forEach(function (el) {
      var i = el.getAttribute('data-gdten'), d = $('[data-gdden="' + i + '"]', h);
      gd.push({ ten: el.value.trim(), den: d && d.value ? Number(d.value) : '' });
    });
    return {
      ten: $('#ltTen', h).value.trim(), tongBuoi: Number($('#ltTong', h).value) || 0, batDau: $('#ltBatDau', h).value,
      lich: $('#ltLich', h).value.trim(), gio: $('#ltGio', h).value, thu: $all('[data-thu]', h).filter(function (c) { return c.checked; }).map(function (c) { return Number(c.getAttribute('data-thu')); }), mucTieu: $('#ltMucTieu', h).value.trim(), giaiDoan: gd,
      keHoach: $('#ltKeHoach', h).value.split('\n').map(function (l) { return l.replace(/^\s*(buổi\s*)?\d+\s*[.:)–-]\s*/i, '').trim(); })
    };
  }
  function ganLt(h) {
    var f = $('#khaLt', h);
    if (!f) return;
    var veLai = function (x) { S.ltSua = x; ve(); };
    $all('[data-ltso]', f).forEach(function (b) { b.addEventListener('click', function () { $('#ltTong', f).value = b.getAttribute('data-ltso'); }); });
    $('#ltMau', f).addEventListener('click', function () {
      var x = docLt(f), N = x.tongBuoi || 30;
      var a = Math.round(N / 3), b = Math.round((2 * N) / 3);
      x.giaiDoan = [{ ten: 'Giai đoạn 1 · Nền tảng', den: a }, { ten: 'Giai đoạn 2 · Mở rộng', den: b }, { ten: 'Giai đoạn 3 · Tổng ôn & thi', den: N }];
      var kh = x.keHoach.slice(0, N);
      while (kh.length < N) kh.push('');
      [[a, 'Ôn tập + kiểm tra giai đoạn 1'], [b, 'Ôn tập + kiểm tra giai đoạn 2'], [N - 1, 'Tổng ôn cả khóa'], [N, 'Kiểm tra cuối khóa · tổng kết']].forEach(function (p) { if (p[0] >= 1 && !kh[p[0] - 1]) kh[p[0] - 1] = p[1]; });
      x.keHoach = kh;
      veLai(x);
    });
    $('#ltTuBai', f).addEventListener('click', function () {
      var x = docLt(f);
      var tang = (S.d.buoi || []).slice().sort(function (p, q) { return p.ngay < q.ngay ? -1 : p.ngay > q.ngay ? 1 : 0; });
      tang.forEach(function (b, i) {
        if (x.keHoach[i]) return;
        while (x.keHoach.length < i) x.keHoach.push('');
        x.keHoach[i] = b.bai.map(function (y) { return y.cap + ' · Bài ' + y.so + ': ' + y.ten; }).join('; ');
      });
      veLai(x);
    });
    $('#ltLuu', f).addEventListener('click', function () {
      var x = docLt(f), loi = $('#ltLoi', f), nut = this;
      if (!(x.tongBuoi >= 1 && x.tongBuoi <= 200)) { loi.textContent = 'Tổng số buổi từ 1 đến 200.'; return; }
      nut.disabled = true; loi.textContent = '';
      x.lop = S.lop;
      api('POST', '/api/admin/khoa-hoc/lo-trinh', x).then(function (r) { S.d.loTrinh = r.loTrinh; S.ltSua = null; ve(); var l = $('#ltLoi'); if (l) { l.textContent = '✓ Đã lưu — học sinh thấy ngay.'; l.classList.add('is-ok'); } })
        .catch(function (e) { nut.disabled = false; loi.textContent = e.message; });
    });
    $all('[data-luunx]', h).forEach(function (b) {
      b.addEventListener('click', function () {
        var uid = b.getAttribute('data-luunx'), ta = $('[data-nxhs="' + uid + '"]', h), loi = $('[data-nxloi="' + uid + '"]', h);
        b.disabled = true;
        api('POST', '/api/admin/khoa-hoc/nhan-xet-hs', { lop: S.lop, uid: uid, nx: ta.value }).then(function () {
          var lt = S.d.loTrinh; lt.nhanXetHs = lt.nhanXetHs || {}; if (ta.value.trim()) lt.nhanXetHs[uid] = ta.value.trim(); else delete lt.nhanXetHs[uid];
          loi.textContent = '✓ Đã lưu'; loi.classList.add('is-ok');
        }).catch(function (e) { loi.textContent = e.message; loi.classList.remove('is-ok'); }).then(function () { b.disabled = false; });
      });
    });
    var xoa = $('#ltXoa', f);
    if (xoa) xoa.addEventListener('click', function () {
      if (!window.confirm('Bỏ lộ trình của lớp này? Nhật ký buổi học và bài tập vẫn giữ nguyên.')) return;
      api('POST', '/api/admin/khoa-hoc/lo-trinh', { lop: S.lop, xoa: 1 }).then(function () { S.d.loTrinh = null; S.ltSua = null; ve(); }).catch(function (e) { alert(e.message); });
    });
  }

  function veBtSua(it, i) {
    var L = LOAI[it.loai];
    var h = '<fieldset class="kh-a-btsua" data-i="' + i + '"><legend>' + L.ic + ' Bài tập ' + (i + 1) + ': ' + esc(L.ten) + '</legend>' +
      '<button type="button" class="kh-a-boBt" data-bobt="' + i + '" aria-label="Xóa bài tập này">✕ Xóa</button>';
    if (it.loai === 'bai-web' || it.loai === 'sbt-web' || it.loai === 'sbt-giay' || it.loai === 'chep-chu') {
      var chiSbt = it.loai === 'sbt-web' || it.loai === 'sbt-giay';
      h += '<label class="kh-a-dong"><b>Bài' + (it.loai === 'chep-chu' ? ' (để lấy từ vựng, không bắt buộc)' : '') + '</b>' + chonBaiHtml(it.bai || '', chiSbt, 'data-f="bai"') + '</label>';
      if (chiSbt) h += '<p class="kh-a-nho">Chỉ hiện bài có sách bài tập trên web (HSK 1 bài 3–15, HSK 1/2/3 (3.0)).</p>';
    }
    if (it.loai === 'de-on') h += window.HyvAdminDeOn.ve(it, i);
    if (it.loai === 'bai-web') {
      h += '<div class="kh-a-dong"><b>Phần cần làm</b> <span class="tr-muted">(không chọn = làm phần nào cũng được)</span><div class="kh-a-phan">' + PHAN.map(function (p) {
        return '<label><input type="checkbox" data-phan="' + p[0] + '"' + ((it.phan || []).indexOf(p[0]) >= 0 ? ' checked' : '') + '> ' + p[1] + '</label>';
      }).join('') + '</div></div>';
    }
    if (it.loai === 'sbt-giay') {
      h += '<div class="kh-a-dong kh-a-hang"><label>Từ câu <input type="number" min="1" max="300" data-f="tu" value="' + esc(it.tu == null ? '' : it.tu) + '"></label>' +
        '<label>Đến câu <input type="number" min="1" max="300" data-f="den" value="' + esc(it.den == null ? '' : it.den) + '"></label>' +
        '<label><input type="checkbox" data-f="kemDien"' + (it.kemDien ? ' checked' : '') + '> Kèm câu điền từ (做一做)</label>' +
        '<button type="button" class="btn btn-outline" data-xemphieu="' + i + '">👀 Xem phiếu</button></div>' +
        '<p class="kh-a-nho">Để trống “từ / đến câu” = cả bài. Số câu theo đúng số trong sách (phần Mô phỏng đề thi). ' +
        '⚠ Đáp án trên web do cô/trang web tự giải (sách không kèm đáp án) — cô gửi đáp án chính thức để sửa nếu thấy sai.</p>' +
        (S.phieu[it.bai] && S.phieu[it.bai].mo ? vePhieuXem(it) : '');
    }
    if (it.loai === 'chep-chu') {
      var tuBai = S.tu[it.bai];
      h += '<label class="kh-a-dong"><b>Chữ / từ cần chép</b> <span class="tr-muted">(gõ, cách nhau bằng dấu cách hoặc dấu phẩy)</span>' +
        '<textarea rows="2" data-f="tuChu" lang="zh-CN" placeholder="你 好 谢谢 …">' + esc((it.tu || []).map(function (t) { return t.zh; }).join(' ')) + '</textarea></label>' +
        (it.bai ? '<button type="button" class="btn btn-outline" data-laytu="' + i + '">' + (tuBai ? '↻ Từ vựng của bài' : '📖 Lấy từ vựng của bài') + '</button>' : '') +
        (tuBai && tuBai.length ? '<div class="kh-a-kq">' + tuBai.map(function (t) {
          var co = (it.tu || []).some(function (x) { return x.zh === t.zh; });
          return '<button type="button" class="kh-a-chip' + (co ? ' is-chon' : '') + '" data-tu="' + i + '|' + esc(t.zh) + '"><span class="kh-zh">' + esc(t.zh) + '</span> ' + esc(t.py) + '</button>';
        }).join('') + '</div>' : '') +
        '<label class="kh-a-dong kh-a-hang">Mỗi chữ chép <input type="number" min="1" max="10" data-f="dong" value="' + esc(it.dong || 3) + '"> dòng</label>';
    }
    if (it.loai === 'anh') {
      h += '<label class="kh-a-dong"><b>Tên bài tập</b><input type="text" maxlength="120" data-f="tieuDe" value="' + esc(it.tieuDe || '') + '" placeholder="Vd: Sách bài tập giấy trang 12–13"></label>';
    }
    h += '<div class="kh-a-hang"><label class="kh-a-dong"><b>Dặn thêm</b><input type="text" maxlength="300" data-f="ghiChu" value="' + esc(it.ghiChu || '') + '" placeholder="Không bắt buộc"></label>' +
      '<label class="kh-a-dong"><b>Hạn nộp (hết ngày)</b><input type="date" data-f="han" value="' + esc(it.han || '') + '"></label></div>';
    if (it.coNop) h += '<p class="kh-a-nho">⚠ Đã có học sinh nộp bài này. Xóa bài tập hoặc đổi loại sẽ xóa luôn bài nộp và ảnh.</p>';
    return h + '</fieldset>';
  }
  function vePhieuXem(it) {
    var p = S.phieu[it.bai];
    if (!p.cau) return '<p class="tr-muted">Đang tải phiếu…</p>';
    var tu = it.tu === '' || it.tu == null ? null : Number(it.tu), den = it.den === '' || it.den == null ? null : Number(it.den);
    var co = tu != null || den != null;
    var ds = p.cau.filter(function (r) {
      if (r.dien) return !!it.kemDien;
      if (!co) return true;
      return r.num != null && (tu == null || r.num >= tu) && (den == null || r.num <= den);
    });
    var nhom = '';
    return '<div class="kh-a-phieu"><b>Phiếu sẽ có ' + ds.length + ' câu</b> (' + ds.filter(function (r) { return r.dap; }).length + ' câu máy chấm được):' +
      ds.map(function (r) {
        var dau = r.nhom !== nhom ? '<div class="kh-a-pnhom">' + esc((nhom = r.nhom)) + '</div>' : '';
        return dau + '<span class="kh-a-pcau">' + esc(r.so) + ': ' + (r.loai === 'tu-do' ? '<i>tự viết</i>' : '<b>' + esc(r.loai === 'ds' ? r.dap + ' (✓/✗)' : r.dap || '?') + '</b>') + '</span>';
      }).join('') + '</div>';
  }
  function docSua() {
    // doc lai cac o nhap vao S.sua (truoc khi ve lai / luu)
    var s = S.sua, f = $('#khaSua');
    if (!s || !f) return;
    var ng = $('#khaNgay', f); if (ng) s.ngay = ng.value;
    var gh = $('#khaGhi', f); if (gh) s.ghiChu = gh.value;
    var t1 = $('#khaTomTat', f); if (t1) s.tomTat = t1.value;
    var t2 = $('#khaTrongTam', f); if (t2) s.trongTam = t2.value;
    var t3 = $('#khaNhanXet', f); if (t3) s.nhanXet = t3.value;
    if ($('[data-kn]', f)) s.kn = $all('[data-kn]', f).filter(function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-kn'); });
    var kt = $('#khaKt', f); if (kt) s.kt = kt.checked;
    var tm = $('#khaTim', f); if (tm) s.timBai = tm.value;
    $all('.kh-a-btsua', f).forEach(function (fs) {
      var it = s.bt[Number(fs.getAttribute('data-i'))];
      if (!it) return;
      $all('[data-f]', fs).forEach(function (el) {
        var k = el.getAttribute('data-f');
        if (k === 'kemDien') it.kemDien = el.checked;
        else if (k === 'tuChu') {
          var cu = {};
          (it.tu || []).forEach(function (t) { cu[t.zh] = t; });
          var tuBai = {};
          (S.tu[it.bai] || []).forEach(function (t) { tuBai[t.zh] = t; });
          it.tu = el.value.split(/[\s,，、;；]+/).filter(Boolean).filter(function (z, j, a) { return a.indexOf(z) === j; })
            .map(function (z) { return cu[z] || tuBai[z] || { zh: z, py: '', vn: '' }; });
        } else it[k] = el.value;
      });
      if (it.loai === 'bai-web') it.phan = $all('[data-phan]', fs).filter(function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-phan'); });
    });
  }
  function luuSua() {
    docSua();
    var s = S.sua;
    var con = {};
    s.bt.forEach(function (x) { if (x.id) con[x.id] = 1; });
    var mat = (s.bt || []).length < (s.idCu || []).length || (s.idCu || []).some(function (id) { return !con[id]; });
    if (s.id && mat && !window.confirm('Có bài tập bị xóa khỏi buổi này. Bài nộp và ảnh của học sinh ở bài tập đó cũng bị xóa. Tiếp tục?')) return;
    var body = {
      lop: S.lop, ngay: s.ngay, bai: s.bai, ghiChu: s.ghiChu, tomTat: s.tomTat, trongTam: s.trongTam, nhanXet: s.nhanXet, kn: s.kn, kt: s.kt,
      // 'tu': chep-chu = danh sach chu; sbt-giay = so "tu cau" (may chu doc theo loai)
      bt: s.bt.map(function (x) {
        return { id: x.id, loai: x.loai, bai: x.bai, phan: x.phan, tu: x.tu === '' ? null : x.tu, den: x.den === '' ? null : x.den, kemDien: x.kemDien,
          dong: x.dong, tieuDe: x.tieuDe, cap: x.cap, cau: x.cau, ghiChu: x.ghiChu, han: x.han };
      })
    };
    var nut = $('#khaLuu');
    if (nut) nut.disabled = true;
    api('POST', '/api/admin/khoa-hoc/buoi' + (s.id ? '/' + s.id : ''), body).then(function () {
      S.sua = null;
      return tai();
    }).catch(function (e) {
      if (nut) nut.disabled = false;
      var l = $('#khaLoiSua'); if (l) l.textContent = e.message;
    });
  }

  /* ----- chấm bài ----- */
  function veCham() {
    var ds = S.cham;
    var html = '<div class="kh-a-cu"><label class="kh-a-chk"><input type="checkbox" id="khaChamTat"' + (S.chamTat ? ' checked' : '') + '> Xem cả bài đã chấm</label></div>';
    if (!ds) return html + '<p class="tr-muted">Đang tải…</p>';
    if (!ds.length) return html + '<p class="kh-a-trong">🎉 Không còn bài nào cần chấm. Bài nộp ảnh mới của học sinh sẽ hiện ở đây.</p>';
    return html + ds.map(function (x) { return veTheCham(x); }).join('');
  }
  // de on: may da cham; the chi de mo bai lam (co doc doan van, sua diem tung cau)
  function veTheDe(x) {
    return '<article class="kh-a-cham"><div class="kh-a-cham-dau"><div><b class="kh-a-ten">' + esc(x.ten) + '</b> <span class="tr-muted">· buổi ' + ngayNgan(x.ngay) + '</span>' + (x.muon ? ' <span class="kh-a-so is-lai">nộp muộn</span>' : '') + '</div>' +
      (x.tt === 'lam-lai' ? '<span class="kh-a-so is-lai">↺ Đã yêu cầu làm lại</span>' : '<span class="kh-a-so ' + (x.tuDong ? 'is-cho' : 'is-xong') + '">' + diemDep(x.diem) + '/10' + (x.tuDong ? ' · cần xem' : '') + '</span>') + '</div>' +
      '<p class="kh-a-btten">📝 ' + esc(x.btTen) + '</p><div class="kh-a-luu"><button type="button" class="btn btn-primary" data-mode="' + esc(x.bt + '|' + x.hs) + '">Mở bài làm</button></div></article>';
  }
  function moDe(bt, hs) {
    var ten = '', h = (S.d.hs || []).filter(function (y) { return y.id === hs; })[0];
    (S.d.buoi || []).forEach(function (b) { b.bt.forEach(function (x) { if (x.id === bt) ten = x.ten; }); });
    window.HyvAdminDeOn.moBai(api, bt, hs, h ? h.ten : 'Học sinh', ten, tai);
  }
  // Bang diem ca lop cua 1 de on: moi em 1 dong (diem, so cau dung, lan lam), bam "Xem bài" -> tung cau em viet + may cham the nao
  function moDiemLop(bt) {
    var it = null;
    (S.d.buoi || []).forEach(function (b) { b.bt.forEach(function (x) { if (x.id === bt) it = x; }); });
    if (!it) return;
    var hs = (S.d.hs || []).filter(function (h) { return h.tk; });
    var nop = hs.filter(function (h) { var m = it.m[h.id]; return m && m.tt === 'cham' && m.diem != null; });
    var tb = nop.length ? Math.round(10 * nop.reduce(function (t, h) { return t + it.m[h.id].diem; }, 0) / nop.length) / 10 : null;
    var dong = hs.map(function (h, i) {
      var m = it.m[h.id] || { tt: 'chua' }, co = m.tt === 'cham' && m.diem != null;
      var tt = co ? '<b class="deoa-d">' + diemDep(m.diem) + '</b><small>/10</small>'
        : m.tt === 'lam-lai' ? '<span class="tr-muted">↺ đang làm lại</span>'
        : m.nhap ? '<span class="tr-muted">✏️ đang làm ' + m.nhap.so + '/' + m.nhap.tong + '</span>'
        : '<span class="tr-muted">' + (m.tt === 'qua-han' ? '✗ quá hạn, chưa làm' : '○ chưa làm') + '</span>';
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(h.ten) + '</td><td class="deoa-cho">' + tt + '</td><td>' + (co && m.tong ? m.dung + '/' + m.tong + ' câu' : '') + (co && m.lan > 1 ? '<small>làm ' + m.lan + ' lần, cao nhất ' + diemDep(m.cao) + '</small>' : '') + (m.muon ? '<small>nộp muộn</small>' : '') + '</td>' +
        '<td>' + (co || m.tt === 'lam-lai' ? '<button type="button" class="btn btn-outline" data-xembai="' + esc(h.id) + '">Xem bài</button>' : '') + '</td></tr>';
    }).join('');
    var m = window.HyvAdminDeOn.cuaSo('<h3>Điểm cả lớp</h3><p class="tr-muted">' + esc(it.ten) + ' · ' + nop.length + '/' + hs.length + ' em đã nộp' + (tb != null ? ' · trung bình ' + diemDep(tb) : '') + '</p>' +
      '<p><button type="button" class="btn btn-primary" data-calopm>📋 Xem bài cả lớp (tất cả câu trả lời)</button></p>' +
      '<p class="kh-a-nho">Điểm là lần nộp đầu tiên; các lần sau em làm để luyện. Bấm <b>Xem bài</b> để xem từng câu em viết, đáp án mẫu và máy chấm thế nào — câu em viết đúng mà máy chưa nhận thì cô bấm lại điểm câu đó.</p>' +
      '<div class="deoa-bang"><table><thead><tr><th>#</th><th>Học sinh</th><th>Điểm</th><th>Kết quả</th><th></th></tr></thead><tbody>' + dong + '</tbody></table></div>' +
      '<div class="kh-a-luu"><button type="button" class="btn btn-outline" data-dong>Đóng</button></div>');
    $all('[data-xembai]', m).forEach(function (b) { b.addEventListener('click', function () { moDe(bt, b.getAttribute('data-xembai')); }); });
    $('[data-calopm]', m).addEventListener('click', function () { moCaLop(bt); });
  }
  function moCaLop(bt) {
    var ten = '';
    (S.d.buoi || []).forEach(function (b) { b.bt.forEach(function (x) { if (x.id === bt) ten = x.ten; }); });
    var hs = (S.d.hs || []).filter(function (h) { return h.tk; }).map(function (h) { return { id: h.id, ten: h.ten }; });
    window.HyvAdminDeOn.moCaLop(api, bt, ten, hs, function (id) { moDe(bt, id); });
  }
  // cau lop da duoc giao trong cac de truoc (trinh soan uu tien cau chua dung)
  function cauDaGiao(it) {
    var co = {};
    (S.d.buoi || []).forEach(function (b) { b.bt.forEach(function (x) { if (x.loai === 'de-on' && x.id !== it.id) (x.raw.cau || []).forEach(function (m) { co[m] = 1; }); }); });
    return co;
  }
  function veTheCham(x, trongModal) {
    if (x.loai === 'de-on') return veTheDe(x);
    var k = x.bt + '|' + x.hs;
    var L = LOAI[x.loai] || {};
    var trang = x.tt === 'cho' ? '<span class="kh-a-so is-cho">⏳ Chờ chấm</span>' : x.tt === 'lam-lai' ? '<span class="kh-a-so is-lai">↺ Đã yêu cầu làm lại</span>'
      : x.tuDong ? '<span class="kh-a-so is-cho">🤖 Máy đã chấm — cô xem ảnh đối chiếu</span>' : x.tt === 'cham' ? '<span class="kh-a-so is-xong">⭐ Đã chấm ' + diemDep(x.diem) + '</span>' : '<span class="kh-a-so">Chưa nộp</span>';
    var anh = x.anh && x.anh.length ? '<div class="kh-a-anh">' + x.anh.map(function (id, i) {
      return '<button type="button" class="kh-a-anh-o" data-xem="' + esc(k) + '|' + i + '"><img data-anh="' + esc(id) + '" alt="Ảnh ' + (i + 1) + '"></button>';
    }).join('') + '</div>' : '<p class="tr-muted">' + (x.anhXoa ? 'Ảnh đã tự xóa sau ' + ((S.d && S.d.giuAnh) || 60) + ' ngày.' : 'Chưa có ảnh (chấm được nếu em nộp vở trên lớp).') + '</p>';
    var tu = x.loai === 'chep-chu' && x.tu && x.tu.length ? '<p class="kh-a-tu">Chép: <span class="kh-zh">' + esc(x.tu.map(function (t) { return t.zh; }).join('  ')) + '</span> · mỗi chữ ' + x.dong + ' dòng</p>' : '';
    var phieu = x.loai === 'sbt-giay' ? vePhieuCham(x) : '';
    var nx = x.nx || '';
    var diem = x.diem == null ? '' : x.diem;
    return '<article class="kh-a-cham" data-k="' + esc(k) + '">' +
      '<div class="kh-a-cham-dau"><div><b class="kh-a-ten">' + esc(x.ten) + '</b> <span class="tr-muted">· buổi ' + ngayNgan(x.ngay) + (x.nopLuc ? ' · nộp ' + new Date(x.nopLuc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '') + '</span>' +
        (x.muon ? ' <span class="kh-a-so is-lai">nộp muộn</span>' : '') + '</div>' + trang + '</div>' +
      '<p class="kh-a-btten">' + (L.ic || '') + ' ' + esc(x.btTen) + '</p>' + tu +
      '<div class="kh-a-cham-than">' + anh + phieu + '</div>' +
      '<div class="kh-a-form">' +
        '<div class="kh-a-diem"><span>Điểm:</span>' + [10, 9, 8, 7, 6, 5].map(function (n) {
          return '<button type="button" class="kh-a-dnut' + (Number(diem) === n ? ' is-chon' : '') + '" data-d="' + n + '">' + n + '</button>';
        }).join('') + '<input type="number" min="0" max="10" step="0.5" class="kh-a-dso" value="' + esc(diem) + '" aria-label="Điểm 0–10"></div>' +
        '<div class="kh-a-nhanh"><button type="button" class="kh-a-chip kh-a-maunut" data-maunx title="Mẫu lỗi điển hình: vì sao sai, cách sửa, ví dụ đúng">📚 Nhận xét mẫu</button>' +
          NHAN_XET.map(function (t) { return '<button type="button" class="kh-a-chip" data-nx="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
        '<textarea class="kh-a-nx" rows="' + (nx.length > 160 ? 6 : 2) + '" maxlength="1500" placeholder="Nhận xét cho em (em sẽ đọc được)">' + esc(nx) + '</textarea>' +
        '<div class="kh-a-luu"><button type="button" class="btn btn-primary" data-luucham="' + esc(k) + '">' + (x.tuDong ? '✓ Xác nhận / sửa điểm' : '✓ Lưu điểm') + '</button>' +
        '<button type="button" class="btn btn-outline" data-lamlai="' + esc(k) + '">↺ Yêu cầu làm lại</button>' +
        (trongModal ? '<button type="button" class="btn btn-outline" data-dongmodal="1">Đóng</button>' : '') +
        '<span class="kh-a-loi"></span></div>' +
      '</div></article>';
  }
  function vePhieuCham(x) {
    var tl = x.tl || {};
    var sai = 0;
    var hang = (x.phieu || []).map(function (r) {
      var v = tl[r.k] || '';
      var hien = function (a) { return r.loai === 'ds' && r.keys ? (a === r.keys[0] ? '✓' : a === r.keys[1] ? '✗' : a || '—') : a || '—'; };
      var ok = r.dap ? (r.loai === 'go' ? v && v.replace(/\s+/g, '').toLowerCase() === r.dap.replace(/\s+/g, '').toLowerCase() : v === r.dap) : null;
      if (r.dap && x.kq && x.kq.sai) ok = x.kq.sai.indexOf(r.k) < 0;
      if (ok === false) sai++;
      return '<tr class="' + (ok === false ? 'is-sai' : ok ? 'is-dung' : '') + '"><td>' + esc(r.dien ? 'Điền ' + r.so : r.so) + '</td><td class="kh-zh">' + esc(r.loai === 'tu-do' || r.loai === 'gv' ? '(xem ảnh)' : hien(v)) + '</td>' +
        '<td class="kh-zh">' + esc(r.dap ? hien(r.dap) : '—') + '</td><td>' + (ok === null ? '' : ok ? '✓' : '✗') + '</td></tr>';
    }).join('');
    return '<div class="kh-a-pcham"><b>Phiếu đáp án (' + esc(x.khoang || '') + ')' + (x.kq ? ': đúng ' + x.kq.dung + '/' + x.kq.tong + ' → máy chấm ' + diemDep(x.kq.diem) : ' — em chưa nộp phiếu') + '</b>' +
      '<div class="kh-a-pbang"><table><thead><tr><th>Câu</th><th>Em chọn</th><th>Đáp án</th><th></th></tr></thead><tbody>' + hang + '</tbody></table></div>' +
      '<p class="kh-a-nho">Đáp án trên web do cô/trang tự giải (sách không có đáp án). Phiếu không khớp ảnh thì sửa điểm hoặc yêu cầu làm lại.</p></div>';
  }
  function timCham(k) {
    if (S.modal && S.modal.k === k) return S.modal.x;
    return (S.cham || []).filter(function (x) { return x.bt + '|' + x.hs === k; })[0] || null;
  }
  function luuCham(k, lamLai, the) {
    var nx = $('.kh-a-nx', the).value.trim();
    var d = $('.kh-a-dso', the).value;
    var loi = $('.kh-a-luu .kh-a-loi', the);
    if (!lamLai && d === '') { loi.textContent = 'Chọn điểm trước nhé.'; return; }
    if (lamLai && !nx) { loi.textContent = 'Ghi vài chữ để em biết cần làm lại phần nào.'; $('.kh-a-nx', the).focus(); return; }
    var p = k.split('|');
    $all('button', the).forEach(function (b) { b.disabled = true; });
    api('POST', '/api/admin/khoa-hoc/cham', { bt: p[0], hs: p[1], diem: lamLai ? null : Number(d), nx: nx, lamLai: lamLai }).then(function () {
      if (S.modal) dongModal();
      return tai();
    }).catch(function (e) { loi.textContent = e.message; $all('button', the).forEach(function (b) { b.disabled = false; }); });
  }
  // Mo cham tu bang theo doi (ca em chua nop)
  function moChamTu(btId, hsId) {
    api('GET', '/api/admin/khoa-hoc/cho-cham?lop=' + encodeURIComponent(S.lop) + '&tat=1').then(function (d) {
      var x = d.list.filter(function (y) { return y.bt === btId && y.hs === hsId; })[0];
      if (!x) {
        var b = null, it = null;
        (S.d.buoi || []).forEach(function (bb) { bb.bt.forEach(function (ii) { if (ii.id === btId) { b = bb; it = ii; } }); });
        var h = (S.d.hs || []).filter(function (y) { return y.id === hsId; })[0] || {};
        if (!it) return;
        x = { bt: btId, hs: hsId, ten: h.ten || '', ngay: b.ngay, btTen: it.ten, loai: it.loai, tu: it.tu || [], dong: it.dong || 3, tt: 'chua', anh: [], diem: null, nx: '' };
        if (it.loai === 'sbt-giay') { x.phieu = []; x.khoang = it.khoang; }
      }
      S.modal = { k: btId + '|' + hsId, x: x };
      var m = document.createElement('div');
      m.className = 'kh-a-modal'; m.id = 'khaModal';
      m.innerHTML = '<div class="kh-a-modal-hop" role="dialog" aria-modal="true">' + veTheCham(x, true) + '</div>';
      document.body.appendChild(m);
      ganCham(m);
      napAnh(m);
      m.addEventListener('click', function (e) { if (e.target === m) dongModal(); });
    }).catch(function (e) { alert(e.message); });
  }
  function dongModal() { var m = $('#khaModal'); if (m) m.remove(); S.modal = null; }

  /* ----- ảnh: tải có mật khẩu + xem to (phóng, xoay) ----- */
  function layAnh(id) {
    if (S.anhUrl[id]) return Promise.resolve(S.anhUrl[id]);
    return fetch('/api/khoa-hoc/anh/' + encodeURIComponent(id), { headers: { 'X-Admin-Password': pw() } })
      .then(function (r) { if (!r.ok) throw new Error('x'); return r.blob(); })
      .then(function (b) { S.anhUrl[id] = URL.createObjectURL(b); return S.anhUrl[id]; });
  }
  function napAnh(r) { $all('img[data-anh]', r).forEach(function (img) { layAnh(img.getAttribute('data-anh')).then(function (u) { img.src = u; }).catch(function () { img.alt = 'Lỗi ảnh'; }); }); }
  function moXem(k, i) {
    var x = timCham(k);
    if (!x || !x.anh.length) return;
    S.xem = { ds: x.anh, i: i, xoay: 0, to: false, ten: x.ten };
    var v = $('#khaXem');
    if (!v) {
      v = document.createElement('div');
      v.id = 'khaXem'; v.className = 'kh-a-xem';
      v.innerHTML = '<div class="kh-a-xem-bar"><span id="khaXemTen"></span>' +
        '<button type="button" data-x="truoc" aria-label="Ảnh trước">‹</button><button type="button" data-x="sau" aria-label="Ảnh sau">›</button>' +
        '<button type="button" data-x="trai" aria-label="Xoay trái">⟲</button><button type="button" data-x="phai" aria-label="Xoay phải">⟳</button>' +
        '<button type="button" data-x="to" aria-label="Phóng to / thu nhỏ">🔍</button><button type="button" data-x="dong">Đóng ✕</button></div>' +
        '<div class="kh-a-xem-khung" id="khaXemKhung"><img id="khaXemAnh" alt="Ảnh bài làm"></div>';
      document.body.appendChild(v);
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-x]');
        if (e.target.id === 'khaXemAnh') { S.xem.to = !S.xem.to; veXem(); return; }
        if (!b) { if (e.target.id === 'khaXemKhung') dongXem(); return; }
        var a = b.getAttribute('data-x');
        if (a === 'dong') return dongXem();
        if (a === 'truoc') { S.xem.i = (S.xem.i - 1 + S.xem.ds.length) % S.xem.ds.length; S.xem.xoay = 0; }
        if (a === 'sau') { S.xem.i = (S.xem.i + 1) % S.xem.ds.length; S.xem.xoay = 0; }
        if (a === 'trai') S.xem.xoay -= 90;
        if (a === 'phai') S.xem.xoay += 90;
        if (a === 'to') S.xem.to = !S.xem.to;
        veXem();
      });
    }
    v.hidden = false;
    veXem();
  }
  function veXem() {
    var x = S.xem;
    $('#khaXemTen').textContent = x.ten + ' · ảnh ' + (x.i + 1) + '/' + x.ds.length;
    var img = $('#khaXemAnh');
    layAnh(x.ds[x.i]).then(function (u) { img.src = u; });
    img.style.transform = 'rotate(' + x.xoay + 'deg)';
    $('#khaXem').classList.toggle('is-to', x.to);
  }
  function dongXem() { var v = $('#khaXem'); if (v) v.hidden = true; S.xem = null; }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (S.xem) dongXem(); else if (S.modal) dongModal();
  });

  /* ---------------- sự kiện ---------------- */
  function ganCham(r) {
    $all('.kh-a-cham', r).forEach(function (the) {
      var k = the.getAttribute('data-k');
      $all('.kh-a-dnut', the).forEach(function (b) {
        b.addEventListener('click', function () {
          $('.kh-a-dso', the).value = b.getAttribute('data-d');
          $all('.kh-a-dnut', the).forEach(function (x) { x.classList.toggle('is-chon', x === b); });
        });
      });
      $all('[data-nx]', the).forEach(function (b) {
        b.addEventListener('click', function () {
          var t = $('.kh-a-nx', the), v = b.getAttribute('data-nx');
          t.value = t.value.trim() ? t.value.trim().replace(/[.!]?$/, '') + '. ' + v : v;
        });
      });
      var l = $('[data-luucham]', the); if (l) l.addEventListener('click', function () { luuCham(k, false, the); });
      var ll = $('[data-lamlai]', the); if (ll) ll.addEventListener('click', function () { luuCham(k, true, the); });
      var dm = $('[data-dongmodal]', the); if (dm) dm.addEventListener('click', dongModal);
      $all('[data-xem]', the).forEach(function (b) {
        b.addEventListener('click', function () { var p = b.getAttribute('data-xem').split('|'); moXem(p[0] + '|' + p[1], Number(p[2])); });
      });
    });
  }
  function gan(h) {
    var sel = $('#khaLop', h);
    if (sel) sel.addEventListener('change', function () {
      S.lop = sel.value; S.sua = null; S.cham = null; S.mo = {}; S.ltSua = null;
      try { localStorage.setItem(LOP_KEY, S.lop); } catch (e) { /* bo qua */ }
      tai();
    });
    $all('.kh-a-tab', h).forEach(function (b) {
      b.addEventListener('click', function () {
        S.view = b.getAttribute('data-view');
        if (S.view === 'cham') { S.cham = null; ve(); taiCham().then(ve); } else ve();
      });
    });
    var moi = $('#khaMoi', h); if (moi) moi.addEventListener('click', function () { moSua(null); });
    var tl = $('#khaTaiLai', h); if (tl) tl.addEventListener('click', function () { tai(); });
    $all('[data-bang]', h).forEach(function (b) { b.addEventListener('click', function () { var id = b.getAttribute('data-bang'); S.mo[id] = !S.mo[id]; ve(); }); });
    $all('[data-sua]', h).forEach(function (b) {
      b.addEventListener('click', function () { var id = b.getAttribute('data-sua'); moSua(S.d.buoi.filter(function (x) { return x.id === id; })[0]); });
    });
    $all('[data-xoabuoi]', h).forEach(function (b) {
      b.addEventListener('click', function () {
        var bb = S.d.buoi.filter(function (x) { return x.id === b.getAttribute('data-xoabuoi'); })[0];
        if (!bb || !window.confirm('Xóa buổi ' + ngayDep(bb.ngay) + '? Bài tập, bài nộp và ảnh của học sinh trong buổi này cũng bị xóa, không lấy lại được.')) return;
        api('DELETE', '/api/admin/khoa-hoc/buoi/' + bb.id).then(tai).catch(function (e) { alert(e.message); });
      });
    });
    $all('[data-mocham]', h).forEach(function (b) {
      b.addEventListener('click', function () { var p = b.getAttribute('data-mocham').split('|'); if (b.hasAttribute('data-de')) moDe(p[0], p[1]); else moChamTu(p[0], p[1]); });
    });
    $all('[data-mode]', h).forEach(function (b) { b.addEventListener('click', function () { var p = b.getAttribute('data-mode').split('|'); moDe(p[0], p[1]); }); });
    $all('[data-diemlop]', h).forEach(function (b) { b.addEventListener('click', function () { moDiemLop(b.getAttribute('data-diemlop')); }); });
    $all('[data-calop]', h).forEach(function (b) { b.addEventListener('click', function () { moCaLop(b.getAttribute('data-calop')); }); });
    $all('[data-thongke]', h).forEach(function (b) {
      b.addEventListener('click', function () { var id = b.getAttribute('data-thongke'), ten = ''; S.d.buoi.forEach(function (x) { x.bt.forEach(function (y) { if (y.id === id) ten = y.ten; }); }); window.HyvAdminDeOn.moThongKe(api, id, ten); });
    });
    var ct = $('#khaChamTat', h);
    if (ct) ct.addEventListener('change', function () { S.chamTat = ct.checked; S.cham = null; ve(); taiCham().then(ve); });
    ganCham(h);

    // trinh soan
    var f = $('#khaSua', h);
    if (!f) return;
    var veLai = function () { docSua(); ve(); };
    $all('.kh-a-btsua', f).forEach(function (fs) {
      var it = S.sua.bt[Number(fs.getAttribute('data-i'))];
      if (it && it.loai === 'de-on') window.HyvAdminDeOn.gan(fs, it, { api: api, veLai: function () { if (S.sua) veLai(); }, daDung: cauDaGiao, baiBuoi: S.sua.bai });
    });
    var gy = $('#khaGoiY', f);
    if (gy) gy.addEventListener('click', function () {
      docSua();
      var s = S.sua, lt = S.d.loTrinh, kh = lt && lt.keHoach && lt.keHoach[soBuoiSua(s) - 1];
      var dong = s.bai.map(function (u) { var b = BAI_URL[u] || {}; return nhanBai(u) + ': ' + (b.ten || '') + (b.zh ? ' (' + b.zh + ')' : ''); });
      var them = (kh && dong.indexOf(kh) < 0 ? [kh] : []).concat(dong);
      if (!them.length) { alert('Cô chọn "Bài đã học" trước (hoặc đặt nội dung buổi này trong tab Lộ trình) nhé.'); return; }
      s.tomTat = (s.tomTat ? s.tomTat.replace(/\s+$/, '') + '\n' : '') + them.join('\n');
      ve();
    });
    var tim = $('#khaTim', f);
    var hen = null;
    tim.addEventListener('input', function () {
      clearTimeout(hen);
      hen = setTimeout(function () { var pos = tim.selectionStart; veLai(); var t = $('#khaTim'); if (t) { t.focus(); try { t.setSelectionRange(pos, pos); } catch (e) { /* bo qua */ } } }, 250);
    });
    $all('[data-thembai]', f).forEach(function (b) {
      b.addEventListener('click', function () {
        docSua();
        var u = b.getAttribute('data-thembai'), s = S.sua;
        if (s.bai.indexOf(u) < 0) s.bai.push(u); else s.bai = s.bai.filter(function (x) { return x !== u; });
        ve();
      });
    });
    $all('[data-bobai]', f).forEach(function (b) {
      b.addEventListener('click', function () { docSua(); var u = b.getAttribute('data-bobai'); S.sua.bai = S.sua.bai.filter(function (x) { return x !== u; }); ve(); });
    });
    $all('[data-thembt]', f).forEach(function (b) { b.addEventListener('click', function () { docSua(); btMoi(b.getAttribute('data-thembt')); ve(); }); });
    $all('[data-bobt]', f).forEach(function (b) {
      b.addEventListener('click', function () { docSua(); S.sua.bt.splice(Number(b.getAttribute('data-bobt')), 1); ve(); });
    });
    $all('select[data-f="bai"]', f).forEach(function (s) { s.addEventListener('change', veLai); });
    $all('[data-laytu]', f).forEach(function (b) {
      b.addEventListener('click', function () {
        docSua();
        var it = S.sua.bt[Number(b.getAttribute('data-laytu'))];
        if (!it || !it.bai) return;
        api('GET', '/api/admin/khoa-hoc/tu?bai=' + encodeURIComponent(it.bai)).then(function (d) { S.tu[it.bai] = d.tu; ve(); }).catch(function (e) { alert(e.message); });
      });
    });
    $all('[data-tu]', f).forEach(function (b) {
      b.addEventListener('click', function () {
        docSua();
        var p = b.getAttribute('data-tu').split('|'), it = S.sua.bt[Number(p[0])], zh = p[1];
        if (!it) return;
        var co = (it.tu || []).some(function (x) { return x.zh === zh; });
        if (co) it.tu = it.tu.filter(function (x) { return x.zh !== zh; });
        else it.tu = (it.tu || []).concat((S.tu[it.bai] || []).filter(function (t) { return t.zh === zh; }).slice(0, 1));
        ve();
      });
    });
    $all('[data-xemphieu]', f).forEach(function (b) {
      b.addEventListener('click', function () {
        docSua();
        var it = S.sua.bt[Number(b.getAttribute('data-xemphieu'))];
        if (!it || !it.bai) return;
        var p = S.phieu[it.bai] || (S.phieu[it.bai] = {});
        p.mo = !p.mo;
        ve();
        if (p.mo && !p.cau) api('GET', '/api/admin/khoa-hoc/phieu?bai=' + encodeURIComponent(it.bai)).then(function (d) { p.cau = d.cau; ve(); }).catch(function (e) { p.mo = false; alert(e.message); ve(); });
      });
    });
    $all('[data-f="tu"],[data-f="den"],[data-f="kemDien"]', f).forEach(function (el) {
      el.addEventListener('change', function () { var it = S.sua.bt[Number(el.closest('.kh-a-btsua').getAttribute('data-i'))]; if (it && S.phieu[it.bai] && S.phieu[it.bai].mo) veLai(); });
    });
    var ngay = $('#khaNgay', f);
    ngay.addEventListener('change', function () {
      // doi ngay hoc: han nop chua sua tay thi tinh lai
      var cu = S.sua.ngay;
      docSua();
      S.sua.bt.forEach(function (it) { if (!it.han || it.han === hanMacDinhVoi(cu)) it.han = hanMacDinh(S.sua.ngay); });
      ve();
    });
    $('#khaLuu', f).addEventListener('click', luuSua);
    $('#khaHuy', f).addEventListener('click', function () { S.sua = null; ve(); });
  }
  function hanMacDinhVoi(ngay) { return ngay ? hanMacDinh(ngay) : ''; }

  // admin.js khong biet tab "kh": khi nut tab dang "active" thi hien khung nay, an danh sach / chi tiet hoc sinh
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
    if (!S.d && !S.dang) tai();
  }
  var b = nutTab();
  if (b && window.MutationObserver) new MutationObserver(dongBo).observe(b, { attributes: true, attributeFilter: ['class'] });
  window.__trKhoaHoc = { render: dongBo, reload: tai };
})();
