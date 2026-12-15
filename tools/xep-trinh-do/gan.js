// Soan kho cau hoi cho trang /xep-trinh-do (bai kiem tra xep trinh do 5 phut).
// Doc tu vung + cau vi du cua cac bai hoc (public/js/<cap>-bai-N-data.js), ghi public/js/xep-trinh-do-du-lieu.js
// (window.XTD_DU_LIEU = {...}). La file .js chu khong phai .json de Node tu dong dau ?v= trong the <script>
// — CDN cua Hostinger giu file tinh 7 ngay, file .json tai bang fetch se khong co ?v=.
//   node tools/xep-trinh-do/gan.js        -> ghi file
//   node tools/xep-trinh-do/gan.js xem    -> chi in thong ke + vai mau, khong ghi
// Moi cap: tu lay tu NUA SAU cua cap (bai giua -> cuoi) de phan loai duoc ai that su hoc het cap do;
// tu da co o cap thap hon thi bo (khong hoi HSK 6 bang tu HSK 1). Dao tron co dinh (hat giong) nen
// chay lai ra cung mot file.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const GOC = path.join(__dirname, '..', '..');
const JS = path.join(GOC, 'public', 'js');
const RA = path.join(GOC, 'public', 'js', 'xep-trinh-do-du-lieu.js');
const XEM = process.argv[2] === 'xem';

const CAP = [
  { id: 'hsk1v3', ten: 'HSK 1 · 3.0' },
  { id: 'hsk2v3', ten: 'HSK 2 · 3.0' },
  { id: 'hsk3v3', ten: 'HSK 3 · 3.0' },
  { id: 'hsk4v3', ten: 'HSK 4 · 3.0' },
  { id: 'hsk5', ten: 'HSK 5' },
  { id: 'hsk6', ten: 'HSK 6' },
];
const SO_NGHIA = 32; // cau "chu Han -> nghia" moi cap
const SO_DIEN = 16; // cau "chon tu dien vao cau" moi cap
const SO_NHIEU = 90; // tu dung lam phuong an nhieu (ca cap)

// Tu loai duoc hoi; bo ten rieng, thanh ngu dai, tro tu, than tu, hau to...
const LOAI_DUOC = /^(Danh từ|Động từ|Tính từ|Phó từ|Liên từ|Lượng từ|Đại từ|Giới từ|Động từ năng nguyện)/;
function nhomLoai(pos) {
  const p = String(pos || '');
  if (/^Danh từ riêng/.test(p)) return '';
  const m = LOAI_DUOC.exec(p);
  if (!m) return '';
  return m[1] === 'Động từ năng nguyện' ? 'Động từ' : m[1];
}

// Hat giong co dinh -> dao tron on dinh
let hat = 20261215;
function ngauNhien() { hat = (hat * 1103515245 + 12345) & 0x7fffffff; return hat / 0x7fffffff; }
function tron(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(ngauNhien() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

function docBai(cap, so) {
  const f = path.join(JS, cap + '-bai-' + so + '-data.js');
  if (!fs.existsSync(f)) return null;
  const sb = { window: {}, document: { addEventListener() {}, querySelector() { return null; } } };
  vm.runInNewContext(fs.readFileSync(f, 'utf8') + '\n;this.__t = typeof vocabData !== "undefined" ? vocabData : null;', sb, { timeout: 4000 });
  return sb.__t || [];
}

// Nghia gon: nghia dau tien (truoc ";"), bo ngoac neu dai; dai qua thi bo tu
function nghiaGon(vn) {
  let s = String(vn || '').split(/[;；]/)[0].trim();
  if (s.length > 38) s = s.replace(/\s*[（(][^)）]*[)）]/g, '').trim();
  if (s.length > 38) {
    const phay = s.split(',').map((x) => x.trim()).filter(Boolean);
    s = phay.slice(0, 2).join(', ');
  }
  if (!s || s.length > 38 || /^[(（]/.test(s) || /[一-鿿]/.test(s)) return '';
  return s;
}
// Tu chuyen nganh / it dung (ghi chu trong bai) thi khong dem ra hoi xep trinh do
const IT_DUNG = /chuyên môn|chuyên ngành|thuật ngữ|ít dùng|văn viết cổ|cổ văn|tên riêng|phương ngữ/i;
const ghiChu = (v) => [].concat(v.explain || [], v.usage || '').join(' ');
const nghiaDau = (s) => s.split(',')[0].replace(/[()（）]/g, '').trim().toLowerCase();
const laHan = (s) => /^[一-鿿]{1,4}$/.test(s);

const daCo = new Set(); // tu da xuat hien o cap thap hon
const kq = { v: 1, cap: [] };
const tk = [];

for (const cap of CAP) {
  const bai = [];
  for (let so = 1; so <= 60; so++) { const d = docBai(cap.id, so); if (d) bai.push({ so, tu: d }); }
  const nBai = bai.length;
  const tuCap = [];
  const thayCap = new Set();
  bai.forEach((b) => b.tu.forEach((v) => {
    const zh = String(v.zh || '').trim();
    if (!zh) return;
    const daThay = daCo.has(zh) || thayCap.has(zh);
    thayCap.add(zh);
    if (daThay || !laHan(zh)) return;
    const lo = nhomLoai(v.pos), vn = nghiaGon(v.vn);
    if (!lo || !vn || IT_DUNG.test(ghiChu(v))) return;
    const cau = [];
    const vd = (v.exList && v.exList.length ? v.exList : [{ zh: v.ex_zh, py: v.ex_py, vn: v.ex_vn }]);
    vd.forEach((e) => {
      const s = String((e && e.zh) || '').trim();
      if (!s || s.split(zh).length !== 2) return; // tu xuat hien dung 1 lan
      const dai = s.length;
      if (dai < 6 || dai > (cap.id === 'hsk5' || cap.id === 'hsk6' ? 34 : 28)) return;
      if (/[A-Za-z0-9_＿]/.test(s)) return;
      cau.push({ s, py: String(e.py || ''), vn: String(e.vn || '') });
    });
    // Dien tu: chi tu 2 chu tro len (1 chu hay dinh vao chu ben canh thanh tu khac) va mot tu loai (tu nhieu nghia de co 2 dap an)
    const dienDuoc = zh.length >= 2 && !/\//.test(String(v.pos || ''));
    tuCap.push({ zh, py: String(v.py || ''), vn, lo, bai: b.so, nua: b.so > nBai * 0.4, cau: dienDuoc ? cau : [] });
  }));
  thayCap.forEach((z) => daCo.add(z));

  // Moi nghia chi 1 tu (tranh 2 phuong an cung nghia)
  const theoNghia = new Set();
  const sach = tuCap.filter((t) => { const k = nghiaDau(t.vn); if (theoNghia.has(k)) return false; theoNghia.add(k); return true; });
  const sau = tron(sach.filter((t) => t.nua));
  const dien = sau.filter((t) => t.cau.length).slice(0, SO_DIEN);
  const dungDien = new Set(dien.map((t) => t.zh));
  const nghia = sau.filter((t) => !dungDien.has(t.zh)).slice(0, SO_NGHIA);
  const dungHoi = new Set([...dungDien, ...nghia.map((t) => t.zh)]);
  const nhieu = tron(sach.filter((t) => !dungHoi.has(t.zh))).slice(0, SO_NHIEU);

  // Danh sach tu chung cua cap: [zh, py, vn, loai, bai]; cau hoi tro vao chi so
  const tu = [], chiSo = new Map();
  const them = (t) => { if (!chiSo.has(t.zh)) { chiSo.set(t.zh, tu.length); tu.push([t.zh, t.py, t.vn, t.lo, t.bai]); } return chiSo.get(t.zh); };
  const m = nghia.map(them);
  const f = dien.map((t) => {
    const c = t.cau[Math.floor(ngauNhien() * t.cau.length)];
    return [them(t), c.s.replace(t.zh, '＿＿'), c.py, c.vn];
  });
  nhieu.forEach(them);
  kq.cap.push({ id: cap.id, ten: cap.ten, nBai, tu, m, f });
  tk.push(cap.id + ': ' + nBai + ' bai, ' + tuCap.length + ' tu moi hop le, hoi nghia ' + m.length + ', dien tu ' + f.length + ', tong tu ' + tu.length);
}

console.log(tk.join('\n'));
let loi = 0;
kq.cap.forEach((c) => {
  if (c.m.length < 20 || c.f.length < 10) { console.log('LOI: ' + c.id + ' it cau qua'); loi++; }
  c.tu.forEach((t) => { if (!t[0] || !t[2]) { console.log('LOI tu rong', c.id, t); loi++; } });
  c.f.forEach((x) => { if (x[1].indexOf('＿＿') < 0) { console.log('LOI cau khong co cho trong', c.id, x); loi++; } });
});
if (XEM) {
  kq.cap.forEach((c) => {
    console.log('\n== ' + c.ten);
    c.m.slice(0, 4).forEach((i) => console.log('  nghia:', c.tu[i][0], '=', c.tu[i][2], '(' + c.tu[i][3] + ', bai ' + c.tu[i][4] + ')'));
    c.f.slice(0, 3).forEach((x) => console.log('  dien:', x[1], '->', c.tu[x[0]][0]));
  });
}
if (loi) { console.log('\nCo ' + loi + ' loi — khong ghi file.'); process.exit(1); }
if (!XEM) {
  fs.mkdirSync(path.dirname(RA), { recursive: true });
  fs.writeFileSync(RA, '// Tu dong tao boi tools/xep-trinh-do/gan.js — dung sua tay.\nwindow.XTD_DU_LIEU = ' + JSON.stringify(kq) + ';\n');
  console.log('\nDa ghi ' + path.relative(GOC, RA) + ' (' + Math.round(fs.statSync(RA).size / 1024) + ' KB)');
}
