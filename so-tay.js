'use strict';
// So tay hoc tap theo tai khoan (2026-12-26): dong bo 2 kho truoc day chi nam tren may em
//   - chuSai  : chu viet sai cho viet lai (app.js hyv_chu_sai)   { chu: { box, due, sai, cap, at } }
//   - keHoach : ke hoach theo ngay thi (app.js hyv_ke_hoach_thi) { cap: { ngay, bd, l0, e0, nh, at } }
// Moi muc mang at (ms luc sua tren may em). Gop theo tung muc: ban nao at lon hon thi thang.
// Xoa = giu "bia mo" { xoa: 1, at } de may khac biet ma xoa theo (bia mo qua 60 ngay thi bo).
const path = require('path');
const { giong } = require('./tu-kiem');

const NGAY = /^\d{4}-\d{2}-\d{2}$/;
const CAP = /^[a-z0-9]{2,10}$/;
const DE = /^[a-z0-9-]{3,24}$/;
const CHU_TOI_DA = 600, BIA_MO_MS = 60 * 86400000;

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'so-tay.json');
  const laObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  const so = (x, max) => { const n = Math.floor(Number(x)); return Number.isFinite(n) && n >= 0 ? Math.min(max, n) : 0; };

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS so_tay (' +
        'user_id VARCHAR(36) NOT NULL PRIMARY KEY, ' +
        'data MEDIUMTEXT NOT NULL, ' +
        'updated_ms BIGINT NOT NULL DEFAULT 0, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }
  async function doc(uid) {
    let x = null;
    if (!d.USE_DB) x = (d.readJsonFile(FILE) || {})[uid];
    else {
      const [rows] = await d.db().query('SELECT data FROM so_tay WHERE user_id = ?', [uid]);
      if (rows[0]) { try { x = JSON.parse(rows[0].data); } catch (e) { x = null; } }
    }
    x = laObj(x) ? x : {};
    return { chuSai: laObj(x.chuSai) ? x.chuSai : {}, keHoach: laObj(x.keHoach) ? x.keHoach : {} };
  }
  async function ghi(uid, data) {
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      all[uid] = data;
      d.writeJsonFile(FILE, all);
      return;
    }
    await d.db().query(
      'INSERT INTO so_tay (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)',
      [uid, JSON.stringify(data), Date.now()]
    );
  }

  // Lam sach 1 muc may em gui len (sai dang thi bo)
  function sachChu(e) {
    if (!laObj(e)) return null;
    const at = so(e.at, 9e15);
    if (!at) return null;
    if (e.xoa) return { xoa: 1, at };
    if (!NGAY.test(e.due)) return null;
    return { box: so(e.box, 5), due: e.due, sai: so(e.sai, 999), cap: CAP.test(e.cap) ? e.cap : '', at };
  }
  function sachKh(e) {
    if (!laObj(e)) return null;
    const at = so(e.at, 9e15);
    if (!at) return null;
    if (e.xoa) return { xoa: 1, at };
    if (!NGAY.test(e.ngay) || !NGAY.test(e.bd) || !Array.isArray(e.l0) || !Array.isArray(e.e0)) return null;
    return {
      ngay: e.ngay, bd: e.bd, nh: so(e.nh, 800), at,
      l0: e.l0.map((n) => so(n, 999)).filter(Boolean).slice(0, 200),
      e0: e.e0.filter((k) => typeof k === 'string' && DE.test(k)).slice(0, 40),
    };
  }
  // Gop kho `moi` (may em) vao `cu` (may chu). Tra ve true neu cu doi.
  function gopKho(cu, moi, sach, khoaHopLe, toiDa) {
    let doi = false;
    if (!laObj(moi)) return false;
    Object.keys(moi).slice(0, toiDa * 2).forEach((k) => {
      if (!khoaHopLe(k)) return;
      const e = sach(moi[k]);
      if (!e) return;
      const c = cu[k];
      if (c && (c.at || 0) >= e.at) return;
      if (!c && Object.keys(cu).length >= toiDa) return;
      cu[k] = e; doi = true;
    });
    const han = Date.now() - BIA_MO_MS;
    Object.keys(cu).forEach((k) => { if (cu[k].xoa && cu[k].at < han) { delete cu[k]; doi = true; } });
    return doi;
  }
  const laChu = (k) => typeof k === 'string' && k.length >= 1 && k.length <= 2 && /^[\u3400-\u9fff\u{20000}-\u{2ffff}]$/u.test(k);

  // GET: lay so tay; POST: gui kho tren may len gop, tra lai ban da gop
  app.get('/api/so-tay', d.requireAuth, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    res.json(await doc(req.user.id));
  }));
  app.post('/api/so-tay', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    if (d.quaNhieu('so-tay', uid, 120, 10 * 60 * 1000)) return res.status(429).json({ error: 'Em gửi hơi nhanh, đợi một lát nhé.' });
    const b = req.body || {};
    const data = await doc(uid);
    const doi1 = gopKho(data.chuSai, b.chuSai, sachChu, laChu, CHU_TOI_DA);
    const doi2 = gopKho(data.keHoach, b.keHoach, sachKh, (k) => CAP.test(k), 20);
    if (doi1 || doi2) await ghi(uid, data);
    res.set('Cache-Control', 'private, no-store');
    res.json(data);
  }));

  async function kiem(uid) { // tu-kiem.js
    const x = { chuSai: { 请: { box: 1, due: '2027-01-02', sai: 1, cap: 'hsk1', at: 1 } }, keHoach: {} };
    await ghi(uid, x); await ghi(uid, x);
    giong(await doc(uid), x, 'sổ tay chữ viết lại');
  }
  return { initTable, kiem };
};
