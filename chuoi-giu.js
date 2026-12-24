'use strict';
// "Streak biet tha thu" (2026-12-24, bao cao "Thiết kế giữ chân người học" muc 1): the giu chuoi + sua chuoi.
// - The giu chuoi 🧊: em giu toi da TOI_DA the, doi bang sao hoc tap (GIA sao / the). Sao KHONG tru vao bang stars
//   (bang xep hang giu nguyen) — module nay ghi rieng so sao da tieu (saoTieu). Vi sao dung CHUNG voi nong trai:
//   so du = tong sao - sao nong trai da tieu - sao the giu chuoi da tieu (nong-trai.js tru ca phan nay qua d.saoTieuNgoai).
// - Client (app.js xetGiuChuoi) tu dung the cho ngay em lo, roi gui ngay do len cung luc dong bo tien do
//   (POST /api/scores/sync, truong chuoiGiu.dung). May chu chi nhan ngay moi khi em con the (mua - da dung > 0).
// - Sua chuoi 🔧: lo hom qua (khong co the / ngay nghi phep), hom nay lam them 1 viec hoc -> client gui ngay lo
//   (chuoiGiu.sua). Ngay sua / ngay dung the giu chuoi nhung KHONG cong them vao so ngay (giong ngay nghi phep).
// Du lieu 1 em: { mua: so the da doi, dung: [ngay], sua: [ngay], saoTieu: so sao da tieu, at: ms }
// Luu: MySQL bang chuoi_giu · khong DB: DATA_DIR/chuoi_giu.json.
const path = require('path');

const TOI_DA = 2;          // giu toi da 2 the
const GIA = 50;            // sao / the
const LUI_DUNG = 14;       // chi nhan ngay dung the trong 14 ngay gan nhat
const LUI_SUA = 7;         // chi nhan ngay sua chuoi trong 7 ngay gan nhat
const MAX_NGAY = 400;      // toi da so ngay luu moi danh sach
const LA_NGAY = /^\d{4}-\d{2}-\d{2}$/;

module.exports = function (app, o) {
  const FILE = path.join(o.DATA_DIR, 'chuoi_giu.json');
  const congNgay = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);

  async function initTable() {
    if (!o.USE_DB) return;
    await o.db().query(
      'CREATE TABLE IF NOT EXISTS chuoi_giu (' +
        'user_id VARCHAR(36) PRIMARY KEY, ' +
        'data TEXT NOT NULL, ' +
        'updated_ms BIGINT NOT NULL, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }
  function chuan(x) {
    x = x && typeof x === 'object' ? x : {};
    const ds = (a) => (Array.isArray(a) ? a.filter((k) => typeof k === 'string' && LA_NGAY.test(k)) : []);
    return { mua: Math.max(0, Number(x.mua) || 0), dung: ds(x.dung), sua: ds(x.sua), saoTieu: Math.max(0, Number(x.saoTieu) || 0), at: Number(x.at) || 0 };
  }
  async function doc(uid) {
    let x = null;
    if (!o.USE_DB) x = (o.readJsonFile(FILE) || {})[uid] || null;
    else {
      const [rows] = await o.db().query('SELECT data FROM chuoi_giu WHERE user_id = ?', [uid]);
      if (rows.length) { try { x = JSON.parse(rows[0].data); } catch (e) { x = null; } }
    }
    return chuan(x);
  }
  async function ghi(uid, r) {
    r.at = Date.now();
    if (!o.USE_DB) { const all = o.readJsonFile(FILE) || {}; all[uid] = r; o.writeJsonFile(FILE, all); return; }
    await o.db().query(
      'INSERT INTO chuoi_giu (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_ms=VALUES(updated_ms)',
      [uid, JSON.stringify(r), r.at]
    );
  }
  // Xu ly lan luot tung em (2 may dong bo / bam mua cung luc khong de nhau)
  const khoa = new Map();
  function tuanTu(uid, fn) {
    const p = (khoa.get(uid) || Promise.resolve()).catch(() => {}).then(fn);
    khoa.set(uid, p);
    const don = () => { if (khoa.get(uid) === p) khoa.delete(uid); };
    p.then(don, don);
    return p;
  }

  const conThe = (r) => Math.max(0, Math.min(TOI_DA, r.mua - r.dung.length));
  const choClient = (r) => ({ the: conThe(r), toiDa: TOI_DA, gia: GIA, dung: r.dung.slice(-60), sua: r.sua.slice(-60) });

  // So sao con lai (vi chung voi nong trai)
  async function saoCo(uid, r) {
    const s = await o.loadStar(uid);
    let nt = 0;
    try { nt = o.saoTieuNongTrai ? Number(await o.saoTieuNongTrai(uid)) || 0 : 0; } catch (e) { nt = 0; }
    return Math.max(0, (s.total || 0) - nt - (r.saoTieu || 0));
  }

  // Gop ngay dung the / ngay sua tu client (POST /api/scores/sync). x: { dung: [ngay], sua: [ngay] }
  async function gop(uid, x) {
    if (!x || typeof x !== 'object') return null;
    const hn = o.vnDayKey();
    const loc = (a, lui) => (Array.isArray(a) ? a : []).slice(0, 60)
      .filter((k) => typeof k === 'string' && LA_NGAY.test(k) && k <= hn && k >= congNgay(hn, -lui));
    const dungMoi = loc(x.dung, LUI_DUNG), suaMoi = loc(x.sua, LUI_SUA);
    if (!dungMoi.length && !suaMoi.length) return null;
    return tuanTu(uid, async () => {
      const r = await doc(uid);
      let doi = false;
      dungMoi.sort().forEach((k) => {
        if (r.dung.indexOf(k) >= 0 || r.mua - r.dung.length <= 0) return; // het the thi khong nhan
        r.dung.push(k); doi = true;
      });
      suaMoi.forEach((k) => { if (r.sua.indexOf(k) < 0) { r.sua.push(k); doi = true; } });
      if (!doi) return r;
      r.dung = r.dung.sort().slice(-MAX_NGAY);
      r.sua = r.sua.sort().slice(-MAX_NGAY);
      await ghi(uid, r);
      return r;
    });
  }
  async function cua(uid) { return choClient(await doc(uid)); }

  app.get('/api/chuoi-giu', o.requireAuth, o.asyncRoute(async (req, res) => {
    const r = await doc(req.user.id);
    res.json(Object.assign(choClient(r), { sao: await saoCo(req.user.id, r) }));
  }));

  // Doi sao lay 1 the giu chuoi
  app.post('/api/chuoi-giu/mua', o.requireAuth, o.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    const khoaVi = o.khoaVi || ((u, f) => f());
    const kq = await khoaVi(uid, () => tuanTu(uid, async () => {
      const r = await doc(uid);
      if (conThe(r) >= TOI_DA) return { loi: 'Em đang giữ đủ ' + TOI_DA + ' thẻ rồi — dùng bớt rồi đổi thêm nhé.' };
      const co = await saoCo(uid, r);
      if (co < GIA) return { loi: 'Cần ' + GIA + ' ⭐ để đổi 1 thẻ (em đang có ' + co + ' ⭐). Học thêm chút nữa là đủ!' };
      r.mua += 1;
      r.saoTieu += GIA;
      await ghi(uid, r);
      return Object.assign(choClient(r), { ok: true, sao: co - GIA });
    }));
    if (kq.loi) return res.status(400).json({ error: kq.loi });
    res.json(kq);
  }));

  async function kiem(uid) { // tu-kiem.js
    const x = { mua: 1, dung: ['2026-01-02'], sua: [], saoTieu: GIA, at: 0 };
    await ghi(uid, x); await ghi(uid, x);
    const y = await doc(uid);
    require('./tu-kiem').giong({ mua: y.mua, dung: y.dung, saoTieu: y.saoTieu }, { mua: 1, dung: ['2026-01-02'], saoTieu: GIA }, 'thẻ giữ chuỗi');
  }

  const api = { initTable, kiem, cua, gop, saoDaTieu: async (uid) => (await doc(uid)).saoTieu, TOI_DA, GIA };
  o.chuoiGiu = api; // server.js: /api/scores/sync gop ngay dung the / sua chuoi; userProgress tra trang thai the
  return api;
};
