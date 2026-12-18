// ============ NHAN VAT VE TAY: mat tron, dung chung cho em hoc sinh, ban cung toa va nguoi o tung noi ============
// Mu mo khoa theo danh hieu (HIEU trong du-lieu.js, cung thu tu)
const MU = [['nonla', 'Nón lá'], ['taibeo', 'Mũ tai bèo'], ['kinh', 'Kính râm'], ['gautruc', 'Mũ gấu trúc'], ['kimco', 'Vòng kim cô'], ['vuongmien', 'Vương miện']];
const DANG = { nu: { toc: '#3b2519', ao: '#e4572e', kieu: 'bim' }, nam: { toc: '#2b1d16', ao: '#2f78d0', kieu: 'ngan' } };
function mat({ da = '#ffd8b5', toc = '#2b1d16', kieu = 'ngan', mu = '' }) {
  const sau = {
    bim: `<path fill="${toc}" d="M-34 2C-40-44 40-44 34 2l-3 16h-62z"/><g fill="${toc}"><circle cx="-35" cy="22" r="8"/><circle cx="-37" cy="34" r="7"/><circle cx="35" cy="22" r="8"/><circle cx="37" cy="34" r="7"/></g><g fill="#ff5c7a"><circle cx="-36" cy="28" r="4"/><circle cx="36" cy="28" r="4"/></g>`,
    dai: `<path fill="${toc}" d="M-35 0C-40-46 40-46 35 0c2 18 4 30 2 44h-74c-2-14 0-26 2-44z"/>`,
    bui: `<g fill="${toc}"><circle cx="-24" cy="-32" r="12"/><circle cx="24" cy="-32" r="12"/><path d="M-34 4C-40-42 40-42 34 4z"/></g>`,
    ngan: `<path fill="${toc}" d="M-33 4C-38-42 38-42 33 4z"/>`, gia: `<path fill="${toc}" d="M-32 6C-36-30 36-30 32 6z"/>`
  }[kieu];
  const truoc = kieu === 'gia' ? '' : `<path fill="${toc}" d="M-30 0C-34-40 34-40 30 0 26-9 20-15 12-18 3-9-14-9-20-14c-6 4-8 8-10 14z"/>`;
  const doi = {
    nonla: '<path fill="#f3dc9a" d="M-50-12Q-6-62 0-62T50-12Q0 2-50-12z"/><path d="M-34-22Q0-12 34-22M-20-38Q0-31 20-38" stroke="#d9b862" stroke-width="2.500" fill="none"/>',
    taibeo: '<path fill="#6f9a5a" d="M-25-14C-27-46 27-46 25-14z"/><path fill="#8ab572" d="M-42-8Q-20-22 0-22T42-8Q0 2-42-8z"/>',
    kinh: '<path fill="#1f2430" d="M-25-2h21v7a10 9 0 0 1-21 0zM4-2h21v7a10 9 0 0 1-21 0zM-6-1H6v3H-6z"/><path stroke="#8fb4d9" stroke-width="2.500" stroke-linecap="round" d="m-20 5 5-4M9 5l5-4"/>',
    gautruc: '<circle cx="-27" cy="-34" r="11" fill="#23302b"/><circle cx="27" cy="-34" r="11" fill="#23302b"/><path fill="#fff" d="M-36 2C-42-46 42-46 36 2 28-16 14-20 0-20S-28-16-36 2z"/><ellipse cx="-12" cy="-29" rx="5" ry="6" fill="#23302b"/><ellipse cx="12" cy="-29" rx="5" ry="6" fill="#23302b"/>',
    kimco: '<path d="M-31-9Q0-24 31-9" stroke="#f0b429" stroke-width="6" fill="none"/><path d="M-5-19c-10-4-8-16 0-14M5-19c10-4 8-16 0-14" stroke="#f0b429" stroke-width="4" fill="none" stroke-linecap="round"/><circle cy="-18" r="4" fill="#d8343a"/>',
    vuongmien: '<path fill="#ffc83d" d="M-26-22l-5-26 15 11L0-58l16 21 15-11-5 26q-26-8-52 0z"/><g fill="#d8343a"><circle cy="-33" r="4"/><circle cx="-18" cy="-30" r="3"/><circle cx="18" cy="-30" r="3"/></g>',
    bep: '<path fill="#fff" d="M-24-18v-16c-16-2-12-26 4-22 6-14 34-14 40 0 16-4 20 20 4 22v16q-24-8-48 0z"/><path stroke="#dfe6ea" stroke-width="3" d="M-23-24q23-7 46 0"/>',
    len: '<circle cy="-46" r="9" fill="#fff"/><path fill="#d8343a" d="M-32-8C-36-46 36-46 32-8z"/><path fill="#fff" d="M-35-13Q0-26 35-13v10Q0-14-35-3z"/>',
    tau: '<path fill="#2c3f75" d="M-31-14C-38-44 38-44 31-14z"/><path fill="#16224a" d="M-33-16Q0-26 33-16v7Q0-18-33-9z"/><circle cy="-29" r="6" fill="#ffc83d"/>',
    tho: '<path fill="#ffb629" d="M-30-12C-34-48 34-48 30-12z"/><path fill="#f09a10" d="M-38-12Q0-24 38-12v6Q0-16-38-6zM-5-42H5v24H-5z"/>',
    hoa: '<g transform="translate(-24 -22)"><g fill="#ff5c9c"><circle cy="-7" r="6"/><circle cx="7" cy="-2" r="6"/><circle cx="4" cy="6" r="6"/><circle cx="-4" cy="6" r="6"/><circle cx="-7" cy="-2" r="6"/></g><circle r="4" fill="#ffd257"/></g>', '': ''
  }[mu];
  return `${sau}<circle cx="-30" cy="4" r="6" fill="${da}"/><circle cx="30" cy="4" r="6" fill="${da}"/><ellipse cy="3" rx="29" ry="27" fill="${da}"/>${truoc}
    <g class="mat-chop" fill="#2a1c17"><ellipse cx="-11" cy="6" rx="3.600" ry="4.800"/><ellipse cx="11" cy="6" rx="3.600" ry="4.800"/></g><circle cx="-9.800" cy="4" r="1.400" fill="#fff"/><circle cx="12.200" cy="4" r="1.400" fill="#fff"/>
    <g fill="#ff8f7d" opacity=".55"><ellipse cx="-19" cy="14" rx="5" ry="3.200"/><ellipse cx="19" cy="14" rx="5" ry="3.200"/></g>${kieu === 'gia' ? `<path fill="${toc}" d="M-24 12Q0 24 24 12 22 44 0 50-22 44-24 12zM-18-4q7-5 13 0M5-4q6-5 13 0" stroke="${toc}" stroke-width="3"/>` : ''}<path fill="#b8382f" d="M-6 15q6 2 12 0-1 7-6 7t-6-7z"/>${doi}`;
}
// Ban than (o the cau do, hop thoai)
const nguoi = (p, lop = '') => `<svg class="nguoi ${lop}" viewBox="-58 -66 116 132" aria-hidden="true"><path fill="${p.ao}" d="M-46 68C-46 40-24 32 0 32s46 8 46 36z"/><path fill="${p.da || '#ffd8b5'}" d="M-9 26H9v8Q0 42-9 34z"/><path fill="#fff" opacity=".85" d="M-12 33 0 46l12-13 5 3L0 56-17 36z"/>${mat(p)}</svg>`;
// Gau truc: ban cung toa
const BAN = `<svg class="nguoi" viewBox="0 0 64 64" aria-hidden="true">${HINH.cd}</svg>`;
const emDang = () => ({ ...(DANG[TD.nv.n] || DANG.nu), mu: (MU[TD.nv.m] || MU[0])[0] });
// Ca nguoi deo ba lo (ban do, san ga). Goc toa do o bung.
const khach = (x, y, s = 1) => { const p = emDang(); return `<g class="khach-di" transform="translate(${x} ${y}) scale(${s})"><ellipse cy="64" rx="24" ry="5" fill="#000" opacity=".14"/><rect x="-25" y="2" width="18" height="34" rx="7" fill="#1f9d57"/><path stroke="#17323b" stroke-width="9" stroke-linecap="round" d="M-7 44v16M7 44v16"/><path fill="${p.ao}" d="M-13 2h26l7 45h-40z"/><path stroke="#fff" opacity=".6" stroke-width="3" d="M-8 3v18M8 3v18"/><g class="vay"><path stroke="#ffd8b5" stroke-width="8" stroke-linecap="round" d="M14 12 33-8"/></g><g transform="translate(0 -19) scale(.66)">${mat(p)}</g></g>`; };
// Nguoi noi cau do o tung noi (Tay An, Thanh Do da co tuong va gau truc)
const DAN = {
  bj: { toc: '#2b1d16', ao: '#d88a2a', kieu: 'ngan', mu: 'tho' }, sh: { toc: '#2a1c17', ao: '#2c3f75', kieu: 'dai', mu: 'tau' }, cq: { toc: '#1f1713', ao: '#8e2f35', kieu: 'bui' },
  hz: { toc: '#eef0ee', ao: '#2f8f80', kieu: 'gia' }, gl: { toc: '#2b1d16', ao: '#2f6f8f', kieu: 'ngan', mu: 'nonla', da: '#f3c79c' }, yn: { toc: '#2a1c17', ao: '#c73a84', kieu: 'dai', mu: 'hoa' },
  hb: { toc: '#4a2d1a', ao: '#2f6fde', kieu: 'bim', mu: 'len' }, gz: { toc: '#2b1d16', ao: '#f5f1e6', kieu: 'ngan', mu: 'bep' }
};

// ---------- HAT BAY trong canh (hoa roi, la, tuyet, dom sang) ----------
const HAT = {
  bj: ['<path fill="#e2622a" d="M10 1l2 5 6-1-4 4 3 5-6-2-1 6-1-6-6 2 3-5-4-4 6 1z"/>', 8], yn: ['<path fill="#f26aa5" d="M10 2c6 3 6 12 0 16C4 14 4 5 10 2z"/>', 12], hz: ['<path fill="#f7a7c0" d="M10 2c6 3 6 12 0 16C4 14 4 5 10 2z"/>', 12],
  gl: ['<path fill="#f0b23c" d="M10 4a3 3 0 0 1 3 4 3 3 0 0 1-1 5 3 3 0 0 1-5-1 3 3 0 0 1 0-5 3 3 0 0 1 3-3z"/>', 10], cd: ['<path fill="#5fae4e" d="M2 10q8-7 16 0-8 7-16 0z"/>', 10], hb: ['<circle cx="10" cy="10" r="6" fill="#fff"/>', 26],
  xa: ['<circle cx="10" cy="10" r="4" fill="#e9c489"/>', 10], sh: ['<circle cx="10" cy="10" r="4" fill="#ffe79a"/>', 12], cq: ['<circle cx="10" cy="10" r="5" fill="#ffb35c"/>', 14], gz: ['<path fill="#e8452c" d="M10 2c6 3 6 12 0 16C4 14 4 5 10 2z"/>', 8]
};
const hatBay = id => { const h = HAT[id]; if (!h || it) return ''; const len = /sh|cq/.test(id); return `<div class="hat${len ? ' len' : ''}" aria-hidden="true">${Array.from({ length: h[1] }, (_, i) => `<svg viewBox="0 0 20 20" style="left:${(i * 61 + 7) % 100}%;width:${8 + i * 7 % 11}px;animation-duration:${9 + i * 5 % 9}s;animation-delay:-${i * 3.7 % 15}s;--x:${(i % 5 - 2) * 34}px">${h[0]}</svg>`).join('')}</div>`; };
