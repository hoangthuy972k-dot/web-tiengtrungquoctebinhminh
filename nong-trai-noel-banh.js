// Mua Noel — Bep banh Noel 圣诞厨房 + Tiec Noel ca lop 圣诞晚会 (2026-12-01).
//  - Trong mua Noel em nuong 5 mon banh / keo Noel tu nong san CO SAN trong kho (cung kieu Bep 'nau' cua nong-trai.js:
//    nguyen lieu SP that, tru kho tren may chu, phai chon dung chu Han). Hoc: moi nguyen lieu hien HINH, em chon dung chu Han
//    giua cac chu na na (khong pinyin); chon sai = nguyen lieu chua cho vao bat (client khong gui gi), chon lai.
//    Xong het nguyen lieu thi chon dung ten chu Han cua mon. May chu kiem lai TAT CA (ten tung nguyen lieu + ten mon + kho + han muc).
//  - Banh nuong xong KHONG ban duoc (khong vao kho nong san, khong lam "may in xu"): chi de
//    (a) tang ban cung lop (nhat ky nong trai cua ban + moi ben +TANG_XU xu, gioi han moi ngay; banh ban tang KHONG tang lai duoc),
//    (b) dat len nong trai lam do trang tri (TT 'nb-*' doc quyen, diem dep nho, toi da DAT_TOI_DA mon / mua),
//    (c) gop vao "Tiệc Noel cả lớp" 圣诞晚会: ban tiec chung cua lop (KV farm_chung 'nbtiec:<pham vi>:<nam mua>'),
//        muc tieu = muc(so thanh vien) mon, gop den het 24/12 (gio VN). Dat muc tieu truoc/het 24/12 -> 24–25/12 quang truong
//        thi tran bay ban tiec; moi ban da gop >= 1 mon nhan 1 lan "Bàn tiệc Noel" (TT doc quyen) + TIEC_XU xu.
// Du lieu em: f.nbanh = { nam, kho: {k: n} (banh em nuong), qua: {k: n} (banh ban tang), da: {k: n} (da nuong ca mua),
//   ng: { d, n (nuong hom nay), t (tang hom nay), ai: [da tang ai hom nay], nx (so lan nhan xu tang hom nay) }, dat, gop, tiec (nam da nhan) }
// Ban tiec: { ds: { uid: n }, n, xong: 'YYYY-MM-DD' (ngay dat muc tieu) | '', muc (muc tieu luc dat), cuoi: ms }
// May local: NT_NOEL=bat + NT_NOEL_NGAY=2026-12-05 (hoac POST /api/farm/noel/_ngay khi NT_THU=1) de doi "hom nay".
const Noel = require('./nong-trai-noel');
const Thiep = require('./nong-trai-noel-thiep');

// Cong thuc: chi dung nong san co that trong danh muc (CAY / CON.sp / nguyen lieu cho 'duong' / hang che bien 'mifen').
// lua = chu Han na na de lam phuong an sai khi chon ten mon (khong co pinyin).
const BANH = {
  'nb-binggan': { zh: '圣诞饼干', py: 'Shèngdàn bǐnggān', vn: 'Bánh quy Noel', can: { lua: 3, trung: 1, duong: 1 }, dep: 2,
    lua: ['圣诞蛋糕', '圣诞老人', '月饼'] },
  'nb-buding': { zh: '圣诞布丁', py: 'Shèngdàn bùdīng', vn: 'Bánh pudding Noel', can: { sua: 1, trung: 2, duong: 1 }, dep: 3,
    lua: ['圣诞饼干', '布娃娃', '圣诞树'] },
  'nb-guaizhang': { zh: '拐杖糖', py: 'guǎizhàngtáng', vn: 'Kẹo gậy Noel', can: { duong: 2, dautay: 1 }, dep: 3,
    lua: ['棉花糖', '拐杖', '糖葫芦'] },
  'nb-jiangbing': { zh: '姜饼人', py: 'jiāngbǐngrén', vn: 'Bánh gừng hình người', can: { mifen: 1, mat: 1, trung: 1 }, dep: 4,
    lua: ['姜饼屋', '雪人', '饼干'] },
  'nb-dangao': { zh: '圣诞蛋糕', py: 'Shèngdàn dàngāo', vn: 'Bánh kem Noel', can: { mifen: 1, trung: 2, sua: 1, dautay: 2 }, dep: 6,
    lua: ['生日蛋糕', '圣诞饼干', '蛋炒饭'] },
};
// Chu na na cho tung nguyen lieu (phuong an sai — chu Han khac nghia ro rang, khong phai tu dong nghia)
const NL_LUA = {
  lua: ['水果', '稻草', '水牛'],
  trung: ['鸭蛋', '鸡肉', '蛋糕'],
  duong: ['盐', '汤', '粮'],
  sua: ['牛肉', '酸奶', '奶奶'],
  dautay: ['草鱼', '草帽', '蓝莓'],
  mifen: ['米饭', '玉米', '粉笔'],
  mat: ['蜜蜂', '蜂窝', '甜蜜'],
};
const K_BAN = 'nb-bantiec';
// Do trang tri: banh dat len nong trai (doc quyen, mua Noel) + ban tiec (qua tiec lop)
const TT = { [K_BAN]: { zh: '圣诞晚会餐桌', py: 'Shèngdàn wǎnhuì cānzhuō', vn: 'Bàn tiệc Noel', lv: 1, doc: 1, noel: 1, dep: 30, w: 2 } };
Object.keys(BANH).forEach((k) => { const b = BANH[k]; TT[k] = { zh: b.zh, py: b.py, vn: b.vn, lv: 1, doc: 1, noel: 1, dep: b.dep }; });

const NUONG_NGAY = 6;   // nuong toi da 6 mon / ngay
const NUONG_XP = 3, MON_MOI_XP = 5;
const TANG_NGAY = 3;    // tang toi da 3 mon / ngay, moi ban 1 mon / ngay
const TANG_XU = 4;      // nguoi tang +4 xu, nguoi nhan +4 xu (nhan xu toi da NHAN_XU_NGAY lan / ngay)
const NHAN_XU_NGAY = 3;
const TANG_XP = 2;
const DAT_TOI_DA = 6;   // dat toi da 6 mon banh lam trang tri / mua
const GOP_XP = 3;
const TIEC_XU = 60, TIEC_XP = 20;
const muc = (n) => Math.min(90, Math.max(15, 3 * (n || 0)));
const HAN = '12-24';    // gop den het ngay nay
const TIEC = ['12-24', '12-25']; // ngay bay ban tiec o quang truong

// gia tri nguyen lieu (xu ban) cua 1 mon — de kiem kinh te (tools/thu-kinh-te-nong-trai.js)
const giaNl = (SP, k) => Object.keys(BANH[k].can).reduce((t, x) => t + ((SP[x] && SP[x].ban) || 0) * BANH[k].can[x], 0);

function cuaEm(f, nam) {
  let b = f.nbanh;
  if (!b || typeof b !== 'object' || b.nam !== nam) b = f.nbanh = { nam, kho: {}, qua: {}, da: {}, dat: 0, gop: 0, tiec: 0 };
  b.kho = b.kho || {}; b.qua = b.qua || {}; b.da = b.da || {};
  return b;
}
const ngayCua = (b, ngay) => (b.ng && b.ng.d === ngay ? b.ng : (b.ng = { d: ngay, n: 0, t: 0, ai: [], nx: 0 }));
const tong = (o) => Object.keys(o || {}).reduce((t, k) => t + (o[k] > 0 ? o[k] : 0), 0);
function bot(o, k) { o[k]--; if (!(o[k] > 0)) delete o[k]; }

// Nuong 1 mon (ham thuan, dung o API + cong cu thu): nl = { <sp>: chu Han em chon }, goi = ten mon em chon
function nuong(f, k, nl, goi, ngay, nam, SP) {
  const m = BANH[k];
  if (!m) throw new Error('Không có món bánh này.');
  const b = cuaEm(f, nam), g = ngayCua(b, ngay);
  if (g.n >= NUONG_NGAY) throw new Error('Hôm nay em đã nướng ' + NUONG_NGAY + ' mẻ rồi — lò nghỉ, mai nướng tiếp nhé!');
  nl = nl && typeof nl === 'object' ? nl : {};
  for (const x of Object.keys(m.can)) {
    if (String(nl[x] || '') !== SP[x].zh) throw new Error('Tên chữ Hán của nguyên liệu chưa đúng — nhìn lại hình rồi chọn lại nhé!');
  }
  if (String(goi || '') !== m.zh) throw new Error('Tên món chưa đúng — nhìn lại rồi chọn lại nhé!');
  f.kho = f.kho || {};
  for (const x of Object.keys(m.can)) {
    if ((f.kho[x] || 0) < m.can[x]) throw new Error('Chưa đủ nguyên liệu: cần ' + m.can[x] + ' ' + SP[x].vn.toLowerCase() + ' ' + SP[x].zh + '.');
  }
  Object.keys(m.can).forEach((x) => { f.kho[x] -= m.can[x]; if (!f.kho[x]) delete f.kho[x]; });
  b.kho[k] = (b.kho[k] || 0) + 1;
  const moi = !b.da[k];
  b.da[k] = (b.da[k] || 0) + 1;
  g.n++;
  const xp = NUONG_XP + (moi ? MON_MOI_XP : 0);
  f.xp = (f.xp || 0) + xp;
  return { xp, moi };
}
// Lay 1 mon ra khoi hop banh: uu tien banh ban tang (qua), roi banh em nuong (kho). chiNuong: chi lay banh em nuong
function layRa(b, k, chiNuong) {
  if (!chiNuong && b.qua[k] > 0) { bot(b.qua, k); return 'qua'; }
  if (b.kho[k] > 0) { bot(b.kho, k); return 'kho'; }
  return '';
}

function gan(app, d, h, c) {
  const loi = h.loi, SP = h.SP;
  const homNay = () => Thiep.homNay(d);
  const namNay = () => Noel.namMua(homNay());
  const conGop = (ngay, nam) => Noel.trongMua(ngay) && ngay <= nam + '-' + HAN && Noel.namMua(ngay) === nam;
  const laNgayTiec = (ngay, nam) => TIEC.some((md) => ngay === nam + '-' + md);
  const sauHan = (ngay, nam) => ngay >= nam + '-' + HAN;
  const khoaTiec = (pk, nam) => 'nbtiec:' + pk + ':' + nam;
  const ridHop = (s) => /^[a-z0-9]{6,32}$/i.test(s);
  // kiem cong thuc luc chay: nguyen lieu phai co that trong SP
  Object.keys(BANH).forEach((k) => Object.keys(BANH[k].can).forEach((x) => { if (!SP[x]) throw new Error('nong-trai-noel-banh: thieu nguyen lieu ' + x); }));

  if (h.CATALOG) {
    h.CATALOG.NBANH = {
      TEN: { zh: '圣诞厨房', py: 'Shèngdàn chúfáng', vn: 'Bếp bánh Noel' },
      TIEC: { zh: '圣诞晚会', py: 'Shèngdàn wǎnhuì', vn: 'Tiệc Noel cả lớp' },
      BANH: Object.keys(BANH).reduce((o, k) => { const b = BANH[k]; o[k] = { zh: b.zh, py: b.py, vn: b.vn, can: b.can, dep: b.dep, lua: b.lua }; return o; }, {}),
      NL_LUA, K_BAN, NUONG_NGAY, TANG_NGAY, TANG_XU, NHAN_XU_NGAY, DAT_TOI_DA, TIEC_XU, HAN,
    };
  }
  // cham do nut: con nuong duoc hom nay / co banh trong hop
  h.ttThem.push((userId, f) => {
    const ngay = homNay(), nam = Noel.namMua(ngay);
    const b = f.nbanh && f.nbanh.nam === nam ? f.nbanh : null;
    const nay = b && b.ng && b.ng.d === ngay ? b.ng.n : 0;
    return { noelBanh: { mua: Noel.trongMua(ngay), hop: b ? tong(b.kho) + tong(b.qua) : 0, nay, con: Math.max(0, NUONG_NGAY - nay) } };
  });

  async function tomTiec(pv, me, nam, ngay, ten) {
    const t = (await c.docC(khoaTiec(pv.k, nam))) || { ds: {}, n: 0, xong: '' };
    const ds = t.ds || {};
    const mt = t.xong ? t.muc || muc(pv.ids.length) : muc(pv.ids.length);
    const top = Object.keys(ds).filter((u) => ds[u] > 0).sort((a, b) => ds[b] - ds[a]).slice(0, 5)
      .map((u) => ({ ten: (ten && ten[u]) || 'Một bạn', n: ds[u], em: u === me }));
    return {
      lop: pv.ten, loai: pv.loai, n: t.n || 0, muc: mt, xong: t.xong || '', ban: Object.keys(ds).filter((u) => ds[u] > 0).length,
      em: ds[me] || 0, top, han: nam + '-' + HAN, conGop: conGop(ngay, nam), ngayTiec: !!t.xong && laNgayTiec(ngay, nam),
      sauHan: sauHan(ngay, nam),
    };
  }

  app.get('/api/farm/noel/banh', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, ngay = homNay(), nam = Noel.namMua(ngay);
    const [f, pv, ten] = await Promise.all([h.doc(me), c.phamVi(me), d.loadUserNames()]);
    const b = f.nbanh && f.nbanh.nam === nam ? f.nbanh : { kho: {}, qua: {}, da: {}, dat: 0, gop: 0, tiec: 0 };
    const g = b.ng && b.ng.d === ngay ? b.ng : { n: 0, t: 0, ai: [], nx: 0 };
    const ids = pv.ids.filter((u) => u !== me && ten[u]);
    const farms = ids.length ? await h.docNhieu(ids) : {};
    const nl = {};
    Object.keys(BANH).forEach((k) => Object.keys(BANH[k].can).forEach((x) => { nl[x] = (f.kho && f.kho[x]) || 0; }));
    const tiec = await tomTiec(pv, me, nam, ngay, ten);
    res.json({
      mua: Noel.trongMua(ngay), ngay, nam, nl,
      em: { kho: b.kho || {}, qua: b.qua || {}, da: b.da || {}, nay: g.n, con: Math.max(0, NUONG_NGAY - g.n), tang: g.t, conTang: Math.max(0, TANG_NGAY - g.t),
        dat: b.dat || 0, conDat: Math.max(0, DAT_TOI_DA - (b.dat || 0)), gop: b.gop || 0, daNhan: b.tiec === nam },
      ban: ids.filter((u) => farms[u]).map((u) => ({ id: u, ten: ten[u], da: (g.ai || []).indexOf(u) >= 0 })).sort((x, y) => x.ten.localeCompare(y.ten, 'vi')),
      tiec: Object.assign(tiec, { nhanDuoc: !!tiec.xong && sauHan(ngay, nam) && tiec.em > 0 && b.tiec !== nam }),
    });
  }));

  // Tiec lop (cho thi tran — nhe)
  app.get('/api/farm/noel/banh/tiec', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, ngay = homNay(), nam = Noel.namMua(ngay);
    const [pv, ten] = await Promise.all([c.phamVi(me), d.loadUserNames()]);
    res.json(Object.assign({ mua: Noel.trongMua(ngay), ngay }, await tomTiec(pv, me, nam, ngay, ten)));
  }));

  app.post('/api/farm/noel/banh/nuong', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, bd = req.body || {};
    const k = String(bd.k || '');
    await h.traLoi(res, h.lanLuot(me, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!Noel.trongMua(ngay)) throw loi('Mùa Noel đã qua — bếp bánh hẹn em mùa sau nhé!');
      if (!BANH[k]) throw loi('Không có món bánh này.');
      const f = await h.doc(me);
      let kq;
      try { kq = nuong(f, k, bd.nl, bd.goi, ngay, nam, SP); } catch (e) { throw loi(e.message); }
      await h.ghi(me, f);
      return { ok: true, k, xp: kq.xp, moi: kq.moi, st: await h.trangThai(me, f) };
    }));
  }));

  // Tang 1 mon banh em tu nuong cho ban cung lop (banh ban tang khong tang lai duoc)
  app.post('/api/farm/noel/banh/tang', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, bd = req.body || {};
    const k = String(bd.k || ''), den = String(bd.den || ''), rid = String(bd.rid || '');
    if (!ridHop(rid)) return res.status(400).json({ error: 'Thiếu mã yêu cầu, em thử lại nhé.' });
    if (!BANH[k]) return res.status(400).json({ error: 'Không có món bánh này.' });
    const pv = await c.phamVi(me);
    if (!den || den === me || pv.ids.indexOf(den) < 0) return res.status(400).json({ error: 'Em chỉ tặng bánh cho bạn cùng lớp nhé.' });
    if (!(await h.docNhieu([den]))[den]) return res.status(400).json({ error: 'Bạn này chưa mở nông trại.' });
    await h.traLoi(res, h.haiLuot(me, den, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!Noel.trongMua(ngay)) throw loi('Mùa Noel đã qua — hẹn em mùa sau nhé!');
      const fm = await h.doc(me), ff = await h.doc(den);
      const bm = cuaEm(fm, nam), gm = ngayCua(bm, ngay);
      gm.rid = Array.isArray(gm.rid) ? gm.rid : [];
      if (gm.rid.indexOf(rid) >= 0) return { ok: true, lap: true, st: await h.trangThai(me, fm) };
      if ((ff.tnChan || []).indexOf(me) >= 0) throw loi('Bạn này hiện chưa nhận quà từ em.');
      if (gm.t >= TANG_NGAY) throw loi('Hôm nay em đã tặng ' + TANG_NGAY + ' món bánh rồi — mai tặng tiếp nhé!');
      if (gm.ai.indexOf(den) >= 0) throw loi('Hôm nay em đã tặng bánh cho bạn này rồi — mai nhé!');
      if (!(bm.kho[k] > 0)) throw loi(bm.qua[k] > 0 ? 'Bánh bạn tặng em không tặng lại được — em tự nướng một mẻ nhé!' : 'Em chưa có món bánh này — vào bếp nướng trước nhé!');
      bot(bm.kho, k);
      gm.t++; gm.ai.push(den); gm.rid = gm.rid.concat(rid).slice(-10);
      fm.xu = (fm.xu || 0) + TANG_XU;
      fm.xp = (fm.xp || 0) + TANG_XP;
      const bf = cuaEm(ff, nam), gf = ngayCua(bf, ngay);
      bf.qua[k] = (bf.qua[k] || 0) + 1;
      let xuBan = 0;
      if ((gf.nx || 0) < NHAN_XU_NGAY) { xuBan = TANG_XU; gf.nx = (gf.nx || 0) + 1; ff.xu = (ff.xu || 0) + TANG_XU; }
      h.ghiNk(ff, { ai: me, l: 'nbtang', k, xu: xuBan });
      h.ghiNk(fm, { ai: den, l: 'nbtangdi', k, xu: TANG_XU });
      await h.ghi(den, ff);
      await h.ghi(me, fm);
      return { ok: true, xu: TANG_XU, xp: TANG_XP, st: await h.trangThai(me, fm) };
    }));
  }));

  // Dat 1 mon banh len nong trai: banh -> Tui do (TT 'nb-*'), em dat bang Tui do nhu moi do trang tri
  app.post('/api/farm/noel/banh/dat', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, k = String((req.body && req.body.k) || '');
    await h.traLoi(res, h.lanLuot(me, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!BANH[k]) throw loi('Không có món bánh này.');
      const f = await h.doc(me), b = cuaEm(f, nam);
      if ((b.dat || 0) >= DAT_TOI_DA) throw loi('Mùa này em đã bày ' + DAT_TOI_DA + ' món bánh lên nông trại rồi — các món còn lại để tặng bạn hoặc góp tiệc lớp nhé!');
      if (!layRa(b, k)) throw loi('Em không còn món bánh này.');
      b.dat = (b.dat || 0) + 1;
      f.tui = f.tui || {};
      f.tui[k] = (f.tui[k] || 0) + 1;
      await h.ghi(me, f);
      return { ok: true, k, st: await h.trangThai(me, f) };
    }));
  }));

  // Gop 1 mon vao ban tiec lop (den het 24/12)
  app.post('/api/farm/noel/banh/gop', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, k = String((req.body && req.body.k) || '');
    await h.traLoi(res, (async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!BANH[k]) throw loi('Không có món bánh này.');
      if (!conGop(ngay, nam)) throw loi(Noel.trongMua(ngay) ? 'Bàn tiệc chỉ nhận bánh đến hết ngày 24/12 — tiệc đang diễn ra rồi!' : 'Mùa Noel đã qua — hẹn em mùa sau nhé!');
      const pv = await c.phamVi(me), kc = khoaTiec(pv.k, nam);
      return h.lanLuot(me, () => c.khoaC(kc, async () => {
        const f = await h.doc(me), b = cuaEm(f, nam);
        if (!layRa(b, k)) throw loi('Em không còn món bánh này.');
        const t = (await c.docC(kc)) || { ds: {}, n: 0, xong: '' };
        t.ds = t.ds || {};
        t.ds[me] = (t.ds[me] || 0) + 1;
        t.n = (t.n || 0) + 1;
        t.cuoi = Date.now();
        let vuaXong = false;
        if (!t.xong && t.n >= muc(pv.ids.length)) { t.xong = ngay; t.muc = muc(pv.ids.length); vuaXong = true; }
        b.gop = (b.gop || 0) + 1;
        f.xp = (f.xp || 0) + GOP_XP;
        await c.ghiC(kc, t);
        await h.ghi(me, f);
        const ten = await d.loadUserNames();
        return { ok: true, k, xp: GOP_XP, vuaXong, tiec: await tomTiec(pv, me, nam, ngay, ten), st: await h.trangThai(me, f) };
      }));
    })());
  }));

  // Nhan qua tiec (tu 24/12 den het mua): lop dat muc tieu + em da gop >= 1 mon -> Ban tiec Noel + xu, 1 lan / mua
  app.post('/api/farm/noel/banh/tiec/nhan', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, (async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!Noel.trongMua(ngay)) throw loi('Mùa Noel đã qua — hẹn em mùa sau nhé!');
      if (!sauHan(ngay, nam)) throw loi('Tiệc Noel bắt đầu ngày 24/12 — góp bánh cùng lớp rồi chờ nhé!');
      const pv = await c.phamVi(me);
      const t = (await c.docC(khoaTiec(pv.k, nam))) || { ds: {} };
      if (!t.xong) throw loi('Lớp em chưa góp đủ bánh cho bàn tiệc năm nay — mùa sau cố lên nhé!');
      if (!((t.ds || {})[me] > 0)) throw loi('Quà tiệc dành cho bạn đã góp ít nhất 1 món bánh.');
      return h.lanLuot(me, async () => {
        const f = await h.doc(me), b = cuaEm(f, nam);
        if (b.tiec === nam) throw loi('Em đã nhận quà tiệc rồi.');
        b.tiec = nam;
        f.tui = f.tui || {};
        f.tui[K_BAN] = (f.tui[K_BAN] || 0) + 1;
        f.xu = (f.xu || 0) + TIEC_XU;
        f.xp = (f.xp || 0) + TIEC_XP;
        h.ghiNk(f, { l: 'nbtiec', xu: TIEC_XU });
        await h.ghi(me, f);
        return { ok: true, k: K_BAN, xu: TIEC_XU, xp: TIEC_XP, st: await h.trangThai(me, f) };
      });
    })());
  }));
}

module.exports = { gan, TT, BANH, NL_LUA, K_BAN, muc, giaNl,
  _thu: { nuong, layRa, cuaEm, NUONG_NGAY, TANG_NGAY, TANG_XU, NHAN_XU_NGAY, DAT_TOI_DA, TIEC_XU, GOP_XP, NUONG_XP, MON_MOI_XP } };
