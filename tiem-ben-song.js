// "Tiem nho ben song 河边小店" (/tiem) — 2026-12-12, co giao gui 1 game ban hang hoc tu vung va bao "theme game nay vao, thiet ke hay hon".
// Y tuong chung cua the loai (nhap hang – ban – tinh tien – nang cap), con ten, nhan vat, tranh, cau chu deu la cua Hi Han.
// Mot ngay: sang ra cho noi hoc tu moi + nhap hang (phai goi dung ten) -> mo cua ban cho khach (nghe/doc cau, dung so luong + luong tu)
//   -> tinh tien bang so chu Han, thoi tien -> toi tha den hoa dang, xem so, sua tiem.
// Tro choi chay tren may hoc sinh (public/js/tiem.js); may chu chi LUU tien do va cho xem pho cua lop.
// So lieu luu tu may em gui len nen CHI dung de trang tri / khoe voi ban, khong doi ra sao: sao van qua POST /api/stars/game (tran ngay).
// Luu: MySQL bang tiem_ben_song (1 dong / hoc sinh) hoac file DATA_DIR/tiem-ben-song.json.
const path = require('path');
const T = require('./public/js/tiem-hang.js');

module.exports = function (app, d) {
  const R = '/api/tiem';
  const FILE = path.join(d.DATA_DIR, 'tiem-ben-song.json');
  const nguyen = (x, a, b) => { const n = Math.floor(Number(x)); return Number.isFinite(n) ? Math.max(a, Math.min(b, n)) : a; };
  const DO_MA = T.DO.map((x) => x.ma);

  // Loc ban ghi may em gui len: chi giu truong biet, dung kieu, trong gioi han
  function loc(x) {
    x = x && typeof x === 'object' ? x : {};
    const r = { v: 1, lan: nguyen(x.lan, 0, 1e9), bac: nguyen(x.bac, 0, T.BAC.length - 1), ngay: nguyen(x.ngay, 1, 9999), tien: nguyen(x.tien, 0, 999999),
      cap: nguyen(x.cap, 1, 3), pha: ['sang', 'ngay', 'toi'].indexOf(x.pha) >= 0 ? x.pha : 'sang', tu: {}, kho: {}, do: [], ke: [], tong: {}, ca: null };
    T.H.forEach((h) => {
      const t = x.tu && x.tu[h.ma];
      if (Array.isArray(t)) r.tu[h.ma] = [nguyen(t[0], 0, T.KMAX), nguyen(t[1], 0, 9999), nguyen(t[2], 0, 9999)];
      const k = x.kho && nguyen(x.kho[h.ma], 0, 99);
      if (k) r.kho[h.ma] = k;
    });
    (Array.isArray(x.do) ? x.do : []).forEach((m) => { if (DO_MA.indexOf(m) >= 0 && r.do.indexOf(m) < 0) r.do.push(m); });
    (Array.isArray(x.ke) ? x.ke : []).slice(0, 12).forEach((m) => { if (T.THEO[m] && r.ke.indexOf(m) < 0) r.ke.push(m); });
    const g = x.tong || {};
    r.tong = { khach: nguyen(g.khach, 0, 1e6), lai: nguyen(g.lai, -1e6, 1e7), tot: nguyen(g.tot, 0, 1e6) };
    if (x.ca && typeof x.ca === 'object') {
      const c = x.ca, ds = (a) => (Array.isArray(a) ? a : []).filter((m) => T.THEO[m]).slice(0, 60);
      r.ca = { xong: nguyen(c.xong, 0, 99), tong: nguyen(c.tong, 0, 99), thu: nguyen(c.thu, 0, 99999), von: nguyen(c.von, 0, 99999), thuong: nguyen(c.thuong, 0, 99999), sao: nguyen(c.sao, 0, 999), moi: ds(c.moi), dung: ds(c.dung), sai: ds(c.sai) };
    }
    return r;
  }
  const soThuoc = (r) => Object.keys(r.tu).filter((m) => r.tu[m][0] >= T.THUOC).length;

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS tiem_ben_song (' +
        'user_id VARCHAR(36) PRIMARY KEY, ' +
        'data TEXT NOT NULL, ' +
        'bac INT NOT NULL DEFAULT 0, ' +
        'ngay INT NOT NULL DEFAULT 1, ' +
        'thuoc INT NOT NULL DEFAULT 0, ' +
        'updated_ms BIGINT NOT NULL, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }
  async function doc(uid) {
    if (!d.USE_DB) return (d.readJsonFile(FILE) || {})[uid] || null;
    const [rows] = await d.db().query('SELECT data FROM tiem_ben_song WHERE user_id = ?', [uid]);
    if (!rows.length) return null;
    try { return JSON.parse(rows[0].data); } catch (e) { return null; }
  }
  async function ghi(uid, r) {
    if (!d.USE_DB) { const all = d.readJsonFile(FILE) || {}; all[uid] = r; d.writeJsonFile(FILE, all); return; }
    await d.db().query(
      'INSERT INTO tiem_ben_song (user_id, data, bac, ngay, thuoc, updated_ms) VALUES (?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE data=VALUES(data), bac=VALUES(bac), ngay=VALUES(ngay), thuoc=VALUES(thuoc), updated_ms=VALUES(updated_ms)',
      [uid, JSON.stringify(r), r.bac, r.ngay, soThuoc(r), Date.now()]
    );
  }
  // Cac lan luu cua cung 1 em chay lan luot (so "lan" phai so voi ban moi nhat)
  const khoa = new Map();
  function tuanTu(uid, fn) {
    const p = (khoa.get(uid) || Promise.resolve()).catch(() => {}).then(fn);
    khoa.set(uid, p);
    const don = () => { if (khoa.get(uid) === p) khoa.delete(uid); };
    p.then(don, don);
    return p;
  }

  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const r = await doc(req.user.id);
    res.json({ ten: String(req.user.name || ''), d: r ? loc(r) : null });
  }));

  // Luu: { d, lan } — lan = so lan luu may em dang giu. Em mo 2 may: may cu hon nhan 409 + ban moi nhat de dung tiep.
  app.post(R + '/luu', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, b = req.body || {};
    if (!b.d || typeof b.d !== 'object') return res.status(400).json({ error: 'Thiếu dữ liệu tiệm.' });
    const kq = await tuanTu(uid, async () => {
      const cu = await doc(uid), lanCu = cu ? nguyen(cu.lan, 0, 1e9) : 0;
      if (cu && nguyen(b.lan, 0, 1e9) !== lanCu) return { ma: 409, d: loc(cu) };
      const moi = loc(b.d);
      moi.lan = lanCu + 1;
      await ghi(uid, moi);
      return { ma: 200, lan: moi.lan };
    });
    if (kq.ma === 409) return res.status(409).json({ error: 'Tiệm đã được mở ở máy khác.', d: kq.d });
    res.json({ ok: true, lan: kq.lan });
  }));

  // Pho cua lop: tiem cua cac ban cung lop — xep theo so tu da thuoc
  app.get(R + '/pho', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, st = await d.loadClassState(), mem = st && st.members ? st.members[uid] : null;
    if (!mem) return res.json({ coLop: false, ds: [] });
    const lop = (st.classes || []).find((c) => c.id === mem.classId);
    const ids = Object.keys(st.members).filter((k) => st.members[k].classId === mem.classId);
    const ten = await d.loadUserNames();
    let ds = [];
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      ds = ids.filter((k) => all[k]).map((k) => { const r = loc(all[k]); return { k, bac: r.bac, ngay: r.ngay, thuoc: soThuoc(r), do: r.do }; });
    } else if (ids.length) {
      const [rows] = await d.db().query('SELECT user_id, data FROM tiem_ben_song WHERE user_id IN (?)', [ids]);
      rows.forEach((x) => { try { const r = loc(JSON.parse(x.data)); ds.push({ k: x.user_id, bac: r.bac, ngay: r.ngay, thuoc: soThuoc(r), do: r.do }); } catch (e) { /* bo dong hong */ } });
    }
    ds = ds.filter((x) => ten[x.k]).sort((a, b) => b.thuoc - a.thuoc || b.bac - a.bac || a.ngay - b.ngay);
    res.json({ coLop: true, tenLop: lop ? lop.name : '', ds: ds.map((x) => ({ ten: String(ten[x.k]), bac: x.bac, ngay: x.ngay, thuoc: x.thuoc, do: x.do, laEm: x.k === uid })) });
  }));

  async function kiem(uid) { // tu-kiem.js
    const r = loc({});
    await ghi(uid, r); await ghi(uid, r);
    require('./tu-kiem').giong(await doc(uid), r, 'tiệm');
  }
  return { initTable, kiem, _thu: { loc, soThuoc } };
};
