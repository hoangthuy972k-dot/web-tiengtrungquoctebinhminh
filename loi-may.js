'use strict';
// "Loi hoc sinh gap" (2026-12-20, co giao duyet): web tu ghi lai loi tren may hoc sinh de sua som, khong phai doi co gap moi biet.
//  - Trinh duyet: public/js/bao-loi.js gui POST /api/loi-may (loi lenh, khong phat duoc tieng, file / anh khong tai duoc).
//  - May chu: yeu cau /api tra 500 -> ghiMayChu() (server.js goi).
//  - Gom loi giong nhau thanh 1 dong: dem so lan, loai may, trang, ngay. KHONG luu ten, tai khoan, dia chi IP, noi dung em go.
//  - Co xem o /admin tab "🛠 Lỗi học sinh gặp" (GET /api/admin/loi-may), xoa dong da sua.
const path = require('path');
const crypto = require('crypto');

const TOI_DA = 400, GIU_NGAY = 45;
const LOAI = new Set(['lenh', 'tieng', 'file', 'anh']);
// Loi do ung dung chen vao trang / mang chap chon: khong phai loi cua web
const BO = /^Script error\.?$|ResizeObserver loop|zaloJS|__gCrWeb|instantSearchSDK|webkit-masked|chrome-extension|moz-extension|safari-web-extension|Failed to fetch|Load failed|NetworkError|The network connection was lost|cancelled|AbortError|Java object is gone|fbq|gtag|_AutofillCallbackHandler/i;

function sach(s, n) {
  return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>]/g, ' ')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]').replace(/(https?:\/\/[^\s?#]+)[?#]\S*/g, '$1').replace(/\b[0-9a-f-]{20,}\b/gi, '[mã]')
    .replace(/\s+/g, ' ').trim().slice(0, n);
}
// "iPhone · iOS 17 · Safari" — chi loai may, khong luu nguyen chuoi trinh duyet
function loaiMay(ua) {
  ua = String(ua || '');
  let m, may = 'Máy khác';
  if ((m = /(iPhone|iPad)[^)]*OS (\d+)/.exec(ua))) may = m[1] + ' · iOS ' + m[2];
  else if ((m = /Android (\d+)/.exec(ua))) may = 'Android ' + m[1];
  else if (/Macintosh/.test(ua)) may = 'Máy Mac';
  else if (/Windows/.test(ua)) may = 'Máy Windows';
  const tr = /Zalo/i.test(ua) ? 'trong Zalo' : /FBAN|FBAV/.test(ua) ? 'trong Facebook' : /Edg/.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung Internet'
    : /CriOS|Chrome/.test(ua) ? 'Chrome' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Safari/.test(ua) ? 'Safari' : '';
  return may + (tr ? ' · ' + tr : '');
}
const gonDuong = (p) => sach(String(p || '').split(/[?#]/)[0], 120).replace(/\/\d{3,}(?=\/|$)/g, '/…');

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'loi-may.json');
  let kho = null, dangNap = null;

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS loi_may (khoa CHAR(16) PRIMARY KEY, data TEXT NOT NULL, updated_ms BIGINT NOT NULL)');
  }
  async function nap() {
    if (kho) return kho;
    if (!dangNap) dangNap = (async () => {
      const m = new Map();
      if (!d.USE_DB) Object.entries(d.readJsonFile(FILE) || {}).forEach(([k, x]) => m.set(k, x));
      else {
        const [rows] = await d.db().query('SELECT khoa, data FROM loi_may');
        rows.forEach((r) => { try { m.set(r.khoa, JSON.parse(r.data)); } catch (e) { /* bo qua */ } });
      }
      kho = m;
      return m;
    })().finally(() => { dangNap = null; });
    return dangNap;
  }
  // Ghi gom: nhieu loi den cung luc chi ghi xuong 1 lan sau 3 giay
  const canGhi = new Set(); let hen = null;
  function henGhi(k) {
    canGhi.add(k);
    if (!hen) { hen = setTimeout(() => { hen = null; xa().catch((e) => console.error('Loi may: khong ghi duoc —', e.message)); }, 3000); if (hen.unref) hen.unref(); }
  }
  async function xa() {
    const ds = [...canGhi]; canGhi.clear();
    if (!ds.length) return;
    if (!d.USE_DB) { d.writeJsonFile(FILE, Object.fromEntries(kho)); return; }
    for (const k of ds) {
      const x = kho.get(k);
      if (!x) await d.db().query('DELETE FROM loi_may WHERE khoa = ?', [k]);
      else await d.db().query('INSERT INTO loi_may (khoa, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)',
        [k, JSON.stringify(x).replace(/[\u007f-\uffff]/g, (c) => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4)), x.cuoi]);
    }
  }
  function don() {
    const han = Date.now() - GIU_NGAY * 864e5;
    for (const [k, x] of kho) if (x.cuoi < han) { kho.delete(k); henGhi(k); }
    if (kho.size <= TOI_DA) return;
    [...kho].sort((a, b) => a[1].cuoi - b[1].cuoi).slice(0, kho.size - TOI_DA).forEach(([k]) => { kho.delete(k); henGhi(k); });
  }
  const cong = (o, k, toiDa) => { if (o[k]) o[k]++; else if (Object.keys(o).length < toiDa) o[k] = 1; };
  async function ghi(x) { // { loai, nd, cho, trang, may }
    await nap();
    const k = crypto.createHash('sha1').update(x.loai + '|' + x.nd.replace(/\d+/g, '#') + '|' + x.cho.replace(/:\d+$/, '')).digest('hex').slice(0, 16);
    const now = Date.now(), ngay = d.vnDayKey(now);
    let r = kho.get(k);
    if (!r) { r = { loai: x.loai, nd: x.nd, cho: x.cho, n: 0, dau: now, cuoi: now, may: {}, trang: {}, ngay: {} }; kho.set(k, r); don(); }
    r.n++; r.cuoi = now; r.nd = x.nd; r.cho = x.cho;
    cong(r.may, x.may, 12); cong(r.trang, x.trang, 12);
    r.ngay[ngay] = (r.ngay[ngay] || 0) + 1;
    const cu = Object.keys(r.ngay).sort(); while (cu.length > 14) delete r.ngay[cu.shift()];
    henGhi(k);
  }

  app.post('/api/loi-may', d.asyncRoute(async (req, res) => {
    res.status(204);
    // ca lop chung 1 mang wifi: gioi han rong, qua thi lang le bo
    if (d.quaNhieu('loi-may', d.clientIp(req), 120, 3600 * 1000)) return res.end();
    const b = req.body || {}, loai = LOAI.has(b.loai) ? b.loai : '';
    const nd = sach(b.nd, 220), cho = sach(b.cho, 140).replace(/^(\/audio)+\/tts\/.*/, '/audio/tts/… (file giọng đọc)');
    if (!loai || nd.length < 3 || BO.test(nd) || BO.test(cho)) return res.end();
    await ghi({ loai, nd, cho, trang: gonDuong(b.trang) || '/', may: loaiMay(req.headers['user-agent']) });
    res.end();
  }));

  app.get('/api/admin/loi-may', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await nap(); don();
    const ds = [...kho].map(([khoa, x]) => Object.assign({ khoa }, x)).sort((a, b) => b.cuoi - a.cuoi);
    res.json({ ds, homNay: d.vnDayKey(), giuNgay: GIU_NGAY });
  }));
  app.post('/api/admin/loi-may/xoa', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await nap();
    const b = req.body || {}, ds = b.het === true ? [...kho.keys()] : [String(b.khoa || '')].filter((k) => kho.has(k));
    ds.forEach((k) => { kho.delete(k); canGhi.add(k); });
    await xa();
    res.json({ ok: true, xoa: ds.length });
  }));

  return {
    initTable,
    ghiMayChu(req) { // server.js: yeu cau /api tra 500
      ghi({ loai: 'maychu', nd: 'Máy chủ báo lỗi khi xử lý ' + req.method + ' ' + gonDuong(req.path), cho: gonDuong(req.path), trang: gonDuong(req.path), may: loaiMay(req.headers['user-agent']) })
        .catch(() => { /* khong de viec ghi loi gay them loi */ });
    },
  };
};
