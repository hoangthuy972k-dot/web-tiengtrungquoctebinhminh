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
      NOI.innerHTML = '<section class="kh-the kh-giua"><p class="kh-to">Cô chưa ghi buổi học nào</p>' +
        '<p>Sau mỗi buổi học, cô sẽ ghi bài đã học và bài tập về nhà ở đây. Em quay lại sau nhé!</p></section>';
      return;
    }
    var con = 0;
    d.buoi.forEach(function (b) { b.bt.forEach(function (bt) { if (!xongChua(bt)) con++; }); });
    var html = '<section class="kh-the kh-tom"><b>📌 Bài tập về nhà</b>' +
      (con ? '<span class="kh-dem is-con">Còn ' + con + ' bài chưa xong</span>' : '<span class="kh-dem is-het">Em đã làm hết 🎉</span>') + '</section>';
    html += '<div id="khDiem">' + (diemEm || '') + '</div>';
    html += d.buoi.map(veBuoi).join('');
    NOI.innerHTML = html;
    gan();
    napAnh();
    napDiem();
  }

  /* ───────── 📊 Điểm của em (sổ điểm lớp: xây dựng, miệng, cuối kì, tổng kết) — 2026-12-11 ───────── */
  var diemEm = '', diemTai = false;
  function soVn(x) { return String(Math.round(Number(x) * 100) / 100).replace('.', ','); }
  function napDiem() {
    if (diemTai) return;
    diemTai = true;
    var a = null; try { a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); } catch (e) {}
    if (!a || !a.token) return;
    fetch('/api/class/me', { headers: { Authorization: 'Bearer ' + a.token } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var me = j && j.board && (j.board.rows || []).filter(function (r) { return r.me; })[0], d = me && me.diem;
      if (!d || d.rieng) return;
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
    var bt = b.bt.length ? '<p class="kh-muc">Bài tập về nhà</p><ul class="kh-bt">' + b.bt.map(veBt).join('') + '</ul>'
      : '<p class="kh-nho">Buổi này không có bài tập về nhà.</p>';
    return '<article class="kh-the kh-buoi" id="b-' + esc(b.id) + '">' +
      '<div class="kh-buoi-dau"><h2>' + ngayDep(b.ngay) + '</h2>' + (nay ? '<span class="kh-nhan is-nay">Hôm nay</span>' : '') + '</div>' +
      '<div class="kh-buoi-than">' + bai + ghi + bt + '</div></article>';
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
