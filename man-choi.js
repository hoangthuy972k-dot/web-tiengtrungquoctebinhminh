'use strict';
// San choi chu Han (/game): MAN CHOI 3 sao + ky luc theo tai khoan + xep hang trong lop (2026-12-20, co giao duyet).
//  - Man = 1 bai hoc cua cap ("hsk1v3:3") hoac man on sau moi 5 bai ("hsk1v3:on5" = on bai 1-5). Moi tro co bo man rieng.
//  - Ky luc (kl) = diem cao nhat tung tro, gom ca tro khong chia man.
//  - Sao man KHONG phai sao tich luy (khong cong xu, khong vao giai dau) nen nhan so tu may em; luc gop luon lay ban cao hon.
//  - Xep hang lop: tong sao man; chi tra 5 ban dau + hang cua chinh em (cac ban diem thap khong bi neu ten).
const path = require('path');
const { giong } = require('./tu-kiem');

const KHOA_TRO = /^[a-z0-9_-]{2,24}$/;
const KHOA_MAN = /^([a-z0-9]{2,10}):(on)?(\d{1,3})$/;
const TRO_TOI_DA = 60, DIEM_TOI_DA = 1000000, MOI_CHANG = 5, TOP = 5;

module.exports = function (app, d) {
  const R = '/api/man-choi';
  const FILE = path.join(d.DATA_DIR, 'man-choi.json');
  const so = (x, b) => { const n = Math.floor(Number(x)); return Number.isFinite(n) && n > 0 ? Math.min(b, n) : 0; };
  const laObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS man_choi (' +
        'user_id VARCHAR(36) NOT NULL PRIMARY KEY, ' +
        'data MEDIUMTEXT NOT NULL, ' +
        'updated_ms BIGINT NOT NULL DEFAULT 0, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }

  // { uid: { kl: { tro: diem }, man: { tro: { man: [sao, diem] } } } }
  async function docNhieu(ids) {
    const out = {};
    if (!ids.length) return out;
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      ids.forEach((u) => { if (all[u]) out[u] = all[u]; });
      return out;
    }
    const [rows] = await d.db().query('SELECT user_id, data FROM man_choi WHERE user_id IN (?)', [ids]);
    rows.forEach((r) => { try { out[r.user_id] = JSON.parse(r.data); } catch (e) { /* bo qua */ } });
    return out;
  }
  async function ghi(uid, data) {
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      all[uid] = data;
      d.writeJsonFile(FILE, all);
      return;
    }
    await d.db().query(
      'INSERT INTO man_choi (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)',
      [uid, JSON.stringify(data), Date.now()]
    );
  }

  // Man phai co that: cap dang co tren web, so bai khong vuot so bai cua cap
  function manCoThat(k) {
    const m = KHOA_MAN.exec(k);
    if (!m) return false;
    const ds = (d.mucLucBai().theoCap || {})[m[1]];
    const n = Number(m[3]), dai = ds ? ds.length : 0;
    if (!dai || n < 1 || n > dai) return false;
    return !m[2] || n === dai || n % MOI_CHANG === 0;
  }
  // Gop du lieu may em vao ban tren may chu, so nao cao hon thi lay. Tra ve true neu co doi.
  function gop(cu, moi) {
    let doi = false;
    if (laObj(moi.kl)) {
      Object.keys(moi.kl).slice(0, TRO_TOI_DA).forEach((t) => {
        const n = so(moi.kl[t], DIEM_TOI_DA);
        if (!KHOA_TRO.test(t) || !n || n <= (cu.kl[t] || 0) || (!cu.kl[t] && Object.keys(cu.kl).length >= TRO_TOI_DA)) return;
        cu.kl[t] = n; doi = true;
      });
    }
    if (laObj(moi.man)) {
      Object.keys(moi.man).slice(0, TRO_TOI_DA).forEach((t) => {
        if (!KHOA_TRO.test(t) || !laObj(moi.man[t]) || (!cu.man[t] && Object.keys(cu.man).length >= TRO_TOI_DA)) return;
        Object.keys(moi.man[t]).slice(0, 400).forEach((k) => {
          const x = moi.man[t][k];
          if (!Array.isArray(x) || !manCoThat(k)) return;
          const c = (cu.man[t] && cu.man[t][k]) || [0, 0];
          const s = Math.max(c[0], so(x[0], 3)), p = Math.max(c[1], so(x[1], DIEM_TOI_DA));
          if (s === c[0] && p === c[1]) return;
          (cu.man[t] = cu.man[t] || {})[k] = [s, p]; doi = true;
        });
      });
    }
    return doi;
  }
  const chuan = (x) => ({ kl: Object.assign(Object.create(null), (x && x.kl) || {}), man: Object.assign(Object.create(null), (x && x.man) || {}) });

  app.post(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    if (d.quaNhieu('man-choi', uid, 120, 10 * 60 * 1000)) return res.status(429).json({ error: 'Em gửi hơi nhanh, đợi một lát nhé.' });
    const data = chuan((await docNhieu([uid]))[uid]);
    if (gop(data, req.body || {})) await ghi(uid, data);
    res.set('Cache-Control', 'private, no-store');
    res.json({ kl: data.kl, man: data.man });
  }));

  // ?tro=tocdo: chi tinh 1 tro; khong co: tong moi tro
  app.get(R + '/lop', d.requireAuth, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const me = req.user.id, tro = String(req.query.tro || '');
    const st = await d.loadClassState();
    const mem = st.members && st.members[me];
    const lop = mem && (st.classes || []).find((c) => c.id === mem.classId);
    if (!lop) return res.json({ lop: null });
    const ids = Object.keys(st.members).filter((u) => st.members[u].classId === lop.id);
    const all = await docNhieu(ids);
    const ds = ids.map((u) => {
      const man = (all[u] && all[u].man) || {};
      let sao = 0, soMan = 0;
      (tro ? (Object.prototype.hasOwnProperty.call(man, tro) ? [tro] : []) : Object.keys(man)).forEach((t) => Object.keys(man[t]).forEach((k) => { if (man[t][k][0] > 0) { sao += man[t][k][0]; soMan++; } }));
      return { u, sao, soMan };
    }).filter((x) => x.sao > 0).sort((a, b) => b.sao - a.sao || (b.u === me) - (a.u === me) || a.soMan - b.soMan); // bang sao: em dung truoc de thay ten minh
    // bang sao thi bang hang
    ds.forEach((x, i) => { x.hang = i && ds[i - 1].sao === x.sao ? ds[i - 1].hang : i + 1; });
    const ten = await d.loadUserNames();
    const i = ds.findIndex((x) => x.u === me);
    const tren = i > 0 ? ds.slice(0, i).reverse().find((x) => x.sao > ds[i].sao) : null;
    res.json({
      lop: lop.name,
      top: ds.slice(0, TOP).map((x) => ({ hang: x.hang, ten: ten[x.u] || (x.u === me ? req.user.name : '') || 'Bạn học', sao: x.sao, la: x.u === me })),
      em: i < 0 ? null : { hang: ds[i].hang, sao: ds[i].sao, canThem: tren ? tren.sao - ds[i].sao : 0 },
    });
  }));

  async function kiem(uid) { // tu-kiem.js
    const x = { kl: { tocdo: 120 }, man: { tocdo: { 'hsk1v3:1': [3, 120] } } };
    await ghi(uid, x); await ghi(uid, x);
    giong((await docNhieu([uid]))[uid], x, 'sao màn');
  }
  return { initTable, kiem };
};
