// Kho cau hoi "Đề ôn theo bài khóa" + may cham (2026-12-15, co giao: tich bai khoa 1, 2 cua bai dang day + bai cu -> ra 1 de on).
// Kho: de-on/<cap>-<bai>.txt (cach viet: de-on/HUONG-DAN.md). Moi cau co ma on dinh <bai>.<khoa>.<loai><thu tu>, vd "3.1.G2".
// Cau hoi gui cho hoc sinh KHONG kem dap an; khoa-hoc.js goi cac ham nay.
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'de-on');

const LOAI = ['G', 'C', 'X', 'D', 'S', 'V', 'T', 'W'];
const TEN_LOAI = { G: 'Gõ chữ Hán theo pinyin', C: 'Điền từ vào đoạn văn', X: 'Xếp thành câu', D: 'Đọc hiểu', S: 'Sửa câu sai', V: 'Viết lại câu', T: 'Dịch sang tiếng Trung', W: 'Viết đoạn ngắn' };
const NGUONG_CHU = 50; // doan ngan: so chu toi thieu

/* ---------- doc kho ---------- */
// {a|b|} -> mo rong thanh moi cach viet
function moRong(s) {
  const m = /\{([^{}]*)\}/.exec(s);
  if (!m) return [s];
  const out = [];
  m[1].split('|').forEach((x) => moRong(s.slice(0, m.index) + x + s.slice(m.index + m[0].length)).forEach((y) => { if (out.indexOf(y) < 0) out.push(y); }));
  return out;
}
// Cac cach viet co soan san (moi cach lay ban mo rong dau tien) — hien "Cũng đúng" sau khi nop
// Cach viet tu nhien de hien: moi nhom {a|b|} lay lua chon dau, nhung bo lua chon lap lai chu da chon o nhom truoc
// (vd {我|}下午{我|}到 -> 我下午到, khong phai 我下午我到)
function moTuNhien(s) {
  const da = [];
  const tron = (t) => { let x = t; for (let k = 0; k < 9 && /\{/.test(x); k++) x = x.replace(/\{[^{}]*\}/g, ''); return x; };
  function giai(t) {
    let out = '', i = 0;
    while (i < t.length) {
      if (t[i] !== '{') { out += t[i++]; continue; }
      let d = 0, j = i, st = i + 1;
      const op = [];
      for (; j < t.length; j++) {
        if (t[j] === '{') d++;
        else if (t[j] === '}') { d--; if (d === 0) break; }
        else if (t[j] === '|' && d === 1) { op.push(t.slice(st, j)); st = j + 1; }
      }
      op.push(t.slice(st, j));
      const chon = op.find((o) => { const p = tron(o); return p === '' || !da.some((c) => c.indexOf(p) >= 0 || p.indexOf(c) >= 0); });
      const p = chon == null ? op[0] : chon;
      if (tron(p)) da.push(tron(p));
      out += giai(p);
      i = j + 1;
    }
    return out;
  }
  return giai(s);
}
const dsGoc = (s) => s.split(' / ').map((x) => moTuNhien(x.trim())).filter(Boolean);
const dsDapAn = (s) => { const o = []; s.split(' / ').forEach((x) => moRong(x.trim()).forEach((y) => { if (y && o.indexOf(y) < 0) o.push(y); })); return o; };
// Cau mau hien cho hoc sinh: lay cach viet dau tien
const tachGiai = (s) => { const i = s.lastIndexOf(' # '); return i < 0 ? [s.trim(), ''] : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; };

function docFile(noiDung, tenFile) {
  const cau = [];
  let khoa = '', dem = {}, doc = null;
  const loi = (n, t) => { throw new Error(tenFile + ':' + (n + 1) + ' ' + t); };
  noiDung.split(/\r?\n/).forEach((dong, n) => {
    const d = dong.trim();
    if (!d) return;
    if (d[0] === '#') { khoa = d.slice(1).trim(); if (!/^\d+\.\d+$/.test(khoa)) loi(n, 'ma bai khoa sai'); dem = {}; doc = null; return; }
    if (!khoa) loi(n, 'thieu #bai.khoa');
    if (d[0] === '¶') { if (!doc) loi(n, 'doan van khong co tieu de D'); doc.doan.push(d.slice(1).trim()); return; }
    const m = /^(\?\?|\?=|\?~|\?|[GCXDSVTW])\s+(.*)$/.exec(d);
    if (!m) loi(n, 'khong hieu dong nay: ' + d.slice(0, 30));
    const k = m[1];
    const [than, giai] = k === 'W' ? [m[2], ''] : tachGiai(m[2]);
    if (k[0] === '?') {
      if (!doc) loi(n, 'cau hoi khong co bai doc');
      const q = { ma: doc.ma + 'q' + (doc.cau.length + 1), giai };
      if (k === '?') {
        const [h, p] = than.split(' :: ');
        if (!p) loi(n, 'thieu ::');
        const pa = p.split(' ;; ').map((x) => x.trim());
        q.k = 'chon'; q.hoi = h.trim(); q.dap = pa.findIndex((x) => x[0] === '*'); q.pa = pa.map((x) => x.replace(/^\*/, ''));
        if (q.dap < 0 || pa.filter((x) => x[0] === '*').length !== 1) loi(n, 'phai co dung 1 dap an *');
        q.diem = 2;
      } else if (k === '??') {
        const [h, p] = than.split(' :: ');
        if (p !== 'Đ' && p !== 'S') loi(n, 'phai la Đ hoac S');
        q.k = 'chon'; q.hoi = h.trim(); q.pa = ['Đúng', 'Sai']; q.vn = 1; q.dap = p === 'Đ' ? 0 : 1; q.diem = 1;
      } else if (k === '?=') {
        const [h, p] = than.split(' => ');
        if (!p) loi(n, 'thieu =>');
        q.k = 'go'; q.hoi = h.trim(); q.da = dsDapAn(p); q.goc = dsGoc(p); q.diem = 2;
      } else {
        const [h, r] = than.split(' => ');
        const [mau, y] = (r || '').split(' :: ');
        if (!y) loi(n, 'thieu => hoac ::');
        q.k = 'go'; q.hoi = h.trim(); q.da = dsDapAn(mau); q.goc = dsGoc(mau); q.y = (y.match(/\[[^\]]+\]/g) || []).map((x) => x.slice(1, -1).split('|')); q.diem = 3;
        if (!q.y.length) loi(n, 'thieu y cham [ ]');
      }
      doc.cau.push(q);
      return;
    }
    dem[k] = (dem[k] || 0) + 1;
    const c = { ma: khoa + '.' + k + dem[k], khoa, loai: k, giai };
    if (k === 'G') {
      const g = /^(.*)\[([^|\]]+)\|([^\]]+)\](.*)$/.exec(than);
      if (!g) loi(n, 'thieu [chu|pinyin]');
      Object.assign(c, { truoc: g[1], da: [g[2]], py: g[3], sau: g[4], diem: 1 });
    } else if (k === 'C') {
      const [v, thua] = than.split(' || ');
      c.da = (v.match(/\[[^\]]+\]/g) || []).map((x) => x.slice(1, -1));
      c.manh = v.split(/\[[^\]]+\]/);
      c.thua = (thua || '').split(',').map((x) => x.trim()).filter(Boolean);
      if (c.da.length < 3) loi(n, 'it nhat 3 cho trong');
      if (new Set(c.da.concat(c.thua)).size !== c.da.length + c.thua.length) loi(n, 'tu trong khung bi trung');
      c.diem = c.da.length;
    } else if (k === 'X') {
      const ds = than.split(' = ').map((x) => x.split('/').map((y) => y.trim()));
      c.tu = ds[0]; c.da = ds.map((x) => x.join(''));
      ds.slice(1).forEach((x) => { if (x.slice().sort().join('/') !== ds[0].slice().sort().join('/')) loi(n, 'cach xep khac khong cung cac tu'); });
      c.diem = 2;
    } else if (k === 'D') {
      c.ten = than; c.doan = []; c.cau = []; doc = c;
    } else if (k === 'S') {
      const [sai, p] = than.split(' => ');
      if (!p) loi(n, 'thieu =>');
      c.hoi = sai.trim(); c.da = dsDapAn(p); c.goc = dsGoc(p); c.diem = 2;
    } else if (k === 'V') {
      const [yc, r] = than.split(' :: ');
      const [h, p] = (r || '').split(' => ');
      if (!p) loi(n, 'thieu :: hoac =>');
      c.yc = yc.trim(); c.hoi = h.trim(); c.da = dsDapAn(p); c.goc = dsGoc(p); c.diem = 2;
    } else if (k === 'T') {
      const [h, p] = than.split(' => ');
      if (!p) loi(n, 'thieu =>');
      c.hoi = h.trim(); c.da = dsDapAn(p); c.goc = dsGoc(p); c.diem = 3;
    } else if (k === 'W') {
      const [h, t] = than.split(' :: ');
      c.hoi = h.trim(); c.tu = (t || '').split(',').map((x) => x.trim()).filter(Boolean); c.diem = 8;
      if (c.tu.length < 4) loi(n, 'it nhat 4 tu goi y');
    }
    if (k !== 'D') doc = k === 'W' ? null : doc;
    cau.push(c);
  });
  cau.forEach((c) => { if (c.loai === 'D') { c.diem = c.cau.reduce((s, q) => s + q.diem, 0); if (!c.doan.length || !c.cau.length) throw new Error(tenFile + ' ' + c.ma + ' bai doc thieu doan / cau hoi'); } });
  return cau;
}

let KHO = null; // cap -> { bai: [so], cau: Map(ma -> cau) }
function kho() {
  if (KHO) return KHO;
  KHO = {};
  let ds = [];
  try { ds = fs.readdirSync(DIR); } catch (e) { ds = []; }
  ds.map((f) => /^([a-z0-9]+)-(\d+)\.txt$/.exec(f)).filter(Boolean).sort((a, b) => a[2] - b[2]).forEach((m) => {
    try {
      const c = docFile(fs.readFileSync(path.join(DIR, m[0]), 'utf8'), m[0]);
      const k = KHO[m[1]] || (KHO[m[1]] = { bai: [], cau: new Map() });
      k.bai.push(Number(m[2]));
      c.forEach((x) => k.cau.set(x.ma, x));
    } catch (e) { console.error('de-on: bo qua file loi —', e.message); }
  });
  return KHO;
}

/* ---------- cham ---------- */
const SO = '零一二三四五六七八九';
function soHan(n) { n = Number(n); if (n > 99) return String(n); const c = Math.floor(n / 10), d = n % 10; return c ? (c > 1 ? SO[c] : '') + '十' + (d ? SO[d] : '') : SO[d]; }
// So sanh "rong": bo dau cau, 儿, coi 他/她/它 · 都/也 trong "一点都不" · 星期日/星期天 · so A Rap/chu Han nhu nhau
function chuan(s) {
  return String(s == null ? '' : s).normalize('NFKC').toLowerCase()
    .replace(/[\s,。!?、;:"'“”‘’()….·~\-—《》<>]/g, '')
    .replace(/\d{1,2}(?!\d)/g, (x, i, t) => (/\d/.test(t[i - 1] || '') ? x : soHan(x)))
    .replace(/儿(?!子)/g, '').replace(/[她它]/g, '他').replace(/星期日/g, '星期天').replace(/(一点|一个人)都(?=[不没])/g, '$1也').replace(/哪里/g, '哪').replace(/这里/g, '这').replace(/那里/g, '那');
}
function lcs(a, b) {
  const d = new Array(b.length + 1).fill(0);
  for (const x of a) { let t = 0; for (let j = 1; j <= b.length; j++) { const c = d[j]; d[j] = x === b[j - 1] ? t + 1 : Math.max(d[j], d[j - 1]); t = c; } }
  return d[b.length];
}
const soChu = (s) => (String(s || '').match(/[㐀-鿿]/g) || []).length;
// -> { r: 0 | 0.5 | 1 (ti le diem), ghi }
function chamCau(da, v, kieu, hoi) {
  const n = chuan(v);
  if (!n) return { r: 0, ghi: '' };
  if (da.some((a) => chuan(a) === n)) return { r: 1, ghi: '' };
  if (kieu !== 'cau' || (hoi && chuan(hoi) === n)) return { r: 0, ghi: '' };
  const m = Math.max.apply(null, da.map((a) => { const c = chuan(a); return lcs(n, c) / Math.max(n.length, c.length); }));
  return m >= 0.82 ? { r: 0.5, ghi: 'Gần đúng, được nửa điểm. Em so lại với câu mẫu nhé.' } : { r: 0, ghi: '' };
}
function chamY(q, v) {
  const n = chuan(v);
  if (!n) return { r: 0, ghi: '' };
  if (q.da.some((a) => chuan(a) === n)) return { r: 1, ghi: '' };
  const co = q.y.filter((g) => g.some((w) => n.indexOf(chuan(w)) >= 0)).length;
  let r = co / q.y.length;
  const dai = Math.max.apply(null, q.da.map((a) => chuan(a).length));
  if (r > 0 && n.length > dai * 3 + 12) return { r: r / 2, ghi: 'Em chép dài quá, chỉ viết đúng ý cần trả lời thôi nhé.' };
  return { r, ghi: r > 0 && r < 1 ? 'Đúng một phần, còn thiếu ý.' : '' };
}
function chamDoan(c, v, baiDoc) {
  const s = String(v || ''), n = soChu(s);
  const dung = c.tu.filter((w) => s.indexOf(w) >= 0);
  const can = Math.min(4, c.tu.length);
  const khac = new Set(s.match(/[㐀-鿿]/g) || []).size;
  let r = n ? (Math.min(1, n / NGUONG_CHU) + Math.min(1, dung.length / can)) / 2 : 0;
  const ghi = [n + '/' + NGUONG_CHU + ' chữ', 'dùng ' + dung.length + '/' + can + ' từ cần có' + (dung.length ? ' (' + dung.join('、') + ')' : '')];
  if (n >= 20 && khac / n < 0.3) { r *= 0.3; ghi.push('chữ lặp lại quá nhiều'); }
  const nn = chuan(s), bd = chuan(baiDoc);
  let chep = false;
  for (let i = 0; i + 18 <= nn.length && !chep; i += 6) if (bd.indexOf(nn.slice(i, i + 18)) >= 0) chep = true;
  if (chep) { r *= 0.5; ghi.push('có đoạn chép từ bài đọc'); }
  return { r, ghi: ghi.join(' · ') + '.' };
}

// Trai de thanh cac "o tra loi": { ma, cau, q?, i?, diem }
function oCua(ds) {
  const out = [];
  ds.forEach((c) => {
    if (c.loai === 'C') c.da.forEach((d, i) => out.push({ ma: c.ma + '_' + i, c, i, diem: 1 }));
    else if (c.loai === 'D') c.cau.forEach((q) => out.push({ ma: q.ma, c, q, diem: q.diem }));
    else out.push({ ma: c.ma, c, diem: c.diem });
  });
  return out;
}
// Cau mau de hien sau khi nop
function mauCua(x) {
  if (x.q) return x.q.k === 'chon' ? x.q.pa[x.q.dap] : (x.q.goc || x.q.da)[0];
  if (x.i != null) return x.c.da[x.i];
  return x.c.loai === 'W' ? '' : (x.c.goc || x.c.da)[0];
}
function sachTl(ds, vao) {
  const tl = {};
  vao = vao && typeof vao === 'object' && !Array.isArray(vao) ? vao : {};
  oCua(ds).forEach((x) => {
    const v = vao[x.ma];
    if (v == null || v === '') return;
    if (x.q && x.q.k === 'chon') { const n = Number(v); if (Number.isInteger(n) && n >= 0 && n < x.q.pa.length) tl[x.ma] = n; return; }
    const s = String(v).replace(/[\u0000-\u0009\u000b-\u001f]/g, '').slice(0, x.c.loai === 'W' ? 1200 : 200).trim();
    if (s) tl[x.ma] = s;
  });
  return tl;
}
// sua: { ma: ti le co giao dat lai }
function cham(ds, tl, sua) {
  sua = sua || {};
  const baiDoc = ds.filter((c) => c.loai === 'D').map((c) => c.doan.join('')).join('');
  const ct = {}, phan = {};
  let duoc = 0, tong = 0;
  oCua(ds).forEach((x) => {
    const v = tl[x.ma];
    let k;
    if (x.q) k = x.q.k === 'chon' ? { r: v === x.q.dap ? 1 : 0, ghi: '' } : x.q.y ? chamY(x.q, v) : chamCau(x.q.da, v, 'tu');
    else if (x.i != null) k = { r: v === x.c.da[x.i] ? 1 : 0, ghi: '' };
    else if (x.c.loai === 'W') k = chamDoan(x.c, v, baiDoc);
    else k = chamCau(x.c.da, v, x.c.loai === 'G' || x.c.loai === 'X' ? 'tu' : 'cau', x.c.hoi);
    k.r = Math.round(k.r * 100) / 100;
    if (sua[x.ma] != null) { k.may = k.r; k.r = sua[x.ma]; k.co = 1; if (k.ghi && k.r === 1 && x.c.loai !== 'W') k.ghi = ''; }
    ct[x.ma] = k;
    duoc += k.r * x.diem; tong += x.diem;
    const p = phan[x.c.loai] || (phan[x.c.loai] = { d: 0, t: 0, sai: 0, n: 0 });
    p.d += k.r * x.diem; p.t += x.diem; p.n++; if (k.r < 1) p.sai++;
  });
  return { ct, phan, diem: tong ? Math.round((100 * duoc) / tong) / 10 : 0, dung: Object.values(ct).filter((k) => k.r === 1).length, tong: Object.keys(ct).length };
}

/* ---------- giao dien cho khoa-hoc.js ---------- */
const bam = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const xao = (a, hat) => a.map((x, i) => [bam(hat + '|' + i + '|' + x), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
function layCau(cap, ma) { const k = kho()[cap]; return k ? ma.map((m) => k.cau.get(m)).filter(Boolean) : []; }
// Cho hoc sinh: khong dap an
function choEm(c) {
  const v = { ma: c.ma, loai: c.loai };
  if (c.loai === 'G') Object.assign(v, { truoc: c.truoc, sau: c.sau, py: c.py });
  if (c.loai === 'C') Object.assign(v, { manh: c.manh, kho: xao(c.da.concat(c.thua), c.ma) });
  if (c.loai === 'X') { let t = xao(c.tu, c.ma); if (c.da.indexOf(t.join('')) >= 0) t = t.reverse(); v.tu = t; }
  if (c.loai === 'D') Object.assign(v, { ten: c.ten, doan: c.doan, cau: c.cau.map((q) => ({ ma: q.ma, k: q.k, hoi: q.hoi, pa: q.pa, vn: q.vn, dai: q.y ? 1 : 0 })) });
  if (c.loai === 'S' || c.loai === 'V' || c.loai === 'T' || c.loai === 'W') v.hoi = c.hoi;
  if (c.loai === 'V') v.yc = c.yc;
  if (c.loai === 'W') v.tu = c.tu;
  return v;
}
// Sau khi nop / cho co giao: dap an + giai thich theo tung o
function dapAn(ds) {
  const o = {};
  oCua(ds).forEach((x) => {
    o[x.ma] = { mau: mauCua(x), giai: (x.q || x.c).giai || '' };
    if (x.q && x.q.k === 'chon') o[x.ma].so = x.q.dap;
    // Cach viet khac cung dung (toi da 3) — de em thay khong chi co 1 dap an
    const nguon = x.q || (x.i != null ? null : x.c);
    const goc = !nguon || nguon.k === 'chon' || nguon.loai === 'W' ? [] : nguon.goc || nguon.da || [];
    const khac = goc.filter((a) => a !== o[x.ma].mau).slice(0, 3);
    if (khac.length) o[x.ma].khac = khac;
  });
  return o;
}
// De bai 1 o tra loi (bang cham cua co)
function hoiCua(x) {
  const c = x.c;
  if (x.q) return x.q.hoi;
  if (c.loai === 'G') return c.truoc + '（' + c.py + '）' + c.sau;
  if (c.loai === 'C') return (c.manh[x.i] || '').slice(-16) + '＿＿' + (c.manh[x.i + 1] || '').slice(0, 16);
  if (c.loai === 'X') return c.tu.slice().sort().join(' / ');
  if (c.loai === 'V') return c.yc + ': ' + c.hoi;
  return c.hoi;
}
const chuTl = (x, v) => (v == null ? '' : x.q && x.q.k === 'chon' ? x.q.pa[v] || '' : String(v));
function bangO(ds, tl, kq) {
  return oCua(ds).map((x) => { const k = kq.ct[x.ma]; return { ma: x.ma, loai: x.c.loai, hoi: hoiCua(x), tl: chuTl(x, tl[x.ma]), mau: mauCua(x), r: k.r, may: k.may, co: k.co, ghi: k.ghi, diem: x.diem, viet: !x.q || x.q.k !== 'chon' ? (x.i == null ? 1 : 0) : 0 }; });
}
function thongKe(ds, bai) {
  const n = bai.length;
  const cau = oCua(ds).filter((x) => x.c.loai !== 'W').map((x) => {
    const sai = {}; let soSai = 0;
    bai.forEach((b) => { if (b.kq.ct[x.ma].r >= 1) return; soSai++; const t = chuTl(x, b.tl[x.ma]) || '(bỏ trống)'; sai[t] = (sai[t] || 0) + 1; });
    return { ma: x.ma, loai: x.c.loai, hoi: hoiCua(x), mau: mauCua(x), sai: soSai, hay: Object.keys(sai).sort((a, b) => sai[b] - sai[a]).slice(0, 3).map((t) => ({ t, n: sai[t] })) };
  }).filter((x) => x.sai).sort((a, b) => b.sai - a.sai).slice(0, 15);
  return { n, tb: n ? Math.round((10 * bai.reduce((s, b) => s + (b.diem || 0), 0)) / n) / 10 : null, cau };
}
const soCau = (ds) => ds.reduce((s, c) => s + (c.loai === 'C' ? c.da.length : c.loai === 'D' ? c.cau.length : 1), 0);

module.exports = { LOAI, TEN_LOAI, NGUONG_CHU, kho, docFile, layCau, choEm, dapAn, sachTl, cham, bangO, thongKe, oCua, mauCua, soCau, soChu, chuan, DIR };
