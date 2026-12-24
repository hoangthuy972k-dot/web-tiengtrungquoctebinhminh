// "📈 Giữ chân" (tab o /admin): hoc sinh co quay lai khong, dang nghi bao lau, bo do o buoc nao cua bai hoc.
// Chi so tong hop — KHONG tra ten hay ma tai khoan nao. Chi giao vien (requireAdmin).
// GET /api/admin/giu-chan[?moi=1 bo qua bo nho 5 phut]
//
// "Ngay co hoc" cua 1 tai khoan (gio VN) = hop cua:
//  - scores.studyDays      : ngay em co hoc (client gui khi dong bo diem)
//  - daily_points.day      : ngay co cau dung moi (file JSON chi giu 14 ngay; MySQL doc 120 ngay gan nhat)
//  - part_done first/last  : ngay lam 1 phan bai lan dau / lan gan nhat
//  - stars.day             : ngay gan nhat em co hoat dong tinh sao
// Khach (khong dang nhap) khong duoc tinh: tien do cua khach chi nam trong trinh duyet.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

module.exports = function (app, o) {
  const NGAY = 864e5;
  const NHO_MS = 5 * 60 * 1000;
  const SO_TUAN = 8;
  const PUBLIC_DIR = path.join(__dirname, 'public');

  // Buoc lo trinh (giong app.js PATH_STEPS). HSK 5–6: phan Noi o "Luyen them"; buoc Luyen viet / Ke lai
  // (HSK 4 3.0, HSK 5–6) chua duoc may chu ghi vao part_done nen khong dem duoc.
  const TEN_BUOC = { warmup: 'Khởi động', vocab: 'Từ mới', dialog: 'Hội thoại', grammar: 'Ngữ pháp', game: 'Luyện tập', speak: 'Luyện nói', final: 'Kiểm tra cuối bài' };
  const BUOC_CHUNG = ['warmup', 'vocab', 'dialog', 'grammar', 'game', 'speak', 'final'];
  const BUOC_CAO = ['warmup', 'vocab', 'dialog', 'grammar', 'game', 'final'];
  const NHOM = [
    { k: 'v3', ten: 'HSK 3.0 (giáo trình mới)', cap: ['hsk1v3', 'hsk2v3', 'hsk3v3', 'hsk4v3'] },
    { k: 'cao', ten: 'HSK 4 – 6 nâng cao', cap: ['hsk4', 'hsk5', 'hsk6', 'dingshi'] },
    { k: 'cu', ten: 'Giáo trình cũ (HSK 1 – 3)', cap: ['hsk1', 'hsk2', 'hsk3'] },
    { k: 'yct', ten: 'YCT thiếu nhi', cap: ['yct'] },
  ];
  const nhomCuaCap = {};
  NHOM.forEach((n) => n.cap.forEach((c) => { nhomCuaCap[c] = n.k; }));

  // Muc luc bai: url -> ma cap
  const CAP_BAI = (() => {
    const theoUrl = {};
    try {
      const d = vm.runInNewContext(
        fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'data.js'), 'utf8') + '\n;({ lessons: APP_DATA.lessons })',
        {}, { timeout: 2000 }
      );
      Object.keys(d.lessons || {}).forEach((lv) => (d.lessons[lv] || []).forEach((b) => {
        if (b && b.fullPageUrl) theoUrl[b.fullPageUrl] = lv;
      }));
    } catch (err) { console.error('Giu chan: khong doc duoc muc luc bai —', err.message); }
    return theoUrl;
  })();
  const buocCuaCap = (cap) => (cap === 'hsk5' || cap === 'hsk6' || cap === 'dingshi' ? BUOC_CAO : BUOC_CHUNG);

  const LA_NGAY = /^\d{4}-\d{2}-\d{2}$/;
  const congNgay = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * NGAY).toISOString().slice(0, 10);
  const cachNgay = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / NGAY); // b - a
  const ngayCuaMs = (ms) => (Number(ms) > 0 ? o.vnDayKey(Number(ms)) : null);
  function nhanTuan(t) {
    const f = (k) => Number(k.slice(8, 10)) + '/' + Number(k.slice(5, 7));
    return f(t) + ' – ' + f(congNgay(t, 6));
  }
  const an = (p) => Promise.resolve().then(p).catch((e) => { console.error('Giu chan:', e.message); return null; });

  // ---------- Doc du lieu (ca MySQL lan file JSON) ----------
  async function docTaiKhoan() { // [{ id, ngay }] ngay = ngay tao tai khoan (gio VN)
    let ds;
    if (!o.USE_DB) ds = (o.readJsonFile(path.join(o.DATA_DIR, 'users.json')) || []).map((u) => ({ id: u.id, tao: u.createdAt }));
    else {
      const [rows] = await o.db().query('SELECT id, created_at FROM users');
      ds = rows.map((r) => ({ id: r.id, tao: r.created_at }));
    }
    return ds.filter((u) => u && u.id).map((u) => {
      const ms = u.tao instanceof Date ? u.tao.getTime() : Date.parse(u.tao);
      return { id: u.id, ngay: Number.isFinite(ms) ? o.vnDayKey(ms) : null };
    });
  }
  async function docNgayHoc() { // [[uid, [ngay...]]]
    if (!o.USE_DB) {
      const all = o.readJsonFile(path.join(o.DATA_DIR, 'scores.json')) || {};
      return Object.keys(all).map((uid) => [uid, (all[uid] && all[uid].studyDays) || []]);
    }
    const [rows] = await o.db().query('SELECT user_id, study_days FROM scores');
    return rows.map((r) => {
      let d = [];
      try { d = JSON.parse(r.study_days || '[]'); } catch (e) { d = []; }
      return [r.user_id, d];
    });
  }
  async function docDiemNgay(tu) { // [[uid, ngay]]
    const out = [];
    if (!o.USE_DB) {
      const all = o.readJsonFile(path.join(o.DATA_DIR, 'daily_points.json')) || {};
      Object.keys(all).forEach((ngay) => Object.keys(all[ngay] || {}).forEach((uid) => out.push([uid, ngay])));
      return out;
    }
    const [rows] = await o.db().query('SELECT user_id, day FROM daily_points WHERE day >= ?', [tu]);
    rows.forEach((r) => out.push([r.user_id, String(r.day)]));
    return out;
  }
  async function docSao() { // [[uid, ngay]]
    if (!o.USE_DB) {
      const all = o.readJsonFile(path.join(o.DATA_DIR, 'stars.json')) || {};
      return Object.keys(all).map((uid) => [uid, all[uid] && all[uid].day]);
    }
    const [rows] = await o.db().query("SELECT user_id, day FROM stars WHERE day IS NOT NULL AND day <> ''");
    return rows.map((r) => [r.user_id, String(r.day)]);
  }

  // ---------- Tong hop ----------
  async function tongHop() {
    const now = Date.now();
    const homNay = o.vnDayKey(now);
    const [tks, ngayHoc, diemNgay, sao, partDone, lopSt] = await Promise.all([
      docTaiKhoan(),
      an(docNgayHoc),
      an(() => docDiemNgay(congNgay(homNay, -120))),
      an(docSao),
      an(() => o.loadPartDone()),
      an(() => o.loadClassState()),
    ]);
    const coTk = new Map(tks.map((u) => [u.id, u]));
    const ngayCua = new Map(); // uid -> Set ngay
    const them = (uid, ngay) => {
      if (!coTk.has(uid) || typeof ngay !== 'string' || !LA_NGAY.test(ngay) || ngay > homNay) return;
      let s = ngayCua.get(uid);
      if (!s) ngayCua.set(uid, (s = new Set()));
      s.add(ngay);
    };
    (ngayHoc || []).forEach(([uid, ds]) => (Array.isArray(ds) ? ds : []).forEach((d) => them(uid, d)));
    (diemNgay || []).forEach(([uid, d]) => them(uid, d));
    (sao || []).forEach(([uid, d]) => them(uid, d));
    const pd = partDone || {};
    Object.keys(pd).forEach((uid) => Object.keys(pd[uid] || {}).forEach((url) => {
      const ps = pd[uid][url] || {};
      Object.keys(ps).forEach((p) => { them(uid, ngayCuaMs(ps[p] && ps[p].firstMs)); them(uid, ngayCuaMs(ps[p] && ps[p].lastMs)); });
    }));

    // 1) Tai khoan moi theo tuan + ti le quay lai
    const tuanNay = o.vnWeekKey(now);
    const tuans = [];
    for (let i = 0; i < SO_TUAN; i++) tuans.push(congNgay(tuanNay, -7 * i));
    const nhomTuan = {};
    tuans.forEach((t) => { nhomTuan[t] = { tuan: t, nhan: nhanTuan(t), moi: 0, hocNgay: 0, d1Du: 0, d1: 0, d7Du: 0, d7: 0 }; });
    tks.forEach((u) => {
      if (!u.ngay) return;
      const t = o.vnWeekKey(Date.parse(u.ngay + 'T12:00:00Z') - o.VN_OFFSET_MS);
      const g = nhomTuan[t];
      if (!g) return;
      const s = ngayCua.get(u.id) || new Set();
      g.moi++;
      if (s.has(u.ngay)) g.hocNgay++;
      const mai = congNgay(u.ngay, 1);
      if (mai < homNay) { // ngay hom sau da troi qua het
        g.d1Du++;
        if (s.has(mai)) g.d1++;
      }
      if (congNgay(u.ngay, 13) < homNay) { // ca tuan thu hai (ngay 7–13 sau khi tao) da troi qua
        g.d7Du++;
        for (let k = 7; k <= 13; k++) if (s.has(congNgay(u.ngay, k))) { g.d7++; break; }
      }
    });

    // 2) Dang hoc / dang nghi
    const trangThai = { tong: tks.length, hoc7: 0, hoc30: 0, nghi12: 0, nghi36: 0, nghi729: 0, nghi30: 0, chuaHoc: 0 };
    tks.forEach((u) => {
      const s = ngayCua.get(u.id);
      if (!s || !s.size) { trangThai.chuaHoc++; return; }
      let cuoi = '';
      s.forEach((d) => { if (d > cuoi) cuoi = d; });
      const nghi = cachNgay(cuoi, homNay);
      if (nghi <= 6) trangThai.hoc7++;
      if (nghi <= 29) trangThai.hoc30++;
      if (nghi >= 1 && nghi <= 2) trangThai.nghi12++;
      else if (nghi >= 3 && nghi <= 6) trangThai.nghi36++;
      else if (nghi >= 7 && nghi <= 29) trangThai.nghi729++;
      else if (nghi >= 30) trangThai.nghi30++;
    });

    // 3) Buoc nao bi bo: dem "luot hoc bai" (1 tai khoan x 1 bai da lam it nhat 1 buoc cua lo trinh).
    // Bai khong co 1 buoc (vd bai mo dau khong co Ngu phap / Khoi dong) thi buoc do khong tinh cho bai do:
    // buoc "co" o 1 bai = co it nhat 1 tai khoan da lam buoc do o bai ay.
    const buocCoTrongBai = {}; // url -> Set buoc
    Object.keys(pd).forEach((uid) => {
      if (!coTk.has(uid)) return;
      Object.keys(pd[uid] || {}).forEach((url) => {
        const cap = CAP_BAI[url];
        if (!cap) return;
        const ds = buocCuaCap(cap);
        Object.keys(pd[uid][url] || {}).forEach((p) => {
          if (ds.indexOf(p) < 0) return;
          (buocCoTrongBai[url] = buocCoTrongBai[url] || new Set()).add(p);
        });
      });
    });
    const pheu = {}; // nhom -> { luot, tk:Set, buoc:{ k: { co, lam } } }
    const moiPheu = () => ({ luot: 0, tk: new Set(), buoc: {}, cuoi: {} });
    // cuoiK = buoc xa nhat lot hoc bai nay da lam (theo thu tu lo trinh) -> "dung han" sau buoc do
    const vaoPheu = (f, uid, coBuoc, daLam, cuoiK) => {
      f.luot++;
      f.tk.add(uid);
      if (cuoiK) f.cuoi[cuoiK] = (f.cuoi[cuoiK] || 0) + 1;
      coBuoc.forEach((b) => {
        const x = f.buoc[b] || (f.buoc[b] = { co: 0, lam: 0 });
        x.co++;
        if (daLam.has(b)) x.lam++;
      });
    };
    Object.keys(pd).forEach((uid) => {
      if (!coTk.has(uid)) return;
      Object.keys(pd[uid] || {}).forEach((url) => {
        const cap = CAP_BAI[url];
        const coBuoc = buocCoTrongBai[url];
        if (!cap || !coBuoc) return;
        const daLam = new Set(Object.keys(pd[uid][url] || {}).filter((p) => coBuoc.has(p)));
        if (!daLam.size) return;
        const nk = nhomCuaCap[cap] || 'khac';
        const thuTuBai = buocCuaCap(cap).filter((b) => coBuoc.has(b));
        let cuoiK = '';
        thuTuBai.forEach((b) => { if (daLam.has(b)) cuoiK = b; });
        vaoPheu(pheu[nk] || (pheu[nk] = moiPheu()), uid, coBuoc, daLam, cuoiK);
        vaoPheu(pheu.tatCa || (pheu.tatCa = moiPheu()), uid, coBuoc, daLam, cuoiK);
      });
    });
    function raPheu(k, ten, f) {
      if (!f || !f.luot) return null;
      const thuTu = k === 'cao' ? BUOC_CAO : BUOC_CHUNG;
      const buoc = thuTu.filter((b) => f.buoc[b] && f.buoc[b].co).map((b) => ({
        k: b, ten: TEN_BUOC[b], co: f.buoc[b].co, lam: f.buoc[b].lam, pt: Math.round(100 * f.buoc[b].lam / f.buoc[b].co),
      }));
      // Cho rot manh nhat giua 2 buoc lien nhau (chi xet khi buoc truoc co it nhat 3 luot de khoi nhieu)
      let rot = null;
      for (let i = 1; i < buoc.length; i++) {
        const a = buoc[i - 1], b = buoc[i];
        if (a.co < 3) continue;
        const giam = a.pt - b.pt;
        if (giam >= 10 && (!rot || giam > rot.giam)) rot = { sau: a.ten, toi: b.ten, tu: a.pt, con: b.pt, giam };
      }
      // Buoc bi BO QUA (2026-12-16): it em lam buoc nay nhung nhieu em van lam buoc sau -> khong phai "dung", ma la nhay qua
      let boQua = null;
      for (let i = 0; i < buoc.length - 1; i++) {
        const a = buoc[i];
        if (a.co < 3) continue;
        let sau = null;
        for (let j = i + 1; j < buoc.length; j++) if (buoc[j].co >= 3 && (!sau || buoc[j].pt > sau.pt)) sau = buoc[j];
        if (sau && sau.pt - a.pt >= 15 && (!boQua || sau.pt - a.pt > boQua.giam)) boQua = { ten: a.ten, pt: a.pt, sau: sau.ten, ptSau: sau.pt, giam: sau.pt - a.pt };
      }
      // "dung sau Luyen tap" thuc ra la bo qua Luyen noi -> tim cho rot that, bo qua buoc bi nhay qua
      if (rot && boQua && rot.toi === boQua.ten) {
        rot = null;
        const ds = buoc.filter((x) => x.ten !== boQua.ten);
        for (let i = 1; i < ds.length; i++) {
          const x = ds[i - 1], y = ds[i];
          if (x.co < 3) continue;
          const giam = x.pt - y.pt;
          if (giam >= 10 && (!rot || giam > rot.giam)) rot = { sau: x.ten, toi: y.ten, tu: x.pt, con: y.pt, giam };
        }
      }
      // Diem dung that: lot hoc bai dung han sau buoc nao (khong lam buoc nao phia sau nua); buoc cuoi = lam het bai
      const cuoiCung = buoc.length ? buoc[buoc.length - 1].k : '';
      const dung = buoc.filter((b) => b.k !== cuoiCung && f.cuoi[b.k]).map((b) => ({ ten: b.ten, pt: Math.round(100 * f.cuoi[b.k] / f.luot) }))
        .filter((x) => x.pt >= 8).sort((a, b) => b.pt - a.pt).slice(0, 3);
      const xongBai = cuoiCung ? Math.round(100 * (f.cuoi[cuoiCung] || 0) / f.luot) : 0;
      return { k, ten, luot: f.luot, tk: f.tk.size, buoc, rot, boQua, dung, xongBai };
    }
    const pheuDs = [raPheu('tatCa', 'Tất cả các cấp', pheu.tatCa)]
      .concat(NHOM.map((n) => raPheu(n.k, n.ten, pheu[n.k])))
      .filter(Boolean);

    return {
      homNay, taoLuc: now,
      tuans: tuans.map((t) => nhomTuan[t]),
      trangThai,
      pheu: pheuDs,
      bangDo: bangDo(tks, ngayCua, lopSt, homNay, now),
    };
  }

  // ---------- Bang do giu chan (2026-12-24) ----------
  // Cach tinh giong so lieu nganh (OneSignal 2024): "Ngay N" = em co hoc DUNG ngay thu N sau hom tao tai khoan.
  // Moi so chia 2 nhom: hoc sinh lop (co trong 1 lop / danh sach lop cua co) va tu hoc. Khong tra ten / ma ai.
  const SO_TUAN_DO = 10;
  const MOC = [1, 7, 30];
  function bangDo(tks, ngayCua, lopSt, homNay, now) {
    const lop = new Set();
    const st = lopSt || {};
    Object.keys(st.members || {}).forEach((uid) => { if (st.members[uid]) lop.add(uid); });
    (st.roster || []).forEach((r) => { if (r && r.userId) lop.add(r.userId); });
    const nhomCua = (uid) => (lop.has(uid) ? 'lop' : 'tu');
    const moiO = () => ({ lop: { co: 0, du: 0 }, tu: { co: 0, du: 0 } });

    // 1) Theo tuan tao tai khoan: ngay 1 / 7 / 30
    const tuanNay = o.vnWeekKey(now);
    const tuans = [];
    for (let i = 0; i < SO_TUAN_DO; i++) tuans.push(congNgay(tuanNay, -7 * i));
    const theoTuan = {};
    tuans.forEach((t) => { theoTuan[t] = { tuan: t, nhan: nhanTuan(t), moi: { lop: 0, tu: 0 }, moc: MOC.map(moiO) }; });
    const cong = { moi: { lop: 0, tu: 0 }, moc: MOC.map(moiO) }; // cong ca SO_TUAN_DO tuan
    tks.forEach((u) => {
      if (!u.ngay) return;
      const g = theoTuan[o.vnWeekKey(Date.parse(u.ngay + 'T12:00:00Z') - o.VN_OFFSET_MS)];
      if (!g) return;
      const n = nhomCua(u.id), s = ngayCua.get(u.id) || new Set();
      g.moi[n]++; cong.moi[n]++;
      MOC.forEach((m, i) => {
        const k = congNgay(u.ngay, m);
        if (k >= homNay) return; // ngay do chua troi qua het -> chua tinh
        [g.moc[i][n], cong.moc[i][n]].forEach((x) => { x.du++; if (s.has(k)) x.co++; });
      });
    });

    // 2) Kieu CURR theo tuan: em hoc ca 2 tuan truoc -> tuan nay con hoc khong
    const tuanCua = (k) => o.vnWeekKey(Date.parse(k + 'T12:00:00Z') - o.VN_OFFSET_MS);
    const tuanHoc = new Map(); // uid -> Set tuan
    ngayCua.forEach((s, uid) => {
      const w = new Set();
      s.forEach((k) => w.add(tuanCua(k)));
      tuanHoc.set(uid, w);
    });
    const curr = [];
    for (let i = 0; i < 6; i++) {
      const t = congNgay(tuanNay, -7 * i), t1 = congNgay(t, -7), t2 = congNgay(t, -14);
      const x = { tuan: t, nhan: nhanTuan(t), dangDo: i === 0, lop: { co: 0, du: 0 }, tu: { co: 0, du: 0 } };
      tuanHoc.forEach((w, uid) => {
        if (!w.has(t1) || !w.has(t2)) return;
        const n = x[nhomCua(uid)];
        n.du++;
        if (w.has(t)) n.co++;
      });
      curr.push(x);
    }
    return {
      moc: MOC,
      soLop: tks.filter((u) => lop.has(u.id)).length,
      soTu: tks.filter((u) => !lop.has(u.id)).length,
      tuans: tuans.map((t) => theoTuan[t]),
      cong,
      curr,
      nganh: { nguon: 'OneSignal 2024 — ứng dụng giáo dục, trung bình', moc: [27.5, 17.8, 8] },
    };
  }

  let nho = null;
  app.get('/api/admin/giu-chan', o.requireAdmin, o.asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (nho && Date.now() - nho.t < NHO_MS && req.query.moi !== '1') return res.json(Object.assign({ nho: true }, nho.data));
    const data = await tongHop();
    nho = { t: Date.now(), data };
    res.json(data);
  }));

  return { initTable: async () => {} };
};
