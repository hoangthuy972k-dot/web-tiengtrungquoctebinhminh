// Tuoi het 💧 / Cho an het 🌽 (hoc sinh 2026-11-29: "cham tung o de tuoi met qua" — vi vay cac em xin nhan cong).
// Thay vi 1 o = 1 cau hoi (tuoi) / 1 con = 3 cau (cho an), em lam MOT luot ngan toi da SO_CAU cau tu bai em DA HOC
// (h.phieuLuu.layCau 'thung': nghia tu / viet chu / dien tu / noi tu — may chu giu dap an va cham):
//   - moi cau dung tuoi O_MOI_CAU o dang lon chua tuoi (uu tien o con lau chin nhat -> tiet kiem nhieu thoi gian nhat)
//   - moi cau dung cho CON_MOI_CAU con vat dang doi an (co thuc an chan nuoi 饲料 thi dung kem nhu cho an tung con)
//   - cau sai / bo do = cac o / con do giu nguyen. Cach cu (cham tung o) van giu.
// XP moi o / moi con KHONG hon cach tung cai: tuoi 1 XP / o (= cach cu), cho an 1 XP / con (cach cu 2 XP nhung can 3 cau).
// Thien tai khongTuoi (lu lut) chan tuoi (nha kinh / khien: taiHieu tra 0 nhu cach cu); toi da LUOT_NGAY luot / ngay.
// Du lieu cua em: f.th = { d, n, q: { loai, ds, tl, bd, sl, so, xp } }
const SO_CAU = 5, O_MOI_CAU = 3, CON_MOI_CAU = 1, XP_O = 1, XP_CON = 1, LUOT_NGAY = 30, HAN_MS = 15 * 60000;
const CAN_TOI_THIEU = 2; // nut chi hien khi >= 2 o can tuoi / >= 2 con doi (may chu nhan tu 1 de khong loi khi ban vua tuoi giup)
// Cach tung cai (nong-trai.js lam(): 'tuoi' +1 XP sau 1 cau, 'choan' +2 XP sau 3 cau) — de tools/thu-kinh-te-nong-trai.js so sanh
const LE = { tuoi: { xp: 1, cau: 1 }, an: { xp: 2, cau: 3 } };

// ---- ham thuan (dung chung cho may chu + cong cu thu) ----
const canTuoi = (f, now) => f.o.filter((o) => o.k === 'o' && o.c && o.h > now && !o.t);
const doiAn = (f, CON) => f.o.filter((o) => CON[o.k] && !o.h);
// So cau cua luot: du de tuoi / cho an het (toi thieu 2, toi da SO_CAU)
function soCau(loai, n) {
  const can = loai === 'tuoi' ? Math.ceil(n / O_MOI_CAU) : Math.ceil(n / CON_MOI_CAU);
  return Math.max(2, Math.min(SO_CAU, can));
}
// Tuoi toi da n o (con lau chin nhat truoc): o.t = 1, con 60% thoi gian (nhu tuoi tung o). Tra ve danh sach id
function tuoiO(f, now, n) {
  const ds = canTuoi(f, now).sort((a, b) => b.h - a.h).slice(0, n);
  ds.forEach((o) => { o.t = 1; o.h = now + Math.round((o.h - now) * 0.6); });
  return ds.map((o) => o.id);
}
// Cho an toi da n con: thoi gian nhu cho an tung con (heSo = he so thien tai 'con'); sl = dung 饲料 khi kho con
function choAn(f, now, n, CON, PHUT, heSo, sl) {
  const ds = doiAn(f, CON).slice(0, n);
  let dungSl = 0;
  ds.forEach((o) => {
    o.h = now + Math.round(CON[o.k].phut * PHUT * (heSo || 1));
    if (sl && (f.kho.siliao || 0) > 0) {
      f.kho.siliao--; if (!f.kho.siliao) delete f.kho.siliao;
      o.sl = 1; dungSl++;
    }
  });
  return { ids: ds.map((o) => o.id), sl: dungSl };
}

function gan(app, d, h) {
  const loi = h.loi;
  const ngay = () => d.vnDayKey();
  const th = (f) => { if (!f.th || f.th.d !== ngay()) f.th = { d: ngay(), n: 0, q: f.th && f.th.q }; return f.th; };
  const conHan = (q) => q && Date.now() - q.bd < HAN_MS;
  const khongTuoi = (f) => (h.taiHieu ? h.taiHieu(f, 'khongTuoi') : 0);
  const chanTuoi = (f) => { const T = h.CATALOG && h.CATALOG.TAI, t = T && f.tai ? T[f.tai.k] : null; return (t ? t.zh + '！' + t.hieu : 'Thiên tai: không tưới được') + ' — chống thiên tai trước nhé.'; };
  const muc = (f, loai, now) => (loai === 'tuoi' ? canTuoi(f, now) : doiAn(f, h.CON)).length;

  app.post('/api/farm/tuoihet/bat', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {};
    const loai = b.loai === 'an' ? 'an' : b.loai === 'tuoi' ? 'tuoi' : '';
    if (!loai) return res.status(400).json({ error: 'Chọn tưới cây hoặc cho vật nuôi ăn.' });
    // kiem tra truoc khi lay cau (doc nhanh, chua khoa)
    const f0 = await h.doc(me), n0 = muc(f0, loai, Date.now());
    if (!n0) return res.status(400).json({ error: loai === 'tuoi' ? 'Không còn ô nào cần tưới.' : 'Không còn con vật nào đang đói.' });
    if (loai === 'tuoi' && khongTuoi(f0)) return res.status(400).json({ error: chanTuoi(f0) });
    const so = soCau(loai, n0);
    const ds = await h.phieuLuu.layCau(req.user, 'thung', so, { nghe: false });
    if (ds.length < Math.min(so, 2)) return res.status(400).json({ error: 'Em hãy học ít nhất một bài (hoặc bài thầy cô giao) để có câu hỏi nhé!', chuaHoc: true });
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me), x = th(f), now = Date.now();
      if (x.n >= LUOT_NGAY) throw loi('Hôm nay em đã dùng ' + LUOT_NGAY + ' lượt "làm hết" — chạm từng ô / từng con nhé, mai lại có lượt mới!');
      const n = muc(f, loai, now);
      if (!n) throw loi(loai === 'tuoi' ? 'Không còn ô nào cần tưới.' : 'Không còn con vật nào đang đói.');
      if (loai === 'tuoi' && khongTuoi(f)) throw loi(chanTuoi(f));
      x.n++;
      const cau = ds.slice(0, so);
      x.q = { loai, ds: cau, tl: [], bd: now, sl: loai === 'an' && b.sl ? 1 : 0, xong: 0, xp: 0, slDung: 0 };
      await h.ghi(me, f);
      return { ok: true, loai, so: cau.length, n, moiCau: loai === 'tuoi' ? O_MOI_CAU : CON_MOI_CAU, con: LUOT_NGAY - x.n,
        ds: cau.map((q) => ({ k: q.k, hoi: q.hoi, lua: q.lua })) };
    }));
  }));

  app.post('/api/farm/tuoihet/tl', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {};
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me), x = th(f), r = x.q;
      if (!r) throw loi('Lượt này đã xong — bấm nút "Tưới hết" / "Cho ăn hết" để làm lượt mới.');
      if (!conHan(r)) { delete x.q; await h.ghi(me, f); throw loi('Lượt này đã hết hạn — bấm lại nút "làm hết" nhé.'); }
      const q = r.ds[r.tl.length];
      if (!q) throw loi('Lượt này đã xong.');
      const dung = h.chamCau(q, b);
      r.tl.push(dung);
      h.onCau(f, q, b, dung);
      const kq = Object.assign({ ok: true, dung, lam: 0 }, h.ketQuaCau(q));
      const lvCu = h.lvTuXp(f.xp), now = Date.now();
      if (dung) {
        // cham tai thoi diem tra loi: ban / nhan cong vua tuoi, lu vua den... -> chi lam phan con lai
        if (r.loai === 'tuoi') {
          if (khongTuoi(f)) kq.chan = chanTuoi(f);
          else kq.lam = tuoiO(f, now, O_MOI_CAU).length;
          f.xp += kq.lam * XP_O; r.xp += kq.lam * XP_O;
        } else {
          const a = choAn(f, now, CON_MOI_CAU, h.CON, h.PHUT, h.heSoTai ? h.heSoTai(f, 'con') : 1, r.sl);
          kq.lam = a.ids.length; r.slDung += a.sl;
          f.xp += kq.lam * XP_CON; r.xp += kq.lam * XP_CON;
          if (kq.lam && h.suKien) h.suKien(f, 'choan', kq.lam); // cot truyen dem viec cho an nhu cach tung con
        }
        r.xong += kq.lam;
      }
      kq.tong = r.xong;
      kq.con = muc(f, r.loai, now);
      if (r.tl.length >= r.ds.length) {
        delete x.q;
        kq.ket = { loai: r.loai, dung: r.tl.filter(Boolean).length, so: r.ds.length, n: r.xong, xp: r.xp, sl: r.slDung, con: kq.con, luot: LUOT_NGAY - x.n };
      }
      await h.ghi(me, f);
      if (kq.lam || kq.ket) {
        kq.st = await h.trangThai(me, f);
        if (kq.st.lv > lvCu) kq.lenCap = kq.st.lv;
      }
      return kq;
    }));
  }));

  // bo do luot (dong bang giua chung): cac cau con lai khong tinh
  app.post('/api/farm/tuoihet/huy', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, h.lanLuot(me, async () => {
      const f = await h.doc(me);
      if (f.th && f.th.q) { delete f.th.q; await h.ghi(me, f); }
      return { ok: true };
    }));
  }));
}

module.exports = { gan, SO_CAU, O_MOI_CAU, CON_MOI_CAU, XP_O, XP_CON, LUOT_NGAY, CAN_TOI_THIEU, LE,
  _thu: { canTuoi, doiAn, soCau, tuoiO, choAn } };
