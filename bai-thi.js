'use strict';
// Bai thi thu da nop (2026-12-20, co giao: "hoc sinh sau khi lam xong co the xem di xem lai nhieu lan ket qua va cau sai").
// Luu ca BAI LAM (khong chi diem nhu exam_attempts) theo tai khoan, de em mo lai bat cu luc nao, tren may nao.
//  - loai 'exam'  : de trong public/exam/tests (/exam/test/?id=...) — may chu tu cham lai bang gradeExam
//  - loai 'hsk30' : de HSK 3.0 (/hsk30?id=...) — cham tren may em, may chu chi giu lai diem em thay
//  - loai 'lop'   : bai thi tren lop (/thi?ma=...) — bai lam nam o thi_lop, day chi la loi vao + diem
// Chi chinh em doc duoc bai cua minh. KHONG dung cho xep hang (xep hang van lay exam_attempts).
// id do may em dat (gui lai khong bi trung). Moi de giu TOI_DA_DE lan gan nhat.
const fs = require('fs');
const path = require('path');
const { giong } = require('./tu-kiem');
const jsonAscii = (x) => JSON.stringify(x).replace(/[\u007f-\uffff]/g, (c) => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4));

const TOI_DA_DE = 20;
const TOI_DA_EM = 200;
const TOI_DA_DAI = 60000; // ky tu JSON 1 bai (HSK 6: bai tom tat ~400 chu)

module.exports = function (app, d) {
  const R = '/api/bai-thi';
  const FILE = path.join(d.DATA_DIR, 'bai-thi.json');
  const so = (x, a, b) => { const n = Math.round(Number(x)); return Number.isFinite(n) ? Math.max(a, Math.min(b, n)) : a; };
  const chu = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n);

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS bai_thi_luu (' +
        'user_id VARCHAR(36) NOT NULL, ' +
        'id VARCHAR(48) NOT NULL, ' +
        'loai VARCHAR(8) NOT NULL, ' +
        'de VARCHAR(40) NOT NULL, ' +
        'at_ms BIGINT NOT NULL, ' +
        'tom_tat TEXT NOT NULL, ' +
        'data MEDIUMTEXT NOT NULL, ' +
        'PRIMARY KEY (user_id, id), ' +
        'INDEX idx_em_de (user_id, de, at_ms), ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }

  // tom: { id, loai, de, at, ten, mode, score, max, correct, total, dat, giay, auto } · data: { tl, ai }
  async function ds(uid) {
    if (!d.USE_DB) return ((d.readJsonFile(FILE) || {})[uid] || []).map((x) => x.tom).sort((a, b) => b.at - a.at);
    const [rows] = await d.db().query('SELECT tom_tat FROM bai_thi_luu WHERE user_id = ? ORDER BY at_ms DESC LIMIT ' + (TOI_DA_EM + 5), [uid]);
    return rows.map((r) => { try { return JSON.parse(r.tom_tat); } catch (e) { return null; } }).filter(Boolean);
  }
  async function mot(uid, id) {
    if (!d.USE_DB) return ((d.readJsonFile(FILE) || {})[uid] || []).find((x) => x.tom.id === id) || null;
    const [rows] = await d.db().query('SELECT tom_tat, data FROM bai_thi_luu WHERE user_id = ? AND id = ?', [uid, id]);
    if (!rows.length) return null;
    try { return { tom: JSON.parse(rows[0].tom_tat), data: JSON.parse(rows[0].data) }; } catch (e) { return null; }
  }
  async function ghi(uid, tom, data) {
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      all[uid] = (all[uid] || []).filter((x) => x.tom.id !== tom.id).concat({ tom, data });
      d.writeJsonFile(FILE, all);
    } else {
      await d.db().query(
        'INSERT INTO bai_thi_luu (user_id, id, loai, de, at_ms, tom_tat, data) VALUES (?,?,?,?,?,?,?) ' +
          'ON DUPLICATE KEY UPDATE at_ms = VALUES(at_ms), tom_tat = VALUES(tom_tat), data = VALUES(data)',
        [uid, tom.id, tom.loai, tom.de, tom.at, jsonAscii(tom), jsonAscii(data)]
      );
    }
    // Don bai cu nhat khi qua nhieu
    const het = await ds(uid);
    const bo = het.filter((x) => x.loai === tom.loai && x.de === tom.de).slice(TOI_DA_DE).concat(het.slice(TOI_DA_EM)).map((x) => x.id);
    if (!bo.length) return;
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      all[uid] = (all[uid] || []).filter((x) => bo.indexOf(x.tom.id) < 0);
      d.writeJsonFile(FILE, all);
    } else await d.db().query('DELETE FROM bai_thi_luu WHERE user_id = ? AND id IN (?)', [uid, bo]);
  }

  // jsonAscii: hoc sinh go emoji / chu Han hiem vao bai viet van luu duoc du bang dung bo chu nao
  const coHsk30 = (de) => /^hsk30-[1-9]-\d{1,2}$/.test(de) && fs.existsSync(path.join(__dirname, 'protected', 'hsk30', de, 'de.json'));

  app.post(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, b = req.body || {};
    if (d.quaNhieu('bai-thi', uid, 60, 10 * 60 * 1000)) return res.status(429).json({ error: 'Em gửi hơi nhanh, đợi một lát nhé.' });
    const id = String(b.id || ''), loai = String(b.loai || ''), de = String(b.de || '');
    if (!/^[a-zA-Z0-9-]{6,48}$/.test(id)) return res.status(400).json({ error: 'Mã bài thi không đúng.' });
    const nay = Date.now();
    let at = Number(b.at);
    if (!(at > nay - 2 * 365 * 86400000 && at <= nay)) at = nay;
    const tom = { id, loai, de, at: Math.round(at), giay: so(b.giay, 0, 6 * 3600), auto: !!b.auto };
    const tl = d.cleanExamAnswers(b.tl);
    if (loai === 'exam') {
      const def = d.loadExamDef(de);
      if (!def) return res.status(404).json({ error: 'Không tìm thấy đề thi.' });
      const g = d.gradeExam(def, tl);
      Object.assign(tom, { score: g.score, max: def.maxScore, correct: g.correct, total: g.total, dat: g.score >= def.passScore });
    } else if (loai === 'hsk30' || loai === 'lop') {
      if (loai === 'hsk30' ? !coHsk30(de) : !/^\d{6}$/.test(de)) return res.status(404).json({ error: 'Không tìm thấy đề thi.' });
      const max = so(b.max, 1, 1000), total = so(b.total, 1, 400);
      Object.assign(tom, { score: so(b.score, 0, max), max, correct: so(b.correct, 0, total), total, dat: !!b.dat });
      if (loai === 'hsk30') tom.mode = b.mode === 'luyen' ? 'luyen' : 'that';
      else {
        tom.ten = chu(b.ten, 120);
        // mo lai phong thi tren may khac: giu ngay gio nop lan dau
        const cu = await mot(uid, id);
        if (cu) { tom.at = cu.tom.at; tom.giay = cu.tom.giay; }
      }
    } else return res.status(400).json({ error: 'Loại bài thi không đúng.' });
    const ai = {};
    if (loai === 'hsk30' && b.ai && typeof b.ai === 'object') {
      Object.keys(b.ai).slice(0, 40).forEach((n) => {
        const x = b.ai[n];
        if (/^\d{1,3}$/.test(n) && x && typeof x.a === 'string' && x.a.length <= 1500 && Number(x.d) >= 0 && Number(x.d) <= 1) ai[n] = { a: x.a, d: Number(x.d) };
      });
    }
    const data = { tl: loai === 'lop' ? {} : tl, ai };
    if (JSON.stringify(data).length > TOI_DA_DAI) return res.status(413).json({ error: 'Bài làm quá dài.' });
    await ghi(uid, tom, data);
    res.json({ ok: true, bai: tom });
  }));

  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    res.json({ ds: await ds(req.user.id) });
  }));

  app.get(R + '/:id', d.requireAuth, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const x = await mot(req.user.id, String(req.params.id).slice(0, 48));
    if (!x) return res.status(404).json({ error: 'Không tìm thấy bài thi này trong tài khoản của em.' });
    res.json(Object.assign({}, x.tom, { tl: x.data.tl || {}, ai: x.data.ai || {} }));
  }));

  // tu-kiem.js: ghi thu bang hoc sinh gia trong giao dich se huy
  async function kiem(uid) {
    const tom = { id: 'kiem-tra-1', loai: 'exam', de: 'hsk1-test-1', at: Date.now(), ten: 'Thử', score: 1, max: 2, correct: 1, total: 2, dat: false };
    const data = { tl: { 1: '你好 thử 🙂', 2: true }, ai: {} };
    await ghi(uid, tom, data); await ghi(uid, tom, data); // 2 lan: gui lai khong bi trung
    giong(await mot(uid, tom.id), { tom, data }, 'bài làm');
    giong(await ds(uid), [tom], 'danh sách');
  }
  return { initTable, kiem };
};
