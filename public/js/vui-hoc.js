/* Vui hoc hom nay (/vui-hoc): gom moi tro vui hoc vao 1 trang.
   · 3 nhiem vu moi ngay + ruong qua (may chu: vui-hoc.js, /api/vui-hoc)
   · The tung tro: tien do rieng cua em (doc API san co cua tung tro, loi thi bo qua the do)
   · "Dang cho em": loi moi dau, ket qua thach dau, ky truyen moi, du dieu kien do kiep...
   · Huy hieu vui hoc: tinh tu du lieu cac tro; huy hieu moi -> nhan "Mới" + chia se anh (ChiaSe). */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function ls(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function ghiLs(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* che do rieng tu */ } }
  var A = auth();
  function api(method, url, body) {
    return fetch(url, {
      method: method,
      headers: Object.assign({ 'Content-Type': 'application/json' }, A ? { Authorization: 'Bearer ' + A.token } : {}),
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Lỗi ' + r.status); e.status = r.status; throw e; }
        return d;
      });
    });
  }
  function lay(url) { return api('GET', url).catch(function () { return null; }); }

  var tbHen = null;
  function thongBao(html) {
    var t = $('vhTb');
    t.innerHTML = html; t.hidden = false;
    t.classList.remove('is-di'); void t.offsetWidth; t.classList.add('is-hien');
    clearTimeout(tbHen);
    tbHen = setTimeout(function () { t.classList.add('is-di'); setTimeout(function () { t.hidden = true; }, 400); }, 3600);
  }

  /* ---------------- bieu tuong (giong menu ben trai) ---------------- */
  var IC = {
    'moi-ngay': '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 13.5c1.2-1.6 3.5-.6 2.6 1.1L12 17l-2.6-2.4c-.9-1.7 1.4-2.7 2.6-1.1z"/>',
    'nong-trai': '<path d="M3 21V10l9-6 9 6v11"/><path d="M9 21v-6h6v6"/><path d="M3 21h18"/>',
    game: '<rect x="2" y="7" width="20" height="12" rx="4"/><path d="M7 11v4M5 13h4M15.5 12.5h.01M18 15h.01"/>',
    tiem: '<path d="M4 10v10h16V10"/><path d="M3 5h18l1 4a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0z"/><path d="M10 20v-5h4v5"/>',
    'ho-chieu': '<rect x="5" y="3" width="14" height="18" rx="2.5"/><circle cx="12" cy="10.5" r="3.5"/><path d="M8.5 10.5h7M12 7c-1.3 2-1.3 5 0 7M9 17.5h6"/>',
    shadowing: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 8v5l4.5-2.5z"/><path d="M8 21h8"/>',
    'tu-tien': '<circle cx="12" cy="6.5" r="2.5"/><path d="M12 9v5M7.5 12.5 12 11l4.5 1.5"/><path d="M5 19c2-3 4.5-3.5 7-3.5s5 .5 7 3.5"/><path d="M4 21h16"/>',
    truyen: '<path d="M4 5a2 2 0 0 1 2-2h5v17H6a2 2 0 0 0-2 2z"/><path d="M20 5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 1 2 2z"/>',
    'the-chu': '<rect x="6" y="3" width="13" height="17" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h9"/><path d="M10 9h5M12.5 7v8M10 13l2.5 2 2.5-2"/>',
    'tu-hom-nay': '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    dau: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="M5 14l4 4M7 17l-3 3M3 19l2 2"/>',
    doctranh: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/>',
    'thu-thach-lop': '<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M8 21h8M9 17h6v4"/>',
    'giai-dau': '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/><path d="m12 6 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 8.3l2-.3z"/>'
  };
  function icon(k) { return '<svg class="vh-ic" viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || IC.game) + '</svg>'; }

  /* ---------------- danh sach tro ---------------- */
  // mau: mau nen o bieu tuong; mo: 1 dong gioi thieu (khach / chua co du lieu)
  var TRO = [
    { k: 'moi-ngay', ten: 'Mỗi ngày một câu', url: '/moi-ngay', mau: '#ffd9c7', mo: '2 phút: nghe, nói, xếp, viết một câu từ bài em học.' },
    { k: 'giai-dau', ten: 'Giải đấu tuần', url: '/giai-dau', mau: '#ffe7a8', mo: 'Kiếm sao cả tuần để lên hạng Đồng, Bạc, Vàng, Ngọc.' },
    { k: 'game', ten: 'Sân chơi chữ Hán', url: '/game', mau: '#d6ecff', mo: 'Hàng chục trò chơi ôn từ và chữ Hán.' },
    { k: 'doctranh', ten: 'Nhìn tranh đọc chữ', url: '/game?tro=doctranh', mau: '#ffe0b8', mo: 'Nghe mẫu rồi đọc lại, máy chấm phát âm tới 100 điểm.' },
    { k: 'tu-tien', ten: 'Tu tiên Hán ngữ', url: '/tu-tien', mau: '#e6dcff', mo: 'Mỗi bài là một công pháp, luyện để lên cảnh giới.' },
    { k: 'the-chu', ten: 'Thẻ chữ Hán', url: '/the-chu', mau: '#fff0b8', mo: 'Sưu tập thẻ chữ, nâng lên Bạc, Vàng, Kim cương.' },
    { k: 'truyen', ten: 'Truyện song ngữ', url: '/truyen', mau: '#d9f2d9', mo: 'Truyện ngắn theo cấp và truyện dài kỳ mỗi tuần.' },
    { k: 'dau', ten: 'Đấu 1–1 với bạn', url: '/dau', mau: '#ffd6d6', mo: 'Đấu trực tiếp hoặc gửi link thách đấu cho bạn.' },
    { k: 'tiem', ten: 'Tiệm nhỏ bến sông', url: '/tiem', mau: '#ffe2c2', mo: 'Mở tiệm, học tên hàng, lượng từ và đọc giá tiền.' },
    { k: 'ho-chieu', ten: 'Hộ Chiếu Vạn Dặm', url: '/ho-chieu', mau: '#cdeeea', mo: 'Du lịch 10 nơi ở Trung Quốc, chơi thử thách, đóng dấu hộ chiếu.' },
    { k: 'nong-trai', ten: 'Nông trại của em', url: '/nong-trai', mau: '#dff3c9', mo: 'Dùng sao học tập để nuôi thú, trồng cây, trang trí.' },
    { k: 'shadowing', ten: 'Shadowing video', url: '/shadowing', mau: '#d4f1f4', mo: 'Xem video có phụ đề từng câu và đọc theo.' },
    { k: 'tu-hom-nay', ten: '3 từ hôm nay', url: '/tu-hom-nay', mau: '#f3e2ff', mo: 'Mỗi ngày 3 từ mới theo cấp em đang học.' },
    { k: 'thu-thach-lop', ten: 'Thử thách cả lớp', url: '/thu-thach-lop', mau: '#ffe9d6', mo: 'Cả lớp góp sức đạt chỉ tiêu tuần, nhận cúp chung.' }
  ];
  var THEO = {}; TRO.forEach(function (t) { THEO[t.k] = t; });
  var BAC_TIEM = ['Sạp nhỏ', 'Tiệm nhỏ', 'Tiệm tạp hoá', 'Siêu thị', 'Cửa hàng bách hoá'];

  // Du lieu tung tro (null = chua co / loi)
  var D = {};

  /* ---------------- nhiem vu ---------------- */
  var NV = null;
  function veNv() {
    var x = NV;
    $('vhNvDang').hidden = true;
    if (!x) { $('vhNvDang').hidden = false; $('vhNvDang').textContent = 'Chưa lấy được nhiệm vụ — em tải lại trang thử nhé.'; return; }
    $('vhNvDs').innerHTML = x.nv.map(function (n) {
      var pt = Math.round(n.co / n.can * 100);
      return '<li class="vh-nv-o' + (n.xong ? ' is-xong' : '') + '">' +
        '<span class="vh-nv-ic" style="background:' + ((THEO[n.tro] || {}).mau || '#fff') + '">' + (n.xong ? '<svg class="vh-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : icon(n.tro)) + '</span>' +
        '<span class="vh-nv-than"><b>' + esc(n.viec) + '</b>' +
          (n.chuaThu && !n.xong ? ' <span class="vh-nhan vh-nhan-moi">Trò em chưa thử</span>' : '') +
          '<span class="vh-thanh" role="progressbar" aria-valuemin="0" aria-valuemax="' + n.can + '" aria-valuenow="' + n.co + '" aria-label="Tiến độ"><i style="width:' + pt + '%"></i></span>' +
          '<small>' + (n.xong ? 'Xong rồi!' : n.co + '/' + n.can) + '</small></span>' +
        '<span class="vh-nv-nut">' +
          (n.xong ? '' : '<a class="vh-nut vh-nut-nho vh-nut-chinh" href="' + esc(n.url) + '">Đi</a>') +
          (x.duocDoi && !n.xong ? '<button type="button" class="vh-nut vh-nut-nho vh-nut-phu" data-doi="' + esc(n.tro) + '" aria-label="Đổi nhiệm vụ: ' + esc(n.viec) + '">Đổi</button>' : '') +
        '</span></li>';
    }).join('');
    var con = x.nv.length - x.soXong;
    $('vhNvPhu').textContent = x.ruong.mo ? 'Hôm nay em đã mở rương. Mai có 3 nhiệm vụ mới nhé!'
      : con ? 'Còn ' + con + ' nhiệm vụ nữa là mở được rương quà bất ngờ.' + (x.duocDoi ? ' Mỗi ngày được đổi 1 nhiệm vụ.' : '')
      : 'Xong cả 3 rồi — mở rương thôi!';
    var ch = $('vhChuoi');
    ch.hidden = !x.chuoi;
    if (x.chuoi) ch.innerHTML = '🔥 <b>' + x.chuoi + '</b> ngày mở rương liền';
    // ruong
    $('vhRuong').hidden = false;
    var nut = $('vhRuongNut');
    nut.disabled = !x.ruong.duocMo;
    nut.classList.toggle('is-san', x.ruong.duocMo);
    nut.classList.toggle('is-mo', x.ruong.mo);
    $('vhRuongChu').textContent = x.ruong.mo ? 'Đã mở · +' + x.ruong.qua + ' ⭐' : x.ruong.duocMo ? 'Bấm để mở rương!' : 'Rương quà hôm nay · ' + x.soXong + '/' + x.nv.length;
    Array.prototype.forEach.call(document.querySelectorAll('[data-doi]'), function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('POST', '/api/vui-hoc/doi', { tro: b.getAttribute('data-doi') }).then(function (d) { NV = d; veNv(); thongBao('Đã đổi nhiệm vụ.'); })
          .catch(function (e) { b.disabled = false; thongBao(esc(e.message)); });
      });
    });
  }
  function moRuong() {
    var nut = $('vhRuongNut');
    if (nut.disabled) return;
    nut.disabled = true;
    nut.classList.add('is-rung');
    api('POST', '/api/vui-hoc/ruong').then(function (d) {
      setTimeout(function () {
        nut.classList.remove('is-rung');
        NV = d; veNv();
        var q = d.qua;
        $('vhRuongKq').innerHTML = (q.hiem ? '✨ Rương hiếm! ' : '🎉 ') + 'Em nhận <b>+' + q.sao + ' ⭐</b>' +
          (q.thuongChuoi ? ' <small>(gồm +' + q.thuongChuoi + ' ⭐ chuỗi ngày)</small>' : '') + (q.nhanDoi ? ' <small>· 7 ngày liền nên nhân đôi!</small>' : '');
        tinhHuyHieu(true);
      }, window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900);
    }).catch(function (e) { nut.classList.remove('is-rung'); nut.disabled = false; thongBao(esc(e.message)); });
  }
  $('vhRuongNut').addEventListener('click', moRuong);

  /* ---------------- the tung tro ---------------- */
  function trangThai(k) {
    // { dong: tien do ngan, nhan: 'moi'|'cho'|'', cho: [viec dang cho] }
    var x = { dong: '', nhan: '', cho: [] };
    var vh = NV || { tong: {}, lan: {} };
    var tong = function (t) { return (vh.tong && vh.tong[t]) || 0; };
    var lan = function (t) { return (vh.lan && vh.lan[t]) || 0; };
    if (k === 'moi-ngay' && D.mn) {
      var c = D.mn.chuoi || {};
      x.dong = D.mn.buoc === 'xong' ? '✓ Hôm nay xong · 🔥 ' + (c.hienTai || 0) + ' ngày' : (c.hienTai ? '🔥 Chuỗi ' + c.hienTai + ' ngày — làm hôm nay để giữ' : 'Hôm nay chưa làm');
      if (D.mn.buoc !== 'xong' && c.hienTai) x.cho.push('Giữ chuỗi 🔥 ' + c.hienTai + ' ngày “Mỗi ngày một câu”');
      if (!c.tong && D.mn.buoc !== 'xong') x.nhan = 'moi';
    } else if (k === 'tu-tien' && D.tt) {
      var cg = (D.tt.canhGioi || [])[D.tt.cg] || {};
      x.dong = 'Cảnh giới: ' + (cg.ten || 'Phàm nhân') + (D.tt.vm ? ' · ' + D.tt.vm + ' công pháp viên mãn' : '');
      if (D.tt.duocKiep) x.cho.push('Đủ điều kiện độ kiếp lên ' + ((D.tt.sau || {}).ten || 'cảnh giới mới') + '!');
      if (!D.tt.tuVi && !D.tt.cg && !tong('tu-tien')) x.nhan = 'moi';
    } else if (k === 'the-chu' && D.tc) {
      var dm = D.tc.dem || {}, so = (dm.thuong || 0) + (dm.bac || 0) + (dm.vang || 0) + (dm.kc || 0);
      x.dong = so ? so + ' thẻ · ' + ((dm.vang || 0) + (dm.kc || 0)) + ' thẻ Vàng trở lên' : 'Chưa có thẻ nào';
      if (D.tc.moi) x.cho.push(D.tc.moi + ' thẻ chữ mới chờ em mở');
      if (!so && !tong('the-chu')) x.nhan = 'moi';
    } else if (k === 'truyen' && D.tr) {
      var ds = D.tr.ds || [], mo = ds.filter(function (t) { return !t.khoa; }), doc = ds.filter(function (t) { return t.daDoc; });
      x.dong = 'Đã đọc ' + doc.length + '/' + ds.length + ' truyện' + (mo.length > doc.length ? ' · ' + (mo.length - doc.length) + ' truyện mở chưa đọc' : '');
      if (!doc.length) x.nhan = 'moi';
      (D.kyMoi || []).forEach(function (m) { x.cho.push('Truyện dài kỳ “' + (m.tenBo || m.ten) + '”: kỳ ' + m.ky + ' đã ra!'); });
    } else if (k === 'tiem' && D.tm) {
      var r = D.tm.d;
      x.dong = r ? BAC_TIEM[r.bac || 0] + ' · ngày bán thứ ' + (r.ngay || 1) : 'Tiệm chưa mở cửa';
      if (!r) x.nhan = 'moi';
    } else if (k === 'dau' && D.dau) {
      var moi = (D.dau.loiMoi || []).length;
      x.dong = lan('dau') ? 'Đã đấu ' + lan('dau') + ' trận' : 'Đấu với bạn hoặc máy';
      if (moi) x.cho.push(moi + ' bạn đang mời em đấu');
      if (D.thach && D.thach.moi) x.cho.push(D.thach.moi + ' bạn vừa nhận lời thách đấu của em — xem kết quả');
      if (!lan('dau')) x.nhan = 'moi';
    } else if (k === 'giai-dau' && D.gd) {
      var g = D.gd;
      x.dong = 'Hạng ' + (g.tierTen || 'Đồng') + (g.hang ? ' · đứng thứ ' + g.hang + '/' + g.soNguoi : '') + ' · ' + (g.saoTuan || 0) + ' ⭐ tuần này';
      if (g.hang && g.canLen) x.cho.push('Thêm ' + g.canLen + ' ⭐ là vào nhóm lên hạng ở Giải đấu tuần');
    } else if (k === 'ho-chieu') {
      // tai khoan (/api/ho-chieu) hoac ban tren may (mau-game/ho-chieu-van-dam/nguon/app.js: KHOA)
      var so10 = soDau();
      x.dong = so10 ? 'Đã đóng ' + so10 + '/10 con dấu' : '';
      if (!so10) x.nhan = 'moi';
    } else if (k === 'game') {
      x.dong = tong('game') ? tong('game') + ' câu đúng ở sân chơi' : 'Hàng chục trò ôn từ, không cần học trước';
      if (A && !tong('game')) x.nhan = 'moi';
    } else if (k === 'shadowing') {
      x.dong = tong('shadowing') ? 'Đã đọc theo ' + tong('shadowing') + ' câu' : (D.sh ? (D.sh.bai || []).length + ' video có phụ đề từng câu' : '');
      if (A && !tong('shadowing')) x.nhan = 'moi';
    } else if (k === 'thu-thach-lop' && D.ttl) {
      x.dong = D.ttl.coLop ? 'Tuần ' + (D.ttl.nhanTuan || '') : 'Cần vào lớp để cùng thử thách';
    }
    // Da choi tro nay (dem cua nhiem vu vui hoc) thi khong con "Chua thu"
    if (x.nhan === 'moi' && (tong(k) || lan(k))) x.nhan = '';
    if (x.cho.length) x.nhan = 'cho';
    return x;
  }
  function veTro() {
    var cho = [];
    $('vhTro').innerHTML = TRO.filter(function (t) { return !t.an; }).map(function (t) {
      var s = trangThai(t.k);
      s.cho.forEach(function (c) { cho.push({ t: t, c: c }); });
      var nhan = s.nhan === 'cho' ? '<span class="vh-nhan vh-nhan-cho">Có việc chờ</span>' : s.nhan === 'moi' ? '<span class="vh-nhan vh-nhan-moi">Chưa thử</span>' : '';
      return '<li><a class="vh-tro-o" href="' + t.url + '">' +
        '<span class="vh-tro-ic" style="background:' + t.mau + '">' + icon(t.k) + '</span>' +
        '<span class="vh-tro-than"><b>' + esc(t.ten) + '</b>' + nhan + '<small>' + esc(s.dong || t.mo) + '</small></span>' +
        '<svg class="vh-ic vh-tro-di" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a></li>';
    }).join('');
    $('vhCho').hidden = !cho.length;
    $('vhChoDs').innerHTML = cho.map(function (x) {
      return '<li><a href="' + x.t.url + '"><span class="vh-tro-ic vh-tro-ic-nho" style="background:' + x.t.mau + '">' + icon(x.t.k) + '</span><span>' + esc(x.c) + '</span>' +
        '<svg class="vh-ic vh-tro-di" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a></li>';
    }).join('');
  }

  /* ---------------- huy hieu ---------------- */
  function soThe() { var m = (D.tc && D.tc.dem) || {}; return (m.thuong || 0) + (m.bac || 0) + (m.vang || 0) + (m.kc || 0); }
  function theVang() { var m = (D.tc && D.tc.dem) || {}; return (m.vang || 0) + (m.kc || 0); }
  function soDoc() { return D.tr ? (D.tr.ds || []).filter(function (t) { return t.daDoc; }).length : 0; }
  // So con dau Ho Chieu: tai khoan hoac ban tren may nay
  function soDau() {
    var hc = ls('ho-chieu-van-dam-v1' + (A && A.user && A.user.id ? ':' + A.user.id : ''), null);
    return Math.max(hc && hc.den ? Object.keys(hc.den).length : 0, D.hc && D.hc.den ? Object.keys(D.hc.den).length : 0);
  }
  function g(o, k) { return (NV && NV[o] && NV[o][k]) || 0; }
  // [id, chu Han, ten, dieu kien, ham -> [co, can]]
  var HH = [
    ['ruong1', '宝', 'Rương đầu tiên', 'Mở rương quà nhiệm vụ lần đầu', function () { return [NV ? NV.soRuong : 0, 1]; }],
    ['ruong7', '箱', 'Thợ săn rương', 'Mở 7 rương quà', function () { return [NV ? NV.soRuong : 0, 7]; }],
    ['chuoi7', '恒', 'Bền bỉ 7 ngày', 'Mở rương 7 ngày liền', function () { return [NV ? NV.chuoiMax : 0, 7]; }],
    ['thu-het', '全', 'Thử đủ mọi trò', 'Chơi 8 trò vui học khác nhau', function () {
      // 9 tro, can 8: em da dat truoc khi co Ho Chieu thi khong bi mat huy hieu
      var ks = ['game', 'the-chu', 'truyen', 'moi-ngay', 'dau', 'shadowing', 'tu-tien', 'tiem', 'ho-chieu'];
      return [ks.filter(function (k) { return g('tong', k) || g('lan', k) || (k === 'ho-chieu' && soDau()); }).length, 8]; }],
    ['game100', '戏', 'Tay chơi chữ Hán', 'Đúng 100 câu ở Sân chơi', function () { return [g('tong', 'game'), 100]; }],
    ['game500', '赛', 'Cao thủ sân chơi', 'Đúng 500 câu ở Sân chơi', function () { return [g('tong', 'game'), 500]; }],
    ['the20', '卡', 'Nhà sưu tầm', 'Có 20 thẻ chữ Hán', function () { return [soThe(), 20]; }],
    ['vang1', '金', 'Thẻ vàng đầu tiên', 'Nâng 1 thẻ chữ lên Vàng', function () { return [theVang(), 1]; }],
    ['vang30', '耀', 'Bộ sưu tập rực rỡ', 'Có 30 thẻ Vàng trở lên', function () { return [theVang(), 30]; }],
    ['doc3', '书', 'Mọt sách nhí', 'Đọc xong 3 truyện', function () { return [soDoc(), 3]; }],
    ['doc10', '读', 'Người đọc chăm', 'Đọc xong 10 truyện', function () { return [soDoc(), 10]; }],
    ['cau7', '日', 'Một tuần không nghỉ', 'Chuỗi 7 ngày “Mỗi ngày một câu”', function () { return [D.mn && D.mn.chuoi ? D.mn.chuoi.best || 0 : 0, 7]; }],
    ['cau30', '月', 'Tròn một tháng', 'Chuỗi 30 ngày “Mỗi ngày một câu”', function () { return [D.mn && D.mn.chuoi ? D.mn.chuoi.best || 0 : 0, 30]; }],
    ['khi', '气', 'Nhập môn Luyện Khí', 'Lên cảnh giới Luyện Khí ở Tu tiên', function () { return [D.tt ? D.tt.cg || 0 : 0, 1]; }],
    ['dan', '丹', 'Kết Kim Đan', 'Lên cảnh giới Kim Đan ở Tu tiên', function () { return [D.tt ? D.tt.cg || 0 : 0, 3]; }],
    ['tiem1', '店', 'Ông bà chủ tiệm', 'Nâng sạp lên Tiệm nhỏ', function () { return [D.tm && D.tm.d ? D.tm.d.bac || 0 : 0, 1]; }],
    ['tiem3', '市', 'Mở siêu thị', 'Nâng tiệm lên Siêu thị', function () { return [D.tm && D.tm.d ? D.tm.d.bac || 0 : 0, 3]; }],
    ['sh50', '声', 'Giọng đọc chăm chỉ', 'Shadowing đọc theo 50 câu', function () { return [g('tong', 'shadowing'), 50]; }],
    ['hc1', '印', 'Con dấu đầu tiên', 'Đóng dấu nơi đầu tiên ở Hộ Chiếu Vạn Dặm', function () { return [soDau(), 1]; }],
    ['hc10', '游', 'Đi khắp vạn dặm', 'Đóng đủ 10 con dấu ở Hộ Chiếu Vạn Dặm', function () { return [soDau(), 10]; }],
    ['dau10', '斗', 'Đấu sĩ chữ Hán', 'Đấu 10 trận', function () { return [g('lan', 'dau'), 10]; }]
  ];
  var KHOA_HH = 'hyv_vh_huyhieu', GON = 6, moHet = false;
  $('vhHhThem').addEventListener('click', function () { moHet = !moHet; tinhHuyHieu(false); });
  function tinhHuyHieu(baoMoi) {
    if (!A) return;
    var daThay = ls(KHOA_HH, null), lanDau = !daThay;
    daThay = daThay || [];
    var moi = [], co = 0;
    var ds = HH.map(function (h) {
      var p = h[4](), dat = p[0] >= p[1];
      if (dat) { co++; if (daThay.indexOf(h[0]) < 0) moi.push(h); }
      return { h: h, p: p, dat: dat };
    });
    // Da dat (moi truoc) roi gan dat nhat; thu gon con 6 o
    ds.sort(function (a, b) {
      if (a.dat !== b.dat) return a.dat ? -1 : 1;
      var ma = moi.indexOf(a.h) >= 0, mb = moi.indexOf(b.h) >= 0;
      if (ma !== mb) return ma ? -1 : 1;
      return (b.p[0] / b.p[1]) - (a.p[0] / a.p[1]);
    });
    $('vhHh').hidden = false;
    $('vhHhDem').textContent = co + '/' + HH.length + ' huy hiệu';
    $('vhHhDs').classList.toggle('is-gon', !moHet);
    $('vhHhThem').hidden = ds.length <= GON;
    $('vhHhThem').textContent = moHet ? 'Thu gọn' : 'Xem cả ' + ds.length + ' huy hiệu';
    $('vhHhThem').setAttribute('aria-expanded', moHet ? 'true' : 'false');
    $('vhHhDs').innerHTML = ds.map(function (x, i) {
      var h = x.h, laMoi = moi.indexOf(h) >= 0;
      return '<li class="vh-hh-o' + (x.dat ? ' is-dat' : '') + (laMoi ? ' is-moi' : '') + (i >= GON ? ' is-them' : '') + '">' +
        '<span class="vh-hh-huy" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M32 3l7 6 9-1 3 9 8 5-3 9 3 9-8 5-3 9-9-1-7 6-7-6-9 1-3-9-8-5 3-9-3-9 8-5 3-9 9 1z"/><circle cx="32" cy="32" r="18"/></svg><b lang="zh">' + h[1] + '</b></span>' +
        '<span class="vh-hh-ten"><b>' + esc(h[2]) + '</b>' + (laMoi ? ' <span class="vh-nhan vh-nhan-cho">Mới</span>' : '') +
        '<small>' + esc(h[3]) + (x.dat ? '' : ' · ' + Math.min(x.p[0], x.p[1]) + '/' + x.p[1]) + '</small></span>' +
        (x.dat ? '<button type="button" class="vh-nut vh-nut-nho vh-nut-phu" data-chia="' + h[0] + '" aria-label="Chia sẻ huy hiệu ' + esc(h[2]) + '">Chia sẻ</button>' : '') +
        '</li>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-chia]'), function (b) {
      b.addEventListener('click', function () {
        var h = HH.filter(function (x) { return x[0] === b.getAttribute('data-chia'); })[0];
        if (!h || !window.ChiaSe) return;
        var ten = (A.user && A.user.name) || '';
        ChiaSe.thanhTich({ ten: ten, nhan: 'Huy hiệu vui học', dong1: h[2], dong2: h[1], dong3: h[3],
          ngay: new Date().toLocaleDateString('vi-VN'), loi: 'Mình vừa nhận huy hiệu “' + h[2] + '” khi học tiếng Trung trên Hi Hán 喜汉!', nut: b });
      });
    });
    if (moi.length) {
      // lan dau vao trang: khong bao dong loat, chi danh dau "Moi"
      if (baoMoi && !lanDau) thongBao('🏅 Huy hiệu mới: <b>' + moi.map(function (h) { return esc(h[2]); }).join(', ') + '</b>');
      ghiLs(KHOA_HH, daThay.concat(moi.map(function (h) { return h[0]; })));
    } else if (lanDau) ghiLs(KHOA_HH, []);
  }

  /* ---------------- khoi dong ---------------- */
  (function () {
    veTro();
    if (!A) {
      $('vhNv').hidden = true;
      $('vhKhach').hidden = false;
      return;
    }
    var viec = [
      api('GET', '/api/vui-hoc').then(function (d) { NV = d; veNv(); }).catch(function (e) {
        if (e.status === 401) { $('vhNv').hidden = true; $('vhKhach').hidden = false; A = null; return; }
        NV = null; veNv();
      }),
      lay('/api/moi-ngay').then(function (d) { D.mn = d; }),
      lay('/api/tu-tien').then(function (d) { D.tt = d; }),
      lay('/api/the-chu').then(function (d) { D.tc = d; }),
      lay('/api/truyen').then(function (d) { D.tr = d; }),
      lay('/api/truyen/ky-moi').then(function (d) { D.kyMoi = d && d.moi ? d.moi : []; }),
      lay('/api/tiem').then(function (d) { D.tm = d; }),
      lay('/api/ho-chieu').then(function (d) { D.hc = d; }),
      lay('/api/dau/sanh').then(function (d) { D.dau = d; }),
      lay('/api/dau/thach/cho').then(function (d) { D.thach = d; }),
      lay('/api/giai-dau/toi').then(function (d) { D.gd = d; }),
      lay('/api/shadowing').then(function (d) { D.sh = d; }),
      lay('/api/thu-thach-lop').then(function (d) { D.ttl = d; })
    ];
    // ve dan dan: nhiem vu truoc, the + huy hieu khi du lieu ve
    Promise.all(viec).then(function () { veTro(); tinhHuyHieu(true); });
  })();
})();
