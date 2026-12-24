// Dung game Ho Chieu Van Dam tu thu muc nguon/ : node mau-game/ho-chieu-van-dam/nguon/dung.js
//  1) ban web: public/ho-chieu.html + public/css/ho-chieu.css + public/js/ho-chieu.js (anh: public/images/ho-chieu/*.jpg)
//  2) ban 1 file chay khong can mang: mau-game/ho-chieu-van-dam/index.html (khong dua len git)
// Sua noi dung o du-lieu.js, tro choi o tro-choi.js, giao dien o kieu.css — KHONG sua thang file trong public/.
const fs = require('fs'), path = require('path'), d = __dirname, PUB = path.join(d, '../../../public');
const doc = f => fs.readFileSync(path.join(d, f), 'utf8').replace(/\r\n/g, '\n');
const ds = JSON.parse(doc('anh/nguon-anh.json'));
const coNho = id => fs.existsSync(path.join(PUB, 'images/ho-chieu/nho', id + '.jpg'));
const anh = web => Object.fromEntries(ds.map(a => [a.id, {
  nho: web ? '/images/ho-chieu/nho/' + a.id + '.jpg' : coNho(a.id) ? 'data:image/jpeg;base64,' + fs.readFileSync(path.join(PUB, 'images/ho-chieu/nho', a.id + '.jpg')).toString('base64') : '',
  src: web ? '/images/ho-chieu/' + a.id + '.jpg' : 'data:image/jpeg;base64,' + fs.readFileSync(path.join(PUB, 'images/ho-chieu', a.id + '.jpg')).toString('base64'),
  alt: a.alt, tg: a.tg, gp: a.gp, trang: a.trang.split('?')[0]
}]));
const js = web => [`const WEB = ${web};`, doc('ban-do.js'), doc('du-lieu.js'), doc('de-bai.js'), doc('phim.js'), doc('nhan-vat.js'), 'const ANH = ' + JSON.stringify(anh(web)) + ';', doc('tu-dien.js'), doc('canh-noi.js'), doc('tro-choi.js'), doc('nhac.js'), doc('app.js')].join('\n');
const FONT = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&family=Noto+Serif+SC:wght@600;700&display=swap';
const MO = 'Cầm hộ chiếu đi khắp Trung Quốc trên bản đồ: ngắm cảnh, nếm món ngon, học từ mới, chơi thử thách riêng của từng thành phố rồi đóng dấu.';
const THAN = '<div id="app"><header class="tren"></header><main></main></div>';

// --- 0. kiem: chu Han nao trong noi dung / cau do chua co phien am trong tu-dien.js
{
  const { tach } = new Function(doc('du-lieu.js') + doc('tu-dien.js') + '\nreturn { tach };')(), thieu = new Set();
  const chuoi = (doc('du-lieu.js').split('// Ten 31 tinh')[0] + doc('tro-choi.js') + doc('de-bai.js').split('// ---------- QUA')[0] + doc('phim.js').replace(/tg: '[^']*'/g, '')).replace(/^\s*\/\/.*$/gm, '').match(/(['"`])(?:(?!\1).)*[一-龥](?:(?!\1).)*\1/g) || [];
  chuoi.forEach(s => tach(s.slice(1, -1)).forEach(x => x.la && !'冫令氵可火丁土成雨彐骨胡每少田'.includes(x.w) && thieu.add(x.w + ' (' + s.slice(0, 40) + ')')));
  if (thieu.size) console.log('CHUA CO PHIEN AM:', [...thieu].join(' | '));
}

// --- 1. ban web (giu khoi seo:start..seo:end do tools/seo-lessons.js sinh)
const f = path.join(PUB, 'ho-chieu.html'), cu = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const seo = (cu.match(/<!-- seo:start[\s\S]*?<!-- seo:end -->\r?\n?/) || [''])[0];
fs.writeFileSync(f, `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<!-- Sinh tu mau-game/ho-chieu-van-dam/nguon (node .../dung.js). Mo thang file .html -> chuyen sang /ho-chieu qua Node; Node xoa the duoi. -->
<meta http-equiv="refresh" content="0;url=/ho-chieu" data-chi-tep>
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/images/app/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Hi Hán">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<title>Hộ Chiếu Vạn Dặm 万里行 · Hi Hán 喜汉</title>
${seo}<meta name="description" content="${MO}">
<meta name="theme-color" content="#fffaf0">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONT}" rel="stylesheet">
<link rel="stylesheet" href="/css/ho-chieu.css">
</head>
<body>
${THAN}
<script src="/js/doc-zh.js"></script>
<script src="/js/cau-sai.js"></script>
<script src="/js/nho-tu.js"></script>
<script src="/js/ho-chieu.js"></script>
</body>
</html>
`);
fs.writeFileSync(path.join(PUB, 'css/ho-chieu.css'), '/* SINH TU mau-game/ho-chieu-van-dam/nguon/kieu.css — sua o do roi chay dung.js */\n' + doc('kieu.css'));
fs.writeFileSync(path.join(PUB, 'js/ho-chieu.js'), "/* Ho Chieu Van Dam (/ho-chieu) — SINH TU mau-game/ho-chieu-van-dam/nguon, sua o do roi chay dung.js */\n(function () {\n'use strict';\n" + js(true) + '\n})();\n');

// --- 2. ban 1 file
fs.writeFileSync(path.join(d, '..', 'index.html'), `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hộ Chiếu Vạn Dặm</title>
<meta name="claude:search" content="Trò chơi du lịch học tiếng Trung cho học sinh Việt Nam. ${MO} Educational China map travel game.">
<link rel="stylesheet" href="${FONT}">
<style>
${doc('kieu.css')}</style>
</head>
<body>
${THAN}
<script>
${js(false).replace(/<\/script/gi, '<\\/script')}</script>
</body>
</html>
`);
console.log('Da dung', ds.length, 'anh; js web', Math.round(fs.statSync(path.join(PUB, 'js/ho-chieu.js')).size / 1024) + ' KB');
