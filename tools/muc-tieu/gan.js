// Gop tools/muc-tieu/<cap>.js -> public/js/muc-tieu-bai.js (window.MUC_TIEU_BAI).
// Moi bai: [{ m: muc tieu giao tiep, b: buoc luyen (dialog|grammar|speak|writing|retell), zh: cau mau lay nguyen tu bai }]
// Chay: node tools/muc-tieu/gan.js   roi   node tools/kiem-muc-tieu.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const CAP = ['hsk1v3', 'hsk2v3', 'hsk3v3', 'hsk4v3', 'yct', 'hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6'];
const out = {};
CAP.forEach((c) => {
  const f = path.join(__dirname, c + '.js');
  if (!fs.existsSync(f)) return;
  const x = require(f);
  Object.keys(x).forEach((k) => { out['/lessons/' + k + '.html'] = x[k].map((r) => ({ m: r[0], b: r[1], zh: r[2] })); });
});
const s = '/* Muc tieu giao tiep tung bai — "Sau bai nay em noi duoc..." (sinh tu tools/muc-tieu/*.js bang tools/muc-tieu/gan.js, KHONG sua tay).\n' +
  '   m: muc tieu · b: buoc luyen muc tieu do · zh: cau mau lay nguyen van tu bai. Kiem: node tools/kiem-muc-tieu.js */\n' +
  'window.MUC_TIEU_BAI = ' + JSON.stringify(out, null, 0).replace(/\],"/g, '],\n"') + ';\n';
fs.writeFileSync(path.join(ROOT, 'public', 'js', 'muc-tieu-bai.js'), s);
console.log('Da ghi ' + Object.keys(out).length + ' bai -> public/js/muc-tieu-bai.js');
