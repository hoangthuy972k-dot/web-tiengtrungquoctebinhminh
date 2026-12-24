'use strict';
// "Bảng vàng HSK" (2026-12-24): moi thang, nhung em DAT de thi thu tren web (hoac co ghi tay em dau HSK that).
//  - Chi hien em DA DONG Y: o "Tài khoản của em" co o tich "Cho phép hiện tên em trên Bảng vàng" (mac dinh TAT).
//  - Ten cong khai: khach chua dang nhap chi thay "Huyen N." (tenCongKhai cua server.js, giong bang xep hang).
//  - Co giao (/admin tab "🏅 Bảng vàng & Zalo"): an 1 dong tu dong, them / xoa dong ghi tay (vd em bao da dau HSK that).
//  - Dong tu dong lay tu: exam_attempts (de /exam/test, diem >= passScore) + bai_thi_luu loai 'hsk30' che do thi that co dat.
// GET  /api/bang-vang              — cong khai, 3 thang gan nhat
// GET  /api/bang-vang/toi          — em: da dong y chua       POST { dongY }
// GET  /api/admin/bang-vang        — co: moi dong (ca em chua dong y, de co biet)   POST { tay, an }
const path = require('path');
const crypto = require('crypto');

const SO_THANG = 3;
const TOI_DA_TAY = 200;
const jsonAscii = (x) => JSON.stringify(x).replace(/[\u007f-\uffff]/g, (c) => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4));
const chu = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const LA_THANG = /^\d{4}-(0[1-9]|1[0-2])$/;

module.exports = function (app, d) {
  const FILE_DY = path.join(d.DATA_DIR, 'bang-vang-dong-y.json');
  const FILE_BT = path.join(d.DATA_DIR, 'bai-thi.json'); // kho bai-thi.js
  const FILE_CD = path.join(d.DATA_DIR, 'bang-vang.json');
  const K_CD = 'bang-vang';

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS bang_vang_dong_y (user_id VARCHAR(36) PRIMARY KEY, ms BIGINT NOT NULL)');
    await d.db().query('CREATE TABLE IF NOT EXISTS cai_dat_web (k VARCHAR(80) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
  }

  // ---------- Dong y ----------
  async function dsDongY() { // Set uid
    if (!d.USE_DB) return new Set(Object.keys(d.readJsonFile(FILE_DY) || {}));
    const [r] = await d.db().query('SELECT user_id FROM bang_vang_dong_y');
    return new Set(r.map((x) => x.user_id));
  }
  async function coDongY(uid) {
    if (!d.USE_DB) return !!(d.readJsonFile(FILE_DY) || {})[uid];
    const [r] = await d.db().query('SELECT 1 FROM bang_vang_dong_y WHERE user_id = ? LIMIT 1', [uid]);
    return r.length > 0;
  }
  async function ghiDongY(uid, on) {
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE_DY) || {};
      if (on) all[uid] = Date.now(); else delete all[uid];
      d.writeJsonFile(FILE_DY, all);
      return;
    }
    if (on) await d.db().query('INSERT INTO bang_vang_dong_y (user_id, ms) VALUES (?,?) ON DUPLICATE KEY UPDATE ms = VALUES(ms)', [uid, Date.now()]);
    else await d.db().query('DELETE FROM bang_vang_dong_y WHERE user_id = ?', [uid]);
  }

  // ---------- Cai dat cua co: dong ghi tay + dong tu dong bi an ----------
  function chuanCd(x) {
    x = x && typeof x === 'object' ? x : {};
    return {
      tay: (Array.isArray(x.tay) ? x.tay : []).slice(0, TOI_DA_TAY).map((t) => ({
        id: /^[a-z0-9]{6,16}$/.test(String(t && t.id || '')) ? String(t.id) : crypto.randomBytes(5).toString('hex'),
        ten: chu(t && t.ten, 60), cap: chu(t && t.cap, 40), loai: t && t.loai === 'thu' ? 'thu' : 'that',
        diem: chu(t && t.diem, 24), thang: LA_THANG.test(String(t && t.thang || '')) ? String(t.thang) : '', ghi: chu(t && t.ghi, 80),
      })).filter((t) => t.ten && t.cap && t.thang),
      an: (Array.isArray(x.an) ? x.an : []).map((k) => String(k || '').slice(0, 120)).filter(Boolean).slice(0, 2000),
    };
  }
  let nhoCd = null;
  async function docCd() {
    if (nhoCd) return nhoCd;
    let x = null;
    if (!d.USE_DB) x = d.readJsonFile(FILE_CD);
    else {
      const [r] = await d.db().query('SELECT data FROM cai_dat_web WHERE k = ?', [K_CD]);
      try { x = r.length ? JSON.parse(r[0].data) : null; } catch (e) { x = null; }
    }
    nhoCd = chuanCd(x);
    return nhoCd;
  }
  async function ghiCd(x) {
    if (!d.USE_DB) d.writeJsonFile(FILE_CD, x);
    else await d.db().query('INSERT INTO cai_dat_web (k, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', [K_CD, jsonAscii(x), Date.now()]);
    nhoCd = x;
  }

  // ---------- Dong tu dong tu bai thi thu ----------
  function capCuaDe(de) { // { k, ten } | null
    let m = /^hsk30-(\d)-\d+$/.exec(de);
    if (m) return { k: 'hsk30-' + m[1], ten: 'HSK 3.0 · Cấp ' + m[1] };
    m = /^hsk(\d)-test-\d+$/.exec(de);
    return m ? { k: 'hsk' + m[1], ten: 'HSK ' + m[1] } : null;
  }
  const thangCua = (ms) => d.vnDayKey(ms).slice(0, 7);
  function cacThang() { // thang nay + SO_THANG-1 thang truoc, moi nhat truoc
    const k = d.vnDayKey();
    let y = Number(k.slice(0, 4)), m = Number(k.slice(5, 7));
    const ds = [];
    for (let i = 0; i < SO_THANG; i++) {
      ds.push(y + '-' + String(m).padStart(2, '0'));
      m--; if (!m) { m = 12; y--; }
    }
    return ds;
  }
  async function baiHsk30() { // [{ uid, tom }] chi bai HSK 3.0 thi that
    let ds;
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE_BT) || {};
      ds = [].concat(...Object.keys(all).map((uid) => (all[uid] || []).map((x) => ({ uid, tom: x && x.tom }))));
    } else {
      const [rows] = await d.db().query("SELECT user_id, tom_tat FROM bai_thi_luu WHERE loai = 'hsk30' ORDER BY at_ms DESC LIMIT 5000");
      ds = rows.map((r) => { try { return { uid: r.user_id, tom: JSON.parse(r.tom_tat) }; } catch (e) { return null; } });
    }
    return ds.filter((x) => x && x.tom && x.tom.loai === 'hsk30' && x.tom.mode !== 'luyen' && x.tom.dat);
  }
  // Moi em, moi cap, moi thang: 1 dong (diem cao nhat theo ti le)
  async function dongTuDong() {
    const thangs = new Set(cacThang());
    const [luot, h30, ten] = await Promise.all([
      d.loadExamAttempts().catch(() => []),
      baiHsk30().catch(() => []),
      d.loadUserNames(),
    ]);
    const tot = new Map();
    const them = (uid, de, at, score, max) => {
      const cap = capCuaDe(String(de || ''));
      if (!cap || !ten[uid] || !(max > 0) || !Number.isFinite(at)) return;
      const thang = thangCua(at);
      if (!thangs.has(thang)) return;
      const khoa = uid + '|' + cap.k + '|' + thang;
      const cu = tot.get(khoa);
      if (cu && cu.score / cu.max >= score / max) return;
      tot.set(khoa, { khoa, uid, ten: ten[uid], cap: cap.ten, capK: cap.k, thang, at, score, max });
    };
    (luot || []).forEach((a) => {
      const def = d.loadExamDef(a.examId);
      if (!def || !(Number(a.score) >= def.passScore)) return;
      them(a.userId, a.examId, Number(a.submittedMs), Number(a.score), Number(a.maxScore) || def.maxScore);
    });
    (h30 || []).forEach(({ uid, tom }) => them(uid, tom.de, Number(tom.at), Number(tom.score), Number(tom.max)));
    return [...tot.values()];
  }

  const nhanThang = (k) => 'Tháng ' + Number(k.slice(5, 7)) + '/' + k.slice(0, 4);
  const ngayNgan = (ms) => { const k = d.vnDayKey(ms); return Number(k.slice(8, 10)) + '/' + Number(k.slice(5, 7)); };

  // ---------- Cong khai ----------
  let nho = { t: 0, data: null };
  async function bangCongKhai() {
    if (nho.data && Date.now() - nho.t < 60000) return nho.data;
    const [tu, dy, cd] = await Promise.all([dongTuDong(), dsDongY(), docCd()]);
    const an = new Set(cd.an);
    const thangs = cacThang();
    const theoThang = {};
    thangs.forEach((k) => { theoThang[k] = []; });
    tu.forEach((x) => {
      if (!dy.has(x.uid) || an.has(x.khoa)) return;
      theoThang[x.thang].push({ ten: x.ten, cap: x.cap, loai: 'Thi thử trên web', diem: x.score + '/' + x.max, ngay: ngayNgan(x.at), at: x.at });
    });
    cd.tay.forEach((t) => {
      if (!theoThang[t.thang]) return;
      theoThang[t.thang].push({ ten: t.ten, cap: t.cap, loai: t.loai === 'that' ? 'Thi HSK thật' : 'Thi thử', diem: t.diem, ghi: t.ghi, ngay: '', at: 0, tay: 1 });
    });
    const data = thangs.map((k) => ({
      k, nhan: nhanThang(k),
      // HSK that len truoc, roi cap cao truoc, roi moi nhat truoc
      ds: theoThang[k].sort((a, b) => (b.loai === 'Thi HSK thật') - (a.loai === 'Thi HSK thật') || b.cap.localeCompare(a.cap, 'vi', { numeric: true }) || b.at - a.at)
        .map((x) => { const o = Object.assign({}, x); delete o.at; delete o.tay; return o; }),
    }));
    nho = { t: Date.now(), data };
    return data;
  }
  app.get('/api/bang-vang', d.asyncRoute(async (req, res) => {
    const xem = !!(await d.optionalUserId(req));
    const data = await bangCongKhai();
    res.setHeader('Cache-Control', 'no-cache');
    res.json({ thang: data.map((t) => ({ k: t.k, nhan: t.nhan, ds: t.ds.map((x) => Object.assign({}, x, { ten: d.tenCongKhai(x.ten, xem) })) })) });
  }));

  // ---------- Hoc sinh: dong y hien ten ----------
  app.get('/api/bang-vang/toi', d.requireAuth, d.asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ dongY: await coDongY(req.user.id) });
  }));
  app.post('/api/bang-vang/toi', d.requireAuth, d.asyncRoute(async (req, res) => {
    const on = !!(req.body && req.body.dongY === true);
    await ghiDongY(req.user.id, on);
    nho = { t: 0, data: null };
    res.json({ dongY: on });
  }));

  // ---------- Co giao ----------
  async function choCo() {
    const [tu, dy, cd] = await Promise.all([dongTuDong(), dsDongY(), docCd()]);
    const an = new Set(cd.an);
    return {
      thangs: cacThang().map((k) => ({ k, nhan: nhanThang(k) })),
      tuDong: tu.sort((a, b) => b.at - a.at).map((x) => ({ khoa: x.khoa, ten: x.ten, cap: x.cap, thang: x.thang, ngay: ngayNgan(x.at), diem: x.score + '/' + x.max, dongY: dy.has(x.uid), an: an.has(x.khoa) })),
      tay: cd.tay,
    };
  }
  app.get('/api/admin/bang-vang', d.requireAdmin, d.asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(await choCo());
  }));
  app.post('/api/admin/bang-vang', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const b = req.body || {};
    const cu = await docCd();
    const x = chuanCd({ tay: Array.isArray(b.tay) ? b.tay : cu.tay, an: Array.isArray(b.an) ? b.an : cu.an });
    await ghiCd(x);
    nho = { t: 0, data: null };
    res.json(await choCo());
  }));

  return { initTable };
};
