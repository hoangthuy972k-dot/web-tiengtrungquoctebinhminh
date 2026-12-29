// Diem danh QR (2026-12-16, co giao): giao vien chieu ma QR len bang (/diem-danh), hoc sinh quet bang dien thoai (/dd?t=...),
// dang nhap DUNG tai khoan cua minh roi bam "Xac nhan co mat". Y tuong lay tu 1 app diem danh dung Firebase co giao gui —
// viet lai tu dau tren may chu cua web (khong dung code / Firebase cua ho; ten hoc sinh khong bao gio ra khoi may chu).
//
// Ma QR: moi 15 giay may chu tao 1 ma ngau nhien moi (crypto.randomBytes, 72 bit) cho phien dang mo; 1 ma con nhan them
//   20 giay sau khi da doi (mang cham / quet dung luc doi). Anh chup ma gui cho ban o nha -> toi da ~35 giay la het han.
//   Quet luc ma con han -> may chu cap 1 "ve" (ngau nhien, giu trong sessionStorage cua may em, KHONG nam tren duong dan)
//   co 10 phut de dang nhap + bam xac nhan; ve chi dung 1 lan. Gio quet (luc cap ve) la gio tinh muon.
// Kiem tra khi xac nhan: phien con mo va dung ngay hom nay, tai khoan la thanh vien lop VA da chon ten minh trong danh sach
//   lop (roster.userId) — diem danh ghi theo dong danh sach, khong ai danh dau ho duoc ban khac. Moi em 1 lan / ngay / lop
//   (quet lai -> tra ket qua cu). Gioi han so lan theo IP va tai khoan.
// Ghi vao KHO DIEM DANH CHUNG cua Che do lop hoc (/lop, /api/admin/attendance): dung gio -> 'co' (xoa dong vang neu co),
//   qua N phut (co dat, mac dinh 10) -> 'muon'. Dong diem danh KHONG tu danh vang: co bam "Danh dau cac em chua quet la
//   vang (khong phep)" va xac nhan.
// Luu tru: MySQL (USE_DB) bang dd_phien (1 phien / lop / ngay) + dd_quet (gio quet tung em); khong DB -> DATA_DIR/diem_danh_qr.json.
//   Ma QR + ve chi o bo nho (may chu khoi dong lai -> trang giao vien tu lay ma moi, phien van mo).
// Lich su / Excel / Bang xep hang chuyen can: ngay hoc = ngay co phien QR + ngay co danh dau o /lop. Trang thai 1 em 1 ngay:
//   dong trong kho diem danh (muon / vcp / vkp) > da quet (co) > ngay co phien ma chua quet ('' = chua quet) > ngay chi
//   diem danh o /lop (mac dinh co mat, giong /lop).
// 2026-12-29 co giao: 'hoc sinh quet va chon ten la dc, ko can dang nhap'. Them loi CHON TEN: quet ma -> ve kem danh sach ten lop
//   -> cham ten minh la xong (POST /api/diem-danh/chon, khong can dang nhap). Chong diem danh ho: 1 ve = 1 ten (ve dung 1 lan),
//   1 may (ma may ngau nhien trong localStorage) chi diem danh 1 ban / phien, ten da co mat thi khong cham duoc nua; cham nham
//   duoc doi 1 lan trong 2 phut (POST /api/diem-danh/chon-lai). Loi dang nhap + 'Xac nhan co mat' cu van giu (/api/diem-danh/quet).
const crypto = require('crypto');
const path = require('path');

const DOI_MA_MS = 15 * 1000;           // QR doi sau moi 15 giay
const SONG_MS = DOI_MA_MS + 20 * 1000; // ma cu con nhan them 20 giay
const VE_MS = 10 * 60 * 1000;          // tu luc quet den luc bam xac nhan (gom ca dang nhap)
const MUON_MAC_DINH = 10;
const NGAY_RE = /^\d{4}-\d{2}-\d{2}$/;

// Danh hieu chuyen can (bang xep hang) — tu soan
const DANH_HIEU = {
  quanqin: { zh: '全勤之星', py: 'quánqín zhī xīng', vi: 'Ngôi sao chuyên cần', mo: 'Đi đủ mọi buổi, không muộn buổi nào' },
  jianchi: { zh: '坚持之星', py: 'jiānchí zhī xīng', vi: 'Ngôi sao bền bỉ', mo: 'Có mặt liền 5 buổi trở lên' },
  zhunshi: { zh: '准时之星', py: 'zhǔnshí zhī xīng', vi: 'Ngôi sao đúng giờ', mo: 'Không muộn buổi nào, có mặt từ 80% số buổi' },
  qinxue: { zh: '勤学之星', py: 'qínxué zhī xīng', vi: 'Ngôi sao chăm học', mo: 'Có mặt từ 80% số buổi' },
  jiayou: { zh: '加油之星', py: 'jiāyóu zhī xīng', vi: 'Ngôi sao cố gắng', mo: 'Có mặt từ một nửa số buổi' },
  dengni: { zh: '等你回来', py: 'děng nǐ huílai', vi: 'Cả lớp chờ em', mo: 'Vắng nhiều — cả lớp mong em đi học đều' },
};
const SOM = { zh: '早到之星', py: 'zǎo dào zhī xīng', vi: 'Ngôi sao đến sớm', mo: 'Nhiều lần nằm trong 3 bạn quét sớm nhất' };

module.exports = function (app, o) {
  const FILE = path.join(o.DATA_DIR, 'diem_danh_qr.json');
  const homNay = () => o.vnDayKey();

  /* ═════════════════ luu tru ═════════════════ */
  async function initTable() {
    if (!o.USE_DB) return;
    const db = o.db();
    await db.query(
      'CREATE TABLE IF NOT EXISTS dd_phien (' +
        'id VARCHAR(16) PRIMARY KEY, class_id VARCHAR(16) NOT NULL, day CHAR(10) NOT NULL, mo_ms BIGINT NOT NULL, ' +
        'muon_phut INT NOT NULL DEFAULT 10, dong TINYINT NOT NULL DEFAULT 0, dong_ms BIGINT NOT NULL DEFAULT 0, ' +
        'UNIQUE KEY uq_lop_ngay (class_id, day)' +
      ')'
    );
    await db.query(
      'CREATE TABLE IF NOT EXISTS dd_quet (' +
        'class_id VARCHAR(16) NOT NULL, day CHAR(10) NOT NULL, roster_id VARCHAR(16) NOT NULL, phien_id VARCHAR(16) NOT NULL, ' +
        "user_id VARCHAR(36) NULL, ms BIGINT NOT NULL, st VARCHAR(4) NOT NULL, nguon VARCHAR(4) NOT NULL DEFAULT 'qr', " +
        'PRIMARY KEY (class_id, day, roster_id), INDEX idx_phien (phien_id)' +
      ')'
    );
  }
  function docFile() {
    const d = o.readJsonFile(FILE) || {};
    return { phien: Array.isArray(d.phien) ? d.phien : [], quet: Array.isArray(d.quet) ? d.quet : [] };
  }
  function ghiFile(d) { o.writeJsonFile(FILE, d); }
  const phienTuDong = (r) => ({ id: r.id, classId: r.class_id, day: r.day, moMs: Number(r.mo_ms), muonPhut: Number(r.muon_phut), dong: !!r.dong, dongMs: Number(r.dong_ms) || 0 });
  const quetTuDong = (r) => ({ classId: r.class_id, day: r.day, rosterId: r.roster_id, phienId: r.phien_id, userId: r.user_id || null, ms: Number(r.ms), st: r.st, nguon: r.nguon || 'qr' });

  async function phienCua(classId, day) {
    if (!o.USE_DB) return docFile().phien.find((p) => p.classId === classId && p.day === day) || null;
    const [rows] = await o.db().query('SELECT * FROM dd_phien WHERE class_id = ? AND day = ? LIMIT 1', [classId, day]);
    return rows[0] ? phienTuDong(rows[0]) : null;
  }
  async function phienTheoId(id) {
    if (!o.USE_DB) return docFile().phien.find((p) => p.id === id) || null;
    const [rows] = await o.db().query('SELECT * FROM dd_phien WHERE id = ? LIMIT 1', [id]);
    return rows[0] ? phienTuDong(rows[0]) : null;
  }
  async function luuPhien(p) {
    if (!o.USE_DB) {
      const d = docFile();
      const i = d.phien.findIndex((x) => x.id === p.id);
      if (i >= 0) d.phien[i] = p; else d.phien.push(p);
      ghiFile(d);
      return;
    }
    await o.db().query(
      'INSERT INTO dd_phien (id, class_id, day, mo_ms, muon_phut, dong, dong_ms) VALUES (?,?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE muon_phut = VALUES(muon_phut), dong = VALUES(dong), dong_ms = VALUES(dong_ms)',
      [p.id, p.classId, p.day, p.moMs, p.muonPhut, p.dong ? 1 : 0, p.dongMs || 0]
    );
  }
  async function dsPhien(classId) {
    if (!o.USE_DB) return docFile().phien.filter((p) => p.classId === classId);
    const [rows] = await o.db().query('SELECT * FROM dd_phien WHERE class_id = ?', [classId]);
    return rows.map(phienTuDong);
  }
  async function dsQuet(classId, day) {
    if (!o.USE_DB) return docFile().quet.filter((q) => q.classId === classId && (!day || q.day === day));
    const [rows] = day
      ? await o.db().query('SELECT * FROM dd_quet WHERE class_id = ? AND day = ?', [classId, day])
      : await o.db().query('SELECT * FROM dd_quet WHERE class_id = ?', [classId]);
    return rows.map(quetTuDong);
  }
  // true = vua ghi; false = em nay hom nay da co dong (quet roi)
  async function themQuet(q) {
    if (!o.USE_DB) {
      const d = docFile();
      if (d.quet.some((x) => x.classId === q.classId && x.day === q.day && x.rosterId === q.rosterId)) return false;
      d.quet.push(q);
      ghiFile(d);
      return true;
    }
    const [r] = await o.db().query(
      'INSERT IGNORE INTO dd_quet (class_id, day, roster_id, phien_id, user_id, ms, st, nguon) VALUES (?,?,?,?,?,?,?,?)',
      [q.classId, q.day, q.rosterId, q.phienId, q.userId, q.ms, q.st, q.nguon]
    );
    return r.affectedRows > 0;
  }
  async function xoaQuet(classId, day, rosterId) {
    if (!o.USE_DB) {
      const d = docFile();
      d.quet = d.quet.filter((x) => !(x.classId === classId && x.day === day && x.rosterId === rosterId));
      ghiFile(d);
      return;
    }
    await o.db().query('DELETE FROM dd_quet WHERE class_id = ? AND day = ? AND roster_id = ?', [classId, day, rosterId]);
  }

  /* ═════════════════ ma QR + ve (chi trong bo nho) ═════════════════ */
  const maHienTai = new Map(); // phienId -> { t, ms }
  const maCon = new Map();     // t -> { phienId, ms }
  const ve = new Map();        // ve -> { phienId, ms }
  const mayDa = new Map();     // phienId|maMay -> { rid, ms, truoc, doi } (loi chon ten: 1 may = 1 ban / phien)
  const ngauNhien = (n) => crypto.randomBytes(n).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  function maCua(phienId) {
    const now = Date.now();
    let c = maHienTai.get(phienId);
    if (!c || now - c.ms >= DOI_MA_MS) {
      c = { t: ngauNhien(9), ms: now };
      maHienTai.set(phienId, c);
      maCon.set(c.t, { phienId, ms: now });
    }
    return { t: c.t, conMs: Math.max(0, DOI_MA_MS - (now - c.ms)), doiMs: DOI_MA_MS };
  }
  function boMa(phienId) {
    maHienTai.delete(phienId);
    for (const [t, x] of maCon) if (x.phienId === phienId) maCon.delete(t);
    for (const [k, x] of ve) if (x.phienId === phienId) ve.delete(k);
    for (const k of mayDa.keys()) if (k.startsWith(phienId + '|')) mayDa.delete(k);
  }
  function maHopLe(t) {
    const x = typeof t === 'string' && t.length <= 20 ? maCon.get(t) : null;
    return x && Date.now() - x.ms < SONG_MS ? x : null;
  }
  setInterval(() => {
    const now = Date.now();
    for (const [t, x] of maCon) if (now - x.ms >= SONG_MS) maCon.delete(t);
    for (const [k, x] of ve) if (now - x.ms >= VE_MS) ve.delete(k);
    for (const [k, x] of mayDa) if (now - x.ms >= 16 * 3600 * 1000) mayDa.delete(k);
  }, 60 * 1000).unref();

  /* ═════════════════ tien ich ═════════════════ */
  async function lopVa(classId) {
    const st = await o.loadClassState();
    const cls = st.classes.find((c) => c.id === classId);
    if (!cls) return null;
    const roster = st.roster.filter((r) => r.classId === classId).sort((a, b) => a.sort - b.sort);
    return { st, cls, roster };
  }
  const dangMo = (p) => !!p && !p.dong && p.day === homNay();
  // So thu tu trong so diem danh cua co (= sort cua danh sach lop, giong sttCua o server.js); ten ngoai so (sort >= 1000) -> null
  const stt = (r) => { const n = Number(r && r.sort); return Number.isInteger(n) && n >= 1 && n < 1000 ? n : null; };
  const soPhut = (v, d) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) && n >= 0 && n <= 240 ? n : d;
  };
  // Ngay co danh dau o /lop (kho chung) theo lop: { day: { rosterId: st } }
  async function vangTheoNgay(classId) {
    const out = {};
    (await o.docDiemDanh(classId)).forEach((x) => { (out[x.day] = out[x.day] || {})[x.rosterId] = x.st; });
    return out;
  }

  // Bang diem danh cua lop trong khoang [tu, den]: ngay hoc + trang thai tung em
  async function bangDiemDanh(classId, tu, den) {
    const L = await lopVa(classId);
    if (!L) return null;
    const hom = homNay();
    const trong = (d) => d <= hom && (!tu || d >= tu) && (!den || d <= den);
    const [phien, quet, vang] = await Promise.all([dsPhien(classId), dsQuet(classId), vangTheoNgay(classId)]);
    const phienNgay = {};
    phien.forEach((p) => { if (trong(p.day)) phienNgay[p.day] = p; });
    const quetNgay = {};
    quet.forEach((q) => { if (trong(q.day)) (quetNgay[q.day] = quetNgay[q.day] || {})[q.rosterId] = q; });
    const ngay = [...new Set(Object.keys(phienNgay).concat(Object.keys(vang).filter(trong)))].sort();
    const ids = new Set(L.roster.map((r) => r.id));
    const o2 = {};
    L.roster.forEach((r) => { o2[r.id] = {}; });
    ngay.forEach((d) => {
      const v = vang[d] || {}, q = quetNgay[d] || {};
      L.roster.forEach((r) => {
        o2[r.id][d] = v[r.id] || (q[r.id] ? 'co' : (phienNgay[d] ? '' : 'co'));
      });
    });
    const gio = {};
    Object.keys(quetNgay).forEach((d) => Object.values(quetNgay[d]).forEach((q) => {
      if (ids.has(q.rosterId)) (gio[q.rosterId] = gio[q.rosterId] || {})[d] = q.ms;
    }));
    return {
      lop: { id: L.cls.id, name: L.cls.name },
      roster: L.roster.map((r) => ({ id: r.id, stt: stt(r), ma: r.ma || '', name: r.name, coTk: !!r.userId })),
      ngay: ngay.map((d) => {
        const p = phienNgay[d];
        return { day: d, qr: !!p, moMs: p ? p.moMs : 0, muonPhut: p ? p.muonPhut : null };
      }),
      o: o2, gio, quetNgay,
    };
  }

  // Khoang thoi gian cua bang xep hang / lich su
  function khoang(pham) {
    const hom = homNay();
    const [y, m] = hom.split('-').map(Number);
    if (pham === 'tuan') {
      const d = new Date(hom + 'T00:00:00Z');
      const dow = (d.getUTCDay() + 6) % 7;
      return { tu: new Date(d.getTime() - dow * 86400000).toISOString().slice(0, 10), den: hom };
    }
    if (pham === 'thang') return { tu: hom.slice(0, 7) + '-01', den: hom };
    // hoc ky: thang 8 -> thang 1 la ky 1, thang 2 -> thang 7 la ky 2
    if (pham === 'hocky') {
      if (m >= 8) return { tu: y + '-08-01', den: hom };
      if (m === 1) return { tu: (y - 1) + '-08-01', den: hom };
      return { tu: y + '-02-01', den: hom };
    }
    return { tu: '', den: hom };
  }

  /* ═════════════════ hoc sinh ═════════════════ */
  // B1 (khong can dang nhap): ma con han -> cap ve. Ten lop de em biet minh quet dung lop.
  app.post('/api/diem-danh/ve', o.asyncRoute(async (req, res) => {
    const ip = o.clientIp(req);
    if (o.quaNhieu('dd-ve', ip, 240, 60 * 1000)) return res.status(429).json({ error: 'Nhiều bạn quét cùng lúc quá, em đợi vài giây rồi quét lại nhé.' });
    const x = maHopLe(req.body && req.body.t);
    if (!x) return res.status(410).json({ error: 'Mã QR này đã hết hạn (mã trên bảng đổi liên tục). Em quét lại mã đang chiếu trên bảng nhé.', ma: 'het' });
    const p = await phienTheoId(x.phienId);
    if (!dangMo(p)) return res.status(409).json({ error: 'Cô đã đóng điểm danh rồi.', ma: 'dong' });
    const L = await lopVa(p.classId);
    if (!L) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const k = ngauNhien(18);
    ve.set(k, { phienId: p.id, ms: Date.now() });
    // danh sach ten de em cham ten minh (chi ai dang dung trong lop, quet ma con han ~35 giay moi thay) + ai da co mat
    const da = new Map((await dsQuet(p.classId, p.day)).map((q) => [q.rosterId, q.ms]));
    const uid = o.optionalUserId ? await o.optionalUserId(req) : null;
    const ds = L.roster.map((r) => ({ id: r.id, ten: r.name, stt: stt(r), da: da.has(r.id), em: !!uid && r.userId === uid }));
    res.json({ ve: k, lop: L.cls.name, hetMs: VE_MS, ds });
  }));

  // B2' (KHONG can dang nhap): cham ten minh trong danh sach -> co mat
  const maMay = (v) => (typeof v === 'string' && /^[A-Za-z0-9_-]{8,40}$/.test(v) ? v : '');
  app.post('/api/diem-danh/chon', o.asyncRoute(async (req, res) => {
    const ip = o.clientIp(req), b = req.body || {};
    if (o.quaNhieu('dd-chon', ip, 200, 60 * 1000)) return res.status(429).json({ error: 'Nhiều bạn bấm cùng lúc quá, em đợi vài giây rồi bấm lại nhé.' });
    const may = maMay(b.may);
    if (!may) return res.status(400).json({ error: 'Trình duyệt này chưa sẵn sàng, em tải lại trang rồi quét lại nhé.' });
    const k = typeof b.ve === 'string' ? b.ve.slice(0, 40) : '';
    const v = k ? ve.get(k) : null;
    if (!v || Date.now() - v.ms >= VE_MS) return res.status(410).json({ error: 'Đã quá 10 phút từ lúc quét mã. Em quét lại mã đang chiếu trên bảng nhé.', ma: 'het' });
    const p = await phienTheoId(v.phienId);
    if (!dangMo(p)) return res.status(409).json({ error: 'Cô đã đóng điểm danh rồi. Em báo cô nhé.', ma: 'dong' });
    const L = await lopVa(p.classId);
    if (!L) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const r = L.roster.find((x) => x.id === String(b.rid || ''));
    if (!r) return res.status(404).json({ error: 'Không thấy tên này trong lớp ' + L.cls.name + '. Em quét lại mã nhé.' });
    const khoa = p.id + '|' + may, daMay = mayDa.get(khoa);
    if (daMay && daMay.rid && daMay.rid !== r.id) {
      const r0 = L.roster.find((x) => x.id === daMay.rid);
      return res.status(409).json({ error: 'Điện thoại này đã điểm danh cho ' + (r0 ? r0.name : 'một bạn') + ' rồi. Mỗi điện thoại chỉ điểm danh 1 bạn — bạn nào quên điện thoại thì báo cô điểm danh giúp nhé.', ma: 'may' });
    }
    const cu = (await dsQuet(p.classId, p.day)).find((q) => q.rosterId === r.id);
    if (cu) {
      // ten da co mat: giu ve de em cham lai dung ten minh
      if (daMay && daMay.rid === r.id) { ve.delete(k); return res.json({ ok: true, lai: true, st: cu.st, ms: cu.ms, lop: L.cls.name, ten: r.name, rid: r.id }); }
      return res.status(409).json({ error: r.name + ' đã điểm danh lúc ' + new Date(cu.ms + 7 * 3600 * 1000).toISOString().slice(11, 16) + ' rồi. Nếu đó là tên em mà em chưa quét, báo cô ngay nhé.', ma: 'trung' });
    }
    const quetMs = v.ms, tre = Math.floor((quetMs - p.moMs) / 60000);
    const st = quetMs - p.moMs > p.muonPhut * 60000 ? 'muon' : 'co';
    const uid = o.optionalUserId ? await o.optionalUserId(req) : null;
    const moi = await themQuet({ classId: p.classId, day: p.day, rosterId: r.id, phienId: p.id, userId: uid || null, ms: quetMs, st, nguon: 'ten' });
    if (!moi) return res.status(409).json({ error: r.name + ' vừa được điểm danh rồi. Nếu đó là tên em, báo cô nhé.', ma: 'trung' });
    ve.delete(k);
    const dang = ((await vangTheoNgay(p.classId))[p.day] || {})[r.id];
    let ghi = false;
    if (dang !== 'muon' && (dang || st === 'muon')) { await o.ghiDiemDanhNgay(p.classId, p.day, [[r.id, st]]); ghi = true; }
    mayDa.set(khoa, { rid: r.id, ms: Date.now(), truoc: ghi ? (dang || 'co') : '', doi: daMay ? daMay.doi : 0 });
    res.json({ ok: true, st, ms: quetMs, phutMuon: st === 'muon' ? tre : 0, lop: L.cls.name, ten: r.name, rid: r.id, doiDuoc: !(daMay && daMay.doi) });
  }));
  // Cham nham ten: trong 2 phut, may vua cham duoc bo ten do (1 lan / phien) roi quet lai chon dung ten
  app.post('/api/diem-danh/chon-lai', o.asyncRoute(async (req, res) => {
    const b = req.body || {}, may = maMay(b.may);
    if (o.quaNhieu('dd-chon', o.clientIp(req), 200, 60 * 1000)) return res.status(429).json({ error: 'Em đợi vài giây rồi bấm lại nhé.' });
    let khoa = '', x = null;
    for (const [kk, xx] of mayDa) if (may && kk.endsWith('|' + may) && xx.rid === String(b.rid || '')) { khoa = kk; x = xx; }
    if (!x || x.doi || Date.now() - x.ms > 2 * 60 * 1000) return res.status(409).json({ error: 'Đã quá 2 phút (hoặc em đã đổi 1 lần rồi). Em báo cô sửa giúp nhé.' });
    const p = await phienTheoId(khoa.split('|')[0]);
    if (!dangMo(p)) return res.status(409).json({ error: 'Cô đã đóng điểm danh rồi. Em báo cô nhé.' });
    const q = (await dsQuet(p.classId, p.day)).find((y) => y.rosterId === x.rid);
    if (q && q.nguon === 'ten') {
      await xoaQuet(p.classId, p.day, x.rid);
      if (x.truoc) await o.ghiDiemDanhNgay(p.classId, p.day, [[x.rid, x.truoc]]);
    }
    mayDa.set(khoa, { rid: '', ms: Date.now(), truoc: '', doi: 1 });
    res.json({ ok: true });
  }));

  // B2 (dang nhap): xac nhan co mat bang ve (hoac ma con han)
  app.post('/api/diem-danh/quet', o.requireAuth, o.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    if (o.quaNhieu('dd-q', uid, 20, 60 * 1000) || o.quaNhieu('dd-qip', o.clientIp(req), 300, 60 * 1000)) {
      return res.status(429).json({ error: 'Em bấm nhiều lần quá, đợi một chút rồi thử lại nhé.' });
    }
    const k = typeof req.body?.ve === 'string' ? req.body.ve.slice(0, 40) : '';
    let phienId = '', quetMs = Date.now();
    const v = k ? ve.get(k) : null;
    if (v && Date.now() - v.ms < VE_MS) { phienId = v.phienId; quetMs = v.ms; }
    else {
      const x = maHopLe(req.body && req.body.t);
      if (x) phienId = x.phienId;
    }
    if (!phienId) return res.status(410).json({ error: 'Mã QR đã hết hạn. Em quét lại mã đang chiếu trên bảng nhé.', ma: 'het' });
    const p = await phienTheoId(phienId);
    if (!dangMo(p)) return res.status(409).json({ error: 'Cô đã đóng điểm danh rồi. Em báo cô nhé.', ma: 'dong' });
    const L = await lopVa(p.classId);
    if (!L) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const mem = L.st.members[uid];
    const r = L.roster.find((x) => x.userId === uid);
    if (!mem || mem.classId !== p.classId) {
      return res.status(403).json({ error: 'Tài khoản đang đăng nhập không ở lớp ' + L.cls.name + '. Em kiểm tra đã đăng nhập đúng tài khoản của mình chưa nhé.', ma: 'khac-lop', lop: L.cls.name });
    }
    if (!r) {
      return res.status(403).json({ error: 'Em chưa chọn tên mình trong danh sách lớp ' + L.cls.name + '. Vào Trang chủ chọn tên rồi quét lại nhé.', ma: 'chua-ten', lop: L.cls.name });
    }
    const cu = (await dsQuet(p.classId, p.day)).find((q) => q.rosterId === r.id);
    if (cu) {
      if (k) ve.delete(k);
      return res.json({ ok: true, lai: true, st: cu.st, ms: cu.ms, lop: L.cls.name, ten: r.name });
    }
    const tre = Math.floor((quetMs - p.moMs) / 60000);
    const st = quetMs - p.moMs > p.muonPhut * 60000 ? 'muon' : 'co';
    const moi = await themQuet({ classId: p.classId, day: p.day, rosterId: r.id, phienId: p.id, userId: uid, ms: quetMs, st, nguon: 'qr' });
    if (k) ve.delete(k);
    if (!moi) {
      const c2 = (await dsQuet(p.classId, p.day)).find((q) => q.rosterId === r.id);
      return res.json({ ok: true, lai: true, st: c2 ? c2.st : st, ms: c2 ? c2.ms : quetMs, lop: L.cls.name, ten: r.name });
    }
    // Kho chung /lop: vang (co dat truoc) -> doi thanh co / muon; 'muon' co tu dat giu nguyen
    const dang = ((await vangTheoNgay(p.classId))[p.day] || {})[r.id];
    if (dang !== 'muon' && (dang || st === 'muon')) await o.ghiDiemDanhNgay(p.classId, p.day, [[r.id, st]]);
    res.json({ ok: true, st, ms: quetMs, phutMuon: st === 'muon' ? tre : 0, lop: L.cls.name, ten: r.name });
  }));

  /* ═════════════════ giao vien (mat khau quan tri) ═════════════════ */
  app.get('/api/diem-danh/lop', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const st = await o.loadClassState();
    const hom = homNay();
    const out = [];
    for (const c of st.classes) {
      const ro = st.roster.filter((r) => r.classId === c.id);
      const p = await phienCua(c.id, hom);
      out.push({ id: c.id, name: c.name, size: ro.length, coTk: ro.filter((r) => r.userId).length,
        homNay: p ? { mo: dangMo(p), so: (await dsQuet(c.id, hom)).length } : null });
    }
    res.json({ classes: out, homNay: hom });
  }));

  // Man chieu: phien hom nay + ma QR hien tai + ai da quet
  app.get('/api/diem-danh/hom-nay', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const classId = String(req.query.classId || '');
    const L = await lopVa(classId);
    if (!L) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const hom = homNay();
    const p = await phienCua(classId, hom);
    const quet = p ? await dsQuet(classId, hom) : [];
    const vang = (await vangTheoNgay(classId))[hom] || {};
    const daQuet = {};
    quet.forEach((q) => { daQuet[q.rosterId] = q; });
    const ds = L.roster.map((r) => {
      const q = daQuet[r.id];
      const mark = vang[r.id] || '';
      return { id: r.id, stt: stt(r), name: r.name, coTk: !!r.userId, quet: q ? { ms: q.ms, st: mark || 'co', nguon: q.nguon } : null, mark };
    });
    res.json({
      homNay: hom, now: Date.now(), lop: { id: L.cls.id, name: L.cls.name },
      phien: p ? { id: p.id, mo: dangMo(p), moMs: p.moMs, muonPhut: p.muonPhut, dongMs: p.dongMs } : null,
      ma: dangMo(p) ? maCua(p.id) : null,
      ds,
    });
  }));

  app.post('/api/diem-danh/mo', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const classId = String(req.body?.classId || '');
    const L = await lopVa(classId);
    if (!L) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    if (!L.roster.length) return res.status(400).json({ error: 'Lớp chưa có danh sách học sinh. Thêm danh sách ở trang Báo cáo → Lớp & bài giao trước nhé.' });
    const hom = homNay();
    let p = await phienCua(classId, hom);
    const muonPhut = soPhut(req.body?.muonPhut, p ? p.muonPhut : MUON_MAC_DINH);
    if (!p) p = { id: crypto.randomBytes(6).toString('hex'), classId, day: hom, moMs: Date.now(), muonPhut, dong: false, dongMs: 0 };
    else { p.dong = false; p.dongMs = 0; p.muonPhut = muonPhut; }
    await luuPhien(p);
    res.json({ ok: true, phien: { id: p.id, moMs: p.moMs, muonPhut: p.muonPhut } });
  }));

  app.post('/api/diem-danh/cai', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const p = await phienCua(String(req.body?.classId || ''), homNay());
    if (!p) return res.status(404).json({ error: 'Hôm nay lớp này chưa mở điểm danh.' });
    p.muonPhut = soPhut(req.body?.muonPhut, p.muonPhut);
    await luuPhien(p);
    res.json({ ok: true, muonPhut: p.muonPhut });
  }));

  app.post('/api/diem-danh/dong', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const classId = String(req.body?.classId || '');
    const p = await phienCua(classId, homNay());
    if (!p) return res.status(404).json({ error: 'Hôm nay lớp này chưa mở điểm danh.' });
    p.dong = true; p.dongMs = Date.now();
    await luuPhien(p);
    boMa(p.id);
    const quet = await dsQuet(classId, p.day);
    const L = await lopVa(classId);
    res.json({ ok: true, chuaQuet: L ? L.roster.filter((r) => !quet.some((q) => q.rosterId === r.id)).length : 0 });
  }));

  // Co bam (va xac nhan): em chua quet + chua co danh dau nao hom nay -> vang khong phep. Vang co phep / muon giu nguyen.
  app.post('/api/diem-danh/danh-vang', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const classId = String(req.body?.classId || '');
    const L = await lopVa(classId);
    if (!L) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const hom = homNay();
    const p = await phienCua(classId, hom);
    if (!p) return res.status(404).json({ error: 'Hôm nay lớp này chưa mở điểm danh.' });
    const quet = new Set((await dsQuet(classId, hom)).map((q) => q.rosterId));
    const vang = (await vangTheoNgay(classId))[hom] || {};
    const doi = L.roster.filter((r) => !quet.has(r.id) && !vang[r.id]).map((r) => [r.id, 'vkp']);
    await o.ghiDiemDanhNgay(classId, hom, doi);
    res.json({ ok: true, so: doi.length });
  }));

  // Co diem danh ho 1 em (em khong mang dien thoai / chua co tai khoan): 'co' | 'muon' | 'xoa' (bo diem danh ho / bo quet)
  app.post('/api/diem-danh/tay', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const classId = String(req.body?.classId || '');
    const rosterId = String(req.body?.rosterId || '');
    const kieu = String(req.body?.st || '');
    if (['co', 'muon', 'xoa'].indexOf(kieu) < 0) return res.status(400).json({ error: 'Trạng thái không hợp lệ.' });
    const L = await lopVa(classId);
    if (!L || !L.roster.some((r) => r.id === rosterId)) return res.status(404).json({ error: 'Không tìm thấy học sinh trong lớp.' });
    const hom = homNay();
    const p = await phienCua(classId, hom);
    if (!p) return res.status(404).json({ error: 'Hôm nay lớp này chưa mở điểm danh.' });
    await xoaQuet(classId, hom, rosterId);
    if (kieu === 'xoa') {
      const dang = ((await vangTheoNgay(classId))[hom] || {})[rosterId];
      if (dang === 'muon') await o.ghiDiemDanhNgay(classId, hom, [[rosterId, 'co']]);
      return res.json({ ok: true });
    }
    await themQuet({ classId, day: hom, rosterId, phienId: p.id, userId: null, ms: Date.now(), st: kieu, nguon: 'tay' });
    await o.ghiDiemDanhNgay(classId, hom, [[rosterId, kieu]]);
    res.json({ ok: true });
  }));

  // Lich su (bang em x ngay) — trang giao vien ve bang + xuat Excel (CSV) tu du lieu nay
  app.get('/api/diem-danh/lich-su', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const classId = String(req.query.classId || '');
    let tu = String(req.query.tu || ''), den = String(req.query.den || '');
    if (req.query.pham) ({ tu, den } = khoang(String(req.query.pham)));
    if ((tu && !NGAY_RE.test(tu)) || (den && !NGAY_RE.test(den))) return res.status(400).json({ error: 'Ngày không hợp lệ.' });
    const b = await bangDiemDanh(classId, tu, den);
    if (!b) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    delete b.quetNgay;
    res.json(Object.assign(b, { tu, den }));
  }));

  // Bang xep hang chuyen can + danh sach em co mat hom nay (vong quay may man)
  app.get('/api/diem-danh/xep-hang', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const classId = String(req.query.classId || '');
    const pham = ['thang', 'hocky', 'tatca'].indexOf(String(req.query.pham)) >= 0 ? String(req.query.pham) : 'thang';
    const { tu, den } = khoang(pham);
    const b = await bangDiemDanh(classId, tu, den);
    if (!b) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const N = b.ngay.length;
    // so lan lot top 3 quet som nhat moi buoi (chi tinh quet bang QR)
    const som = {};
    Object.keys(b.quetNgay).forEach((d) => {
      Object.values(b.quetNgay[d]).filter((q) => q.nguon === 'qr' || q.nguon === 'ten').sort((x, y) => x.ms - y.ms).slice(0, 3)
        .forEach((q) => { som[q.rosterId] = (som[q.rosterId] || 0) + 1; });
    });
    const hang = b.roster.map((r) => {
      let co = 0, muon = 0, vang = 0, chuoi = 0, chuoiMax = 0;
      b.ngay.forEach((n) => {
        const s = b.o[r.id][n.day];
        if (s === 'co' || s === 'muon') { co++; chuoi++; chuoiMax = Math.max(chuoiMax, chuoi); if (s === 'muon') muon++; }
        else { chuoi = 0; if (s === 'vcp' || s === 'vkp') vang++; }
      });
      const tyLe = N ? co / N : 0;
      let dh = null;
      if (N) {
        if (co === N && !muon && N >= 2) dh = 'quanqin';
        else if (chuoiMax >= 5 && tyLe >= 0.8) dh = 'jianchi';
        else if (!muon && tyLe >= 0.8) dh = 'zhunshi';
        else if (tyLe >= 0.8) dh = 'qinxue';
        else if (tyLe >= 0.5) dh = 'jiayou';
        else dh = 'dengni';
      }
      return { id: r.id, stt: r.stt, name: r.name, co, muon, vang, chuoi, chuoiMax, tyLe: Math.round(tyLe * 100), som: som[r.id] || 0, danhHieu: dh ? DANH_HIEU[dh] : null };
    }).sort((x, y) => y.co - x.co || x.muon - y.muon || y.chuoi - x.chuoi || x.name.localeCompare(y.name, 'vi'));
    let somMax = 0;
    hang.forEach((h, i) => { h.hang = i && h.co === hang[i - 1].co && h.muon === hang[i - 1].muon && h.chuoi === hang[i - 1].chuoi ? hang[i - 1].hang : i + 1; somMax = Math.max(somMax, h.som); });
    if (somMax >= 2) hang.forEach((h) => { if (h.som === somMax) h.som1 = SOM; });
    const hom = homNay();
    const coMatHomNay = b.ngay.some((n) => n.day === hom)
      ? b.roster.filter((r) => { const s = b.o[r.id][hom]; return (s === 'co' || s === 'muon') && b.quetNgay[hom] && b.quetNgay[hom][r.id]; }).map((r) => ({ id: r.id, stt: r.stt, name: r.name }))
      : [];
    res.json({ lop: b.lop, pham, tu, den, soBuoi: N, hang, coMatHomNay, danhHieu: Object.values(DANH_HIEU).concat([SOM]) });
  }));

  // khoa-hoc.js (Lo trinh khoa hoc cua em): trang thai diem danh tung ngay cua 1 hoc sinh (theo ten em da chon trong danh sach lop)
  //   { coTen, ngay: { 'YYYY-MM-DD': 'co'|'muon'|'vcp'|'vkp'|'' }, gio: { day: ms quet } } — '' = buoi co ma QR ma em khong quet
  o.diemDanhEm = async (classId, uid) => {
    const L = await lopVa(classId);
    const r = L && L.roster.find((x) => x.userId === uid);
    if (!r) return { coTen: false, ngay: {}, gio: {} };
    const b = await bangDiemDanh(classId, '', '');
    return { coTen: true, ngay: (b && b.o[r.id]) || {}, gio: (b && b.gio[r.id]) || {} };
  };

  return { initTable };
};
