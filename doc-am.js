// Cham phat am tung tu cho tro "Nhìn tranh đọc chữ" (/game?tro=doctranh) — 2026-12-19, co giao gui anh mot app luyen doc va nho lam.
// Trinh duyet nghe bang nhan dien giong noi co san (mien phi) roi gui CHU may nghe duoc (toi da 5 phuong an) len day; may chu doi
// chu -> pinyin va so voi tu can doc tung phan: thanh mau / van mau / thanh dieu. Khong nhan am thanh, khong luu gi.
//   POST /api/doc-am { zh: '穿', py: 'chuān', nghe: ['川', '船'] }
//   -> { diem: 0–100, nghe: '川', am: [{ dau: 1|0, van: 1|0, th: 1|0, doc: 'chuān' }] }   (doc = am may nghe thay, '' = khong nghe thay)
const { pinyin } = require('pinyin-pro');
const { tachTu, tachAm } = require('./public/js/tach-am.js');

const TL = { dau: 35, van: 40, th: 25 }; // trong so tung phan cua 1 am tiet
// Doc lech nhung gan dung thi van duoc mot phan diem (van bao sai cho do)
const GAN_DAU = [['zh', 'z'], ['ch', 'c'], ['sh', 's'], ['b', 'p'], ['d', 't'], ['g', 'k'], ['j', 'q'], ['zh', 'ch'], ['z', 'c'], ['x', 'sh'], ['j', 'zh'], ['q', 'ch'], ['l', 'n'], ['f', 'h'], ['r', 'l'], ['x', 's']];
const GAN_VAN = [['an', 'ang'], ['en', 'eng'], ['in', 'ing'], ['ian', 'iang'], ['uan', 'uang'], ['un', 'ong'], ['u', 'ü'], ['uan', 'üan'], ['un', 'ün'], ['ie', 'üe'], ['e', 'uo'], ['ian', 'üan'], ['ou', 'uo'], ['iu', 'ou'], ['-i', 'i']];
const gan = (ds, a, b) => ds.some((x) => (x[0] === a && x[1] === b) || (x[1] === a && x[0] === b));

const SO = '零一二三四五六七八九';
function chuSo(s) { // "3" -> 三, "12" -> 十二, "100" -> 一百
  const n = Number(s);
  if (!(n >= 0) || n > 9999 || s.length > 4) return [...s].map((c) => SO[+c]).join('');
  if (n < 10) return SO[n];
  const dv = ['', '十', '百', '千']; let r = '', khong = false;
  [...String(n)].forEach((c, i, a) => { if (c === '0') { khong = true; return; } if (khong) r += '零'; khong = false; r += SO[+c] + dv[a.length - 1 - i]; });
  return n < 20 ? r.replace(/^一十/, '十') : r;
}
// Chuoi may nghe -> [{ c, am: [cac cach doc] }]
function doi(nghe) {
  const han = (String(nghe || '').replace(/\d+/g, chuSo).match(/[㐀-鿿]/g) || []).slice(0, 24);
  if (!han.length) return [];
  const trongCau = pinyin(han.join(''), { type: 'array' });
  return han.map((c, i) => {
    const ds = [trongCau[i], ...pinyin(c, { multiple: true, type: 'array' })];
    return { c, am: [...new Set(ds)].map(tachAm).filter(Boolean) };
  }).filter((x) => x.am.length);
}
function mot(goc, n) { // 1 am tiet can doc voi 1 chu may nghe
  if (goc.han[0] === n.c) return { d: 100, dau: 1, van: 1, th: 1, doc: goc.py };
  let tot = null;
  for (const a of n.am) {
    const dau = a.dau === goc.dau, van = a.goc === goc.goc, th = !goc.th || a.th === goc.th;
    let d = (dau ? TL.dau : gan(GAN_DAU, a.dau, goc.dau) ? 10 : 0) + (van ? TL.van : gan(GAN_VAN, a.goc, goc.goc) ? 15 : 0);
    if (d < 30) d = 0;             // am khac han: khong tinh diem thanh dieu
    else if (th) d += TL.th;
    if (!tot || d > tot.d) tot = { d, dau: dau ? 1 : 0, van: van ? 1 : 0, th: th ? 1 : 0, doc: a.py };
  }
  return tot;
}
// Ghep tung am tiet can doc voi chu may nghe, giu thu tu, tong diem cao nhat
function soVoi(goc, nghe) {
  const N = goc.length, M = nghe.length;
  const T = Array.from({ length: N + 1 }, () => Array(M + 1).fill(0)), C = goc.map((g) => nghe.map((n) => mot(g, n)));
  for (let i = N - 1; i >= 0; i--) for (let j = M - 1; j >= 0; j--) T[i][j] = Math.max(T[i + 1][j], T[i][j + 1], C[i][j].d + T[i + 1][j + 1]);
  const am = []; let i = 0, j = 0;
  while (i < N) {
    if (j < M && T[i][j] === C[i][j].d + T[i + 1][j + 1] && C[i][j].d > 0) { am.push(C[i][j]); i++; j++; }
    else if (j < M && T[i][j] === T[i][j + 1]) j++;
    else { am.push({ d: 0, dau: 0, van: 0, th: 0, doc: '' }); i++; }
  }
  return { diem: Math.round(T[0][0] / N), am };
}
function cham(zh, py, nghe) {
  const goc = tachTu(py, zh);
  if (!goc) return null;
  let tot = null;
  (Array.isArray(nghe) ? nghe : []).slice(0, 5).forEach((t, k) => {
    t = String(t || '').slice(0, 60);
    const ds = doi(t);
    if (!ds.length) return;
    const r = soVoi(goc, ds);
    r.diem = Math.max(0, r.diem - (r.diem ? k * 3 : 0)); // may nghi toi phuong an sau moi ra dung am: doc chua that ro
    if (!tot || r.diem > tot.diem) tot = { diem: r.diem, nghe: ds.map((x) => x.c).join(''), am: r.am.map((a) => ({ dau: a.dau, van: a.van, th: a.th, doc: a.doc })) };
  });
  return tot || { diem: 0, nghe: '', am: goc.map(() => ({ dau: 0, van: 0, th: 0, doc: '' })) };
}

module.exports = function (app, d) {
  app.post('/api/doc-am', d.asyncRoute(async (req, res) => {
    if (d.quaNhieu('da', d.clientIp(req), 1500, 3600 * 1000)) return res.status(429).json({ error: 'Em đọc nhanh quá, nghỉ một lát rồi đọc tiếp nhé.' });
    const b = req.body || {}, zh = typeof b.zh === 'string' ? b.zh.slice(0, 20) : '', py = typeof b.py === 'string' ? b.py.slice(0, 60) : '';
    const r = zh && py ? cham(zh, py, b.nghe) : null;
    if (!r) return res.status(400).json({ error: 'Chưa chấm được từ này.' });
    res.json(r);
  }));
  return {};
};
module.exports.cham = cham;
