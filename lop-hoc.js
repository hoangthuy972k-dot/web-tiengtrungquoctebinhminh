'use strict';
// "Lớp học cùng cô" (/lop-hoc, 2026-12-20, co giao duyet): co tu dien lop sap mo + cam nhan hoc vien o /admin tab "🎓 Lớp của cô".
//  - Khach chi thay lop co bat "Hiện trên web". Chua co lop nao thi trang van mo duoc, chi co nut nhan Zalo.
//  - Khong thu thong tin khach: nut dang ky mo Zalo cua co.
const path = require('path');
const crypto = require('crypto');
const TOI_DA_LOP = 30, TOI_DA_CN = 20;

const chu = (s, n, dong) => {
  let t = String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '');
  t = dong ? t.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n') : t.replace(/\s+/g, ' ');
  return t.trim().slice(0, n);
};
const ma = (x) => (/^[a-z0-9]{6,16}$/.test(String(x || '')) ? String(x) : crypto.randomBytes(5).toString('hex'));
const ngay = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) && !Number.isNaN(Date.parse(s)) ? String(s) : '');

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'lop-hoc.json');
  let nho = null;
  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS cai_dat_web (k VARCHAR(80) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
  }
  function chuan(b) {
    b = b && typeof b === 'object' ? b : {};
    const tenCap = (d.mucLucBai && d.mucLucBai() || {}).tenCap || {};
    return {
      loiGioi: chu(b.loiGioi, 800, true),
      lop: (Array.isArray(b.lop) ? b.lop : []).slice(0, TOI_DA_LOP).map((x) => ({
        id: ma(x && x.id), hien: !!(x && x.hien), ten: chu(x && x.ten, 90), cap: tenCap[x && x.cap] ? x.cap : '', khaiGiang: ngay(x && x.khaiGiang),
        lich: chu(x && x.lich, 120), hinhThuc: chu(x && x.hinhThuc, 120), hocPhi: chu(x && x.hocPhi, 90), cho: chu(x && x.cho, 60), ghiChu: chu(x && x.ghiChu, 500, true),
      })).filter((x) => x.ten),
      camNhan: (Array.isArray(b.camNhan) ? b.camNhan : []).slice(0, TOI_DA_CN).map((x) => ({
        id: ma(x && x.id), hien: !!(x && x.hien), ten: chu(x && x.ten, 60), lop: chu(x && x.lop, 60), nd: chu(x && x.nd, 500, true),
      })).filter((x) => x.ten && x.nd),
    };
  }
  async function doc() {
    if (nho) return nho;
    let x = null;
    if (!d.USE_DB) x = d.readJsonFile(FILE);
    else {
      const [r] = await d.db().query('SELECT data FROM cai_dat_web WHERE k = ?', ['lop-hoc']);
      try { x = r.length ? JSON.parse(r[0].data) : null; } catch (e) { x = null; }
    }
    nho = chuan(x);
    return nho;
  }

  app.get('/api/lop-hoc', d.asyncRoute(async (req, res) => {
    const x = await doc(), hn = d.vnDayKey();
    const tenCap = (d.mucLucBai && d.mucLucBai() || {}).tenCap || {};
    const lop = x.lop.filter((l) => l.hien).map((l) => ({ ten: l.ten, cap: l.cap, tenCap: tenCap[l.cap] || '', khaiGiang: l.khaiGiang, daMo: !!(l.khaiGiang && l.khaiGiang < hn),
      lich: l.lich, hinhThuc: l.hinhThuc, hocPhi: l.hocPhi, cho: l.cho, ghiChu: l.ghiChu }));
    // lop sap khai giang len truoc, gan nhat truoc; chua co ngay; roi lop da khai giang
    const hang = (l) => (l.daMo ? 2 : l.khaiGiang ? 0 : 1);
    lop.sort((a, b) => hang(a) - hang(b) || (a.khaiGiang || '').localeCompare(b.khaiGiang || ''));
    res.setHeader('Cache-Control', 'no-cache');
    res.json({ loiGioi: x.loiGioi, lop, camNhan: x.camNhan.filter((c) => c.hien).map((c) => ({ ten: c.ten, lop: c.lop, nd: c.nd })) });
  }));
  app.get('/api/admin/lop-hoc', d.requireAdmin, d.asyncRoute(async (req, res) => { res.json(await doc()); }));
  app.post('/api/admin/lop-hoc', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const x = chuan(req.body);
    const s = JSON.stringify(x);
    if (!d.USE_DB) d.writeJsonFile(FILE, x);
    else await d.db().query('INSERT INTO cai_dat_web (k, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)',
      ['lop-hoc', s.replace(/[\u007f-\uffff]/g, (c) => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4)), Date.now()]);
    nho = x;
    res.json(x);
  }));
  return { initTable };
};
