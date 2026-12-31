/* Trang quản trị — "📝 Đề ôn theo bài khóa" trong trình soạn buổi học (admin-khoa-hoc.js gọi). Máy chủ: khoa-hoc.js + de-on.js, kho câu hỏi: de-on/*.txt
   Cô tích bài khóa (vd bài 3 khóa 1, 2 + cả bài 2) → chọn số câu từng dạng → "Soạn đề": máy rút câu từ kho, ưu tiên câu lớp chưa làm
   → cô xem trước kèm đáp án, đổi / bỏ từng câu → lưu buổi học là giao.
   moBai: xem bài làm 1 em, sửa điểm từng câu. moThongKe: câu cả lớp hay sai. */
(function () {
  'use strict';
  var KHO = null, CAU = {}, dangTai = false, DD = null; // CAU: 'hsk3|3.1' -> [câu] · DD: hàm daDung(it) của trình soạn buổi
  var MUC = { ngan: ['Ngắn', { G: 4, C: 1, X: 2, D: 1, S: 2, V: 1, T: 2, W: 0 }], vua: ['Vừa', { G: 6, C: 1, X: 4, D: 1, S: 3, V: 2, T: 4, W: 1 }], dai: ['Dài', { G: 10, C: 2, X: 6, D: 2, S: 5, V: 3, T: 6, W: 1 }] };
  var MOI = { C: 5, D: 6 }; // 1 đoạn điền = 5 câu, 1 bài đọc = 6 câu
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function so(x) { return x == null ? '—' : String(x).replace('.', ','); }
  function zh(s) { return '<span class="kh-zh" lang="zh-CN">' + esc(s) + '</span>'; }
  function chuHan(s) { return /[㐀-鿿]/.test(s) ? zh(s) : esc(s); }
  function xao(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function soCau(c) { return c.so || 1; }

  function capNho() { try { return localStorage.getItem('hyv_deo_cap') || 'hsk3'; } catch (e) { return 'hsk3'; } }
  function moi(it) { it.cap = capNho(); it.nguon = []; it.cau = []; it.so = Object.assign({}, MUC.vua[1]); it.on = 40; }
  function cap(it) { return KHO && (KHO.cap.filter(function (c) { return c.cap === it.cap; })[0] || KHO.cap[0]); }
  function kho(it) { var o = []; (it.nguon || []).forEach(function (k) { o = o.concat(CAU[it.cap + '|' + k] || []); }); return o; }
  function cauCua(it, ma) { return kho(it).filter(function (c) { return c.ma === ma; })[0]; }
  function baiLon(it) { return Math.max.apply(null, it.nguon.map(function (k) { return Number(k.split('.')[0]); })); }
  // tải câu của các bài khóa đã tích
  function taiCau(it, api) {
    var thieu = (it.nguon || []).filter(function (k) { return !CAU[it.cap + '|' + k]; });
    if (!thieu.length) return Promise.resolve();
    return api('GET', '/api/admin/khoa-hoc/de-on/cau?cap=' + it.cap + '&nguon=' + thieu.join(',')).then(function (d) {
      thieu.forEach(function (k) { CAU[it.cap + '|' + k] = d.cau.filter(function (c) { return c.khoa === k; }); });
    });
  }

  /* ───── rút câu ───── */
  // 2026-12-21 cô: "không cho lặp lại nội dung". Mỗi câu có c.trung = các câu khác trong kho cùng nội dung
  // (cùng một câu Trung ở dạng khác, vd. câu xếp 我上楼去给你拿一把伞 và câu dịch có đáp án y hệt) — máy chủ de-on.js trungCua.
  // Trong 1 đề: không bao giờ rút 2 câu trùng nhau (thà ít câu hơn). Giữa các đề: câu lớp đã làm, hoặc trùng nội dung câu đã làm, xếp sau cùng.
  function cu(daDung, c) { return daDung[c.ma] || (c.trung || []).some(function (m) { return daDung[m]; }) ? 1 : 0; }
  function chiem(co, c) { co[c.ma] = 1; (c.trung || []).forEach(function (m) { co[m] = 1; }); }
  // Chia đều các bài khóa trong nhóm; câu lớp đã làm (daDung) xếp sau cùng; bỏ câu trong boQua (đã rút hoặc trùng câu đã rút)
  function rut(ds, n, daDung, boQua) {
    var nhom = {}, ra = [];
    xao(ds).filter(function (c) { return !boQua[c.ma]; }).sort(function (a, b) { return cu(daDung, a) - cu(daDung, b); }).forEach(function (c) { (nhom[c.khoa] = nhom[c.khoa] || []).push(c); });
    var k = xao(Object.keys(nhom));
    while (ra.length < n && k.length) k = k.filter(function (x) {
      while (ra.length < n && nhom[x].length) { var c = nhom[x].shift(); if (boQua[c.ma]) continue; ra.push(c); chiem(boQua, c); break; }
      return nhom[x].length;
    });
    return ra;
  }
  function soan(it, daDung) {
    var lon = String(baiLon(it)), theo = {}, co = {};
    // Bài đọc, đoạn điền, đoạn viết rút trước (ít lựa chọn, chứa nhiều câu) — câu lẻ rút sau sẽ tránh trùng với chúng
    ['D', 'C', 'W'].concat(KHO.loai.filter(function (l) { return 'DCW'.indexOf(l) < 0; })).forEach(function (l) {
      var n = it.so[l] || 0, ds = kho(it).filter(function (c) { return c.loai === l; });
      var m = ds.filter(function (c) { return c.khoa.split('.')[0] === lon; }), cuu = ds.filter(function (c) { return c.khoa.split('.')[0] !== lon; });
      var nCu = cuu.length ? (n === 1 ? 0 : Math.round(n * it.on / 100)) : 0, a;
      // ...mà chỉ lấy 1: ưu tiên bài khóa mới nhất (dùng được nhiều từ nhất)
      if (n === 1 && (l === 'D' || l === 'C' || l === 'W')) { a = m.filter(function (c) { return !co[c.ma]; }).sort(function (x, y) { return (cu(daDung, x) - cu(daDung, y)) || (x.khoa < y.khoa ? 1 : -1); }).slice(0, 1); a.forEach(function (c) { chiem(co, c); }); }
      else a = rut(m, n - nCu, daDung, co);
      a = a.concat(rut(cuu, n - a.length, daDung, co));
      if (a.length < n) a = a.concat(rut(m.concat(cuu), n - a.length, daDung, co));
      theo[l] = a;
    });
    it.cau = [];
    KHO.loai.forEach(function (l) { (theo[l] || []).forEach(function (c) { it.cau.push(c.ma); }); });
  }
  function doi(it, ma, daDung) {
    var c = cauCua(it, ma), co = {};
    it.cau.forEach(function (m) { if (m === ma) return; var x = cauCua(it, m); if (x) chiem(co, x); else co[m] = 1; });
    co[ma] = 1;
    it.boQua = it.boQua || {}; it.boQua[ma] = 1;
    var ds = kho(it).filter(function (x) { return x.loai === c.loai && !co[x.ma]; });
    var moiHon = ds.filter(function (x) { return !it.boQua[x.ma]; });
    if (!moiHon.length) { it.boQua = {}; moiHon = ds; }
    if (!moiHon.length) return false;
    var cungBai = moiHon.filter(function (x) { return x.khoa.split('.')[0] === c.khoa.split('.')[0]; });
    it.cau[it.cau.indexOf(ma)] = rut(cungBai.length ? cungBai : moiHon, 1, daDung, {})[0].ma;
    return true;
  }

  /* ───── trình soạn ───── */
  function ve(it, i) {
    if (!KHO) return '<p class="tr-muted">Đang tải kho câu hỏi…</p>';
    var c = cap(it);
    if (!c) return '<p class="kh-a-loi">Chưa có kho câu hỏi.</p>';
    if (it.coNop) return '<p class="kh-a-nho">Đề này đã có em làm nên không đổi câu hỏi nữa. Cô vẫn sửa được hạn nộp và lời dặn. Muốn giao câu khác, cô thêm một đề mới.</p>' + veCauDe(it, i, true);
    it.so = it.so || Object.assign({}, MUC.vua[1]); if (it.on == null) it.on = 40;
    var tich = {}; it.nguon.forEach(function (k) { tich[k] = 1; });
    if (c.cap !== it.cap) it.cap = c.cap;
    var h = '<div class="deoa" data-deoa="' + i + '">' + (KHO.cap.length > 1 ? '<p class="deoa-b">Cấp</p><div class="deoa-muc deoa-cap">' + KHO.cap.map(function (x) {
      return '<button type="button" class="kh-a-chip' + (x.cap === c.cap ? ' is-chon' : '') + '" data-cap="' + x.cap + '" aria-pressed="' + (x.cap === c.cap) + '">' + esc(x.ten) + '</button>';
    }).join('') + '</div>' : '') + '<p class="deoa-b">1. Tích bài khóa đã học</p><div class="deoa-bai">' + c.bai.map(function (b) {
      var ca = b.khoa.every(function (k) { return tich[b.so + '.' + k.k]; });
      return '<div class="deoa-hang"><button type="button" class="deoa-ten" data-cabai="' + b.so + '" aria-pressed="' + ca + '" title="Tích / bỏ cả bài"><b>Bài ' + b.so + '</b> ' + zh(b.zh) + '</button><div class="deoa-khoa">' +
        b.khoa.map(function (k) { var m = b.so + '.' + k.k; return '<button type="button" data-khoa="' + m + '" aria-pressed="' + !!tich[m] + '" title="' + esc('Bài khóa ' + k.k + ': ' + k.ten + '\n' + k.tu.join('、')) + '" aria-label="Bài ' + b.so + ' bài khóa ' + k.k + '">' + k.k + '</button>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
    if (it.nguon.length) {
      var lon = baiLon(it), tu = function (moiHay) {
        var o = []; c.bai.forEach(function (b) { if ((b.so === lon) === moiHay) b.khoa.forEach(function (k) { if (tich[b.so + '.' + k.k]) o = o.concat(k.tu); }); }); return o;
      };
      var tm = tu(true), tc = tu(false);
      h += '<p class="deoa-tu"><b>Bài ' + lon + ', ' + tm.length + ' từ:</b> ' + zh(tm.join('、')) + '</p>' + (tc.length ? (tc.length > 60 ? '<details class="deoa-tu"><summary>Ôn lại ' + tc.length + ' từ (bấm để xem)</summary>' + zh(tc.join('、')) + '</details>' : '<p class="deoa-tu"><b>Ôn lại, ' + tc.length + ' từ:</b> ' + zh(tc.join('、')) + '</p>') : '');
      var tong = 0, pool = {};
      kho(it).forEach(function (x) { pool[x.loai] = (pool[x.loai] || 0) + 1; });
      KHO.loai.forEach(function (l) { tong += Math.min(it.so[l] || 0, pool[l] || 0) * (MOI[l] || 1); });
      h += '<p class="deoa-b">2. Chọn số câu</p><div class="deoa-muc">' + Object.keys(MUC).map(function (k) {
        var on = KHO.loai.every(function (l) { return it.so[l] === MUC[k][1][l]; });
        return '<button type="button" class="kh-a-chip' + (on ? ' is-chon' : '') + '" data-muc="' + k + '" aria-pressed="' + on + '">' + MUC[k][0] + '</button>';
      }).join('') + (tc.length ? '<label class="deoa-on">Phần ôn bài cũ <select data-on>' + [20, 40, 60].map(function (p) { return '<option value="' + p + '"' + (it.on === p ? ' selected' : '') + '>' + p + '%</option>'; }).join('') + '</select></label>' : '') + '</div>' +
        '<div class="deoa-so">' + KHO.loai.map(function (l) {
          var n = it.so[l] || 0, max = pool[l] || 0, dd = DD ? DD(it) : {}, moiCon = kho(it).filter(function (c) { return c.loai === l && !cu(dd, c); }).length;
          return '<div><span>' + esc(KHO.tenLoai[l]) + '<small>' + (MOI[l] ? (l === 'D' ? 'bài, mỗi bài 6 câu hỏi' : 'đoạn, mỗi đoạn 5 chỗ trống') : 'câu') + ' · kho có ' + max + (max && moiCon < max ? ', còn ' + moiCon + ' chưa giao' : '') + '</small></span>' +
            '<button type="button" data-tru="' + l + '" aria-label="Bớt ' + esc(KHO.tenLoai[l]) + '"' + (n ? '' : ' disabled') + '>−</button><b>' + Math.min(n, max || n) + '</b><button type="button" data-cong="' + l + '" aria-label="Thêm ' + esc(KHO.tenLoai[l]) + '"' + (n < max ? '' : ' disabled') + '>+</button></div>';
        }).join('') + '</div>' +
        '<button type="button" class="btn ' + (it.cau.length ? 'btn-outline' : 'btn-primary') + '" data-soan' + (tong ? '' : ' disabled') + '>' + (it.cau.length ? '↻ Soạn lại đề khác' : 'Soạn đề ' + tong + ' câu') + '</button>';
    }
    if (it.canSoan && it.cau.length) h += '<p class="kh-a-loi">Cô vừa đổi bài khóa hoặc số câu. Bấm "Soạn lại đề khác" để đề theo lựa chọn mới.</p>';
    return h + (it.cau.length ? veCauDe(it, i) : '') + '</div>';
  }
  function dapCua(c, ma) { var d = c.dap[ma || c.ma]; return d ? d.mau : ''; }
  function veCauDe(it, i, khoa) {
    var ds = it.cau.map(function (m) { return cauCua(it, m); }).filter(Boolean), tong = ds.reduce(function (s, c) { return s + soCau(c); }, 0), loai = '';
    if (!ds.length) return '';
    return '<details class="deoa-xem" data-xemde' + (it.dongXem ? '' : ' open') + '><summary>3. Xem trước đề: ' + tong + ' câu (có đáp án)</summary>' + ds.map(function (c) {
      var t = c.loai !== loai ? '<p class="deoa-loai">' + esc(KHO.tenLoai[loai = c.loai]) + '</p>' : '', p;
      if (c.loai === 'G') p = '<p>' + zh(c.truoc) + '<u class="kh-zh">' + esc(dapCua(c)) + '</u> (' + esc(c.py) + ') ' + zh(c.sau) + '</p>';
      else if (c.loai === 'C') p = '<p class="kh-zh" lang="zh-CN">' + c.manh.map(function (m, j) { return esc(m).replace(/　/g, '<br>') + (j < c.manh.length - 1 ? '<u>' + esc(dapCua(c, c.ma + '_' + j)) + '</u>' : ''); }).join('') + '</p>';
      else if (c.loai === 'X') p = '<p>' + zh(c.tu.join(' / ')) + '</p><p class="deoa-dap">→ ' + zh(dapCua(c)) + '</p>';
      else if (c.loai === 'D') p = '<details><summary>' + zh(c.ten) + ' · ' + c.doan.join('').length + ' chữ, ' + c.cau.length + ' câu hỏi</summary>' + c.doan.map(function (x) { return '<p class="kh-zh" lang="zh-CN">' + esc(x) + '</p>'; }).join('') +
        '<ol>' + c.cau.map(function (q) { return '<li>' + zh(q.hoi) + '<br><span class="deoa-dap">→ ' + chuHan(dapCua(c, q.ma)) + '</span></li>'; }).join('') + '</ol></details>';
      else if (c.loai === 'W') p = '<p>' + esc(c.hoi) + '</p><p class="deoa-dap">' + zh(c.tu.join('、')) + '</p>';
      else p = '<p>' + (c.yc ? '<b>' + esc(c.yc) + ':</b> ' : '') + chuHan(c.hoi) + '</p><p class="deoa-dap">→ ' + zh(dapCua(c)) + (c.cach > 1 ? ' <small>(nhận ' + c.cach + ' cách viết)</small>' : '') + '</p>';
      return t + '<div class="deoa-cau"><div>' + p + '<small class="deoa-nguon">Bài ' + c.khoa.split('.')[0] + ', khóa ' + c.khoa.split('.')[1] + '</small></div>' +
        (khoa ? '' : '<div class="deoa-nut"><button type="button" data-doi="' + c.ma + '">Đổi câu</button><button type="button" data-bo-cau="' + c.ma + '">Bỏ</button></div>') + '</div>';
    }).join('') + '</details>';
  }
  // khung: fieldset của bài tập · o = { api, veLai, daDung(it) } — veLai(): đọc lại các ô rồi vẽ lại trình soạn
  function gan(fs, it, o) {
    var loi = function (e) { alert(e.message); };
    DD = o.daDung;
    if (!KHO) {
      if (dangTai) return;
      dangTai = true;
      o.api('GET', '/api/admin/khoa-hoc/de-on/kho').then(function (d) { KHO = d; }).catch(loi).then(function () { dangTai = false; if (KHO) o.veLai(); });
      return;
    }
    if (it.nguon.some(function (k) { return !CAU[it.cap + '|' + k]; })) { taiCau(it, o.api).then(o.veLai, loi); return; }
    var cuon = $('.deoa-bai', fs);
    if (cuon) {
      if (it.cuon != null) cuon.scrollTop = it.cuon;
      else { // mở sẵn ở bài của buổi này
        var b = o.baiBuoi && cap(it).bai.filter(function (x) { return x.url && o.baiBuoi.indexOf(x.url) >= 0; })[0];
        var el = b && $('[data-cabai="' + b.so + '"]', fs);
        if (el) cuon.scrollTop = Math.max(0, el.parentNode.offsetTop - cuon.offsetTop - 50);
      }
      cuon.addEventListener('scroll', function () { it.cuon = cuon.scrollTop; });
    }
    var doiNguon = function () { it.canSoan = true; taiCau(it, o.api).then(o.veLai, loi); };
    var khi = function (s, f) { $all(s, fs).forEach(function (b) { b.addEventListener('click', function () { f(b); }); }); };
    khi('[data-cap]', function (b) {
      var v = b.getAttribute('data-cap'); if (v === it.cap) return;
      it.cap = v; it.nguon = []; it.cau = []; it.cuon = null; it.canSoan = false;
      try { localStorage.setItem('hyv_deo_cap', v); } catch (e) { /* bo qua */ }
      o.veLai();
    });
    khi('[data-khoa]', function (b) { var k = b.getAttribute('data-khoa'), j = it.nguon.indexOf(k); if (j >= 0) it.nguon.splice(j, 1); else it.nguon.push(k); doiNguon(); });
    khi('[data-cabai]', function (b) {
      var n = b.getAttribute('data-cabai'), ca = b.getAttribute('aria-pressed') === 'true';
      it.nguon = it.nguon.filter(function (k) { return k.split('.')[0] !== n; });
      var bb = cap(it).bai.filter(function (x) { return String(x.so) === n; })[0];
      if (!ca) (bb ? bb.khoa.map(function (k) { return k.k; }) : [1, 2, 3, 4]).forEach(function (k) { it.nguon.push(n + '.' + k); });
      doiNguon();
    });
    khi('[data-muc]', function (b) { it.so = Object.assign({}, MUC[b.getAttribute('data-muc')][1]); it.canSoan = true; o.veLai(); });
    khi('[data-tru]', function (b) { var l = b.getAttribute('data-tru'); it.so[l] = Math.max(0, (it.so[l] || 0) - 1); it.canSoan = true; o.veLai(); });
    khi('[data-cong]', function (b) { var l = b.getAttribute('data-cong'); it.so[l] = (it.so[l] || 0) + 1; it.canSoan = true; o.veLai(); });
    khi('[data-soan]', function () { soan(it, o.daDung(it)); it.canSoan = false; it.dongXem = false; o.veLai(); });
    khi('[data-doi]', function (b) { if (doi(it, b.getAttribute('data-doi'), o.daDung(it))) o.veLai(); else alert('Các bài khóa đã tích không còn câu nào khác cùng dạng này.'); });
    khi('[data-bo-cau]', function (b) { var m = b.getAttribute('data-bo-cau'); it.cau = it.cau.filter(function (x) { return x !== m; }); o.veLai(); });
    var on = $('[data-on]', fs); if (on) on.addEventListener('change', function () { it.on = Number(on.value); it.canSoan = true; o.veLai(); });
    var xem = $('[data-xemde]', fs); if (xem) xem.addEventListener('toggle', function () { it.dongXem = !xem.open; });
  }

  /* ───── cửa sổ: bài làm 1 em + câu hay sai ───── */
  function cuaSo(html) {
    dong();
    var m = document.createElement('div');
    m.className = 'kh-a-modal'; m.id = 'deoaModal';
    m.innerHTML = '<div class="kh-a-modal-hop deoa-hop" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-dong]')) dong(); });
    return m;
  }
  function dong() { var m = $('#deoaModal'); if (m) m.remove(); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dong(); });
  var DONG = '<button type="button" class="btn btn-outline" data-dong>Đóng</button>';
  var CACH_CHAM = '<details class="deoa-cach"><summary>Máy chấm thế nào?</summary><ul>' +
    '<li><b>Chọn đáp án, đúng/sai, điền từ vào đoạn văn:</b> đúng hoặc sai.</li>' +
    '<li><b>Gõ chữ Hán theo pinyin, xếp câu:</b> phải đúng chữ, đúng thứ tự (xếp câu có ghi sẵn các cách xếp khác cũng đúng).</li>' +
    '<li><b>Sửa câu, viết lại câu, dịch:</b> đủ điểm khi giống một cách viết đúng đã soạn, hoặc chỉ khác ở: từ cùng nghĩa (中文/汉语, 非常/很, 您/你, 哪个国家的人/哪国人…), thêm/bớt 的, đổi chỗ từ chỉ thời gian trước/sau chủ ngữ. Không bị trừ vì dấu câu, khoảng trắng, số viết 5 hay 五. Giống câu đúng khoảng 80% trở lên (vd thiếu/thừa 了, thiếu chủ ngữ) được nửa điểm. Câu sửa sai mà lỗi nằm đúng ở 的 hay vị trí thời gian thì vẫn chấm chặt.</li>' +
    '<li><b>Trả lời ngắn bài đọc:</b> đủ điểm khi câu em viết có chứa đáp án (viết cả câu cũng được).</li>' +
    '<li><b>Trả lời tự viết:</b> chấm theo ý — có từ khóa nào được điểm phần đó.</li>' +
    '<li><b>Đoạn văn:</b> theo số chữ và số từ gợi ý đã dùng, trừ khi có lỗi ngữ pháp/dấu câu máy soát được — cô nên đọc và chỉnh.</li></ul></details>';

  function moBai(api, bt, hs, ten, tenDe, xong) {
    api('GET', '/api/admin/khoa-hoc/de-on/bai?bt=' + bt + '&hs=' + encodeURIComponent(hs)).then(function (d) {
      var dat = {};
      d.o.forEach(function (x) { if (x.co) dat[x.ma] = x.r; });
      var dongO = function (x) {
        var muc = x.loai === 'W' ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1];
        return '<tr class="' + (x.r >= 1 ? 'is-dung' : x.r > 0 ? 'is-nua' : 'is-sai') + '" data-o="' + x.ma + '"><td>' + chuHan(x.hoi) + '</td><td>' + (x.tl ? chuHan(x.tl) : '<i class="tr-muted">bỏ trống</i>') + (x.ghi ? '<small>' + esc(x.ghi) + '</small>' : '') + (x.cl && x.cl.loi && x.cl.loi.length ? '<small class="deoa-loi">Máy chỉ lỗi: ' + x.cl.loi.map(esc).join(' ') + '</small>' : '') + '</td>' + (x.loai === 'W' ? '' : '<td>' + (x.mau ? chuHan(x.mau) : '') + '</td>') +
          '<td class="deoa-cho">' + (x.viet && x.tl ? muc.map(function (v) { return '<button type="button" data-v="' + v + '" aria-pressed="' + (Math.abs(v - x.r) < 0.01) + '">' + so(Math.round(v * x.diem * 10) / 10) + '</button>'; }).join('') + '<small>/' + x.diem + '</small>' : so(Math.round(x.r * x.diem * 10) / 10) + '/' + x.diem) + '</td></tr>';
      };
      var dau = function (w) { return '<thead><tr><th>Câu</th><th>Em trả lời</th>' + (w ? '' : '<th>Đáp án mẫu</th>') + '<th>Điểm</th></tr></thead>'; };
      var bang = function (ds) { return '<div class="deoa-bang"><table>' + dau(ds[0].loai === 'W') + '<tbody>' + ds.map(dongO).join('') + '</tbody></table></div>'; };
      var viet = d.o.filter(function (x) { return x.loai === 'W'; }), sai = d.o.filter(function (x) { return x.loai !== 'W' && x.r < 1; }), dung = d.o.filter(function (x) { return x.loai !== 'W' && x.r >= 1; });
      var m = cuaSo('<h3>' + esc(ten) + ' · ' + so(d.diem) + '/10</h3><p class="tr-muted">' + esc(tenDe) + ' · đúng ' + d.dung + '/' + d.tong + ' câu' + (d.lan > 1 ? ' · đã làm ' + d.lan + ' lần, cao nhất ' + so(d.cao) : '') + '</p>' +
        (d.cuMay != null ? '<p class="kh-a-nho">🔁 Máy đã chấm lại theo cách mới (nhận câu cùng nghĩa): ' + so(d.cuMay) + ' → ' + so(d.diem) + ' điểm.</p>' : '') +
        '<p class="kh-a-nho">Câu tự viết: em viết đúng mà khác mẫu thì cô bấm điểm bên phải, máy tính lại tổng.</p>' + CACH_CHAM +
        (viet.length ? '<h4>Đoạn văn (máy đã chấm, cô chỉnh nếu muốn)</h4>' + bang(viet) : '') + (sai.length ? '<h4>Câu chưa đúng (' + sai.length + ')</h4>' + bang(sai) : '') +
        (dung.length ? '<details><summary>Câu đúng (' + dung.length + ')</summary>' + bang(dung) + '</details>' : '') +
        '<div class="kh-a-nhanh"><button type="button" class="kh-a-chip kh-a-maunut" data-maunx title="Mẫu lỗi điển hình: vì sao sai, cách sửa, ví dụ đúng">📚 Nhận xét mẫu</button></div>' +
        '<textarea class="kh-a-nx" rows="2" maxlength="1500" placeholder="Nhận xét cho em (em sẽ đọc được)">' + esc(d.nx) + '</textarea>' +
        '<div class="kh-a-luu"><button type="button" class="btn btn-primary" data-luu>Lưu điểm và nhận xét</button><button type="button" class="btn btn-outline" data-lai>↺ Cho em làm lại từ đầu</button>' + DONG + '<span class="kh-a-loi"></span></div>');
      $all('[data-v]', m).forEach(function (b) {
        b.addEventListener('click', function () {
          var tr = b.closest('tr'); dat[tr.getAttribute('data-o')] = Number(b.getAttribute('data-v'));
          $all('[data-v]', tr).forEach(function (y) { y.setAttribute('aria-pressed', y === b); });
        });
      });
      var gui = function (p) { p.then(function () { dong(); xong(); }).catch(function (e) { $('.kh-a-luu .kh-a-loi', m).textContent = e.message; }); };
      $('[data-luu]', m).addEventListener('click', function () { gui(api('POST', '/api/admin/khoa-hoc/de-on/cham', { bt: bt, hs: hs, sua: dat, nx: $('.kh-a-nx', m).value.trim() })); });
      $('[data-lai]', m).addEventListener('click', function () {
        var nx = $('.kh-a-nx', m).value.trim();
        if (!nx) { $('.kh-a-luu .kh-a-loi', m).textContent = 'Ghi vài chữ để em biết cần làm lại phần nào nhé.'; return; }
        if (window.confirm('Em sẽ làm lại cả đề, lần nộp mới thay điểm cũ. Tiếp tục?')) gui(api('POST', '/api/admin/khoa-hoc/cham', { bt: bt, hs: hs, lamLai: true, nx: nx }));
      });
    }).catch(function (e) { alert(e.message); });
  }
  function moThongKe(api, bt, tenDe) {
    api('GET', '/api/admin/khoa-hoc/de-on/thong-ke?bt=' + bt).then(function (d) {
      cuaSo('<h3>Câu cả lớp hay sai</h3><p class="tr-muted">' + esc(tenDe) + (d.n ? ' · ' + d.n + ' em đã nộp · trung bình ' + so(d.tb) : '') + '</p>' +
        (!d.n ? '<p>Chưa có em nào nộp đề này.</p>' : !d.cau.length ? '<p>Các em làm đúng hết.</p>' : '<div class="deoa-bang"><table><thead><tr><th>Câu</th><th>Đáp án</th><th>Sai</th><th>Các em hay viết</th></tr></thead><tbody>' + d.cau.map(function (c) {
          return '<tr><td>' + chuHan(c.hoi) + '</td><td>' + chuHan(c.mau) + '</td><td><b>' + c.sai + '/' + d.n + '</b></td><td>' + c.hay.map(function (x) { return chuHan(x.t) + (x.n > 1 ? ' (' + x.n + ')' : ''); }).join('<br>') + '</td></tr>';
        }).join('') + '</tbody></table></div>') + '<div class="kh-a-luu">' + DONG + '</div>');
    }).catch(function (e) { alert(e.message); });
  }
  // Bai lam ca lop (2026-12-31): xem tat ca cau tra loi cua moi em trong 1 cua so — "Theo câu" (gom em viet giong nhau) / "Theo học sinh".
  // Em dang lam do cung hien (✏️, may cham tam — chua tinh diem). hsDs = [{ id, ten }] theo thu tu lop; moEm(id) mo bai 1 em de cham.
  function moCaLop(api, bt, tenDe, hsDs, moEm) {
    api('GET', '/api/admin/khoa-hoc/de-on/ca-lop?bt=' + bt).then(function (d) {
      var ten = {}, thu = {};
      hsDs.forEach(function (h, i) { ten[h.id] = h.ten; thu[h.id] = i; });
      var em = d.em.filter(function (e) { return ten[e.hs] != null; }).sort(function (a, b) { return (a.kieu === b.kieu ? 0 : a.kieu === 'nop' ? -1 : 1) || thu[a.hs] - thu[b.hs]; });
      var soNop = em.filter(function (e) { return e.kieu === 'nop'; }).length, soNhap = em.length - soNop;
      var lop = function (r) { return r >= 1 ? 'is-dung' : r > 0 ? 'is-nua' : 'is-sai'; };
      var dau = function (r) { return r >= 1 ? '✓' : r > 0 ? '½' : '✗'; };
      var tenEm = function (e) { return esc(ten[e.hs]) + (e.kieu === 'nhap' ? ' <i title="đang làm dở">✏️</i>' : ''); };
      var cauHtml = function (chiSai) {
        return d.cau.map(function (c, i) {
          var nhom = {}, thuTu = [], trong = [];
          em.forEach(function (e) {
            var o = e.o[c.ma];
            if (!o) { if (e.kieu === 'nop') trong.push(e); return; }
            var k = o[0];
            if (!nhom[k]) { nhom[k] = { t: k, r: o[1], ds: [] }; thuTu.push(nhom[k]); }
            nhom[k].ds.push(e);
          });
          thuTu.sort(function (a, b) { return b.r - a.r || b.ds.length - a.ds.length; });
          var soSai = trong.length + thuTu.reduce(function (t, g) { return t + (g.r < 1 ? g.ds.length : 0); }, 0);
          if (chiSai && !soSai) return '';
          var dong = thuTu.map(function (g) {
            return '<li class="' + lop(g.r) + '"><span class="dcl-dau">' + dau(g.r) + '</span><span class="dcl-tl">' + chuHan(g.t) + '</span><span class="dcl-ai">' + g.ds.map(tenEm).join(', ') + '</span></li>';
          }).join('') + (trong.length ? '<li class="is-sai"><span class="dcl-dau">✗</span><span class="dcl-tl"><i class="tr-muted">bỏ trống</i></span><span class="dcl-ai">' + trong.map(tenEm).join(', ') + '</span></li>' : '');
          return '<section class="dcl-cau"><div class="dcl-hoi"><b>Câu ' + (i + 1) + '</b> ' + (c.hoi ? chuHan(c.hoi) : '') +
            (c.mau && c.loai !== 'W' ? '<div class="dcl-mau">Đáp án: ' + chuHan(c.mau) + '</div>' : '') +
            '<span class="dcl-dem">' + (soSai ? soSai + ' em chưa đúng' : 'cả lớp đúng') + '</span></div>' +
            (dong ? '<ul class="dcl-ds">' + dong + '</ul>' : '<p class="tr-muted">Chưa em nào làm câu này.</p>') + '</section>';
        }).join('') || '<p>Câu nào các em cũng làm đúng.</p>';
      };
      var emHtml = function (chiSai) {
        return em.map(function (e) {
          var hang = d.cau.map(function (c, i) {
            var o = e.o[c.ma];
            if (!o && e.kieu === 'nhap') return '';
            if (chiSai && o && o[1] >= 1) return '';
            return '<li class="' + (o ? lop(o[1]) : 'is-sai') + '"><span class="dcl-so">' + (i + 1) + '</span><span class="dcl-tl">' + (c.hoi && c.loai !== 'W' ? '<small class="dcl-hoinho">' + chuHan(c.hoi) + '</small>' : '') + (o ? chuHan(o[0]) : '<i class="tr-muted">bỏ trống</i>') + '</span>' +
              (o && o[1] < 1 && c.mau && c.loai !== 'W' ? '<small class="dcl-mau">→ ' + chuHan(c.mau) + '</small>' : '') + '</li>';
          }).join('');
          var dauEm = e.kieu === 'nop' ? '<b class="deoa-d">' + so(e.diem) + '</b><small>/10 · đúng ' + e.dung + '/' + e.tong + ' câu' + (e.muon ? ' · nộp muộn' : '') + (e.tt === 'lam-lai' ? ' · đang làm lại' : '') + '</small>'
            : '<span class="tr-muted">✏️ đang làm dở ' + e.so + '/' + e.tong + ' câu' + (e.luc ? ' · lần cuối ' + new Date(e.luc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' }) : '') + ' — chưa tính điểm</span>';
          return '<section class="dcl-em"><div class="dcl-emdau"><b>' + esc(ten[e.hs]) + '</b> ' + dauEm +
            (e.kieu === 'nop' && moEm ? '<button type="button" class="btn btn-outline" data-chamem="' + esc(e.hs) + '">Chấm / sửa điểm</button>' : '') + '</div>' +
            (hang ? '<ol class="dcl-ds dcl-dsem">' + hang + '</ol>' : '<p class="tr-muted">' + (chiSai ? 'Em làm đúng hết.' : 'Chưa có câu trả lời.') + '</p>') + '</section>';
        }).join('');
      };
      var m = cuaSo('<h3>Bài làm cả lớp</h3><p class="tr-muted">' + esc(tenDe) + ' · ' + soNop + ' em đã nộp' + (soNhap ? ' · ' + soNhap + ' em đang làm dở (✏️, máy chấm tạm, chưa tính điểm)' : '') + '</p>' +
        (!em.length ? '<p>Chưa em nào làm đề này.</p>' :
        '<div class="dcl-thanh"><div class="dcl-tab" role="tablist"><button type="button" role="tab" data-xem="cau" aria-selected="true">Theo từng câu</button><button type="button" role="tab" data-xem="em" aria-selected="false">Theo từng em</button></div>' +
        '<label class="dcl-loc"><input type="checkbox" data-chisai> Chỉ hiện câu sai</label><button type="button" class="btn btn-outline" data-in>🖨 In</button></div>' +
        '<p class="kh-a-nho">✓ đúng · ½ đúng một phần · ✗ sai · ✏️ em đang làm dở. Câu giống nhau được gom lại, bên phải là tên các em viết câu đó.</p><div class="dcl-than"></div>') +
        '<div class="kh-a-luu">' + DONG + '</div>');
      if (!em.length) return;
      var xem = 'cau', than = $('.dcl-than', m), chk = $('[data-chisai]', m);
      var ve2 = function () {
        than.innerHTML = xem === 'cau' ? cauHtml(chk.checked) : emHtml(chk.checked);
        $all('[data-chamem]', than).forEach(function (b) { b.addEventListener('click', function () { moEm(b.getAttribute('data-chamem')); }); });
      };
      $all('[data-xem]', m).forEach(function (b) {
        b.addEventListener('click', function () { xem = b.getAttribute('data-xem'); $all('[data-xem]', m).forEach(function (y) { y.setAttribute('aria-selected', y === b); }); ve2(); });
      });
      chk.addEventListener('change', ve2);
      $('[data-in]', m).addEventListener('click', function () { document.documentElement.classList.add('dcl-dang-in'); window.print(); setTimeout(function () { document.documentElement.classList.remove('dcl-dang-in'); }, 500); });
      ve2();
    }).catch(function (e) { alert(e.message); });
  }
  window.HyvAdminDeOn = { moi: moi, ve: ve, gan: gan, moBai: moBai, moThongKe: moThongKe, moCaLop: moCaLop, cuaSo: cuaSo };
})();
