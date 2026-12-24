// Gop file OCR (dong "y x | chu") thanh van ban sach: bo dau cach giua chu Han, sap theo y.
// Dung: node gop-ocr.js <thu-muc-ocr>  -> ghi <thu-muc>/sach.txt (moi trang co tieu de ===== pNNN)
const fs = require('fs'), path = require('path');
const D = process.argv[2];
const CJK = '\\u2e80-\\u9fff\\uff00-\\uffef\\u3000-\\u303f\\u2014-\\u2027';
const gon = (s) => s.replace(new RegExp('([' + CJK + '])\\s+(?=[' + CJK + '])', 'g'), '$1')
  .replace(new RegExp('([' + CJK + '])\\s+(?=[0-9A-Za-z])', 'g'), '$1').replace(new RegExp('([0-9A-Za-z.])\\s+(?=[' + CJK + '])', 'g'), '$1');
let out = '';
for (const f of fs.readdirSync(D).filter((f) => /^p\d+\.txt$/.test(f)).sort()) {
  const rows = fs.readFileSync(path.join(D, f), 'utf8').split('\n').filter(Boolean).map((l) => {
    const m = l.match(/^(\d+) (\d+) \| (.*)$/); return m ? { y: +m[1], x: +m[2], t: gon(m[3]) } : null;
  }).filter(Boolean);
  // gom cac dong cung hang (y gan nhau) -> noi bang " | "
  rows.sort((a, b) => a.y - b.y || a.x - b.x);
  const hang = [];
  for (const r of rows) {
    const h = hang[hang.length - 1];
    if (h && Math.abs(h.y - r.y) < 14) h.cot.push(r); else hang.push({ y: r.y, cot: [r] });
  }
  out += '===== ' + f.replace('.txt', '') + '\n' + hang.map((h) => h.cot.sort((a, b) => a.x - b.x).map((c) => c.t).join('  |  ')).join('\n') + '\n';
}
fs.writeFileSync(path.join(D, 'sach.txt'), out);
console.log('ok', out.length);
