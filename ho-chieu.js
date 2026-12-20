'use strict';
// "Ho Chieu Van Dam 万里行" (/ho-chieu) — luu con dau theo tai khoan + cong sao khi dong dau (2026-12-18, co giao: "ok lam ca 2 di").
// Tro choi chay tren may hoc sinh (nguon: mau-game/ho-chieu-van-dam/nguon); may chu luu con dau va tinh sao:
//  - Lan dau dong dau 1 noi: BANG[sao] = 4 / 7 / 10 sao. Choi lai dat cao hon: bu phan chenh. Ngay khac ghe lai: them 1–3 sao.
//  - Nam trong tran sao tro choi moi ngay (STAR_GAME_DAY_CAP). Het tran thi phan con thieu duoc tra vao lan ghe sau.
//  - "Xoa hanh trinh" chi xoa con dau, KHONG xoa so sao da tra (thuong) — khong xoa di choi lai de lay sao duoc.
//  - dot: so lan xoa. May khac con giu ban cu (dot nho hon) thi bo ban cu, khong dua con dau da xoa tro lai.
// Du lieu 1 em: { v: 1, dot, den: { id: { luc, dam, sao, lan } }, duong: [id...], thuong: { id: { tt: sao da tra, ng: ngay tra } } }
const fs = require('fs');
const path = require('path');

const BANG = [0, 4, 7, 10];
// Danh sach diem den lay thang tu file game da dung -> them noi moi trong du-lieu.js la may chu tu biet
function docNoi() {
  try {
    const s = fs.readFileSync(path.join(__dirname, 'public/js/ho-chieu.js'), 'utf8');
    return Array.from(s.matchAll(/\bid: '([a-z0-9]+)', zh: '/g), (m) => m[1]);
  } catch (e) { return []; }
}

module.exports = function (app, d) {
  const R = '/api/ho-chieu';
  const FILE = path.join(d.DATA_DIR, 'ho-chieu.json');
  const NOI = docNoi();
  if (!NOI.length) console.warn('Ho chieu: khong doc duoc danh sach diem den tu public/js/ho-chieu.js');
  const nguyen = (x, a, b) => { const n = Math.floor(Number(x)); return Number.isFinite(n) ? Math.max(a, Math.min(b, n)) : a; };

  function locDen(x) {
    const out = {};
    NOI.forEach((id) => {
      const t = x && x[id];
      if (!t || typeof t !== 'object') return;
      const luc = nguyen(t.luc, 0, Date.now());
      out[id] = { luc: luc || Date.now(), dam: nguyen(t.dam, 400, 1000), sao: nguyen(t.sao, 1, 3), lan: nguyen(t.lan, 1, 9999) };
    });
    return out;
  }
  const locDuong = (x) => (Array.isArray(x) ? x : []).filter((id) => NOI.indexOf(id) >= 0).slice(-40);
  function chuan(x) {
    x = x && typeof x === 'object' ? x : {};
    const thuong = {};
    NOI.forEach((id) => { const t = x.thuong && x.thuong[id]; if (t) thuong[id] = { tt: nguyen(t.tt, 0, 99), ng: typeof t.ng === 'string' ? t.ng : '' }; });
    return { v: 1, dot: nguyen(x.dot, 0, 1e6), den: locDen(x.den), duong: locDuong(x.duong), thuong };
  }
  const xem = (r) => ({ dot: r.dot, den: r.den, duong: r.duong });

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS ho_chieu (' +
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
      const [rows] = await d.db().query('SELECT data FROM ho_chieu WHERE user_id = ?', [uid]);
      if (rows.length) { try { x = JSON.parse(rows[0].data); } catch (e) { x = null; } }
    }
    return chuan(x);
  }
  async function ghi(uid, r) {
    if (!d.USE_DB) { const all = d.readJsonFile(FILE) || {}; all[uid] = r; d.writeJsonFile(FILE, all); return; }
    await d.db().query(
      'INSERT INTO ho_chieu (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_ms=VALUES(updated_ms)',
      [uid, JSON.stringify(r), Date.now()]
    );
  }
  // Cac lan luu cua cung 1 em chay lan luot (em mo 2 may)
  const khoa = new Map();
  function tuanTu(uid, fn) {
    const p = (khoa.get(uid) || Promise.resolve()).catch(() => {}).then(fn);
    khoa.set(uid, p);
    const don = () => { if (khoa.get(uid) === p) khoa.delete(uid); };
    p.then(don, don);
    return p;
  }
  function tinhThuong(t, sao, homNay) { // so sao nen tra cho lan dong dau nay (chua xet tran ngay)
    const thieu = BANG[sao] - (t ? t.tt : 0);
    if (thieu > 0) return thieu;
    return t && t.ng === homNay ? 0 : sao;
  }

  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => { res.json(xem(await doc(req.user.id))); }));

  // Gop ban tren may em voi ban trong tai khoan: giu diem cao nhat, ngay di dau tien. KHONG cong sao.
  app.post(R + '/dong-bo', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, b = req.body || {};
    res.json(await tuanTu(uid, async () => {
      const r = await doc(uid), truoc = JSON.stringify(r);
      if (nguyen(b.dot, 0, 1e6) === r.dot) {
        const m = locDen(b.den);
        Object.keys(m).forEach((id) => {
          const a = r.den[id], c = m[id];
          r.den[id] = a ? { luc: Math.min(a.luc, c.luc), dam: Math.max(a.dam, c.dam), sao: Math.max(a.sao, c.sao), lan: Math.max(a.lan, c.lan) } : c;
        });
        if (!r.duong.length) r.duong = locDuong(b.duong);
      }
      if (JSON.stringify(r) !== truoc) await ghi(uid, r);
      return xem(r);
    }));
  }));

  // Vua dong 1 con dau: { id, dam, sao, dot }
  app.post(R + '/dau', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, b = req.body || {}, id = String(b.id || '');
    if (NOI.indexOf(id) < 0) return res.status(400).json({ error: 'Không có điểm đến này.' });
    const dam = nguyen(b.dam, 400, 1000), sao = nguyen(b.sao, 1, 3);
    res.json(await tuanTu(uid, async () => {
      const r = await doc(uid);
      if (nguyen(b.dot, 0, 1e6) !== r.dot) return { nhan: 0, boQua: true, h: xem(r) }; // dau dong truoc khi em xoa hanh trinh o may khac
      const a = r.den[id];
      r.den[id] = { luc: a ? a.luc : Date.now(), dam: Math.max(dam, a ? a.dam : 0), sao: Math.max(sao, a ? a.sao : 0), lan: (a ? a.lan : 0) + 1 };
      if (r.duong[r.duong.length - 1] !== id) r.duong = r.duong.concat(id).slice(-40);
      const homNay = d.vnDayKey(), t = r.thuong[id], can = tinhThuong(t, sao, homNay);
      const kq = can ? await d.congSaoGame(uid, can) : { nhan: 0 };
      if (kq.nhan) r.thuong[id] = { tt: Math.min(99, Math.max(t ? t.tt : 0, Math.min(BANG[sao], (t ? t.tt : 0) + kq.nhan))), ng: homNay };
      await ghi(uid, r);
      // Nhiem vu vui hoc moi ngay (vui-hoc.js): moi lan dong dau = 1 luot
      let nv = null;
      if (d.vuiHoc) { try { nv = await d.vuiHoc.ghi(uid, 'ho-chieu', Math.max(1, kq.nhan)); } catch (e) { console.error('Ho chieu -> vui hoc:', e.message); } }
      return Object.assign({ nhan: kq.nhan, hetTran: can > kq.nhan, tran: d.STAR_GAME_DAY_CAP, h: xem(r) }, nv ? { vuiHoc: nv } : {});
    }));
  }));

  app.post(R + '/xoa', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    res.json(await tuanTu(uid, async () => {
      const r = await doc(uid);
      r.den = {}; r.duong = []; r.dot += 1;
      await ghi(uid, r);
      return xem(r);
    }));
  }));

  async function kiem(uid) { // tu-kiem.js
    const x = chuan(null);
    await ghi(uid, x); await ghi(uid, x);
    require('./tu-kiem').giong(await doc(uid), x, 'hộ chiếu');
  }
  return { initTable, kiem, _thu: { NOI, tinhThuong, chuan } };
};
