'use strict';
// Hoi co ngay trong bai (2026-12-15, co giao duyet "lam het" 7 y tuong cai thien phan hoc bai).
//  - Hoc sinh (da dang nhap) dang lam 1 buoc cua bai -> bam "Hoi co": cau hoi tu kem bai + buoc (+ cau / tu dang xem neu co).
//    Toi da 10 cau / em / ngay (gio VN). Chi giu chu thuong (khong HTML), cat do dai.
//  - Co tra loi o /admin tab "💬 Hỏi đáp" (loc chua / da tra loi, theo lop, theo cap); sua cau tra loi; xoa cau rac;
//    "ghim" cau da tra loi -> hien cong khai duoi bai do (muc Hoi dap) — ten hoc sinh chi hien TEN GOI (chu cuoi), khong ho.
//  - Lan dau co tra loi -> Web Push cho em (thong-bao.js · coTraLoi, dung loai 'cham' = "co phan hoi bai cua em"),
//    theo dung luat chung: toi da 3 tin / ngay, gio yen lang 21:30–06:30 thi hoan.
// Du lieu 1 cau: { id, uid, ten, lop, cap, bai, tenBai, buoc, ngu, nd, tao, tl: { nd, luc, sua } | null, ghim: 0|1, xem: 0|1 }
const path = require('path');
const crypto = require('crypto');

const MAX_NGAY = 10;          // cau hoi / em / ngay
const MAX_ND = 600, MAX_NGU = 200, MAX_TL = 1500, MAX_BUOC = 40, MAX_TEN_BAI = 80;
const MAX_CAU = 5000;         // giu toi da (bo cau cu nhat, khong bo cau dang ghim)
const GHIM_MOI_BAI = 20;
const BAI_RE = /^\/lessons\/[\w-]+\.html$/;

// Bo the HTML + ky tu dieu khien, gom khoang trang, cat do dai
function sach(s, n, giuXuongDong) {
  let t = String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '');
  t = giuXuongDong ? t.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n') : t.replace(/\s+/g, ' ');
  t = t.trim();
  return t.length > n ? t.slice(0, n) : t;
}
// Ten goi: chu cuoi cua ho ten tieng Viet ("Nguyen Thi Lan" -> "Lan")
function tenGoi(ten) {
  const p = String(ten || '').trim().split(/\s+/).filter(Boolean);
  return p.length ? p[p.length - 1] : 'Một bạn';
}
// JSON chi gom ky tu ASCII (an toan voi moi bang ma MySQL)
function jsonAscii(x) { return JSON.stringify(x).replace(/[\u007f-￿]/g, (c) => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4)); }

module.exports = function (app, d) {
  const R = '/api/hoi-co';
  const FILE = path.join(d.DATA_DIR, 'hoi-co.json');

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS hoi_co (' +
        'id VARCHAR(16) PRIMARY KEY, ' +
        'user_id VARCHAR(36) NOT NULL, ' +
        'bai VARCHAR(160) NOT NULL, ' +
        'ghim TINYINT NOT NULL DEFAULT 0, ' +
        'tao BIGINT NOT NULL, ' +
        'data TEXT NOT NULL, ' +
        'INDEX (user_id), INDEX (bai), ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }

  // Ca kho nap 1 lan vao bo nho, moi thay doi ghi thang xuong (1 tien trinh may chu)
  let kho = null; // Map id -> cau
  let dangNap = null;
  async function nap() {
    if (kho) return kho;
    if (!dangNap) {
      dangNap = (async () => {
        const m = new Map();
        if (!d.USE_DB) {
          const all = d.readJsonFile(FILE) || {};
          (Array.isArray(all.ds) ? all.ds : []).forEach((x) => { if (x && x.id) m.set(x.id, x); });
        } else {
          const [rows] = await d.db().query('SELECT data FROM hoi_co ORDER BY tao');
          rows.forEach((r) => { try { const x = JSON.parse(r.data); if (x && x.id) m.set(x.id, x); } catch (e) { /* hong: bo qua */ } });
        }
        kho = m;
        return m;
      })().finally(() => { dangNap = null; });
    }
    return dangNap;
  }
  function ghiFile() { d.writeJsonFile(FILE, { ds: Array.from(kho.values()) }); }
  async function luu(x) {
    if (!d.USE_DB) { ghiFile(); return; }
    await d.db().query(
      'INSERT INTO hoi_co (id, user_id, bai, ghim, tao, data) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE ghim=VALUES(ghim), data=VALUES(data)',
      [x.id, x.uid, x.bai, x.ghim ? 1 : 0, x.tao, jsonAscii(x)]
    );
  }
  async function xoa(id) {
    kho.delete(id);
    if (!d.USE_DB) { ghiFile(); return; }
    await d.db().query('DELETE FROM hoi_co WHERE id = ?', [id]);
  }
  async function donCu() {
    if (kho.size <= MAX_CAU) return;
    const cu = Array.from(kho.values()).filter((x) => !x.ghim).sort((a, b) => a.tao - b.tao);
    for (const x of cu.slice(0, kho.size - MAX_CAU)) await xoa(x.id);
  }

  // Bai -> cap + ten "HSK 2 (3.0) · Bai 3" tu muc luc that (khong tin ten client gui khi tra duoc)
  function thongTinBai(url, tenClient) {
    const ml = d.mucLucBai ? d.mucLucBai() : null;
    const b = ml && ml.theoUrl ? ml.theoUrl[url] : null;
    if (!b) return { cap: '', tenBai: sach(tenClient, MAX_TEN_BAI) };
    return { cap: b.lv, tenBai: (ml.tenCap[b.lv] || b.lv) + ' · Bài ' + (b.so != null ? b.so : b.i + 1) };
  }
  // Ban cho hoc sinh xem cau cua minh
  function choEm(x) {
    return { id: x.id, bai: x.bai, tenBai: x.tenBai, buoc: x.buoc, ngu: x.ngu, nd: x.nd, tao: x.tao,
      tl: x.tl ? { nd: x.tl.nd, luc: x.tl.luc } : null, moi: !!(x.tl && !x.xem), ghim: !!x.ghim };
  }
  function soHomNay(uid) {
    const hn = d.vnDayKey();
    let n = 0;
    kho.forEach((x) => { if (x.uid === uid && d.vnDayKey(x.tao) === hn) n++; });
    return n;
  }

  /* ───────────── hoc sinh ───────────── */
  app.post(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    await nap();
    const b = req.body || {};
    const bai = typeof b.bai === 'string' ? b.bai.split(/[?#]/)[0] : '';
    if (!BAI_RE.test(bai)) return res.status(400).json({ error: 'Không rõ em đang hỏi bài nào — mở lại bài rồi hỏi nhé.' });
    const nd = sach(b.noiDung, MAX_ND, true);
    if (nd.length < 3) return res.status(400).json({ error: 'Em viết câu hỏi rõ hơn một chút nhé.' });
    const uid = req.user.id;
    if (soHomNay(uid) >= MAX_NGAY) return res.status(429).json({ error: 'Hôm nay em đã hỏi ' + MAX_NGAY + ' câu rồi — mai hỏi tiếp nhé.' });
    const st = await d.loadClassState();
    const mem = st && st.members ? st.members[uid] : null;
    const tt = thongTinBai(bai, b.tenBai);
    const x = {
      id: crypto.randomBytes(6).toString('hex'), uid, ten: sach(req.user.name, 60), lop: mem ? mem.classId : '',
      cap: tt.cap, bai, tenBai: tt.tenBai, buoc: sach(b.buoc, MAX_BUOC), ngu: sach(b.ngu, MAX_NGU), nd,
      tao: Date.now(), tl: null, ghim: 0, xem: 0,
    };
    kho.set(x.id, x);
    await luu(x);
    await donCu();
    res.json({ cau: choEm(x), conLuot: Math.max(0, MAX_NGAY - soHomNay(uid)) });
  }));

  // Cau hoi cua em (moi nhat truoc) + so cau tra loi chua xem
  app.get(R + '/cua-em', d.requireAuth, d.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    const ds = Array.from(kho.values()).filter((x) => x.uid === uid).sort((a, b) => b.tao - a.tao);
    res.json({ ds: ds.slice(0, 50).map(choEm), moi: ds.filter((x) => x.tl && !x.xem).length, conLuot: Math.max(0, MAX_NGAY - soHomNay(uid)), toiDa: MAX_NGAY });
  }));
  // Em da doc cau tra loi: { ids: [...] } (bo trong = tat ca)
  app.post(R + '/da-xem', d.requireAuth, d.asyncRoute(async (req, res) => {
    await nap();
    const uid = req.user.id;
    const ids = Array.isArray(req.body && req.body.ids) ? req.body.ids.filter((s) => typeof s === 'string').slice(0, 100) : null;
    let n = 0;
    for (const x of kho.values()) {
      if (x.uid !== uid || !x.tl || x.xem || (ids && ids.indexOf(x.id) < 0)) continue;
      x.xem = 1; n++;
      await luu(x);
    }
    res.json({ ok: true, n });
  }));

  // Hoi dap da ghim cua 1 bai (cong khai, khong can dang nhap): ?u=/lessons/...html
  app.get(R + '/bai', d.asyncRoute(async (req, res) => {
    await nap();
    const u = typeof req.query.u === 'string' ? req.query.u.split(/[?#]/)[0] : '';
    if (!BAI_RE.test(u)) return res.json({ ds: [] });
    const ds = Array.from(kho.values()).filter((x) => x.bai === u && x.ghim && x.tl)
      .sort((a, b) => (b.tl.luc || 0) - (a.tl.luc || 0)).slice(0, GHIM_MOI_BAI)
      .map((x) => ({ id: x.id, ten: tenGoi(x.ten), buoc: x.buoc, ngu: x.ngu, nd: x.nd, tl: x.tl.nd, luc: x.tl.luc }));
    res.set('Cache-Control', 'no-store');
    res.json({ ds });
  }));

  /* ───────────── co giao (/admin) ───────────── */
  app.get('/api/admin/hoi-co', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await nap();
    const loc = ['chua', 'da', 'ghim', 'tat'].indexOf(req.query.loc) >= 0 ? req.query.loc : 'chua';
    const lop = typeof req.query.lop === 'string' ? req.query.lop : '';
    const cap = typeof req.query.cap === 'string' ? req.query.cap : '';
    const st = await d.loadClassState();
    const tenLop = {};
    ((st && st.classes) || []).forEach((c) => { tenLop[c.id] = c.name; });
    const tatCa = Array.from(kho.values());
    const ds = tatCa.filter((x) => (loc === 'chua' ? !x.tl : loc === 'da' ? !!x.tl : loc === 'ghim' ? !!x.ghim : true) &&
      (!lop || (lop === '-' ? !x.lop : x.lop === lop)) && (!cap || x.cap === cap))
      // chua tra loi: cu nhat truoc (dung thu tu em hoi); con lai: moi nhat truoc
      .sort((a, b) => (loc === 'chua' ? a.tao - b.tao : (b.tl ? b.tl.luc : b.tao) - (a.tl ? a.tl.luc : a.tao)))
      .slice(0, 200)
      .map((x) => ({ id: x.id, ten: x.ten, lop: x.lop, tenLop: tenLop[x.lop] || '', cap: x.cap, bai: x.bai, tenBai: x.tenBai, buoc: x.buoc,
        ngu: x.ngu, nd: x.nd, tao: x.tao, tl: x.tl, ghim: !!x.ghim, xem: !!x.xem }));
    const lopCo = {}, capCo = {};
    tatCa.forEach((x) => { if (x.lop) lopCo[x.lop] = 1; if (x.cap) capCo[x.cap] = 1; });
    const ml = d.mucLucBai ? d.mucLucBai() : { tenCap: {} };
    res.json({
      ds, loc, soChua: tatCa.filter((x) => !x.tl).length, soTong: tatCa.length,
      lop: Object.keys(lopCo).map((id) => ({ id, ten: tenLop[id] || '(lớp đã xoá)' })),
      cap: Object.keys(capCo).map((id) => ({ id, ten: (ml.tenCap && ml.tenCap[id]) || id })),
    });
  }));
  // So cau chua tra loi (huy hieu tren nut tab)
  app.get('/api/admin/hoi-co/dem', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await nap();
    let n = 0;
    kho.forEach((x) => { if (!x.tl) n++; });
    res.json({ soChua: n });
  }));
  // Tra loi / sua cau tra loi: { nd }
  app.post('/api/admin/hoi-co/:id/tra-loi', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await nap();
    const x = kho.get(req.params.id);
    if (!x) return res.status(404).json({ error: 'Không tìm thấy câu hỏi (có thể đã xoá).' });
    const nd = sach(req.body && req.body.nd, MAX_TL, true);
    if (!nd) return res.status(400).json({ error: 'Cô viết câu trả lời trước nhé.' });
    const lanDau = !x.tl;
    const now = Date.now();
    x.tl = lanDau ? { nd, luc: now } : { nd, luc: x.tl.luc, sua: now };
    if (lanDau) x.xem = 0;
    await luu(x);
    let push = '';
    if (lanDau && d.thongBao && d.thongBao.coTraLoi) {
      const id = String(x.bai).replace(/^.*\//, '').replace(/\.html$/, '');
      push = await d.thongBao.coTraLoi(x.uid, { id: x.id, tenBai: x.tenBai, tl: nd, url: '/?hoc=' + encodeURIComponent(id) + '&hoi=1' });
    }
    res.json({ ok: true, cau: x, push });
  }));
  // Ghim / bo ghim (chi cau da tra loi): { ghim: true|false }
  app.post('/api/admin/hoi-co/:id/ghim', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await nap();
    const x = kho.get(req.params.id);
    if (!x) return res.status(404).json({ error: 'Không tìm thấy câu hỏi.' });
    const ghim = !!(req.body && req.body.ghim);
    if (ghim && !x.tl) return res.status(400).json({ error: 'Trả lời trước rồi mới ghim được.' });
    x.ghim = ghim ? 1 : 0;
    await luu(x);
    res.json({ ok: true, ghim: !!x.ghim });
  }));
  app.post('/api/admin/hoi-co/:id/xoa', d.requireAdmin, d.asyncRoute(async (req, res) => {
    await nap();
    if (!kho.get(req.params.id)) return res.status(404).json({ error: 'Không tìm thấy câu hỏi.' });
    await xoa(req.params.id);
    res.json({ ok: true });
  }));

  return { initTable, _thu: { sach, tenGoi } };
};
