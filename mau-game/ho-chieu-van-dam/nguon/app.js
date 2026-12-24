// ============ KHUNG GAME: luu tien do, am thanh, ban do, diem den, dong dau, ho chieu ============
const $ = s => document.querySelector(s);
// Tren web: moi tai khoan mot ho chieu rieng (may dung chung khong lan nhau); khach dung khoa chung
const KHOA_KHACH = 'ho-chieu-van-dam-v1', TK = (() => { try { const a = WEB && JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token && a.user && a.user.id ? a : null; } catch (e) { return null; } })();
const KHOA = KHOA_KHACH + (TK ? ':' + TK.user.id : '');
const main = $('main');
let TD = { v: 1, den: {}, duong: [], nghe: {}, am: true, nhac: true, nh2: true, batDau: false, goi: 2, nv: { n: 'nu', m: 0 } };
try { const c = JSON.parse(localStorage.getItem(KHOA)); if (c && c.v === 1) { if (!c.nh2) { c.nhac = true; c.nh2 = true; } TD = { ...TD, ...c }; } } catch (e) { /* trinh duyet chan luu: van choi duoc */ }
// dot: so lan xoa hanh trinh cua tai khoan · cho: con dau chua gui duoc len tai khoan (mat mang)
document.body.dataset.goi = TD.goi;
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(TD)); } catch (e) { /* bo qua */ } };
const soDen = () => NOI.filter(n => TD.den[n.id]).length;
const tongDam = () => NOI.reduce((s, n) => s + (TD.den[n.id]?.dam || 0), 0);
const hieu = d => HIEU.filter(h => d >= h[0]).pop()[1];
const soVN = n => n.toLocaleString('vi-VN');
// Hieu ung chuyen dong luon bat (nhieu may Windows tat hoat anh san cho nhe may); ai chong mat thi tat bang nut trong ho chieu
let it = !!TD.tinh; document.body.classList.toggle('tinh', it);

// am thanh + nhac nen: nhac.js
let giong = null, daBaoGiong = false;
const timGiong = () => { try { const v = speechSynthesis.getVoices(); giong = v.find(x => /^zh[-_]CN/i.test(x.lang)) || v.find(x => /^(zh|cmn)/i.test(x.lang)) || null; } catch (e) { /* khong ho tro */ } };
timGiong(); try { speechSynthesis.addEventListener('voiceschanged', timGiong); } catch (e) { /* bo qua */ }
function noi(t, bamTay) {
  if (!TD.am) { if (bamTay) bao('Âm thanh đang tắt. Bật lại ở góc trên nhé!'); return; }
  AM.nhuong(1 + t.length * .32);
  if (WEB && window.DocZh) { DocZh.doc(t, { m: t.length < 5 ? 'tu' : 'cau' }); return; } // giong doc chung cua web (nghe duoc ca tren iPhone)
  try { if (!giong) timGiong(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; if (giong) u.voice = giong; else if (bamTay && !daBaoGiong) { daBaoGiong = true; bao('Máy này có thể chưa cài giọng đọc tiếng Trung.'); } u.rate = .85; speechSynthesis.speak(u); } catch (e) { /* bo qua */ }
}

// ---------- tien ich ----------
const I = {
  loa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500q3 3.500 0 7M19 6q5 6 0 12"/></svg>',
  nhac: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="17.500" cy="16" r="2.500" fill="currentColor"/></svg>',
  hc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="2.500" width="16" height="19" rx="2.500"/><circle cx="12" cy="10" r="4"/><path d="M8.500 17.500h7M8 10h8"/></svg>',
  ve: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l-7 7 7 7"/></svg>',
  sao: '<path d="m12 2 3 6.600 7.200.8-5.400 4.800 1.600 7.100L12 17.600l-6.400 3.700 1.600-7.100L1.800 9.400 9 8.600z"/>'
};
I.phim = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.500v15a1 1 0 0 0 1.500.900l12-7.500a1 1 0 0 0 0-1.800l-12-7.500A1 1 0 0 0 7 4.500z"/></svg>';
const sao = n => `<div class="sao" role="img" aria-label="${n} trên 3 sao">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'co' : ''}">${I.sao}</svg>`).join('')}</div>`;
const loa = t => `<button class="loa" data-noi="${t}" aria-label="Nghe ${t}">${I.loa}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-noi]'); if (b) noi(b.dataset.noi, true); });
// tu [zh, py, nghia] em tra loi (cau hoi tren tau, cau nghe): tren web ghi vao lich on cua trang chu (nho-tu.js) —
// tu da co trong lich thi sai lui hop / dung len hop; tu chua co chi vao kho "Cau lop hay sai" cua co
const nhoTu = (t, ok) => { if (WEB && window.NhoTu && t && t[0]) { try { NhoTu.ghi({ zh: t[0].replace(/…/g, ''), py: t[1] || '', vn: t[2] || '' }, ok); } catch (e) { /* bo qua */ } } };
function rung(el) { el.classList.remove('rung-lac'); void el.offsetWidth; el.classList.add('rung-lac'); }
let henBao = 0;
function bao(html) { document.querySelector('.bao')?.remove(); const d = document.createElement('div'); d.className = 'bao'; d.setAttribute('role', 'status'); d.innerHTML = html; document.body.append(d); clearTimeout(henBao); henBao = setTimeout(() => d.remove(), 2600); }
document.addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && i.closest('.anh')) { i.nextElementSibling?.remove(); i.remove(); } }, true);
// anh that + ten tac gia; anh loi -> tu lui ve hinh ve
function anh(id, lop = '', hinh) {
  const a = ANH[id];
  return `<div class="anh ${lop}"><svg viewBox="0 0 64 64" aria-hidden="true">${hinh}</svg>${a ? `<img src="${a.src}" alt="${a.alt}"><a class="nguon" href="${a.trang}" target="_blank" rel="noopener">Ảnh: ${a.tg} · ${a.gp}</a>` : ''}</div>`;
}
function dau(n, ngay, lop = 'dau') {
  const id = 'v' + n.id + lop;
  return `<svg class="${lop}" viewBox="0 0 200 200" role="img" aria-label="Dấu ${n.vi}"><defs><path id="${id}" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0"/></defs><g fill="none" stroke="${n.mau}"><circle cx="100" cy="100" r="94" stroke-width="6"/><circle cx="100" cy="100" r="62" stroke-width="3"/></g><text font-size="17" font-weight="700" fill="${n.mau}" letter-spacing="1.500" font-family="Be Vietnam Pro,sans-serif"><textPath href="#${id}" startOffset="25%" text-anchor="middle">${n.vi.toUpperCase()}</textPath></text><text x="100" y="185" text-anchor="middle" font-size="14" font-weight="700" fill="${n.mau}" font-family="Be Vietnam Pro,sans-serif" dy="-8">${ngay}</text><svg x="66" y="48" width="68" height="68" viewBox="0 0 64 64">${HINH[n.id]}</svg><text x="100" y="146" text-anchor="middle" font-size="${n.zh.length > 2 ? 25 : 30}" font-weight="700" fill="${n.mau}" font-family="Noto Serif SC,serif">${n.zh}</text></svg>`;
}
const ngayVN = t => { const d = new Date(t); return [d.getDate(), d.getMonth() + 1, d.getFullYear()].map(x => String(x).padStart(2, '0')).join('.'); };
function man(id, html) { document.body.classList.remove('dang-mo'); main.innerHTML = `<section class="man" id="${id}">${html}</section>`; return $('#' + id); }
function thanhTren() {
  $('.tren').innerHTML = `${WEB ? `<a class="tron" href="/vui-hoc" aria-label="Về trang Vui học">${I.ve}</a>` : ''}<button class="ten" data-ve>Hộ Chiếu Vạn Dặm<small>万里行</small></button><div class="dam" title="Mỗi nơi tối đa 1.000 dặm"><b>${soVN(tongDam())}</b><small>/ 10.000</small> dặm</div>
    <button class="tron" id="nutAm" aria-pressed="${TD.am}" aria-label="Âm thanh và giọng đọc">${I.loa}</button><button class="tron" id="nutNhac" aria-pressed="${TD.nhac}" aria-label="Nhạc nền">${I.nhac}</button>
    <button class="tron hc" id="nutHC" aria-label="Mở hộ chiếu">${I.hc}<span>Hộ chiếu</span></button>`;
  $('#nutAm').onclick = () => { TD.am = !TD.am; if (!TD.am) try { if (WEB && window.DocZh) DocZh.dung(); speechSynthesis.cancel(); } catch (e) { /* bo qua */ } luu(); thanhTren(); AM.bam(); };
  $('#nutNhac').onclick = () => { TD.nhac = !TD.nhac; luu(); thanhTren(); AM.nen(); };
  $('#nutHC').onclick = () => { AM.bam(); roiGame(moHoChieu); }; $('[data-ve]').onclick = () => { AM.bam(); roiGame(moBanDo); };
}
let dangChoi = false;
function roiGame(tiep) {
  if (!dangChoi) return tiep();
  const l = lop(`<div class="hop"><div class="trong"><h2>Rời thử thách giữa chừng?</h2><p>Phần đang chơi sẽ không được tính, em chơi lại sau cũng được.</p><div class="nut-hang"><button class="nut phu" data-x>Chơi tiếp</button><button class="nut" data-ok>Rời đi</button></div></div></div>`);
  l.querySelector('[data-ok]').onclick = () => { l.remove(); dangChoi = false; tiep(); };
}
function lop(html) {
  const l = document.createElement('div'); l.className = 'lop'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-modal', 'true'); l.innerHTML = html; document.body.append(l);
  l.addEventListener('click', e => { if (e.target === l || e.target.closest('[data-x]')) l.remove(); });
  l.addEventListener('keydown', e => { if (e.key === 'Escape') l.remove(); }); l.querySelector('.nut:not(.phu)')?.focus(); return l;
}

// ---------- canh duong tau (man mo dau va luc di duong): troi, nui, Truong Thanh, thap, cau can, tau cao toc ----------
const BA = h => [0, 1200, 2400].map(x => `<g transform="translate(${x} 0)">${h}</g>`).join(''); // 3 o giong nhau noi tiep de canh troi khong dut
function DAY(m, y, cao) { // day nui mem, khop hai dau
  const n = cao.length, w = 1200 / n, P = i => [i * w, y - cao[(i + n) % n]], G = i => { const a = P(i), b = P(i + 1); return (a[0] + b[0]) / 2 + ' ' + (a[1] + b[1]) / 2; };
  let d = 'M' + G(-1); for (let i = 0; i < n; i++) d += `Q${P(i).join(' ')} ${G(i)}`; return `<path fill="${m}" d="${d}L${1200 - w / 2 + 1} 700L${-w / 2} 700z"/>`;
}
const VONG_LAU = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#c79b66" d="M-22-40h44l4 46h-52z"/><path fill="#a97c4c" d="M-28-52h8v8h8v-8h8v8h8v-8h8v8h8v-8h8v14h-56z"/><path fill="#6d4a2b" d="M-11-28h8v11h-8zM5-28h8v11H5z"/></g>`;
const THAP = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 1, 2, 3, 4].map(i => { const w = 46 - i * 7, h = -i * 34; return `<path fill="#fff1d8" d="M${-w * .62} ${h}h${w * 1.24}v-26h${-w * 1.24}z"/><path fill="#8c3b2a" d="M${-w * .12} ${h}h${w * .24}v-15h${-w * .24}z"/><path fill="#c9483a" d="M${-w} ${h - 22}q${w * .5}-2 ${w * .6}-14h${w * .8}q${w * .1} 12 ${w * .6} 14q${-w} 6 ${-w * 2} 0z"/>`; }).join('')}<path stroke="#e0aa3e" stroke-width="4" stroke-linecap="round" d="M0-172v-24"/><circle cy="-186" r="5" fill="#e0aa3e"/></g>`;
const NHA = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#fffaf0" d="M0 0v-34h46V0zM44 0v-46h38V0z"/><path fill="#3d4c55" d="M-7-32q10-2 14-12h32q4 10 14 12zM38-44q9-2 12-12h26q4 10 13 12z"/><path fill="#8a5a3c" d="M18 0v-18h11V0z"/><path fill="#c9dfe2" d="M56-30h14v11H56z"/></g>`;
const CAY = (x, y, s, hoa) => `<g transform="translate(${x} ${y}) scale(${s})"><path stroke="#7a4f2a" stroke-width="9" stroke-linecap="round" d="M0 0v-44M0-26l16-18"/><g fill="${hoa ? '#f59ab9' : '#3f9a5f'}"><circle cx="-20" cy="-58" r="23"/><circle cx="21" cy="-60" r="24"/><circle cy="-80" r="27"/></g><g fill="${hoa ? '#ffc6d8' : '#63b77a'}"><circle cx="-12" cy="-74" r="12"/><circle cx="13" cy="-86" r="11"/></g></g>`;
const MAY = (x, y, s, o = .9) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}" d="M0 30c-26 0-26-32 2-32C4-26 44-32 54-8c14-16 44-8 42 14 24 0 24 24 0 24z"/>`;
const TAU = () => `<ellipse cx="430" cy="96" rx="440" ry="7" fill="#000" opacity=".14"/><path fill="#fffdf8" d="M-40 0h735c74 0 134 24 174 64 8 9 3 24-9 24H-40z"/><path fill="#e9e2d6" d="M-40 0h735q22 0 42 3l-777 5z"/><path fill="#d8343a" d="M-40 58h904l5 6c8 9 3 24-9 24H-40z"/><path fill="#ffc83d" d="M-40 54h900l4 5H-40z"/><path fill="#17323b" d="M742 14c36 8 66 24 88 38h-78c-8 0-12-4-12-10z"/><path fill="#4f7d92" d="M752 19c22 6 42 16 58 26h-12c-16-10-32-18-48-21z"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${22 + i * 76}" y="13" width="54" height="33" rx="9" fill="#8fdbe8"/><path fill="#fff" opacity=".4" d="M${32 + i * 76} 13h12l-14 33h-8v-10z"/>`).join('')}<svg x="405" y="13" width="48" height="33" viewBox="-62 -58 124 85">${mat(emDang())}</svg><svg x="481" y="13" width="48" height="33" viewBox="4 4 56 38.500">${HINH.cd}</svg><circle cx="850" cy="68" r="5" fill="#fff3b0"/>`;
const DEN_LONG = (x, d, s = 1) => `<g class="den-long" style="animation-delay:-${x % 7 * .6}s;transform-origin:${x}px 0"><path stroke="#a8552f" stroke-width="3" d="M${x} 0v${d}"/><g transform="translate(${x} ${d}) scale(${s})"><path fill="#e8a92e" d="M-13 0h26v7h-26zM-13 47h26v7h-26z"/><ellipse cy="27" rx="32" ry="23" fill="#dc3a2f"/><path d="M-12 5q-12 22 0 44M12 5q12 22 0 44M0 4v46" stroke="#ff9d7c" stroke-width="2.500" fill="none"/><path stroke="#e8a92e" stroke-width="2.500" d="M-5 54v18M0 54v24M5 54v18"/></g></g>`;
const canh = (dong, tau) => `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="troi" x2="0" y2="1"><stop stop-color="#6cc3e4"/><stop offset=".5" stop-color="#bfe8ea"/><stop offset=".78" stop-color="#ffe9c6"/></linearGradient><linearGradient id="suong" x2="0" y2="1"><stop stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".75"/></linearGradient></defs><path fill="url(#troi)" d="M0-600h1200V700H0z"/>
  <circle cx="770" cy="215" r="118" fill="#fff" opacity=".25"/><circle cx="770" cy="215" r="82" fill="#ffd970"/>
  <g class="may-bay">${BA(MAY(120, 120, 1.3) + MAY(520, 70, .9, .8) + MAY(880, 150, 1.5) + MAY(330, 240, 1, .7))}</g>
  <g class="${dong ? 'nui1' : ''}">${BA(DAY('#9ed3cf', 480, [90, 210, 130, 260, 120, 190, 80, 230, 140, 180]))}</g><path fill="url(#suong)" d="M0 330h1200v150H0z"/>
  <g class="${dong ? 'nui2' : ''}">${BA(DAY('#5fb3a0', 545, [60, 150, 110, 170, 70, 120, 160, 90]) + '<g fill="none"><path stroke="#c79b66" stroke-width="17" d="M-10 462C90 400 150 372 250 430S440 366 520 420s120 88 240 170"/><path stroke="#e2bd8a" stroke-width="5" stroke-dasharray="9 6" d="M-10 452C90 390 150 362 250 420S440 356 520 410s120 88 240 170"/></g>' + VONG_LAU(150, 404, 1) + VONG_LAU(425, 396, 1.15) + THAP(900, 470, .95))}</g><path fill="url(#suong)" d="M0 440h1200v110H0z" opacity=".7"/>
  <g class="${dong ? 'nui3' : ''}">${BA(DAY('#86c777', 575, [30, 58, 36, 66, 28, 52, 40, 60]) + NHA(60, 545, 1.1) + NHA(560, 540, 1) + NHA(700, 552, .8) + NHA(1010, 545, 1.15))}</g>
  <path fill="#78bd69" d="M0 570h1200v130H0z"/><g class="${dong ? 'cay' : ''}">${BA(CAY(70, 600, .95, 1) + CAY(230, 606, .8) + CAY(400, 600, 1.05, 1) + CAY(560, 606, .85) + CAY(730, 600, 1, 1) + CAY(900, 606, .85) + CAY(1080, 600, 1.05, 1) + [0, 1, 2, 3, 4, 5].map(i => `<path fill="#cfc3ac" d="M${i * 200 + 80} 640h34v70h-34z"/>`).join(''))}</g>
  <path fill="#efe7d8" d="M0 622h1200v22H0z"/><path fill="#d5c8b0" d="M0 640h1200v8H0z"/><path stroke="#8b98a0" stroke-width="5" d="M0 620h1200"/><g class="${dong ? 'doan-tau' : ''}"><g transform="translate(${tau} 528)">${TAU()}</g></g></svg>`;

// ---------- mo dau ----------
const chonVai = () => `<div class="chon-vai" role="group" aria-label="Chọn nhân vật">${[['nu', 'Bạn nữ'], ['nam', 'Bạn nam']].map(([k, t]) => `<button data-vai="${k}" aria-pressed="${TD.nv.n === k}">${nguoi({ ...DANG[k], mu: emDang().mu })}<span>${t}</span></button>`).join('')}</div>`;
function moDau() {
  AM.nen('banDo');
  const o = man('mo', canh(false, 170) + `${['', ' phai'].map(x => `<svg class="day-den${x}" viewBox="0 0 220 190" aria-hidden="true">${DEN_LONG(56, 46, 1.1)}${DEN_LONG(158, 14, .8)}</svg>`).join('')}<div class="mo-chu"><h1>Hộ Chiếu<br>Vạn Dặm</h1><span class="con-dau zh">万里行</span><p>Đi một ngày đàng, học một sàng chữ!</p>${chonVai()}<button class="nut" id="batDau">${soDen() ? 'Đi tiếp hành trình' : 'Lên đường nào!'}</button></div>`);
  document.body.classList.add('dang-mo');
  const veKhach = () => { o.querySelector('.mo-khach')?.remove(); o.insertAdjacentHTML('beforeend', `<svg class="mo-khach" viewBox="-56 -64 112 136" aria-hidden="true">${khach(0, 0, 1)}</svg>`); }; veKhach();
  o.querySelector('.chon-vai').onclick = e => { const b = e.target.closest('[data-vai]'); if (!b) return; TD.nv = { ...TD.nv, n: b.dataset.vai }; luu(); AM.bam(); o.querySelectorAll('[data-vai]').forEach(x => x.setAttribute('aria-pressed', x === b)); veKhach(); };
  $('#batDau').onclick = () => { AM.dung(); const lanDau = !TD.batDau; TD.batDau = true; luu(); moBanDo(); if (lanDau) bao('Chọn một nơi trên bản đồ để mua vé tàu nhé!'); };
}

// ---------- ban do ----------
function moBanDo() {
  dangChoi = false; thanhTren(); AM.nen('banDo');
  const daTinh = new Set(NOI.filter(n => TD.den[n.id]).map(n => n.tinh)), N = Object.fromEntries(NOI.map(n => [n.id, n])), coTinh = Object.fromEntries(NOI.map(n => [n.tinh, n]));
  const dg = TD.duong.map(i => N[i]).filter(Boolean), cuoi = dg[dg.length - 1];
  const path = dg.map((n, i) => { if (!i) return `M${n.x} ${n.y}`; const a = dg[i - 1], mx = (a.x + n.x) / 2 + (n.y - a.y) * .16, my = (a.y + n.y) / 2 - (n.x - a.x) * .16; return `Q${mx} ${my} ${n.x} ${n.y}`; }).join('');
  const o = man('banDo', `<div class="cuon"><svg viewBox="0 0 ${BAN_DO.W} ${BAN_DO.H}" role="group" aria-label="Bản đồ các tỉnh thành Trung Quốc">
    <g class="bong" transform="translate(5 9)">${BAN_DO.P.map(p => `<path d="${p[1]}"/>`).join('')}</g>
    ${BAN_DO.P.map((p, i) => `<path class="tinh m${i % 4}${coTinh[p[0]] ? ' co' : ''}${daTinh.has(p[0]) ? ' da' : ''}" style="--m:${coTinh[p[0]]?.mau || ''}" data-t="${p[0]}" d="${p[1]}"/>`).join('')}
    ${VE_BAN_DO}<path class="duong" d="${path}"/>
    ${NOI.map(n => `<path class="noi-day" d="M${n.x} ${n.y}L${n.nx} ${n.ny}"/><circle cx="${n.x}" cy="${n.y}" r="5" fill="${n.mau}" stroke="#fff" stroke-width="2"/>`).join('')}
    ${NOI.map(n => `<g class="ghim ${TD.den[n.id] ? 'da' : 'moi'}" style="--m:${n.mau}" data-id="${n.id}" tabindex="0" role="button" aria-label="${n.vi}, ${TD.den[n.id] ? 'đã đi' : 'chưa đi'}"><circle class="vongsong" cx="${n.nx}" cy="${n.ny}" r="28"/><g class="than"><circle class="nen" cx="${n.nx}" cy="${n.ny}" r="28"/><svg x="${n.nx - 20}" y="${n.ny - 20}" width="40" height="40" viewBox="0 0 64 64">${HINH[n.id]}</svg>${TD.den[n.id] ? `<circle cx="${n.nx + 21}" cy="${n.ny - 21}" r="11" fill="#1f9d57" stroke="#fff" stroke-width="2.500"/><path d="M${n.nx + 16} ${n.ny - 21}l4 4 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : ''}</g>${nhanGhim(n)}</g>`).join('')}
    ${cuoi ? khach(cuoi.x, cuoi.y - 36, .55) : ''}</svg></div>
    <div class="dai"><p>Đã đi <b>${soDen()}/${NOI.length}</b> nơi · ${hieu(tongDam())}</p><div class="ve-ds">${NOI.map(n => { const d = TD.den[n.id]; return `<button data-id="${n.id}" class="${d ? 'da' : ''}"><img src="${ANH[n.id].nho}" alt="" width="84" height="84" loading="lazy"><span><b>${n.zh}</b><small class="py">${n.py}</small><small>${n.vi}</small></span><em>${d ? '★'.repeat(d.sao) : 'Chưa đi'}</em></button>`; }).join('')}</div></div>`);
  const cuon = o.querySelector('.cuon'), svg = cuon.firstElementChild;
  const co = () => { if (!svg.isConnected) return removeEventListener('resize', co); const w = Math.max(720, Math.min(cuon.clientWidth, cuon.clientHeight * BAN_DO.W / BAN_DO.H)); svg.style.width = w + 'px'; svg.style.height = w * BAN_DO.H / BAN_DO.W + 'px'; };
  co(); addEventListener('resize', co);
  const tl = svg.clientWidth / BAN_DO.W, tam = cuoi || { x: 720, y: 520 };
  cuon.scrollLeft = tam.x * tl - cuon.clientWidth / 2; cuon.scrollTop = tam.y * tl - cuon.clientHeight / 2;
  o.onclick = e => {
    const g = e.target.closest('[data-id]'); if (g) { AM.bam(); return moVe(N[g.dataset.id]); }
    const t = e.target.closest('[data-t]'); if (t) { const n = coTinh[t.dataset.t]; AM.bam(); if (n) return moVe(n); const [zh, py, vi] = TINH[t.dataset.t]; noi(zh); bao(`<span class="zh">${zh}</span> ${py} · ${vi}<br><small>Chặng này sẽ mở sau</small>`); }
  };
  o.onkeydown = e => { const g = e.target.closest('.ghim'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); moVe(N[g.dataset.id]); } };
}
// Nhan ten duoi ghim: chu Han + pinyin tren mot the trang
function nhanGhim(n) {
  const w = Math.max(n.zh.length * 25, n.py.length * 9.4) + 20;
  return `<rect class="nhan-ghim" x="${n.nx - w / 2}" y="${n.ny + 24}" width="${w}" height="51" rx="13"/><text class="chu" x="${n.nx}" y="${n.ny + 49}">${n.zh}</text><text class="py" x="${n.nx}" y="${n.ny + 67}">${n.py}</text>`;
}
function moVe(n) {
  const d = TD.den[n.id];
  const l = lop(`<div class="hop" style="--m:${n.mau}">${anh(n.id, '', HINH[n.id])}<div class="trong"><div class="ten-noi"><span class="zh">${n.zh}</span><div><b>${n.vi}</b><span>${n.py}</span></div>${loa(n.zh)}</div><p>${chuRu(n.nghia)}</p>${d ? `<p><b>Đã đi ngày ${ngayVN(d.luc)}</b> · ${d.dam} dặm ${'★'.repeat(d.sao)}</p>` : ''}<div class="nut-hang"><button class="nut phu" data-x>Để sau</button><button class="nut" data-di>${d ? 'Đi lại lần nữa' : 'Lên tàu'}</button></div></div></div>`);
  noi(n.zh); l.querySelector('[data-di]').onclick = () => { l.remove(); diTau(n); };
}

// ---------- di tau: ban cung toa do 1 tu da hoc (tu chuyen thu hai), trong luc do phim cua noi den duoc tai truoc ----------
const tuHoc = n => n.tu.filter(t => !/…/.test(t[0]));
function diTau(n) {
  const tu = NOI.find(x => x.id === TD.duong[TD.duong.length - 1]), v = taiPhim(n), biet = NOI.filter(x => TD.den[x.id]).flatMap(tuHoc);
  const hoi = biet.length > 3 ? tron(biet)[0] : null, dap = hoi && tron([hoi, ...tron(biet.filter(x => x[2] !== hoi[2] && x[0] !== hoi[0])).slice(0, 2)]);
  const o = man('tau', canh(true, 170) + `<div class="ve-tau"><div><span class="zh">${tu && tu !== n ? tu.zh : '越南'}</span><small>${tu && tu !== n ? tu.py : 'Yuènán'}</small>${tu && tu !== n ? tu.vi : 'Việt Nam'}</div><i></i><div><span class="zh">${n.zh}</span><small>${n.py}</small>${n.vi}</div></div>${hoi ? `<div class="ban-toa">${BAN}<div class="loi"><p>Bạn cùng toa hỏi em:</p><div class="de-zh">${oTu(hoi[0], hoi[1], '').replace(/<small class="ng">.*?<\/small>/, '')}${loa(hoi[0])}</div><div class="ba">${dap.map(x => `<button data-d="${x === hoi ? 1 : 0}">${x[2]}</button>`).join('')}</div><button class="bo-qua">Bỏ qua, xuống tàu</button></div></div>` : ''}`);
  AM.tau(); let xong = false; const toi = () => { if (xong || !o.isConnected) return; xong = true; o.classList.add('di'); setTimeout(() => o.isConnected && moPhim(n, v), it ? 0 : 520); };
  if (!hoi) { o.onclick = toi; setTimeout(toi, it ? 900 : 2300); return; }
  setTimeout(() => o.isConnected && noi(hoi[0]), 900);
  o.querySelector('.bo-qua').onclick = toi;
  o.querySelector('.ba').onclick = e => {
    const b = e.target.closest('[data-d]'); if (!b || xong) return; const ok = b.dataset.d === '1'; ok ? AM.dung() : AM.sai(); o.querySelector('.ba').onclick = null; nhoTu(hoi, ok);
    if (!ok) b.classList.add('sai'); o.querySelector('[data-d="1"]').classList.add('dung'); o.querySelector('.loi p').innerHTML = ok ? 'Giỏi quá, em nhớ lâu thật!' : `Không sao, ${chuRu(hoi[0])} là “${hoi[2]}” nhé.`; o.querySelector('.bo-qua').textContent = 'Xuống tàu'; setTimeout(toi, ok ? 1500 : 2600);
  };
}

// ---------- phim gioi thieu: 4 canh, moi canh 1 cau de; phim loi / mang yeu / ban 1 file -> chieu anh voi cung phu de ----------
function taiPhim(n) {
  if (!WEB || navigator.connection?.saveData) return null;
  const v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto'; v.disablePictureInPicture = true; v.src = `/video/ho-chieu/${n.id}.mp4`; v.load(); return v;
}
function moPhim(n, v, xemLai) {
  const p = PHIM[n.id], SO = p.ds.length; let i = -1, hen = 0, kieu = v ? 'phim' : 'anh', het = false; AM.nen('hoc'); AM.ga();
  const o = man('phim', `<div class="rap"><div class="khung-phim" style="background-image:url('${ANH[n.id].src}')"><div class="chieu"></div><div class="ten-phim"><span class="zh">${n.zh}</span><b>${n.py} · ${n.vi}</b></div><button class="phat" aria-label="Phát phim" hidden>${I.phim}</button></div><ol class="tua">${p.ds.map(() => '<li><i></i></li>').join('')}</ol><div class="phu-de"></div></div><div class="chan"><button class="nut phu" data-lai hidden>Xem lại</button><button class="nut phu" data-t>${xemLai ? 'Đóng phim' : 'Bỏ qua phim'}</button></div>`);
  o.style.setProperty('--m', n.mau);
  const khung = o.querySelector('.chieu'), pd = o.querySelector('.phu-de'), phat = o.querySelector('.phat'), lai = o.querySelector('[data-lai]'), di = o.querySelector('[data-t]'), tua = o.querySelectorAll('.tua li');
  const nguon = `<small class="nguon-phim">${kieu === 'phim' ? `Cảnh quay: ${p.tg} · ${p.gp ? `<a href="https://commons.wikimedia.org/wiki/File:Ice_and_Snow_World-Sculpture_Festival_1.webm" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" target="_blank" rel="noopener">${p.gp}</a>, đã cắt ghép` : 'Pexels'}` : `Ảnh: ${ANH[n.id].tg} · ${ANH[n.id].gp}`}</small>`;
  const doi = j => { if (j === i || j >= SO || het) return; i = j; const [zh, vi] = p.ds[j]; pd.innerHTML = `<div class="dong-zh">${chuCau(zh)}${loa(zh)}</div><p>${vi}</p>`; tua.forEach((x, k) => { x.className = k < j ? 'qua' : k === j ? 'nay' : ''; }); noi(zh); };
  const dung = () => {
    if (het) return; het = true; clearInterval(hen); tua.forEach(x => { x.className = 'qua'; });
    pd.innerHTML = `<p class="het">Chạm từng câu để nghe lại</p><div class="ds-cau">${p.ds.map(([zh, vi]) => `<button data-noi="${zh}"><span>${chuRu(zh)}</span><small>${vi}</small></button>`).join('')}</div>${nguon}`;
    lai.hidden = false; di.className = 'nut'; di.textContent = xemLai ? 'Xong' : 'Khám phá thôi!'; o.querySelector('.rap').classList.add('xong'); o.querySelector('.rap').scrollTop = 0;
  };
  const chieuAnh = () => { kieu = 'anh'; clearInterval(hen); v = null; phat.hidden = true; let j = 0; const c = () => { if (!o.isConnected || het) return clearInterval(hen); if (j >= SO) return dung(); khung.innerHTML = `<img class="k${j % 4}" src="${ANH[n.id].src}" alt="${ANH[n.id].alt}">`; doi(j++); }; c(); hen = setInterval(c, GIAY_CANH * 1000); };
  const chay = () => {
    het = false; i = -1; o.querySelector('.rap').classList.remove('xong'); lai.hidden = true; di.className = 'nut phu'; di.textContent = xemLai ? 'Đóng phim' : 'Bỏ qua phim'; if (!v) return chieuAnh();
    pd.innerHTML = '<p class="het">Đang mở phim…</p>'; try { v.currentTime = 0; } catch (e) { /* chua tai xong */ }
    v.play().catch(() => { if (v && o.isConnected && v.paused) { phat.hidden = false; doi(0); } });
  };
  if (v) {
    khung.append(v); v.addEventListener('error', () => o.isConnected && kieu === 'phim' && chieuAnh()); v.addEventListener('ended', dung);
    v.addEventListener('timeupdate', () => { if (!v || het || v.paused) return; doi(Math.min(SO - 1, v.currentTime / GIAY_CANH | 0)); }); v.addEventListener('playing', () => { phat.hidden = true; }); if (v.error) chieuAnh();
    setTimeout(() => { if (o.isConnected && v && !het && v.currentTime === 0 && v.readyState < 3 && phat.hidden) chieuAnh(); }, 9000); // mang qua yeu
    o.querySelector('.khung-phim').onclick = () => { if (!v || het) return; if (v.paused) v.play().catch(() => {}); else { v.pause(); phat.hidden = false; } };
  }
  lai.onclick = () => { AM.bam(); chay(); }; di.onclick = () => { AM.bam(); clearInterval(hen); het = true; if (v) v.pause(); moNoi(n, 0); };
  if (v && v.error) return; chay();
}

// ---------- diem den: Ngam canh -> Nem mon -> Hoc tu ----------
const BUOC = ['Ngắm cảnh', 'Nếm món', 'Học từ', 'Thử thách', 'Hỏi nhanh'];
const buocHtml = b => `<ol>${BUOC.map((t, i) => `<li class="${i < b ? 'qua' : i === b ? 'nay' : ''}"${i === b ? ' aria-current="step"' : ''}>${t}</li>`).join('')}</ol>`;
const MON_HINH = '<path fill="#fff" d="M6 30h52c0 16-10 26-26 26S6 46 6 30z"/><path d="M22 22q-4-6 0-12M32 22q-4-6 0-12M42 22q-4-6 0-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path fill="#d8343a" d="M8 36h48l-2 5H10z"/>';
function moNoi(n, b) {
  const [mz, mp, mv, mt] = n.mon;
  const trang = [
    () => `<div class="trang">${anh(n.id, '', HINH[n.id]).replace(/<\/div>$/, `<button class="xem-phim">${I.phim}Xem phim</button></div>`)}<div class="chu"><div class="ten-noi"><span class="zh">${n.zh}</span><div><b>${n.vi}</b><span>${n.py}${n.tinhVi ? ' · ' + chuRu(n.tinhVi) : ''}</span></div>${loa(n.zh)}</div><p>${chuRu(n.nghia)}</p><div class="y">${n.biet.map(x => `<p><b>${chuRu(x[0])}</b>${chuRu(x[1])}</p>`).join('')}</div></div></div>`,
    () => `<div class="trang">${anh('m_' + n.id, '', MON_HINH)}<div class="chu"><div class="ten-noi"><span class="zh">${mz}</span>${loa(mz)}<div><b>${mv}</b><span>${mp}</span></div></div><p>${chuRu(mt)}</p><div class="y"><p><b>Gọi món như người bản địa</b>${chuCau(`服务员，我要${mz}！`)}${loa(`服务员，我要${mz}！`)}</p></div></div></div>`,
    () => `<div class="trang tu-trang" style="display:block;padding:20px 16px"><h2>Hành lý từ vựng</h2><p style="margin:4px 0 14px">Chạm từng thẻ để nghe. Các từ này sẽ dùng ngay trong thử thách.</p><div class="tu-luoi">${n.tu.map(t => `<button data-tu="${t[0]}"><span class="zh">${t[0]}</span><i>${t[1]}</i><small>${t[2]}</small></button>`).join('')}</div></div>`
  ];
  const o = man('noi', `<div class="buoc"><button class="dong" aria-label="Về bản đồ">✕</button>${buocHtml(b)}</div><div class="than-noi">${trang[b]()}</div><div class="chan">${b ? '<button class="nut phu" data-l>Quay lại</button>' : ''}<button class="nut" data-t>${['Đi ăn thôi!', 'Học từ mới', 'Vào thử thách'][b]}</button></div>`);
  o.style.setProperty('--m', n.mau); AM.nen('hoc');
  const xp = o.querySelector('.xem-phim'); if (xp) xp.onclick = () => { AM.bam(); moPhim(n, taiPhim(n), true); };
  o.querySelector('.dong').onclick = () => { AM.bam(); moBanDo(); };
  o.querySelector('[data-t]').onclick = () => { AM.bam(); b < 2 ? moNoi(n, b + 1) : moChoi(n); };
  const l = o.querySelector('[data-l]'); if (l) l.onclick = () => { AM.bam(); moNoi(n, b - 1); };
  o.querySelector('.than-noi').addEventListener('click', e => { const t = e.target.closest('[data-tu]'); if (t) { noi(t.dataset.tu.replace(/…/g, '，'), true); t.classList.add('nghe'); } });
}

// ---------- thu thach + hoi nhanh ----------
function khungChoi(n, b, ten, mo) {
  const o = man('choi', `<div class="dau-choi"><div class="buoc"><button class="dong" aria-label="Rời thử thách">✕</button>${buocHtml(b)}</div><div class="ten-choi"><div><b>${ten}</b><small>${mo}</small></div><button class="goi" title="Đổi mức gợi ý"></button></div></div><div class="vach"><i></i></div><div class="san-ngoai"><div class="canh-nen">${CANH_NOI(n.id)}${hatBay(n.id)}</div><div class="san"></div></div>`); AM.nen('choi');
  const g = o.querySelector('.goi'), veG = () => { document.body.dataset.goi = TD.goi; g.innerHTML = `<span>Gợi ý</span><b>${['Chỉ chữ Hán', 'Có pinyin', 'Pinyin + nghĩa'][TD.goi]}</b>`; };
  veG(); g.onclick = () => { TD.goi = (TD.goi + 2) % 3; luu(); AM.bam(); veG(); };
  o.style.setProperty('--m', n.mau); o.querySelector('.dong').onclick = () => roiGame(moBanDo); return o;
}
// chuoi tra loi dung lien tiep: nay len roi tu mat, khong chiem cho cua tro choi
let chuoi = 0;
function tinhChuoi(o, ok) {
  chuoi = ok ? chuoi + 1 : 0; if (chuoi < 2) return; o.querySelector('.chuoi')?.remove();
  const moc = { 3: 'Vào đà rồi!', 5: 'Quá đỉnh!', 8: 'Không ai cản nổi!', 12: 'Siêu cao thủ!' }[chuoi], c = document.createElement('div'); c.className = 'chuoi' + (moc ? ' moc' : ''); c.innerHTML = `${moc ? `<b>${moc}</b> ` : ''}Đúng liên tiếp ×${chuoi}`; o.querySelector('.san-ngoai').append(c); setTimeout(() => c.remove(), moc ? 2000 : 1300); if (moc) setTimeout(AM.qua, 260);
}
function moChoi(n) {
  dangChoi = true; const o = khungChoi(n, 3, ...n.choi); let d = 0, t = 0, het = false; chuoi = 0;
  const san = o.querySelector('.san');
  const k = {
    dung: () => { d++; t++; tinhChuoi(o, true); }, sai: (w = 1) => { t += w; tinhChuoi(o, false); }, buoc: (i, m) => { o.querySelector('.vach i').style.width = i / m * 100 + '%'; },
    phan: (ok, html, tiep, doc) => phan(o, ok, html, tiep, doc), xong: () => { if (het || !o.isConnected) return; het = true; k.buoc(1, 1); setTimeout(() => o.isConnected && moHoi(n, t ? d / t : 1), 450); }
  };
  CHOI[n.id](san, k);
  const de = san.querySelector('.de'); if (de && DAN[n.id]) { de.insertAdjacentHTML('afterbegin', nguoi(DAN[n.id], 'dan')); san.classList.add('co-dan'); } // nguoi o noi do ngo len tren the de bai (man hinh du cao)
}
function phan(o, ok, html, tiep, doc) {
  ok ? AM.dung(Math.max(0, chuoi - 1)) : AM.sai(); if (doc) setTimeout(() => o.isConnected && noi(doc), 350);
  const p = document.createElement('div'); p.className = 'phan' + (ok ? '' : ' te');
  p.innerHTML = `<div role="status"><strong>${ok ? ['Chuẩn luôn!', 'Giỏi quá!', 'Chính xác!', 'Đúng rồi!'][Math.random() * 4 | 0] : 'Xem lại một chút nhé'}</strong>${html}</div><button class="nut">Tiếp</button>`;
  o.append(p); const b = p.querySelector('button'); b.focus({ preventScroll: true }); b.onclick = () => { AM.bam(); p.remove(); tiep(); };
}
function moHoi(n, diemChoi) {
  const o = khungChoi(n, 4, 'Hỏi nhanh đáp gọn', 'Nhớ lại những gì vừa khám phá'), san = o.querySelector('.san'); let i = 0, d = 0;
  const hoi = n.hoi.slice(); if (TD.am) { const w = tron(tuHoc(n)).slice(0, 4); if (w.length === 4) hoi.splice(1, 0, { nghe: w }); } // cau nghe: chi co khi dang bat tieng
  const tiepTuc = () => { ++i < hoi.length ? ve() : ketThuc(n, diemChoi * .65 + d / hoi.length * .35); };
  const cham = (html, doc, tu) => { san.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; san.onclick = null; const ok = b.dataset.j === '0'; if (ok) d++; else b.classList.add('sai'); if (tu) nhoTu(tu, ok); tinhChuoi(o, ok); san.querySelector('[data-j="0"]').classList.add('dung'); phan(o, ok, html(ok), tiepTuc, doc); }; };
  const ve = () => {
    o.querySelector('.vach i').style.width = i / hoi.length * 100 + '%'; san.style.setProperty('--m', n.mau); const x = hoi[i];
    if (x.nghe) {
      const w = x.nghe[0]; san.innerHTML = `<div class="de de-nghe"><button class="loa-to" data-noi="${w[0]}" aria-label="Nghe lại">${I.loa}</button><p class="de-vi">Em nghe thấy từ nào?</p><small>Chạm loa để nghe lại</small></div><div class="dap doi-cot">${tron(x.nghe.map((y, j) => [y, j])).map(([y, j]) => `<button data-j="${j}" class="han">${chuTu(y[0])}</button>`).join('')}</div>`;
      setTimeout(() => o.isConnected && noi(w[0]), 500); cham(() => chuCau(w[0]), w[0], w); return;
    }
    const [h, a, g] = x, zh = /^[^a-zà-ỹ]+$/i.test(h), ds = tron(a.map((y, j) => [y, j]));
    san.innerHTML = `${anh(h.includes(n.mon[0]) || a[0] === n.mon[0] ? 'm_' + n.id : n.id, 'hoi-anh', HINH[n.id])}<div class="de"><p class="${zh ? 'de-zh' : 'de-vi'}">${zh ? chuCau(h) + loa(h) : chuRu(h)}</p></div><div class="dap${a.every(y => /^[一-龥]{1,5}$/.test(y) || y.length < 13) ? ' doi-cot' : ''}">${ds.map(([y, j]) => `<button data-j="${j}" class="${LA_HAN.test(y) ? 'han' : ''}">${/^[一-龥]+$/.test(y) ? chuTu(y) : chuRu(y)}</button>`).join('')}</div>`;
    cham(ok => ok ? chuRu(g) : `Đáp án: <b>${chuRu(a[0])}</b>. ${chuRu(g)}`, zh ? h : '');
  };
  ve();
}

// ---------- dong dau ----------
function ketThuc(n, ti) {
  dangChoi = false; const cu = TD.den[n.id], truoc = hieu(tongDam()), dam = 400 + Math.round(ti * 12) * 50, s = ti >= .85 ? 3 : ti >= .6 ? 2 : 1, moiDu = soDen();
  TD.den[n.id] = { luc: cu?.luc || Date.now(), dam: Math.max(dam, cu?.dam || 0), sao: Math.max(s, cu?.sao || 0), lan: (cu?.lan || 0) + 1 };
  if (TK) TD.cho = (TD.cho || []).concat({ id: n.id, dam, sao: s }).slice(-30);
  if (TD.duong[TD.duong.length - 1] !== n.id) TD.duong.push(n.id); if (TD.duong.length > 40) TD.duong = TD.duong.slice(-40); luu(); moBanDo();
  const lan = TD.den[n.id].lan, qua = QUA[n.id][lan - 1], sau = hieu(tongDam()), moc = HIEU.findIndex(h => h[1] === sau), du = moiDu < NOI.length && soDen() === NOI.length;
  const l = lop(`<div class="ket">${sao(s)}<h2>${du ? 'Em đã đi hết cả hành trình!' : cu ? 'Thăm lại ' + n.vi : 'Đã đến ' + n.vi + '!'}</h2><div class="trang-hc${qua ? ' hai-cot' : ''}">${dau(n, ngayVN(TD.den[n.id].luc), 'dau-to')}${qua ? `<button class="qua-moi" data-noi="${qua[0]}" aria-label="Nghe ${qua[0]}"><em>Quà lưu niệm</em><svg viewBox="0 0 48 48" aria-hidden="true">${qua[3]}</svg>${oTu(qua[0], qua[1], qua[2])}</button>` : ''}</div><p><b>+${dam} dặm</b> · Tổng cộng ${soVN(tongDam())} / 10.000 dặm</p>${WEB ? '<p class="sao-hoc" role="status"></p>' : ''}${sau !== truoc ? `<p class="len-hieu">Danh hiệu mới: <b>${sau}</b><button data-mu="${moc}">Đội thử ${MU[moc][1].toLowerCase()}</button></p>` : ''}${s < 3 ? '<p>Đi lại lần nữa để lấy đủ 3 sao nhé, em luôn được giữ điểm cao nhất.</p>' : ''}<div class="nut-hang" style="display:flex;gap:10px"><button class="nut phu" data-hc>Xem hộ chiếu</button><button class="nut" data-x>Đi tiếp</button></div></div>`);
  l.querySelector('[data-hc]').onclick = () => { l.remove(); moHoChieu(); };
  const mu = l.querySelector('[data-mu]'); if (mu) mu.onclick = () => { TD.nv = { ...TD.nv, m: +mu.dataset.mu }; luu(); AM.qua(); mu.outerHTML = `<span class="doi-roi">${nguoi(emDang())}</span>`; };
  if (WEB) baoSao(l.querySelector('.sao-hoc'));
  setTimeout(AM.dau, it ? 0 : 900); setTimeout(AM.thang, 1200); if (qua) setTimeout(AM.qua, 1900); if (s > 1) setTimeout(() => phao(du ? 160 : 70), 900);
}
function phao(m) {
  if (it) return; const c = document.createElement('canvas'); c.className = 'phao'; document.body.append(c); const x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, mau = ['#d8343a', '#ffc83d', '#1f9d57', '#2f6fde', '#d6418f', '#fff'];
  const h = Array.from({ length: m }, (_, i) => ({ x: W / 2, y: H * .4, vx: (Math.random() - .5) * 15, vy: -Math.random() * 13 - 3, r: Math.random() * 6, c: mau[i % 6] })); const t0 = performance.now();
  (function ve(t) { x.clearRect(0, 0, W, H); h.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .985; p.r += .15; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-6, -4, 12, 8); x.restore(); }); t - t0 < 2800 ? requestAnimationFrame(ve) : c.remove(); })(t0);
}

// ---------- luu theo tai khoan + sao hoc tap (chi tren web, may chu: ho-chieu.js) ----------
async function goi(duong, body) {
  const r = await fetch('/api/ho-chieu' + duong, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TK.token }, body: JSON.stringify(body) });
  if (!r.ok) { const e = new Error('loi ' + r.status); e.status = r.status; throw e; }
  return r.json();
}
function nhanVe(h) { TD.den = h.den; TD.duong = h.duong; TD.dot = h.dot; }
// Gui lan luot cac con dau dang cho; tra ve ket qua cua con dau cuoi. Moi luc chi 1 luot chay.
let dangGui = Promise.resolve();
function guiDau() {
  const chay = async () => {
    let kq = null, nhan = 0, nv = null;
    while (TD.cho && TD.cho.length) {
      const x = TD.cho[0];
      try { kq = await goi('/dau', { ...x, dot: TD.dot || 0 }); } catch (e) { if (e.status !== 400) throw e; kq = null; }
      TD.cho.shift(); if (kq) { nhan += kq.nhan; nv = kq.vuiHoc || nv; if (!TD.cho.length || kq.boQua) nhanVe(kq.h); if (kq.boQua) TD.cho = []; } luu();
    }
    return kq && { ...kq, nhan, vuiHoc: nv };
  };
  const p = dangGui.catch(() => {}).then(chay); dangGui = p.catch(() => {}); return p;
}
const SAO1 = `<svg viewBox="0 0 24 24" aria-hidden="true">${I.sao}</svg>`;
async function baoSao(p) {
  if (!TK) { p.innerHTML = '<a href="/?ve=%2Fho-chieu#dang-nhap">Đăng nhập</a> để giữ con dấu này và nhận sao học tập.'; return; }
  p.textContent = 'Đang lưu vào tài khoản…';
  try {
    const k = await guiDau(); if (!k) { p.remove(); return; }
    p.innerHTML = k.nhan ? `${SAO1}<b>+${k.nhan} sao học tập</b>` : k.hetTran ? `Hôm nay em đã nhận đủ ${k.tran} sao trò chơi. Con dấu vẫn được lưu nhé!` : 'Đã lưu. Hôm nay em đã nhận sao ở nơi này rồi.';
    if (k.vuiHoc) p.innerHTML += `<br>🎯 Xong nhiệm vụ vui học (${k.vuiHoc.soXong}/${k.vuiHoc.tong})${k.vuiHoc.duRuong ? ' · <a href="/vui-hoc">mở rương quà</a>' : ''}`;
    p.classList.toggle('co', !!k.nhan); if (k.nhan) AM.xu();
  } catch (e) { p.innerHTML = e.status === 401 ? 'Phiên đăng nhập đã hết. <a href="/?ve=%2Fho-chieu#dang-nhap">Đăng nhập lại</a> để lưu con dấu.' : 'Chưa có mạng. Con dấu giữ trên máy này và sẽ tự lưu lần sau.'; }
}
async function dongBo() {
  if (!TK) return;
  try {
    const cu = JSON.stringify([TD.den, TD.duong]);
    await guiDau(); if (TD.cho && TD.cho.length) return;
    const h = await goi('/dong-bo', { dot: TD.dot || 0, den: TD.den, duong: TD.duong });
    if (TD.cho && TD.cho.length) return; // em vua dong dau trong luc cho: lan sau gop
    nhanVe(h); luu(); if (JSON.stringify([TD.den, TD.duong]) !== cu) veLai(); hoiKhach();
  } catch (e) { /* mat mang: choi tiep, lan sau gop */ }
}
function veLai() { if (document.querySelector('.lop')) return; if ($('#mo')) { thanhTren(); moDau(); } else if ($('#banDo')) moBanDo(); else if ($('#hoChieu')) moHoChieu(); }
// Em choi luc chua dang nhap roi moi dang nhap: hoi co phai ho chieu cua em khong (may dung chung)
function hoiKhach() {
  let k = null; try { k = JSON.parse(localStorage.getItem(KHOA_KHACH)); } catch (e) { /* bo qua */ }
  const m = k && k.den ? NOI.filter(n => k.den[n.id]).length : 0; if (!m || soDen() || document.querySelector('.lop')) return;
  const l = lop(`<div class="hop"><div class="trong"><h2>Hộ chiếu này của em à?</h2><p>Máy này có ${m} con dấu chơi lúc chưa đăng nhập. Nếu là của em, mình chuyển vào tài khoản nhé.</p><div class="nut-hang"><button class="nut phu" data-x>Không phải</button><button class="nut" data-ok>Của em</button></div></div></div>`);
  l.querySelector('[data-ok]').onclick = async () => {
    l.remove();
    try { nhanVe(await goi('/dong-bo', { dot: TD.dot || 0, den: k.den, duong: k.duong })); luu(); try { localStorage.removeItem(KHOA_KHACH); } catch (e) { /* bo qua */ } veLai(); bao('Đã chuyển con dấu vào tài khoản của em.'); } catch (e) { bao('Chưa kết nối được. Em tải lại trang thử nhé!'); }
  };
}
addEventListener('online', () => dongBo());

// ---------- ho chieu = nhat ky ----------
const demQua = n => Math.min(3, TD.den[n.id]?.lan || 0);
const nhanVatHtml = () => { const d = tongDam(); return `<section class="nv"><div class="nv-anh">${nguoi(emDang())}</div><div><h3>Nhân vật của em</h3>${chonVai()}<div class="mu-ds">${MU.map(([, ten], i) => { const co = d >= HIEU[i][0]; return `<button ${co ? `data-mu="${i}" aria-pressed="${TD.nv.m === i}"` : 'disabled'}>${ten}<small>${co ? TD.nv.m === i ? 'Đang đội' : 'Đội thử' : `Cần ${soVN(HIEU[i][0])} dặm`}</small></button>`; }).join('')}</div></div></section>`; };
const quaHtml = () => { const ds = NOI.filter(demQua), c = NOI.reduce((s, n) => s + demQua(n), 0); return `<section class="so-tu tu-qua"><h3>Tủ quà lưu niệm (${c}/30)</h3><p>Mỗi lần ghé một nơi em được tặng một món, tối đa 3 món mỗi nơi.</p>${ds.length ? `<div class="qua-luoi">${ds.flatMap(n => QUA[n.id].map((q, i) => i < demQua(n) ? `<button data-noi="${q[0]}"><svg viewBox="0 0 48 48" aria-hidden="true">${q[3]}</svg>${oTu(q[0], q[1], q[2])}</button>` : `<div class="khoa"><svg viewBox="0 0 48 48" aria-hidden="true">${q[3]}</svg><small>Ghé lại ${n.vi}</small></div>`)).join('')}</div>` : ''}</section>`; };
function moHoChieu() {
  dangChoi = false; thanhTren(); AM.nen('banDo'); const d = tongDam(), pt = Math.round(soDen() / NOI.length * 100), tu = NOI.filter(n => TD.den[n.id]).flatMap(n => n.tu), tiep = HIEU.find(h => h[0] > d);
  const o = man('hoChieu', `<div class="hc-trong"><div class="hc-dau"><div><h2>Hộ chiếu của em</h2><p>${hieu(d)}${tiep ? ` · còn ${soVN(tiep[0] - d)} dặm nữa là ${tiep[1]}` : ''}</p></div><div><div class="pt" role="progressbar" aria-valuenow="${pt}" aria-valuemin="0" aria-valuemax="100" aria-label="Phần trăm hoàn thành"><i style="width:${pt}%"></i></div><b>${pt}% hành trình</b> · ${soDen()}/${NOI.length} con dấu · ${soVN(d)} dặm</div><button class="nut phu" data-v>Về bản đồ</button></div>
    ${nhanVatHtml()}
    <div class="hc-luoi">${NOI.map(n => { const x = TD.den[n.id]; return x ? `<button data-id="${n.id}">${dau(n, ngayVN(x.luc))}<b>${n.vi}</b>${sao(x.sao)}<small>${x.dam} dặm · ${x.lan} lần ghé</small></button>` : `<button class="chua" data-id="${n.id}"><span class="dau">${n.zh}</span><b>${n.vi}</b><small>Chưa có dấu</small></button>`; }).join('')}</div>
    ${quaHtml()}
    <div class="so-tu"><h3>Sổ từ đã học (${tu.length} từ)</h3>${tu.length ? `<div class="tu-luoi" style="--m:#0f7c8c">${tu.map(t => `<button data-tu="${t[0]}"><span class="zh">${t[0]}</span><i>${t[1]}</i><small>${t[2]}</small></button>`).join('')}</div>` : '<p>Đi một nơi để có những từ đầu tiên trong sổ nhé.</p>'}</div>
    <button class="xoa tinh-nut">${it ? 'Bật lại hiệu ứng chuyển động' : 'Tắt bớt hiệu ứng chuyển động'}</button>
    ${soDen() ? '<button class="xoa xoa-het">Xoá hành trình, chơi lại từ đầu</button>' : ''}</div>`);
  o.querySelector('[data-v]').onclick = () => { AM.bam(); moBanDo(); };
  o.addEventListener('click', e => {
    const nv = e.target.closest('[data-vai],[data-mu]'); if (nv) { TD.nv = nv.dataset.vai ? { ...TD.nv, n: nv.dataset.vai } : { ...TD.nv, m: +nv.dataset.mu }; luu(); AM.bam(); o.querySelector('.nv').outerHTML = nhanVatHtml(); return; }
    const t = e.target.closest('[data-tu]'); if (t) return noi(t.dataset.tu.replace(/…/g, '，'), true);
    const g = e.target.closest('[data-id]'); if (g) { AM.bam(); return moVe(NOI.find(n => n.id === g.dataset.id)); }
    if (e.target.closest('.tinh-nut')) { it = TD.tinh = !it; document.body.classList.toggle('tinh', it); luu(); AM.bam(); e.target.textContent = it ? 'Bật lại hiệu ứng chuyển động' : 'Tắt bớt hiệu ứng chuyển động'; return; }
    if (e.target.closest('.xoa-het')) { const l = lop('<div class="hop"><div class="trong"><h2>Xoá toàn bộ con dấu?</h2><p>Mọi con dấu, dặm đường và sổ từ ' + (TK ? 'trong tài khoản của em' : 'trên máy này') + ' sẽ mất, không lấy lại được.' + (TK ? ' Sao học tập đã nhận thì vẫn giữ.' : '') + '</p><div class="nut-hang"><button class="nut phu" data-x>Giữ lại</button><button class="nut" data-ok>Xoá hết</button></div></div></div>'); l.querySelector('[data-ok]').onclick = async () => {
      l.remove();
      if (TK) { try { nhanVe(await goi('/xoa', {})); TD.cho = []; } catch (e) { bao('Chưa kết nối được nên chưa xoá. Em thử lại sau nhé!'); return; } }
      else { TD.den = {}; TD.duong = []; }
      luu(); moHoChieu();
    }; }
  });
}

thanhTren(); moDau(); dongBo();
