// node tools/sbt-giai/kiem.js [id...]  → doi chieu public/js/sbt-giai/<id>.json voi cac cau cua bai
// Moi khoa: { why: 'Vì sao chọn …' (bat buoc), dich: 'dịch đề/lời nghe' (tuy chon, khi data chua co vn) }
const fs = require('fs'), path = require('path');
const { dsCau, dsBai, GOC } = require('./chung');
const ids = process.argv.slice(2).length ? process.argv.slice(2) : dsBai();
let loi = 0, du = 0, thieuFile = [];
for (const id of ids) {
  const f = path.join(GOC, 'public', 'js', 'sbt-giai', id + '.json');
  if (!fs.existsSync(f)) { thieuFile.push(id); continue; }
  let g; try { g = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.log(id + ': JSON hong — ' + e.message); loi++; continue; }
  const cau = dsCau(id), keys = new Set(cau.map((c) => c.key));
  const bao = [];
  cau.forEach((c) => {
    const v = g[c.key];
    if (!v || typeof v.why !== 'string' || v.why.trim().length < 15) { bao.push(c.key + ' thieu why'); return; }
    if (v.dich != null && typeof v.dich !== 'string') bao.push(c.key + ' dich khong phai chu');
    Object.keys(v).forEach((k) => { if (k !== 'why' && k !== 'dich') bao.push(c.key + ' truong la: ' + k); });
    if (/<(?!br>|b>|\/b>)/i.test(v.why + (v.dich || ''))) bao.push(c.key + ' co the HTML la');
  });
  Object.keys(g).forEach((k) => { if (!keys.has(k)) bao.push('khoa thua: ' + k); });
  if (bao.length) { loi += bao.length; console.log(id + ': ' + bao.slice(0, 8).join(' · ') + (bao.length > 8 ? ' … (+' + (bao.length - 8) + ')' : '')); }
  else du++;
}
console.log('Bai du loi giai: ' + du + '/' + ids.length + (thieuFile.length ? ' · chua co file: ' + thieuFile.length : '') + ' · loi: ' + loi);
process.exitCode = loi ? 1 : 0;
