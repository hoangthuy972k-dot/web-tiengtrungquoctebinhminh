/* Ve hinh do trang tri Tet dot 2 (2026-12) + Gio qua Tet 年货篮 (2026-12-26) cho nong trai — SVG ve tay kieu cu: vien #2b1d3a day 3, mau phang, bong do duoi chan.
   Chay: node tools/ve-hinh-tet.js   -> ghi public/images/farm/tet-<ten>.svg (chi cac mon trong danh sach duoi day). */
const fs = require('fs'), path = require('path');
const RA = path.join(__dirname, '..', 'public', 'images', 'farm');
const V = '#2b1d3a', DO = '#e53935', DO_DAM = '#c62828', VANG = '#ffc93c';
const r1 = (x) => Math.round(x * 10) / 10;
const G = '<g stroke="' + V + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
const bong = (rx) => '<ellipse cx="50" cy="92" rx="' + rx + '" ry="4.5" fill="#000" opacity=".15"/>';
const svg = (rx, than) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n' + bong(rx) + '\n' + than.trim() + '\n</svg>\n';
// chu Han: vang vien tim (mac dinh) hoac mau khac khong vien
const chu = (x, y, co, t, mau, vien) => '<text x="' + x + '" y="' + y + '" font-family="\'Noto Serif SC\',\'SimSun\',serif" font-weight="900" font-size="' + co + '" text-anchor="middle" fill="' + (mau || '#ffd54f') + '"' +
  (vien === 0 ? '' : ' stroke="' + V + '" stroke-width="' + (vien || 0.8) + '" paint-order="stroke"') + '>' + t + '</text>';
// net doi: vien tim day + mau ben trong (canh cay, day, gay)
const doi = (d, mau, to, trong) => '<path d="' + d + '" fill="none" stroke="' + V + '" stroke-width="' + to + '" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<path d="' + d + '" fill="none" stroke="' + mau + '" stroke-width="' + trong + '" stroke-linecap="round" stroke-linejoin="round"/>';
// cum hinh tron lien nhau (long cuu, rau lan): ve vien truoc, to lai ben trong de mat net giua
const cum = (ds, mau) => ds.map((c) => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + mau + '" stroke="' + V + '" stroke-width="3"/>').join('') +
  ds.map((c) => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + r1(c[2] - 1.3) + '" fill="' + mau + '"/>').join('');
// khung go treo (giong tet-denlong): 2 chan da, 2 cot, xa ngang do
const KHUNG = '<path d="M10 92V86Q10 83 14 83H22Q26 83 26 86V92Z" fill="#a9afb9"/><path d="M74 92V86Q74 83 78 83H86Q90 83 90 86V92Z" fill="#a9afb9"/>' +
  '<rect x="15" y="12" width="6" height="72" rx="2" fill="#a86b45"/><rect x="79" y="12" width="6" height="72" rx="2" fill="#a86b45"/>' +
  '<rect x="10" y="9" width="80" height="7" rx="3" fill="' + DO_DAM + '"/>';
// thoi vang 元宝
const yb = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + V + '" stroke-width="' + r1(2.4 / s) + '" stroke-linejoin="round">' +
  '<ellipse cx="0" cy="-3" rx="5.5" ry="5.2" fill="#ffe082"/><path d="M-13 -4Q-9 -2 -6 1H6Q9 -2 13 -4Q13 5 6 8H-6Q-13 5 -13 -4Z" fill="' + VANG + '"/>' +
  '<path d="M-8 4.5H3" fill="none" stroke="#fff3c4" stroke-width="' + r1(1.6 / s) + '" stroke-linecap="round"/></g>';
// dong tien co lo vuong
const tien = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + VANG + '" stroke="' + V + '" stroke-width="2"/>' +
  '<circle cx="' + x + '" cy="' + y + '" r="' + r1(r - 2.2) + '" fill="none" stroke="#e0a800" stroke-width="1"/>' +
  '<rect x="' + r1(x - r * 0.3) + '" y="' + r1(y - r * 0.3) + '" width="' + r1(r * 0.6) + '" height="' + r1(r * 0.6) + '" fill="' + V + '"/>';
const sao = (x, y, r) => '<path d="M' + x + ' ' + r1(y - r) + 'Q' + x + ' ' + y + ' ' + r1(x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + r1(y + r) + 'Q' + x + ' ' + y + ' ' + r1(x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + r1(y - r) + 'Z" fill="#ffd54f" stroke="' + V + '" stroke-width="1.2" stroke-linejoin="round"/>';

const H = {};

/* 中国结 */
H['tet-zhongguojie'] = svg(38, G + KHUNG +
  '<path d="M50 16V25" fill="none" stroke-width="2.5"/></g>' +
  [[37, 31], [63, 31], [28, 44], [72, 44], [37, 57], [63, 57]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="none" stroke="' + V + '" stroke-width="6"/>').join('') +
  [[37, 31], [63, 31], [28, 44], [72, 44], [37, 57], [63, 57]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="none" stroke="' + DO + '" stroke-width="3"/>').join('') +
  G + '<path d="M50 24L70 44L50 64L30 44Z" fill="' + DO + '"/>' +
  '<path d="M40 34L60 54M60 34L40 54M45 29L65 49M55 29L35 49M35 39L55 59M65 39L45 59" fill="none" stroke="#b71c1c" stroke-width="1.8"/>' +
  '<path d="M50 24L70 44L50 64L30 44Z" fill="none"/>' +
  '<path d="M50 34L60 44L50 54L40 44Z" fill="' + VANG + '" stroke-width="2.2"/>' +
  '<circle cx="50" cy="68" r="3.6" fill="' + VANG + '" stroke-width="2.4"/>' +
  '<path d="M47 76L45 89M50 76V90M53 76L55 89" fill="none" stroke="' + DO + '" stroke-width="2.6"/>' +
  '<rect x="45.5" y="71" width="9" height="5.5" rx="1.5" fill="' + DO_DAM + '" stroke-width="2.2"/></g>' +
  chu(50, 48, 10, '福', DO_DAM, 0));

/* 窗花 */
H['tet-chuanghua'] = (function () {
  let vanh = '';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; vanh += '<circle cx="' + r1(50 + 21 * Math.cos(a)) + '" cy="' + r1(43 + 21 * Math.sin(a)) + '" r="4.6" fill="' + DO + '" stroke="' + V + '" stroke-width="2"/>'; }
  let canh = '';
  for (let i = 0; i < 8; i++) canh += '<ellipse cx="50" cy="27.5" rx="2" ry="3.4" fill="#fff8ec" transform="rotate(' + (i * 45 + 22.5) + ' 50 43)"/>';
  return svg(34, G +
    '<path d="M30 92L38 70M70 92L62 70M50 78V92" fill="none" stroke-width="6"/><path d="M30 92L38 70M70 92L62 70M50 78V92" fill="none" stroke="#7a4a2c" stroke-width="2.6"/>' +
    '<rect x="16" y="8" width="68" height="70" rx="4" fill="#8d5a3b"/><rect x="22" y="14" width="56" height="58" rx="2" fill="#fff8ec"/></g>' +
    '<g fill="' + DO + '" stroke="' + V + '" stroke-width="1.6" stroke-linejoin="round"><path d="M23 15H35L23 27Z"/><path d="M77 15H65L77 27Z"/><path d="M23 71H35L23 59Z"/><path d="M77 71H65L77 59Z"/></g>' +
    vanh + '<circle cx="50" cy="43" r="21.5" fill="' + DO + '"/>' +
    '<circle cx="50" cy="43" r="19" fill="none" stroke="#fff8ec" stroke-width="1.2" stroke-dasharray="2.4 2.6"/>' + canh +
    '<circle cx="50" cy="43" r="12.5" fill="#fff8ec"/>' + chu(50, 50, 19, '春', DO_DAM, 0));
})();

/* 糖葫芦 */
H['tet-tanghulu'] = (function () {
  // 1 xien: que tre + 5 qua son tra boc duong (ve tu duoi len de qua tren de len qua duoi)
  const xien = (x1, y1, x2, y2, tu) => {
    let h = doi('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, '#e8c98a', 4, 1.8);
    for (let i = 0; i < 5; i++) {
      const t = tu + i * 0.135, x = r1(x1 + (x2 - x1) * t), y = r1(y1 + (y2 - y1) * t);
      h += '<circle cx="' + x + '" cy="' + y + '" r="6.6" fill="' + DO + '" stroke="' + V + '" stroke-width="2.4"/>' +
        '<path d="M' + r1(x - 3.6) + ' ' + r1(y - 0.6) + 'Q' + r1(x - 3) + ' ' + r1(y - 3.8) + ' ' + r1(x + 0.4) + ' ' + r1(y - 4.2) + '" fill="none" stroke="#ffd0cc" stroke-width="1.6" stroke-linecap="round"/>';
    }
    return h;
  };
  return svg(26,
    xien(44, 80, 19, 8, 0.3) + xien(56, 80, 81, 8, 0.3) + xien(50, 80, 50, 3, 0.27) +
    G + '<path d="M33 68H67L63 91H37Z" fill="#a86b45"/><rect x="30.5" y="64" width="39" height="6.5" rx="2.5" fill="' + VANG + '"/></g>' +
    '<path d="M43 74L44 88M57 74L56 88" fill="none" stroke="#7a4a2c" stroke-width="1.6" stroke-linecap="round"/>' +
    '<path d="M50 72L57 79.5L50 87L43 79.5Z" fill="' + DO + '" stroke="' + V + '" stroke-width="1.8" stroke-linejoin="round"/>' + chu(50, 82.6, 7.5, '福', '#ffd54f', 0));
})();

/* 水仙花 */
H['tet-shuixian'] = (function () {
  const la = (x, tx, ty) => {
    const mx = (x + tx) / 2, my = (70 + ty) / 2, k = tx < 50 ? -5 : 5;
    return '<path d="M' + x + ' 70Q' + r1(mx + k) + ' ' + r1(my) + ' ' + tx + ' ' + ty + 'Q' + r1(mx + k * 0.1 + 3) + ' ' + r1(my + 3) + ' ' + (x + 5) + ' 70Z" fill="#43a047" stroke="' + V + '" stroke-width="2.4" stroke-linejoin="round"/>';
  };
  const hoa = (x, y, s) => {
    let h = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    for (let i = 0; i < 6; i++) h += '<ellipse cx="0" cy="-5" rx="2.9" ry="4.6" fill="#fff" stroke="' + V + '" stroke-width="1.5" transform="rotate(' + (i * 60) + ')"/>';
    return h + '<circle r="3.2" fill="#ffb300" stroke="' + V + '" stroke-width="1.5"/><circle r="1.1" fill="#e65100"/></g>';
  };
  return svg(30,
    la(30, 12, 34) + la(35, 24, 14) + la(41, 38, 6) + la(47, 52, 4) + la(53, 66, 8) + la(58, 80, 18) + la(63, 90, 36) +
    doi('M40 66Q36 46 30 34M48 66Q48 40 46 22M56 66Q60 44 66 28M60 66Q70 52 78 42', '#7cb342', 3.6, 1.5) +
    hoa(29, 33, 1.1) + hoa(46, 20, 1.2) + hoa(66, 27, 1.15) + hoa(79, 42, 1) + hoa(57, 44, 0.9) + hoa(38, 48, 0.85) +
    G + '<ellipse cx="35" cy="68" rx="8" ry="7" fill="#f3e2c0"/><ellipse cx="50" cy="67" rx="8.5" ry="7.5" fill="#f3e2c0"/><ellipse cx="65" cy="68" rx="8" ry="7" fill="#f3e2c0"/>' +
    '<path d="M20 70H80Q78 88 62 90H38Q22 88 20 70Z" fill="#e3f2fd"/><rect x="17" y="67" width="66" height="6.5" rx="3" fill="#1e5aa8"/></g>' +
    '<path d="M32 81Q38 77 44 81T56 81T68 81" fill="none" stroke="#1e5aa8" stroke-width="2" stroke-linecap="round"/>');
})();

/* 五果盘 */
H['tet-wuguopan'] = svg(32, G +
  '<path d="M38 92H62L58 82H42Z" fill="' + DO_DAM + '"/><rect x="45" y="75" width="10" height="8" fill="#b71c1c"/>' +
  // nai chuoi xanh
  '<g fill="#aed581"><path d="M48 72Q20 77 8 51Q11 44 17 47Q28 60 48 57Z"/><path d="M52 72Q80 77 92 51Q89 44 83 47Q72 60 52 57Z"/>' +
  '<path d="M46 62Q25 59 18 36Q22 30 28 34Q34 47 48 49Z"/><path d="M54 62Q75 59 82 36Q78 30 72 34Q66 47 52 49Z"/></g>' +
  '<path d="M14 53Q24 66 40 66M86 53Q76 66 60 66M23 40Q29 52 42 56M77 40Q71 52 58 56" fill="none" stroke="#7cb342" stroke-width="1.6"/>' +
  // buoi
  '<path d="M50 26V20" fill="none"/><path d="M50 22Q56 12 66 17Q60 25 50 22Z" fill="#43a047" stroke-width="2.4"/>' +
  '<circle cx="50" cy="42" r="17" fill="#d4e157"/>' +
  // cam, tao (hong), xoai
  '<circle cx="29" cy="57" r="10" fill="#fb8c00"/><circle cx="71" cy="57" r="10" fill="' + DO + '"/>' +
  '<path d="M71 48Q72 44 75 43" fill="none" stroke-width="2.2"/>' +
  '<ellipse cx="50" cy="62" rx="11" ry="7.5" fill="#ffca28"/>' +
  '<path d="M12 66H88Q86 78 70 80H30Q14 78 12 66Z" fill="' + DO + '"/></g>' +
  '<path d="M20 72H80" fill="none" stroke="' + VANG + '" stroke-width="2.2" stroke-linecap="round"/>' +
  '<path d="M38 34Q41 29 46 28M23 53Q25 49 29 49M65 53Q67 49 71 49.5M43 59Q46 57 50 57" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
  '<path d="M50 34L58 42L50 50L42 42Z" fill="' + DO + '" stroke="' + V + '" stroke-width="1.8" stroke-linejoin="round"/>' + chu(50, 45.5, 8.5, '福', '#ffd54f', 0));

/* 烟花 */
H['tet-yanhua'] = (function () {
  const MAU = [VANG, '#ff5c8a', '#4fc3f7'];
  let tia = '', dau = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180, dai = i % 2 ? 16 : 24, m = MAU[i % 3];
    const x1 = r1(50 + 7 * Math.cos(a)), y1 = r1(32 + 7 * Math.sin(a)), x2 = r1(50 + dai * Math.cos(a)), y2 = r1(32 + dai * Math.sin(a));
    tia += doi('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, m, 5.6, 2.8);
    dau += '<circle cx="' + r1(50 + (dai + 4.5) * Math.cos(a)) + '" cy="' + r1(32 + (dai + 4.5) * Math.sin(a)) + '" r="' + (i % 2 ? 2.2 : 2.8) + '" fill="' + m + '" stroke="' + V + '" stroke-width="1.5"/>';
  }
  return svg(26,
    '<circle cx="50" cy="32" r="30" fill="#ffd54f" opacity=".16"/>' +
    '<path d="M50 62V46" fill="none" stroke="' + VANG + '" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 5"/>' +
    tia + dau + '<circle cx="50" cy="32" r="4.6" fill="#fff3c4" stroke="' + V + '" stroke-width="1.8"/>' +
    G + '<rect x="36" y="62" width="8" height="10" rx="1.5" fill="' + VANG + '" stroke-width="2.4"/><rect x="46" y="59" width="8" height="13" rx="1.5" fill="#4fc3f7" stroke-width="2.4"/><rect x="56" y="62" width="8" height="10" rx="1.5" fill="#ff5c8a" stroke-width="2.4"/>' +
    '<rect x="29" y="68" width="42" height="23" rx="3" fill="' + DO + '"/><path d="M29 74H71" fill="none" stroke="' + VANG + '" stroke-width="2.6"/><rect x="29" y="68" width="42" height="23" rx="3" fill="none"/></g>' +
    chu(50, 87.5, 9.5, '烟花', '#ffd54f', 0) + sao(15, 16, 4.5) + sao(86, 14, 4) + sao(88, 54, 3.5) + sao(13, 52, 3.5));
})();

/* 大鼓 */
H['tet-dagu'] = (function () {
  let dinh = '';
  for (let x = 25; x <= 75; x += 7.15) {
    const k = (x - 50) / 30;
    dinh += '<circle cx="' + r1(x) + '" cy="' + r1(36 + 10 * Math.sqrt(Math.max(0, 1 - k * k)) + 4.4) + '" r="2" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.3"/>';
    dinh += '<circle cx="' + r1(x) + '" cy="' + r1(66 + 6.5 * (1 - k * k * 0.9)) + '" r="2" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.3"/>';
  }
  return svg(34,
    doi('M33 72L22 91M67 72L78 91M28 84H72', '#a86b45', 6.5, 3) +
    G + '<path d="M20 36Q13 55 22 72Q50 82 78 72Q87 55 80 36Z" fill="' + DO + '"/>' +
    '<path d="M71 47Q76 58 72 69" fill="none" stroke="#b71c1c" stroke-width="3"/><path d="M28 47Q24 57 27 66" fill="none" stroke="#ff8a80" stroke-width="2.6"/>' +
    '<ellipse cx="50" cy="36" rx="30" ry="10" fill="#fff3d6"/></g>' + dinh +
    chu(50, 65, 15, '春') +
    doi('M33 31L60 21', '#c98a52', 5.4, 2.6) + doi('M67 31L40 21', '#c98a52', 5.4, 2.6) +
    '<circle cx="62" cy="20.5" r="3.6" fill="' + DO + '" stroke="' + V + '" stroke-width="2"/><circle cx="38" cy="20.5" r="3.6" fill="' + DO + '" stroke="' + V + '" stroke-width="2"/>');
})();

/* 鲤鱼灯 */
H['tet-liyudeng'] = svg(38,
  '<circle cx="52" cy="48" r="24" fill="#ffd54f" opacity=".22"/>' + G + KHUNG +
  '<path d="M43 16V37M61 16V34" fill="none" stroke-width="2.2"/>' +
  '<path d="M38 50L25 37Q30 50 25 63Z" fill="#ffca28"/><path d="M45 38Q53 25 64 34Z" fill="#ffca28"/><path d="M49 61Q54 71 61 62Z" fill="#ffca28"/>' +
  '<path d="M36 50Q44 34 60 34Q74 36 76 48Q74 60 60 63Q44 64 36 50Z" fill="#ff5a36"/></g>' +
  '<path d="M41 54Q54 61 72 54Q68 61 59 62Q47 62.5 41 54Z" fill="#ffab91"/>' +
  '<path d="M46 42Q50 46 46 51M52 40Q56 45 52 51M58 40Q62 45 58 52" fill="none" stroke="#b71c1c" stroke-width="1.6" stroke-linecap="round"/>' +
  '<path d="M65 38Q61 47 65 57" fill="none" stroke="' + V + '" stroke-width="1.8" stroke-linecap="round"/>' +
  '<circle cx="70" cy="45" r="3.6" fill="#fff" stroke="' + V + '" stroke-width="1.6"/><circle cx="70.6" cy="45.3" r="1.7" fill="' + V + '"/>' +
  '<path d="M75 52Q79 55 78 60" fill="none" stroke="' + V + '" stroke-width="1.5" stroke-linecap="round"/>' +
  '<path d="M27 42L30 50L27 58" fill="none" stroke="#e0a800" stroke-width="1.4" stroke-linecap="round"/>' +
  '<path d="M46 63V77M56 64V80" fill="none" stroke="' + DO + '" stroke-width="2.6" stroke-linecap="round"/>' +
  '<circle cx="46" cy="64.5" r="2.2" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.3"/><circle cx="56" cy="65.5" r="2.2" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.3"/>');

/* 聚宝盆 */
H['tet-jubaopen'] = svg(34,
  '<circle cx="50" cy="42" r="30" fill="#ffd54f" opacity=".18"/>' +
  G + '<path d="M29 91L33 82H43L41 91ZM71 91L67 82H57L59 91Z" fill="#8e1616"/></g>' +
  yb(34, 44, 1) + yb(66, 44, 1) + yb(50, 34, 1.15) + tien(22, 52, 6) + tien(78, 52, 6) + yb(39, 53, 1.1) + yb(61, 53, 1.1) + tien(50, 55, 5.5) +
  G + '<path d="M14 58H86Q86 80 66 86H34Q14 80 14 58Z" fill="' + DO_DAM + '"/><rect x="11" y="54" width="78" height="8" rx="4" fill="' + VANG + '"/></g>' +
  '<path d="M21 68Q23 76 31 80M79 68Q77 76 69 80" fill="none" stroke="' + VANG + '" stroke-width="2" stroke-linecap="round"/>' +
  chu(50, 79.5, 14, '财') + sao(17, 28, 5) + sao(84, 24, 4.2) + sao(50, 12, 4.2));

/* 摇钱树 */
H['tet-yaoqianshu'] = (function () {
  const d = 'M50 72Q49 58 50 46M50 60Q38 52 30 40Q26 33 18 31M50 54Q62 48 70 38Q76 32 84 29M50 46Q46 32 40 19M50 46Q56 32 62 17M35 46Q27 49 20 56M65 44Q74 48 82 54';
  const la = (x, y, g) => '<ellipse cx="' + x + '" cy="' + y + '" rx="4.6" ry="2.4" fill="#66bb6a" stroke="' + V + '" stroke-width="1.4" transform="rotate(' + g + ' ' + x + ' ' + y + ')"/>';
  const bao = (x, y) => '<path d="M' + x + ' ' + (y - 8) + 'V' + (y - 5) + '" fill="none" stroke="' + V + '" stroke-width="1.5"/><rect x="' + (x - 4) + '" y="' + (y - 5) + '" width="8" height="11" rx="1.2" fill="' + DO + '" stroke="' + V + '" stroke-width="1.6"/><circle cx="' + x + '" cy="' + (y + 0.5) + '" r="1.8" fill="#ffd54f"/>';
  return svg(28,
    doi(d, '#6d4c41', 6.5, 3) +
    la(26, 33, -30) + la(76, 31, 30) + la(44, 27, -70) + la(57, 26, 70) + la(28, 50, 20) + la(74, 48, -20) + la(41, 56, 30) + la(59, 51, -30) +
    bao(36, 62) + bao(66, 60) +
    tien(18, 31, 6.4) + tien(84, 29, 6.4) + tien(40, 19, 6.4) + tien(62, 17, 6.4) + tien(20, 56, 6) + tien(82, 54, 6) + tien(50, 38, 6.4) + tien(31, 41, 5.2) + tien(70, 38, 5.2) +
    G + '<path d="M32 72H68L63 91H37Z" fill="' + DO + '"/><rect x="29" y="68" width="42" height="6.5" rx="2.5" fill="' + VANG + '"/></g>' +
    chu(50, 87.5, 11, '财', '#ffd54f', 0));
})();

/* 财神 */
H['tet-caishen'] = svg(30, G +
  '<path d="M34 24H24M66 24H76" fill="none"/><ellipse cx="18" cy="24" rx="8" ry="4.2" fill="' + DO_DAM + '"/><ellipse cx="82" cy="24" rx="8" ry="4.2" fill="' + DO_DAM + '"/>' +
  '<path d="M26 91Q23 64 36 56H64Q77 64 74 91Z" fill="' + DO + '"/>' +
  '<path d="M25.6 82Q50 87 74.4 82L74 91H26Z" fill="' + VANG + '"/>' +
  '<path d="M41 56L50 68L59 56Z" fill="' + VANG + '"/>' +
  '<path d="M34 59Q23 68 28 79Q36 84 44 79L40 70Z" fill="' + DO_DAM + '"/><path d="M66 59Q77 68 72 79Q64 84 56 79L60 70Z" fill="' + DO_DAM + '"/>' +
  '<circle cx="50" cy="36" r="17" fill="#ffe0c2"/>' +
  '<path d="M34 41Q35 60 50 68Q65 60 66 41Q60 50 50 48.5Q40 50 34 41Z" fill="#3a2a35"/>' +
  '<path d="M33.5 31Q31 13 50 12Q69 13 66.5 31Q50 23 33.5 31Z" fill="' + DO_DAM + '"/><path d="M42 13.5Q42 4 50 4Q58 4 58 13.5Z" fill="' + DO_DAM + '"/>' +
  '</g>' +
  '<path d="M35.5 27.5Q50 20.5 64.5 27.5" fill="none" stroke="' + VANG + '" stroke-width="3" stroke-linecap="round"/>' +
  '<circle cx="50" cy="18" r="3.4" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.6"/><circle cx="18" cy="24" r="1.6" fill="' + VANG + '"/><circle cx="82" cy="24" r="1.6" fill="' + VANG + '"/>' +
  '<path d="M39.5 37Q43 33.5 46.5 37M53.5 37Q57 33.5 60.5 37" fill="none" stroke="' + V + '" stroke-width="2.2" stroke-linecap="round"/>' +
  '<circle cx="38" cy="41.5" r="2.8" fill="#ff8a80" opacity=".85"/><circle cx="62" cy="41.5" r="2.8" fill="#ff8a80" opacity=".85"/>' +
  '<path d="M50 44.5Q45 43 41.5 47M50 44.5Q55 43 58.5 47" fill="none" stroke="' + V + '" stroke-width="2.4" stroke-linecap="round"/>' +
  '<path d="M46.5 51Q50 55 53.5 51Z" fill="#ff8a80" stroke="' + V + '" stroke-width="1.2" stroke-linejoin="round"/>' +
  yb(50, 77, 1.15) +
  '<circle cx="36.5" cy="78" r="4.2" fill="#ffe0c2" stroke="' + V + '" stroke-width="2.2"/><circle cx="63.5" cy="78" r="4.2" fill="#ffe0c2" stroke="' + V + '" stroke-width="2.2"/>');

/* 吉祥羊 (linh vat nam Mui 2027) */
H['tet-yang'] = svg(28,
  cum([[34, 64, 10], [50, 60, 11], [66, 64, 10], [30, 76, 10], [70, 76, 10], [42, 82, 9], [58, 82, 9], [50, 72, 14]], '#fff') +
  '<path d="M38 70Q41 67 44 70M57 74Q60 71 63 74M44 80Q47 77 50 80" fill="none" stroke="#d8d2e0" stroke-width="1.6" stroke-linecap="round"/>' +
  G + '<path d="M38 87H47V93H38ZM53 87H62V93H53Z" fill="#5d4037" stroke-width="2.4"/>' +
  '<path d="M37 37Q23 34 18 45Q28 49 38 44Z" fill="#ffe0c2"/><path d="M63 37Q77 34 82 45Q72 49 62 44Z" fill="#ffe0c2"/></g>' +
  '<path d="M24 42Q29 40 34 41M76 42Q71 40 66 41" fill="none" stroke="#ff8a80" stroke-width="2.4" stroke-linecap="round"/>' +
  doi('M39 27Q30 15 21 22Q16 30 25 33', '#d9a441', 7, 3.6) + doi('M61 27Q70 15 79 22Q84 30 75 33', '#d9a441', 7, 3.6) +
  G + '<ellipse cx="50" cy="40" rx="15" ry="14" fill="#ffe8cc"/></g>' +
  cum([[43, 27, 6], [50, 25, 6.5], [57, 27, 6]], '#fff') +
  '<circle cx="44" cy="40" r="2.6" fill="' + V + '"/><circle cx="56" cy="40" r="2.6" fill="' + V + '"/><circle cx="44.9" cy="39.1" r=".9" fill="#fff"/><circle cx="56.9" cy="39.1" r=".9" fill="#fff"/>' +
  '<path d="M47.4 45H52.6L50 48Z" fill="#ff8a80" stroke="' + V + '" stroke-width="1.4" stroke-linejoin="round"/>' +
  '<path d="M50 48V49.6M46.6 49.6Q48.3 52 50 49.6Q51.7 52 53.4 49.6" fill="none" stroke="' + V + '" stroke-width="1.5" stroke-linecap="round"/>' +
  '<circle cx="39.5" cy="45.5" r="2.8" fill="#ff8a80" opacity=".8"/><circle cx="60.5" cy="45.5" r="2.8" fill="#ff8a80" opacity=".8"/>' +
  G + '<path d="M36 52Q50 59 64 52L65 58.5Q50 66 35 58.5Z" fill="' + DO + '" stroke-width="2.4"/>' +
  '<path d="M43 62L42 74L47 71L50 75L50 63Z" fill="' + DO + '" stroke-width="2.2"/></g>' +
  '<circle cx="52" cy="65" r="4.6" fill="' + VANG + '" stroke="' + V + '" stroke-width="2"/><path d="M48.5 65.5H55.5M52 65.5V69" fill="none" stroke="' + V + '" stroke-width="1.3"/>');

/* 舞狮 */
H['tet-wushi'] = svg(32, G +
  '<rect x="35" y="76" width="9" height="11" fill="' + DO + '"/><rect x="56" y="76" width="9" height="11" fill="' + DO + '"/>' +
  '<path d="M33 93V87Q33 85 36 85H45V93ZM67 93V87Q67 85 64 85H55V93Z" fill="' + V + '" stroke-width="2"/>' +
  '<path d="M24 58Q19 74 26 83Q50 89 74 83Q81 74 76 58Z" fill="' + VANG + '"/></g>' +
  '<path d="M29 76Q33.5 70 38 76Q42.5 70 47 76Q51.5 70 56 76Q60.5 70 65 76Q69 71 72 75" fill="none" stroke="' + DO + '" stroke-width="2.4" stroke-linecap="round"/>' +
  G + '<circle cx="15" cy="30" r="7.5" fill="' + DO + '"/><circle cx="85" cy="30" r="7.5" fill="' + DO + '"/>' +
  '<circle cx="15" cy="30" r="3" fill="#fff" stroke-width="1.6"/><circle cx="85" cy="30" r="3" fill="#fff" stroke-width="1.6"/>' +
  '<path d="M44 15Q50 0 56 15Z" fill="' + VANG + '"/>' +
  '<path d="M19 40Q17 12 50 10Q83 12 81 40Q83 61 50 65Q17 61 19 40Z" fill="' + DO + '"/>' +
  '<path d="M27 50Q50 57 73 50Q72 63 50 65.5Q28 63 27 50Z" fill="#7a1010" stroke-width="2.4"/></g>' +
  '<ellipse cx="50" cy="61.5" rx="7" ry="3" fill="#ff8a80"/>' +
  '<path d="M32 52.6Q50 58 68 52.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>' +
  cum([[31, 66, 5.4], [40.5, 69, 5.6], [50, 70, 5.8], [59.5, 69, 5.6], [69, 66, 5.4]], '#fff') +
  G + '<ellipse cx="50" cy="45" rx="7.5" ry="5.2" fill="' + VANG + '" stroke-width="2.4"/>' +
  '<circle cx="35" cy="37" r="8" fill="#fff" stroke-width="2.4"/><circle cx="65" cy="37" r="8" fill="#fff" stroke-width="2.4"/></g>' +
  '<circle cx="36" cy="38" r="3.8" fill="' + V + '"/><circle cx="64" cy="38" r="3.8" fill="' + V + '"/><circle cx="37.3" cy="36.6" r="1.3" fill="#fff"/><circle cx="65.3" cy="36.6" r="1.3" fill="#fff"/>' +
  '<circle cx="47.4" cy="45" r="1.1" fill="' + V + '"/><circle cx="52.6" cy="45" r="1.1" fill="' + V + '"/>' +
  cum([[27, 27, 4.6], [33.5, 24.5, 5], [40.5, 26.5, 4.6]], '#fff') + cum([[73, 27, 4.6], [66.5, 24.5, 5], [59.5, 26.5, 4.6]], '#fff') +
  '<circle cx="50" cy="22" r="4.6" fill="#ffe082" stroke="' + V + '" stroke-width="2"/><circle cx="48.8" cy="20.8" r="1.2" fill="#fff"/>' +
  '<path d="M23 44Q26 40.5 29 44M71 44Q74 40.5 77 44" fill="none" stroke="' + VANG + '" stroke-width="2.2" stroke-linecap="round"/>');

/* 迎春门 */
H['tet-yingchunmen'] = (function () {
  const den = (x) => '<path d="M' + x + ' 50V54" fill="none" stroke-width="2"/><ellipse cx="' + x + '" cy="61.5" rx="6.5" ry="7" fill="' + DO + '" stroke-width="2.4"/>' +
    '<rect x="' + (x - 3.5) + '" y="53" width="7" height="3" rx="1" fill="' + VANG + '" stroke-width="1.6"/><rect x="' + (x - 3.5) + '" y="67" width="7" height="3" rx="1" fill="' + VANG + '" stroke-width="1.6"/>' +
    '<path d="M' + x + ' 70V77" fill="none" stroke="' + DO + '" stroke-width="2.4"/>';
  return svg(42, G +
    '<path d="M9 92V87Q9 85 12 85H26Q29 85 29 87V92ZM71 92V87Q71 85 74 85H88Q91 85 91 87V92Z" fill="#a9afb9"/>' +
    '<rect x="14" y="32" width="10" height="54" fill="' + DO + '"/><rect x="76" y="32" width="10" height="54" fill="' + DO + '"/>' +
    '<rect x="12.5" y="40" width="13" height="4.5" rx="1.5" fill="' + VANG + '" stroke-width="2"/><rect x="74.5" y="40" width="13" height="4.5" rx="1.5" fill="' + VANG + '" stroke-width="2"/>' +
    '<rect x="12.5" y="76" width="13" height="4.5" rx="1.5" fill="' + VANG + '" stroke-width="2"/><rect x="74.5" y="76" width="13" height="4.5" rx="1.5" fill="' + VANG + '" stroke-width="2"/>' +
    '<rect x="8" y="26" width="84" height="9" rx="2" fill="' + DO_DAM + '"/>' +
    '<rect x="29" y="32" width="42" height="18" rx="2" fill="#b71c1c"/>' + den(36) + den(64) +
    '<rect x="25" y="6" width="50" height="8" rx="3.5" fill="' + DO_DAM + '"/>' +
    '<path d="M2 28Q9 22 12 13H88Q91 22 98 28Q74 22 50 22Q26 22 2 28Z" fill="#f9a825"/></g>' +
    '<path d="M25 14L21 23M37.5 13.5L35.5 22M50 13.5V22M62.5 13.5L64.5 22M75 14L79 23" fill="none" stroke="#c77800" stroke-width="1.7" stroke-linecap="round"/>' +
    '<rect x="31.5" y="34.5" width="37" height="13" rx="1" fill="none" stroke="' + VANG + '" stroke-width="1.3"/>' +
    '<circle cx="25" cy="10" r="3.6" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.8"/><circle cx="75" cy="10" r="3.6" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.8"/>' +
    chu(50, 45.5, 11.5, '迎春', '#ffd54f', 0) + chu(19, 63, 7.5, '福', '#ffd54f', 0) + chu(81, 63, 7.5, '春', '#ffd54f', 0) +
    '<ellipse cx="33.4" cy="58.5" rx="1.4" ry="3" fill="#ff8a80" opacity=".85"/><ellipse cx="61.4" cy="58.5" rx="1.4" ry="3" fill="#ff8a80" opacity=".85"/>');
})();

/* 年货篮 — gio qua Tet (qua lam xong 6 viec Chuan bi Tet, khong ban) */
H['tet-nianhuolan'] = (function () {
  // nan ngang / doc cua gio (mau nau dam tren than gio)
  let nan = '';
  [64, 72, 80].forEach((y) => { nan += '<path d="M' + r1(16 + (y - 58) * 0.25) + ' ' + y + 'Q50 ' + (y + 4) + ' ' + r1(84 - (y - 58) * 0.25) + ' ' + y + '" fill="none" stroke="#a8692f" stroke-width="1.6" stroke-linecap="round"/>'; });
  [28, 39, 61, 72].forEach((x) => { nan += '<path d="M' + x + ' 62L' + r1(x + (50 - x) * 0.14) + ' 88" fill="none" stroke="#a8692f" stroke-width="1.6" stroke-linecap="round"/>'; });
  const quat = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffa726" stroke="' + V + '" stroke-width="2.4"/>' +
    '<path d="M' + r1(x - r * 0.45) + ' ' + r1(y - r * 0.2) + 'Q' + r1(x - r * 0.3) + ' ' + r1(y - r * 0.6) + ' ' + x + ' ' + r1(y - r * 0.62) + '" fill="none" stroke="#ffe0b2" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path d="M' + x + ' ' + r1(y - r) + 'Q' + r1(x + 5) + ' ' + r1(y - r - 5) + ' ' + r1(x + 8) + ' ' + r1(y - r - 1) + 'Q' + r1(x + 4) + ' ' + r1(y - r + 2) + ' ' + x + ' ' + r1(y - r) + 'Z" fill="#43a047" stroke="' + V + '" stroke-width="1.6" stroke-linejoin="round"/>';
  return svg(40,
    doi('M22 60Q20 14 50 14Q80 14 78 60', '#c98b4e', 8, 4) +
    G + '<g transform="rotate(-14 31 42)"><rect x="25" y="24" width="12" height="36" rx="1.5" fill="' + DO + '"/>' +
    '<rect x="23" y="21" width="16" height="5" rx="2" fill="' + VANG + '" stroke-width="2"/></g>' +
    '<g transform="rotate(12 66 44)"><rect x="57" y="30" width="18" height="26" rx="2.5" fill="' + DO_DAM + '"/>' +
    '<path d="M57 37Q66 43 75 37" fill="none" stroke-width="2"/><circle cx="66" cy="43" r="4" fill="' + VANG + '" stroke-width="2"/></g></g>' +
    chu(29, 41, 8, '春', '#ffd54f', 0) + chu(29.5, 50, 8, '福', '#ffd54f', 0) +
    quat(44, 52, 7.5) + quat(54.5, 50, 7) +
    G + '<path d="M70 52L74 49L74 57Z" fill="#ffd54f" stroke-width="1.8"/><path d="M84 52L80 49L80 57Z" fill="#ffd54f" stroke-width="1.8"/>' +
    '<ellipse cx="77" cy="53" rx="4.6" ry="4" fill="#ec407a" stroke-width="2"/>' +
    '<path d="M14 62H86L78 88Q50 93 22 88Z" fill="#d39a5b"/></g>' + nan +
    G + '<rect x="10.5" y="56" width="79" height="9" rx="4.5" fill="#b9773f"/>' +
    '<path d="M18.5 72H81.5L80 79H20Z" fill="' + DO + '"/>' +
    '<path d="M50 75Q41 66 37 72Q36 79 50 75Z" fill="' + DO_DAM + '" stroke-width="2.2"/><path d="M50 75Q59 66 63 72Q64 79 50 75Z" fill="' + DO_DAM + '" stroke-width="2.2"/>' +
    '<path d="M48 77L44 87M52 77L56 87" fill="none" stroke="' + DO + '" stroke-width="2.6"/>' +
    '<path d="M50 70.5L55 75.5L50 80.5L45 75.5Z" fill="' + VANG + '" stroke-width="2"/></g>' +
    '<path d="M16 59.5H84" fill="none" stroke="#e0b17e" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 3"/>' +
    chu(50, 78.2, 5.6, '福', DO_DAM, 0) +
    '<path d="M76 51.5Q77 50 78.5 51" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/>' + sao(11, 34, 5) + sao(89, 26, 4.5) + sao(86, 44, 3));
})();

let n = 0;
Object.keys(H).forEach((k) => { fs.writeFileSync(path.join(RA, k + '.svg'), H[k]); n++; console.log(k.padEnd(20), H[k].length, 'byte'); });
console.log('da ghi', n, 'hinh vao', RA);
