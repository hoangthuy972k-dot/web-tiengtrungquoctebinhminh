/* Trang /xep-trinh-do — bai kiem tra xep trinh do 5 phut, khong can dang nhap.
   Du lieu: window.XTD_DU_LIEU (public/js/xep-trinh-do-du-lieu.js, do tools/xep-trinh-do/gan.js tao).
   Cach thi (thich ung): bat dau o HSK 1 · 3.0, moi cap hoi 2 cau (1 cau nghia + 1 cau dien tu);
   dung ca 2 -> len cap tren, sai ca 2 -> dung lai; dung 1 sai 1 -> hoi them cau thu 3 de quyet.
   Cap dau tien chua dat = cap nen hoc (bat dau bai 1). Dat het ca HSK 6 -> HSK 6.
   Ket qua luu localStorage 'hyv_xep_trinh_do' = { cap, bai, ngay, dung, tong } de trang chu hien lai.
   KHONG doi cap dang hoc tren may chu. Cau hoi khong co pinyin (kiem tra doc chu); pinyin chi hien sau khi tra loi. */
(function () {
  'use strict';
  var KHOA = 'hyv_xep_trinh_do';
  var D = window.XTD_DU_LIEU;
  var the = document.getElementById('xtdThe');
  var dem = document.getElementById('xtdDem');
  if (!D || !D.cap || !D.cap.length) { the.innerHTML = '<p class="xtd-cho">Chưa tải được câu hỏi. Em tải lại trang giúp nhé.</p>'; return; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function tron(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function nghiaDau(s) { return String(s).split(',')[0].replace(/[()（）]/g, '').trim().toLowerCase(); }
  function homNay() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function luu(kq) { try { localStorage.setItem(KHOA, JSON.stringify(kq)); } catch (e) { /* che do an danh: bo qua */ } }
  function docLuu() { try { var v = JSON.parse(localStorage.getItem(KHOA) || 'null'); return v && v.cap ? v : null; } catch (e) { return null; } }
  function tenCap(id) { for (var i = 0; i < D.cap.length; i++) if (D.cap[i].id === id) return D.cap[i].ten; return id; }
  function lienKetBai(cap, bai) { return '/?hoc=' + cap + '-bai-' + bai; }

  var daHoi = {}; // tu da dung lam dap an (ca nhung lan lam lai) -> khong hoi lai
  var bai; // { cap: so thu tu cap, ketQua: [{ dung, tong }], cau: [...], so: tong so cau da hoi, dung }

  // ---------- Tao cau hoi ----------
  function chonChuaHoi(ds) {
    var con = ds.filter(function (x) { return !daHoi[x.zh]; });
    if (!con.length) con = ds; // lam lai nhieu lan het kho: cho lap lai
    return con[Math.floor(Math.random() * con.length)];
  }
  function cauNghia(c) {
    var ds = c.m.map(function (i) { var t = c.tu[i]; return { zh: t[0], py: t[1], vn: t[2], lo: t[3] }; });
    var t = chonChuaHoi(ds);
    var k = nghiaDau(t.vn), dung = {}, nhieu = [];
    dung[k] = 1;
    // uu tien cung tu loai cho kho doan, roi den tu loai khac
    var cung = [], khac = [];
    c.tu.forEach(function (x) {
      if (x[0] === t.zh) return;
      (x[3] === t.lo ? cung : khac).push(x);
    });
    tron(cung).concat(tron(khac)).forEach(function (x) {
      if (nhieu.length >= 3) return;
      var kx = nghiaDau(x[2]);
      if (dung[kx]) return;
      dung[kx] = 1;
      nhieu.push(x[2]);
    });
    var pa = tron([t.vn].concat(nhieu));
    return { loai: 'nghia', zh: t.zh, py: t.py, vn: t.vn, pa: pa, dap: pa.indexOf(t.vn) };
  }
  function cauDien(c) {
    var ds = c.f.map(function (x) { var t = c.tu[x[0]]; return { zh: t[0], py: t[1], vn: t[2], lo: t[3], s: x[1], spy: x[2], svn: x[3] }; });
    var t = chonChuaHoi(ds);
    var cau = t.s.replace('＿＿', '');
    var hop = function (x) {
      return x[0] !== t.zh && x[0].length >= 2 && cau.indexOf(x[0]) < 0 && x[0].indexOf(t.zh) < 0 && t.zh.indexOf(x[0]) < 0;
    };
    var cung = tron(c.tu.filter(function (x) { return hop(x) && x[3] === t.lo; }));
    var khac = tron(c.tu.filter(function (x) { return hop(x) && x[3] !== t.lo; }));
    // 1 phuong an cung tu loai + 2 khac tu loai: du kho de phai doc cau, it khi co 2 dap an cung dung
    var nhieu = cung.slice(0, 1).concat(khac).slice(0, 3);
    if (nhieu.length < 3) nhieu = nhieu.concat(cung.slice(1, 1 + 3 - nhieu.length));
    var pa = tron([t.zh].concat(nhieu.map(function (x) { return x[0]; })));
    return { loai: 'dien', zh: t.zh, py: t.py, vn: t.vn, s: t.s, spy: t.spy, svn: t.svn, pa: pa, dap: pa.indexOf(t.zh) };
  }
  function cauTiep() {
    var c = D.cap[bai.cap], kq = bai.ketQua[bai.cap];
    var q = kq.tong === 1 ? cauDien(c) : cauNghia(c); // cau 1 nghia, cau 2 dien tu, cau 3 (neu can) nghia
    daHoi[q.zh] = 1;
    return q;
  }

  // ---------- Man hinh ----------
  function veMoDau() {
    dem.hidden = true;
    var cu = docLuu();
    the.innerHTML =
      '<div class="xtd-mo">' +
        '<p class="xtd-nhan">Kiểm tra xếp trình độ</p>' +
        '<h1 class="xtd-tieu">Em nên học HSK cấp nào?</h1>' +
        '<p class="xtd-ta">Làm khoảng <b>12–15 câu</b>, mất chừng <b>5 phút</b>, <b>không cần đăng nhập</b>. Câu hỏi đi từ dễ đến khó: em làm tốt thì câu sau khó hơn. Xong, web gợi ý cấp và bài nên bắt đầu.</p>' +
        '<ul class="xtd-y">' +
          '<li>Câu hỏi chỉ có chữ Hán, không có pinyin.</li>' +
          '<li>Không biết thì bấm <b>“Em chưa biết”</b>, đừng đoán bừa — kết quả sẽ đúng hơn.</li>' +
        '</ul>' +
        (cu ? '<p class="xtd-cu">Lần trước (' + esc(cu.ngay.split('-').reverse().join('/')) + '): web gợi ý <b>' + esc(tenCap(cu.cap)) + ', bài ' + esc(cu.bai) + '</b>.</p>' : '') +
        '<button type="button" class="xtd-nut" data-x="bat-dau">Bắt đầu làm bài <span aria-hidden="true">▶</span></button>' +
        '<button type="button" class="xtd-phu" data-x="chua-hoc">Em chưa học chữ Hán nào</button>' +
      '</div>';
    the.querySelector('[data-x="bat-dau"]').focus({ preventScroll: true });
  }

  function batDau() {
    bai = { cap: 0, ketQua: D.cap.map(function () { return { dung: 0, tong: 0 }; }), so: 0, dung: 0, q: null };
    hoi();
  }

  function hoi() {
    var q = bai.q = cauTiep();
    bai.so++;
    dem.hidden = false;
    dem.textContent = 'Câu ' + bai.so;
    var c = D.cap[bai.cap];
    var de = q.loai === 'nghia'
      ? '<p class="xtd-lenh">Từ này nghĩa là gì?</p><p class="xtd-zh" lang="zh-CN">' + esc(q.zh) + '</p>'
      : '<p class="xtd-lenh">Chọn từ điền vào chỗ trống</p><p class="xtd-cau" lang="zh-CN">' + esc(q.s).replace('＿＿', '<span class="xtd-trong" aria-label="chỗ trống">＿＿</span>') + '</p>';
    the.innerHTML =
      '<div class="xtd-hoi">' +
        '<p class="xtd-cap">Mức ' + (bai.cap + 1) + '/' + D.cap.length + ' · ' + esc(c.ten) + '</p>' +
        '<div class="xtd-de" tabindex="-1">' + de + '</div>' +
        '<div class="xtd-pa' + (q.loai === 'dien' ? ' la-chu' : '') + '">' + q.pa.map(function (p, i) {
          return '<button type="button" class="xtd-chon" data-pa="' + i + '"' + (q.loai === 'dien' ? ' lang="zh-CN"' : '') + '>' +
            '<span class="xtd-so" aria-hidden="true">' + (i + 1) + '</span><span class="xtd-chu">' + esc(p) + '</span></button>';
        }).join('') + '</div>' +
        '<button type="button" class="xtd-khong" data-pa="-1">Em chưa biết</button>' +
        '<div class="xtd-sau" id="xtdSau" hidden></div>' +
      '</div>';
    the.querySelector('.xtd-de').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function traLoi(i) {
    var q = bai.q;
    if (!q || q.daTra) return;
    q.daTra = true;
    var dung = i === q.dap, kq = bai.ketQua[bai.cap];
    kq.tong++;
    if (dung) { kq.dung++; bai.dung++; }
    Array.prototype.forEach.call(the.querySelectorAll('[data-pa]'), function (b) {
      var k = Number(b.getAttribute('data-pa'));
      b.disabled = true;
      if (k === q.dap) b.classList.add('la-dung');
      else if (k === i) b.classList.add('la-sai');
    });
    var giai = q.loai === 'nghia'
      ? '<p class="xtd-giai"><span lang="zh-CN" class="xtd-giai-zh">' + esc(q.zh) + '</span> <span class="xtd-py">' + esc(q.py) + '</span> — ' + esc(q.vn) + '</p>'
      : '<p class="xtd-giai"><span lang="zh-CN" class="xtd-giai-zh">' + esc(q.s.replace('＿＿', q.zh)) + '</span></p>' +
        (q.spy ? '<p class="xtd-py">' + esc(q.spy) + '</p>' : '') + (q.svn ? '<p class="xtd-giai-vn">' + esc(q.svn) + '</p>' : '');
    var xong = quyet();
    var sau = document.getElementById('xtdSau');
    sau.hidden = false;
    sau.innerHTML = '<p class="xtd-kq ' + (dung ? 'la-dung' : 'la-sai') + '">' + (dung ? '✓ Đúng rồi!' : i < 0 ? 'Không sao, đáp án là:' : '✗ Chưa đúng, đáp án là:') + '</p>' + giai +
      '<button type="button" class="xtd-nut" data-x="tiep">' + (xong ? 'Xem kết quả' : 'Câu tiếp') + ' <span aria-hidden="true">▶</span></button>';
    the.querySelector('.xtd-khong').hidden = true;
    sau.querySelector('[data-x="tiep"]').focus({ preventScroll: true });
    if (sau.scrollIntoView) sau.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Sau moi cau: quyet dinh len cap / dung lai. Tra ve true neu da xong bai.
  function quyet() {
    var kq = bai.ketQua[bai.cap];
    var dat = kq.dung >= 2, truot = kq.tong - kq.dung >= 2;
    if (kq.tong < 2 || (!dat && !truot)) return false; // can them cau
    if (dat) { kq.dat = true; if (bai.cap + 1 < D.cap.length) { bai.capSau = bai.cap + 1; return false; } }
    bai.xong = true;
    return true;
  }
  function tiep() {
    if (bai.xong) return veKetQua();
    if (bai.capSau != null) { bai.cap = bai.capSau; bai.capSau = null; }
    hoi();
  }

  function veKetQua(chuaHoc) {
    dem.hidden = true;
    var goi, ly, bang = '';
    if (chuaHoc) {
      goi = { cap: D.cap[0].id, bai: 1 };
      ly = 'Em mới bắt đầu thì học từ bài 1: làm quen pinyin, chữ Hán đầu tiên và câu chào hỏi.';
    } else {
      var truot = -1;
      bai.ketQua.forEach(function (k, i) { if (truot < 0 && k.tong && !k.dat) truot = i; });
      var hetCap = truot < 0;
      var i = hetCap ? D.cap.length - 1 : truot;
      goi = { cap: D.cap[i].id, bai: 1 };
      if (truot === 0) ly = 'Em đúng ' + bai.ketQua[0].dung + '/' + bai.ketQua[0].tong + ' câu ở mức ' + D.cap[0].ten + ', nên học chắc từ đầu.';
      else if (hetCap) ly = 'Em đọc được cả từ vựng ' + D.cap[i].ten + ' — rất giỏi! Em có thể lướt nhanh các bài đầu và làm thi thử HSK 6.';
      else ly = 'Em vượt qua mức ' + D.cap[truot - 1].ten + ' nhưng còn lạ nhiều từ ' + D.cap[truot].ten + ', nên bắt đầu từ cấp này.';
      bang = '<ul class="xtd-bang">' + bai.ketQua.map(function (k, j) {
        if (!k.tong) return '';
        return '<li class="' + (k.dat ? 'la-dat' : 'la-chua') + '"><span>' + esc(D.cap[j].ten) + '</span><b>Đúng ' + k.dung + '/' + k.tong + '</b><em>' + (k.dat ? '✓ đạt' : 'chưa đạt') + '</em></li>';
      }).join('') + '</ul>';
    }
    var kq = { cap: goi.cap, bai: goi.bai, ngay: homNay(), dung: chuaHoc ? 0 : bai.dung, tong: chuaHoc ? 0 : bai.so };
    luu(kq);
    the.innerHTML =
      '<div class="xtd-ket">' +
        '<p class="xtd-nhan">Kết quả' + (chuaHoc ? '' : ' · đúng ' + kq.dung + '/' + kq.tong + ' câu') + '</p>' +
        '<h1 class="xtd-tieu" tabindex="-1">Em nên học <span class="xtd-cap-to">' + esc(tenCap(goi.cap)) + '</span></h1>' +
        '<p class="xtd-ta">' + esc(ly) + '</p>' + bang +
        '<p class="xtd-bd">Bắt đầu từ <b>bài ' + goi.bai + '</b>.</p>' +
        '<a class="xtd-nut" href="' + lienKetBai(goi.cap, goi.bai) + '">Bắt đầu học <span aria-hidden="true">▶</span></a>' +
        '<button type="button" class="xtd-phu" data-x="lam-lai">Làm lại</button>' +
        '<p class="xtd-chu-y">Đây chỉ là gợi ý nhanh dựa trên từ vựng. Em đang học trên lớp thì theo cấp cô giao nhé.</p>' +
        '<div id="xtdLop"></div>' +
      '</div>';
    moiLop(goi.cap);
    the.querySelector('.xtd-tieu').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Goi y hoc lop cung co: co lop dung cap dang mo (admin "🎓 Lớp của cô") thi ghi ro lop do
  function moiLop(cap) {
    fetch('/api/lop-hoc').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      var o = document.getElementById('xtdLop');
      if (!d || !o) return;
      var mo = d.lop.filter(function (l) { return !l.daMo; }), l = mo.filter(function (x) { return x.cap === cap; })[0], p = l && l.khaiGiang ? l.khaiGiang.split('-') : null;
      o.innerHTML = '<a class="xtd-lop" href="/lop-hoc?cap=' + esc(cap) + '"><b>' + (l ? 'Lớp đúng cấp của em sắp mở: ' + esc(l.ten) : 'Muốn học lớp cùng cô Hoàng Thùy?') + '</b><span>' +
        (l ? (p ? 'Khai giảng ' + Number(p[2]) + '/' + Number(p[1]) + (l.lich ? ' · ' : '') : '') + esc(l.lich) : mo.length ? 'Xem các lớp sắp khai giảng' : 'Nhắn cô để được xếp lớp hợp trình độ') + ' →</span></a>';
    }).catch(function () { /* khong co cung duoc */ });
  }

  the.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || b.disabled) return;
    var x = b.getAttribute('data-x');
    if (b.hasAttribute('data-pa')) traLoi(Number(b.getAttribute('data-pa')));
    else if (x === 'bat-dau' || x === 'lam-lai') batDau();
    else if (x === 'chua-hoc') veKetQua(true);
    else if (x === 'tiep') tiep();
  });
  // Phim tat 1–4 chon dap an, Enter sang cau sau
  document.addEventListener('keydown', function (e) {
    if (!bai || !bai.q || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!bai.q.daTra && /^[1-4]$/.test(e.key) && the.querySelector('.xtd-chon')) { e.preventDefault(); traLoi(Number(e.key) - 1); }
  });

  veMoDau();
})();
