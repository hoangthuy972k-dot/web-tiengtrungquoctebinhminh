/* Bai tap ngu phap "bo cu" (truoc nam trong app.js: var GRAMMAR_EXERCISES = {...}, ~480 KB)
   nay tach ra tung cap: public/js/grammar-ex-<cap>.js, gan window.GRAMMAR_EX — app.js chi
   tai file cua cap khi hoc sinh mo phan Ngu phap (ensureGrammarFile).

   Cach dung:
     node tools/tach-grammar-ex.js <app.js cu> --that   tach khoi GRAMMAR_EXERCISES cua file cu ra cac file moi
     node tools/tach-grammar-ex.js <app.js cu>          chi KIEM TRA: hop cac file grammar-ex-*.js hien tai
                                                         phai giong HET doi tuong GRAMMAR_EXERCISES trong file cu
   (file cu: vd `git show 13335f15:public/js/app.js > app-cu.js`)
   Kiem tra ca: moi bai nam dung file cua cap minh (cap cua bai = cap ensureGrammarFile dung). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const util = require('util');

const ROOT = path.join(__dirname, '..');
const JS = path.join(ROOT, 'public', 'js');

// Cap cua 1 bai theo duong dan (giong LEVEL cua app.js: hsk1-bai-N, bai-N = HSK2 cu, hsk3-, hsk4-)
function capCua(url) {
  const m = /^\/lessons\/(?:(hsk1|hsk3|hsk4)-)?bai-\d+\.html$/.exec(url);
  if (!m) return null;
  return m[1] || 'hsk2';
}

function layCu(file) {
  const src = fs.readFileSync(file, 'utf8');
  const a = src.indexOf('var GRAMMAR_EXERCISES = {');
  if (a < 0) throw new Error('Khong thay "var GRAMMAR_EXERCISES = {" trong ' + file);
  const b = src.indexOf('\n  };', a);
  const lit = src.slice(a + 'var GRAMMAR_EXERCISES = '.length, b + 4);
  return vm.runInNewContext('(' + lit.replace(/;\s*$/, '') + ')', {});
}

function docMoi() {
  const sb = { window: {} };
  fs.readdirSync(JS).filter((f) => /^grammar-ex-[a-z0-9]+\.js$/.test(f)).sort().forEach((f) => {
    const truoc = Object.keys(sb.window.GRAMMAR_EX || {});
    vm.runInNewContext(fs.readFileSync(path.join(JS, f), 'utf8'), sb);
    const cap = f.replace(/^grammar-ex-|\.js$/g, '');
    Object.keys(sb.window.GRAMMAR_EX || {}).filter((k) => truoc.indexOf(k) < 0).forEach((k) => {
      if (capCua(k) !== cap) throw new Error(k + ' nam trong ' + f + ' nhung cap cua bai la ' + capCua(k));
    });
  });
  return sb.window.GRAMMAR_EX || {};
}

if (require.main === module) {
  const cuFile = process.argv[2];
  if (!cuFile || cuFile === '--that') { console.error('Thieu duong dan app.js cu'); process.exit(2); }
  const cu = layCu(cuFile);
  if (process.argv.includes('--that')) {
    const theoCap = {};
    Object.keys(cu).forEach((url) => {
      const cap = capCua(url);
      if (!cap) throw new Error('Khong biet cap cua ' + url);
      (theoCap[cap] = theoCap[cap] || []).push(url);
    });
    Object.keys(theoCap).forEach((cap) => {
      const dong = theoCap[cap].map((url) => JSON.stringify(url) + ':' + JSON.stringify(cu[url]));
      const out = '// Bai tap ngu phap ' + cap + ' (bo cu, truoc nam trong app.js — tools/tach-grammar-ex.js). app.js nap khi mo phan Ngu phap.\n' +
        'window.GRAMMAR_EX = Object.assign(window.GRAMMAR_EX || {}, {\n' + dong.join(',\n') + '\n});\n';
      fs.writeFileSync(path.join(JS, 'grammar-ex-' + cap + '.js'), out);
      console.log('grammar-ex-' + cap + '.js: ' + theoCap[cap].length + ' bai, ' + Buffer.byteLength(out) + ' byte');
    });
  }
  const moi = docMoi();
  const ok = util.isDeepStrictEqual(JSON.parse(JSON.stringify(cu)), JSON.parse(JSON.stringify(moi))) &&
    util.isDeepStrictEqual(Object.keys(cu).sort(), Object.keys(moi).sort()); // app.js chi tra theo url, thu tu khoa khong anh huong
  // so sanh them ban than (khong qua JSON) de bat gia tri undefined bi mat khi ghi JSON
  // (structuredClone dua ve cung 1 realm; gap ham thi nem loi -> cung coi la khac)
  let okTho = false;
  try { okTho = util.isDeepStrictEqual(structuredClone(cu), structuredClone(moi)); } catch (e) { okTho = false; }
  const soCau = Object.keys(cu).reduce((n, k) => n + cu[k].reduce((m, g) => m + (Array.isArray(g.items) ? g.items.length : 1), 0), 0);
  console.log('Bai: ' + Object.keys(cu).length + ' cu / ' + Object.keys(moi).length + ' moi; cau: ' + soCau);
  if (!ok || !okTho) { console.error('KHAC NHAU: hop cac file grammar-ex-*.js khong giong GRAMMAR_EXERCISES cu'); process.exit(1); }
  console.log('GIONG HET');
}
