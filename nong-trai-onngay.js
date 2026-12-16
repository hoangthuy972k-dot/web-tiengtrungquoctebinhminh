// On tu sap quen 复习 (co giao 2026-12-16: "nong trai day em on cach quang"): moi ngay (gio VN), lan dau em mo nong trai
// thi moi on nhanh 5 tu em SAP QUEN — chi lay tu bai em DA HOC / duoc GIAO (h.tuHocCua):
//   1. tu den han on (Leitner f.on[zh] = [hop, denHanMs], hop thap truoc — bo.den da xep san)
//   2. tu em hay sai (bo.sai)   3. tu ngau nhien trong bai em hoc — khong trung nhau
// Cau hoi tu vung (h.taoCau): nghia -> chon chu, chu -> chon nghia, chu -> chon pinyin, dien chu con thieu (tu >= 2 chu),
// nghe -> chon chu (chi khi may em phat duoc tieng: body.nghe). Dap an giu o may chu; moi cau cham bang h.chamCau,
// ghi on cach quang bang h.onCau (-> ghiOn: dung len hop, sai ve hop 0).
// Thuong 1 lan / ngay khi lam xong ca 5 cau: dung >= 3 -> +10 xu + 1 luot Vong quay (f.vq.them, nhu thuong nhiem vu);
// dung < 3 -> +5 xu. Xong roi thi hom nay khong on lai nua (mai co tu moi). Nong trai KHONG BAO GIO thuong sao ⭐.
// Du lieu: f.ond = { d: ngay VN, xong: 0|1, n: so luot bat dau hom nay, q: { ds, tl, bd } }
const SO_CAU = 5, CAN_DUNG = 3, XU_DAT = 10, XU_CHUA = 5, LUOT_VQ = 1, LUOT_NGAY = 10, HAN_MS = 15 * 60000, SO_LUA = 4;
const XONG_MSG = 'Hôm nay em đã ôn xong, mai lại có từ mới nhé!';
const CHUA_HOC = 'Em hãy học ít nhất một bài (hoặc bài thầy cô giao) để có câu hỏi nhé!';

function tron(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; }
  return b;
}
// 5 tu: den han truoc (hop thap truoc), roi tu hay sai, roi ngau nhien; khong trung
function chonTu(bo, n) {
  const theo = {};
  bo.tu.forEach((v) => { if (!theo[v.zh]) theo[v.zh] = v; });
  const ra = [], da = {};
  const them = (zh) => { const v = theo[zh]; if (v && !da[zh] && ra.length < n) { da[zh] = 1; ra.push(v); } };
  (bo.den || []).forEach(them);
  tron(bo.sai || []).forEach(them);
  tron(bo.tu.map((v) => v.zh)).forEach(them);
  return ra;
}
// So tu den han on bay gio (chi doc f.on — nhe, dung trong trang thai gui client)
function demDen(f, now) {
  const on = f.on || {};
  let n = 0;
  Object.keys(on).forEach((k) => { if (Array.isArray(on[k]) && on[k][1] <= now) n++; });
  return n;
}

function gan(app, d, h) {
  const loi = h.loi;
  const ngay = () => d.vnDayKey();
  const ond = (f) => { if (!f.ond || f.ond.d !== ngay()) f.ond = { d: ngay(), xong: 0, n: 0 }; return f.ond; };
  const conHan = (q) => q && Date.now() - q.bd < HAN_MS;
  const xongHomNay = (f) => !!(f.ond && f.ond.d === ngay() && f.ond.xong);

  // 5 cau tu vung cho 5 tu (kieu xen ke; 'thieu' dat vao tu nhieu chu; 'nghe' chi khi may em nghe duoc)
  function deCau(bo, ds, nghe) {
    const kieu = tron(nghe ? ['nghia', 'chu', 'py', 'thieu', 'nghe'] : ['nghia', 'chu', 'py', 'thieu', 'nghia']).slice(0, ds.length);
    const iT = kieu.indexOf('thieu'), iM = ds.findIndex((v) => [...v.zh].length >= 2);
    if (iT >= 0 && iM >= 0 && iT !== iM) { kieu[iT] = kieu[iM]; kieu[iM] = 'thieu'; }
    const ra = [];
    ds.forEach((v, i) => {
      // kieu dinh truoc khong ra duoc (thieu lua chon...) -> thu cac kieu khac cho cung tu
      const thu = [kieu[i]].concat(['nghia', 'chu', 'py'].filter((k) => k !== kieu[i]));
      for (const k of thu) {
        const q = h.taoCau(bo, v, k, SO_LUA, true);
        if (h.cauDung(q)) { ra.push(q); break; }
      }
    });
    return ra;
  }

  // trang thai gui client: st.kt.onngay = { xong, soDen, soTu }
  h.ttThem.push((userId, f) => {
    const now = Date.now();
    return { onngay: { xong: xongHomNay(f) ? 1 : 0, soDen: demDen(f, now), soTu: Object.keys(f.on || {}).length, so: SO_CAU, can: CAN_DUNG, xu: XU_DAT, xuIt: XU_CHUA, luot: LUOT_VQ } };
  });

  app.post('/api/farm/onngay/bat', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {};
    const f0 = await h.doc(me);
    if (xongHomNay(f0)) return res.status(400).json({ error: XONG_MSG, xong: true });
    const bo = await h.tuHocCua(req.user);
    if (!bo.coBai || bo.tu.length < 4) return res.status(400).json({ error: CHUA_HOC, chuaHoc: true });
    const tu = chonTu(bo, SO_CAU);
    const cau = deCau(bo, tu, !!b.nghe);
    if (cau.length < Math.min(SO_CAU, 4)) return res.status(400).json({ error: CHUA_HOC, chuaHoc: true });
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me), x = ond(f);
      if (x.xong) throw loi(XONG_MSG);
      if ((x.n || 0) >= LUOT_NGAY) throw loi('Hôm nay em đã bắt đầu ôn ' + LUOT_NGAY + ' lần rồi — mai lại có từ mới nhé!');
      x.n = (x.n || 0) + 1;
      x.q = { ds: cau, tl: [], bd: Date.now() };
      await h.ghi(me, f);
      return { ok: true, so: cau.length, soDen: (bo.den || []).length, nguon: bo.nguon || '',
        ds: cau.map((q) => ({ k: q.k, hoi: q.hoi, lua: q.lua })) };
    }));
  }));

  app.post('/api/farm/onngay/tl', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {};
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me), x = ond(f), r = x.q;
      if (!r) throw loi(x.xong ? XONG_MSG : 'Lượt ôn này đã xong — mở lại "Ôn từ sắp quên" nhé.');
      if (!conHan(r)) { delete x.q; await h.ghi(me, f); throw loi('Lượt ôn đã hết hạn (15 phút) — bấm bắt đầu lại nhé.'); }
      // chong bam 2 lan: client gui so thu tu cau (i)
      if (b.i != null && Number(b.i) !== r.tl.length) throw loi('Câu này đã được chấm rồi.');
      const q = r.ds[r.tl.length];
      if (!q) throw loi('Lượt ôn này đã xong.');
      const dung = h.chamCau(q, b);
      r.tl.push(dung ? 1 : 0);
      h.onCau(f, q, b, dung); // -> ghiOn: on cach quang (dung len hop, sai ve hop 0, hen 10 phut)
      const kq = Object.assign({ ok: true, dung }, h.ketQuaCau(q));
      if (r.tl.length >= r.ds.length) {
        const soDung = r.tl.filter(Boolean).length, dat = soDung >= CAN_DUNG;
        const ket = { dung: soDung, so: r.ds.length, dat, xu: 0, luot: 0, tu: r.ds.map((c, i) => ({ zh: c.zh, py: c.py, vn: c.vn, dung: !!r.tl[i] })) };
        delete x.q;
        if (!x.xong) {
          x.xong = 1;
          ket.xu = dat ? XU_DAT : XU_CHUA;
          f.xu += ket.xu;
          if (dat) {
            const nd = ngay(), v = f.vq && f.vq.d === nd ? f.vq : { d: nd, n: 0, them: 0 };
            f.vq = { d: nd, n: v.n || 0, them: (v.them || 0) + LUOT_VQ };
            ket.luot = LUOT_VQ;
          }
        }
        kq.ket = ket;
      }
      await h.ghi(me, f);
      if (kq.ket) kq.st = await h.trangThai(me, f);
      return kq;
    }));
  }));

  // bo do luot (dong bang giua chung): chua tinh thuong, hom nay van on lai duoc
  app.post('/api/farm/onngay/huy', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me);
      if (f.ond && f.ond.q) { delete f.ond.q; await h.ghi(me, f); }
      return { ok: true };
    }));
  }));
}

module.exports = { gan, SO_CAU, CAN_DUNG, XU_DAT, XU_CHUA, LUOT_VQ, _thu: { chonTu, demDen } };
