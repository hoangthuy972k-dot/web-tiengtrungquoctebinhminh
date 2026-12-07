/* Nem tuyet 打雪仗 (dǎ xuězhàng) — tro dau to mua dong tren man chieu (khung chung: lop-onto.js).
   Dem tuyet: moi to (2–6) mot phao dai tuyet voi N nguoi tuyet (3 / 5 / 7) quang khan mau to.
     · To duoc nem (tra loi dung): chon MOT to khac con nguoi tuyet -> qua cau tuyet 雪球 bay ngang man hinh,
       ha 1 nguoi tuyet cua to do.
     · To da het nguoi tuyet van tra loi: dung thi DAP LAI 1 nguoi tuyet (tro lai tran) thay cho luot nem.
     · Chi con mot to con nguoi tuyet -> to do la 雪仗冠军; het so cau / co bam "Ket thuc" -> xep theo so nguoi
       tuyet con lai, roi ti le dung.
   Qua ma QR (lop-onto-qr.js): moi cau ca lop cung tra loi tren dien thoai; to du ti le dung duoc nem theo thu tu
   ti le roi toc do, doi truong (ban dung nhanh nhat) chon to tren dien thoai (luot kieu 'cuop' — het gio may chon
   to con nhieu nguoi tuyet nhat). To bi ha het nguoi tuyet NGAY TRONG vong do thi mat luot cua vong (vong sau dung
   tiep moi dap lai) — to nhanh / dung nhieu hon luon loi hon.
   Choi tren bang: cac to lan luot, moi luot mot cau (G.hoi); dung thi co bam vao phao dai muon nem (hoac phim so).
   Ket qua (nguoi tuyet nga, dem so) dat bang hen gio, khong phu thuoc hieu ung — tab nen / may cham van dung.
   Am thanh dung G.tone / G.noise cua khung (theo nut loa). Giam chuyen dong: cham hon, khong tat. */
(function () {
  'use strict';
  if (!window.LopOnTo) return;

  var V = '#2b1d3a';
  var GIAM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var NEM_MS = GIAM ? 520 : 340;    // nguoi tuyet lay da
  var BAY_MS = GIAM ? 1500 : 950;   // qua cau tuyet bay
  var DON = 'người tuyết';

  /* ---------------- hinh ve ---------------- */
  // Nguoi tuyet (viewBox 100 x 112): khan mau to, 3 kieu mu
  function svgNT(mau, k, cls) {
    var mu;
    if (k % 3 === 0) {
      mu = '<g stroke="' + V + '" stroke-width="3.2" stroke-linejoin="round"><rect x="36" y="7" width="28" height="16" rx="3" fill="' + V + '"/><rect x="29" y="21" width="42" height="6" rx="3" fill="' + V + '"/></g>' +
        '<rect x="36" y="14" width="28" height="4.6" fill="' + mau + '"/>';
    } else if (k % 3 === 1) {
      mu = '<g stroke="' + V + '" stroke-width="3" stroke-linejoin="round"><path d="M33 28 C32 9 68 9 67 28 Z" fill="' + mau + '"/>' +
        '<rect x="30" y="23" width="40" height="7.5" rx="3.7" fill="#fff"/><circle cx="50" cy="9" r="5.2" fill="#fff"/></g>';
    } else {
      mu = '<g stroke="' + V + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M35 27 L38.5 8 H61.5 L65 27 Z" fill="#a9bdd2"/>' +
        '<path d="M37.6 14.5 H62.4" fill="none" stroke="#7e95ad" stroke-width="2.4"/><path d="M40 8 C40 -3 60 -3 60 8" fill="none" stroke="#7e95ad" stroke-width="2.4"/></g>';
    }
    return '<svg class="' + (cls || 'nt-dung') + '" viewBox="0 0 100 112" aria-hidden="true">' +
      '<ellipse cx="50" cy="105" rx="29" ry="4.4" fill="#1b2a52" opacity=".2"/>' +
      '<g stroke="' + V + '" stroke-linejoin="round" stroke-linecap="round">' +
        '<path d="M28 72 L11 58 M15 61 L8 64 M15 61 L13 53" fill="none" stroke="#8d5a3b" stroke-width="4"/>' +
        '<path class="nt-tay" d="M72 72 L89 56 M85 60 L92 62 M85 60 L86 52" fill="none" stroke="#8d5a3b" stroke-width="4"/>' +
        '<circle cx="50" cy="80" r="25" fill="#fff" stroke-width="3.2"/>' +
        '<circle cx="50" cy="42" r="17" fill="#fff" stroke-width="3.2"/>' +
        '<path d="M33 52 Q50 62 67 52 L68 60 Q50 69 32 60 Z" fill="' + mau + '" stroke-width="3"/>' +
        '<path d="M58 63 L64 81 L55 78 Z" fill="' + mau + '" stroke-width="3"/>' +
        '<path d="M50 41 L66 44.5 L50 47 Z" fill="#ff9f43" stroke-width="2.6"/>' +
      '</g>' +
      '<path d="M58 65 L62.5 79 L56.5 77 Z" fill="#000" opacity=".16"/>' +
      '<path d="M37 89 Q33 77 40 67" fill="none" stroke="#d6ecff" stroke-width="4.6" stroke-linecap="round"/>' +
      '<path d="M39 47 Q36 41 40 34" fill="none" stroke="#d6ecff" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="43.5" cy="37" r="2.7" fill="' + V + '"/><circle cx="56.5" cy="37" r="2.7" fill="' + V + '"/>' +
      '<circle cx="38.5" cy="44" r="3" fill="#ff8a80" opacity=".55"/><circle cx="61.5" cy="46.5" r="2.6" fill="#ff8a80" opacity=".45"/>' +
      '<circle cx="50" cy="76" r="3" fill="' + V + '"/><circle cx="50" cy="88" r="3" fill="' + V + '"/>' + mu +
      '</svg>';
  }
  // Dong tuyet sau khi bi nem trung: ca rot, canh tay, manh khan mau to, mat "x x"
  function svgDong(mau, cls) {
    return '<svg class="' + (cls || 'nt-dong') + '" viewBox="0 0 100 112" aria-hidden="true">' +
      '<ellipse cx="50" cy="105" rx="34" ry="4.4" fill="#1b2a52" opacity=".18"/>' +
      '<g stroke="' + V + '" stroke-linejoin="round" stroke-linecap="round">' +
        '<path d="M29 66 L17 50 M21 55 L14 56" fill="none" stroke="#8d5a3b" stroke-width="4"/>' +
        '<path d="M63 58 L73 41 L69.5 60 Z" fill="#ff9f43" stroke-width="2.6"/>' +
        '<path d="M11 105 Q12 80 31 66 Q41 51 55 57 Q71 51 77 67 Q91 80 90 105 Z" fill="#f6fbff" stroke-width="3.2"/>' +
        '<path d="M39 62 Q50 55 59 63 L55 70 Q48 63 42 68 Z" fill="' + mau + '" stroke-width="2.6"/>' +
        '<path d="M39 76 l6 6 m0 -6 l-6 6 M56 76 l6 6 m0 -6 l-6 6" fill="none" stroke-width="2.6"/>' +
      '</g>' +
      '<path d="M22 97 Q23 84 33 77" fill="none" stroke="#cfe3f5" stroke-width="4.4" stroke-linecap="round"/>' +
      '</svg>';
  }
  var SVG_CAU = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#fff" stroke="' + V + '" stroke-width="3"/>' +
    '<path d="M11 25 Q9 15 17 10" fill="none" stroke="#cfe3f5" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="14" r="3" fill="#fff"/></svg>';
  // Co duoi nheo mau to tren thap phao dai
  function svgCo(mau) {
    return '<svg class="nt-co" viewBox="0 0 40 50" aria-hidden="true"><path d="M8 48 V5" stroke="' + V + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M9.5 6 L35 13 L9.5 21 Z" fill="' + mau + '" stroke="' + V + '" stroke-width="2.6" stroke-linejoin="round"/></svg>';
  }
  function svgThong() {
    return '<svg viewBox="0 0 60 90" aria-hidden="true"><rect x="26" y="70" width="8" height="16" fill="#6b4423" stroke="' + V + '" stroke-width="2.4"/>' +
      '<path d="M30 6 L48 34 H40 L54 56 H44 L58 76 H2 L16 56 H6 L20 34 H12 Z" fill="#2f7d5b" stroke="' + V + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M30 9 L40 26 Q30 22 20 26 Z M18 37 Q30 31 42 37 M12 59 Q30 52 48 59" fill="#fff" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  var LOGO = '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#1d2b5a"/>' +
    '<circle cx="14" cy="14" r="1.6" fill="#fff"/><circle cx="44" cy="9" r="1.2" fill="#fff"/><circle cx="88" cy="40" r="1.4" fill="#fff"/><circle cx="64" cy="30" r="1" fill="#fff"/>' +
    '<path d="M0 80 Q25 68 50 76 T100 74 V100 H0 Z" fill="#dbe9fa"/>' +
    '<g transform="translate(-6 20) scale(.72)">' + svgNT('#d2452f', 0, 'nt-logo-nt').replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>' +
    '<circle cx="78" cy="22" r="11" fill="#fff" stroke="' + V + '" stroke-width="3"/><path d="M71 26 Q70 18 76 15" fill="none" stroke="#cfe3f5" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M62 34 q-5 4 -8 9 M66 39 q-4 3 -6 7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';

  /* ---------------- tien ich ---------------- */
  var G = null, T = null;
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function coTieng() { var b = G && G.$('#otSound'); return !(b && b.classList.contains('is-off')); }
  function docTrung(t) {
    if (!t || !coTieng() || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t), v = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < v.length; i++) if (/^zh[-_]CN/i.test(v[i].lang)) { u.voice = v[i]; break; }
      u.lang = 'zh-CN'; u.rate = 0.85;
      window.speechSynthesis.speak(u);
    } catch (e) { /* bo qua */ }
  }
  function sndNem() { G.noise(0.32, 0.09, 0, 2400, 0.9); G.tone(380, 0.34, 'sine', 0.06, 0, 1050); }
  function sndTrung() { G.noise(0.2, 0.3, 0, 700, 0.7); G.tone(200, 0.2, 'sine', 0.13, 0, 70); G.tone(1300, 0.07, 'triangle', 0.05, 0.03, 700); }
  function sndDap() { [523, 659, 784, 1047].forEach(function (f, k) { G.tone(f, 0.14, 'triangle', 0.1, k * 0.08); }); }

  function soNT(cfg) { var x = +(cfg.x && cfg.x.nt); return x === 3 || x === 7 ? x : 5; }
  function ten(i) { return G.to(i).ten; }
  // Ten to trong dong tin (nen dem): the mau to chu trang
  function tenTo(i) { var t = G.to(i); return '<b class="nt-ten" style="--tc:' + t.mau + '">' + esc(t.ten) + '</b>'; }
  function tin(h) { var el = G.$('#ntTin'); if (el) el.innerHTML = h; }
  function phaoEl(i) { return G.$('.nt-phao[data-i="' + i + '"]'); }
  function oEl(i, k) { return G.$('.nt-phao[data-i="' + i + '"] .nt-nt[data-k="' + k + '"]'); }
  function lop(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    if (ms) setTimeout(function () { el.classList.remove(cls); }, ms);
  }
  function song() { var r = []; for (var i = 0; i < G.cfg.soTo; i++) if (T.n[i] > 0) r.push(i); return r; }
  function mucTieu(i) { return song().filter(function (j) { return j !== i; }); }
  function tiLe(i) { return T.tong[i] ? T.dung[i] / T.tong[i] : 0; }
  function phanTram(i) { return Math.round(tiLe(i) * 100); }
  // Mot nguoi tuyet con dung (ngau nhien) cua to i; -1 neu het
  function oDung(i) {
    var ds = [];
    T.st[i].forEach(function (x, k) { if (x) ds.push(k); });
    return ds.length ? ds[Math.floor(Math.random() * ds.length)] : -1;
  }
  // May tu chon: to con nhieu nguoi tuyet nhat (bang nhau thi ngau nhien)
  function tuChon(mt) {
    var max = Math.max.apply(null, mt.map(function (j) { return T.n[j]; }));
    var ds = mt.filter(function (j) { return T.n[j] === max; });
    return ds[Math.floor(Math.random() * ds.length)];
  }
  // Xep hang: so nguoi tuyet con lai, roi ti le dung (dong hang neu bang ca hai)
  function xepHang() {
    var ds = [];
    for (var i = 0; i < G.cfg.soTo; i++) ds.push({ i: i, n: T.n[i], nho: Math.round(tiLe(i) * 1000) });
    ds.sort(function (a, b) { return b.n - a.n || b.nho - a.nho || a.i - b.i; });
    var r = 0;
    ds.forEach(function (x, k) { if (k === 0 || x.n !== ds[k - 1].n || x.nho !== ds[k - 1].nho) r = k + 1; x.hang = r; });
    return ds;
  }
  // QR: cong ti le dung cua vong vua lat (moi cau mot lan) — lop-onto-qr.js cho ket qua qua G.qr.kq()
  function ghiVong() {
    var k = G.qr && G.qr.kq ? G.qr.kq() : null;
    if (!T || !k || !k.qid || k.qid === T.qidDa) return;
    T.qidDa = k.qid;
    (k.to || []).forEach(function (x) {
      if (x && x.to >= 0 && x.to < G.cfg.soTo) { T.dung[x.to] += x.dung || 0; T.tong[x.to] += x.soTv || 0; }
    });
  }

  /* ---------------- ve ---------------- */
  function veKhung() {
    var n = G.cfg.soTo, phao = '';
    for (var i = 0; i < n; i++) {
      var t = G.to(i), nt = '';
      for (var k = 0; k < T.N; k++) nt += '<span class="nt-nt" data-k="' + k + '" style="--k:' + k + '">' + svgNT(t.mau, k + i) + svgDong(t.mau) + '</span>';
      phao += '<div class="nt-phao" data-i="' + i + '" style="--tc:' + t.mau + '">' +
        '<div class="nt-khoi"><span class="nt-het-bien">💤 Hết người tuyết — đúng tiếp để đắp lại!</span>' +
        '<div class="nt-doi">' + nt + '</div>' +
        '<div class="nt-tuong"><i class="nt-thap nt-thap-t">' + svgCo(t.mau) + '</i><i class="nt-thap nt-thap-p">' + svgCo(t.mau) + '</i>' +
          '<svg class="nt-gach" width="100%" height="100%" aria-hidden="true"><rect width="100%" height="100%" fill="url(#ntGach)"/></svg></div>' +
        '<span class="nt-bien"><kbd class="nt-so" aria-hidden="true">' + (i + 1) + '</kbd><img src="' + esc(t.hinh) + '" alt="" draggable="false"><b>' + esc(t.ten) + '</b><em></em></span>' +
      '</div></div>';
    }
    var sao = '';
    for (var s = 0; s < 36; s++) sao += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 82).toFixed(1) + '%;animation-delay:' + (Math.random() * 3).toFixed(2) + 's"></i>';
    var thong = '';
    [[3, 1], [11, .7], [24, .85], [39, .6], [52, .9], [66, .65], [78, .95], [90, .7], [97, 1.05]].forEach(function (p) {
      thong += '<span class="nt-thong" style="left:' + p[0] + '%;--s:' + p[1] + '">' + svgThong() + '</span>';
    });
    G.man.innerHTML =
      '<div class="nt-choi' + (GIAM ? ' is-giam' : '') + '" style="--N:' + T.N + '">' +
        '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="ntGach" width="56" height="40" patternUnits="userSpaceOnUse">' +
          '<rect width="56" height="40" fill="#f1f8ff"/><path d="M0 20H56M0 40H56M0 0V20M28 20V40" stroke="#b4cfe9" stroke-width="2.5" fill="none"/>' +
          '<path d="M7 7h13M35 27h11" stroke="#fff" stroke-width="3" stroke-linecap="round"/></pattern></defs></svg>' +
        '<div class="nt-troi" aria-hidden="true"><span class="nt-trang"></span><span class="nt-sao">' + sao + '</span>' +
          '<svg class="nt-nui" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="M0 130 Q150 40 320 104 T640 84 T940 100 T1200 66 V200 H0 Z" fill="#6f8fc9"/>' +
            '<path d="M0 168 Q200 96 420 146 T820 126 T1200 150 V200 H0 Z" fill="#a9c4e8"/></svg>' + thong + '</div>' +
        '<div class="nt-san" id="ntSan">' + phao + '</div>' +
        '<div class="nt-ban">' +
          '<div class="nt-tin" id="ntTin" aria-live="polite"></div>' +
          '<button type="button" class="ot-nut ot-nut--vang ot-nut--to" id="ntHoi" hidden></button>' +
          '<button type="button" class="nt-ket" id="ntKet" title="Kết thúc ván ngay — xếp hạng theo số người tuyết còn lại">🏁 Kết thúc</button>' +
        '</div>' +
        '<canvas class="nt-tuyet" id="ntTuyet" aria-hidden="true"></canvas>' +
        '<div class="nt-bay" id="ntBay" aria-hidden="true"></div>' +
      '</div>';
    G.$('#ntHoi').addEventListener('click', moCau);
    G.$('#ntKet').addEventListener('click', function () {
      if (!T || T.xong || T.pha === 'mung') return;
      if (confirm('Kết thúc ván ném tuyết ngay bây giờ? Xếp hạng theo số người tuyết còn lại.')) veDich('Cô kết thúc ván');
    });
    G.$('#ntSan').addEventListener('click', function (e) {
      var p = e.target.closest('.nt-phao.is-bam');
      if (p) chonBang(+p.getAttribute('data-i'));
    });
    for (var j = 0; j < n; j++) veBien(j);
    coDo();
    tuyet(G.$('#ntTuyet'));
  }
  // Chon bo cuc (1 hay 2 hang phao dai) cho nguoi tuyet to nhat; kich thuoc nguoi tuyet theo o
  function coDo() {
    var san = G.$('#ntSan'), choi = G.$('.nt-choi');
    if (!san || !choi) return;
    var W = san.clientWidth, H = san.clientHeight, n = G.cfg.soTo, tot = null;
    [1, 2].forEach(function (r) {
      if (r === 2 && n < 3) return;
      // mot hang: phao dai dat giua san, chua 9vh phia tren (xem .nt-san.is-1hang)
      var cot = Math.ceil(n / r), w = W / cot, h = H / r - (r === 1 ? window.innerHeight * 0.09 : 0);
      var nt = Math.max(30, Math.min((w - 26) / (0.92 * T.N + 1.05), (h - 44) / 1.4, 178));
      if (!tot || nt > tot.nt * 1.12) tot = { r: r, cot: cot, nt: nt };
    });
    choi.style.setProperty('--nt', tot.nt.toFixed(1) + 'px');
    san.style.setProperty('--cot', tot.cot);
    san.style.setProperty('--hang', tot.r);
    san.classList.toggle('is-1hang', tot.r === 1);
    // hang cuoi it phao dai hon thi can giua
    var le = n - tot.cot * (tot.r - 1);
    G.$all('.nt-phao').forEach(function (el, i) {
      el.style.gridColumnStart = tot.r === 2 && le < tot.cot && i === tot.cot ? String(1 + (tot.cot - le)) : '';
    });
  }
  function veBien(i) {
    var el = phaoEl(i);
    if (!el) return;
    el.classList.toggle('is-het', T.n[i] <= 0);
    el.querySelector('.nt-bien em').textContent = '⛄ ' + T.n[i] + '/' + T.N;
  }
  // To dang toi luot (vien vang) va cac to co the bi nem (tam ngam); bam = co bam chon tren bang
  function danhDau(luot, mt, bam) {
    G.$all('.nt-phao').forEach(function (el) {
      var i = +el.getAttribute('data-i'), la = mt.indexOf(i) >= 0;
      el.classList.toggle('is-luot', i === luot);
      el.classList.toggle('is-ngam', la);
      el.classList.toggle('is-bam', la && !!bam);
    });
  }
  // Chu noi len tren phao dai ("−1 ⛄", "+1 ⛄")
  function noi(i, t, cls) {
    var el = G.$('.nt-phao[data-i="' + i + '"] .nt-khoi');
    if (!el) return;
    var s = document.createElement('span');
    s.className = 'nt-noi ' + (cls || '');
    s.textContent = t;
    el.appendChild(s);
    setTimeout(function () { s.remove(); }, 1500);
  }

  /* ---------------- tuyet roi (canvas) ---------------- */
  function tuyet(cv) {
    if (!cv || !cv.getContext) return;
    var c = cv.getContext('2d'), ds = [], w = 0, h = 0, last = 0;
    function co() {
      var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(w * h / (GIAM ? 30000 : 16000));
      while (ds.length < n) ds.push(bong(true));
      ds.length = Math.min(ds.length, n);
    }
    function bong(dau) {
      return { x: Math.random() * w, y: dau ? Math.random() * h : -8, r: 1.2 + Math.random() * 2.4, v: (GIAM ? 12 : 24) + Math.random() * (GIAM ? 14 : 30), p: Math.random() * 6.28, a: 0.5 + Math.random() * 0.4 };
    }
    co();
    (function vong(now) {
      if (!cv.isConnected) return;
      requestAnimationFrame(vong);
      if (document.hidden) { last = 0; return; }
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (Math.abs(cv.getBoundingClientRect().width - w) > 2) co();
      c.clearRect(0, 0, w, h);
      for (var k = 0; k < ds.length; k++) {
        var b = ds[k];
        b.y += b.v * dt; b.p += dt * 0.9; b.x += Math.sin(b.p) * 12 * dt;
        if (b.y > h + 6) { ds[k] = bong(false); continue; }
        c.globalAlpha = b.a;
        c.fillStyle = '#fff';
        c.beginPath(); c.arc(b.x, b.y, b.r, 0, 6.283); c.fill();
      }
      c.globalAlpha = 1;
    })(performance.now());
  }

  /* ---------------- nem / trung / dap lai ---------------- */
  // Tam cua mot o nguoi tuyet (theo .nt-choi); fy: vi tri doc trong o (0 = dinh mu)
  function tam(el, fx, fy) {
    var goc = G.$('.nt-choi').getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - goc.left + r.width * fx, y: r.top - goc.top + r.height * fy };
  }
  // Qua cau tuyet bay theo duong cong tu nguoi nem toi nguoi tuyet bi nham (chi la hinh — ket qua do hen gio dat)
  function bayCau(elA, elB) {
    var lop2 = G.$('#ntBay');
    if (!lop2 || !elA || !elB) return;
    var a = tam(elA, 0.86, 0.42), b = tam(elB, 0.5, 0.42);
    var d = Math.hypot(b.x - a.x, b.y - a.y), cao = Math.max(50, Math.min(d * 0.34, Math.min(a.y, b.y) - 14));
    var kf = [], N = 14;
    for (var k = 0; k <= N; k++) {
      var t = k / N, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t - 4 * cao * t * (1 - t);
      kf.push({ transform: 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + Math.round(t * 540) + 'deg) scale(' + (0.8 + 0.5 * Math.sin(t * 3.1416)).toFixed(2) + ')', offset: t });
    }
    [0, 1, 2, 3].forEach(function (g) {
      var c = document.createElement('span');
      c.className = 'nt-cau' + (g ? ' nt-cau-vet' : '');
      c.innerHTML = SVG_CAU;
      if (g) c.style.opacity = String(0.5 - g * 0.13);
      c.style.transform = kf[0].transform;
      lop2.appendChild(c);
      if (c.animate) c.animate(kf, { duration: BAY_MS, delay: g * 45, easing: 'linear', fill: 'both' });
      setTimeout(function () { c.remove(); }, BAY_MS + g * 45 + 40);
    });
  }
  // Tuyet vo tung toe tai cho trung
  function no(el) {
    var lop2 = G.$('#ntBay');
    if (!lop2 || !el) return;
    var p = tam(el, 0.5, 0.42), box = document.createElement('span');
    box.className = 'nt-no';
    box.style.left = p.x + 'px'; box.style.top = p.y + 'px';
    var h = '<b></b>';
    for (var k = 0; k < 12; k++) h += '<i></i>';
    box.innerHTML = h;
    lop2.appendChild(box);
    var r = el.getBoundingClientRect().width;
    Array.prototype.forEach.call(box.querySelectorAll('i'), function (i, k) {
      var g = k / 12 * 6.283 + Math.random() * 0.4, xa = r * (0.5 + Math.random() * 0.7);
      if (i.animate) i.animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: 'translate(calc(-50% + ' + (Math.cos(g) * xa).toFixed(0) + 'px), calc(-50% + ' + (Math.sin(g) * xa * 0.8 + r * 0.25).toFixed(0) + 'px)) scale(.3)', opacity: 0 }
      ], { duration: GIAM ? 1000 : 650, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
    });
    setTimeout(function () { box.remove(); }, GIAM ? 1050 : 700);
  }
  // To i nem to j: ha 1 nguoi tuyet. xong(dong ket qua) khi xong het hieu ung (khong goi neu van da ket thuc).
  function nem(i, j, xong) {
    var t0 = T, a = oDung(i), b = oDung(j);
    if (a < 0 || b < 0) { xong(''); return; }
    T.pha = 'nem'; T.mt = null; T.sauChon = null;
    danhDau(i, [j]);
    var elA = oEl(i, a), elB = oEl(j, b);
    tin('❄️ ' + tenTo(i) + ' ném <span lang="zh">雪球</span> vào ' + tenTo(j) + '…');
    lop(elA, 'is-nem', NEM_MS + 500);
    G.sau(NEM_MS, function () { if (T === t0 && T.pha === 'nem') { sndNem(); bayCau(elA, elB); } });
    G.sau(NEM_MS + BAY_MS, function () {
      if (T !== t0 || T.pha !== 'nem') return;
      T.st[j][b] = 0; T.n[j]--; T.trung[i]++;
      var het = T.n[j] <= 0;
      if (het) T.ngaVong[j] = T.vongId;
      if (elB) {
        // nga ve phia xa nguoi nem
        var xa = elA && elA.getBoundingClientRect().left > elB.getBoundingClientRect().left ? -1 : 1;
        elB.style.setProperty('--huong', xa);
        elB.classList.remove('is-dap');
        elB.classList.add('is-nga');
      }
      no(elB);
      sndTrung();
      lop(phaoEl(j), 'is-rung', 650);
      noi(j, '−1 ⛄', 'tru');
      veBien(j);
      var txt = '❄️ ' + ten(i) + ' ném trúng ' + ten(j) + (het ? ' — ' + ten(j) + ' hết người tuyết!' : ' — ' + ten(j) + ' còn ' + T.n[j] + ' ⛄');
      tin('💥 ' + tenTo(i) + ' ném trúng ' + tenTo(j) + (het ? ' — <b>hết người tuyết!</b>' : ' — còn <b>' + T.n[j] + '</b> ⛄'));
      var cuoi = song().length <= 1;
      if (het && !cuoi) {
        G.bao('💥 ' + esc(ten(j)) + ' hết người tuyết!', 'lam');
        G.snd.rung();
        if (G.qr) G.qr.tin(j, '💥 ' + ten(j) + ' hết người tuyết — đúng tiếp để đắp lại! 加油！');
      }
      G.sau(cuoi ? 1200 : het ? 2100 : 1300, function () {
        if (T !== t0 || T.pha !== 'nem') return;
        if (cuoi) { veDich('Chỉ còn ' + ten(song()[0] != null ? song()[0] : i) + ' trụ lại'); return; }
        xong(txt);
      });
    });
  }
  // To da het nguoi tuyet ma duoc luot: dap lai 1 nguoi tuyet (o giua)
  function dapLai(i, xong) {
    var t0 = T, k = Math.floor(T.N / 2);
    T.pha = 'nem';
    T.st[i][k] = 1; T.n[i] = 1;
    var el = oEl(i, k);
    if (el) { el.classList.remove('is-nga'); lop(el, 'is-dap', 1000); }
    sndDap();
    veBien(i);
    noi(i, '+1 ⛄', 'cong');
    tin('⛄ ' + tenTo(i) + ' đắp lại 1 người tuyết — <b>trở lại trận!</b> <span lang="zh">加油！</span>');
    G.sau(GIAM ? 2000 : 1500, function () {
      if (T !== t0 || T.pha !== 'nem') return;
      xong('⛄ ' + ten(i) + ' đắp lại 1 người tuyết — trở lại trận! 加油！');
    });
  }
  // Luot cua to i (da tra loi dung / du ti le): nem, dap lai, hoac mat luot (vua bi ha het trong vong nay — chi QR)
  function luotTo(i, xong) {
    var t0 = T;
    T.luot = i;
    danhDau(i, []);
    if (T.n[i] <= 0) {
      if (G.qr && T.ngaVong[i] === T.vongId) {
        T.pha = 'nem';
        tin('😵 ' + tenTo(i) + ' vừa bị hạ hết người tuyết — vòng sau đúng tiếp để đắp lại nhé!');
        G.sau(GIAM ? 2400 : 1800, function () {
          if (T === t0 && T.pha === 'nem') xong('😵 ' + ten(i) + ' vừa hết người tuyết — vòng sau đúng tiếp để đắp lại');
        });
        return;
      }
      dapLai(i, xong);
      return;
    }
    var mt = mucTieu(i);
    if (!mt.length) { xong(''); return; }
    if (G.qr) {
      // doi truong chon to tren dien thoai (het gio: may chon to con nhieu nguoi tuyet nhat)
      T.pha = 'chon';
      danhDau(i, mt);
      tin('❄️ ' + tenTo(i) + ' được ném — đội trưởng chọn tổ trên điện thoại…');
      G.qr.chon({
        loai: 'cuop',
        loi: 'chọn tổ để ném tuyết ❄️',
        ds: mt.map(function (j) { return { v: String(j), nhan: ten(j), phu: 'còn ' + T.n[j] + ' ⛄' }; }),
        tuDong: function () { return tuChon(mt); }
      }, function (v) {
        if (T !== t0 || T.pha !== 'chon') return;
        var j = v == null || v === '' ? -1 : +v;
        if (mt.indexOf(j) < 0 || T.n[j] <= 0) j = tuChon(mt);
        nem(i, j, xong);
      });
      return;
    }
    if (mt.length === 1) { nem(i, mt[0], xong); return; }
    T.pha = 'chon'; T.mt = mt; T.sauChon = xong;
    danhDau(i, mt, true);
    tin('🎯 ' + tenTo(i) + ' ném tổ nào? Cô bấm vào pháo đài (hoặc phím số của tổ)');
  }
  function chonBang(j) {
    if (!T || T.pha !== 'chon' || G.qr || !T.mt || T.mt.indexOf(j) < 0) return false;
    G.snd.bam();
    nem(T.luot, j, T.sauChon);
    return true;
  }

  /* ---------------- choi tren bang: cac to lan luot ---------------- */
  function batLuot() {
    if (G.pha !== 'choi' || !T || T.xong || T.pha === 'mung') return;
    if (T.daHoi >= G.cfg.vong) { veDich('Hết ' + G.cfg.vong + ' câu'); return; }
    T.pha = 'cho';
    T.vongId++;
    G.veVong('Câu ' + (T.daHoi + 1) + '/' + G.cfg.vong);
    var i = T.luot, b = G.$('#ntHoi');
    danhDau(i, []);
    tin(T.n[i] > 0 ? 'Lượt của ' + tenTo(i) + ' — trả lời đúng để ném 1 quả cầu tuyết <span lang="zh">雪球</span> ❄️'
      : 'Lượt của ' + tenTo(i) + ' (đã hết người tuyết) — trả lời đúng để <b>đắp lại 1 ⛄</b>');
    b.hidden = false;
    b.innerHTML = '❓ Câu hỏi cho ' + esc(ten(i)) + ' <kbd>Enter</kbd>';
    b.focus();
  }
  function moCau() {
    if (!T || T.pha !== 'cho' || G.qr) return;
    T.pha = 'hoi';
    T.daHoi++;
    G.$('#ntHoi').hidden = true;
    var i = T.luot, co = T.n[i] > 0;
    G.hoi({
      to: i,
      phu: co ? '❄️ Đúng → ném 1 quả cầu tuyết' : '⛄ Đúng → đắp lại 1 người tuyết',
      nutDung: co ? '❄️ Ném tuyết ▶' : '⛄ Đắp người tuyết ▶',
      nutSai: '🥶 Trượt tay… lượt sau ▶',
      xong: function (dung) {
        if (!T) return;
        T.tong[i]++;
        if (dung) { T.dung[i]++; luotTo(i, hetLuot); return; }
        T.pha = 'nem';
        tin('🥶 ' + tenTo(i) + ' trượt tay — chưa ném được!');
        G.snd.truot();
        G.sau(1000, hetLuot);
      }
    });
  }
  function hetLuot() {
    if (G.pha !== 'choi' || !T || T.xong || T.pha === 'mung') return;
    T.luot = (T.luot + 1) % G.cfg.soTo;
    batLuot();
  }

  /* ---------------- ket thuc: bang 雪仗冠军 ---------------- */
  function veDich(ly) {
    if (!T || T.xong || T.pha === 'mung') return;
    ghiVong();
    T.pha = 'mung'; T.mt = null; T.sauChon = null;
    var xh = xepHang(), dau = xh.filter(function (x) { return x.hang === 1; });
    var tenDau = dau.map(function (x) { return ten(x.i); }).join(' & ');
    T.loi = (ly ? ly + ' — ' : '') + tenDau + ' vô địch ném tuyết!';
    danhDau(-1, []);
    dau.forEach(function (x) { var el = phaoEl(x.i); if (el) el.classList.add('is-thang'); });
    var b = G.$('#ntHoi'); if (b) b.hidden = true;
    var k = G.$('#ntKet'); if (k) k.hidden = true;
    G.veVong('');
    tin('🏆 ' + dau.map(function (x) { return tenTo(x.i); }).join(' & ') + ' — <span lang="zh">雪仗冠军！</span>');
    // QR: bao ngay ket qua cho dien thoai (va dung vong cau hoi cua lop-onto-qr.js)
    if (G.qr) G.qr.ketThuc(xh.map(function (x) { return { to: x.i, hang: x.hang, diem: x.n }; }), DON);
    var choi = G.$('.nt-choi');
    if (!choi) { ketThucHet(); return; }
    var t = G.to(dau[0].i), hoa = '';
    for (var s = 0; s < 34; s++) hoa += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 3).toFixed(2) + 's;animation-duration:' + (3 + Math.random() * 2.5).toFixed(2) + 's">' + (s % 3 ? '❄' : '✦') + '</i>';
    var m = document.createElement('div');
    m.className = 'nt-mung';
    m.innerHTML = '<div class="nt-hoa" aria-hidden="true">' + hoa + '</div>' +
      '<div class="nt-mung-the" style="--tc:' + t.mau + '">' +
        '<div class="nt-mung-nt" aria-hidden="true">' + svgNT(t.mau, 1, 'nt-mung-svg') + '<span>🏆</span>' + svgNT(t.mau, 0, 'nt-mung-svg') + '</div>' +
        '<p class="nt-mung-to">' + dau.map(function (x) { var d = G.to(x.i); return '<span><img src="' + esc(d.hinh) + '" alt="" draggable="false"><b>' + esc(d.ten) + '</b></span>'; }).join('') + '</p>' +
        '<p class="nt-quan" lang="zh">雪仗冠军！</p>' +
        '<p class="nt-py">Xuězhàng guànjūn! — Vô địch ném tuyết!</p>' +
        '<p class="nt-mung-phu">' + (ly ? esc(ly) + ' · ' : '') + 'còn <b>' + dau[0].n + '/' + T.N + '</b> người tuyết ⛄' + (T.tong[dau[0].i] ? ' · đúng <b>' + phanTram(dau[0].i) + '%</b>' : '') + '</p>' +
        '<button type="button" class="ot-nut ot-nut--vang ot-nut--to" id="ntBang">🏆 Xem bảng vàng <kbd>Enter</kbd></button>' +
      '</div>';
    choi.appendChild(m);
    G.$('#ntBang').addEventListener('click', ketThucHet);
    G.$('#ntBang').focus();
    G.snd.ken();
    G.sau(1200, function () { docTrung('雪仗冠军'); });
    // QR: khong ai bam thi tu sang bang vang
    if (G.qr) G.sau(GIAM ? 15000 : 12000, function () { if (T && T.pha === 'mung') ketThucHet(); });
  }
  function ketThucHet() {
    if (!T || T.xong) return;
    T.xong = true;
    T.pha = 'het';
    var hang = [];
    for (var i = 0; i < G.cfg.soTo; i++) {
      var t = G.to(i), hinh = '';
      for (var k = 0; k < T.n[i]; k++) hinh += svgNT(t.mau, k + i, 'nt-buc-svg');
      var ghi = (T.tong[i] ? 'đúng ' + phanTram(i) + '%' : 'chưa trả lời') + ' · hạ ' + T.trung[i] + ' ⛄';
      hang.push({ i: i, diem: T.n[i], nho: Math.round(tiLe(i) * 1000),
        phu: '<div class="nt-buc"><div class="nt-buc-hinh">' + (hinh || svgDong(t.mau, 'nt-buc-svg')) + '</div><span>' + ghi + '</span></div>',
        ghi: ghi });
    }
    G.ketThuc({ hang: hang, don: DON, tieuDe: 'Vua ném tuyết 雪仗冠军 ❄️',
      loi: '❄️ ' + esc(T.loi || '') + ' · Xếp theo số người tuyết còn lại, rồi tỉ lệ đúng' });
  }

  function taoVan(g) {
    G = g;
    var N = soNT(G.cfg), n = [], st = [], d = [], tg = [], tr = [], nv = [];
    for (var i = 0; i < G.cfg.soTo; i++) {
      n.push(N); d.push(0); tg.push(0); tr.push(0); nv.push(-1);
      var o = [];
      for (var k = 0; k < N; k++) o.push(1);
      st.push(o);
    }
    // n: so nguoi tuyet con dung; st: tung o (1 dung / 0 nga); dung / tong: ti le dung; trung: so lan nem trung;
    // ngaVong: vong ma to bi ha het; vongId: vong hien tai (QR: tang o ketVong; bang: tang moi luot)
    T = { N: N, n: n, st: st, dung: d, tong: tg, trung: tr, ngaVong: nv, vongId: 1, qidDa: 0, luot: 0, daHoi: 0, pha: 'cho', xong: false, mt: null, sauChon: null, loi: '' };
    veKhung();
    G.sau(80, coDo);
  }

  window.LopOnTo.dangKy({
    id: 'nemtuyet',
    ten: 'Ném tuyết 打雪仗',
    logo: LOGO,
    nhac: 'noel',
    soCau: true,
    luat: '<span lang="zh">打雪仗</span> <i>dǎ xuězhàng</i> — Đêm tuyết rơi, mỗi tổ giữ một <b>pháo đài tuyết</b> với những người tuyết quàng khăn màu tổ. ' +
      'Tổ trả lời <b>đúng</b> được ném một <b>quả cầu tuyết</b> <span lang="zh">雪球</span> <i>xuěqiú</i> vào tổ khác, hạ <b>1 người tuyết</b> ⛄ của tổ đó. ' +
      'Tổ hết người tuyết vẫn trả lời tiếp: đúng thì <b>đắp lại 1 người tuyết</b>. Chỉ còn một tổ trụ lại thì tổ đó là <b><span lang="zh">雪仗冠军</span></b>; ' +
      'hết số câu thì xếp theo số người tuyết còn lại, rồi tỉ lệ đúng.',
    vong: { ten: 'Số câu', md: 20, ds: [20] },
    them: [{ k: 'nt', ten: 'Người tuyết mỗi tổ', md: 5, ds: [[3, '⛄ 3 <small>ván nhanh</small>'], [5, '⛄ 5'], [7, '⛄ 7 <small>ván dài</small>']] }],
    ghiSoCau: function (cfg, qr) {
      return qr ? 'Cả lớp cùng trả lời mỗi câu · mỗi tổ ' + soNT(cfg) + ' người tuyết'
        : '≈ ' + Math.floor(cfg.vong / Math.max(2, cfg.soTo)) + ' lượt mỗi tổ · mỗi tổ ' + soNT(cfg) + ' người tuyết';
    },
    qrDong: 'ném tuyết',
    qrLuat: 'được <b>ném 1 quả cầu tuyết</b> <span lang="zh">雪球</span> — đội trưởng chọn trên điện thoại sẽ ném tổ nào, mỗi quả hạ <b>1 người tuyết</b> ⛄. ' +
      'Tổ hết người tuyết thì đúng tiếp để <b>đắp lại</b>. Tổ cuối cùng còn người tuyết là <b><span lang="zh">雪仗冠军</span></b>!',
    batDau: function (g) {
      taoVan(g);
      batLuot();
    },
    // Thi qua ma QR (lop-onto-qr.js): to du ti le dung duoc nem (doi truong chon to tren dien thoai) / dap lai
    qr: {
      batDau: function (g) {
        taoVan(g);
        T.luot = -1;
        tin('📱 Cả lớp trả lời trên điện thoại — tổ có từ ' + G.cfg.nguong + '% bạn đúng được ném 1 quả cầu tuyết <span lang="zh">雪球</span> ❄️');
      },
      hanh: function (i) {
        ghiVong();
        luotTo(i, function (txt) {
          if (!T || T.xong || T.pha === 'mung') return;
          T.pha = 'cho';
          danhDau(-1, []);
          G.qr.het(txt);
        });
      },
      ketVong: function (sai, so, cuoi, xong) {
        ghiVong();
        if (T) { T.vongId++; danhDau(-1, []); }
        if (T && !cuoi && T.pha !== 'mung') tin('❄️ Còn ' + song().length + ' pháo đài trụ vững — câu tiếp theo, <span lang="zh">加油！</span>');
        G.sau(100, xong);
      },
      xong: function () { return !T || T.xong || T.pha === 'mung' || T.pha === 'het'; },
      ketThuc: function () { if (T && !T.xong && T.pha !== 'mung') veDich('Hết ' + G.cfg.vong + ' câu'); }
    },
    doiCo: function () { if (T && G.$('#ntSan')) coDo(); },
    phim: function (e, g, k) {
      if (!T) return false;
      if ((k === 'enter' || k === ' ') && T.pha === 'cho') { moCau(); return true; }
      if (T.pha === 'chon' && k >= '1' && k <= '6' && k.length === 1) return chonBang(+k - 1);
      if (k === 'enter' && T.pha === 'mung') { ketThucHet(); return true; }
      return false;
    },
    dong: function () { T = null; if (window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch (e) { /* bo qua */ } }
  });
  window.LopNemTuyet = { _tt: function () { return T; } }; // cho kiem thu tu dong
})();
