'use strict';
// Bang tin — TIN HOC SINH TU DANG (2026-12-27, co giao chot: dang ngay, co xoa sau · moi hoc sinh tren web deu xem · cho 1 anh).
//  - Moi tin: chu <= 200 ky tu + toi da 1 dinh kem: the bai hoc (bai em da hoc) / the ket qua (LAY TU MAY CHU, khong tin so
//    may em gui) / 1 anh (may em thu nho ~1280px, JPEG ~0.75 qua canvas -> mat EXIF/GPS; may chu nhan <= 400 KB, kiem dau file).
//  - Ai thay: moi hoc sinh DA DANG NHAP (khach khong thay tin hoc sinh). Ten: ban cung lop thay ten goi, nguoi khac thay "Lan N.".
//  - An toan cho tre (bat buoc): chan link / email / so dien thoai / nick lien lac / tu tuc (bang-tin-loc.js) bang cau nhac nhe;
//    5 tin / ngay, 1 tin / phut; nut "Báo tin" (ly do co san): 2 em khac nhau bao, hoac 1 ban CUNG LOP voi chu tin bao -> tin tu an
//    (chu tin + co van thay) cho co xem. Co an / hien / xoa tin, chan / bo chan em dang tin (/admin tab "📰 Tin học sinh").
//    Khong co binh luan chu — chi cam xuc + loi co vu co san nhu tin tu dong. Tin het han sau 14 ngay; anh giu 30 ngay.
//  - "Ai đã xem": tin hien >= 50% trong 1 giay (may em gom gui 1 lan / vai giay). Moi nguoi xem 1 dong { uid: ms lan dau }
//    (toi da 300 dong / tin), khong tinh chu tin. Chu tin bam "👁 12 lượt xem" -> danh sach ten (cung quy tac ten), moi nhat truoc.
// Luu: tin nam chung kho bang-tin.js (l = 'hs'); anh: MySQL bang_tin_anh (LONGBLOB) · khong DB: DATA_DIR/bang_tin_anh/<id>
//   (thong tin anh trong bang_tin.json, muc anh). Danh sach chan: moc['_chan'] = { uid: ms }.
// API (hoc sinh, can dang nhap):
//   GET  /api/bang-tin/the?chia=<ref>  -> { bai: [the], kq: [the], chon: the|null, chan, conLai }
//   POST /api/bang-tin/anh  (than = byte anh)  -> { id }
//   POST /api/bang-tin/dang { chu, the, anh }  -> { tin }
//   POST /api/bang-tin/xoa { id } (tin cua em) · POST /api/bang-tin/bao { id, ly } · POST /api/bang-tin/xem { ids }
//   GET  /api/bang-tin/xem/:id (chu tin) -> { ds: [{ ten, at }], tong } · GET /api/bang-tin/anh/:id (dang nhap hoac co)
// API co giao: GET /api/admin/bang-tin · POST /api/admin/bang-tin { id, viec: 'an'|'hien'|'xoa' } · POST /api/admin/bang-tin/chan { u, chan }
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const { kiemChu } = require('./bang-tin-loc');

const NGAY_MS = 864e5;
const MAX_CHU = 200;
const MAX_ANH_BYTES = 400 * 1024;
const GIU_ANH_NGAY = 30;
const TIN_NGAY = 5;
const XEM_TOI_DA = 300;
// nhac gan vao tin: chi cac ban nhac may tu choi (public/js/nhac-nen.js, Web Audio) — khong co file nhac / bai hat ban quyen
const NHAC = { vui: 'Vui tươi', em: 'Nhẹ nhàng', gap: 'Sôi động', tet: '新年好 · Chúc mừng năm mới', sao: '小星星 · Ngôi sao nhỏ' };
const LY_DO = {
  tuc: 'Lời lẽ không hay', lien: 'Xin liên lạc / kết bạn riêng', trieu: 'Trêu chọc, nói xấu bạn', anh: 'Ảnh không phù hợp', khac: 'Lý do khác',
};
const ID_RE = /^[a-f0-9]{16}$/;
const UID_RE = /^[A-Za-z0-9_-]{6,40}$/;
const SLUG_RE = /^[a-z0-9-]{2,60}$/;
const TRO_RE = /^[a-z0-9_-]{2,24}$/;
const LA_NGAY = /^\d{4}-\d{2}-\d{2}$/;
const ngayCong = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * NGAY_MS).toISOString().slice(0, 10);

function loaiAnh(buf) {
  if (!buf || buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}
// Ten tro choi: doc 1 lan tu public/js/tro-nha*.js (TroNha.dangKy({ key, ten }))
const TEN_TRO = (() => {
  const m = {};
  try {
    const dir = path.join(__dirname, 'public', 'js');
    fs.readdirSync(dir).filter((f) => /^tro-nha.*\.js$/.test(f)).forEach((f) => {
      const s = fs.readFileSync(path.join(dir, f), 'utf8');
      const bien = /\bKEY\s*=\s*'([a-z0-9_-]+)'/.exec(s);
      s.split(/dangKy\(\{/).slice(1).forEach((p) => {
        p = p.slice(0, 900);
        const k = /\bkey:\s*(?:'([a-z0-9_-]+)'|KEY\b)/.exec(p), t = /\bten:\s*'([^']{1,60})'/.exec(p);
        const key = k && (k[1] || (bien && bien[1]));
        if (key && t && !m[key]) m[key] = t[1];
      });
    });
  } catch (e) { /* bo qua */ }
  return m;
})();
const tenTro = (k) => TEN_TRO[k] || 'Sân chơi chữ Hán';
const HD_IC = { chuoi: '🔥', bai: '📘', sao3: '⭐', hang: '🏆', thi: '🏅' };

module.exports = function (app, o, c) {
  // c: { nap, S, lanLuot, ghiTre, lopCua, veTin, thayDuoc, MUC, linkBai, dongYBangVang, docBang, capCuaDe }
  const DIR_ANH = path.join(o.DATA_DIR, 'bang_tin_anh');
  const fileAnh = (id) => path.join(DIR_ANH, id);
  const VID = require('./bang-tin-video')(app, o, c, { xemDuoc: (t, u) => xemDuoc(t, u), biChan: (u) => biChan(u) });
  // tin co video: tra ve id video con giu (qua 3 ngay thi het) cho may hoc sinh
  const vidCua = (x) => { const v = x && x.vid && VID.conVid(x.vid); return v ? { vid: x.vid, giay: v.giay } : x && x.vid ? { vidHet: true } : {}; };

  /* ---------------- luu tru anh ---------------- */
  async function initTable() {
    await VID.initTable();
    if (!o.USE_DB) return;
    await o.db().query(
      'CREATE TABLE IF NOT EXISTS bang_tin_anh (id VARCHAR(16) NOT NULL PRIMARY KEY, user_id VARCHAR(36) NOT NULL, post_id VARCHAR(16) NULL, ' +
      'mime VARCHAR(20) NOT NULL, size INT NOT NULL, created_ms BIGINT NOT NULL, data LONGBLOB NOT NULL, INDEX idx_tao (created_ms))'
    );
  }
  // thong tin anh (khong co byte) trong bo nho: S.anh[id] = { u, p, mime, at }
  async function napAnh(S) {
    await VID.napVid(S);
    if (!o.USE_DB) { S.anh = S.anh || {}; return; }
    S.anh = {};
    const [r] = await o.db().query('SELECT id, user_id, post_id, mime, created_ms FROM bang_tin_anh');
    r.forEach((x) => { S.anh[x.id] = { u: x.user_id, p: x.post_id || '', mime: x.mime, at: Number(x.created_ms) }; });
  }
  async function themAnh(uid, mime, buf) {
    const S = c.S();
    let id;
    do { id = crypto.randomBytes(8).toString('hex'); } while (S.anh[id]);
    const at = Date.now();
    if (o.USE_DB) {
      await o.db().query('INSERT INTO bang_tin_anh (id, user_id, post_id, mime, size, created_ms, data) VALUES (?,?,?,?,?,?,?)', [id, uid, null, mime, buf.length, at, buf]);
    } else {
      fs.mkdirSync(DIR_ANH, { recursive: true });
      fs.writeFileSync(fileAnh(id), buf);
    }
    S.anh[id] = { u: uid, p: '', mime, at };
    if (!o.USE_DB) c.ghiTre([], []);
    return id;
  }
  async function ganAnh(id, postId) {
    const S = c.S();
    if (!S.anh[id]) return;
    S.anh[id].p = postId;
    if (o.USE_DB) await o.db().query('UPDATE bang_tin_anh SET post_id = ? WHERE id = ?', [postId, id]);
    else c.ghiTre([], []);
  }
  async function docAnh(id) {
    if (o.USE_DB) {
      const [r] = await o.db().query('SELECT data FROM bang_tin_anh WHERE id = ?', [id]);
      return r.length ? r[0].data : null;
    }
    try { return fs.readFileSync(fileAnh(id)); } catch (e) { return null; }
  }
  async function xoaAnh(id) {
    const S = c.S();
    if (!id || !S.anh[id]) return;
    delete S.anh[id];
    if (o.USE_DB) await o.db().query('DELETE FROM bang_tin_anh WHERE id = ?', [id]);
    else { try { fs.unlinkSync(fileAnh(id)); } catch (e) { /* bo qua */ } c.ghiTre([], []); }
  }
  // Don anh: qua 30 ngay, hoac tai len ma khong dang (qua 1 ngay). Toi da 1 lan / gio.
  let donLuc = 0;
  function donAnh() {
    VID.donVid();
    if (Date.now() - donLuc < 3600e3) return;
    donLuc = Date.now();
    const S = c.S(), now = Date.now();
    Object.keys(S.anh || {}).forEach((id) => {
      const a = S.anh[id];
      if (a.at < now - GIU_ANH_NGAY * NGAY_MS || (!a.p && a.at < now - NGAY_MS)) xoaAnh(id).catch((e) => console.error('Bang tin: xoa anh loi —', e.message));
    });
  }

  /* ---------------- chan dang ---------------- */
  const dsChan = () => { const S = c.S(); return (S.moc._chan = S.moc._chan || {}); };
  const biChan = (uid) => !!dsChan()[uid];

  /* ---------------- the dinh kem (chi lay tu may chu) ---------------- */
  const slugCua = (url) => (/^\/lessons\/([a-z0-9-]+)\.html$/.exec(url) || [])[1] || '';
  const urlCua = (slug) => '/lessons/' + slug + '.html';
  function theBai(url) {
    const b = c.MUC[url];
    if (!b) return null;
    return { k: 'bai:' + slugCua(url), loai: 'bai', ic: '📘', tieu: b.cap + ' · Bài ' + b.so, phu: [b.zh, b.ten].filter(Boolean).join(' — '), link: c.linkBai(url) };
  }
  // chuoi hien tai (giong chuoiMoc cua bang-tin.js: ngay dung the giu / sua chuoi khong lam gay)
  function chuoiNay(days, cau) {
    const hoc = new Set((days || []).filter((d) => typeof d === 'string' && LA_NGAY.test(d)));
    const giu = new Set([].concat((cau && cau.dung) || [], (cau && cau.sua) || []).filter((d) => LA_NGAY.test(String(d))));
    let d = o.vnDayKey(), n = 0;
    if (!hoc.has(d)) d = ngayCong(d, -1); // hom nay chua hoc: chuoi den hom qua van con
    for (let i = 0; i < 800; i++, d = ngayCong(d, -1)) {
      if (hoc.has(d)) n++;
      else if (!giu.has(d)) break;
    }
    return n;
  }
  // bai thi thu (doc ca bang toi da 5000 dong) — nho 10 phut, chi giu bai dat
  let thiNho = { t: 0, ds: [] };
  async function thiCuaEm(uid) {
    if (Date.now() - thiNho.t > 10 * 60 * 1000 && o.loadExamAttempts) {
      thiNho.t = Date.now();
      try {
        thiNho.ds = (await o.loadExamAttempts()).filter((a) => { const def = a && o.loadExamDef && o.loadExamDef(a.examId); return def && Number(a.score) >= def.passScore; })
          .map((a) => ({ userId: a.userId, examId: a.examId, score: a.score, maxScore: a.maxScore, submittedMs: a.submittedMs }));
      } catch (e) { thiNho.ds = []; }
    }
    return thiNho.ds.filter((a) => a.userId === uid);
  }
  async function duLieuEm(user) {
    const uid = user.id;
    const [sc, done, mc, cau, thi, on] = await Promise.all([
      o.loadScoreOf(uid).catch(() => null),
      o.loadPartDone ? o.loadPartDone([uid]).catch(() => ({})) : {},
      c.docBang('man-choi.json', 'man_choi', '', uid),
      o.chuoiGiu && o.chuoiGiu.cua ? o.chuoiGiu.cua(uid).catch(() => null) : null,
      thiCuaEm(uid),
      o.baiOnCua ? o.baiOnCua(user).catch(() => null) : null,
    ]);
    return { sc, done: (done && done[uid]) || {}, mc, cau, thi, on };
  }
  // tat ca the em co the dinh kem: { bai: [...], kq: [...] }
  function cacThe(d) {
    const bai = [], kq = [], co = {};
    const themBai = (url) => { if (co[url] || bai.length >= 12) return; const t = theBai(url); if (t) { co[url] = 1; bai.push(t); } };
    ((d.on && d.on.urls) || []).forEach(themBai);
    Object.keys((d.sc && d.sc.lessonScores) || {}).reverse().forEach(themBai);
    Object.keys(d.done || {}).forEach(themBai);
    const n = chuoiNay(d.sc && d.sc.studyDays, d.cau);
    if (n >= 1) kq.push({ k: 'chuoi', loai: 'chuoi', ic: '🔥', tieu: 'Chuỗi ' + n + ' ngày học liên tiếp', phu: n >= 7 ? 'Học đều mỗi ngày — 坚持！' : 'Đang giữ lửa mỗi ngày', link: '' });
    Object.keys(d.done || {}).map((url) => ({ url, f: d.done[url] && d.done[url].final }))
      .filter((x) => x.f && x.f.total > 0 && x.f.correct / x.f.total >= 0.7 && c.MUC[x.url])
      .sort((a, b) => (Number(b.f.lastMs) || 0) - (Number(a.f.lastMs) || 0)).slice(0, 5)
      .forEach((x) => { kq.push(theQua(x.url, x.f)); });
    const man = (d.mc && d.mc.man) || {}, kl = (d.mc && d.mc.kl) || {};
    Object.keys(man).map((tro) => ({ tro, ba: Object.keys(man[tro] || {}).filter((k) => Array.isArray(man[tro][k]) && Number(man[tro][k][0]) >= 3).length }))
      .filter((x) => x.ba > 0 && TRO_RE.test(x.tro)).sort((a, b) => b.ba - a.ba).slice(0, 5)
      .forEach((x) => { kq.push(theTro(x.tro, d)); });
    const thi = {};
    (d.thi || []).forEach((a) => {
      const def = o.loadExamDef && o.loadExamDef(a.examId);
      if (!def || !(Number(a.score) >= def.passScore) || !c.capCuaDe(String(a.examId))) return;
      if (!thi[a.examId] || Number(a.score) > Number(thi[a.examId].score)) thi[a.examId] = a;
    });
    Object.values(thi).sort((a, b) => b.submittedMs - a.submittedMs).slice(0, 3).forEach((a) => {
      kq.push({ k: 'thi:' + a.examId, loai: 'thi', ic: '🏅', tieu: 'Đạt đề thi thử ' + c.capCuaDe(String(a.examId)), phu: a.score + '/' + (a.maxScore || '') + ' điểm', link: '' });
    });
    return { bai, kq };
  }
  function theQua(url, f) {
    const b = c.MUC[url];
    if (!b || !f || !(f.total > 0) || f.correct / f.total < 0.7) return null;
    return { k: 'qua:' + slugCua(url), loai: 'qua', ic: '🎓', tieu: 'Qua bài kiểm tra ' + b.cap + ' · Bài ' + b.so, phu: 'Đúng ' + f.correct + '/' + f.total + ' câu' + (b.zh ? ' · ' + b.zh : ''), link: c.linkBai(url) };
  }
  function theTro(tro, d) {
    const man = ((d.mc && d.mc.man) || {})[tro] || {}, kl = Number(((d.mc && d.mc.kl) || {})[tro]) || 0;
    const ba = Object.keys(man).filter((k) => Array.isArray(man[k]) && Number(man[k][0]) >= 3).length;
    if (!ba && !kl) return null;
    return { k: 'tro:' + tro, loai: 'tro', ic: '🎮', tieu: tenTro(tro), phu: [ba ? ba + ' màn ⭐⭐⭐' : '', kl ? 'kỷ lục ' + kl.toLocaleString('vi-VN') + ' điểm' : ''].filter(Boolean).join(' · '), link: '/game?tro=' + tro };
  }
  // 1 ref -> the (kiem tren du lieu that cua em); null neu khong hop le
  function theTheoRef(ref, d) {
    ref = String(ref || '');
    if (!ref) return null;
    const ds = cacThe(d);
    const co = ds.bai.concat(ds.kq).find((t) => t && t.k === ref);
    if (co) return co;
    let m = /^bai:([a-z0-9-]{2,60})$/.exec(ref);
    if (m && SLUG_RE.test(m[1])) { // bai em da mo / da lam (lessonScores, part_done) du khong nam trong 12 bai dau
      const url = urlCua(m[1]);
      if (((d.sc && d.sc.lessonScores) || {})[url] || d.done[url]) return theBai(url);
    }
    m = /^qua:([a-z0-9-]{2,60})$/.exec(ref);
    if (m) { const url = urlCua(m[1]); return theQua(url, d.done[url] && d.done[url].final); }
    m = /^tro:([a-z0-9_-]{2,24})$/.exec(ref);
    if (m) return theTro(m[1], d);
    return null;
  }

  /* ---------------- quyen xem 1 tin hoc sinh ---------------- */
  async function boiCanhEm(uid) {
    const st = await o.loadClassState();
    return { st, lop: c.lopCua(st, uid) };
  }
  const xemDuoc = (t, uid) => t && t.l === 'hs' && !!uid && (t.u === uid || (!t.an && t.gv !== 'an'));

  /* ---------------- API hoc sinh ---------------- */
  const R = '/api/bang-tin';
  app.get(R + '/the', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id;
    const d = await duLieuEm(req.user);
    const ds = cacThe(d);
    const chon = req.query.chia ? theTheoRef(String(req.query.chia).slice(0, 90), d) : null;
    const moc = c.S().moc[uid] || {};
    const hn = o.vnDayKey();
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ bai: ds.bai, kq: ds.kq.filter(Boolean), chon, chan: biChan(uid), nhac: NHAC, conLai: Math.max(0, TIN_NGAY - (moc.dn && moc.dn.d === hn ? moc.dn.n : 0)), toiDa: MAX_CHU, lyDo: LY_DO });
  }));

  // Hang 'Tin 24 gio' tren trang chu: tin hoc sinh 24 gio qua ma em xem duoc (cung lop truoc), va tin cua chinh em
  app.get(R + '/tin-ban', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id;
    const tu = Date.now() - NGAY_MS;
    try { await c.kiemEm(uid, false); } catch (e) { /* bo qua: hoat dong cua em se len o lan sau */ }
    const { lop } = await boiCanhEm(uid);
    const dy = lop ? new Set() : await c.dongYBangVang();
    const tat = Object.values(c.S().tin).filter((t) => t.at >= tu);
    const ds = tat.filter((t) => t.l === 'hs' && xemDuoc(t, uid));
    // hoat dong hoc cua cac ban (tin tu dong cua bang-tin.js) — de hang Tin 24 gio luon thay cac ban khac
    const hd = tat.filter((t) => HD_IC[t.l] && t.u && t.u !== uid && c.thayDuoc(t, lop, dy, uid));
    res.setHeader('Cache-Control', 'private, no-store');
    if (!ds.length && !hd.length) return res.json({ em: [], ban: [], nhac: NHAC });
    const ten = await o.loadUserNames();
    const cung = (u) => !!(lop && lop.ban.has(u));
    const ra = (t) => {
      const x = t.x || {}, la = t.u === uid;
      return {
        id: t.id, la, at: t.at, cungLop: cung(t.u), ai: crypto.createHash('sha1').update('ai|' + t.u).digest('hex').slice(0, 10),
        ten: la ? 'Em' : cung(t.u) ? c.tenGoi(lop.tenRo[t.u] || ten[t.u]) : o.tenCongKhai ? o.tenCongKhai(ten[t.u] || 'Bạn học', false) : c.tenGoi(ten[t.u]),
        chu: x.chu || '', the: x.the || null, anh: x.anh || '', nhac: NHAC[x.nhac] ? x.nhac : '',
        ...vidCua(x),
        soXem: la ? Object.keys(t.v || {}).length : undefined, choDuyet: la ? !!(t.an || t.gv === 'an') : undefined,
      };
    };
    const em = ds.filter((t) => t.u === uid).sort((a, b) => a.at - b.at).slice(-5).map(ra);
    const raHd = (t) => {
      const v = c.veTin(t, uid, lop, ten, true);
      return { id: t.id, tu: 1, ic: HD_IC[t.l], at: t.at, cungLop: cung(t.u), ai: crypto.createHash('sha1').update('ai|' + t.u).digest('hex').slice(0, 10), ten: v.ten, tieu: v.tieu, phu: v.phu, link: v.link };
    };
    const ban = ds.filter((t) => t.u !== uid).sort((a, b) => (cung(b.u) - cung(a.u)) || (b.at - a.at)).slice(0, 15).map(ra)
      .concat(hd.sort((a, b) => (cung(b.u) - cung(a.u)) || (b.at - a.at)).slice(0, 30).map(raHd));
    res.json({ em, ban, nhac: NHAC });
  }));

  const docRaw = express.raw({ type: () => true, limit: MAX_ANH_BYTES });
  function nhanAnh(req, res, next) {
    docRaw(req, res, (err) => {
      if (err) {
        const to = err.type === 'entity.too.large';
        return res.status(to ? 413 : 400).json({ error: to ? 'Ảnh lớn quá (tối đa 400 KB). Em chọn ảnh khác nhé.' : 'Không đọc được ảnh, em thử lại nhé.' });
      }
      next();
    });
  }
  app.post(R + '/anh', o.requireAuth, nhanAnh, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id;
    if (biChan(uid)) return res.status(403).json({ error: 'Em tạm thời chưa đăng tin được. Có gì em hỏi cô nhé.' });
    const buf = Buffer.isBuffer(req.body) ? req.body : null;
    const mime = loaiAnh(buf);
    if (!mime) return res.status(415).json({ error: 'Chỉ nhận ảnh JPG, PNG hoặc WebP.' });
    if (o.quaNhieu && o.quaNhieu('bang-tin-anh', uid, 10, 3600e3)) return res.status(429).json({ error: 'Em gửi nhiều ảnh quá, đợi một lúc rồi thử lại nhé.' });
    const id = await themAnh(uid, mime, buf);
    donAnh();
    res.json({ id });
  }));

  app.post(R + '/dang', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id;
    const b = req.body || {};
    if (biChan(uid)) return res.status(403).json({ error: 'Em tạm thời chưa đăng tin được. Có gì em hỏi cô nhé.' });
    const chu = String(b.chu == null ? '' : b.chu).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '')
      .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    if (Array.from(chu).length > MAX_CHU) return res.status(400).json({ error: 'Tin dài quá — tối đa ' + MAX_CHU + ' chữ em nhé.' });
    const loi = kiemChu(chu);
    if (loi) return res.status(400).json({ error: loi, loc: 1 });
    let the = null, anh = '', vid = '', giay = 0;
    if (b.anh) {
      anh = String(b.anh);
      const a = ID_RE.test(anh) && c.S().anh[anh];
      if (!a || a.u !== uid || a.p) return res.status(400).json({ error: 'Không tìm thấy ảnh vừa chọn, em chọn lại nhé.' });
    } else if (b.vid) {
      vid = String(b.vid);
      const v = ID_RE.test(vid) && VID.conVid(vid);
      if (!v || v.u !== uid || v.p) return res.status(400).json({ error: 'Không tìm thấy video vừa gửi, em chọn lại nhé.' });
      giay = v.giay;
    } else if (b.the) {
      the = theTheoRef(String(b.the).slice(0, 90), await duLieuEm(req.user));
      if (!the) return res.status(400).json({ error: 'Không tìm thấy kết quả / bài học này trong tài khoản của em.' });
    }
    if (!chu && !the && !anh && !vid) return res.status(400).json({ error: 'Em viết vài chữ hoặc gắn bài học / kết quả / ảnh rồi đăng nhé.' });
    const nhac = NHAC[String(b.nhac || '')] ? String(b.nhac) : '';
    const hn = o.vnDayKey();
    const S = c.S();
    const moc = S.moc[uid] || {};
    if (moc.dn && moc.dn.d === hn && moc.dn.n >= TIN_NGAY) return res.status(429).json({ error: 'Hôm nay em đã đăng ' + TIN_NGAY + ' tin rồi — mai đăng tiếp nhé!' });
    if (o.quaNhieu && o.quaNhieu('bang-tin-dang', uid, 1, 60 * 1000)) return res.status(429).json({ error: 'Em vừa đăng xong — đợi 1 phút rồi đăng tin tiếp nhé.' });
    const tin = await c.lanLuot(async () => {
      let id;
      do { id = crypto.randomBytes(8).toString('hex'); } while (S.tin[id]);
      const t = { id, l: 'hs', u: uid, at: Date.now(), x: Object.assign({ chu, the: the || null, anh: anh || '', nhac: vid ? '' : nhac }, vid ? { vid, giay } : {}), r: {}, v: {}, bc: {}, an: 0, gv: '', gvLuc: 0 };
      S.tin[id] = t;
      const m = S.moc[uid] = S.moc[uid] || { m3: [], b: [], lan: 0 };
      m.dn = m.dn && m.dn.d === hn ? { d: hn, n: m.dn.n + 1 } : { d: hn, n: 1 };
      c.ghiTre([id], [uid]);
      return t;
    });
    if (anh) await ganAnh(anh, tin.id);
    if (vid) await VID.ganVid(vid, tin.id);
    const { lop } = await boiCanhEm(uid);
    res.json({ tin: c.veTin(tin, uid, lop, await o.loadUserNames(), true) });
  }));

  app.post(R + '/xoa', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id, id = String((req.body && req.body.id) || '');
    const t = ID_RE.test(id) && c.S().tin[id];
    if (!t || t.l !== 'hs' || t.u !== uid) return res.status(404).json({ error: 'Không tìm thấy tin của em.' });
    await xoaTin(id);
    res.json({ ok: true });
  }));
  async function xoaTin(id) {
    const S = c.S(), t = S.tin[id];
    if (!t) return;
    await c.lanLuot(async () => { delete S.tin[id]; c.ghiTre([id], []); });
    if (t.x && t.x.anh) await xoaAnh(t.x.anh);
    if (t.x && t.x.vid) await VID.xoaVid(t.x.vid);
  }

  app.post(R + '/bao', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id, id = String((req.body && req.body.id) || ''), ly = String((req.body && req.body.ly) || '');
    if (!ID_RE.test(id) || !LY_DO[ly]) return res.status(400).json({ error: 'Em chọn một lý do nhé.' });
    if (o.quaNhieu && o.quaNhieu('bang-tin-bao', uid, 10, 3600e3)) return res.status(429).json({ error: 'Em báo nhiều tin quá, đợi một lúc nhé.' });
    const st = await o.loadClassState();
    const out = await c.lanLuot(async () => {
      const t = c.S().tin[id];
      if (!xemDuoc(t, uid)) return { loi: 404, error: 'Tin này không còn nữa.' };
      if (t.u === uid) return { loi: 400, error: 'Đây là tin của em — em có thể xoá tin.' };
      t.bc = t.bc || {};
      if (!t.bc[uid]) t.bc[uid] = { ly, at: Date.now() };
      // dem bao cao sau lan co xem gan nhat
      const sau = Object.keys(t.bc).filter((u) => t.bc[u].at > (t.gvLuc || 0));
      const lopChu = c.lopCua(st, t.u);
      const cungLop = lopChu && sau.some((u) => lopChu.ban.has(u));
      if (t.gv !== 'an' && (sau.length >= 2 || cungLop)) t.an = 1;
      c.ghiTre([id], []);
      return { an: !!t.an };
    });
    if (out.loi) return res.status(out.loi).json({ error: out.error });
    res.json({ ok: true, an: out.an });
  }));

  // Ghi luot xem: { ids: [...] } (toi da 30 / lan)
  app.post(R + '/xem', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id;
    const ids = Array.isArray(req.body && req.body.ids) ? req.body.ids.slice(0, 30).map(String).filter((x) => ID_RE.test(x)) : [];
    if (!ids.length) return res.json({ ok: true });
    if (o.quaNhieu && o.quaNhieu('bang-tin-xem', uid, 40, 60 * 1000)) return res.json({ ok: true });
    await c.lanLuot(async () => {
      const S = c.S(), doi = [];
      ids.forEach((id) => {
        const t = S.tin[id];
        if (!xemDuoc(t, uid) || t.u === uid) return;
        t.v = t.v || {};
        if (t.v[uid]) return;
        t.v[uid] = Date.now();
        const ks = Object.keys(t.v);
        if (ks.length > XEM_TOI_DA) ks.sort((a, b) => t.v[a] - t.v[b]).slice(0, ks.length - XEM_TOI_DA).forEach((k) => { delete t.v[k]; });
        doi.push(id);
      });
      if (doi.length) c.ghiTre(doi, []);
    });
    res.json({ ok: true });
  }));
  app.get(R + '/xem/:id', o.requireAuth, o.asyncRoute(async (req, res) => {
    await c.nap();
    const uid = req.user.id, id = String(req.params.id || '');
    const t = ID_RE.test(id) && c.S().tin[id];
    if (!t || t.l !== 'hs' || t.u !== uid) return res.status(404).json({ error: 'Chỉ chủ tin mới xem được ai đã xem.' });
    const { lop } = await boiCanhEm(uid);
    const ten = await o.loadUserNames();
    const v = t.v || {};
    const ds = Object.keys(v).sort((a, b) => v[b] - v[a]).slice(0, 200).map((u) => ({
      ten: lop && lop.ban.has(u) ? c.tenGoi(lop.tenRo[u] || ten[u]) : o.tenCongKhai ? o.tenCongKhai(ten[u] || 'Bạn học', false) : c.tenGoi(ten[u]),
      cungLop: !!(lop && lop.ban.has(u)), at: v[u],
    }));
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ ds, tong: Object.keys(v).length });
  }));

  // Xem anh: hoc sinh da dang nhap thay duoc tin do, hoac co giao (X-Admin-Password)
  app.get(R + '/anh/:id', (req, res, next) => {
    if (req.headers['x-admin-password']) return o.requireAdmin(req, res, () => { req.laGv = true; next(); });
    return o.requireAuth(req, res, next);
  }, o.asyncRoute(async (req, res) => {
    await c.nap();
    const id = String(req.params.id || '');
    const a = ID_RE.test(id) && c.S().anh[id];
    const khong = () => res.status(404).json({ error: 'Không tìm thấy ảnh.' });
    if (!a) return khong();
    if (!req.laGv && a.u !== req.user.id && !xemDuoc(c.S().tin[a.p], req.user.id)) return khong();
    const buf = await docAnh(id);
    if (!buf) return khong();
    res.setHeader('Content-Type', a.mime);
    res.setHeader('Cache-Control', 'private, max-age=604800, immutable');
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(buf);
  }));

  /* ---------------- API co giao ---------------- */
  async function choCo() {
    const S = c.S();
    const [ten, st] = await Promise.all([o.loadUserNames(), o.loadClassState()]);
    const chan = dsChan();
    const tenLop = (u) => { const l = c.lopCua(st, u); return l ? l.ten : ''; };
    const ds = Object.values(S.tin).filter((t) => t.l === 'hs').map((t) => {
      const bc = t.bc || {};
      return {
        id: t.id, u: t.u, ten: ten[t.u] || 'Học sinh', lop: tenLop(t.u), at: t.at, chu: t.x.chu || '', the: t.x.the || null, anh: t.x.anh || '', ...vidCua(t.x),
        an: !!t.an, gv: t.gv || '', xem: Object.keys(t.v || {}).length, cv: Object.keys(t.r || {}).length, chan: !!chan[t.u],
        bao: Object.keys(bc).map((u) => ({ ten: ten[u] || 'Học sinh', ly: LY_DO[bc[u].ly] || bc[u].ly, at: bc[u].at, moi: bc[u].at > (t.gvLuc || 0) })).sort((a, b) => b.at - a.at),
      };
    }).sort((a, b) => ((b.an ? 2 : 0) + (b.bao.some((x) => x.moi) ? 1 : 0)) - ((a.an ? 2 : 0) + (a.bao.some((x) => x.moi) ? 1 : 0)) || b.at - a.at).slice(0, 300);
    return { ds, chan: Object.keys(chan).map((u) => ({ u, ten: ten[u] || 'Học sinh', lop: tenLop(u), at: chan[u] })) };
  }
  app.get('/api/admin/bang-tin', o.requireAdmin, o.asyncRoute(async (req, res) => {
    await c.nap();
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(await choCo());
  }));
  app.post('/api/admin/bang-tin', o.requireAdmin, o.asyncRoute(async (req, res) => {
    await c.nap();
    const id = String((req.body && req.body.id) || ''), viec = String((req.body && req.body.viec) || '');
    const t = ID_RE.test(id) && c.S().tin[id];
    if (!t || t.l !== 'hs') return res.status(404).json({ error: 'Không tìm thấy tin.' });
    if (viec === 'xoa') await xoaTin(id);
    else if (viec === 'an' || viec === 'hien') {
      await c.lanLuot(async () => { t.gv = viec; t.an = 0; t.gvLuc = Date.now(); c.ghiTre([id], []); });
    } else return res.status(400).json({ error: 'Việc không hợp lệ.' });
    res.json(await choCo());
  }));
  app.post('/api/admin/bang-tin/chan', o.requireAdmin, o.asyncRoute(async (req, res) => {
    await c.nap();
    const u = String((req.body && req.body.u) || '');
    if (!UID_RE.test(u)) return res.status(400).json({ error: 'Thiếu học sinh.' });
    await c.lanLuot(async () => {
      const ds = dsChan();
      if (req.body.chan) ds[u] = Date.now(); else delete ds[u];
      c.ghiTre([], ['_chan']);
    });
    res.json(await choCo());
  }));

  return { initTable, napAnh, donAnh, xemDuoc, LY_DO, NHAC, vidCua };
};
