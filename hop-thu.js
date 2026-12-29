'use strict';
// 🔔 Hộp thư trong web (2026-12-29). Thong bao day (thong-bao.js) chi toi duoc may da cai app / bat nhan tin,
// nhieu em (nhat la iPhone chua cai app) khong biet co vua giao bai, cham bai, tra loi cau hoi.
// Hop thu luu cac tin do cho MOI em (khong phu thuoc may / tuy chon thong bao), hien cham do tren web.
//  - Module khac goi d.hopThu.them(uid, { khoa, loai, t, b, u }) — khoa trung (cung uid) thi bo qua.
//    thong-bao.js: bai moi · da cham / lam lai · co tra loi · loi chuc Tet;  khoa-hoc.js: co tong ket buoi hoc.
//  - GET /api/hop-thu -> { ds: [{ id, loai, t, b, u, ms }], moi }   ·   POST /api/hop-thu/da-doc
//  - Giu 30 ngay, toi da 40 tin / em.
// Luu: MySQL bang hop_thu + hop_thu_doc · khong DB: DATA_DIR/hop_thu.json { uid: { doc, ds: [...] } }.
const path = require('path');

const GIU_MS = 30 * 24 * 3600 * 1000;
const TOI_DA = 40;
const cat = (s, n) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'hop_thu.json');
  let nho = null;

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS hop_thu (id BIGINT AUTO_INCREMENT PRIMARY KEY, user_id VARCHAR(36) NOT NULL, khoa VARCHAR(120) NOT NULL, loai VARCHAR(16) NOT NULL, tieu_de VARCHAR(160) NOT NULL, noi_dung VARCHAR(300) NOT NULL, url VARCHAR(200) NOT NULL, tao_ms BIGINT NOT NULL, UNIQUE KEY uk_hop (user_id, khoa), KEY k_hop_tao (user_id, tao_ms))');
    await d.db().query('CREATE TABLE IF NOT EXISTS hop_thu_doc (user_id VARCHAR(36) PRIMARY KEY, doc_ms BIGINT NOT NULL)');
  }
  const sanSang = initTable().catch((e) => console.error('Hop thu: khong tao duoc bang —', e.message));

  function docFile() { if (!nho) nho = d.readJsonFile(FILE) || {}; return nho; }
  function ghiFile() { d.writeJsonFile(FILE, nho); }

  // u chi nhan duong dan trong web
  function chuanUrl(u) { u = String(u || '/'); return /^\/(?!\/)[^\s<>"']{0,190}$/.test(u) ? u : '/'; }

  async function them(uid, x) {
    try {
      if (!uid || !x || !x.khoa || !x.t) return false;
      await sanSang;
      const r = { khoa: String(x.khoa).slice(0, 120), loai: String(x.loai || 'tin').slice(0, 16), t: cat(x.t, 150), b: cat(x.b, 290), u: chuanUrl(x.u), ms: Date.now() };
      if (!d.USE_DB) {
        const f = docFile();
        const h = f[uid] || (f[uid] = { doc: 0, ds: [] });
        if (h.ds.some((y) => y.khoa === r.khoa)) return false;
        h.ds.unshift(Object.assign({ id: r.ms.toString(36) + Math.random().toString(36).slice(2, 6) }, r));
        h.ds = h.ds.filter((y) => r.ms - y.ms < GIU_MS).slice(0, TOI_DA);
        ghiFile();
        return true;
      }
      const [kq] = await d.db().query('INSERT IGNORE INTO hop_thu (user_id, khoa, loai, tieu_de, noi_dung, url, tao_ms) VALUES (?,?,?,?,?,?,?)', [uid, r.khoa, r.loai, r.t, r.b, r.u, r.ms]);
      return kq.affectedRows > 0;
    } catch (e) { console.error('Hop thu: ghi loi —', e.message); return false; }
  }
  // gui cung 1 tin cho nhieu em (vd ca lop)
  async function themNhieu(uids, x) {
    let n = 0;
    for (const u of uids || []) if (await them(u, x)) n++;
    return n;
  }

  async function cua(uid) {
    await sanSang;
    if (!d.USE_DB) {
      const h = docFile()[uid] || { doc: 0, ds: [] };
      const ds = h.ds.filter((y) => Date.now() - y.ms < GIU_MS).slice(0, TOI_DA);
      return { ds: ds.map((y) => ({ id: y.id, loai: y.loai, t: y.t, b: y.b, u: y.u, ms: y.ms })), doc: h.doc || 0 };
    }
    const [rows] = await d.db().query('SELECT id, loai, tieu_de, noi_dung, url, tao_ms FROM hop_thu WHERE user_id = ? AND tao_ms > ? ORDER BY tao_ms DESC LIMIT ?', [uid, Date.now() - GIU_MS, TOI_DA]);
    const [dr] = await d.db().query('SELECT doc_ms FROM hop_thu_doc WHERE user_id = ?', [uid]);
    return { ds: rows.map((r) => ({ id: String(r.id), loai: r.loai, t: r.tieu_de, b: r.noi_dung, u: r.url, ms: Number(r.tao_ms) })), doc: dr.length ? Number(dr[0].doc_ms) : 0 };
  }

  // don tin cu (MySQL) — 1 lan / ngay
  async function don() {
    if (!d.USE_DB) return;
    try { await sanSang; await d.db().query('DELETE FROM hop_thu WHERE tao_ms < ?', [Date.now() - GIU_MS]); } catch (e) { /* bo qua */ }
  }
  setInterval(don, 24 * 3600 * 1000).unref();

  app.get('/api/hop-thu', d.requireAuth, d.asyncRoute(async (req, res) => {
    const h = await cua(req.user.id);
    res.set('Cache-Control', 'no-store');
    res.json({ ds: h.ds, moi: h.ds.filter((y) => y.ms > h.doc).length, doc: h.doc });
  }));
  app.post('/api/hop-thu/da-doc', d.requireAuth, d.asyncRoute(async (req, res) => {
    await sanSang;
    const now = Date.now();
    if (!d.USE_DB) {
      const f = docFile();
      (f[req.user.id] || (f[req.user.id] = { doc: 0, ds: [] })).doc = now;
      ghiFile();
    } else {
      await d.db().query('INSERT INTO hop_thu_doc (user_id, doc_ms) VALUES (?, ?) ON DUPLICATE KEY UPDATE doc_ms = VALUES(doc_ms)', [req.user.id, now]);
    }
    res.json({ ok: true });
  }));

  d.hopThu = { them, themNhieu };
  return { them, themNhieu };
};
