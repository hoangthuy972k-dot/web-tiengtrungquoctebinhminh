/* Kiem tra mot bai 顶石中文 truoc khi ghep: node tools/dingshi/kiem.js <N> [N2 ...]
   Doc tools/dingshi-meta/bai-N.json, tools/dingshi-npt/bai-N.json, public/js/dingshi-bai-N-data.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');

const BIEN = ['vocabData', 'dialogData', 'synonymData', 'hvBridgeData', 'matchData', 'fillData', 'sortData', 'errorFixMode',
  'errorFixData', 'translateData', 'translateDataRev', 'writingData', 'speakingData', 'listenExamData', 'situationData',
  'registerData', 'retellData', 'sgkData'];
const KIEU_SGK = ['kho', 'ab', 'vitri', 'mr', 'gx', 'mp', 'bc', 'sx'];
const TONE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;

function kiem(n) {
  const loi = [];
  const L = (s) => loi.push(s);
  const fMeta = path.join(ROOT, 'tools', 'dingshi-meta', 'bai-' + n + '.json');
  const fNpt = path.join(ROOT, 'tools', 'dingshi-npt', 'bai-' + n + '.json');
  const fData = path.join(ROOT, 'public', 'js', 'dingshi-bai-' + n + '-data.js');
  let meta, npt, c;
  try { meta = JSON.parse(fs.readFileSync(fMeta, 'utf8')); } catch (e) { L('meta: ' + e.message); }
  try { npt = JSON.parse(fs.readFileSync(fNpt, 'utf8')); } catch (e) { L('npt: ' + e.message); }
  try {
    const s = fs.readFileSync(fData, 'utf8').replace(/^(const|let) /gm, 'var ');
    c = { window: {} }; vm.createContext(c); vm.runInContext(s, c, { filename: fData });
    BIEN.forEach((b) => { if (c[b] === undefined && c.window[b] !== undefined) c[b] = c.window[b]; });
  } catch (e) { L('data.js: ' + e.message); }
  if (!meta || !npt || !c) return loi;

  ['zh', 'py', 'vn', 'topic'].forEach((k) => { if (!meta[k]) L('meta thieu ' + k); });
  if (!/^第\d单元 .+篇 · .+/.test(meta.topic || '')) L('meta.topic phai dang “第u单元 X篇 · tieng Viet”: ' + meta.topic);
  BIEN.forEach((b) => {
    const v = c[b];
    if (v === undefined) L('thieu bien ' + b);
    else if (Array.isArray(v) && !v.length) L(b + ' rong');
  });
  if (c.trucQuanData) L('khong lam trucQuanData');
  if (c.errorFixMode !== 'wordchoice') L('errorFixMode phai la wordchoice');

  const voc = c.vocabData || [];
  if (meta.vocabCount !== voc.length) L('meta.vocabCount ' + meta.vocabCount + ' != vocabData ' + voc.length);
  voc.forEach((w, i) => {
    const t = 'vocab ' + (i + 1) + ' ' + w.zh + ': ';
    ['zh', 'py', 'pos', 'vn', 'hv', 'usage', 'ex_zh', 'ex_py', 'ex_vn'].forEach((k) => { if (!w[k]) L(t + 'thieu ' + k); });
    if (w.n !== i + 1) L(t + 'n phai la ' + (i + 1));
    if (w.py && !TONE.test(w.py) && !/^[a-z' ]+$/.test(w.py)) L(t + 'pinyin la: ' + w.py);
    if (!Array.isArray(w.explain) || !w.explain.length) L(t + 'thieu explain');
    if (!Array.isArray(w.exList) || w.exList.length < 3) L(t + 'exList < 3');
    if (!Array.isArray(w.colloFull) || w.colloFull.length < 4) L(t + 'colloFull < 4');
    if (!Array.isArray(w.checkList) || w.checkList.length < 2) L(t + 'checkList < 2');
    const goc = String(w.zh || '').replace(/^\*/, '');
    const coTu = (z) => z.indexOf(goc) >= 0 || /……|…/.test(goc) || (goc.length === 2 && z.indexOf(goc[0]) >= 0 && z.indexOf(goc[1]) > z.indexOf(goc[0])); // 离合词: 打了一架
    (w.exList || []).forEach((e) => { if (e.zh && !coTu(e.zh)) L(t + 'cau vi du khong chua tu: ' + e.zh); });
  });

  const d = (c.dialogData || [])[0];
  if (!d || !d.lines || !d.lines.length) L('dialogData[0].lines rong');
  else {
    d.lines.forEach((l, i) => { if (!l.zh || !l.py || !l.vn) L('bai khoa dong ' + (i + 1) + ' thieu zh/py/vn'); if (/https?:|www\./.test(l.zh)) L('bai khoa co URL'); });
    (d.preQuiz || []).forEach((q, i) => { if (!(q.ans >= 0 && q.ans < (q.opts || []).length)) L('preQuiz ' + (i + 1) + ' ans sai'); });
    if ((d.preQuiz || []).length < 8) L('preQuiz it hon 8 cau');
  }

  const g = meta.grammar || [];
  if (!g.length) L('meta.grammar rong');
  if (!Array.isArray(npt) || npt.length !== g.length) L('npt ' + (npt && npt.length) + ' diem != meta.grammar ' + g.length);
  g.forEach((x, i) => {
    if (!x.point || !x.explain || !x.rule) L('grammar ' + (i + 1) + ' thieu point/explain/rule');
    if (!x.examples || x.examples.length < 3) L('grammar ' + (i + 1) + ' (' + x.point + ') < 3 vi du');
  });
  (Array.isArray(npt) ? npt : []).forEach((x, i) => {
    if (!x.bt || x.bt.length < 3) L('npt ' + (i + 1) + ' (' + x.ten + ') bt < 3 khoi');
    if (!x.viDu || x.viDu.length < 3) L('npt ' + (i + 1) + ' viDu < 3');
  });
  if (meta.synonymCount !== (c.synonymData || []).length) L('meta.synonymCount != synonymData.length');
  (c.synonymData || []).forEach((p, i) => (p.quiz || []).forEach((q, j) => { if (!Number.isInteger(q.answer) || !q.options || q.answer < 0 || q.answer >= q.options.length) L('synonymData[' + i + '].quiz[' + j + '].answer phai la so thu tu trong options'); }));

  (c.sgkData || []).forEach((p, i) => {
    const t = 'sgk ' + (i + 1) + ' (' + p.kieu + '): ';
    if (KIEU_SGK.indexOf(p.kieu) < 0) L(t + 'kieu la');
    if (!p.de || !p.vn) L(t + 'thieu de/vn');
    if (!p.cau || !p.cau.length) L(t + 'khong co cau');
    (p.cau || []).forEach((q, j) => {
      if (p.kieu === 'ab' && !(q.ans >= 0 && q.ans < (q.opts || []).length)) L(t + 'cau ' + (j + 1) + ' ans ngoai opts');
      if (p.kieu === 'kho') {
        const o = (String(q.s).match(/＿＿/g) || []).length;
        if (!Array.isArray(q.dap) || q.dap.length !== o) L(t + 'cau ' + (j + 1) + ' so cho trong ' + o + ' != dap ' + (q.dap || []).length);
        (q.dap || []).forEach((x) => { if ((p.tu || []).indexOf(x) < 0) L(t + 'dap “' + x + '” khong co trong khung tu'); });
      }
      if ((p.kieu === 'gx' || p.kieu === 'bc') && !q.dap) L(t + 'cau ' + (j + 1) + ' thieu dap');
    });
  });

  const w = c.writingData || {};
  if (w.kieu !== 'sgk' || !w.de || !w.model || !w.model.zh) L('writingData phai kieu sgk, co de + model.zh');
  if (w.soChu && w.model && w.model.zh && (w.model.zh.match(/[㐀-鿿]/g) || []).length < w.soChu * 0.9) L('bai mau ngan hon soChu');
  if (w.capDo !== '顶石中文 · cao cấp') L('writingData.capDo phai la “顶石中文 · cao cấp”');
  if (!w.huongDan || !(w.huongDan.buoc || []).length) L('writingData thieu huongDan{tieuDe, gioiThieu, buoc[]}');
  if (!c.speakingData || !(c.speakingData.questions || []).length) L('speakingData.questions rong');

  // Cau lap lai giua cac phan (tru bai khoa)
  const khoa = new Set((d && d.lines || []).map((l) => l.zh));
  const dem = new Map();
  function them(s, noi) {
    if (!s || typeof s !== 'string') return;
    const k = s.replace(/[\s，。！？、,.!?；;：:“”"'（）()…—]/g, '');
    if (k.length < 8 || khoa.has(s)) return;
    if (!dem.has(k)) dem.set(k, []);
    dem.get(k).push(noi);
  }
  voc.forEach((v) => (v.exList || []).slice(1).forEach((e) => them(e.zh, 'vocab ' + v.zh)));
  g.forEach((x) => (x.examples || []).forEach((e) => them(e.zh, 'grammar ' + x.point)));
  (c.fillData || []).forEach((f, i) => them((f.pre || '') + (f.ans || '') + (f.post || ''), 'fill ' + (i + 1)));
  (c.sortData || []).forEach((f, i) => them(f.ans, 'sort ' + (i + 1)));
  (c.translateData || []).forEach((f, i) => them(f.zh, 'dich ' + (i + 1)));
  (c.translateDataRev || []).forEach((f, i) => them(f.zh, 'dichNguoc ' + (i + 1)));
  dem.forEach((v, k) => { if (v.length > 1 && new Set(v.map((x) => x.split(' ')[0])).size > 1) L('cau lap: ' + k.slice(0, 30) + ' … o ' + v.join(', ')); });
  return loi;
}

const ds = process.argv.slice(2);
if (!ds.length) { console.log('Dung: node tools/dingshi/kiem.js <N> ...'); process.exit(1); }
let tong = 0;
ds.forEach((n) => {
  const l = kiem(n);
  tong += l.length;
  console.log('Bai ' + n + ': ' + (l.length ? l.length + ' loi\n  - ' + l.join('\n  - ') : 'Không có lỗi'));
});
process.exit(tong ? 1 : 0);
