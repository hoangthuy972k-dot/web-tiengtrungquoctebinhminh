// Tim tuan loc lac 找驯鹿 zhǎo xùnlù — mua Noel (2026-12-01).
//  - 9 chu tuan loc cua ong gia Noel bi lac trong thi tran. Tu 1/12 den het 24/12 (gio VN, ngay Noel cua lich dem nguoc:
//    Lich.ngayNoel — NT_NOEL_NGAY / POST /api/farm/noel/_ngay khi thu), moi ngay mo them MOI_NGAY chu (don lai duoc: ngay
//    lo van tinh), toi da CUNG_LUC chu dang tron cung luc, tong TONG chu.
//  - MAY CHU chon nong trai cua 1 ban cung pham vi (lop / cong dong — chung.phamVi) + 1 vat that tren nong trai ban (nha,
//    cay, ao, ruong, hoa, ghe, vat nuoi...) + 1 phia (左边/右边/前边/后边/旁边/上边/下边/里). Moi em co tuan loc + manh moi rieng.
//  - Manh moi: cau tieng Trung ngan "驯鹿在 <ten ban> 的农场，在房子的后边。" — mac dinh KHONG pinyin. 💡 Goi y = nghia tieng Viet,
//    "Xem pinyin" = pinyin; moi lan xem (va moi lan tra loi sai) ha 1 bac qua (QUA).
//  - Em sang nong trai ban (luong tham ban co san) -> chi may em thay chu tuan loc ve tay nap canh vat do -> cham ->
//    1 cau hoi CHI tu bai em da hoc / duoc giao (h.tuHocCua + h.taoCau, khong pinyin trong de) -> dung: tuan loc ve voi
//    ong gia Noel (+ xu + bong tuyet cho nguoi tuyet). Sai: tuan loc chay sang cho khac tren CUNG nong trai (manh moi moi).
//  - Du 9 chu -> do trang tri doc quyen "Xe tuần lộc của ông già Noel" (TT K_XE: khong ban, khong roi o vong quay / hop qua).
//  - Vi tri tinh lai moi lan xem tu vat that (ban dời / cat vat -> may chu chon cho moi, manh moi moi, khong tru qua).
// Du lieu: f.nlac = { nam, mo (so chu da tha), ve (so chu da tim ve), xe: 1, sai (luc tra loi sai gan nhat),
//   ds: [{ id, ban, vat, ben, tru (so bac qua bi ha), vn: 1 (da xem nghia), py: 1 (da xem pinyin), t }],
//   q: { id, q (cau hoi + dap an) } | null, xong: [{ ban, d, xu, tuyet }] }
const Noel = require('./nong-trai-noel');
const Lich = require('./nong-trai-noel-lich');

const TONG = 9;        // tong so tuan loc trong mua
const MOI_NGAY = 3;    // moi ngay mo them 3 chu (1/12: 3, 2/12: 6, 3/12: 9 — lo ngay van don lai)
const CUNG_LUC = 3;    // toi da 3 manh moi dang tim cung luc
const CHO_SAI_MS = 5000;
// Qua moi chu theo bac (0 = khong xem goi y, khong sai). Moi lan xem nghia / pinyin / tra loi sai: +1 bac.
const QUA = [{ xu: 15, tuyet: 2 }, { xu: 10, tuyet: 2 }, { xu: 7, tuyet: 1 }, { xu: 5, tuyet: 1 }];
const XP_CHU = 3;
const THUONG_DU = { xu: 50, xp: 20 }; // + xe tuan loc khi du 9 chu
const K_XE = 'noel-xetuanloc';
const TT = {
  [K_XE]: { zh: '驯鹿雪橇', py: 'xùnlù xuěqiāo', vn: 'Xe tuần lộc của ông già Noel', lv: 1, doc: 1, noel: 1, dep: 40, w: 2 },
};
const TEN = { zh: '找驯鹿', py: 'zhǎo xùnlù', vn: 'Tìm tuần lộc lạc' };

// Phia (vi tri canh vat): dx/dy theo kich thuoc vat w (vat vuong w x w); de: 'X 的 Y' | khong de: 'X Y'
const BEN = {
  trai: { zh: '左边', py: 'zuǒbian', vn: 'bên trái', de: 1 },
  phai: { zh: '右边', py: 'yòubian', vn: 'bên phải', de: 1 },
  truoc: { zh: '前边', py: 'qiánbian', vn: 'phía trước', de: 1 },
  sau: { zh: '后边', py: 'hòubian', vn: 'phía sau', de: 1 },
  canh: { zh: '旁边', py: 'pángbiān', vn: 'bên cạnh', de: 1 },
  tren: { zh: '上边', py: 'shàngbian', vn: 'phía trên' },
  duoi: { zh: '下边', py: 'xiàbian', vn: 'phía dưới' },
  trong: { zh: '里', py: 'li', vn: 'trong' },
};
// o (tile) cua phia so voi goc vat (x, y), vat rong w; canh = phai roi trai
function oCuaBen(ben, x, y, w) {
  const g = Math.floor((w - 1) / 2);
  switch (ben) {
    case 'trai': return [[x - 1, y + w - 1]];
    case 'phai': return [[x + w, y + w - 1]];
    case 'truoc': return [[x + g, y + w]];
    case 'sau': return [[x + g, y - 1]];
    case 'canh': return [[x + w, y + w - 1], [x - 1, y + w - 1], [x + g, y + w]];
    case 'tren': return [[x + g, y]];
    case 'duoi': return [[x + g, y + w - 1]];
    case 'trong': return [[x + g, y + Math.floor((w - 1) / 2)]];
    default: return [];
  }
}
// Vat lam moc: danh tu de (hoc sinh so cap biet) + cac phia hop ly
const CAY_K = ['tung', 'cay-lon', 'cay-dao', 'cay-cam', 'meihua'];
const AO_K = ['ao-ca', 'ao-sen', 'jinlichi'];
const HOA_K = ['hoa-do', 'hoa-vang', 'hoa-tim', 'chau-hoa'];
function mocCua(o, CON) {
  const k = o.k;
  if (k === 'nha') return { nhom: 'nha', zh: '房子', py: 'fángzi', vn: 'ngôi nhà', ben: ['trai', 'phai', 'truoc', 'sau', 'tren'] };
  if (k === 'kho') return { nhom: 'kho', zh: '仓库', py: 'cāngkù', vn: 'nhà kho', ben: ['trai', 'phai', 'truoc', 'sau'] };
  if (k === 'o') return { nhom: 'o', zh: '田', py: 'tián', vn: 'ô ruộng', ben: ['trong', 'canh'] };
  if (k === Noel.CAY_K) return { nhom: 'thong', zh: '圣诞树', py: 'Shèngdànshù', vn: 'cây thông Noel', ben: ['trai', 'phai', 'duoi', 'sau'] };
  if (CAY_K.indexOf(k) >= 0) return { nhom: 'cay', zh: '树', py: 'shù', vn: 'cái cây', ben: ['trai', 'phai', 'duoi', 'sau'] };
  if (AO_K.indexOf(k) >= 0) return { nhom: 'ao', zh: '池塘', py: 'chítáng', vn: 'cái ao', ben: ['trai', 'phai', 'canh', 'truoc'] };
  if (HOA_K.indexOf(k) >= 0) return { nhom: 'hoa', zh: '花', py: 'huā', vn: 'khóm hoa', ben: ['canh', 'trong'] };
  if (k === 'ghe') return { nhom: 'ghe', zh: '椅子', py: 'yǐzi', vn: 'cái ghế', ben: ['tren', 'canh'] };
  if (k === 'noel-tuyetnhan') return { nhom: 'tuyet', zh: '雪人', py: 'xuěrén', vn: 'người tuyết', ben: ['canh', 'sau', 'truoc'] };
  const c = CON && CON[k];
  if (c) return { nhom: 'con', zh: c.zh, py: c.py, vn: 'con ' + String(c.vn || '').toLowerCase(), ben: ['canh', 'trai', 'phai'] };
  return null;
}
// Manh moi day du (may chu giu; client chi nhan zh, nghia / pinyin khi em xem goi y). {T} = ten ban (client rut gon).
function manhMoi(m, ben) {
  const b = BEN[ben];
  const zhBen = b.de ? m.zh + '的' + b.zh : m.zh + b.zh;
  const pyBen = b.de ? m.py + ' de ' + b.py : m.py + ' ' + b.py;
  return {
    zh: '驯鹿在{T}的农场，在' + zhBen + '。',
    py: 'Xùnlù zài {T} de nóngchǎng, zài ' + pyBen + '.',
    vn: 'Tuần lộc ở nông trại của {T}, ' + (ben === 'trong' ? 'ở trong ' : ben === 'tren' ? 'ở trên ' : ben === 'duoi' ? 'ở dưới ' : 'ở ' + b.vn + ' ') + m.vn + '.',
  };
}
// Cac cho tron hop le tren 1 nong trai: [{ vat, ben, x, y, nhom }]
function choTron(fb, kich, rong, CON) {
  const ra = [], W = (kich && kich.w) || 10, H = (kich && kich.h) || 8;
  const trong = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  (fb.o || []).forEach((o) => {
    const m = mocCua(o, CON);
    if (!m || !(o.x >= 0) || !(o.y >= 0)) return;
    const w = Math.max(1, rong(o));
    m.ben.forEach((ben) => {
      const p = oCuaBen(ben, o.x, o.y, w).find((q) => trong(q[0], q[1]));
      if (p) ra.push({ vat: o.id, ben, x: p[0], y: p[1], nhom: m.nhom, w });
    });
  });
  return ra;
}
// Chon 1 cho: nhom vat ngau nhien truoc (khong de 20 o ruong lan at), roi vat + phia. bo = cho can tranh (vat|ben)
function chonCho(ds, bo) {
  let ung = ds.filter((c) => !bo || (c.vat + '|' + c.ben) !== bo);
  if (!ung.length) ung = ds;
  if (!ung.length) return null;
  const nhom = [...new Set(ung.map((c) => c.nhom))];
  const n = nhom[Math.floor(Math.random() * nhom.length)];
  const ds2 = ung.filter((c) => c.nhom === n);
  return ds2[Math.floor(Math.random() * ds2.length)];
}
// Cho hien tai cua 1 tuan loc (vat con do, phia con hop le) hoac null
function choHienTai(r, fb, kich, rong, CON) {
  const o = (fb.o || []).find((x) => x.id === r.vat);
  if (!o) return null;
  return choTron({ o: [o] }, kich, rong, CON).find((c) => c.ben === r.ben) || null;
}
// So tuan loc da duoc mo toi ngay `ngay` cua mua nam `nam` (0 truoc 1/12, het mua sau 24/12 van giu so cu)
function soMo(ngay, nam) {
  const dau = nam + '-12-01', cuoi = nam + '-12-24';
  if (ngay < dau) return 0;
  const n = ngay > cuoi ? 24 : Number(ngay.slice(8, 10));
  return Math.min(TONG, MOI_NGAY * n);
}
const bacQua = (r) => QUA[Math.min(QUA.length - 1, Math.max(0, r.tru || 0))];

function gan(app, d, h, c) {
  const loi = h.loi;
  const homNay = () => Lich.ngayNoel(d);
  const trongDot = (ngay) => {
    const nam = Noel.namMua(ngay);
    return Noel.trongMua(ngay) && ngay >= nam + '-12-01' && ngay <= nam + '-12-24';
  };
  const kichCua = (fb) => (h.DAT && h.DAT[fb.dat]) || { w: 10, h: 8 };
  function tlCua(f, nam) {
    let l = f.nlac;
    if (!l || typeof l !== 'object' || l.nam !== nam) l = f.nlac = { nam, mo: 0, ve: 0, ds: [], xong: [] };
    l.ds = Array.isArray(l.ds) ? l.ds : [];
    l.xong = Array.isArray(l.xong) ? l.xong : [];
    return l;
  }
  const ridMoi = () => Math.random().toString(36).slice(2, 10);

  // cham do nut / ve tuan loc khi sang tham: danh sach ban dang co tuan loc cua em
  h.ttThem.push((userId, f) => {
    const ngay = homNay(), nam = Noel.namMua(ngay);
    const l = f.nlac && f.nlac.nam === nam ? f.nlac : null;
    const dot = trongDot(ngay), ds = l && Array.isArray(l.ds) ? l.ds : [];
    const mo = l ? l.mo || 0 : 0;
    return { noelTl: { dot, ban: dot ? [...new Set(ds.map((r) => r.ban))] : [], con: dot ? ds.length : 0, ve: l ? l.ve || 0 : 0, tong: TONG,
      moi: dot && ds.length < CUNG_LUC && mo < soMo(ngay, nam), xe: !!(l && l.xe) } };
  });
  if (h.CATALOG) h.CATALOG.NTL = { TONG, MOI_NGAY, CUNG_LUC, QUA, K_XE, TEN, THUONG_DU };

  // Tha them tuan loc (trong dot, chua du CUNG_LUC, con chu duoc mo): moi chu 1 nong trai ban khac nhau neu duoc
  async function thaThem(me, f, l, ngay, nam) {
    const can = Math.min(CUNG_LUC - l.ds.length, soMo(ngay, nam) - (l.mo || 0));
    if (can <= 0) return { them: 0 };
    const pv = await c.phamVi(me);
    let ids = (pv.ids || []).filter((u) => u !== me);
    // pham vi cong dong co the rat dong: lay mau 40 ban
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    ids = ids.slice(0, 40);
    const farms = ids.length ? await h.docNhieu(ids) : {};
    const ung = ids.filter((u) => farms[u]).map((u) => ({ u, cho: choTron(farms[u], kichCua(farms[u]), h.rong, h.CON) })).filter((x) => x.cho.length);
    if (!ung.length) return { them: 0, thieuBan: true };
    let them = 0;
    for (let i = 0; i < can; i++) {
      const dang = new Set(l.ds.map((r) => r.ban));
      const moiBan = ung.filter((x) => !dang.has(x.u));
      const ds = moiBan.length ? moiBan : ung;
      const b = ds[Math.floor(Math.random() * ds.length)];
      const ch = chonCho(b.cho, null);
      if (!ch) break;
      l.ds.push({ id: ridMoi(), ban: b.u, vat: ch.vat, ben: ch.ben, tru: 0, t: Date.now() });
      l.mo = (l.mo || 0) + 1;
      them++;
    }
    return { them };
  }
  // Doi cho tuan loc tren cung nong trai ban (sai / vat bi doi). Khong con cho nao -> sang ban khac (giu bac qua).
  async function doiCho(r, fb) {
    const cho = choTron(fb, kichCua(fb), h.rong, h.CON);
    const ch = chonCho(cho, r.vat + '|' + r.ben);
    if (!ch) return false;
    r.vat = ch.vat; r.ben = ch.ben; delete r.vn; delete r.py; r.t = Date.now();
    return true;
  }
  // Manh moi gui client
  function tomMoi(r, ten, m) {
    const mm = m ? manhMoi(m, r.ben) : { zh: '驯鹿在{T}的农场。', py: 'Xùnlù zài {T} de nóngchǎng.', vn: 'Tuần lộc ở nông trại của {T}.' };
    return { id: r.id, ban: r.ban, ten: ten[r.ban] || 'Một bạn', zh: mm.zh, vn: r.vn ? mm.vn : '', py: r.py ? mm.py : '', qua: bacQua(r), tru: r.tru || 0 };
  }
  async function tom(me, f, ngay, them) {
    const nam = Noel.namMua(ngay), l = f.nlac && f.nlac.nam === nam ? f.nlac : { mo: 0, ve: 0, ds: [], xong: [] };
    const ids = [...new Set((l.ds || []).map((r) => r.ban))];
    const [ten, farms] = await Promise.all([d.loadUserNames(), ids.length ? h.docNhieu(ids) : {}]);
    const moi = (l.ds || []).map((r) => {
      const fb = farms[r.ban];
      const o = fb && (fb.o || []).find((x) => x.id === r.vat);
      return tomMoi(r, ten, o ? mocCua(o, h.CON) : null);
    });
    const dau = nam + '-12-01';
    const mo = soMo(ngay, nam);
    return {
      mua: Noel.trongMua(ngay), dot: trongDot(ngay), ngay, nam, truoc: ngay < dau ? Math.round((Date.parse(dau) - Date.parse(ngay)) / 86400000) : 0,
      het: ngay > nam + '-12-24', mo: l.mo || 0, moToi: mo, ve: l.ve || 0, tong: TONG, xe: !!l.xe, moi,
      xong: (l.xong || []).map((x) => ({ ten: ten[x.ban] || 'Một bạn', d: x.d })),
      conNay: Math.max(0, mo - (l.mo || 0)), thieuBan: !!(them && them.thieuBan),
    };
  }

  // Bang Tim tuan loc: trang thai + tha them chu moi neu toi luot
  app.get('/api/farm/noel/tuanloc', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, h.lanLuot(me, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      const f = await h.doc(me);
      let them = null;
      if (trongDot(ngay)) {
        const l = tlCua(f, nam);
        them = await thaThem(me, f, l, ngay, nam);
        if (them.them) await h.ghi(me, f);
      }
      return Object.assign(await tom(me, f, ngay, them), { st: them && them.them ? await h.trangThai(me, f) : undefined });
    }));
  }));

  // Xem goi y: muc 'vn' (nghia tieng Viet) | 'py' (pinyin) — moi muc ha 1 bac qua (chi lan dau)
  app.post('/api/farm/noel/tuanloc/goi', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, id = String((req.body && req.body.id) || ''), muc = String((req.body && req.body.muc) || '');
    if (muc !== 'vn' && muc !== 'py') return res.status(400).json({ error: 'Không có gợi ý này.' });
    await h.traLoi(res, h.lanLuot(me, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!trongDot(ngay)) throw loi('Mùa tìm tuần lộc đã khép lại.');
      const f = await h.doc(me), l = tlCua(f, nam);
      const r = l.ds.find((x) => x.id === id);
      if (!r) throw loi('Chú tuần lộc này đã về với ông già Noel rồi.');
      if (!r[muc]) { r[muc] = 1; r.tru = (r.tru || 0) + 1; await h.ghi(me, f); }
      const [ten, fbs] = await Promise.all([d.loadUserNames(), h.docNhieu([r.ban])]);
      const o = fbs[r.ban] && (fbs[r.ban].o || []).find((x) => x.id === r.vat);
      return { ok: true, moi: tomMoi(r, ten, o ? mocCua(o, h.CON) : null) };
    }));
  }));

  // Dang tham nong trai ban :ban -> vi tri cac chu tuan loc CUA EM tren do (chi em thay). Vat bi doi / cat -> chon cho moi.
  app.get('/api/farm/noel/tuanloc/o/:ban', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, ban = String(req.params.ban || '');
    await h.traLoi(res, h.lanLuot(me, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!trongDot(ngay) || !ban || ban === me) return { ds: [] };
      const f = await h.doc(me), l = f.nlac && f.nlac.nam === nam ? tlCua(f, nam) : null;
      const cua = l ? l.ds.filter((r) => r.ban === ban) : [];
      if (!cua.length) return { ds: [] };
      const fb = (await h.docNhieu([ban]))[ban];
      if (!fb) return { ds: [] };
      const kich = kichCua(fb);
      let doi = false;
      const ds = [];
      for (const r of cua) {
        let ch = choHienTai(r, fb, kich, h.rong, h.CON);
        if (!ch && (await doiCho(r, fb))) { doi = true; ch = choHienTai(r, fb, kich, h.rong, h.CON); }
        if (ch) ds.push({ id: r.id, x: ch.x, y: ch.y, ben: r.ben, nhom: ch.nhom });
      }
      if (doi) await h.ghi(me, f);
      const ten = await d.loadUserNames();
      return { ds, doi, moi: cua.map((r) => { const o = (fb.o || []).find((x) => x.id === r.vat); return tomMoi(r, ten, o ? mocCua(o, h.CON) : null); }) };
    }));
  }));

  // Cham tuan loc -> 1 cau hoi tu bai em da hoc / duoc giao
  app.post('/api/farm/noel/tuanloc/cau', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, id = String((req.body && req.body.id) || '');
    const bo = await h.tuHocCua(req.user);
    await h.traLoi(res, h.lanLuot(me, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!trongDot(ngay)) throw loi('Mùa tìm tuần lộc đã khép lại.');
      const f = await h.doc(me), l = tlCua(f, nam);
      const r = l.ds.find((x) => x.id === id);
      if (!r) throw loi('Chú tuần lộc này đã về với ông già Noel rồi.');
      if (l.q && l.q.id === id) return { cau: { k: l.q.q.k, hoi: l.q.q.hoi, lua: l.q.q.lua } };
      const cho = (l.sai || 0) + CHO_SAI_MS - Date.now();
      if (cho > 0) throw loi('Tuần lộc vừa chạy mất — đợi ' + Math.ceil(cho / 1000) + ' giây rồi thử lại nhé!');
      if (!bo.coBai || bo.tu.length < 4) throw loi('Em hãy học ít nhất một bài (hoặc bài thầy cô giao) để dắt tuần lộc về nhé!');
      // uu tien tu den han on / hay sai, roi ngau nhien — chi trong bo tu bai em hoc; de khong pinyin
      const theoZh = (z) => bo.tu.find((v) => v.zh === z);
      const ung = (bo.den || []).map(theoZh).filter(Boolean).concat((bo.sai || []).map(theoZh).filter(Boolean));
      let cau = null;
      for (let lan = 0; lan < 10 && !cau; lan++) {
        const v = lan < 2 && ung.length ? ung[Math.floor(Math.random() * ung.length)] : bo.tu[Math.floor(Math.random() * bo.tu.length)];
        const kieu = ['nghia', 'chu', 'thieu'][Math.floor(Math.random() * 3)];
        const q = h.taoCau(bo, v, kieu, 4, false, false);
        if (h.cauDung(q) && ['nghia', 'chu', 'thieu'].indexOf(q.k) >= 0) cau = q;
      }
      if (!cau) throw loi('Chưa đủ từ trong bài em học để ra câu hỏi — học thêm một bài nhé!');
      l.q = { id, q: cau };
      await h.ghi(me, f);
      return { cau: { k: cau.k, hoi: cau.hoi, lua: cau.lua } };
    }));
  }));

  app.post('/api/farm/noel/tuanloc/tl', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {}, id = String(b.id || '');
    await h.traLoi(res, h.lanLuot(me, async () => {
      const ngay = homNay(), nam = Noel.namMua(ngay);
      if (!trongDot(ngay)) throw loi('Mùa tìm tuần lộc đã khép lại.');
      const f = await h.doc(me), l = tlCua(f, nam);
      const r = l.ds.find((x) => x.id === id);
      if (!r || !l.q || l.q.id !== id) throw loi('Câu hỏi đã hết — chạm tuần lộc để lấy câu mới.');
      const cau = l.q.q, dung = h.chamCau(cau, { chon: b.chon });
      h.onCau(f, cau, { chon: b.chon }, dung);
      l.q = null;
      const kq = Object.assign({ ok: true, dung }, h.ketQuaCau(cau));
      if (dung) {
        const q = bacQua(r);
        l.ds = l.ds.filter((x) => x.id !== id);
        l.ve = (l.ve || 0) + 1;
        l.xong.push({ ban: r.ban, d: ngay, xu: q.xu, tuyet: q.tuyet });
        kq.qua = Lich.trao(f, { xu: q.xu, tuyet: q.tuyet }, h);
        f.xp += XP_CHU;
        if (l.ve >= TONG && !l.xe) {
          l.xe = 1;
          f.tui = f.tui || {};
          f.tui[K_XE] = (f.tui[K_XE] || 0) + 1;
          f.xu += THUONG_DU.xu; f.xp += THUONG_DU.xp;
          kq.xe = true;
          kq.qua = kq.qua.concat([{ loai: 'xu', n: THUONG_DU.xu }, { loai: 'tt', k: K_XE }]);
        }
        kq.ve = l.ve;
      } else {
        l.sai = Date.now();
        r.tru = (r.tru || 0) + 1;
        const fb = (await h.docNhieu([r.ban]))[r.ban];
        if (fb && (await doiCho(r, fb))) {
          const ch = choHienTai(r, fb, kichCua(fb), h.rong, h.CON);
          const o = (fb.o || []).find((x) => x.id === r.vat);
          kq.cho = ch ? { id: r.id, x: ch.x, y: ch.y, ben: r.ben, nhom: ch.nhom } : null;
          kq.moi = tomMoi(r, await d.loadUserNames(), o ? mocCua(o, h.CON) : null);
        }
      }
      await h.ghi(me, f);
      kq.st = await h.trangThai(me, f);
      return kq;
    }));
  }));
}

module.exports = { gan, TT, K_XE, TONG, MOI_NGAY, CUNG_LUC, QUA, _thu: { soMo, choTron, chonCho, manhMoi, mocCua, oCuaBen, bacQua } };
