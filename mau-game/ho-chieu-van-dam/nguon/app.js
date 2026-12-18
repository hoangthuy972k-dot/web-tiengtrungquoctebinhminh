// ============ KHUNG GAME: luu tien do, am thanh, ban do, diem den, dong dau, ho chieu ============
const $ = s => document.querySelector(s);
// Tren web: moi tai khoan mot ho chieu rieng (may dung chung khong lan nhau); khach dung khoa chung
const KHOA_KHACH = 'ho-chieu-van-dam-v1', TK = (() => { try { const a = WEB && JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token && a.user && a.user.id ? a : null; } catch (e) { return null; } })();
const KHOA = KHOA_KHACH + (TK ? ':' + TK.user.id : '');
const main = $('main');
let TD = { v: 1, den: {}, duong: [], nghe: {}, am: true, nhac: false, batDau: false, goi: 2 };
try { const c = JSON.parse(localStorage.getItem(KHOA)); if (c && c.v === 1) TD = { ...TD, ...c }; } catch (e) { /* trinh duyet chan luu: van choi duoc */ }
// dot: so lan xoa hanh trinh cua tai khoan · cho: con dau chua gui duoc len tai khoan (mat mang)
document.body.dataset.goi = TD.goi;
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(TD)); } catch (e) { /* bo qua */ } };
const soDen = () => NOI.filter(n => TD.den[n.id]).length;
const tongDam = () => NOI.reduce((s, n) => s + (TD.den[n.id]?.dam || 0), 0);
const hieu = d => HIEU.filter(h => d >= h[0]).pop()[1];
const soVN = n => n.toLocaleString('vi-VN');
const it = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- am thanh (tu tao bang WebAudio, khong tai file) ----------
const AM = (() => {
  let c = null, nhac = 0;
  const ctx = () => { c = c || new (window.AudioContext || window.webkitAudioContext)(); if (c.state === 'suspended') c.resume(); return c; };
  const not = (f, t = 0, d = .15, kieu = 'sine', v = .16, f2) => {
    if (!TD.am && kieu !== 'nhac') return;
    try { const x = ctx(), o = x.createOscillator(), g = x.createGain(), s = x.currentTime + t; o.type = kieu === 'nhac' ? 'triangle' : kieu; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d); g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(x.destination); o.start(s); o.stop(s + d + .03); } catch (e) { /* khong co am thanh */ }
  };
  const A = {
    bam: () => not(520, 0, .07, 'triangle', .09), dung: () => { not(660, 0, .12); not(990, .09, .2); }, sai: () => not(220, 0, .22, 'square', .05, 150),
    gach: () => { not(170, 0, .1, 'square', .08, 90); not(700, .05, .1, 'triangle', .07); }, nuoc: () => not(380, 0, .16, 'sine', .16, 800), xu: () => { not(1200, 0, .07, 'triangle', .1); not(1600, .06, .12, 'triangle', .1); },
    bang: () => [1300, 1700, 2100].forEach((f, i) => not(f, i * .06, .2, 'sine', .08)), tau: () => { not(90, 0, 2.4, 'sawtooth', .035, 260); not(740, .1, .5, 'sine', .07); not(587, .1, .5, 'sine', .07); },
    dau: () => not(120, 0, .25, 'square', .2, 45), thang: () => [523, 659, 784, 1047].forEach((f, i) => not(f, i * .12, .3, 'triangle', .13)),
    // nhac nen ngu cung, tu sinh
    nen() { clearInterval(nhac); if (!TD.nhac) return; const N = [392, 440, 523, 587, 659, 784, 880]; let p = 2, i = 0; nhac = setInterval(() => { if (document.hidden) return; i++; if (i % 4 === 1) not(N[p % 3] / 2, 0, 1.6, 'nhac', .035); if (Math.random() < .72) { p = Math.max(0, Math.min(6, p + (Math.random() * 5 | 0) - 2)); not(N[p], 0, .9, 'nhac', .045); } }, 430); }
  };
  return A;
})();
let giong = null, daBaoGiong = false;
const timGiong = () => { try { const v = speechSynthesis.getVoices(); giong = v.find(x => /^zh[-_]CN/i.test(x.lang)) || v.find(x => /^(zh|cmn)/i.test(x.lang)) || null; } catch (e) { /* khong ho tro */ } };
timGiong(); try { speechSynthesis.addEventListener('voiceschanged', timGiong); } catch (e) { /* bo qua */ }
function noi(t, bamTay) {
  if (!TD.am) { if (bamTay) bao('Âm thanh đang tắt. Bật lại ở góc trên nhé!'); return; }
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
const sao = n => `<div class="sao" role="img" aria-label="${n} trên 3 sao">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'co' : ''}">${I.sao}</svg>`).join('')}</div>`;
const loa = t => `<button class="loa" data-noi="${t}" aria-label="Nghe ${t}">${I.loa}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-noi]'); if (b) noi(b.dataset.noi, true); });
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
function man(id, html) { main.innerHTML = `<section class="man" id="${id}">${html}</section>`; return $('#' + id); }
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

// ---------- canh tau cao toc (dung cho man mo dau va luc di duong) ----------
const TAU = `<g><path fill="#fff" d="M0 0h700c70 0 130 22 170 62 8 8 3 22-9 22H0z"/><path fill="#d8343a" d="M0 54h858l6 8c8 8 3 22-9 22H0z"/><path fill="#17323b" d="M742 14c34 8 62 22 84 36h-74c-8 0-10-4-10-10z"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${24 + i * 76}" y="16" width="50" height="25" rx="7" fill="#7fd3e2"/>`).join('')}<path fill="#0a5f70" d="M10 84h820v7H10z"/></g>`;
const khach = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#1f9d57" d="M-26 4h16v34h-16z"/><path fill="#2f6fde" d="M-14 0h28l6 46h-40z"/><path stroke="#f3c9a0" stroke-width="8" stroke-linecap="round" d="M14 10 34-8"/><circle cy="-16" r="17" fill="#f3c9a0"/><path fill="#2a1c17" d="M-18-16c-2 14-2 22-4 28h7l2-18zM18-16c2 14 2 22 4 28h-7l-2-18z"/><path fill="#f0d48a" d="M-34-20Q0-60 34-20q-34 12-68 0z"/><circle cx="-6" cy="-12" r="2.400" fill="#2a1c17"/><circle cx="6" cy="-12" r="2.400" fill="#2a1c17"/><path d="M-5-5q5 5 10 0" stroke="#b5483a" stroke-width="2.500" fill="none" stroke-linecap="round"/><path stroke="#17323b" stroke-width="8" stroke-linecap="round" d="M-7 48v14M7 48v14"/></g>`;
const NUI = (m, y, h) => { let d = `M0 ${y}`; for (let i = 0; i < 2; i++) for (const [x, k] of [[0, .4], [180, 1], [330, .35], [520, .8], [700, .3], [900, .95], [1060, .4], [1200, .4]]) d += `L${i * 1200 + x} ${y - h * k}`; return `<path fill="${m}" d="${d}L2400 700H0z"/>`; };
const CAY = Array.from({ length: 17 }, (_, i) => `<g transform="translate(${i * 150} 0)"><path stroke="#6b4a1c" stroke-width="9" d="M40 560v-42"/><circle cx="40" cy="502" r="${24 + i % 3 * 6}" fill="${i % 4 ? '#2c8f55' : '#f08fb4'}"/></g>`).slice(0, 8).concat(Array.from({ length: 9 }, (_, i) => `<g transform="translate(${1200 + i * 150} 0)"><path stroke="#6b4a1c" stroke-width="9" d="M40 560v-42"/><circle cx="40" cy="502" r="${24 + i % 3 * 6}" fill="${i % 4 ? '#2c8f55' : '#f08fb4'}"/></g>`)).join('');
const canh = (dong, tau) => `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#8fd9e6" d="M0 0h1200v700H0z"/><circle cx="960" cy="130" r="62" fill="#ffd257"/><g fill="#fff" opacity=".85"><path d="M140 150c0-30 46-34 56-12 12-18 46-10 44 12 22 0 22 26 0 26H140c-20 0-20-26 0-26zM700 90c0-24 38-28 46-10 10-14 38-8 36 10 18 0 18 22 0 22h-82c-16 0-16-22 0-22z"/></g><g class="${dong ? 'nui1' : ''}">${NUI('#63b9b4', 470, 190)}</g><g class="${dong ? 'nui2' : ''}">${NUI('#3a9a86', 520, 110)}</g><path fill="#8ccf77" d="M0 520h1200v180H0z"/><g class="${dong ? 'cay' : ''}">${CAY}</g><path fill="#b9a27c" d="M0 610h1200v90H0z"/><path stroke="#5c6b70" stroke-width="8" d="M0 628h1200"/><g class="${dong ? 'doan-tau' : ''}"><g transform="translate(${tau} 532)">${TAU}</g></g></svg>`;

// ---------- mo dau ----------
function moDau() {
  const o = man('mo', canh(false, -60) + `<div class="mo-chu"><h1>Hộ Chiếu Vạn Dặm</h1><span class="zh">万里行 · Wànlǐ Xíng</span><p>Đi một ngày đàng, học một sàng chữ!</p><button class="nut" id="batDau">${soDen() ? 'Đi tiếp hành trình' : 'Lên đường nào!'}</button></div>`);
  o.querySelector('svg').insertAdjacentHTML('beforeend', khach(1000, 590, 1.7));
  $('#batDau').onclick = () => { AM.dung(); AM.nen(); const lanDau = !TD.batDau; TD.batDau = true; luu(); moBanDo(); if (lanDau) bao('Chọn một nơi trên bản đồ để mua vé tàu nhé!'); };
}

// ---------- ban do ----------
function moBanDo() {
  dangChoi = false; thanhTren();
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

// ---------- di tau ----------
function diTau(n) {
  const tu = NOI.find(x => x.id === TD.duong[TD.duong.length - 1]);
  const o = man('tau', canh(true, 160) + `<div class="ve-tau"><div><span class="zh">${tu && tu !== n ? tu.zh : '越南'}</span><small>${tu && tu !== n ? tu.py : 'Yuènán'}</small>${tu && tu !== n ? tu.vi : 'Việt Nam'}</div><i></i><div><span class="zh">${n.zh}</span><small>${n.py}</small>${n.vi}</div></div>`);
  AM.tau(); let xong = false; const t = () => { if (!xong) { xong = true; moNoi(n, 0); } };
  o.onclick = t; setTimeout(() => o.isConnected && t(), it ? 900 : 2700);
}

// ---------- diem den: Ngam canh -> Nem mon -> Hoc tu ----------
const BUOC = ['Ngắm cảnh', 'Nếm món', 'Học từ', 'Thử thách', 'Hỏi nhanh'];
const buocHtml = b => `<ol>${BUOC.map((t, i) => `<li class="${i < b ? 'qua' : i === b ? 'nay' : ''}"${i === b ? ' aria-current="step"' : ''}>${t}</li>`).join('')}</ol>`;
const MON_HINH = '<path fill="#fff" d="M6 30h52c0 16-10 26-26 26S6 46 6 30z"/><path d="M22 22q-4-6 0-12M32 22q-4-6 0-12M42 22q-4-6 0-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path fill="#d8343a" d="M8 36h48l-2 5H10z"/>';
function moNoi(n, b) {
  const [mz, mp, mv, mt] = n.mon;
  const trang = [
    () => `<div class="trang">${anh(n.id, '', HINH[n.id])}<div class="chu"><div class="ten-noi"><span class="zh">${n.zh}</span><div><b>${n.vi}</b><span>${n.py}${n.tinhVi ? ' · ' + chuRu(n.tinhVi) : ''}</span></div>${loa(n.zh)}</div><p>${chuRu(n.nghia)}</p><div class="y">${n.biet.map(x => `<p><b>${chuRu(x[0])}</b>${chuRu(x[1])}</p>`).join('')}</div></div></div>`,
    () => `<div class="trang">${anh('m_' + n.id, '', MON_HINH)}<div class="chu"><div class="ten-noi"><span class="zh">${mz}</span>${loa(mz)}<div><b>${mv}</b><span>${mp}</span></div></div><p>${chuRu(mt)}</p><div class="y"><p><b>Gọi món như người bản địa</b>${chuCau(`服务员，我要${mz}！`)}${loa(`服务员，我要${mz}！`)}</p></div></div></div>`,
    () => `<div class="trang tu-trang" style="display:block;padding:20px 16px"><h2>Hành lý từ vựng</h2><p style="margin:4px 0 14px">Chạm từng thẻ để nghe. Các từ này sẽ dùng ngay trong thử thách.</p><div class="tu-luoi">${n.tu.map(t => `<button data-tu="${t[0]}"><span class="zh">${t[0]}</span><i>${t[1]}</i><small>${t[2]}</small></button>`).join('')}</div></div>`
  ];
  const o = man('noi', `<div class="buoc"><button class="dong" aria-label="Về bản đồ">✕</button>${buocHtml(b)}</div><div class="than-noi">${trang[b]()}</div><div class="chan">${b ? '<button class="nut phu" data-l>Quay lại</button>' : ''}<button class="nut" data-t>${['Đi ăn thôi!', 'Học từ mới', 'Vào thử thách'][b]}</button></div>`);
  o.style.setProperty('--m', n.mau);
  o.querySelector('.dong').onclick = () => { AM.bam(); moBanDo(); };
  o.querySelector('[data-t]').onclick = () => { AM.bam(); b < 2 ? moNoi(n, b + 1) : moChoi(n); };
  const l = o.querySelector('[data-l]'); if (l) l.onclick = () => { AM.bam(); moNoi(n, b - 1); };
  o.querySelector('.than-noi').addEventListener('click', e => { const t = e.target.closest('[data-tu]'); if (t) { noi(t.dataset.tu.replace(/…/g, '，'), true); t.classList.add('nghe'); } });
}

// ---------- thu thach + hoi nhanh ----------
function khungChoi(n, b, ten, mo) {
  const o = man('choi', `<div class="dau-choi"><div class="buoc"><button class="dong" aria-label="Rời thử thách">✕</button>${buocHtml(b)}</div><div class="ten-choi"><div><b>${ten}</b><small>${mo}</small></div><button class="goi" title="Đổi mức gợi ý"></button></div></div><div class="vach"><i></i></div><div class="san-ngoai"><div class="canh-nen">${CANH_NOI(n.id)}</div><div class="san"></div></div>`);
  const g = o.querySelector('.goi'), veG = () => { document.body.dataset.goi = TD.goi; g.innerHTML = `<span>Gợi ý</span><b>${['Chỉ chữ Hán', 'Có pinyin', 'Pinyin + nghĩa'][TD.goi]}</b>`; };
  veG(); g.onclick = () => { TD.goi = (TD.goi + 2) % 3; luu(); AM.bam(); veG(); };
  o.style.setProperty('--m', n.mau); o.querySelector('.dong').onclick = () => roiGame(moBanDo); return o;
}
function moChoi(n) {
  dangChoi = true; const o = khungChoi(n, 3, ...n.choi); let d = 0, t = 0, het = false;
  const san = o.querySelector('.san');
  const k = {
    dung: () => { d++; t++; }, sai: (w = 1) => { t += w; }, buoc: (i, m) => { o.querySelector('.vach i').style.width = i / m * 100 + '%'; },
    phan: (ok, html, tiep, doc) => phan(o, ok, html, tiep, doc), xong: () => { if (het || !o.isConnected) return; het = true; k.buoc(1, 1); setTimeout(() => o.isConnected && moHoi(n, t ? d / t : 1), 450); }
  };
  CHOI[n.id](san, k);
}
function phan(o, ok, html, tiep, doc) {
  ok ? AM.dung() : AM.sai(); if (doc) setTimeout(() => o.isConnected && noi(doc), 350);
  const p = document.createElement('div'); p.className = 'phan' + (ok ? '' : ' te');
  p.innerHTML = `<div role="status"><strong>${ok ? ['Chuẩn luôn!', 'Giỏi quá!', 'Chính xác!', 'Đúng rồi!'][Math.random() * 4 | 0] : 'Xem lại một chút nhé'}</strong>${html}</div><button class="nut">Tiếp</button>`;
  o.append(p); const b = p.querySelector('button'); b.focus({ preventScroll: true }); b.onclick = () => { AM.bam(); p.remove(); tiep(); };
}
function moHoi(n, diemChoi) {
  const o = khungChoi(n, 4, 'Hỏi nhanh đáp gọn', 'Nhớ lại những gì vừa khám phá'), san = o.querySelector('.san'); let i = 0, d = 0;
  const ve = () => {
    const [h, a, g] = n.hoi[i], zh = /^[^a-zà-ỹ]+$/i.test(h), ds = tron(a.map((x, j) => [x, j]));
    o.querySelector('.vach i').style.width = i / n.hoi.length * 100 + '%';
    san.innerHTML = `${anh(h.includes(n.mon[0]) || a[0] === n.mon[0] ? 'm_' + n.id : n.id, 'hoi-anh', HINH[n.id])}<div class="de"><p class="${zh ? 'de-zh' : 'de-vi'}">${zh ? chuCau(h) + loa(h) : chuRu(h)}</p></div><div class="dap">${ds.map(([x, j]) => `<button data-j="${j}" class="${LA_HAN.test(x) ? 'han' : ''}">${/^[一-龥]+$/.test(x) ? chuTu(x) : chuRu(x)}</button>`).join('')}</div>`;
    san.style.setProperty('--m', n.mau);
    san.onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b) return; san.onclick = null; const ok = b.dataset.j === '0'; if (ok) d++; else b.classList.add('sai');
      san.querySelector('[data-j="0"]').classList.add('dung'); phan(o, ok, ok ? chuRu(g) : `Đáp án: <b>${chuRu(a[0])}</b>. ${chuRu(g)}`, () => { ++i < n.hoi.length ? ve() : ketThuc(n, diemChoi * .65 + d / n.hoi.length * .35); }, zh ? h : '');
    };
  };
  ve();
}

// ---------- dong dau ----------
function ketThuc(n, ti) {
  dangChoi = false; const cu = TD.den[n.id], truoc = hieu(tongDam()), dam = 400 + Math.round(ti * 12) * 50, s = ti >= .85 ? 3 : ti >= .6 ? 2 : 1, moiDu = soDen();
  TD.den[n.id] = { luc: cu?.luc || Date.now(), dam: Math.max(dam, cu?.dam || 0), sao: Math.max(s, cu?.sao || 0), lan: (cu?.lan || 0) + 1 };
  if (TK) TD.cho = (TD.cho || []).concat({ id: n.id, dam, sao: s }).slice(-30);
  if (TD.duong[TD.duong.length - 1] !== n.id) TD.duong.push(n.id); if (TD.duong.length > 40) TD.duong = TD.duong.slice(-40); luu(); moBanDo();
  const sau = hieu(tongDam()), du = moiDu < NOI.length && soDen() === NOI.length;
  const l = lop(`<div class="ket">${sao(s)}<h2>${du ? 'Em đã đi hết cả hành trình!' : cu ? 'Thăm lại ' + n.vi : 'Đã đến ' + n.vi + '!'}</h2><div class="trang-hc">${dau(n, ngayVN(TD.den[n.id].luc), 'dau-to')}</div><p><b>+${dam} dặm</b> · Tổng cộng ${soVN(tongDam())} / 10.000 dặm</p>${WEB ? '<p class="sao-hoc" role="status"></p>' : ''}${sau !== truoc ? `<p class="len-hieu">Danh hiệu mới: ${sau}</p>` : ''}${s < 3 ? '<p>Đi lại lần nữa để lấy đủ 3 sao nhé, em luôn được giữ điểm cao nhất.</p>' : ''}<div class="nut-hang" style="display:flex;gap:10px"><button class="nut phu" data-hc>Xem hộ chiếu</button><button class="nut" data-x>Đi tiếp</button></div></div>`);
  l.querySelector('[data-hc]').onclick = () => { l.remove(); moHoChieu(); };
  if (WEB) baoSao(l.querySelector('.sao-hoc'));
  setTimeout(AM.dau, it ? 0 : 900); setTimeout(AM.thang, 1200); if (s > 1) setTimeout(() => phao(du ? 160 : 70), 900);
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
    let kq = null, nhan = 0;
    while (TD.cho && TD.cho.length) {
      const x = TD.cho[0];
      try { kq = await goi('/dau', { ...x, dot: TD.dot || 0 }); } catch (e) { if (e.status !== 400) throw e; kq = null; }
      TD.cho.shift(); if (kq) { nhan += kq.nhan; if (!TD.cho.length || kq.boQua) nhanVe(kq.h); if (kq.boQua) TD.cho = []; } luu();
    }
    return kq && { ...kq, nhan };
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
function moHoChieu() {
  dangChoi = false; thanhTren(); const d = tongDam(), pt = Math.round(soDen() / NOI.length * 100), tu = NOI.filter(n => TD.den[n.id]).flatMap(n => n.tu), tiep = HIEU.find(h => h[0] > d);
  const o = man('hoChieu', `<div class="hc-trong"><div class="hc-dau"><div><h2>Hộ chiếu của em</h2><p>${hieu(d)}${tiep ? ` · còn ${soVN(tiep[0] - d)} dặm nữa là ${tiep[1]}` : ''}</p></div><div><div class="pt" role="progressbar" aria-valuenow="${pt}" aria-valuemin="0" aria-valuemax="100" aria-label="Phần trăm hoàn thành"><i style="width:${pt}%"></i></div><b>${pt}% hành trình</b> · ${soDen()}/${NOI.length} con dấu · ${soVN(d)} dặm</div><button class="nut phu" data-v>Về bản đồ</button></div>
    <div class="hc-luoi">${NOI.map(n => { const x = TD.den[n.id]; return x ? `<button data-id="${n.id}">${dau(n, ngayVN(x.luc))}<b>${n.vi}</b>${sao(x.sao)}<small>${x.dam} dặm · ${x.lan} lần ghé</small></button>` : `<button class="chua" data-id="${n.id}"><span class="dau">${n.zh}</span><b>${n.vi}</b><small>Chưa có dấu</small></button>`; }).join('')}</div>
    <div class="so-tu"><h3>Sổ từ đã học (${tu.length} từ)</h3>${tu.length ? `<div class="tu-luoi" style="--m:#0f7c8c">${tu.map(t => `<button data-tu="${t[0]}"><span class="zh">${t[0]}</span><i>${t[1]}</i><small>${t[2]}</small></button>`).join('')}</div>` : '<p>Đi một nơi để có những từ đầu tiên trong sổ nhé.</p>'}</div>
    ${soDen() ? '<button class="xoa">Xoá hành trình, chơi lại từ đầu</button>' : ''}</div>`);
  o.querySelector('[data-v]').onclick = () => { AM.bam(); moBanDo(); };
  o.addEventListener('click', e => {
    const t = e.target.closest('[data-tu]'); if (t) return noi(t.dataset.tu.replace(/…/g, '，'), true);
    const g = e.target.closest('[data-id]'); if (g) { AM.bam(); return moVe(NOI.find(n => n.id === g.dataset.id)); }
    if (e.target.closest('.xoa')) { const l = lop('<div class="hop"><div class="trong"><h2>Xoá toàn bộ con dấu?</h2><p>Mọi con dấu, dặm đường và sổ từ ' + (TK ? 'trong tài khoản của em' : 'trên máy này') + ' sẽ mất, không lấy lại được.' + (TK ? ' Sao học tập đã nhận thì vẫn giữ.' : '') + '</p><div class="nut-hang"><button class="nut phu" data-x>Giữ lại</button><button class="nut" data-ok>Xoá hết</button></div></div></div>'); l.querySelector('[data-ok]').onclick = async () => {
      l.remove();
      if (TK) { try { nhanVe(await goi('/xoa', {})); TD.cho = []; } catch (e) { bao('Chưa kết nối được nên chưa xoá. Em thử lại sau nhé!'); return; } }
      else { TD.den = {}; TD.duong = []; }
      luu(); moHoChieu();
    }; }
  });
}

addEventListener('pointerdown', () => AM.nen(), { once: true });
thanhTren(); moDau(); dongBo();
