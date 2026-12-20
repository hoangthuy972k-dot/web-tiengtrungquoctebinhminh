'use strict';
// Vui hoc hom nay (/vui-hoc) — 2026-12-15, co giao: "cac tinh nang vui hoc, nghi cach cai thien de tang hung thu giu chan".
//  - Ghi lai em vua kiem sao o tro nao: server.js goi ghi(uid, tro, n) trong POST /api/stars/game
//    (tro lay tu body.tro hoac tu trang dang mo — header Referer cung ten mien).
//  - 3 nhiem vu vui hoc moi ngay (moi em 1 bo khac nhau, chon theo ngay + id), uu tien tro em CHUA THU.
//    Moi ngay duoc doi 1 nhiem vu (lo khong lam duoc, vd het truyen moi).
//  - Xong ca 3 -> mo ruong qua bat ngo: sao ngau nhien + thuong chuoi ngay mo ruong. Sao ruong KHONG tinh vao tran sao tro choi.
//  - Dem tron doi theo tung tro (tong) -> huy hieu vui hoc (client tinh, xem public/js/vui-hoc.js).
// Du lieu 1 em: { d: ngay VN, nv: [tro...], doi: 0|1, t: { tro: n hom nay }, l: { tro: so lan hom nay }, ruong: 0|1, qua: sao vua mo,
//   tong: { tro: n }, lan: { tro: so lan }, soRuong, chuoi, chuoiMax, ngayRuong }
const path = require('path');

// Tro duoc tinh + trang cua no. 'sao': tinh theo so sao kiem duoc; 'lan': theo so lan (tran / luot).
const TRO = {
  game: { ten: 'Sân chơi chữ Hán', url: '/game', can: 10, don: 'sao', viec: 'Chơi Sân chơi chữ Hán, đúng 10 câu' },
  'the-chu': { ten: 'Thẻ chữ Hán', url: '/the-chu', can: 8, don: 'sao', viec: 'Luyện thẻ chữ Hán, đúng 8 câu' },
  truyen: { ten: 'Truyện song ngữ', url: '/truyen', can: 3, don: 'sao', viec: 'Đọc xong 1 truyện song ngữ mới' },
  'moi-ngay': { ten: 'Mỗi ngày một câu', url: '/moi-ngay', can: 1, don: 'lan', viec: 'Làm xong “Mỗi ngày một câu”' },
  dau: { ten: 'Đấu 1–1', url: '/dau', can: 1, don: 'lan', viec: 'Đấu 1 trận chữ Hán (với bạn hoặc máy)' },
  shadowing: { ten: 'Shadowing video', url: '/shadowing', can: 5, don: 'sao', viec: 'Shadowing: đọc theo video 5 câu' },
  'tu-tien': { ten: 'Tu tiên Hán ngữ', url: '/tu-tien', can: 8, don: 'sao', viec: 'Tu luyện công pháp, đúng 8 câu' },
  tiem: { ten: 'Tiệm nhỏ bến sông', url: '/tiem', can: 6, don: 'sao', viec: 'Mở tiệm bán hàng, đúng 6 câu' },
  'ho-chieu': { ten: 'Hộ Chiếu Vạn Dặm', url: '/ho-chieu', can: 1, don: 'lan', viec: 'Hộ Chiếu Vạn Dặm: ghé 1 nơi và đóng dấu' }, // ho-chieu.js goi ghi() khi dong dau
};
const DS_TRO = Object.keys(TRO);
// Trang -> tro (khong tinh /choi, /dk: game choi tren lop)
const THEO_TRANG = {
  '/game': 'game', '/nghieng': 'game', '/van-dong': 'game', '/dua': 'game',
  '/the-chu': 'the-chu', '/truyen': 'truyen', '/moi-ngay': 'moi-ngay', '/dau': 'dau',
  '/shadowing': 'shadowing', '/tu-tien': 'tu-tien', '/tiem': 'tiem',
};
const SO_NV = 3;
// Ruong: sao co ban (ngau nhien co trong so) + 1 sao moi ngay chuoi (toi da +7). Chuoi 7 ngay -> nhan doi lan do.
const RUONG = [{ sao: 6, ts: 40 }, { sao: 10, ts: 30 }, { sao: 15, ts: 20 }, { sao: 25, ts: 10 }];
const CHUOI_TOI_DA = 7;

function bam(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
// Tro tu duong dan trang (/game, /game.html, /tu-tien?cap=...)
function troTuTrang(p) {
  if (typeof p !== 'string' || !p) return '';
  let u = p;
  try { u = new URL(p, 'http://x').pathname; } catch (e) { return ''; }
  u = u.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  return THEO_TRANG[u] || '';
}

module.exports = function (app, d) {
  const R = '/api/vui-hoc';
  const FILE = path.join(d.DATA_DIR, 'vui-hoc.json');
  const nguyen = (x, a, b) => { const n = Math.floor(Number(x)); return Number.isFinite(n) ? Math.max(a, Math.min(b, n)) : a; };

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS vui_hoc (' +
        'user_id VARCHAR(36) PRIMARY KEY, ' +
        'data TEXT NOT NULL, ' +
        'updated_ms BIGINT NOT NULL, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }
  async function doc(uid) {
    let x = null;
    if (!d.USE_DB) x = (d.readJsonFile(FILE) || {})[uid] || null;
    else {
      const [rows] = await d.db().query('SELECT data FROM vui_hoc WHERE user_id = ?', [uid]);
      if (rows.length) { try { x = JSON.parse(rows[0].data); } catch (e) { x = null; } }
    }
    return chuan(x);
  }
  async function ghiBan(uid, r) {
    if (!d.USE_DB) { const all = d.readJsonFile(FILE) || {}; all[uid] = r; d.writeJsonFile(FILE, all); return; }
    await d.db().query(
      'INSERT INTO vui_hoc (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_ms=VALUES(updated_ms)',
      [uid, JSON.stringify(r), Date.now()]
    );
  }
  function demTro(o) {
    const out = {};
    DS_TRO.forEach((k) => { const n = nguyen(o && o[k], 0, 1e9); if (n) out[k] = n; });
    return out;
  }
  function chuan(x) {
    x = x && typeof x === 'object' ? x : {};
    return {
      d: typeof x.d === 'string' ? x.d : '',
      nv: Array.isArray(x.nv) ? x.nv.filter((k) => TRO[k]).slice(0, SO_NV) : [],
      doi: x.doi ? 1 : 0,
      t: demTro(x.t), l: demTro(x.l),
      ruong: x.ruong ? 1 : 0, qua: nguyen(x.qua, 0, 999),
      tong: demTro(x.tong), lan: demTro(x.lan),
      soRuong: nguyen(x.soRuong, 0, 1e6), chuoi: nguyen(x.chuoi, 0, 1e6), chuoiMax: nguyen(x.chuoiMax, 0, 1e6),
      ngayRuong: typeof x.ngayRuong === 'string' ? x.ngayRuong : '',
    };
  }
  // Moi lan doc/ghi cua 1 em chay lan luot
  const khoa = new Map();
  function tuanTu(uid, fn) {
    const p = (khoa.get(uid) || Promise.resolve()).catch(() => {}).then(fn);
    khoa.set(uid, p);
    const don = () => { if (khoa.get(uid) === p) khoa.delete(uid); };
    p.then(don, don);
    return p;
  }

  // Chon 3 nhiem vu cho ngay: 1 tro em chua thu (neu con), con lai xoay vong theo ngay — moi em mot bo
  function chonNv(uid, ngay, r) {
    const tron = DS_TRO.slice().sort((a, b) => bam(uid + ngay + a) - bam(uid + ngay + b));
    const chuaThu = tron.filter((k) => !r.tong[k] && !r.lan[k]);
    const nv = [];
    if (chuaThu.length) nv.push(chuaThu[0]);
    // "Moi ngay mot cau" la viec nhe nhat: hay co mat neu em da quen lam
    tron.forEach((k) => { if (nv.length < SO_NV && nv.indexOf(k) < 0) nv.push(k); });
    return nv;
  }
  function sangNgay(uid, r) {
    const ngay = d.vnDayKey();
    if (r.d === ngay && r.nv.length === SO_NV) return false;
    r.d = ngay; r.t = {}; r.l = {}; r.doi = 0; r.ruong = 0; r.qua = 0;
    r.nv = chonNv(uid, ngay, r);
    return true;
  }
  const daXong = (r, k) => (TRO[k].don === 'lan' ? (r.l[k] || 0) : (r.t[k] || 0)) >= TRO[k].can;
  function homQua() { return d.vnDayKey(Date.now() - 86400000); }
  function xem(r) {
    const nv = r.nv.map((k) => {
      const t = TRO[k], co = t.don === 'lan' ? (r.l[k] || 0) : (r.t[k] || 0);
      return { tro: k, ten: t.ten, url: t.url, viec: t.viec, can: t.can, co: Math.min(co, t.can), xong: co >= t.can, chuaThu: !r.tong[k] && !r.lan[k] };
    });
    const soXong = nv.filter((x) => x.xong).length;
    // Chuoi mo ruong: van tinh neu hom qua co mo (hom nay chua mo)
    const chuoi = r.ngayRuong === r.d || r.ngayRuong === homQua() ? r.chuoi : 0;
    return {
      ngay: r.d, nv, soXong, duocDoi: !r.doi && soXong < SO_NV,
      ruong: { mo: !!r.ruong, duocMo: !r.ruong && soXong === SO_NV, qua: r.qua || 0 },
      chuoi, chuoiMax: r.chuoiMax, soRuong: r.soRuong,
      tong: r.tong, lan: r.lan,
    };
  }

  // Goi tu server.js (POST /api/stars/game): em vua kiem n sao (truoc tran) o tro `tro`
  async function ghi(uid, tro, n) {
    if (!uid || !TRO[tro]) return null;
    n = nguyen(n, 0, 50);
    if (!n) return null;
    return tuanTu(uid, async () => {
      const r = await doc(uid);
      sangNgay(uid, r);
      const truoc = r.nv.filter((k) => daXong(r, k)).length;
      const xongTruoc = r.nv.indexOf(tro) >= 0 && daXong(r, tro);
      r.t[tro] = (r.t[tro] || 0) + n; r.l[tro] = (r.l[tro] || 0) + 1;
      r.tong[tro] = (r.tong[tro] || 0) + n; r.lan[tro] = (r.lan[tro] || 0) + 1;
      await ghiBan(uid, r);
      const vuaXong = r.nv.indexOf(tro) >= 0 && !xongTruoc && daXong(r, tro);
      if (!vuaXong) return null;
      const sau = r.nv.filter((k) => daXong(r, k)).length;
      return { viec: TRO[tro].viec, soXong: sau, tong: SO_NV, duRuong: sau === SO_NV && truoc < SO_NV };
    });
  }

  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const x = await tuanTu(req.user.id, async () => {
      const r = await doc(req.user.id);
      if (sangNgay(req.user.id, r)) await ghiBan(req.user.id, r);
      return xem(r);
    });
    res.json(x);
  }));

  // Doi 1 nhiem vu chua xong (1 lan / ngay): { tro }
  app.post(R + '/doi', d.requireAuth, d.asyncRoute(async (req, res) => {
    const tro = String((req.body && req.body.tro) || '');
    const x = await tuanTu(req.user.id, async () => {
      const r = await doc(req.user.id);
      sangNgay(req.user.id, r);
      const i = r.nv.indexOf(tro);
      if (r.doi) return { loi: 'Hôm nay em đã đổi 1 nhiệm vụ rồi.' };
      if (i < 0 || daXong(r, tro)) return { loi: 'Không đổi được nhiệm vụ này.' };
      const con = DS_TRO.filter((k) => r.nv.indexOf(k) < 0).sort((a, b) => bam(req.user.id + r.d + 'doi' + a) - bam(req.user.id + r.d + 'doi' + b));
      if (!con.length) return { loi: 'Không còn nhiệm vụ khác để đổi.' };
      r.nv[i] = con[0]; r.doi = 1;
      await ghiBan(req.user.id, r);
      return xem(r);
    });
    if (x.loi) return res.status(400).json({ error: x.loi });
    res.json(x);
  }));

  // Mo ruong khi xong ca 3 nhiem vu (1 lan / ngay)
  app.post(R + '/ruong', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    const x = await tuanTu(uid, async () => {
      const r = await doc(uid);
      sangNgay(uid, r);
      if (r.ruong) return { loi: 'Hôm nay em đã mở rương rồi — mai lại có rương mới nhé.' };
      if (r.nv.filter((k) => daXong(r, k)).length < SO_NV) return { loi: 'Em làm xong cả 3 nhiệm vụ thì mới mở được rương.' };
      // chuoi ngay mo ruong
      r.chuoi = r.ngayRuong === homQua() ? r.chuoi + 1 : 1;
      r.chuoiMax = Math.max(r.chuoiMax, r.chuoi);
      r.ngayRuong = r.d;
      let tong = RUONG.reduce((s, o) => s + o.ts, 0), q = Math.random() * tong, co = RUONG[0];
      for (const o of RUONG) { if (q < o.ts) { co = o; break; } q -= o.ts; }
      const thuongChuoi = Math.min(CHUOI_TOI_DA, r.chuoi - 1);
      const nhanDoi = r.chuoi > 0 && r.chuoi % 7 === 0;
      const sao = (co.sao + thuongChuoi) * (nhanDoi ? 2 : 1);
      r.ruong = 1; r.qua = sao; r.soRuong += 1;
      // Cong sao vao tong + tuan (giai dau tuan), ngoai tran sao tro choi
      const s = await d.loadStar(uid);
      d.rollStarDay(s);
      d.addStars(s, sao);
      await d.saveStar(uid, s);
      await ghiBan(uid, r);
      return Object.assign(xem(r), { qua: { sao, coBan: co.sao, thuongChuoi, nhanDoi, hiem: co.sao >= 25 }, tongSao: s.total });
    });
    if (x.loi) return res.status(400).json({ error: x.loi });
    res.json(x);
  }));

  async function kiem(uid) { // tu-kiem.js
    const x = chuan({ d: d.vnDayKey() });
    await ghiBan(uid, x); await ghiBan(uid, x);
    require('./tu-kiem').giong(await doc(uid), x, 'nhiệm vụ');
  }
  return { initTable, kiem, ghi, troTuTrang, _thu: { chonNv, chuan, TRO } };
};
module.exports.troTuTrang = troTuTrang;
