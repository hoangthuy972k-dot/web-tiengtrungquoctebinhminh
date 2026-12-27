'use strict';
// "📰 Bảng tin lớp" (/bang-tin) — 2026-12-27, co giao: "web co tinh nang gi hay giong facebook / tiktok, moi ngay co cai moi".
//  - Tin TU DONG tu so lieu hoc that (KHONG co chu tu hoc sinh viet -> an toan cho tre, co khong phai duyet):
//      chuoi  🔥 chuoi ngay hoc dat moc 3/7/14/21/30/50/75/100/150/200/365 ngay (scores.studyDays; ngay dung the giu chuoi /
//               sua chuoi cua chuoi-giu.js giu chuoi khong gay nhung khong cong ngay)
//      bai    📘 qua Kiem tra cuoi cua 1 bai (part_done 'final', dung >= 70% nhu muc qua bai cua web) — moi bai 1 lan
//      sao3   🎮 dat 3 sao o man choi moi (/game, man-choi.js) — so voi lan xem truoc (lan dau chi ghi moc, khong dang)
//      hang   🏅 len hang o Giai dau tuan (giai-dau.js kq.di = 'len'); xuong / giu hang KHONG dang
//      thi    🎓 dat de thi thu HSK (exam_attempts, diem >= passScore); cong dong chi dang neu em da dong y Bang vang
//      bt     📝 co giao bai (assignments cua /lop) · kh 📚 co ghi buoi hoc + bai tap ve nha (khoa-hoc.js)
//      nhom   🤝 chuoi nhom (chuoi-nhom.js) dat moc 3/7/14/30/50/100 ngay
//    Khong bao gio dang diem duoi muc dat / gay chuoi / xuong hang (khong lam em xau ho).
//  - Ai thay gi: hoc sinh lop cua co (da noi ten roster.userId, hoac thanh vien lop) -> tin cua cac ban CUNG LOP, chi ten goi
//    ("Lan"). Nguoi tu hoc -> "Cộng đồng Hi Hán": tin cua moi nguoi, ten an "Lan N." (tenCongKhai(ten, false)).
//    Khach chua dang nhap: xem cong dong, khong tha cam xuc. Khong tra ve id / email / ho ten day du cua ban khac.
//  - Chi tha cam xuc: 👏 🔥 ❤️ 💪 + 3 loi co vu tieng Trung co san (加油！ 太棒了！ 你真棒！). Moi em 1 cam xuc / tin (bam lai = bo,
//    bam cai khac = doi). Khong tha vao tin cua chinh minh. Chu tin thay "3 bạn cổ vũ em".
//  - Tao tin: kiemEm(uid) (toi da 1 lan / 10 phut / em) chay khi em luu sao (su kien 'sao' cua server.js) va khi ban cung lop
//    mo bang tin (toi da 1 lan / 15 phut / em). kiemLop / kiemNhom (bai co giao, chuoi nhom) toi da 1 lan / 2 phut.
//    Id tin = bam sha1 cua khoa (khoa co ma tai khoan) -> khong lo id, khong trung tin.
//  - KHONG gui thong bao day moi.
//  - Tin HOC SINH TU DANG (l = 'hs', 2026-12-27): xem bang-tin-hs.js (chu + the bai / ket qua / 1 anh, loc an toan, bao tin,
//    ai da xem, co duyet o /admin). Moi hoc sinh da dang nhap deu thay; khach khong thay.
//    Ten tren MOI tin: ban cung lop -> ten goi ('Lan'); nguoi khac -> ten an ('Lan N.').
// Luu tru: MySQL bang_tin (id, at_ms, data) + bang_tin_moc (user_id, data: moc man 3 sao, bai da dang, lan kiem);
//   khong co MySQL thi DATA_DIR/bang_tin.json { tin: {id: tin}, moc: {uid: moc} }. Giu tin 14 ngay.
// API:
//   GET  /api/bang-tin?truoc=<con tro>   -> { loai: 'lop'|'cong-dong', khach, lop, homNay, tin: [...], tiep }
//   GET  /api/bang-tin/nho?tu=<ms>        -> { so, lop, loai } (dong nho tren trang chu)
//   POST /api/bang-tin/cv { id, k }       -> { id, cv, cua, tong }
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const crypto = require('crypto');

const NGAY_MS = 864e5;
const GIU_NGAY = 14;
const KIEM_EM_MS = 10 * 60 * 1000;   // kiem 1 em toi da 1 lan / 10 phut (su kien sao)
const KIEM_BAN_MS = 15 * 60 * 1000;  // ban cung lop mo bang tin -> kiem lai cac ban toi da 1 lan / 15 phut
const KIEM_LOP_MS = 2 * 60 * 1000;
const NHO_MS = 2 * 60 * 1000;
const TRANG = 15;
const MOC_CHUOI = [3, 7, 14, 21, 30, 50, 75, 100, 150, 200, 365];
const MOC_NHOM = [3, 7, 14, 30, 50, 100];
const DAT_BAI = 0.7;
const CV = {
  vo: { ic: '👏', ten: 'Vỗ tay' }, lua: { ic: '🔥', ten: 'Cháy quá' }, tim: { ic: '❤️', ten: 'Thích' }, co: { ic: '💪', ten: 'Cố lên' },
  jy: { zh: '加油！', vn: 'cố lên' }, tb: { zh: '太棒了！', vn: 'tuyệt quá' }, zb: { zh: '你真棒！', vn: 'em giỏi quá' },
};
const HANG = [{ ten: 'Đồng', zh: '铜' }, { ten: 'Bạc', zh: '银' }, { ten: 'Vàng', zh: '金' }, { ten: 'Ngọc', zh: '玉' }];
const MAU = ['#e2553f', '#e9a23b', '#26a35b', '#2f5fdb', '#7c3aed', '#0d8a80', '#db2777', '#d9580c', '#4f46e5', '#8a5a0f'];
const LA_NGAY = /^\d{4}-\d{2}-\d{2}$/;
const ID_RE = /^[a-f0-9]{16}$/;

const ngayCong = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * NGAY_MS).toISOString().slice(0, 10);
const bam = (s) => crypto.createHash('sha1').update(String(s)).digest('hex').slice(0, 16);
const bamSo = (s) => { let h = 0; s = String(s); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
const tenGoi = (ten) => { const p = String(ten || '').trim().split(/\s+/); return p[p.length - 1] || 'Bạn học'; };
function daHocSao(s, day) {
  if (!s || s.day !== day) return false;
  return (s.dayStars || 0) > 0 || (s.dayAnswer || 0) > 0 || (s.dayGame || 0) > 0 || !!s.dayTasks || (s.daySec || 0) >= 120;
}
function capCuaDe(de) {
  let m = /^hsk30-(\d)-\d+$/.exec(de);
  if (m) return 'HSK 3.0 · Cấp ' + m[1];
  m = /^hsk(\d)-test-\d+$/.exec(de);
  return m ? 'HSK ' + m[1] : '';
}

// Muc luc bai (ten cap, so bai, ten bai) — doc data.js 1 lan (giong khoa-hoc.js)
const MUC = (() => {
  const theoUrl = {};
  try {
    const d = vm.runInNewContext(
      fs.readFileSync(path.join(__dirname, 'public', 'js', 'data.js'), 'utf8') + '\n;({ levels: APP_DATA.levels, lessons: APP_DATA.lessons })',
      {}, { timeout: 2000 }
    );
    const ten = {};
    (d.levels || []).forEach((l) => { ten[l.id] = l.name; });
    Object.keys(d.lessons || {}).forEach((lv) => {
      (d.lessons[lv] || []).forEach((b) => {
        if (b && b.fullPageUrl) theoUrl[b.fullPageUrl] = { cap: ten[lv] || lv.toUpperCase(), so: b.number, ten: b.title || '', zh: b.titleHanzi || '' };
      });
    });
  } catch (e) { console.error('bang-tin: khong doc duoc muc luc bai —', e.message); }
  return theoUrl;
})();
const linkBai = (url) => (/^\/lessons\/.+\.html$/.test(url) ? '/?hoc=' + url.slice('/lessons/'.length, -'.html'.length) : '/');

module.exports = function (app, o) {
  let HS = null; // bang-tin-hs.js (gan o cuoi)
  const FILE = path.join(o.DATA_DIR, 'bang_tin.json');
  let S = null; // { tin: {id: {id, l, u, lop, tv, at, x, r}}, moc: {uid: {m3: [], b: [], lan}} }

  /* ---------------- luu tru (giong chuoi-nhom.js) ---------------- */
  async function initTable() {
    if (o.USE_DB) {
      await o.db().query('CREATE TABLE IF NOT EXISTS bang_tin (id VARCHAR(16) NOT NULL PRIMARY KEY, at_ms BIGINT NOT NULL, data TEXT NOT NULL, INDEX idx_at (at_ms))');
      // tin hoc sinh co danh sach nguoi xem (toi da 300) -> TEXT (64 KB) co the khong du: doi 1 lan sang MEDIUMTEXT
      try {
        const [c] = await o.db().query("SELECT DATA_TYPE AS t FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'bang_tin' AND COLUMN_NAME = 'data'");
        if (c.length && String(c[0].t).toLowerCase() === 'text') await o.db().query('ALTER TABLE bang_tin MODIFY data MEDIUMTEXT NOT NULL');
      } catch (e) { console.error('bang-tin: doi cot data loi —', e.message); }
      await o.db().query('CREATE TABLE IF NOT EXISTS bang_tin_moc (user_id VARCHAR(36) NOT NULL PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL DEFAULT 0)');
    }
    if (HS) await HS.initTable();
    await nap();
  }
  let dangNap = null;
  function nap() {
    if (S) return Promise.resolve(S);
    if (dangNap) return dangNap;
    dangNap = (async () => {
      const moi = { tin: {}, moc: {}, anh: {} };
      const han = Date.now() - GIU_NGAY * NGAY_MS;
      if (!o.USE_DB) {
        const f = o.readJsonFile(FILE) || {};
        Object.values(f.tin || {}).forEach((t) => { if (t && t.at >= han) moi.tin[t.id] = t; });
        moi.moc = f.moc || {};
        moi.anh = f.anh || {};
        moi.vid = f.vid || {};
      } else {
        const [a] = await o.db().query('SELECT id, data FROM bang_tin WHERE at_ms >= ?', [han]);
        a.forEach((r) => { try { moi.tin[r.id] = JSON.parse(r.data); } catch (e) { /* bo qua */ } });
        const [b] = await o.db().query('SELECT user_id, data FROM bang_tin_moc');
        b.forEach((r) => { try { moi.moc[r.user_id] = JSON.parse(r.data); } catch (e) { /* bo qua */ } });
      }
      if (HS) await HS.napAnh(moi);
      S = moi;
      return S;
    })();
    dangNap.then(() => { dangNap = null; }, () => { dangNap = null; });
    return dangNap;
  }
  let hang = Promise.resolve();
  function lanLuot(fn) {
    const p = hang.then(fn, fn);
    hang = p.catch(() => {});
    return p;
  }
  const choTin = new Set(), choMoc = new Set();
  let henGhi = null;
  async function ghiNgay() {
    const tins = Array.from(choTin), mocs = Array.from(choMoc);
    choTin.clear(); choMoc.clear();
    if (!o.USE_DB) { o.writeJsonFile(FILE, { tin: S.tin, moc: S.moc, anh: S.anh || {}, vid: S.vid || {} }); return; }
    for (const id of tins) {
      const t = S.tin[id];
      if (t) await o.db().query('INSERT INTO bang_tin (id, at_ms, data) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), at_ms = VALUES(at_ms)', [id, t.at, JSON.stringify(t)]);
      else await o.db().query('DELETE FROM bang_tin WHERE id = ?', [id]);
    }
    for (const u of mocs) {
      if (S.moc[u]) await o.db().query('INSERT INTO bang_tin_moc (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', [u, JSON.stringify(S.moc[u]), Date.now()]);
    }
  }
  function ghiTre(tins, mocs) {
    (tins || []).forEach((x) => choTin.add(x));
    (mocs || []).forEach((x) => choMoc.add(x));
    if (henGhi) return;
    henGhi = setTimeout(() => {
      henGhi = null;
      lanLuot(ghiNgay).catch((e) => console.error('Bang tin: ghi loi —', e.message));
    }, 3000);
    if (henGhi.unref) henGhi.unref();
  }
  // Bo tin qua 14 ngay (toi da 1 lan / gio)
  let donLuc = 0;
  function donCu() {
    if (Date.now() - donLuc < 3600e3) return;
    donLuc = Date.now();
    const han = Date.now() - GIU_NGAY * NGAY_MS;
    const bo = Object.keys(S.tin).filter((id) => S.tin[id].at < han);
    bo.forEach((id) => { delete S.tin[id]; });
    if (!bo.length) return;
    if (!o.USE_DB) ghiTre([], []);
    else o.db().query('DELETE FROM bang_tin WHERE at_ms < ?', [han]).catch((e) => console.error('Bang tin: don loi —', e.message));
  }
  // Them tin moi (khoa -> id bam); co roi thi bo qua. Tra ve true neu them.
  function themTin(khoa, t, moi) {
    const id = bam(khoa);
    if (S.tin[id]) return false;
    if (!(t.at > Date.now() - GIU_NGAY * NGAY_MS)) return false;
    t.id = id;
    t.at = Math.min(Date.now(), Math.round(t.at));
    t.r = {};
    S.tin[id] = t;
    moi.push(id);
    return true;
  }
  // Ngay D (gio VN) -> ms: hom nay = bay gio, ngay cu = 20:00 hom do
  const msNgay = (d) => (d === o.vnDayKey() ? Date.now() : Date.parse(d + 'T20:00:00Z') - o.VN_OFFSET_MS);

  /* ---------------- doc du lieu cua tinh nang khac (chi doc) ---------------- */
  async function docBang(file, bang, cot, uid) {
    try {
      if (!o.USE_DB) { const f = o.readJsonFile(path.join(o.DATA_DIR, file)) || {}; return (cot ? f[cot] || {} : f)[uid] || null; }
      const [r] = await o.db().query('SELECT data FROM ' + bang + ' WHERE user_id = ? LIMIT 1', [uid]);
      return r.length ? JSON.parse(r[0].data) : null;
    } catch (e) { return null; }
  }
  let thiNho = { t: 0, ds: [] };
  async function bai_thi_dat() { // [{ id, u, at, cap }] — dat de thi thu trong 14 ngay (nho 10 phut)
    if (Date.now() - thiNho.t < 10 * 60 * 1000) return thiNho.ds;
    thiNho.t = Date.now();
    const han = Date.now() - GIU_NGAY * NGAY_MS, ds = [];
    try {
      ((o.loadExamAttempts && (await o.loadExamAttempts())) || []).forEach((a) => {
        if (!a || !(Number(a.submittedMs) >= han)) return;
        const def = o.loadExamDef && o.loadExamDef(a.examId);
        const cap = capCuaDe(String(a.examId || ''));
        if (!def || !cap || !(Number(a.score) >= def.passScore)) return;
        ds.push({ id: a.id, u: a.userId, at: Number(a.submittedMs), cap });
      });
    } catch (e) { console.error('Bang tin: doc bai thi loi —', e.message); }
    thiNho.ds = ds;
    return ds;
  }
  let dyNho = { t: 0, s: new Set() };
  async function dongYBangVang() { // Set uid da dong y hien ten tren Bang vang (nho 2 phut)
    if (Date.now() - dyNho.t < NHO_MS) return dyNho.s;
    let s = new Set();
    try {
      if (!o.USE_DB) s = new Set(Object.keys(o.readJsonFile(path.join(o.DATA_DIR, 'bang-vang-dong-y.json')) || {}));
      else { const [r] = await o.db().query('SELECT user_id FROM bang_vang_dong_y'); s = new Set(r.map((x) => x.user_id)); }
    } catch (e) { /* chua co bang */ }
    dyNho = { t: Date.now(), s };
    return s;
  }

  /* ---------------- tao tin cho 1 em ---------------- */
  const lanKiem = {}; // uid -> ms lan kiem gan nhat (trong bo nho)
  function chuoiMoc(days, cau, moi, uid) {
    const hoc = new Set((days || []).filter((d) => typeof d === 'string' && LA_NGAY.test(d)));
    if (!hoc.size) return;
    const giu = new Set([].concat((cau && cau.dung) || [], (cau && cau.sua) || []).filter((d) => LA_NGAY.test(String(d))));
    const hn = o.vnDayKey(), han = ngayCong(hn, -GIU_NGAY);
    let d = Array.from(hoc).sort()[0];
    if (d < ngayCong(hn, -800)) d = ngayCong(hn, -800);
    let run = 0;
    for (; d <= hn; d = ngayCong(d, 1)) {
      if (hoc.has(d)) {
        run++;
        if (d >= han && MOC_CHUOI.indexOf(run) >= 0) themTin('c|' + uid + '|' + run + '|' + d, { l: 'chuoi', u: uid, at: msNgay(d), x: { n: run } }, moi);
      } else if (!giu.has(d) && d !== hn) run = 0;
    }
  }
  async function kiemEm(uid, ep) {
    if (!uid) return;
    if (!ep && lanKiem[uid] && Date.now() - lanKiem[uid] < KIEM_EM_MS) return;
    lanKiem[uid] = Date.now();
    await nap();
    const han = Date.now() - GIU_NGAY * NGAY_MS;
    const [sc, done, mc, gd, cau, thi] = await Promise.all([
      o.loadScoreOf(uid).catch(() => null),
      o.loadPartDone ? o.loadPartDone([uid]).catch(() => ({})) : {},
      docBang('man-choi.json', 'man_choi', '', uid),
      docBang('giai_dau.json', 'giai_dau_hs', 'hs', uid),
      o.chuoiGiu && o.chuoiGiu.cua ? o.chuoiGiu.cua(uid).catch(() => null) : null,
      bai_thi_dat(),
    ]);
    await lanLuot(async () => {
      const moi = [];
      const dau = !S.moc[uid];
      const moc = S.moc[uid] = S.moc[uid] || { m3: [], b: [], lan: 0 };
      let mocDoi = dau;
      // chuoi ngay hoc
      chuoiMoc(sc && sc.studyDays, cau, moi, uid);
      // qua kiem tra cuoi bai
      const byUrl = (done && done[uid]) || {};
      Object.keys(byUrl).forEach((url) => {
        const f = byUrl[url] && byUrl[url].final;
        if (!f || !(f.total > 0) || f.correct / f.total < DAT_BAI || moc.b.indexOf(url) >= 0) return;
        moc.b.push(url);
        mocDoi = true;
        const at = Number(f.lastMs) || Number(f.firstMs) || 0;
        if (at >= han && MUC[url]) themTin('b|' + uid + '|' + url, { l: 'bai', u: uid, at, x: { url } }, moi);
      });
      if (moc.b.length > 600) moc.b = moc.b.slice(-600);
      // man choi 3 sao moi (lan dau: chi ghi moc)
      if (mc && mc.man && typeof mc.man === 'object') {
        const co = new Set(moc.m3), them = [];
        Object.keys(mc.man).forEach((tro) => {
          const m = mc.man[tro];
          if (!m || typeof m !== 'object') return;
          Object.keys(m).forEach((k) => { const v = m[k]; if (Array.isArray(v) && Number(v[0]) >= 3 && !co.has(tro + '|' + k)) them.push(tro + '|' + k); });
        });
        if (them.length) {
          moc.m3 = moc.m3.concat(them).slice(-3000);
          mocDoi = true;
          if (!dau) themTin('s|' + uid + '|' + them[0], { l: 'sao3', u: uid, at: Date.now(), x: { n: them.length } }, moi);
        }
      }
      // giai dau: len hang
      const kq = gd && gd.kq;
      if (kq && kq.di === 'len' && typeof kq.w === 'string' && LA_NGAY.test(kq.w) && HANG[kq.sau]) {
        const at = Date.parse(ngayCong(kq.w, 7) + 'T00:00:00Z') - o.VN_OFFSET_MS + 60000;
        themTin('h|' + uid + '|' + kq.w, { l: 'hang', u: uid, at, x: { h: kq.sau } }, moi);
      }
      // thi thu dat
      (thi || []).forEach((a) => { if (a.u === uid) themTin('t|' + a.id, { l: 'thi', u: uid, at: a.at, x: { cap: a.cap } }, moi); });
      moc.lan = Date.now();
      if (moi.length || mocDoi) ghiTre(moi, [uid]);
      donCu();
    });
  }
  // Su kien moi lan luu sao: em co hoc -> kiem (sau, khong chan luu sao)
  if (o.suKienSao && o.suKienSao.on) {
    o.suKienSao.on('sao', (uid, s) => {
      if (!uid || !daHocSao(s, s && s.day)) return;
      if (lanKiem[uid] && Date.now() - lanKiem[uid] < KIEM_EM_MS) return;
      setImmediate(() => { kiemEm(uid, false).catch((e) => console.error('Bang tin: kiem em loi —', e.message)); });
    });
  }

  /* ---------------- tin cua lop: bai co giao, buoi hoc, chuoi nhom ---------------- */
  const lanLop = {};
  async function kiemLop(lopId, st) {
    if (!lopId || (lanLop[lopId] && Date.now() - lanLop[lopId] < KIEM_LOP_MS)) return;
    lanLop[lopId] = Date.now();
    const han = Date.now() - GIU_NGAY * NGAY_MS;
    let buoi = [];
    try {
      if (!o.USE_DB) buoi = ((o.readJsonFile(path.join(o.DATA_DIR, 'khoa_hoc.json')) || {}).buoi || []).filter((b) => b && b.lop === lopId && b.tao >= han);
      else {
        const [r] = await o.db().query('SELECT id, ngay, data, created_ms FROM kh_buoi WHERE class_id = ? AND created_ms >= ?', [lopId, han]);
        buoi = r.map((x) => { let v = {}; try { v = JSON.parse(x.data) || {}; } catch (e) { v = {}; } return { id: x.id, ngay: String(x.ngay), bt: v.bt || [], bai: v.bai || [], tao: Number(x.created_ms) }; });
      }
    } catch (e) { buoi = []; }
    await lanLuot(async () => {
      const moi = [];
      (st.assignments || []).forEach((a) => {
        if (a.classId !== lopId || !(a.createdMs >= han) || !MUC[a.lessonUrl]) return;
        themTin('g|' + a.id, { l: 'bt', lop: lopId, at: a.createdMs, x: { url: a.lessonUrl, han: a.dueMs ? o.vnDayKey(a.dueMs) : '' } }, moi);
      });
      buoi.forEach((b) => {
        const soBt = (b.bt || []).length;
        if (!soBt && !(b.bai || []).length) return;
        themTin('k|' + b.id, { l: 'kh', lop: lopId, at: b.tao, x: { ngay: LA_NGAY.test(b.ngay) ? b.ngay : '', bt: soBt, bai: (b.bai || []).length } }, moi);
      });
      if (moi.length) ghiTre(moi, []);
    });
  }
  let lanNhom = 0;
  async function kiemNhom() {
    if (Date.now() - lanNhom < KIEM_LOP_MS) return;
    lanNhom = Date.now();
    let nhom = [];
    try {
      if (!o.USE_DB) nhom = Object.values(((o.readJsonFile(path.join(o.DATA_DIR, 'chuoi_nhom.json')) || {}).nhom) || {});
      else {
        const [r] = await o.db().query("SELECT data FROM chuoi_nhom WHERE id <> '_cho'");
        r.forEach((x) => { try { nhom.push(JSON.parse(x.data)); } catch (e) { /* bo qua */ } });
      }
    } catch (e) { nhom = []; }
    const hn = o.vnDayKey(), han = ngayCong(hn, -GIU_NGAY);
    await lanLuot(async () => {
      const moi = [];
      nhom.forEach((g) => {
        if (!g || !g.id || !Array.isArray(g.tv) || !g.hoc || !g.taoNgay) return;
        let run = 0;
        let d = g.taoNgay < ngayCong(hn, -40) ? ngayCong(hn, -40) : g.taoNgay;
        for (; d <= hn; d = ngayCong(d, 1)) {
          const ds = g.tv.filter((t) => t.vao <= d);
          const du = ds.length >= 2 && ds.every((t) => (g.hoc[t.u] || []).indexOf(d) >= 0);
          if (du) {
            run++;
            if (d >= han && MOC_NHOM.indexOf(run) >= 0) {
              themTin('n|' + g.id + '|' + run + '|' + d, { l: 'nhom', lop: g.loai === 'lop' ? g.lop : null, tv: ds.map((t) => t.u), at: msNgay(d), x: { n: run } }, moi);
            }
          } else if (d !== hn) run = 0;
        }
      });
      if (moi.length) ghiTre(moi, []);
    });
  }

  /* ---------------- ai la ban cung lop ---------------- */
  function lopCua(st, uid) {
    if (!uid) return null;
    const r = (st.roster || []).find((x) => x.userId === uid);
    const id = r ? r.classId : st.members && st.members[uid] && st.members[uid].classId;
    if (!id) return null;
    const c = (st.classes || []).find((x) => x.id === id);
    if (!c) return null;
    const ban = new Set(), tenRo = {};
    (st.roster || []).forEach((x) => { if (x.classId === id && x.userId) { ban.add(x.userId); tenRo[x.userId] = x.name; } });
    Object.keys(st.members || {}).forEach((u) => { if (st.members[u] && st.members[u].classId === id) ban.add(u); });
    ban.add(uid);
    return { id, ten: c.name, ban, tenRo };
  }
  let saoNho = { t: 0, m: null };
  async function hocHomNay() { // Map uid -> da hoc hom nay (nho 2 phut)
    if (saoNho.m && Date.now() - saoNho.t < NHO_MS) return saoNho.m;
    const hn = o.vnDayKey(), m = new Set();
    try { (await o.loadAllStars()).forEach((s) => { if (daHocSao(s, hn)) m.add(s.userId); }); } catch (e) { /* bo qua */ }
    saoNho = { t: Date.now(), m };
    return m;
  }

  /* ---------------- xem tin ---------------- */
  // Tin nao em thay: lop -> tin ban cung lop + tin cua lop; cong dong -> tin ca nhan + chuoi nhom ghep doi
  function thayDuoc(t, lop, dy, uid) {
    if (t.l === 'hs') return !!uid && (t.u === uid || (!t.an && t.gv !== 'an'));
    if (lop) {
      if (t.lop) return t.lop === lop.id;
      if (t.tv) return false;
      return lop.ban.has(t.u);
    }
    if (t.l === 'bt' || t.l === 'kh') return false;
    if (t.tv) return !t.lop;
    if (t.l === 'thi' && !dy.has(t.u)) return false;
    return !!t.u;
  }
  function veTin(t, uid, lop, tenTk, dangNhap) {
    const tenCua = (u) => {
      if (u === uid) return 'Em';
      if (lop && lop.ban.has(u)) return tenGoi(lop.tenRo[u] || tenTk[u]);
      return o.tenCongKhai ? o.tenCongKhai(tenTk[u] || 'Bạn học', false) : tenGoi(tenTk[u]);
    };
    const chuDau = (u) => { const n = tenGoi(tenTk[u] || (lop && lop.tenRo[u]) || 'B'); return n.charAt(0).toUpperCase(); };
    const x = t.x || {};
    const v = { id: t.id, l: t.l, at: t.at, la: false, ten: '', chu: '', mau: MAU[bamSo(t.id) % MAU.length], tieu: '', phu: '', link: '' };
    if (t.u) {
      v.la = t.u === uid;
      v.ten = tenCua(t.u);
      v.chu = chuDau(t.u);
      v.mau = MAU[bamSo('m' + t.u) % MAU.length];
    }
    if (t.l === 'chuoi') { v.tieu = 'đã học **' + x.n + ' ngày liên tiếp**'; v.phu = x.n >= 30 ? 'Bền bỉ quá! 坚持就是胜利 — kiên trì là thắng.' : x.n >= 14 ? 'Hơn hai tuần không nghỉ ngày nào!' : x.n >= 7 ? 'Một tuần không nghỉ ngày nào!' : 'Chuỗi ngày học đang nóng dần lên.'; }
    else if (t.l === 'bai') { const b = MUC[x.url] || {}; v.tieu = 'đã hoàn thành **' + (b.cap || '') + ' · Bài ' + (b.so || '') + '**'; v.phu = [b.zh, b.ten].filter(Boolean).join(' — '); v.zh = b.zh || ''; v.link = linkBai(x.url); }
    else if (t.l === 'sao3') { v.tieu = x.n > 1 ? 'đạt **⭐⭐⭐ ở ' + x.n + ' màn** Sân chơi' : 'đạt **⭐⭐⭐** ở một màn Sân chơi'; v.phu = 'Chơi lại là nhớ chữ lâu hơn.'; v.link = '/game'; }
    else if (t.l === 'hang') { const h = HANG[x.h] || HANG[1]; v.tieu = 'lên **hạng ' + h.ten + ' ' + h.zh + '** ở Giải đấu tuần'; v.phu = 'Kiếm ⭐ mỗi ngày để giữ hạng nhé.'; v.zh = h.zh; v.link = '/giai-dau'; }
    else if (t.l === 'thi') { v.tieu = 'đạt **đề thi thử ' + (x.cap || 'HSK') + '**'; v.phu = '考试通过了！ Thi thử đạt rồi!'; v.link = '/hsk30'; }
    else if (t.l === 'bt') { const b = MUC[x.url] || {}; v.ten = 'Cô giáo'; v.chu = '师'; v.mau = '#c8372d'; v.tieu = 'giao bài mới: **' + (b.cap || '') + ' · Bài ' + (b.so || '') + '**'; v.phu = [b.zh, b.ten].filter(Boolean).join(' — ') + (x.han ? ' · hạn ' + Number(x.han.slice(8, 10)) + '/' + Number(x.han.slice(5, 7)) : ''); v.link = linkBai(x.url); }
    else if (t.l === 'kh') { v.ten = 'Cô giáo'; v.chu = '师'; v.mau = '#c8372d'; v.tieu = 'đã ghi **buổi học' + (x.ngay ? ' ngày ' + Number(x.ngay.slice(8, 10)) + '/' + Number(x.ngay.slice(5, 7)) : '') + '**'; v.phu = (x.bai ? x.bai + ' bài đã học' : '') + (x.bai && x.bt ? ' · ' : '') + (x.bt ? x.bt + ' bài tập về nhà' : ''); v.link = '/khoa-hoc'; }
    else if (t.l === 'nhom') {
      const ds = (t.tv || []).slice().sort((a, b) => (b === uid) - (a === uid)).map(tenCua);
      v.la = (t.tv || []).indexOf(uid) >= 0;
      v.ten = ds.length > 2 ? ds.slice(0, -1).join(', ') + ' và ' + ds[ds.length - 1] : ds.join(' và ');
      v.chu = '🤝'; v.mau = '#e9a23b';
      v.tieu = 'cùng giữ lửa **' + x.n + ' ngày** liền 🔥'; v.phu = 'Chuỗi nhóm — ngày nào cả nhóm cũng học.'; v.link = '/lop-hoc#chuoi-nhom';
    }
    else if (t.l === 'hs') {
      v.chuTin = x.chu || '';
      v.the = x.the || null;
      v.anh = x.anh || '';
      v.nhac = x.nhac || '';
      if (x.vid && HS) Object.assign(v, HS.vidCua(x));
      if (v.la) { v.soXem = Object.keys(t.v || {}).length; v.choDuyet = !!(t.an || t.gv === 'an'); v.coXoa = true; }
      else { v.baoDuoc = !!dangNhap; v.daBao = !!(uid && t.bc && t.bc[uid]); v.xemTin = true; }
      v.cungLop = !!(lop && lop.ban.has(t.u));
    }
    // cam xuc
    const dem = {};
    let tong = 0;
    Object.keys(t.r || {}).forEach((u) => { const k = t.r[u]; if (CV[k]) { dem[k] = (dem[k] || 0) + 1; tong++; } });
    v.cv = dem;
    v.tong = tong;
    v.cua = uid && t.r && CV[t.r[uid]] ? t.r[uid] : null;
    v.thaDuoc = !!dangNhap && !v.la;
    return v;
  }
  const conTro = (t) => t.at + ':' + t.id;
  function sapTin(a, b) { return b.at - a.at || (a.id < b.id ? 1 : a.id > b.id ? -1 : 0); }

  async function boiCanh(req) {
    const uid = await o.optionalUserId(req);
    const st = await o.loadClassState();
    const lop = lopCua(st, uid);
    return { uid, st, lop };
  }
  // Ban cung lop mo bang tin -> kiem lai cac ban lau chua kiem (nen, lan luot, toi da 60 em)
  let dangKiemBan = false;
  function kiemBan(lop) {
    if (dangKiemBan) return;
    const ds = Array.from(lop.ban).filter((u) => !lanKiem[u] || Date.now() - lanKiem[u] > KIEM_BAN_MS).slice(0, 60);
    if (!ds.length) return;
    dangKiemBan = true;
    (async () => { for (const u of ds) { try { await kiemEm(u, true); } catch (e) { /* bo qua */ } } })()
      .finally(() => { dangKiemBan = false; });
  }

  const R = '/api/bang-tin';
  app.get(R, o.asyncRoute(async (req, res) => {
    await nap();
    const { uid, st, lop } = await boiCanh(req);
    if (uid) await kiemEm(uid, false);
    if (lop) {
      // lan dau lop mo bang tin: kiem ngay toi da 12 ban chua kiem (co tin ngay), con lai kiem nen
      const chua = Array.from(lop.ban).filter((u) => !lanKiem[u] && !S.moc[u]).slice(0, 12);
      for (const u of chua) { try { await kiemEm(u, true); } catch (e) { /* bo qua */ } }
      kiemBan(lop);
      await kiemLop(lop.id, st);
    }
    await kiemNhom();
    const dy = lop ? new Set() : await dongYBangVang();
    const truoc = String(req.query.truoc || '');
    const m = /^(\d{1,15}):([a-f0-9]{16})$/.exec(truoc);
    if (HS) HS.donAnh();
    let ds = Object.values(S.tin).filter((t) => thayDuoc(t, lop, dy, uid)).sort(sapTin);
    if (m) ds = ds.filter((t) => conTro(t) !== truoc && (t.at < Number(m[1]) || (t.at === Number(m[1]) && t.id < m[2])));
    const trang = ds.slice(0, TRANG);
    const tenTk = await o.loadUserNames();
    const hoc = await hocHomNay();
    let homNay;
    if (lop) homNay = { hoc: Array.from(lop.ban).filter((u) => hoc.has(u)).length, tong: lop.ban.size };
    else homNay = { hoc: hoc.size, tong: 0 };
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      loai: lop ? 'lop' : 'cong-dong', khach: !uid, lop: lop ? { ten: lop.ten } : null,
      em: uid ? tenGoi(tenTk[uid]) : '', homNay,
      tin: trang.map((t) => veTin(t, uid, lop, tenTk, !!uid)),
      tiep: ds.length > TRANG ? conTro(trang[trang.length - 1]) : '',
      cv: CV,
      lyDo: HS ? HS.LY_DO : {},
      nhac: HS ? HS.NHAC : {},
    });
  }));
  // Dong nho tren trang chu: so tin moi tu lan xem truoc (khong dem tin cua chinh em)
  app.get(R + '/nho', o.asyncRoute(async (req, res) => {
    await nap();
    const { uid, lop } = await boiCanh(req);
    const tu = Math.max(Date.now() - 3 * NGAY_MS, Number(req.query.tu) || 0);
    const dy = lop ? new Set() : await dongYBangVang();
    let so = 0, cv = 0;
    Object.values(S.tin).forEach((t) => {
      if (!thayDuoc(t, lop, dy, uid)) return;
      const cuaEm = uid && (t.u === uid || (t.tv && t.tv.indexOf(uid) >= 0));
      if (cuaEm) { Object.keys(t.r || {}).forEach((u) => { if (u !== uid) cv++; }); return; }
      if (t.at > tu) so++;
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ so, cv, loai: lop ? 'lop' : 'cong-dong', lop: lop ? lop.ten : '' });
  }));
  // Tha / bo cam xuc
  app.post(R + '/cv', o.requireAuth, o.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    const id = String((req.body && req.body.id) || '');
    const k = String((req.body && req.body.k) || '');
    if (!ID_RE.test(id) || !CV[k]) return res.status(400).json({ error: 'Cảm xúc không hợp lệ.' });
    if (o.quaNhieu && o.quaNhieu('bang-tin-cv', uid, 40, 60 * 1000)) return res.status(429).json({ error: 'Em thả cảm xúc nhanh quá, nghỉ một chút rồi thử lại nhé.' });
    const st = await o.loadClassState();
    const lop = lopCua(st, uid);
    const dy = lop ? new Set() : await dongYBangVang();
    const out = await lanLuot(async () => {
      const t = S.tin[id];
      if (!t || !thayDuoc(t, lop, dy, uid)) return { loi: 404, error: 'Tin này không còn nữa.' };
      if (t.u === uid) return { loi: 400, error: 'Đây là tin của em — để các bạn cổ vũ em nhé!' };
      t.r = t.r || {};
      if (t.r[uid] === k) delete t.r[uid]; else t.r[uid] = k;
      ghiTre([id], []);
      return { t };
    });
    if (out.loi) return res.status(out.loi).json({ error: out.error });
    const tenTk = await o.loadUserNames();
    const v = veTin(out.t, uid, lop, tenTk, true);
    res.json({ id, cv: v.cv, cua: v.cua, tong: v.tong });
  }));

  HS = require('./bang-tin-hs')(app, o, {
    nap, S: () => S, lanLuot, ghiTre, lopCua, veTin, thayDuoc, MUC, linkBai, docBang, capCuaDe, tenGoi, dongYBangVang, kiemEm,
  });

  return {
    initTable,
    _thu: { kiemEm, nap, S: () => S },
  };
};
