// Doc wbData cua mot bai va liet ke cac cau can loi giai (khoa giong app.js):
//   mocktest: 'L'/'R'/'W' + so cau  ·  blankdrill: 'D' + thu tu bang dien trong bai + '.' + so thu tu o (tu 0)
const vm = require('vm'), fs = require('fs'), path = require('path');
const GOC = path.join(__dirname, '..', '..');
function docBai(id) {
  const f = path.join(GOC, 'public', 'js', id + '-data.js');
  const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(f, 'utf8'), c);
  if (!c.wbData) throw new Error(id + ': khong co wbData');
  return c.wbData;
}
function dsCau(id) {
  const wb = docBai(id), out = []; let d = 0;
  wb.sections.forEach((s) => s.blocks.forEach((b) => {
    if (b.type === 'mocktest') {
      [['L', b.listening], ['R', b.reading], ['W', b.writing || []]].forEach(([k, list]) => list.forEach((q) => {
        if (!q.answer && !q.free) return;
        out.push({ key: k + q.n, loai: 'mt', phan: s.title, q });
      }));
    } else if (b.type === 'blankdrill') {
      (b.items || []).forEach((it, i) => out.push({ key: 'D' + d + '.' + i, loai: 'dien', bang: b.caption, it }));
      d++;
    }
  }));
  return out;
}
function dsBai() {
  return fs.readdirSync(path.join(GOC, 'public', 'js')).filter((f) => /-bai-\d+-data\.js$/.test(f))
    .filter((f) => fs.readFileSync(path.join(GOC, 'public', 'js', f), 'utf8').includes('var wbData'))
    .map((f) => f.replace(/-data\.js$/, ''));
}
module.exports = { docBai, dsCau, dsBai, GOC };
