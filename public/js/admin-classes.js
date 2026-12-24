// Tab "Lop & bai giao" cua trang quan tri: tao lop (ma lop), giao bai co han nop,
// xem lop nao / em nao da lam, chuyen hoc sinh giua cac lop.
(function () {
  'use strict';
  var T = window.__tr;
  if (!T) return;
  var $ = T.$, $all = T.$all, esc = T.esc;

  // Cac phan cua 1 bai — giao vien co the giao ca bai hoac chi vai phan
  var PARTS = [
    { k: 'warmup', t: 'Khởi động' }, { k: 'vocab', t: 'Từ vựng' }, { k: 'flash', t: 'Thẻ nhớ' },
    { k: 'grammar', t: 'Ngữ pháp' }, { k: 'dialog', t: 'Hội thoại' }, { k: 'roleplay', t: 'Nhập vai' },
    { k: 'listen', t: 'Nghe' }, { k: 'game', t: 'Luyện tập (trò chơi)' }, { k: 'speak', t: 'Nói' },
    { k: 'translate', t: 'Dịch' }, { k: 'workbook', t: 'Sách bài tập' }, { k: 'final', t: 'Kiểm tra cuối' }
  ];
  function partLabel(k) { var p = PARTS.filter(function (x) { return x.k === k; })[0]; return p ? p.t : k; }
  function partsText(a) {
    return a.parts && a.parts.length ? a.parts.map(partLabel).join(' · ') : 'Cả bài (Kiểm tra cuối)';
  }

  var selClass = null;   // lop dang xem o phan "Bai da giao" / "Hoc sinh trong lop"
  var openAssign = null; // bai giao dang mo chi tiet
  var busy = false;

  function api(method, url, body) {
    var pw = sessionStorage.getItem('hyv_admin_pw') || '';
    return fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json', 'X-Admin-Password': pw },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) throw new Error(d.error || 'Lỗi máy chủ (' + r.status + ')');
        return d;
      });
    });
  }
  function run(p) {
    busy = true;
    return p.then(function (d) { busy = false; T.reload(); return d; })
      .catch(function (e) { busy = false; alert(e.message); });
  }

  function vnDate(ms, withDay) {
    return new Date(ms).toLocaleDateString('vi-VN', withDay
      ? { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' }
      : { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  }
  // Ngay YYYY-MM-DD (gio VN) cua 1 moc thoi gian
  function vnIsoDate(ms) { return new Date(ms + 7 * 3600000).toISOString().slice(0, 10); }

  function lessonLabel(url) {
    var l = T.LESSON_BY_URL[url];
    return l ? T.levelName(l.level) + ' · Bài ' + l.number + ': ' + l.title : url;
  }
  function studentsById() {
    var m = {};
    (T.data().students || []).forEach(function (s) { m[s.id] = s; });
    return m;
  }
  function membersOf(classId) {
    var C = T.classes();
    var byId = studentsById();
    return Object.keys(C.members).filter(function (u) { return C.members[u].classId === classId && byId[u]; })
      .map(function (u) { return byId[u]; })
      .sort(function (a, b) { return (a.name || '').localeCompare(b.name || '', 'vi'); });
  }
  // So thu tu trong so diem danh cua co (= sort); ten khong co trong so (sort >= 1000) -> khong so
  function sttOf(r) { var n = Number(r && r.sort); return n >= 1 && n < 1000 && n === Math.floor(n) ? n : null; }
  // Trang thai cua 1 bai giao voi tung hoc sinh trong lop
  function rosterOf(classId) {
    return (T.classes().roster || []).filter(function (r) { return r.classId === classId; })
      .sort(function (a, b) { return a.sort - b.sort; });
  }
  // Moi dong = 1 hoc sinh cua lop: theo danh sach lop (ke ca em chua vao lop),
  // cong them tai khoan da vao lop nhung chua gan ten trong danh sach.
  function classRows(classId) {
    var C = T.classes();
    var byId = studentsById();
    var rows = [];
    var linked = {};
    rosterOf(classId).forEach(function (r) {
      var s = r.userId && byId[r.userId] && C.members[r.userId] && C.members[r.userId].classId === classId ? byId[r.userId] : null;
      if (r.userId) linked[r.userId] = 1;
      rows.push({ name: r.name, r: r, s: s });
    });
    membersOf(classId).forEach(function (s) { if (!linked[s.id]) rows.push({ name: s.name, r: null, s: s, extra: true }); });
    return rows;
  }
  // Xong = da lam du cac phan duoc giao (khong giao phan nao = ca bai, tinh Kiem tra cuoi)
  function statusOf(a, doneOfLesson, now) {
    var need = a.parts && a.parts.length ? a.parts : ['final'];
    var have = need.filter(function (p) { return doneOfLesson && doneOfLesson[p]; });
    if (have.length < need.length) {
      return { status: now > a.dueMs ? 'overdue' : 'todo', doneParts: have.length, need: need.length };
    }
    var doneMs = Math.max.apply(null, have.map(function (p) { return doneOfLesson[p].firstMs; }));
    var c = 0, t = 0;
    have.forEach(function (p) { c += doneOfLesson[p].correct || 0; t += doneOfLesson[p].total || 0; });
    return { status: doneMs <= a.dueMs ? 'done' : 'late', doneParts: need.length, need: need.length, correct: c, total: t, doneMs: doneMs };
  }
  function assignRows(a) {
    var C = T.classes();
    return classRows(a.classId).map(function (row) {
      if (!row.s) return { name: row.name, s: null, status: 'nojoin', doneParts: 0, need: (a.parts && a.parts.length) || 1 };
      var st = statusOf(a, (C.done[row.s.id] || {})[a.lessonUrl], C.now);
      return Object.assign({ name: row.name, s: row.s }, st);
    });
  }

  // ---------- Ve ----------
  function render() {
    var C = T.classes();
    var box = $('#trClasses');
    if (!C || !box) return;
    if (selClass && !C.classes.some(function (c) { return c.id === selClass; })) selClass = null;
    if (!selClass && C.classes.length) selClass = C.classes[0].id;
    box.innerHTML = classesSection(C) + (C.classes.length ? assignFormSection(C) + assignedSection(C) + diemSection(C) + membersSection(C) : '');
    bind(box);
  }

  /* ---------------- So diem lop ----------------
     Bon cot: chuyen can (tu dong theo bai da lam), xay dung bai (cong o che do
     lop hoc), giua ki va cuoi ki (thay/co nhap o day).                      */
  var diemData = null;      // { classId, sessions, roster }
  var diemDangTai = false;

  function taiDiem(classId) {
    if (diemDangTai) return;
    diemDangTai = true;
    api('GET', '/api/admin/points?classId=' + encodeURIComponent(classId))
      .then(function (d) { diemDangTai = false; diemData = d; render(); })
      .catch(function () { diemDangTai = false; });
  }

  function diemSection(C) {
    if (!selClass) return '';
    if (!diemData || diemData.classId !== selClass) {
      taiDiem(selClass);
      return '<section class="admin-section"><div class="admin-section-title">🎒 Sổ điểm lớp</div>' +
        '<p class="assign-empty">Đang tải sổ điểm…</p></section>';
    }
    var r = diemData.roster;
    if (!r.length) {
      return '<section class="admin-section"><div class="admin-section-title">🎒 Sổ điểm lớp</div>' +
        '<p class="assign-empty">Lớp này chưa có danh sách học sinh.</p>' + htmlDan() + '</section>';
    }
    var rows = r.map(function (s) {
      return '<tr>' +
        '<td class="dm-no">' + (s.no || '–') + '</td>' +
        '<td class="dm-name">' + esc(s.name) + (s.joined ? '' : ' <small class="dm-out">chưa vào lớp</small>') + '</td>' +
        '<td class="dm-auto">' + s.chuyenCan + '<i>/' + s.tongBai + '</i></td>' +
        '<td class="dm-auto dm-sao" title="Tuần này +' + ((s.sao && s.sao.week) || 0) + ' sao">' +
          (s.joined ? '⭐ ' + ((s.sao && s.sao.total) || 0) + (s.sao && s.sao.week ? ' <i>+' + s.sao.week + '</i>' : '') : '—') + '</td>' +
        '<td class="dm-xd' + (s.build > 0 ? ' is-plus' : '') + '"><input type="text" inputmode="numeric" class="dm-in" maxlength="3" data-diem="build" data-id="' + esc(s.id) + '" value="' + (s.build ? s.build : '') + '" placeholder="—" ' +
          'aria-label="Điểm xây dựng của ' + esc(s.name) + '" title="Tổng điểm xây dựng (cộng ở Chế độ lớp học + 🏅 Phát biểu). Gõ số mới để sửa tổng; bấm +1 trên lớp vẫn cộng tiếp."></td>' +
        '<td class="dm-mieng"><input type="text" inputmode="decimal" class="dm-in" maxlength="5" data-diem="mieng" data-id="' + esc(s.id) + '" value="' + (s.miengTay ? diemVn(s.mieng) : '') + '" ' +
          'placeholder="' + (s.miengTb != null ? diemVn(s.miengTb) : '—') + '" aria-label="Điểm miệng của ' + esc(s.name) + '" title="' + esc(miengGhiChu(s)) + '">' +
          '<small data-mg="' + esc(s.id) + '">' + miengNho(s) + '</small></td>' +
        '<td><input type="text" inputmode="decimal" class="dm-in" maxlength="5" data-diem="final" data-id="' + esc(s.id) + '" value="' + diemVn(s.final) + '" placeholder="—" aria-label="Điểm cuối kì của ' + esc(s.name) + '"></td>' +
        '<td class="dm-tk' + (s.tk != null && s.tkTam ? ' is-tam' : '') + '" data-tk="' + esc(s.id) + '"' + (s.tk != null && s.tkTam ? ' title="Tạm tính — chưa có điểm cuối kì"' : '') + '>' +
          (s.tk == null ? '—' : diemVn(s.tk) + (s.tkTam ? '<small>tạm tính</small>' : '')) + '</td>' +
      '</tr>';
    }).join('');

    return '<section class="admin-section">' +
      '<div class="admin-section-title">🎒 Sổ điểm lớp</div>' +
      '<p class="tc-hint"><b>Chuyên cần</b> máy tự tính — +1 mỗi bài tập em làm xong. <b>Xây dựng bài</b> cộng dồn mỗi lần bấm +1 (hoặc 🏅 Phát biểu) — thầy/cô gõ số vào ô để sửa tổng, ' +
        'xây dựng bài cộng ở <a href="/lop" target="_blank" rel="noopener">Chế độ lớp học</a> khi em giơ tay. ' +
        '<b>Miệng</b> máy tự lấy trung bình các lần gọi lên bảng ở Chế độ lớp học (số mờ trong ô); thầy/cô gõ điểm vào ô thì dùng điểm đã gõ, xoá trống là quay về điểm trung bình. ' +
        'Cột <b>Miệng</b> và <b>Cuối kì</b> thầy/cô gõ vào đây (được gõ số lẻ như 9,75), gõ xong bấm ra ngoài là tự lưu.</p>' +
      '<p class="tc-hint"><b>Tổng kết</b> = Cuối kì 60% + Miệng 25% + Chuyên cần 15% (bài tập web đã làm, đổi ra thang 10), ' +
        'cộng thưởng <b>+0,1</b> mỗi điểm xây dựng (tối đa +1), không quá 10. Máy tự tính ngay khi có điểm; ' +
        'thiếu phần nào thì chia lại cho phần đang có — chưa có điểm cuối kì là điểm <i>tạm tính</i>. Cả lớp thấy điểm của nhau ở Bảng lớp (trang chủ học sinh); em nào cũng thấy cách tính điểm của mình.</p>' +
      htmlDan(r.every(function (x) { return x.final == null; })) +
      '<p class="tc-hint dm-dan-ok" id="dmSaved">' + esc(danBaoCuoi) + '</p>' +
      (window.XlsxNho ? '<p class="dm-xuat"><button type="button" class="dm-xuat-nut" data-xuat-diem="1">⬇ Tải bảng điểm (file Excel)</button></p>' : '') +
      '<div class="admin-table-wrap"><table class="admin-table dm-table">' +
        '<thead><tr><th>#</th><th>Học sinh</th><th>Chuyên cần</th><th title="Sao tích luỹ · số nhỏ là sao tuần này">⭐ Sao</th><th>Xây dựng</th><th>Miệng</th><th>Cuối kì</th><th title="Cuối kì 60% + Miệng 25% + Chuyên cần 15%, cộng thưởng xây dựng">Tổng kết</th></tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table></div>' +
    '</section>';
  }


  /* ---- Dan bang diem hoc ki tu Google Sheets / Excel (2026-12-10) ----
     Thay/co chep ca bang (STT, ho ten, lop, diem) roi dan vao: moi dong 1 em, o cach nhau bang Tab.
     Ten = o chu dai nhat (khong phai ma lop kieu 11A07); diem = o so CUOI CUNG sau ten (0–10, 9,75 hay 9.75).
     Em chua co trong danh sach lop thi them vao lop; dong khong co diem thi chi them ten. */
  var danXem = null; // [{ ten, diem|null, id|null }]
  var danBaoCuoi = ''; // ket qua lan luu gan nhat (giu qua lan tai lai so diem)
  function chuanTen(s) { return String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim().toLocaleLowerCase('vi'); }
  // Danh sach lop hay ghi kem lop: "Đặng Gia Khang - 11A03" / "... (11A03)" -> khop voi bang diem de ho ten, lop o 2 cot rieng
  var DUOI_LOP = /\s*[-–—(]\s*(\d{1,2}\s*[a-z]{1,3}\s*\d{0,3})\s*\)?$/i;
  function khoaTen(s) { return chuanTen(s).replace(DUOI_LOP, ''); }
  function lopCuaTen(s) { var m = DUOI_LOP.exec(chuanTen(s)); return m ? m[1].replace(/\s+/g, '') : ''; }
  function docBangDan(txt) {
    var out = [], gap = {};
    String(txt || '').split(/\r?\n/).forEach(function (dong) {
      var o = dong.split('\t').map(function (c) { return c.trim(); });
      if (o.length < 2) o = dong.trim().split(/\s{2,}/);
      var iTen = -1, lop = '';
      o.forEach(function (c) { if (!lop && /^\d{1,2}\s*[A-Za-z]{1,3}\s*\d{0,3}$/.test(c)) lop = c.replace(/\s+/g, '').toUpperCase(); });
      o.forEach(function (c, i) {
        if (!/\p{L}/u.test(c) || /^\d{1,2}\s*[A-Za-z]{1,3}\s*\d{0,3}$/.test(c) || /@/.test(c)) return;
        if (c.split(/\s+/).length < 2) return;
        if (iTen < 0 || c.length > o[iTen].length) iTen = i;
      });
      if (iTen < 0) return;
      var ten = o[iTen].replace(/^\d+\s*[.)\-:]\s*/, '').replace(/\s+/g, ' ').trim();
      if (!ten || /^(họ|ho)\s*(và|va)?\s*tên/i.test(ten)) return;
      var diem = null;
      for (var j = o.length - 1; j > iTen; j--) {
        if (/^\d{1,2}([.,]\d{1,3})?$/.test(o[j])) {
          var n = Number(o[j].replace(',', '.'));
          if (n >= 0 && n <= 10) { diem = Math.round(n * 100) / 100; break; }
        }
      }
      if (!lop) lop = lopCuaTen(ten).toUpperCase();
      ten = ten.replace(DUOI_LOP, '').trim();
      var k = khoaTen(ten) + '|' + lop.toLowerCase();
      if (gap[k] != null) { if (diem != null) out[gap[k]].diem = diem; return; }
      gap[k] = out.length;
      out.push({ ten: ten, lop: lop, diem: diem });
    });
    return out;
  }
  function khopRoster(ds) {
    var theo = {};
    ((diemData && diemData.roster) || []).forEach(function (s) { var k = khoaTen(s.name); (theo[k] = theo[k] || []).push(s); });
    ds.forEach(function (x) {
      var c = theo[khoaTen(x.ten)] || [], s = null;
      // trung ten: chon em cung lop
      if (c.length > 1 && x.lop) s = c.filter(function (r) { return lopCuaTen(r.name) === x.lop.toLowerCase(); })[0] || null;
      else s = c[0] || null;
      x.id = s ? s.id : null; x.cu = s ? s.final : null; x.tenLop = s ? s.name : '';
    });
    return ds;
  }
  function kieuDuoi() { return ((diemData && diemData.roster) || []).some(function (r) { return !!lopCuaTen(r.name); }); }
  function htmlDan(moSan) {
    return '<details class="dm-dan"' + (danXem || moSan ? ' open' : '') + '><summary>📋 Dán bảng điểm học kì từ Google Sheets / Excel</summary>' +
      '<p class="tc-hint">Bôi đen cả bảng (STT, họ tên, lớp, điểm) → <b>Ctrl+C</b> → bấm vào ô dưới → <b>Ctrl+V</b> → <b>Xem trước</b>. ' +
        'Điểm vào cột <b>Cuối kì</b>; em nào chưa có trong lớp sẽ được thêm vào danh sách. Điểm lẻ 9,75 hay 9.75 đều được.</p>' +
      '<textarea id="dmDanTxt" class="dm-dan-txt" rows="6" placeholder="Dán bảng vào đây…"></textarea>' +
      '<div class="dm-dan-nut"><button type="button" class="btn btn-ghost" id="dmDanXem">Xem trước</button></div>' +
      '<div id="dmDanKq">' + (danXem ? htmlDanXem() : '') + '</div></details>';
  }
  function htmlDanXem() {
    var ds = danXem, moi = ds.filter(function (x) { return !x.id; }).length, coDiem = ds.filter(function (x) { return x.diem != null; }).length;
    if (!ds.length) return '<p class="assign-empty">Không đọc được dòng nào có họ tên. Thầy/cô chép cả cột họ tên nhé.</p>';
    return '<p class="tc-hint"><b>' + ds.length + '</b> em · <b>' + coDiem + '</b> em có điểm' + (moi ? ' · <b>' + moi + '</b> em sẽ được thêm vào lớp' : '') + '</p>' +
      '<div class="admin-table-wrap"><table class="admin-table dm-table dm-dan-bang"><thead><tr><th>#</th><th>Học sinh</th><th>Cuối kì</th><th></th></tr></thead><tbody>' +
      ds.map(function (x, i) {
        var doi = x.id && x.cu != null && x.diem != null && Number(x.cu) !== x.diem;
        return '<tr><td class="dm-no">' + (i + 1) + '</td><td class="dm-name">' + esc(x.tenLop || (x.lop ? x.ten + ' - ' + x.lop : x.ten)) + '</td>' +
          '<td>' + (x.diem == null ? '<span class="dm-out">—</span>' : diemVn(x.diem)) + '</td>' +
          '<td class="dm-dan-tt">' + (!x.id ? '<span class="dm-dan-moi">＋ thêm vào lớp</span>' : doi ? 'đổi ' + diemVn(x.cu) + ' → ' + diemVn(x.diem) : '✓ có trong lớp') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<div class="dm-dan-nut"><button type="button" class="btn btn-primary" id="dmDanLuu">💾 Lưu ' + coDiem + ' điểm' + (moi ? ' + thêm ' + moi + ' em' : '') + '</button>' +
        '<button type="button" class="btn btn-ghost" id="dmDanHuy">Huỷ</button></div>';
  }
  function luuDan(nut) {
    var ds = danXem, lop = selClass;
    if (!ds || !ds.length || !lop) return;
    nut.disabled = true;
    var bao = function (t) { var k = document.getElementById('dmDanKq'); if (k) k.insertAdjacentHTML('beforeend', '<p class="tc-hint dm-dan-bao">' + esc(t) + '</p>'); };
    var moi = ds.filter(function (x) { return !x.id; });
    var buoc1 = moi.length
      ? api('POST', '/api/admin/roster', { classId: lop, text: moi.map(function (x) { return kieuDuoi() && x.lop ? x.ten + ' - ' + x.lop : x.ten; }).join('\n') })
          .then(function () { return api('GET', '/api/admin/points?classId=' + encodeURIComponent(lop)); })
          .then(function (d) { diemData = d; khopRoster(ds); })
      : Promise.resolve();
    nut.textContent = 'Đang lưu…';
    buoc1.then(function () {
      var can = ds.filter(function (x) { return x.id && x.diem != null && !(x.cu != null && Number(x.cu) === x.diem); });
      var xong = 0, loi = 0, i = 0;
      function tiep() {
        if (i >= can.length) return Promise.resolve();
        var x = can[i++];
        return api('POST', '/api/admin/points', { classId: lop, rosterId: x.id, kind: 'final', value: x.diem })
          .then(function () { xong++; }, function () { loi++; })
          .then(function () { nut.textContent = 'Đang lưu… ' + (xong + loi) + '/' + can.length; return tiep(); });
      }
      return tiep().then(function () {
        var khongKhop = ds.filter(function (x) { return !x.id; }).length;
        danXem = null;
        diemData = null; // tai lai so diem
        render();
        T.reload();
        var note = document.getElementById('dmSaved');
        var chu = '✓ Đã lưu ' + xong + ' điểm' + (moi.length ? ', thêm ' + (moi.length - khongKhop) + ' em vào lớp' : '') +
          (loi ? ' · ' + loi + ' điểm lỗi, thử lại nhé' : '') + (khongKhop ? ' · ' + khongKhop + ' tên chưa thêm được' : '') + '.';
        danBaoCuoi = chu;
        if (note) note.textContent = chu;
      });
    }).catch(function (e) { nut.disabled = false; nut.textContent = 'Lưu lại'; bao(e.message); });
  }
  function bindDan(box) {
    var xem = $('#dmDanXem', box);
    if (xem) xem.addEventListener('click', function () {
      danXem = khopRoster(docBangDan($('#dmDanTxt', box).value));
      $('#dmDanKq', box).innerHTML = htmlDanXem();
      bindDan2(box);
    });
    bindDan2(box);
  }
  function bindDan2(box) {
    var luu = $('#dmDanLuu', box), huy = $('#dmDanHuy', box);
    if (luu) luu.addEventListener('click', function () { luuDan(luu); });
    if (huy) huy.addEventListener('click', function () { danXem = null; $('#dmDanKq', box).innerHTML = ''; });
  }

  // 9.75 -> "9,75" (kieu Viet), trong -> ""
  function diemVn(x) { return x == null || x === '' ? '' : String(Math.round(Number(x) * 100) / 100).replace('.', ','); }
  // O Mieng: co go tay -> dung diem go; de trong -> trung binh cac lan goi len bang (hien mo trong o)
  function miengNho(s) { return s.miengTay ? 'cô nhập' : s.miengTb != null ? 'TB ' + s.miengSo + ' lần' : ''; }
  function miengGhiChu(s) {
    var tb = s.miengTb != null ? 'Trung bình ' + s.miengSo + ' lần gọi lên bảng: ' + diemVn(s.miengTb) + (s.miengLan != null ? ' (lần gần nhất ' + diemVn(s.miengLan) + ')' : '') : 'Chưa gọi lên bảng lần nào';
    return tb + ' · Gõ điểm vào ô để dùng điểm của thầy/cô; xoá trống để quay về điểm trung bình.';
  }
  function luuDiem(el) {
    var kind = el.getAttribute('data-diem');
    var id = el.getAttribute('data-id');
    var v = el.value.trim();
    var s0 = diemData && diemData.roster.filter(function (x) { return x.id === id; })[0];
    var coCu = s0 && (kind === 'mieng' ? s0.miengTay : kind === 'build' ? !!s0.build : s0[kind] != null);
    var n;
    if (v === '') {
      if (!coCu) return;                        // trong tu dau = chua cham, khong ghi gi
      n = '';                                   // xoa diem da nhap (Mieng: quay ve trung binh)
    } else {
      n = Number(v.replace(',', '.'));
      if (!Number.isFinite(n)) { el.value = ''; return; }
      n = kind === 'build' ? Math.max(0, Math.min(99, Math.round(n))) : Math.max(0, Math.min(10, Math.round(n * 100) / 100));
      el.value = kind === 'build' ? String(n) : diemVn(n);
    }
    if (kind === 'build' && n === '') { n = 0; el.value = ''; }
    if (kind === 'build' && s0 && n === (s0.build || 0)) return;
    var body = kind === 'build' ? { classId: selClass, rosterId: id, kind: 'build', tong: n } : { classId: selClass, rosterId: id, kind: kind, value: n };
    api('POST', '/api/admin/points', body)
      .then(function () {
        var s = diemData && diemData.roster.filter(function (x) { return x.id === id; })[0];
        if (s && kind === 'build') { s.build = n; var o2 = el.closest('td'); if (o2) o2.classList.toggle('is-plus', n > 0); }
        else if (s && kind !== 'mieng') s[kind] = n === '' ? null : n;
        if (s) { api('GET', '/api/admin/points?classId=' + encodeURIComponent(selClass)).then(function (d) {
          var m = d.roster.filter(function (x) { return x.id === id; })[0], o = document.querySelector('[data-tk="' + id + '"]');
          if (m) { s.tk = m.tk; s.tkTam = m.tkTam; s.mieng = m.mieng; s.miengTay = m.miengTay; s.miengTb = m.miengTb; s.final = m.final; }
          var mg = document.querySelector('[data-mg="' + id + '"]');
          if (mg && m) mg.textContent = miengNho(m);
          if (o && m) { o.innerHTML = m.tk == null ? '—' : diemVn(m.tk) + (m.tkTam ? '<small>tạm tính</small>' : ''); o.classList.toggle('is-tam', m.tk != null && !!m.tkTam); }
        }).catch(function () {}); }
        var note = document.getElementById('dmSaved');
        if (note) {
          note.textContent = '✓ Đã lưu lúc ' + new Date().toLocaleTimeString('vi-VN');
          note.style.color = 'var(--color-green-600)';
        }
      })
      .catch(function (e) { alert(e.message); });
  }

  function classesSection(C) {
    var cards = C.classes.map(function (c) {
      var n = classRows(c.id).length;
      var na = C.assignments.filter(function (a) { return a.classId === c.id; }).length;
      return '<div class="tc-card' + (c.id === selClass ? ' is-sel' : '') + '">' +
        '<div class="tc-card-top"><button type="button" class="tc-name" data-sel="' + esc(c.id) + '">' + esc(c.name) + '</button>' +
          '<span class="tr-muted">' + n + ' học sinh · ' + na + ' bài giao</span></div>' +
        '<div class="tc-code-row"><span class="tc-code-label">Mã lớp</span><code class="tc-code">' + esc(c.code) + '</code>' +
          '<button type="button" class="tc-mini" data-copy="' + esc(c.code) + '">Sao chép</button></div>' +
        '<div class="tc-actions">' +
          '<button type="button" class="tc-mini" data-rename="' + esc(c.id) + '">Đổi tên</button>' +
          '<button type="button" class="tc-mini" data-newcode="' + esc(c.id) + '">Tạo mã mới</button>' +
          '<a class="tc-mini" href="/diem-danh?lop=' + encodeURIComponent(c.id) + '" target="_blank" rel="noopener" style="text-decoration:none" title="Chiếu mã QR để học sinh tự điểm danh bằng điện thoại">📱 Điểm danh QR</a>' +
          '<button type="button" class="tc-mini is-danger" data-delclass="' + esc(c.id) + '">Xoá lớp</button>' +
        '</div></div>';
    }).join('');
    var noClass = (T.data().students || []).filter(function (s) { return !C.members[s.id]; }).length;
    return '<section class="admin-section"><div class="admin-section-title">🏫 Các lớp</div>' +
      '<p class="tr-hint">Đọc hoặc gửi <b>mã lớp</b> cho học sinh. Học sinh đăng nhập, nhập mã ở ô "Em học lớp của thầy cô?" trên trang chủ là vào đúng lớp. ' +
        (noClass ? '<b>' + noClass + '</b> học sinh chưa vào lớp nào.' : '') + '</p>' +
      '<div class="tc-grid">' + cards +
        '<form class="tc-card tc-new" id="tcNewForm"><label for="tcNewName" class="tc-code-label">Tạo lớp mới</label>' +
          '<input id="tcNewName" maxlength="100" placeholder="VD: HSK 2 · Tối 2-4-6" required>' +
          '<button type="submit" class="btn btn-primary">＋ Tạo lớp</button></form>' +
      '</div></section>';
  }

  function assignFormSection(C) {
    var lvOpts = T.LEVELS.map(function (l) { return '<option value="' + esc(l.id) + '">' + esc(l.name) + '</option>'; }).join('');
    var due = vnIsoDate(Date.now() + 7 * 86400000);
    return '<section class="admin-section"><div class="admin-section-title">📤 Giao bài</div>' +
      '<form class="tc-assign" id="tcAssignForm">' +
        '<fieldset class="tc-fs"><legend>Giao cho lớp</legend><div class="tc-checks">' +
          C.classes.map(function (c) {
            return '<label class="tc-check"><input type="checkbox" name="cls" value="' + esc(c.id) + '"' + (c.id === selClass ? ' checked' : '') + '> ' + esc(c.name) + '</label>';
          }).join('') + '</div></fieldset>' +
        '<div class="tc-row">' +
          '<label class="tc-lbl">Cấp<select id="tcLevel">' + lvOpts + '</select></label>' +
          '<label class="tc-lbl tc-grow">Bài học<select id="tcLesson"></select></label>' +
          '<label class="tc-lbl">Hạn nộp (hết ngày)<input type="date" id="tcDue" value="' + due + '" required></label>' +
        '</div>' +
        '<fieldset class="tc-fs"><legend>Yêu cầu học sinh làm</legend>' +
          '<label class="tc-check"><input type="radio" name="scope" value="all" checked> Cả bài <span class="tr-muted">(xong khi làm Kiểm tra cuối)</span></label> ' +
          '<label class="tc-check"><input type="radio" name="scope" value="parts"> Chỉ một số phần</label>' +
          '<div class="tc-checks tc-parts" id="tcParts" hidden>' +
            PARTS.map(function (p) {
              return '<label class="tc-check"><input type="checkbox" name="part" value="' + esc(p.k) + '"> ' + esc(p.t) + '</label>';
            }).join('') +
          '</div>' +
        '</fieldset>' +
        '<label class="tc-lbl">Ghi chú cho học sinh (không bắt buộc)<input id="tcNote" maxlength="300" placeholder="VD: Làm kỹ phần Ngữ pháp trước khi làm bài tập"></label>' +
        '<p class="tr-hint">Học sinh được tính <b>Đã làm</b> khi làm xong <b>tất cả các phần được giao</b>. Làm sau hạn vẫn được, thống kê ghi <b>Nộp muộn</b>.</p>' +
        '<button type="submit" class="btn btn-primary">📤 Giao bài</button>' +
      '</form></section>';
  }

  function tally(rows) {
    var t = { done: 0, late: 0, todo: 0, overdue: 0, nojoin: 0 };
    rows.forEach(function (r) { t[r.status]++; });
    return t;
  }

  function assignedSection(C) {
    var tabs = C.classes.map(function (c) {
      return '<button type="button" class="tc-ctab' + (c.id === selClass ? ' active' : '') + '" data-sel="' + esc(c.id) + '">' + esc(c.name) + '</button>';
    }).join('');
    var ordered = C.assignments.filter(function (a) { return a.classId === selClass; })
      .sort(function (a, b) { return a.createdMs - b.createdMs || a.dueMs - b.dueMs; });
    var sessionOf = {};
    ordered.forEach(function (a, n) { sessionOf[a.id] = n + 1; });
    var list = ordered.slice().reverse();
    var body = list.length ? list.map(function (a) {
      var rows = assignRows(a);
      var t = tally(rows);
      var n = rows.length || 1;
      var past = C.now > a.dueMs;
      var isOpen = openAssign === a.id;
      return '<div class="tc-as' + (isOpen ? ' is-open' : '') + '">' +
        '<div class="tc-as-head">' +
          '<div class="tc-as-info"><div class="tc-as-title"><span class="tc-session">Buổi ' + sessionOf[a.id] + '</span> ' + esc(lessonLabel(a.lessonUrl)) + '</div>' +
            '<div class="tr-muted">📚 ' + esc(partsText(a)) + ' · Hạn ' + vnDate(a.dueMs, true) + (past ? ' · <b class="tc-past">đã hết hạn</b>' : '') + (a.note ? ' · 📝 ' + esc(a.note) : '') + '</div></div>' +
          '<div class="tc-as-stat"><b>' + (t.done + t.late) + '/' + rows.length + '</b> đã làm</div>' +
        '</div>' +
        '<div class="tc-bar" aria-hidden="true"><i class="is-done" style="width:' + (100 * t.done / n) + '%"></i><i class="is-late" style="width:' + (100 * t.late / n) + '%"></i></div>' +
        '<div class="tc-legend"><span class="tc-dot is-done"></span>Đúng hạn ' + t.done + ' <span class="tc-dot is-late"></span>Nộp muộn ' + t.late +
          ' <span class="tc-dot is-todo"></span>' + (past ? 'Không làm ' : 'Chưa làm ') + (t.todo + t.overdue + t.nojoin) + (t.nojoin ? ' <span class="tr-muted">(' + t.nojoin + ' em chưa vào lớp)</span>' : '') + '</div>' +
        '<div class="tc-as-actions">' +
          '<button type="button" class="tc-mini" data-open="' + esc(a.id) + '">' + (isOpen ? 'Ẩn danh sách' : 'Xem từng em') + '</button>' +
          '<button type="button" class="tc-mini" data-csv="' + esc(a.id) + '">⬇ CSV</button>' +
          '<button type="button" class="tc-mini" data-due="' + esc(a.id) + '">Đổi hạn</button>' +
          '<button type="button" class="tc-mini is-danger" data-delas="' + esc(a.id) + '">Xoá bài giao</button>' +
        '</div>' +
        (isOpen ? assignDetail(rows) : '') +
      '</div>';
    }).join('') : '<p class="tr-muted">Lớp này chưa có bài giao nào.</p>';
    return '<section class="admin-section"><div class="admin-section-title">📋 Bài đã giao</div>' +
      '<div class="tc-ctabs">' + tabs + '</div>' + body + '</section>';
  }

  function assignDetail(rows) {
    var groups = [
      { key: 'todo', label: '⏳ Chưa làm (còn hạn)' },
      { key: 'overdue', label: '⚠️ Quá hạn chưa làm' },
      { key: 'nojoin', label: '🚪 Chưa vào lớp trên web' },
      { key: 'late', label: '🕘 Nộp muộn' },
      { key: 'done', label: '✅ Đúng hạn' }
    ];
    if (!rows.length) return '<p class="tr-muted tc-detail">Lớp chưa có học sinh nào.</p>';
    return '<div class="tc-detail">' + groups.map(function (g) {
      var list = rows.filter(function (r) { return r.status === g.key; });
      if (!list.length) return '';
      return '<div class="tc-group"><div class="tc-group-h">' + g.label + ' · ' + list.length + '</div><ul>' +
        list.map(function (r) {
          var sc = r.total ? Math.round(100 * r.correct / r.total) : null;
          var doneAll = r.status === 'done' || r.status === 'late';
          return '<li>' + (r.s ? '<button type="button" class="tc-stu" data-stu="' + esc(r.s.id) + '">' + esc(r.name) + '</button>' : '<span class="tc-stu is-out">' + esc(r.name) + '</span>') +
            (doneAll && r.total ? ' <span class="tc-score ' + (sc >= 80 ? 'is-good' : sc >= 60 ? 'is-mid' : 'is-low') + '">' + r.correct + '/' + r.total + '</span>' : '') +
            (doneAll ? ' <span class="tr-muted">' + vnDate(r.doneMs) + '</span>' : (r.need > 1 && r.s ? ' <span class="tr-muted">đã làm ' + r.doneParts + '/' + r.need + ' phần</span>' : '')) + '</li>';
        }).join('') + '</ul></div>';
    }).join('') + '</div>';
  }

  function membersSection(C) {
    var cls = C.classes.filter(function (c) { return c.id === selClass; })[0];
    var roster = rosterOf(selClass);
    var rows = classRows(selClass);
    var joined = rows.filter(function (r) { return r.s; }).length;
    var freeNames = roster.filter(function (r) { return !r.userId; });
    var none = (T.data().students || []).filter(function (s) { return !C.members[s.id]; })
      .sort(function (a, b) { return (a.name || '').localeCompare(b.name || '', 'vi'); });
    function moveSel(s, cur) {
      return '<select class="tc-move" data-user="' + esc(s.id) + '" aria-label="Chuyển lớp cho ' + esc(s.name) + '">' +
        '<option value="">' + (cur ? 'Chuyển lớp…' : 'Thêm vào lớp…') + '</option>' +
        C.classes.filter(function (c) { return c.id !== cur; }).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('') +
        (cur ? '<option value="__out">Cho ra khỏi lớp</option>' : '') + '</select>';
    }
    // Tai khoan da vao lop ma chua gan ten -> giao vien chon ten cho em do
    function linkSel(s) {
      if (!freeNames.length) return '';
      return '<select class="tc-link" data-user="' + esc(s.id) + '" aria-label="Gắn tên cho ' + esc(s.name) + '">' +
        '<option value="">Gắn với tên trong danh sách…</option>' +
        freeNames.map(function (r) { return '<option value="' + esc(r.id) + '">' + (sttOf(r) ? sttOf(r) + '. ' : '') + esc(r.name) + '</option>'; }).join('') + '</select>';
    }
    var table = rows.length
      ? '<div class="admin-table-wrap"><table class="admin-table tc-roster"><thead><tr><th title="Số thứ tự trong sổ điểm danh">STT</th><th>Học sinh</th><th>Tài khoản trên web</th><th>Học gần nhất</th><th></th></tr></thead><tbody>' +
        rows.map(function (row) {
          var s = row.s;
          var acc = s
            ? '<button type="button" class="tc-stu" data-stu="' + esc(s.id) + '">✅ ' + esc(s.name) + '</button><div class="tr-email">' + esc(s.email) + '</div>'
            : '<span class="tc-nojoin">Chưa vào lớp</span>';
          var actions = [];
          if (row.r) {
            actions.push('<button type="button" class="tc-mini" data-rn="' + esc(row.r.id) + '">Sửa tên</button>');
            if (row.r.userId) actions.push('<button type="button" class="tc-mini" data-unlink="' + esc(row.r.id) + '">Gỡ tài khoản</button>');
            actions.push('<button type="button" class="tc-mini is-danger" data-delr="' + esc(row.r.id) + '">Xoá tên</button>');
          }
          if (s) actions.push(moveSel(s, selClass));
          if (row.extra) actions.push(linkSel(s));
          return '<tr class="' + (s ? '' : 'is-out') + (row.extra ? ' is-extra' : '') + '"><td class="tc-stt">' + (row.r ? (sttOf(row.r) || '–') : '') + '</td>' +
            '<td><b>' + esc(row.name) + '</b>' + (row.r && row.r.ma ? ' <span class="tr-muted tc-ma">' + esc(row.r.ma) + '</span>' : '') + (row.extra ? ' <span class="tc-extra">chưa có trong danh sách</span>' : '') + '</td>' +
            '<td>' + acc + '</td>' +
            '<td>' + (s && s.lastActive ? vnDate(new Date(s.lastActive).getTime()) : '—') + '</td>' +
            '<td><div class="tc-row-actions">' + actions.join('') + '</div></td></tr>';
        }).join('') + '</tbody></table></div>'
      : '<p class="tr-muted">Lớp chưa có ai. Dán danh sách lớp ở dưới, rồi đưa mã lớp <b>' + esc(cls ? cls.code : '') + '</b> cho học sinh.</p>';
    return '<section class="admin-section"><div class="admin-section-title">👥 Danh sách lớp ' + esc(cls ? cls.name : '') +
        ' · <span class="' + (joined < rows.length ? 'tc-past' : '') + '">' + joined + '/' + rows.length + ' em đã vào lớp</span></div>' +
      (roster.length ? '<p class="tr-hint">Khi nhập mã lớp, học sinh chọn đúng tên mình trong danh sách này. Em nào chọn nhầm tên: bấm <b>Gỡ tài khoản</b> ở tên đó.</p>' : '') +
      table +
      '<details class="tc-none tc-paste"' + (roster.length ? '' : ' open') + '><summary>📋 ' + (roster.length ? 'Thêm tên vào danh sách lớp' : 'Dán danh sách lớp') + '</summary>' +
        '<p class="tr-hint">Mỗi dòng 1 học sinh. Copy thẳng từ Excel cũng được (cột STT, lớp… tự bỏ). Tên viết HOA sẽ tự đổi thành "Nguyễn Văn An". Tên đã có sẽ bỏ qua.</p>' +
        '<textarea id="tcRosterText" rows="8" placeholder="1. Lương Kim Chi&#10;2. Phan Minh Thông&#10;…"></textarea>' +
        '<button type="button" class="btn btn-primary" id="tcRosterAdd">Thêm vào danh sách</button></details>' +
      sttSection() +
      (none.length ? '<details class="tc-none"><summary>Tài khoản chưa vào lớp nào (' + none.length + ')</summary><ul>' +
        none.map(function (s) { return '<li><span>' + esc(s.name) + ' <span class="tr-muted">' + esc(s.email) + '</span></span>' + moveSel(s, null) + '</li>'; }).join('') +
        '</ul></details>' : '') +
    '</section>';
  }

  /* ---------- Danh so theo so diem danh cua co ----------
     Co dan danh sach trong so (STT, ma hoc vien, ho ten) -> Xem truoc (khop voi ten tren web) -> Luu so thu tu.
     May chu: POST /api/admin/roster/stt { classId, text, apply }. Khong xoa ten, khong go tai khoan.         */
  var sttS = { classId: null, text: '', xem: null, loi: '', mo: false };
  var CACH_KHOP = { 'ma': 'trùng mã HV', 'chinh-xac': 'đúng tên', 'bo-dau': 'khác dấu', 'dao-tu': 'đảo thứ tự chữ' };
  function sttSection() {
    if (sttS.classId !== selClass) sttS = { classId: selClass, text: '', xem: null, loi: '', mo: false };
    var x = sttS.xem;
    var h = '<details class="tc-none tc-paste tc-stt-o" id="tcSttO"' + (sttS.mo ? ' open' : '') + '><summary>🔢 Đánh số theo sổ</summary>' +
      '<p class="tr-hint">Dán danh sách trong <b>sổ điểm danh</b> của cô: mỗi dòng <b>số thứ tự</b>, mã học viên (nếu có) và họ tên — copy thẳng từ Excel cũng được. ' +
      'Màn điểm danh sẽ hiện “4. Nguyễn Văn An” và báo <b>số nào chưa quét</b>. Không xoá tên nào, không gỡ tài khoản nào.</p>' +
      '<textarea id="tcSttText" rows="8" placeholder="1 HV000001 Nguyễn Văn An&#10;2 HV000002 Trần Thị Bình&#10;3. Lê Minh Châu&#10;…">' + esc(sttS.text) + '</textarea>' +
      '<div class="tc-stt-nut"><button type="button" class="btn" id="tcSttXem">Xem trước</button>' +
      (x && !x.conflicts.length ? '<button type="button" class="btn btn-primary" id="tcSttLuu">Lưu số thứ tự</button>' : '') + '</div>' +
      (sttS.loi ? '<p class="tc-stt-loi">' + esc(sttS.loi) + '</p>' : '');
    if (x) h += sttXemHtml(x);
    return h + '</details>';
  }
  function sttXemHtml(x) {
    var dong = x.matched.map(function (m) { return { stt: m.stt, ma: m.ma, so: m.tenSo, web: m.ten, m: m }; })
      .concat(x['new'].map(function (n) { return { stt: n.stt, ma: n.ma, so: n.tenSo, web: '', moi: true, trung: n.trung }; }))
      .sort(function (a, b) { return a.stt - b.stt; });
    var trungStt = {};
    x.conflicts.forEach(function (c) { trungStt[c.stt] = 1; });
    var soTrung = x.matched.filter(function (m) { return m.trung; }).length;
    var h = '<p class="tc-stt-tom"><b>' + x.matched.length + '</b> tên khớp · <b>' + x['new'].length + '</b> tên mới (sẽ thêm vào danh sách) · <b>' + x.notInBook.length + '</b> tên trên web không có trong sổ' +
      (soTrung ? ' · <span class="tc-stt-canh">⚠ ' + soTrung + ' tên trùng nhau — kiểm tra lại</span>' : '') + '</p>';
    if (x.conflicts.length) h += '<p class="tc-stt-loi">Số thứ tự bị trùng: ' + x.conflicts.map(function (c) { return '<b>' + c.stt + '</b> (' + c.ten.map(esc).join(', ') + ')'; }).join('; ') + '. Sửa trong ô dán rồi bấm Xem trước lại.</p>';
    h += '<div class="admin-table-wrap"><table class="admin-table tc-stt-bang"><thead><tr><th>STT</th><th>Tên trong sổ</th><th>Tên trên web</th><th></th></tr></thead><tbody>' +
      dong.map(function (d) {
        var tt = d.moi ? '<span class="tc-stt-moi">➕ mới</span>' + (d.trung ? ' <span class="tc-stt-canh" title="Trùng tên với bạn khác — cô kiểm tra lại">⚠ trùng tên</span>' : '')
          : d.m.trung ? '<span class="tc-stt-canh" title="Có 2 bạn cùng tên — khớp theo thứ tự cũ, cô kiểm tra lại">⚠ trùng tên</span>'
          : '<span class="tc-stt-ok">✓ ' + esc(CACH_KHOP[d.m.cachKhop] || '') + '</span>';
        return '<tr' + (trungStt[d.stt] ? ' class="is-loi"' : '') + '><td><b>' + d.stt + '</b></td><td>' + esc(d.so) + (d.ma ? ' <span class="tr-muted">' + esc(d.ma) + '</span>' : '') + '</td>' +
          '<td>' + (d.moi ? '<span class="tr-muted">— chưa có, sẽ thêm</span>' : esc(d.web) + (d.m.coTk ? ' <span class="tr-muted">· có tài khoản</span>' : '')) + '</td><td>' + tt + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    if (x.notInBook.length) {
      h += '<p class="tr-hint"><b>Tên trên web không có trong sổ</b> (giữ nguyên, xếp cuối danh sách, không có số): ' +
        x.notInBook.map(function (n) { return esc(n.ten) + (n.coTk ? ' (có tài khoản)' : ''); }).join(', ') + '. Nếu là cùng một bạn viết khác tên, sửa tên ở bảng trên rồi xem trước lại.</p>';
    }
    if (x.ignored && x.ignored.length) h += '<p class="tr-hint">Bỏ qua ' + x.ignored.length + ' dòng không có số thứ tự: ' + x.ignored.slice(0, 5).map(function (l) { return '“' + esc(l) + '”'; }).join(', ') + (x.ignored.length > 5 ? '…' : '') + '</p>';
    return h;
  }
  function bindStt(box) {
    var o = $('#tcSttO', box);
    if (!o) return;
    o.addEventListener('toggle', function () { sttS.mo = o.open; });
    var ta = $('#tcSttText', box);
    ta.addEventListener('input', function () { sttS.text = ta.value; });
    $('#tcSttXem', box).addEventListener('click', function () {
      sttS.text = ta.value;
      if (!sttS.text.trim() || busy) return;
      sttS.loi = '';
      api('POST', '/api/admin/roster/stt', { classId: selClass, text: sttS.text, apply: false })
        .then(function (d) { sttS.xem = d; render(); })
        .catch(function (e) { sttS.xem = null; sttS.loi = e.message; render(); });
    });
    var luu = $('#tcSttLuu', box);
    if (luu) luu.addEventListener('click', function () {
      var x = sttS.xem;
      if (busy || !x) return;
      if (!window.confirm('Lưu số thứ tự theo sổ?\n' + x.matched.length + ' tên khớp được đánh số' + (x['new'].length ? ', thêm ' + x['new'].length + ' tên mới' : '') +
        (x.notInBook.length ? ', ' + x.notInBook.length + ' tên không có trong sổ xếp cuối (không số)' : '') + '.')) return;
      run(api('POST', '/api/admin/roster/stt', { classId: selClass, text: sttS.text, apply: true })).then(function (d) {
        if (d && d.applied) {
          sttS.xem = null; sttS.text = ''; sttS.mo = false; diemData = null;
          alert('Đã đánh số ' + d.soKhop + ' tên' + (d.soMoi ? ', thêm ' + d.soMoi + ' tên mới' : '') + '. Màn điểm danh giờ hiện số thứ tự theo sổ.');
        }
      });
    });
  }

  // ---------- Su kien ----------
  function fillLessons(box) {
    var lv = $('#tcLevel', box).value;
    var lessons = (APP_DATA.lessons[lv] || []).slice().sort(function (a, b) { return a.number - b.number; });
    $('#tcLesson', box).innerHTML = lessons.map(function (l) {
      return '<option value="' + esc(l.fullPageUrl) + '">Bài ' + l.number + ': ' + esc(l.title) + '</option>';
    }).join('');
  }

  function bind(box) {
    var C = T.classes();
    // O nhap diem giua ki / cuoi ki: go xong bam ra ngoai (hoac Enter) la luu
    $all('.dm-in', box).forEach(function (el) {
      el.addEventListener('change', function () { luuDiem(el); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter') el.blur(); });
    });
    bindDan(box);
    bindStt(box);
    var lvSel = $('#tcLevel', box);
    if (lvSel) {
      // mac dinh: cap + bai ke tiep cua bai giao gan nhat cho lop dang chon
      var last = C.assignments.filter(function (a) { return a.classId === selClass && T.LESSON_BY_URL[a.lessonUrl]; })
        .sort(function (a, b) { return b.createdMs - a.createdMs; })[0];
      var lastInfo = last && T.LESSON_BY_URL[last.lessonUrl];
      if (lastInfo && APP_DATA.lessons[lastInfo.level]) lvSel.value = lastInfo.level;
      fillLessons(box);
      if (lastInfo) {
        var next = (APP_DATA.lessons[lastInfo.level] || []).filter(function (l) { return l.number === lastInfo.number + 1; })[0];
        if (next) $('#tcLesson', box).value = next.fullPageUrl;
      }
      lvSel.addEventListener('change', function () { fillLessons(box); });
    }
    // chon 'Chỉ một số phần' thi hien danh sach phan
    $all('input[name="scope"]', box).forEach(function (rb) {
      rb.addEventListener('change', function () {
        $('#tcParts', box).hidden = $('input[name="scope"]:checked', box).value !== 'parts';
      });
    });
    $all('[data-sel]', box).forEach(function (b) {
      b.addEventListener('click', function () { selClass = b.getAttribute('data-sel'); openAssign = null; render(); });
    });
    $all('[data-copy]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var code = b.getAttribute('data-copy');
        (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(function () {
          b.textContent = 'Đã chép ✓';
          setTimeout(function () { b.textContent = 'Sao chép'; }, 1500);
        }).catch(function () { window.prompt('Mã lớp:', code); });
      });
    });
    $all('[data-rename]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var c = C.classes.filter(function (x) { return x.id === b.getAttribute('data-rename'); })[0];
        var name = window.prompt('Tên mới của lớp:', c.name);
        if (name && name.trim() && name.trim() !== c.name) run(api('POST', '/api/admin/classes/' + c.id, { name: name.trim() }));
      });
    });
    $all('[data-newcode]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.confirm('Tạo mã lớp mới? Mã cũ sẽ không dùng được nữa (học sinh đã vào lớp vẫn ở trong lớp).')) {
          run(api('POST', '/api/admin/classes/' + b.getAttribute('data-newcode'), { newCode: true }));
        }
      });
    });
    $all('[data-delclass]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var c = C.classes.filter(function (x) { return x.id === b.getAttribute('data-delclass'); })[0];
        if (window.confirm('Xoá lớp "' + c.name + '"?\nCác bài đã giao cho lớp này sẽ bị xoá; học sinh trong lớp trở về "chưa vào lớp". Điểm học của học sinh vẫn giữ nguyên.')) {
          run(api('DELETE', '/api/admin/classes/' + c.id));
        }
      });
    });
    var newForm = $('#tcNewForm', box);
    if (newForm) newForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      run(api('POST', '/api/admin/classes', { name: $('#tcNewName', box).value.trim() })).then(function (d) {
        if (d && d.class) selClass = d.class.id;
      });
    });
    var aForm = $('#tcAssignForm', box);
    if (aForm) aForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var ids = $all('input[name="cls"]:checked', aForm).map(function (i) { return i.value; });
      if (!ids.length) { alert('Chọn ít nhất 1 lớp để giao bài.'); return; }
      var scope = $('input[name="scope"]:checked', aForm).value;
      if (scope === 'parts' && !$all('input[name="part"]:checked', aForm).length) { alert('Chọn ít nhất 1 phần, hoặc chọn "Cả bài".'); return; }
      run(api('POST', '/api/admin/assignments', {
        classIds: ids, lessonUrl: $('#tcLesson', box).value, dueDate: $('#tcDue', box).value, note: $('#tcNote', box).value,
        parts: $('input[name="scope"]:checked', aForm).value === 'parts' ? $all('input[name="part"]:checked', aForm).map(function (i) { return i.value; }) : []
      })).then(function (d) { if (d && d.ok) alert('Đã giao bài cho ' + ids.length + ' lớp.'); });
    });
    $all('[data-open]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-open');
        openAssign = openAssign === id ? null : id;
        render();
      });
    });
    $all('[data-due]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = C.assignments.filter(function (x) { return x.id === b.getAttribute('data-due'); })[0];
        var v = window.prompt('Hạn nộp mới (năm-tháng-ngày, VD 2026-10-05):', vnIsoDate(a.dueMs));
        if (v && /^\d{4}-\d{2}-\d{2}$/.test(v.trim())) run(api('POST', '/api/admin/assignments/' + a.id, { dueDate: v.trim() }));
        else if (v) alert('Nhập ngày theo dạng năm-tháng-ngày, ví dụ 2026-10-05.');
      });
    });
    $all('[data-delas]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.confirm('Xoá bài giao này? Học sinh sẽ không thấy bài này trong danh sách nữa (điểm đã làm vẫn giữ).')) {
          run(api('DELETE', '/api/admin/assignments/' + b.getAttribute('data-delas')));
        }
      });
    });
    $all('[data-xuat-diem]', box).forEach(function (b) {
      b.addEventListener('click', function () { xuatDiem(C); });
    });
    $all('[data-csv]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = C.assignments.filter(function (x) { return x.id === b.getAttribute('data-csv'); })[0];
        csvAssign(a);
      });
    });
    $all('[data-stu]', box).forEach(function (b) {
      b.addEventListener('click', function () { T.openStudent(b.getAttribute('data-stu')); });
    });
    var addBtn = $('#tcRosterAdd', box);
    if (addBtn) addBtn.addEventListener('click', function () {
      var text = $('#tcRosterText', box).value;
      if (!text.trim() || busy) return;
      run(api('POST', '/api/admin/roster', { classId: selClass, text: text })).then(function (d) {
        if (d && d.ok) alert('Đã thêm ' + d.added + ' tên vào danh sách lớp.' + (d.skipped.length ? ' Bỏ qua ' + d.skipped.length + ' tên đã có: ' + d.skipped.join(', ') : ''));
      });
    });
    $all('[data-rn]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var r = (C.roster || []).filter(function (x) { return x.id === b.getAttribute('data-rn'); })[0];
        var name = window.prompt('Sửa tên học sinh:', r.name);
        if (name && name.trim() && name.trim() !== r.name) run(api('POST', '/api/admin/roster/' + r.id, { name: name.trim() }));
      });
    });
    $all('[data-unlink]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.confirm('Gỡ tài khoản khỏi tên này? Học sinh đó sẽ phải chọn lại tên khi vào trang chủ.')) {
          run(api('POST', '/api/admin/roster/' + b.getAttribute('data-unlink'), { unlink: true }));
        }
      });
    });
    $all('[data-delr]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.confirm('Xoá tên này khỏi danh sách lớp?')) run(api('DELETE', '/api/admin/roster/' + b.getAttribute('data-delr')));
      });
    });
    $all('.tc-link', box).forEach(function (sel) {
      sel.addEventListener('change', function () {
        if (sel.value) run(api('POST', '/api/admin/roster/' + sel.value, { userId: sel.getAttribute('data-user') }));
      });
    });
    $all('.tc-move', box).forEach(function (sel) {
      sel.addEventListener('change', function () {
        var v = sel.value;
        if (!v) return;
        run(api('POST', '/api/admin/members', { userId: sel.getAttribute('data-user'), classId: v === '__out' ? '' : v }));
      });
    });
  }

  // Tai so diem lop ra file Excel (.xlsx) — so la o so trong Excel (tinh trung binh, loc, sap xep duoc)
  function xuatDiem(C) {
    if (!diemData || diemData.classId !== selClass || !window.XlsxNho) return;
    var lop = C.classes.filter(function (c) { return c.id === selClass; })[0];
    var ten = lop ? lop.name : 'Lớp';
    var hom = new Date(), ngay = ('0' + hom.getDate()).slice(-2) + '/' + ('0' + (hom.getMonth() + 1)).slice(-2) + '/' + hom.getFullYear();
    var so = function (x) { return x == null || x === '' || isNaN(Number(x)) ? '' : Math.round(Number(x) * 100) / 100; };
    var dong = [['Sổ điểm lớp ' + ten + ' — tải ngày ' + ngay],
      ['STT', 'Học sinh', 'Chuyên cần (bài đã làm)', 'Tổng số bài', 'Sao tích luỹ', 'Xây dựng', 'Miệng', 'Cuối kì', 'Tổng kết', 'Ghi chú']];
    diemData.roster.forEach(function (s, i) {
      var ghi = [];
      if (!s.joined) ghi.push('chưa vào lớp trên web');
      if (s.tk != null && s.tkTam) ghi.push('tổng kết tạm tính (chưa có điểm cuối kì)');
      if (s.mieng != null && !s.miengTay && s.miengTb != null) ghi.push('miệng = TB ' + s.miengSo + ' lần gọi lên bảng');
      dong.push([s.no || (i + 1), s.name, so(s.chuyenCan), so(s.tongBai), s.joined ? so((s.sao && s.sao.total) || 0) : '',
        s.build ? so(s.build) : '', so(s.mieng), so(s.final), so(s.tk), ghi.join('; ')]);
    });
    dong.push([]);
    dong.push(['', 'Tổng kết = Cuối kì 60% + Miệng 25% + Chuyên cần 15%, cộng +0,1 mỗi điểm xây dựng (tối đa +1), không quá 10.']);
    var tep = 'so-diem-' + String(ten).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() + '-' + hom.getFullYear() + ('0' + (hom.getMonth() + 1)).slice(-2) + ('0' + hom.getDate()).slice(-2);
    window.XlsxNho.tai(tep, { ten: 'Sổ điểm', dong: dong, rong: [6, 32, 12, 11, 11, 10, 9, 9, 10, 44], dauDam: 2, dongBang: 2, gop: ['A1:J1'] });
  }

  function csvAssign(a) {
    var STATUS = { done: 'Đúng hạn', late: 'Nộp muộn', todo: 'Chưa làm', overdue: 'Quá hạn chưa làm', nojoin: 'Chưa vào lớp trên web' };
    var rows = [['Học sinh', 'Email', 'Trạng thái', 'Số phần đã làm', 'Số câu đúng', 'Ngày làm']];
    assignRows(a).forEach(function (r) {
      var doneAll = r.status === 'done' || r.status === 'late';
      rows.push([r.name, r.s ? r.s.email : '', STATUS[r.status], r.doneParts + '/' + r.need, doneAll && r.total ? r.correct + '/' + r.total : '', doneAll ? vnDate(r.doneMs) : '']);
    });
    var text = '﻿' + lessonLabel(a.lessonUrl) + ' · ' + partsText(a) + ' · hạn ' + vnDate(a.dueMs) + '\n' + rows.map(function (r) {
      return r.map(function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',');
    }).join('\n');
    var link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    link.download = 'bai-giao-' + vnIsoDate(a.dueMs) + '.csv';
    document.body.appendChild(link);
    link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); link.remove(); }, 500);
  }

  window.__trClasses = { render: render };
  render();
})();
