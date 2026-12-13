/* "❌ Câu các em làm sai": man chieu cua giao vien sau moi tro choi tren dien thoai (Thi dua, Cuoc dua, Doi khang,
   Rung chuong vang, Keo co, tro on bai theo to, Tu biet bay, Doan tau, tro camera, Gio the A/B/C).
   May chu ghi lai cau nao em nao sai va SAI THE NAO (nhat-ky-sai.js), doc qua GET /api/live/:ma/sai hoac /api/dk/:ma/sai.
   Dung: chen window.LopXemSai.nut({ ma, khoa }[, 'dk']) (chuoi HTML) vao man ket thuc cua tro;
   nut tu dem so cau sai, bam vao mo man xem: "Theo câu" (gop cac cach sai giong nhau) va "Theo bạn".
   Ten cac em: nut An / Hien ten, nho lua chon tren may. Bam vao mot cau de phong to, ← → sang cau khac, Esc dong. */
(function () {
  'use strict';
  var PREF = 'hyv_xemsai_anten';
  var phong = {}, dem = 0, root = null;
  var S = { d: null, tab: 'cau', an: false, lon: -1, truoc: null };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function xuong(s) { return esc(s).replace(/\n/g, '<br>'); }
  function coHan(s) { return /[㐀-鿿]/.test(String(s || '')); }
  function zh(s) { // tung dong mot: dong tieng Viet giu font Viet, dong chu Han moi dung font Han
    return String(s == null ? '' : s).split('\n').map(function (d) { return '<span' + (coHan(d) ? ' lang="zh"' : '') + '>' + esc(d) + '</span>'; }).join('<br>');
  }
  function lay(r) {
    return fetch('/api/' + r.duong + '/' + r.ma + '/sai?khoa=' + encodeURIComponent(r.khoa), { cache: 'no-store' }).then(function (x) {
      return x.json().catch(function () { return {}; }).then(function (d) { if (!x.ok) throw new Error(d.error || 'Lỗi kết nối'); return d; });
    });
  }
  function cauSai(d) { return (d.cau || []).filter(function (c) { return c.sai.length; }); }
  function soEm(c) { // so ban khac nhau lam sai (doi khang: mot em co the gap lai cau o vong sau)
    var t = {};
    c.sai.forEach(function (x) { t[x.ten] = 1; });
    return Object.keys(t).length;
  }

  // Nut cho man ket thuc; vua chen vao trang thi tu hoi may chu co bao nhieu cau sai
  function nut(r, duong) {
    if (!r || !r.ma) return '';
    var id = String(++dem);
    phong[id] = { ma: r.ma, khoa: r.khoa, duong: duong || 'live' };
    setTimeout(function () {
      lay(phong[id]).then(function (d) {
        var b = document.querySelector('[data-lxs="' + id + '"]'), n = cauSai(d).length;
        if (b) b.querySelector('b').textContent = n ? n + ' câu' : 'không có';
      }).catch(function () { /* bam vao se hoi lai */ });
    }, 500);
    return '<button type="button" class="lxs-nut" data-lxs="' + id + '">❌ Câu các em làm sai <b></b></button>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lxs]');
    if (!b || !phong[b.getAttribute('data-lxs')]) return;
    mo(phong[b.getAttribute('data-lxs')], b);
  });

  function dung() {
    root = document.createElement('section');
    root.className = 'lxs';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Câu các em làm sai');
    root.innerHTML = '<header class="lxs-dau"><div class="lxs-tit"><h2>❌ Câu các em làm sai</h2><p id="lxsTk"></p></div>' +
      '<div class="lxs-tab" role="tablist"><button type="button" role="tab" data-x="cau">Theo câu</button><button type="button" role="tab" data-x="ban">Theo bạn</button></div>' +
      '<button type="button" class="lxs-phu" data-x="ten"></button><button type="button" class="lxs-phu is-dong" data-x="dong">✕ Đóng</button></header>' +
      '<div class="lxs-than" id="lxsThan" tabindex="-1"></div>';
    root.addEventListener('click', bam);
    window.addEventListener('keydown', phim, true);
  }
  function bam(e) {
    e.stopPropagation(); // man choi phia sau khong nhan cu bam nay
    var b = e.target.closest('[data-x], [data-cau]');
    if (!b) return;
    if (b.hasAttribute('data-cau')) { S.lon = +b.getAttribute('data-cau'); ve(); return; }
    lam(b.getAttribute('data-x'));
  }
  function lam(k) {
    if (k === 'dong') { dong(); return; }
    if (k === 'cau') { S.tab = 'cau'; S.lon = -1; }
    else if (k === 'ban') { S.tab = 'ban'; S.lon = -1; datTen(false); }
    else if (k === 'ten') { datTen(!S.an); if (S.an && S.tab === 'ban') S.tab = 'cau'; }
    else if (k === 'luoi') S.lon = -1;
    else if (k === 'truoc') S.lon = Math.max(0, S.lon - 1);
    else if (k === 'sau') S.lon = Math.min(S.ds.length - 1, S.lon + 1);
    ve();
  }
  function datTen(an) { S.an = an; try { localStorage.setItem(PREF, an ? '1' : ''); } catch (e) { /* bo qua */ } }
  function phim(e) {
    if (!root || root.hidden) return;
    e.stopImmediatePropagation(); // phim tat cua tro choi phia sau khong chay
    if (e.key === 'Escape') { e.preventDefault(); if (S.lon >= 0) lam('luoi'); else dong(); } else if (S.lon >= 0 && e.key === 'ArrowLeft') lam('truoc');
    else if (S.lon >= 0 && (e.key === 'ArrowRight' || (e.key === ' ' && e.target.tagName !== 'BUTTON'))) { e.preventDefault(); lam('sau'); }
  }

  function mo(r, nutGoi) {
    if (!root) dung();
    // dang toan man hinh thi chi phan tu toan man hinh (va con cua no) hien duoc
    (document.fullscreenElement || document.body).appendChild(root);
    S.truoc = nutGoi || null; S.d = null; S.ds = []; S.lon = -1; S.tab = 'cau';
    try { S.an = localStorage.getItem(PREF) === '1'; } catch (e) { S.an = false; }
    root.hidden = false;
    root.querySelector('#lxsThan').innerHTML = '<p class="lxs-trong">Đang tải…</p>';
    root.querySelector('#lxsThan').focus();
    lay(r).then(function (d) {
      S.d = d;
      // cau nhieu ban sai len truoc
      S.ds = cauSai(d).sort(function (a, b) { return soEm(b) - soEm(a) || b.bo.length - a.bo.length || a.so - b.so; });
      ve();
    }).catch(function (e) {
      root.querySelector('#lxsThan').innerHTML = '<p class="lxs-trong">Chưa tải được: ' + esc(e.message) + '</p>';
    });
  }
  function dong() {
    root.hidden = true;
    if (S.truoc && S.truoc.isConnected) S.truoc.focus();
  }

  /* ---- mot cach lam sai ---- */
  function cachHtml(tl) {
    if (tl.x) return '<span class="lxs-xep" lang="zh">' + tl.x.map(function (t, i) {
      return '<i' + ((tl.nham || []).indexOf(i) >= 0 ? ' class="is-nham"' : '') + '>' + esc(t) + '</i>';
    }).join('') + '</span>';
    if (tl.n) return tl.n.map(function (y) {
      return '<span class="lxs-noi">' + zh(y[0]) + ' → <s>' + zh(y[1]) + '</s></span>';
    }).join('');
    if (tl.b) return tl.b.map(function (y) {
      return '<span class="lxs-xep" lang="zh">' + (y[0] ? y[0].split(' ').map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') : '') +
        '<i class="is-nham">' + esc(y[1]) + '</i></span>';
    }).join('');
    return zh(tl.t) + (tl.lan2 ? ' <em>(lần hai chọn đúng)</em>' : '');
  }
  function dapHtml(c) {
    if (c.cap) return c.cap.map(function (y) { return '<span class="lxs-noi">' + zh(y[0]) + ' – ' + zh(y[1]) + '</span>'; }).join('');
    return zh(c.dap);
  }
  function deHtml(c) {
    var de = c.zh && !(c.cap || c.dap === c.zh) ? c.zh : '';
    return (c.ctx ? '<p class="lxs-ctx">' + zh(c.ctx) + '</p>' : '') +
      (de ? '<p class="lxs-de">' + zh(de) + '</p>' : '') +
      (!de || c.lenh ? '<p class="lxs-lenh">' + esc(c.lenh || (c.cap ? 'Nối từ với nghĩa' : 'Xếp các từ thành câu')) + '</p>' : '');
  }
  // Gop cac em sai giong het nhau
  function nhom(c) {
    var m = {}, ra = [];
    c.sai.forEach(function (x) {
      var k = JSON.stringify(x.tl);
      if (!m[k]) { m[k] = { tl: x.tl, ten: [] }; ra.push(m[k]); }
      if (m[k].ten.indexOf(x.ten) < 0) m[k].ten.push(x.ten);
    });
    return ra.sort(function (a, b) { return b.ten.length - a.ten.length; });
  }
  function theCau(c, i, lon) {
    var n = soEm(c);
    return '<article class="lxs-the' + (lon ? ' is-lon' : '') + '">' +
      '<div class="lxs-the-dau"><b>Câu ' + c.so + '</b>' +
        '<span>' + (n ? n + ' bạn sai' : '') + (c.lam ? (n ? ' · ' : '') + c.dung + '/' + c.lam + ' lượt đúng' : '') + '</span>' +
        (lon ? '' : '<button type="button" class="lxs-phong" data-cau="' + i + '" aria-label="Phóng to câu ' + c.so + '">⤢ Phóng to</button>') + '</div>' +
      deHtml(c) +
      (c.sai.length ? '<ul class="lxs-sai">' + nhom(c).map(function (g) {
        return '<li><span class="lxs-x" aria-hidden="true">✗</span><div class="lxs-cach">' + cachHtml(g.tl) + '</div><b class="lxs-so">' + g.ten.length + ' bạn</b>' +
          (S.an ? '' : '<p class="lxs-ten">' + g.ten.map(esc).join(', ') + '</p>') + '</li>';
      }).join('') + '</ul>' : '') +
      '<div class="lxs-dung"><span class="lxs-x" aria-hidden="true">✓</span><div class="lxs-cach">' + dapHtml(c) + '</div></div>' +
      (c.why ? '<p class="lxs-why">💡 ' + xuong(c.why) + '</p>' : '') +
      (c.bo.length ? '<p class="lxs-bo">⏱ Chưa kịp trả lời: ' + (S.an ? c.bo.length + ' bạn' : c.bo.map(esc).join(', ')) + '</p>' : '') +
    '</article>';
  }
  function veBan() {
    var em = {};
    S.d.hs.forEach(function (h) { em[h.ten] = { ten: h.ten, lam: h.lam, dung: h.dung, ds: [], bo: 0 }; });
    S.d.cau.forEach(function (c) {
      c.sai.forEach(function (x) { if (em[x.ten]) em[x.ten].ds.push({ c: c, tl: x.tl }); });
      c.bo.forEach(function (t) { if (em[t]) em[t].bo++; });
    });
    var ds = Object.keys(em).map(function (k) { return em[k]; });
    var co = ds.filter(function (x) { return x.ds.length || x.bo; }).sort(function (a, b) { return b.ds.length - a.ds.length || b.bo - a.bo; });
    var het = ds.filter(function (x) { return !x.ds.length && !x.bo && x.lam; });
    return '<div class="lxs-luoi">' + co.map(function (x) {
      return '<article class="lxs-the"><div class="lxs-the-dau"><b>' + esc(x.ten) + '</b><span>' +
        (x.dung == null ? 'nhầm ' + x.ds.length + ' chỗ' : 'đúng ' + x.dung + '/' + x.lam + ' câu') + (x.bo ? ' · ' + x.bo + ' câu chưa kịp trả lời' : '') + '</span></div>' +
        '<ol class="lxs-ban">' + x.ds.map(function (y) {
          return '<li><div class="lxs-ban-de"><b>Câu ' + y.c.so + '</b>' + deHtml(y.c) + '</div>' +
            '<div class="lxs-ban-tl is-sai"><span class="lxs-x" aria-hidden="true">✗</span><div class="lxs-cach">' + cachHtml(y.tl) + '</div></div>' +
            '<div class="lxs-ban-tl is-dung"><span class="lxs-x" aria-hidden="true">✓</span><div class="lxs-cach">' + dapHtml(y.c) + '</div></div></li>';
        }).join('') + '</ol></article>';
    }).join('') + '</div>' +
      (het.length ? '<p class="lxs-gioi">🌟 Không sai câu nào: <b>' + het.map(function (x) { return esc(x.ten); }).join(', ') + '</b></p>' : '');
  }
  function ve() {
    if (!S.d) return;
    var than = root.querySelector('#lxsThan'), h;
    root.querySelector('#lxsTk').textContent = S.d.hs.length + ' bạn chơi · ' + S.ds.length + ' câu có bạn sai';
    Array.prototype.forEach.call(root.querySelectorAll('.lxs-tab button'), function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-x') === S.tab ? 'true' : 'false');
    });
    root.querySelector('[data-x="ten"]').textContent = S.an ? '👤 Hiện tên' : '🙈 Ẩn tên';
    if (!S.ds.length) h = '<p class="lxs-trong">' + (S.d.hs.length ? (S.d.cau.some(function (c) { return c.bo.length; }) ? 'Không có câu trả lời sai nào — chỉ có bạn chưa kịp trả lời.' : '🎉 Cả lớp không sai câu nào!') : 'Chưa có bạn nào trả lời nên chưa có câu sai để xem.') + '</p>';
    else if (S.tab === 'ban') h = veBan();
    else if (S.lon >= 0) {
      h = theCau(S.ds[S.lon], S.lon, true) + '<div class="lxs-di">' +
        '<button type="button" class="lxs-phu" data-x="truoc"' + (S.lon ? '' : ' disabled') + '>← Câu trước</button>' +
        '<button type="button" class="lxs-phu" data-x="luoi">☰ Tất cả (' + (S.lon + 1) + '/' + S.ds.length + ')</button>' +
        '<button type="button" class="lxs-phu" data-x="sau"' + (S.lon < S.ds.length - 1 ? '' : ' disabled') + '>Câu sau →</button></div>';
    } else h = '<div class="lxs-luoi">' + S.ds.map(function (c, i) { return theCau(c, i, false); }).join('') + '</div>';
    than.innerHTML = h;
    than.scrollTop = 0;
  }

  window.LopXemSai = { nut: nut, mo: mo };
})();
