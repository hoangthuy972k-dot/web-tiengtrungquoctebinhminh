// Hat mung Giang sinh 报佳音 bào jiāyīn (2026-12-01) — luyen NOI trong mua Noel.
//  - Sang tham nong trai ban (bat ky ban nao co nong trai, nhu thiep / tat), chon 1 trong CAU (12 cau chuc / cau hat ngan
//    tu viet, xep de -> kho, phan lon tu HSK1–2) roi hat (doc to). Hien pinyin + nghia: day la bai NOI, khong phai cau do.
//  - Cham: trinh duyet nghe (zh-CN) gui CHU NGHE DUOC len; MAY CHU cham theo day con chung dai nhat (soPhatAm, chep tu
//    moi-ngay.js / rpCompare cua app.js), dat >= DAT % (70, nhu buoc "Nói" cua Mỗi ngày). May khong nghe duoc (nhieu dien
//    thoai) -> "Tự chấm" (nghe mau, ghi am / doc theo, tu xac nhan): van duoc tinh nhung qua it hon.
//  - Dat: nguoi hat + bong tuyet 雪花 (cho nguoi tuyet — nong-trai-noel-tuyet.js f.ntuyet.n) + XP; chu nong trai + 1 bong tuyet,
//    nhat ky { l: 'hat', ai, c, tu } "🎶 <ten> đã hát mừng: 圣诞快乐！", hinh ban hat mung canh nha (client ve, trong ngay).
//  - Gioi han (may chu): HAT_NGAY bai / ngay / nguoi hat, 1 bai / chu nong trai / ngay / nguoi hat, chu nong trai nhan toi da
//    NHAN_NGAY bai / ngay; THU_NGAY lan cham truot / ngay (chong spam). Ngoai mua: khong hat duoc.
//  - "Dàn hợp xướng của lớp" 合唱团: farm_chung 'hat:<pham vi>:<nam mua>' = { n (tong bai ca lop hat mua nay), ai: { uid: so bai } }.
//    Pham vi = lop cua NGUOI HAT (chua co lop: 'cd' cong dong). Moc MOC (50/100/200): moi ban da hat >= 1 bai mua nay nhan qua
//    1 lan (POST /moc; hat xong cung tu nhan). Moc cuoi: do trang tri doc quyen "Đàn hát Noel" 圣诞钢琴 (K_DAN).
// Du lieu nong trai: f.hatG = { d, n, ai: [chu nong trai da hat hom nay], thu (lan truot hom nay) } (nguoi hat)
//   f.hatNg = { d, n } (chu nong trai: so bai nhan hom nay) · f.hatN = [{ id, ai, c, tu, t }] (40 bai nhan gan nhat)
//   f.hatXem (luc em xem lan cuoi) · f.hatMoc = { nam, ds: [moc da nhan] }
// May thu (NT_THU=1): POST /api/farm/noel/hat/_thu { tong, lai } — dat tong dan hop xuong cua pham vi em / xoa luot hom nay.
const Noel = require('./nong-trai-noel');
let Lich = null;
try { Lich = require('./nong-trai-noel-lich'); } catch (e) { Lich = null; }

// cap: 1 de · 2 vua · 3 kho (thuong bong tuyet theo cap khi may cham dat)
const CAU = [
  { zh: '圣诞快乐！', py: 'Shèngdàn kuàilè!', vn: 'Giáng sinh vui vẻ!', cap: 1 },
  { zh: '新年快乐！', py: 'Xīnnián kuàilè!', vn: 'Chúc mừng năm mới!', cap: 1 },
  { zh: '祝你圣诞快乐！', py: 'Zhù nǐ Shèngdàn kuàilè!', vn: 'Chúc bạn Giáng sinh vui vẻ!', cap: 1 },
  { zh: '祝你天天开心！', py: 'Zhù nǐ tiāntiān kāixīn!', vn: 'Chúc bạn ngày nào cũng vui!', cap: 1 },
  { zh: '下雪了，真漂亮！', py: 'Xià xuě le, zhēn piàoliang!', vn: 'Tuyết rơi rồi, đẹp quá!', cap: 2 },
  { zh: '谢谢你，我的好朋友！', py: 'Xièxie nǐ, wǒ de hǎo péngyou!', vn: 'Cảm ơn bạn, người bạn tốt của mình!', cap: 2 },
  { zh: '我们一起过圣诞节吧！', py: 'Wǒmen yìqǐ guò Shèngdànjié ba!', vn: 'Mình cùng đón Giáng sinh nhé!', cap: 2 },
  { zh: '雪花飘飘，圣诞到了。', py: 'Xuěhuā piāopiāo, Shèngdàn dào le.', vn: 'Tuyết bay bay, Giáng sinh đến rồi.', cap: 2 },
  { zh: '祝你身体健康，学习进步！', py: 'Zhù nǐ shēntǐ jiànkāng, xuéxí jìnbù!', vn: 'Chúc bạn mạnh khoẻ, học hành tiến bộ!', cap: 3 },
  { zh: '今天很冷，我们一起唱歌吧！', py: 'Jīntiān hěn lěng, wǒmen yìqǐ chàng gē ba!', vn: 'Hôm nay lạnh lắm, mình cùng hát nhé!', cap: 3 },
  { zh: '圣诞老人来了，大家快来看！', py: 'Shèngdàn lǎorén lái le, dàjiā kuài lái kàn!', vn: 'Ông già Noel đến rồi, mọi người mau ra xem!', cap: 3 },
  { zh: '新的一年，我们都要加油！', py: 'Xīn de yì nián, wǒmen dōu yào jiāyóu!', vn: 'Năm mới, chúng mình đều cố gắng nhé!', cap: 3 },
];
const DAT = 70;          // % chu may nghe dung de dat (= NOI_DAT cua moi-ngay.js)
const HAT_NGAY = 5;      // bai hat / ngay / nguoi hat
const NHAN_NGAY = 8;     // chu nong trai nhan toi da 8 bai / ngay
const THU_NGAY = 40;     // lan may cham truot toi da / ngay (chong gui lien)
const XP_MIC = 3, XP_TU = 1;
const TUYET_MIC = [0, 1, 2, 3]; // theo cap cau
const TUYET_TU = 1;              // tu cham: 1 bong bat ke cap
const TUYET_CHU = 1;             // chu nong trai: 1 bong / bai nhan
const NHAN_GIU = 40;
const K_DAN = 'noel-danhat';
const TT = { [K_DAN]: { zh: '圣诞钢琴', py: 'Shèngdàn gāngqín', vn: 'Đàn hát Noel', lv: 1, doc: 1, noel: 1, dep: 30 } };
// Moc dan hop xuong (tong bai ca lop hat trong mua); moi ban da hat >= 1 bai nhan 1 lan
const MOC = [
  { n: 50, tuyet: 3, xu: 20 },
  { n: 100, tuyet: 5, xu: 40 },
  { n: 200, tuyet: 5, tt: K_DAN },
];
const TEN = { zh: '报佳音', py: 'bào jiāyīn', vn: 'Hát mừng Giáng sinh' };
const DAN_TEN = { zh: '合唱团', py: 'héchàngtuán', vn: 'Dàn hợp xướng của lớp' };

// giu chu Han + chu cai + so (giong sach() cua moi-ngay.js); so 1..10 nghe ra dang so -> chu Han
const SO = { 0: '零', 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九' };
const sach = (s) => String(s || '').replace(/[0-9]/g, (x) => SO[x]).replace(/[^㐀-鿿豈-﫿A-Za-z]/g, '');
// So chu theo day con chung dai nhat — chep tu soPhatAm cua moi-ngay.js (cung cach cham phat am ca web)
function soPhatAm(goc, nghe) {
  const a = sach(goc), b = sach(nghe);
  const n = a.length, m = b.length;
  if (!n) return { diem: 0, trung: [] };
  const dp = [];
  for (let i = 0; i <= n; i++) dp.push(new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  }
  const trung = new Array(n).fill(false);
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { trung[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const thua = Math.max(0, m - dp[0][0]);
  const diem = Math.round(100 * dp[0][0] / (n + thua * 0.5));
  return { diem: Math.max(0, Math.min(100, diem)), trung };
}
// Thuong cho 1 bai (ham thuan — tools co the kiem tra)
function thuongHat(c, tu) {
  const x = CAU[c];
  return tu ? { tuyet: TUYET_TU, xp: XP_TU, chu: TUYET_CHU } : { tuyet: TUYET_MIC[x.cap] || 1, xp: XP_MIC, chu: TUYET_CHU };
}

function gan(app, d, h, c) {
  const loi = h.loi;
  const ngayMua = () => (Lich && typeof Lich.ngayNoel === 'function' ? Lich.ngayNoel(d) : d.vnDayKey());
  const muaNay = () => Noel.trongMua(ngayMua());
  const namNay = () => Noel.namMua(ngayMua());
  // do trang tri doc quyen: them vao bang TT chung (cung doi tuong CATALOG.TT / diem dep) — khong ban, khong roi o vong quay
  if (h.TT) Object.assign(h.TT, TT);
  if (h.CATALOG) h.CATALOG.NOEL_HAT = { cau: CAU, dat: DAT, hatNgay: HAT_NGAY, nhanNgay: NHAN_NGAY, moc: MOC, ten: TEN, dan: DAN_TEN, kDan: K_DAN,
    tuyetMic: TUYET_MIC, tuyetTu: TUYET_TU, tuyetChu: TUYET_CHU };
  const ridHop = (s) => /^[a-z0-9]{6,32}$/i.test(s);
  const ngayG = (g) => { const ngay = d.vnDayKey(); return g && g.d === ngay ? g : { d: ngay, n: 0, ai: [], thu: 0 }; };
  const ngayNg = (g) => { const ngay = d.vnDayKey(); return g && g.d === ngay ? g : { d: ngay, n: 0 }; };
  const khoaDan = (pk, nam) => 'hat:' + pk + ':' + nam;
  function themTuyet(f, n) {
    if (!n) return;
    f.ntuyet = f.ntuyet && typeof f.ntuyet === 'object' ? f.ntuyet : {};
    f.ntuyet.n = (f.ntuyet.n || 0) + n;
  }
  // moc da toi + em da hat >= 1 bai + chua nhan -> trao; tra danh sach moc vua nhan
  function nhanMoc(f, dan, me, nam) {
    if (!dan || !(dan.ai && dan.ai[me] > 0)) return [];
    if (!f.hatMoc || f.hatMoc.nam !== nam) f.hatMoc = { nam, ds: [] };
    const ra = [];
    MOC.forEach((m) => {
      if (dan.n < m.n || f.hatMoc.ds.indexOf(m.n) >= 0) return;
      f.hatMoc.ds.push(m.n);
      if (m.xu) f.xu = (f.xu || 0) + m.xu;
      themTuyet(f, m.tuyet);
      if (m.tt) { f.tui = f.tui || {}; f.tui[m.tt] = (f.tui[m.tt] || 0) + 1; }
      ra.push(m);
    });
    if (ra.length) h.ghiNk(f, { l: 'hatmoc', moc: ra.map((m) => m.n) });
    return ra;
  }
  function tomDan(dan, f, me, nam, ten) {
    const x = dan || { n: 0, ai: {} };
    const da = f.hatMoc && f.hatMoc.nam === nam ? f.hatMoc.ds : [];
    const emHat = (x.ai && x.ai[me]) || 0;
    const ai = Object.keys(x.ai || {}).filter((u) => ten[u]).map((u) => ({ ten: ten[u], n: x.ai[u], em: u === me }))
      .sort((a, b) => b.n - a.n).slice(0, 12);
    return { n: x.n || 0, emHat, soBan: Object.keys(x.ai || {}).length, ai,
      moc: MOC.map((m) => ({ n: m.n, tuyet: m.tuyet || 0, xu: m.xu || 0, tt: m.tt || '', dat: (x.n || 0) >= m.n, nhan: da.indexOf(m.n) >= 0 })) };
  }

  // trang thai cho client: luot con hom nay, bai nhan hom nay (ve ban hat mung canh nha), bai moi chua xem
  h.ttThem.push((userId, f) => {
    const g = ngayG(f.hatG), ng = ngayNg(f.hatNg);
    const ds = Array.isArray(f.hatN) ? f.hatN : [];
    return { noelHat: { con: Math.max(0, HAT_NGAY - g.n), hn: ng.n, moi: ds.filter((x) => x.t > (f.hatXem || 0)).length } };
  });

  // GET ?id=<chu nong trai dang tham> (khong co id: bang cua em — bai ban hat tang em + dan hop xuong)
  app.get('/api/farm/noel/hat', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, id = String(req.query.id || '');
    const nam = namNay();
    const [f, ten, pv] = await Promise.all([h.doc(me), d.loadUserNames(), c.phamVi(me)]);
    const dan = await c.docC(khoaDan(pv.k, nam));
    const g = ngayG(f.hatG);
    const out = {
      mua: muaNay(), nam, lop: pv.ten, loaiLop: pv.loai,
      em: { homNay: g.n, con: Math.max(0, HAT_NGAY - g.n), thuCon: Math.max(0, THU_NGAY - (g.thu || 0)) },
      dan: tomDan(dan, f, me, nam, ten),
    };
    if (id && id !== me) {
      const fb = await h.doc(id), ng = ngayNg(fb.hatNg);
      const homNay = d.vnDayKey();
      out.ban = {
        id, ten: ten[id] || 'Bạn', da: g.ai.indexOf(id) >= 0, nhan: ng.n, conNhan: Math.max(0, NHAN_NGAY - ng.n),
        chan: (fb.tnChan || []).indexOf(me) >= 0,
        // bai cac ban hat tang ban nay hom nay (ve ban hat mung canh nha luc tham)
        ds: (Array.isArray(fb.hatN) ? fb.hatN : []).filter((x) => d.vnDayKey(x.t) === homNay)
          .slice(0, 8).map((x) => ({ ten: ten[x.ai] || 'Một bạn', c: x.c, em: x.ai === me })),
      };
    } else {
      out.nhan = (Array.isArray(f.hatN) ? f.hatN : []).slice(0, 30).map((x) => ({ ten: ten[x.ai] || 'Một bạn', c: x.c, tu: !!x.tu, t: x.t, moi: x.t > (f.hatXem || 0) }));
    }
    res.json(out);
  }));

  // Tap hat (khong thuong, khong ghi gi): { c, nghe } -> diem
  app.post('/api/farm/noel/hat/cham', d.requireAuth, (req, res) => {
    const b = req.body || {}, i = Math.floor(Number(b.c));
    if (!Number.isInteger(i) || !CAU[i]) return res.status(400).json({ error: 'Em chọn câu hát trong danh sách nhé.' });
    const nghe = String(b.nghe || '').slice(0, 200);
    const s = soPhatAm(CAU[i].zh, nghe);
    res.json({ ok: true, diem: s.diem, trung: s.trung, nghe, dat: s.diem >= DAT });
  });

  // Hat tang ban: { id, c, nghe } (may cham) hoac { id, c, tu: 1 } (tu cham), rid chong gui lap
  app.post('/api/farm/noel/hat/hat', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {};
    const id = String(b.id || ''), i = Math.floor(Number(b.c)), rid = String(b.rid || ''), tu = !!b.tu;
    const nghe = tu ? '' : String(b.nghe || '').slice(0, 200);
    if (!muaNay()) return res.status(400).json({ error: 'Mùa Noel đã qua — hẹn em mùa sau nhé!' });
    if (!ridHop(rid)) return res.status(400).json({ error: 'Thiếu mã yêu cầu, em thử lại nhé.' });
    if (!Number.isInteger(i) || !CAU[i]) return res.status(400).json({ error: 'Em chọn câu hát trong danh sách nhé.' });
    if (!tu && !nghe.trim()) return res.status(400).json({ error: 'Máy chưa nghe thấy em hát — bấm 🎤 rồi hát to, rõ nhé.' });
    const pv = await c.phamVi(me);
    const nam = namNay(), kc = khoaDan(pv.k, nam);
    await h.traLoi(res, h.cungLop(me, id).then(() => h.haiLuot(me, id, () => c.khoaC(kc, async () => {
      const fm = await h.doc(me), ff = await h.doc(id);
      const ds = Array.isArray(ff.hatN) ? ff.hatN : [];
      if (ds.some((x) => x.id === rid)) return { ok: true, lap: true, st: await h.trangThai(me, fm) };
      if ((ff.tnChan || []).indexOf(me) >= 0) throw loi('Bạn này hiện chưa nghe hát từ em.');
      const g = ngayG(fm.hatG), ng = ngayNg(ff.hatNg);
      if (g.n >= HAT_NGAY) throw loi('Hôm nay em đã hát ' + HAT_NGAY + ' bài rồi — giữ giọng mai hát tiếp nhé! 🎶');
      if (g.ai.indexOf(id) >= 0) throw loi('Hôm nay em đã hát tặng bạn này rồi — sang hát cho bạn khác nhé!');
      if (ng.n >= NHAN_NGAY) throw loi('Hôm nay bạn này đã nghe ' + NHAN_NGAY + ' bài hát rồi — mai em quay lại nhé!');
      let s = null;
      if (!tu) {
        if ((g.thu || 0) >= THU_NGAY) throw loi('Hôm nay em thử nhiều quá rồi — nghỉ giọng một chút, mai hát tiếp nhé!');
        s = soPhatAm(CAU[i].zh, nghe);
        if (s.diem < DAT) {
          g.thu = (g.thu || 0) + 1; fm.hatG = g;
          await h.ghi(me, fm);
          return { ok: false, diem: s.diem, trung: s.trung, nghe, dat: false, can: DAT };
        }
      }
      const q = thuongHat(i, tu), t = Date.now();
      g.n++; g.ai.push(id); fm.hatG = g;
      ng.n++; ff.hatNg = ng;
      ff.hatN = [{ id: rid, ai: me, c: i, tu: tu ? 1 : 0, t }].concat(ds).slice(0, NHAN_GIU);
      fm.xp = (fm.xp || 0) + q.xp;
      themTuyet(fm, q.tuyet);
      themTuyet(ff, q.chu);
      h.ghiNk(ff, { ai: me, l: 'hat', c: i, tu: tu ? 1 : 0 });
      // dan hop xuong cua pham vi nguoi hat
      const dan = (await c.docC(kc)) || { n: 0, ai: {} };
      dan.ai = dan.ai || {};
      dan.n = (dan.n || 0) + 1;
      dan.ai[me] = (dan.ai[me] || 0) + 1;
      await c.ghiC(kc, dan);
      const moc = nhanMoc(fm, dan, me, nam);
      await h.ghi(id, ff);
      await h.ghi(me, fm);
      return { ok: true, dat: true, tu, diem: s ? s.diem : null, trung: s ? s.trung : null, nghe, tuyet: q.tuyet, xp: q.xp, chu: q.chu,
        tong: dan.n, moc, con: Math.max(0, HAT_NGAY - g.n), st: await h.trangThai(me, fm) };
    }))));
  }));

  // Nhan qua moc dan hop xuong (moc da toi, em da hat >= 1 bai mua nay)
  app.post('/api/farm/noel/hat/moc', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    const pv = await c.phamVi(me), nam = namNay();
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me), dan = await c.docC(khoaDan(pv.k, nam));
      if (!dan || !(dan.ai && dan.ai[me] > 0)) throw loi('Em hát tặng bạn ít nhất 1 bài để cùng nhận quà của dàn hợp xướng nhé!');
      const moc = nhanMoc(f, dan, me, nam);
      if (!moc.length) throw loi('Chưa có mốc mới — cả lớp hát thêm nhé!');
      await h.ghi(me, f);
      return { ok: true, moc, st: await h.trangThai(me, f) };
    }));
  }));

  // Em da xem cac bai ban hat tang (tat cham "moi")
  app.post('/api/farm/noel/hat/xem', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me);
      f.hatXem = Date.now();
      await h.ghi(me, f);
      return { ok: true, st: await h.trangThai(me, f) };
    }));
  }));

  if (process.env.NT_THU === '1') {
    // CHI MAY THU: { tong } dat tong dan hop xuong cua pham vi em (giu so bai tung ban); { lai: 1 } xoa luot hat / nhan hom nay
    app.post('/api/farm/noel/hat/_thu', d.requireAuth, d.asyncRoute(async (req, res) => {
      const me = req.user.id, b = req.body || {};
      const pv = await c.phamVi(me), nam = namNay(), kc = khoaDan(pv.k, nam);
      await h.traLoi(res, h.lanLuot(me, () => c.khoaC(kc, async () => {
        const f = await h.doc(me);
        if (b.lai) { delete f.hatG; delete f.hatNg; delete f.hatMoc; await h.ghi(me, f); }
        if (b.nhan != null) { f.hatNg = { d: d.vnDayKey(), n: Math.max(0, Math.floor(Number(b.nhan) || 0)) }; await h.ghi(me, f); }
        const dan = (await c.docC(kc)) || { n: 0, ai: {} };
        if (b.tong != null) { dan.n = Math.max(0, Math.floor(Number(b.tong) || 0)); await c.ghiC(kc, dan); }
        return { ok: true, tong: dan.n, pk: pv.k };
      })));
    }));
  }
}

module.exports = { gan, CAU, MOC, TT, K_DAN, DAT, HAT_NGAY, NHAN_NGAY, _thu: { soPhatAm, thuongHat, sach } };
