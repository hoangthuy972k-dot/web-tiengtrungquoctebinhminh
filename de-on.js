// Kho cau hoi "Đề ôn theo bài khóa" + may cham (2026-12-15, co giao: tich bai khoa 1, 2 cua bai dang day + bai cu -> ra 1 de on).
// Kho: de-on/<cap>-<bai>.txt (cach viet: de-on/HUONG-DAN.md). Moi cau co ma on dinh <bai>.<khoa>.<loai><thu tu>, vd "3.1.G2".
// Cau hoi gui cho hoc sinh KHONG kem dap an; khoa-hoc.js goi cac ham nay.
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'de-on');

const LOAI = ['G', 'C', 'X', 'D', 'S', 'V', 'T', 'W'];
const TEN_LOAI = { G: 'Gõ chữ Hán theo pinyin', C: 'Điền từ vào đoạn văn', X: 'Xếp thành câu', D: 'Đọc hiểu', S: 'Sửa câu sai', V: 'Viết lại câu', T: 'Dịch sang tiếng Trung', W: 'Viết đoạn ngắn' };
const NGUONG_CHU = 50; // doan ngan: so chu toi thieu (HSK 3)
// Cac cap co kho de on (2026-12-16: mo rong ra moi cap). Thu tu = thu tu hien trong trinh soan.
const CAP = ['yct', 'hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6', 'hsk1v3', 'hsk2v3', 'hsk3v3', 'hsk4v3'];
const TEN_CAP = { yct: 'YCT', hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6', hsk1v3: 'HSK 1 (3.0)', hsk2v3: 'HSK 2 (3.0)', hsk3v3: 'HSK 3 (3.0)', hsk4v3: 'HSK 4 (3.0)' };
const NGUONG_CAP = { yct: 15, hsk1: 20, hsk1v3: 20, hsk2: 30, hsk2v3: 30, hsk3: 50, hsk3v3: 50, hsk4: 80, hsk4v3: 80, hsk5: 100, hsk6: 120 };
const nguongCua = (cap) => NGUONG_CAP[cap] || NGUONG_CHU;
// file du lieu bai hoc cua cap (HSK 2 cu: bai-N-data.js)
// cap duoi: tu vung da hoc truoc cap nay (tu dien giai thich + kiem tra tu la)
const CAP_DUOI = {
  yct: ['yct'], hsk1: ['hsk1'], hsk2: ['hsk2', 'hsk1'], hsk3: ['hsk3', 'hsk2', 'hsk1'], hsk4: ['hsk4', 'hsk3', 'hsk2', 'hsk1'],
  hsk5: ['hsk5', 'hsk4', 'hsk3', 'hsk2', 'hsk1'], hsk6: ['hsk6', 'hsk5', 'hsk4', 'hsk3', 'hsk2', 'hsk1'],
  hsk1v3: ['hsk1v3'], hsk2v3: ['hsk2v3', 'hsk1v3'], hsk3v3: ['hsk3v3', 'hsk2v3', 'hsk1v3'], hsk4v3: ['hsk4v3', 'hsk3v3', 'hsk2v3', 'hsk1v3'],
};
const tienToBai = (cap) => (cap === 'hsk2' ? 'bai-' : cap + '-bai-');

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
  const capFile = (/^([a-z0-9]+)-\d+\.txt$/.exec(tenFile || '') || [])[1] || '';
  const loi = (n, t) => { throw new Error(tenFile + ':' + (n + 1) + ' ' + t); };
  noiDung.split(/\r?\n/).forEach((dong, n) => {
    const d = dong.trim();
    if (!d || d[0] === '%') return; // % = ghi chu (vd '% ten: 王方 李明' khai bao ten rieng cho tools/kiem-de-on.js)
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
    const c = { ma: khoa + '.' + k + dem[k], khoa, loai: k, giai, cap: capFile };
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
      c.tu = ds[0]; c.da = ds.map((x) => x.join('')); c.thuTu = ds;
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
    .replace(/[\s,。!?、;:"'“”‘’()….·~\-—《》<>「」『』【】\[\]]/g, '')
    .replace(/\d{1,2}(?!\d)/g, (x, i, t) => (/\d/.test(t[i - 1] || '') ? x : soHan(x)))
    .replace(/儿(?!子)/g, '').replace(/[她它]/g, '他').replace(/星期日/g, '星期天').replace(/(一点|一个人)都(?=[不没])/g, '$1也').replace(/哪里/g, '哪').replace(/这里/g, '这').replace(/那里/g, '那');
}
function lcs(a, b) {
  const d = new Array(b.length + 1).fill(0);
  for (const x of a) { let t = 0; for (let j = 1; j <= b.length; j++) { const c = d[j]; d[j] = x === b[j - 1] ? t + 1 : Math.max(d[j], d[j - 1]); t = c; } }
  return d[b.length];
}
const soChu = (s) => (String(s || '').match(/[㐀-鿿]/g) || []).length;
/* ---- cau tra loi tuong duong (2026-12-21 co giao: "tra loi tuong duong cung tinh dung, khong can y het dap an") ----
   Ngoai cac cach viet da ghi trong kho, may con nhan:
   - tu dong nghia da hoc (中文 = 汉语, 非常 / 特别 = 很, 您 = 你, 哪个国家的人 = 哪国人…);
   - them / bot 的, 啊, 呀, 啦 (了 thi khong: thieu / thua 了 la loi ngu phap, chi duoc nua diem);
   - dua tu chi thoi gian len truoc / ra sau chu ngu (我今天… = 今天我…).
   Cau "sua cau sai" ma loi nam dung o cac cho nay (vd sai vi tri thoi gian, thua 的) thi KHONG noi long — van so y het. */
const TUONG_DUONG = [
  ['哪个国家的人', '哪国人'], ['哪个国家', '哪国'], ['中文', '汉语'], ['母亲', '妈妈'], ['父亲', '爸爸'], ['您', '你'],
  ['非常', '很'], ['特别', '很'], ['十分', '很'], ['经常', '常常'], ['立刻', '马上'], ['可是', '但是'], ['不过', '但是'],
  ['计算机', '电脑'], ['认为', '觉得'], ['好多', '很多'], ['许多', '很多'], ['开心', '高兴'],
  ['点钟', '点'], ['礼拜天', '星期天'], ['礼拜', '星期'], ['怎样', '怎么样'], ['喜爱', '喜欢'], ['跟', '和'], ['与', '和'],
  ['周一', '星期一'], ['周二', '星期二'], ['周三', '星期三'], ['周四', '星期四'], ['周五', '星期五'], ['周六', '星期六'], ['周天', '星期天'],
].sort((a, b) => b[0].length - a[0].length);
function long(s) {
  let t = chuan(s);
  TUONG_DUONG.forEach(([a, b]) => { if (t.indexOf(a) >= 0) t = t.split(a).join(b); });
  return t.replace(/[的啊呀啦]/g, '');
}
const SO_HAN = '零一二三四五六七八九十百千万两半';
const THOI = new RegExp('^(?:(?:今天|明天|昨天|后天|前天|今年|明年|去年|现在|上午|下午|中午|晚上|早上|早晨|每天|周末|星期[一二三四五六天]|[这上下]个?(?:星期|月)|[' + SO_HAN + ']+点(?:半|[' + SO_HAN + ']+分|一刻|三刻)?|[' + SO_HAN + ']+月[' + SO_HAN + ']+[号日]))+');
const CHU_NGU = /^(我们|你们|他们|咱们|大家|我|你|他)/;
// Cac dang "long" cua mot cau dung: chinh no + dao tu thoi gian (chu ngu ngan <= 6 chu dung truoc thoi gian)
function bienCau(a) {
  const l = long(a), ra = [l];
  for (let i = 1; i <= Math.min(6, l.length - 1); i++) {
    const m = THOI.exec(l.slice(i));
    if (m) { ra.push(m[0] + l.slice(0, i) + l.slice(i + m[0].length)); break; }
  }
  const m = THOI.exec(l), cn = m && CHU_NGU.exec(l.slice(m[0].length));
  if (cn) ra.push(cn[0] + m[0] + l.slice(m[0].length + cn[0].length));
  return ra;
}
const tapBien = (da) => { const t = new Set(); da.forEach((a) => bienCau(a).forEach((x) => t.add(x))); return t; };
// Tu tieng Trung ghi trong yeu cau (vd "dùng 呢", "dùng 怎么") ma moi dap an deu co -> em phai dung dung tu do
function tuBatBuoc(yc, da) {
  return (String(yc || '').match(/[㐀-鿿]+/g) || []).filter((w) => da.every((a) => chuan(a).indexOf(chuan(w)) >= 0));
}
// So dap an ngan nam trong cau em viet (khong dinh vao chu so khac: 二 khong khop 十二)
function coChua(n, a) {
  if (!a) return false;
  for (let i = n.indexOf(a); i >= 0; i = n.indexOf(a, i + 1)) {
    if (SO_HAN.indexOf(n[i - 1]) < 0 && SO_HAN.indexOf(n[i + a.length]) < 0) return true;
  }
  return false;
}
const GHI_TD = 'Khác câu mẫu nhưng cùng nghĩa — máy vẫn tính đúng.';
// kieu: 'tu' (go chu, xep cau: phai dung y het) · 'ngan' (tra loi ngan trong bai doc) · 'cau' (sua cau, viet lai, dich)
// -> { r: 0 | 0.5 | 1 (ti le diem), ghi }
function chamCau(da, v, kieu, hoi, yc) {
  const n = chuan(v);
  if (!n) return { r: 0, ghi: '' };
  if (da.some((a) => chuan(a) === n)) return { r: 1, ghi: '' };
  if (kieu === 'tu' || (hoi && chuan(hoi) === n)) return { r: 0, ghi: '' };
  const bien = tapBien(da), ln = long(v);
  if (kieu === 'cau' && hoi && bienCau(hoi).indexOf(ln) >= 0) return { r: 0, ghi: '' }; // chep lai cau de, chi them / bot 的…
  const longDuoc = !hoi || !bienCau(hoi).some((x) => bien.has(x));
  const du = tuBatBuoc(yc, da).every((w) => n.indexOf(chuan(w)) >= 0);
  if (longDuoc && du && bien.has(ln)) return { r: 1, ghi: GHI_TD };
  if (kieu === 'ngan') {
    const dai = Math.max.apply(null, da.map((a) => chuan(a).length));
    if (n.length <= dai * 3 + 12 && da.some((a) => coChua(n, chuan(a)) || coChua(ln, long(a)))) return { r: 1, ghi: 'Em viết thành câu dài hơn nhưng có đúng đáp án — máy vẫn tính đúng.' };
    return { r: 0, ghi: '' };
  }
  const m = Math.max.apply(null, da.map((a) => { const c = chuan(a), lc = long(a); return Math.max(lcs(n, c) / Math.max(n.length, c.length), lc && ln ? lcs(ln, lc) / Math.max(ln.length, lc.length) : 0); }));
  return m >= 0.82 && du ? { r: 0.5, ghi: 'Gần đúng, được nửa điểm. Em so lại với câu mẫu nhé.' } : { r: 0, ghi: '' };
}
function chamY(q, v) {
  const n = chuan(v);
  if (!n) return { r: 0, ghi: '' };
  if (q.da.some((a) => chuan(a) === n)) return { r: 1, ghi: '' };
  const ln = long(v);
  if (tapBien(q.da).has(ln)) return { r: 1, ghi: '' };
  const co = q.y.filter((g) => g.some((w) => n.indexOf(chuan(w)) >= 0 || (long(w) && ln.indexOf(long(w)) >= 0))).length;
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
  const nguong = nguongCua(c.cap);
  let r = n ? (Math.min(1, n / nguong) + Math.min(1, dung.length / can)) / 2 : 0;
  const ghi = [n + '/' + nguong + ' chữ', 'dùng ' + dung.length + '/' + can + ' từ cần có' + (dung.length ? ' (' + dung.join('、') + ')' : '')];
  if (n >= 20 && khac / n < 0.3) { r *= 0.3; ghi.push('chữ lặp lại quá nhiều'); }
  const nn = chuan(s), bd = chuan(baiDoc);
  let chep = false;
  for (let i = 0; i + 18 <= nn.length && !chep; i += 6) if (bd.indexOf(nn.slice(i, i + 18)) >= 0) chep = true;
  if (chep) { r *= 0.5; ghi.push('có đoạn chép từ bài đọc'); }
  // tru diem theo loi may soat duoc (2026-12-15 co dong y): loi ngu phap -10%, loi dau cau -5%, toi da -50%
  const soat = n ? soatDoan(s) : null;
  if (soat && soat.loi.length) {
    const dau = soat.loi.filter((l) => /dấu/.test(l.ly)).length, np = soat.loi.length - dau;
    const tru = Math.min(0.5, np * 0.1 + dau * 0.05);
    r = Math.max(0, r - tru);
    ghi.push('trừ ' + Math.round(tru * 100) + '% vì ' + (np ? np + ' lỗi ngữ pháp' : '') + (np && dau ? ', ' : '') + (dau ? dau + ' lỗi dấu câu' : ''));
  }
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
// Bai dang lam do (luu tam, 2026-12-18): nhu sachTl, rieng cau xep tu (X) la mang chi so o cua choEm(c).tu — em con dang xep
function sachNhap(ds, vao) {
  vao = vao && typeof vao === 'object' && !Array.isArray(vao) ? vao : {};
  const chu = {};
  Object.keys(vao).forEach((k) => { if (!Array.isArray(vao[k])) chu[k] = vao[k]; });
  const tl = sachTl(ds, chu);
  ds.forEach((c) => {
    if (c.loai !== 'X') return;
    delete tl[c.ma];
    const v = vao[c.ma];
    if (!Array.isArray(v)) return;
    const s = v.filter((j, i) => Number.isInteger(j) && j >= 0 && j < c.tu.length && v.indexOf(j) === i);
    if (s.length) tl[c.ma] = s;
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
    if (x.q) k = x.q.k === 'chon' ? { r: v === x.q.dap ? 1 : 0, ghi: '' } : x.q.y ? chamY(x.q, v) : chamCau(x.q.da, v, 'ngan', x.q.hoi);
    else if (x.i != null) k = { r: v != null && chuan(v) === chuan(x.c.da[x.i]) ? 1 : 0, ghi: '' };
    else if (x.c.loai === 'W') k = chamDoan(x.c, v, baiDoc);
    else k = chamCau(x.c.da, v, x.c.loai === 'G' || x.c.loai === 'X' ? 'tu' : 'cau', x.c.hoi, x.c.loai === 'V' ? x.c.yc : '');
    k.r = Math.round(k.r * 100) / 100;
    if (sua[x.ma] != null) { k.may = k.r; k.r = sua[x.ma]; k.co = 1; if (k.ghi && k.r === 1 && x.c.loai !== 'W') k.ghi = ''; }
    ct[x.ma] = k;
    duoc += k.r * x.diem; tong += x.diem;
    const p = phan[x.c.loai] || (phan[x.c.loai] = { d: 0, t: 0, sai: 0, n: 0 });
    p.d += k.r * x.diem; p.t += x.diem; p.n++; if (k.r < 1) p.sai++;
  });
  return { ct, phan, diem: tong ? Math.round((100 * duoc) / tong) / 10 : 0, dung: Object.values(ct).filter((k) => k.r === 1).length, tong: Object.keys(ct).length };
}

/* ---------- may chi loi trong cau em viet (khong dung AI) ----------
   So cau em voi cach viet dung GAN NHAT (theo tu), roi noi ro: tu nao dat sai cho, thieu tu nao, thua tu nao,
   viet nham chu nao; kem quy tac ngu phap cua cac tu lien quan. Tra { sua: cau dung gan nhat, loi: [cau], qt: [quy tac] } */
const DAU = /[\s，。！？、；：,.!?;:"'“”‘’（）()…·]/g;
const QUY_TAC = [
  [/^把$/, 'Câu chữ 把: chủ ngữ + 把 + tân ngữ + động từ + thành phần khác (了, bổ ngữ…). Phủ định 没 / 不 đứng trước 把.'],
  [/^被$/, 'Câu chữ 被: người/vật chịu tác động + 被 + người làm + động từ + thành phần khác. Phủ định 没 đứng trước 被.'],
  [/^(了)$/, '了 ngay sau động từ báo việc đã xong; 了 cuối câu báo việc đã xảy ra hoặc có thay đổi.'],
  [/^过$/, '过 đứng ngay sau động từ, chỉ đã từng làm.'],
  [/^着$/, '着 đứng ngay sau động từ, chỉ trạng thái đang kéo dài.'],
  [/^都$/, '都 đứng sau những người / vật mà nó bao quát, ngay trước động từ.'],
  [/^也$/, '也 đứng sau chủ ngữ, ngay trước động từ hoặc tính từ.'],
  [/^(就|才)$/, '就 / 才 đứng sau chủ ngữ (nếu có), ngay trước động từ; vế chỉ thời gian / điều kiện đứng trước.'],
  [/^(还|又|再|先|一直|经常|常常|马上|已经|一起|正在|总是|只|更|最)$/, 'Phó từ (已经, 一直, 马上, 一起, 还…) đứng sau chủ ngữ, trước động từ.'],
  [/^(没|没有|不|别)$/, 'Phủ định 不 / 没 / 别 đứng trước động từ, và trước cả 把, 被, cụm giới từ.'],
  [/^在$/, '在 + nơi chốn đứng trước động từ (khác tiếng Việt: "làm ở đâu").'],
  [/^(给|跟|和|对|从|向|离|往|为)$/, 'Cụm giới từ (给 / 跟 / 从 / 对… + danh từ) đứng trước động từ.'],
  [/^比$/, 'So sánh: A + 比 + B + tính từ (+ 多了 / 一点儿…). Không đặt 很 / 非常 trước tính từ.'],
  [/^得$/, 'Bổ ngữ trình độ: động từ + 得 + tính từ; có tân ngữ thì lặp động từ (说汉语说得…).'],
  [/^的$/, '的 nối định ngữ với danh từ: định ngữ + 的 + danh từ.'],
  [/^地$/, '地 nối trạng ngữ với động từ: tính từ + 地 + động từ.'],
  [/(的时候|以后|以前|时候)$/, '"…的时候 / 以后 / 以前" là vế chỉ thời gian, đặt đầu câu, trước vế chính.'],
  [/^(今天|明天|昨天|后天|前天|上午|下午|晚上|中午|早上|现在|刚才|周末|去年|明年|今年)$|^(星期|上个|下个|这个)|点$/, 'Từ chỉ thời gian đứng đầu câu hoặc ngay sau chủ ngữ, luôn trước động từ (không để cuối câu như tiếng Việt).'],
  [/^左右$/, '左右 đứng sau con số: 三点左右, 一个小时左右.'],
  [/^(吗|呢|吧|啊)$/, 'Trợ từ ngữ khí 吗 / 呢 / 吧 đứng cuối câu; câu đã có từ để hỏi (谁, 哪儿, 什么…) thì không thêm 吗.'],
  [/^(要|会|能|想|可以|应该|得)$/, 'Động từ năng nguyện (要, 会, 能, 想, 可以, 应该) đứng trước động từ chính.'],
  [/^一下$/, '一下 đứng ngay sau động từ: 看一下, 等一下.'],
  [/^(离开|到|去|来|回|进|出)$/, 'Động từ đi trước, nơi chốn (tân ngữ) theo sau: 离开办公室, 去图书馆.'],
];
function quyTac(tu) { for (const [re, t] of QUY_TAC) if (re.test(tu)) return t; return ''; }
// Cat cau thanh tu: lay tu dai nhat co trong tu dien / trong cac tu cua cau dung
function catTu(s, biet) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    let w = s[i];
    for (let n = Math.min(6, s.length - i); n > 1; n--) { const t = s.slice(i, i + n); if (biet.has(t)) { w = t; break; } }
    out.push(w); i += w.length;
  }
  return out;
}
// Day con chung dai nhat giua 2 day tu: tra ve danh dau vi tri khop o ca hai ben
function khop(a, b) {
  const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const ka = new Array(n).fill(-1), kb = new Array(m).fill(-1);
  let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { ka[i] = j; kb[j] = i; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
  return { n: d[0][0], ka, kb };
}
const q = (t) => '「' + t + '」';
// Nhom cac tu lien tiep thoa dieu kien thanh cum
function cum(ds, dk) { const r = []; let cur = null; ds.forEach((t, i) => { if (dk(i)) { if (cur && cur.den === i - 1) { cur.tu += t; cur.den = i; } else { cur = { tu: t, tu0: i, den: i }; r.push(cur); } } else cur = null; }); return r; }
function chiLoiCau(dsDung, em, biet, tuX) {
  const e0 = String(em || '').replace(DAU, '');
  if (!e0) return null;
  const tuBiet = new Set(biet);
  // cac cach viet dung -> day tu; chon cach gan voi bai em nhat
  const ung = dsDung.map((d) => { const day = tuX ? d : catTu(String(d).replace(DAU, ''), tuBiet); day.forEach((t) => tuBiet.add(t)); return { goc: Array.isArray(d) ? d.join('') : d, day: day.map((t) => t.replace(DAU, '')).filter(Boolean) }; });
  let tot = null;
  ung.forEach((u) => {
    const emDay = catTu(e0, tuBiet);
    const k = khop(emDay, u.day);
    const diem = k.n * 2 - (emDay.length - k.n) - (u.day.length - k.n);
    if (!tot || diem > tot.diem) tot = { diem, u, emDay, k };
  });
  const { u, emDay, k } = tot;
  // bai em gan nhu khong lien quan toi cau dung -> khong chi loi tung tu (dap an mau da hien)
  const chuKhop = u.day.filter((t, j) => k.kb[j] >= 0).join('').length, chuDung = u.day.join('').length;
  if (chuKhop < chuDung * 0.5) return null;
  const loi = [], lienQuan = [];
  // tu chua khop: co o ca hai ben -> dat sai cho; chi cau dung co -> thieu; chi bai em co -> thua
  const conDung = {};
  u.day.forEach((t, j) => { if (k.kb[j] < 0) conDung[t] = (conDung[t] || 0) + 1; });
  const emLech = emDay.map((t, i) => { if (k.ka[i] >= 0 || !conDung[t]) return false; conDung[t]--; return true; });
  const dungDoi = new Array(u.day.length).fill(false);
  emDay.forEach((t, i) => { if (!emLech[i]) return; const j = u.day.findIndex((x, jj) => x === t && k.kb[jj] < 0 && !dungDoi[jj]); if (j >= 0) dungDoi[j] = true; });
  cum(emDay, (i) => emLech[i]).forEach((c) => {
    let j = -1;
    for (let x = 0; x < u.day.length && j < 0; x++) if (dungDoi[x] && u.day.slice(x).join('').startsWith(c.tu)) j = x;
    if (j < 0) j = u.day.findIndex((x, jj) => dungDoi[jj] && x === emDay[c.tu0]);
    if (j < 0) return;
    let het = j, dai = 0; while (het < u.day.length && dai < c.tu.length) { dai += u.day[het].length; het++; }
    const truoc = u.day[j - 1], sau = u.day[het];
    loi.push('Em đặt ' + q(c.tu) + ' sai chỗ: phải đứng ' + (truoc ? 'sau ' + q(truoc) : 'đầu câu') + (sau ? ', trước ' + q(sau) : ', cuối câu') + '.');
    lienQuan.push(...emDay.slice(c.tu0, c.den + 1), truoc || '', sau || '');
  });
  const thieu = cum(u.day, (j) => k.kb[j] < 0 && !dungDoi[j]);
  const thua = cum(emDay, (i) => k.ka[i] < 0 && !emLech[i]);
  // thieu va thua o cung mot cho -> viet nham
  const daNoi = new Set();
  thua.forEach((t) => {
    const truocEm = emDay[t.tu0 - 1];
    const tt = thieu.find((h) => !daNoi.has(h) && (u.day[h.tu0 - 1] === truocEm || (t.tu0 === 0 && h.tu0 === 0)));
    if (tt && (tt.tu.startsWith(t.tu) || tt.tu.endsWith(t.tu))) { daNoi.add(tt); loi.push('Em viết thiếu chữ: ' + q(t.tu) + ' phải là ' + q(tt.tu) + '.'); }
    else if (tt) { daNoi.add(tt); loi.push('Em viết ' + q(t.tu) + ', đúng là ' + q(tt.tu) + '.'); lienQuan.push(tt.tu, t.tu); }
    else { loi.push('Thừa ' + q(t.tu) + ', bỏ đi.'); lienQuan.push(t.tu); }
  });
  thieu.forEach((h) => {
    if (daNoi.has(h)) return;
    const truoc = u.day[h.tu0 - 1], sau = u.day[h.den + 1];
    loi.push('Thiếu ' + q(h.tu) + (truoc ? ' sau ' + q(truoc) : sau ? ' trước ' + q(sau) : '') + '.');
    lienQuan.push(...u.day.slice(h.tu0, h.den + 1));
  });
  const qt = [];
  lienQuan.forEach((t) => { const r = quyTac(t); if (r && qt.indexOf(r) < 0) qt.push(r); });
  return { sua: u.goc, loi: loi.slice(0, 4), qt: qt.slice(0, 2) };
}
/* ---------- soat doan van em tu viet (W): bat loi hay gap cua hoc sinh Viet bang luat, tu sua ----------
   Moi luat: re (co co g), ham sua(m, ...nhom) -> doan thay the, ly do. Chi dung luat chac chan, it bat nham. */
const H = '[\u4e00-\u9fff]';
const LUONG = '个|本|件|张|位|口|只|条|天|年|岁|次|杯|瓶|块|辆|台|双|斤|公斤|种|节|家|位|门|份|把|首|封|间|层|座|句|课|点|分钟|小时|个月|星期';
const DOAN_LUAT = [
  [new RegExp('(^|[^第十百千万零一二三四五六七八九])二(' + LUONG + ')', 'g'), (m, a, b) => a + '两' + b, 'Trước lượng từ dùng 两, không dùng 二 (两个, 两本, 两点).'],
  [new RegExp('是(很|非常|特别|十分|太)(' + H + '{1,2})(?=[，。！？,.!?；]|$)', 'g'), (m, a, b) => a + b, 'Tính từ làm vị ngữ không cần 是: 我很高兴, không nói 我是很高兴.'],
  [new RegExp('比([^，。！？,.!?]{1,8}?)(很|非常|十分|特别|太)(' + H + ')', 'g'), (m, a, b, c) => '比' + a + c, 'Câu so sánh 比 không dùng 很 / 非常 / 太 trước tính từ; muốn nhấn mạnh dùng 更 hoặc thêm 多了 / 一点儿 phía sau.'],
  [new RegExp('(很|非常|太|特别)(' + H + '{1,2})极了', 'g'), (m, a, b) => b + '极了', '…极了 đã có nghĩa "cực kỳ", không thêm 很 / 非常 phía trước.'],
  [/(非常|很|太|特别)(很|非常|特别)/g, (m, a) => a, 'Chỉ dùng một phó từ mức độ (很 hoặc 非常), không dùng chồng hai từ.'],
  [new RegExp('([一二两三四五六七八九十几多]+个' + H + '{1,3})们', 'g'), (m, a) => a, 'Đã có số lượng (三个…) thì không thêm 们: 三个学生, không nói 三个学生们.'],
  [new RegExp('(^|[^有])一点儿(贵|累|难|冷|热|远|忙|饿|渴|疼|胖|晚|不舒服|不高兴|难过|担心|紧张)', 'g'), (m, a, b) => a + '有点儿' + b, '"Hơi…" (không hài lòng) là 有点儿 + tính từ; 一点儿 đứng SAU tính từ: 便宜一点儿.'],
  [new RegExp('(跑|说|写|做|唱|跳|走|学|睡|起|考|画|打|游|讲|读|洗|玩|长|过|开|来|吃|穿|准备|回答|休息|工作|学习|完成|介绍|打扫|解决)的(很(?![多少])|非常|太|特别|真|不太|不好|不错|好|快|慢)', 'g'), (m, a, b) => a + '得' + b, 'Bổ ngữ trình độ dùng 得 sau động từ: 跑得很快, 说得很好 (không phải 的).'],
  [new RegExp('(学习|工作|吃饭|看书|上课|见面|休息|买东西|玩儿|玩|等你|等他|等我)在([^，。！？,.!?；]{1,6})(?=[，。！？,.!?；]|$)', 'g'), (m, a, b) => '在' + b + a, '在 + nơi chốn đứng TRƯỚC động từ: 我在学校学习, không nói 我学习在学校.'],
  [/(昨天|前天|上个星期|上个月|去年|刚才|上周)([^。！？.!?]*?)不(去|来|吃|看|买|做|写|上|回|学|喝|睡|说|告诉|知道)/g, (m, a, b, c) => a + b + '没' + c, 'Việc đã qua (昨天, 去年…) phủ định bằng 没, không dùng 不.'],
  [/(明天|下次|以后|下个星期|下个月|明年)([^。！？.!?]*?)又/g, (m, a, b) => a + b + '再', 'Lặp lại trong tương lai dùng 再 (明天再来); 又 dùng cho việc đã lặp lại rồi.'],
  [/(哪儿|哪里|为什么|怎么样|多少|谁)([^。！？.!?]*?)吗(?=[？?。]|$)/g, (m, a, b) => a + b + '呢', 'Câu đã có từ để hỏi (哪儿, 为什么, 谁…) thì không thêm 吗; có thể thêm 呢 hoặc bỏ hẳn.'],
  [new RegExp('(^|[^不太])太(?![太阳])(' + H + '{1,2})(?=[，。！,.!；]|$)', 'g'), (m, a, b) => a + '太' + b + '了', '太 + tính từ thường đi với 了 ở cuối: 太好了, 太贵了.'],
  [new RegExp('(很|非常|特别)(好|大|小|漂亮|高兴|有意思|重要|新|贵|便宜|远|热闹|干净|聪明|认真|可爱|舒服)(朋友|人|地方|东西|书|电影|衣服|房子|老师|学生|菜|工作|机会|问题|办法|天气|饭馆|公司|城市|孩子)', 'g'), (m, a, b, c) => a + b + '的' + c, 'Cụm "很 + tính từ" đứng trước danh từ phải có 的: 很好的朋友.'],
  [/(的|是|在|和|也|都|就|我|你|他|她)\1/g, (m, a) => a, 'Gõ lặp chữ, bỏ bớt một chữ.'],
];
const VIEC_QUA = /(好久|很久|多久|几天|几年|个月|年|天)$/;
function soatDoan(text) {
  let s = String(text || '').trim();
  if (!s) return null;
  const loi = [];
  for (const [re, f, ly] of DOAN_LUAT) {
    s = s.replace(re, (...g) => {
      const m = g[0];
      const moi = f(...g.slice(0, -2));
      if (moi === m) return m;
      if (loi.length < 10) loi.push({ goc: m, sua: moi, ly });
      return moi;
    });
  }
  // 没 + dong tu + 了 (tru 好久没…了, 没有了)
  s = s.replace(new RegExp('([^。！？.!?，,]*?)没(' + H + '{1,2})了', 'g'), (m, truoc, v) => {
    if (v === '有' || VIEC_QUA.test(truoc.replace(/\s/g, ''))) return m;
    const moi = truoc + '没' + v;
    if (loi.length < 10) loi.push({ goc: '没' + v + '了', sua: '没' + v, ly: 'Phủ định bằng 没 thì bỏ 了: 我没去, không nói 我没去了.' });
    return moi;
  });
  // dau cau kieu tieng Viet -> dau Trung, cau cuoi thieu dau
  const truocDau = s;
  s = s.replace(/,\s*/g, '，').replace(/\.\s*/g, '。').replace(/\?\s*/g, '？').replace(/!\s*/g, '！');
  if (s !== truocDau) { const co = [...new Set((truocDau.match(/[,.?!]/g) || []))]; const doi = { ',': '，', '.': '。', '?': '？', '!': '！' }; loi.push({ goc: co.join(' '), sua: co.map((c) => doi[c]).join(' '), ly: 'Viết tiếng Trung dùng dấu câu toàn khổ (，。？！), không dùng dấu kiểu tiếng Việt.' }); }
  if (/[\u4e00-\u9fff]$/.test(s)) { s += '。'; loi.push({ goc: '', sua: '。', ly: 'Câu cuối thiếu dấu kết thúc (。).' }); }
  return { loi, sua: s };
}

// tuDien: Map(zh -> { py, vn, hv }) cua khoa-hoc.js (co the bo trong)
function chiLoi(x, v, tuDien) {
  if (v == null || v === '') return null;
  const td = tuDien || new Map();
  const nghia = (w) => { const t = td.get(w); return t ? q(w) + ' (' + t.py + ': ' + t.vn + ')' : q(w); };
  const c = x.c;
  if (c.loai === 'W') {
    const r = soatDoan(v);
    if (!r || !r.loi.length) return null;
    return { doan: true, sua: r.sua, loi: r.loi.map((l) => (l.goc ? q(l.goc) + ' → ' + q(l.sua) : 'Thêm ' + q(l.sua)) + ': ' + l.ly), qt: [] };
  }
  if (x.q) {
    if (x.q.k === 'chon') return null;
    if (x.q.y) { // tu tra loi: con thieu y nao
      const n = chuan(v);
      const thieu = x.q.y.filter((g) => !g.some((w) => n.indexOf(chuan(w)) >= 0));
      return thieu.length ? { loi: ['Câu trả lời còn thiếu ý có ' + thieu.map((g) => q(g[0])).join(', ') + '.'], qt: [] } : null;
    }
    return null;
  }
  if (x.i != null) { // dien tu
    const dung = c.da[x.i];
    return v === dung ? null : { loi: ['Em chọn ' + nghia(v) + ', chỗ này cần ' + nghia(dung) + '.'], qt: [] };
  }
  if (c.loai === 'G') {
    const dung = c.da[0], em = String(v).replace(DAU, '');
    if (em === dung) return null;
    const t = td.get(em), d = td.get(dung);
    const boDau = (p) => String(p || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const ganAm = t && d && boDau(t.py) === boDau(d.py) ? (t.py.toLowerCase() === d.py.toLowerCase() ? ' — cùng âm nhưng khác chữ, khác nghĩa' : ' — gần âm (khác thanh), khác chữ, khác nghĩa') : '';
    return { loi: ['Em gõ ' + nghia(em) + ganAm + '. Pinyin ' + c.py + ' ở đây là ' + nghia(dung) + '.'], qt: [] };
  }
  if (c.loai === 'X') return chiLoiCau(c.thuTu || [c.tu], v, c.tu, true);
  if (c.loai === 'S' || c.loai === 'V' || c.loai === 'T') return chiLoiCau(c.da, v, td.keys(), false);
  return null;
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
function bangO(ds, tl, kq, tuDien) {
  return oCua(ds).map((x) => { const k = kq.ct[x.ma]; const cl = k.r < 1 || x.c.loai === 'W' ? chiLoi(x, tl[x.ma], tuDien) : null; return { cl, ma: x.ma, loai: x.c.loai, hoi: hoiCua(x), tl: chuTl(x, tl[x.ma]), mau: mauCua(x), r: k.r, may: k.may, co: k.co, ghi: k.ghi, diem: x.diem, viet: !x.q || x.q.k !== 'chon' ? (x.i == null ? 1 : 0) : 0 }; });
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
/* ---------- cau trung noi dung (2026-12-21) ----------
   Co: "khong cho lap lai noi dung". Moi cau trong kho co vai cau Trung chinh (dap an, cau de, cau trong doan / bai doc).
   Hai cau "trung" khi co 1 cau giong het, cau nay nam tron trong cau kia, hoac >= 80% cap chu (bigram) giong nhau.
   Trinh soan dung trungCua(cap)[ma] de khong rut 2 cau trung vao cung 1 de (vd. cau xep 我上楼去给你拿一把伞 + cau dich co dap an y het). */
function dauCau(c) {
  const v = [];
  const t = (s) => { s = chuan(String(s || '')); if (s.length >= 6 && v.indexOf(s) < 0) v.push(s); };
  const tach = (s) => String(s || '').split(/[。！？!?；;]/).forEach(t);
  if (c.loai === 'G') tach(c.truoc + c.da[0] + c.sau);
  if (c.loai === 'X' || c.loai === 'T') tach(c.da[0]);
  if (c.loai === 'S' || c.loai === 'V') { tach(c.hoi); tach(c.da[0]); }
  if (c.loai === 'C') tach(c.manh.map((m, i) => m + (c.da[i] || '')).join(''));
  if (c.loai === 'D') tach(c.doan.join(''));
  return v;
}
const TRUNG = {};
function trungCua(cap) {
  if (TRUNG[cap]) return TRUNG[cap];
  const k = kho()[cap], ra = {};
  if (!k) return ra;
  const cs = [], chiSo = new Map(); // bigram -> [so thu tu cau]
  for (const c of k.cau.values()) cs.push({ ma: c.ma, loai: c.loai, ds: dauCau(c) });
  cs.forEach((x, i) => {
    x.bg = x.ds.map((s) => { const b = new Set(); for (let j = 0; j < s.length - 1; j++) b.add(s.slice(j, j + 2)); return b; });
    const tat = new Set(); x.bg.forEach((b) => b.forEach((g) => tat.add(g)));
    tat.forEach((g) => { if (!chiSo.has(g)) chiSo.set(g, []); chiSo.get(g).push(i); });
  });
  const giong = (a, A, b, B) => { if (a === b || a.indexOf(b) >= 0 || b.indexOf(a) >= 0) return true; let n = 0; A.forEach((g) => { if (B.has(g)) n++; }); return n / Math.min(A.size, B.size) >= 0.8; };
  cs.forEach((x, i) => {
    const dem = new Map();
    x.bg.forEach((b) => b.forEach((g) => (chiSo.get(g) || []).forEach((j) => { if (j > i) dem.set(j, (dem.get(j) || 0) + 1); })));
    dem.forEach((n, j) => {
      const y = cs[j];
      if (n < 3 || (x.loai === 'D' && y.loai === 'D')) return;
      if (x.ds.some((s, p) => y.ds.some((u, q) => giong(s, x.bg[p], u, y.bg[q])))) { (ra[x.ma] = ra[x.ma] || []).push(y.ma); (ra[y.ma] = ra[y.ma] || []).push(x.ma); }
    });
  });
  TRUNG[cap] = ra;
  return ra;
}
const soCau = (ds) => ds.reduce((s, c) => s + (c.loai === 'C' ? c.da.length : c.loai === 'D' ? c.cau.length : 1), 0);

const BAN_CHAM = 2; // tang khi doi cach cham -> bai da nop duoc cham lai (chi nang diem, khong ha)
module.exports = { trungCua, dauCau, BAN_CHAM, long, CAP, CAP_DUOI, TEN_CAP, nguongCua, tienToBai, soatDoan, chiLoi, LOAI, TEN_LOAI, NGUONG_CHU, kho, docFile, layCau, choEm, dapAn, sachTl, sachNhap, cham, bangO, thongKe, oCua, mauCua, soCau, soChu, chuan, DIR };
