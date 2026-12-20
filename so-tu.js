'use strict';
// So tu cua em (/so-tu) — 2026-12-15, co giao: cai thien phan hoc bai.
// Em bam ☆ tren the tu (Tu moi) -> tu vao so rieng, di theo tai khoan (may nao cung thay).
// Du lieu 1 em: { tu: { '<zh>': { py, vn, hv, u: url bai, at: ms } } } — toi da SO_MAX tu.
const path = require('path');

const SO_MAX = 600;

module.exports = function (app, d) {
  const R = '/api/so-tu';
  const FILE = path.join(d.DATA_DIR, 'so-tu.json');
  const chuoi = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS so_tu (' +
        'user_id VARCHAR(36) PRIMARY KEY, ' +
        'data MEDIUMTEXT NOT NULL, ' +
        'updated_ms BIGINT NOT NULL, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }
  async function doc(uid) {
    let x = null;
    if (!d.USE_DB) x = (d.readJsonFile(FILE) || {})[uid] || null;
    else {
      const [rows] = await d.db().query('SELECT data FROM so_tu WHERE user_id = ?', [uid]);
      if (rows.length) { try { x = JSON.parse(rows[0].data); } catch (e) { x = null; } }
    }
    return { tu: x && x.tu && typeof x.tu === 'object' ? x.tu : {} };
  }
  async function ghi(uid, r) {
    if (!d.USE_DB) { const all = d.readJsonFile(FILE) || {}; all[uid] = r; d.writeJsonFile(FILE, all); return; }
    await d.db().query(
      'INSERT INTO so_tu (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_ms=VALUES(updated_ms)',
      [uid, JSON.stringify(r), Date.now()]
    );
  }
  const khoa = new Map();
  function tuanTu(uid, fn) {
    const p = (khoa.get(uid) || Promise.resolve()).catch(() => {}).then(fn);
    khoa.set(uid, p);
    const don = () => { if (khoa.get(uid) === p) khoa.delete(uid); };
    p.then(don, don);
    return p;
  }
  function locTu(x) {
    const zh = chuoi(x && x.zh, 16);
    if (!zh || !/[㐀-鿿]/.test(zh)) return null;
    let u = chuoi(x.u, 120);
    if (u && !/^\/lessons\/[\w-]+\.html$/.test(u)) u = '';
    return { zh, v: { py: chuoi(x.py, 60), vn: chuoi(x.vn, 160), hv: chuoi(x.hv, 60), u, at: Date.now() } };
  }

  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    res.json(await doc(req.user.id));
  }));

  // { them: [{ zh, py, vn, hv, u }] } va / hoac { bo: ['zh', ...] }
  app.post(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const b = req.body || {};
    const them = (Array.isArray(b.them) ? b.them : []).slice(0, 100).map(locTu).filter(Boolean);
    const bo = (Array.isArray(b.bo) ? b.bo : []).slice(0, 100).map((z) => chuoi(z, 16)).filter(Boolean);
    const x = await tuanTu(req.user.id, async () => {
      const r = await doc(req.user.id);
      bo.forEach((z) => { delete r.tu[z]; });
      let day = false;
      them.forEach((t) => {
        if (r.tu[t.zh]) { Object.assign(r.tu[t.zh], t.v, { at: r.tu[t.zh].at }); return; }
        if (Object.keys(r.tu).length >= SO_MAX) { day = true; return; }
        r.tu[t.zh] = t.v;
      });
      await ghi(req.user.id, r);
      return Object.assign(r, day ? { day: true, toiDa: SO_MAX } : {});
    });
    res.json(x);
  }));

  async function kiem(uid) { // tu-kiem.js
    const x = { tu: { 你好: { zh: '你好', vn: 'xin chào' } } };
    await ghi(uid, x); await ghi(uid, x);
    require('./tu-kiem').giong(await doc(uid), x, 'sổ từ');
  }
  return { initTable, kiem };
};
