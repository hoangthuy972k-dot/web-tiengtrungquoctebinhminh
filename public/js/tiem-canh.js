/* Tiệm nhỏ bến sông (/tiem) — cảnh nền: thị trấn bên sông, cầu đá vòm, thuyền, liễu, đèn hoa đăng.
   Một bức SVG 1440×900 (cắt theo khung, phần giữa luôn thấy trên điện thoại). Đổi sáng / ngày / tối bằng biến màu CSS
   theo body[data-gio] (tiem.css), nên trời, nước, nhà cùng chuyển màu từ từ. */
(function () {
  'use strict';
  function nha(x, y, r, c, tang) {
    // nha tuong trang mai ngoi den; tang = so tang
    var h = '', cs = [], i, j;
    h += '<path d="M' + x + ' ' + (y + c) + 'V' + y + 'H' + (x + r) + 'V' + (y + c) + 'Z" class="c-tuong"/>';
    h += '<path d="M' + (x - 16) + ' ' + y + 'Q' + (x + 6) + ' ' + (y - 8) + ' ' + (x + 22) + ' ' + (y - 34) + 'H' + (x + r - 22) + 'Q' + (x + r - 6) + ' ' + (y - 8) + ' ' + (x + r + 16) + ' ' + y + 'Z" class="c-mai"/>';
    for (i = x + 34; i < x + r - 26; i += 15) cs.push('M' + i + ' ' + (y - 31) + 'V' + (y - 4));
    h += '<path d="' + cs.join('') + '" class="c-ngoi"/>';
    for (j = 0; j < tang; j++) for (i = 0; i < Math.floor(r / 52); i++) {
      var wx = x + 18 + i * 52, wy = y + 20 + j * 58;
      h += '<rect x="' + wx + '" y="' + wy + '" width="26" height="32" rx="2" class="c-cua' + ((i + j) % 3 === 1 ? ' is-toi' : '') + '"/><path d="M' + (wx + 13) + ' ' + wy + 'v32M' + wx + ' ' + (wy + 16) + 'h26" class="c-songcua"/>';
    }
    return h;
  }
  function lieu(x, y, k) {
    var h = '<path d="M14 262Q4 170 18 92Q22 60 4 34M16 120Q40 88 58 78M16 134Q-14 104 -34 92" class="c-than"/>', i;
    h += '<path d="M-96 62Q-112 22 -66 10Q-54 -34 -2 -28Q48 -46 72 -6Q116 2 106 46Q112 78 78 76Q50 92 22 78Q-16 94 -42 78Q-82 88 -96 62Z" class="c-tan"/>';
    for (i = 0; i < 19; i++) {
      var dx = -98 + i * 11.4, dy = 46 + Math.sin(i * 1.7) * 14, cao = 92 + ((i * 37) % 70);
      h += '<path d="M' + dx.toFixed(1) + ' ' + dy.toFixed(1) + 'q' + (6 + i % 3 * 3) + ' ' + (cao * 0.55).toFixed(0) + ' ' + (-5 - i % 4 * 3) + ' ' + cao + '" class="c-lieu' + (i % 2 ? ' is-b' : '') + '"/>';
    }
    h += '<path d="M-60 34Q-40 14 -14 22M18 4Q44 -8 62 14M34 48Q58 40 78 48" class="c-lieu is-b" style="opacity:.6"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><g class="c-dua">' + h + '</g></g>';
  }
  function thuyen(x, y, k, hang, lop) {
    return '<g class="c-thuyen ' + (lop || '') + '"><g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' +
      '<ellipse cx="0" cy="46" rx="128" ry="9" class="c-bong"/>' +
      '<path d="M-34 4Q-30 -42 14 -42Q56 -42 62 4Z" class="c-mui"/><path d="M-20 -14Q16 -24 52 -14M-28 -2Q16 -10 58 -2M-8 -30Q16 -36 38 -30" class="c-nan"/>' +
      hang + '<path d="M-132 -6Q-104 10 -70 8H92Q118 6 136 -12Q124 44 74 46H-78Q-120 42 -132 -6Z" class="c-vo"/><path d="M-118 18Q0 34 122 12" class="c-vach"/></g></g>';
  }
  var gioQua = '<g class="c-net"><path d="M-96 8q2-22 24-22t24 22z" fill="#d8924f"/><circle cx="-84" cy="-14" r="9" fill="#e8503f"/><circle cx="-66" cy="-18" r="9" fill="#ffb13c"/><circle cx="-56" cy="-8" r="9" fill="#e8503f"/><circle cx="-74" cy="-6" r="9" fill="#8fbf4f"/></g>';
  var gioHoa = '<g class="c-net"><path d="M72 4q2-18 18-18t18 18z" fill="#d8924f"/><circle cx="80" cy="-18" r="8" fill="#f28aa0"/><circle cx="94" cy="-24" r="8" fill="#ffd45e"/><circle cx="104" cy="-14" r="8" fill="#f28aa0"/></g>';

  function ve(el) {
    var s = '', i;
    s += '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false"><defs>' +
      '<linearGradient id="cTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="c-t1"/><stop offset=".62" class="c-t2"/><stop offset="1" class="c-t3"/></linearGradient>' +
      '<linearGradient id="cNuoc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="c-n1"/><stop offset="1" class="c-n2"/></linearGradient></defs>';
    s += '<rect width="1440" height="520" fill="url(#cTroi)"/>';
    s += '<g class="c-saotroi">';
    for (i = 0; i < 46; i++) s += '<circle cx="' + ((i * 397) % 1440) + '" cy="' + (20 + (i * 149) % 290) + '" r="' + (1 + (i % 3) * 0.8) + '"/>';
    s += '</g><g class="c-mattroi"><circle cx="880" cy="170" r="88" class="c-quang"/><circle cx="880" cy="170" r="52" class="c-cau"/></g>';
    s += '<g class="c-may"><path d="M300 150q14-30 44-22q20-30 52-8q34-8 36 24q24 6 10 24H292q-18-10 8-18z"/><path d="M1060 110q12-24 36-18q16-26 44-6q30-6 30 20q20 6 8 20H1052q-14-8 8-16z"/><path d="M600 90q10-18 28-14q12-18 32-4q22-4 22 14q14 4 6 14H592q-10-6 8-10z"/></g>';
    s += '<path d="M0 420Q90 330 190 372Q300 250 430 350Q540 290 640 368Q760 270 890 356Q1010 280 1110 350Q1230 260 1330 346Q1390 320 1440 350V520H0Z" class="c-nui1"/>';
    s += '<path d="M0 462Q140 392 300 436Q460 376 620 434Q800 380 960 432Q1140 384 1290 430Q1380 408 1440 424V520H0Z" class="c-nui2"/>';
    // thap tren nui
    s += '<g class="c-thap"><path d="M1002 420V352H1038V420Z"/><path d="M990 420q30-10 60 0l-8-12h-44zM992 394q28-10 56 0l-8-12h-40zM996 370q24-9 48 0l-8-12h-32zM1020 358v-22"/></g>';
    s += nha(-30, 372, 190, 130, 2) + nha(172, 408, 150, 94, 1) + nha(1114, 400, 160, 102, 1) + nha(1284, 366, 190, 136, 2);
    s += '<path d="M-10 500H400V518H-10ZM1060 500H1450V518H1060Z" class="c-ke"/>';
    // song
    s += '<rect y="510" width="1440" height="390" fill="url(#cNuoc)"/>';
    // cau da vom
    s += '<path d="M392 520Q440 520 500 478Q620 396 720 396Q820 396 940 478Q1000 520 1048 520H884Q868 440 720 440Q572 440 556 520Z" class="c-cauda"/><path d="M404 506Q450 500 506 462Q624 380 720 380Q816 380 934 462Q990 500 1036 506" class="c-lancan"/>';
    s += '<path d="' + [470, 530, 590, 650, 720, 790, 850, 910, 970].map(function (x) { var t = Math.abs(x - 720) / 300, y = 382 + t * t * 122; return 'M' + x + ' ' + y + 'v22'; }).join('') + '" class="c-lancan"/>';
    s += '<path d="M572 524Q590 566 720 566Q850 566 868 524" class="c-bongcau"/>';
    // lan nuoc
    s += '<g class="c-lan">';
    for (i = 0; i < 26; i++) { var lx = (i * 337) % 1400, ly = 545 + (i * 61) % 330, d = 26 + (i * 17) % 50; s += '<path d="M' + lx + ' ' + ly + 'q' + d / 4 + '-7 ' + d / 2 + ' 0t' + d / 2 + ' 0"/>'; }
    s += '</g>';
    s += thuyen(330, 600, 0.8, gioHoa, 'is-1') + thuyen(1130, 640, 0.95, gioQua + gioHoa, 'is-2');
    s += lieu(92, 246, 1.12) + lieu(1336, 250, 1.1);
    s += '</svg>';
    el.innerHTML = s;
  }
  // den hoa dang (man buoi toi): moi tu hom nay em dung dung = 1 den sen co chu, cham vao de nghe
  function den(zh) {
    return '<svg viewBox="-60 -52 120 100" aria-hidden="true" focusable="false"><ellipse cx="0" cy="30" rx="58" ry="14" fill="#ffcf6b" opacity=".32"/><g stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"><path d="M-30 12Q-35 -40 0 -46Q35 -40 30 12Z" fill="#ffe39a"/><path d="M-50 8Q-34 -6 -23 14Q-12 -6 0 14Q12 -6 23 14Q34 -6 50 8Q41 34 0 34Q-41 34 -50 8Z" fill="#f28aa0"/></g>' +
      '<text y="-6" font-size="' + (zh.length > 2 ? 17 : zh.length > 1 ? 24 : 32) + '" text-anchor="middle" font-family="\'Noto Serif SC\',serif" font-weight="900" fill="#8d3320">' + zh + '</text></svg>';
  }
  window.TiemCanh = { ve: ve, den: den };
})();
