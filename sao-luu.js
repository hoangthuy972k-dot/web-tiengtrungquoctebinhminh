'use strict';
// Sao luu du lieu hoc sinh (2026-12-20, co giao duyet): nut tai ve o /admin tab "💾 Sao lưu" + nhac moi 7 ngay.
//  - MySQL: file .sql.gz nhap lai duoc bang phpMyAdmin cua Hostinger. Dung INSERT IGNORE: chi them lai dong DA MAT, khong de len dong dang co.
//  - Chay may nha (file JSON): file .json.gz gom moi file du lieu.
//  - Khong lay: phien dang nhap, ma quen mat khau, dang ky nhan thong bao, khoa bi mat luu trong cai dat web (hoc sinh chi can dang nhap lai / bat lai thong bao).
//  - Anh bai tap (kh_anh) nang: chi lay khi co tich "kem anh".
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { once } = require('events');

const BO_BANG = new Set(['sessions', 'pw_resets', 'pw_requests', 'push_sub', 'push_khoa', 'push_log', 'dd_phien', 'loi_may']);
const BO_FILE = /^(sessions|pw[-_]|push|quen-mk|loi-may|sao-luu|thong[-_]bao)/i;
const KHOA_BI_MAT = /vapid|key|secret|azure|token/i;
const LO = 200;

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'sao-luu.json');
  let dang = false;

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS cai_dat_web (k VARCHAR(80) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
  }
  async function docLan() {
    if (!d.USE_DB) return d.readJsonFile(FILE) || {};
    const [r] = await d.db().query('SELECT data FROM cai_dat_web WHERE k = ?', ['sao-luu']);
    try { return r.length ? JSON.parse(r[0].data) : {}; } catch (e) { return {}; }
  }
  async function ghiLan(x) {
    if (!d.USE_DB) return d.writeJsonFile(FILE, x);
    await d.db().query('INSERT INTO cai_dat_web (k, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', ['sao-luu', JSON.stringify(x), Date.now()]);
  }

  // ---- MySQL ----
  async function xuatSql(ghi, kemAnh) {
    const mysql = require('mysql2');
    const conn = await d.db().getConnection();
    let soDong = 0, soBang = 0, gon = false;
    try {
      const [bang] = await conn.query("SHOW FULL TABLES WHERE Table_type = 'BASE TABLE'");
      const ten = bang.map((r) => String(Object.values(r)[0])).filter((t) => !BO_BANG.has(t) && (kemAnh || t !== 'kh_anh'));
      // users truoc: cac bang khac tro toi users
      ten.sort((a, b) => (b === 'users') - (a === 'users') || a.localeCompare(b));
      await conn.query('START TRANSACTION WITH CONSISTENT SNAPSHOT');
      await ghi('-- Sao luu Hi Han ' + new Date().toISOString() + '\n-- Nhap lai: phpMyAdmin > Import. Chi them dong da mat, khong ghi de dong dang co.\nSET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS=0;\n\n');
      for (const t of ten) {
        const [[tao]] = await conn.query('SHOW CREATE TABLE ??', [t]);
        await ghi(String(tao['Create Table']).replace(/^CREATE TABLE /, 'CREATE TABLE IF NOT EXISTS ') + ';\n');
        const [cot] = await conn.query('SHOW COLUMNS FROM ??', [t]);
        const dauLenh = mysql.format('INSERT IGNORE INTO ?? (??) VALUES\n', [t, cot.map((c) => c.Field)]);
        // doc tung dong (khong nap ca bang vao bo nho); ngay gio + so lon giu nguyen dang chu
        const luong = conn.connection.query({ sql: mysql.format('SELECT * FROM ??', [t]), rowsAsArray: true, dateStrings: true, supportBigNumbers: true, bigNumberStrings: true }).stream({ highWaterMark: 50 });
        let lo = [], coLo = 0, n = 0;
        const day = async () => { if (lo.length) { await ghi(dauLenh + lo.join(',\n') + ';\n'); lo = []; coLo = 0; } };
        for await (const r of luong) {
          if (t === 'cai_dat_web' && KHOA_BI_MAT.test(String(r[0]))) continue;
          const s = '(' + r.map((v) => mysql.escape(v !== null && typeof v === 'object' && !Buffer.isBuffer(v) ? JSON.stringify(v) : v)).join(',') + ')';
          lo.push(s); coLo += s.length; n++;
          if (lo.length >= LO || coLo > 500000) await day(); // phpMyAdmin gioi han do dai 1 lenh
        }
        await day();
        await ghi('-- ' + t + ': ' + n + ' dong\n\n');
        soDong += n; soBang++;
      }
      await ghi('SET FOREIGN_KEY_CHECKS=1;\n-- HET: ' + soBang + ' bang, ' + soDong + ' dong\n');
      await conn.query('COMMIT');
      gon = true;
    } finally { if (gon) conn.release(); else conn.destroy(); } // dut giua chung: ket noi con dang doc do, bo han de khong ket ho ket noi
    return { soBang, soDong };
  }
  // ---- file JSON (may nha) ----
  async function xuatJson(ghi) {
    const ds = fs.readdirSync(d.DATA_DIR).filter((f) => f.endsWith('.json') && !BO_FILE.test(f));
    await ghi('{"luc":' + JSON.stringify(new Date().toISOString()) + ',"file":{');
    let i = 0;
    for (const f of ds) {
      const x = d.readJsonFile(path.join(d.DATA_DIR, f));
      if (f === 'cai_dat_web.json' && x) Object.keys(x).forEach((k) => { if (KHOA_BI_MAT.test(k)) delete x[k]; });
      await ghi((i++ ? ',' : '') + JSON.stringify(f) + ':' + JSON.stringify(x));
    }
    await ghi('}}');
    return { soBang: ds.length, soDong: 0 };
  }

  app.get('/api/admin/sao-luu', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const x = await docLan();
    res.json({ lanCuoi: x.luc || 0, coByte: x.coByte || 0, soBang: x.soBang || 0, kemAnh: !!x.kemAnh, hanNgay: 7, kieu: d.USE_DB ? 'sql' : 'json' });
  }));

  app.post('/api/admin/sao-luu/tai', d.requireAdmin, d.asyncRoute(async (req, res) => {
    if (dang) return res.status(409).json({ error: 'Đang tạo một bản sao lưu khác, cô đợi một lát rồi bấm lại.' });
    dang = true;
    const kemAnh = !!(req.body && req.body.kemAnh), gz = zlib.createGzip();
    let coByte = 0, dut = false, batDau = false;
    try {
      gz.on('data', (c) => { coByte += c.length; });
      gz.on('error', () => { dut = true; });
      res.on('close', () => { if (!res.writableFinished) { dut = true; gz.destroy(); } });
      const ghi = async (s) => {
        if (dut) throw new Error('nguoi tai da dong');
        if (!batDau) {
          batDau = true;
          res.setHeader('Content-Type', 'application/gzip');
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader('X-Accel-Buffering', 'no');
          res.setHeader('Content-Disposition', 'attachment; filename="hi-han-sao-luu-' + d.vnDayKey() + (d.USE_DB ? '.sql.gz' : '.json.gz') + '"');
          gz.pipe(res);
        }
        if (!gz.write(s)) await Promise.race([once(gz, 'drain'), once(res, 'close')]);
      };
      const kq = d.USE_DB ? await xuatSql(ghi, kemAnh) : await xuatJson(ghi);
      const xong = once(res, 'finish');
      gz.end();
      await Promise.race([xong, once(res, 'close')]);
      dang = false;
      if (!dut) await ghiLan({ luc: Date.now(), coByte, soBang: kq.soBang, soDong: kq.soDong, kemAnh });
    } catch (e) {
      console.error('Sao luu: loi —', e.message);
      // dang gui do dang: cat ngang de trinh duyet bao loi, khong de co giu 1 file thieu ma tuong la du
      if (batDau) { gz.destroy(); res.destroy(); } else throw e;
    } finally { dang = false; }
  }));

  return { initTable };
};
