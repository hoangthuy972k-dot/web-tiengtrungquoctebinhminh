// Gan nghia tieng Viet cho cau "xep tu thanh cau" trong ngan hang Che do lop hoc (public/js/lop-*.js).
// Cau nao chua co context (nghia) thi lay tu tools/xep-cau-vn/nghia.json (khoa = cau Trung bo dau cau, khoang trang).
// Tro choi (Dua ki thu, /choi, /dk, nong trai...) hien nghia nay TRUOC cac the chu de em biet can xep cau gi.
// Chay: node tools/xep-cau-vn/dien.js            (sua tai cho cac file lop-*.js)
//       node tools/xep-cau-vn/dien.js --kiem     (chi dem, khong ghi)
// tools/build-lop.js cung doc nghia.json nen sinh lai lop-*.js van giu nghia.
const fs = require('fs');
const path = require('path');
const GOC = path.join(__dirname, '..', '..');
const khoa = (s) => String(s || '').replace(/[\s，。？！、；：,.?!;:"'“”‘’「」『』《》（）()…—\-·~～]/g, '');
const NGHIA = JSON.parse(fs.readFileSync(path.join(__dirname, 'nghia.json'), 'utf8'));
const kiem = process.argv.includes('--kiem');
let tong = 0, them = 0, con = 0;
for (const f of fs.readdirSync(path.join(GOC, 'public/js')).filter((f) => /^lop-.+\.js$/.test(f))) {
  const p = path.join(GOC, 'public/js', f);
  const src = fs.readFileSync(p, 'utf8');
  const m = /^(window\.LOP_DATA\[("[^"]+")\] = )(.*);\s*$/m.exec(src);
  if (!m) continue;
  const data = JSON.parse(m[3]);
  let doi = 0;
  data.forEach((b) => (b.sorts || []).forEach((s) => {
    tong++;
    if (String(s.context || '').trim()) return;
    const v = NGHIA[khoa(s.answer)];
    if (v) { s.context = v; doi++; them++; } else con++;
  }));
  if (doi && !kiem) {
    const moi = src.slice(0, m.index) + m[1] + JSON.stringify(data) + ';' + src.slice(m.index + m[0].length).replace(/^\s*/, '\n');
    fs.writeFileSync(p, moi);
  }
  if (doi) console.log(f, '+' + doi);
}
console.log('Cau xep: ' + tong + ' · vua gan nghia: ' + them + ' · con thieu: ' + con + (kiem ? ' (chi kiem, chua ghi)' : ''));
