/* Đầu trang chủ của học sinh đã học (2026-12-19, cô giáo: "thiết kế sao cho hấp dẫn, người học muốn quay lại học").
   1) Cảnh phố nhỏ đổi theo giờ (sáng / chiều / tối) + dây 7 đèn lồng = 7 ngày trong tuần: học ngày nào đèn ngày đó sáng.
      Câu dưới lời chào luôn nói đúng tình trạng của em: còn mấy ngày tới mốc, hôm nay xong rồi thì mai có gì, nghỉ lâu thì mời ôn 3 phút.
      Nút lớn trong cảnh (d.viec, 2026-12-20): việc học quan trọng nhất lúc này luôn thấy ngay khi mở web — thay thẻ đỏ "Tiếp tục học".
   2) "Đang chờ em" (chưa học: nằm dưới các thẻ học; học rồi: lên ngay dưới cảnh phố): rương quà, giải đấu tuần, truyện kỳ mới / câu hôm nay — số liệu thật từ máy chủ, chỉ khi đã đăng nhập.
   Khách chưa học gì: giữ lời chào cũ + thẻ giới thiệu. app.js gọi DauTrang.ve(d) mỗi khi vẽ lại chuỗi ngày / lời chào. */
(function () {
  'use strict';
  var KHOA_SANG = 'hyv_den_sang';           // ngày đã xem đèn hôm nay sáng lên (chỉ diễn 1 lần / ngày)
  var THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  var khoaCu = '', khoCho = null, luc = 0, dangTai = false, uidCho = '', viecNay = null, daHocNay = false;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------------- cảnh ---------------- */
  var N = 'stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"';
  function nha(x, y, r, tuong, mai) { // nhà mái ngói cong, cửa sổ sáng đèn khi trời tối
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + r + ')">' +
      '<rect x="10" y="30" width="76" height="60" fill="' + tuong + '" ' + N + '/>' +
      '<path d="M-6 34 Q10 28 18 8 H78 Q86 28 102 34 Q96 40 88 38 H8 Q0 40 -6 34Z" fill="' + mai + '" ' + N + '/>' +
      '<path d="M34 12 L28 34 M48 12 V34 M62 12 L68 34" stroke="#2b1d3a" stroke-width="2" fill="none" opacity=".45"/>' +
      '<rect class="dt-cua" x="20" y="50" width="18" height="18" rx="2" ' + N + '/><path d="M29 50v18M20 59h18" stroke="#2b1d3a" stroke-width="2"/>' +
      '<path d="M52 90V58q10-9 20 0v32z" fill="#8a3b2a" ' + N + '/></g>';
  }
  function may(x, y, r) { return '<path class="dt-may" transform="translate(' + x + ' ' + y + ') scale(' + r + ')" d="M8 30q-10-2-6-11 4-8 13-5 4-13 18-11 12 2 13 12 13-3 15 7 1 8-8 8z"/>'; }
  var CANH = '<svg class="dt-canh" viewBox="0 0 800 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">' +
    '<g class="dt-sao"><circle cx="300" cy="104" r="2"/><circle cx="392" cy="96" r="1.6"/><circle cx="352" cy="128" r="1.6"/><circle cx="420" cy="136" r="1.5"/></g>' +
    may(655, 58, .8) + may(330, 92, .8) +
    '<path class="dt-nui-xa" d="M0 190 Q90 130 190 172 T390 160 T590 170 T800 140 V260 H0Z"/>' +
    '<path class="dt-nui-gan" d="M0 214 Q130 178 280 206 T560 200 T800 196 V260 H0Z"/>' +
    '<g class="dt-nha-trai">' + nha(392, 168, .58, '#f4d9b8', '#8a5a9a') + nha(308, 162, .66, '#fff3dc', '#3f7f78') + '</g>' + nha(622, 176, .58, '#fbe6c8', '#c8553a') +
    '<path class="dt-duong" d="M0 226 Q200 216 400 224 T800 220 V260 H0Z" stroke="#2b1d3a" stroke-width="3"/></svg>';

  /* ---------------- mùa Tết (2026-12-26, cô: "thay giao diện giống Tết") ----------------
     Cùng mùa với thẻ "Mùa Tết trên Hi Hán" (tet-trang-chu.js): 26/12 năm trước → hết Rằm tháng Giêng.
     Thêm một lớp vẽ tay chồng lên cảnh phố (cùng viewBox nên khớp vị trí nhà): cây mai, cây đào, đèn lồng + câu đối
     trên nhà, pháo hồng trên đường, pháo hoa khi trời tối. Màu trời / đồi đổi sang tông Tết trong CSS (.dt-tet). */
  var MUA_TET = [['2026-12-26', '2027-02-20'], ['2027-12-26', '2028-02-09'], ['2028-12-26', '2029-02-27'], ['2029-12-26', '2030-02-17']];
  function laMuaTet() {
    var h = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); // giờ Việt Nam
    return MUA_TET.some(function (m) { return h >= m[0] && h <= m[1]; });
  }
  function hoa(x, y, r, mau) { // bông 5 cánh
    var p = '';
    for (var i = 0; i < 5; i++) {
      var g = i * 72 * Math.PI / 180;
      p += '<circle cx="' + (x + Math.sin(g) * r * .55).toFixed(1) + '" cy="' + (y - Math.cos(g) * r * .55).toFixed(1) + '" r="' + (r * .5).toFixed(1) + '" fill="' + mau + '"/>';
    }
    return p + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .28).toFixed(1) + '" fill="#c8372d"/>';
  }
  function cay(x, y, mau, ds) { // cành khẳng khiu + chùm hoa
    var c = '<g class="dt-cay-dua" style="transform-origin:' + x + 'px ' + y + 'px"><path d="M' + x + ' ' + y + 'q-2-22 4-40 M' + (x + 2) + ' ' + (y - 24) + 'q-14-8-20-22 M' + (x + 3) + ' ' + (y - 34) + 'q14-10 24-14 M' + (x + 4) + ' ' + (y - 40) + 'q-2-12 6-22" fill="none" stroke="#5b3a2a" stroke-width="3.2" stroke-linecap="round"/>';
    var chau = '<path d="M' + (x - 10) + ' ' + y + 'h22l-3 10h-16z" fill="#c8553a" stroke="#2b1d3a" stroke-width="2.5" stroke-linejoin="round"/>';
    return c + ds.map(function (d) { return hoa(x + d[0], y + d[1], d[2] || 6, mau); }).join('') + '</g>' + chau;
  }
  function trangNha(x, y, r) { // đèn lồng hai góc mái + câu đối đỏ hai bên cửa + chữ 福 trên cửa
    function denNho(dx) { return '<g class="dt-den-nho" style="transform-origin:' + dx + 'px 36px"><path d="M' + dx + ' 36v6" stroke="#2b1d3a" stroke-width="1.6"/><ellipse cx="' + dx + '" cy="48" rx="5.5" ry="6.5" fill="#e2452f" stroke="#2b1d3a" stroke-width="1.8"/><path d="M' + dx + ' 54.5v5" stroke="#ffc83d" stroke-width="1.8"/></g>'; }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + r + ')">' + denNho(4) + denNho(92) +
      '<rect x="45" y="58" width="5" height="30" fill="#d93a2b" stroke="#2b1d3a" stroke-width="1.4"/><rect x="74" y="58" width="5" height="30" fill="#d93a2b" stroke="#2b1d3a" stroke-width="1.4"/>' +
      '<rect x="57" y="63" width="10" height="10" transform="rotate(45 62 68)" fill="#d93a2b" stroke="#2b1d3a" stroke-width="1.4"/>' +
      '<text x="62" y="71.5" text-anchor="middle" font-size="8" font-weight="700" fill="#ffd56b" font-family="Noto Serif SC, serif">福</text></g>';
  }
  function phaoHoa(x, y, r, mau, tre) {
    var t = '';
    for (var i = 0; i < 10; i++) {
      var g = i * 36 * Math.PI / 180;
      t += '<path d="M' + (x + Math.cos(g) * r * .35).toFixed(1) + ' ' + (y + Math.sin(g) * r * .35).toFixed(1) + 'L' + (x + Math.cos(g) * r).toFixed(1) + ' ' + (y + Math.sin(g) * r).toFixed(1) + '"/>';
    }
    return '<g class="dt-phao" style="--tre:' + tre + 's;transform-origin:' + x + 'px ' + y + 'px" stroke="' + mau + '" stroke-width="2.6" stroke-linecap="round">' + t + '</g>';
  }
  var MAI = [[6, -46], [-14, -30, 5], [-18, -50, 5.5], [22, -38], [28, -50, 5], [10, -62, 5.5], [-4, -40, 4.5], [16, -26, 4.5]];
  var TET = '<svg class="dt-canh dt-tet-ve" viewBox="0 0 800 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">' +
    '<g class="dt-phao-khu">' + phaoHoa(560, 62, 26, '#ffd56b', 0) + phaoHoa(700, 44, 20, '#ff8a7a', 1.3) + phaoHoa(470, 34, 16, '#fff0b8', 2.4) + '</g>' +
    '<g class="dt-nha-trai">' + trangNha(392, 168, .58) + trangNha(308, 162, .66) + '</g>' + trangNha(622, 176, .58) +
    '<g class="dt-cay-to" transform="translate(548 230) scale(1.45) translate(-548 -230)">' + cay(548, 222, '#ffc21c', MAI) + '</g>' + '<g class="dt-cay-to" transform="translate(748 228) scale(1.45) translate(-748 -228)">' + cay(748, 220, '#f7a1b8', MAI.map(function (d) { return [d[0], d[1], (d[2] || 6) * 1.05]; })) + '</g>' +
    '<g class="dt-xac-phao" fill="#d93a2b"><rect x="430" y="236" width="6" height="3" rx="1" transform="rotate(20 433 237)"/><rect x="470" y="240" width="6" height="3" rx="1" transform="rotate(-30 473 241)"/><rect x="590" y="238" width="6" height="3" rx="1"/><rect x="660" y="242" width="6" height="3" rx="1" transform="rotate(40 663 243)"/><rect x="710" y="236" width="6" height="3" rx="1" transform="rotate(-15 713 237)"/></g>' +
    '</svg>';

  function canhRoi() {
    var h = '<div class="dt-roi" aria-hidden="true">';
    for (var i = 0; i < 14; i++) {
      h += '<i class="' + (i % 2 ? 'is-dao' : 'is-mai') + '" style="--x:' + ((i * 37 + 11) % 100) + '%;--tre:-' + ((i * 1.7) % 9).toFixed(1) + 's;--lau:' + (8 + (i * 3) % 6) + 's;--lech:' + ((i % 3) - 1) * 40 + 'px"></i>';
    }
    return h + '</div>';
  }

  var TROI = '<svg class="dt-troi" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="23" stroke="#2b1d3a" stroke-width="3"/><g class="dt-ho"><circle cx="22" cy="24" r="4"/><circle cx="37" cy="36" r="5.5"/><circle cx="36" cy="18" r="2.5"/></g></svg>';

  function den() {
    return '<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 0v9" stroke="#2b1d3a" stroke-width="2.5"/>' +
      '<rect x="13" y="8" width="14" height="5" rx="2" fill="#e9a23b" stroke="#2b1d3a" stroke-width="2.5"/>' +
      '<ellipse class="dt-than" cx="20" cy="25" rx="16" ry="13" stroke="#2b1d3a" stroke-width="2.8"/>' +
      '<path class="dt-gan" d="M20 12.5v25M12 14.5q-5 10.5 0 21M28 14.5q5 10.5 0 21" fill="none" stroke-width="1.8"/>' +
      '<rect x="13" y="36.5" width="14" height="4.5" rx="2" fill="#e9a23b" stroke="#2b1d3a" stroke-width="2.5"/>' +
      '<path d="M20 41v9M16.5 41v6M23.5 41v6" stroke="#e9a23b" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }

  /* ---------------- câu dẫn ---------------- */
  function cauDan(d) {
    var n = d.streak;
    if (d.vang >= 3) return { t: 'Vui quá, em quay lại rồi! ' + (d.coOn ? 'Ôn 3 phút là nhớ lại bài cũ ngay.' : 'Mình học tiếp từng chút một nhé.') };
    if (d.hocHomNay) {
      if (d.maiOn) return { t: 'Đèn hôm nay sáng rồi. Ngày mai có <b>' + d.maiOn + ' từ</b> chờ em ôn lại.' };
      return { t: 'Đèn hôm nay sáng rồi. Hẹn em ngày mai nhé!' };
    }
    if (!n) return { t: d.coNgay ? 'Học một chút hôm nay để thắp lại dây đèn nhé.' : d.sanSang ? 'Học một chút để thắp chiếc đèn đầu tiên của em.' : 'Hôm nay mình cùng học nhé.' };
    var dau = d.gio >= 18 ? 'Tối nay học' : 'Hôm nay học';
    if (d.moc && d.moc - n === 1) return { t: dau + ' là em tròn <b>' + d.moc + ' ngày</b> liền!' };
    return { t: dau + ' để thắp đèn <b>ngày thứ ' + (n + 1) + '</b>' + (d.moc ? ', còn ' + (d.moc - n) + ' ngày tới mốc ' + d.moc + '.' : '.') };
  }

  function htmlViec(ds) {
    var v = ds && ds[0], p = ds && ds[1];
    if (!v) return '';
    var the = v.href ? 'a' : 'button', dem = function (x) { return x.dem === 'go' || x.dem === 'levels' ? ' data-resume="' + x.dem + '"' : x.dem === 'giao' ? ' data-viec-giao' : ''; };
    return '<div data-dt class="dt-viec-khu">' +
      '<' + the + ' class="dt-viec" data-viec="0"' + dem(v) + (v.href ? ' href="' + esc(v.href) + '"' : ' type="button"') + '>' +
        '<span class="dt-viec-chu"><small>' + esc(v.nhan) + '</small><b>' + esc(v.ten) + (v.zh ? ' <span class="hanzi" lang="zh-CN">' + esc(v.zh) + '</span>' : '') + '</b><small>' + esc(v.phu) + '</small>' +
          (v.pct ? '<span class="dt-viec-thanh" role="img" aria-label="Đã xong ' + v.pct + '% bài này"><i style="width:' + v.pct + '%"></i></span>' : '') + '</span>' +
        '<svg class="dt-viec-mui" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></' + the + '>' +
      (p ? (p.href ? '<a class="dt-viec-phu" href="' + esc(p.href) + '">' : '<button type="button" class="dt-viec-phu" data-viec="1"' + dem(p) + '>') + esc(p.chu) + (p.href ? '</a>' : '</button>') : '') + '</div>';
  }

  function ve(d) {
    var head = document.querySelector('#home .home-head');
    if (!head) return false;
    if (!d.hien) {
      head.classList.remove('dt'); khoaCu = '';
      Array.prototype.forEach.call(head.querySelectorAll('[data-dt]'), function (e) { e.remove(); });
      document.getElementById('home').classList.remove('co-dt');
      veCho(null);
      return false;
    }
    document.getElementById('home').classList.add('co-dt');
    document.getElementById('home').classList.toggle('da-hoc', !!d.hocHomNay);
    viecNay = d.viec;
    var buoi = d.gio >= 5 && d.gio < 11 ? 'sang' : d.gio >= 11 && d.gio < 18 ? 'chieu' : 'toi';
    var khoa = JSON.stringify([buoi, d.tuan, d.streak, d.hocHomNay, d.vang, d.coOn, d.maiOn, d.moc, d.coNgay, d.tongNgay, d.sanSang, d.gio >= 18, (d.viec || []).map(function (x) { return [x.nhan, x.ten, x.phu, x.pct, x.chu, x.href]; })]);
    if (khoa !== khoaCu || !head.querySelector('[data-dt]')) {
      khoaCu = khoa;
      Array.prototype.forEach.call(head.querySelectorAll('[data-dt]'), function (e) { e.remove(); });
      var tet = laMuaTet();
      head.className = 'home-head dt dt-' + buoi + (tet ? ' dt-tet' : '');
      var c = cauDan(d), moiSang = false;
      if (d.hocHomNay) try { moiSang = localStorage.getItem(KHOA_SANG) !== d.homNay; localStorage.setItem(KHOA_SANG, d.homNay); } catch (e) { /* bỏ qua */ }
      var soSang = d.tuan.filter(function (x) { return x.tt === 'xong'; }).length;
      var gau = d.hocHomNay ? 'nhay' : d.gio >= 22 || d.gio < 5 ? 'ngu' : 'ngoi';
      head.insertAdjacentHTML('afterbegin', '<div data-dt class="dt-nen">' + CANH + (tet ? TET : '') + TROI + (tet ? canhRoi() : '') + '</div>');
      head.insertAdjacentHTML('beforeend',
        '<p data-dt class="dt-cau">' + c.t + '</p>' +
        htmlViec(d.viec) +
        '<div data-dt class="dt-day" role="img" aria-label="Tuần này em đã học ' + soSang + ' ngày">' +
          '<svg class="dt-soi" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2Q50 26 100 2" vector-effect="non-scaling-stroke"/></svg>' +
          d.tuan.map(function (x, i) {
            return '<span class="dt-den is-' + x.tt + (x.nay ? ' is-nay' : '') + (x.nay && moiSang ? ' is-moi' : '') + '">' + den() + '<i>' + THU[i] + '</i></span>';
          }).join('') + '</div>' +
        '<div data-dt class="dt-dat">' +
          (d.streak ? '<p class="dt-bang"><b>' + d.streak + '</b><span>ngày học<br>liên tiếp</span></p>'
            : d.tongNgay ? '<p class="dt-bang"><b>' + d.tongNgay + '</b><span>ngày em<br>đã học</span></p>' : '<span></span>') +
          '<img class="dt-gau" src="/images/farm/pet-gautruc-' + gau + '.svg" alt="" width="92" height="92" draggable="false"></div>');
      Array.prototype.forEach.call(head.querySelectorAll('[data-viec]'), function (b) {
        b.addEventListener('click', function () { var x = viecNay && viecNay[+b.getAttribute('data-viec')]; if (x && x.chay) x.chay(); });
      });
    }
    veCho(d.token ? d : null);
    return true;
  }

  /* ---------------- đang chờ em ---------------- */
  var VE = {
    viet: '<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="22" y="14" width="64" height="72" rx="6" fill="#fff8ec" stroke="#2b1d3a" stroke-width="5"/><path d="M54 18v64M26 50h56" stroke="#e9a8a0" stroke-width="2.5" stroke-dasharray="5 5"/><path d="M38 36q14-4 26 2M52 30q2 22-10 38M46 52q10 2 20 14" fill="none" stroke="#c8372d" stroke-width="6" stroke-linecap="round"/><path d="M96 20l10 10-34 40-14 5 4-14z" fill="#ffc83d" stroke="#2b1d3a" stroke-width="5" stroke-linejoin="round"/></svg>',
    ruong: '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M14 44Q14 18 60 18Q106 18 106 44Z" fill="#e0863a" stroke="#2b1d3a" stroke-width="5" stroke-linejoin="round"/><path d="M40 20V44H80V20" fill="#ffc83d" stroke="#2b1d3a" stroke-width="4"/><rect x="14" y="44" width="92" height="44" rx="6" fill="#c8662a" stroke="#2b1d3a" stroke-width="5"/><rect x="40" y="44" width="40" height="44" fill="#ffc83d" stroke="#2b1d3a" stroke-width="4"/><rect x="52" y="50" width="16" height="16" rx="3" fill="#fff8ec" stroke="#2b1d3a" stroke-width="4"/></svg>',
    giai: '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M30 20H12q0 28 24 30M90 20h18q0 28-24 30" fill="none" stroke="#2b1d3a" stroke-width="5"/><path d="M30 12h60v22q0 30-30 32-30-2-30-32z" fill="#ffc83d" stroke="#2b1d3a" stroke-width="5" stroke-linejoin="round"/><path d="M54 66h12v12H54z" fill="#e9a23b" stroke="#2b1d3a" stroke-width="4"/><rect x="36" y="78" width="48" height="14" rx="4" fill="#c8553a" stroke="#2b1d3a" stroke-width="5"/><path d="M60 22l4.5 9 10 1.5-7 7 1.6 10-9.1-4.7-9.1 4.7 1.6-10-7-7 10-1.5z" fill="#fff8ec" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/></svg>',
    truyen: '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M60 26Q36 10 10 20v62q26-10 50 6 24-16 50-6V20Q84 10 60 26z" fill="#fff8ec" stroke="#2b1d3a" stroke-width="5" stroke-linejoin="round"/><path d="M60 26v62" stroke="#2b1d3a" stroke-width="4"/><path d="M22 36q14-4 26 2M22 50q14-4 26 2M72 38q12-6 26-2" fill="none" stroke="#b9a98f" stroke-width="4" stroke-linecap="round"/><path d="M82 12h16v34l-8-7-8 7z" fill="#c8372d" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"/></svg>',
    cau: '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M16 14h88q8 0 8 8v42q0 8-8 8H58L38 90V72H16q-8 0-8-8V22q0-8 8-8z" fill="#fff8ec" stroke="#2b1d3a" stroke-width="5" stroke-linejoin="round"/><path d="M28 34h64M28 50h40" stroke="#c8372d" stroke-width="6" stroke-linecap="round"/></svg>'
  };
  function o(url, ve, ten, chu, cho) {
    return '<a class="dt-o' + (cho ? ' is-cho' : '') + '" href="' + url + '"><span class="dt-o-ve">' + VE[ve] + '</span><b>' + ten + '</b><small>' + chu + '</small></a>';
  }
  // so chu den han viet lai (kho hyv_chu_sai cua tab Chu Han, app.js chuSaiGhi)
  function chuVietLai() {
    try {
      var all = JSON.parse(localStorage.getItem('hyv_chu_sai') || '{}') || {}, d = new Date();
      var nay = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      return Object.keys(all).filter(function (c) { return all[c] && all[c].due <= nay; }).length;
    } catch (e) { return 0; }
  }
  function htmlCho(k, daHoc) {
    var h = [], v = k.vh, g = k.gd, t = (k.ky && k.ky.moi) || [], m = k.mn;
    if (v && v.ruong) {
      var tong = (v.nv || []).length;
      h.push(v.ruong.mo ? o('/vui-hoc', 'ruong', 'Đã mở rương', 'Mai có rương mới')
        : v.ruong.duocMo ? o('/vui-hoc', 'ruong', 'Rương quà', 'Mở được rồi!', true)
        : o('/vui-hoc', 'ruong', 'Rương quà', v.soXong + '/' + tong + ' nhiệm vụ'));
    }
    if (g) h.push(o('/giai-dau', 'giai', 'Giải ' + esc(g.tierTen), !g.hang ? 'Vào bảng tuần này'
      : 'Hạng ' + g.hang + '/' + g.soNguoi + (g.canLen > 0 ? ', thêm ' + g.canLen + ' sao để lên' : ', đang giữ chỗ lên')));
    var vl = chuVietLai();
    if (vl) h.unshift(o('/#viet-lai', 'viet', 'Viết lại chữ', vl + ' chữ em từng viết sai', true));
    if (t.length) h.push(o('/truyen', 'truyen', 'Truyện mới', 'Kỳ ' + (Number(t[0].ky) || 1) + ' đã ra', true));
    else if (m && m.chuoi) h.push(o('/moi-ngay', 'cau', 'Câu mới', m.buoc === 'xong' ? 'Xong, mai có câu mới' : m.chuoi.hienTai ? 'Giữ chuỗi ' + m.chuoi.hienTai + ' ngày' : 'Nghe, nói, viết'));
    return h.length > 1 ? '<h2 id="dtChoT">' + (daHoc ? 'Học rồi, giờ chơi thôi!' : 'Học xong thì chơi') + '</h2><div class="dt-o-hang so-' + h.length + '">' + h.join('') + '</div>' : '';
  }
  function dat(html) {
    var box = document.getElementById('dtCho'), khu = document.getElementById('homeToday');
    if (!html) { if (box) box.hidden = true; return; }
    if (!box) {
      if (!khu) return;
      box = document.createElement('section'); box.id = 'dtCho'; box.className = 'dt-cho'; box.setAttribute('aria-labelledby', 'dtChoT');
      khu.appendChild(box);
    }
    if (box._h !== html) { box.innerHTML = html; box._h = html; }
    box.hidden = false;
  }
  function veCho(d) {
    if (!d) { uidCho = ''; khoCho = null; luc = 0; dat(''); return; }
    if (uidCho !== d.uid) { uidCho = d.uid; khoCho = null; luc = 0; dat(''); }
    daHocNay = !!d.hocHomNay;
    if (khoCho) dat(htmlCho(khoCho, daHocNay));
    var home = document.getElementById('home');
    if (dangTai || home.hidden || Date.now() - luc < 60000) return;
    dangTai = true;
    var lay = function (u) {
      return fetch(u, { headers: { Authorization: 'Bearer ' + d.token } }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    };
    var cua = d.uid;
    Promise.all([lay('/api/vui-hoc'), lay('/api/giai-dau/toi'), lay('/api/truyen/ky-moi'), lay('/api/moi-ngay')]).then(function (r) {
      dangTai = false; luc = Date.now();
      if (cua !== uidCho) { luc = 0; return; }
      khoCho = { vh: r[0], gd: r[1], ky: r[2], mn: r[3] };
      dat(htmlCho(khoCho, daHocNay));
    });
  }

  window.DauTrang = { ve: ve };
})();
