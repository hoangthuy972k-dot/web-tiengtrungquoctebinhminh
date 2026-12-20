'use strict';
// Tab "📝 Thi thử" o /admin (2026-12-20): co giao xem bai thi thu hoc sinh tu lam o nha.
//  - Theo hoc sinh: em nao thi de nao, may lan, diem cao nhat / gan nhat; mo tung bai xem cau sai em chon gi.
//  - Theo de: cau nao nhieu em sai nhat (lay BAI GAN NHAT cua moi em, de lam lai khong bi dem 2 lan).
// Nguon: bai_thi_luu (co bai lam, tu 2026-12-20) + exam_attempts (chi co diem, tu truoc). Bai thi tren lop xem o /thi-lop.
// Chi giao vien (requireAdmin). Tra chu tron, trang tu thoat ky tu.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PHAN_TEN = { listen: 'Nghe', read: 'Đọc', write: 'Viết', nghe: 'Nghe', doc: 'Đọc', viet: 'Viết' };
const CHU = 'ABCDEFGH';
const gon = (s, n) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return n && s.length > n ? s.slice(0, n) + '…' : s; };
const chuan = (s) => String(s == null ? '' : s).replace(/[\s，。！？、,.!?；;：:“”"'‘’（）()]/g, '');
const soHan = (s) => (String(s).match(/[\u3400-\u9fff]/g) || []).length;

module.exports = function (app, d) {
  const R = '/api/admin/bai-thi';
  const FILE = path.join(d.DATA_DIR, 'bai-thi.json');
  const nhoDe = new Map(); // ma de -> { ten, cau: [{ n, phan, hoi, doan, nghia, chon, dap, kieu, q }] }

  function tenDe(de) {
    let m = /^hsk30-(\d)-(\d+)$/.exec(de);
    if (m) return 'HSK 3.0 · Cấp ' + m[1] + ' · Đề ' + m[2];
    m = /^hsk(\d)-test-(\d+)$/.exec(de);
    return m ? 'HSK ' + m[1] + ' · Đề ' + m[2] : de;
  }
  // ---------- doc de -> danh sach cau de hien cho co ----------
  function deExam(de) {
    if (!d.loadExamDef(de)) return null;
    const box = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(d.examTestsDir(), de + '.js'), 'utf8'), box, { timeout: 1000 });
    const ra = [];
    box.window.EXAM_DATA.sections.forEach((s) => (s.parts || []).forEach((p) => (p.groups || [p]).forEach((g) => (g.questions || []).forEach((q) => {
      const x = { n: String(q.n), phan: PHAN_TEN[s.id] || s.name || '', kieu: p.type, doan: gon(g.zh || '', 160), nghia: gon(q.vn || q.scriptVn || '', 220), chon: {} };
      (Array.isArray(q.options) ? q.options : []).forEach((o, i) => { x.chon[CHU[i]] = gon(o && o.zh != null ? o.zh : o, 80); });
      const ngoai = g.options || p.options || g.words || p.words; // ghep cau / dien tu: danh sach A–F dung chung
      if (Array.isArray(ngoai) && typeof q.answer === 'string') ngoai.forEach((o) => { if (o && o.k && o.zh) x.chon[o.k] = gon(o.zh, 80); });
      if (p.type === 'arrange') x.hoi = (q.words || []).join(' / ');
      else if (p.type === 'write') x.hoi = gon((q.pre || '') + '（ ' + (q.py || '') + ' ）' + (q.post || ''), 160);
      else if (p.type === 'order') x.hoi = (q.items || []).map((o) => o.k + '. ' + o.zh).join('  ');
      else if (p.type === 'pic-write') x.hoi = 'Nhìn tranh viết câu với từ ' + (q.word || '');
      else if (p.type === 'essay') x.hoi = 'Viết đoạn văn' + (q.words ? ' với: ' + q.words.join('、') : ' theo tranh');
      else if (p.type === 'summary') x.hoi = 'Đọc rồi viết tóm tắt';
      else x.hoi = gon([q.script || q.zh, q.star ? '★ ' + q.star : ''].filter(Boolean).join('  '), 260);
      x.viet = /^(arrange|write|pic-write|essay|summary)$/.test(p.type);
      x.dap = typeof q.answer === 'boolean' ? (q.answer ? 'Đúng' : 'Sai') : gon(q.answer, x.viet ? 120 : 20);
      x.mau = /^(pic-write|essay|summary)$/.test(p.type);
      ra.push(x);
    }))));
    return ra;
  }
  function deHsk30(de) {
    let o;
    try { o = JSON.parse(fs.readFileSync(path.join(__dirname, 'protected', 'hsk30', de, 'de.json'), 'utf8')); } catch (e) { return null; }
    const ra = [];
    o.sections.forEach((s) => s.parts.forEach((p) => p.cau.forEach((q) => {
      const chon = {};
      const ds = q.chon || p.chung || {};
      if (!Array.isArray(ds)) Object.keys(ds).forEach((k) => { if (ds[k] && ds[k].zh) chon[k] = gon(ds[k].zh, 80); });
      ra.push({ n: String(q.n), phan: PHAN_TEN[s.id] || s.ten || '', kieu: p.kieu, doan: gon(q.doanId && p.doan && p.doan[q.doanId] ? p.doan[q.doanId].zh : '', 160), nghia: gon(q.giai || '', 320), chon,
        hoi: gon([q.loiThoai, q.de && q.de.zh, q.de && Array.isArray(q.de.dong) ? q.de.dong.map((v) => (v.ai ? v.ai + '：' : '') + v.zh).join(' ') : '', q.hoi && q.hoi.zh, q.tu ? 'Đặt câu với: ' + q.tu : ''].filter(Boolean).join('  '), 260),
        viet: /^(vietchu|datcau|vanngan)$/.test(p.kieu), dap: gon(q.dap || q.mau || '', 120), mau: /^(datcau|vanngan)$/.test(p.kieu), q });
    })));
    return ra;
  }
  function cauCua(de) {
    if (!nhoDe.has(de)) {
      let cau = null;
      try { cau = /^hsk30-[1-9]-\d{1,2}$/.test(de) ? deHsk30(de) : /^hsk\d-test-\d+$/.test(de) ? deExam(de) : null; } catch (e) { console.error('Thi thu: khong doc duoc de ' + de + ' —', e.message); }
      nhoDe.set(de, cau);
    }
    return nhoDe.get(de);
  }
  // HSK 3.0 cham o may hoc sinh: cham lai cung cach voi diemCau() trong public/js/hsk30.js
  function dung30(x, a, ai) {
    if (a == null || String(a).trim() === '') return false;
    const q = x.q;
    if (x.kieu === 'vietchu') return String(q.dap).split('/').some((v) => chuan(v) === chuan(a));
    if (x.mau && ai && ai.a === a) return ai.d >= 0.7;
    if (x.kieu === 'datcau') {
      const tu = String(q.tu || '').split('/').filter(Boolean);
      return (!tu.length || tu.some((t) => String(a).indexOf(t) >= 0)) && soHan(a) >= Math.max(5, (tu[0] || '').length + 3);
    }
    if (x.kieu === 'vanngan') return soHan(a) >= (q.soChu || 80) && (String(a).match(/[。！？!?]/g) || []).length >= 2;
    return a === q.dap;
  }
  // -> { n: true/false } cho 1 bai lam
  function cham(de, bai) {
    const cau = cauCua(de), tl = bai.data.tl || {}, ai = bai.data.ai || {};
    if (!cau) return null;
    if (bai.tom.loai === 'exam') { const def = d.loadExamDef(de); return def ? d.gradeExam(def, tl).dung : null; }
    const ra = {};
    cau.forEach((x) => { ra[x.n] = dung30(x, tl[x.n], ai[x.n]); });
    return ra;
  }
  const chuTl = (x, a) => (a == null || a === '' ? '' : a === true ? 'Đúng' : a === false ? 'Sai' : gon(a, x.viet ? 400 : 40));
  const raCau = (x) => ({ n: x.n, phan: x.phan, hoi: x.hoi, doan: x.doan, nghia: x.nghia, chon: x.chon, dap: x.dap, viet: x.viet, mau: x.mau });

  // ---------- doc bai cua hoc sinh ----------
  async function tomTat() { // [{ uid, tom }]
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      return [].concat(...Object.keys(all).map((uid) => all[uid].map((x) => ({ uid, tom: x.tom }))));
    }
    const [rows] = await d.db().query('SELECT user_id, tom_tat FROM bai_thi_luu ORDER BY at_ms DESC LIMIT 8000');
    return rows.map((r) => { try { return { uid: r.user_id, tom: JSON.parse(r.tom_tat) }; } catch (e) { return null; } }).filter(Boolean);
  }
  async function baiCuaDe(de) { // moi nhat truoc
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      return [].concat(...Object.keys(all).map((uid) => all[uid].filter((x) => x.tom.de === de).map((x) => ({ uid, tom: x.tom, data: x.data })))).sort((a, b) => b.tom.at - a.tom.at);
    }
    // Chi lay bai lam cua lan gan nhat moi em (bai viet HSK 6 dai, khong keo het ve)
    const [rows] = await d.db().query(
      'SELECT b.user_id, b.tom_tat, b.data FROM bai_thi_luu b JOIN (SELECT user_id, MAX(at_ms) AS m FROM bai_thi_luu WHERE de = ? GROUP BY user_id) c ' +
        'ON c.user_id = b.user_id AND c.m = b.at_ms WHERE b.de = ? ORDER BY b.at_ms DESC LIMIT 1000', [de, de]);
    return rows.map((r) => { try { return { uid: r.user_id, tom: JSON.parse(r.tom_tat), data: JSON.parse(r.data) }; } catch (e) { return null; } }).filter(Boolean);
  }
  async function motBai(uid, id) {
    if (!d.USE_DB) return ((d.readJsonFile(FILE) || {})[uid] || []).find((x) => x.tom.id === id) || null;
    const [rows] = await d.db().query('SELECT tom_tat, data FROM bai_thi_luu WHERE user_id = ? AND id = ?', [uid, id]);
    if (!rows.length) return null;
    try { return { tom: JSON.parse(rows[0].tom_tat), data: JSON.parse(rows[0].data) }; } catch (e) { return null; }
  }

  // Lop: danh sach lop (roster, ten co dat) + thanh vien vao bang ma lop — giong cau-lop-sai.js
  async function nguoi() {
    const [st, ten] = await Promise.all([d.loadClassState(), d.loadUserNames()]);
    const lopCua = {}, tenCua = Object.assign({}, ten);
    Object.keys(st.members || {}).forEach((u) => { if (st.members[u]) lopCua[u] = st.members[u].classId; });
    (st.roster || []).forEach((r) => { if (r.userId) { if (!lopCua[r.userId]) lopCua[r.userId] = r.classId; if (r.name && lopCua[r.userId] === r.classId) tenCua[r.userId] = r.name; } });
    const tenLop = {};
    (st.classes || []).forEach((c) => { tenLop[c.id] = c.name; });
    return { ten, tenCua, lopCua, tenLop, lops: (st.classes || []).map((c) => ({ id: c.id, ten: c.name })) };
  }
  const locLop = (ng, lop) => (uid) => !!ng.ten[uid] && (!lop || (lop === '-' ? !ng.tenLop[ng.lopCua[uid]] : ng.lopCua[uid] === lop));

  app.get(R, d.requireAdmin, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const lop = String(req.query.lop || ''), ng = await nguoi(), duoc = locLop(ng, lop);
    const [moi, cu] = await Promise.all([tomTat(), d.loadExamAttempts()]);
    const luot = []; // { uid, de, at, score, max, dat, id? }
    const daCo = new Map(); // uid|de -> cac bai co bai lam
    moi.forEach(({ uid, tom }) => {
      if (tom.loai === 'lop' || !duoc(uid)) return;
      const x = { uid, de: tom.de, at: tom.at, score: tom.score, max: tom.max, dat: !!tom.dat, correct: tom.correct, total: tom.total, giay: tom.giay || 0, id: tom.id };
      luot.push(x);
      const k = uid + '|' + tom.de;
      if (!daCo.has(k)) daCo.set(k, []);
      daCo.get(k).push(x);
    });
    cu.forEach((a) => {
      if (!duoc(a.userId)) return;
      // cung 1 lan nop co o ca 2 noi: cung diem, lech duoi 10 phut (dong ho may em)
      const trung = (daCo.get(a.userId + '|' + a.examId) || []).find((x) => !x.gop && x.correct === a.correct && Math.abs(x.at - a.submittedMs) < 600000);
      if (trung) { trung.gop = 1; return; }
      const def = d.loadExamDef(a.examId);
      luot.push({ uid: a.userId, de: a.examId, at: a.submittedMs, score: a.score, max: a.maxScore, dat: def ? a.score >= def.passScore : false, correct: a.correct, total: a.total, giay: a.usedSec || 0 });
    });
    luot.sort((a, b) => b.at - a.at);
    const em = new Map(), de = new Map();
    luot.forEach((x) => {
      if (!em.has(x.uid)) em.set(x.uid, { uid: x.uid, ten: ng.tenCua[x.uid], lop: ng.tenLop[ng.lopCua[x.uid]] || '', luot: [] });
      const e = em.get(x.uid);
      if (e.luot.length < 40) e.luot.push({ id: x.id || '', de: x.de, ten: tenDe(x.de), at: x.at, score: x.score, max: x.max, dat: x.dat, correct: x.correct, total: x.total, giay: x.giay });
      e.so = (e.so || 0) + 1;
      if (!de.has(x.de)) de.set(x.de, { de: x.de, ten: tenDe(x.de), so: 0, em: new Map(), bai: new Set() });
      const f = de.get(x.de);
      f.so++;
      if (!f.em.has(x.uid)) f.em.set(x.uid, x); // luot da xep moi nhat truoc
      if (x.id) f.bai.add(x.uid);
    });
    res.json({
      lops: ng.lops, lop,
      em: [...em.values()],
      de: [...de.values()].map((f) => {
        const ds = [...f.em.values()];
        return { de: f.de, ten: f.ten, so: f.so, em: ds.length, coBai: f.bai.size, dat: ds.filter((x) => x.dat).length, tb: Math.round(ds.reduce((s, x) => s + (x.max ? x.score / x.max : 0), 0) / ds.length * 100) };
      }).sort((a, b) => b.em - a.em || a.de.localeCompare(b.de, 'en', { numeric: true })),
    });
  }));

  // Cau hay sai cua 1 de: bai gan nhat cua moi em
  app.get(R + '/de', d.requireAdmin, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const de = String(req.query.de || ''), ng = await nguoi(), duoc = locLop(ng, String(req.query.lop || ''));
    const cau = cauCua(de);
    if (!cau) return res.status(404).json({ error: 'Không tìm thấy đề thi.' });
    const thay = new Set();
    const bai = (await baiCuaDe(de)).filter((b) => b.tom.loai !== 'lop' && duoc(b.uid) && !thay.has(b.uid) && thay.add(b.uid)).map((b) => ({ uid: b.uid, tl: b.data.tl || {}, dung: cham(de, b) })).filter((b) => b.dung);
    const ds = cau.map((x) => {
      const sai = bai.filter((b) => !b.dung[x.n]), dem = {};
      sai.forEach((b) => { if (x.viet) return; const t = chuTl(x, b.tl[x.n]); if (t) dem[t] = (dem[t] || 0) + 1; });
      const hay = Object.keys(dem).sort((a, b) => dem[b] - dem[a])[0];
      return Object.assign(raCau(x), {
        sai: sai.length, trong: sai.filter((b) => !chuTl(x, b.tl[x.n])).length, hay: hay ? { a: hay, n: dem[hay] } : null,
        ai: sai.map((b) => ng.tenCua[b.uid]).sort((a, b) => a.localeCompare(b, 'vi')),
      });
    }).filter((x) => x.sai).sort((a, b) => b.sai - a.sai || Number(a.n) - Number(b.n));
    res.json({ de, ten: tenDe(de), soEm: bai.length, soCau: cau.length, cau: ds.slice(0, 40), conLai: Math.max(0, ds.length - 40) });
  }));

  // Cau sai trong 1 bai cua 1 em
  app.get(R + '/bai', d.requireAdmin, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const uid = String(req.query.uid || '').slice(0, 40), b = await motBai(uid, String(req.query.id || '').slice(0, 48));
    const cau = b && cauCua(b.tom.de), dung = cau && cham(b.tom.de, b);
    if (!dung) return res.status(404).json({ error: 'Không tìm thấy bài làm này.' });
    res.json({ ten: tenDe(b.tom.de), cau: cau.filter((x) => !dung[x.n]).map((x) => Object.assign(raCau(x), { em: chuTl(x, (b.data.tl || {})[x.n]) })) });
  }));

  return { _thu: { cauCua, cham } };
};
