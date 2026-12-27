// Bảng tin — video học sinh tự đăng (gọi từ bang-tin-hs.js). Cô chọn 2026-12-27: hiện ngay (cô xoá sau), tối đa 60 giây, giữ 3 ngày.
// Máy học sinh tự nén lại video (canvas + MediaRecorder, cạnh dài ≤ 640px) trước khi gửi -> bỏ luôn thông tin vị trí GPS trong file gốc.
// Gửi từng mẩu 512 KB (né giới hạn gói tin MySQL / proxy):
//   POST /api/bang-tin/video/moi { size, giay, mime } -> { id, phan }
//   POST /api/bang-tin/video/:id/:n  (thân = byte mẩu thứ n)
//   POST /api/bang-tin/video/:id/xong -> { id }   (đủ mẩu, đúng cỡ, đúng đầu file mp4/webm)
//   GET  /api/bang-tin/video/:id  (học sinh xem được tin đó, hoặc cô — X-Admin-Password)
// Lưu: MySQL bang_tin_video + bang_tin_video_phan (MEDIUMBLOB / mẩu), không có MySQL thì DATA_DIR/bang_tin_video/<id>/<n>.
// Thông tin video (không byte) nằm trong bộ nhớ S.vid[id] = { u, p, mime, size, giay, n, xong, at }.
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');

const NGAY_MS = 864e5;
const GIU_NGAY = 3;
const MAX_GIAY = 60;
const MAX_BYTES = 9 * 1024 * 1024;
const PHAN = 512 * 1024;
const TONG_TOI_DA = 600 * 1024 * 1024; // tong dung luong video dang giu tren may chu
const VIDEO_NGAY = 3; // moi em toi da 3 video / ngay
const ID_RE = /^[a-f0-9]{16}$/;
const MIME = { 'video/mp4': 1, 'video/webm': 1 };

module.exports = function (app, o, c, h) {
  // h: { xemDuoc, biChan }
  const DIR = path.join(o.DATA_DIR, 'bang_tin_video');
  const R = '/api/bang-tin/video';

  async function initTable() {
    if (!o.USE_DB) return;
    await o.db().query(
      'CREATE TABLE IF NOT EXISTS bang_tin_video (id VARCHAR(16) NOT NULL PRIMARY KEY, user_id VARCHAR(36) NOT NULL, post_id VARCHAR(16) NULL, ' +
      'mime VARCHAR(20) NOT NULL, size INT NOT NULL, giay SMALLINT NOT NULL, so_phan SMALLINT NOT NULL, xong TINYINT NOT NULL DEFAULT 0, created_ms BIGINT NOT NULL, INDEX idx_tao (created_ms))'
    );
    await o.db().query('CREATE TABLE IF NOT EXISTS bang_tin_video_phan (vid_id VARCHAR(16) NOT NULL, phan SMALLINT NOT NULL, data MEDIUMBLOB NOT NULL, PRIMARY KEY (vid_id, phan))');
  }
  async function napVid(S) {
    if (!o.USE_DB) { S.vid = S.vid || {}; return; }
    S.vid = {};
    const [r] = await o.db().query('SELECT id, user_id, post_id, mime, size, giay, so_phan, xong, created_ms FROM bang_tin_video');
    r.forEach((x) => { S.vid[x.id] = { u: x.user_id, p: x.post_id || '', mime: x.mime, size: Number(x.size), giay: Number(x.giay), n: Number(x.so_phan), xong: !!x.xong, at: Number(x.created_ms) }; });
  }
  const V = () => { const S = c.S(); return (S.vid = S.vid || {}); };
  const luuJson = () => { if (!o.USE_DB) c.ghiTre([], []); };

  async function ghiPhan(id, n, buf) {
    if (o.USE_DB) {
      await o.db().query('INSERT INTO bang_tin_video_phan (vid_id, phan, data) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data)', [id, n, buf]);
    } else {
      fs.mkdirSync(path.join(DIR, id), { recursive: true });
      fs.writeFileSync(path.join(DIR, id, String(n)), buf);
    }
  }
  async function coPhan(id) { // { n: size }
    const out = {};
    if (o.USE_DB) {
      const [r] = await o.db().query('SELECT phan, LENGTH(data) AS l FROM bang_tin_video_phan WHERE vid_id = ?', [id]);
      r.forEach((x) => { out[x.phan] = Number(x.l); });
    } else {
      try { fs.readdirSync(path.join(DIR, id)).forEach((f) => { if (/^\d+$/.test(f)) out[f] = fs.statSync(path.join(DIR, id, f)).size; }); } catch (e) { /* chua co */ }
    }
    return out;
  }
  async function docPhan(id, n) {
    if (o.USE_DB) {
      const [r] = await o.db().query('SELECT data FROM bang_tin_video_phan WHERE vid_id = ? AND phan = ?', [id, n]);
      return r.length ? r[0].data : null;
    }
    try { return fs.readFileSync(path.join(DIR, id, String(n))); } catch (e) { return null; }
  }
  async function xoaVid(id) {
    const v = V();
    if (!id || !v[id]) return;
    delete v[id];
    if (o.USE_DB) {
      await o.db().query('DELETE FROM bang_tin_video_phan WHERE vid_id = ?', [id]);
      await o.db().query('DELETE FROM bang_tin_video WHERE id = ?', [id]);
    } else {
      try { fs.rmSync(path.join(DIR, id), { recursive: true, force: true }); } catch (e) { /* bo qua */ }
      luuJson();
    }
  }
  async function ganVid(id, postId) {
    const v = V()[id];
    if (!v) return;
    v.p = postId;
    if (o.USE_DB) await o.db().query('UPDATE bang_tin_video SET post_id = ? WHERE id = ?', [postId, id]);
    else luuJson();
  }
  // Don: qua 3 ngay; tai len ma khong dang (qua 1 ngay); gui do dang (qua 2 gio). Toi da 1 lan / 20 phut.
  let donLuc = 0;
  function donVid() {
    if (Date.now() - donLuc < 20 * 60e3) return;
    donLuc = Date.now();
    const now = Date.now(), v = V();
    Object.keys(v).forEach((id) => {
      const x = v[id];
      if (x.at < now - GIU_NGAY * NGAY_MS || (!x.p && x.at < now - NGAY_MS) || (!x.xong && x.at < now - 2 * 3600e3)) {
        xoaVid(id).catch((e) => console.error('Bang tin: xoa video loi —', e.message));
      }
    });
  }
  const tongDangGiu = () => Object.values(V()).reduce((s, x) => s + (Number(x.size) || 0), 0);
  // video con xem duoc de gan vao tin / tra ve cho may hoc sinh
  const conVid = (id) => { const x = id && V()[id]; return x && x.xong ? x : null; };

  /* ---------------- gui len ---------------- */
  app.post(R + '/moi', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    donVid();
    const uid = req.user.id, b = req.body || {};
    if (h.biChan(uid)) return res.status(403).json({ error: 'Em tạm thời chưa đăng tin được. Có gì em hỏi cô nhé.' });
    const size = Math.floor(Number(b.size)), giay = Math.round(Number(b.giay)), mime = String(b.mime || '').split(';')[0].trim().toLowerCase();
    if (!MIME[mime]) return res.status(415).json({ error: 'Máy em gửi loại video lạ — em thử trên trình duyệt Chrome hoặc Safari nhé.' });
    if (!(giay >= 1) || giay > MAX_GIAY + 1) return res.status(400).json({ error: 'Video dài tối đa ' + MAX_GIAY + ' giây em nhé.' });
    if (!(size > 1000) || size > MAX_BYTES) return res.status(413).json({ error: 'Video sau khi nén vẫn lớn quá. Em quay ngắn hơn một chút nhé.' });
    const homNay = Object.values(V()).filter((x) => x.u === uid && x.at > Date.now() - NGAY_MS).length;
    if (homNay >= VIDEO_NGAY * 2 || (o.quaNhieu && o.quaNhieu('bang-tin-video', uid, VIDEO_NGAY, NGAY_MS))) {
      return res.status(429).json({ error: 'Hôm nay em đã gửi ' + VIDEO_NGAY + ' video rồi — mai đăng tiếp nhé!' });
    }
    if (tongDangGiu() + size > TONG_TOI_DA) return res.status(507).json({ error: 'Bảng tin đang đầy video. Em đăng ảnh hoặc đợi vài hôm nữa nhé.' });
    const v = V();
    let id;
    do { id = crypto.randomBytes(8).toString('hex'); } while (v[id]);
    const n = Math.ceil(size / PHAN), at = Date.now();
    if (o.USE_DB) {
      await o.db().query('INSERT INTO bang_tin_video (id, user_id, post_id, mime, size, giay, so_phan, xong, created_ms) VALUES (?,?,?,?,?,?,?,?,?)', [id, uid, null, mime, size, giay, n, 0, at]);
    }
    v[id] = { u: uid, p: '', mime, size, giay, n, xong: false, at };
    luuJson();
    res.json({ id, phan: PHAN });
  }));

  const docRaw = express.raw({ type: () => true, limit: PHAN + 1024 });
  app.post(R + '/:id/:n(\\d{1,3})', o.requireAuth, (req, res, next) => {
    docRaw(req, res, (err) => {
      if (err) return res.status(err.type === 'entity.too.large' ? 413 : 400).json({ error: 'Mẩu video không hợp lệ.' });
      next();
    });
  }, o.asyncRoute(async (req, res) => {
    await c.nap();
    const id = String(req.params.id), n = Number(req.params.n);
    const x = ID_RE.test(id) && V()[id];
    if (!x || x.u !== req.user.id || x.xong) return res.status(404).json({ error: 'Không tìm thấy video đang gửi, em gửi lại nhé.' });
    if (!Number.isInteger(n) || n < 0 || n >= x.n) return res.status(400).json({ error: 'Mẩu video không hợp lệ.' });
    const buf = Buffer.isBuffer(req.body) ? req.body : null;
    const dung = n < x.n - 1 ? PHAN : x.size - PHAN * (x.n - 1);
    if (!buf || buf.length !== dung) return res.status(400).json({ error: 'Mẩu video bị thiếu, em gửi lại nhé.' });
    await ghiPhan(id, n, buf);
    res.json({ ok: true });
  }));

  function dauFile(buf, mime) {
    if (!buf || buf.length < 12) return false;
    if (mime === 'video/webm') return buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
    return buf.toString('latin1', 4, 8) === 'ftyp';
  }
  app.post(R + '/:id/xong', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const id = String(req.params.id);
    const x = ID_RE.test(id) && V()[id];
    if (!x || x.u !== req.user.id) return res.status(404).json({ error: 'Không tìm thấy video, em gửi lại nhé.' });
    if (x.xong) return res.json({ id });
    const co = await coPhan(id);
    let tong = 0;
    for (let i = 0; i < x.n; i++) { if (!co[i]) return res.status(400).json({ error: 'Video gửi chưa đủ, em gửi lại nhé.' }); tong += co[i]; }
    if (tong !== x.size || !dauFile(await docPhan(id, 0), x.mime)) {
      await xoaVid(id);
      return res.status(400).json({ error: 'File video không đúng, em chọn video khác nhé.' });
    }
    x.xong = true;
    if (o.USE_DB) await o.db().query('UPDATE bang_tin_video SET xong = 1 WHERE id = ?', [id]);
    else luuJson();
    res.json({ id });
  }));

  /* ---------------- xem ---------------- */
  app.get(R + '/:id', (req, res, next) => {
    if (req.headers['x-admin-password']) return o.requireAdmin(req, res, () => { req.laGv = true; next(); });
    return o.requireAuth(req, res, next);
  }, o.asyncRoute(async (req, res) => {
    await c.nap();
    const id = String(req.params.id || '');
    const x = ID_RE.test(id) && conVid(id);
    const khong = () => res.status(404).json({ error: 'Video không còn (bảng tin giữ video ' + GIU_NGAY + ' ngày).' });
    if (!x) return khong();
    if (!req.laGv && x.u !== req.user.id && !h.xemDuoc(c.S().tin[x.p], req.user.id)) return khong();
    res.setHeader('Content-Type', x.mime);
    res.setHeader('Content-Length', String(x.size));
    res.setHeader('Cache-Control', 'private, max-age=259200, immutable');
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    for (let i = 0; i < x.n; i++) {
      const buf = await docPhan(id, i);
      if (!buf) { res.destroy(); return; }
      if (!res.write(buf)) await new Promise((ok) => res.once('drain', ok));
    }
    res.end();
  }));

  return { initTable, napVid, donVid, xoaVid, ganVid, conVid, GIU_NGAY, MAX_GIAY };
};
