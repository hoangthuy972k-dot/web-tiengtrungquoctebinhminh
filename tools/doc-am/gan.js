// Tao public/js/am-tiet.js: moi am tiet + thanh (vd 'chuan1') -> 1 chu Han chi co MOT cach doc, de giong doc cua may doc dung am do.
// Chay: node tools/doc-am/gan.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const { pinyin } = require('pinyin-pro');
const { tachAm } = require('../../public/js/tach-am.js');
const JS = path.join(__dirname, '../../public/js');
const dem = {};
for (const f of fs.readdirSync(JS).filter((x) => /bai-\d+-data\.js$/.test(x))) {
  for (const c of fs.readFileSync(path.join(JS, f), 'utf8').match(/[㐀-鿿]/g) || []) dem[c] = (dem[c] || 0) + 1;
}
for (let k = 0x4e00; k <= 0x9fa5; k++) { const c = String.fromCharCode(k); if (!dem[c]) dem[c] = 0; }
// Chu giong doc hay doc lech / hiem gap voi may (tranh dung lam mau)
const TRANH = new Set([...'一不了着过的地得呢吗吧啊儿们艹萬敖']);
const GHI = { yi1: '衣', er2: '儿', a1: '啊', o1: '喔', le4: '乐', de2: '德', ne4: '讷', te4: '特', weng1: '翁',
  ao1: '凹', ao2: '熬', ao3: '袄', an3: '俺', an4: '暗', ang1: '肮', er3: '耳', ya3: '雅', ye1: '耶', wa3: '瓦', wan1: '弯', wan4: '万', wai3: '崴', wang2: '王', wo4: '卧',
  yu1: '淤', yu2: '鱼', yu3: '雨', yu4: '玉', yue1: '约', yuan1: '冤', yuan2: '圆', yuan3: '远', bu4: '布' };
const ra = {};
const ds = Object.keys(dem).sort((a, b) => dem[b] - dem[a]);
// chi lay chu thong dung: bang GB2312 cap 1 gan dung = chu co mat trong bai hoc; con thieu moi lay chu ngoai bai (uu tien ma nho)
for (const c of ds) {
  if (TRANH.has(c)) continue;
  const p = pinyin(c, { multiple: true, type: 'array' });
  if (new Set(p).size !== 1) continue;
  const am = tachAm(p[0]);
  if (!am || !am.th || am.nhi) continue;
  if (!dem[c]) continue;
  const k = (am.dau + am.py.slice(am.dau.length)).normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC') + am.th;
  if (!ra[k]) ra[k] = c;
}
Object.assign(ra, GHI);
const ks = Object.keys(ra).sort();
fs.writeFileSync(path.join(JS, 'am-tiet.js'), '/* tools/doc-am/gan.js tao — dung sua tay. Am tiet + thanh -> chu Han mot cach doc, cho giong doc cua may. */\nwindow.AM_TIET = {' + ks.map((k) => (/ü/.test(k) ? "'" + k + "'" : k) + ":'" + ra[k] + "'").join(',') + '};\n');
console.log(ks.length, 'am tiet');
