'use strict';
// "Hồ sơ của em" (/tai-khoan, 2026-12-28, co giao: 'hoc sinh duoc dat ten tai khoan, thiet ke avatar -> ca nhan hoa').
//  - Biet danh (2–20 ky tu) qua bo loc chung voi Bang tin (bang-tin-loc.js: link, email, so dien thoai, nick lien lac, tu tuc).
//  - Hinh dai dien TU GHEP tu cac phan ve san (public/js/hinh-dai-dien.js) — khong tai anh that (an toan cho tre).
//  - Co giao luon thay ten that; /admin co the xoa biet danh khong phu hop (POST /api/admin/ho-so/xoa-ten).
//  - Module khac goi d.hoSo.nhieu([uid]) -> { uid: { bietDanh, avatar } } de hien hinh + biet danh (ban-lop.js...).
// Luu: MySQL bang ho_so · khong DB: DATA_DIR/ho_so.json { uid: { bietDanh, avatar, ms } }.
const path = require('path');
const { kiemChu } = require('./bang-tin-loc');

// so lua chon moi phan — PHAI khop bang PHAN trong public/js/hinh-dai-dien.js
const SO_LUA_CHON = { nen: 10, da: 5, toc: 9, mauToc: 7, mat: 6, mieng: 6, ma: 2, ao: 9, phu: 9 };

function chuanAvatar(a) {
  if (!a || typeof a !== 'object' || Array.isArray(a)) return null;
  const o = {};
  for (const k of Object.keys(SO_LUA_CHON)) {
    const n = Math.floor(Number(a[k]));
    o[k] = Number.isFinite(n) && n >= 0 && n < SO_LUA_CHON[k] ? n : 0;
  }
  return o;
}
// cau nhac cua bo loc Bang tin -> cau rieng cho biet danh
function loiTen(loi) {
  if (/điện thoại/.test(loi)) return 'Biệt danh không được có số điện thoại em nhé — số của em là bí mật.';
  if (/link/.test(loi)) return 'Biệt danh không được có link hay tên trang web em nhé.';
  if (/email/.test(loi)) return 'Biệt danh không ghi email hay nick @… em nhé.';
  if (/Zalo|kết bạn/.test(loi)) return 'Biệt danh không ghi Zalo / Facebook hay lời rủ kết bạn em nhé.';
  return 'Biệt danh này có từ chưa hay lắm. Em chọn tên khác nhẹ nhàng hơn nhé 🌱';
}
function chuanTen(s) {
  return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();
}

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'ho_so.json');
  let nho = null; // khong DB: doc file 1 lan

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS ho_so (user_id VARCHAR(36) PRIMARY KEY, biet_danh VARCHAR(60) NULL, avatar VARCHAR(255) NULL, updated_ms BIGINT NOT NULL)');
  }
  const sanSang = initTable().catch((e) => console.error('Ho so: khong tao duoc bang ho_so —', e.message));

  function docFile() { if (!nho) nho = d.readJsonFile(FILE) || {}; return nho; }
  function tuDong(r) {
    let av = null;
    try { av = r.avatar ? chuanAvatar(JSON.parse(r.avatar)) : null; } catch (e) { av = null; }
    return { bietDanh: r.biet_danh || '', avatar: av };
  }
  async function cua(uid) {
    await sanSang;
    if (!d.USE_DB) { const x = docFile()[uid]; return x ? { bietDanh: x.bietDanh || '', avatar: chuanAvatar(x.avatar) } : { bietDanh: '', avatar: null }; }
    const [rows] = await d.db().query('SELECT biet_danh, avatar FROM ho_so WHERE user_id = ?', [uid]);
    return rows.length ? tuDong(rows[0]) : { bietDanh: '', avatar: null };
  }
  async function nhieu(uids) {
    await sanSang;
    const ids = Array.from(new Set((uids || []).filter((x) => typeof x === 'string' && x))).slice(0, 500);
    const out = {};
    if (!ids.length) return out;
    if (!d.USE_DB) {
      const f = docFile();
      ids.forEach((u) => { if (f[u]) out[u] = { bietDanh: f[u].bietDanh || '', avatar: chuanAvatar(f[u].avatar) }; });
      return out;
    }
    const [rows] = await d.db().query('SELECT user_id, biet_danh, avatar FROM ho_so WHERE user_id IN (?)', [ids]);
    rows.forEach((r) => { out[r.user_id] = tuDong(r); });
    return out;
  }
  async function ghi(uid, x) {
    await sanSang;
    if (!d.USE_DB) {
      const f = docFile();
      f[uid] = { bietDanh: x.bietDanh, avatar: x.avatar, ms: Date.now() };
      d.writeJsonFile(FILE, f);
      return;
    }
    await d.db().query(
      'INSERT INTO ho_so (user_id, biet_danh, avatar, updated_ms) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE biet_danh = VALUES(biet_danh), avatar = VALUES(avatar), updated_ms = VALUES(updated_ms)',
      [uid, x.bietDanh || null, x.avatar ? JSON.stringify(x.avatar) : null, Date.now()]
    );
  }

  app.get('/api/ho-so', d.requireAuth, d.asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(Object.assign({ ten: req.user.name || '' }, await cua(req.user.id)));
  }));

  app.post('/api/ho-so', d.requireAuth, d.asyncRoute(async (req, res) => {
    const b = req.body || {};
    const bietDanh = chuanTen(b.bietDanh);
    if (bietDanh) {
      if ([...bietDanh].length < 2) return res.status(400).json({ error: 'Biệt danh cần ít nhất 2 ký tự.' });
      if ([...bietDanh].length > 20) return res.status(400).json({ error: 'Biệt danh tối đa 20 ký tự thôi em nhé.' });
      if (!/[\p{L}]/u.test(bietDanh)) return res.status(400).json({ error: 'Biệt danh cần có chữ cái.' });
      const loi = kiemChu(bietDanh);
      if (loi) return res.status(400).json({ error: loiTen(loi) });
    }
    const avatar = chuanAvatar(b.avatar);
    await ghi(req.user.id, { bietDanh, avatar });
    res.json({ ok: true, bietDanh, avatar });
  }));

  // Co giao: xem biet danh cua hoc sinh + xoa biet danh khong phu hop (giu hinh dai dien)
  app.get('/api/admin/ho-so', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await sanSang;
    const ten = await d.loadUserNames();
    let ds = [];
    if (!d.USE_DB) ds = Object.keys(docFile()).map((u) => ({ uid: u, bietDanh: docFile()[u].bietDanh || '', ms: docFile()[u].ms || 0 }));
    else {
      const [rows] = await d.db().query("SELECT user_id, biet_danh, updated_ms FROM ho_so WHERE biet_danh IS NOT NULL AND biet_danh <> '' ORDER BY updated_ms DESC LIMIT 1000");
      ds = rows.map((r) => ({ uid: r.user_id, bietDanh: r.biet_danh, ms: Number(r.updated_ms) }));
    }
    res.json({ ds: ds.filter((x) => x.bietDanh).map((x) => Object.assign(x, { ten: ten[x.uid] || '' })).sort((a, b) => b.ms - a.ms) });
  }));
  app.post('/api/admin/ho-so/xoa-ten', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const uid = String((req.body && req.body.uid) || '');
    if (!uid) return res.status(400).json({ error: 'Thiếu mã học sinh.' });
    const x = await cua(uid);
    await ghi(uid, { bietDanh: '', avatar: x.avatar });
    res.json({ ok: true });
  }));

  const api = { cua, nhieu };
  d.hoSo = api;
  return api;
};
