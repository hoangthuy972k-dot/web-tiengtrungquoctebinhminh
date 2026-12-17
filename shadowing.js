// "Shadowing video 影子跟读" (/shadowing) — 2026-12-13, co giao gui anh trang Hanzi Cozy va hoi lam tinh nang nay.
// Video nam tren YouTube (phat bang khung nhung chinh thuc, khong tai ve) hoac mp4 cua co o kho am thanh; may chu chi giu PHU DE tung cau
// (moc giay, chu Han, pinyin + Han Viet tung chu, nghia Viet). Cham doc: doc-to.js tren may hoc sinh.
//   Bai co san : shadowing-bai.json (tools/shadowing/gan.js tao tu nguon.js — chi video CC BY / van ban het ban quyen).
//   Bai co them: trang /shadowing-soan (mat khau quan tri) -> MySQL bang shadowing_bai hoac DATA_DIR/shadowing.json.
//   Bai them trung ma voi bai co san = ban co sua, dung thay ban co san; xoa ban sua thi ban co san hien lai.
const path = require('path');
const { phien, doiDongAm } = require('./shadowing-phien');

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'shadowing.json');
  const SAN = require('./shadowing-bai.json');
  const MAX_CAU = 200, MAX_CHU = 80;
  const chuoi = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n);
  const giay = (x) => { const n = Math.round(Number(x) * 10) / 10; return Number.isFinite(n) ? Math.max(0, Math.min(36000, n)) : 0; };

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS shadowing_bai (id VARCHAR(40) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
  }
  async function docThem() {
    if (!d.USE_DB) { const o = d.readJsonFile(FILE) || {}; return Object.keys(o).map((k) => o[k]).sort((a, b) => (b.luc || 0) - (a.luc || 0)); }
    const [rows] = await d.db().query('SELECT data, updated_ms FROM shadowing_bai ORDER BY updated_ms DESC');
    return rows.map((r) => { try { return Object.assign(JSON.parse(r.data), { luc: Number(r.updated_ms) }); } catch (e) { return null; } }).filter(Boolean);
  }
  async function tatCa() {
    const them = await docThem(), ma = new Set(them.map((b) => b.id));
    return them.concat(SAN.filter((b) => !ma.has(b.id)).map((b) => Object.assign({ san: 1 }, b)));
  }
  const SAN_MA = new Set(SAN.map((b) => b.id));
  const gon = (b) => ({ id: b.id, loai: b.loai, nhom: b.nhom, bo: b.bo, cap: b.cap, zh: b.zh, vi: b.vi, vid: b.vid, mp4: b.mp4, kenh: b.kenh, so: (b.cau || []).length, dai: b.dai || ((b.cau || []).length ? b.cau[b.cau.length - 1].e - (b.tu || 0) : 0) });

  app.get('/api/shadowing', d.asyncRoute(async (req, res) => {
    res.json({ bai: (await tatCa()).filter((b) => !b.an).map(gon) });
  }));
  app.get('/api/shadowing/:id', d.asyncRoute(async (req, res) => {
    const b = (await tatCa()).find((x) => x.id === req.params.id && !x.an);
    if (!b) return res.status(404).json({ error: 'Không tìm thấy bài này.' });
    res.json({ bai: b });
  }));

  // may nghe dung am nhung viet chu dong am khac (shísì -> 石四): doi ve chu trong bai. So ca thanh dieu, nen doc sai thanh van bi bat.
  app.post('/api/shadowing/dong-am', d.asyncRoute(async (req, res) => {
    const goc = chuoi(req.body && req.body.goc, MAX_CHU), nghe = chuoi(req.body && req.body.nghe, 160);
    res.json({ nghe: doiDongAm(nghe, goc) });
  }));

  /* ---------- co giao soan bai ---------- */
  app.get('/api/admin/shadowing', d.requireAdmin, d.asyncRoute(async (req, res) => {
    res.json({ bai: (await tatCa()).map((b) => { const g = SAN.find((x) => x.id === b.id); return Object.assign({}, b, { goc: g ? 1 : 0 }, g && g.moc && g.vid === b.vid ? { moc: g.moc } : {}); }) });
  }));
  app.post('/api/admin/shadowing/phien', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const ds = (Array.isArray(req.body && req.body.cau) ? req.body.cau : []).slice(0, MAX_CAU).map((z) => chuoi(z, MAX_CHU));
    res.json({ cau: ds.map((zh) => phien(zh)) });
  }));
  // kiem tra video con cho phat tren web khac khong (oEmbed cong khai cua YouTube, khong can khoa)
  app.get('/api/admin/shadowing/yt/:vid', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const vid = String(req.params.vid);
    if (!/^[\w-]{11}$/.test(vid)) return res.status(400).json({ error: 'Link YouTube chưa đúng.' });
    try {
      const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + vid), { signal: AbortSignal.timeout(8000) });
      if (r.status === 401 || r.status === 403) return res.json({ ok: false, loi: 'Chủ video không cho phát trên web khác. Cô chọn video khác nhé.' });
      if (!r.ok) return res.json({ ok: false, loi: 'YouTube báo không có video này (có thể đã bị gỡ hoặc để riêng tư).' });
      const j = await r.json();
      res.json({ ok: true, ten: chuoi(j.title, 200), kenh: chuoi(j.author_name, 80) });
    } catch (e) { res.json({ ok: true, ten: '', kenh: '' }); } // may chu khong goi duoc YouTube: van cho soan tiep
  }));

  function loc(x) {
    x = x && typeof x === 'object' ? x : {};
    const loi = (m) => { const e = new Error(m); e.status = 400; throw e; };
    const r = {
      id: /^[a-z0-9-]{3,40}$/.test(String(x.id || '')) ? x.id : 'v' + Date.now().toString(36),
      loai: /^(hat|phat-am|tho|phim)$/.test(x.loai) ? x.loai : 'truyen', cap: chuoi(x.cap, 20) || 'HSK 2', zh: chuoi(x.zh, 60), vi: chuoi(x.vi, 100),
      kenh: chuoi(x.kenh, 80), phep: chuoi(x.phep, 40), ghi: chuoi(x.ghi, 300), an: x.an ? 1 : 0,
    };
    if (/^[\w-]{11}$/.test(String(x.vid || ''))) r.vid = x.vid;
    else if (/^[\w\-./]{1,120}\.mp4$/i.test(String(x.mp4 || '')) && String(x.mp4).indexOf('..') < 0) r.mp4 = String(x.mp4).replace(/^\/+/, '');
    else loi('Thiếu link video YouTube.');
    if (!r.zh) loi('Thiếu tên bài bằng chữ Hán.');
    const tu = giay(x.tu); if (tu) r.tu = tu;
    if (r.loai === 'phat-am') { r.nhom = /^(am|thanh|cap|ve)$/.test(x.nhom) ? x.nhom : 'am'; r.meo = chuoi(x.meo, 400); }
    if (r.loai === 'phim' && chuoi(x.bo, 60)) r.bo = chuoi(x.bo, 60); // phim hoat hinh: ten bo phim de gom nhom
    if (/^[a-zA-Z-]{2,10}$/.test(String(x.cc || ''))) r.cc = x.cc; // ngon ngu phu de YouTube bat san khi bai chua co loi
    r.cau = (Array.isArray(x.cau) ? x.cau : []).slice(0, MAX_CAU).map((c) => {
      const zh = chuoi(c && c.zh, MAX_CHU), n = [...zh].length;
      const cot = (a, m) => Array.from({ length: n }, (_, i) => chuoi(Array.isArray(a) ? a[i] : '', m));
      return Object.assign({ s: giay(c.s), e: giay(c.e), zh, py: cot(c.py, 12), hv: cot(c.hv, 14), vi: chuoi(c.vi, 240) }, c.ghi ? { ghi: 1 } : {});
    }).filter((c) => c.zh);
    r.cau.forEach((c, i) => {
      if (i && c.s < r.cau[i - 1].s) loi('Câu ' + (i + 1) + ' có mốc giờ sớm hơn câu trước — cô bấm lại mốc câu này nhé.');
      if (c.e <= c.s) loi('Câu ' + (i + 1) + ' chưa có mốc giờ.');
    });
    return r;
  }
  app.post('/api/admin/shadowing', d.requireAdmin, d.asyncRoute(async (req, res) => {
    let b;
    try { b = loc(req.body && req.body.bai); } catch (e) { if (e.status) return res.status(e.status).json({ error: e.message }); throw e; }
    const luc = Date.now();
    if (d.USE_DB) await d.db().query('INSERT INTO shadowing_bai (id, data, updated_ms) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', [b.id, JSON.stringify(b), luc]);
    else { const o = d.readJsonFile(FILE) || {}; o[b.id] = Object.assign({}, b, { luc }); d.writeJsonFile(FILE, o); }
    res.json({ ok: true, id: b.id });
  }));
  app.post('/api/admin/shadowing/xoa', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const id = String((req.body && req.body.id) || '');
    if (d.USE_DB) await d.db().query('DELETE FROM shadowing_bai WHERE id = ?', [id]);
    else { const o = d.readJsonFile(FILE) || {}; delete o[id]; d.writeJsonFile(FILE, o); }
    res.json({ ok: true, conBanGoc: SAN_MA.has(id) });
  }));

  return { initTable };
};
