/* Ghep cac bai 顶石中文 da soan vao web:
   node tools/gan-dingshi.js <thu-muc-soan> 2 3 4 ...
   <thu-muc-soan> co dingshi-meta/bai-N.json va dingshi-npt/bai-N.json (do tro ly soan).
   · chep meta/npt vao tools/dingshi-meta, tools/dingshi-npt
   · sinh trang public/lessons/dingshi-bai-N.html (khuon bai 1)
   · gop ngu phap chia theo diem -> public/js/ngu-phap-tab-dingshi.js
   · dang ky bai trong public/js/data.js (APP_DATA.lessons.dingshi)
   Xong chay: node tools/stamp-assets.js --that */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const [, , SRC, ...ds] = process.argv;

ds.forEach(function (n) {
  ['dingshi-meta', 'dingshi-npt'].forEach(function (d) {
    const f = path.join(SRC, d, 'bai-' + n + '.json');
    JSON.parse(fs.readFileSync(f, 'utf8')); // hong thi dung ngay
    const dich = path.join(__dirname, d, 'bai-' + n + '.json');
    if (path.resolve(f) !== path.resolve(dich)) fs.copyFileSync(f, dich);
  });
  execFileSync(process.execPath, [path.join(__dirname, 'build-dingshi-page.js'), String(n)], { stdio: 'inherit' });
});

// Ngu phap chia theo diem
const NPT = path.join(__dirname, 'dingshi-npt');
const so = fs.readdirSync(NPT).map((f) => (f.match(/^bai-(\d+)\.json$/) || [])[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
let js = '/* Ngữ pháp chia theo điểm — 顶石中文 (dùng với ngu-phap-tab.js). SINH TỰ ĐỘNG bằng tools/gan-dingshi.js\n' +
  '   từ tools/dingshi-npt/bai-N.json — sửa ở đó rồi chạy lại, đừng sửa tay file này. */\n' +
  'window.NGU_PHAP_TAB = window.NGU_PHAP_TAB || {};\n';
so.forEach(function (n) {
  js += 'window.NGU_PHAP_TAB["/lessons/dingshi-bai-' + n + '.html"] = ' + fs.readFileSync(path.join(NPT, 'bai-' + n + '.json'), 'utf8').trim() + ';\n';
});
fs.writeFileSync(path.join(ROOT, 'public', 'js', 'ngu-phap-tab-dingshi.js'), js);

// Danh sach bai trong app
const META = path.join(__dirname, 'dingshi-meta');
const bai = fs.readdirSync(META).map((f) => (f.match(/^bai-(\d+)\.json$/) || [])[1]).filter(Boolean).map(Number).sort((a, b) => a - b)
  .filter((n) => fs.existsSync(path.join(ROOT, 'public', 'lessons', 'dingshi-bai-' + n + '.html')));
const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/&amp;/g, '&') + "'";
const entries = bai.map(function (n) {
  const m = JSON.parse(fs.readFileSync(path.join(META, 'bai-' + n + '.json'), 'utf8'));
  return '      {\n' +
    "        id: 'dingshi-l" + n + "',\n" +
    '        number: ' + n + ',\n' +
    '        title: ' + q(m.vn) + ',\n' +
    '        titleHanzi: ' + q(m.zh) + ',\n' +
    '        titlePinyin: ' + q(m.py) + ',\n' +
    '        topic: ' + q(m.topic) + ',\n' +
    '        vocabCount: ' + m.vocabCount + ',\n' +
    '        dialogueCount: 1,\n' +
    '        grammarCount: ' + m.grammar.length + ',\n' +
    "        fullPageUrl: '/lessons/dingshi-bai-" + n + ".html'\n" +
    '      }';
}).join(',\n');
const DATA = path.join(ROOT, 'public', 'js', 'data.js');
// data.js co the la CRLF (git tren Windows): lam viec voi LF roi tra lai dang cu
const goc = fs.readFileSync(DATA, 'utf8');
const eol = goc.indexOf('\r\n') >= 0 ? '\r\n' : '\n';
let d = goc.replace(/\r\n/g, '\n');
const re = /(\n    dingshi: \[\n)[\s\S]*?(\n    \],\n    yct: \[)/;
if (!re.test(d)) throw new Error('Khong thay khoi dingshi trong data.js');
d = d.replace(re, (a, b, c) => b + entries + c);
fs.writeFileSync(DATA, eol === '\n' ? d : d.replace(/\n/g, eol));
console.log('Da ghep ' + ds.join(', ') + ' · app co ' + bai.length + ' bai 顶石中文 · ngu phap ' + so.length + ' bai');
console.log("Nho chay tiep: node tools/gon-ngu-phap.js (bo cau trung, cau thua o phan Ngu phap)");
