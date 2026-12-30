// Trang hoc sinh — Choi ca lop (/ca-lop). May chu: live.js (phong kieu 'vui' va 'bingo').
// Kieu 'vui': em tu lam bo cau theo nhip rieng (nhu Cuoc dua), moi cau dung co hieu ung chung:
//   nien  — Duoi Nien thu: dung = 1 qua phao (dung lien tu cau 3: phao to), sai = Nien thu hoi mau
//   tranh — Tranh bi an: dung = mo 1 manh tranh; doan duoc thi bam "Em doan duoc!" roi noi to khi co goi
//   dat   — Chiem dat theo to: dung = +1 sao; 1 sao chiem o trong, 2 sao gianh o cua to khac
// Kieu 'bingo': bang chu Han cua rieng em; co goi tu, em cham dung chu; cham chu chua goi bi khoa 3 giay.
// Giu pid/tok trong sessionStorage de tai lai trang van o trong phong.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var MAN = ['manVao', 'manTo', 'manCho', 'manHoi', 'manKq', 'manDat', 'manBingo', 'manHet'];
  var KEY = 'hyv_calop';
  var CHU = ['A', 'B', 'C', 'D'];
  var MAU_TO = ['#e4572e', '#2e86de', '#2f9e5a', '#e0a400'];
  var TEN_GAME = {
    nien: { ic: '🧨', ten: 'Đuổi Niên thú', zh: '赶年兽', cho: 'Cả lớp cùng bắn pháo đuổi Niên thú! Mỗi câu đúng là một quả pháo.' },
    tranh: { ic: '🖼️', ten: 'Tranh bí ẩn', zh: '神秘图画', cho: 'Mỗi câu đúng mở một mảnh tranh. Đoán được tranh là gì thì giơ tay trên điện thoại!' },
    dat: { ic: '🗺️', ten: 'Chiếm đất theo tổ', zh: '占领地盘', cho: 'Trả lời đúng để có ⭐, dùng ⭐ chiếm ô cho tổ em.' },
    bingo: { ic: '🎯', ten: 'Bingo chữ Hán', zh: '汉字宾果', cho: 'Bảng chữ của em sắp hiện ra. Nghe cô gọi rồi chạm đúng chữ nhé!' }
  };
  var s = { ma: '', pid: '', tok: '', ten: '', kieu: '', game: '', pha: '', i: -1, cau: null, gui: false, cho: false, vui: null, d: null, poll: 0, khoaHen: 0 };

  function hien(id) {
    MAN.forEach(function (m) { $(m).hidden = m !== id; });
    $('chan').hidden = id === 'manVao' || id === 'manTo' || id === 'manHet' || id === 'manBingo' || !s.kieu || s.kieu === 'bingo';
    window.scrollTo(0, 0);
  }
  function dangO(id) { return !$(id).hidden; }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function loiMang() { var x = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); x.mang = true; throw x; }
  function api(method, url, body) {
    return fetch(url, {
      method: method, headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined, cache: 'no-store'
    }).catch(loiMang).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Lỗi kết nối'); e.d = d; e.status = r.status; throw e; }
        return d;
      });
    });
  }
  function hsUrl() { return '/api/live/' + s.ma + '/hs?pid=' + encodeURIComponent(s.pid) + '&tok=' + encodeURIComponent(s.tok); }
  function lenh(o) { return api('POST', '/api/live/' + s.ma + '/vui-hs', Object.assign({ pid: s.pid, tok: s.tok }, o)); }
  function luu() { try { sessionStorage.setItem(KEY, JSON.stringify({ ma: s.ma, pid: s.pid, tok: s.tok, ten: s.ten })); } catch (e) { /* bo qua */ } }
  function xoaLuu() { try { sessionStorage.removeItem(KEY); } catch (e) { /* bo qua */ } }
  function rung(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* bo qua */ } }
  function baoNhanh(txt) {
    var cb = $('chanBao');
    cb.textContent = txt; cb.hidden = false; $('chanTen').hidden = true;
    clearTimeout(s.henBao);
    s.henBao = setTimeout(function () { cb.hidden = true; $('chanTen').hidden = false; }, 3200);
  }
  function mmss(ms) { var g = Math.ceil(ms / 1000); return Math.floor(g / 60) + ':' + ('0' + (g % 60)).slice(-2); }
  function mauTo(i) { var v = s.vui || {}; return (v.mau && v.mau[i]) || MAU_TO[i % 4]; }
  function datGame(g) {
    if (!g || g === s.game) return;
    s.game = g;
    document.body.className = 'g-' + g;
  }

  /* ---------------- vao phong ---------------- */
  var q0 = new URLSearchParams(location.search);
  if (q0.get('ma')) $('oMa').value = q0.get('ma').replace(/\D/g, '').slice(0, 6);
  try { $('oTen').value = localStorage.getItem('hyv_choi_ten') || ''; } catch (e) { /* bo qua */ }
  $('formVao').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var ma = $('oMa').value.replace(/\D/g, ''), ten = $('oTen').value.trim(), b = $('nutVao');
    $('loiVao').textContent = '';
    if (ma.length !== 6) { $('loiVao').textContent = 'Mã phòng gồm 6 chữ số.'; return; }
    if (!ten) { $('loiVao').textContent = 'Em nhập tên nhé.'; return; }
    try { localStorage.setItem('hyv_choi_ten', ten); } catch (e) { /* bo qua */ }
    b.disabled = true;
    api('POST', '/api/live/' + ma + '/vao', { ten: ten, trang: 'calop' }).then(function (d) {
      s.ma = ma; s.pid = d.pid; s.tok = d.tok; s.ten = d.ten;
      luu();
      $('chanTen').textContent = s.ten;
      $('choTen').textContent = '👤 ' + s.ten;
      batDauPoll();
    }).catch(function (e) {
      // ma cua phong khac (Cuoc dua, thi dua dien thoai…) -> sang trang choi binh thuong
      if (e.d && e.d.dua) { location.href = '/dua?ma=' + ma; return; }
      $('loiVao').textContent = e.status === 404 ? 'Không tìm thấy phòng — kiểm tra lại mã trên bảng nhé.' : e.message;
    }).then(function () { b.disabled = false; });
  });

  /* ---------------- hoi trang thai ---------------- */
  function batDauPoll() {
    clearTimeout(s.poll);
    var vong = function () {
      if (!s.ma || !s.pid) return;
      api('GET', hsUrl()).then(ve).catch(function (e) {
        if (e.status === 403 || e.status === 404) { xoaLuu(); s.ma = ''; $('loiVao').textContent = e.message; hien('manVao'); }
      }).then(function () { if (s.ma) s.poll = setTimeout(vong, s.kieu === 'bingo' ? 1500 : 2000); });
    };
    vong();
  }
  function ve(d) {
    if (d.kieu !== 'vui' && d.kieu !== 'bingo') { xoaLuu(); location.href = (d.kieu === 'dua' ? '/dua' : '/choi') + '?ma=' + s.ma; return; }
    s.d = d; s.kieu = d.kieu;
    datGame(d.kieu === 'bingo' ? 'bingo' : d.vui && d.vui.game);
    var doi = d.pha !== s.pha;
    s.pha = d.pha;
    if (d.kieu === 'bingo') { veBingo(d, doi); return; }
    s.vui = d.vui || {};
    veChan(d);
    if (d.pha === 'het') { if (doi || !dangO('manHet')) veHet(d); return; }
    if (s.game === 'dat' && s.vui.toEm < 0) { if (!dangO('manTo')) veTo(); return; }
    if (d.pha === 'cho') { veCho(); return; }
    if (doi) { s.cho = false; s.i = -1; s.gui = false; }
    if (dangO('manDat')) { veDat(); return; }
    if (s.cho) return; // dang xem ket qua cau
    if (d.xong) { veCho(true); return; }
    if (d.cau && (d.i !== s.i || !dangO('manHoi'))) { s.i = d.i; veCau(d.cau, d); }
    if (dangO('manHoi')) $('conGio').textContent = s.vui.conLai ? '⏱ ' + mmss(s.vui.conLai) : '';
  }
  function veCho(xong) {
    var g = TEN_GAME[s.game] || TEN_GAME.nien;
    $('choHinh').textContent = g.ic;
    $('choTit').innerHTML = xong ? '👏 Em đã làm hết câu hỏi!' : esc(g.ten) + ' <span lang="zh">' + g.zh + '</span>';
    $('choMo').textContent = xong ? (s.game === 'tranh' ? 'Nhìn tranh dưới đây — đoán được thì giơ tay nhé!' : s.game === 'dat' ? 'Còn ⭐ thì bấm “Chiếm ô” để dùng nốt.' : 'Cổ vũ các bạn bắn nốt Niên thú nào!')
      : g.cho + ' Nhìn lên bảng — cô sắp bắt đầu.';
    if (!dangO('manCho')) hien('manCho');
  }

  /* ---------------- thanh tro choi (chan trang) ---------------- */
  function veChan(d) {
    var v = s.vui || {}, el = $('chanTro'), h = '';
    $('chanDiem').textContent = (d.dungSo || 0) + ' câu đúng';
    if (s.game === 'nien') {
      var pt = v.mau ? Math.round(100 * v.hp / v.mau) : 100;
      h = '<div class="cl-mau"><span class="cl-mau-ten" lang="zh">年兽</span><span class="cl-mau-thanh"><i style="width:' + pt + '%"></i></span><b>' + (v.hp || 0) + '/' + (v.mau || 0) + '</b>' +
        (v.conLai ? '<span class="cl-gio">⏱ ' + mmss(v.conLai) + '</span>' : '') + '</div>';
    } else if (s.game === 'tranh') {
      var t = v.tranh;
      if (t) {
        var mo = {};
        (t.thuTu || []).slice(0, t.mo).forEach(function (k) { mo[k] = 1; });
        var o = '';
        for (var k = 0; k < t.o; k++) o += '<i class="' + (mo[k] || t.xong ? 'mo' : '') + '"></i>';
        var nut = t.xong ? '<span class="cl-tr-dap">' + (t.zh ? '<b lang="zh">' + esc(t.zh) + '</b> ' + esc(t.vn) : '') + (t.ai ? '<small>🎉 ' + esc(t.ai) + ' đoán đúng</small>' : '') + '</span>'
          : t.gio === 'cho' ? '<span class="cl-tr-cho">🙋 Đã giơ tay — chờ cô gọi em nói to bằng tiếng Trung!</span>'
          : t.gio === 'sai' ? '<span class="cl-tr-cho">Chưa đúng rồi — đợi tranh sau nhé!</span>'
          : t.gio === 'dung' ? '<span class="cl-tr-dap">🎉 Em đoán đúng!</span>'
          : '<button type="button" class="cl-nut cl-gio-tay" data-act="gio">🙋 Em đoán được!</button>';
        h = '<div class="cl-tr"><button type="button" class="cl-tr-anh" data-act="phong" aria-label="Phóng to tranh"><img src="' + esc(t.src) + '" alt=""><span class="cl-tr-luoi">' + o + '</span></button>' +
          '<div class="cl-tr-phai"><small>Đã mở ' + t.mo + '/' + t.o + ' mảnh' + (v.conLai ? ' · ⏱ ' + mmss(v.conLai) : '') + '</small>' + nut + '</div></div>';
        if (s.tranhId && s.tranhId !== t.id) baoNhanh('🖼️ Tranh mới! Trả lời đúng để mở tranh nào');
        s.tranhId = t.id;
      }
    } else if (s.game === 'dat') {
      var to = v.toEm;
      h = '<div class="cl-dat-chan"><span class="cl-to-the" style="--tc:' + mauTo(to) + '">' + esc(to >= 0 ? v.to[to] : 'Chưa chọn tổ') + '</span>' +
        '<b class="cl-sao">⭐ ' + (v.sao || 0) + '</b>' + (v.conLai ? '<span class="cl-gio">⏱ ' + mmss(v.conLai) + '</span>' : '') +
        '<button type="button" class="cl-nut cl-nut-nho" data-act="ban">🗺️ Chiếm ô</button></div>';
    }
    el.innerHTML = h;
  }
  $('chan').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'phong') { b.classList.toggle('to'); return; }
    if (a === 'ban') { veDat(true); return; }
    if (a === 'gio') {
      b.disabled = true;
      lenh({ lenh: 'gio' }).then(function () { rung([40, 30, 40]); baoNhanh('🙋 Đã giơ tay! Chờ cô gọi tên em.'); return api('GET', hsUrl()).then(ve); })
        .catch(function (er) { baoNhanh(er.message); b.disabled = false; });
    }
  });

  /* ---------------- chon to ---------------- */
  function veTo() {
    var v = s.vui || {};
    $('dsTo').innerHTML = (v.to || []).map(function (t, i) {
      return '<button type="button" class="cl-to-nut" data-to="' + i + '" style="--tc:' + mauTo(i) + '"><b>' + esc(t) + '</b><small>' + ((v.tv && v.tv[i]) || 0) + ' bạn</small></button>';
    }).join('');
    hien('manTo');
  }
  $('dsTo').addEventListener('click', function (e) {
    var b = e.target.closest('[data-to]');
    if (!b) return;
    $('loiTo').textContent = '';
    lenh({ lenh: 'to', to: +b.getAttribute('data-to') }).then(function () { rung(30); return api('GET', hsUrl()).then(ve); })
      .catch(function (er) { $('loiTo').textContent = er.message; });
  });

  /* ---------------- cau hoi ---------------- */
  function veCau(c, d) {
    s.cau = c;
    $('soCau').textContent = 'Câu ' + (d.i + 1) + '/' + d.tong;
    $('cauLenh').textContent = c.lenh || '';
    $('cauLenh').hidden = !c.lenh;
    var o = $('opts');
    if (c.k && window.CauDT) {
      $('cauZh').textContent = window.CauDT.deBai(c);
      $('cauZh').className = c.k === 'xep' ? 'cl-cau cl-vn' : 'cl-cau nho';
      $('cauCtx').textContent = '';
      o.className = 'cl-opts';
      window.CauDT.ve(o, c, function (tl) { gui(tl); });
    } else {
      $('cauZh').className = 'cl-cau' + (/[㐀-鿿]/.test(c.zh || '') ? ' zh' : '');
      $('cauZh').textContent = c.zh || '';
      $('cauCtx').textContent = c.ctx || '';
      o.className = 'cl-opts n' + c.opts.length;
      o.innerHTML = c.opts.map(function (t, k) {
        return '<button type="button" class="cl-opt o' + k + '" data-i="' + k + '"' + (/[㐀-鿿]/.test(t) ? ' lang="zh"' : '') + '>' +
          '<span class="cl-chu" aria-hidden="true">' + CHU[k] + '</span><span class="cl-opt-t">' + esc(t) + '</span></button>';
      }).join('');
    }
    hien('manHoi');
    rung(25);
  }
  $('opts').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.cl-opt') : null;
    if (!b || b.disabled) return;
    b.classList.add('da-chon');
    gui({ chon: +b.getAttribute('data-i') });
  });
  function gui(tl) {
    if (s.gui) return;
    var c = s.cau;
    s.gui = true;
    if (!c.k) Array.prototype.forEach.call($('opts').querySelectorAll('button'), function (b) { b.disabled = true; });
    api('POST', '/api/live/' + s.ma + '/tl', Object.assign({ pid: s.pid, tok: s.tok, i: s.i }, tl)).then(function (r) {
      s.gui = false;
      if (r.dung == null) { s.i = -1; return; }
      if (window.SaoGame) { if (r.dung) window.SaoGame.dung(); else window.SaoGame.sai(); }
      s.cho = true;
      if (r.vui && s.vui) { if (r.vui.hp != null) s.vui.hp = r.vui.hp; if (r.vui.sao != null) s.vui.sao = r.vui.sao; }
      if (s.d) { s.d.dungSo = (s.d.dungSo || 0) + (r.dung ? 1 : 0); veChan(s.d); }
      veKq(r, c);
    }).catch(function (e) {
      s.gui = false;
      if (e.d && e.d.chonTo) { veTo(); return; }
      if (c.k && window.CauDT) window.CauDT.moLai($('opts'));
      else Array.prototype.forEach.call($('opts').querySelectorAll('button'), function (b) { b.disabled = false; });
      s.i = -1;
      baoNhanh(e.message);
    });
  }
  function veKq(r, c) {
    var v = r.vui || {}, tit = '', cong = '', hieu = '';
    if (s.game === 'nien') {
      if (r.dung) { hieu = v.d > 1 ? '🧨🧨' : '🧨'; tit = v.d > 1 ? 'Pháo to! 砰砰！' : 'Trúng rồi! 砰！'; cong = 'Niên thú mất ' + v.d + ' máu — còn ' + v.hp + '/' + v.mau + (v.d > 1 ? ' · 🔥 đúng liền ' + r.chuoi + ' câu' : ''); }
      else { hieu = '😈'; tit = 'Ôi, Niên thú hồi máu!'; cong = 'Niên thú được +1 máu — câu sau bắn trúng nhé!'; }
    } else if (s.game === 'tranh') {
      if (r.dung) { hieu = '🧩'; tit = 'Chính xác! 对了！'; cong = 'Em vừa mở 1 mảnh tranh (' + Math.min(v.mo, v.o) + '/' + v.o + ')'; }
      else { hieu = '🙈'; tit = 'Chưa đúng rồi'; cong = 'Tranh vẫn còn che — câu sau cố lên!'; }
    } else if (s.game === 'dat') {
      if (r.dung) { hieu = '⭐'; tit = 'Chính xác! +1 ⭐'; cong = 'Em đang có ' + v.sao + ' ⭐ — 1 ⭐ chiếm ô trống, 2 ⭐ giành ô tổ khác.'; }
      else { hieu = '🛡️'; tit = 'Chưa đúng rồi'; cong = 'Không được ⭐ câu này — câu sau nhé!'; }
    }
    $('manKq').className = 'cl-man cl-kq ' + (r.dung ? 'dung' : 'sai');
    $('kqHieu').textContent = hieu;
    $('kqTit').textContent = tit;
    $('kqCong').textContent = cong;
    $('kqDap').innerHTML = r.dung ? '' : 'Đáp án: ' + (c.k && window.CauDT ? window.CauDT.dapHtml(c, r.dap) : '<b>' + CHU[r.dap] + '. ' + esc(c.opts[r.dap] || '') + '</b>');
    $('kqWhy').textContent = r.why ? '💡 ' + r.why : '';
    s.kqDat = s.game === 'dat' && r.dung;
    $('nutTiep').textContent = r.het ? 'Xem kết quả 🏁' : s.kqDat ? '🗺️ Chọn ô để chiếm' : r.xong ? 'Xong rồi 👏' : 'Câu tiếp →';
    hien('manKq');
    rung(r.dung ? [30, 40, 30] : 140);
  }
  $('nutTiep').addEventListener('click', function () {
    if (s.kqDat) { s.kqDat = false; veDat(true); return; }
    tiep();
  });
  function tiep() {
    s.cho = false; s.i = -1;
    api('GET', hsUrl()).then(ve).catch(function () { /* lan poll sau */ });
  }

  /* ---------------- ban do chiem dat ---------------- */
  function veDat(mo) {
    var v = s.vui || {}, n = (v.w || 8) * (v.h || 5), kh = {};
    (v.khien || []).forEach(function (i) { kh[i] = 1; });
    $('datTit').textContent = (v.sao || 0) ? 'Chọn ô để chiếm! ⭐ ' + v.sao : 'Hết ⭐ rồi — trả lời câu tiếp nhé';
    $('datMo').innerHTML = '<span class="cl-o-mau trong"></span> ô trống = 1 ⭐ · <span class="cl-o-mau dich"></span> ô tổ khác = 2 ⭐ · 🛡️ = vừa bị chiếm, chờ vài giây';
    var h = '';
    for (var i = 0; i < n; i++) {
      var to = v.o ? v.o[i] : -1, cua = to === v.toEm;
      h += '<button type="button" class="cl-o' + (to < 0 ? ' trong' : cua ? ' cua' : ' dich') + (kh[i] ? ' khien' : '') + '" data-o="' + i + '"' +
        (to >= 0 ? ' style="--tc:' + mauTo(to) + '"' : '') + (cua ? ' disabled' : '') + ' aria-label="Ô ' + (i + 1) + '">' + (kh[i] ? '🛡️' : '') + '</button>';
    }
    var ban = $('datBan');
    ban.style.setProperty('--cot', v.w || 8);
    ban.innerHTML = h;
    $('nutDatXong').textContent = s.d && s.d.xong ? '← Quay lại' : 'Trả lời câu tiếp →';
    if (mo) { $('loiDat').textContent = ''; hien('manDat'); }
  }
  $('datBan').addEventListener('click', function (e) {
    var b = e.target.closest('[data-o]');
    if (!b || b.disabled) return;
    $('loiDat').textContent = '';
    lenh({ lenh: 'chiem', o: +b.getAttribute('data-o') }).then(function (r) {
      rung([30, 30, 60]);
      if (r.vui) s.vui = r.vui;
      veChan(s.d || {});
      veDat();
      b = $('datBan').querySelector('[data-o="' + b.getAttribute('data-o') + '"]');
      if (b) b.classList.add('vua');
    }).catch(function (er) { $('loiDat').textContent = er.message; rung(120); });
  });
  $('nutDatXong').addEventListener('click', tiep);

  /* ---------------- bingo ---------------- */
  function veBingo(d, doi) {
    if (d.pha === 'het') { if (doi || !dangO('manHet')) veHet(d); return; }
    if (d.pha === 'cho' && !d.bang.length) { veCho(); return; }
    var co = {};
    (d.cham || []).forEach(function (o) { co[o] = 1; });
    var ky = d.bang.join('') + '|' + (d.cham || []).join(',') + '|' + d.pha;
    if (ky !== s.bgKy || !dangO('manBingo')) {
      s.bgKy = ky;
      var el = $('bgBang');
      el.style.setProperty('--n', d.n);
      el.innerHTML = d.bang.map(function (z, o) {
        return '<button type="button" class="cl-bg-o' + (co[o] ? ' on' : '') + '" data-o="' + o + '" lang="zh"' + (d.pha !== 'choi' ? ' disabled' : '') + '>' + esc(z) + '</button>';
      }).join('');
      hien('manBingo');
    }
    $('bgGoi').textContent = d.pha === 'cho' ? 'Chờ cô bắt đầu…' : d.goiSo ? 'Cô đã gọi ' + d.goiSo + ' từ' : 'Chờ cô gọi từ đầu tiên…';
    $('bgHang').textContent = d.bingo ? '🏆 BINGO hạng ' + d.bingo : (d.thang && d.thang.length ? '🎉 ' + d.thang.length + ' bạn BINGO' : '');
    if (d.bingo && !s.daBingo) { s.daBingo = true; mungBingo(d.bingo); }
    if (d.khoa > 0) khoaBg(d.khoa);
  }
  function mungBingo(hang) {
    rung([60, 40, 60, 40, 200]);
    if (window.SaoGame) window.SaoGame.dung();
    var x = document.createElement('div');
    x.className = 'cl-bg-mung';
    x.innerHTML = '<b>BINGO!</b><span>Em về hạng ' + hang + ' 🎉 中了！</span>';
    document.body.appendChild(x);
    setTimeout(function () { x.remove(); }, 3500);
  }
  function khoaBg(ms) {
    var k = $('bgKhoa'), het = Date.now() + ms;
    k.hidden = false;
    clearInterval(s.khoaHen);
    var dem = function () {
      var con = het - Date.now();
      if (con <= 0) { clearInterval(s.khoaHen); k.hidden = true; return; }
      $('bgKhoaSo').textContent = Math.ceil(con / 1000);
    };
    dem();
    s.khoaHen = setInterval(dem, 200);
  }
  $('bgBang').addEventListener('click', function (e) {
    var b = e.target.closest('[data-o]');
    if (!b || b.disabled || b.classList.contains('on') || !$('bgKhoa').hidden) return;
    b.classList.add('dang');
    $('loiBg').textContent = '';
    lenh({ lenh: 'cham', o: +b.getAttribute('data-o') }).then(function (r) {
      b.classList.remove('dang'); b.classList.add('on');
      rung(30);
      if (r.bingo && !s.daBingo) { s.daBingo = true; mungBingo(r.bingo); }
    }).catch(function (er) {
      b.classList.remove('dang');
      if (er.d && er.d.khoa) { rung(250); khoaBg(er.d.khoa); b.classList.add('lac'); setTimeout(function () { b.classList.remove('lac'); }, 500); }
      else $('loiBg').textContent = er.message;
    });
  });

  /* ---------------- ket thuc ---------------- */
  function veHet(d) {
    var v = d.vui || {}, k = v.ket || {}, g = TEN_GAME[s.game] || TEN_GAME.nien, tit = '', mo = '';
    if (d.kieu === 'bingo') {
      tit = d.bingo ? '🏆 Em BINGO hạng ' + d.bingo + '!' : 'Hết ván Bingo';
      mo = d.thang && d.thang.length ? 'Các bạn BINGO đầu tiên: ' + d.thang.join(', ') : 'Chưa bạn nào BINGO — ván sau nhé!';
    } else if (s.game === 'nien') {
      tit = k.thang ? '🎉 Cả lớp đã đuổi được Niên thú! 过年好！' : '😈 Niên thú chạy thoát mất rồi…';
      mo = 'Em bắn trúng ' + (d.dungSo || 0) + ' quả pháo.' + (k.thang ? ' Năm mới bình an! 新年快乐！' : ' Lần sau cả lớp cùng cố lên nhé!');
    } else if (s.game === 'tranh') {
      tit = '🖼️ Hết giờ Tranh bí ẩn!';
      mo = 'Cả lớp đoán được ' + (k.soDoan || v.soDoan || 0) + ' tranh. Em trả lời đúng ' + (d.dungSo || 0) + ' câu' + (v.doan ? ', đoán đúng ' + v.doan + ' tranh 🎉' : '') + '.';
    } else if (s.game === 'dat') {
      var dem = k.dem || v.dem || [];
      var thang = (k.thang || []).map(function (i) { return v.to[i]; });
      tit = thang.length ? '🏆 ' + thang.join(' & ') + ' thắng!' : 'Hết giờ!';
      mo = dem.map(function (n, i) { return v.to[i] + ': ' + n + ' ô'; }).join(' · ') + (v.toEm >= 0 && (k.thang || []).indexOf(v.toEm) >= 0 ? ' — tổ em thắng! 🎉' : '') +
        '<br><small>Em chiếm được ' + (v.chiem || 0) + ' ô.</small>';
    }
    $('hetHinh').textContent = d.kieu === 'bingo' ? '🎯' : g.ic;
    $('hetTit').textContent = tit;
    $('hetMo').innerHTML = mo;
    $('hetBxh').innerHTML = (d.kieu !== 'bingo' && d.bxh ? d.bxh : []).map(function (r, i) {
      return '<li><span>' + (['🥇', '🥈', '🥉'][i] || i + 1 + '.') + '</span><b>' + esc(r.ten) + '</b></li>';
    }).join('');
    hien('manHet');
    if (k.thang && s.game === 'nien') rung([60, 40, 60, 40, 200]);
    xoaLuu();
  }
  $('nutLai').addEventListener('click', function () { clearTimeout(s.poll); s.ma = ''; s.pid = ''; s.kieu = ''; s.pha = ''; s.daBingo = false; $('oMa').value = ''; hien('manVao'); });

  /* ---------------- tai lai trang: vao lai phong cu ---------------- */
  try {
    var cu = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    var maUrl = (q0.get('ma') || '').replace(/\D/g, '');
    if (cu && cu.ma && cu.pid && (!maUrl || maUrl === cu.ma)) {
      s.ma = cu.ma; s.pid = cu.pid; s.tok = cu.tok; s.ten = cu.ten || '';
      $('chanTen').textContent = s.ten; $('choTen').textContent = '👤 ' + s.ten;
      batDauPoll();
    }
  } catch (e) { /* bo qua */ }
})();
