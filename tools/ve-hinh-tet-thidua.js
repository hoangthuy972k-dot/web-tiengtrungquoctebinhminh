/* Ve hinh cho Thi dua don Tet (nong-trai-tet-thidua.js, 2026-12-26) — cung net ve tay voi tools/ve-hinh-tet.js:
   vien #2b1d3a day 3, mau phang, bong do duoi chan. Chay: node tools/ve-hinh-tet-thidua.js
   -> public/images/farm/tet-td-<ten>.svg: cup (Cup hoa dao), tuanyuan (Ban tron doan vien), bien (Bien Nha dep nhat),
      yangjia (Gia dinh de con) — 4 do trang tri doc quyen; de (chu de con nap tren nong trai ban — hinh tro choi, khong ban). */
const fs = require('fs'), path = require('path');
const RA = path.join(__dirname, '..', 'public', 'images', 'farm');
const V = '#2b1d3a', DO = '#e53935', DO_DAM = '#c62828', VANG = '#ffc93c';
const G = '<g stroke="' + V + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
const bong = (rx) => '<ellipse cx="50" cy="92" rx="' + rx + '" ry="4.5" fill="#000" opacity=".15"/>';
const svg = (rx, than, xl) => '<svg xmlns="http://www.w3.org/2000/svg"' + (xl ? ' xmlns:xlink="http://www.w3.org/1999/xlink"' : '') + ' viewBox="0 0 100 100">\n' + bong(rx) + '\n' + than.trim() + '\n</svg>\n';
const chu = (x, y, co, t, mau, vien) => '<text x="' + x + '" y="' + y + '" font-family="\'Noto Serif SC\',\'SimSun\',serif" font-weight="900" font-size="' + co + '" text-anchor="middle" fill="' + (mau || '#ffd54f') + '"' +
  (vien === 0 ? '' : ' stroke="' + V + '" stroke-width="' + (vien || 0.8) + '" paint-order="stroke"') + '>' + t + '</text>';
const doi = (d, mau, to, trong) => '<path d="' + d + '" fill="none" stroke="' + V + '" stroke-width="' + to + '" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<path d="' + d + '" fill="none" stroke="' + mau + '" stroke-width="' + trong + '" stroke-linecap="round" stroke-linejoin="round"/>';
const cum = (ds, mau) => ds.map((c) => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + mau + '" stroke="' + V + '" stroke-width="3"/>').join('') +
  ds.map((c) => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1.3) + '" fill="' + mau + '"/>').join('');
// hoa dao 5 canh (giong tet-taohua)
const HOA = '<g id="tdh"><g stroke="' + V + '" stroke-width="1.6" fill="#f8a5c2"><circle cx="0" cy="-3.6" r="3.2"/><circle cx="3.4" cy="-1.1" r="3.2"/><circle cx="2.1" cy="2.9" r="3.2"/><circle cx="-2.1" cy="2.9" r="3.2"/><circle cx="-3.4" cy="-1.1" r="3.2"/></g><circle r="1.8" fill="#e91e63"/></g>';
const hoa = (x, y, s) => '<use href="#tdh" xlink:href="#tdh" transform="translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') + '"/>';
// chu de con dung, goc (0,0) giua than; cao ~ -34..+30. khan: mau khan quang co
function de(khan) {
  return cum([[-13, 6, 9], [0, 2, 10], [13, 6, 9], [-9, 16, 8], [9, 16, 8], [0, 10, 12]], '#fff') +
    '<path d="M-6 8Q-3 5 0 8M4 13Q7 10 10 13" fill="none" stroke="#d8d2e0" stroke-width="1.5" stroke-linecap="round"/>' +
    G + '<path d="M-8 22H-2V29H-8ZM2 22H8V29H2Z" fill="#5d4037" stroke-width="2.2"/>' +
    '<path d="M-10 -20Q-21 -22 -24 -13Q-17 -10 -10 -14Z" fill="#ffe0c2"/><path d="M10 -20Q21 -22 24 -13Q17 -10 10 -14Z" fill="#ffe0c2"/></g>' +
    doi('M-6 -27Q-13 -37 -19 -31Q-22 -26 -16 -24', '#d9a441', 6, 3.2) + doi('M6 -27Q13 -37 19 -31Q22 -26 16 -24', '#d9a441', 6, 3.2) +
    G + '<ellipse cx="0" cy="-17" rx="11" ry="10.5" fill="#ffe8cc"/></g>' +
    cum([[-5, -27, 4.6], [0, -29, 5], [5, -27, 4.6]], '#fff') +
    '<circle cx="-4.5" cy="-17" r="2.1" fill="' + V + '"/><circle cx="4.5" cy="-17" r="2.1" fill="' + V + '"/>' +
    '<circle cx="-3.8" cy="-17.8" r=".7" fill="#fff"/><circle cx="5.2" cy="-17.8" r=".7" fill="#fff"/>' +
    '<path d="M-2 -12.5H2L0 -10.4Z" fill="#ff8a80" stroke="' + V + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="M-2.6 -9Q-1.3 -7.4 0 -9Q1.3 -7.4 2.6 -9" fill="none" stroke="' + V + '" stroke-width="1.3" stroke-linecap="round"/>' +
    '<circle cx="-8" cy="-12.5" r="2.2" fill="#ff8a80" opacity=".8"/><circle cx="8" cy="-12.5" r="2.2" fill="#ff8a80" opacity=".8"/>' +
    (khan ? G + '<path d="M-10 -6Q0 -1 10 -6L11 -1.5Q0 4 -11 -1.5Z" fill="' + khan + '" stroke-width="2.2"/></g><circle cx="3" cy="1.5" r="3" fill="' + VANG + '" stroke="' + V + '" stroke-width="1.6"/>' : '');
}

const H = {};

/* 桃花杯 — cup vang, chu 桃, canh dao tren mieng cup */
H['tet-td-cup'] = svg(26, '<defs>' + HOA + '</defs>' +
  doi('M50 26Q46 16 38 12M50 24Q57 14 66 12', '#6d4c41', 6, 2.8) +
  hoa(38, 12) + hoa(66, 12) + hoa(52, 8, 0.85) + hoa(30, 20, 0.8) + hoa(72, 20, 0.8) +
  doi('M29 32Q15 31 16 43Q18 53 33 51', VANG, 7, 3.6) + doi('M71 32Q85 31 84 43Q82 53 67 51', VANG, 7, 3.6) +
  G + '<path d="M26 25H74Q74 58 50 66Q26 58 26 25Z" fill="' + VANG + '"/>' +
  '<path d="M44 65V76H56V65" fill="#ffb300"/>' +
  '<path d="M32 84L36 76H64L68 84Z" fill="' + DO_DAM + '"/><rect x="27" y="83" width="46" height="8" rx="2" fill="#a31b1b"/></g>' +
  '<path d="M33 31Q33 49 44 58" fill="none" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"/>' +
  '<path d="M36 87H64" stroke="#ffd54f" stroke-width="1.6" stroke-linecap="round"/>' +
  chu(52, 52, 19, '桃', DO_DAM, 0) + chu(50, 81.5, 6, '第一名', '#ffe082', 0), true);

/* 团圆桌 — ban tron do, 4 dia mon Tet, chu 团圆 */
H['tet-td-tuanyuan'] = svg(42, G +
  '<path d="M18 64V88M82 64V88M30 70V86M70 70V86" fill="none" stroke-width="6"/></g>' +
  '<path d="M18 64V88M82 64V88M30 70V86M70 70V86" fill="none" stroke="#8d1f1f" stroke-width="2.6" stroke-linecap="round"/>' +
  G + '<path d="M6 52Q50 66 94 52L90 66Q50 82 10 66Z" fill="' + DO_DAM + '"/>' +
  '<ellipse cx="50" cy="50" rx="44" ry="14" fill="' + DO + '"/>' +
  '<ellipse cx="28" cy="47" rx="12" ry="5" fill="#fffdf6"/><ellipse cx="72" cy="47" rx="12" ry="5" fill="#fffdf6"/>' +
  '<ellipse cx="50" cy="57" rx="13" ry="5" fill="#fffdf6"/><ellipse cx="50" cy="41" rx="10" ry="4" fill="#fffdf6"/>' +
  '<path d="M20 47Q22 41 26 44Q28 41 31 44Q35 41 36 47Z" fill="#fff3e0" stroke-width="2"/>' +
  '<path d="M63 46Q72 39 80 45Q74 50 67 49Z" fill="#ff8f00" stroke-width="2.2"/><path d="M79 45L85 41L84 49Z" fill="#ff8f00" stroke-width="2"/>' +
  '<rect x="43" y="50" width="14" height="9" rx="1.5" fill="#558b2f" stroke-width="2.2"/>' +
  '<rect x="44" y="35" width="12" height="6" rx="2" fill="#fff8e1" stroke-width="2"/></g>' +
  '<path d="M48 50V59M52 50V59M43 54.5H57" fill="none" stroke="#e8d9a8" stroke-width="1.6"/>' +
  '<circle cx="68.5" cy="45" r="1" fill="' + V + '"/>' +
  '<path d="M40 30Q38 26 41 23M50 29Q48 25 51 22M60 30Q58 26 61 23" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>' +
  '<path d="M40 30Q38 26 41 23M50 29Q48 25 51 22M60 30Q58 26 61 23" fill="none" stroke="#b0a6bc" stroke-width="1" stroke-linecap="round"/>' +
  chu(50, 74, 9, '团圆', '#ffd54f', 0));

/* 最美农家 — bien go mai ngoi, 2 den long nho */
H['tet-td-bien'] = svg(36, G +
  '<path d="M16 92V86Q16 83 20 83H26Q30 83 30 86V92Z" fill="#a9afb9"/><path d="M70 92V86Q70 83 74 83H80Q84 83 84 86V92Z" fill="#a9afb9"/>' +
  '<rect x="20" y="30" width="6" height="54" rx="2" fill="#a86b45"/><rect x="74" y="30" width="6" height="54" rx="2" fill="#a86b45"/>' +
  '<path d="M4 22Q50 12 96 22L92 15Q50 5 8 15Z" fill="#6d4c41"/>' +
  '<rect x="9" y="22" width="82" height="32" rx="4" fill="#a31b1b"/><rect x="14" y="26" width="72" height="24" rx="2" fill="' + DO + '"/></g>' +
  '<rect x="16.5" y="28.5" width="67" height="19" rx="1.5" fill="none" stroke="#ffd54f" stroke-width="1.4"/>' +
  chu(50, 43, 13, '最美农家', '#ffd54f', 0.8) +
  [30, 70].map((x) => '<path d="M' + x + ' 54V60" stroke="' + V + '" stroke-width="2"/>' + G +
    '<rect x="' + (x - 4) + '" y="59" width="8" height="3" rx="1" fill="' + VANG + '" stroke-width="2"/><ellipse cx="' + x + '" cy="67" rx="7" ry="6.5" fill="' + DO + '"/>' +
    '<rect x="' + (x - 4) + '" y="72" width="8" height="3" rx="1" fill="' + VANG + '" stroke-width="2"/></g>' +
    '<path d="M' + x + ' 75V81" stroke="' + DO_DAM + '" stroke-width="2.4" stroke-linecap="round"/>').join('') +
  '<g fill="#ffd54f" stroke="' + V + '" stroke-width="1.2"><path d="M50 3l1.4 2.8 2.8 1-2.8 1-1.4 2.8-1.4-2.8-2.8-1 2.8-1z"/><path d="M92 30l1.2 2.4 2.4.9-2.4.9-1.2 2.4-1.2-2.4-2.4-.9 2.4-.9z"/></g>');

/* 小羊一家 — de me + de con khan do, canh dao phia sau */
H['tet-td-yangjia'] = svg(38, '<defs>' + HOA + '</defs>' +
  doi('M86 70Q84 46 74 32Q68 24 60 20M78 42Q86 34 90 24', '#6d4c41', 6, 2.8) +
  hoa(60, 20) + hoa(74, 32, 0.9) + hoa(90, 24, 0.85) + hoa(84, 50, 0.8) + hoa(68, 14, 0.7) +
  '<g transform="translate(36 58) scale(1.05)">' + de('') + '</g>' +
  '<g transform="translate(70 70) scale(.72)">' + de(DO) + '</g>' +
  '<g fill="#f8bbd0" stroke="' + V + '" stroke-width="1"><circle cx="12" cy="30" r="2"/><circle cx="54" cy="86" r="1.8"/></g>', true);

/* chu de con nap tren nong trai ban (hinh tro choi) */
H['tet-td-de'] = svg(24, '<g transform="translate(50 58) scale(1.15)">' + de(DO) + '</g>');

Object.keys(H).forEach((k) => {
  fs.writeFileSync(path.join(RA, k + '.svg'), H[k]);
  console.log(k + '.svg', H[k].length, 'byte');
});
