'use strict';
// "🧧 Cây chúc Tết" (2026-12-27, co giao: 'tinh nang chung cong dong' + 'thu hut nguoi dung quay lai').
//  - Hoc sinh tang ban CUNG LOP mot the chuc tieng Trung (chon trong 40 cau chuc co san cua Hop qua — KHONG co o go chu tu do,
//    giu dung luat an toan cho tre: khong binh luan tu do, khong lien lac rieng).
//  - The nhan duoc treo thanh bao li xi tren cay mai cua em (/cay-chuc); bam vao de nghe doc + xem pinyin, nghia.
//  - Gioi han: moi ngay gui toi da 5 the, moi ban 1 the / ngay; chi gui cho ban cung lop (khong vao lop thi chi xem duoc cay).
//  - Ca lop cung nhin thay "Lop em da gui N loi chuc" (dem chung) — khong lo ai gui gi cho ai voi nguoi ngoai.
// Luu: MySQL bang cay_chuc · khong DB: DATA_DIR/cay_chuc.json { ds: [...] }. Giu 120 ngay.
const path = require('path');

const MOI_NGAY = 5;
const GIU_MS = 120 * 86400000;

module.exports = function (app, d) {
  const R = '/api/cay-chuc';
  const FILE = path.join(d.DATA_DIR, 'cay_chuc.json');
  const CHUC = require('./hop-qua').CHUC || [];
  const THEO_ID = {};
  CHUC.forEach((c) => { THEO_ID[c.id] = c; });

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS cay_chuc (' +
        'id BIGINT AUTO_INCREMENT PRIMARY KEY, ' +
        'tu VARCHAR(36) NOT NULL, den VARCHAR(36) NOT NULL, chuc VARCHAR(12) NOT NULL, ' +
        'lop VARCHAR(64) NOT NULL, ngay VARCHAR(10) NOT NULL, ms BIGINT NOT NULL, xem TINYINT NOT NULL DEFAULT 0, ' +
        'INDEX (den), INDEX (tu, ngay), INDEX (lop)' +
      ')'
    );
  }

  /* ---------------- kho ---------------- */
  function docFile() { const x = d.readJsonFile(FILE) || {}; return Array.isArray(x.ds) ? x : { ds: [], so: 0 }; }
  async function nhanCua(uid) {
    const tu = Date.now() - GIU_MS;
    if (!d.USE_DB) return docFile().ds.filter((t) => t.den === uid && t.ms >= tu).sort((a, b) => b.ms - a.ms);
    const [rows] = await d.db().query('SELECT id, tu, den, chuc, lop, ngay, ms, xem FROM cay_chuc WHERE den = ? AND ms >= ? ORDER BY ms DESC LIMIT 200', [uid, tu]);
    return rows.map((r) => ({ id: Number(r.id), tu: r.tu, den: r.den, chuc: r.chuc, lop: r.lop, ngay: r.ngay, ms: Number(r.ms), xem: r.xem ? 1 : 0 }));
  }
  async function guiHomNay(uid, ngay) {
    if (!d.USE_DB) return docFile().ds.filter((t) => t.tu === uid && t.ngay === ngay);
    const [rows] = await d.db().query('SELECT den, chuc FROM cay_chuc WHERE tu = ? AND ngay = ?', [uid, ngay]);
    return rows;
  }
  async function demLop(lop) {
    const tu = Date.now() - GIU_MS;
    if (!d.USE_DB) return docFile().ds.filter((t) => t.lop === lop && t.ms >= tu).length;
    const [rows] = await d.db().query('SELECT COUNT(*) AS n FROM cay_chuc WHERE lop = ? AND ms >= ?', [lop, tu]);
    return Number(rows[0].n) || 0;
  }
  async function them(t) {
    if (!d.USE_DB) {
      const x = docFile();
      x.so = (x.so || 0) + 1;
      t.id = x.so;
      const tu = Date.now() - GIU_MS;
      x.ds = x.ds.filter((o) => o.ms >= tu);
      x.ds.push(t);
      d.writeJsonFile(FILE, x);
      return;
    }
    await d.db().query('INSERT INTO cay_chuc (tu, den, chuc, lop, ngay, ms, xem) VALUES (?,?,?,?,?,?,0)', [t.tu, t.den, t.chuc, t.lop, t.ngay, t.ms]);
  }
  async function daXem(uid) {
    if (!d.USE_DB) {
      const x = docFile(); let doi = false;
      x.ds.forEach((t) => { if (t.den === uid && !t.xem) { t.xem = 1; doi = true; } });
      if (doi) d.writeJsonFile(FILE, x);
      return;
    }
    await d.db().query('UPDATE cay_chuc SET xem = 1 WHERE den = ? AND xem = 0', [uid]);
  }
  // ghi file lan luot (2 em gui cung luc khong de mat the)
  let hang = Promise.resolve();
  function lanLuot(fn) { const p = hang.catch(() => {}).then(fn); hang = p; return p; }

  /* ---------------- lop cua em ---------------- */
  async function lopCua(uid) {
    const st = await d.loadClassState();
    const r = (st.roster || []).find((x) => x.userId === uid);
    const id = r ? r.classId : st.members && st.members[uid] && st.members[uid].classId;
    if (!id) return null;
    const c = (st.classes || []).find((x) => x.id === id);
    if (!c) return null;
    const ban = new Map();
    const tenTk = await d.loadUserNames();
    (st.roster || []).forEach((x) => { if (x.classId === id && x.userId) ban.set(x.userId, x.name || tenTk[x.userId] || 'Bạn'); });
    Object.keys(st.members || {}).forEach((u) => { if (st.members[u] && st.members[u].classId === id && !ban.has(u)) ban.set(u, tenTk[u] || 'Bạn'); });
    const tenCua = ban.get(uid) || tenTk[uid] || 'Bạn';
    ban.delete(uid);
    return { id, ten: c.name, ban, tenCua };
  }
  const tenNgan = (s) => { const p = String(s || 'Bạn').trim().split(/\s+/); return p.length > 2 ? p.slice(-2).join(' ') : p.join(' '); };
  const theXem = (id) => { const c = THEO_ID[id]; return c ? { id: c.id, zh: c.zh, py: c.py, vn: c.vn, vang: !!c.vang } : null; };

  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, ngay = d.vnDayKey();
    const lop = await lopCua(uid);
    const tenTk = await d.loadUserNames();
    const nhan = (await nhanCua(uid)).filter((t) => THEO_ID[t.chuc]).map((t) => {
      // ten nguoi gui: ban cung lop -> ten trong lop; khac lop (da chuyen lop) -> chi ten goi
      const ten = lop && lop.ban.has(t.tu) ? lop.ban.get(t.tu) : tenTk[t.tu];
      return { id: t.id, tu: tenNgan(ten), chuc: theXem(t.chuc), ms: t.ms, moi: !t.xem };
    });
    const da = lop ? await guiHomNay(uid, ngay) : [];
    res.json({
      lop: lop ? { ten: lop.ten, tong: await demLop(lop.id) } : null,
      ban: lop ? Array.from(lop.ban.entries()).map(([id, ten]) => ({ id, ten: tenNgan(ten), daGui: da.some((x) => x.den === id) }))
        .sort((a, b) => a.ten.localeCompare(b.ten, 'vi')) : [],
      con: Math.max(0, MOI_NGAY - da.length), moiNgay: MOI_NGAY,
      nhan, chuc: CHUC.map((c) => theXem(c.id)),
    });
  }));

  // o "Cây chúc Tết" tren trang chu: so the moi
  app.get(R + '/nho', d.requireAuth, d.asyncRoute(async (req, res) => {
    const ds = await nhanCua(req.user.id);
    res.json({ moi: ds.filter((t) => !t.xem).length, tong: ds.length });
  }));

  app.post(R + '/gui', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    if (d.quaNhieu && d.quaNhieu('cay-chuc', uid, 12, 60 * 1000)) return res.status(429).json({ error: 'Em gửi nhanh quá — chờ một chút nhé.' });
    const den = String((req.body && req.body.den) || ''), chuc = String((req.body && req.body.chuc) || '');
    if (!THEO_ID[chuc]) return res.status(400).json({ error: 'Câu chúc không có trong danh sách.' });
    const lop = await lopCua(uid);
    if (!lop) return res.status(403).json({ error: 'Em cần vào lớp trên Hi Hán thì mới gửi được lời chúc cho bạn cùng lớp.' });
    if (!lop.ban.has(den)) return res.status(400).json({ error: 'Chỉ gửi được cho bạn cùng lớp.' });
    const kq = await lanLuot(async () => {
      const ngay = d.vnDayKey();
      const da = await guiHomNay(uid, ngay);
      if (da.length >= MOI_NGAY) return { loi: 'Hôm nay em đã gửi đủ ' + MOI_NGAY + ' lời chúc rồi — mai gửi tiếp nhé!' };
      if (da.some((x) => x.den === den)) return { loi: 'Hôm nay em đã gửi lời chúc cho bạn này rồi.' };
      await them({ tu: uid, den, chuc, lop: lop.id, ngay, ms: Date.now(), xem: 0 });
      return { ok: true, con: MOI_NGAY - da.length - 1, tong: await demLop(lop.id) };
    });
    if (kq.loi) return res.status(400).json({ error: kq.loi });
    res.json(kq);
    // bao cho ban nhan (Web Push, toi da 1 tin / ngay) — khong cho tra loi
    if (d.thongBao && d.thongBao.coLoiChuc) d.thongBao.coLoiChuc(den, { ten: tenNgan(lop.tenCua) }).catch(() => {});
  }));

  app.post(R + '/da-xem', d.requireAuth, d.asyncRoute(async (req, res) => {
    await lanLuot(() => daXem(req.user.id));
    res.json({ ok: true });
  }));

  return { initTable };
};
