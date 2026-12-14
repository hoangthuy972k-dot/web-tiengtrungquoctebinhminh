/* Gọn phần Ngữ pháp của mọi cấp (2026-12-14, cô yêu cầu "chỗ nào dài quá hoặc trùng lặp thì xóa bỏ").
   - Bỏ câu lặp trong cùng bài (một câu vừa điền, vừa sắp xếp, vừa dịch), câu chép lại ví dụ ngay phía trên,
     ưu tiên bỏ cả câu đã có ở bước Luyện tập.
   - Mỗi điểm ngữ pháp còn tối đa 8 câu (bài từ 5 điểm trở lên: 7), 3 ví dụ (nhiều cấu trúc: 4).
   - Câu bỏ đi để lại CHỖ TRỐNG trong mảng ([{..},,{..}]): số thứ tự câu giữ nguyên nên bài em đang làm dở
     không lệch; forEach / map / filter tự bỏ qua chỗ trống.
   - HSK4V3 khối 3 là bài tập của sách -> giữ đủ.
   Chạy:  node tools/gon-ngu-phap.js [--thu]   (--thu: chỉ in số liệu). Chạy lại nhiều lần không sao.
   Sau khi chạy gan-hsk5 / gan-hsk6 / hsk4v3/gan.js (sinh lại dữ liệu) thì PHẢI chạy lại file này. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const JS = path.join(__dirname, '..', 'public', 'js'), THU = process.argv.includes('--thu');
const chu = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/[^\u4e00-\u9fff]/g, '');
const chay = (f) => { const x = { document: { addEventListener() {} }, console }; x.window = x; vm.runInNewContext(fs.readFileSync(path.join(JS, f), 'utf8'), x); return x; };

const doi = (s) => { const r = []; for (let i = 0; i < s.length - 1; i++) r.push(s.slice(i, i + 2)); return r; };
function giong(a, b) { // cùng một câu (đảo chữ, thêm bớt vài chữ)
  if (!a || !b) return false;
  if (a === b) return true;
  const [n, d] = a.length < b.length ? [a, b] : [b, a];
  if (n.length < 4) return false;
  if ([...a].sort().join('') === [...b].sort().join('')) return true;
  if (n.length >= 5 && d.includes(n) && n.length / d.length >= 0.45) return true;
  if (n.length < 7) return false;
  const A = doi(a), B = doi(b); let c = 0;
  const con = B.slice(); A.forEach((x) => { const i = con.indexOf(x); if (i >= 0) { c++; con.splice(i, 1); } });
  return 2 * c / (A.length + B.length) >= 0.8;
}
function cauCua(c) {
  if (c.kieu === 'dien') return chu(c.phan.map((p, i) => p + ((c.dap[i] && c.dap[i][0]) || '')).join(''));
  if (c.kieu === 'dungsai') return chu(c.dung ? c.cau : c.sua || c.cau);
  if (c.kieu === 'vandung') return c.tuDo ? '' : chu(c.mau);
  if (c.kieu === 'vitri') return chu(c.cau);
  if (c.kieu === 'hoi') { const o = c.dong.find((d) => d.o) || {}; return chu((o.truoc || '') + c.dap[0] + (o.sau || '')); }
  return chu((c.dap || [])[0]);
}
const NHOM = { dien: 'dien', go: 'dien', vitri: 'dien', xep: 'xep', dungsai: 'dungsai', dich: 'dich', hoi: 'dich', viet: 'dich', vandung: 'vandung' };

function gonViDu(p) {
  const ds = p.viDu || [], toiDa = (p.cauTruc || []).length > 3 ? 4 : 3;
  if (ds.length <= 3) return ds;
  const can = new Set(chu((p.cauTruc || []).join(''))), lay = [];
  while (lay.length < toiDa) {
    let tot = -1, diem = -1;
    ds.forEach((v, i) => {
      if (lay.includes(i) || lay.some((j) => giong(chu(ds[j].zh), chu(v.zh)))) return;
      const moi = new Set([...chu(v.zh)].filter((h) => can.has(h) && !lay.some((j) => ds[j].zh.includes(h)))).size;
      if (moi > diem) { diem = moi; tot = i; }
    });
    if (tot < 0) break;
    lay.push(tot);
  }
  return lay.sort((a, b) => a - b).map((i) => ds[i]);
}

function gonBai(cap, diem, luyen) {
  const daCo = []; // câu đã giữ ở cả bài
  const viDuCu = diem.map((p) => p.viDu);
  diem.forEach((p) => { p.viDu = gonViDu(p); });
  const viDu = [].concat(...diem.map((p) => p.viDu.map((v) => chu(v.zh))));
  diem.forEach((p) => {
    const tat = [];
    (p.bt || []).forEach((b, bi) => b.cau.forEach((c, ci) => {
      const s = cauCua(c);
      tat.push({ c, bi, ci, s, nhom: NHOM[c.kieu], sach: cap === 'hsk4v3' && b.so === 3,
        vd: viDu.some((v) => giong(v, s)), lt: luyen.some((v) => giong(v, s)), dap: c.kieu === 'dien' ? String(c.dap) : '' });
    }));
    const nhieu = diem.length >= 5, max = nhieu ? 7 : 8;
    const han = { dien: 3, xep: nhieu || cap === 'hsk4v3' ? 1 : 2, dungsai: 1, dich: 1, vandung: 1 };
    const giu = [];
    const them = (q) => { giu.push(q); if (q.s) daCo.push(q.s); };
    const duoc = (q, choVd) => !giu.includes(q) && (choVd || !q.vd) && !(q.s && daCo.some((s) => giong(s, q.s)));
    const lay1 = (ds, choVd) => {
      const uv = ds.filter((q) => duoc(q, choVd));
      uv.sort((a, b) => (a.lt - b.lt) || (giu.filter((g) => g.dap && g.dap === a.dap).length - giu.filter((g) => g.dap && g.dap === b.dap).length));
      if (!uv[0]) return false;
      them(uv[0]); return true;
    };
    tat.filter((q) => q.sach).forEach(them);
    // loại ít câu dùng được chọn trước, để câu trùng không chiếm hết phần của loại hiếm
    const loai = Object.keys(han).filter((k) => tat.some((q) => q.nhom === k) && !(k === 'vandung' && giu.length))
      .sort((a, b) => tat.filter((q) => q.nhom === a && !q.vd).length - tat.filter((q) => q.nhom === b && !q.vd).length);
    for (let v = 0; v < 3; v++) loai.forEach((k) => { if (v < han[k] && giu.length < max) lay1(tat.filter((q) => q.nhom === k), false); });
    // bài kiểm tra cuối cần ít nhất 2 câu điền + 1 câu đúng/sai mỗi điểm
    const dien2 = (g) => g.nhom === 'dien' && g.c.kieu === 'dien' && g.c.chon && g.c.dap.length === 1;
    while (giu.filter(dien2).length < 2 && lay1(tat.filter(dien2), true));
    if (!giu.some((g) => g.nhom === 'dungsai')) lay1(tat.filter((q) => q.nhom === 'dungsai'), true);
    // thiếu loại thì bù bằng loại khác cho đủ (cấp chỉ có 3 loại câu)
    const con = tat.filter((q) => q.nhom !== 'vandung');
    while (giu.length < max && lay1(con, false));
    while (giu.length < 5 && lay1(con, true));
    (p.bt || []).forEach((b, bi) => {
      const moi = [];
      b.cau.forEach((c, ci) => { if (giu.some((g) => g.bi === bi && g.ci === ci)) moi[ci] = c; });
      b.cau = moi;
    });
    p.bt = (p.bt || []).filter((b) => b.cau.some(Boolean));
  });
  return viDuCu;
}
const viet = (v) => Array.isArray(v) ? '[' + Array.from({ length: v.length }, (_, i) => (i in v ? viet(v[i]) : '')).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).map((k) => JSON.stringify(k) + ':' + viet(v[k])).join(',') + '}' : JSON.stringify(v);

const dem = (T) => { let c = 0, v = 0, m = 0; for (const u in T) { let n = 0; T[u].forEach((p) => { v += p.viDu.length; (p.bt || []).forEach((b) => b.cau.forEach(() => n++)); }); c += n; m = Math.max(m, n); } return { c, v, m }; };
let tong = [0, 0];
for (const f of fs.readdirSync(JS).filter((f) => /^ngu-phap-tab-.*\.js$/.test(f))) {
  const cap = f.slice(13, -3), nguon = fs.readFileSync(path.join(JS, f), 'utf8'), T = JSON.parse(JSON.stringify(chay(f).NGU_PHAP_TAB, (k, v) => v));
  // JSON biến chỗ trống thành null -> trả lại chỗ trống
  for (const u in T) T[u].forEach((p) => (p.bt || []).forEach((b) => { b.cau.forEach((c, i) => { if (c === null) delete b.cau[i]; }); }));
  const truoc = dem(T);
  for (const u in T) {
    const x = (() => { try { return chay(u.split('/').pop().replace('.html', '-data.js')); } catch (e) { return {}; } })();
    const luyen = [].concat((x.fillData || []).map((q) => chu((q.pre || '') + q.ans + (q.post || ''))), (x.sortData || []).map((q) => chu([].concat(q.ans).join(''))),
      (x.translateData || []).map((q) => chu(q.zh)), (x.translateDataRev || []).map((q) => chu(q.zh))).filter((s) => s.length > 3);
    gonBai(cap, T[u], luyen);
  }
  const sau = dem(T), n = Object.keys(T).length;
  tong[0] += truoc.c; tong[1] += sau.c;
  const ra = nguon.slice(0, nguon.search(/window\.NGU_PHAP_TAB = /)) + 'window.NGU_PHAP_TAB = window.NGU_PHAP_TAB || {};\n' +
    Object.keys(T).map((u) => 'window.NGU_PHAP_TAB[' + JSON.stringify(u) + '] = ' + viet(T[u]) + ';\n').join('');
  console.log(cap.padEnd(7), 'câu/bài', (truoc.c / n).toFixed(0), '→', (sau.c / n).toFixed(0), '(nhiều nhất', sau.m + ')', '| ví dụ', truoc.v, '→', sau.v, '| KB', Math.round(Buffer.byteLength(nguon) / 1024), '→', Math.round(Buffer.byteLength(ra) / 1024));
  if (!THU) fs.writeFileSync(path.join(JS, f), ra);
}
console.log('Tổng câu', tong[0], '→', tong[1]);
