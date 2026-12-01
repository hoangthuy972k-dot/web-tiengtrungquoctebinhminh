// Ong gia Noel bi mat 神秘圣诞老人 (Secret Santa) cho nong trai — 2026-12-01.
//  - Dang ky 1–14/12 (gio VN, homNay() cua mua Noel) theo LOP (pham vi 'lop:<id>'; ban chua co lop -> chua choi duoc).
//  - 15/12 00:00 VN (luoi: yeu cau dau tien sau moc do) may chu boc tham: xao tron cac ban da dang ky roi xep thanh 1 VONG
//    (A -> B -> C -> ... -> A) => khong ai tu la ong gia Noel cua minh, nhom le / nho van dung. Can >= TOI_THIEU ban, it hon thi
//    boc = { it } va bao "chưa đủ bạn".
//  - 15–24/12: moi ngay ong gia Noel gui 1 GOI Y theo MAU (khong go chu tu do): cau co san / o trong lay tu danh sach co dinh
//    hoac tu du lieu that cua chinh em (gioi tinh nhan vat f.av.gt, so chu trong ten, con vat tren nong trai, tu em da hoc).
//    Truoc khi gui phai tra loi dung 1 cau hoi tu bai em da hoc (h.tuHocCua + h.taoCau, khong pinyin); sai -> doi CHO_SAI_MS roi cau khac.
//    Moi ngay tang them 1 mon qua nho (xu <= QUA_XU, hat / hang trong kho <= QUA_SL, khong hang quy): tru NGAY, giu trong
//    so chung, mo vao 25/12.
//  - Nguoi nhan: xem goi y theo ngay (chu Han + nghia tieng Viet), moi ngay doan 1 lan (chon trong danh sach ban tham gia);
//    doan dung truoc 25/12 -> ca hai +DOAN_XU xu (1 lan).
//  - Tu 25/12: bat mi (2 the: ong gia Noel cua em / em la ong gia Noel cua ai), mo qua; ai gui >= GOI_DU goi y nhan
//    THUONG_XU xu + do trang tri doc quyen "Hộp quà bí mật" (K_HOP, khong ban o dau).
//  - AN DANH: truoc 25/12 khong response nao cua hoc sinh chua id / ten ong gia Noel cua em (tru khi em da doan dung).
//    Danh sach ban tham gia (de doan) nam o endpoint rieng /bimat/ban va khong phu thuoc cap ghep.
// Du lieu chung: farm_chung 'bimat:<pham vi>:<nam>' = { dk: {uid: t}, boc: null | {t, it, n} | {t, cap: {santa: nguoiNhan}},
//   s: { santa: { goi: [{d, m, zh, py, vn}], qua: [{d, rid, loai, k, n}] } }, doan: { nguoiNhan: [{d, ai, dung}] }, nhan: {uid: t} }
// Du lieu rieng: f.nbm = { nam, dk, d, h (ngay gui goi y), g (ngay tang qua), o (ngay doan), q: {d, q}, sai, moi (goi y chua xem), nhan }
const Noel = require('./nong-trai-noel');
const Thiep = require('./nong-trai-noel-thiep');

const K_HOP = 'noel-hopbimat';
// Do trang tri doc quyen (khong ban, khong roi o vong quay / hop qua): thuong cho ong gia Noel cham chi
const TT = { [K_HOP]: { zh: '神秘礼盒', py: 'shénmì lǐhé', vn: 'Hộp quà bí mật', lv: 1, doc: 1, noel: 1, dep: 22 } };
const TOI_THIEU = 3;    // can it nhat 3 ban dang ky trong lop
const TOI_DA = 80;      // toi da 80 ban / lop
const QUA_XU = 30;      // qua xu toi da 30 xu / ngay
const QUA_SL = 5;       // hat / hang toi da 5 / ngay
const GIA_QUY = 95;     // hang ban >= 95 xu coi la quy, khong tang (giong tat Noel)
const GOI_DU = 5;       // gui >= 5 goi y -> thuong tham gia
const THUONG_XU = 50;
const THUONG_XP = 10;
const DOAN_XU = 15;     // doan dung truoc 25/12: ca hai +15 xu (1 lan)
const GOI_XP = 2;
const CHO_SAI_MS = 6000;
const TEN = { zh: '神秘圣诞老人', py: 'shénmì Shèngdàn lǎorén', vn: 'Ông già Noel bí mật' };

// Danh sach co dinh cho o trong
const L = (a) => a.map((x) => ({ zh: x[0], py: x[1], vn: x[2] }));
const THICH = L([
  ['猫', 'māo', 'mèo'], ['狗', 'gǒu', 'chó'], ['苹果', 'píngguǒ', 'táo'], ['米饭', 'mǐfàn', 'cơm'], ['面条', 'miàntiáo', 'mì'],
  ['喝茶', 'hē chá', 'uống trà'], ['看书', 'kàn shū', 'đọc sách'], ['唱歌', 'chàng gē', 'hát'], ['跳舞', 'tiào wǔ', 'nhảy múa'],
  ['踢足球', 'tī zúqiú', 'đá bóng'], ['打篮球', 'dǎ lánqiú', 'chơi bóng rổ'], ['画画儿', 'huà huàr', 'vẽ tranh'],
  ['听音乐', 'tīng yīnyuè', 'nghe nhạc'], ['下雪', 'xià xuě', 'tuyết rơi'], ['冬天', 'dōngtiān', 'mùa đông'], ['学中文', 'xué Zhōngwén', 'học tiếng Trung'],
]);
const MAU_SAC = L([
  ['红色', 'hóngsè', 'đỏ'], ['蓝色', 'lánsè', 'xanh dương'], ['绿色', 'lǜsè', 'xanh lá'], ['黄色', 'huángsè', 'vàng'],
  ['白色', 'báisè', 'trắng'], ['黑色', 'hēisè', 'đen'], ['粉色', 'fěnsè', 'hồng'], ['紫色', 'zǐsè', 'tím'],
]);
const NOI = L([
  ['河内', 'Hénèi', 'Hà Nội'], ['胡志明市', 'Húzhìmíng Shì', 'TP. Hồ Chí Minh'], ['海防', 'Hǎifáng', 'Hải Phòng'], ['岘港', 'Xiàngǎng', 'Đà Nẵng'],
  ['芹苴', 'Qínjū', 'Cần Thơ'], ['一个小村子', 'yí ge xiǎo cūnzi', 'một ngôi làng nhỏ'], ['城市里', 'chéngshì li', 'thành phố'], ['学校附近', 'xuéxiào fùjìn', 'gần trường'],
]);
const GT = { nam: { zh: '男生', py: 'nánshēng', vn: 'bạn nam' }, nu: { zh: '女生', py: 'nǚshēng', vn: 'bạn nữ' } };
const SO = [null, ['一', 'yī'], ['两', 'liǎng'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ'], ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['九', 'jiǔ'], ['十', 'shí']];
// Mau goi y. o: 'ds' = chon trong danh sach co dinh, 'gt' / 'ten' = may chu dien tu du lieu that, 'hoc' / 'con' = chon trong du lieu that cua em
const MAU = [
  { k: 'la', zh: '我是你的圣诞老人。', py: 'Wǒ shì nǐ de Shèngdàn lǎorén.', vn: 'Mình là ông già Noel bí mật của bạn.' },
  { k: 'chuc', zh: '祝你圣诞快乐！', py: 'Zhù nǐ Shèngdàn kuàilè!', vn: 'Chúc bạn Giáng sinh vui vẻ!' },
  { k: 'gt', zh: '我是{x}。', py: 'Wǒ shì {x}.', vn: 'Mình là {x}.', o: 'gt' },
  { k: 'ten', zh: '我的名字有{x}个字。', py: 'Wǒ de míngzi yǒu {x} ge zì.', vn: 'Tên mình có {x} chữ.', o: 'ten' },
  { k: 'thich', zh: '我喜欢{x}。', py: 'Wǒ xǐhuan {x}.', vn: 'Mình thích {x}.', o: 'ds', ds: THICH },
  { k: 'mau', zh: '我最喜欢{x}。', py: 'Wǒ zuì xǐhuan {x}.', vn: 'Mình thích nhất màu {x}.', o: 'ds', ds: MAU_SAC },
  { k: 'o', zh: '我住在{x}。', py: 'Wǒ zhù zài {x}.', vn: 'Mình sống ở {x}.', o: 'ds', ds: NOI },
  { k: 'hoc', zh: '我学过“{x}”这个词。', py: 'Wǒ xuéguo “{x}” zhège cí.', vn: 'Mình đã học từ “{x}”.', o: 'hoc' },
  { k: 'con', zh: '我的农场里有{x}。', py: 'Wǒ de nóngchǎng li yǒu {x}.', vn: 'Trong nông trại của mình có {x}.', o: 'con' },
  { k: 'ngay', zh: '我每天都学习中文。', py: 'Wǒ měitiān dōu xuéxí Zhōngwén.', vn: 'Ngày nào mình cũng học tiếng Trung.' },
];
const MAU_K = {};
MAU.forEach((m) => { MAU_K[m.k] = m; });
const dien = (m, x) => ({ zh: m.zh.replace('{x}', x ? x.zh : ''), py: m.py.replace('{x}', x ? x.py : ''), vn: m.vn.replace('{x}', x ? x.vn : '') });

const ngayCua = (nam, md) => nam + '-' + md;
const NGAY = { dk: '12-01', dkHet: '12-14', boc: '12-15', het: '12-24', mo: '12-25' };
function pha(ngay, nam) {
  if (ngay < ngayCua(nam, NGAY.dk)) return 'truoc';
  if (ngay <= ngayCua(nam, NGAY.dkHet)) return 'dk';
  if (ngay <= ngayCua(nam, NGAY.het)) return 'choi';
  return 'mo';
}
function tron(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// Vong ghep: moi ban tang cho ban dung sau trong vong da xao -> khong ai tu tang minh (n >= 2)
function ghepVong(ids) {
  const v = tron(ids), cap = {};
  v.forEach((u, i) => { cap[u] = v[(i + 1) % v.length]; });
  return cap;
}
function bam(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

function gan(app, d, h, c) {
  const loi = h.loi, SP = h.SP, CAY = h.CAY, CON = h.CON || {};
  const homNay = () => Thiep.homNay(d);
  const namNay = () => Noel.namMua(homNay());
  const khoa = (pk, nam) => 'bimat:' + pk + ':' + nam;
  const spDuoc = (k) => { const s = SP[k]; return !!s && !s.hiem && !s.nl && !(s.ban >= GIA_QUY); };
  const hatDuoc = (k) => !!CAY[k] && !CAY[k].hiem;
  const ridHop = (s) => /^[a-z0-9]{6,32}$/i.test(s);
  if (h.CATALOG) {
    h.CATALOG.NBM = { TEN, MAU: MAU.map((m) => Object.assign({ k: m.k, zh: m.zh, py: m.py, vn: m.vn, o: m.o || '' }, m.ds ? { ds: m.ds } : {})),
      NGAY, TOI_THIEU, QUA_XU, QUA_SL, GOI_DU, THUONG_XU, DOAN_XU, K_HOP };
  }
  function tenMon(loai, k, n) {
    if (loai === 'xu') return { zh: '金币', vn: n + ' xu' };
    if (loai === 'hat') { const x = CAY[k] || {}; return { zh: (x.zh || '') + '种子', vn: n + ' hạt ' + String(x.vn || k).toLowerCase() }; }
    const x = SP[k] || {};
    return { zh: x.zh || '', vn: n + ' ' + String(x.vn || k).toLowerCase() };
  }
  // f.nbm cua nam mua nay (sang nam moi thi lam lai)
  function nbm(f, nam) {
    if (!f.nbm || typeof f.nbm !== 'object' || f.nbm.nam !== nam) f.nbm = { nam };
    return f.nbm;
  }
  // nguoi nhan -> ong gia Noel cua em (chi dung noi bo, KHONG gui client truoc 25/12)
  function santaCua(x, uid) {
    const cap = x && x.boc && x.boc.cap;
    if (!cap) return '';
    return Object.keys(cap).find((s) => cap[s] === uid) || '';
  }
  const sCua = (x, uid) => { x.s = x.s || {}; return x.s[uid] || (x.s[uid] = { goi: [], qua: [] }); };

  // Boc tham luoi: yeu cau dau tien tu 15/12 (khong giu khoa nguoi choi nao khi goi tu ngoai)
  async function bocNeu(pv, nam, ngay) {
    const k = khoa(pv.k, nam);
    let x = await c.docC(k);
    if (!x || x.boc || ngay < ngayCua(nam, NGAY.boc)) return x;
    return c.khoaC(k, async () => {
      x = await c.docC(k);
      if (!x || x.boc) return x;
      const ten = await d.loadUserNames();
      const ids = Object.keys(x.dk || {}).filter((u) => pv.ids.indexOf(u) >= 0 && ten[u]);
      x.boc = ids.length < TOI_THIEU ? { t: Date.now(), it: 1, n: ids.length } : { t: Date.now(), cap: ghepVong(ids) };
      x.s = x.s || {}; x.doan = x.doan || {}; x.nhan = x.nhan || {};
      await c.ghiC(k, x);
      return x;
    });
  }
  // Moc chung cua moi yeu cau: pham vi lop, ngay, nam, giai doan
  async function boi(me) {
    const pv = await c.phamVi(me), ngay = homNay(), nam = Noel.namMua(ngay);
    // chi lop that: thi tran ao Tu Do ('tudo' = cac em chua vao lop, khong quen nhau) khong choi
    return { pv, ngay, nam, pha: pha(ngay, nam), lop: pv.loai === 'lop' && pv.k !== 'lop:tudo' };
  }
  const canLop = (b) => { if (!b.lop) throw loi('Ông già Noel bí mật dành cho các bạn trong lớp — em vào lớp (mã lớp của cô) rồi chơi nhé!'); };
  const ngayVn = (s) => { const p = String(s).split('-'); return +p[2] + '/' + +p[1]; };

  // Trang thai cho nut / cham do (khong doc so chung)
  h.ttThem.push((userId, f) => {
    const ngay = homNay(), nam = Noel.namMua(ngay), p = pha(ngay, nam);
    const b = f.nbm && f.nbm.nam === nam ? f.nbm : {};
    const on = Noel.trongMua(ngay) && p !== 'truoc';
    const cham = on && ((p === 'dk' && !b.dk) || (p === 'choi' && b.dk && ((b.moi || 0) > 0 || b.h !== ngay)) || (p === 'mo' && b.dk && !b.nhan));
    return { noelBm: { on, pha: p, dk: !!b.dk, moi: b.moi || 0, cham: !!cham } };
  });

  // Goi y em co the gui hom nay (o trong rieng cua em)
  async function tuyChon(user, f, den) {
    const ten = await d.loadUserNames();
    const out = {};
    const av = f.av;
    out.gt = av ? (av.gt === 'nam' ? GT.nam : GT.nu) : null;
    const so = String(ten[user.id] || '').trim().split(/\s+/).filter(Boolean).length;
    out.ten = so >= 1 && so <= 10 ? { zh: SO[so][0], py: SO[so][1], vn: String(so) } : null;
    const coCon = {};
    (f.o || []).forEach((o) => { if (CON[o.k]) coCon[o.k] = 1; });
    out.con = Object.keys(coCon).map((k) => ({ k, zh: CON[k].zh, py: CON[k].py, vn: String(CON[k].vn).toLowerCase() }));
    // tu em da hoc: uu tien tu ban nhan cung da hoc (doc duoc goi y)
    let tu = [];
    try {
      const [bo, bd] = await Promise.all([h.tuHocCua(user), (async () => {
        const u = d.findUserById ? await d.findUserById(den) : null;
        return u ? h.tuHocCua(u) : { tu: [] };
      })()]);
      const banBiet = new Set((bd.tu || []).map((v) => v.zh));
      const ngay = homNay();
      tu = (bo.tu || []).filter((v) => v.vn).map((v) => ({ zh: v.zh, py: v.py || '', vn: String(v.vn), cung: banBiet.has(v.zh) }))
        .sort((a, b) => (b.cung - a.cung) || (bam(a.zh + ngay + user.id) - bam(b.zh + ngay + user.id))).slice(0, 6);
    } catch (e) { tu = []; }
    out.hoc = tu;
    return out;
  }
  // Hang em co the tang (khong hang quy)
  function hangTang(f) {
    const hang = [];
    Object.keys(f.kho || {}).forEach((k) => { if (f.kho[k] > 0 && spDuoc(k)) hang.push({ loai: 'sp', k, n: f.kho[k], zh: SP[k].zh, vn: SP[k].vn }); });
    Object.keys(f.hat || {}).forEach((k) => { if (f.hat[k] > 0 && hatDuoc(k)) hang.push({ loai: 'hat', k, n: f.hat[k], zh: CAY[k].zh, vn: CAY[k].vn }); });
    return hang;
  }
  const goiCho = (s) => (s.goi || []).map((g) => ({ d: g.d, zh: g.zh, py: g.py, vn: g.vn }));

  /* ================= trang thai ================= */
  app.get('/api/farm/noel/bimat', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = await boi(me);
    const out = { mua: Noel.trongMua(b.ngay), lop: b.lop, tenLop: b.pv.ten, nam: b.nam, ngay: b.ngay, pha: b.pha };
    if (!b.lop) return res.json(out);
    const x = (await bocNeu(b.pv, b.nam, b.ngay)) || {};
    const [ten, f] = await Promise.all([d.loadUserNames(), h.doc(me)]);
    const dk = x.dk || {};
    out.dk = !!dk[me];
    out.soDk = Object.keys(dk).filter((u) => ten[u]).length;
    out.boc = !x.boc ? null : x.boc.it ? { it: 1, n: x.boc.n } : { ok: 1, n: Object.keys(x.boc.cap).length };
    const cap = x.boc && x.boc.cap;
    out.thamGia = !!(cap && cap[me]);
    if (!out.thamGia) return res.json(out);
    const den = cap[me], s = (x.s && x.s[me]) || { goi: [], qua: [] };
    const doan = (x.doan && x.doan[me]) || [];
    const santa = santaCua(x, me), ss = (x.s && x.s[santa]) || { goi: [], qua: [] };
    const fDen = (await h.docNhieu([den]))[den];
    const daDoanDung = doan.some((g) => g.dung);
    const biDoan = ((x.doan && x.doan[den]) || []).some((g) => g.dung);
    // Em la ong gia Noel cua 'den'
    out.santa = {
      den: { id: den, ten: ten[den] || 'Một bạn', av: (fDen && fDen.av) || null },
      goi: goiCho(s), qua: (s.qua || []).map((q) => Object.assign({ d: q.d, loai: q.loai, k: q.k, n: q.n }, tenMon(q.loai, q.k, q.n))),
      homNay: { goi: s.goi.some((g) => g.d === b.ngay), qua: s.qua.some((q) => q.d === b.ngay) }, biDoan,
    };
    // Ong gia Noel cua em: chi goi y + so qua, KHONG id / ten (tru khi em da doan dung hoac da toi 25/12)
    out.nhan = {
      goi: goiCho(ss), soQua: (ss.qua || []).length,
      doan: doan.map((g) => ({ d: g.d, ten: ten[g.ai] || 'Một bạn', dung: !!g.dung })),
      doanHomNay: doan.some((g) => g.d === b.ngay), daDoanDung,
    };
    if (daDoanDung) out.nhan.santa = { ten: ten[santa] || 'Một bạn', av: (((await h.docNhieu([santa]))[santa]) || {}).av || null };
    if (b.pha === 'choi') {
      if (!out.santa.homNay.goi) out.santa.tuy = await tuyChon(req.user, f, den);
      if (!out.santa.homNay.qua) out.santa.hang = { xu: f.xu || 0, ds: hangTang(f) };
    }
    if (b.pha === 'mo') {
      const fs = (await h.docNhieu([santa]))[santa];
      out.mo = {
        santaCuaEm: { id: santa, ten: ten[santa] || 'Một bạn', av: (fs && fs.av) || null },
        emTang: out.santa.den,
        qua: (ss.qua || []).map((q) => Object.assign({ d: q.d, loai: q.loai, k: q.k, n: q.n }, tenMon(q.loai, q.k, q.n))),
        daNhan: !!(x.nhan && x.nhan[me]), du: s.goi.length >= GOI_DU, soGoi: s.goi.length,
      };
    }
    // da xem goi y moi -> xoa cham do (chi khi co)
    const bn = f.nbm && f.nbm.nam === b.nam ? f.nbm : null;
    if (bn && bn.moi) {
      await h.lanLuot(me, async () => { const f2 = await h.doc(me); const n2 = nbm(f2, b.nam); if (n2.moi) { n2.moi = 0; await h.ghi(me, f2); } });
    }
    res.json(out);
  }));

  // Danh sach ban tham gia (de chon khi doan) — CHUNG cho moi nguoi, khong phu thuoc cap ghep; xep theo ten
  app.get('/api/farm/noel/bimat/ban', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = await boi(me);
    if (!b.lop) return res.json({ ds: [] });
    const x = (await c.docC(khoa(b.pv.k, b.nam))) || {};
    const ten = await d.loadUserNames();
    const ids = (x.boc && x.boc.cap ? Object.keys(x.boc.cap) : Object.keys(x.dk || {})).filter((u) => u !== me && ten[u]);
    const farms = await h.docNhieu(ids);
    res.json({ ds: ids.map((u) => ({ id: u, ten: ten[u], av: (farms[u] && farms[u].av) || null })).sort((a, b2) => a.ten.localeCompare(b2.ten, 'vi')) });
  }));

  /* ================= dang ky (1–14/12) ================= */
  app.post('/api/farm/noel/bimat/dk', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, huy = !!(req.body && req.body.huy);
    await h.traLoi(res, (async () => {
      const b = await boi(me);
      canLop(b);
      if (!Noel.trongMua(b.ngay)) throw loi('Mùa Noel đã qua — hẹn em mùa sau nhé!');
      if (b.pha === 'truoc') throw loi('Đăng ký mở từ ngày 1/12 nhé!');
      if (b.pha !== 'dk') throw loi('Đã hết hạn đăng ký (14/12) — hẹn em mùa Noel sau nhé!');
      const k = khoa(b.pv.k, b.nam);
      return h.lanLuot(me, () => c.khoaC(k, async () => {
        const f = await h.doc(me);
        const x = (await c.docC(k)) || { dk: {}, boc: null };
        x.dk = x.dk || {};
        if (huy) delete x.dk[me];
        else {
          if (!x.dk[me] && Object.keys(x.dk).length >= TOI_DA) throw loi('Lớp đã đủ ' + TOI_DA + ' bạn đăng ký rồi.');
          x.dk[me] = x.dk[me] || Date.now();
        }
        await c.ghiC(k, x);
        nbm(f, b.nam).dk = huy ? 0 : 1;
        await h.ghi(me, f);
        return { ok: true, dk: !huy, soDk: Object.keys(x.dk).length, st: await h.trangThai(me, f) };
      }));
    })());
  }));

  /* ================= cau hoi truoc khi gui goi y ================= */
  async function canSanta(me) {
    const b = await boi(me);
    canLop(b);
    if (b.pha !== 'choi') throw loi(b.pha === 'mo' ? 'Đã tới ngày bật mí rồi — mở bảng xem ai là ông già Noel của em nhé!' : 'Gửi gợi ý từ ngày 15/12 đến 24/12 nhé!');
    const x = await bocNeu(b.pv, b.nam, b.ngay);
    const den = x && x.boc && x.boc.cap ? x.boc.cap[me] : '';
    if (!den) throw loi(x && x.boc && x.boc.it ? 'Lớp em chưa đủ ' + TOI_THIEU + ' bạn đăng ký nên năm nay chưa bốc thăm được.' : 'Em chưa tham gia Ông già Noel bí mật năm nay.');
    return { b, x, den, k: khoa(b.pv.k, b.nam) };
  }
  app.post('/api/farm/noel/bimat/cau', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, (async () => {
      const m = await canSanta(me);
      if (((m.x.s && m.x.s[me] && m.x.s[me].goi) || []).some((g) => g.d === m.b.ngay)) throw loi('Hôm nay em đã gửi gợi ý rồi — mai gửi tiếp nhé!');
      const bo = await h.tuHocCua(req.user);
      return h.lanLuot(me, async () => {
        const f = await h.doc(me), n = nbm(f, m.b.nam);
        if (n.q && n.q.d === m.b.ngay) return { cau: { k: n.q.q.k, hoi: n.q.q.hoi, lua: n.q.q.lua } };
        const cho = (n.sai || 0) + CHO_SAI_MS - Date.now();
        if (cho > 0) throw loi('Đợi ' + Math.ceil(cho / 1000) + ' giây rồi thử câu khác nhé!');
        if (!bo.coBai || bo.tu.length < 4) throw loi('Em hãy học ít nhất một bài (hoặc bài thầy cô giao) để gửi gợi ý nhé!');
        const theoZh = (z) => bo.tu.find((v) => v.zh === z);
        const ung = (bo.den || []).map(theoZh).filter(Boolean).concat((bo.sai || []).map(theoZh).filter(Boolean));
        let cau = null;
        for (let lan = 0; lan < 10 && !cau; lan++) {
          const v = lan < 3 && ung.length ? ung[Math.floor(Math.random() * ung.length)] : bo.tu[Math.floor(Math.random() * bo.tu.length)];
          const kieu = ['nghia', 'chu', 'thieu'][Math.floor(Math.random() * 3)];
          const q = h.taoCau(bo, v, kieu, 4, false, false); // khong pinyin
          if (h.cauDung(q) && q.k !== 'viet' && q.k !== 'nghe' && q.k !== 'py') cau = q;
        }
        if (!cau) throw loi('Chưa đủ từ trong bài em học để ra câu hỏi — học thêm một bài nhé!');
        n.q = { d: m.b.ngay, q: cau };
        await h.ghi(me, f);
        return { cau: { k: cau.k, hoi: cau.hoi, lua: cau.lua } };
      });
    })());
  }));

  // Kiem tra + dung cau goi y tu mau (may chu dien o trong; client chi gui khoa mau + lua chon)
  function dungGoi(m, xRaw, tuy) {
    const mau = MAU_K[m];
    if (!mau) throw loi('Em chọn một mẫu gợi ý nhé.');
    let x = null;
    if (mau.o === 'ds') {
      const i = Math.floor(Number(xRaw));
      if (!Number.isInteger(i) || !mau.ds[i]) throw loi('Em chọn một từ trong danh sách nhé.');
      x = mau.ds[i];
    } else if (mau.o === 'gt') {
      if (!tuy.gt) throw loi('Em chưa tạo nhân vật — tạo nhân vật trước rồi dùng gợi ý này nhé.');
      x = tuy.gt;
    } else if (mau.o === 'ten') {
      if (!tuy.ten) throw loi('Gợi ý này chưa dùng được.');
      x = tuy.ten;
    } else if (mau.o === 'hoc') {
      x = tuy.hocTat.find((v) => v.zh === String(xRaw || ''));
      if (!x) throw loi('Em chọn một từ em đã học nhé.');
      x = { zh: x.zh, py: x.py || '', vn: String(x.vn) };
    } else if (mau.o === 'con') {
      x = tuy.con.find((v) => v.k === String(xRaw || ''));
      if (!x) throw loi('Em chọn một con vật đang có trong nông trại của em nhé.');
    }
    return Object.assign({ m }, dien(mau, x));
  }

  // Tra loi cau hoi + gui goi y (1 lan / ngay)
  app.post('/api/farm/noel/bimat/goi', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, body = req.body || {};
    await h.traLoi(res, (async () => {
      const m = await canSanta(me);
      const f0 = await h.doc(me);
      const tuy = await tuyChon(req.user, f0, m.den);
      if (MAU_K[body.m] && MAU_K[body.m].o === 'hoc') {
        const bo = await h.tuHocCua(req.user);
        tuy.hocTat = (bo.tu || []).filter((v) => v.vn);
      } else tuy.hocTat = [];
      const goi = dungGoi(String(body.m || ''), body.x, tuy);
      return h.haiLuot(me, m.den, () => c.khoaC(m.k, async () => {
        const f = await h.doc(me), n = nbm(f, m.b.nam);
        const x = await c.docC(m.k), s = sCua(x, me);
        if (s.goi.some((g) => g.d === m.b.ngay)) throw loi('Hôm nay em đã gửi gợi ý rồi — mai gửi tiếp nhé!');
        if (s.goi.some((g) => g.zh === goi.zh)) throw loi('Em đã gửi gợi ý này rồi — chọn gợi ý khác để bạn đoán nhé!');
        if (!n.q || n.q.d !== m.b.ngay) throw loi('Câu hỏi đã hết — em lấy câu mới nhé.');
        const cau = n.q.q, dung = h.chamCau(cau, { chon: body.chon });
        h.onCau(f, cau, { chon: body.chon }, dung);
        delete n.q;
        const kq = Object.assign({ ok: true, dung }, h.ketQuaCau(cau));
        if (!dung) {
          n.sai = Date.now();
          await h.ghi(me, f);
          kq.cho = CHO_SAI_MS;
          kq.st = await h.trangThai(me, f);
          return kq;
        }
        s.goi.push({ d: m.b.ngay, m: goi.m, zh: goi.zh, py: goi.py, vn: goi.vn });
        await c.ghiC(m.k, x);
        n.h = m.b.ngay;
        f.xp = (f.xp || 0) + GOI_XP;
        await h.ghi(me, f);
        // cham do cho ban nhan (chi dem so, khong ghi ai gui)
        const fd = await h.doc(m.den), nd = nbm(fd, m.b.nam);
        nd.moi = (nd.moi || 0) + 1;
        await h.ghi(m.den, fd);
        kq.goi = { d: m.b.ngay, zh: goi.zh, py: goi.py, vn: goi.vn };
        kq.soGoi = s.goi.length;
        kq.xp = GOI_XP;
        kq.st = await h.trangThai(me, f);
        return kq;
      }));
    })());
  }));

  /* ================= qua nho moi ngay (mo vao 25/12) ================= */
  app.post('/api/farm/noel/bimat/qua', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, body = req.body || {};
    const loai = String(body.loai || ''), k = String(body.k || ''), n = Math.floor(Number(body.n)), rid = String(body.rid || '');
    await h.traLoi(res, (async () => {
      if (!ridHop(rid)) throw loi('Thiếu mã yêu cầu, em thử lại nhé.');
      if (['xu', 'sp', 'hat'].indexOf(loai) < 0) throw loi('Em chọn quà nhé.');
      const max = loai === 'xu' ? QUA_XU : QUA_SL;
      if (!Number.isInteger(n) || n < 1 || n > max) throw loi('Quà nhỏ thôi em: tối đa ' + max + (loai === 'xu' ? ' xu' : ' món') + ' mỗi ngày.');
      if (loai === 'sp' && !spDuoc(k)) throw loi(SP[k] ? 'Món này quý quá — em chọn món khác nhé.' : 'Không có món này.');
      if (loai === 'hat' && !hatDuoc(k)) throw loi(CAY[k] ? 'Hạt giống quý không tặng được, em chọn hạt khác nhé.' : 'Không có hạt giống này.');
      const m = await canSanta(me);
      return h.lanLuot(me, () => c.khoaC(m.k, async () => {
        const f = await h.doc(me), nb = nbm(f, m.b.nam);
        const x = await c.docC(m.k), s = sCua(x, me);
        if (s.qua.some((q) => q.rid === rid)) return { ok: true, lap: true, st: await h.trangThai(me, f) };
        if (s.qua.some((q) => q.d === m.b.ngay)) throw loi('Hôm nay em đã tặng quà rồi — mai tặng tiếp nhé!');
        if (loai === 'xu') {
          if (!((f.xu || 0) >= n)) throw loi('Em chỉ có ' + (f.xu || 0) + ' xu thôi.');
          f.xu -= n;
        } else {
          const kho = loai === 'sp' ? 'kho' : 'hat';
          const co = (f[kho] && f[kho][k]) || 0;
          if (co < n) throw loi(co ? 'Em chỉ còn ' + co + ' thôi.' : 'Em không còn món này.');
          f[kho][k] = co - n; if (!f[kho][k]) delete f[kho][k];
        }
        s.qua.push({ d: m.b.ngay, rid, loai, k: loai === 'xu' ? '' : k, n });
        nb.g = m.b.ngay;
        await c.ghiC(m.k, x);
        await h.ghi(me, f);
        return { ok: true, qua: Object.assign({ d: m.b.ngay, loai, k, n }, tenMon(loai, k, n)), st: await h.trangThai(me, f) };
      }));
    })());
  }));

  /* ================= doan ong gia Noel (1 lan / ngay) ================= */
  app.post('/api/farm/noel/bimat/doan', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, ai = String((req.body && req.body.ai) || '');
    await h.traLoi(res, (async () => {
      const b = await boi(me);
      canLop(b);
      if (b.pha !== 'choi') throw loi(b.pha === 'mo' ? 'Đã tới ngày bật mí rồi!' : 'Đoán từ ngày 15/12 nhé!');
      const x0 = await bocNeu(b.pv, b.nam, b.ngay);
      const cap = x0 && x0.boc && x0.boc.cap;
      if (!cap || !cap[me]) throw loi('Em chưa tham gia Ông già Noel bí mật năm nay.');
      if (!ai || ai === me || !cap[ai]) throw loi('Em chọn một bạn trong danh sách tham gia nhé.');
      const santa = santaCua(x0, me), k = khoa(b.pv.k, b.nam);
      const ten = await d.loadUserNames();
      // khoa ca em + ong gia Noel (cong thuong khi dung) — khoa co dinh theo cap, khong phu thuoc lua chon
      return h.haiLuot(me, santa, () => c.khoaC(k, async () => {
        const f = await h.doc(me), nb = nbm(f, b.nam);
        const x = await c.docC(k);
        x.doan = x.doan || {};
        const ds = x.doan[me] || (x.doan[me] = []);
        if (ds.some((g) => g.dung)) throw loi('Em đã đoán đúng rồi!');
        if (ds.some((g) => g.d === b.ngay)) throw loi('Hôm nay em đã đoán rồi — mai đoán tiếp nhé!');
        const dung = ai === santa;
        ds.push({ d: b.ngay, ai, dung });
        nb.o = b.ngay;
        const kq = { ok: true, dung, ten: ten[ai] || 'Một bạn' };
        if (dung) {
          f.xu = (f.xu || 0) + DOAN_XU;
          const fs = await h.doc(santa);
          fs.xu = (fs.xu || 0) + DOAN_XU;
          await h.ghi(santa, fs);
          kq.xu = DOAN_XU;
          kq.av = fs.av || null;
        }
        await c.ghiC(k, x);
        await h.ghi(me, f);
        kq.st = await h.trangThai(me, f);
        return kq;
      }));
    })());
  }));

  /* ================= 25/12: bat mi + mo qua + thuong ================= */
  app.post('/api/farm/noel/bimat/mo', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, (async () => {
      const b = await boi(me);
      canLop(b);
      if (b.pha !== 'mo') throw loi('Chưa tới Giáng sinh! Quà mở từ ngày 25/12 nhé.');
      const x0 = await bocNeu(b.pv, b.nam, b.ngay);
      if (!x0 || !x0.boc || !x0.boc.cap || !x0.boc.cap[me]) throw loi('Em chưa tham gia Ông già Noel bí mật năm nay.');
      const k = khoa(b.pv.k, b.nam);
      return h.lanLuot(me, () => c.khoaC(k, async () => {
        const f = await h.doc(me), nb = nbm(f, b.nam);
        const x = await c.docC(k);
        x.nhan = x.nhan || {};
        if (x.nhan[me]) throw loi('Em đã mở quà rồi.');
        const santa = santaCua(x, me), ss = (x.s && x.s[santa]) || { qua: [] }, s = (x.s && x.s[me]) || { goi: [] };
        const qua = [];
        (ss.qua || []).forEach((q) => {
          if (q.loai === 'xu') f.xu = (f.xu || 0) + q.n;
          else { const kh = q.loai === 'sp' ? 'kho' : 'hat'; f[kh] = f[kh] || {}; f[kh][q.k] = (f[kh][q.k] || 0) + q.n; }
          qua.push(Object.assign({ d: q.d, loai: q.loai, k: q.k, n: q.n }, tenMon(q.loai, q.k, q.n)));
        });
        let thuong = null;
        if ((s.goi || []).length >= GOI_DU) {
          f.xu = (f.xu || 0) + THUONG_XU;
          f.xp = (f.xp || 0) + THUONG_XP;
          f.tui = f.tui || {};
          f.tui[K_HOP] = (f.tui[K_HOP] || 0) + 1;
          thuong = { xu: THUONG_XU, xp: THUONG_XP, tt: K_HOP };
        }
        x.nhan[me] = Date.now();
        nb.nhan = 1;
        await c.ghiC(k, x);
        await h.ghi(me, f);
        return { ok: true, qua, thuong, st: await h.trangThai(me, f) };
      }));
    })());
  }));

  /* ================= thay co: cap ghep theo lop (chi xem) ================= */
  app.get('/api/admin/farm-noel-bimat', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const st = await d.loadClassState(), ten = await d.loadUserNames(), nam = namNay();
    const lop = String(req.query.lop || (st.classes[0] && st.classes[0].id) || '');
    const x = (await c.docC(khoa('lop:' + lop, nam))) || {};
    const tn = (u) => ten[u] || '(đã xoá tài khoản)';
    const cap = x.boc && x.boc.cap ? Object.keys(x.boc.cap).map((s) => {
      const den = x.boc.cap[s], ss = (x.s && x.s[s]) || { goi: [], qua: [] };
      return { santa: tn(s), den: tn(den), goi: ss.goi.length, goiDs: ss.goi.map((g) => ngayVn(g.d) + ' ' + g.zh), qua: ss.qua.map((q) => tenMon(q.loai, q.k, q.n).vn),
        doanDung: ((x.doan && x.doan[den]) || []).some((g) => g.dung), daNhan: !!(x.nhan && x.nhan[den]) };
    }).sort((a, b) => a.santa.localeCompare(b.santa, 'vi')) : [];
    res.json({ lop, nam, ngay: homNay(), pha: pha(homNay(), nam), dk: Object.keys(x.dk || {}).map(tn).sort((a, b) => a.localeCompare(b, 'vi')),
      boc: !x.boc ? null : x.boc.it ? { it: 1, n: x.boc.n } : { ok: 1 }, cap });
  }));
}

module.exports = { gan, TT, K_HOP, MAU, ghepVong, pha };
