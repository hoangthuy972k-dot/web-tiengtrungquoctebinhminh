/* Đề ôn theo bài khóa — màn làm bài của học sinh, mở ngay trong /khoa-hoc (#de-<mã bài tập>). Máy chủ: khoa-hoc.js + de-on.js.
   Em làm xong bấm Nộp: máy chấm liền, chỉ từng câu sai kèm đáp án. Điểm tính cho cô là LẦN NỘP ĐẦU; "Làm lại để luyện" không đổi điểm đó.
   Bài đang làm dở tự lưu trên máy em. Trang không phát âm thanh.
   HyvDeOn.mo({ bt, goi, esc, khung, dong, uid }) — khoa-hoc.js gọi. */
(function () {
  'use strict';
  var X = null; // { bt, goi, esc, khung, dong, khoaLuu, d, tl, kq, lo, sai }
  var NHAC = { G: 'Nhìn pinyin trong ngoặc, gõ chữ Hán còn thiếu.', C: 'Chạm vào chỗ trống rồi chọn từ. Trong khung có từ thừa.', X: 'Chạm từng từ theo đúng thứ tự. Chạm lại để bỏ ra.',
    D: 'Đọc kỹ cả bài rồi trả lời. Câu tự viết thì trả lời ngắn gọn bằng chữ Hán.', S: 'Câu dưới đây có chỗ sai. Gõ lại cả câu cho đúng.', V: 'Viết lại theo yêu cầu. Gõ cả câu.', T: 'Gõ cả câu bằng chữ Hán.', W: '' };
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function so(x) { return String(x == null ? '' : x).replace('.', ','); }
  function soChu(s) { return (String(s || '').match(/[㐀-鿿]/g) || []).length; }
  function doc(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function luu() { if (X.kq || X.luyen) return; try { localStorage.setItem(X.khoaLuu, JSON.stringify(X.tl)); } catch (e) { /* đầy bộ nhớ: bỏ qua */ } }
  function boLuu() { try { localStorage.removeItem(X.khoaLuu); } catch (e) { /* bỏ qua */ } }

  function mo(o) {
    X = { bt: o.bt, goi: o.goi, esc: o.esc, khung: o.khung, dong: o.dong, khoaLuu: 'hyv_de_' + o.bt + '_' + (o.uid || ''), tl: {}, kq: null, lo: null, sai: false };
    var cua = X;
    X.khung.innerHTML = '<section class="kh-the"><p class="kh-cho">Đang mở đề…</p></section>';
    X.goi('GET', '/api/khoa-hoc/de-on/' + o.bt).then(function (d) {
      if (X !== cua) return;
      X.d = d;
      if (d.nop) { X.kq = d.nop; X.tl = d.nop.tl || {}; } else X.tl = doc(X.khoaLuu) || {};
      ve();
    }).catch(function (e) {
      if (X !== cua) return;
      X.khung.innerHTML = '<section class="kh-the kh-giua"><p class="kh-to">' + X.esc(e.message) + '</p><a class="kh-nut" href="/khoa-hoc">Về Khóa học</a></section>';
    });
  }

  // mọi ô trả lời của đề
  function oCua() {
    var ra = [];
    X.d.cau.forEach(function (c) {
      if (c.loai === 'C') c.manh.slice(1).forEach(function (_, i) { ra.push(c.ma + '_' + i); });
      else if (c.loai === 'D') c.cau.forEach(function (q) { ra.push(q.ma); });
      else ra.push(c.ma);
    });
    return ra;
  }
  function daLam(ma) { var v = X.tl[ma]; return Array.isArray(v) ? v.length > 0 : v != null && String(v).trim() !== ''; }

  /* ───── vẽ ───── */
  function ve() {
    var d = X.d, e = X.esc, kq = X.kq, stt = 0, phan = [], cuoi = null;
    d.cau.forEach(function (c) { if (!cuoi || cuoi.loai !== c.loai) { cuoi = { loai: c.loai, ds: [] }; phan.push(cuoi); } cuoi.ds.push(c); });
    var h = '<div class="deo' + (kq ? ' is-xong' : '') + '"><button type="button" class="kh-ve" data-de-dong><span aria-hidden="true">←</span> Khóa học</button>' +
      '<h1>' + e(d.ten) + '</h1>';
    if (kq) h += veKq();
    else {
      h += '<p class="deo-phu">' + d.soCau + ' câu, khoảng ' + d.phut + ' phút. ' + (X.luyen ? 'Lần này để luyện, không đổi điểm đã nộp.' : 'Bài tự lưu trên máy này, em có thể nghỉ rồi làm tiếp.') + '</p>';
      if (d.nhan) h += '<p class="kh-lai"><b>Cô nhắn:</b> ' + e(d.nhan) + '</p>';
      if (d.ghiChu) h += '<p class="deo-dan"><b>Cô dặn:</b> ' + e(d.ghiChu) + '</p>';
      h += '<details class="deo-ban"><summary>Máy chưa gõ được chữ Hán?</summary><p><b>iPhone:</b> Cài đặt → Cài đặt chung → Bàn phím → Bàn phím → Thêm bàn phím mới → Tiếng Trung, Giản thể → Bính âm. ' +
        '<b>Android (Gboard):</b> Cài đặt Gboard → Ngôn ngữ → Thêm bàn phím → Tiếng Trung, Giản thể. <b>Windows:</b> Cài đặt → Thời gian và ngôn ngữ → thêm Tiếng Trung, rồi bấm phím Windows + phím cách để đổi.</p></details>';
    }
    phan.forEach(function (p, pi) {
      h += '<section class="deo-phan' + (p.loai === 'D' ? ' is-doc' : '') + '"><h2>Phần ' + (pi + 1) + '. ' + e(d.tenLoai[p.loai]) + '</h2>' + (NHAC[p.loai] ? '<p class="deo-phu">' + NHAC[p.loai] + '</p>' : '');
      p.ds.forEach(function (c) { var r = veCau(c, stt); stt = r.stt; h += r.h; });
      h += '</section>';
    });
    h += kq ? '<div class="deo-cuoi"><button type="button" class="kh-nut is-chinh" data-de-lai>Làm lại để luyện</button><button type="button" class="kh-nut" data-de-dong>Về Khóa học</button></div></div>'
      : '<p class="kh-loi" role="alert" data-de-loi></p></div><div class="deo-thanh"><div class="deo-tien" aria-hidden="true"><i></i></div><span data-de-dem></span><button type="button" class="kh-nut is-chinh" data-de-nop>Nộp bài</button></div>';
    X.khung.innerHTML = h;
    gan();
    dem();
  }
  function soO(n) { return '<span class="deo-so">' + n + '</span>'; }
  function zh(s) { return '<span lang="zh-CN">' + X.esc(s) + '</span>'; }
  function oGo(ma, n, dai) {
    var v = X.tl[ma] || '';
    if (dai) return '<textarea class="deo-go" rows="' + dai + '" lang="zh-CN" data-go="' + ma + '" aria-label="Câu ' + n + '" autocomplete="off" spellcheck="false" maxlength="' + (dai > 3 ? 1200 : 200) + '"' + (X.kq ? ' readonly' : '') + '>' + X.esc(v) + '</textarea>';
    return '<input class="deo-go" type="text" lang="zh-CN" data-go="' + ma + '" value="' + X.esc(v) + '" aria-label="Câu ' + n + '" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="200"' + (X.kq ? ' readonly' : '') + '>';
  }
  function dungSai(ma) { var k = X.kq && X.kq.ct[ma]; return !k ? '' : k.r >= 1 ? ' is-dung' : k.r > 0 ? ' is-nua' : ' is-sai'; }
  // Lời chấm dưới mỗi câu
  function cham(ma) {
    var k = X.kq && X.kq.ct[ma], a = X.kq && X.kq.dapAn[ma];
    if (!k) return '';
    var h = '';
    if (k.r >= 1 && !k.ghi) return ''; // câu đúng: viền và số màu xanh là đủ
    if (!daLam(ma)) h += '<b>Em bỏ trống câu này.</b> ';
    if (k.ghi && daLam(ma)) h += X.esc(k.ghi) + ' ';
    if (k.r < 1 && a && a.mau) h += '<span class="deo-mau">Đáp án: ' + (/[㐀-鿿]/.test(a.mau) ? zh(a.mau) : X.esc(a.mau)) + '</span>';
    if (k.r < 1 && a && a.giai) h += '<span class="deo-giai">' + X.esc(a.giai) + '</span>';
    return h ? '<div class="deo-cham' + dungSai(ma) + '">' + h + '</div>' : '';
  }
  function chonHtml(q) {
    return '<div class="deo-pa">' + q.pa.map(function (p, i) {
      var on = X.tl[q.ma] === i, dap = X.kq && X.kq.dapAn[q.ma] && X.kq.dapAn[q.ma].so === i;
      return '<button type="button" data-ch="' + q.ma + '" data-i="' + i + '" aria-pressed="' + on + '"' + (dap ? ' class="is-dap"' : '') + (X.kq ? ' disabled' : '') + '>' + (q.vn ? X.esc(p) : zh(p)) + '</button>';
    }).join('') + '</div>';
  }
  function veCau(c, stt) {
    var e = X.esc, h = '', n = stt + 1;
    var dau = function (ma) { return '<div class="deo-cau' + dungSai(ma) + '" data-ma="' + ma + '">'; };
    if (c.loai === 'G') {
      h = dau(c.ma) + '<p class="deo-hoi" lang="zh-CN">' + soO(n) + e(c.truoc) + '<span class="deo-ngan">' + oGo(c.ma, n) + '<i>' + e(c.py) + '</i></span>' + e(c.sau) + '</p>' + cham(c.ma) + '</div>';
      stt = n;
    } else if (c.loai === 'C') {
      var m = c.manh.length - 1, ds = [];
      for (var i = 0; i < m; i++) ds.push(c.ma + '_' + i);
      var dung = ds.map(function (x) { return X.tl[x]; });
      h = '<div class="deo-cau' + (X.kq ? (ds.every(function (x) { return X.kq.ct[x].r >= 1; }) ? ' is-dung' : ' is-sai') : '') + '" data-ma="' + c.ma + '"><p class="deo-doan" lang="zh-CN">' + c.manh.map(function (t, j) {
        t = e(t).replace(/　/g, '<br>'); // hội thoại: mỗi lượt nói một dòng
        if (j === m) return t;
        var ma = ds[j];
        return t + '<button type="button" class="deo-lo' + (X.lo === ma ? ' is-nay' : '') + dungSai(ma) + '" data-lo="' + ma + '"' + (X.kq ? ' disabled' : '') + ' aria-label="Chỗ trống ' + (stt + j + 1) + (X.tl[ma] ? ': ' + e(X.tl[ma]) : '') + '">' + (X.tl[ma] ? e(X.tl[ma]) : '<small>' + (stt + j + 1) + '</small>') + '</button>';
      }).join('') + '</p>';
      if (X.kq) {
        var s = ds.filter(function (x) { return X.kq.ct[x].r < 1; });
        h += '<div class="deo-cham ' + (s.length ? 'is-sai' : 'is-dung') + '">' + (s.length ? s.map(function (x) { return '<span class="deo-mau">Chỗ ' + (stt + ds.indexOf(x) + 1) + ': ' + zh(X.kq.dapAn[x].mau) + '</span>'; }).join('') : '<b>Đúng hết.</b>') + '</div>';
      } else h += '<div class="deo-kho" lang="zh-CN">' + c.kho.map(function (w) { return '<button type="button" data-kho="' + e(w) + '" data-c="' + c.ma + '"' + (dung.indexOf(w) >= 0 ? ' class="is-dung-roi"' : '') + '>' + e(w) + '</button>'; }).join('') + '</div>';
      h += '</div>';
      stt += m;
    } else if (c.loai === 'X') {
      var a = Array.isArray(X.tl[c.ma]) ? X.tl[c.ma] : null;
      h = dau(c.ma) + '<div class="deo-xep" lang="zh-CN">' + soO(n) + (a ? a.map(function (w, j) { return '<button type="button" data-bo="' + c.ma + '" data-j="' + j + '">' + e(c.tu[w]) + '</button>'; }).join('') : X.kq && X.tl[c.ma] ? '<span class="deo-hoi">' + e(X.tl[c.ma]) + '</span>' : '') + '</div>' +
        (X.kq ? '' : '<div class="deo-kho" lang="zh-CN">' + c.tu.map(function (w, j) { return a && a.indexOf(j) >= 0 ? '' : '<button type="button" data-them="' + c.ma + '" data-j="' + j + '">' + e(w) + '</button>'; }).join('') + '</div>') + cham(c.ma) + '</div>';
      stt = n;
    } else if (c.loai === 'D') {
      h = '<div class="deo-doc"><article class="deo-bai" lang="zh-CN"><h3>' + e(c.ten) + '</h3>' + c.doan.map(function (p) { return '<p>' + e(p) + '</p>'; }).join('') + '</article><div class="deo-hoi-ds">' +
        c.cau.map(function (q) {
          stt++;
          return dau(q.ma) + '<p class="deo-hoi" lang="zh-CN">' + soO(stt) + e(q.hoi) + '</p>' + (q.k === 'chon' ? chonHtml(q) : oGo(q.ma, stt, q.dai ? 2 : 0)) + cham(q.ma) + '</div>';
        }).join('') + '</div></div>';
    } else if (c.loai === 'W') {
      h = dau(c.ma) + '<p class="deo-hoi">' + soO(n) + e(c.hoi) + '</p><p class="deo-phu">Viết ít nhất ' + X.d.nguongChu + ' chữ, dùng ít nhất ' + Math.min(4, c.tu.length) + ' từ dưới đây.</p>' +
        '<div class="deo-goi" lang="zh-CN">' + c.tu.map(function (w) { return '<span data-vt="' + e(w) + '">' + e(w) + '</span>'; }).join('') + '</div>' + oGo(c.ma, n, 6) + (X.kq ? '' : '<p class="deo-phu" data-dem-chu="' + c.ma + '"></p>') + cham(c.ma) +
        (X.kq && daLam(c.ma) ? '<p class="deo-phu">Máy mới đếm chữ và từ. Cô sẽ đọc lại đoạn văn và có thể chỉnh điểm phần này.</p>' : '') + '</div>';
      stt = n;
    } else { // S, V, T
      h = dau(c.ma) + (c.yc ? '<p class="deo-yc">' + e(c.yc) + '</p>' : '') + '<p class="deo-hoi"' + (c.loai === 'T' ? '' : ' lang="zh-CN"') + '>' + soO(n) + e(c.hoi) + '</p>' + oGo(c.ma, n) + cham(c.ma) + '</div>';
      stt = n;
    }
    return { h: h, stt: stt };
  }
  function veKq() {
    var k = X.kq, e = X.esc, d = X.d, loai = [];
    d.cau.forEach(function (c) { if (loai.indexOf(c.loai) < 0) loai.push(c.loai); });
    return '<section class="kh-the deo-diem"><p>' + (k.luyen ? 'Điểm lần luyện này' : 'Điểm của em') + '</p><strong>' + so(k.diem) + '<small>/10</small></strong><p>Đúng ' + k.dung + '/' + k.tong + ' câu' +
      (k.luyen ? '. Điểm cô nhận vẫn là lần nộp đầu: ' + so(k.diemCo) : k.lan > 1 ? '. Em đã làm ' + k.lan + ' lần, cao nhất ' + so(k.cao) : '') + '.</p>' +
      (k.nx ? '<p class="deo-dan"><b>Cô nhận xét:</b> ' + e(k.nx) + '</p>' : '') +
      '<ul>' + loai.map(function (l) { var p = k.phan[l], t = Math.round((100 * p.d) / p.t); return '<li><span>' + e(d.tenLoai[l]) + '</span><i><b style="width:' + t + '%"></b></i><em>' + t + '%</em></li>'; }).join('') + '</ul>' +
      (k.dung < k.tong ? '<button type="button" class="kh-nut" data-de-sai aria-pressed="' + X.sai + '">' + (X.sai ? 'Xem cả bài' : 'Chỉ xem câu sai') + '</button>' : '') + '</section>';
  }

  /* ───── đếm câu, thao tác ───── */
  function dem() {
    if (X.kq) { $('.deo', X.khung).classList.toggle('is-chi-sai', X.sai); return; }
    var ds = oCua(), n = ds.filter(daLam).length;
    $('[data-de-dem]', X.khung).textContent = n + '/' + ds.length + ' câu đã làm';
    $('.deo-tien i', X.khung).style.width = (100 * n) / ds.length + '%';
    $all('[data-dem-chu]', X.khung).forEach(function (p) {
      var v = X.tl[p.getAttribute('data-dem-chu')] || '';
      p.textContent = soChu(v) + ' chữ';
      $all('[data-vt]', p.parentNode).forEach(function (s) { s.classList.toggle('is-co', v.indexOf(s.getAttribute('data-vt')) >= 0); });
    });
  }
  function timCau(ma) { return X.d.cau.filter(function (c) { return c.ma === ma; })[0]; }
  // vẽ lại đúng 1 câu (không mất chỗ đang gõ ở câu khác)
  function veLai(ma) {
    var el = $('.deo-cau[data-ma="' + ma + '"]', X.khung), c = timCau(ma), stt = 0;
    X.d.cau.some(function (x) { if (x === c) return true; stt += x.loai === 'C' ? x.manh.length - 1 : x.loai === 'D' ? x.cau.length : 1; return false; });
    var t = document.createElement('div'); t.innerHTML = veCau(c, stt).h;
    el.parentNode.replaceChild(t.firstChild, el);
    luu(); dem();
  }
  function bam(ev) {
    var b = ev.target.closest('button');
    if (!b || !X.khung.contains(b)) return;
    if (b.hasAttribute('data-de-dong')) { X.dong(); return; }
    if (b.hasAttribute('data-de-nop')) { nop(); return; }
    if (b.hasAttribute('data-de-sai')) { X.sai = !X.sai; b.setAttribute('aria-pressed', X.sai); b.textContent = X.sai ? 'Xem cả bài' : 'Chỉ xem câu sai'; dem(); return; }
    if (b.hasAttribute('data-de-lai')) { X.kq = null; X.luyen = true; X.tl = {}; X.sai = false; X.lo = null; ve(); window.scrollTo(0, 0); return; }
    if (X.kq) return;
    var ma = b.getAttribute('data-ch');
    if (ma) { X.tl[ma] = Number(b.getAttribute('data-i')); $all('[data-ch="' + ma + '"]', X.khung).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); luu(); dem(); return; }
    if ((ma = b.getAttribute('data-lo'))) { delete X.tl[ma]; X.lo = ma; veLai(ma.split('_')[0]); return; }
    if (b.hasAttribute('data-kho')) {
      var c = b.getAttribute('data-c'), w = b.getAttribute('data-kho'), m = timCau(c).manh.length - 1, trong = [], i, dich = null;
      for (i = 0; i < m; i++) if (X.tl[c + '_' + i] === w) delete X.tl[c + '_' + i];
      for (i = 0; i < m; i++) if (!X.tl[c + '_' + i]) trong.push(i);
      if (X.lo && X.lo.split('_')[0] === c) dich = Number(X.lo.split('_')[1]);
      if (dich == null) dich = trong[0];
      X.tl[c + '_' + dich] = w;
      trong = trong.filter(function (x) { return x !== dich; });
      var sau = trong.filter(function (x) { return x > dich; });
      X.lo = trong.length ? c + '_' + (sau.length ? sau[0] : trong[0]) : null; // nhảy sang chỗ trống kế tiếp
      veLai(c); return;
    }
    if ((ma = b.getAttribute('data-them'))) { if (!Array.isArray(X.tl[ma])) X.tl[ma] = []; X.tl[ma].push(Number(b.getAttribute('data-j'))); veLai(ma); return; }
    if ((ma = b.getAttribute('data-bo'))) { X.tl[ma].splice(Number(b.getAttribute('data-j')), 1); veLai(ma); }
  }
  function go(ev) { var ma = ev.target.getAttribute && ev.target.getAttribute('data-go'); if (!ma || X.kq) return; X.tl[ma] = ev.target.value; luu(); dem(); }
  function gan() {
    if (X.khung.__deOn) return;
    X.khung.__deOn = 1;
    X.khung.addEventListener('click', function (e) { if (X && X.d) bam(e); });
    X.khung.addEventListener('input', function (e) { if (X && X.d) go(e); });
  }
  function nop() {
    var ds = oCua(), trong = ds.filter(function (m) { return !daLam(m); }).length;
    if (!window.confirm(trong ? 'Em còn ' + trong + ' câu chưa làm. Vẫn nộp bài?' : 'Nộp bài cho máy chấm nhé?')) return;
    var tl = {};
    ds.forEach(function (m) { var v = X.tl[m]; if (!daLam(m)) return; tl[m] = Array.isArray(v) ? v.map(function (j) { return timCau(m).tu[j]; }).join('') : v; });
    var nut = $('[data-de-nop]', X.khung), cua = X;
    nut.disabled = true; nut.textContent = 'Đang chấm…';
    X.goi('POST', '/api/khoa-hoc/de-on/' + X.bt, { tl: tl }).then(function (k) {
      if (X !== cua) return;
      if (!X.luyen) boLuu();
      X.kq = k; X.tl = k.tl || {}; X.d.nhan = '';
      ve(); window.scrollTo(0, 0);
    }).catch(function (e) { if (X !== cua) return; nut.disabled = false; nut.textContent = 'Nộp bài'; $('[data-de-loi]', X.khung).textContent = e.message; });
  }
  window.HyvDeOn = { mo: mo, dong: function () { X = null; } };
})();
