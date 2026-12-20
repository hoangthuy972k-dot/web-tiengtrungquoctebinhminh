/* Trang quan tri — 3 tab lo cho trang web (2026-12-20):
   🎓 Lớp của cô (data-tab="lopco"): lop sap mo + cam nhan hoc vien cho trang /lop-hoc   (may chu: lop-hoc.js)
   🛠 Lỗi học sinh gặp ("loi"): loi web tu ghi tren may hoc sinh, khong co ten em nao     (loi-may.js)
   💾 Sao lưu ("sluu"): tai du lieu hoc sinh ve may, nhac khi qua 7 ngay                   (sao-luu.js)
   admin.js khong biet cac tab nay: theo doi class "active" cua nut tab de hien / an khung (giong tab gc). */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function goi(url, body) {
    return fetch(url, { method: body ? 'POST' : 'GET', headers: Object.assign({ 'X-Admin-Password': pw() }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined })
      .catch(function () { throw new Error('Không kết nối được máy chủ.'); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ.'); return j; }); });
  }
  function ngayGio(ms) { var d = new Date(ms); return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); }
  function dem(id, n) { var e = $('#' + id); if (e) { e.hidden = !n; e.textContent = n > 99 ? '99+' : String(n); } }

  // Gan 1 tab: khung hien khi nut tab dang active
  function tab(ten, khung, mo) {
    var b = $('.tr-tab[data-tab="' + ten + '"]'), h = $(khung);
    if (!b || !h) return;
    var dong = function () {
      var on = b.classList.contains('active'), truoc = !h.hidden;
      h.hidden = !on;
      if (!on) return;
      ['#trClass', '#trDetail'].forEach(function (s) { var e = $(s); if (e) e.hidden = true; });
      if (!truoc) mo(h);
    };
    new MutationObserver(dong).observe(b, { attributes: true, attributeFilter: ['class'] });
  }

  /* ═════════ 🛠 Lỗi học sinh gặp ═════════ */
  var LOI = { ds: [], homNay: '' };
  var TEN_LOAI = { tieng: ['🔇', 'Không nghe được'], lenh: ['⚠️', 'Trang bị lỗi khi dùng'], file: ['📄', 'Trang tải thiếu'], anh: ['🖼️', 'Ảnh không hiện'], maychu: ['🖥️', 'Máy chủ báo lỗi'] };
  function taiLoi() { return goi('/api/admin/loi-may').then(function (d) { LOI = d; dem('loiTabDem', d.ds.filter(function (x) { return x.ngay[d.homNay]; }).length); }); }
  function nhieu(o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); }
  function chuLoi(x) {
    return (TEN_LOAI[x.loai] || ['', x.loai])[1] + ': ' + x.nd + '\n  Chỗ lỗi: ' + (x.cho || '—') + '\n  Trang: ' + nhieu(x.trang).join(', ') + '\n  Máy: ' +
      nhieu(x.may).map(function (m) { return m + ' (' + x.may[m] + ')'; }).join(', ') + '\n  ' + x.n + ' lần, từ ' + ngayGio(x.dau) + ' tới ' + ngayGio(x.cuoi);
  }
  // 🩺 Kiem tra may chu (tu-kiem.js): ghi thu bang hoc sinh gia roi huy
  var KT = null;
  function veKt() {
    var h = '<div class="aw-kt"><b>🩺 Kiểm tra máy chủ</b><p class="tr-hint">Web ghi thử một học sinh giả vào từng phần rồi hủy ngay, để biết bài làm và điểm của học sinh có được lưu không. Không đụng tới dữ liệu thật.</p>' +
      '<div class="aw-cong-cu"><button type="button" class="btn btn-primary" data-loi="kiem"' + (KT === 'dang' ? ' disabled' : '') + '>' + (KT === 'dang' ? 'Đang kiểm tra…' : KT ? 'Kiểm tra lại' : 'Kiểm tra ngay') + '</button>';
    if (!KT || KT === 'dang') return h + '</div></div>';
    if (KT.loi) return h + '<span role="status">⚠️ ' + esc(KT.loi) + '</span></div></div>';
    if (!KT.db) return h + '<span role="status">Máy chủ này lưu bằng file, không cần kiểm tra.</span></div></div>';
    var hong = KT.kq.filter(function (x) { return !x.ok; }).length;
    return h + '<button type="button" class="btn btn-outline" data-loi="chep-kt">📋 Chép kết quả</button><span role="status" id="ktTb"><b>' + (hong ? '❌ ' + hong + ' phần bị lỗi' : '✅ Cả ' + KT.kq.length + ' phần đều lưu được') + '</b></span></div><ul>' +
      KT.kq.map(function (x) { return '<li><span>' + (x.ok ? '✅' : '❌') + '</span><div>' + esc(x.nhan) + '<small>' + (x.ok ? '' : 'Lỗi: ' + esc(x.loi) + ' · ') + (x.n ? x.n + ' bạn đã có dữ liệu, gần nhất ' + esc(ngayGio(x.cuoi)) : 'chưa có bạn nào dùng') + '</small></div></li>'; }).join('') + '</ul>' +
      (KT.sach ? '' : '<p>⚠️ Học sinh thử “Kiểm tra máy chủ” chưa được xóa hết, cô báo người sửa web.</p>') + '</div>';
  }
  function veLoi(tb) {
    var h = $('#trLoi'), ds = LOI.ds;
    h.innerHTML = '<section class="admin-section"><div class="admin-section-title">🛠 Lỗi học sinh gặp</div>' + veKt() +
      '<p class="tr-hint">Web tự ghi lại khi máy học sinh không phát được tiếng, tải thiếu file hoặc trang bị lỗi. Không ghi tên em nào. Mỗi máy chỉ báo một lỗi một lần mỗi ngày, nên <b>số lần gần bằng số máy bị</b>. ' +
      'Dòng có nhiều lần thì cô bấm <b>Chép tất cả</b> rồi gửi cho người sửa web. Dòng chỉ 1–2 lần thường do mạng của em đó. Quá ' + (LOI.giuNgay || 45) + ' ngày không gặp lại thì tự xóa.</p>' +
      '<div class="aw-cong-cu"><button type="button" class="btn btn-outline" data-loi="moi">🔄 Làm mới</button>' +
      (ds.length ? '<button type="button" class="btn btn-primary" data-loi="chep">📋 Chép tất cả</button><button type="button" class="btn btn-outline" data-loi="het">Xóa hết</button>' : '') +
      '<span class="tr-muted" role="status">' + esc(tb || '') + '</span></div>' +
      (ds.length ? '<div class="aw-ds">' + ds.map(function (x) {
        var t = TEN_LOAI[x.loai] || ['', x.loai], nay = x.ngay[LOI.homNay] || 0, trang = nhieu(x.trang), may = nhieu(x.may);
        return '<article class="aw-loi' + (x.n >= 5 ? ' is-nang' : '') + '"><div class="aw-loi-so"><b>' + x.n + '</b><small>lần</small></div><div class="aw-loi-t">' +
          '<h3>' + t[0] + ' ' + esc(t[1]) + (nay ? ' <span class="tr-chip is-stale">hôm nay ' + nay + '</span>' : '') + '</h3>' +
          '<p>' + esc(x.nd) + '</p>' +
          '<p class="tr-muted">Trang: ' + trang.slice(0, 3).map(function (p) { return p.charAt(0) === '/' && p.indexOf('/api/') ? '<a href="' + esc(p) + '" target="_blank" rel="noopener">' + esc(p) + '</a>' : esc(p); }).join(', ') + (trang.length > 3 ? ' và ' + (trang.length - 3) + ' trang khác' : '') +
          '<br>Máy: ' + may.slice(0, 4).map(esc).join(', ') + (may.length > 4 ? '…' : '') + '<br>Gần nhất: ' + esc(ngayGio(x.cuoi)) + '</p></div>' +
          '<button type="button" class="btn btn-outline" data-loi="xoa" data-k="' + esc(x.khoa) + '">Đã sửa, xóa</button></article>';
      }).join('') + '</div>' : '<p class="admin-empty">Chưa ghi nhận lỗi nào. 🎉</p>') + '</section>';
  }
  function chep(chu) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(chu);
    return Promise.reject(new Error('Trình duyệt không cho chép.'));
  }
  tab('loi', '#trLoi', function (h) { h.innerHTML = '<p class="admin-empty">Đang tải…</p>'; taiLoi().then(function () { veLoi(); }).catch(function (e) { h.innerHTML = '<p class="admin-empty">⚠️ ' + esc(e.message) + '</p>'; }); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-loi]');
    if (!b) return;
    var v = b.getAttribute('data-loi'), loi = function (er) { veLoi('⚠️ ' + er.message); };
    if (v === 'kiem') {
      KT = 'dang'; veLoi();
      goi('/api/admin/tu-kiem', {}).then(function (d) { KT = d; }).catch(function (er) { KT = { loi: er.message }; }).then(function () { veLoi(); });
    } else if (v === 'chep-kt') {
      chep('Kiểm tra máy chủ hihanchinese.online ' + ngayGio(KT.luc) + '\n' + KT.kq.map(function (x) { return (x.ok ? 'OK  ' : 'LỖI ') + x.nhan + (x.ok ? '' : ': ' + x.loi) + ' (' + x.n + ' bạn)'; }).join('\n'))
        .then(function () { $('#ktTb').textContent = 'Đã chép.'; }).catch(function (er) { $('#ktTb').textContent = '⚠️ ' + er.message; });
    } else if (v === 'moi') taiLoi().then(function () { veLoi('Đã cập nhật.'); }).catch(loi);
    else if (v === 'chep') chep('Lỗi học sinh gặp trên hihanchinese.online\n\n' + LOI.ds.map(chuLoi).join('\n\n')).then(function () { veLoi('Đã chép ' + LOI.ds.length + ' lỗi.'); }).catch(loi);
    else if (v === 'xoa' || (v === 'het' && confirm('Xóa hết ' + LOI.ds.length + ' dòng lỗi đã ghi? Lỗi còn xảy ra thì web sẽ ghi lại.')))
      goi('/api/admin/loi-may/xoa', v === 'het' ? { het: true } : { khoa: b.getAttribute('data-k') }).then(taiLoi).then(function () { veLoi('Đã xóa.'); }).catch(loi);
  });

  /* ═════════ 💾 Sao lưu ═════════ */
  var SL = null, slDang = false;
  function soNgay() { return SL && SL.lanCuoi ? Math.floor((Date.now() - SL.lanCuoi) / 864e5) : null; }
  function taiSl() {
    return goi('/api/admin/sao-luu').then(function (d) {
      SL = d;
      var n = soNgay(), can = n === null || n >= d.hanNgay, nh = $('#awNhac'), dm = $('#sluuTabDem');
      if (dm) dm.hidden = !can;
      if (nh) {
        nh.hidden = !can;
        nh.innerHTML = '💾 ' + (n === null ? 'Chưa có bản sao lưu dữ liệu học sinh nào.' : 'Đã ' + n + ' ngày chưa sao lưu dữ liệu học sinh.') + ' <button type="button" class="btn btn-outline" data-sl="mo">Sao lưu ngay</button>';
      }
    });
  }
  function co(b) { return b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function veSl(tb) {
    var n = soNgay();
    $('#trSaoLuu').innerHTML = '<section class="admin-section"><div class="admin-section-title">💾 Sao lưu dữ liệu học sinh</div>' +
      '<p class="aw-sl-tt' + (n === null || n >= SL.hanNgay ? ' is-can' : '') + '">' + (n === null ? 'Chưa sao lưu lần nào.' : 'Lần cuối: <b>' + esc(ngayGio(SL.lanCuoi)) + '</b> (' + (n ? n + ' ngày trước' : 'hôm nay') + ') · ' + co(SL.coByte) + (SL.kemAnh ? ' · có ảnh bài tập' : '')) + '</p>' +
      '<label class="aw-tich"><input type="checkbox" id="slAnh"> Kèm ảnh bài tập học sinh nộp (file nặng hơn nhiều)</label>' +
      '<div class="aw-cong-cu"><button type="button" class="btn btn-primary" data-sl="tai"' + (slDang ? ' disabled' : '') + '>' + (slDang ? 'Đang tạo bản sao lưu…' : '⬇ Tải bản sao lưu về máy') + '</button><span class="tr-muted" role="status">' + esc(tb || '') + '</span></div>' +
      '<ul class="aw-ghi"><li>File gồm tài khoản, điểm, lớp, điểm danh, bài làm, sao, nông trại và tiến độ các trò. Không gồm phiên đăng nhập và khóa bí mật của web.</li>' +
      '<li><b>File có tên, email học sinh và tin nhắn các em.</b> Cô cất ở máy của cô hoặc ổ cứng riêng, đừng gửi cho ai.</li>' +
      '<li>Nên tải mỗi tuần một lần, giữ lại 3–4 bản gần nhất. Quá 7 ngày trang này sẽ nhắc.</li>' +
      (SL.kieu === 'sql' ? '<li>Khi cần khôi phục: mở phpMyAdmin ở Hostinger, chọn đúng cơ sở dữ liệu, bấm Import rồi chọn file này. Chỉ những dòng đã mất được thêm lại, dữ liệu đang có không bị ghi đè.</li>' : '') + '</ul></section>';
  }
  function taiVe() {
    var anh = $('#slAnh') && $('#slAnh').checked;
    slDang = true; veSl();
    fetch('/api/admin/sao-luu/tai', { method: 'POST', headers: { 'X-Admin-Password': pw(), 'Content-Type': 'application/json' }, body: JSON.stringify({ kemAnh: anh }) }).then(function (r) {
      if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.error || 'Máy chủ không tạo được bản sao lưu.'); });
      var ten = (/filename="([^"]+)"/.exec(r.headers.get('Content-Disposition') || '') || [])[1] || 'hi-han-sao-luu.gz';
      return r.blob().then(function (b) {
        var a = document.createElement('a'), u = URL.createObjectURL(b);
        a.href = u; a.download = ten; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
        return ten + ' · ' + co(b.size);
      });
    }).then(function (ten) { slDang = false; return taiSl().then(function () { veSl('Đã tải về: ' + ten); }); })
      .catch(function (e) { slDang = false; veSl('⚠️ ' + (/fetch|network|load/i.test(e.message) ? 'Đường truyền bị ngắt giữa chừng, file chưa đủ. Cô bấm tải lại nhé.' : e.message)); });
  }
  tab('sluu', '#trSaoLuu', function (h) { h.innerHTML = '<p class="admin-empty">Đang tải…</p>'; taiSl().then(function () { veSl(); }).catch(function (e) { h.innerHTML = '<p class="admin-empty">⚠️ ' + esc(e.message) + '</p>'; }); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sl]');
    if (!b) return;
    if (b.getAttribute('data-sl') === 'mo') { var t = $('.tr-tab[data-tab="sluu"]'); if (t) { t.click(); t.scrollIntoView({ block: 'nearest' }); } }
    else taiVe();
  });

  /* ═════════ 🎓 Lớp của cô ═════════ */
  var LC = null;
  var CAP = ((typeof APP_DATA !== 'undefined' && APP_DATA.levels) || []).map(function (l) { return { id: l.id, ten: l.name }; });
  function o(nhan, k, v, them) { return '<label class="aw-o' + (them && them.rong ? ' is-rong' : '') + '"><span>' + nhan + '</span>' + (them && them.dong ? '<textarea data-o="' + k + '" rows="' + them.dong + '" maxlength="' + (them.max || 500) + '" placeholder="' + esc(them.goi || '') + '">' + esc(v) + '</textarea>'
    : '<input data-o="' + k + '" type="' + (them && them.kieu || 'text') + '" value="' + esc(v) + '" maxlength="120" placeholder="' + esc(them && them.goi || '') + '">') + '</label>'; }
  function theLop(x, i) {
    return '<fieldset class="aw-the" data-loai="lop" data-id="' + esc(x.id || '') + '"><legend>Lớp ' + (i + 1) + '</legend><div class="aw-luoi">' +
      o('Tên lớp', 'ten', x.ten, { goi: 'VD: HSK 1 buổi tối' }) +
      '<label class="aw-o"><span>Cấp độ (để gợi ý sau khi kiểm tra trình độ)</span><select data-o="cap"><option value="">— không gắn cấp —</option>' + CAP.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === x.cap ? ' selected' : '') + '>' + esc(c.ten) + '</option>'; }).join('') + '</select></label>' +
      o('Ngày khai giảng', 'khaiGiang', x.khaiGiang, { kieu: 'date' }) + o('Lịch học', 'lich', x.lich, { goi: 'VD: Tối thứ 2, 4, 6 · 19:30–21:00' }) +
      o('Học ở đâu', 'hinhThuc', x.hinhThuc, { goi: 'VD: Online qua Zoom' }) + o('Học phí', 'hocPhi', x.hocPhi, { goi: 'Để trống thì trang ghi “Nhắn cô để hỏi”' }) +
      o('Số chỗ', 'cho', x.cho, { goi: 'VD: Còn 4 chỗ' }) + o('Mô tả thêm', 'ghiChu', x.ghiChu, { rong: true, dong: 2 }) + '</div>' + chan(x) + '</fieldset>';
  }
  function theCn(x, i) {
    return '<fieldset class="aw-the" data-loai="camNhan" data-id="' + esc(x.id || '') + '"><legend>Cảm nhận ' + (i + 1) + '</legend><div class="aw-luoi">' +
      o('Tên hiển thị', 'ten', x.ten, { goi: 'VD: Bạn Lan' }) + o('Lớp', 'lop', x.lop, { goi: 'VD: Lớp HSK 2' }) + o('Lời học viên viết', 'nd', x.nd, { rong: true, dong: 3 }) + '</div>' + chan(x) + '</fieldset>';
  }
  function chan(x) { return '<div class="aw-chan"><label class="aw-tich"><input type="checkbox" data-o="hien"' + (x.hien ? ' checked' : '') + '> Hiện trên web</label><button type="button" class="btn btn-outline" data-lc="bo">Xóa</button></div>'; }
  function gom() {
    var lay = function (loai) {
      return $$('#trLopCo [data-loai="' + loai + '"]').map(function (f) {
        var x = { id: f.getAttribute('data-id') };
        $$('[data-o]', f).forEach(function (i) { x[i.getAttribute('data-o')] = i.type === 'checkbox' ? i.checked : i.value; });
        return x;
      });
    };
    return { loiGioi: $('#lcGioi').value, lop: lay('lop'), camNhan: lay('camNhan') };
  }
  function veLc(tb) {
    $('#trLopCo').innerHTML = '<section class="admin-section"><div class="admin-section-title">🎓 Lớp của cô</div>' +
      '<p class="tr-hint">Nội dung ở đây hiện cho khách ở trang <a href="/lop-hoc" target="_blank" rel="noopener">hihanchinese.online/lop-hoc</a>. Khách kiểm tra trình độ xong cũng được gợi ý lớp đúng cấp. Nút đăng ký mở Zalo của cô, web không lưu thông tin khách. Chỉ mục có tích <b>Hiện trên web</b> mới hiện ra.</p>' +
      '<label class="aw-o is-rong"><span>Lời giới thiệu (không bắt buộc)</span><textarea id="lcGioi" rows="3" maxlength="800">' + esc(LC.loiGioi) + '</textarea></label>' +
      '<h3 class="aw-h3">Lớp sắp mở</h3>' + (LC.lop.map(theLop).join('') || '<p class="tr-muted">Chưa có lớp nào.</p>') + '<button type="button" class="btn btn-outline" data-lc="them-lop">＋ Thêm lớp</button>' +
      '<h3 class="aw-h3">Cảm nhận học viên</h3><p class="tr-hint">Chỉ đăng lời thật của học viên, và khi bạn đó đã đồng ý.</p>' + (LC.camNhan.map(theCn).join('') || '<p class="tr-muted">Chưa có cảm nhận nào.</p>') + '<button type="button" class="btn btn-outline" data-lc="them-cn">＋ Thêm cảm nhận</button>' +
      '<div class="aw-cong-cu aw-luu"><button type="button" class="btn btn-primary" data-lc="luu">Lưu</button><span class="tr-muted" role="status" id="lcTb">' + esc(tb || '') + '</span></div></section>';
  }
  tab('lopco', '#trLopCo', function (h) { if (LC) return; h.innerHTML = '<p class="admin-empty">Đang tải…</p>'; goi('/api/admin/lop-hoc').then(function (d) { LC = d; veLc(); }).catch(function (e) { h.innerHTML = '<p class="admin-empty">⚠️ ' + esc(e.message) + '</p>'; }); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lc]');
    if (!b) return;
    var v = b.getAttribute('data-lc');
    if (v === 'luu') {
      var x = gom(), thieu = x.lop.filter(function (l) { return !l.ten.trim(); }).length;
      if (thieu) { $('#lcTb').textContent = '⚠️ Có lớp chưa ghi tên. Cô ghi tên lớp hoặc bấm Xóa lớp đó.'; return; }
      if (x.camNhan.some(function (c) { return !c.ten.trim() || !c.nd.trim(); })) { $('#lcTb').textContent = '⚠️ Cảm nhận cần có tên hiển thị và lời viết.'; return; }
      b.disabled = true;
      goi('/api/admin/lop-hoc', x).then(function (d) { LC = d; var n = d.lop.filter(function (l) { return l.hien; }).length; veLc('Đã lưu. Đang hiện ' + n + ' lớp trên web.'); })
        .catch(function (er) { b.disabled = false; $('#lcTb').textContent = '⚠️ ' + er.message; });
      return;
    }
    LC = gom();
    if (v === 'them-lop') LC.lop.push({ ten: '', hien: true });
    else if (v === 'them-cn') LC.camNhan.push({ ten: '', nd: '', hien: true });
    else if (v === 'bo') {
      var f = b.closest('[data-loai]'), loai = f.getAttribute('data-loai'), i = $$('#trLopCo [data-loai="' + loai + '"]').indexOf(f);
      LC[loai].splice(i, 1);
    }
    veLc(v === 'bo' ? 'Đã bỏ khỏi danh sách. Bấm Lưu để cập nhật trên web.' : '');
  });

  // So tren tab + dong nhac sao luu: lay ngay khi da vao trang quan tri
  var dash = $('#adminDash'), lay = function () { if (dash && !dash.hidden && pw()) { taiLoi().catch(function () { /* bo qua */ }); taiSl().catch(function () { /* bo qua */ }); } };
  if (dash) { new MutationObserver(lay).observe(dash, { attributes: true, attributeFilter: ['hidden'] }); lay(); }
})();
