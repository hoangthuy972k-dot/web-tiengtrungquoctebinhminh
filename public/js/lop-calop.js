/* Choi ca lop qua ma QR — man chieu (Che do lop hoc). May chu: live.js (phong kieu 'vui' va 'bingo'), hoc sinh vao /ca-lop.
   Bon tro (window.LopCaLop.mo({ game, layCau, toiDa, layTu, nhan })):
   - 'nien'  Duoi Nien thu 赶年兽: ca lop tu lam cau tren dien thoai, moi cau dung = mot qua phao no vao Nien thu (dung lien = phao to),
             sai = Nien thu hoi mau. Duoi het mau truoc khi het gio la ca lop thang.
   - 'tranh' Tranh bi an 神秘图画: anh chup that (Pixabay) che 20 manh; moi cau dung cua bat ky ban nao mo 1 manh. Ban nao doan duoc bam
             "Em doan duoc!" tren dien thoai -> ten hien o day theo thu tu, co goi ban noi to bang tieng Trung roi bam Dung / Chua dung.
   - 'dat'   Chiem dat theo to 占领地盘: ban do 8×5 o; dung = +1 sao, 1 sao chiem o trong, 2 sao gianh o cua to khac.
   - 'bingo' Bingo chu Han 汉字宾果: moi dien thoai mot bang 3×3 / 4×4 tu bai dang chon; man chieu goi tu (doc / nghia / chu), em cham o.
   layCau(n) -> Promise<[cau]> (ngan hang Kiem tra bai cu, nhu Cuoc dua); layTu() -> Promise<[{zh, py, vn}]> (tu vung cac bai dang chon). */
(function () {
  'use strict';
  var PREF = 'hyv_calop_pref';
  var MAU_TO = ['#e4572e', '#2e86de', '#2f9e5a', '#e0a400'];
  var GAME = {
    nien: { ic: '🧨', ten: 'Đuổi Niên thú', zh: '赶年兽', luat: '✅ Đúng = 1 quả pháo nổ vào Niên thú (đúng liền từ câu thứ 3: pháo to, mất 2 máu) · ❌ Sai = Niên thú hồi 1 máu · Đuổi hết máu trước khi hết giờ là cả lớp thắng!' },
    tranh: { ic: '🖼️', ten: 'Tranh bí ẩn', zh: '神秘图画', luat: '✅ Mỗi câu đúng của bất kỳ bạn nào mở 1 mảnh tranh · 🙋 Đoán được thì bấm “Em đoán được!” — cô gọi tên, em nói to bằng tiếng Trung. Đoán đúng +1000 điểm.' },
    dat: { ic: '🗺️', ten: 'Chiếm đất theo tổ', zh: '占领地盘', luat: '✅ Đúng = +1 ⭐ · 1 ⭐ chiếm ô trống, 2 ⭐ giành ô của tổ khác · 🛡️ ô vừa bị chiếm có khiên 8 giây · Hết giờ, tổ nhiều ô nhất thắng.' },
    bingo: { ic: '🎯', ten: 'Bingo chữ Hán', zh: '汉字宾果', luat: 'Mỗi bạn một bảng chữ Hán khác nhau (không pinyin). Cô gọi từ, em chạm đúng chữ. Chạm chữ chưa gọi bị khoá 3 giây. Đủ một hàng ngang, dọc hoặc chéo = BINGO!' }
  };
  var S = { built: false, game: 'nien', room: null, poll: 0, info: null, pha: 'sanh', so: 20, phut: 5, muc: 'vua', soTo: 2, bgN: 4, bgKieu: 'nghe', tuDong: 0,
    sound: true, layCau: null, layTu: null, tu: [], dsKy: '', su: 0, tranhId: 0, hen: 0, goiLuc: 0, bgCu: null };
  var root;
  function $(sel) { return root.querySelector(sel); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function docLS(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function ghiLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo qua */ } }
  function maDep(ma) { return String(ma).replace(/(\d{3})(\d{3})/, '$1 $2'); }
  function mmss(ms) { var g = Math.ceil(ms / 1000); return Math.floor(g / 60) + ':' + ('0' + (g % 60)).slice(-2); }
  function qrSvg(link) {
    try { var g = window.qrcode(0, 'M'); g.addData(link); g.make(); return g.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); }
    catch (e) { return ''; }
  }
  function linkVao() { return location.origin + '/ca-lop?ma=' + S.room.ma; }
  function tenTo(i) { return 'Tổ ' + (i + 1); }
  function mauTo(i) { return MAU_TO[i % 4]; }
  function docZh(t) {
    try {
      if (!window.speechSynthesis || !t) return;
      var u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = 0.8;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { /* bo qua */ }
  }

  /* am thanh nho (tong hop, khong tai tep) */
  var ac = null;
  function tone(f, dur, type, vol, delay) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var t0 = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + 0.03);
    } catch (e) { /* bo qua */ }
  }
  function sndNo(to) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var n = Math.floor(ac.sampleRate * (to ? 0.5 : 0.22)), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, to ? 2 : 3);
      var src = ac.createBufferSource(), g = ac.createGain();
      src.buffer = b; g.gain.value = to ? 0.5 : 0.28; src.connect(g); g.connect(ac.destination); src.start();
    } catch (e) { /* bo qua */ }
  }
  function sndVao() { tone(660, 0.08); tone(990, 0.12, 'triangle', 0.1, 0.06); }
  function sndHoi() { tone(330, 0.15, 'sawtooth', 0.06); tone(262, 0.2, 'sawtooth', 0.06, 0.12); }
  function sndThang() { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.3, 'triangle', 0.16, i * 0.14); }); }
  function sndGoi() { tone(880, 0.1, 'sine', 0.12); tone(1175, 0.18, 'sine', 0.1, 0.1); }
  function sndChiem() { tone(520, 0.08, 'square', 0.06); tone(780, 0.1, 'square', 0.06, 0.07); }

  function api(method, path, body) {
    var r = S.room;
    var url = '/api/live/' + (path === 'tao' ? 'tao' : r.ma + '/' + path) + (method === 'GET' ? '?khoa=' + encodeURIComponent(r.khoa) : '');
    return fetch(url, {
      method: method, headers: method === 'GET' ? {} : { 'Content-Type': 'application/json' },
      body: method === 'GET' ? undefined : JSON.stringify(Object.assign({ khoa: r ? r.khoa : '' }, body || {})), cache: 'no-store'
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (d) { if (!res.ok) throw new Error(d.error || 'Lỗi kết nối'); return d; });
    });
  }

  function dung() {
    root = document.createElement('section');
    root.className = 'lcl';
    root.hidden = true;
    root.innerHTML = '<header class="lcl-bar"><span class="lcl-tit" id="lclTit"></span><span class="lcl-nhan" id="lclNhan"></span>' +
      '<span class="lcl-gian"></span><span class="lcl-dong-ho" id="lclGio" hidden></span><button type="button" class="lcl-nut-nho" data-act="tieng" id="lclTieng">🔊</button>' +
      '<button type="button" class="lcl-nut-nho" data-act="full">⛶ Toàn màn hình</button><button type="button" class="lcl-nut-nho" data-act="dong">✕ Đóng</button></header>' +
      '<div class="lcl-man" id="lclMan"></div>';
    document.body.appendChild(root);
    root.addEventListener('click', bam);
    document.addEventListener('keydown', phim);
    S.built = true;
  }
  function phim(e) {
    if (root.hidden || e.target.closest('input, textarea, select')) return;
    if (S.game === 'bingo' && S.pha === 'choi' && (e.code === 'Space' || e.key === 'Enter')) { e.preventDefault(); goiTu(); }
  }
  function bam(e) {
    var b = e.target.closest('[data-act], [data-phut], [data-muc], [data-soto], [data-bgn], [data-bgk], [data-tudong], [data-cham]');
    if (!b || b.disabled) return;
    if (b.hasAttribute('data-phut')) { S.phut = +b.getAttribute('data-phut'); luu(); veSanh(); return; }
    if (b.hasAttribute('data-muc')) { S.muc = b.getAttribute('data-muc'); luu(); veSanh(); return; }
    if (b.hasAttribute('data-bgk')) { S.bgKieu = b.getAttribute('data-bgk'); luu(); if (S.pha === 'sanh') veSanh(); else veBingo(); return; }
    if (b.hasAttribute('data-soto')) { S.soTo = +b.getAttribute('data-soto'); luu(); dongPhong(); moPhong(); return; }
    if (b.hasAttribute('data-bgn')) { S.bgN = +b.getAttribute('data-bgn'); luu(); dongPhong(); moPhong(); return; }
    if (b.hasAttribute('data-tudong')) { S.tuDong = +b.getAttribute('data-tudong'); luu(); veBingo(); return; }
    if (b.hasAttribute('data-cham')) { chamGio(b.getAttribute('data-cham'), b.getAttribute('data-dung') === '1', b); return; }
    var a = b.getAttribute('data-act');
    if (a === 'dong') dong();
    else if (a === 'full') { try { if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen(); } catch (er) { /* bo qua */ } }
    else if (a === 'tieng') { S.sound = !S.sound; luu(); $('#lclTieng').textContent = S.sound ? '🔊' : '🔇'; }
    else if (a === 'batdau') batDau(b);
    else if (a === 'ketthuc') ketThuc();
    else if (a === 'moi') { dongPhong(); moPhong(); }
    else if (a === 'goi') goiTu();
    else if (a === 'docLai') { var c = S.bgCu; if (c) docZh(c.zh); }
    else if (a === 'tranhLo') lenhTranh({ lenh: 'tranh-lo' });
    else if (a === 'tranhMoi') lenhTranh({ lenh: 'tranh-moi' });
  }
  function luu() { ghiLS(PREF, { so: S.so, phut: S.phut, muc: S.muc, soTo: S.soTo, bgN: S.bgN, bgKieu: S.bgKieu, tuDong: S.tuDong, sound: S.sound }); }

  /* ---------------- phong ---------------- */
  function moPhong() {
    S.pha = 'sanh'; S.info = null; S.dsKy = ''; S.su = 0; S.tranhId = 0; S.bgCu = null; S.goiLuc = 0;
    $('#lclMan').innerHTML = '<p class="lcl-cho">Đang mở phòng…</p>';
    $('#lclGio').hidden = true;
    S.room = { ma: '', khoa: '' };
    var than = S.game === 'bingo'
      ? (S.tu.length ? Promise.resolve(S.tu) : S.layTu()).then(function (tu) {
        S.tu = tu || [];
        return { kieu: 'bingo', n: S.bgN, tu: S.tu.slice().sort(function () { return Math.random() - 0.5; }).slice(0, S.bgN === 3 ? 15 : 24).map(function (x) { return { zh: x.zh, py: x.py || '', vn: x.vn || '' }; }) };
      })
      : Promise.resolve({ kieu: 'vui', game: S.game, to: S.game === 'dat' ? [0, 1, 2, 3].slice(0, S.soTo).map(tenTo) : undefined, mau: S.game === 'dat' ? MAU_TO.slice(0, S.soTo) : undefined });
    return than.then(function (body) {
      return fetch('/api/live/tao', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || 'Lỗi kết nối'); return d; }); });
    }).then(function (d) {
      S.room = { ma: d.ma, khoa: d.khoa };
      veSanh();
      S.poll = setInterval(tai, 1300);
      tai();
    }).catch(function (e) { $('#lclMan').innerHTML = '<p class="lcl-cho">Chưa mở được phòng: ' + esc(e.message) + '</p>'; S.room = null; });
  }
  function dongPhong() {
    clearInterval(S.poll); clearTimeout(S.hen);
    if (S.room && S.room.ma && S.pha !== 'het') api('POST', 'xong').catch(function () { /* bo qua */ });
    S.room = null;
  }
  function tai() {
    if (!S.room || !S.room.ma) return;
    api('GET', 'gv').then(function (d) {
      var cu = S.info;
      S.info = d;
      if (S.pha === 'sanh') {
        var ky = d.ds.map(function (x) { return x.pid + ':' + x.to; }).join(',');
        if (ky !== S.dsKy) { if (cu && d.ds.length > cu.ds.length) sndVao(); S.dsKy = ky; veDsSanh(); }
        return;
      }
      if (S.pha !== 'choi') return;
      if (d.pha === 'het') { veHet(); return; }
      if (S.game === 'bingo') veBingo(); else veChoi();
    }).catch(function () { /* mang chap chon: lan sau thu lai */ });
  }

  /* ---------------- sanh cho ---------------- */
  function nhomNut(ten, ds, attr, chon) {
    return '<div class="lcl-chon"><span>' + ten + '</span>' + ds.map(function (x) {
      return '<button type="button" ' + attr + '="' + x[0] + '" class="' + (String(chon) === String(x[0]) ? 'on' : '') + '">' + x[1] + '</button>';
    }).join('') + '</div>';
  }
  function veSanh() {
    var g = GAME[S.game], link = linkVao(), co = S.info && S.info.ds && S.info.ds.length;
    var chon = '';
    if (S.game === 'bingo') {
      chon += nhomNut('Bảng', [[3, '3×3'], [4, '4×4']], 'data-bgn', S.tu.length >= 16 ? S.bgN : 3) +
        nhomNut('Cô gọi bằng', [['nghe', '🔊 Đọc to (nghe)'], ['nghia', '🇻🇳 Nghĩa tiếng Việt'], ['chu', '字 Chữ Hán + nghĩa']], 'data-bgk', S.bgKieu);
    } else {
      chon += '<div class="lcl-chon" id="lclSo"><span>Số câu</span>' + window.LopSoCau.html(S.so, S.max || 30) + '</div>' +
        nhomNut('Thời gian', [[3, '3 phút'], [5, '5 phút'], [7, '7 phút'], [10, '10 phút']], 'data-phut', S.phut);
      if (S.game === 'nien') chon += nhomNut('Niên thú', [['de', '🐣 Dễ'], ['vua', '🐯 Vừa'], ['kho', '🐲 Khó']], 'data-muc', S.muc);
      if (S.game === 'dat') chon += nhomNut('Số tổ', [[2, '2 tổ'], [3, '3 tổ'], [4, '4 tổ']], 'data-soto', S.soTo);
    }
    $('#lclMan').innerHTML = '<div class="lcl-sanh">' +
      '<div class="lcl-qr-the"><div class="lcl-qr">' + qrSvg(link) + '</div>' +
        '<p>Quét mã hoặc vào <b>' + esc(location.host) + '/ca-lop</b></p><p class="lcl-lb">Mã phòng</p><p class="lcl-ma">' + maDep(S.room.ma) + '</p></div>' +
      '<div class="lcl-sanh-phai">' +
        '<h2>' + g.ic + ' ' + esc(g.ten) + ' <span lang="zh">' + g.zh + '</span></h2>' +
        '<p class="lcl-luat">' + g.luat + '</p>' +
        '<div class="lcl-ds" id="lclDs"></div>' + chon +
        (co && (S.game === 'dat' || S.game === 'bingo') ? '<p class="lcl-ghi">Đổi số tổ / cỡ bảng sẽ mở phòng mới — các em quét lại mã.</p>' : '') +
        '<button type="button" class="lcl-go" data-act="batdau" id="lclGo">▶ Bắt đầu</button>' +
      '</div></div>';
    if (S.game !== 'bingo') window.LopSoCau.gan($('#lclSo'), S.max || 30, function (n) { S.so = n; luu(); });
    veDsSanh();
  }
  function veDsSanh() {
    var el = $('#lclDs');
    if (!el) return;
    var ds = S.info ? S.info.ds : [];
    if (S.game === 'dat') {
      el.innerHTML = [0, 1, 2, 3].slice(0, S.soTo).map(function (i) {
        var tv = ds.filter(function (x) { return x.to === i; });
        return '<div class="lcl-to-cot" style="--tc:' + mauTo(i) + '"><b>' + tenTo(i) + ' · ' + tv.length + '</b>' + tv.map(function (x) { return '<span>' + esc(x.ten) + '</span>'; }).join('') + '</div>';
      }).join('') + (ds.filter(function (x) { return x.to < 0; }).length ? '<p class="lcl-ghi">⏳ ' + ds.filter(function (x) { return x.to < 0; }).length + ' bạn chưa chọn tổ</p>' : '');
    } else {
      el.innerHTML = ds.length ? ds.map(function (x) { return '<span class="lcl-hs">' + esc(x.ten) + '</span>'; }).join('')
        : '<p class="lcl-cho">Chưa có bạn nào vào… Mở điện thoại quét mã QR nhé!</p>';
    }
    var go = $('#lclGo');
    if (go) { go.disabled = !ds.length; go.textContent = ds.length ? '▶ Bắt đầu (' + ds.length + ' bạn)' : '▶ Bắt đầu'; }
  }
  function batDau(b) {
    b.disabled = true;
    b.textContent = 'Đang chuẩn bị…';
    var p;
    if (S.game === 'bingo') p = api('POST', 'batdau', {});
    else {
      p = Promise.all([S.layCau(S.so), S.game === 'tranh' ? (S.tu.length ? Promise.resolve(S.tu) : S.layTu()) : Promise.resolve([])]).then(function (kq) {
        var cau = kq[0];
        if (kq[1] && kq[1].length) S.tu = kq[1];
        if (!cau || !cau.length) throw new Error('Bài đang chọn chưa có câu hỏi phù hợp.');
        S.thieu = cau.length < S.so ? cau.length : 0;
        return api('POST', 'batdau', { cau: cau, phut: S.phut, muc: S.muc, tu: S.tu.map(function (x) { return x.zh; }) });
      });
    }
    p.then(function () {
      S.pha = 'choi'; S.su = 0;
      tone(392, 0.15, 'square', 0.1); tone(587, 0.3, 'square', 0.12, 0.18);
      if (S.game === 'bingo') { khungBingo(); veBingo(); } else { khungChoi(); }
      tai();
    }).catch(function (e) { b.disabled = false; b.textContent = '▶ Bắt đầu'; alert(e.message); });
  }

  /* ---------------- dang choi (nien / tranh / dat) ---------------- */
  function khungChoi() {
    var g = GAME[S.game], giua = '';
    if (S.game === 'nien') giua = '<div class="lcl-nien" id="lclNien"><div class="lcl-mau"><span lang="zh">年兽</span><span class="lcl-mau-thanh"><i id="lclMauI"></i></span><b id="lclMauSo"></b></div>' +
      '<div class="lcl-san" id="lclSan">' + svgNien() + '</div></div>';
    if (S.game === 'tranh') giua = '<div class="lcl-tranh"><div class="lcl-tr-khung" id="lclTrKhung"><img id="lclTrAnh" alt=""><div class="lcl-tr-luoi" id="lclTrLuoi"></div>' +
      '<div class="lcl-tr-dap" id="lclTrDap" hidden></div></div><p class="lcl-tr-dem" id="lclTrDem"></p></div>';
    if (S.game === 'dat') giua = '<div class="lcl-dat"><div class="lcl-ban" id="lclBan"></div></div>';
    $('#lclMan').innerHTML = '<div class="lcl-choi lcl-choi-' + S.game + '">' + giua +
      '<aside class="lcl-ben">' +
        '<div class="lcl-ben-qr">' + qrSvg(linkVao()) + '<span>Vào muộn? Mã <b>' + maDep(S.room.ma) + '</b></span></div>' +
        (S.game === 'tranh' ? '<div class="lcl-ben-h">🙋 Giơ tay đoán tranh</div><div class="lcl-gio-ds" id="lclGioDs"></div>' +
          '<div class="lcl-tr-nut"><button type="button" class="lcl-nut2" data-act="tranhLo">👁 Mở hết tranh</button><button type="button" class="lcl-nut2" data-act="tranhMoi">➡️ Tranh tiếp</button></div>' : '') +
        (S.game === 'dat' ? '<div class="lcl-ben-h">🏳️ Đất của các tổ</div><div class="lcl-to-bang" id="lclToBang"></div>' : '') +
        '<div class="lcl-ben-h">📣 Diễn biến</div><div class="lcl-tin" id="lclTin"></div>' +
        (S.thieu ? '<p class="lcl-ghi">ℹ️ Bài này chỉ có ' + S.thieu + ' câu (cô chọn ' + S.so + ')</p>' : '') +
        '<button type="button" class="lcl-go lcl-go-nho" data-act="ketthuc">🏁 Kết thúc</button>' +
      '</aside></div>';
    $('#lclTit').innerHTML = g.ic + ' ' + esc(g.ten) + ' <span lang="zh">' + g.zh + '</span>';
  }
  function veGio(v) {
    var el = $('#lclGio');
    el.hidden = !v.conLai;
    el.textContent = '⏱ ' + mmss(v.conLai || 0);
    el.classList.toggle('gap', v.conLai > 0 && v.conLai < 30000);
  }
  function tinMoi(v) {
    var moi = (v.su || []).filter(function (x) { return x.id > S.su; }).reverse();
    if (v.su && v.su.length) S.su = Math.max(S.su, v.su[0].id);
    return moi;
  }
  function veChoi() {
    var d = S.info, v = d.vui || {};
    veGio(v);
    var moi = tinMoi(v);
    if (S.game === 'nien') veNien(v, moi);
    if (S.game === 'tranh') veTranh(v, moi);
    if (S.game === 'dat') veDat(v, moi);
    var tin = (v.su || []).slice(0, 7).map(function (x) { return '<p>' + esc(dongTin(x, v)) + '</p>'; }).join('');
    $('#lclTin').innerHTML = tin || '<p>Các bạn đang trả lời…</p>';
  }
  function dongTin(x, v) {
    if (x.loai === 'no') return '🧨 ' + x.ten + ' bắn trúng!';
    if (x.loai === 'to') return '💥 ' + x.ten + ' pháo to −2!';
    if (x.loai === 'hoi') return '😈 Niên thú hồi máu (' + x.ten + ' trả lời sai)';
    if (x.loai === 'mo') return '🧩 ' + x.ten + ' mở 1 mảnh';
    if (x.loai === 'doan') return '🎉 ' + x.ten + ' đoán đúng tranh!';
    if (x.loai === 'chiem') return '🚩 ' + x.ten + ' chiếm 1 ô cho ' + (v.to ? v.to[x.to] : '');
    if (x.loai === 'gianh') return '⚔️ ' + x.ten + ' giành 1 ô của ' + (v.to ? v.to[x.cu] : '');
    return x.ten || '';
  }

  /* Nien thu — hinh ve tay (SVG goc cua trang): than tron do, sung vang, bom long nhon, mat to */
  function svgNien() {
    return '<svg class="lcl-thu" id="lclThu" viewBox="0 0 320 300" aria-label="Niên thú" role="img">' +
      '<g class="lcl-thu-than">' +
        '<g fill="#f2b134" stroke="#2b1d14" stroke-width="5" stroke-linejoin="round">' +
          '<path d="M96 70 L70 12 L120 52 Z"/><path d="M224 70 L250 12 L200 52 Z"/></g>' +
        '<g fill="#ff922b" stroke="#2b1d14" stroke-width="5" stroke-linejoin="round">' +
          '<path d="M40 150 L8 128 L44 118 L22 84 L64 92 L60 52 L98 72 L118 38 L142 66 L160 30 L178 66 L202 38 L222 72 L260 52 L256 92 L298 84 L276 118 L312 128 L280 150 L310 176 L270 182 L284 220 L240 206 Z"/></g>' +
        '<ellipse cx="160" cy="168" rx="112" ry="100" fill="#d63a2f" stroke="#2b1d14" stroke-width="6"/>' +
        '<ellipse cx="160" cy="214" rx="66" ry="40" fill="#f7c873" stroke="#2b1d14" stroke-width="4"/>' +
        '<g class="lcl-thu-mat"><circle cx="118" cy="140" r="30" fill="#fff" stroke="#2b1d14" stroke-width="5"/><circle cx="202" cy="140" r="30" fill="#fff" stroke="#2b1d14" stroke-width="5"/>' +
          '<circle class="lcl-thu-con" cx="124" cy="146" r="13" fill="#2b1d14"/><circle class="lcl-thu-con" cx="196" cy="146" r="13" fill="#2b1d14"/>' +
          '<circle cx="128" cy="141" r="4" fill="#fff"/><circle cx="200" cy="141" r="4" fill="#fff"/></g>' +
        '<path d="M84 104 L148 120" stroke="#2b1d14" stroke-width="9" stroke-linecap="round"/><path d="M236 104 L172 120" stroke="#2b1d14" stroke-width="9" stroke-linecap="round"/>' +
        '<path class="lcl-thu-mieng" d="M112 196 Q160 236 208 196 Q160 214 112 196 Z" fill="#7a1410" stroke="#2b1d14" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M128 202 L136 222 L144 207 Z M176 207 L184 222 L192 202 Z" fill="#fff" stroke="#2b1d14" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="84" cy="186" r="12" fill="#ff8a8a" opacity=".6"/><circle cx="236" cy="186" r="12" fill="#ff8a8a" opacity=".6"/>' +
        '<g fill="#d63a2f" stroke="#2b1d14" stroke-width="5"><ellipse cx="112" cy="268" rx="30" ry="16"/><ellipse cx="208" cy="268" rx="30" ry="16"/></g>' +
      '</g></svg>';
  }
  function veNien(v, moi) {
    var pt = v.mau ? Math.max(0, Math.round(100 * v.hp / v.mau)) : 100;
    $('#lclMauI').style.width = pt + '%';
    $('#lclMauSo').textContent = v.hp + '/' + v.mau;
    var thu = $('#lclThu');
    thu.classList.toggle('yeu', pt <= 30);
    moi.slice(-10).forEach(function (x, k) {
      setTimeout(function () {
        if (x.loai === 'hoi') { sndHoi(); hieuHoi(); return; }
        var to = x.loai === 'to';
        sndNo(to); phao(to, x.ten);
        thu.classList.remove('bi-danh'); void thu.getBoundingClientRect(); thu.classList.add('bi-danh');
      }, k * 260);
    });
  }
  function phao(to, ten) {
    var san = $('#lclSan');
    if (!san) return;
    var x = 22 + Math.random() * 56, y = 20 + Math.random() * 50;
    var el = document.createElement('div');
    el.className = 'lcl-phao' + (to ? ' to' : '');
    el.style.left = x + '%'; el.style.top = y + '%';
    var n = to ? 18 : 10, h = '';
    for (var i = 0; i < n; i++) {
      var g = (i / n) * Math.PI * 2, r = (to ? 110 : 64) * (0.7 + Math.random() * 0.5);
      h += '<i style="--dx:' + Math.round(Math.cos(g) * r) + 'px;--dy:' + Math.round(Math.sin(g) * r) + 'px;--c:' + ['#ffd43b', '#ff6b6b', '#fff3bf', '#ff922b'][i % 4] + '"></i>';
    }
    el.innerHTML = h + '<b>' + (to ? '💥' : '🧨') + '</b><span>' + esc(ten) + '</span>';
    san.appendChild(el);
    setTimeout(function () { el.remove(); }, 1300);
  }
  function hieuHoi() {
    var san = $('#lclSan');
    if (!san) return;
    var el = document.createElement('div');
    el.className = 'lcl-hoi';
    el.textContent = '+1 ❤';
    el.style.left = (35 + Math.random() * 30) + '%';
    san.appendChild(el);
    setTimeout(function () { el.remove(); }, 1200);
  }

  /* Tranh bi an */
  function veTranh(v, moi) {
    var t = v.tranh;
    if (!t) return;
    if (t.id !== S.tranhId) {
      S.tranhId = t.id;
      $('#lclTrAnh').src = t.src;
      var h = '';
      for (var k = 0; k < t.o; k++) h += '<i data-k="' + k + '"><span>' + (k + 1) + '</span></i>';
      $('#lclTrLuoi').innerHTML = h;
      S.trMo = 0; S.trXong = false;
    }
    var mo = t.xong ? t.o : t.mo;
    if (mo !== S.trMo) {
      var ds = t.xong ? Array.apply(null, Array(t.o)).map(function (_, i) { return i; }) : t.thuTu.slice(0, mo);
      ds.forEach(function (k) { var el = $('#lclTrLuoi').querySelector('[data-k="' + k + '"]'); if (el && !el.classList.contains('mo')) el.classList.add('mo'); });
      if (mo > S.trMo && !t.xong) tone(700 + mo * 15, 0.12, 'triangle', 0.1);
      S.trMo = mo;
    }
    var dap = $('#lclTrDap');
    if (t.xong && !S.trXong) {
      S.trXong = true;
      dap.innerHTML = '<b lang="zh">' + esc(t.zh) + '</b><span>' + esc(t.py) + ' · ' + esc(t.vn) + '</span>' + (t.ai ? '<small>🎉 ' + esc(t.ai) + ' đoán đúng! +1000</small>' : '<small>Chưa bạn nào đoán ra — tranh tiếp nhé!</small>');
      dap.hidden = false;
      if (t.ai) sndThang();
      docZh(t.zh);
    }
    if (!t.xong) dap.hidden = true;
    $('#lclTrDem').innerHTML = 'Đã mở <b>' + mo + '/' + t.o + '</b> mảnh · Cả lớp đoán được <b>' + (v.soDoan || 0) + '</b> tranh' +
      (t.trongBai ? ' · 💡 Từ có trong bài đang ôn' : '');
    var cho = (t.gio || []).filter(function (g) { return !g.kq; });
    var sai = (t.gio || []).filter(function (g) { return g.kq === 'sai'; });
    $('#lclGioDs').innerHTML = t.xong ? '<p class="lcl-ghi">Tranh đã có lời giải. Bấm “Tranh tiếp”.</p>'
      : (cho.length ? cho.map(function (g, i) {
        return '<div class="lcl-gio-o' + (i === 0 ? ' dau' : '') + '"><b>' + (i + 1) + '. ' + esc(g.ten) + '</b>' +
          '<button type="button" class="lcl-dung" data-cham="' + esc(g.pid) + '" data-dung="1" title="Nói đúng">✓ Đúng</button>' +
          '<button type="button" class="lcl-sai" data-cham="' + esc(g.pid) + '" data-dung="0" title="Chưa đúng">✗</button></div>';
      }).join('') : '<p class="lcl-ghi">Chưa ai giơ tay — các em trả lời đúng để mở thêm tranh.</p>') +
      (sai.length ? '<p class="lcl-ghi">Đã đoán chưa đúng: ' + sai.map(function (g) { return esc(g.ten); }).join(', ') + '</p>' : '');
    if (cho.length > (S.soGio || 0)) tone(1046, 0.12, 'sine', 0.12);
    S.soGio = cho.length;
  }
  function chamGio(pid, dung, b) {
    b.disabled = true;
    lenhTranh({ lenh: 'tranh-cham', pid: pid, dung: dung });
  }
  function lenhTranh(body) {
    api('POST', 'vui', body).then(function (r) { if (r.vui) { S.info.vui = r.vui; veChoi(); } }).catch(function (e) { alert(e.message); });
  }

  /* Chiem dat */
  function veDat(v, moi) {
    var n = v.w * v.h, kh = {}, vua = {};
    (v.khien || []).forEach(function (i) { kh[i] = 1; });
    moi.forEach(function (x) { if (x.o != null) vua[x.o] = 1; });
    if (moi.some(function (x) { return x.loai === 'gianh'; })) tone(220, 0.25, 'sawtooth', 0.1);
    else if (moi.length) sndChiem();
    var ban = $('#lclBan'), h = '';
    ban.style.setProperty('--cot', v.w);
    for (var i = 0; i < n; i++) {
      var to = v.o[i];
      h += '<div class="lcl-o' + (to < 0 ? ' trong' : '') + (vua[i] ? ' vua' : '') + '"' + (to >= 0 ? ' style="--tc:' + mauTo(to) + '"' : '') + '>' + (kh[i] ? '🛡️' : '') + '</div>';
    }
    ban.innerHTML = h;
    var max = Math.max.apply(null, v.dem.concat([1]));
    $('#lclToBang').innerHTML = v.to.map(function (t, i) {
      return '<div class="lcl-to-d" style="--tc:' + mauTo(i) + '"><b>' + esc(t) + '</b><span class="lcl-to-thanh"><i style="width:' + Math.round(100 * v.dem[i] / max) + '%"></i></span><em>' + v.dem[i] + ' ô</em><small>' + (v.tv[i] || 0) + ' bạn</small></div>';
    }).join('');
  }

  /* ---------------- Bingo ---------------- */
  function khungBingo() {
    var g = GAME.bingo;
    $('#lclTit').innerHTML = g.ic + ' ' + esc(g.ten) + ' <span lang="zh">' + g.zh + '</span>';
    $('#lclMan').innerHTML = '<div class="lcl-choi lcl-choi-bingo"><div class="lcl-bg">' +
      '<div class="lcl-bg-the" id="lclBgThe"></div>' +
      '<div class="lcl-bg-nut"><button type="button" class="lcl-go" data-act="goi" id="lclGoi">🎯 Gọi từ (Space)</button>' +
        '<button type="button" class="lcl-nut2" data-act="docLai">🔊 Đọc lại</button></div>' +
      '<div class="lcl-chon lcl-chon-bg" id="lclBgChon"></div>' +
      '<div class="lcl-bg-ls" id="lclBgLs"></div></div>' +
      '<aside class="lcl-ben"><div class="lcl-ben-qr">' + qrSvg(linkVao()) + '<span>Vào muộn? Mã <b>' + maDep(S.room.ma) + '</b></span></div>' +
        '<div class="lcl-ben-h">🏆 BINGO</div><ol class="lcl-thang" id="lclThang"></ol>' +
        '<div class="lcl-ben-h">🔥 Sắp BINGO</div><div class="lcl-tin" id="lclGan"></div>' +
        '<button type="button" class="lcl-go lcl-go-nho" data-act="ketthuc">🏁 Kết thúc</button></aside></div>';
  }
  function veBingo() {
    var d = S.info;
    if (!d || !$('#lclBgThe')) return;
    var c = S.bgCu;
    var the = $('#lclBgThe');
    if (!c) the.innerHTML = '<p class="lcl-bg-so">Sẵn sàng!</p><p class="lcl-bg-goi">Bấm <b>Gọi từ</b> để gọi từ đầu tiên</p>';
    else {
      var so = '<p class="lcl-bg-so">Từ số ' + d.goi.length + '/' + d.tu.length + '</p>';
      if (S.bgKieu === 'nghe') the.innerHTML = so + '<p class="lcl-bg-goi lcl-bg-tai">🔊</p><p class="lcl-bg-phu">Nghe cô đọc — chạm đúng chữ trên điện thoại</p>';
      else if (S.bgKieu === 'nghia') the.innerHTML = so + '<p class="lcl-bg-goi">' + esc(c.vn) + '</p><p class="lcl-bg-phu">Tìm chữ Hán có nghĩa này</p>';
      else the.innerHTML = so + '<p class="lcl-bg-goi" lang="zh">' + esc(c.zh) + '</p><p class="lcl-bg-phu">' + esc(c.vn) + '</p>';
    }
    $('#lclBgChon').innerHTML = '<span>Cách gọi</span>' + [['nghe', '🔊 Nghe'], ['nghia', '🇻🇳 Nghĩa'], ['chu', '字 Chữ']].map(function (x) {
      return '<button type="button" data-bgk="' + x[0] + '" class="' + (S.bgKieu === x[0] ? 'on' : '') + '">' + x[1] + '</button>';
    }).join('') + '<span>Tự gọi</span>' + [[0, 'Tắt'], [10, '10 giây'], [15, '15 giây'], [20, '20 giây']].map(function (x) {
      return '<button type="button" data-tudong="' + x[0] + '" class="' + (S.tuDong === x[0] ? 'on' : '') + '">' + x[1] + '</button>';
    }).join('');
    // tu da goi: tu moi nhat dau tien; o che do nghe, tu dang goi chua hien chu
    $('#lclBgLs').innerHTML = d.goi.slice().reverse().map(function (i, k) {
      var x = d.tu[i], an = k === 0 && S.bgKieu !== 'chu';
      return '<span class="lcl-bg-chip' + (k === 0 ? ' moi' : '') + '">' + (an ? '?' : '<b lang="zh">' + esc(x.zh) + '</b><small>' + esc(x.vn) + '</small>') + '</span>';
    }).join('');
    $('#lclGoi').disabled = d.goi.length >= d.tu.length;
    $('#lclThang').innerHTML = d.thang.map(function (x, i) { return '<li>' + (['🥇', '🥈', '🥉'][i] || i + 1 + '.') + ' <b>' + esc(x.ten) + '</b> <small>sau ' + x.so + ' từ</small></li>'; }).join('') || '<li class="lcl-ghi">Chưa có ai…</li>';
    if (d.thang.length > (S.soThang || 0)) sndThang();
    S.soThang = d.thang.length;
    var gan = d.ds.filter(function (x) { return !x.bingo && x.gan >= d.n - 1; });
    $('#lclGan').innerHTML = gan.length ? gan.map(function (x) { return '<p>🔥 ' + esc(x.ten) + '</p>'; }).join('') : '<p>—</p>';
    clearTimeout(S.hen);
    if (S.tuDong && S.pha === 'choi' && d.goi.length < d.tu.length) {
      var con = S.tuDong * 1000 - (Date.now() - S.goiLuc);
      S.hen = setTimeout(goiTu, Math.max(300, con));
    }
  }
  function goiTu() {
    if (S.dangGoi || !S.room) return;
    S.dangGoi = true;
    api('POST', 'vui', { lenh: 'goi' }).then(function (r) {
      S.bgCu = r.tu; S.goiLuc = Date.now();
      if (S.info) S.info.goi.push(r.i);
      sndGoi();
      setTimeout(function () { docZh(r.tu.zh); }, 350);
      veBingo();
    }).catch(function (e) { if (!S.tuDong) alert(e.message); }).then(function () { S.dangGoi = false; });
  }

  /* ---------------- ket thuc ---------------- */
  function ketThuc() {
    if (!S.room) return;
    api('POST', 'xong').then(function () { return api('GET', 'gv'); }).then(function (d) { S.info = d; veHet(); }).catch(function (e) { alert(e.message); });
  }
  function veHet() {
    if (S.pha === 'het') return;
    S.pha = 'het';
    clearInterval(S.poll); clearTimeout(S.hen);
    $('#lclGio').hidden = true;
    var d = S.info || {}, v = d.vui || {}, k = v.ket || {}, h = '';
    if (S.game === 'bingo') {
      h = '<h2>🎯 Kết quả Bingo</h2><ol class="lcl-het-bxh">' + (d.thang || []).map(function (x, i) {
        return '<li><span>' + (['🥇', '🥈', '🥉'][i] || i + 1 + '.') + '</span><b>' + esc(x.ten) + '</b><small>BINGO sau ' + x.so + ' từ</small></li>';
      }).join('') + '</ol>' + (!(d.thang || []).length ? '<p class="lcl-cho">Chưa bạn nào BINGO — ván sau nhé!</p>' : '');
    } else {
      if (S.game === 'nien') h = k.thang ? '<div class="lcl-het-nien thang"><p class="lcl-het-zh" lang="zh">过年好！新年快乐！</p><h2>🎉 Cả lớp đã đuổi được Niên thú!</h2></div>'
        : '<div class="lcl-het-nien"><div class="lcl-het-thu">' + svgNien() + '</div><h2>😈 Niên thú chạy thoát rồi… còn ' + (k.hp || v.hp || 0) + '/' + (k.mau || v.mau || 0) + ' máu</h2><p class="lcl-cho">Ván sau cả lớp cùng bắn nhanh hơn nhé!</p></div>';
      if (S.game === 'tranh') h = '<h2>🖼️ Cả lớp đoán được ' + (k.soDoan || v.soDoan || 0) + ' tranh!</h2>';
      if (S.game === 'dat') {
        var thang = (k.thang || []).map(function (i) { return v.to[i]; });
        h = '<h2>🏆 ' + (thang.length ? esc(thang.join(' & ')) + ' thắng!' : 'Hết giờ!') + '</h2><div class="lcl-to-bang to">' + (k.dem || v.dem || []).map(function (n, i) {
          return '<div class="lcl-to-d" style="--tc:' + mauTo(i) + '"><b>' + esc(v.to[i]) + '</b><em>' + n + ' ô</em></div>';
        }).join('') + '</div>';
      }
      h += '<div class="lcl-ben-h">⭐ Trả lời đúng nhiều nhất</div><ol class="lcl-het-bxh">' + (d.bxh || []).slice(0, 8).map(function (r, i) {
        return '<li><span>' + (['🥇', '🥈', '🥉'][i] || i + 1 + '.') + '</span><b>' + esc(r.ten) + '</b><small>' + r.dungSo + ' câu đúng</small></li>';
      }).join('') + '</ol>';
    }
    $('#lclMan').innerHTML = '<div class="lcl-het">' + h + '<div class="lcl-het-nut">' +
      (S.game !== 'bingo' && window.LopXemSai ? window.LopXemSai.nut(S.room) : '') +
      '<button type="button" class="lcl-go" data-act="moi">🔁 Chơi ván mới</button></div></div>';
    if (k.thang && S.game === 'nien') { sndThang(); for (var i = 0; i < 6; i++) setTimeout(function () { phaoHet(); }, i * 300); }
  }
  function phaoHet() {
    var el = $('.lcl-het-nien');
    if (!el) return;
    var p = document.createElement('div');
    p.className = 'lcl-phao to';
    p.style.left = (10 + Math.random() * 80) + '%'; p.style.top = (10 + Math.random() * 50) + '%';
    var h = '';
    for (var i = 0; i < 16; i++) { var g = i / 16 * Math.PI * 2; h += '<i style="--dx:' + Math.round(Math.cos(g) * 120) + 'px;--dy:' + Math.round(Math.sin(g) * 120) + 'px;--c:' + ['#ffd43b', '#ff6b6b', '#fff3bf', '#69db7c'][i % 4] + '"></i>'; }
    p.innerHTML = h;
    el.appendChild(p); sndNo(true);
    setTimeout(function () { p.remove(); }, 1300);
  }

  function mo(opt) {
    opt = opt || {};
    if (!S.built) dung();
    if (S.room) dongPhong();
    var p = docLS(PREF, {});
    S.game = GAME[opt.game] ? opt.game : 'nien';
    S.so = p.so >= 5 && p.so <= 100 ? p.so : 20;
    S.phut = [3, 5, 7, 10].indexOf(p.phut) >= 0 ? p.phut : 5;
    S.muc = { de: 1, vua: 1, kho: 1 }[p.muc] ? p.muc : 'vua';
    S.soTo = [2, 3, 4].indexOf(p.soTo) >= 0 ? p.soTo : 2;
    S.bgN = p.bgN === 3 ? 3 : 4;
    S.bgKieu = { nghe: 1, nghia: 1, chu: 1 }[p.bgKieu] ? p.bgKieu : 'nghe';
    S.tuDong = [0, 10, 15, 20].indexOf(p.tuDong) >= 0 ? p.tuDong : 0;
    S.sound = p.sound !== false;
    S.layCau = opt.layCau; S.layTu = opt.layTu || function () { return Promise.resolve([]); };
    S.tu = []; S.max = 0; S.thieu = 0;
    if (opt.toiDa && S.game !== 'bingo') opt.toiDa().then(function (n) {
      S.max = n;
      S.so = window.LopSoCau.kep(S.so, n);
      if (!root.hidden && S.pha === 'sanh' && S.room && S.room.ma) veSanh();
    }).catch(function () { /* giu uoc luong */ });
    var g = GAME[S.game];
    $('#lclTit').innerHTML = g.ic + ' ' + esc(g.ten) + ' <span lang="zh">' + g.zh + '</span>';
    $('#lclNhan').textContent = opt.nhan || '';
    $('#lclTieng').textContent = S.sound ? '🔊' : '🔇';
    root.className = 'lcl lcl-g-' + S.game;
    root.hidden = false;
    document.documentElement.classList.add('lcl-open');
    if (window.NhacNen && S.game !== 'bingo') window.NhacNen.bat({ kieu: 'vui' });
    if (S.game === 'bingo') {
      // bang 4×4 can it nhat 16 tu: nap tu truoc de biet co du khong
      S.layTu().then(function (tu) {
        S.tu = tu || [];
        if (S.tu.length < 9) { $('#lclMan').innerHTML = '<p class="lcl-cho">Bingo cần ít nhất 9 từ — cô chọn thêm bài ở mục 2 nhé (đang có ' + S.tu.length + ' từ).</p>'; return; }
        if (S.tu.length < 16) S.bgN = 3;
        moPhong();
      });
      return;
    }
    moPhong();
  }
  function dong() {
    if (window.NhacNen) window.NhacNen.tat();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
    dongPhong();
    root.hidden = true;
    document.documentElement.classList.remove('lcl-open');
  }
  window.LopCaLop = { mo: mo, dong: dong };
})();
