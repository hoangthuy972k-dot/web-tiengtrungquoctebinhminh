// "🏅 Giải đấu tuần" (/giai-dau) — 2026-12-15, co giao: "làm hết" (y tuong giu chan so 4).
// Diem = so ⭐ em kiem trong tuan (stars.week_stars — moi nguon sao: hoc bai, tro choi, nhiem vu…; tuan = vnWeekKey, thu Hai 00:00 gio VN).
// 4 hang: Đồng 铜 → Bạc 银 → Vàng 金 → Ngọc 玉. Tai khoan moi o hang Đồng.
//
// CHIA NHOM NHO (2026-12-24, y tuong giu chan so 7 — on dinh, khong doi trong tuan):
//  - Chi em co >= 1 ⭐ trong tuan moi duoc xep nhom. Moi lan co yeu cau (trang /giai-dau, /api/giai-dau/toi, tin tong ket tuan)
//    module quet bang sao (nho 30 giay); em nao co sao tuan nay ma chua co nhom thi xep vao nhom. Cac em moi cua cung 1 lan quet
//    xep theo thu tu co dinh (sao tuan truoc giam dan, roi ma tai khoan) -> cung du lieu thi cung ket qua.
//  - "Muc hoat dong" cua em = so ⭐ TUAN TRUOC (da chot, khong doi trong tuan): MUC_SAO chia 5 muc (0 · 1–59 · 60–199 · 200–499 · 500+).
//  - Nhom thuoc 1 hang, mang muc cua em tao nhom, 10–20 em (NHOM_MIN..NHOM_MAX). Xep vao nhom cung hang con cho:
//    cung muc -> muc ke ben (lech 1) -> nhom chua du NHOM_MIN em (muc gan nhat) -> khong thi tao nhom moi.
//    Cung muc / cung khoang cach: it nguoi hon truoc, roi nhom tao som hon.
//    Nhom cu (truoc 2026-12-24) khong co muc (chi co td = trinh do) van giu nguyen, chi nhan them em khi chua du NHOM_MIN.
//  - Da vao nhom thi o nhom do den het tuan (khong bi chuyen).
//  - Them 2 bang tren trang (KHONG co bang xep hang toan thoi gian):
//    "📈 Tiến bộ nhất tuần": em co sao ca tuan truoc, so sanh sao tuan nay voi CUNG KY tuan truoc (sao tuan truoc x so ngay da qua / 7).
//    "Điểm đội lớp": em da noi ten trong danh sach lop (roster.userId) -> diem doi = trung binh ⭐ tuan nay cua cac ban da noi ten.
//
// CHOT TUAN (luoi + 1 lan): yeu cau dau tien sau thu Hai 00:00 chot moi tuan cu chua chot (theo thu tu), co khoa trong tien trinh.
//  - Truoc khi chot: em co sao tuan do ma chua co nhom thi xep not (cung quy tac).
//  - So sao cua em = max(so sao doc tu bang sao, so ghi nho luc quet trong tuan) — de tuan chot tre van dung.
//  - Trong moi nhom (n em): len hang = SO_LEN em dau (n >= 20: 5; it hon: ceil(n/4)) va phai co >= LEN_TOI_THIEU ⭐;
//    xuong hang = SO_XUONG em cuoi (n >= 20: 5; it hon: floor(n/4)), khong trung voi nhom len. Hang Ngọc khong len, hang Đồng khong xuong.
//  - Em khong kiem ⭐ nao trong tuan: giu nguyen hang (khong phat em nghi).
//  - Ket qua luu cho tung em: kq = { w, hang, so, sao, di: 'len'|'xuong'|'giu', truoc, sau }.
//
// Luu tru: MySQL giai_dau_hs (user_id, tier, data JSON {t, kq}) + giai_dau_tuan (week, data JSON {nhom[], chot});
// khong co MySQL thi DATA_DIR/giai_dau.json { hs: {uid: {t, kq}}, tuan: {w: {...}} }. Giu 10 tuan gan nhat.
// Trang thai doc 1 lan vao bo nho (1 tien trinh Node), moi thay doi ghi thang xuong.
// Cho thong-bao.js (tin "📊 Tuần qua của em" sang thu Hai): o.giaiDau.dongTomTat(uid) -> 1 dong ngan ve ket qua giai dau.
// May local: NT_THU=1 -> POST /api/giai-dau/_gio { den: ISO } | { lech: ms } | {} de dat gio thu.
const path = require('path');

const NGAY_MS = 864e5;
const TUAN_MS = 7 * NGAY_MS;
const NHOM_MAX = 20;
const NHOM_MIN = 10;       // nhom chua du 10 em thi nhan ca em khac muc hoat dong (muc gan nhat truoc)
const MUC_SAO = [0, 1, 60, 200, 500]; // nguong ⭐ tuan truoc cua 5 muc hoat dong
const MUC_TEN = ['Mới vào tuần', 'Nhẹ nhàng', 'Đều đặn', 'Chăm chỉ', 'Rất chăm'];
const TIEN_BO_TOP = 10;
const LEN_TOI_DA = 5, XUONG_TOI_DA = 5;
const LEN_TOI_THIEU = 20;  // phai co it nhat 20 ⭐ trong tuan moi duoc len hang
const GIU_TUAN = 10;
const QUET_MS = 30 * 1000;
const HANG = [
  { k: 'dong', ten: 'Đồng', zh: '铜', py: 'tóng' },
  { k: 'bac', ten: 'Bạc', zh: '银', py: 'yín' },
  { k: 'vang', ten: 'Vàng', zh: '金', py: 'jīn' },
  { k: 'ngoc', ten: 'Ngọc', zh: '玉', py: 'yù' },
];
const TOP = HANG.length - 1;

const ngayCong = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * NGAY_MS).toISOString().slice(0, 10);
const nhanTuan = (w) => {
  const f = (k) => { const d = new Date(k + 'T00:00:00Z'); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
  return f(w) + ' – ' + f(ngayCong(w, 6));
};
// Trinh do cua 1 cap: so (HSK 1–2, YCT) / trung (HSK 3–4) / cao (HSK 5–6)
function trinhDo(cap) {
  const m = /hsk(\d)/i.exec(String(cap || ''));
  if (!m) return 'so';
  const n = Number(m[1]);
  return n <= 2 ? 'so' : n <= 4 ? 'trung' : 'cao';
}
// Muc hoat dong theo so ⭐ tuan truoc (0..4)
function mucCua(sao) {
  let m = 0;
  MUC_SAO.forEach((x, i) => { if (i > 0 && (sao || 0) >= x) m = i; });
  return m;
}
const soLen = (n) => Math.min(LEN_TOI_DA, n >= NHOM_MAX ? LEN_TOI_DA : Math.ceil(n / 4));
const soXuong = (n) => Math.min(XUONG_TOI_DA, n >= NHOM_MAX ? XUONG_TOI_DA : Math.floor(n / 4));

module.exports = function (app, o) {
  const FILE = path.join(o.DATA_DIR, 'giai_dau.json');
  let lech = 0;
  const bayGio = () => Date.now() + lech;
  const dauTuanMs = (w) => Date.parse(w + 'T00:00:00Z') - o.VN_OFFSET_MS;

  /* ---------------- luu tru ---------------- */
  let S = null; // { hs: {uid: {t, kq}}, tuan: {w: {nhom: [], chot: bool, luc}} }
  async function initTable() {
    if (!o.USE_DB) return;
    await o.db().query(
      'CREATE TABLE IF NOT EXISTS giai_dau_hs (' +
        'user_id VARCHAR(36) NOT NULL PRIMARY KEY, tier TINYINT NOT NULL DEFAULT 0, data TEXT NOT NULL, updated_ms BIGINT NOT NULL DEFAULT 0' +
      ')'
    );
    await o.db().query(
      'CREATE TABLE IF NOT EXISTS giai_dau_tuan (' +
        'week CHAR(10) NOT NULL PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL DEFAULT 0' +
      ')'
    );
  }
  let dangNap = null; // MySQL: 2 yeu cau ngay sau khi khoi dong dung chung 1 lan nap (khong de lan nap sau ghi de S)
  function nap() {
    if (S) return Promise.resolve(S);
    if (!dangNap) dangNap = napThat().finally(() => { dangNap = null; });
    return dangNap;
  }
  async function napThat() {
    if (S) return S;
    const moi = { hs: {}, tuan: {} };
    if (!o.USE_DB) {
      const f = o.readJsonFile(FILE) || {};
      moi.hs = f.hs || {};
      moi.tuan = f.tuan || {};
    } else {
      const [a] = await o.db().query('SELECT user_id, data FROM giai_dau_hs');
      a.forEach((r) => { try { moi.hs[r.user_id] = JSON.parse(r.data); } catch (e) { /* bo qua */ } });
      const [b] = await o.db().query('SELECT week, data FROM giai_dau_tuan ORDER BY week DESC LIMIT ?', [GIU_TUAN]);
      b.forEach((r) => { try { moi.tuan[String(r.week)] = JSON.parse(r.data); } catch (e) { /* bo qua */ } });
    }
    S = moi;
    return S;
  }
  function donTuanCu() {
    const han = ngayCong(o.vnWeekKey(bayGio()), -GIU_TUAN * 7);
    Object.keys(S.tuan).forEach((w) => { if (w < han) delete S.tuan[w]; });
  }
  // Ghi: danh sach em da doi + cac tuan da doi
  async function ghi(dsHs, dsTuan) {
    if (!o.USE_DB) {
      donTuanCu();
      o.writeJsonFile(FILE, { hs: S.hs, tuan: S.tuan });
      return;
    }
    const now = Date.now();
    for (const u of new Set(dsHs || [])) {
      const x = S.hs[u];
      if (!x) continue;
      await o.db().query(
        'INSERT INTO giai_dau_hs (user_id, tier, data, updated_ms) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE tier = VALUES(tier), data = VALUES(data), updated_ms = VALUES(updated_ms)',
        [u, x.t || 0, JSON.stringify(x), now]
      );
    }
    for (const w of new Set(dsTuan || [])) {
      if (!S.tuan[w]) continue;
      await o.db().query(
        'INSERT INTO giai_dau_tuan (week, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)',
        [w, JSON.stringify(S.tuan[w]), now]
      );
    }
  }

  // Moi thay doi trang thai chay lan luot (khoa trong tien trinh)
  let hang = Promise.resolve();
  function lanLuot(fn) {
    const p = hang.then(fn, fn);
    hang = p.catch(() => {});
    return p;
  }

  /* ---------------- sao trong tuan ---------------- */
  let quetNho = { t: 0, p: null };
  function docSao() {
    const now = Date.now();
    if (quetNho.p && now - quetNho.t < QUET_MS) return quetNho.p;
    const p = Promise.resolve().then(() => o.loadAllStars());
    quetNho = { t: now, p };
    p.catch(() => { if (quetNho.p === p) quetNho = { t: 0, p: null }; });
    return p;
  }
  const saoTuanCua = (s, w) => (!s ? 0 : s.week === w ? (s.weekStars || 0) : s.prevWeek === w ? (s.prevWeekStars || 0) : 0);

  const tierCua = (u) => (S.hs[u] ? S.hs[u].t || 0 : 0);
  function tuanRec(w) {
    if (!S.tuan[w]) S.tuan[w] = { nhom: [], chot: false, luc: Date.now() };
    return S.tuan[w];
  }
  function nhomCua(rec, u) {
    for (const g of rec.nhom) if (g.ds.indexOf(u) >= 0) return g;
    return null;
  }
  // So ⭐ tuan truoc lien ke cua em (bang sao, hoac ket qua giai dau da chot)
  function saoTuanTruoc(u, s, w) {
    const lw = o.vnWeekKey(dauTuanMs(w) - NGAY_MS);
    const kq = S.hs[u] && S.hs[u].kq;
    return Math.max(saoTuanCua(s, lw), kq && kq.w === lw ? kq.sao || 0 : 0);
  }
  const khoangMuc = (g, muc) => (g.muc == null ? 9 : Math.abs(g.muc - muc));
  function xepVao(rec, w, u, muc) {
    const t = tierCua(u);
    const cungHang = rec.nhom.filter((g) => g.t === t && g.ds.length < NHOM_MAX);
    // 1) cung muc · 2) muc ke ben (lech 1) · 3) nhom chua du NHOM_MIN em, muc gan nhat · 4) nhom moi
    const gan = (a, b) => khoangMuc(a, muc) - khoangMuc(b, muc) || a.ds.length - b.ds.length || a.so - b.so;
    let g = cungHang.filter((x) => khoangMuc(x, muc) <= 1).sort(gan)[0] || null;
    if (!g) g = cungHang.filter((x) => x.ds.length < NHOM_MIN).sort(gan)[0] || null;
    if (!g) {
      const so = rec.nhom.filter((x) => x.t === t).length + 1;
      g = { id: w + '-' + HANG[t].k + '-' + so, t, muc, so, ds: [], sao: {} };
      rec.nhom.push(g);
    }
    g.ds.push(u);
    g.sao[u] = g.sao[u] || 0;
    return g;
  }
  // Xep nhom cho moi em co sao tuan w ma chua co nhom + ghi nho so sao. Tra ve true neu co thay doi.
  async function capNhatTuan(w, all) {
    const rec = tuanRec(w);
    if (rec.chot) return false;
    let doi = false;
    const coSao = all.map((s) => ({ s, n: saoTuanCua(s, w), truoc: saoTuanTruoc(s.userId, s, w) })).filter((x) => x.n > 0)
      .sort((a, b) => b.truoc - a.truoc || String(a.s.userId).localeCompare(String(b.s.userId)));
    const daCo = {};
    rec.nhom.forEach((g) => g.ds.forEach((u) => { daCo[u] = g; }));
    for (const x of coSao) {
      const u = x.s.userId;
      let g = daCo[u];
      if (!g) {
        g = xepVao(rec, w, u, mucCua(x.truoc));
        g.truoc = g.truoc || {};
        g.truoc[u] = x.truoc; // sao tuan truoc luc vao nhom (bang Tien bo nhat tuan)
        daCo[u] = g; doi = true;
      }
      if ((g.sao[u] || 0) < x.n) { g.sao[u] = x.n; doi = true; }
    }
    return doi;
  }
  function xepHangNhom(g) {
    return g.ds.slice().sort((a, b) => (g.sao[b] || 0) - (g.sao[a] || 0) || g.ds.indexOf(a) - g.ds.indexOf(b));
  }
  // Chot tuan w (da het): len / xuong hang
  function chotTuan(w, hsDoi) {
    const rec = tuanRec(w);
    if (rec.chot) return;
    rec.nhom.forEach((g) => {
      const xep = xepHangNhom(g).filter((u) => (g.sao[u] || 0) > 0);
      const n = xep.length, nLen = soLen(n), nXuong = soXuong(n);
      xep.forEach((u, i) => {
        const truoc = g.t;
        let di = 'giu';
        if (i < nLen && truoc < TOP && (g.sao[u] || 0) >= LEN_TOI_THIEU) di = 'len';
        else if (i >= n - nXuong && i >= nLen && truoc > 0) di = 'xuong';
        const sau = di === 'len' ? truoc + 1 : di === 'xuong' ? truoc - 1 : truoc;
        S.hs[u] = { t: sau, kq: { w, hang: i + 1, so: n, sao: g.sao[u] || 0, di, truoc, sau } };
        hsDoi.push(u);
      });
    });
    rec.chot = true;
    rec.chotLuc = Date.now();
  }

  // Dua trang thai ve hien tai: chot cac tuan cu, xep nhom tuan nay. Tra ve { w, all }
  async function hienTai() {
    await nap();
    const all = await docSao();
    return lanLuot(async () => {
      const w = o.vnWeekKey(bayGio());
      const hsDoi = [], tuanDoi = [];
      const cu = Object.keys(S.tuan).filter((k) => k < w && !S.tuan[k].chot).sort();
      for (const k of cu) {
        // em co sao tuan k ma chua vao nhom (chua ai mo trang trong tuan do) -> xep not roi moi chot
        if (await capNhatTuan(k, all)) tuanDoi.push(k);
        chotTuan(k, hsDoi);
        tuanDoi.push(k);
      }
      // Tuan truoc lien ke chua tung co ban ghi (khong ai mo trang ca tuan) nhung co em kiem sao -> van tinh
      const lw = o.vnWeekKey(dauTuanMs(w) - NGAY_MS);
      if (!S.tuan[lw] && all.some((s) => saoTuanCua(s, lw) > 0) && Object.keys(S.tuan).length) {
        await capNhatTuan(lw, all);
        chotTuan(lw, hsDoi);
        tuanDoi.push(lw);
      }
      if (await capNhatTuan(w, all)) tuanDoi.push(w);
      if (hsDoi.length || tuanDoi.length) await ghi(hsDoi, tuanDoi);
      return { w, all };
    });
  }

  /* ---------------- du lieu cho 1 em ---------------- */
  function tomTatEm(u, w) {
    const rec = S.tuan[w];
    const t = tierCua(u);
    const g = rec ? nhomCua(rec, u) : null;
    const kq = S.hs[u] && S.hs[u].kq && S.hs[u].kq.w === o.vnWeekKey(dauTuanMs(w) - NGAY_MS) ? S.hs[u].kq : null;
    const out = { tier: HANG[t].k, tierSo: t, tierTen: HANG[t].ten, hang: 0, soNguoi: 0, saoTuan: 0, canLen: LEN_TOI_THIEU, ketQuaTuanTruoc: null };
    if (kq) out.ketQuaTuanTruoc = { tuan: kq.w, hang: kq.hang, soNguoi: kq.so, sao: kq.sao, di: kq.di, truoc: HANG[kq.truoc].ten, sau: HANG[kq.sau].ten, sauK: HANG[kq.sau].k };
    if (!g) return { out, g: null };
    const xep = xepHangNhom(g);
    const i = xep.indexOf(u);
    out.hang = i + 1;
    out.soNguoi = xep.length;
    out.saoTuan = g.sao[u] || 0;
    if (t >= TOP) out.canLen = 0;
    else {
      const nLen = Math.max(1, soLen(Math.max(xep.length, 1)));
      // Can vuot em thu nLen (neu em chua o trong nhom len) va du LEN_TOI_THIEU
      const moc = i < nLen ? 0 : (g.sao[xep[nLen - 1]] || 0) + 1 - out.saoTuan;
      out.canLen = Math.max(0, moc, LEN_TOI_THIEU - out.saoTuan);
    }
    return { out, g, xep };
  }

  // Cho thong-bao.js: 1 dong ngan ket qua tuan truoc (hoac '')
  async function dongTomTat(u) {
    try {
      const { w } = await hienTai();
      const { out } = tomTatEm(u, w);
      const k = out.ketQuaTuanTruoc;
      if (!k) return '';
      if (k.di === 'len') return '🏅 Lên hạng ' + k.sau + '!';
      if (k.di === 'xuong') return '🏅 Hạng ' + k.sau + ' tuần này — cố lên nhé!';
      return '🏅 Giữ hạng ' + k.sau + ' (hạng ' + k.hang + '/' + k.soNguoi + ').';
    } catch (e) { console.error('Giai dau: tom tat loi —', e.message); return ''; }
  }
  o.giaiDau = { dongTomTat, HANG };

  /* ---------------- API ---------------- */
  const R = '/api/giai-dau';
  const luat = { nhomMin: NHOM_MIN, nhomMax: NHOM_MAX, mucSao: MUC_SAO, mucTen: MUC_TEN, lenToiDa: LEN_TOI_DA, xuongToiDa: XUONG_TOI_DA, lenToiThieu: LEN_TOI_THIEU, hang: HANG };
  // Cho trang tong Vui hoc
  app.get(R + '/toi', o.requireAuth, o.asyncRoute(async (req, res) => {
    const { w } = await hienTai();
    res.json(tomTatEm(req.user.id, w).out);
  }));
  // Trang /giai-dau
  // 📈 Tien bo nhat tuan: moi em trong cac nhom tuan w co sao tuan truoc > 0.
  // tang = sao tuan nay - sao CUNG KY tuan truoc (sao tuan truoc x so ngay da qua / 7, lam tron).
  function bangTienBo(w, all, me, ten, tenMe) {
    const rec = S.tuan[w];
    if (!rec) return null;
    const saoCua = {};
    all.forEach((s) => { saoCua[s.userId] = s; });
    const soNgay = Math.min(7, Math.max(1, Math.floor((bayGio() - dauTuanMs(w)) / NGAY_MS) + 1));
    const ds = [];
    rec.nhom.forEach((g) => g.ds.forEach((u) => {
      const s = saoCua[u];
      const truoc = g.truoc && g.truoc[u] != null ? g.truoc[u] : saoTuanTruoc(u, s, w);
      if (!(truoc > 0)) return;
      const nay = Math.max(g.sao[u] || 0, saoTuanCua(s, w));
      const cungKy = Math.round((truoc * soNgay) / 7);
      ds.push({ u, nay, cungKy, tang: nay - cungKy });
    }));
    ds.sort((a, b) => b.tang - a.tang || b.nay - a.nay || String(a.u).localeCompare(String(b.u)));
    const dong = (x, i) => ({ hang: i + 1, ten: ten[x.u] || (x.u === me ? tenMe : '') || 'Bạn học', tang: x.tang, nay: x.nay, cungKy: x.cungKy, la: x.u === me });
    const iMe = ds.findIndex((x) => x.u === me);
    return {
      soNgay,
      rows: ds.filter((x) => x.tang > 0).slice(0, TIEN_BO_TOP).map(dong),
      em: iMe >= 0 ? dong(ds[iMe], iMe) : null,
    };
  }
  // Diem doi lop: chi em da noi ten trong danh sach lop (roster.userId). Diem doi = trung binh ⭐ tuan nay / ban da noi ten.
  async function bangDoiLop(w, all, me) {
    if (!o.loadClassState) return null;
    const st = await o.loadClassState();
    const roster = st.roster || [];
    const cuaEm = roster.find((r) => r.userId === me);
    if (!cuaEm) return null;
    const saoCua = {};
    all.forEach((s) => { saoCua[s.userId] = saoTuanCua(s, w); });
    const lop = {};
    roster.forEach((r) => {
      if (!r.userId) return;
      const l = lop[r.classId] || (lop[r.classId] = { so: 0, tong: 0, hoc: 0, em: 0 });
      const n = saoCua[r.userId] || 0;
      l.so++; l.tong += n; if (n > 0) l.hoc++;
      if (r.userId === me) l.em = n;
    });
    const ds = (st.classes || []).filter((c) => lop[c.id] && (lop[c.id].so >= 2 || c.id === cuaEm.classId)).map((c) => {
      const l = lop[c.id];
      return { ten: c.name || 'Lớp', tb: Math.round(l.tong / l.so), tong: l.tong, so: l.so, hoc: l.hoc, la: c.id === cuaEm.classId, em: c.id === cuaEm.classId ? l.em : undefined };
    }).sort((a, b) => b.tb - a.tb || b.hoc - a.hoc || a.ten.localeCompare(b.ten));
    ds.forEach((x, i) => { x.hang = i + 1; });
    return { ds };
  }

  app.get(R, o.requireAuth, o.asyncRoute(async (req, res) => {
    const me = req.user.id;
    const { w, all } = await hienTai();
    const { out, g, xep } = tomTatEm(me, w);
    const conGiay = Math.max(0, Math.round((dauTuanMs(w) + TUAN_MS - bayGio()) / 1000));
    const ten = await o.loadUserNames();
    let nhom = null;
    if (g) {
      const n = xep.length, nLen = soLen(n), nXuong = soXuong(n);
      nhom = {
        so: g.so, trinhDo: g.td, muc: g.muc == null ? null : g.muc, mucTen: g.muc == null ? '' : MUC_TEN[g.muc], soLen: g.t < TOP ? nLen : 0, soXuong: g.t > 0 ? nXuong : 0,
        rows: xep.map((u, i) => ({
          hang: i + 1,
          ten: ten[u] || (u === me ? req.user.name : '') || 'Bạn học',
          sao: g.sao[u] || 0,
          la: u === me,
          vung: g.t < TOP && i < nLen && (g.sao[u] || 0) >= LEN_TOI_THIEU ? 'len' : (g.t > 0 && i >= n - nXuong && i >= nLen ? 'xuong' : ''),
        })),
      };
    }
    const tienBo = bangTienBo(w, all, me, ten, req.user.name);
    let doiLop = null;
    try { doiLop = await bangDoiLop(w, all, me); } catch (e) { console.error('Giai dau: diem doi lop loi —', e.message); }
    res.json(Object.assign({ tuan: w, nhanTuan: nhanTuan(w), conGiay, luat, nhom, tienBo, doiLop }, out));
  }));

  if (process.env.NT_THU === '1') {
    app.post(R + '/_gio', o.requireAuth, o.asyncRoute(async (req, res) => {
      const b = req.body || {};
      lech = b.den ? Date.parse(b.den) - Date.now() : Number(b.lech) || 0;
      if (!Number.isFinite(lech)) lech = 0;
      res.json({ ok: true, bayGio: new Date(bayGio()).toISOString(), tuan: o.vnWeekKey(bayGio()) });
    }));
  }

  return {
    initTable,
    _thu: { datLech: (ms) => { lech = ms; quetNho = { t: 0, p: null }; }, hienTai, tomTatEm, trangThai: () => S, xoaNho: () => { S = null; quetNho = { t: 0, p: null }; } },
  };
};
module.exports.HANG = HANG;
module.exports.trinhDo = trinhDo;
module.exports.mucCua = mucCua;
