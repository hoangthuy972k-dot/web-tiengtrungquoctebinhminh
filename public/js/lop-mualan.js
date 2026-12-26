/* Mua lan hai loc 舞狮采青 — tro dua theo to mua Tet tren man chieu (khung chung: lop-onto.js), lam theo Xe tuan loc
   giao qua (lop-tuanloc.js): cung hook, cach tinh diem, che do QR, buc trao giai.
   Pho Tet ngay xuan: moi to mot lan pho tu cong trong lan (trai) toi cay loc (phai), doc pho co H-1 ngoi nha treo
   den long, dan cau doi; cho thu H la cay loc treo phong bao li xi + bo rau xanh 青. Moi to mot con lan mau to,
   linh vat cua to deo tren minh lan.
     · Tra loi DUNG: lan mua sang nha tiep theo (trong + chum choe bang WebAudio); toi nha chua mua thi gia chu
       treo den sang, hien chu 福 va li xi cho lan mot phong bao 🧧 — so li xi = so cho da toi (cay loc tinh la 1).
     · SAI: lan lo nhip trong, truot lui nua chang (khong mat li xi da nhan, nhung phai mua lai doan do).
   To toi cay loc dau tien thang -> lan nhay len hai loc, phao no "恭喜发财！", roi buc trao giai cua lop-onto.js.
   Het so cau: to nhan nhieu li xi nhat (roi di xa nhat) thang.
   Choi tren bang: cac to lan luot, moi luot mot cau (G.hoi). Qua ma QR (lop-onto-qr.js): moi cau ca lop cung tra loi
   tren dien thoai, to du ti le dung mua tiep, to khong du lo nhip truot lui.
   Hinh ve tay rieng (lan, nha Tet, cay loc, canh dao) — khong lay anh tu dau ca. Cau hoi khong hien pinyin (khung chung).
   Giam chuyen dong: cham hon, hoa roi thua va cham hon — khong tat hoa / phao. */
(function () {
  'use strict';
  if (!window.LopOnTo) return;

  var V = '#2b1d3a';
  var GIAM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var MUA_MS = GIAM ? 2100 : 1400;   // thoi gian lan mua sang 1 chang
  var LO_MS = GIAM ? 1500 : 950;     // lo nhip, truot lui
  var LX_MS = GIAM ? 1150 : 760;     // phong bao li xi bay tu cua nha toi lan
  var HAI_MS = GIAM ? 1700 : 1200;   // lan nhay len hai loc
  var MAU_PHAO = ['#e53935', '#ffd54f', '#ff7043', '#f06292', '#fff176', '#c62828'];

  /* ---------------- hinh ve ---------------- */
  // Con lan huong mat sang PHAI (viewBox 0 -2 176 112): hai nguoi mua (4 chan), than vai mau to vay vang,
  // dau lan to co bom long trang, sung, guong, mat to, mui vang, ham rau trang (.ml-ham nhai nhai).
  // hinh = linh vat cua to (anh SVG cua lop) tren huy hieu o than; khongHuy = khong ve huy hieu (logo / man mung).
  function chan(x, tre, b) {
    return '<g class="ml-chan' + (b ? ' b' : '') + '" style="animation-delay:-' + tre + 's">' +
      '<path d="M' + x + ' 74 L' + (x - 1) + ' 101" stroke="' + V + '" stroke-width="9.5" stroke-linecap="round"/>' +
      '<path d="M' + x + ' 74 L' + (x - 1) + ' 101" stroke="#f6c343" stroke-width="6.4" stroke-linecap="round"/>' +
      '<path d="M' + (x - 1.5) + ' 84 h3 M' + (x - 1.8) + ' 92 h3" stroke="#c62828" stroke-width="2.2"/>' +
      '<path d="M' + (x - 7) + ' 104 h11" stroke="' + V + '" stroke-width="5.4" stroke-linecap="round"/></g>';
  }
  function svgSu(mau, hinh, khongHuy, cls) {
    var vay = '', long = '', rau = '', k;
    for (k = 0; k < 6; k++) vay += '<path d="M' + (30 + k * 12) + ' 46 q6 6 12 0" /><path d="M' + (24 + k * 12) + ' 60 q6 6 12 0" />';
    [[102, 26], [88, 23], [74, 23], [60, 25], [46, 29], [34, 35], [24, 43]].forEach(function (p) {
      long += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6"/>';
    });
    for (k = 0; k < 13; k++) long += '<circle cx="' + (26 + k * 7) + '" cy="79" r="3.5"/>';
    for (k = 0; k < 7; k++) rau += '<circle cx="' + (125 + k * 6) + '" cy="' + (66 + (k % 2) * 2.5) + '" r="4.3"/>';
    return '<svg class="' + (cls || 'ml-su-svg') + '" viewBox="0 -2 176 112" aria-hidden="true">' +
      chan(42, 0.25, true) + chan(120, 0.25, true) +
      // duoi
      '<g stroke="' + V + '" stroke-width="1.4"><circle cx="14" cy="50" r="7" fill="#fff"/><circle cx="9" cy="45" r="4.4" fill="#ffd54f"/><circle cx="10" cy="56" r="4" fill="#ffd54f"/></g>' +
      // than vai
      '<path d="M114 30 C98 22 72 22 50 28 C32 33 20 42 16 54 C14 64 18 74 26 78 L114 78 Z" fill="' + mau + '" stroke="' + V + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<g fill="none" stroke="#ffd54f" stroke-width="2.2" stroke-linecap="round">' + vay + '</g>' +
      '<g fill="#fff" stroke="' + V + '" stroke-width="1.1">' + long + '</g>' +
      (khongHuy ? '' : '<circle cx="66" cy="55" r="12.5" fill="#fff" stroke="' + V + '" stroke-width="2"/><image href="' + esc(hinh) + '" x="55" y="44" width="22" height="22"/>') +
      chan(56, 0, false) + chan(106, 0, false) +
      // dau lan
      '<g class="ml-dau">' +
        '<circle cx="134" cy="44" r="31" fill="#fff" stroke="' + V + '" stroke-width="2.2"/>' +
        '<circle cx="134" cy="44" r="27" fill="none" stroke="#ffd54f" stroke-width="3" stroke-dasharray="4 5"/>' +
        '<path d="M110 44 C110 24 124 14 140 15 C156 16 166 28 165 44 C164 58 152 66 138 66 C122 66 110 58 110 44 Z" fill="' + mau + '" stroke="' + V + '" stroke-width="2.4"/>' +
        '<path d="M121 19 q17 -9 34 0" fill="none" stroke="#ffd54f" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M134 17 L138.5 3 L143 17 Z" fill="#ffd54f" stroke="' + V + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<circle cx="138.5" cy="23" r="4.4" fill="#fff6c8" stroke="' + V + '" stroke-width="1.6"/>' +
        '<path d="M119 27 q8 -7 15 -1 M142 25 q8 -6 16 1" fill="none" stroke="' + V + '" stroke-width="7.4" stroke-linecap="round"/>' +
        '<path d="M119 27 q8 -7 15 -1 M142 25 q8 -6 16 1" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round"/>' +
        '<ellipse cx="127" cy="35" rx="6.4" ry="6" fill="#fff" stroke="' + V + '" stroke-width="1.8"/><ellipse cx="150" cy="34" rx="6" ry="5.8" fill="#fff" stroke="' + V + '" stroke-width="1.8"/>' +
        '<circle cx="129" cy="36" r="3.1" fill="' + V + '"/><circle cx="152" cy="35" r="3" fill="' + V + '"/>' +
        '<circle cx="130" cy="34.6" r="1" fill="#fff"/><circle cx="153" cy="33.6" r="1" fill="#fff"/>' +
        '<circle cx="119" cy="49" r="4" fill="#ff8a80" opacity=".85"/>' +
        '<g class="ml-ham">' +
          '<ellipse cx="144" cy="58" rx="15" ry="6.4" fill="#b71c1c" stroke="' + V + '" stroke-width="1.8"/>' +
          '<path d="M131 55.5 l2.4 3 l2.4 -3 M139 56.5 l2.4 3 l2.4 -3 M147 56.5 l2.4 3 l2.4 -3 M155 55.5 l2 2.6 l2 -2.6" fill="#fff" stroke="' + V + '" stroke-width=".8" stroke-linejoin="round"/>' +
          '<g fill="#fff" stroke="' + V + '" stroke-width="1.2">' + rau + '</g>' +
        '</g>' +
        '<path d="M127 52 C137 56 150 56 161 50" fill="none" stroke="' + V + '" stroke-width="5.6" stroke-linecap="round"/>' +
        '<path d="M127 52 C137 56 150 56 161 50" fill="none" stroke="#ffd54f" stroke-width="3.2" stroke-linecap="round"/>' +
        '<ellipse cx="160" cy="43" rx="7.2" ry="6.2" fill="#ffca28" stroke="' + V + '" stroke-width="2"/>' +
        '<circle cx="158" cy="45" r="1.3" fill="' + V + '"/><circle cx="163" cy="45" r="1.3" fill="' + V + '"/>' +
        // loc ngam o mieng (hien khi hai loc xong)
        '<g class="ml-ngam">' + svgLoc(166, 58, 0.9) + '</g>' +
      '</g>' +
      '</svg>';
  }
  // Loc: bo rau xanh 青 + phong bao li xi do (goc tren giua = x, y)
  function svgLoc(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<g stroke="' + V + '" stroke-width="1.4"><ellipse cx="-5" cy="4" rx="6" ry="7" fill="#43a047" transform="rotate(-24 -5 4)"/>' +
      '<ellipse cx="5" cy="4" rx="6" ry="7" fill="#43a047" transform="rotate(24 5 4)"/><ellipse cx="0" cy="2" rx="6" ry="8" fill="#66bb6a"/></g>' +
      '<path d="M0 -4 V9 M-3 3 l3 3 l3 -3" fill="none" stroke="#2e7d32" stroke-width="1.2"/>' +
      '<rect x="-5.5" y="9" width="11" height="15" rx="1.6" fill="#e53935" stroke="' + V + '" stroke-width="1.6"/>' +
      '<path d="M-5.5 13 l5.5 3.4 l5.5 -3.4" fill="none" stroke="#ffd54f" stroke-width="1.4"/><circle cx="0" cy="19.5" r="2" fill="#ffd54f"/></g>';
  }
  // Nha pho Tet (toa do 0..64 x 0..72, ve tu y = 16: viewBox 0 16 64 56): mai ngoi cong dau dao, tuong, cua do, cau doi hai ben, hoanh phi, 2 den long.
  // Da mua lan: cua sang vang, den sang, chu 福 tren cua (.ml-phuc). Truoc nha: chau dao (k chan) hoac chau quat (k le).
  function svgNha(k) {
    var mai = ['#b5523b', '#2e6b4f', '#355c7d', '#8e4a2f'][k % 4], tuong = ['#f6e2b8', '#f3d9a4', '#f8e9cf', '#efd2a8'][k % 4];
    var chau = k % 2
      ? '<g stroke="' + V + '" stroke-width="1.2"><rect x="51" y="62" width="9" height="8" rx="1.5" fill="#c9971c"/><circle cx="55.5" cy="56" r="6.5" fill="#2e7d32"/>' +
          '<g fill="#ff9800" stroke-width=".8"><circle cx="53" cy="54" r="1.7"/><circle cx="58" cy="55" r="1.7"/><circle cx="55" cy="58.5" r="1.7"/><circle cx="57.5" cy="51.5" r="1.5"/></g></g>'
      : '<g stroke="' + V + '" stroke-width="1.2"><rect x="51" y="62" width="9" height="8" rx="1.5" fill="#3f88c5"/>' +
          '<path d="M55.5 62 C55 56 52 52 50 49 M55.5 58 C57 54 60 52 61 50" fill="none" stroke="#6b4423" stroke-width="1.8" stroke-linecap="round"/>' +
          '<g fill="#f8a5c2" stroke-width=".7"><circle cx="50" cy="49" r="2.2"/><circle cx="61" cy="50" r="2.2"/><circle cx="53.5" cy="53" r="1.9"/><circle cx="58.5" cy="54" r="1.8"/></g></g>';
    return '<svg class="ml-nha-svg" viewBox="0 16 64 56" aria-hidden="true">' +
      '<rect x="8" y="33" width="48" height="37" fill="' + tuong + '" stroke="' + V + '" stroke-width="2.2"/>' +
      '<path d="M0 34 C6 34 8 31 10 24 L54 24 C56 31 58 34 64 34 L57 37 L7 37 Z" fill="' + mai + '" stroke="' + V + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M14 26 V35 M22 26 V35 M30 26 V35 M38 26 V35 M46 26 V35" stroke="rgba(0,0,0,.25)" stroke-width="1.4"/>' +
      '<path d="M8 24 H56" stroke="' + V + '" stroke-width="3.4" stroke-linecap="round"/><path d="M8 24 q-3 -4 -6 -3 M56 24 q3 -4 6 -3" fill="none" stroke="' + V + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="22" y="39" width="20" height="5.5" rx="1" fill="#d32f2f" stroke="' + V + '" stroke-width="1.4"/>' +
      '<path d="M26 41.7 h2 M31 41.7 h2 M36 41.7 h2" stroke="#ffd54f" stroke-width="1.6"/>' +
      '<rect class="ml-cua" x="24.5" y="47" width="15" height="23" rx="1.2" stroke="' + V + '" stroke-width="2"/>' +
      '<path d="M32 47 V70" stroke="' + V + '" stroke-width="1.3"/><circle cx="30" cy="59" r=".9" fill="' + V + '"/><circle cx="34" cy="59" r=".9" fill="' + V + '"/>' +
      '<g class="ml-phuc"><rect x="28" y="49" width="8" height="8" fill="#e53935" stroke="' + V + '" stroke-width="1" transform="rotate(45 32 53)"/>' +
        '<text x="32" y="55.6" text-anchor="middle" font-size="7" font-weight="900" fill="#ffd54f" font-family="Noto Serif SC, serif">福</text></g>' +
      '<rect x="15" y="45" width="5" height="22" rx=".8" fill="#d32f2f" stroke="' + V + '" stroke-width="1.3"/><rect x="44" y="45" width="5" height="22" rx=".8" fill="#d32f2f" stroke="' + V + '" stroke-width="1.3"/>' +
      '<path d="M17.5 48 v2 M17.5 53 v2 M17.5 58 v2 M17.5 63 v2 M46.5 48 v2 M46.5 53 v2 M46.5 58 v2 M46.5 63 v2" stroke="#ffd54f" stroke-width="1.6"/>' +
      denNha(9, 37, 0) + denNha(55, 37, 0.6) +
      chau +
      '</svg>';
  }
  function denNha(x, y, tre) {
    return '<g class="ml-den" style="animation-delay:-' + tre + 's;transform-origin:' + x + 'px ' + y + 'px">' +
      '<path d="M' + x + ' ' + y + ' v3" stroke="' + V + '" stroke-width="1"/>' +
      '<ellipse class="ml-den-than" cx="' + x + '" cy="' + (y + 8) + '" rx="4.6" ry="5.4" stroke="' + V + '" stroke-width="1.4"/>' +
      '<rect x="' + (x - 2.6) + '" y="' + (y + 2) + '" width="5.2" height="1.8" fill="#ffd54f" stroke="' + V + '" stroke-width=".8"/>' +
      '<rect x="' + (x - 2.6) + '" y="' + (y + 12.6) + '" width="5.2" height="1.8" fill="#ffd54f" stroke="' + V + '" stroke-width=".8"/>' +
      '<path d="M' + x + ' ' + (y + 14.4) + ' v4" stroke="#ffd54f" stroke-width="1.6"/></g>';
  }
  // Cay loc (viewBox 0 0 60 150): cot tre cao co co do, dau cong treo bo rau + li xi (.ml-loc), chan de da
  var SVG_CAY = '<svg class="ml-cay-svg" viewBox="0 0 60 150" aria-hidden="true">' +
    '<path d="M6 148 Q8 136 20 134 Q34 134 38 148 Z" fill="#a1887f" stroke="' + V + '" stroke-width="2"/>' +
    '<rect x="18" y="10" width="6" height="128" rx="2.5" fill="#7cb342" stroke="' + V + '" stroke-width="2"/>' +
    '<path d="M18 34 h6 M18 58 h6 M18 82 h6 M18 106 h6" stroke="' + V + '" stroke-width="1.6"/>' +
    '<path d="M24 12 L40 4 L36 12 L42 18 L24 18 Z" fill="#e53935" stroke="' + V + '" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<circle cx="21" cy="8" r="3.4" fill="#ffd54f" stroke="' + V + '" stroke-width="1.4"/>' +
    '<path d="M24 22 C34 20 42 22 46 28" fill="none" stroke="' + V + '" stroke-width="2.2" stroke-linecap="round"/>' +
    '<g class="ml-loc"><path d="M46 28 V40" stroke="#c62828" stroke-width="1.6"/>' + svgLoc(46, 40, 1.15) + '</g>' +
    '<g stroke="' + V + '" stroke-width="1"><circle cx="24" cy="46" r="2.4" fill="#ffd54f"/><circle cx="24" cy="70" r="2.4" fill="#e53935"/><circle cx="24" cy="94" r="2.4" fill="#ffd54f"/></g>' +
    '</svg>';
  // Cong trong lan o dau pho: trong do tren gia go, dui trong
  var SVG_TRONG = '<svg class="ml-trong-svg" viewBox="0 0 60 70" aria-hidden="true">' +
    '<path d="M10 68 L18 40 M50 68 L42 40 M14 58 H46" stroke="#6b4423" stroke-width="3.4" stroke-linecap="round"/>' +
    '<ellipse cx="30" cy="40" rx="22" ry="7" fill="#c62828" stroke="' + V + '" stroke-width="2.2"/>' +
    '<path d="M8 22 V40 A22 7 0 0 0 52 40 V22" fill="#d84315" stroke="' + V + '" stroke-width="2.2"/>' +
    '<path d="M14 26 V40 M22 28 V42 M30 28.5 V43 M38 28 V42 M46 26 V40" stroke="#ffd54f" stroke-width="1.6"/>' +
    '<ellipse cx="30" cy="22" rx="22" ry="7" fill="#fff3d6" stroke="' + V + '" stroke-width="2.2"/>' +
    '<circle cx="30" cy="22" r="3.4" fill="#e53935"/>' +
    '<path d="M44 12 L36 19 M48 8 L40 17" stroke="' + V + '" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="20" r="2.6" fill="#e53935" stroke="' + V + '" stroke-width="1"/>' +
    '</svg>';
  // Canh dao goc man hinh (trang tri)
  function svgCanhDao(lat) {
    var hoa = '';
    [[30, 18], [56, 30], [84, 16], [104, 38], [128, 22], [70, 46], [148, 44], [42, 40]].forEach(function (p, k) {
      var r = k % 3 === 0 ? 6.2 : 5;
      hoa += '<g transform="translate(' + p[0] + ' ' + p[1] + ')">';
      for (var c = 0; c < 5; c++) {
        var g = c * 72 * Math.PI / 180;
        hoa += '<circle cx="' + (Math.cos(g) * r * 0.62).toFixed(1) + '" cy="' + (Math.sin(g) * r * 0.62).toFixed(1) + '" r="' + (r * 0.55).toFixed(1) + '" fill="' + (k % 2 ? '#f48fb1' : '#f8bbd0') + '" stroke="' + V + '" stroke-width=".7"/>';
      }
      hoa += '<circle r="' + (r * 0.28).toFixed(1) + '" fill="#ffd54f"/></g>';
    });
    return '<svg class="ml-dao-svg" viewBox="0 0 170 60" aria-hidden="true"' + (lat ? ' style="transform:scaleX(-1)"' : '') + '>' +
      '<path d="M0 6 C30 10 60 26 104 36 C124 40 140 42 160 46 M58 26 C70 34 76 40 70 48 M96 34 C104 26 120 22 130 22 M36 16 C40 26 44 34 42 40" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>' +
      hoa + '</svg>';
  }
  var LOGO = '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#c62828"/>' +
    '<circle cx="80" cy="20" r="13" fill="#ffd54f" opacity=".9"/>' +
    '<path d="M0 84 H100 V100 H0 Z" fill="#8e2f22"/>' +
    '<g transform="translate(3 34) scale(.54)">' + svgSu('#ffb300', '', true, 'ml-logo-su').replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g></svg>';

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
  // Trong lan "tung", chum choe "xeng", go mo "cac" (WebAudio cua khung chung)
  function trong(d, to) { G.tone(to ? 120 : 150, 0.2, 'sine', to ? 0.3 : 0.24, d, 55); G.noise(0.09, to ? 0.22 : 0.16, d, 210, 0.9); }
  function xeng(d) { G.noise(0.5, 0.11, d, 7200, 0.6); G.noise(0.32, 0.07, d, 4300, 2.2); }
  function cac(d) { G.tone(1750, 0.04, 'square', 0.045, d); G.noise(0.035, 0.1, d, 3200, 3); }
  function sndMua() {
    var n = MUA_MS / 1400;
    trong(0, true); trong(0.2 * n); cac(0.34 * n); trong(0.46 * n); xeng(0.6 * n);
    trong(0.82 * n, true); trong(1.0 * n); xeng(1.16 * n);
  }
  function sndLiXi() { [1319, 1760, 2093].forEach(function (f, k) { G.tone(f, 0.12, 'triangle', 0.07, k * 0.07); }); G.noise(0.1, 0.06, 0.12, 5200, 1.6); }
  function sndLo() { trong(0); trong(0.36); cac(0.18); G.tone(620, 0.45, 'triangle', 0.07, 0.12, 210); }
  function sndPhao() {
    for (var k = 0; k < 34; k++) G.noise(0.035, 0.16 + Math.random() * 0.12, k * 0.045 + Math.random() * 0.03, 1400 + Math.random() * 2600, 1.2);
    trong(0, true); trong(0.5, true); xeng(0.75); trong(1, true); xeng(1.25);
  }

  // So nha tren pho (cho cuoi la cay loc): tu dong theo so luot moi to, hoac co chon 5 / 7 / 10 (giong lop-tuanloc.js)
  function soNha(cfg, qr) {
    var x = cfg.x && cfg.x.nha;
    if (x && x !== 'tu' && +x > 0) return +x;
    var luot = qr ? cfg.vong : Math.floor(cfg.vong / Math.max(2, cfg.soTo));
    return Math.max(3, Math.min(10, Math.round(luot * (qr ? 0.6 : 0.7))));
  }
  function liXi(i) { return Math.min(T.H, Math.floor(T.max[i] + 1e-9)); }
  function toi(i) { return T.s[i] >= T.H - 1e-9; }
  // Vi tri ngang (%) cua cho s tren pho: 0 = cong trong lan, H = cay loc (chua le hai dau cho con lan khong tran)
  function xPct(s) { return 10 + Math.max(0, Math.min(T.H, s)) / T.H * 80; }

  /* ---------------- ve ---------------- */
  function veKhung() {
    var pho = '';
    for (var i = 0; i < G.cfg.soTo; i++) {
      var t = G.to(i), nha = '';
      for (var k = 1; k < T.H; k++) nha += '<div class="ml-nha" data-k="' + k + '" style="left:' + xPct(k).toFixed(2) + '%">' + svgNha(k + i) + '<span class="ml-so">' + k + '</span></div>';
      pho += '<div class="ml-pho" data-i="' + i + '" style="--tc:' + t.mau + '">' +
        '<span class="ml-pho-ten"><img src="' + esc(t.hinh) + '" alt="" draggable="false"><b>' + esc(t.ten) + '</b></span>' +
        '<div class="ml-duong-nen" aria-hidden="true"></div>' +
        '<div class="ml-trong" aria-hidden="true">' + SVG_TRONG + '</div>' + nha +
        '<div class="ml-nha ml-cay" data-k="' + T.H + '" style="left:' + xPct(T.H).toFixed(2) + '%">' + SVG_CAY + '<span class="ml-so">🌿 ' + T.H + '</span></div>' +
        '<div class="ml-su" data-i="' + i + '" style="left:' + xPct(T.s[i]).toFixed(2) + '%"><div class="ml-su-nhun">' + svgSu(t.mau, t.hinh) + '</div></div>' +
      '</div>';
    }
    var den = '';
    for (var d = 0; d < 18; d++) den += '<i style="animation-delay:-' + (d % 5 * 0.37).toFixed(2) + 's"></i>';
    G.man.innerHTML =
      '<div class="ml-choi' + (GIAM ? ' is-giam' : '') + '">' +
        '<div class="ml-troi" aria-hidden="true"><span class="ml-mat-troi"></span><span class="ml-may a"></span><span class="ml-may b"></span>' +
          '<span class="ml-dao trai">' + svgCanhDao(false) + '</span><span class="ml-dao phai">' + svgCanhDao(true) + '</span></div>' +
        '<div class="ml-day-den" aria-hidden="true">' + den + '</div>' +
        '<div class="ml-to" id="mlTo"></div>' +
        '<div class="ml-duong" id="mlDuong" style="--n:' + G.cfg.soTo + ';--H:' + T.H + '">' + pho + '</div>' +
        '<div class="ml-ban">' +
          '<div class="ml-tin" id="mlTin" aria-live="polite"></div>' +
          '<button type="button" class="ot-nut ot-nut--vang ot-nut--to" id="mlHoi" hidden></button>' +
        '</div>' +
        '<canvas class="ml-hoa" id="mlHoa" aria-hidden="true"></canvas>' +
      '</div>';
    G.$('#mlHoi').addEventListener('click', moCau);
    veTo();
    coDo();
    hoaRoi(G.$('#mlHoa'));
  }
  // Kich thuoc nha / lan theo chieu cao lan pho va do dai pho (khong tran khi nhieu nha hoac man hep)
  function coDo() {
    var d = G.$('#mlDuong'), pho = d && d.querySelector('.ml-pho');
    if (!pho) return;
    var h = pho.clientHeight, w = pho.clientWidth;
    var nha = Math.max(24, Math.min(h * 0.6, w * 0.68 / T.H, 120));
    var su = Math.max(60, Math.min(h * 0.98, w * 0.18, 240));
    d.style.setProperty('--nha', nha.toFixed(1) + 'px');
    d.style.setProperty('--su', su.toFixed(1) + 'px');
  }
  function veTo() {
    var box = G.$('#mlTo');
    if (!box) return;
    var h = '';
    for (var i = 0; i < G.cfg.soTo; i++) {
      var t = G.to(i), q = liXi(i);
      h += '<span class="ml-chip' + (i === T.luot && T.pha !== 'het' && !G.qr ? ' is-luot' : '') + (toi(i) ? ' is-toi' : '') + '" style="--tc:' + t.mau + '">' +
        '<img src="' + esc(t.hinh) + '" alt="" draggable="false"><b>' + esc(t.ten) + '</b>' +
        '<em>🧧 ' + q + '/' + T.H + '</em><span class="ml-chip-thanh"><i style="width:' + (T.s[i] / T.H * 100).toFixed(1) + '%"></i></span></span>';
    }
    box.innerHTML = h;
  }
  function tenTo(i) { var t = G.to(i); return '<b class="ml-ten" style="--tc:' + t.mau + '">' + esc(t.ten) + '</b>'; }
  function tin(h) { var el = G.$('#mlTin'); if (el) el.innerHTML = h; }
  function suEl(i) { return G.$('.ml-su[data-i="' + i + '"]'); }
  function datSu(i) { var el = suEl(i); if (el) el.style.left = xPct(T.s[i]).toFixed(2) + '%'; }
  function lop(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    if (ms) setTimeout(function () { el.classList.remove(cls); }, ms);
  }

  /* ---------------- hoa dao / hoa mai roi (canvas) ---------------- */
  function hoaRoi(cv) {
    if (!cv || !cv.getContext) return;
    var c = cv.getContext('2d'), ds = [], w = 0, h = 0, last = 0;
    function co() {
      var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(w * h / (GIAM ? 60000 : 30000));
      while (ds.length < n) ds.push(canh(true));
      ds.length = Math.min(ds.length, n);
    }
    function canh(dau) {
      return { x: Math.random() * w, y: dau ? Math.random() * h : -10, r: 3 + Math.random() * 3.2, v: (GIAM ? 10 : 22) + Math.random() * (GIAM ? 12 : 26),
        p: Math.random() * 6.28, g: Math.random() * 6.28, q: (Math.random() - 0.5) * 2.4, mau: Math.random() < 0.62 ? '#f8a5c2' : '#ffd54f', a: 0.7 + Math.random() * 0.3 };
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
        b.y += b.v * dt; b.p += dt * 1.1; b.x += Math.sin(b.p) * 16 * dt; b.g += b.q * dt;
        if (b.y > h + 8) { ds[k] = canh(false); continue; }
        c.globalAlpha = b.a;
        c.fillStyle = b.mau;
        c.save(); c.translate(b.x, b.y); c.rotate(b.g);
        c.beginPath(); c.ellipse(0, 0, b.r, b.r * 0.55, 0, 0, 6.283); c.fill();
        c.restore();
      }
      c.globalAlpha = 1;
    })(performance.now());
  }

  /* ---------------- mua sang nha / nhan li xi / lo nhip ---------------- */
  // Lan to i mua them 1 chang; nha nao chua mua tren doan do thi sang den, hien 福, li xi cho lan. xong() khi het hieu ung.
  function mua(i, xong) {
    var s0 = T.s[i], s1 = Math.min(T.H, s0 + 1), el = suEl(i);
    T.s[i] = s1;
    T.dung[i]++;
    var moi = [];
    for (var k = Math.floor(T.max[i] + 1e-9) + 1; k <= Math.floor(s1 + 1e-9); k++) moi.push(k);
    T.max[i] = Math.max(T.max[i], s1);
    if (el) { el.style.transitionDuration = MUA_MS + 'ms'; el.classList.add('is-mua'); }
    datSu(i);
    sndMua();
    moi.forEach(function (k) {
      if (k >= T.H) return; // cay loc: hai loc o veDich
      var tre = Math.max(0, MUA_MS * (k - s0) / (s1 - s0) - 120);
      G.sau(tre, function () { nhanLiXi(i, k); });
    });
    var cuoi = moi.length ? moi[moi.length - 1] : 0;
    tin(moi.length
      ? '🥁 ' + tenTo(i) + (cuoi >= T.H ? ' múa tới <b>cây lộc</b> — chuẩn bị hái lộc 采青 <i>cǎiqīng</i>!' : ' múa tới nhà số ' + cuoi + ', được gia chủ lì xì 🧧')
      : '🥁 ' + tenTo(i) + ' múa lại đoạn vừa trượt — nhà này đã lì xì rồi!');
    G.sau(MUA_MS + 120, function () {
      if (el) { el.classList.remove('is-mua'); lop(el, 'is-chao', 900); }
      veTo();
    });
    G.sau(MUA_MS + (moi.length && cuoi < T.H ? LX_MS * 0.5 + 520 : 420), xong);
  }
  function nhanLiXi(i, k) {
    var pho = G.$('.ml-pho[data-i="' + i + '"]'), su = suEl(i), nha = pho && pho.querySelector('.ml-nha[data-k="' + k + '"]');
    if (!pho || !su || !nha) return;
    nha.classList.add('is-co');
    nha.style.setProperty('--tc', G.to(i).mau);
    lop(nha, 'is-nhan', 900);
    var r0 = pho.getBoundingClientRect(), rs = su.getBoundingClientRect(), rn = nha.getBoundingClientRect();
    var bao = document.createElement('span');
    bao.className = 'ml-lixi-bay';
    pho.appendChild(bao);
    var sz = Math.max(14, rn.width * 0.26);
    bao.style.width = sz + 'px'; bao.style.height = (sz * 1.35) + 'px';
    var x0 = rn.left - r0.left + rn.width * 0.5 - sz / 2, y0 = rn.top - r0.top + rn.height * 0.62;
    var x1 = rs.left - r0.left + rs.width * 0.86 - sz / 2, y1 = rs.top - r0.top + rs.height * 0.44;
    // ket qua (nha sang den, chip li xi) khong phu thuoc hieu ung: tab nen / may cham van cap nhat dung gio
    var da = false;
    var di = function () {
      if (da) return;
      da = true;
      if (bao.parentNode) bao.remove();
      sndLiXi();
      veTo();
    };
    if (bao.animate) {
      var a = bao.animate([
        { transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(.5) rotate(0)', opacity: 0 },
        { transform: 'translate(' + (x0 + (x1 - x0) * 0.4) + 'px,' + (Math.min(y0, y1) - sz * 1.4) + 'px) scale(1.15) rotate(-14deg)', opacity: 1, offset: 0.4 },
        { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(.9) rotate(8deg)', opacity: 1, offset: 0.85 },
        { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(.3)', opacity: 0 }
      ], { duration: LX_MS, easing: 'cubic-bezier(.35,0,.6,1)', fill: 'forwards' });
      a.onfinish = di;
    }
    setTimeout(di, LX_MS + 60);
  }
  function loNhip(i) {
    var el = suEl(i), s0 = T.s[i];
    T.s[i] = Math.max(0, s0 - 0.5);
    if (el) { el.style.transitionDuration = LO_MS + 'ms'; lop(el, 'is-lo', LO_MS + 100); }
    datSu(i);
    sndLo();
    veTo();
    return s0 > 0;
  }

  /* ---------------- choi tren bang: cac to lan luot ---------------- */
  function batLuot() {
    if (G.pha !== 'choi' || T.pha === 'het') return;
    if (T.daHoi >= G.cfg.vong) { ketThucHet('Hết ' + G.cfg.vong + ' câu — tổ nhận được nhiều lì xì nhất thắng!'); return; }
    T.pha = 'cho';
    G.veVong('Câu ' + (T.daHoi + 1) + '/' + G.cfg.vong);
    veTo();
    var t = G.to(T.luot), b = G.$('#mlHoi');
    G.$all('.ml-pho').forEach(function (l) { l.classList.toggle('is-luot', +l.getAttribute('data-i') === T.luot); });
    tin('Lượt của ' + tenTo(T.luot) + ' — trả lời đúng để lân múa sang nhà tiếp theo 🧧');
    b.hidden = false;
    b.innerHTML = '❓ Câu hỏi cho ' + esc(t.ten) + ' <kbd>Enter</kbd>';
    b.focus();
  }
  function moCau() {
    if (!T || T.pha !== 'cho' || G.qr) return;
    T.pha = 'hoi';
    T.daHoi++;
    G.$('#mlHoi').hidden = true;
    var i = T.luot, cuoi = T.s[i] + 1 >= T.H - 1e-9;
    G.hoi({
      to: i,
      phu: cuoi ? '🌿 Đúng → tới cây lộc, hái lộc!' : '🧧 Đúng → múa sang nhà tiếp theo',
      nutDung: cuoi ? '🦁 Nhảy lên hái lộc ▶' : '🥁 Múa lân sang nhà ▶',
      nutSai: '💫 Lỡ nhịp trống… lượt sau ▶',
      xong: function (dung) {
        T.pha = 'chay';
        if (dung) {
          mua(i, function () { if (toi(i)) haiLoc(i); else hetLuot(); });
          return;
        }
        var co = loNhip(i);
        tin('💫 ' + tenTo(i) + ' ' + (co ? 'lỡ nhịp trống, trượt lùi nửa chặng!' : 'lỡ nhịp ngay ở cổng — chưa đi được!'));
        G.sau(LO_MS + 400, hetLuot);
      }
    });
  }
  function hetLuot() {
    if (G.pha !== 'choi' || !T || T.pha === 'het') return;
    T.luot = (T.luot + 1) % G.cfg.soTo;
    batLuot();
  }

  /* ---------------- ve dich: lan nhay len hai loc, phao no chuc mung ---------------- */
  function haiLoc(i) {
    T.pha = 'het';
    G.$all('.ml-pho').forEach(function (l) { l.classList.remove('is-luot'); });
    var b = G.$('#mlHoi'); if (b) b.hidden = true;
    var su = suEl(i), cay = G.$('.ml-pho[data-i="' + i + '"] .ml-cay');
    tin('🦁 ' + tenTo(i) + ' nhảy lên hái lộc 采青!');
    if (su) lop(su, 'is-hai');
    trong(0, true); trong(0.18, true); xeng(0.36);
    G.sau(HAI_MS * 0.45, function () {
      if (cay) cay.classList.add('is-hai');
      if (su) su.classList.add('is-ngam');
      sndLiXi();
    });
    G.sau(HAI_MS + 250, function () { veDich(i); });
  }
  function veDich(i) {
    T.pha = 'het';
    var t = G.to(i), loi = t.ten + ' múa qua ' + (T.H - 1) + ' nhà, tới cây lộc đầu tiên và hái được lộc!';
    veTo();
    tin('🎉 ' + tenTo(i) + ' hái được lộc!');
    var choi = G.$('.ml-choi');
    if (!choi) { ketThucHet(loi); return; }
    var m = document.createElement('div');
    m.className = 'ml-mung';
    m.innerHTML = '<canvas class="ml-phao" aria-hidden="true"></canvas>' +
      '<span class="ml-day-phao trai" aria-hidden="true"></span><span class="ml-day-phao phai" aria-hidden="true"></span>' +
      '<div class="ml-su-bay is-ngam" aria-hidden="true"><div class="ml-su-nhun">' + svgSu(t.mau, t.hinh, false, 'ml-bay-svg') + '</div></div>' +
      '<div class="ml-mung-the" style="--tc:' + t.mau + '">' +
        '<p class="ml-chuc">🦁 Hái lộc rồi!<br><span lang="zh">恭喜发财！</span></p>' +
        '<p class="ml-py">Gōngxǐ fācái! — Chúc mừng năm mới, phát tài phát lộc!</p>' +
        '<p class="ml-mung-to"><img src="' + esc(t.hinh) + '" alt="" draggable="false"><b>' + esc(t.ten) + '</b> múa qua <b>' + (T.H - 1) + '</b> nhà, hái được lộc 🧧🌿</p>' +
        '<button type="button" class="ot-nut ot-nut--vang ot-nut--to" id="mlBang">🏆 Xem bảng vàng <kbd>Enter</kbd></button>' +
      '</div>';
    choi.appendChild(m);
    G.$('#mlBang').addEventListener('click', function () { ketThucHet(loi); });
    G.$('#mlBang').focus();
    T.pha = 'mung';
    T.loi = loi;
    G.snd.ken();
    G.sau(400, sndPhao);
    G.sau(1500, function () { docTrung('恭喜发财'); });
    phaoHoa(m.querySelector('.ml-phao'));
    // QR: khong co ai bam thi tu sang bang vang
    if (G.qr) G.sau(GIAM ? 15000 : 12000, function () { if (T && T.pha === 'mung') ketThucHet(loi); });
  }
  function phaoHoa(cv) {
    if (!cv || !cv.getContext) return;
    var c = cv.getContext('2d'), w = 0, h = 0, hat = [], hen = 0, last = 0;
    var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    function no() {
      var x = w * (0.12 + Math.random() * 0.76), y = h * (0.1 + Math.random() * 0.35), mau = MAU_PHAO[Math.floor(Math.random() * MAU_PHAO.length)], n = GIAM ? 26 : 46;
      for (var k = 0; k < n; k++) {
        var g = k / n * 6.283, v = (GIAM ? 60 : 110) + Math.random() * (GIAM ? 50 : 110);
        hat.push({ x: x, y: y, vx: Math.cos(g) * v, vy: Math.sin(g) * v, t: 0, life: 1.3 + Math.random() * 0.7, mau: Math.random() < 0.3 ? '#fff6c8' : mau });
      }
      G.tone(200 + Math.random() * 120, 0.3, 'sine', 0.05, 0, 70);
    }
    (function vong(now) {
      if (!cv.isConnected) return;
      requestAnimationFrame(vong);
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      hen -= dt;
      if (hen <= 0) { no(); hen = GIAM ? 1.6 : 0.75; }
      c.clearRect(0, 0, w, h);
      hat = hat.filter(function (p) { return p.t < p.life; });
      hat.forEach(function (p) {
        p.t += dt; p.vy += 60 * dt; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx * dt; p.y += p.vy * dt;
        c.globalAlpha = Math.max(0, 1 - p.t / p.life);
        c.fillStyle = p.mau;
        c.beginPath(); c.arc(p.x, p.y, 2.6, 0, 6.283); c.fill();
      });
      c.globalAlpha = 1;
    })(performance.now());
  }
  function ketThucHet(loi) {
    if (!T || T.xong) return;
    T.xong = true;
    T.pha = 'het';
    var hang = [];
    for (var i = 0; i < G.cfg.soTo; i++) {
      var t = G.to(i), q = liXi(i);
      hang.push({ i: i, diem: q, nho: Math.round(T.s[i] * 2) * 1000 + T.dung[i],
        phu: '<div class="ml-buc' + (toi(i) ? ' is-ngam' : '') + '">' + svgSu(t.mau, t.hinh, false, 'ml-buc-svg') + '<span>' + (toi(i) ? '🌿 Hái được lộc' : '🦁 Chặng ' + String(Math.round(T.s[i] * 10) / 10).replace('.', ',') + '/' + T.H) + '</span></div>',
        ghi: T.dung[i] + ' câu đúng' });
    }
    G.ketThuc({ hang: hang, don: 'lì xì', tieuDe: 'Múa lân hái lộc 🧧', loi: '🦁 恭喜发财 Gōngxǐ fācái! — ' + esc(loi) });
  }

  function taoVan(g, qr) {
    G = g;
    var H = soNha(G.cfg, qr), s = [], mx = [], d = [];
    for (var i = 0; i < G.cfg.soTo; i++) { s.push(0); mx.push(0); d.push(0); }
    T = { H: H, s: s, max: mx, dung: d, luot: 0, daHoi: 0, pha: 'cho', xong: false };
    veKhung();
    G.sau(80, coDo);
  }

  window.LopOnTo.dangKy({
    id: 'mualan',
    ten: 'Múa lân hái lộc 舞狮采青',
    logo: LOGO,
    nhac: 'tet',
    toMax: 4,
    soCau: true,
    luat: '<span lang="zh">舞狮采青</span> <i>wǔshī cǎiqīng</i> — Phố đón Tết treo đèn lồng, dán câu đối; mỗi tổ có một <b>con lân</b> múa từ cổng trống tới <b>cây lộc</b>. Trả lời <b>đúng</b> thì lân múa sang nhà tiếp theo, ' +
      'được gia chủ <b>lì xì</b> 🧧; trả lời <b>sai</b> thì lân <b>lỡ nhịp trống, trượt lùi nửa chặng</b> 💫. Tổ tới cây lộc đầu tiên nhảy lên <b>hái lộc</b> và thắng — ' +
      'pháo nổ chúc mừng 恭喜发财 <i>gōngxǐ fācái</i>! Hết số câu thì tổ nhận nhiều lì xì nhất thắng.',
    vong: { ten: 'Số câu', md: 20, ds: [20] },
    them: [{ k: 'nha', ten: 'Số chặng', md: 'tu', ds: [['tu', '✨ Tự động <small>theo số câu</small>'], ['5', '🏠 5 chặng'], ['7', '🏘️ 7 chặng'], ['10', '🏮 10 chặng']] }],
    ghiSoCau: function (cfg, qr) {
      var H = soNha(cfg, qr);
      return qr ? 'Cả lớp cùng trả lời mỗi câu · phố Tết ' + H + ' chặng'
        : '≈ ' + Math.floor(cfg.vong / Math.max(2, cfg.soTo)) + ' lượt mỗi tổ · phố Tết ' + H + ' chặng';
    },
    qrKhongChon: true,
    qrDong: 'múa sang nhà mới', // ngan: dung trong dong ket qua va nut "🎯 Các tổ … ▶" cua lop-onto-qr.js
    qrLuat: '<b>múa sang nhà tiếp theo, được lì xì</b> 🧧; tổ chưa đủ thì lân <b>lỡ nhịp trống, trượt lùi nửa chặng</b> 💫. Tổ tới cây lộc đầu tiên hái lộc và thắng!',
    batDau: function (g) {
      taoVan(g, false);
      batLuot();
    },
    // Thi qua ma QR (lop-onto-qr.js): to du ti le dung mua 1 chang, to khong du lo nhip truot lui (ketVong)
    qr: {
      batDau: function (g) {
        taoVan(g, true);
        T.luot = -1;
        tin('📱 Cả lớp trả lời trên điện thoại — tổ có từ ' + G.cfg.nguong + '% bạn đúng được múa sang nhà tiếp theo 🧧');
      },
      hanh: function (i) {
        T.pha = 'chay';
        mua(i, function () {
          if (toi(i)) { haiLoc(i); return; }
          T.pha = 'cho';
          var el = G.$('#mlTin');
          G.qr.het(el ? el.textContent : '');
        });
      },
      ketVong: function (sai, so, cuoi, xong) {
        sai.forEach(function (i) {
          var lui = loNhip(i);
          G.qr.tin(i, '💫 ' + G.to(i).ten + (lui ? ' lỡ nhịp trống, trượt lùi nửa chặng' : ' lỡ nhịp ngay ở cổng'));
        });
        if (sai.length) tin('💫 ' + sai.map(function (i) { return tenTo(i); }).join(', ') + ' lỡ nhịp trống!');
        G.sau(sai.length ? LO_MS + 300 : 100, xong);
      },
      xong: function () { return !T || T.pha === 'het' || T.pha === 'mung' || T.xong; },
      ketThuc: function () { if (T && !T.xong && T.pha !== 'mung') ketThucHet('Hết ' + G.cfg.vong + ' câu — tổ nhận được nhiều lì xì nhất thắng!'); }
    },
    doiCo: function () { if (T && G.$('#mlDuong')) coDo(); },
    phim: function (e, g, k) {
      if (!T) return false;
      if ((k === 'enter' || k === ' ') && T.pha === 'cho') { moCau(); return true; }
      if (k === 'enter' && T.pha === 'mung') { ketThucHet(T.loi || ''); return true; }
      return false;
    },
    dong: function () { T = null; if (window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch (e) { /* bo qua */ } }
  });
})();
