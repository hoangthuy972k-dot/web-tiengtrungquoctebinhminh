'use strict';
// "🔥 Chuỗi nhóm" (2026-12-24, y tuong giu chan so 8: chuoi doi / chuoi nhom trong lop).
//  - 2–5 ban giu CHUNG 1 chuoi: ngay nao CA NHOM deu hoc (1 viec nho la du) thi chuoi +1. Ngay "da hoc" dung lai cach danh dau
//    ngay hoc san co cua web: scores.studyDays (client gui khi dong bo) + sao hoc trong ngay (giong thong-bao.js daHoc:
//    gio hoc / cau dung / tro choi / nhiem vu / >= 2 phut hoc; chi mo web thi KHONG tinh). Moi lan luu sao (su kien 'sao' cua
//    server.js) em nao trong nhom co hoc thi ghi ngay do vao nhom -> khong mat ngay du may chu khong ai mo trang.
//  - Hoc sinh lop cua co (DA NOI TEN trong danh sach lop: roster.userId) tao nhom o /lop-hoc -> duoc ma 6 ky tu, gui cho ban
//    CUNG LOP nhap ma de vao. Nguoi tu hoc (chua o lop nao) bat "Ghép đôi" -> may ghep voi 1 nguoi tu hoc khac dang cho
//    (uu tien cung trinh do so / trung / cao, roi ai cho lau hon) thanh nhom 2 nguoi. Ten ban ghep chi hien ten goi (chu cuoi).
//  - Moi tuan 1 nhiem vu chung (chon co dinh theo ma nhom + tuan): ca nhom on N tu (so tu co lich on cap nhat trong tuan,
//    scores.srs[].at) · ca nhom kiem N ⭐ (sao tuan) · ca nhom cung hoc N ngay. Xong thi hien "hoàn thành" — khong cong sao,
//    khong huy hieu (khong them phan thuong moi).
//  - Chuoi tinh tu ngay tao nhom; chi tinh ngay nhom co >= 2 ban (ban vao nhom tu ngay D thi tinh tu ngay D).
//    Ngay cu hon 3 ngay chot 1 lan (luoi: khi co yeu cau) -> chuoi goc, ky luc; 3 ngay gan nhat tinh lai moi lan (may khac dong bo
//    ngay hoc tre van kip). Gay chuoi thi KHONG hien "mất X ngày", chi moi bat dau lai.
//  - KHONG gui thong bao moi (gioi han 3 tin/ngay + gio yen 21:30–06:30 cua thong-bao.js giu nguyen). Cho thong-bao.js dung
//    neu muon: o.chuoiNhom.dongNhac(uid) -> 1 dong ngan ('' neu khong co nhom / ca nhom da hoc).
// Luu tru: MySQL chuoi_nhom (id, data JSON, updated_ms) — dong id '_cho' = danh sach cho ghep doi;
//   khong co MySQL thi DATA_DIR/chuoi_nhom.json { nhom: {id: {...}}, cho: [] }.
const path = require('path');
const crypto = require('crypto');

const NGAY_MS = 864e5;
const TV_MIN = 2, TV_MAX = 5;
const CHO_HAN_NGAY = 14;      // dang ky ghep doi qua 14 ngay chua co ban thi bo
const GIU_NGAY = 40;          // ngay hoc / ngay ca nhom du giu 40 ngay gan nhat
const NHO_MS = 60 * 1000;     // doc lai so lieu hoc cua thanh vien toi da 1 lan / phut / nhom
const MA_CHU = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const MA_RE = /^[A-Z2-9]{6}$/;
const ID_RE = /^[a-f0-9]{10}$/;
const NV = [
  { k: 'tu', moi: 50, don: 'từ', ten: (n) => 'Cả nhóm ôn ' + n + ' từ', goi: 'Mỗi lần ôn từ trong "Ôn hôm nay" hay Sổ từ đều được tính.' },
  { k: 'sao', moi: 150, don: '⭐', ten: (n) => 'Cả nhóm kiếm ' + n + ' ⭐', goi: '⭐ từ học bài, ôn từ, nhiệm vụ, trò chơi đều được cộng chung.' },
  { k: 'ngay', moi: 0, don: 'ngày', ten: (n) => 'Cả nhóm cùng học ' + n + ' ngày', goi: 'Ngày nào mọi bạn đều học (1 việc nhỏ là đủ) thì được tính 1 ngày.' },
];
const NV_NGAY = 4;

const ngayCong = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * NGAY_MS).toISOString().slice(0, 10);
const bam = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
function trinhDo(cap) {
  const m = /hsk(\d)/i.exec(String(cap || ''));
  if (!m) return 'so';
  const n = Number(m[1]);
  return n <= 2 ? 'so' : n <= 4 ? 'trung' : 'cao';
}
// Hom do em da hoc chua theo bang sao (giong thong-bao.js daHoc)
function daHocSao(s, day) {
  if (!s || s.day !== day) return false;
  return (s.dayStars || 0) > 0 || (s.dayAnswer || 0) > 0 || (s.dayGame || 0) > 0 || !!s.dayTasks || (s.daySec || 0) >= 120;
}
const tenGoi = (ten) => { const p = String(ten || '').trim().split(/\s+/); return p[p.length - 1] || 'Bạn học'; };

module.exports = function (app, o) {
  const FILE = path.join(o.DATA_DIR, 'chuoi_nhom.json');
  let S = null; // { nhom: {id: g}, cho: [{u, luc, td}] }
  const cua = {}; // uid -> id nhom (dung lai moi lan nap / doi)
  const nhoLuc = {}; // id nhom -> lan cuoi doc so lieu hoc

  /* ---------------- luu tru ---------------- */
  async function initTable() {
    if (o.USE_DB) await o.db().query('CREATE TABLE IF NOT EXISTS chuoi_nhom (id VARCHAR(16) NOT NULL PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL DEFAULT 0)');
    await nap(); // nap san de su kien 'sao' ghi duoc ngay hoc ngay tu luc khoi dong
  }
  function lapCua() {
    Object.keys(cua).forEach((k) => { delete cua[k]; });
    Object.values(S.nhom).forEach((g) => g.tv.forEach((t) => { cua[t.u] = g.id; }));
  }
  let dangNap = null;
  function nap() {
    if (S) return Promise.resolve(S);
    if (dangNap) return dangNap;
    dangNap = (async () => {
      const moi = { nhom: {}, cho: [] };
      if (!o.USE_DB) {
        const f = o.readJsonFile(FILE) || {};
        moi.nhom = f.nhom || {};
        moi.cho = Array.isArray(f.cho) ? f.cho : [];
      } else {
        const [r] = await o.db().query('SELECT id, data FROM chuoi_nhom');
        r.forEach((x) => {
          try {
            const v = JSON.parse(x.data);
            if (x.id === '_cho') moi.cho = Array.isArray(v) ? v : [];
            else moi.nhom[x.id] = v;
          } catch (e) { /* bo qua */ }
        });
      }
      S = moi;
      lapCua();
      return S;
    })();
    dangNap.then(() => { dangNap = null; }, () => { dangNap = null; });
    return dangNap;
  }
  // ghi: danh sach id nhom da doi ('_cho' = danh sach cho); id khong con trong S.nhom = xoa
  async function ghi(ids) {
    if (!o.USE_DB) { o.writeJsonFile(FILE, { nhom: S.nhom, cho: S.cho }); return; }
    const now = Date.now();
    for (const id of new Set(ids)) {
      if (id === '_cho') {
        await o.db().query('INSERT INTO chuoi_nhom (id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', ['_cho', JSON.stringify(S.cho), now]);
      } else if (S.nhom[id]) {
        await o.db().query('INSERT INTO chuoi_nhom (id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', [id, JSON.stringify(S.nhom[id]), now]);
      } else {
        await o.db().query('DELETE FROM chuoi_nhom WHERE id = ?', [id]);
      }
    }
  }
  // moi thay doi chay lan luot (khoa trong tien trinh)
  let hang = Promise.resolve();
  function lanLuot(fn) {
    const p = hang.then(fn, fn);
    hang = p.catch(() => {});
    return p;
  }
  // ghi tre cho cac ngay hoc nhan tu su kien sao (khong ghi moi lan luu sao)
  const choGhi = new Set();
  let henGhi = null;
  function ghiTre(id) {
    choGhi.add(id);
    if (henGhi) return;
    henGhi = setTimeout(() => {
      henGhi = null;
      const ids = Array.from(choGhi);
      choGhi.clear();
      lanLuot(() => ghi(ids)).catch((e) => console.error('Chuoi nhom: ghi loi —', e.message));
    }, 5000);
    if (henGhi.unref) henGhi.unref();
  }

  /* ---------------- ngay hoc ---------------- */
  function themNgay(g, u, d) {
    const a = (g.hoc[u] = g.hoc[u] || []);
    if (a.indexOf(d) >= 0) return false;
    a.push(d);
    a.sort();
    const han = ngayCong(o.vnDayKey(), -GIU_NGAY);
    g.hoc[u] = a.filter((x) => x >= han);
    return true;
  }
  // Su kien moi lan luu sao: em trong nhom co hoc -> ghi ngay
  if (o.suKienSao && o.suKienSao.on) {
    o.suKienSao.on('sao', (uid, s) => {
      if (!S || !cua[uid] || !daHocSao(s, s && s.day)) return;
      const g = S.nhom[cua[uid]];
      if (g && themNgay(g, uid, s.day)) ghiTre(g.id);
    });
  }
  // Doc lai so lieu hoc that cua tung ban (studyDays + sao hom nay) — toi da 1 lan / phut / nhom
  async function docHoc(g, ep) {
    if (!ep && nhoLuc[g.id] && Date.now() - nhoLuc[g.id] < NHO_MS) return { doi: false, sc: g._sc || {}, st: g._st || {} };
    nhoLuc[g.id] = Date.now();
    const han = ngayCong(o.vnDayKey(), -GIU_NGAY), hn = o.vnDayKey();
    let doi = false;
    const sc = {}, st = {};
    for (const t of g.tv) {
      try {
        const x = await o.loadScoreOf(t.u);
        sc[t.u] = x;
        ((x && x.studyDays) || []).forEach((d) => { if (typeof d === 'string' && d >= han && d <= hn && d >= t.vao && themNgay(g, t.u, d)) doi = true; });
      } catch (e) { /* bo qua */ }
      try {
        const s = await o.loadStar(t.u);
        st[t.u] = s;
        if (daHocSao(s, s.day) && s.day >= t.vao && themNgay(g, t.u, s.day)) doi = true;
      } catch (e) { /* bo qua */ }
    }
    Object.defineProperty(g, '_sc', { value: sc, enumerable: false, configurable: true, writable: true });
    Object.defineProperty(g, '_st', { value: st, enumerable: false, configurable: true, writable: true });
    return { doi, sc, st };
  }
  const daHocNgay = (g, u, d) => (g.hoc[u] || []).indexOf(d) >= 0;
  const tvNgay = (g, d) => g.tv.filter((t) => t.vao <= d);
  function caNhomHoc(g, d) {
    const ds = tvNgay(g, d);
    return ds.length >= TV_MIN && ds.every((t) => daHocNgay(g, t.u, d));
  }
  // Chot cac ngay cu (tu ngay sau kiemDen den 3 ngay truoc) -> chuoi goc g.chuoi ket thuc o g.ngayCuoiDu
  function chotNgay(g) {
    const moc = ngayCong(o.vnDayKey(), -3);
    let d = g.kiemDen ? ngayCong(g.kiemDen, 1) : g.taoNgay;
    const dau = ngayCong(moc, -GIU_NGAY + 3);
    if (d < dau) d = dau;
    let doi = false;
    for (; d <= moc; d = ngayCong(d, 1)) {
      if (caNhomHoc(g, d)) {
        g.chuoi = g.ngayCuoiDu === ngayCong(d, -1) ? (g.chuoi || 0) + 1 : 1;
        g.ngayCuoiDu = d;
        g.kyLuc = Math.max(g.kyLuc || 0, g.chuoi);
      }
      doi = true;
    }
    if (doi) g.kiemDen = moc;
    return doi;
  }
  // Chuoi hien tai: chuoi goc (neu noi lien 3 ngay truoc) + 2 ngay gan day + hom nay (neu ca nhom da hoc)
  function chuoiHienTai(g) {
    const hn = o.vnDayKey(), moc = ngayCong(hn, -3);
    let run = g.ngayCuoiDu === moc ? g.chuoi || 0 : 0;
    for (let d = ngayCong(moc, 1); d < hn; d = ngayCong(d, 1)) run = d >= g.taoNgay && caNhomHoc(g, d) ? run + 1 : 0;
    const homNayDu = caNhomHoc(g, hn);
    return { chuoi: run + (homNayDu ? 1 : 0), homQua: run, homNayDu };
  }

  /* ---------------- nhiem vu tuan ---------------- */
  function nvTuan(g, w) {
    const loai = NV[bam(g.id + w) % NV.length];
    const n = g.tv.length;
    const muc = loai.k === 'ngay' ? NV_NGAY : loai.moi * Math.max(TV_MIN, n);
    return { loai, muc };
  }
  function tienDoNv(g, w, loai, sc, st) {
    const dauTuan = Date.parse(w + 'T00:00:00Z') - o.VN_OFFSET_MS;
    const phan = {};
    if (loai.k === 'ngay') {
      const hn = o.vnDayKey();
      let so = 0;
      for (let d = w; d <= hn && d <= ngayCong(w, 6); d = ngayCong(d, 1)) if (d >= g.taoNgay && caNhomHoc(g, d)) so++;
      return { dat: so, phan: null };
    }
    let dat = 0;
    g.tv.forEach((t) => {
      let x = 0;
      if (loai.k === 'tu') {
        const srs = (sc[t.u] && sc[t.u].srs) || {};
        Object.keys(srs).forEach((k) => { if ((Number(srs[k] && srs[k].at) || 0) >= dauTuan) x++; });
      } else {
        const s = st[t.u];
        x = s && s.week === w ? s.weekStars || 0 : 0;
      }
      phan[t.u] = x;
      dat += x;
    });
    return { dat, phan };
  }

  /* ---------------- lop cua em ---------------- */
  async function lopCua(uid) {
    const st = await o.loadClassState();
    const r = (st.roster || []).find((x) => x.userId === uid);
    if (r) {
      const c = (st.classes || []).find((x) => x.id === r.classId);
      return { id: r.classId, ten: c ? c.name : 'Lớp', noi: true, st };
    }
    const m = st.members && st.members[uid];
    if (m && m.classId) {
      const c = (st.classes || []).find((x) => x.id === m.classId);
      return { id: m.classId, ten: c ? c.name : 'Lớp', noi: false, st };
    }
    return null;
  }
  function maMoi() {
    for (let k = 0; k < 50; k++) {
      const b = crypto.randomBytes(6);
      let m = '';
      for (let i = 0; i < 6; i++) m += MA_CHU[b[i] % MA_CHU.length];
      if (!Object.values(S.nhom).some((g) => g.ma === m)) return m;
    }
    throw new Error('Không tạo được mã nhóm');
  }
  function taoNhom(loai, lop, ds) {
    let id;
    do { id = crypto.randomBytes(5).toString('hex'); } while (S.nhom[id]);
    const hn = o.vnDayKey();
    const g = { id, ma: loai === 'lop' ? maMoi() : '', loai, lop: lop || null, tao: Date.now(), taoNgay: hn, tv: ds.map((u) => ({ u, vao: hn })),
      hoc: {}, chuoi: 0, ngayCuoiDu: '', kyLuc: 0, kiemDen: '', nv: {} };
    S.nhom[id] = g;
    ds.forEach((u) => { cua[u] = id; });
    return g;
  }
  function boCho(u) {
    const truoc = S.cho.length;
    S.cho = S.cho.filter((x) => x.u !== u);
    return S.cho.length !== truoc;
  }
  async function trinhDoEm(u) {
    try { const x = o.findUserById ? await o.findUserById(u) : null; return trinhDo(x && (x.capHoc || x.level)); } catch (e) { return 'so'; }
  }
  // Ghep em u (dang cho) voi 1 nguoi cho khac. Tra ve nhom moi hoac null.
  function thuGhep(u, td) {
    const han = Date.now() - CHO_HAN_NGAY * NGAY_MS;
    S.cho = S.cho.filter((x) => x.luc >= han && !cua[x.u]);
    const khac = S.cho.filter((x) => x.u !== u);
    if (!khac.length) return null;
    khac.sort((a, b) => (a.td === td ? 0 : 1) - (b.td === td ? 0 : 1) || a.luc - b.luc || String(a.u).localeCompare(String(b.u)));
    const ban = khac[0];
    boCho(u); boCho(ban.u);
    return taoNhom('ghep', null, [ban.u, u]);
  }

  /* ---------------- xem nhom ---------------- */
  async function xemNhom(uid, ep) {
    const id = cua[uid];
    const g = id && S.nhom[id];
    if (!g) return null;
    const hn = o.vnDayKey(), w = o.vnWeekKey();
    const { doi, sc, st } = await docHoc(g, ep);
    const daChot = chotNgay(g);
    // nhiem vu tuan: ghi lai loai + muc dau tuan (so ban doi giua tuan van giu muc)
    let nvDoi = false;
    if (!g.nv[w]) {
      const x = nvTuan(g, w);
      g.nv[w] = { k: x.loai.k, muc: x.muc, xong: 0 };
      Object.keys(g.nv).forEach((k) => { if (k < ngayCong(w, -21)) delete g.nv[k]; });
      nvDoi = true;
    }
    const nv = g.nv[w];
    const loai = NV.find((x) => x.k === nv.k) || NV[0];
    const ht = chuoiHienTai(g), homNayDu = ht.homNayDu;
    const td = tienDoNv(g, w, loai, sc, st);
    if (!nv.xong && td.dat >= nv.muc) { nv.xong = Date.now(); nvDoi = true; }
    if (ht.chuoi > (g.kyLuc || 0)) { g.kyLuc = ht.chuoi; nvDoi = true; } // ky luc chi tang
    if (doi || daChot || nvDoi) await ghi([g.id]);

    const lopSt = g.loai === 'lop' ? await o.loadClassState() : null;
    const tenRoster = {};
    if (lopSt) (lopSt.roster || []).forEach((r) => { if (r.userId && r.classId === g.lop) tenRoster[r.userId] = r.name; });
    const tenTk = await o.loadUserNames();
    const ten = (u) => (g.loai === 'lop' ? tenRoster[u] || tenTk[u] || 'Bạn cùng lớp' : (u === uid ? tenTk[u] || 'Em' : tenGoi(tenTk[u])));
    const c = lopSt && (lopSt.classes || []).find((x) => x.id === g.lop);
    const conNgay = 7 - Math.floor((Date.now() + o.VN_OFFSET_MS - Date.parse(w + 'T00:00:00Z')) / NGAY_MS);
    return {
      id: g.id, loai: g.loai, ma: g.loai === 'lop' ? g.ma : '', lopTen: c ? c.name : '', toiDa: TV_MAX, du: g.tv.length >= TV_MIN,
      chuoi: ht.chuoi, homNayDu, kyLuc: Math.max(g.kyLuc || 0, ht.chuoi), gay: !ht.chuoi && (g.kyLuc || 0) > 0,
      tv: g.tv.map((t) => ({ ten: ten(t.u), la: t.u === uid, homNay: daHocNgay(g, t.u, hn), phan: td.phan ? td.phan[t.u] || 0 : null }))
        .sort((a, b) => (b.la ? 1 : 0) - (a.la ? 1 : 0)),
      bayNgay: Array.from({ length: 7 }, (_, i) => { const d = ngayCong(hn, i - 6); return { d, du: d >= g.taoNgay && caNhomHoc(g, d) }; }),
      nv: { ten: loai.ten(nv.muc), goi: loai.goi, don: loai.don, muc: nv.muc, dat: Math.min(td.dat, 99999), xong: !!nv.xong, conNgay: Math.max(1, conNgay) },
    };
  }
  // Cho thong-bao.js (neu muon dung trong tin nhac hien co): 1 dong ngan
  async function dongNhac(uid) {
    try {
      await nap();
      const v = await xemNhom(uid, false);
      if (!v || !v.du || v.homNayDu) return '';
      const me = v.tv.find((t) => t.la);
      if (me && me.homNay) return '';
      const da = v.tv.filter((t) => t.homNay).length;
      return '🔥 Chuỗi nhóm ' + v.chuoi + ' ngày' + (da ? ' — ' + da + ' bạn đã học, còn em!' : ' — học 1 việc nhỏ để giữ chuỗi cùng các bạn!');
    } catch (e) { return ''; }
  }
  o.chuoiNhom = { dongNhac };

  /* ---------------- API ---------------- */
  const R = '/api/chuoi-nhom';
  async function trangThai(req, ep) {
    const uid = req.user.id;
    const nhom = await xemNhom(uid, ep);
    const lop = await lopCua(uid);
    const han = Date.now() - CHO_HAN_NGAY * NGAY_MS;
    const cho = S.cho.some((x) => x.u === uid && x.luc >= han);
    return { nhom, cho, lop: lop ? { ten: lop.ten, noi: lop.noi } : null, toiDa: TV_MAX, toiThieu: TV_MIN };
  }
  app.get(R, o.requireAuth, o.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    const out = await lanLuot(async () => {
      // dang cho ghep (vd ban cu roi nhom) -> thu ghep voi nguoi dang cho khac
      const x = !cua[uid] && S.cho.find((c) => c.u === uid);
      if (x) { const g = thuGhep(uid, x.td); if (g) await ghi([g.id, '_cho']); }
      return trangThai(req, false);
    });
    res.setHeader('Cache-Control', 'no-store');
    res.json(out);
  }));
  // Hoc sinh lop (da noi ten) tao nhom -> ma nhom
  app.post(R + '/tao', o.requireAuth, o.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    const lop = await lopCua(uid);
    if (!lop) return res.status(403).json({ error: 'Tạo nhóm bằng mã dành cho học sinh lớp của cô. Em tự học thì bật "Ghép đôi" nhé.' });
    if (!lop.noi) return res.status(403).json({ error: 'Em chọn tên mình trong danh sách lớp trước (ở thẻ "Lớp của em" trên trang chủ) rồi tạo nhóm nhé.' });
    const loi = await lanLuot(async () => {
      if (cua[uid]) return 'Em đang ở trong một nhóm rồi. Rời nhóm cũ trước khi tạo nhóm mới nhé.';
      const g = taoNhom('lop', lop.id, [uid]);
      const doiCho = boCho(uid);
      await ghi(doiCho ? [g.id, '_cho'] : [g.id]);
      return '';
    });
    if (loi) return res.status(400).json({ error: loi });
    res.json(await trangThai(req, true));
  }));
  // Vao nhom bang ma (chi ban cung lop, da noi ten)
  app.post(R + '/vao', o.requireAuth, o.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    const ma = String((req.body && req.body.ma) || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!MA_RE.test(ma)) return res.status(400).json({ error: 'Mã nhóm gồm 6 ký tự (chữ và số), em xem lại nhé.' });
    const lop = await lopCua(uid);
    if (!lop) return res.status(403).json({ error: 'Vào nhóm bằng mã dành cho học sinh lớp của cô.' });
    if (!lop.noi) return res.status(403).json({ error: 'Em chọn tên mình trong danh sách lớp trước (ở thẻ "Lớp của em" trên trang chủ) rồi vào nhóm nhé.' });
    const loi = await lanLuot(async () => {
      if (cua[uid]) return 'Em đang ở trong một nhóm rồi. Rời nhóm cũ trước khi vào nhóm mới nhé.';
      const g = Object.values(S.nhom).find((x) => x.ma === ma);
      if (!g || g.loai !== 'lop' || g.lop !== lop.id) return 'Không tìm thấy nhóm có mã này trong lớp của em.';
      if (g.tv.length >= TV_MAX) return 'Nhóm đã đủ ' + TV_MAX + ' bạn rồi.';
      g.tv.push({ u: uid, vao: o.vnDayKey() });
      cua[uid] = g.id;
      nhoLuc[g.id] = 0;
      const doiCho = boCho(uid);
      await ghi(doiCho ? [g.id, '_cho'] : [g.id]);
      return '';
    });
    if (loi) return res.status(400).json({ error: loi });
    res.json(await trangThai(req, true));
  }));
  // Nguoi tu hoc bat / tat ghep doi tu dong
  app.post(R + '/ghep', o.requireAuth, o.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    const bat = !!(req.body && req.body.bat);
    const lop = bat ? await lopCua(uid) : null;
    if (lop) return res.status(403).json({ error: 'Em học lớp của cô nên rủ bạn cùng lớp bằng mã nhóm nhé — ghép đôi ngẫu nhiên dành cho bạn tự học.' });
    const td = bat ? await trinhDoEm(uid) : '';
    const loi = await lanLuot(async () => {
      if (!bat) { if (boCho(uid)) await ghi(['_cho']); return ''; }
      if (cua[uid]) return 'Em đang ở trong một nhóm rồi.';
      if (!S.cho.some((x) => x.u === uid)) S.cho.push({ u: uid, luc: Date.now(), td });
      const g = thuGhep(uid, td);
      await ghi(g ? [g.id, '_cho'] : ['_cho']);
      return '';
    });
    if (loi) return res.status(400).json({ error: loi });
    res.json(await trangThai(req, true));
  }));
  // Roi nhom. Nhom ghep doi con 1 nguoi -> giai tan, nguoi con lai quay ve danh sach cho (duoc ghep ban moi).
  app.post(R + '/roi', o.requireAuth, o.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    await lanLuot(async () => {
      const g = cua[uid] && S.nhom[cua[uid]];
      if (!g) return;
      g.tv = g.tv.filter((t) => t.u !== uid);
      delete g.hoc[uid];
      delete cua[uid];
      const ids = [g.id];
      if (!g.tv.length || (g.loai === 'ghep' && g.tv.length < TV_MIN)) {
        g.tv.forEach((t) => {
          delete cua[t.u];
          if (g.loai === 'ghep' && !S.cho.some((x) => x.u === t.u)) S.cho.push({ u: t.u, luc: Date.now(), td: '' });
        });
        delete S.nhom[g.id];
        if (g.loai === 'ghep') ids.push('_cho');
      }
      await ghi(ids);
    });
    res.json(await trangThai(req, true));
  }));

  return { initTable, _thu: { nap, trangThai: () => S, xoaNho: () => { S = null; } } };
};
