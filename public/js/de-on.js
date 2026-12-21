/* Đề ôn theo bài khóa — màn làm bài của học sinh, mở ngay trong /khoa-hoc (#de-<mã bài tập>). Máy chủ: khoa-hoc.js + de-on.js.
   Em làm xong bấm Nộp: máy chấm liền, chỉ từng câu sai kèm đáp án. Điểm tính cho cô là LẦN NỘP ĐẦU; "Làm lại để luyện" không đổi điểm đó.
   Bài đang làm dở tự lưu vào tài khoản (kh_nhap trên máy chủ) và giữ thêm 1 bản trên máy phòng khi mất mạng; mở 2 máy thì gộp câu của cả hai.
   Trang không phát âm thanh.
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

  /* ───── tự lưu bài đang làm ─────
     Trên máy: { v: 2, tl, cuoi, ban, cho } — cho = 1: còn thay đổi chưa lên máy chủ. Bản cũ (trước 18/12) chỉ là tl. */
  function khoa(c, luyen) { return c.khoaLuu + (luyen ? '_l' : ''); }
  function ghiMay(c) {
    if (X && X !== c && X.bt === c.bt) return; // em đã mở lại đề này: để màn mới ghi
    try { localStorage.setItem(khoa(c, c.luyen), JSON.stringify({ v: 2, tl: c.tl, cuoi: c.cuoi, ban: c.ban, cho: c.doi ? 1 : 0 })); } catch (e) { /* đầy bộ nhớ: đã có bản trên máy chủ */ }
  }
  function boLuu(c, luyen) { try { localStorage.removeItem(khoa(c, luyen)); } catch (e) { /* bỏ qua */ } }
  function luu(ma) {
    if (X.kq) return;
    if (ma) X.cuoi = ma;
    X.lan++; X.doi = true;
    ghiMay(X); hen(X, 2500);
    if (X.baoLuu !== 'loi') baoLuu(X, 'dang');
  }
  function hen(c, ms) {
    var gio = Date.now();
    if (!c.tu) c.tu = gio; // gõ liên tục thì vẫn lưu ít nhất 10 giây một lần
    clearTimeout(c.hen);
    c.hen = setTimeout(function () { day(c); }, Math.max(0, Math.min(ms, c.tu + Math.max(ms, 10000) - gio)));
  }
  function baoLuu(c, t) {
    c.baoLuu = t;
    var el = X === c && $('[data-de-luu]', c.khung);
    if (!el) return;
    el.className = 'deo-luu' + (t === 'loi' ? ' is-loi' : '');
    el.textContent = t === 'dang' ? 'Đang lưu…' : t === 'xong' ? '✓ Đã lưu' : t === 'loi' ? 'Mất mạng, tạm giữ trên máy này' : '';
  }
  // Gửi bản đang làm lên máy chủ. giu = em đang rời trang
  function day(c, giu) {
    clearTimeout(c.hen); c.tu = 0;
    if (!c.doi || c.kq || c.dangNop) return Promise.resolve();
    if (c.dangLuu) return c.dangLuu.then(function () { return c.loiLuu ? null : day(c, giu); });
    var lan = c.lan;
    c.loiLuu = false;
    c.dangLuu = c.goi('POST', '/api/khoa-hoc/de-on/' + c.bt + '/nhap', { tl: c.tl, ban: c.ban, luyen: !!c.luyen, cuoi: c.cuoi }, null, giu).then(function (r) {
      c.dangLuu = null;
      if (r.khac) { // vừa làm trên máy khác: lấy thêm những câu máy này chưa có rồi gửi lại
        c.ban = r.khac.ban;
        Object.keys(r.khac.tl).forEach(function (m) { if (!coTl(c.tl, m)) { c.tl[m] = r.khac.tl[m]; if (X === c) capNhatO(m); } });
        if (X === c) dem();
        c.lan++;
        return day(c, giu);
      }
      if (!r.ok) { // đã nộp ở máy khác (hoặc cô vừa cho làm lại): mở lại đề cho đúng
        c.doi = false;
        if (X === c) mo(c.o);
        return null;
      }
      c.ban = r.ban;
      if (c.lan === lan) { c.doi = false; baoLuu(c, 'xong'); } else hen(c, 2500);
      ghiMay(c);
      return null;
    }).catch(function (e) {
      c.dangLuu = null; c.loiLuu = true;
      baoLuu(c, 'loi');
      if (X === c && !(e.status >= 400 && e.status < 500)) hen(c, 15000);
    });
    return c.dangLuu;
  }
  function coCau(tl) { return !!tl && Object.keys(tl).length > 0; }
  // Chọn bản để làm tiếp: bản trên máy chủ, bản trên máy này, hoặc gộp cả hai
  function chonNhap(may, l, boNeuDaGui) {
    if (l && l.v !== 2) l = { tl: l, cuoi: '', ban: 0, cho: 1 };
    if (!l || !coCau(l.tl)) return may || null;
    if (!may) return !l.cho && boNeuDaGui ? null : { tl: l.tl, cuoi: l.cuoi, ban: 0, cho: 1 };
    if (!l.cho) return may;
    return { tl: l.ban === may.ban ? l.tl : Object.assign({}, may.tl, l.tl), cuoi: l.cuoi || may.cuoi, ban: may.ban, cho: 1 };
  }
  function lamTiep(n) {
    X.tl = n.tl; X.ban = n.ban; X.cuoi = n.cuoi || ''; X.tiep = true; X.doi = !!n.cho;
    if (n.cho) hen(X, 500);
  }
  // Ô nên làm tiếp: ô trống đầu tiên sau chỗ em dừng
  function oTiep() {
    var ds = oCua(), i = Math.max(0, ds.indexOf(X.cuoi)), j;
    for (j = 0; j < ds.length; j++) { var k = (i + j) % ds.length; if (!daLam(ds[k])) return { ma: ds[k], n: k + 1 }; }
    return null;
  }
  function soLam(tl) { return oCua().filter(function (m) { return coTl(tl, m); }).length; }
  document.addEventListener('visibilitychange', function () { if (document.hidden && X) day(X, true); });
  window.addEventListener('pagehide', function () { if (X) day(X, true); });
  window.addEventListener('online', function () { if (X) day(X); });

  function mo(o) {
    X = { bt: o.bt, goi: o.goi, esc: o.esc, khung: o.khung, dong: o.dong, khoaLuu: 'hyv_de_' + o.bt + '_' + (o.uid || ''), o: o, tl: {}, kq: null, lo: null, sai: false, ban: 0, lan: 0, doi: false, cuoi: '' };
    var cua = X;
    X.khung.innerHTML = '<section class="kh-the"><p class="kh-cho">Đang mở đề…</p></section>';
    X.goi('GET', '/api/khoa-hoc/de-on/' + o.bt).then(function (d) {
      if (X !== cua) return;
      X.d = d;
      var n;
      if (d.nop) { X.kq = d.nop; X.tl = d.nop.tl || {}; boLuu(X); X.nhapLuyen = chonNhap(d.nhap, doc(khoa(X, true)), true); }
      else { boLuu(X, true); n = chonNhap(d.nhap, doc(khoa(X)), !!d.nhan); if (n) lamTiep(n); }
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
  function coTl(tl, ma) { var v = tl[ma]; return Array.isArray(v) ? v.length > 0 : v != null && String(v).trim() !== ''; }
  function daLam(ma) { return coTl(X.tl, ma); }

  /* ───── vẽ ───── */
  function ve() {
    var d = X.d, e = X.esc, kq = X.kq, stt = 0, phan = [], cuoi = null;
    d.cau.forEach(function (c) { if (!cuoi || cuoi.loai !== c.loai) { cuoi = { loai: c.loai, ds: [] }; phan.push(cuoi); } cuoi.ds.push(c); });
    var h = '<div class="deo' + (kq ? ' is-xong' : '') + '"><button type="button" class="kh-ve" data-de-dong><span aria-hidden="true">←</span> Khóa học</button>' +
      '<h1>' + e(d.ten) + '</h1>';
    if (kq) h += veKq() + veSai() + '<h2 class="deo-toan">Toàn bộ bài làm</h2>';
    else {
      h += '<p class="deo-phu">' + d.soCau + ' câu, khoảng ' + d.phut + ' phút. ' + (X.luyen ? 'Lần này để luyện, không đổi điểm đã nộp.' : 'Bài tự lưu vào tài khoản của em: nghỉ lúc nào cũng được, mở lại trên máy nào cũng làm tiếp được.') + '</p>' + veTiep();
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
    h += kq ? '<div class="deo-cuoi"><button type="button" class="kh-nut is-chinh" data-de-lai>' + (X.nhapLuyen ? 'Luyện lại từ đầu' : 'Làm lại để luyện') + '</button><button type="button" class="kh-nut" data-de-dong>Về Khóa học</button></div></div>'
      : '<p class="kh-loi" role="alert" data-de-loi></p></div><div class="deo-thanh"><div class="deo-tien" aria-hidden="true"><i></i></div><span class="deo-dem"><span data-de-dem></span><small class="deo-luu" data-de-luu></small></span><button type="button" class="kh-nut is-chinh" data-de-nop>Nộp bài</button></div>';
    if (kq) h = h.replace('<!--luyen-->', X.nhapLuyen ? '<button type="button" class="kh-nut is-chinh" data-de-tiep>Luyện tiếp bài đang dở (' + soLam(X.nhapLuyen.tl) + '/' + oCua().length + ' câu)</button>' : '');
    X.khung.innerHTML = h;
    gan();
    dem();
    if (!kq && (X.baoLuu || X.tiep)) baoLuu(X, X.baoLuu || (X.doi ? 'dang' : 'xong'));
  }
  // Mở lại bài dở: nhắc đã làm đến đâu + nút nhảy tới câu tiếp theo
  function veTiep() {
    if (!X.tiep) return '';
    var n = soLam(X.tl), t = oTiep();
    if (!n) return '';
    return '<div class="deo-tiep"><p><b>Bài của em còn nguyên.</b> Em đã làm ' + n + '/' + oCua().length + ' câu.</p>' +
      (t ? '<button type="button" class="kh-nut is-chinh" data-de-xem="' + t.ma + '">Làm tiếp từ câu ' + t.n + ' ↓</button>' : '<p>Đã làm hết các câu, em xem lại rồi nộp bài nhé.</p>') + '</div>';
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
        (X.kq && daLam(c.ma) ? '<p class="deo-phu">Máy chấm đoạn văn theo số chữ và các từ gợi ý em đã dùng.</p>' : '') + '</div>';
      stt = n;
    } else { // S, V, T
      h = dau(c.ma) + (c.yc ? '<p class="deo-yc">' + e(c.yc) + '</p>' : '') + '<p class="deo-hoi"' + (c.loai === 'T' ? '' : ' lang="zh-CN"') + '>' + soO(n) + e(c.hoi) + '</p>' + oGo(c.ma, n) + cham(c.ma) + '</div>';
      stt = n;
    }
    return { h: h, stt: stt };
  }
  /* ───── mục "Các câu em làm sai" (sau khi nộp) ───── */
  var TEN_NGAN = { G: 'Gõ chữ Hán', C: 'Điền từ', X: 'Xếp câu', D: 'Đọc hiểu', S: 'Sửa câu sai', V: 'Viết lại câu', T: 'Dịch câu', W: 'Viết đoạn' };
  function boDau(s) { return String(s || '').replace(/[\s，。！？、；：,.!?;:"'“”‘’（）()…·]/g, ''); }
  // Tô những chữ của đáp án mà bài em thiếu / sai (so dãy con chung dài nhất)
  function toKhac(mau, tl) {
    var a = String(mau || ''), b = boDau(tl);
    if (!b || !/[㐀-鿿]/.test(a)) return X.esc(a);
    var ca = a.split(''), n = ca.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) { d.push([]); for (j = 0; j <= m; j++) d[i].push(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) d[i][j] = ca[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    var co = [], x = 0, y = 0;
    // bài em gần như không giống đáp án thì không tô (tô cả câu chỉ rối mắt)
    if (d[0][0] < boDau(a).length * 0.35) return X.esc(a);
    while (x < n && y < m) { if (ca[x] === b[y]) { co[x] = 1; x++; y++; } else if (d[x + 1][y] >= d[x][y + 1]) x++; else y++; }
    var h = '', mo = false;
    ca.forEach(function (ch, k) {
      var thieu = !co[k] && /[㐀-鿿A-Za-z0-9]/.test(ch);
      if (thieu && !mo) { h += '<mark>'; mo = true; } else if (!thieu && mo) { h += '</mark>'; mo = false; }
      h += X.esc(ch);
    });
    return h + (mo ? '</mark>' : '');
  }
  // chữ Hán trong câu tiếng Việt -> bọc lang=zh
  function zhTrong(s) { return X.esc(s).replace(/[㐀-鿿「」]+/g, function (m) { return '<span lang="zh-CN">' + m + '</span>'; }); }
  function zhHay(s) { return /[㐀-鿿]/.test(s) ? zh(s) : X.esc(s); }
  // Danh sách ô sai theo thứ tự câu trong đề: { ma, n, c, q, i }
  function oSai() {
    var ra = [], stt = 0, k = X.kq;
    X.d.cau.forEach(function (c) {
      if (c.loai === 'C') c.manh.slice(1).forEach(function (_, i) { stt++; var ma = c.ma + '_' + i; if (k.ct[ma] && k.ct[ma].r < 1) ra.push({ ma: ma, n: stt, c: c, i: i }); });
      else if (c.loai === 'D') c.cau.forEach(function (q) { stt++; if (k.ct[q.ma] && k.ct[q.ma].r < 1) ra.push({ ma: q.ma, n: stt, c: c, q: q }); });
      else { stt++; if (k.ct[c.ma] && (k.ct[c.ma].r < 1 || (c.loai === 'W' && (k.chiLoi || {})[c.ma]))) ra.push({ ma: c.ma, n: stt, c: c }); }
    });
    return ra;
  }
  function deCua(o) {
    var c = o.c, e = X.esc;
    if (o.q) return '<span class="deo-s-nguon">Bài đọc “' + zh(c.ten) + '”</span>' + zh(o.q.hoi);
    if (c.loai === 'G') return zh(c.truoc) + ' <b class="deo-s-trong">＿＿ (' + e(c.py) + ')</b> ' + zh(c.sau);
    if (c.loai === 'C') return zh((c.manh[o.i] || '').replace(/　/g, ' ').slice(-24)) + ' <b class="deo-s-trong">＿' + (o.n) + '＿</b> ' + zh((c.manh[o.i + 1] || '').replace(/　/g, ' ').slice(0, 24));
    if (c.loai === 'X') return 'Các từ: ' + zh(c.tu.join(' / '));
    if (c.loai === 'V') return e(c.yc) + ': ' + zh(c.hoi);
    if (c.loai === 'T') return e(c.hoi);
    if (c.loai === 'S') return 'Câu sai: ' + zh(c.hoi);
    return e(c.hoi);
  }
  function veSai() {
    var ds = oSai(), e = X.esc, k = X.kq;
    if (!ds.length) return '<section class="kh-the deo-sai-hop is-sach"><h2>Các câu em làm sai</h2><p>Em không sai câu nào. Giỏi lắm! 🎉</p></section>';
    return '<section class="kh-the deo-sai-hop"><h2>Các câu em làm sai <span>(' + ds.length + ')</span></h2>' +
      '<p class="deo-phu">Đọc kỹ đáp án và giải thích, chữ <mark>tô vàng</mark> là chỗ bài em thiếu hoặc viết khác.</p><ol class="deo-sai-ds">' +
      ds.map(function (o) {
        var ct = k.ct[o.ma] || {}, a = k.dapAn[o.ma] || {}, v = X.tl[o.ma], chon = o.q && o.q.k === 'chon';
        var em = v == null || String(v).trim() === '' ? '' : chon ? (o.q.pa[v] || '') : String(v);
        var viet = !chon && o.i == null && o.c.loai !== 'G';
        var cl = (k.chiLoi || {})[o.ma], giai = [];
        if (a.giai) giai.push(e(a.giai));
        if (a.tu) giai.push(zh(a.mau) + ' <i>' + e(a.tu.py) + '</i>: ' + e(a.tu.vn) + (a.tu.hv ? ' · Hán Việt: ' + e(a.tu.hv) : '') + (a.tu.bai ? ' · từ mới ' + e(a.tu.bai) : '') + '.');
        if (ct.ghi) giai.push(e(ct.ghi));
        if (o.c.loai === 'W' && ct.r < 1) giai.push('Muốn được trọn điểm: viết ít nhất ' + X.d.nguongChu + ' chữ, dùng ít nhất ' + Math.min(4, o.c.tu.length) + ' từ gợi ý (' + zh(o.c.tu.join('、')) + '), tự viết, không chép bài đọc, và không mắc lỗi máy chỉ ra (mỗi lỗi ngữ pháp trừ 10%, lỗi dấu câu trừ 5%).');
        if (!giai.length && viet && em) giai.push('So câu của em với đáp án đúng ở trên rồi viết lại cả câu một lần cho nhớ.');
        return '<li class="deo-s ' + (ct.r > 0 ? 'is-nua' : 'is-sai') + '">' +
          '<div class="deo-s-dau"><b>Câu ' + o.n + '</b><span>' + e(TEN_NGAN[o.c.loai] || '') + '</span><em>' + (ct.r >= 1 ? 'Đủ điểm · còn lỗi cần sửa' : ct.r > 0 ? 'Được ' + Math.round(ct.r * 100) + '% điểm' : 'Sai') + '</em></div>' +
          '<p class="deo-s-de">' + deCua(o) + '</p>' +
          '<dl>' +
            '<dt>Em trả lời</dt><dd class="deo-s-em">' + (em ? zhHay(em) : '<i>(bỏ trống)</i>') + '</dd>' +
            (o.c.loai === 'W' ? '' : '<dt>Đáp án đúng</dt><dd class="deo-s-dung" lang="zh-CN">' + (viet && em ? toKhac(a.mau, em) : zhHay(a.mau || '')) + '</dd>') +
            (cl && cl.doan ? '<dt>Máy chỉ lỗi</dt><dd class="deo-s-loi"><ul>' + cl.loi.map(function (l) { return '<li>' + zhTrong(l) + '</li>'; }).join('') + '</ul><small class="deo-phu">Máy bắt các lỗi hay gặp; lỗi khác có thể máy chưa nhận ra.</small></dd>' +
              '<dt>Đoạn văn sửa lại</dt><dd class="deo-s-dung" lang="zh-CN">' + toKhac(cl.sua, em) + '</dd>' : '') +
            (cl && !cl.doan && cl.loi.length ? '<dt>Máy chỉ lỗi</dt><dd class="deo-s-loi"><ul>' + cl.loi.map(function (l) { return '<li>' + zhTrong(l) + '</li>'; }).join('') + '</ul>' +
              (cl.sua && boDau(cl.sua) !== boDau(a.mau) ? '<p>Sửa câu của em thành: ' + zh(cl.sua) + '</p>' : '') + '</dd>' : '') +
            (cl && cl.qt.length ? '<dt>Quy tắc</dt><dd class="deo-s-qt">' + cl.qt.map(zhTrong).join('<br>') + '</dd>' : '') +
            (a.khac && a.khac.length ? '<dt>Cũng đúng</dt><dd class="deo-s-khac">' + a.khac.map(zhHay).join('<br>') + '</dd>' : '') +
            (giai.length ? '<dt>Giải thích</dt><dd class="deo-s-giai">' + giai.join('<br>') + '</dd>' : '') +
          '</dl>' +
          '<button type="button" class="deo-s-xem" data-de-xem="' + o.ma + '">Xem câu này trong bài ↓</button></li>';
      }).join('') + '</ol></section>';
  }

  function veKq() {
    var k = X.kq, e = X.esc, d = X.d, loai = [];
    d.cau.forEach(function (c) { if (loai.indexOf(c.loai) < 0) loai.push(c.loai); });
    return '<section class="kh-the deo-diem"><p>' + (k.luyen ? 'Điểm lần luyện này' : 'Điểm của em') + '</p><strong>' + so(k.diem) + '<small>/10</small></strong><p>Đúng ' + k.dung + '/' + k.tong + ' câu' +
      (k.luyen ? '. Điểm cô nhận vẫn là lần nộp đầu: ' + so(k.diemCo) : k.lan > 1 ? '. Em đã làm ' + k.lan + ' lần, cao nhất ' + so(k.cao) : '') + '.</p>' +
      (k.nx ? '<p class="deo-dan"><b>Cô nhận xét:</b> ' + e(k.nx) + '</p>' : '') +
      '<ul>' + loai.map(function (l) { var p = k.phan[l], t = Math.round((100 * p.d) / p.t); return '<li><span>' + e(d.tenLoai[l]) + '</span><i><b style="width:' + t + '%"></b></i><em>' + t + '%</em></li>'; }).join('') + '</ul>' +
      (k.dung < k.tong ? '<button type="button" class="kh-nut" data-de-sai aria-pressed="' + X.sai + '">' + (X.sai ? 'Xem cả bài' : 'Chỉ xem câu sai') + '</button>' : '') + '<!--luyen--></section>' + veLan();
  }
  // Xem lại bài các lần làm (lần nộp tính điểm + các lần luyện): mở lại lúc nào cũng xem được đáp án
  function ngayGio(ms) { if (!ms) return ''; var d = new Date(ms), h = function (x) { return (x < 10 ? '0' : '') + x; }; return h(d.getHours()) + ':' + h(d.getMinutes()) + ' ' + d.getDate() + '/' + (d.getMonth() + 1); }
  function veLan() {
    var ds = X.kq.cacLan || [], xem = X.kq.xem || 0;
    if (ds.length < 2) return '<p class="deo-lan-ghi">Em mở lại đề này lúc nào cũng xem được bài làm và đáp án.</p>';
    return '<section class="kh-the deo-lan"><h2>Xem lại các lần làm</h2><p class="deo-phu">Bấm vào một lần để xem lại bài em đã làm lần đó cùng đáp án.</p><div class="deo-lan-ds">' +
      ds.map(function (l) {
        return '<button type="button" data-de-lan="' + l.k + '" aria-pressed="' + (l.k === xem) + '"><b>Lần ' + l.so + '</b><span>' + (l.chinh ? 'tính điểm' : 'luyện') + ' · ' + so(l.diem) + '/10</span><small>' + ngayGio(l.luc) + '</small></button>';
      }).join('') + '</div></section>';
  }
  function xemLan(k, nut) {
    var cua = X;
    nut.disabled = true;
    X.goi('GET', '/api/khoa-hoc/de-on/' + X.bt + '?lan=' + k).then(function (d) {
      if (X !== cua || !d.nop) return;
      X.kq = d.nop; X.tl = d.nop.tl || {}; X.sai = false;
      ve(); var h = $('.deo-lan', X.khung); if (h) h.scrollIntoView({ block: 'start' });
    }).catch(function (e) { nut.disabled = false; alert(e.message); });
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
  function veLai(ma, cuoi) { veCauLai(ma); luu(cuoi || ma); dem(); }
  // câu vừa nhận từ máy khác: cập nhật tại chỗ, không đụng ô em đang gõ
  function capNhatO(ma) {
    var g = $('[data-go="' + ma + '"]', X.khung), ch = $all('[data-ch="' + ma + '"]', X.khung);
    if (g) g.value = X.tl[ma];
    else if (ch.length) ch.forEach(function (b) { b.setAttribute('aria-pressed', Number(b.getAttribute('data-i')) === X.tl[ma]); });
    else veCauLai(ma.split('_')[0]);
  }
  function veCauLai(ma) {
    var el = $('.deo-cau[data-ma="' + ma + '"]', X.khung), c = timCau(ma), stt = 0;
    X.d.cau.some(function (x) { if (x === c) return true; stt += x.loai === 'C' ? x.manh.length - 1 : x.loai === 'D' ? x.cau.length : 1; return false; });
    var t = document.createElement('div'); t.innerHTML = veCau(c, stt).h;
    el.parentNode.replaceChild(t.firstChild, el);
  }
  function bam(ev) {
    var b = ev.target.closest('button');
    if (!b || !X.khung.contains(b)) return;
    if (b.hasAttribute('data-de-dong')) { X.dong(); return; }
    if (b.hasAttribute('data-de-nop')) { nop(); return; }
    if (b.hasAttribute('data-de-xem')) {
      var mx = b.getAttribute('data-de-xem'), dich = $('[data-ma="' + mx + '"]', X.khung) || $('[data-lo="' + mx + '"]', X.khung) || $('[data-ma="' + mx.split('_')[0] + '"]', X.khung);
      if (dich) { dich.scrollIntoView({ behavior: 'smooth', block: 'center' }); dich.classList.add('is-nhay'); setTimeout(function () { dich.classList.remove('is-nhay'); }, 1600); }
      return;
    }
    if (b.hasAttribute('data-de-lan')) { if (b.getAttribute('aria-pressed') !== 'true') xemLan(Number(b.getAttribute('data-de-lan')), b); return; }
    if (b.hasAttribute('data-de-sai')) { X.sai = !X.sai; b.setAttribute('aria-pressed', X.sai); b.textContent = X.sai ? 'Xem cả bài' : 'Chỉ xem câu sai'; dem(); return; }
    if (b.hasAttribute('data-de-lai') || b.hasAttribute('data-de-tiep')) {
      var cu = X.nhapLuyen;
      if (cu && b.hasAttribute('data-de-lai') && !window.confirm('Bỏ bài luyện đang dở và làm lại từ đầu?')) return;
      X.kq = null; X.luyen = true; X.tl = {}; X.sai = false; X.lo = null; X.tiep = false; X.doi = false; X.baoLuu = ''; X.cuoi = ''; X.ban = cu ? cu.ban : 0; X.nhapLuyen = null;
      if (b.hasAttribute('data-de-tiep')) lamTiep(cu);
      ve(); window.scrollTo(0, 0); return; }
    if (X.kq) return;
    var ma = b.getAttribute('data-ch');
    if (ma) { X.tl[ma] = Number(b.getAttribute('data-i')); $all('[data-ch="' + ma + '"]', X.khung).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); luu(ma); dem(); return; }
    if ((ma = b.getAttribute('data-lo'))) { delete X.tl[ma]; X.lo = ma; veLai(ma.split('_')[0], ma); return; }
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
      veLai(c, c + '_' + dich); return;
    }
    if ((ma = b.getAttribute('data-them'))) { if (!Array.isArray(X.tl[ma])) X.tl[ma] = []; X.tl[ma].push(Number(b.getAttribute('data-j'))); veLai(ma); return; }
    if ((ma = b.getAttribute('data-bo'))) { X.tl[ma].splice(Number(b.getAttribute('data-j')), 1); veLai(ma); }
  }
  function go(ev) { var ma = ev.target.getAttribute && ev.target.getAttribute('data-go'); if (!ma || X.kq) return; X.tl[ma] = ev.target.value; luu(ma); dem(); }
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
    clearTimeout(cua.hen); cua.dangNop = true; // chờ lần tự lưu đang chạy xong rồi mới nộp
    (cua.dangLuu || Promise.resolve()).then(function () { return cua.goi('POST', '/api/khoa-hoc/de-on/' + cua.bt, { tl: tl }); }).then(function (k) {
      cua.dangNop = false; cua.doi = false; boLuu(cua, cua.luyen);
      if (X !== cua) return;
      X.kq = k; X.tl = k.tl || {}; X.d.nhan = '';
      ve(); window.scrollTo(0, 0);
    }).catch(function (e) { cua.dangNop = false; if (X !== cua) return; if (cua.doi) hen(cua, 2500); nut.disabled = false; nut.textContent = 'Nộp bài'; $('[data-de-loi]', X.khung).textContent = e.message; });
  }
  window.HyvDeOn = { mo: mo, dong: function () { // trả về lời hứa: đã lưu xong bài dở (chờ tối đa 3 giây)
    var c = X; X = null;
    if (!c || !c.d) return Promise.resolve();
    return Promise.race([day(c, true), new Promise(function (r) { setTimeout(r, 3000); })]);
  } };
})();
