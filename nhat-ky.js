'use strict';
// 📔 Nhật ký một câu 一句话日记 (/nhat-ky, 2027-01-02) — mỗi ngày em viết 1 câu tiếng Trung có "từ hôm nay".
//  - Từ hôm nay: lấy trong các từ em đã học (lịch ôn srs) + 3 bài đầu cấp em đang học; không đủ thì HSK 1. Đổi được 2 lần / ngày.
//  - Chủ đề gợi ý (đời thường) xoay theo ngày — chỉ để gợi ý, không bắt buộc.
//  - Máy kiểm tra (không AI): có từ hôm nay · 4–40 chữ Hán · chỉ chữ Hán / dấu câu / số · không chép nguyên câu mẫu · bộ lọc an toàn.
//  - Câu đầu tiên trong ngày: +3 ⭐ (trong trần sao trò chơi mỗi ngày). Viết lại trong ngày thì sửa câu, không thêm sao.
//  - Chỉ em và cô xem được (không hiện cho bạn cùng lớp). Cô thả nhãn khen / ghi sửa ngắn -> em nhận trong Hộp thư.
// Luu: MySQL bang nhat_ky · khong DB: DATA_DIR/nhat_ky.json { uid: [ { ngay, cau, tu, ms, nhan, sua, coMs } ] } (giu 120 cau / em).
const path = require('path');
const crypto = require('crypto');
const { kiemChu } = require('./bang-tin-loc');

const DOI_TOI_DA = 2;
const SAO = 3;
const GIU = 120;
const MIN_HAN = 4, MAX_HAN = 40;
const NHAN = {
  tot: '👍 很好！Tốt lắm',
  hay: '⭐ 太棒了！Tuyệt vời',
  sang: '💡 有意思！Câu thú vị',
  sua: '✏️ 改一改 Sửa chút nhé',
  co: '💪 加油！Cố lên',
};
// chu de goi y: cau hoi tieng Viet + cau mo dau tieng Trung bang tu HSK 1–2
const CHU_DE = [
  { vn: 'Sáng nay em ăn gì?', zh: '今天早上我吃了……' },
  { vn: 'Hôm nay thời tiết thế nào?', zh: '今天天气……' },
  { vn: 'Em đang ở đâu? Làm gì?', zh: '我现在在……' },
  { vn: 'Kể về một người bạn của em.', zh: '我的朋友……' },
  { vn: 'Cuối tuần này em muốn làm gì?', zh: '这个周末我想……' },
  { vn: 'Hôm nay em học được gì?', zh: '今天我学了……' },
  { vn: 'Nhà em có những ai?', zh: '我家有……' },
  { vn: 'Em thích ăn món gì nhất?', zh: '我最喜欢吃……' },
  { vn: 'Tối nay em sẽ làm gì?', zh: '今天晚上我要……' },
  { vn: 'Em mua gì gần đây?', zh: '我买了……' },
  { vn: 'Mấy giờ em đi ngủ?', zh: '我每天……点睡觉。' },
  { vn: 'Em đi học / đi làm bằng gì?', zh: '我坐……去……' },
  { vn: 'Hôm nay em vui hay mệt? Vì sao?', zh: '今天我很……，因为……' },
  { vn: 'Kể về con vật em thích.', zh: '我喜欢……' },
  { vn: 'Em muốn đi đâu chơi?', zh: '我想去……' },
  { vn: 'Chuẩn bị Tết, nhà em làm gì?', zh: '春节快到了，我们……' },
  { vn: 'Hôm qua em làm gì?', zh: '昨天我……了。' },
  { vn: 'Em thích mùa nào? Vì sao?', zh: '我喜欢……天，因为……' },
  { vn: 'Kể về thầy cô hoặc lớp học của em.', zh: '我们的老师……' },
  { vn: 'Em biết nói / làm gì giỏi?', zh: '我会……' },
  { vn: 'Điện thoại của em có gì hay?', zh: '我的手机……' },
  { vn: 'Em thường uống gì?', zh: '我常常喝……' },
  { vn: 'So sánh hai thứ em biết.', zh: '……比……' },
  { vn: 'Em mong năm mới có điều gì?', zh: '新的一年，我希望……' },
];
const laHanTu = (s) => /^[\u3400-\u9fff]{1,4}$/.test(s);
const demHan = (s) => (String(s).match(/[\u3400-\u9fff]/g) || []).length;
// chi chu Han, dau cau Trung / Anh, so, khoang trang
const CHU_HOP_LE = /^[\u3400-\u9fff\u3000-\u303f\uff01-\uff5e0-9\s,.!?;:"'()…—·、-]+$/;
const chuanCau = (s) => String(s || '').replace(/\s+/g, '').replace(/[.]{3}/g, '…');
const boDauCau = (s) => String(s || '').replace(/[^\u3400-\u9fff0-9]/g, '');

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'nhat_ky.json');
  let nho = null, KHO = null;

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS nhat_ky (user_id VARCHAR(36) NOT NULL, ngay CHAR(10) NOT NULL, cau VARCHAR(200) NOT NULL, tu VARCHAR(16) NOT NULL, ms BIGINT NOT NULL, nhan VARCHAR(8) NOT NULL DEFAULT \'\', sua VARCHAR(200) NOT NULL DEFAULT \'\', co_ms BIGINT NOT NULL DEFAULT 0, PRIMARY KEY (user_id, ngay), KEY k_nk_ngay (ngay))');
  }
  const sanSang = initTable().catch((e) => console.error('Nhat ky: khong tao duoc bang —', e.message));

  /* ── kho tu: moi tu (1–4 chu Han) 1 muc, giu muc dau tien theo thu tu cap / bai ── */
  function kho() {
    if (KHO) return KHO;
    const ml = d.mucLucBai();
    const theoZh = new Map(), theoCap = {};
    Object.keys(ml.theoCap).forEach((lv) => {
      theoCap[lv] = [];
      (ml.theoCap[lv] || []).forEach((b, i) => {
        (d.tuVungBai(b.url) || []).forEach((v) => {
          const zh = String(v.zh || '').trim();
          if (!laHanTu(zh) || !v.vn || !v.py) return;
          if (/riêng|cụm|trợ từ|thán|part|int/i.test(String(v.pos || ''))) return;
          const w = { zh, py: String(v.py), vn: String(v.vn), ex: String(v.ex || ''), exVn: String(v.exVn || ''), cap: lv, bai: i };
          if (!w.ex || w.ex.indexOf(zh) < 0) { w.ex = ''; w.exVn = ''; }
          theoCap[lv].push(w);
          // cau mau: giu cau ngan nhat (de nhat) trong moi bai co tu nay
          const cu = theoZh.get(zh);
          if (!cu || (w.ex && (!cu.ex || w.ex.length < cu.ex.length))) theoZh.set(zh, w);
        });
      });
    });
    KHO = { theoZh, theoCap };
    return KHO;
  }
  const bam = (s) => crypto.createHash('sha256').update(s).digest().readUInt32BE(0);

  // danh sach tu cua em (da hoc) — sap xep co dinh de "tu hom nay" khong nhay khi em on them trong ngay
  async function tuCuaEm(uid) {
    const k = kho();
    const ds = new Map();
    if (uid) {
      try {
        const sc = await d.loadScoreOf(uid);
        Object.keys((sc && sc.srs) || {}).forEach((zh) => { const w = k.theoZh.get(zh); if (w) ds.set(zh, w); });
      } catch (e) { /* khong co diem */ }
      let cap = '';
      try { const u = await d.findUserById(uid); cap = (u && u.capHoc) || ''; } catch (e) { cap = ''; }
      if (ds.size < 12) (k.theoCap[cap] || k.theoCap.hsk1v3 || []).filter((w) => w.bai < 3).forEach((w) => { if (!ds.has(w.zh)) ds.set(w.zh, k.theoZh.get(w.zh) || w); });
    }
    if (ds.size < 12) (k.theoCap.hsk1v3 || k.theoCap.hsk1 || []).filter((w) => w.bai < 4).forEach((w) => { if (!ds.has(w.zh)) ds.set(w.zh, k.theoZh.get(w.zh) || w); });
    return [...ds.values()].sort((a, b) => (a.zh < b.zh ? -1 : a.zh > b.zh ? 1 : 0));
  }
  async function tuNgay(uid, ngay, doi) {
    const ds = await tuCuaEm(uid);
    if (!ds.length) return null;
    // doi 0,1,2 -> 3 tu khac nhau trong ngay
    const goc = bam('nhat-ky|' + (uid || 'khach') + '|' + ngay) % ds.length;
    const buoc = Math.max(1, Math.floor(ds.length / 3));
    return ds[(goc + doi * buoc) % ds.length];
  }
  const chuDe = (ngay) => CHU_DE[bam('chu-de|' + ngay) % CHU_DE.length];
  const moTu = (w) => w && { zh: w.zh, py: w.py, vn: w.vn, ex: w.ex, exVn: w.exVn };

  /* ── luu ── */
  function docFile() { if (!nho) nho = d.readJsonFile(FILE) || {}; return nho; }
  async function cuaEm(uid, n) {
    await sanSang;
    if (!d.USE_DB) return (docFile()[uid] || []).slice(0, n || GIU);
    const [r] = await d.db().query('SELECT ngay, cau, tu, ms, nhan, sua, co_ms FROM nhat_ky WHERE user_id = ? ORDER BY ngay DESC LIMIT ?', [uid, n || GIU]);
    return r.map((x) => ({ ngay: x.ngay, cau: x.cau, tu: x.tu, ms: Number(x.ms), nhan: x.nhan || '', sua: x.sua || '', coMs: Number(x.co_ms) || 0 }));
  }
  async function ghi(uid, e) {
    await sanSang;
    if (!d.USE_DB) {
      const f = docFile();
      const ds = (f[uid] || []).filter((x) => x.ngay !== e.ngay);
      ds.unshift(e);
      ds.sort((a, b) => (a.ngay < b.ngay ? 1 : -1));
      f[uid] = ds.slice(0, GIU);
      d.writeJsonFile(FILE, f);
      return;
    }
    await d.db().query('INSERT INTO nhat_ky (user_id, ngay, cau, tu, ms, nhan, sua, co_ms) VALUES (?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE cau = VALUES(cau), tu = VALUES(tu), ms = VALUES(ms), nhan = VALUES(nhan), sua = VALUES(sua), co_ms = VALUES(co_ms)',
      [uid, e.ngay, e.cau, e.tu, e.ms, e.nhan || '', e.sua || '', e.coMs || 0]);
  }
  async function tuNgayToi(ngayTu) {
    await sanSang;
    if (!d.USE_DB) {
      const out = [];
      Object.entries(docFile()).forEach(([uid, ds]) => ds.forEach((x) => { if (x.ngay >= ngayTu) out.push(Object.assign({ uid }, x)); }));
      return out;
    }
    const [r] = await d.db().query('SELECT user_id, ngay, cau, tu, ms, nhan, sua, co_ms FROM nhat_ky WHERE ngay >= ? ORDER BY ngay DESC, ms DESC LIMIT 600', [ngayTu]);
    return r.map((x) => ({ uid: x.user_id, ngay: x.ngay, cau: x.cau, tu: x.tu, ms: Number(x.ms), nhan: x.nhan || '', sua: x.sua || '', coMs: Number(x.co_ms) || 0 }));
  }

  const homQua = (ngay) => new Date(Date.parse(ngay + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
  function chuoi(ds, homNay) {
    const co = new Set(ds.map((x) => x.ngay));
    let n = 0, ngay = co.has(homNay) ? homNay : homQua(homNay);
    while (co.has(ngay)) { n++; ngay = homQua(ngay); }
    return n;
  }
  const raEm = (x) => ({ ngay: x.ngay, cau: x.cau, tu: x.tu, nhan: x.nhan || '', nhanChu: NHAN[x.nhan] || '', sua: x.sua || '' });

  // kiem 1 cau -> '' (duoc) hoac loi nhac
  function kiemCau(cau, w) {
    if (!cau) return 'Em viết một câu tiếng Trung nhé.';
    if (!CHU_HOP_LE.test(cau)) return 'Câu chỉ nên có chữ Hán và dấu câu — em bật bàn phím tiếng Trung (pinyin) để gõ nhé.';
    const n = demHan(cau);
    if (n < MIN_HAN) return 'Câu hơi ngắn — em viết ít nhất ' + MIN_HAN + ' chữ Hán nhé.';
    if (n > MAX_HAN) return 'Nhật ký chỉ một câu thôi — tối đa ' + MAX_HAN + ' chữ Hán.';
    if (/\d{7,}/.test(cau.replace(/[\s.\-]/g, ''))) return 'Câu không được có số điện thoại nhé.';
    const loc = kiemChu(cau);
    if (loc) return loc;
    if (w && cau.indexOf(w.zh) < 0) return 'Câu của em chưa có từ hôm nay「' + w.zh + '」.';
    if (w && w.ex && boDauCau(cau) === boDauCau(w.ex)) return 'Đây là câu mẫu rồi — em thử đổi 1–2 từ để thành câu của riêng em nhé.';
    return '';
  }
  const doiCua = (q) => Math.max(0, Math.min(DOI_TOI_DA, Math.floor(Number(q)) || 0));

  // GET /api/nhat-ky?doi=0..2 -> tu hom nay + chu de + nhat ky cua em (28 ngay gan nhat)
  app.get('/api/nhat-ky', d.asyncRoute(async (req, res) => {
    const ngay = d.vnDayKey();
    const uid = d.optionalUserId ? await d.optionalUserId(req) : null;
    const ds = uid ? await cuaEm(uid) : [];
    const hom = ds.find((x) => x.ngay === ngay) || null;
    const doi = hom ? 0 : doiCua(req.query.doi);
    let w = await tuNgay(uid, ngay, doi);
    if (hom) w = kho().theoZh.get(hom.tu) || w;
    res.set('Cache-Control', 'no-store');
    res.json({
      ngay, dangNhap: !!uid, tu: moTu(w), doi, doiToiDa: DOI_TOI_DA, chuDe: chuDe(ngay), sao: SAO, minHan: MIN_HAN, maxHan: MAX_HAN,
      hom: hom ? raEm(hom) : null, ds: ds.slice(0, 60).map(raEm), chuoi: chuoi(ds, ngay), tong: ds.length,
    });
  }));

  // GET /api/nhat-ky/nho -> { viet, chuoi } cho o tren trang chu (nhe)
  app.get('/api/nhat-ky/nho', d.requireAuth, d.asyncRoute(async (req, res) => {
    const ngay = d.vnDayKey();
    const ds = await cuaEm(req.user.id, 40);
    res.set('Cache-Control', 'no-store');
    res.json({ viet: ds.some((x) => x.ngay === ngay), chuoi: chuoi(ds, ngay), coNhan: ds.some((x) => (x.nhan || x.sua) && x.coMs && Date.now() - x.coMs < 3 * 86400000) });
  }));

  // POST /api/nhat-ky { cau, doi } -> { hom, sao, chuoi } hoac { loi }
  app.post('/api/nhat-ky', d.requireAuth, d.asyncRoute(async (req, res) => {
    const ip = d.clientIp ? d.clientIp(req) : req.ip;
    if (d.quaNhieu && d.quaNhieu('nhat-ky', ip, 20, 60000)) return res.status(429).json({ error: 'Em gửi nhanh quá — đợi một chút nhé.' });
    const uid = req.user.id, ngay = d.vnDayKey();
    const ds = await cuaEm(uid);
    const cu = ds.find((x) => x.ngay === ngay);
    if (cu && cu.nhan) return res.status(409).json({ error: 'Cô đã xem câu hôm nay rồi — mai em viết câu mới nhé.' });
    const w = cu ? (kho().theoZh.get(cu.tu) || { zh: cu.tu }) : await tuNgay(uid, ngay, doiCua(req.body && req.body.doi));
    const cau = chuanCau(req.body && req.body.cau).slice(0, 120);
    const loi = kiemCau(cau, w);
    if (loi) return res.status(400).json({ error: loi });
    if (ds.some((x) => x.ngay !== ngay && boDauCau(x.cau) === boDauCau(cau))) return res.status(400).json({ error: 'Em đã viết câu này hôm trước rồi — thử một câu mới nhé.' });
    const e = { ngay, cau: /[。！？!?…]$/.test(cau) ? cau : cau + '。', tu: w.zh, ms: Date.now(), nhan: '', sua: '', coMs: 0 };
    await ghi(uid, e);
    let sao = 0;
    if (!cu && d.congSaoGame) { try { sao = (await d.congSaoGame(uid, SAO)).nhan; } catch (x) { sao = 0; } }
    const moi = [e].concat(ds.filter((x) => x.ngay !== ngay));
    res.json({ hom: raEm(e), sao, chuoi: chuoi(moi, ngay), tong: moi.length, sua: !!cu });
  }));

  /* ── co xem nhat ky ca lop ── */
  // GET /api/admin/nhat-ky?ngay=7 -> cau cua moi em trong N ngay (mac dinh 7), kem ten + lop
  app.get('/api/admin/nhat-ky', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const soNgay = Math.max(1, Math.min(30, Math.floor(Number(req.query.ngay)) || 7));
    const tu = d.vnDayKey(Date.now() - (soNgay - 1) * 86400000);
    const ds = await tuNgayToi(tu);
    const ten = await d.loadUserNames();
    const st = await d.loadClassState();
    const tenLop = {};
    (st.classes || []).forEach((c) => { tenLop[c.id] = c.name; });
    res.set('Cache-Control', 'no-store');
    res.json({
      nhan: NHAN,
      ds: ds.map((x) => {
        const m = st.members[x.uid];
        const w = kho().theoZh.get(x.tu);
        return { uid: x.uid, ten: ten[x.uid] || 'Học sinh', lop: (m && tenLop[m.classId]) || '', ngay: x.ngay, cau: x.cau, tu: x.tu, tuPy: w ? w.py : '', tuVn: w ? w.vn : '', nhan: x.nhan, sua: x.sua, ms: x.ms };
      }).sort((a, b) => (a.ngay < b.ngay ? 1 : a.ngay > b.ngay ? -1 : b.ms - a.ms)),
    });
  }));

  // POST /api/admin/nhat-ky/nhan { uid, ngay, nhan, sua } -> luu + gui Hop thu cho em
  app.post('/api/admin/nhat-ky/nhan', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const b = req.body || {};
    const uid = String(b.uid || ''), ngay = String(b.ngay || '');
    const nhan = NHAN[b.nhan] ? String(b.nhan) : '';
    const sua = String(b.sua || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    if (!uid || !/^\d{4}-\d{2}-\d{2}$/.test(ngay)) return res.status(400).json({ error: 'Thiếu em hoặc ngày.' });
    if (!nhan && !sua) return res.status(400).json({ error: 'Cô chọn một nhãn hoặc ghi lời sửa nhé.' });
    const ds = await cuaEm(uid);
    const e = ds.find((x) => x.ngay === ngay);
    if (!e) return res.status(404).json({ error: 'Không tìm thấy câu này.' });
    const lanDau = !e.nhan && !e.sua;
    e.nhan = nhan; e.sua = sua; e.coMs = Date.now();
    await ghi(uid, e);
    if (d.hopThu) {
      await d.hopThu.them(uid, {
        khoa: 'nhatky:' + ngay + ':' + e.coMs, loai: 'nhatky',
        t: lanDau ? 'Cô đã đọc nhật ký của em 📔' : 'Cô vừa sửa nhận xét nhật ký 📔',
        b: (NHAN[nhan] ? NHAN[nhan] + ' · ' : '') + e.cau + (sua ? ' — Cô: ' + sua : ''), u: '/nhat-ky',
      });
    }
    res.json({ ok: true, nhan, nhanChu: NHAN[nhan] || '', sua });
  }));

  return { kho, kiemCau };
};
