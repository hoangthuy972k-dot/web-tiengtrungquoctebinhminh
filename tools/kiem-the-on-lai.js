/* Kiểm tra "Thẻ ôn lại tại chỗ" (public/js/the-on-lai.js) trên dữ liệu thật của mọi bài.
   Với mỗi bài: nạp public/js/<bai>-data.js + các .grammar-card của public/lessons/<bai>.html,
   chạy bộ ghép cho đáp án đúng của từng câu luyện tập (điền từ, xếp câu, trắc nghiệm,
   chọn từ / sửa câu, ghép từ, SGK chọn từ / A-B) -> in % câu có thẻ và vài ví dụ mỗi cấp.
   Cờ lạ: một từ/điểm ngữ pháp chiếm > 40% số thẻ của một bài (dấu hiệu ghép bừa).

   Cách dùng:  node tools/kiem-the-on-lai.js [cap] [--vd N] [--bai hsk4-bai-1]          */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const JS = path.join(ROOT, 'public', 'js');
const LS = path.join(ROOT, 'public', 'lessons');
const args = process.argv.slice(2);
const capLoc = args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a)) || '';
const soVd = Number((args[args.indexOf('--vd') + 1]) || 3) || 3;
const baiLoc = args.indexOf('--bai') >= 0 ? args[args.indexOf('--bai') + 1] : '';

// the-on-lai.js chạy trong vm (không có document -> bỏ phần gắn sự kiện)
const ctxOl = { window: {} };
vm.createContext(ctxOl);
vm.runInContext(fs.readFileSync(path.join(JS, 'the-on-lai.js'), 'utf8'), ctxOl);
const OL = ctxOl.window.TheOnLai;

function text(h) {
  return String(h || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim();
}
function nguPhap(html) {
  const sec = html.split('id="grammar"')[1];
  if (!sec) return [];
  return sec.split('<div class="grammar-card">').slice(1).map((c) => {
    const t = (c.match(/class="g-title">([\s\S]*?)<\/div>/) || [])[1] || '';
    const rule = (c.match(/class="g-rule">([\s\S]*?)<\/div>/) || [])[1] || '';
    const tbody = (c.match(/<tbody>([\s\S]*?)<\/tbody>/) || [])[1] || '';
    const rows = (tbody.match(/<tr>[\s\S]*?<\/tr>/g) || []).map((tr) => {
      const td = (tr.match(/<td[^>]*>([\s\S]*?)<\/td>/g) || []).map((x) => text(x.replace(/^<td[^>]*>|<\/td>$/g, '')));
      return { zh: td[0] || '', py: td[1] || '', vn: td[2] || '' };
    });
    return { title: text(t.replace(/<span class="g-num">[\s\S]*?<\/span>/, '')), ruleHtml: rule.trim(), rows };
  });
}
function napData(f) {
  const ctx = { window: {}, document: undefined };
  vm.createContext(ctx);
  const ten = ['vocabData', 'fillData', 'sortData', 'mcData', 'errorFixData', 'errorFixMode', 'matchData', 'sgkData'];
  vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8') + ';this.__d={' + ten.map((t) => t + ':typeof ' + t + '!=="undefined"?' + t + ':null').join(',') + '};', ctx);
  return ctx.__d;
}
function capCua(bai) { const m = bai.match(/^(hsk\dv?\d?|yct)-bai/); return m ? m[1] : 'hsk1cu'; }

// Câu luyện tập của bài -> [{dang, de, info}] (giống cách lesson-engine.js / app.js gọi)
function cacCau(d) {
  const out = [];
  (d.fillData || []).forEach((q) => out.push({ dang: 'fill', de: (q.pre || '') + '[' + q.ans + ']' + (q.post || ''), info: OL.info.fill(q) }));
  (d.sortData || []).forEach((s) => out.push({ dang: 'sort', de: s.ans, info: OL.info.sort(s) }));
  (d.mcData || []).forEach((q) => { const i = OL.info.mc(q); if (i) out.push({ dang: 'mc', de: q.q + ' → ' + q.opts[q.ans], info: i }); });
  (d.errorFixData || []).forEach((q) => out.push({ dang: 'errfix', de: q.wrong + ' → ' + q.opts[q.ans], info: OL.info.errfix(q, d.errorFixMode === 'wordchoice') }));
  (d.matchData || []).forEach((p) => out.push({ dang: 'match', de: p.left + '｜' + p.right, info: OL.info.match(p) }));
  (d.sgkData || []).forEach((p) => {
    if (p.kieu === 'kho') p.cau.forEach((c) => c.dap.forEach((dap) => out.push({ dang: 'sgk', de: c.s + ' [' + dap + ']', info: OL.info.sgkKho(c, dap) })));
    else if (p.kieu === 'ab') p.cau.forEach((c) => { const i = OL.info.sgkAb(c); if (i) out.push({ dang: 'sgk', de: c.s + ' → ' + c.opts[c.ans], info: i }); });
  });
  return out;
}

const files = fs.readdirSync(JS).filter((f) => /^((hsk\dv?\d?|yct)-)?bai-\d+-data\.js$/.test(f))
  .filter((f) => !capLoc || capCua(f) === capLoc)
  .filter((f) => !baiLoc || f === baiLoc + '-data.js')
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const theoCap = {};
const lạ = [];
files.forEach((f) => {
  const bai = f.replace('-data.js', '');
  const htmlF = path.join(LS, bai + '.html');
  const gp = fs.existsSync(htmlF) ? nguPhap(fs.readFileSync(htmlF, 'utf8')) : [];
  let d;
  try { d = napData(f); } catch (e) { console.log('!! không nạp được', f, e.message); return; }
  const bo = OL.tao({ vocab: d.vocabData || [], grammar: gp });
  const cap = capCua(bai);
  const c = theoCap[cap] || (theoCap[cap] = { bai: 0, cau: 0, co: 0, tu: 0, np: 0, npDiem: 0, npCoMau: 0, dang: {}, vd: [] });
  c.bai++; c.npDiem += gp.length; c.npCoMau += bo.soNguPhap;
  const dem = {};
  let coBai = 0;
  cacCau(d).forEach((x) => {
    const kq = bo.tim(x.info);
    const dg = c.dang[x.dang] || (c.dang[x.dang] = { cau: 0, co: 0 });
    c.cau++; dg.cau++;
    if (!kq) return;
    c.co++; dg.co++; coBai++;
    const nhan = kq.loai === 'tu' ? 'TỪ ' + kq.v.zh : 'NP ' + kq.g.title;
    kq.loai === 'tu' ? c.tu++ : c.np++;
    dem[nhan] = (dem[nhan] || 0) + 1;
    if (c.vd.length < 400) c.vd.push(bai + ' · ' + x.dang + ' · ' + x.de.replace(/\s+/g, ' ').slice(0, 60) + '  ⇒  ' + nhan + ' (' + kq.diem + ')');
  });
  Object.keys(dem).forEach((k) => { if (coBai >= 8 && dem[k] / coBai > 0.4) lạ.push(bai + ': ' + k + ' chiếm ' + dem[k] + '/' + coBai + ' thẻ'); });
});

let tongCau = 0, tongCo = 0;
Object.keys(theoCap).forEach((cap) => {
  const c = theoCap[cap];
  tongCau += c.cau; tongCo += c.co;
  console.log('\n== ' + cap + ' — ' + c.bai + ' bài · ' + c.co + '/' + c.cau + ' câu có thẻ (' + Math.round(c.co / Math.max(1, c.cau) * 100) + '%) · thẻ từ ' + c.tu + ', thẻ ngữ pháp ' + c.np +
    ' · điểm NP có từ khoá ' + c.npCoMau + '/' + c.npDiem);
  console.log('   theo dạng: ' + Object.keys(c.dang).map((k) => k + ' ' + Math.round(c.dang[k].co / c.dang[k].cau * 100) + '% (' + c.dang[k].co + '/' + c.dang[k].cau + ')').join(' · '));
  // vài ví dụ rải đều
  const b = Math.max(1, Math.floor(c.vd.length / soVd));
  for (let i = 0; i < c.vd.length && i / b < soVd; i += b) console.log('   · ' + c.vd[i]);
  const npVd = c.vd.filter((x) => x.indexOf('⇒  NP') >= 0);
  const b2 = Math.max(1, Math.floor(npVd.length / 2));
  for (let i = 0; i < npVd.length && i / b2 < 2; i += b2) console.log('   · ' + npVd[i]);
});
console.log('\nTỔNG: ' + tongCo + '/' + tongCau + ' câu có thẻ (' + Math.round(tongCo / Math.max(1, tongCau) * 100) + '%)');
if (lạ.length) { console.log('\nCờ lạ (một thẻ chiếm > 40% thẻ của bài):'); lạ.forEach((x) => console.log('  ' + x)); }
else console.log('Không có bài nào bị một thẻ chiếm quá 40%.');
