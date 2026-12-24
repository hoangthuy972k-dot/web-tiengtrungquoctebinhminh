/* Giải đấu tuần 每周联赛 (/giai-dau)
   Điểm = ⭐ em kiếm trong tuần (học bài, trò chơi, nhiệm vụ…). Mỗi nhóm 10–20 bạn cùng hạng, cùng mức chăm (⭐ tuần trước).
   Thêm bảng "📈 Tiến bộ nhất tuần" (so với chính em cùng kỳ tuần trước) và "Điểm đội lớp" (em đã nối tên trong lớp).
   Không có bảng xếp hạng toàn thời gian.
   Hết tuần (thứ Hai 00:00): đứng đầu nhóm lên hạng, cuối nhóm xuống hạng. Đồng → Bạc → Vàng → Ngọc.
   Máy chủ: giai-dau.js. Trang không phát âm thanh. */
(function () {
  'use strict';
  function linkDangNhap() {
    return '/?ve=' + encodeURIComponent(location.pathname + location.search + location.hash) + '#dang-nhap';
  }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var NOI = $('#gdNoi'), GIO = $('#gdGio'), GIO_SO = $('#gdGioSo'), PHU = $('#gdPhu'), HUY = $('#gdHuyTo');
  var S = { het: 0 };

  var HANG = [
    { k: 'dong', ten: 'Đồng', zh: '铜', py: 'tóng' },
    { k: 'bac', ten: 'Bạc', zh: '银', py: 'yín' },
    { k: 'vang', ten: 'Vàng', zh: '金', py: 'jīn' },
    { k: 'ngoc', ten: 'Ngọc', zh: '玉', py: 'yù' }
  ];
  var MAU = {
    dong: { nen: '#d98a4e', dam: '#a85a26', nhat: '#f3c08f' },
    bac: { nen: '#c3ccd6', dam: '#8794a3', nhat: '#eef2f6' },
    vang: { nen: '#f6c24a', dam: '#c98d12', nhat: '#fff0b8' },
    ngoc: { nen: '#5cc2a3', dam: '#2f8a6f', nhat: '#c9f0e2' }
  };
  var TD = { so: 'Sơ cấp', trung: 'Trung cấp', cao: 'Cao cấp' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function auth() {
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; }
  }
  function loiMang(e) {
    if (e && e.name === 'AbortError') throw e;
    var x = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); x.mang = true; throw x;
  }
  function goi(url) {
    var a = auth(), h = {};
    if (a) h.Authorization = 'Bearer ' + a.token;
    return fetch(url, { headers: h }).catch(loiMang).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại sau nhé.'); e.status = r.status; throw e; }
        return d;
      });
    });
  }
  function so(n) { return Number(n || 0).toLocaleString('vi-VN'); }

  // Huy chương vẽ tay: dải ruy băng + mặt tròn viền đậm + chữ Hán của hạng
  function huyChuong(k, size, mo) {
    var h = HANG.filter(function (x) { return x.k === k; })[0] || HANG[0];
    var m = MAU[h.k];
    return '<svg class="gd-huy' + (mo ? ' is-mo' : '') + '" viewBox="0 0 100 120" width="' + size + '" height="' + Math.round(size * 1.2) + '" aria-hidden="true">' +
      '<path d="M30 4 L46 50 L36 56 L20 10 Z" fill="#e2553f" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M70 4 L54 50 L64 56 L80 10 Z" fill="#7656c2" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="78" r="36" fill="' + m.nen + '" stroke="#2b1d3a" stroke-width="5"/>' +
      '<circle cx="50" cy="78" r="26" fill="' + m.nhat + '" stroke="' + m.dam + '" stroke-width="4" stroke-dasharray="5 4"/>' +
      '<path d="M28 64 Q34 52 46 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
      '<text x="50" y="91" text-anchor="middle" font-family="Noto Serif SC, serif" font-weight="900" font-size="34" fill="' + m.dam + '">' + h.zh + '</text>' +
      '</svg>';
  }

  /* ───────── đếm ngược ───────── */
  function conLai(giay) {
    giay = Math.max(0, Math.round(giay));
    var ng = Math.floor(giay / 86400), g = Math.floor((giay % 86400) / 3600), p = Math.floor((giay % 3600) / 60);
    if (ng > 0) return ng + ' ngày ' + g + ' giờ';
    if (g > 0) return g + ' giờ ' + p + ' phút';
    return Math.max(1, p) + ' phút';
  }
  function nhipGio() {
    if (!S.het) return;
    var giay = (S.het - Date.now()) / 1000;
    if (giay <= 0) { S.het = 0; GIO.hidden = true; setTimeout(tai, 3000); return; }
    GIO.hidden = false;
    GIO_SO.textContent = conLai(giay);
  }
  setInterval(nhipGio, 20000);

  /* ───────── vẽ ───────── */
  function htmlBac(cur) {
    return '<section class="gd-the"><h2>4 hạng của giải đấu</h2><ol class="gd-bac">' +
      HANG.map(function (h, i) {
        return '<li class="' + (i === cur ? 'is-nay' : '') + (cur != null && i > cur ? ' is-chua' : '') + '">' +
          huyChuong(h.k, 46, cur != null && i > cur) +
          '<b>' + h.ten + '</b><span><span lang="zh-CN" class="zh">' + h.zh + '</span> <i>' + h.py + '</i></span>' +
          (i === cur ? '<em>Em đang ở đây</em>' : '') + '</li>';
      }).join('') + '</ol></section>';
  }
  function htmlLuat(l) {
    l = l || { nhomMin: 10, nhomMax: 20, lenToiDa: 5, xuongToiDa: 5, lenToiThieu: 20 };
    return '<details class="gd-the gd-luat"><summary>Luật chơi</summary><ul>' +
      '<li>Điểm là số ⭐ em kiếm trong tuần — học bài, ôn từ, trò chơi, nhiệm vụ hằng ngày đều được tính.</li>' +
      '<li>Kiếm ⭐ đầu tiên trong tuần là em vào một nhóm nhỏ ' + (l.nhomMin || 10) + '–' + l.nhomMax + ' bạn cùng hạng, chăm gần bằng em (theo số ⭐ tuần trước). Em ở nhóm đó đến hết tuần.</li>' +
      '<li>📈 Tiến bộ nhất tuần: so ⭐ tuần này với chính em cùng kỳ tuần trước — ai cũng có cơ hội đứng đầu.</li>' +
      '<li>Học sinh lớp của cô (đã chọn tên mình trong lớp) góp ⭐ vào điểm đội lớp: trung bình ⭐ mỗi bạn trong tuần.</li>' +
      '<li>Hết tuần (thứ Hai 0 giờ): ' + l.lenToiDa + ' bạn đầu nhóm lên hạng (cần ít nhất ' + l.lenToiThieu + ' ⭐), ' + l.xuongToiDa + ' bạn cuối nhóm xuống hạng. Nhóm ít người thì số bạn lên/xuống ít hơn.</li>' +
      '<li>Tuần nào em nghỉ thì em giữ nguyên hạng, không bị trừ.</li>' +
      '</ul></details>';
  }
  function veKhach() {
    HUY.innerHTML = huyChuong('vang', 92);
    NOI.innerHTML = '<section class="gd-the gd-giua">' +
      '<p class="gd-to">Em đăng nhập để vào giải đấu tuần nhé!</p>' +
      '<p>Mỗi tuần em thi đua ⭐ với các bạn cùng hạng. Đứng đầu nhóm thì lên hạng: Đồng → Bạc → Vàng → Ngọc.</p>' +
      '<a class="gd-nut is-chinh" href="' + linkDangNhap() + '">Đăng nhập</a></section>' + htmlBac(null) + htmlLuat(null);
  }
  function veLoi(msg) {
    NOI.innerHTML = '<section class="gd-the gd-giua"><p class="gd-to">' + esc(msg) + '</p>' +
      '<button type="button" class="gd-nut" id="gdThuLai">Thử lại</button></section>';
    $('#gdThuLai').addEventListener('click', tai);
  }
  function htmlKetQua(k) {
    if (!k) return '';
    var lop = k.di === 'len' ? 'is-len' : k.di === 'xuong' ? 'is-xuong' : '';
    var to = k.di === 'len' ? 'Tuần trước em lên hạng ' + esc(k.sau) + '!'
      : k.di === 'xuong' ? 'Tuần trước em xuống hạng ' + esc(k.sau) + '.'
        : 'Tuần trước em giữ hạng ' + esc(k.sau) + '.';
    var phu = 'Hạng ' + k.hang + '/' + k.soNguoi + ' trong nhóm với ' + so(k.sao) + ' ⭐.' +
      (k.di === 'xuong' ? ' Tuần này cố gắng lấy lại nhé, em làm được mà!' : k.di === 'len' ? ' Giỏi quá!' : '');
    return '<section class="gd-the gd-kq ' + lop + '">' + huyChuong(k.sauK, 52) +
      '<div><p class="gd-to">' + to + '</p><p class="gd-nho">' + phu + '</p></div></section>';
  }
  function htmlEm(d) {
    var dongLen;
    if (d.tierSo >= 3) dongLen = 'Em đang ở hạng cao nhất — giữ vững vị trí đầu nhóm nhé!';
    else if (!d.hang) dongLen = 'Em chưa có ⭐ nào tuần này. Kiếm ⭐ đầu tiên là em vào nhóm ngay.';
    else if (d.canLen > 0) dongLen = 'Thêm <b>' + so(d.canLen) + ' ⭐</b> nữa là em vào vùng lên hạng ' + esc(HANG[d.tierSo + 1].ten) + '.';
    else dongLen = 'Em đang trong vùng lên hạng ' + esc(HANG[d.tierSo + 1].ten) + '. Giữ vững đến hết tuần nhé!';
    return '<section class="gd-the"><div class="gd-so3">' +
      '<div class="is-chinh"><b>' + so(d.saoTuan) + '</b><span>⭐ tuần này</span></div>' +
      '<div><b>' + (d.hang ? d.hang + '<small>/' + d.soNguoi + '</small>' : '–') + '</b><span>hạng trong nhóm</span></div>' +
      '<div><b>' + esc(d.tierTen) + '</b><span>hạng hiện tại</span></div>' +
      '</div><p class="gd-du' + (d.hang && d.canLen === 0 ? ' is-ok' : '') + '">' + dongLen + '</p>' +
      (!d.hang ? '<div class="gd-hai-nut"><a class="gd-nut is-chinh" href="/#hom-nay">Học bài</a><a class="gd-nut" href="/game">Sân chơi chữ Hán</a></div>' : '') +
      '</section>';
  }
  function htmlNhom(d) {
    var n = d.nhom;
    if (!n) return '';
    var dong = [];
    var daVachLen = false, daVachXuong = false;
    n.rows.forEach(function (r, i) {
      if (r.vung === 'xuong' && !daVachXuong) { daVachXuong = true; dong.push('<li class="gd-vach is-xuong" aria-hidden="true"><span>Vùng xuống hạng</span></li>'); }
      dong.push('<li class="gd-dong' + (r.la ? ' is-em' : '') + (r.vung ? ' is-' + r.vung : '') + '">' +
        '<span class="gd-so">' + r.hang + '</span>' +
        '<span class="gd-ten">' + esc(r.ten) + (r.la ? ' <em>(em)</em>' : '') + '</span>' +
        '<span class="gd-sao">' + so(r.sao) + ' ⭐</span></li>');
      if (r.vung === 'len' && (!n.rows[i + 1] || n.rows[i + 1].vung !== 'len') && !daVachLen) {
        daVachLen = true;
        dong.push('<li class="gd-vach is-len" aria-hidden="true"><span>▲ Vùng lên hạng</span></li>');
      }
    });
    var nhan = n.mucTen ? 'Mức ' + n.mucTen.toLowerCase() : (TD[n.trinhDo] || '');
    return '<section class="gd-the"><h2>Nhóm ' + esc(d.tierTen) + ' ' + n.so + ' <span class="gd-nhan">' + esc(nhan) + (nhan ? ' · ' : '') + n.rows.length + ' bạn</span></h2>' +
      '<ol class="gd-bang">' + dong.join('') + '</ol>' +
      '<p class="gd-nho">Nhóm gồm các bạn cùng hạng, chăm gần bằng em. Nhóm thêm bạn mới trong tuần khi các bạn kiếm ⭐ đầu tiên (tối đa ' + d.luat.nhomMax + ' bạn).</p></section>';
  }
  // 📈 Tiến bộ nhất tuần — so với chính em cùng kỳ tuần trước
  function htmlTienBo(d) {
    var t = d.tienBo;
    if (!t) return '';
    var dongTb = function (r) {
      return '<li class="gd-dong' + (r.la ? ' is-em' : '') + '"><span class="gd-so">' + r.hang + '</span>' +
        '<span class="gd-ten">' + esc(r.ten) + (r.la ? ' <em>(em)</em>' : '') + '<small class="gd-tb-phu">' + so(r.cungKy) + ' → ' + so(r.nay) + ' ⭐</small></span>' +
        '<span class="gd-sao gd-tang">+' + so(r.tang) + ' ⭐</span></li>';
    };
    var coEm = t.rows.some(function (r) { return r.la; });
    var em;
    if (!t.em) em = '<p class="gd-nho">Tuần trước em chưa có ⭐ nên tuần này chưa so được. Học đều tuần này, tuần sau em sẽ có mặt ở bảng này nhé!</p>';
    else if (t.em.tang > 0) em = coEm ? '' : '<p class="gd-du">Em đang <b>+' + so(t.em.tang) + ' ⭐</b> so với cùng kỳ tuần trước (hạng tiến bộ ' + t.em.hang + '). Thêm chút nữa là vào bảng!</p>';
    else em = '<p class="gd-du">Cùng kỳ tuần trước em có ' + so(t.em.cungKy) + ' ⭐, tuần này ' + so(t.em.nay) + ' ⭐. Thêm <b>' + so(1 - t.em.tang) + ' ⭐</b> là em tiến bộ hơn chính mình rồi!</p>';
    return '<section class="gd-the gd-tb"><h2>📈 Tiến bộ nhất tuần <span class="gd-nhan"><span lang="zh-CN" class="zh">进步之星</span> · so với chính mình</span></h2>' +
      (t.rows.length ? '<ol class="gd-bang">' + t.rows.map(dongTb).join('') + '</ol>' : '<p class="gd-nho">Chưa bạn nào vượt cùng kỳ tuần trước. Em là người đầu tiên nhé!</p>') +
      em + '<p class="gd-nho">So ⭐ tuần này với ⭐ tuần trước tính đến cùng ngày (' + t.soNgay + '/7 ngày).</p></section>';
  }
  // Điểm đội lớp — trung bình ⭐ tuần này của các bạn đã chọn tên trong lớp
  function htmlDoiLop(d) {
    var l = d.doiLop;
    if (!l || !l.ds || !l.ds.length) return '';
    var cua = l.ds.filter(function (x) { return x.la; })[0];
    return '<section class="gd-the gd-doi"><h2>🏮 Điểm đội lớp <span class="gd-nhan">trung bình ⭐ mỗi bạn tuần này</span></h2>' +
      '<ol class="gd-bang">' + l.ds.map(function (x) {
        return '<li class="gd-dong' + (x.la ? ' is-em' : '') + '"><span class="gd-so">' + x.hang + '</span>' +
          '<span class="gd-ten">' + esc(x.ten) + (x.la ? ' <em>(lớp em)</em>' : '') + '<small class="gd-tb-phu">' + x.hoc + '/' + x.so + ' bạn đã học tuần này</small></span>' +
          '<span class="gd-sao">' + so(x.tb) + ' ⭐</span></li>';
      }).join('') + '</ol>' +
      (cua ? '<p class="gd-nho">Em góp ' + so(cua.em) + ' ⭐ cho đội. Rủ bạn cùng lớp học thêm 5 phút là điểm đội tăng ngay!</p>' : '') + '</section>';
  }
  function ve(d) {
    S.het = Date.now() + d.conGiay * 1000;
    nhipGio();
    HUY.innerHTML = huyChuong(d.tier, 92);
    PHU.textContent = 'Tuần ' + d.nhanTuan + ' · em đang ở hạng ' + d.tierTen + '.';
    NOI.innerHTML = htmlKetQua(d.ketQuaTuanTruoc) + htmlEm(d) + htmlNhom(d) + htmlTienBo(d) + htmlDoiLop(d) + htmlBac(d.tierSo) + htmlLuat(d.luat);
  }
  function tai() {
    if (!auth()) { veKhach(); return; }
    goi('/api/giai-dau').then(ve).catch(function (e) {
      if (e.status === 401) { veKhach(); return; }
      veLoi(e.message || 'Có lỗi, em thử lại sau nhé.');
    });
  }
  tai();
})();
