'use strict';
// 🕵️ Thám tử chữ Hán (/tham-tu, 2026-12-29) — mỗi ngày 1 "từ bí ẩn" cho mỗi mức (Dễ: HSK 1–2 · Khó: HSK 3–4).
// 5 manh mối mở dần (khó -> dễ): số chữ + từ loại · bộ thủ + số nét chữ đầu · câu ví dụ có chỗ trống · âm Hán Việt · nghĩa.
// Em có 6 lần đoán; mỗi lần đoán sai mở thêm 1 manh mối. Đoán đúng càng sớm càng nhiều sao (5 -> 1), 1 lần / ngày / mức.
// Đã đăng nhập: máy chủ tự đếm số lần đoán (không sửa được bằng tay), có bảng "Lớp em hôm nay".
// Khách: chơi được, máy tự đếm, không có sao.
// Đáp án KHÔNG gửi xuống máy trước khi em đoán xong.
// Luu: MySQL bang tham_tu · khong DB: DATA_DIR/tham_tu.json { ngay: { 'uid|do': { lan, dung, xong, ms, doan: [] } } } (giu 3 ngay).
const path = require('path');
const crypto = require('crypto');

const MUC = {
  de: { ten: 'Dễ', cap: ['hsk1', 'hsk1v3', 'hsk2', 'hsk2v3'] },
  kho: { ten: 'Khó', cap: ['hsk3', 'hsk3v3', 'hsk4', 'hsk4v3'] },
};
const MAX_LAN = 6;
const NGAY_DAU = '2026-12-29'; // so thu tu cau do: #1 = ngay nay
const POS = { v: 'động từ', n: 'danh từ', adj: 'tính từ', adv: 'phó từ', a: 'tính từ', pron: 'đại từ', num: 'số từ', m: 'lượng từ', mw: 'lượng từ', prep: 'giới từ', conj: 'liên từ', part: 'trợ từ', int: 'thán từ', aux: 'động từ năng nguyện' };
const laHan = (s) => /^[\u3400-\u9fff]+$/.test(s);

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'tham_tu.json');
  let nho = null, KHO = null;

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS tham_tu (ngay CHAR(10) NOT NULL, user_id VARCHAR(36) NOT NULL, muc VARCHAR(4) NOT NULL, lan INT NOT NULL, dung TINYINT NOT NULL, xong TINYINT NOT NULL, doan VARCHAR(200) NOT NULL, ms BIGINT NOT NULL, PRIMARY KEY (ngay, user_id, muc), KEY k_tt_ngay (ngay))');
  }
  const sanSang = initTable().catch((e) => console.error('Tham tu: khong tao duoc bang —', e.message));

  // kho tu cho moi muc (lap 1 lan)
  function kho() {
    if (KHO) return KHO;
    KHO = {};
    const ml = d.mucLucBai();
    Object.keys(MUC).forEach((m) => {
      const thay = new Map();
      MUC[m].cap.forEach((lv) => (ml.theoCap[lv] || []).forEach((b) => {
        (d.tuVungBai(b.url) || []).forEach((v) => {
          const zh = String(v.zh).trim();
          if (!laHan(zh) || zh.length < 2 || zh.length > 3 || !v.hv || !v.py || thay.has(zh)) return;
          if (/riêng|cụm/i.test(String(v.pos || ''))) return; // ten rieng / cum tu: kho doan, khong cong bang
          const ex = String(v.ex || '');
          const han0 = (v.han || []).find((h) => h && h.c === zh[0]);
          if (!ex || ex.indexOf(zh) < 0 || !han0 || !han0.st || !han0.rad) return;
          thay.set(zh, Object.assign({}, v, { zh, url: b.url, cap: ml.tenCap[lv] || lv, so: b.so, han0 }));
        });
      }));
      KHO[m] = [...thay.values()].sort((a, b) => (a.zh < b.zh ? -1 : 1));
    });
    return KHO;
  }
  const soCau = (ngay) => Math.round((Date.parse(ngay + 'T00:00:00Z') - Date.parse(NGAY_DAU + 'T00:00:00Z')) / 86400000) + 1;
  // tu cua ngay: bam (ngay + muc) — khong doan truoc duoc, may nao cung giong nhau
  function tuNgay(ngay, m) {
    const ds = kho()[m] || [];
    if (!ds.length) return null;
    const h = crypto.createHash('sha256').update('tham-tu|' + m + '|' + ngay).digest();
    return ds[h.readUInt32BE(0) % ds.length];
  }
  function goiY(w) {
    const pos = String(w.pos || '').trim();
    const posVn = /^[a-z.]{1,5}$/i.test(pos) ? (POS[pos.toLowerCase().replace(/\.$/, '')] || '') : pos.toLowerCase();
    const che = w.ex.split(w.zh).join('＿'.repeat(w.zh.length));
    return [
      { ic: '🔢', ten: 'Hình dáng', nd: 'Từ có ' + w.zh.length + ' chữ Hán' + (posVn ? ' · ' + posVn : '') },
      { ic: '🧩', ten: 'Chữ đầu tiên', nd: 'Bộ ' + String(w.han0.rad).replace(/\s+/g, ' ') + ' · ' + w.han0.st + ' nét' },
      { ic: '📜', ten: 'Câu ví dụ', nd: che, zh: 1 },
      { ic: '🏮', ten: 'Âm Hán Việt', nd: String(w.hv) },
      { ic: '💡', ten: 'Nghĩa', nd: String(w.vn) },
    ];
  }
  function dapAn(w) {
    return { zh: w.zh, py: w.py, vn: w.vn, hv: w.hv, ex: w.ex, exVn: w.exVn || '', cap: w.cap, so: w.so, link: '/?hoc=' + w.url.slice('/lessons/'.length, -'.html'.length) };
  }
  const saoCho = (lan) => Math.max(1, 6 - lan); // dung lan 1 -> 5 sao ... lan 5, 6 -> 1 sao

  /* ── luu ket qua ── */
  function docFile() { if (!nho) nho = d.readJsonFile(FILE) || {}; return nho; }
  async function lay(ngay, uid, m) {
    await sanSang;
    if (!d.USE_DB) { const x = (docFile()[ngay] || {})[uid + '|' + m]; return x ? Object.assign({ doan: [] }, x) : null; }
    const [r] = await d.db().query('SELECT lan, dung, xong, doan, ms FROM tham_tu WHERE ngay = ? AND user_id = ? AND muc = ?', [ngay, uid, m]);
    if (!r.length) return null;
    let doan = []; try { doan = JSON.parse(r[0].doan || '[]'); } catch (e) { doan = []; }
    return { lan: r[0].lan, dung: !!r[0].dung, xong: !!r[0].xong, doan, ms: Number(r[0].ms) };
  }
  async function ghi(ngay, uid, m, x) {
    await sanSang;
    if (!d.USE_DB) {
      const f = docFile();
      (f[ngay] || (f[ngay] = {}))[uid + '|' + m] = x;
      Object.keys(f).sort().slice(0, -3).forEach((k) => { delete f[k]; }); // giu 3 ngay
      d.writeJsonFile(FILE, f);
      return;
    }
    await d.db().query('INSERT INTO tham_tu (ngay, user_id, muc, lan, dung, xong, doan, ms) VALUES (?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE lan = VALUES(lan), dung = VALUES(dung), xong = VALUES(xong), doan = VALUES(doan), ms = VALUES(ms)',
      [ngay, uid, m, x.lan, x.dung ? 1 : 0, x.xong ? 1 : 0, JSON.stringify(x.doan).slice(0, 200), x.ms]);
  }
  async function caNgay(ngay) {
    await sanSang;
    if (!d.USE_DB) return Object.entries(docFile()[ngay] || {}).map(([k, x]) => ({ uid: k.split('|')[0], muc: k.split('|')[1], lan: x.lan, dung: x.dung, xong: x.xong, ms: x.ms }));
    const [r] = await d.db().query('SELECT user_id, muc, lan, dung, xong, ms FROM tham_tu WHERE ngay = ?', [ngay]);
    if (Math.random() < 0.02) d.db().query('DELETE FROM tham_tu WHERE ngay < ?', [d.vnDayKey(Date.now() - 4 * 86400000)]).catch(() => {});
    return r.map((x) => ({ uid: x.user_id, muc: x.muc, lan: x.lan, dung: !!x.dung, xong: !!x.xong, ms: Number(x.ms) }));
  }

  const mucCua = (q) => (q === 'kho' ? 'kho' : 'de');

  // GET /api/tham-tu?muc=de|kho -> cau do hom nay (+ ket qua cua em neu da dang nhap)
  app.get('/api/tham-tu', d.asyncRoute(async (req, res) => {
    const m = mucCua(req.query.muc), ngay = d.vnDayKey();
    const w = tuNgay(ngay, m);
    if (!w) return res.status(503).json({ error: 'Chưa có câu đố hôm nay, em quay lại sau nhé.' });
    const uid = d.optionalUserId ? await d.optionalUserId(req) : null;
    const x = uid ? await lay(ngay, uid, m) : null;
    res.set('Cache-Control', 'no-store');
    res.json({ ngay, so: soCau(ngay), muc: m, tenMuc: MUC[m].ten, maxLan: MAX_LAN, goiY: goiY(w), soChu: w.zh.length, dangNhap: !!uid,
      cua: x ? { lan: x.lan, dung: x.dung, xong: x.xong, doan: x.doan } : null, dapAn: x && x.xong ? dapAn(w) : null });
  }));

  // POST /api/tham-tu/doan { muc, zh, lan (chi khach) } -> { dung, lan, xong, sao?, dapAn? }
  app.post('/api/tham-tu/doan', d.asyncRoute(async (req, res) => {
    const ip = d.clientIp ? d.clientIp(req) : req.ip;
    if (d.quaNhieu && d.quaNhieu('tham-tu', ip, 40, 60000)) return res.status(429).json({ error: 'Em đoán nhanh quá — đợi một chút nhé.' });
    const m = mucCua(req.body && req.body.muc), ngay = d.vnDayKey();
    const w = tuNgay(ngay, m);
    if (!w) return res.status(503).json({ error: 'Chưa có câu đố hôm nay.' });
    const zh = String((req.body && req.body.zh) || '').trim().slice(0, 8);
    if (!laHan(zh)) return res.status(400).json({ error: 'Em gõ hoặc chọn một từ chữ Hán nhé.' });
    const uid = d.optionalUserId ? await d.optionalUserId(req) : null;
    if (!uid) {
      const lan = Math.max(1, Math.min(MAX_LAN, Math.floor(Number(req.body && req.body.lan)) || 1));
      const dung = zh === w.zh, xong = dung || lan >= MAX_LAN;
      return res.json({ dung, lan, xong, dapAn: xong ? dapAn(w) : null });
    }
    const x = (await lay(ngay, uid, m)) || { lan: 0, dung: false, xong: false, doan: [], ms: 0 };
    if (x.xong) return res.json({ dung: x.dung, lan: x.lan, xong: true, daXong: true, dapAn: dapAn(w) });
    if (x.doan.indexOf(zh) >= 0) return res.json({ dung: false, lan: x.lan, xong: false, trung: true });
    x.lan++; x.doan.push(zh); x.dung = zh === w.zh; x.xong = x.dung || x.lan >= MAX_LAN; x.ms = Date.now();
    await ghi(ngay, uid, m, x);
    let sao = 0;
    if (x.dung && d.congSaoGame) { try { sao = (await d.congSaoGame(uid, saoCho(x.lan))).nhan; } catch (e) { sao = 0; } }
    res.json({ dung: x.dung, lan: x.lan, xong: x.xong, sao, dapAn: x.xong ? dapAn(w) : null });
  }));

  // GET /api/tham-tu/lop -> ban cung lop hom nay (ten ngan / biet danh), chi khi em co lop
  app.get('/api/tham-tu/lop', d.requireAuth, d.asyncRoute(async (req, res) => {
    const st = await d.loadClassState();
    const toi = st.members[req.user.id];
    if (!toi || !toi.classId) return res.json({ lop: null, ds: [] });
    const ids = Object.keys(st.members).filter((u) => st.members[u].classId === toi.classId);
    const coLop = new Set(ids);
    const ngay = d.vnDayKey();
    const kq = (await caNgay(ngay)).filter((r) => coLop.has(r.uid) && r.xong);
    const ten = await d.loadUserNames();
    const hs = d.hoSo && d.hoSo.nhieu ? await d.hoSo.nhieu(kq.map((r) => r.uid)).catch(() => ({})) : {};
    const tenNgan = (s) => { const p = String(s || 'Bạn').trim().split(/\s+/); return p.length > 2 ? p.slice(-2).join(' ') : p.join(' '); };
    const ds = kq.map((r) => ({ ten: (hs[r.uid] && hs[r.uid].bietDanh) || tenNgan(ten[r.uid]), la: r.uid === req.user.id, muc: r.muc, lan: r.lan, dung: r.dung, ms: r.ms }))
      .sort((a, b) => (b.dung - a.dung) || (a.lan - b.lan) || (a.ms - b.ms)).slice(0, 60);
    const lop = (st.classes || []).find((c) => c.id === toi.classId);
    res.json({ lop: lop ? lop.name : '', ds, tong: ids.length });
  }));

  return { kho, tuNgay };
};
