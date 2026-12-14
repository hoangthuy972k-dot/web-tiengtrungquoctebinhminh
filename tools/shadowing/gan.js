// node tools/shadowing/gan.js — dien pinyin + Han Viet cho cac bai trong nguon.js -> shadowing-bai.json (may chu doc)
const fs = require('fs'), path = require('path');
const { phien, HAN } = require('../../shadowing-phien');
const SUA = require('./sua.js');
let thieu = new Set(), loi = 0;
const ra = require('./nguon.js').concat(require('./phat-am.js')).map((b) => {
  let truoc = -1;
  const la = b.loai === 'phat-am';
  const cau = b.cau.trim().split('\n').filter(Boolean).map((d, i) => {
    const [s, e, zh0, vi] = d.split('|'), ghi = zh0[0] === '!', zh = zh0.replace(/^!/, ''), p = phien(zh), a = [...zh];
    if (!(+s >= truoc && +e > +s) || (!vi && !la)) { console.log('LOI', b.id, i, d); loi++; } truoc = +s;
    SUA.forEach(([cum, py, hv]) => { const n = [...cum].length; for (let k = 0; k + n <= a.length; k++) if (a.slice(k, k + n).join('') === cum) { if (py) py.split(' ').forEach((x, j) => { if (x !== '-') p.py[k + j] = x; }); if (hv) hv.split(' ').forEach((x, j) => { if (x !== '-') p.hv[k + j] = x; }); } });
    a.forEach((c, k) => { if (HAN.test(c) && (!p.py[k] || (!la && !p.hv[k]))) thieu.add(c); });
    return { s: +s, e: +e, zh, py: p.py, hv: p.hv, vi: vi || '', ...(ghi ? { ghi: 1 } : {}) };
  });
  return { ...b, cau };
});
fs.writeFileSync(path.join(__dirname, '../../shadowing-bai.json'), JSON.stringify(ra));
if (process.argv[2] === 'xem') ra.forEach((b) => { console.log('##', b.id); b.cau.forEach((c, i) => console.log(i + ' ' + c.zh + '\n   ' + c.py.filter(Boolean).join(' ') + '\n   ' + c.hv.filter(Boolean).join(' '))); });
console.log(ra.map((b) => b.id + ': ' + b.cau.length + ' cau').join(' · '), '| thieu Han Viet:', [...thieu].join('') || 'khong', loi ? '| LOI ' + loi : '');
