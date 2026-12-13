// Nhat ky cau sai cua mot phong choi tren dien thoai (live.js, doikhang.js): em nao sai cau nao, sai THE NAO.
// Man chieu cua giao vien doc qua GET /api/live/:ma/sai va /api/dk/:ma/sai (public/js/lop-xem-sai.js).
// Chi nam trong bo nho cung voi phong — phong mat thi nhat ky mat. Khong gui cho dien thoai hoc sinh.
//
// p.nk = { cau: Map khoa -> { c (cau da chuan hoa), so, dung, ds: [{ pid, tl | null }] }, hs: { pid: { ten, lam, dung } } }
// Cach lam sai (tl), tuy kieu cau:
//   { t: 'dap an em chon', lan2 }       trac nghiem (lan2: sai lan dau, lan hai chon dung — tro Chem hoa qua)
//   { x: ['tu', ...], nham: [vi tri] }  xep cau: cau em xep + cac tu dung sai cho
//   { n: [['trai', 'em noi', 'dung']] } noi tu: cac cap noi sai
//   { b: [['phan da xep', 'tu cham nham']], bo } Tu ngu biet bay
// tl = null: khong kip tra loi.
const CauHoi = require('./cau-hoi');

const MAX_CAU = 300;      // so cau giu lai / phong
const MAX_DS = 120;       // so luot sai giu lai / cau

function chuoi(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, n); }
function moi(p) { p.nk = { cau: new Map(), hs: {} }; }

// Lay (hoac mo) muc cua mot cau. c: dang cau-hoi.js (mc | xep | noi), hoac { zh, ctx, why, opts, dung }, hoac { zh, ctx, why, dapAn }
function muc(p, khoa, c, so) {
  if (!p.nk) moi(p);
  let m = p.nk.cau.get(khoa);
  if (!m) {
    if (p.nk.cau.size >= MAX_CAU) p.nk.cau.delete(p.nk.cau.keys().next().value);
    m = { c, so: so || p.nk.cau.size + 1, dung: 0, ds: [] };
    p.nk.cau.set(khoa, m);
  }
  return m;
}
function nguoi(p, h) {
  const x = p.nk.hs[h.pid] || (p.nk.hs[h.pid] = { ten: h.ten, lam: 0, dung: 0 });
  x.ten = h.ten;
  return x;
}
// Ghi mot luot tra loi: dung -> chi dem; sai -> giu cach sai (tl; null = chua kip tra loi)
function ghi(p, m, h, dung, tl) {
  const x = nguoi(p, h);
  x.lam++;
  if (dung) { x.dung++; m.dung++; if (!tl) return; }
  if (m.ds.length < MAX_DS) m.ds.push(dung ? { pid: h.pid, tl, dung: 1 } : { pid: h.pid, tl: tl || null });
}

// Thu tu dung cua cac tu trong cau xep (theo dap an); khong tach duoc thi null
function thuTuDung(tu, dap) {
  const t = tu.map(CauHoi.khoaZh), dich = CauHoi.khoaZh(dap), dung = t.map(() => false), ra = [];
  let buoc = 0;
  const di = (vt) => {
    if (vt === dich.length) return ra.length === t.length;
    if (++buoc > 4000) return false;
    for (let i = 0; i < t.length; i++) {
      if (dung[i] || !t[i] || !dich.startsWith(t[i], vt)) continue;
      dung[i] = true; ra.push(t[i]);
      if (di(vt + t[i].length)) return true;
      dung[i] = false; ra.pop();
    }
    return false;
  };
  return di(0) ? ra : null;
}
// Cac vi tri dung sai cho: bo day con chung dai nhat voi thu tu dung, con lai la tu bi lac
function viTriNham(x, dung) {
  if (!dung) return [];
  const a = x.map(CauHoi.khoaZh), n = a.length, m = dung.length;
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === dung[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const nham = [];
  let i = 0, j = 0;
  while (i < n) {
    if (j < m && a[i] === dung[j]) { i++; j++; } else if (j < m && L[i][j + 1] >= L[i + 1][j]) j++; else { nham.push(i); i++; }
  }
  return nham;
}
// Bai lam { chon } | { xep } | { noi } (da qua CauHoi.cham) -> cach sai
function cachSai(c, b) {
  if (c.k === 'xep') {
    const x = b.xep.map((i) => c.tu[Number(i)]);
    return { x, nham: viTriNham(x, thuTuDung(c.tu, c.dap)) };
  }
  if (c.k === 'noi') {
    const n = [];
    c.trai.forEach((t, i) => { const v = Number(b.noi[i]); if (v !== c.dap[i]) n.push([t, c.phai[v], c.phai[c.dap[i]]]); });
    return { n };
  }
  return { t: chuoi(c.opts[Number(b.chon)], 120) };
}

// ---- tro tu cham tren dien thoai (kieu 'tro'): bo cau cua phong -> cau cho nhat ky ----
function cauTro(q) {
  if (Array.isArray(q.words)) return { lenh: 'Xếp các từ thành câu', zh: '', ctx: q.context, why: q.why, dapAn: q.answer };
  if (Array.isArray(q.options)) return { zh: q.pre + (q.noBlank ? '' : '＿＿') + q.post, ctx: q.context, why: q.why, opts: q.options, dung: q.answer };
  return { zh: q.hoi, ctx: q.ctx, why: q.why, opts: q.opts, dung: q.dung };
}
// Tro camera: mot cau vua xong { g: so thu tu goc cua cau, tl: [cac dap an em chon sai] }
function ghiCam(p, h, dsCau, b, dung) {
  const g = Number(b.g);
  if (!Number.isInteger(g) || g < 0 || g >= dsCau.length) return;
  const c = cauTro(dsCau[g]);
  const sai = (Array.isArray(b.tl) ? b.tl : []).slice(0, 3).map((t) => chuoi(t, 100)).filter((t) => c.opts.indexOf(t) >= 0 && t !== c.opts[c.dung]);
  ghi(p, muc(p, g, c, g + 1), h, dung, sai.length ? (dung ? { t: sai.join(' / '), lan2: true } : { t: sai.join(' / ') }) : null);
}
// Tu ngu biet bay / Doan tau: dien thoai gui LAI CA danh sach moi lan -> thay danh sach cu cua em.
// ds = [{ g, b: [[phan da xep, tu cham nham]], bo }] (bay) | [{ g, t }] (doan tau)
function ghiTro(p, h, dsCau, ds) {
  if (!p.nk) moi(p);
  const x = nguoi(p, h);
  x.lam = h.lam || 0; x.dung = null; x.rieng = [];
  (Array.isArray(ds) ? ds : []).slice(0, 120).forEach((s) => {
    const g = Number(s && s.g);
    if (!Number.isInteger(g) || g < 0 || g >= dsCau.length) return;
    let tl = null;
    if (Array.isArray(s.b)) tl = { b: s.b.slice(0, 4).filter(Array.isArray).map((y) => [chuoi(y[0], 120), chuoi(y[1], 40)]) };
    else if (s.t != null) tl = { t: chuoi(s.t, 100) };
    if (tl) x.rieng.push({ g, tl });
  });
}

// ---- gui cho man chieu ----
function gonCau(c) {
  const o = { lenh: c.lenh || '', zh: c.zh || '', ctx: c.ctx || '', why: c.why || '' };
  if (c.k === 'xep') o.dap = c.dap;
  else if (c.k === 'noi') o.cap = c.trai.map((t, i) => [t, c.phai[c.dap[i]]]);
  else if (c.dapAn != null) o.dap = c.dapAn;
  else { o.dap = c.opts[c.dung] == null ? '' : c.opts[c.dung]; o.opts = c.opts; }
  return o;
}
function xuat(p) {
  const nk = p.nk || { cau: new Map(), hs: {} };
  const ten = (pid) => (nk.hs[pid] ? nk.hs[pid].ten : '?');
  const cau = [...nk.cau.values()].map((m) => Object.assign(gonCau(m.c), {
    so: m.so, dung: m.dung, lam: m.dung + m.ds.filter((x) => !x.dung).length,
    sai: m.ds.filter((x) => x.tl).map((x) => ({ ten: ten(x.pid), tl: x.tl })), bo: m.ds.filter((x) => !x.tl).map((x) => ten(x.pid)),
  }));
  // Tu ngu biet bay / Doan tau: gop danh sach rieng cua tung em theo cau
  const rieng = {};
  Object.keys(nk.hs).forEach((pid) => (nk.hs[pid].rieng || []).forEach((r) => { (rieng[r.g] = rieng[r.g] || []).push({ ten: ten(pid), tl: r.tl }); }));
  if (p.tro) Object.keys(rieng).map(Number).sort((a, b) => a - b).forEach((g) => {
    if (p.tro.cau[g]) cau.push(Object.assign(gonCau(cauTro(p.tro.cau[g])), { so: g + 1, dung: 0, lam: 0, sai: rieng[g], bo: [] }));
  });
  cau.sort((a, b) => a.so - b.so);
  return { kieu: p.kieu || 'dk', tro: p.tro ? p.tro.game : '', cau, hs: Object.keys(nk.hs).map((pid) => ({ ten: nk.hs[pid].ten, lam: nk.hs[pid].lam, dung: nk.hs[pid].dung })) };
}

module.exports = { moi, muc, ghi, cachSai, ghiCam, ghiTro, xuat, _viTriNham: viTriNham, _thuTuDung: thuTuDung };
