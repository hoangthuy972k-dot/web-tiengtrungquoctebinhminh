'use strict';
// Nut noi "Hỏi cô qua Zalo" (2026-12-24): link Zalo do co tu dien o /admin tab "🏅 Bảng vàng & Zalo".
// De trong thi nut an (web khong tu dat so nao). Chi nhan link zalo.me hoac so dien thoai (doi thanh https://zalo.me/<so>).
// GET /api/lien-he (cong khai) · GET/POST /api/admin/lien-he
const path = require('path');

const K = 'lien-he';
// "09xx xxx xxx" / "+849xxxxxxxx" -> https://zalo.me/09xxxxxxxx ; link zalo.me / chat.zalo.me / oa.zalo.me giu nguyen
function chuanZalo(s) {
  const t = String(s == null ? '' : s).trim();
  if (!t) return '';
  const so = t.replace(/[\s.\-()]/g, '');
  if (/^\+?\d{9,12}$/.test(so)) return 'https://zalo.me/' + (so.startsWith('+84') ? '0' + so.slice(3) : so.replace(/^\+/, ''));
  let u;
  try { u = new URL(/^https?:\/\//i.test(t) ? t : 'https://' + t); } catch (e) { return null; }
  if (!/^(zalo\.me|chat\.zalo\.me|oa\.zalo\.me)$/i.test(u.hostname) || u.username || u.password) return null;
  u.protocol = 'https:';
  return u.toString().slice(0, 200);
}

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'lien-he.json');
  let nho = null;
  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS cai_dat_web (k VARCHAR(80) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
  }
  async function doc() {
    if (nho) return nho;
    let x = null;
    if (!d.USE_DB) x = d.readJsonFile(FILE);
    else {
      const [r] = await d.db().query('SELECT data FROM cai_dat_web WHERE k = ?', [K]);
      try { x = r.length ? JSON.parse(r[0].data) : null; } catch (e) { x = null; }
    }
    nho = { zalo: (x && chuanZalo(x.zalo)) || '' };
    return nho;
  }
  app.get('/api/lien-he', d.asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.json(await doc());
  }));
  app.get('/api/admin/lien-he', d.requireAdmin, d.asyncRoute(async (req, res) => { res.json(await doc()); }));
  app.post('/api/admin/lien-he', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const z = chuanZalo(req.body && req.body.zalo);
    if (z === null) return res.status(400).json({ error: 'Link chưa đúng. Cô dán link dạng https://zalo.me/... hoặc gõ số điện thoại Zalo.' });
    const x = { zalo: z };
    if (!d.USE_DB) d.writeJsonFile(FILE, x);
    else await d.db().query('INSERT INTO cai_dat_web (k, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', [K, JSON.stringify(x), Date.now()]);
    nho = x;
    res.json(x);
  }));
  return { initTable };
};
