/* Kiem gia nong trai: gia ↔ gia tri cua moi mon ban trong cua hang co "hop ly" khong.
   Hoc sinh hay so: "天坛 600 sao ma diem dep bang 宫殿 400 sao" -> cong cu nay tim truoc nhung cho nhu vay.
   Chay: node tools/kiem-gia-nong-trai.js [--loi]     (--loi: chi in cac dong bi danh dau)
   Ky hieu:  ✗ = loi ro (dat hon / cap cao hon ma gia tri <=)   ⚠ = nen xem (lech xu huong, 2×2 kem 1×1...)   · = ghi chu
   Chi so:
   - Do trang tri: dep/gia (diem dep moi sao hoac moi xu), dep/o (moi o dat chiem), XP khi mua = ceil(dep/2).
   - Nha: diem dep THEM moi sao khi nang cap (so voi do trang tri cung cap).
   - Cay: lai 1 o / 1 vu = 2 × gia ban − gia hat; lai / gio; lai / gia hat (ROI); XP / gio.
   - Vat nuoi: gia tri san pham / lan nhat, / gio; so lan nhat de hoan von (gia sao × XU_MOI_SAO / gia san pham).
   Thoat voi ma 1 neu co ✗ (de dung trong kiem tra truoc khi day code). */
const path = require('path');
const goc = path.join(__dirname, '..');
const { SP, CAY, CON, TT, NHA, DAT } = require(path.join(goc, 'nong-trai.js'))._thuVq;
const Tet = require(path.join(goc, 'nong-trai-tet.js'));
const XuongCat = require(path.join(goc, 'nong-trai-xuong.js')).CAT;

const CHI_LOI = process.argv.includes('--loi');
const XU_MOI_SAO = 1; // = nong-trai.js (doi sao -> xu mot chieu)
const THU_MOI_O = 2;  // = nong-trai.js (moi o ruong thu 2 nong san)
let soLoi = 0, soCanh = 0;
const ra = [];
const in_ = (s) => { if (!CHI_LOI) ra.push(s); };
const loi = (s) => { soLoi++; ra.push('  ✗ ' + s); };
const canh = (s) => { soCanh++; ra.push('  ⚠ ' + s); };
const ghi = (s) => { if (!CHI_LOI) ra.push('  · ' + s); };
const tieuDe = (s) => ra.push('\n=== ' + s + ' ' + '='.repeat(Math.max(3, 70 - s.length)));
const p = (x, n) => String(x).padEnd(n);
const q = (x, n) => String(x).padStart(n);
const r2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
const r3 = (x) => (Math.round(x * 1000) / 1000).toFixed(3);
const pct = (x) => (x >= 0 ? '+' : '') + Math.round(x * 100) + '%';
// hoi quy log-log: y = a·x^b (xu huong cua mot nhom) — tra ve ham du doan
function xuHuong(ds, fx, fy) {
  const pts = ds.filter((o) => fx(o) > 0 && fy(o) > 0).map((o) => [Math.log(fx(o)), Math.log(fy(o))]);
  if (pts.length < 3) return null;
  const n = pts.length, sx = pts.reduce((t, v) => t + v[0], 0), sy = pts.reduce((t, v) => t + v[1], 0);
  const sxx = pts.reduce((t, v) => t + v[0] * v[0], 0), sxy = pts.reduce((t, v) => t + v[0] * v[1], 0);
  const b = (n * sxy - sx * sy) / (n * sxx - sx * sx || 1), a = (sy - b * sx) / n;
  return (x) => Math.exp(a + b * Math.log(x));
}

/* ------------------------------------------------------------------ 1. Do trang tri */
// Mon ban trong cua hang: khong doc quyen (hoac cong trinh moc), them do Tet ban trong mua le (xu) + cay thong Noel
const MON = [];
Object.keys(TT).forEach((k) => {
  const t = TT[k];
  if (t.doc && !t.moc) return;
  if (!t.sao && !t.xu) return;
  MON.push({ k, zh: t.zh, lv: t.lv || 1, tien: t.sao ? 'sao' : 'xu', gia: t.sao || t.xu, dep: t.dep, w: t.w || 1,
    nhom: t.noel ? 'su kien' : t.moc ? 'moc' : 'thuong', phang: !!t.phang });
});
Object.keys(Tet.TT_TET).forEach((k) => {
  const t = Tet.TT_TET[k];
  if (t.qua || !t.xu) return;
  MON.push({ k, zh: t.zh, lv: t.lv || 1, tien: 'xu', gia: t.xu, dep: t.dep, w: t.w || 1, nhom: 'su kien' });
});
MON.forEach((m) => { m.ti = m.dep / m.gia; m.o = m.w * m.w; m.depO = m.dep / m.o; });

tieuDe('DO TRANG TRI (cua hang) — diem dep / gia');
const nhomTT = [];
['sao', 'xu'].forEach((tien) => [1, 2].forEach((w) => {
  const ds = MON.filter((m) => m.tien === tien && m.w === w && m.nhom !== 'su kien').sort((a, b) => a.gia - b.gia || a.lv - b.lv);
  if (ds.length) nhomTT.push({ ten: (tien === 'sao' ? 'Tra bang SAO' : 'Tra bang XU') + ' · ' + w + '×' + w, ds, tien, w });
}));
const suKien = MON.filter((m) => m.nhom === 'su kien').sort((a, b) => a.gia - b.gia);
if (suKien.length) nhomTT.push({ ten: 'Do le hoi ban trong mua (Tet, Noel) · xu', ds: suKien, tien: 'xu', w: 0 });

nhomTT.forEach((g) => {
  const du = xuHuong(g.ds, (m) => m.gia, (m) => m.dep);
  g.du = du;
  in_('\n-- ' + g.ten + ' (' + g.ds.length + ' mon)');
  in_('   ' + p('ma', 16) + p('chu', 9) + q('cap', 4) + q('gia', 7) + q('dep', 5) + q('dep/gia', 9) + q('dep/o', 7) + q('XP', 5) + q('so xu huong', 13));
  g.ds.forEach((m) => {
    const lech = du ? m.dep / du(m.gia) - 1 : 0;
    m.lech = lech;
    in_('   ' + p(m.k, 16) + p(m.zh, 9 - Math.max(0, m.zh.length - 4)) + q(m.lv, 4) + q(m.gia, 7) + q(m.dep, 5) + q(m.tien === 'sao' ? r2(m.ti) : r3(m.ti), 9)
      + q(r2(m.depO), 7) + q(Math.ceil(m.dep / 2), 5) + q(du ? pct(lech) : '', 13) + (m.nhom === 'moc' ? '  [moc]' : '') + (m.phang ? '  [lat nen]' : ''));
  });
});

// (a) dat hon / bang gia ma diem dep <= (cung tien, cung kich thuoc, mon dat hon khong mo som hon)
const daBao = new Set();
nhomTT.forEach((g) => {
  g.ds.forEach((B) => g.ds.forEach((A) => {
    if (A === B || daBao.has(B.k + '|' + A.k)) return;
    const datHon = B.gia > A.gia && B.dep <= A.dep, bangGia = B.gia === A.gia && B.dep < A.dep;
    if (!datHon && !bangGia) return;
    daBao.add(B.k + '|' + A.k);
    const tx = B.k + ' ' + B.zh + ' (cap ' + B.lv + ', ' + B.gia + ' ' + B.tien + ', +' + B.dep + ') ' + (datHon ? 'dat hon' : 'bang gia') + ' ' + A.k + ' ' + A.zh
      + ' (cap ' + A.lv + ', ' + A.gia + ' ' + A.tien + ', +' + A.dep + ') ma dep ' + (B.dep === A.dep ? 'bang' : 'thap hon');
    if (B.lv >= A.lv) loi(tx + (B.lv > A.lv ? ' — cap cao hon ma kem hon' : ''));
    else ghi(tx + ' — nhung mo som hon (cap ' + B.lv + ' < ' + A.lv + '): chap nhan duoc');
  }));
});
// (b) lech xu huong cua nhom
nhomTT.forEach((g) => {
  if (!g.du) return;
  g.ds.forEach((m) => {
    if (m.lech < -0.15) canh(m.k + ' ' + m.zh + ': dep ' + m.dep + ' thap hon xu huong nhom "' + g.ten + '" ' + pct(m.lech) + ' (du kien ~' + Math.round(g.du(m.gia)) + ')');
    else if (m.lech > 0.3) ghi(m.k + ' ' + m.zh + ': re hon xu huong ' + pct(m.lech) + ' (mon "hoi")');
  });
});
// (c) 2×2 chiem 4 o: dep/gia it nhat phai bang 1×1 cung tien, cap gan (±10)
MON.filter((m) => m.w === 2 && m.nhom !== 'su kien').forEach((B) => {
  const gan = MON.filter((A) => A.w === 1 && A.tien === B.tien && A.nhom !== 'su kien' && Math.abs(A.lv - B.lv) <= 10);
  if (!gan.length) return;
  const tb = gan.map((A) => A.ti).sort((a, b) => a - b)[Math.floor(gan.length / 2)];
  if (B.ti < tb * 0.9) canh(B.k + ' ' + B.zh + ' (2×2, cap ' + B.lv + '): dep/gia ' + r3(B.ti) + ' < trung vi 1×1 cung cap ' + r3(tb) + ' — chiem 4 o ma loi it hon');
});
// (d) cap cao hon nhung dep/gia kem han (> 20%) mon cap thap hon cung tam gia (gia mon thap >= nua gia mon cao)
nhomTT.forEach((g) => {
  g.ds.forEach((B) => {
    const thap = g.ds.filter((A) => A.lv < B.lv && A.gia <= B.gia && A.gia * 2 >= B.gia);
    if (!thap.length) return;
    const tot = thap.reduce((x, A) => (A.ti > x.ti ? A : x));
    if (B.ti < tot.ti * 0.8) canh(B.k + ' ' + B.zh + ' (cap ' + B.lv + '): dep/gia ' + r3(B.ti) + ' kem ' + tot.k + ' (cap ' + tot.lv + ') ' + r3(tot.ti) + ' — ' + pct(B.ti / tot.ti - 1));
  });
});
// (e) doi sao -> xu 1:1 (mot chieu): mon tra xu khong duoc "loi" hon mon tra sao (neu khong em doi sao mua do xu)
{
  const minSao = Math.min(...MON.filter((m) => m.tien === 'sao').map((m) => m.ti));
  const maxXu = MON.filter((m) => m.tien === 'xu').reduce((x, m) => (m.ti > x.ti ? m : x));
  if (maxXu.ti * XU_MOI_SAO > minSao) loi('Doi sao lay xu de mua ' + maxXu.k + ' loi hon mua do tra sao (' + r3(maxXu.ti) + ' dep/xu > ' + r3(minSao) + ' dep/sao)');
  else ghi('Doi sao -> xu (1:1) khong co loi: mon xu tot nhat ' + r3(maxXu.ti) + ' dep/xu (' + maxXu.k + ') < mon sao kem nhat ' + r3(minSao) + ' dep/sao');
}

/* ------------------------------------------------------------------ 2. Nha */
tieuDe('NHA — diem dep them moi sao khi nang cap');
{
  const saoTT = MON.filter((m) => m.tien === 'sao' && m.nhom === 'thuong');
  for (let i = 2; i < NHA.length; i++) {
    const n = NHA[i], truoc = NHA[i - 1], them = n.dep - truoc.dep, ti = them / n.sao;
    const cung = saoTT.filter((m) => Math.abs(m.lv - n.lv) <= 3);
    const tb = cung.length ? cung.reduce((t, m) => t + m.ti, 0) / cung.length : 0;
    in_('   Nha ' + i + ' ' + n.zh + ' (cap ' + n.lv + ', ' + n.sao + ' sao): dep ' + truoc.dep + ' -> ' + n.dep + ' (+' + them + ') = ' + r2(ti) + ' dep/sao; do trang tri sao cap ' + (n.lv - 3) + '–' + (n.lv + 3) + ': ' + r2(tb) + ' dep/sao');
    // nha khong ton them o dat nen cho phep thap hon do trang tri, nhung khong duoi 60%
    if (tb && ti < tb * 0.6) canh('Nang ' + n.zh + ' ' + n.sao + ' sao chi +' + them + ' dep (' + r2(ti) + '/sao) — duoi 60% do trang tri cung cap (' + r2(tb) + '/sao)');
  }
}

/* ------------------------------------------------------------------ 3. Dat */
tieuDe('MO RONG DAT / O RUONG — gia moi o dat moi (thong tin)');
{
  let truocO = DAT[0].w * DAT[0].h, truocGia = 0, truocTien = '';
  for (let i = 1; i < DAT.length; i++) {
    const d0 = DAT[i], o = d0.w * d0.h - truocO, tien = d0.xu ? 'xu' : 'sao', gia = d0.xu || d0.sao, moiO = gia / o;
    in_('   ' + p(d0.w + '×' + d0.h, 7) + q('cap ' + d0.lv, 7) + q(gia, 8) + ' ' + p(tien, 4) + ' +' + p(o + ' o', 7) + q(r2(moiO), 9) + ' ' + tien + '/o');
    if (tien === truocTien && moiO < truocGia) canh('Dat ' + d0.w + '×' + d0.h + ' re hon moi o so voi muc truoc (' + r2(moiO) + ' < ' + r2(truocGia) + ')');
    truocO = d0.w * d0.h; truocGia = moiO; truocTien = tien;
  }
  ghi('Gia moi o tang dan theo cap la co y (cho tieu xu lon cua nong trai cap cao) — khong danh dau.');
}

/* ------------------------------------------------------------------ 4. Cay trong */
tieuDe('CAY TRONG (hat mua bang xu) — lai 1 o / 1 vu = ' + THU_MOI_O + ' × gia ban − gia hat');
const C = Object.keys(CAY).filter((k) => !CAY[k].hiem).map((k) => {
  const c = CAY[k], lai = THU_MOI_O * c.ban - c.gia;
  return { k, zh: c.zh, lv: c.lv, gia: c.gia, phut: c.phut, ban: c.ban, lai, gio: lai / c.phut * 60, roi: lai / c.gia, xpGio: c.xp / c.phut * 60 };
}).sort((a, b) => a.lv - b.lv || a.phut - b.phut);
{
  // xu huong: lai / vu theo thoi gian lon (cay lau hon phai lai / vu nhieu hon), tinh rieng cay cap 1–30 va cay cap cao
  // (cay cap cao duoc thiet ke loi hon cay cu cung thoi gian — so chung mot duong se bao sai ca loat cay cu)
  const tang = (c) => (c.lv > 30 ? 1 : 0);
  // lua 2 phut (cay "tap choi") khong dua vao duong xu huong — no keo lech ca nhom
  const duT = [0, 1].map((t) => xuHuong(C.filter((c) => tang(c) === t && c.phut >= 10), (c) => c.phut, (c) => c.lai));
  const du = (c) => (duT[tang(c)] ? duT[tang(c)](c.phut) : 0);
  in_('   ' + p('ma', 11) + p('chu', 7) + q('cap', 4) + q('hat', 5) + q('phut', 6) + q('ban', 5) + q('lai/vu', 8) + q('lai/gio', 9) + q('ROI', 7) + q('XP/gio', 8) + q('so xu huong', 13));
  C.forEach((c) => {
    c.lech = du(c) ? c.lai / du(c) - 1 : 0;
    in_('   ' + p(c.k, 11) + p(c.zh, 7 - Math.max(0, c.zh.length - 3)) + q(c.lv, 4) + q(c.gia, 5) + q(c.phut, 6) + q(c.ban, 5) + q(c.lai, 8) + q(r2(c.gio), 9)
      + q(Math.round(c.roi * 100) + '%', 7) + q(r2(c.xpGio), 8) + q(du(c) ? pct(c.lech) : '', 13));
  });
  ghi('Cay ngan ngay lai / gio cao hon cay dai ngay la co y (thuong cho em vao trai thuong xuyen); so sanh cong bang = cung thoi gian.');
  // (a) bi ap dao: co cay khac mo som hon/bang, lon nhanh hon/bang, hat re hon/bang, lai/vu >= -> cay nay vo dung
  C.forEach((B) => {
    const A = C.find((A0) => A0 !== B && A0.lv <= B.lv && A0.phut <= B.phut && A0.gia <= B.gia && A0.lai >= B.lai
      && (A0.lv < B.lv || A0.phut < B.phut || A0.gia < B.gia || A0.lai > B.lai));
    if (A) loi(B.k + ' ' + B.zh + ' (cap ' + B.lv + ', ' + B.phut + ' phut, hat ' + B.gia + ', lai ' + B.lai + ') bi ' + A.k + ' ' + A.zh + ' (cap ' + A.lv + ', ' + A.phut + ' phut, hat ' + A.gia + ', lai ' + A.lai + ') ap dao');
  });
  // (b) cay cap cao hon, lau bang/hon ma lai / vu thap hon
  C.forEach((B) => C.forEach((A) => {
    if (B.lv > A.lv && B.phut >= A.phut && B.lai < A.lai) loi(B.k + ' (cap ' + B.lv + ', ' + B.phut + ' phut) lai/vu ' + B.lai + ' < ' + A.k + ' (cap ' + A.lv + ', ' + A.phut + ' phut) ' + A.lai);
  }));
  // (c) lech xu huong lai/vu theo thoi gian lon
  C.forEach((c) => { if (c.lech < -0.15) canh(c.k + ' ' + c.zh + ': lai/vu ' + c.lai + ' thap hon xu huong cay cung tang, cung thoi gian ' + pct(c.lech) + ' (du kien ~' + Math.round(du(c)) + ')'); });
  // (d) cay cap cao lai/gia hat (ROI) thap han cay cap thap (hat dat hon ma loi it hon theo ti le)
  C.forEach((B) => {
    const thap = C.filter((A) => A.lv < B.lv);
    if (!thap.length) return;
    const tb = thap.reduce((t, A) => t + A.roi, 0) / thap.length;
    if (B.roi < tb * 0.9) canh(B.k + ' ' + B.zh + ': ROI ' + Math.round(B.roi * 100) + '% thap hon trung binh cay cap thap hon (' + Math.round(tb * 100) + '%)');
  });
  // Cay tot nhat o moi moc cap
  in_('\n   Cay tot nhat khi vua mo khoa (lai/gio · lai/vu):');
  [...new Set(C.map((c) => c.lv))].forEach((lv) => {
    const mo = C.filter((c) => c.lv <= lv);
    const g = mo.reduce((x, c) => (c.gio > x.gio ? c : x)), v = mo.reduce((x, c) => (c.lai > x.lai ? c : x));
    const dai = mo.filter((c) => c.phut >= 240);
    const gd = dai.length ? dai.reduce((x, c) => (c.gio > x.gio ? c : x)) : null;
    in_('   cap ' + q(lv, 3) + ': nhanh nhat ' + p(g.k + ' ' + r2(g.gio) + '/gio', 20) + ' · lai/vu cao nhat ' + p(v.k + ' ' + v.lai, 16) + (gd ? ' · tot nhat >=4 gio: ' + gd.k + ' ' + r2(gd.gio) + '/gio' : ''));
  });
  const hiem = Object.keys(CAY).filter((k) => CAY[k].hiem);
  ghi(hiem.length + ' cay quy / lai (khong mua hat duoc, chi tu qua) — khong so gia: ' + hiem.slice(0, 6).join(', ') + (hiem.length > 6 ? '…' : ''));
}

/* ------------------------------------------------------------------ 5. Vat nuoi */
tieuDe('VAT NUOI (mua bang sao) — gia tri san pham so voi gia');
{
  // he so nha may tot nhat dung san pham nay (gia hang che bien / tong gia nguyen lieu) — chi de tham khao
  const giaCheBien = (sp) => {
    let tot = 0, ten = '';
    Object.keys(XuongCat.HANG_GC).forEach((h) => {
      const can = XuongCat.HANG_GC[h].can;
      if (!can[sp]) return;
      const v = SP[h].ban / Object.keys(can).reduce((t, x) => t + SP[x].ban * can[x], 0);
      if (v > tot) { tot = v; ten = h; }
    });
    return tot ? { v: tot, ten } : null;
  };
  const A = Object.keys(CON).map((k) => {
    const c = CON[k], v = SP[c.sp].ban;
    return { k, zh: c.zh, lv: c.lv, sao: c.sao, phut: c.phut, sp: c.sp, v, gio: v / c.phut * 60, hv: c.sao * XU_MOI_SAO / v, xpGio: c.xp / c.phut * 60, cb: giaCheBien(c.sp) };
  }).sort((a, b) => a.lv - b.lv);
  in_('   ' + p('ma', 11) + p('chu', 6) + q('cap', 4) + q('sao', 6) + q('phut', 6) + p('  san pham', 12) + q('gia', 5) + q('xu/gio', 8) + q('sao/(xu/gio)', 13) + q('hoan von', 10) + q('XP/gio', 8) + '  che bien');
  A.forEach((a) => {
    in_('   ' + p(a.k, 11) + p(a.zh, 6 - Math.max(0, a.zh.length - 2)) + q(a.lv, 4) + q(a.sao, 6) + q(a.phut, 6) + '  ' + p(a.sp, 10) + q(a.v, 5) + q(r2(a.gio), 8)
      + q(r2(a.sao / a.gio), 13) + q(r2(a.hv) + ' lan', 10) + q(r2(a.xpGio), 8) + (a.cb ? '  ' + a.cb.ten + ' ×' + r2(a.cb.v) : ''));
  });
  ghi('Moi loai toi da 6 con, nen con cap cao la "o thu nhap them" — nhung dat hon thi phai cho nhieu hon.');
  // (a) bi ap dao: con khac re hon/bang, nhanh hon/bang, san pham gia >= (va khong mo muon hon)
  A.forEach((B) => A.forEach((X) => {
    if (X === B || !(X.sao <= B.sao && X.phut <= B.phut && X.v >= B.v && X.lv <= B.lv) || (X.sao === B.sao && X.phut === B.phut && X.v === B.v)) return;
    loi(B.k + ' ' + B.zh + ' (cap ' + B.lv + ', ' + B.sao + ' sao, ' + B.phut + ' phut, ' + B.sp + ' ' + B.v + ' xu) bi ' + X.k + ' ' + X.zh + ' (cap ' + X.lv + ', ' + X.sao + ' sao, ' + X.phut + ' phut, ' + X.sp + ' ' + X.v + ' xu) ap dao');
  }));
  // (b) dat hon + cap cao hon ma xu/gio thap hon con re hon co chu ky tuong duong / dai hon
  //     (con chu ky ngan nhu ga 30 phut lai / gio cao la co y — phai vao trai thuong xuyen — nen khong so voi con ngan hon nhieu;
  //      rieng nhom "nhat 1–2 lan / ngay" (chu ky tu 8 gio) thi so het voi nhau)
  const dai = (x) => x.phut >= 480;
  A.forEach((B) => {
    const X = A.filter((x) => x.lv < B.lv && x.sao < B.sao && (x.phut >= B.phut * 0.75 || (dai(x) && dai(B))) && x.gio > B.gio * (B.phut > x.phut ? 1.1 : 1)).sort((a, b) => b.sao - a.sao)[0];
    if (X) canh(B.k + ' ' + B.zh + ' (' + B.sao + ' sao) ' + r2(B.gio) + ' xu/gio < ' + X.k + ' ' + X.zh + ' (' + X.sao + ' sao) ' + r2(X.gio) + ' xu/gio');
  });
  // (c) hoan von bat thuong lau (so voi trung vi)
  const tv = A.map((a) => a.hv).sort((a, b) => a - b)[Math.floor(A.length / 2)];
  A.forEach((a) => { if (a.hv > tv * 2) canh(a.k + ' ' + a.zh + ': can ' + r2(a.hv) + ' lan nhat moi hoan von (trung vi ' + r2(tv) + ' lan)'); });
}

/* ------------------------------------------------------------------ Ket */
console.log('Kiem gia nong trai — ' + MON.length + ' do trang tri, ' + C.length + ' cay, ' + Object.keys(CON).length + ' vat nuoi, ' + (NHA.length - 2) + ' nang cap nha, ' + (DAT.length - 1) + ' muc dat');
console.log(ra.join('\n'));
console.log('\n' + (soLoi ? soLoi + ' loi ✗' : 'Khong co loi ✗') + ' · ' + soCanh + ' canh bao ⚠' + (CHI_LOI ? '' : '   (chay voi --loi de chi xem cac dong bi danh dau)'));
process.exit(soLoi ? 1 : 0);
