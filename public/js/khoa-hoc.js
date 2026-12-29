/* Khóa học của tôi 我的课程 (/khoa-hoc) — trang học sinh.
   Nhật ký từng buổi học của lớp em (mới nhất trước): ngày, bài đã học (bấm để mở bài), lời dặn của cô, bài tập về nhà.
   Bài tập:
     bai-web  — học các phần bài trên web (máy tự đánh dấu xong)
     sbt-web  — Luyện tập sách bài tập online (máy tự chấm, điểm /10)
     sbt-giay — sách bài tập giấy: chụp ảnh trang sách + điền "Phiếu đáp án" → máy chấm ngay, cô xem lại ảnh
     chep-chu — chép chữ Hán vào vở, chụp ảnh gửi cô chấm
     anh      — bài tập khác nộp bằng ảnh, cô chấm
     de-on    — đề ôn theo bài khóa: làm ngay tại trang này (#de-<mã>, public/js/de-on.js), máy chấm liền
   Ảnh được thu nhỏ trên máy trước khi gửi (cạnh dài ~1400px, JPEG, ~250 KB). Máy chủ: khoa-hoc.js.
   Lộ trình khóa (2026-12-29): thẻ tổng quan (buổi k/N theo giai đoạn, chuyên cần, bài tập, điểm TB), bản đồ N buổi
   (màu theo điểm danh, bấm xem nội dung), bảng lộ trình đầy đủ; mỗi buổi có số buổi, điểm danh, tổng kết của cô.
   Thêm (2026-12-29): 🩹 Bài cần bù (buổi vắng → bài + bài tập của buổi đó), 🧾 Phiếu tổng kết (in / lưu PDF gửi phụ huynh),
   📝 mốc kiểm tra trên bản đồ buổi (điểm TB bài tập của buổi kiểm tra), 🎯 kỹ năng đã luyện (đếm theo buổi).
   Trang không phát âm thanh. */
(function () {
  'use strict';
  // Dang nhap o trang chu xong thi quay lai dung trang nay (/?ve=<duong dan>#dang-nhap — app.js doc ?ve)
  function linkDangNhap() {
    if (location.pathname === '/') return '/#dang-nhap';
    return '/?ve=' + encodeURIComponent(location.pathname + location.search + location.hash) + '#dang-nhap';
  }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var NOI = $('#khNoi'), PHU = $('#khPhu');
  var S = { d: null, gui: {}, loi: {}, phieu: {}, anhUrl: {}, cho: {} }; // cho: btId -> anh gui loi, giu lai de "Gửi lại"
  var THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  var IC = { 'bai-web': '💻', 'sbt-web': '📓', 'sbt-giay': '📒', 'chep-chu': '✍️', anh: '📷', 'de-on': '📝' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function auth() {
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; }
  }
  // fetch hong (mat wifi/4G, may chu khong toi duoc): bao loi de hieu thay vi "Failed to fetch" / "Load failed"
  function loiMang(e) {
    if (e && e.name === 'AbortError') throw e;
    var x = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); x.mang = true; throw x;
  }
  // giu: van gui not khi em dang roi trang (luu bai do)
  function goi(method, url, body, raw, giu) {
    var a = auth(), h = {};
    if (a) h.Authorization = 'Bearer ' + a.token;
    if (raw) h['Content-Type'] = 'image/jpeg';
    else if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: method, headers: h, body: raw || (body ? JSON.stringify(body) : undefined), keepalive: !!giu }).catch(loiMang).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại sau nhé.'); e.status = r.status; throw e; }
        return d;
      });
    });
  }
  function ngayDep(k) {
    var d = new Date(k + 'T00:00:00Z');
    return THU[d.getUTCDay()] + ' · ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1) + '/' + d.getUTCFullYear();
  }
  function ngayNgan(k) { var d = new Date(k + 'T00:00:00Z'); return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }
  function diemDep(x) { return x == null ? '' : String(x).replace('.', ','); }
  function docLS(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function ghiLS(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo qua */ } }

  /* ───────── tải ───────── */
  // btId: tai lai sau khi gui / xoa anh, nop phieu o bai do. Trang da hien roi ma tai lai loi
  // (vd mat mang) thi GIU NGUYEN trang, chi bao loi o dung bai tap do — khong thay ca trang bang man loi.
  function tai(btId) {
    if (!auth()) { veKhach(); return; }
    goi('GET', '/api/khoa-hoc').then(function (d) { S.d = d; ve(); }).catch(function (e) {
      if (e.status === 401) { veKhach(); return; }
      if (S.d && typeof btId === 'string') { if (!S.loi[btId]) S.loi[btId] = e.message; ve(); return; }
      if (S.d) return; // tu tai lai khi quay lai trang: loi thi thoi, giu trang cu
      veLoi(e.message);
    });
  }

  function veKhach() {
    NOI.innerHTML = '<section class="kh-the kh-giua"><p class="kh-to">👋 Em đăng nhập để xem khóa học của lớp mình nhé!</p>' +
      '<p>Ở đây có nhật ký từng buổi học, lời dặn của cô và bài tập về nhà.</p>' +
      '<a class="kh-nut is-chinh" href="' + linkDangNhap() + '">Đăng nhập</a></section>';
  }
  function veLoi(msg) {
    NOI.innerHTML = '<section class="kh-the kh-giua"><p class="kh-to">😕 ' + esc(msg) + '</p>' +
      '<button type="button" class="kh-nut" id="khThuLai">Thử lại</button></section>';
    $('#khThuLai').addEventListener('click', function () { tai(); });
  }

  /* ───────── trạng thái ───────── */
  function chip(bt) {
    var t = bt.tt;
    if (t === 'xong' || t === 'muon') {
      var phu = bt.loai === 'sbt-web' && bt.diem != null ? ' · ' + diemDep(bt.diem) + '/10' : '';
      return '<span class="kh-chip is-xong">✓ Đã làm' + (t === 'muon' ? ' (nộp muộn)' : '') + phu + '</span>';
    }
    if (t === 'cho') return '<span class="kh-chip is-cho">⏳ Đã nộp — chờ cô chấm</span>';
    if (t === 'cham') return '<span class="kh-chip is-xong">⭐ ' + (bt.loai === 'de-on' ? 'Điểm' : 'Đã chấm') + ': ' + diemDep(bt.diem) + '/10</span>';
    if (t === 'lam-lai') return '<span class="kh-chip is-lai">↺ Cô yêu cầu làm lại</span>';
    if (t === 'nhap') return '<span class="kh-chip ' + (bt.quaHan ? 'is-qua' : 'is-chua') + '">📝 Đã gửi ảnh — còn nộp phiếu đáp án</span>';
    if (bt.nhap) return '<span class="kh-chip ' + (t === 'qua-han' ? 'is-qua' : 'is-cho') + '">' + (t === 'qua-han' ? '⚠ Quá hạn — đang' : '✏️ Đang') + ' làm ' + bt.nhap.so + '/' + bt.nhap.tong + ' câu</span>';
    if (t === 'qua-han') return '<span class="kh-chip is-qua">⚠ Quá hạn — em làm bù nhé</span>';
    if (bt.loai === 'bai-web' && bt.can > 1 && bt.xong) return '<span class="kh-chip is-chua">Đã xong ' + bt.xong + '/' + bt.can + ' phần</span>';
    return '<span class="kh-chip is-chua">Chưa làm</span>';
  }
  function xongChua(bt) { return ['xong', 'muon', 'cho', 'cham'].indexOf(bt.tt) >= 0; }
  function hanHtml(bt) {
    var gap = !xongChua(bt) && bt.han <= S.d.homNay;
    return '<p class="kh-bt-han' + (gap ? ' is-gap' : '') + '">Hạn: hết ' + (bt.han === S.d.homNay ? 'hôm nay' : ngayNgan(bt.han)) + '</p>';
  }

  /* ───────── vẽ ───────── */
  function ve() {
    var d = S.d;
    if (!d.lop) {
      PHU.textContent = 'Mỗi buổi học: bài đã học, lời dặn của cô và bài tập về nhà.';
      NOI.innerHTML = '<section class="kh-the kh-giua"><p class="kh-to">Em chưa vào lớp nào</p>' +
        '<p>Khóa học là nhật ký của <b>lớp em</b>: cô ghi bài đã học và bài tập về nhà sau mỗi buổi. ' +
        'Em vào lớp trước nhé — ở <b>trang chủ</b>, tìm ô <b>“Em học lớp của thầy cô?”</b> rồi nhập <b>mã lớp</b> cô đưa.</p>' +
        '<p class="kh-nho">Chưa có mã lớp? Em hỏi cô nhé.</p>' +
        '<a class="kh-nut is-chinh" href="/#vao-lop">Nhập mã lớp ngay</a></section>';
      return;
    }
    PHU.innerHTML = 'Lớp <b>' + esc(d.lop.ten) + '</b> · bài đã học, lời dặn của cô và bài tập về nhà.';
    if (!d.buoi.length) {
      NOI.innerHTML = veLoTrinh(d) + '<section class="kh-the kh-giua"><p class="kh-to">Cô chưa ghi buổi học nào</p>' +
        '<p>Sau mỗi buổi học, cô sẽ ghi bài đã học và bài tập về nhà ở đây. Em quay lại sau nhé!</p></section>';
      ganLoTrinh();
      return;
    }
    danhSo(d);
    var con = 0;
    d.buoi.forEach(function (b) { b.bt.forEach(function (bt) { if (!xongChua(bt)) con++; }); });
    var html = veLoTrinh(d) + veBu(d) + '<section class="kh-the kh-tom"><b>📌 Bài tập về nhà</b>' +
      (con ? '<span class="kh-dem is-con">Còn ' + con + ' bài chưa xong</span>' : '<span class="kh-dem is-het">Em đã làm hết 🎉</span>') + '</section>';
    html += '<div id="khDiem">' + (diemEm || '') + '</div>';
    html += d.buoi.map(veBuoi).join('');
    NOI.innerHTML = html;
    ganLoTrinh();
    gan();
    napAnh();
    napDiem();
  }

  /* ───────── 📊 Điểm của em (sổ điểm lớp: xây dựng, miệng, cuối kì, tổng kết) — 2026-12-11 ───────── */
  var diemEm = '', diemTai = false, soDiem = null;
  function soVn(x) { return String(Math.round(Number(x) * 100) / 100).replace('.', ','); }
  function napDiem() {
    if (diemTai) return;
    diemTai = true;
    var a = null; try { a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); } catch (e) {}
    if (!a || !a.token) return;
    fetch('/api/class/me', { headers: { Authorization: 'Bearer ' + a.token } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var me = j && j.board && (j.board.rows || []).filter(function (r) { return r.me; })[0], d = me && me.diem;
      if (!d || d.rieng) return;
      soDiem = d;
      var t = d.tkCt || null, xd = d.build || 0;
      if (!t && !xd && d.mieng == null && d.final == null) return;
      function o(ten, gt, cls) { return '<span class="de-o' + (cls ? ' ' + cls : '') + '">' + ten + ' <b>' + gt + '</b></span>'; }
      diemEm = '<section class="kh-the diem-em"><span class="de-ten">📊 Điểm của em</span>' +
        o('Xây dựng', xd > 0 ? '+' + xd : '—') + o('Miệng', d.mieng == null ? '—' : soVn(d.mieng)) +
        o('Cuối kì', d.final == null ? '—' : soVn(d.final)) +
        o('Tổng kết', t ? soVn(t.v) + (t.tam ? ' <i>tạm tính</i>' : '') : '—', 'is-tk') +
        '<a class="de-xem" href="/#bang-lop">Cách tính →</a></section>';
      var o2 = document.getElementById('khDiem'); if (o2) o2.innerHTML = diemEm;
    }).catch(function () {});
  }

  /* ───────── 🗺️ Lộ trình khóa học ───────── */
  var DD = {
    co: ['✅', 'Có mặt', 'is-co'], muon: ['⏰', 'Đi muộn', 'is-muon'], vcp: ['📝', 'Vắng có phép', 'is-vcp'],
    vkp: ['❌', 'Vắng', 'is-vkp'], '': ['❔', 'Không quét mã điểm danh', 'is-khong']
  };
  var MAU_GD = ['#2f8f6a', '#7656c2', '#d2452f', '#c98a12', '#2b78b5', '#b5487a', '#5a8a2f', '#8a5a0f', '#3d6f8a', '#a2492f', '#6b5d6e', '#1f7f7a'];
  function tongBuoi() { var lt = S.d && S.d.loTrinh; return lt && lt.tongBuoi ? lt.tongBuoi : 0; }
  function keHoachBuoi(so) { var lt = S.d && S.d.loTrinh; return lt && lt.keHoach && lt.keHoach[so - 1] ? lt.keHoach[so - 1] : ''; }
  // Diem danh 1 ngay: co dong vang / muon / quet ma -> theo do; ngay co buoi hoc ma co khong ghi em vang -> co mat
  //   (diem danh tren web chi luu em vang / muon; ca lop co mat thi khong luu gi). Em chua chon ten trong lop -> khong biet.
  function ddNgay(ngay) {
    var dd = S.d && S.d.diemDanh;
    if (!dd || !dd.coTen || ngay > S.d.homNay) return null;
    if (dd.ngay && Object.prototype.hasOwnProperty.call(dd.ngay, ngay)) return dd.ngay[ngay];
    return S.d.buoi.some(function (b) { return b.ngay === ngay; }) ? 'co' : null;
  }
  function gioDd(ngay) {
    var dd = S.d && S.d.diemDanh, ms = dd && dd.gio && dd.gio[ngay];
    if (!ms) return '';
    var x = new Date(ms + 7 * 36e5); return ' ' + ('0' + x.getUTCHours()).slice(-2) + ':' + ('0' + x.getUTCMinutes()).slice(-2);
  }
  function chipDd(ngay) {
    var st = ddNgay(ngay);
    if (st == null) return '';
    var x = DD[st] || DD.co;
    return '<span class="kh-dd ' + x[2] + '">' + x[0] + ' ' + x[1] + (st === 'co' || st === 'muon' ? gioDd(ngay) : '') + '</span>';
  }
  // buoi thu k = thu tu theo ngay hoc (cu nhat = buoi 1)
  function danhSo(d) {
    var tang = d.buoi.slice().sort(function (a, b) { return a.ngay < b.ngay ? -1 : a.ngay > b.ngay ? 1 : 0; });
    tang.forEach(function (b, i) { b.so = i + 1; });
    d.buoiTang = tang;
  }
  function giaiDoanCua(so) {
    var lt = S.d.loTrinh, gd = (lt && lt.giaiDoan) || [];
    for (var i = 0; i < gd.length; i++) if (so <= gd[i].den) return { i: i, g: gd[i], tu: i ? gd[i - 1].den + 1 : 1 };
    return null;
  }
  function thongKe(d) {
    var k = { coMat: 0, muon: 0, vcp: 0, vkp: 0, khong: 0, ngay: 0, btXong: 0, btTong: 0, diem: [] };
    var dd = d.diemDanh && d.diemDanh.ngay ? d.diemDanh.ngay : {}, cac = {};
    Object.keys(dd).concat(d.buoi.map(function (b) { return b.ngay; })).forEach(function (n) { cac[n] = 1; });
    Object.keys(cac).forEach(function (n) {
      var st = ddNgay(n);
      if (st == null) return;
      k.ngay++;
      if (st === 'co') k.coMat++; else if (st === 'muon') k.muon++; else if (st === 'vcp') k.vcp++; else if (st === 'vkp') k.vkp++; else k.khong++;
    });
    d.buoi.forEach(function (b) {
      b.bt.forEach(function (bt) {
        var xong = xongChua(bt);
        if (xong || bt.han < d.homNay) { k.btTong++; if (xong) k.btXong++; }
        if (bt.diem != null && (bt.tt === 'cham' || bt.tt === 'xong' || bt.tt === 'muon')) k.diem.push(Number(bt.diem));
      });
    });
    return k;
  }
  var KN = [['nghe', '🎧', 'Nghe'], ['noi', '🗣️', 'Nói'], ['doc', '📖', 'Đọc'], ['viet', '✍️', 'Viết'], ['chu', '字', 'Chữ Hán'], ['np', '🧩', 'Ngữ pháp']];
  var KT_RE = /kiểm tra|thi thử|bài thi|\bthi\b/i;
  // diem TB cac bai tap da co diem cua 1 buoi (buoi kiem tra)
  function diemBuoi(b) {
    var ds = b.bt.filter(function (x) { return x.diem != null && ['cham', 'xong', 'muon'].indexOf(x.tt) >= 0; }).map(function (x) { return Number(x.diem); });
    return ds.length ? Math.round(ds.reduce(function (a, c) { return a + c; }, 0) / ds.length * 10) / 10 : null;
  }
  function laKt(so, b) { return b ? !!b.kt : KT_RE.test(keHoachBuoi(so)); }
  function demKn(d) {
    var dem = {};
    d.buoi.forEach(function (b) { if (b.ngay <= d.homNay) (b.kn || []).forEach(function (k) { dem[k] = (dem[k] || 0) + 1; }); });
    return dem;
  }
  function veKn(d) {
    var dem = demKn(d), max = 0;
    KN.forEach(function (k) { if ((dem[k[0]] || 0) > max) max = dem[k[0]]; });
    if (!max) return '';
    return '<div class="kh-kn"><p class="kh-muc">🎯 Kỹ năng đã luyện <small>— số buổi</small></p>' + KN.map(function (k) {
      var n = dem[k[0]] || 0;
      return '<div class="kh-kn-h"><span>' + k[1] + ' ' + k[2] + '</span><i><b style="width:' + (n / max * 100).toFixed(0) + '%"></b></i><em>' + n + '</em></div>';
    }).join('') + '</div>';
  }
  // 🩹 Buoi em vang: bai cua buoi do + bai tap chua xong -> hoc bu tren web
  function lopBai(x) {
    var h = S.d.daHoc && S.d.daHoc[x.url];
    return h && (h.cuoi || h.so >= 6) ? 'xong' : h ? 'dang' : '';
  }
  function veBu(d) {
    var vang = (d.buoiTang || []).filter(function (b) { var st = ddNgay(b.ngay); return st === 'vkp' || st === 'vcp' || st === ''; });
    if (!vang.length) return '';
    var con = 0;
    var ds = vang.map(function (b) {
      var bai = b.bai.map(function (x) {
        var t = lopBai(x), h = S.d.daHoc && S.d.daHoc[x.url];
        if (t !== 'xong') con++;
        var ten = esc(x.cap + ' · Bài ' + x.so + ': ' + x.ten);
        var nhan = t === 'xong' ? '<span class="kh-bu-tt is-xong">✓ Đã bù</span>' : t === 'dang' ? '<span class="kh-bu-tt">Đã học ' + h.so + ' phần</span>' : '<span class="kh-bu-tt is-chua">Chưa học</span>';
        return '<li>' + (x.link ? '<a href="' + esc(x.link) + '">' + ten + '</a>' : ten) + nhan + '</li>';
      }).join('');
      var btCon = b.bt.filter(function (x) { return !xongChua(x); }).length;
      if (btCon) con++;
      return '<div class="kh-bu-b"><p><b>Buổi ' + b.so + ' · ' + esc(ngayNgan(b.ngay)) + '</b> ' + chipDd(b.ngay) + '</p>' +
        (b.tomTat ? '<p class="kh-nho">' + esc(b.tomTat.length > 160 ? b.tomTat.slice(0, 158) + '…' : b.tomTat) + '</p>' : '') +
        (bai ? '<ul class="kh-bu-ds">' + bai + '</ul>' : '') +
        (btCon ? '<a class="kh-bu-bt" href="#b-' + esc(b.id) + '">📌 Còn ' + btCon + ' bài tập của buổi này →</a>' : '') + '</div>';
    }).join('');
    return '<section class="kh-the kh-bu"><div class="kh-bu-dau"><b>🩹 Bài cần bù</b>' +
      (con ? '<span class="kh-dem is-con">Còn ' + con + ' việc</span>' : '<span class="kh-dem is-het">Em đã bù đủ 🎉</span>') + '</div>' +
      '<p class="kh-nho">Buổi em vắng: em học lại bài của buổi đó trên web và làm bài tập để không bị hổng kiến thức nhé.</p>' + ds + '</section>';
  }

  /* ───────── 🧾 Phiếu tổng kết (in / lưu PDF) ───────── */
  function moPhieu() {
    var d = S.d, k = thongKe(d), lt = d.loTrinh, N = tongBuoi(), da = (d.buoiTang || []).length;
    var a = auth(), ten = a && a.user && a.user.name ? a.user.name : '';
    var dem = demKn(d);
    var coMat = k.coMat + k.muon;
    var dtb = k.diem.length ? diemDep(Math.round(k.diem.reduce(function (x, y) { return x + y; }, 0) / k.diem.length * 10) / 10) : '—';
    var sd = soDiem;
    var hom = new Date(d.homNay + 'T00:00:00Z');
    var h = '<div class="kh-phieu-giay">' +
      '<div class="kh-phieu-dau"><div><p class="kh-phieu-nhan">Hi Hán 喜汉 · Phiếu tổng kết học tập</p><h2>' + esc((lt && lt.ten) || ('Lớp ' + d.lop.ten)) + '</h2>' +
        '<p>Học viên: <b>' + esc(ten || '—') + '</b> · Lớp: <b>' + esc(d.lop.ten) + '</b></p>' +
        '<p>Tiến độ: <b>' + da + (N ? '/' + N : '') + ' buổi</b>' + (lt && lt.batDau ? ' · khai giảng ' + esc(ngayNgan(lt.batDau)) : '') + ' · ngày in ' + hom.getUTCDate() + '/' + (hom.getUTCMonth() + 1) + '/' + hom.getUTCFullYear() + '</p></div>' +
        '<span class="kh-phieu-zh" lang="zh-CN">学</span></div>' +
      '<div class="kh-phieu-o">' +
        '<div><span>Chuyên cần</span><b>' + (k.ngay ? phanTram(coMat, k.ngay) + '%' : '—') + '</b><small>' + (k.ngay ? coMat + '/' + k.ngay + ' buổi · muộn ' + k.muon + ' · vắng phép ' + k.vcp + ' · vắng ' + (k.vkp + k.khong) : 'chưa có dữ liệu') + '</small></div>' +
        '<div><span>Bài tập</span><b>' + (k.btTong ? phanTram(k.btXong, k.btTong) + '%' : '—') + '</b><small>' + k.btXong + '/' + k.btTong + ' bài đến hạn</small></div>' +
        '<div><span>Điểm bài tập TB</span><b>' + dtb + '</b><small>' + k.diem.length + ' bài có điểm · thang 10</small></div>' +
      '</div>';
    if (sd && !sd.rieng && (sd.mieng != null || sd.final != null || sd.tkCt)) {
      h += '<p class="kh-phieu-muc">Sổ điểm lớp</p><p>Miệng: <b>' + (sd.mieng == null ? '—' : soVn(sd.mieng)) + '</b> · Cuối kì: <b>' + (sd.final == null ? '—' : soVn(sd.final)) + '</b> · Tổng kết: <b>' + (sd.tkCt ? soVn(sd.tkCt.v) + (sd.tkCt.tam ? ' (tạm tính)' : '') : '—') + '</b></p>';
    }
    var kt = (d.buoiTang || []).filter(function (b) { return b.kt; });
    if (kt.length) h += '<p class="kh-phieu-muc">Bài kiểm tra</p><ul>' + kt.map(function (b) { var x = diemBuoi(b); return '<li>Buổi ' + b.so + ' (' + esc(ngayNgan(b.ngay)) + '): <b>' + (x == null ? 'chưa có điểm' : diemDep(x) + '/10') + '</b></li>'; }).join('') + '</ul>';
    if (KN.some(function (x) { return dem[x[0]]; })) h += '<p class="kh-phieu-muc">Kỹ năng đã luyện (số buổi)</p><p>' + KN.filter(function (x) { return dem[x[0]]; }).map(function (x) { return x[2] + ' <b>' + dem[x[0]] + '</b>'; }).join(' · ') + '</p>';
    h += '<p class="kh-phieu-muc">Nhận xét của cô</p><p class="kh-phieu-nx">' + (d.nhanXetKhoa ? esc(d.nhanXetKhoa) : '<i>Cô chưa ghi nhận xét.</i>') + '</p>';
    h += '<p class="kh-phieu-muc">Các buổi đã học</p><table class="kh-phieu-tb"><thead><tr><th>Buổi</th><th>Ngày</th><th>Nội dung</th><th>Điểm danh</th><th>Bài tập</th></tr></thead><tbody>' +
      (d.buoiTang || []).map(function (b) {
        var st = ddNgay(b.ngay), x = st != null ? DD[st] : null, xong = b.bt.filter(xongChua).length;
        var nd = b.tomTat || b.bai.map(function (y) { return y.cap + ' · Bài ' + y.so; }).join('; ') || keHoachBuoi(b.so);
        return '<tr><td>' + b.so + '</td><td>' + esc(b.ngay.slice(8, 10) + '/' + b.ngay.slice(5, 7)) + '</td><td>' + esc(nd.length > 90 ? nd.slice(0, 88) + '…' : nd) + '</td><td>' + (x ? x[1] : '—') + '</td><td>' + (b.bt.length ? xong + '/' + b.bt.length : '—') + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="kh-phieu-ky"><span>Học viên</span><span>Giáo viên</span></p></div>';
    var hop = document.createElement('div');
    hop.className = 'kh-phieu';
    hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true'); hop.setAttribute('aria-label', 'Phiếu tổng kết học tập');
    hop.innerHTML = '<div class="kh-phieu-nut"><button type="button" class="kh-nut is-chinh" data-in>🖨️ In / lưu PDF</button><button type="button" class="kh-nut" data-dong>Đóng ✕</button></div>' + h;
    document.body.appendChild(hop);
    document.body.classList.add('kh-dang-phieu');
    var dong = function () { hop.remove(); document.body.classList.remove('kh-dang-phieu'); document.removeEventListener('keydown', esc1); };
    var esc1 = function (e) { if (e.key === 'Escape') dong(); };
    document.addEventListener('keydown', esc1);
    hop.querySelector('[data-dong]').addEventListener('click', dong);
    hop.querySelector('[data-in]').addEventListener('click', function () { window.print(); });
    hop.querySelector('[data-dong]').focus();
  }

  function phanTram(a, b) { return b ? Math.round((100 * a) / b) : 0; }
  function veLoTrinh(d) {
    var lt = d.loTrinh, N = tongBuoi(), da = d.buoiTang ? d.buoiTang.length : d.buoi.length, k = thongKe(d);
    var hienTai = Math.min(da, N || da);
    var tieuDe = (lt && lt.ten) || ('Khóa học lớp ' + d.lop.ten);
    var h = '<section class="kh-the kh-lt" aria-label="Lộ trình khóa học">';
    h += '<div class="kh-lt-dau"><div><p class="kh-lt-nhan">🗺️ Lộ trình khóa học</p><h2>' + esc(tieuDe) + '</h2>' +
      '<p class="kh-lt-meta">' + [lt && lt.lich ? '🗓 ' + esc(lt.lich) : '', lt && lt.batDau ? 'Bắt đầu ' + esc(ngayNgan(lt.batDau)) : ''].filter(Boolean).join(' · ') + '</p></div>' +
      '<div class="kh-lt-so"><b>' + da + '</b><span>' + (N ? '/ ' + N + ' buổi' : 'buổi đã học') + '</span></div></div>';
    if (N) {
      // thanh tien do chia theo giai doan
      var gd = (lt.giaiDoan || []).slice();
      if (!gd.length || gd[gd.length - 1].den < N) gd.push({ ten: gd.length ? 'Phần còn lại' : 'Cả khóa', den: N });
      var tu = 0;
      h += '<div class="kh-lt-thanh" role="img" aria-label="Đã học ' + hienTai + ' trên ' + N + ' buổi">' + gd.map(function (g, i) {
        var w = (g.den - tu) / N * 100, xong = Math.max(0, Math.min(g.den, da) - tu) / (g.den - tu) * 100;
        var o = '<span class="kh-lt-doan" style="width:' + w.toFixed(2) + '%;--mau:' + MAU_GD[i % MAU_GD.length] + '"><i style="width:' + xong.toFixed(1) + '%"></i></span>';
        tu = g.den; return o;
      }).join('') + '</div>';
      tu = 0;
      h += '<ol class="kh-lt-gd">' + gd.map(function (g, i) {
        var t = tu + 1; tu = g.den;
        var tt = da >= g.den ? 'is-xong' : da >= t ? 'is-dang' : '';
        return '<li class="' + tt + '" style="--mau:' + MAU_GD[i % MAU_GD.length] + '"><b>' + esc(g.ten) + '</b><span>Buổi ' + t + (g.den > t ? '–' + g.den : '') + (tt === 'is-dang' ? ' · đang học' : tt === 'is-xong' ? ' · ✓ xong' : '') + '</span></li>';
      }).join('') + '</ol>';
    }
    // 3 o so lieu
    var coMat = k.coMat + k.muon;
    h += '<div class="kh-lt-o">' +
      '<div class="kh-lt-o1"><span>Chuyên cần</span><b>' + (k.ngay ? phanTram(coMat, k.ngay) + '%' : '—') + '</b><small>' +
        (k.ngay ? 'Có mặt ' + coMat + '/' + k.ngay + ' buổi' : (d.diemDanh && !d.diemDanh.coTen ? 'Chưa nối tên em' : 'Chưa có điểm danh')) + '</small></div>' +
      '<div class="kh-lt-o1"><span>Bài tập</span><b>' + (k.btTong ? phanTram(k.btXong, k.btTong) + '%' : '—') + '</b><small>' + (k.btTong ? k.btXong + '/' + k.btTong + ' bài đến hạn' : 'Chưa có bài') + '</small></div>' +
      '<div class="kh-lt-o1"><span>Điểm TB</span><b>' + (k.diem.length ? diemDep(Math.round(k.diem.reduce(function (a, b) { return a + b; }, 0) / k.diem.length * 10) / 10) : '—') + '</b><small>' + (k.diem.length ? k.diem.length + ' bài · thang 10' : 'Chưa có điểm') + '</small></div>' +
      '</div>';
    if (k.muon + k.vcp + k.vkp + k.khong) h += '<p class="kh-lt-vang">' + [k.muon ? '<span class="kh-dd is-muon">⏰ Muộn ' + k.muon + '</span>' : '', k.vcp ? '<span class="kh-dd is-vcp">📝 Vắng có phép ' + k.vcp + '</span>' : '', k.vkp + k.khong ? '<span class="kh-dd is-vkp">❌ Vắng ' + (k.vkp + k.khong) + '</span>' : ''].join('') + '</p>';
    if (d.diemDanh && !d.diemDanh.coTen) h += '<p class="kh-nho">📋 Em chưa chọn tên mình trong danh sách lớp nên trang chưa hiện được điểm danh. Vào <a href="/">Trang chủ</a> → thẻ lớp → chọn tên em.</p>';
    h += veKn(d);
    if (lt && lt.mucTieu) h += '<details class="kh-lt-mt"><summary>🎯 Mục tiêu khóa học</summary><p>' + esc(lt.mucTieu) + '</p></details>';
    // ban do cac buoi
    var M = Math.max(N, da);
    if (M) {
      var tang = d.buoiTang || [];
      h += '<p class="kh-muc">Các buổi học <small>— bấm vào một buổi để xem</small></p><div class="kh-lt-bd">';
      for (var so = 1; so <= M; so++) {
        var b = tang[so - 1], st = b ? ddNgay(b.ngay) : null, x = st != null ? DD[st] : null;
        var g = giaiDoanCua(so);
        var cls = b ? (x ? x[2] : 'is-hoc') : 'is-sap';
        if (laKt(so, b)) cls += ' is-kt';
        var ten = (laKt(so, b) ? '📝 Kiểm tra · ' : '') + 'Buổi ' + so + (b ? ' · ' + ngayNgan(b.ngay) + (x ? ' · ' + x[1] : '') : ' · sắp tới' + (keHoachBuoi(so) ? ': ' + keHoachBuoi(so) : ''));
        h += '<button type="button" class="kh-lt-b ' + cls + (so === da + 1 && N ? ' is-toi' : '') + '" data-so="' + so + '"' + (g ? ' style="--mau:' + MAU_GD[g.i % MAU_GD.length] + '"' : '') + ' title="' + esc(ten) + '" aria-label="' + esc(ten) + '">' + so + '</button>';
      }
      h += '</div><p class="kh-lt-chu-giai"><span class="is-kt">📝 Kiểm tra</span><span class="is-co">Có mặt</span><span class="is-muon">Muộn</span><span class="is-vcp">Vắng có phép</span><span class="is-vkp">Vắng</span><span class="is-hoc">Đã học</span><span class="is-sap">Sắp tới</span></p>';
      h += '<div class="kh-lt-xem" id="khLtXem" hidden></div>';
    }
    // buoi toi theo lo trinh
    if (N && da < N) {
      var toi = keHoachBuoi(da + 1);
      h += '<div class="kh-lt-toi"><span>Buổi tới · Buổi ' + (da + 1) + '</span><b>' + esc(toi || 'Cô sẽ cập nhật nội dung') + '</b></div>';
    } else if (N && da >= N) h += '<div class="kh-lt-toi is-het"><span>🎓 Hoàn thành lộ trình</span><b>Lớp đã học đủ ' + N + ' buổi. Chúc mừng em!</b></div>';
    // bang lo trinh day du
    if (M) h += '<details class="kh-lt-bang"><summary>📋 Bảng lộ trình đầy đủ (' + M + ' buổi)</summary>' + veBang(d, M) + '</details>';
    if (da) h += '<div class="kh-lt-phieu"><button type="button" class="kh-nut" id="khMoPhieu">🧾 Phiếu tổng kết của em</button><span class="kh-nho">In hoặc lưu PDF gửi bố mẹ</span></div>';
    if (!lt) h += '<p class="kh-nho">Cô chưa đặt lộ trình (tổng số buổi) cho lớp — trang đang đếm theo các buổi đã học.</p>';
    return h + '</section>';
  }
  function veBang(d, M) {
    var tang = d.buoiTang || [], h = '<div class="kh-lt-cuon"><table class="kh-lt-tb"><thead><tr><th>Buổi</th><th>Ngày</th><th>Nội dung</th><th>Điểm danh</th><th>Bài tập</th></tr></thead><tbody>';
    var gdTruoc = -1;
    for (var so = 1; so <= M; so++) {
      var g = giaiDoanCua(so);
      if (g && g.i !== gdTruoc) { gdTruoc = g.i; h += '<tr class="kh-lt-tb-gd"><td colspan="5" style="--mau:' + MAU_GD[g.i % MAU_GD.length] + '">' + esc(g.g.ten) + ' · buổi ' + g.tu + '–' + g.g.den + '</td></tr>'; }
      var b = tang[so - 1];
      if (!b) { h += '<tr class="is-sap"><td>' + so + '</td><td>—</td><td>' + esc(keHoachBuoi(so) || '') + '</td><td>—</td><td>—</td></tr>'; continue; }
      var nd = b.tomTat || b.bai.map(function (x) { return x.cap + ' · Bài ' + x.so + ': ' + x.ten; }).join('; ') || keHoachBuoi(so);
      var xong = b.bt.filter(xongChua).length;
      var st = ddNgay(b.ngay), x = st != null ? DD[st] : null;
      h += '<tr><td><a href="#b-' + esc(b.id) + '">' + so + '</a></td><td>' + esc(b.ngay.slice(8, 10).replace(/^0/, '') + '/' + b.ngay.slice(5, 7).replace(/^0/, '')) + '</td><td>' + esc(nd.length > 140 ? nd.slice(0, 138) + '…' : nd) + '</td>' +
        '<td>' + (x ? '<span class="kh-dd ' + x[2] + '">' + x[0] + ' ' + x[1] + '</span>' : '—') + '</td>' +
        '<td>' + (b.bt.length ? (xong === b.bt.length ? '✓ ' : '') + xong + '/' + b.bt.length : '—') + '</td></tr>';
    }
    return h + '</tbody></table></div>';
  }
  function ganLoTrinh() {
    var np = $('#khMoPhieu'); if (np) np.addEventListener('click', moPhieu);
    var bd = $('.kh-lt-bd'), xem = $('#khLtXem');
    if (!bd || !xem) return;
    bd.addEventListener('click', function (e) {
      var nut = e.target.closest && e.target.closest('.kh-lt-b');
      if (!nut) return;
      var so = +nut.getAttribute('data-so'), b = (S.d.buoiTang || [])[so - 1];
      $all('.kh-lt-b.is-chon').forEach(function (x) { x.classList.remove('is-chon'); });
      nut.classList.add('is-chon');
      if (b) {
        var xong = b.bt.filter(xongChua).length;
        xem.innerHTML = '<p><b>Buổi ' + so + ' · ' + esc(ngayDep(b.ngay)) + '</b> ' + chipDd(b.ngay) + '</p>' +
          '<p>' + esc(b.tomTat || b.bai.map(function (x) { return x.cap + ' · Bài ' + x.so + ': ' + x.ten; }).join('; ') || keHoachBuoi(so) || 'Cô chưa ghi nội dung.') + '</p>' +
          (b.kt ? '<p class="kh-lt-ktd">📝 Buổi kiểm tra · ' + (diemBuoi(b) == null ? 'chưa có điểm' : 'điểm <b>' + diemDep(diemBuoi(b)) + '/10</b>') + '</p>' : '') +
          (b.bt.length ? '<p class="kh-nho">Bài tập: đã làm ' + xong + '/' + b.bt.length + '</p>' : '') +
          '<a class="kh-nut" href="#b-' + esc(b.id) + '">Xem chi tiết buổi này ↓</a>';
      } else {
        xem.innerHTML = '<p><b>' + (laKt(so, null) ? '📝 ' : '') + 'Buổi ' + so + ' · sắp tới</b></p><p>' + esc(keHoachBuoi(so) || 'Cô sẽ cập nhật nội dung buổi này.') + '</p>';
      }
      xem.hidden = false;
    });
  }

  function veBuoi(b) {
    var nay = b.ngay === S.d.homNay;
    var bai = b.bai.length ? '<p class="kh-muc">Bài đã học</p><ul class="kh-bai">' + b.bai.map(function (x) {
      var trong = '<span class="kh-bai-so">Bài ' + esc(x.so) + '</span>' +
        '<span class="kh-bai-ten">' + (x.zh ? '<span class="zh" lang="zh-CN">' + esc(x.zh) + '</span>' : '') + esc(x.cap + ' · ' + x.ten) + '</span>';
      // bai chua co tren web (khong co link): chi hien chu, khong lam nut bam vao "#"
      if (!x.link) return '<li><span class="kh-bai-khong">' + trong + '</span></li>';
      return '<li><a href="' + esc(x.link) + '">' + trong + '<span class="kh-mui" aria-hidden="true">→</span></a></li>';
    }).join('') + '</ul>' : '';
    var ghi = b.ghiChu ? '<p class="kh-muc">Cô dặn</p><p class="kh-loi-dan">' + esc(b.ghiChu) + '</p>' : '';
    var kh = keHoachBuoi(b.so);
    var tong = (b.tomTat ? '<p class="kh-muc">📖 Hôm nay lớp đã học</p><p class="kh-tk-chu">' + esc(b.tomTat) + '</p>' : (kh ? '<p class="kh-muc">📖 Nội dung theo lộ trình</p><p class="kh-tk-chu">' + esc(kh) + '</p>' : '')) +
      (b.trongTam ? '<div class="kh-tk-nho"><p class="kh-muc">⭐ Trọng tâm cần nhớ</p><p class="kh-tk-chu">' + esc(b.trongTam) + '</p></div>' : '') +
      (b.nhanXet ? '<p class="kh-muc">💬 Cô nhận xét buổi học</p><p class="kh-tk-chu kh-tk-nx">' + esc(b.nhanXet) + '</p>' : '');
    var bt = b.bt.length ? '<p class="kh-muc">Bài tập về nhà</p><ul class="kh-bt">' + b.bt.map(veBt).join('') + '</ul>'
      : '<p class="kh-nho">Buổi này không có bài tập về nhà.</p>';
    return '<article class="kh-the kh-buoi" id="b-' + esc(b.id) + '">' +
      '<div class="kh-buoi-dau"><span class="kh-buoi-so">Buổi ' + b.so + (tongBuoi() ? '<small>/' + tongBuoi() + '</small>' : '') + '</span><h2>' + ngayDep(b.ngay) + '</h2>' +
        (nay ? '<span class="kh-nhan is-nay">Hôm nay</span>' : '') + (b.kt ? '<span class="kh-nhan is-kt">📝 Kiểm tra' + (diemBuoi(b) != null ? ' · ' + diemDep(diemBuoi(b)) + '/10' : '') + '</span>' : '') + chipDd(b.ngay) + '</div>' +
      '<div class="kh-buoi-than">' + ((b.kn || []).length ? '<p class="kh-kn-chip">' + KN.filter(function (k) { return b.kn.indexOf(k[0]) >= 0; }).map(function (k) { return '<span>' + k[1] + ' ' + k[2] + '</span>'; }).join('') + '</p>' : '') + tong + bai + ghi + bt + '</div></article>';
  }

  function veBt(bt) {
    var h = '<li class="kh-bt-muc' + (xongChua(bt) ? ' is-xong' : '') + '" data-bt="' + esc(bt.id) + '">' +
      '<div class="kh-bt-dau"><span class="kh-bt-ic" aria-hidden="true">' + (IC[bt.loai] || '📌') + '</span>' +
      '<div class="kh-bt-chu"><p class="kh-bt-ten">' + esc(bt.loai === 'anh' ? bt.tieuDe : bt.ten) + '</p>' + hanHtml(bt) + chip(bt) + '</div></div>';
    if (bt.ghiChu) h += '<p class="kh-bt-ghi">📝 ' + esc(bt.ghiChu) + '</p>';
    if (bt.loai === 'bai-web' || bt.loai === 'sbt-web') {
      if (bt.loai === 'sbt-web' && bt.t) h += '<p class="kh-bt-ghi">Kết quả: <b>' + bt.c + '/' + bt.t + '</b> câu đúng → <b>' + diemDep(bt.diem) + '/10</b></p>';
      h += '<div class="kh-bt-hanh"><a class="kh-nut ' + (xongChua(bt) ? '' : 'is-chinh') + '" href="' + esc(bt.link) + '">' +
        (xongChua(bt) ? 'Xem lại bài' : (bt.loai === 'sbt-web' ? 'Làm sách bài tập online →' : 'Học trên web →')) + '</a></div>';
      return h + '</li>';
    }
    if (bt.loai === 'de-on') {
      var daCham = bt.tt === 'cham';
      h += '<p class="kh-bt-ghi">' + (daCham ? 'Đúng ' + bt.dung + '/' + bt.tong + ' câu' + (bt.lan > 1 ? ' · đã làm ' + bt.lan + ' lần, cao nhất ' + diemDep(bt.cao) : '') + (bt.nhap ? ' · đang luyện dở ' + bt.nhap.so + '/' + bt.nhap.tong + ' câu' : '') + (bt.nx ? '<br><b>Cô nhận xét:</b> ' + esc(bt.nx) : '')
        : (bt.tt === 'lam-lai' && bt.nx ? '<b>Cô nhắn:</b> ' + esc(bt.nx) + '<br>' : '') + bt.soCau + ' câu · khoảng ' + bt.phut + ' phút · nộp xong có điểm ngay') + '</p>' +
        '<div class="kh-bt-hanh"><a class="kh-nut ' + (daCham ? '' : 'is-chinh') + '" href="#de-' + esc(bt.id) + '">' + (daCham ? (bt.nhap ? 'Xem lại bài & đáp án, luyện tiếp' : 'Xem lại bài & đáp án') : bt.nhap ? 'Làm tiếp →' : 'Làm bài →') + '</a></div>';
      return h + '</li>';
    }
    if (bt.loai === 'chep-chu') {
      h += '<div class="kh-tu">' + (bt.tu || []).map(function (t) {
        return '<span><b lang="zh-CN">' + esc(t.zh) + '</b>' + (t.py ? '<i>' + esc(t.py) + '</i>' : '') + (t.vn ? '<small>' + esc(t.vn) + '</small>' : '') + '</span>';
      }).join('') + '</div><p class="kh-bt-ghi">Mỗi chữ chép <b>' + bt.dong + ' dòng</b> vào vở, rồi chụp ảnh gửi cô.</p>';
    }
    if (bt.loai === 'sbt-giay') h += '<p class="kh-bt-ghi">Làm bài trong <b>sách bài tập giấy</b> (' + esc(bt.khoang) + '), chụp ảnh trang sách gửi cô, rồi điền phiếu đáp án bên dưới.</p>';
    h += veKetQua(bt) + veAnh(bt);
    if (bt.loai === 'sbt-giay' && bt.tt !== 'cham') h += vePhieu(bt);
    return h + '</li>';
  }

  // Điểm + nhận xét của cô
  function veKetQua(bt) {
    if (bt.tt === 'cham') {
      return '<div class="kh-diem"><span class="kh-diem-so">' + diemDep(bt.diem) + '<small>/10</small></span>' +
        '<p>' + (bt.nx ? '<b>Cô nhận xét:</b> ' + esc(bt.nx) : 'Cô đã chấm bài của em.') + '</p></div>' +
        (bt.ketQua ? veBangKq(bt) : '') +
        (bt.anhXoa ? '<p class="kh-nho">Ảnh bài làm đã được xóa sau ' + (S.d.giuAnh || 60) + ' ngày (điểm và nhận xét vẫn giữ).</p>' : '');
    }
    if (bt.tt === 'lam-lai') {
      return '<div class="kh-lai"><b>Cô nhắn:</b> ' + esc(bt.nx || 'Em làm lại bài này nhé.') + '</div>' +
        (bt.ketQua ? veBangKq(bt) : '') +
        '<p class="kh-nho">Em làm lại rồi gửi ảnh mới' + (bt.loai === 'sbt-giay' ? ' và nộp lại phiếu' : '') + ' nhé (có thể xóa ảnh cũ).</p>';
    }
    return '';
  }
  // Phiếu đã nộp: câu đúng / sai (+ đáp án đúng khi cô đã chấm xong)
  function giaTri(r, v) {
    if (!v) return '—';
    if (r && r.loai === 'ds' && r.keys) return v === r.keys[0] ? '✓' : v === r.keys[1] ? '✗' : v;
    return v;
  }
  function veBangKq(bt) {
    var theoK = {};
    (bt.phieu || []).forEach(function (r) { theoK[r.k] = r; });
    var sai = bt.ketQua.ct.filter(function (x) { return !x.ok; });
    return '<details class="kh-kq"' + (sai.length ? ' open' : '') + '><summary>Phiếu của em: đúng <b>' + bt.ketQua.dung + '/' + bt.ketQua.tong + '</b> câu' +
      (sai.length ? ' · sai ' + sai.length + ' câu' : '') + '</summary><div class="kh-kq-ds">' +
      bt.ketQua.ct.map(function (x) {
        var r = theoK[x.k] || {};
        return '<span class="kh-kq-o ' + (x.ok ? 'is-dung' : 'is-sai') + '"><b>' + esc(r.so || '?') + '</b>' +
          '<span lang="zh-CN">' + esc(giaTri(r, x.chon)) + '</span>' +
          (!x.ok && x.dap ? '<small>→ <span lang="zh-CN">' + esc(giaTri(r, x.dap)) + '</span></small>' : '') + '</span>';
      }).join('') + '</div></details>';
  }

  // Ảnh đã nộp + nút chụp / chọn ảnh
  function veAnh(bt) {
    var dong = bt.tt === 'cham';
    var ds = bt.anh || [];
    var max = S.d.maxAnh || 6;
    var h = '';
    if (ds.length) {
      h += '<div class="kh-anh">' + ds.map(function (id, i) {
        return '<div class="kh-anh-o"><button type="button" class="kh-anh-xem" data-xem="' + esc(id) + '" aria-label="Xem ảnh ' + (i + 1) + '">' +
          '<img data-anh="' + esc(id) + '" alt=""></button>' +
          (dong ? '' : '<button type="button" class="kh-anh-xoa" data-xoa="' + esc(id) + '" aria-label="Xóa ảnh ' + (i + 1) + '">✕</button>') + '</div>';
      }).join('') + '</div>';
    }
    if (S.gui[bt.id]) h += '<p class="kh-gui">' + esc(S.gui[bt.id]) + '</p>';
    if (S.loi[bt.id]) h += '<p class="kh-loi" role="alert">' + esc(S.loi[bt.id]) + '</p>';
    var cho = S.cho[bt.id];
    if (!dong && cho && cho.length && !S.gui[bt.id]) {
      h += '<div class="kh-cho-gui"><p class="kh-loi">Còn ' + cho.length + ' ảnh chưa gửi được</p>' +
        '<button type="button" class="kh-nut" data-gui-lai="' + esc(bt.id) + '">🔁 Gửi lại</button></div>';
    }
    if (!dong) {
      var het = ds.length >= max;
      h += '<div class="kh-bt-hanh">' +
        '<label class="kh-nut is-chinh kh-file' + (het || S.gui[bt.id] ? ' is-tat' : '') + '">📷 Chụp ảnh' +
          '<input type="file" accept="image/*" capture="environment" data-chon="' + esc(bt.id) + '"' + (het || S.gui[bt.id] ? ' disabled' : '') + '></label>' +
        '<label class="kh-nut kh-file' + (het || S.gui[bt.id] ? ' is-tat' : '') + '">🖼 Chọn ảnh có sẵn' +
          '<input type="file" accept="image/*" multiple data-chon="' + esc(bt.id) + '"' + (het || S.gui[bt.id] ? ' disabled' : '') + '></label>' +
        '</div><p class="kh-nho">' + ds.length + '/' + max + ' ảnh' + (het ? ' — đủ rồi, muốn đổi thì xóa bớt ảnh cũ.' : ' · chụp thẳng, đủ sáng, rõ chữ nhé.') + '</p>';
    }
    return h;
  }

  /* ───────── phiếu đáp án (sbt-giay) ───────── */
  function phieuNhap(bt) {
    if (!S.phieu[bt.id]) S.phieu[bt.id] = docLS('hyv_kh_phieu_' + bt.id) || {};
    return S.phieu[bt.id];
  }
  function vePhieu(bt) {
    var tl = phieuNhap(bt);
    var nhom = '';
    var hang = (bt.phieu || []).map(function (r) {
      var dau = '';
      if (r.nhom !== nhom) { nhom = r.nhom; dau = '<p class="kh-ph-nhom">' + esc(r.nhom) + '</p>'; }
      var v = tl[r.k] || '';
      var o;
      if (r.loai === 'ds') {
        o = '<button type="button" class="kh-ph-nut is-ds' + (v === r.keys[0] ? ' is-chon' : '') + '" data-k="' + esc(r.k) + '" data-v="' + esc(r.keys[0]) + '" aria-pressed="' + (v === r.keys[0]) + '" aria-label="Câu ' + esc(r.so) + ': đúng">✓</button>' +
          '<button type="button" class="kh-ph-nut is-ds' + (v === r.keys[1] ? ' is-chon' : '') + '" data-k="' + esc(r.k) + '" data-v="' + esc(r.keys[1]) + '" aria-pressed="' + (v === r.keys[1]) + '" aria-label="Câu ' + esc(r.so) + ': sai">✗</button>';
      } else if (r.loai === 'chon') {
        o = r.keys.map(function (k) {
          return '<button type="button" class="kh-ph-nut' + (v === k ? ' is-chon' : '') + '" data-k="' + esc(r.k) + '" data-v="' + esc(k) + '" aria-pressed="' + (v === k) + '">' + esc(k) + '</button>';
        }).join('');
      } else if (r.loai === 'go') {
        o = (r.goi ? '<span class="kh-ph-goi" lang="zh-CN">' + esc(r.goi) + '</span>' : '') +
          '<input type="text" class="kh-ph-go" lang="zh-CN" data-k="' + esc(r.k) + '" value="' + esc(v) + '" maxlength="' + ((r.ma || 4) * 2) + '" autocomplete="off" spellcheck="false" placeholder="Gõ đáp án…" aria-label="Câu ' + esc(r.so) + '">';
      } else {
        o = '<span class="kh-ph-tudo">Viết trong sách — cô xem qua ảnh</span>';
      }
      return dau + '<div class="kh-ph-hang"><span class="kh-ph-so">' + esc(r.so) + '</span><div class="kh-ph-o">' + o + '</div></div>';
    }).join('');
    var coAnh = (bt.anh || []).length > 0;
    return '<details class="kh-phieu" open><summary>📋 Phiếu đáp án — chép đáp án từ sách của em</summary>' +
      '<p class="kh-nho">Mỗi dòng là một câu trong sách (đúng số câu). Câu đúng/sai bấm ✓ hoặc ✗, câu chọn bấm chữ cái, câu viết chữ thì gõ vào ô.</p>' +
      hang +
      '<div class="kh-bt-hanh"><button type="button" class="kh-nut is-xanh" data-nop="' + esc(bt.id) + '"' + (coAnh ? '' : ' disabled') + '>✅ Nộp phiếu cho máy chấm</button></div>' +
      (coAnh ? '<p class="kh-nho">Nộp rồi thì không sửa được nữa — em kiểm tra kỹ nhé.</p>' : '<p class="kh-nho">Em gửi ảnh trang sách trước rồi mới nộp phiếu được.</p>') +
      '</details>';
  }
  function luuPhieu(btId) { ghiLS('hyv_kh_phieu_' + btId, S.phieu[btId] || {}); }
  function timBt(btId) {
    var kq = null;
    (S.d.buoi || []).forEach(function (b) { b.bt.forEach(function (x) { if (x.id === btId) kq = x; }); });
    return kq;
  }
  function nopPhieu(btId) {
    var bt = timBt(btId);
    if (!bt) return;
    var tl = phieuNhap(bt);
    var thieu = (bt.phieu || []).filter(function (r) { return (r.loai === 'ds' || r.loai === 'chon' || r.loai === 'go') && !String(tl[r.k] || '').trim(); });
    if (thieu.length && !window.confirm('Còn ' + thieu.length + ' câu chưa điền (câu ' + thieu.map(function (r) { return r.so; }).join(', ') + '). Vẫn nộp phiếu?')) return;
    if (!thieu.length && !window.confirm('Nộp phiếu cho máy chấm? Nộp rồi thì không sửa được nữa.')) return;
    S.gui[btId] = 'Đang chấm phiếu…'; S.loi[btId] = '';
    ve();
    goi('POST', '/api/khoa-hoc/bt/' + btId + '/phieu', { tl: tl }).then(function () {
      ghiLS('hyv_kh_phieu_' + btId, null); delete S.phieu[btId];
    }).catch(function (e) { S.loi[btId] = e.message; }).then(function () { delete S.gui[btId]; tai(btId); });
  }

  /* ───────── ảnh: thu nhỏ + gửi ───────── */
  // canvas → JPEG: cạnh dài 1400px, chất lượng 0.75; còn > 250 KB thì giảm dần
  function thuNho(file) {
    return new Promise(function (ok, hong) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var lan = [[1400, 0.75], [1400, 0.62], [1150, 0.6], [950, 0.55]], i = 0;
        (function thu() {
          var w = img.naturalWidth, h = img.naturalHeight;
          var s = Math.min(1, lan[i][0] / Math.max(w, h));
          var c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
          var g = c.getContext('2d');
          g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
          g.drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (b) {
            if (!b) { URL.revokeObjectURL(url); hong(new Error('Không xử lý được ảnh này, em thử ảnh khác nhé.')); return; }
            if (b.size <= 250 * 1024 || i === lan.length - 1) { URL.revokeObjectURL(url); ok(b); return; }
            i++; thu();
          }, 'image/jpeg', lan[i][1]);
        })();
      };
      img.onerror = function () { URL.revokeObjectURL(url); hong(new Error('Không mở được ảnh này, em chụp lại nhé.')); };
      img.src = url;
    });
  }
  function guiAnh(btId, files) {
    var bt = timBt(btId);
    if (!bt) return;
    var con = (S.d.maxAnh || 6) - (bt.anh || []).length;
    var ds = Array.prototype.slice.call(files || []).filter(function (f) { return /^image\//.test(f.type) || !f.type; }).slice(0, Math.max(0, con));
    if (!ds.length) return;
    S.loi[btId] = '';
    delete S.cho[btId];
    // 1 anh loi khong lam bo cac anh sau: gui tiep; anh loi do mang / may chu ban thi giu lai de "Gửi lại"
    var i = 0, conLai = [], loiCuoi = '';
    function tiep() {
      if (i >= ds.length) {
        delete S.gui[btId];
        if (conLai.length) S.cho[btId] = conLai;
        if (loiCuoi) S.loi[btId] = loiCuoi;
        tai(btId);
        return;
      }
      S.gui[btId] = 'Đang gửi ảnh ' + (i + 1) + '/' + ds.length + '…';
      ve();
      var f = ds[i];
      thuNho(f).catch(function (e) { e.anhHong = true; throw e; })
        .then(function (b) { return b.arrayBuffer(); })
        .then(function (buf) { return goi('POST', '/api/khoa-hoc/bt/' + btId + '/anh', null, buf); })
        .then(function () { i++; tiep(); })
        .catch(function (e) {
          loiCuoi = (e && e.message) || 'Có lỗi, em thử lại sau nhé.';
          if (!e.anhHong && (e.mang || !e.status || e.status >= 500)) conLai.push(f);
          i++;
          // mat mang: anh sau chac chan cung loi -> giu lai het, khong thu tung anh nua
          if (e.mang) { conLai = conLai.concat(ds.slice(i)); i = ds.length; }
          tiep();
        });
    }
    tiep();
  }
  function guiLai(btId) {
    var ds = S.cho[btId];
    if (!ds || !ds.length) return;
    delete S.cho[btId];
    guiAnh(btId, ds);
  }
  function xoaAnh(btId, anhId) {
    if (!window.confirm('Xóa ảnh này?')) return;
    S.loi[btId] = '';
    goi('DELETE', '/api/khoa-hoc/bt/' + btId + '/anh/' + anhId).catch(function (e) { S.loi[btId] = e.message; }).then(function () { tai(btId); });
  }
  // Ảnh cần đăng nhập mới xem được → tải bằng fetch rồi gắn blob
  function layAnh(id) {
    if (S.anhUrl[id]) return Promise.resolve(S.anhUrl[id]);
    var a = auth();
    return fetch('/api/khoa-hoc/anh/' + encodeURIComponent(id), { headers: a ? { Authorization: 'Bearer ' + a.token } : {} })
      .then(function (r) { if (!r.ok) throw new Error('x'); return r.blob(); })
      .then(function (b) { S.anhUrl[id] = URL.createObjectURL(b); return S.anhUrl[id]; });
  }
  function napAnh() {
    $all('img[data-anh]', NOI).forEach(function (img) {
      layAnh(img.getAttribute('data-anh')).then(function (u) { img.src = u; }).catch(function () { img.alt = 'Lỗi ảnh'; });
    });
  }
  var XEM = $('#khXem'), XEM_ANH = $('#khXemAnh');
  function moXem(id) {
    layAnh(id).then(function (u) { XEM_ANH.src = u; XEM.hidden = false; $('#khXemDong').focus(); }).catch(function () {});
  }
  $('#khXemDong').addEventListener('click', function () { XEM.hidden = true; });
  XEM.addEventListener('click', function (e) { if (e.target === XEM) XEM.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') XEM.hidden = true; });

  /* ───────── sự kiện ───────── */
  function gan() {
    $all('input[data-chon]', NOI).forEach(function (inp) {
      inp.addEventListener('change', function () { guiAnh(inp.getAttribute('data-chon'), inp.files); });
    });
    $all('[data-xoa]', NOI).forEach(function (b) {
      b.addEventListener('click', function () { xoaAnh(b.closest('[data-bt]').getAttribute('data-bt'), b.getAttribute('data-xoa')); });
    });
    $all('[data-xem]', NOI).forEach(function (b) { b.addEventListener('click', function () { moXem(b.getAttribute('data-xem')); }); });
    $all('.kh-ph-nut', NOI).forEach(function (b) {
      b.addEventListener('click', function () {
        var btId = b.closest('[data-bt]').getAttribute('data-bt'), k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
        var tl = S.phieu[btId] || (S.phieu[btId] = {});
        tl[k] = tl[k] === v ? '' : v;
        luuPhieu(btId);
        $all('.kh-ph-nut[data-k="' + k.replace(/"/g, '') + '"]', b.closest('.kh-ph-o')).forEach(function (x) {
          var on = x.getAttribute('data-v') === tl[k];
          x.classList.toggle('is-chon', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    });
    $all('.kh-ph-go', NOI).forEach(function (inp) {
      inp.addEventListener('input', function () {
        var btId = inp.closest('[data-bt]').getAttribute('data-bt');
        (S.phieu[btId] || (S.phieu[btId] = {}))[inp.getAttribute('data-k')] = inp.value;
        luuPhieu(btId);
      });
    });
    $all('[data-nop]', NOI).forEach(function (b) { b.addEventListener('click', function () { nopPhieu(b.getAttribute('data-nop')); }); });
    $all('[data-gui-lai]', NOI).forEach(function (b) { b.addEventListener('click', function () { guiLai(b.getAttribute('data-gui-lai')); }); });
  }

  /* ───────── đề ôn: #de-<mã bài tập> ───────── */
  var DE = $('#khDe');
  function theoHash() {
    var m = /^#de-([a-f0-9]{8,24})$/.exec(location.hash);
    if (m && auth() && window.HyvDeOn) {
      document.body.classList.add('is-de'); DE.hidden = false; window.scrollTo(0, 0);
      window.HyvDeOn.mo({ bt: m[1], goi: goi, esc: esc, khung: DE, uid: (auth().user || {}).id, dong: function () { location.hash = ''; } });
    } else if (!DE.hidden) {
      document.body.classList.remove('is-de'); DE.hidden = true; DE.innerHTML = ''; window.scrollTo(0, 0);
      window.HyvDeOn.dong().then(function () { tai(); }); // đợi lưu xong bài dở rồi mới tải, để số câu đúng
    }
  }
  window.addEventListener('hashchange', theoHash);
  theoHash();

  tai();
  // quay lại trang (vd làm xong bài trên web) → cập nhật trạng thái
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S.d && !Object.keys(S.gui).length) tai(); });
})();
