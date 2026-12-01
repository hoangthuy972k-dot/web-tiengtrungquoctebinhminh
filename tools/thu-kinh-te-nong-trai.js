/* Kiem tra vong quay moi cua nong trai (nong-trai.js quayO): ti le tung o qua nhieu lan quay tren may chu,
   gia tri ky vong (so voi vong quay cu), luat "chuot an san vat" va "×2 thu hoach".
   Chay: node tools/thu-kinh-te-nong-trai.js [so_lan_quay]   (mac dinh 200000) */
const path = require('path');
const { quayO, VQ_O, VQ_X2_O, SP, CAY, CON, TT, thuRuong, hangChuotAn } = require(path.join(__dirname, '..', 'nong-trai.js'))._thuVq;

const N = Number(process.argv[2]) || 200000;
let loi = 0;
const sai = (s) => { loi++; console.log('  ✗', s); };

// Nong trai mau cap 6: 10 o ruong, ga + bo, kho 40 mon
function traiMau(lv) {
  const o = [];
  for (let i = 0; i < 10; i++) o.push({ id: i + 1, k: 'o', x: i, y: 0 });
  o.push({ id: 20, k: 'ga', x: 0, y: 2 }, { id: 21, k: 'bo', x: 1, y: 2 });
  return { xu: 0, xp: 0, o, kho: { lua: 20, carot: 10, trung: 6, sua: 4 }, tui: {}, hat: {}, lv };
}
// Gia tri quy ra xu cua 1 phan qua (de so sanh vong quay cu / moi)
const lvMau = 6;
const cayMo = Object.keys(CAY).filter((k) => !CAY[k].hiem && CAY[k].lv <= lvMau);
const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const giaTt = (k) => (TT[k].xu || TT[k].sao || 0);
const GT = {
  hat: (n) => n * tb(cayMo.map((k) => CAY[k].gia)),
  sp: (n) => n * tb(cayMo.map((k) => SP[k].ban).concat([SP.trung.ban, SP.sua.ban])),
  tt: () => tb(Object.keys(TT).filter((k) => !TT[k].doc && !TT[k].noel && TT[k].lv <= lvMau + 1).map(giaTt)),
  con: (lvToi) => tb(Object.keys(CON).filter((k) => CON[k].lv <= lvToi).map((k) => CON[k].sao)),
  hatquy: () => tb(Object.keys(CAY).filter((k) => CAY[k].hiem).map((k) => CAY[k].ban * 2)),
  // ×2: them 1 lan thu hoach cho toi da 8 o (trang trai mau 10 o -> 8 o x 2 nong san x gia trung binh)
  x2: () => Math.min(VQ_X2_O, 10) * 2 * tb(cayMo.map((k) => SP[k].ban)),
  chuot: () => -2 * tb(cayMo.map((k) => SP[k].ban)),
};

// ---- 1) Ti le thuc te tren may chu (quayO + Math.random) ----
const dem = VQ_O.map(() => 0);
const tong = VQ_O.reduce((s, o) => s + o.w, 0);
let giaTri = 0;
for (let i = 0; i < N; i++) {
  const f = traiMau(lvMau);
  const r = quayO(f, lvMau, Math.random);
  dem[r.i]++;
  const q = r.qua;
  if (q.loai === 'xu') giaTri += q.n;
  else if (q.loai === 'hat') giaTri += GT.hat(q.n);
  else if (q.loai === 'sp') giaTri += GT.sp(q.n);
  else if (q.loai === 'tt') giaTri += GT.tt();
  else if (q.loai === 'con') giaTri += GT.con(lvMau + 3);
  else if (q.loai === 'hatquy') giaTri += GT.hatquy();
  else if (q.loai === 'x2') giaTri += q.du ? 10 : GT.x2();
  else if (q.loai === 'chuot') giaTri -= (q.n || 0) * (q.k ? SP[q.k].ban : 0);
}
console.log('Vong quay moi — ' + N + ' lan quay (may chu chon o):');
VQ_O.forEach((o, i) => {
  const thuc = dem[i] / N * 100, ly = o.w / tong * 100;
  console.log('  ' + (o.ten + '                    ').slice(0, 22) + ' ly thuyet ' + ly.toFixed(1).padStart(5) + '%  thuc te ' + thuc.toFixed(2).padStart(6) + '%');
  if (Math.abs(thuc - ly) > 0.6) sai('lech ti le o ' + o.ten);
});
// luot "+1" lam moi lan quay dang gia hon: EV / (1 - p_luot)
const pLuot = VQ_O.filter((o) => o.loai === 'luot').reduce((s, o) => s + o.w, 0) / tong;
const evMoi = giaTri / N / (1 - pLuot);
// Vong quay cu (truoc 2026-11-13): 8 o
const CU = [{ l: 'xu', n: 5, w: 20 }, { l: 'sp', n: 3, w: 16 }, { l: 'xu', n: 10, w: 18 }, { l: 'tt', w: 10 }, { l: 'xu', n: 20, w: 12 }, { l: 'luot', w: 8 }, { l: 'xu', n: 50, w: 5 }, { l: 'con', w: 3 }];
const tongCu = CU.reduce((s, o) => s + o.w, 0);
// (giu moc so sanh cu: bo san pham cua vat nuoi cap cao them 2026-11-15 — vong quay cu khong co chung)
const spCapCao = {}; Object.keys(CON).forEach((c) => { if (CON[c].lv > 30) spCapCao[CON[c].sp] = 1; });
const spCu = tb(Object.keys(SP).filter((k) => !SP[k].mon && !SP[k].ca && !SP[k].nl && !SP[k].gc && !SP[k].hiem && !SP[k].db && !spCapCao[k] && (!CAY[k] || CAY[k].lv <= lvMau + 1)).map((k) => SP[k].ban));
const evCu = CU.reduce((s, o) => s + o.w / tongCu * (o.l === 'xu' ? o.n : o.l === 'sp' ? 3 * spCu : o.l === 'tt' ? GT.tt() : o.l === 'con' ? GT.con(lvMau + 1) : 0), 0) / (1 - 8 / tongCu);
console.log('  Gia tri ky vong 1 luot (quy ra xu, nong trai mau cap ' + lvMau + '): cu ≈ ' + evCu.toFixed(1) + ' · moi ≈ ' + evMoi.toFixed(1) + ' (' + ((evMoi / evCu - 1) * 100).toFixed(0) + '%)');
console.log('  O xau (mat luot + chuot): ' + VQ_O.filter((o) => o.xau).reduce((s, o) => s + o.w, 0) + '% · o hiem (hat quy + thu hiem): ' + VQ_O.filter((o) => o.hiem).reduce((s, o) => s + o.w, 0) + '%');
if (!(evMoi > evCu)) sai('gia tri ky vong moi khong cao hon cu');

// ---- 2) Chuot an san vat ----
const iChuot = VQ_O.findIndex((o) => o.loai === 'chuot');
const epChuot = () => { const w0 = VQ_O[iChuot].w; let r = 0; for (let i = 0; i < iChuot; i++) r += VQ_O[i].w; return (r + w0 / 2) / tong; };
function quayChuot(kho, lan) {
  const kq = [];
  for (let i = 0; i < (lan || 1); i++) {
    const f = { xu: 0, o: [], kho: Object.assign({}, kho), tui: {}, hat: {} };
    let goi = 0;
    const r = quayO(f, 6, () => (goi++ === 0 ? epChuot() : Math.random()));
    if (r.qua.loai !== 'chuot') sai('khong trung o chuot');
    kq.push({ q: r.qua, f });
  }
  return kq;
}
// kho trong -> chuot doi bung
quayChuot({}, 50).forEach((x) => { if (!x.q.doi || x.q.n) sai('kho trong ma van mat hang'); });
// kho 9 mon -> 10% < 1 -> khong mat gi
quayChuot({ lua: 9 }, 50).forEach((x) => { if (x.q.n) sai('kho 9 mon ma mat ' + x.q.n); });
// kho chi co hang quy / hang mua cho / ca / mon an -> khong dung toi
quayChuot({ nhansam: 30, tuyetlien: 20, duong: 40, cachep: 10, com: 10, kongdan: 10 }, 200).forEach((x) => { if (x.q.n) sai('chuot an hang quy/khong duoc phep: ' + x.q.k); });
// kho 40 mon -> mat 1..3 (<= 4 = 10%), chi 1 loai, dung so luong
let soMat = [0, 0, 0, 0];
quayChuot({ lua: 20, carot: 10, trung: 6, sua: 4, nhansam: 5 }, 2000).forEach((x) => {
  const n = x.q.n || 0;
  soMat[n]++;
  if (n > 3 || n > Math.floor(45 * 0.1)) sai('mat qua nhieu: ' + n);
  if (n && !hangChuotAn(x.q.k)) sai('an mon khong duoc phep ' + x.q.k);
  if (n && x.f.kho[x.q.k] !== { lua: 20, carot: 10, trung: 6, sua: 4 }[x.q.k] - n && !(x.f.kho[x.q.k] === undefined)) sai('tru kho sai');
  if (x.f.kho.nhansam !== 5) sai('dung vao hang quy');
});
// kho 15 mon -> toi da 1 (10%)
quayChuot({ lua: 15 }, 300).forEach((x) => { if ((x.q.n || 0) > 1) sai('kho 15 mon ma mat ' + x.q.n); });
console.log('Chuot: kho trong / 9 mon / chi hang quy -> khong mat; kho 45 mon mat 1/2/3 mon: ' + soMat.slice(1).join(' / ') + ' lan (tren 2000); kho 15 mon toi da 1 ✓');

// ---- 3) ×2 thu hoach: toi da VQ_X2_O o, dung xong thi het ----
const f2 = { x2thu: 1, kho: {}, o: [] };
const ds = [];
for (let i = 0; i < 10; i++) ds.push({ k: 'o', c: 'lua', h: 0 });
const cong = (k, n) => { f2.kho[k] = (f2.kho[k] || 0) + n; };
const r2 = thuRuong(f2, ds, '', cong);
// qua dot bien (ngau nhien) cung tinh vao so luong thu duoc
const luaVaDb = (f2.kho.lua || 0) + Object.keys(f2.kho).filter((k) => /^db[1-3]-lua$/.test(k)).reduce((t, k) => t + f2.kho[k], 0);
if (luaVaDb !== VQ_X2_O * 4 + (10 - VQ_X2_O) * 2 || f2.x2thu || r2.x2 !== VQ_X2_O) sai('×2 thu hoach sai: ' + JSON.stringify(f2));
const r3 = thuRuong(f2, [{ k: 'o', c: 'lua', h: 0 }], '', cong);
if (r3.x2) sai('×2 dung lai lan 2');
console.log('×2 thu hoach: 10 o -> ' + VQ_X2_O + ' o gap doi, lan sau binh thuong ✓');

// ---- 4) Thu cung 宠物 (nong-trai-thucung.js): 去拿 toi da ~90 xu / ngay, 别动 duoi chuot toi da 1 lan / ngay ----
{
  const Pet = require(path.join(__dirname, '..', 'nong-trai-thucung.js'))._thu;
  const { CHAN_CHUOT } = require(path.join(__dirname, '..', 'nong-trai.js'))._thuVq;
  let maxGt = 0;
  for (let lv = 1; lv <= 100; lv += 3) for (let i = 0; i < 100; i++) {
    const q = Pet.quaLay(CAY, SP, lv);
    maxGt = Math.max(maxGt, SP[q.k].ban * q.n);
    if (CAY[q.k].hiem || CAY[q.k].lai || q.n < 1 || q.n > Pet.LAY_TOI_DA) sai('去拿 sai: ' + JSON.stringify(q));
  }
  if (maxGt > 90) sai('去拿 qua dat: ' + maxGt + ' xu');
  CHAN_CHUOT.push((f) => Pet.chanChuot(f, '2026-01-01'));
  const f = { xu: 0, o: [], kho: { lua: 40 }, tui: {}, hat: {}, pet: { loai: 'cho', ten: 'A', vui: 90, vt: Date.now(), lenh: { biedong: { n: 3 } } } };
  let chan = 0;
  for (let i = 0; i < 20; i++) {
    const g = { n: 0 };
    let r0 = 0; for (let j = 0; j < iChuot; j++) r0 += VQ_O[j].w;
    const r = quayO(f, 6, () => (g.n++ === 0 ? (r0 + VQ_O[iChuot].w / 2) / tong : Math.random()));
    if (r.qua.chan) chan++;
  }
  CHAN_CHUOT.length = 0;
  if (chan !== 1) sai('thu cung duoi chuot ' + chan + ' lan / ngay (phai la 1)');
  console.log('Thu cung: 去拿 toi da ' + maxGt + ' xu / ngay, 别动 duoi chuot ' + chan + ' lan / 20 lan chuot trong ngay ✓');
}

// ---- 5) Bao tang nong trai 博物馆 (nong-trai-baotang.js): thuong cot moc tra 1 lan, huong dan vien co tran / ngay ----
{
  const Bt = require(path.join(__dirname, '..', 'nong-trai-baotang.js'));
  const tong = 245, sanh = {};
  Bt.SANH.forEach((s, i) => { sanh[s.k] = { n: 20 + i, tong: 20 + i }; });
  const dem = { n: tong, tong, sanh };
  const f = { xu: 0, tui: {} };
  const ds = Bt._thu.dsMoc(dem, null);
  let tongXu = 0;
  ds.forEach((m) => { tongXu += Bt._thu.nhanMoc(f, m.k, dem, '2026-01-01').xu; });
  let lai = 0;
  ds.forEach((m) => { try { Bt._thu.nhanMoc(f, m.k, dem, '2026-01-02'); lai++; } catch (e) { /* da nhan */ } });
  if (lai) sai('bao tang: nhan lai cot moc ' + lai + ' lan');
  if (f.xu !== tongXu) sai('bao tang: xu cot moc lech');
  const ttNhan = Object.keys(f.tui).length;
  if (ttNhan !== Object.keys(Bt.TT_BT).length) sai('bao tang: do trang tri cot moc ' + ttNhan);
  // chua dat thi khong nhan duoc
  const f2 = { xu: 0, tui: {} };
  try { Bt._thu.nhanMoc(f2, 'p25', { n: 10, tong, sanh }, '2026-01-01'); sai('bao tang: nhan moc chua dat'); } catch (e) { /* dung */ }
  const hdvNgay = Bt.SANH.length * Bt.HDV_SO * Bt.HDV_XU;
  if (hdvNgay > 100) sai('bao tang: huong dan vien toi da ' + hdvNgay + ' xu / ngay');
  console.log('Bao tang: ' + ds.length + ' cot moc tra 1 lan (tong ' + tongXu + ' xu + ' + ttNhan + ' do doc quyen), huong dan vien toi da ' + hdvNgay + ' xu / ngay ✓');
}

// ---- Hom thu lang 信箱 (nong-trai-homthu.js): thu xin hang — gia tri <= GT_TOI_DA, thuong chi hon gia tri mot chut; khuon thu chi dung tu duoc phep ----
{
  const Ht = require(path.join(__dirname, '..', 'nong-trai-homthu.js'))._thu;
  const nguon = { cau: [{ zh: '你好！', py: 'Nǐ hǎo!', vn: 'Chào!', u: 'x', tk: [] }], cap: [], tatCa: [], tuDien: {} };
  const duoc = new Set(Object.keys(Ht.TU).concat(['一', '两', '三', '四', '五', '六', '七', '八', '九', '十', '，', '：', '！', '？', '。']));
  let maxGt = 0, maxLai = 0;
  for (let lv = 1; lv <= 100; lv += 3) for (let i = 0; i < 60; i++) {
    const f = { o: [{ k: 'ga' }, { k: 'vit' }, { k: 'cuu' }], kho: { trung: 5 } };
    const t = Ht.taoThu({ nguon, f, lv, CAY, CON, SP, loai: 'xin' });
    if (!t) { sai('hom thu: khong tao duoc thu o cap ' + lv); break; }
    const gt = SP[t.k].ban * t.n;
    maxGt = Math.max(maxGt, gt); maxLai = Math.max(maxLai, Ht.thuongXin(gt, true) - gt);
    if (t.n < 1 || t.n > 10 || ['个', '斤'].indexOf(t.lg) < 0 || (CAY[t.k] && (CAY[t.k].hiem || CAY[t.k].lv > lv))) sai('hom thu sai: ' + JSON.stringify(t));
    Ht.dongThu(t, 'An', SP).forEach((l) => {
      if (l.hoc || l.ky || l.mo) return;
      l.tk.forEach((w) => { if (!duoc.has(w.z) && w.z !== SP[t.k].zh) sai('hom thu: tu ngoai danh sach "' + w.z + '"'); });
    });
  }
  if (maxGt > Ht.GT_TOI_DA) sai('hom thu: thu xin qua dat ' + maxGt);
  const ngay = Ht.SO_THU_NGAY * Math.max(maxLai, Ht.THUONG_HOI);
  if (ngay > 60) sai('hom thu: lai moi ngay qua cao ' + ngay);
  console.log('Hom thu: thu xin toi da ' + maxGt + ' xu hang, lai toi da ' + maxLai + ' xu / thu, ' + Ht.SO_THU_NGAY + ' thu / ngay (<= ' + ngay + ' xu lai) ✓');
}

// ---- Thu thach ca lop 全班挑战 (thu-thach-lop.js + nong-trai-thuthachlop.js): moi moc 1 lan / tuan, toi da 80 xu / tuan, cup 1 lan ----
{
  const Ttl = require(path.join(__dirname, '..', 'thu-thach-lop.js'));
  const Tn = require(path.join(__dirname, '..', 'nong-trai-thuthachlop.js'));
  const tra = Tn._thu.traThuong;
  const tuanToiDa = Ttl.MOC.reduce((t, m) => t + m.xu, 0);
  if (tuanToiDa > 80) sai('thu thach ca lop: toi da ' + tuanToiDa + ' xu / tuan');
  const f = { xu: 0, tui: {} };
  const tat = Ttl.MOC.map((m) => m.p);
  let xu = 0;
  // khong du dieu kien -> khong gi
  if (tra(f, '2026-01-05', tat, false).xu || f.xu) sai('thu thach ca lop: chua gop van nhan');
  // nhan dan theo moc, roi bam lai nhieu lan
  xu += tra(f, '2026-01-05', [50], true).xu;
  xu += tra(f, '2026-01-05', [50, 100], true).xu;
  for (let i = 0; i < 5; i++) xu += tra(f, '2026-01-05', tat, true).xu;
  if (xu !== tuanToiDa || f.xu !== tuanToiDa) sai('thu thach ca lop: 1 tuan nhan ' + xu + ' xu (phai ' + tuanToiDa + ')');
  // 20 tuan dat het moc: cup chi 1 lan, xu = 20 x toi da
  for (let i = 1; i <= 20; i++) tra(f, '2026-' + String(Math.floor(i / 4) + 2).padStart(2, '0') + '-' + String(1 + (i % 4) * 7).padStart(2, '0'), tat, true);
  if ((f.tui[Ttl.CUP.k] || 0) !== 1) sai('thu thach ca lop: cup ' + f.tui[Ttl.CUP.k] + ' lan');
  if (Object.keys(f.ttl.w).length > Tn._thu.GIU_TUAN) sai('thu thach ca lop: giu qua nhieu tuan');
  if (!Tn.TT_TTL[Ttl.CUP.k] || !Tn.TT_TTL[Ttl.CUP.k].doc) sai('thu thach ca lop: cup phai la do doc quyen');
  // diem: phan bai toi da 10 / tuan; dieu kien nhan
  if (Ttl.diemCua({ cau: 0, phan: 40 }) !== 50 || Ttl.duDieuKien({ cau: 9, phan: 0 }) || !Ttl.duDieuKien({ cau: 0, phan: 1 })) sai('thu thach ca lop: diem / dieu kien sai');
  console.log('Thu thach ca lop: toi da ' + tuanToiDa + ' xu / tuan (moi moc 1 lan), cup ca lop 1 lan, chua gop thi khong nhan ✓');
}

// ---- Nguoi tuyet dap to them (nong-trai-noel-tuyet.js lenCo): chi ton bong tuyet, khong xu / vat pham, gia tang dan, co toi da ----
{
  const Nt = require(path.join(__dirname, '..', 'nong-trai-noel-tuyet.js'));
  const { lenCo, coSn } = Nt._thu;
  for (let i = 3; i <= Nt.CO_TOI_DA; i++) if (!(Nt.CO[i].gia > Nt.CO[i - 1].gia)) sai('nguoi tuyet: gia co ' + i + ' khong tang');
  if (Nt.CO[Nt.CO_TOI_DA].to > 1.45) sai('nguoi tuyet: co to nhat phong qua ' + Nt.CO[Nt.CO_TOI_DA].to + ' (tran o)');
  const f = { xu: 0, tui: {}, kho: {} }, t = { n: 1000 }, o = { id: 1, k: Nt.K, sn: { dau: 1 } };
  let xp = 0, tieu = 0;
  for (let i = 0; i < 20; i++) { try { const r = lenCo(t, o); xp += r.xp; tieu += r.gia; } catch (e) { /* da to nhat */ } }
  if (coSn(o.sn) !== Nt.CO_TOI_DA || 1000 - t.n !== tieu) sai('nguoi tuyet: len co sai ' + JSON.stringify(o.sn) + ' con ' + t.n);
  if (f.xu || Object.keys(f.tui).length || Object.keys(f.kho).length) sai('nguoi tuyet: dap to lai cho xu / vat pham');
  if (xp > 15) sai('nguoi tuyet: dap to cho qua nhieu XP ' + xp);
  if (Nt.depSn({ lv: 99 }) > Nt.CO_TOI_DA - 1 || Nt.depSn({ lv: -3 }) !== 0 || Nt.depSn(null) !== 0) sai('nguoi tuyet: diem dep co khong gioi han');
  const ngheo = { n: 5 }, o2 = { id: 2, k: Nt.K };
  try { lenCo(ngheo, o2); sai('nguoi tuyet: thieu bong tuyet van len co'); } catch (e) { if (ngheo.n !== 5 || o2.sn) sai('nguoi tuyet: thieu bong ma van tru'); }
  if (!Nt.soSn({ lv: 2 })) sai('nguoi tuyet: da dap to ma van cat vao tui duoc');
  console.log('Nguoi tuyet dap to: ' + tieu + ' bong tuyet / ' + (Nt.CO_TOI_DA - 1) + ' co, +' + xp + ' XP, diem dep toi da +' + (Nt.CO_TOI_DA - 1) + ' / nguoi tuyet, khong xu ✓');
}

// ---- Tuoi het / Cho an het (nong-trai-tuoihet.js): XP moi o / con khong hon cach tung cai, moi luot co tran, het luot / ngay ----
{
  const Th = require(path.join(__dirname, '..', 'nong-trai-tuoihet.js'));
  const { tuoiO, choAn, soCau } = Th._thu;
  if (Th.XP_O > Th.LE.tuoi.xp || Th.XP_CON > Th.LE.an.xp) sai('tuoi het: XP moi o / con cao hon cach tung cai');
  if (Th.CON_MOI_CAU / Th.LE.an.cau > 1 || Th.O_MOI_CAU > 3) sai('tuoi het: 1 cau lam qua nhieu o / con');
  const now = Date.now(), o = [];
  for (let i = 0; i < 20; i++) o.push({ id: i + 1, k: 'o', c: 'carot', h: now + (i + 1) * 60000 });
  o.push({ id: 30, k: 'o', c: 'carot', h: now + 99 * 60000, t: 1 }, { id: 31, k: 'o', c: 'carot', h: now - 1000 }, { id: 32, k: 'o' });
  for (let i = 0; i < 8; i++) o.push({ id: 40 + i, k: 'ga', h: null });
  const f = { o, kho: { siliao: 3 } };
  let xpLuot = 0, oLuot = 0, conLuot = 0;
  // ca luot dung het: toi da SO_CAU cau x O_MOI_CAU o
  for (let c = 0; c < soCau('tuoi', 20); c++) { const n = tuoiO(f, now, Th.O_MOI_CAU).length; oLuot += n; xpLuot += n * Th.XP_O; }
  if (soCau('tuoi', 20) !== Th.SO_CAU || oLuot !== Th.SO_CAU * Th.O_MOI_CAU) sai('tuoi het: 1 luot tuoi ' + oLuot + ' o');
  if (o.find((x) => x.id === 30).h !== now + 99 * 60000 || o.find((x) => x.id === 31).t || o.find((x) => x.id === 32).t) sai('tuoi het: tuoi o da tuoi / da chin / dat trong');
  if (o.find((x) => x.id === 20).h !== now + Math.round(20 * 60000 * 0.6) || o.find((x) => x.id === 1).t) sai('tuoi het: phai tuoi o con lau chin nhat truoc, con 60% thoi gian');
  for (let c = 0; c < soCau('an', 8); c++) { const r = choAn(f, now, Th.CON_MOI_CAU, CON, 60000, 1, 1); conLuot += r.ids.length; xpLuot += r.ids.length * Th.XP_CON; }
  if (conLuot !== Th.SO_CAU * Th.CON_MOI_CAU || f.kho.siliao || o.filter((x) => x.sl).length !== 3) sai('tuoi het: cho an ' + conLuot + ' con, 饲料 con ' + f.kho.siliao);
  if (o.filter((x) => x.k === 'ga' && x.h).some((x) => x.h !== now + CON.ga.phut * 60000)) sai('tuoi het: thoi gian vat nuoi sai');
  const ngay = Th.LUOT_NGAY * Th.SO_CAU * Math.max(Th.O_MOI_CAU * Th.XP_O, Th.CON_MOI_CAU * Th.XP_CON);
  if (ngay > 500) sai('tuoi het: XP toi da / ngay ' + ngay);
  console.log('Tuoi het: 1 luot ' + Th.SO_CAU + ' cau -> toi da ' + oLuot + ' o (+' + oLuot * Th.XP_O + ' XP) / ' + conLuot + ' con (+' + conLuot * Th.XP_CON + ' XP), khong xu; ' +
    Th.LUOT_NGAY + ' luot / ngay (tran ' + ngay + ' XP, thuc te bi gioi han boi so o / con) ✓');
}

// ---- Bep banh Noel (nong-trai-noel-banh.js): banh khong ban duoc, xu chi tu tang ban (it hon nguyen lieu) + qua tiec 1 lan ----
{
  const Nb = require(path.join(__dirname, '..', 'nong-trai-noel-banh.js'));
  const T = Nb._thu;
  const ks = Object.keys(Nb.BANH);
  if (ks.length < 4) sai('bep banh: it hon 4 mon');
  ks.forEach((k) => {
    Object.keys(Nb.BANH[k].can).forEach((x) => { if (!SP[x] || SP[x].hiem || SP[x].db || SP[x].mon) sai('bep banh: ' + k + ' dung nguyen lieu khong hop le ' + x); });
    if (SP[k]) sai('bep banh: ' + k + ' khong duoc la hang trong kho (ban duoc)');
    if (!TT[k] || !TT[k].doc || !TT[k].noel || TT[k].xu || TT[k].sao) sai('bep banh: ' + k + ' phai la do trang tri doc quyen mua Noel, khong ban');
    if (TT[k] && TT[k].dep > 6) sai('bep banh: ' + k + ' dep qua cao');
    if (Nb.BANH[k].lua.indexOf(Nb.BANH[k].zh) >= 0) sai('bep banh: phuong an sai trung ten mon ' + k);
  });
  Object.keys(Nb.NL_LUA).forEach((x) => { if (!SP[x] || Nb.NL_LUA[x].indexOf(SP[x].zh) >= 0) sai('bep banh: chu na na sai cho ' + x); });
  const re = Math.min.apply(null, ks.map((k) => Nb.giaNl(SP, k)));
  // moi lan tang: 2 ben cong lai it hon gia nguyen lieu mon re nhat -> tang qua lai khong in xu
  if (T.TANG_XU * 2 >= re) sai('bep banh: tang 1 mon cho ' + T.TANG_XU * 2 + ' xu >= nguyen lieu ' + re);
  const xuNgay = T.TANG_NGAY * T.TANG_XU + T.NHAN_XU_NGAY * T.TANG_XU;
  if (xuNgay > 30) sai('bep banh: xu toi da / ngay ' + xuNgay);
  if (T.TIEC_XU > 100 || !TT[Nb.K_BAN] || !TT[Nb.K_BAN].doc) sai('bep banh: qua tiec');
  // nuong: sai chu -> khong tru gi; dung -> tru kho; han muc / ngay
  const k = 'nb-binggan', can = Nb.BANH[k].can, dung = {};
  Object.keys(can).forEach((x) => { dung[x] = SP[x].zh; });
  const f = { xp: 0, xu: 0, kho: { lua: 100, trung: 100, duong: 100 } };
  try { T.nuong(f, k, Object.assign({}, dung, { trung: '鸭蛋' }), Nb.BANH[k].zh, '2026-12-05', 2026, SP); sai('bep banh: chon sai chu van nuong'); } catch (e) { /* dung */ }
  try { T.nuong(f, k, dung, Nb.BANH[k].lua[0], '2026-12-05', 2026, SP); sai('bep banh: sai ten mon van nuong'); } catch (e) { /* dung */ }
  if (f.kho.lua !== 100 || f.kho.trung !== 100) sai('bep banh: chon sai ma van tru nguyen lieu');
  let n = 0;
  for (let i = 0; i < 10; i++) { try { T.nuong(f, k, dung, Nb.BANH[k].zh, '2026-12-05', 2026, SP); n++; } catch (e) { /* het luot */ } }
  if (n !== T.NUONG_NGAY || f.nbanh.kho[k] !== n || f.kho.lua !== 100 - n * can.lua) sai('bep banh: nuong ' + n + ' me / ngay, kho ' + JSON.stringify(f.kho));
  if (f.xu) sai('bep banh: nuong ra xu');
  T.nuong(f, k, dung, Nb.BANH[k].zh, '2026-12-06', 2026, SP);
  if (f.nbanh.ng.n !== 1) sai('bep banh: sang ngay moi khong dat lai luot');
  // banh ban tang: khong lay ra de tang lai (chiNuong)
  const b = T.cuaEm({}, 2026);
  b.qua[k] = 1;
  if (T.layRa(b, k, true) || b.qua[k] !== 1 || T.layRa(b, k) !== 'qua') sai('bep banh: banh ban tang tang lai duoc');
  if (Nb.muc(1) !== 15 || Nb.muc(10) !== 30 || Nb.muc(500) !== 90) sai('bep banh: muc tieu tiec lop');
  console.log('Bep banh Noel: ' + ks.length + ' mon, nuong toi da ' + T.NUONG_NGAY + ' me / ngay (chi XP), khong ban; tang ban toi da ' + xuNgay + ' xu / ngay < nguyen lieu (' + re + '+ xu / mon); qua tiec ' + T.TIEC_XU + ' xu 1 lan ✓');
}

console.log(loi ? loi + ' LOI ✗' : 'Tat ca dung ✓');
process.exit(loi ? 1 : 0);
