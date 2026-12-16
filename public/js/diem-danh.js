/* ============================================================
   Điểm danh QR — màn thầy cô (/diem-danh). Máy chủ: diem-danh.js
   Chọn lớp → ▶ Mở điểm danh → chiếu mã QR (đổi mỗi 15 giây, lấy mã mới từ máy chủ) → học sinh quét ở /dd
   → danh sách có mặt / muộn cập nhật vài giây một lần → ⏹ Đóng → (tuỳ cô) đánh dấu em chưa quét là vắng KP.
   Tab Lịch sử: bảng em × ngày + xuất Excel (CSV UTF-8 có BOM). Tab Bảng xếp hạng: danh hiệu chuyên cần,
   vòng quay may mắn (chỉ các em có mặt hôm nay), nút Ăn mừng (pháo hoa — phao-giay.js).
   Mật khẩu quản trị dùng chung sessionStorage hyv_admin_pw với /lop, /thi-lop.
   ============================================================ */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var PW = 'hyv_admin_pw', LOP_KEY = 'hyv_dd_lop';
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var CHU = { co: 'Có', muon: 'Muộn', vcp: 'Vắng P', vkp: 'Vắng KP', '': 'Chưa quét' };
  var KY = { co: '✓', muon: 'M', vcp: 'P', vkp: 'K', '': '·' };
  var LOP_CSS = { co: 'co', muon: 'muon', vcp: 'vcp', vkp: 'vkp', '': 'chua' };
  var MAU = ['#e63946', '#f3722c', '#e9a400', '#43aa8b', '#1f9e9a', '#277da1', '#4361ee', '#7b2cbf', '#c9184a', '#e85d9e', '#3a86ff', '#6a994e'];

  var T = { lop: null, tab: 'hom', hom: null, ma: '', nhanLuc: 0, conMs: 0, doiMs: 15000, hen: 0, demHen: 0, biet: {}, lsPham: 'thang', xhPham: 'thang', ls: null, xh: null };

  function matKhau() { try { return sessionStorage.getItem(PW) || ''; } catch (e) { return ''; } }
  function api(method, path, body) {
    var h = { 'X-Admin-Password': matKhau() };
    if (body) h['Content-Type'] = 'application/json';
    return fetch(path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401 || (r.status === 503 && /ADMIN_PASSWORD/.test(j.error || ''))) {
          try { sessionStorage.removeItem(PW); } catch (e) { /* bo qua */ }
          dungHen();
          hien('dn');
          baoLoi('#ddDnLoi', j.error || 'Sai mật khẩu.');
          throw new Error(j.error || 'Sai mật khẩu.');
        }
        if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ (' + r.status + ').');
        return j;
      });
    }, function () { throw new Error('Mất kết nối mạng — kiểm tra wifi rồi thử lại.'); });
  }
  function baoLoi(sel, msg) { var el = $(sel); if (!el) return; el.textContent = msg || ''; el.hidden = !msg; }
  function hien(man) {
    $('#ddDangNhap').hidden = man !== 'dn';
    $('#ddChonLop').hidden = man !== 'chon';
    $('#ddLop').hidden = man !== 'lop';
    $('#ddDoiLop').hidden = man !== 'lop';
    if (man !== 'lop') $('#ddTieuDe').textContent = 'Điểm danh QR';
  }
  // So thu tu trong so diem danh cua co (STT cua danh sach lop): "4. " — ten ngoai so khong co so
  function soTen(h) { return h && h.stt ? h.stt + '. ' : ''; }
  function sttHtml(h) { return h && h.stt ? '<span class="dd-stt">' + h.stt + '.</span> ' : ''; }
  function gio(ms) { var d = new Date(ms); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function pad(x) { return (x < 10 ? '0' : '') + x; }
  function ngayNgan(k) { var d = new Date(k + 'T00:00:00Z'); return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }
  function hop(tieuDe, chu, nutOk, onOk, kieuNut) {
    var root = $('#ddHop');
    root.innerHTML = '<div class="dd-hop-nen"><div class="dd-hop" role="dialog" aria-modal="true" aria-labelledby="ddHopTen"><h3 id="ddHopTen">' + esc(tieuDe) + '</h3><p>' + esc(chu) + '</p>' +
      '<div class="dd-hop-nut"><button type="button" class="dd-nut" id="ddHopHuy">Huỷ</button><button type="button" class="dd-nut ' + (kieuNut || 'dd-nut-chinh') + '" id="ddHopOk">' + esc(nutOk) + '</button></div></div></div>';
    var dong = function () { root.innerHTML = ''; document.removeEventListener('keydown', phim); };
    var phim = function (e) { if (e.key === 'Escape') dong(); };
    document.addEventListener('keydown', phim);
    $('#ddHopHuy').addEventListener('click', dong);
    $('.dd-hop-nen').addEventListener('click', function (e) { if (e.target === this) dong(); });
    $('#ddHopOk').addEventListener('click', function () { dong(); onOk(); });
    $('#ddHopOk').focus();
  }
  function thongBao(chu) { hop('Có lỗi', chu, 'Đã hiểu', function () {}); }

  /* ---------------- dang nhap + chon lop ---------------- */
  function khoiDong() {
    $('#ddDnForm').addEventListener('submit', function (e) {
      e.preventDefault();
      try { sessionStorage.setItem(PW, $('#ddMk').value); } catch (err) { /* bo qua */ }
      baoLoi('#ddDnLoi', '');
      taiLop();
    });
    $('#ddDoiLop').addEventListener('click', function () { dungHen(); T.lop = null; try { localStorage.removeItem(LOP_KEY); } catch (e) { /* bo qua */ } taiLop(); });
    $all('.dd-tabs [data-tab]').forEach(function (b) { b.addEventListener('click', function () { doiTab(b.getAttribute('data-tab')); }); });
    $('#ddMo').addEventListener('click', moDiemDanh);
    $('#ddDong').addEventListener('click', dongDiemDanh);
    $('#ddPhongTo').addEventListener('click', phongTo);
    $('#ddMuonPhut').addEventListener('change', doiMuon);
    $('#ddAnTen').addEventListener('change', function () { $('#ddTabHom').classList.toggle('dd-an-ten', this.checked); });
    $('#ddDanhVang').addEventListener('click', danhVang);
    $('#ddChua').addEventListener('click', function (e) { var b = e.target.closest('[data-hs]'); if (b) diemDanhHo(b.getAttribute('data-hs')); });
    $('#ddDaQuet').addEventListener('click', function (e) { var b = e.target.closest('[data-bo]'); if (b) boDiemDanh(b.getAttribute('data-bo')); });
    $all('#ddLsLoc [data-pham]').forEach(function (b) { b.addEventListener('click', function () { T.lsPham = b.getAttribute('data-pham'); taiLs(); }); });
    $all('#ddXhLoc [data-pham]').forEach(function (b) { b.addEventListener('click', function () { T.xhPham = b.getAttribute('data-pham'); taiXh(); }); });
    $('#ddXuat').addEventListener('click', xuatExcel);
    $('#ddQuayMo').addEventListener('click', moVongQuay);
    $('#ddPhaoHoa').addEventListener('click', function () { if (window.PhaoGiay) { window.PhaoGiay.hoa({ lan: 10 }); window.PhaoGiay.giay({ so: 120 }); } });
    document.addEventListener('fullscreenchange', function () { $('#ddPhongTo').textContent = document.fullscreenElement ? '✕ Thoát chiếu' : '⛶ Phóng to chiếu bảng'; });
    if (!matKhau()) { hien('dn'); $('#ddMk').focus(); return; }
    taiLop();
  }
  function taiLop() {
    api('GET', '/api/diem-danh/lop').then(function (d) {
      var ds = d.classes || [];
      var muon = new URLSearchParams(location.search).get('lop') || (function () { try { return localStorage.getItem(LOP_KEY) || ''; } catch (e) { return ''; } })();
      var c = ds.filter(function (x) { return x.id === muon; })[0];
      if (c && !T.daTuChon) { T.daTuChon = true; chonLop(c); return; }
      hien('chon');
      $('#ddDsLop').innerHTML = ds.map(function (x) {
        var tt = x.homNay ? (x.homNay.mo ? '<span class="dd-chip mo">● Đang mở · ' + x.homNay.so + ' em đã quét</span>' : '<span class="dd-chip">Hôm nay đã điểm danh · ' + x.homNay.so + ' em</span>') : '';
        return '<button type="button" class="dd-lop" data-lop="' + esc(x.id) + '"><b>' + esc(x.name) + '</b><span>' + x.size + ' học sinh · ' + x.coTk + ' em đã gắn tài khoản</span>' + tt + '</button>';
      }).join('') || '<p class="dd-goi-y">Chưa có lớp nào. Tạo lớp và dán danh sách học sinh ở trang <a href="/bao-cao#classes">Báo cáo → Lớp &amp; bài giao</a>.</p>';
      $all('#ddDsLop [data-lop]').forEach(function (b) {
        b.addEventListener('click', function () { chonLop(ds.filter(function (x) { return x.id === b.getAttribute('data-lop'); })[0]); });
      });
    }).catch(function (e) { if (!$('#ddDangNhap').hidden) return; $('#ddDsLop').innerHTML = '<p class="dd-loi">' + esc(e.message) + '</p>'; hien('chon'); });
  }
  function chonLop(c) {
    T.lop = c; T.hom = null; T.ma = ''; T.biet = {}; T.ls = null; T.xh = null;
    try { localStorage.setItem(LOP_KEY, c.id); } catch (e) { /* bo qua */ }
    $('#ddTieuDe').textContent = 'Điểm danh · ' + c.name;
    $('#ddQrLop').textContent = c.name;
    hien('lop');
    doiTab('hom');
  }
  function doiTab(tab) {
    T.tab = tab;
    $all('.dd-tabs [data-tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === tab)); });
    $('#ddTabHom').hidden = tab !== 'hom';
    $('#ddTabLs').hidden = tab !== 'ls';
    $('#ddTabXh').hidden = tab !== 'xh';
    if (tab === 'hom') taiHom(); else dungHen();
    if (tab === 'ls') taiLs();
    if (tab === 'xh') taiXh();
  }

  /* ---------------- hom nay: QR + danh sach ---------------- */
  function dungHen() { clearTimeout(T.hen); T.hen = 0; clearInterval(T.demHen); T.demHen = 0; }
  function taiHom() {
    if (!T.lop) return;
    clearTimeout(T.hen);
    var lopId = T.lop.id;
    api('GET', '/api/diem-danh/hom-nay?classId=' + encodeURIComponent(lopId)).then(function (d) {
      if (!T.lop || T.lop.id !== lopId || T.tab !== 'hom') return;
      T.hom = d;
      veHom();
      var mo = d.phien && d.phien.mo;
      if (mo) {
        // lay ma moi ngay khi ma dang chieu het han, con khong thi 2,5 giay cap nhat danh sach 1 lan
        T.hen = setTimeout(taiHom, Math.max(400, Math.min(2500, d.ma.conMs + 150)));
      } else {
        T.hen = setTimeout(taiHom, 10000);
      }
    }).catch(function (e) {
      if (!$('#ddDangNhap').hidden) return;
      $('#ddQrTt').textContent = e.message;
      T.hen = setTimeout(taiHom, 4000);
    });
  }
  function veHom() {
    var d = T.hom, p = d.phien, mo = !!(p && p.mo);
    $('#ddMo').hidden = mo;
    $('#ddDong').hidden = !mo;
    $('#ddMo').textContent = p && !p.mo ? '▶ Mở lại điểm danh' : '▶ Mở điểm danh';
    if (p && document.activeElement !== $('#ddMuonPhut')) $('#ddMuonPhut').value = p.muonPhut;
    var tt = $('#ddQrTt');
    tt.classList.toggle('mo', mo);
    tt.textContent = mo ? '● Đang mở từ ' + gio(p.moMs) + ' · quét sau ' + gio(p.moMs + p.muonPhut * 60000) + ' tính muộn'
      : p ? 'Đã đóng điểm danh lúc ' + gio(p.dongMs || d.now) : 'Chưa mở điểm danh hôm nay';
    // QR
    var qr = $('#ddQr');
    if (mo && d.ma) {
      var link = location.origin + '/dd?t=' + d.ma.t;
      if (d.ma.t !== T.ma) {
        T.ma = d.ma.t;
        qr.className = 'dd-qr doi';
        qr.innerHTML = veQr(link);
        qr.setAttribute('role', 'img');
        qr.setAttribute('aria-label', 'Mã QR điểm danh');
      }
      T.nhanLuc = Date.now(); T.conMs = d.ma.conMs; T.doiMs = d.ma.doiMs;
      $('#ddDem').hidden = false;
      $('#ddUrl').hidden = false;
      $('#ddUrl').innerHTML = '📷 Mở camera điện thoại quét mã → <b>đăng nhập tài khoản của em</b> → bấm <b>Xác nhận có mặt</b>';
      if (!T.demHen) T.demHen = setInterval(demNguoc, 250);
      demNguoc();
    } else {
      T.ma = '';
      qr.className = 'dd-qr tat';
      qr.removeAttribute('role'); qr.removeAttribute('aria-label');
      qr.textContent = p ? 'Điểm danh đã đóng. Bấm “▶ Mở lại điểm danh” nếu còn bạn chưa quét.' : 'Bấm “▶ Mở điểm danh” để hiện mã QR';
      $('#ddDem').hidden = true;
      $('#ddUrl').hidden = true;
      clearInterval(T.demHen); T.demHen = 0;
    }
    // danh sach
    var da = d.ds.filter(function (h) { return h.quet; }).sort(function (a, b) { return a.quet.ms - b.quet.ms; });
    var chua = d.ds.filter(function (h) { return !h.quet; });
    var soMuon = da.filter(function (h) { return h.quet.st === 'muon'; }).length;
    $('#ddSoCo').textContent = da.length - soMuon;
    $('#ddSoMuon').textContent = soMuon;
    $('#ddSoChua').textContent = chua.length;
    $('#ddDaDem').textContent = da.length + '/' + d.ds.length + ' em';
    $('#ddChuaDem').textContent = chua.length ? chua.length + ' em' : '';
    $('#ddDaTrong').hidden = da.length > 0;
    $('#ddDaQuet').innerHTML = da.map(function (h) {
      var st = h.quet.st;
      var chip = st === 'muon' ? '<span class="dd-chip muon">Muộn</span>' : st === 'co' ? '<span class="dd-chip mo">' + (h.quet.nguon === 'tay' ? 'Cô điểm hộ' : 'Có mặt') + '</span>' : '<span class="dd-chip vang">' + esc(CHU[st] || st) + '</span>';
      return '<li><span class="so" title="Số thứ tự trong sổ">' + (h.stt || '–') + '</span><span class="ten">' + esc(h.name) + '</span><span>' + chip + ' <time>' + gio(h.quet.ms) + '</time></span>' +
        (p ? '<button type="button" data-bo="' + esc(h.id) + '" title="Bỏ điểm danh của ' + esc(h.name) + '" aria-label="Bỏ điểm danh của ' + esc(h.name) + '">✕</button>' : '<span></span>') + '</li>';
    }).join('');
    $('#ddChua').innerHTML = chua.map(function (h) {
      var m = h.mark ? ' <small>' + esc(CHU[h.mark]) + '</small>' : '';
      return '<button type="button" class="' + (h.mark || '') + '" data-hs="' + esc(h.id) + '"' + (p ? '' : ' disabled') + '>' + (h.coTk ? '' : '⚠ ') + sttHtml(h) + '<span class="ten">' + esc(h.name) + '</span>' + m + '</button>';
    }).join('') || '<p class="dd-goi-y">Cả lớp đã điểm danh 🎉</p>';
    $('#ddDanhVangO').hidden = !p || mo || !chua.some(function (h) { return !h.mark; });
    veThieu(p, chua);
    // ten vua quet (chieu bang)
    var moi = [];
    da.forEach(function (h) { if (!T.biet[h.id]) { T.biet[h.id] = 1; moi.push(h); } });
    if (moi.length && T.daVeLanDau) {
      var o = $('#ddMoi');
      moi.forEach(function (h) {
        var s = document.createElement('span');
        if (h.quet.st === 'muon') s.className = 'muon';
        s.innerHTML = '🎉 ' + (h.stt ? '<b class="stt">' + h.stt + '</b> ' : '') + '<span class="ten">' + esc(tenGoi(h.name)) + '</span>';
        o.insertBefore(s, o.firstChild);
      });
      while (o.children.length > 6) o.removeChild(o.lastChild);
    }
    T.daVeLanDau = true;
  }
  // Dong "Chua quet: so 3, 7, 12" (chi so, khong ten) — co nhin la danh vao so; van hien khi bat "An ten khi chieu"
  function veThieu(p, chua) {
    var o = $('#ddThieu');
    if (!p) { o.hidden = true; return; }
    o.hidden = false;
    if (!chua.length) { o.className = 'dd-thieu du'; o.textContent = '✓ Đủ cả lớp'; return; }
    var so = chua.filter(function (h) { return h.stt; }).map(function (h) { return h.stt; }).sort(function (a, b) { return a - b; });
    var khong = chua.length - so.length;
    o.className = 'dd-thieu';
    o.innerHTML = '<span class="nhan">Chưa quét:</span> ' + (so.length ? 'số <b>' + so.join(', ') + '</b>' : '') +
      (khong ? '<small>' + khong + ' em chưa có số trong sổ</small>' : '');
  }
  // "Nguyen Thi Thu Ha" -> "Thu Ha" (chieu bang gon)
  function tenGoi(ten) { var p = String(ten).trim().split(/\s+/); return p.length > 2 ? p.slice(-2).join(' ') : ten; }
  function veQr(link) {
    try { var g = qrcode(0, 'M'); g.addData(link); g.make(); return g.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); } catch (e) { return '<p>' + esc(link) + '</p>'; }
  }
  function demNguoc() {
    var con = Math.max(0, T.conMs - (Date.now() - T.nhanLuc));
    $('#ddDemSo').textContent = Math.ceil(con / 1000);
    $('#ddDemVong').setAttribute('stroke-dashoffset', String(263.9 * (1 - con / (T.doiMs || 15000))));
  }
  function moDiemDanh() {
    var b = $('#ddMo'); b.disabled = true;
    api('POST', '/api/diem-danh/mo', { classId: T.lop.id, muonPhut: Number($('#ddMuonPhut').value) })
      .then(function () { taiHom(); }).catch(function (e) { thongBao(e.message); })
      .then(function () { b.disabled = false; });
  }
  function dongDiemDanh() {
    var b = $('#ddDong'); b.disabled = true;
    api('POST', '/api/diem-danh/dong', { classId: T.lop.id }).then(function (d) {
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      taiHom();
      if (d.chuaQuet) {
        hop('Đã đóng điểm danh', 'Còn ' + d.chuaQuet + ' em chưa quét. Đánh dấu các em này là vắng không phép? (Em đã báo vắng có phép giữ nguyên.)', 'Đánh dấu vắng (không phép)', danhVangThat, 'dd-nut-do');
      }
    }).catch(function (e) { thongBao(e.message); }).then(function () { b.disabled = false; });
  }
  function danhVang() {
    hop('Đánh dấu vắng không phép', 'Các em chưa quét và chưa có trạng thái nào hôm nay sẽ được ghi là vắng không phép.', 'Đánh dấu vắng (không phép)', danhVangThat, 'dd-nut-do');
  }
  function danhVangThat() {
    api('POST', '/api/diem-danh/danh-vang', { classId: T.lop.id }).then(function () { taiHom(); }).catch(function (e) { thongBao(e.message); });
  }
  function doiMuon() {
    var v = Number($('#ddMuonPhut').value);
    if (!(v >= 0 && v <= 240)) { $('#ddMuonPhut').value = 10; return; }
    if (T.hom && T.hom.phien) api('POST', '/api/diem-danh/cai', { classId: T.lop.id, muonPhut: v }).then(taiHom).catch(function (e) { thongBao(e.message); });
  }
  function diemDanhHo(id) {
    var h = (T.hom && T.hom.ds || []).filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    var root = $('#ddHop');
    root.innerHTML = '<div class="dd-hop-nen"><div class="dd-hop" role="dialog" aria-modal="true" aria-labelledby="ddHoTen"><h3 id="ddHoTen">Điểm danh hộ: ' + esc(soTen(h) + h.name) + '</h3><p>Dùng khi em có mặt nhưng không quét được (không mang điện thoại, chưa có tài khoản…).</p>' +
      '<div class="dd-hop-nut"><button type="button" class="dd-nut" data-k="">Huỷ</button><button type="button" class="dd-nut" data-k="muon">Đến muộn</button><button type="button" class="dd-nut dd-nut-chinh" data-k="co">✓ Có mặt</button></div></div></div>';
    var dong = function () { root.innerHTML = ''; };
    $('.dd-hop-nen').addEventListener('click', function (e) {
      if (e.target === this) return dong();
      var b = e.target.closest('[data-k]');
      if (!b) return;
      var k = b.getAttribute('data-k');
      dong();
      if (k) api('POST', '/api/diem-danh/tay', { classId: T.lop.id, rosterId: id, st: k }).then(taiHom).catch(function (er) { thongBao(er.message); });
    });
    $('.dd-hop [data-k="co"]').focus();
  }
  function boDiemDanh(id) {
    var h = (T.hom && T.hom.ds || []).filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    hop('Bỏ điểm danh?', 'Bỏ lượt điểm danh hôm nay của ' + soTen(h) + h.name + ' (ví dụ quét nhầm). Em có thể quét lại khi điểm danh còn mở.', 'Bỏ điểm danh', function () {
      delete T.biet[id];
      api('POST', '/api/diem-danh/tay', { classId: T.lop.id, rosterId: id, st: 'xoa' }).then(taiHom).catch(function (e) { thongBao(e.message); });
    }, 'dd-nut-do');
  }
  function phongTo() {
    var o = $('#ddQrO');
    if (document.fullscreenElement) { document.exitFullscreen().catch(function () {}); return; }
    if (o.requestFullscreen) o.requestFullscreen().catch(function () { thongBao('Trình duyệt không cho phóng to — bấm phím F11 để chiếu toàn màn hình.'); });
  }

  /* ---------------- lich su + Excel ---------------- */
  function bamLoc(sel, pham) { $all(sel + ' [data-pham]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pham') === pham)); }); }
  function taiLs() {
    bamLoc('#ddLsLoc', T.lsPham);
    var noi = $('#ddLsNoi');
    noi.innerHTML = '<p class="dd-goi-y">Đang tải…</p>';
    api('GET', '/api/diem-danh/lich-su?classId=' + encodeURIComponent(T.lop.id) + '&pham=' + T.lsPham).then(function (d) {
      T.ls = d;
      if (!d.ngay.length) { noi.innerHTML = '<p class="dd-goi-y">Chưa có buổi điểm danh nào trong khoảng này.</p>'; return; }
      var tong = tinhTong(d);
      var h = '<div class="dd-bang-o"><table class="dd-bang"><thead><tr><th>STT</th><th class="ten">Họ tên</th>' +
        d.ngay.map(function (n) { return '<th scope="col" title="' + (n.qr ? 'Điểm danh QR' + (n.moMs ? ', mở lúc ' + gio(n.moMs) : '') : 'Điểm danh ở Chế độ lớp học') + '">' + (n.qr ? '📱<br>' : '') + esc(ngayNgan(n.day)) + '</th>'; }).join('') +
        '<th>Có mặt</th><th>Muộn</th><th>Vắng P</th><th>Vắng KP</th></tr></thead><tbody>';
      d.roster.forEach(function (r) {
        var t = tong[r.id];
        h += '<tr><td>' + (r.stt || '–') + '</td><th scope="row" class="ten" title="' + esc(r.name) + '">' + esc(r.name) + '</th>' +
          d.ngay.map(function (n) {
            var s = d.o[r.id][n.day] || '';
            var g = d.gio[r.id] && d.gio[r.id][n.day];
            return '<td><span class="dd-o-tt ' + LOP_CSS[s] + '" title="' + esc(CHU[s] + (g ? ' · quét ' + gio(g) : '')) + '">' + KY[s] + '</span></td>';
          }).join('') +
          '<td class="tong">' + (t.co + t.muon) + '/' + d.ngay.length + '</td><td>' + (t.muon || '') + '</td><td>' + (t.vcp || '') + '</td><td>' + (t.vkp || '') + '</td></tr>';
      });
      h += '</tbody><tfoot><tr><td></td><td class="ten">Có mặt</td>' + d.ngay.map(function (n) {
        return '<td>' + d.roster.filter(function (r) { var s = d.o[r.id][n.day]; return s === 'co' || s === 'muon'; }).length + '</td>';
      }).join('') + '<td colspan="4"></td></tr></tfoot></table></div>';
      noi.innerHTML = h;
    }).catch(function (e) { noi.innerHTML = '<p class="dd-loi">' + esc(e.message) + '</p>'; });
  }
  function tinhTong(d) {
    var tong = {};
    d.roster.forEach(function (r) {
      var t = tong[r.id] = { co: 0, muon: 0, vcp: 0, vkp: 0, chua: 0 };
      d.ngay.forEach(function (n) { var s = d.o[r.id][n.day] || ''; if (s) t[s]++; else t.chua++; });
    });
    return tong;
  }
  function xuatExcel() {
    var d = T.ls;
    if (!d || !d.ngay.length) { thongBao('Chưa có buổi điểm danh nào để xuất trong khoảng này.'); return; }
    var tong = tinhTong(d);
    var coMa = d.roster.some(function (r) { return r.ma; });
    var dong = [['STT'].concat(coMa ? ['Mã HV'] : [], ['Họ tên']).concat(d.ngay.map(function (n) { var x = n.day.split('-'); return x[2] + '/' + x[1] + '/' + x[0]; }), ['Số buổi có mặt', 'Tổng số buổi', 'Muộn', 'Vắng P', 'Vắng KP', 'Chưa quét'])];
    d.roster.forEach(function (r) {
      var t = tong[r.id];
      dong.push([r.stt || ''].concat(coMa ? [r.ma || ''] : [], [r.name]).concat(d.ngay.map(function (n) { return CHU[d.o[r.id][n.day] || '']; }), [t.co + t.muon, d.ngay.length, t.muon, t.vcp, t.vkp, t.chua]));
    });
    var csv = '﻿' + dong.map(function (r) {
      return r.map(function (v) { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',');
    }).join('\r\n');
    var ten = (d.lop.name || 'lop').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'diem-danh-' + (ten || 'lop') + '-' + (d.tu || 'dau') + '_' + d.den + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
  }

  /* ---------------- bang xep hang ---------------- */
  function veDanhHieu(dh) {
    if (!dh) return '<span class="dd-goi-y">—</span>';
    return '<span class="dd-dh" title="' + esc(dh.mo) + '"><span class="zh" lang="zh">' + esc(dh.zh) + '</span><span class="py">' + esc(dh.py) + '</span><span class="vi">' + esc(dh.vi) + '</span></span>';
  }
  function taiXh() {
    bamLoc('#ddXhLoc', T.xhPham);
    var noi = $('#ddXhNoi');
    noi.innerHTML = '<p class="dd-goi-y">Đang tải…</p>';
    api('GET', '/api/diem-danh/xep-hang?classId=' + encodeURIComponent(T.lop.id) + '&pham=' + T.xhPham).then(function (d) {
      T.xh = d;
      $('#ddQuayMo').textContent = '🎡 Vòng quay may mắn (' + d.coMatHomNay.length + ' em có mặt hôm nay)';
      if (!d.soBuoi) { noi.innerHTML = '<p class="dd-goi-y">Chưa có buổi điểm danh nào trong khoảng này.</p>'; return; }
      var top = d.hang.slice(0, 3);
      var thu = [top[1], top[0], top[2]], lop = ['h2', 'h1', 'h3'], vuong = ['🥈', '👑', '🥉'];
      var h = '<p class="dd-goi-y">' + d.soBuoi + ' buổi học' + (d.tu ? ' từ ' + ngayNgan(d.tu) : '') + ' đến ' + ngayNgan(d.den) + '. Xếp theo số buổi có mặt, ít muộn hơn, chuỗi có mặt liên tiếp dài hơn.</p>';
      h += '<div class="dd-buc">' + thu.map(function (x, i) {
        if (!x) return '<div></div>';
        return '<div class="' + lop[i] + '"><span class="vuong" aria-hidden="true">' + vuong[i] + '</span><span class="ten">' + sttHtml(x) + esc(x.name) + '</span>' + veDanhHieu(x.danhHieu) +
          '<span class="dd-chip mo">' + x.co + '/' + d.soBuoi + ' buổi</span><div class="bac">' + x.hang + '</div></div>';
      }).join('') + '</div>';
      h += '<ol class="dd-xh">' + d.hang.map(function (x) {
        return '<li><span class="hang">' + x.hang + '</span><span class="ten">' + sttHtml(x) + esc(x.name) + (x.som1 ? '<span class="dd-som" title="' + esc(x.som1.mo) + '">' + esc(x.som1.zh + ' · ' + x.som1.vi) + '</span>' : '') +
          '<small>' + x.tyLe + '% buổi có mặt' + (x.chuoi >= 2 ? ' · 🔥 ' + x.chuoi + ' buổi liền' : '') + '</small></span>' + veDanhHieu(x.danhHieu) +
          '<span class="so"><span class="dd-chip mo">✓ ' + x.co + '</span>' + (x.muon ? '<span class="dd-chip muon">Muộn ' + x.muon + '</span>' : '') + (x.vang ? '<span class="dd-chip vang">Vắng ' + x.vang + '</span>' : '') + '</span></li>';
      }).join('') + '</ol>';
      h += '<h3 style="margin-top:20px">Các danh hiệu</h3><div class="dd-dh-ds">' + d.danhHieu.map(function (x) { return '<div>' + veDanhHieu(x) + '<p>' + esc(x.mo) + '</p></div>'; }).join('') + '</div>';
      noi.innerHTML = h;
    }).catch(function (e) { noi.innerHTML = '<p class="dd-loi">' + esc(e.message) + '</p>'; });
  }

  /* ---------------- vong quay may man (chi em co mat hom nay) ---------------- */
  function moVongQuay() {
    var nap = T.xh ? Promise.resolve(T.xh) : api('GET', '/api/diem-danh/xep-hang?classId=' + encodeURIComponent(T.lop.id) + '&pham=' + T.xhPham);
    nap.then(function (d) {
      T.xh = d;
      var ds = d.coMatHomNay.slice();
      if (!ds.length) { hop('Chưa có ai có mặt hôm nay', 'Vòng quay chỉ chọn trong các em đã điểm danh hôm nay. Mở điểm danh ở tab “Hôm nay” trước nhé.', 'Đã hiểu', function () {}); return; }
      var root = $('#ddHop');
      root.innerHTML = '<div class="dd-hop-nen"><div class="dd-hop dd-quay" role="dialog" aria-modal="true" aria-labelledby="ddQuayTen"><h3 id="ddQuayTen">🎡 Vòng quay may mắn</h3>' +
        '<canvas id="ddQuayCv" width="800" height="800" aria-hidden="true"></canvas><p class="dd-quay-kq" id="ddQuayKq" aria-live="assertive"></p>' +
        '<div class="dd-hop-nut"><label class="dd-chk"><input type="checkbox" id="ddQuayBo" checked /> Bỏ bạn vừa trúng ở lượt sau</label>' +
        '<button type="button" class="dd-nut" id="ddQuayDong">Đóng</button><button type="button" class="dd-nut dd-nut-chinh dd-nut-lon" id="ddQuayNut">Quay!</button></div></div></div>';
      var cv = $('#ddQuayCv'), ctx = cv.getContext('2d'), goc = 0, dangQuay = false, raf = 0;
      function ve() {
        var n = ds.length, R = 380, cx = 400, cy = 400, buoc = Math.PI * 2 / n;
        ctx.clearRect(0, 0, 800, 800);
        for (var i = 0; i < n; i++) {
          var a0 = goc + i * buoc;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a0 + buoc); ctx.closePath();
          ctx.fillStyle = MAU[i % MAU.length]; ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(a0 + buoc / 2);
          ctx.fillStyle = '#fff'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
          var co = Math.max(18, Math.min(40, 520 / Math.max(8, n)));
          ctx.font = '700 ' + co + "px 'Be Vietnam Pro', sans-serif";
          var t = tenGoi(ds[i].name); if (t.length > 16) t = t.slice(0, 15) + '…';
          ctx.fillText(t, R - 22, 0); ctx.restore();
        }
        ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fillStyle = '#fffdf8'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#2b1d3a'; ctx.stroke();
        ctx.fillStyle = '#c8372d'; ctx.font = "800 34px 'Noto Serif SC', serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('到', cx, cy + 2);
        // kim chi o ben phai
        ctx.beginPath(); ctx.moveTo(800 - 6, cy - 26); ctx.lineTo(800 - 6, cy + 26); ctx.lineTo(800 - 62, cy); ctx.closePath();
        ctx.fillStyle = '#2b1d3a'; ctx.fill();
      }
      function quay() {
        if (dangQuay || !ds.length) return;
        dangQuay = true;
        $('#ddQuayNut').disabled = true;
        var kq = $('#ddQuayKq'); kq.textContent = ''; kq.classList.remove('hien');
        var n = ds.length, buoc = Math.PI * 2 / n, trung = Math.floor(Math.random() * n);
        // kim o goc 0: can goc + (trung + 0.5..) * buoc = 2πk
        var lech = (0.15 + Math.random() * 0.7) * buoc;
        var dich = -(trung * buoc + lech);
        var bd = goc, vong = 6 + Math.floor(Math.random() * 3);
        var cuoi = dich - Math.PI * 2 * vong;
        while (cuoi > bd - Math.PI * 2 * 5) cuoi -= Math.PI * 2;
        var giam = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var dai = giam ? 600 : 5200, t0 = performance.now();
        function buocVe(now) {
          var x = Math.min(1, (now - t0) / dai), e = 1 - Math.pow(1 - x, 4);
          goc = bd + (cuoi - bd) * e;
          ve();
          if (x < 1) { raf = requestAnimationFrame(buocVe); return; }
          goc = goc % (Math.PI * 2);
          dangQuay = false;
          $('#ddQuayNut').disabled = false;
          var ten = ds[trung].name;
          kq.textContent = '🎉 ' + ten + ' 🎉'; kq.classList.add('hien');
          if (window.PhaoGiay) window.PhaoGiay.giay({ so: 160 });
          if ($('#ddQuayBo').checked && ds.length > 1) { ds.splice(trung, 1); setTimeout(function () { if (!dangQuay) ve(); }, 2200); }
        }
        raf = requestAnimationFrame(buocVe);
      }
      ve();
      var dong = function () { cancelAnimationFrame(raf); root.innerHTML = ''; document.removeEventListener('keydown', phim); };
      var phim = function (e) { if (e.key === 'Escape') dong(); };
      document.addEventListener('keydown', phim);
      $('#ddQuayNut').addEventListener('click', quay);
      $('#ddQuayDong').addEventListener('click', dong);
      $('#ddQuayNut').focus();
    }).catch(function (e) { thongBao(e.message); });
  }

  khoiDong();
})();
