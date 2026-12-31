// "📚 Khóa học của tôi" (/khoa-hoc) — 2026-11-29, co giao: moi lop (ma lop) co nhat ky buoi hoc + bai tap ve nha.
// Moi buoi: ngay hoc, bai da hoc (1 hoac nhieu bai trong muc luc data.js), ghi chu cua co, danh sach bai tap:
//   'bai-web'  — lam cac phan bai hoc tren web (tu danh dau xong qua part_done: du cac phan da chon, hoac phan bat ky)
//   'sbt-web'  — Luyen tap sach bai tap online cua 1 bai (part_done 'workbook' -> diem = dung/tong quy ra thang 10)
//   'chep-chu' — chep chu Han (co liet ke chu + so dong moi chu) -> hoc sinh chup anh nop, CO TU CHAM (khong dung AI)
//   'anh'      — bai tap nop anh khac (vd trang sach bai tap giay cua bai chua co SBT online) -> co tu cham
//   'sbt-giay' — sach bai tap GIAY + "Phieu dap an": em chup anh trang sach (lam bang chung) VA dien phieu dap an
//                sinh tu wbData cua bai (cung so cau voi sach). May cham ngay theo dap an trong wbData (dap an chi o may chu,
//                chi tra ve sau khi nop) -> diem = dung / so cau cham duoc, quy ra thang 10; co xem anh + phieu, sua diem neu can.
//                Cau tu viet (free) khong cham tu dong — co xem qua anh.
//   'de-on'    — de on tap theo bai khoa (2026-12-15): co tich bai khoa + bai cu, trinh soan rut cau tu kho de-on/ (de-on.js);
//                em lam ngay tai /khoa-hoc, may cham lien. Diem tinh LAN NOP DAU; lam lai chi de luyen (kq.lan, kq.cao).
// Lo trinh khoa (2026-12-29, co giao: 'lop co tong 30 / 40 buoi thi co lo trinh, sau moi buoi co tong hop, hoc sinh nam duoc
//   lo trinh, noi dung + bai tap tung buoi, va diem danh hom nao di hom nao vang'): moi lop 1 lo trinh { ten, tongBuoi, batDau,
//   lich, mucTieu, giaiDoan [{ten, den}], keHoach [noi dung du kien buoi 1..N] } — bang kh_lo_trinh / khoa_hoc_lo_trinh.json.
//   Buoi hoc them 3 o tong ket: tomTat (hom nay lop hoc gi), trongTam (tu / mau cau can nho), nhanXet (nhan xet chung cua co).
//   Buoi thu k = thu tu theo ngay. Diem danh tung buoi lay tu diem-danh.js (o.diemDanhEm).
//   Them (2026-12-29): buoi.kn (ky nang luyen) + buoi.kt (buoi kiem tra -> diem TB bai tap buoi do hien tren o lo trinh);
//   lo trinh.thu [0..6] + gio -> thong-bao.js nhac 'mai co buoi hoc' 20:00 toi hom truoc (o.lichNhacMai);
//   lo trinh.nhanXetHs { uid: nhan xet cuoi khoa } in tren phieu tong ket — hoc sinh chi nhan nhan xet cua minh.
// Bai nop anh: { tt: 'cho' (cho cham) | 'cham' (da cham) | 'lam-lai' (co yeu cau lam lai), diem 0–10, nhan xet }.
//
// Luu tru:
//   MySQL (USE_DB): kh_buoi (buoi hoc, bai tap trong cot data JSON) · kh_nop (bai nop / diem) · kh_anh (anh, LONGBLOB).
//     Anh de trong MySQL vi o dia cua may chu Hostinger khong chac con sau moi lan deploy (du lieu chi ben trong MySQL).
//   Local (khong co DB): DATA_DIR/khoa_hoc.json + anh o DATA_DIR/khoa_hoc_anh/<id>.
// Anh: may hoc sinh thu nho truoc khi gui (canh dai ~1400px, JPEG ~0.75, ~250 KB); may chu nhan toi da 500 KB / anh,
//   chi JPEG / PNG / WebP (kiem tra dau file), toi da 6 anh / bai, 80 anh / em / ngay.
//   Chi chu anh (hoc sinh) hoac co giao (X-Admin-Password) moi xem duoc anh.
//   Giu anh 60 ngay sau khi cham roi tu xoa (diem + nhan xet van giu).
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const crypto = require('crypto');
const express = require('express');
const deOn = require('./de-on');
const mauNx = require('./mau-nhan-xet');

const LOAI = ['bai-web', 'sbt-web', 'sbt-giay', 'chep-chu', 'anh', 'de-on'];
const LOAI_ANH = { 'chep-chu': 1, anh: 1, 'sbt-giay': 1 };
const PHAN = ['warmup', 'vocab', 'flash', 'grammar', 'dialog', 'roleplay', 'listen', 'game', 'speak', 'translate', 'workbook', 'final'];
const TEN_PHAN = {
  warmup: 'Khởi động', vocab: 'Từ vựng', flash: 'Thẻ nhớ', grammar: 'Ngữ pháp', dialog: 'Hội thoại', roleplay: 'Nhập vai',
  listen: 'Nghe', game: 'Luyện tập', speak: 'Nói', translate: 'Dịch', workbook: 'Sách bài tập', final: 'Kiểm tra cuối',
};
const MAX_ANH = 6;                 // anh / 1 bai nop
const MAX_ANH_BYTES = 500 * 1024;  // 1 anh (may hoc sinh da thu nho ~250 KB)
const MAX_ANH_NGAY = 80;           // anh / em / ngay (chong gui lien tuc)
const GIU_ANH_NGAY = 60;           // xoa anh 60 ngay sau khi cham
const MAX_BT = 10, MAX_BAI = 8, MAX_TU = 40;
const MAX_TOM = 1500;              // tong ket buoi hoc (2026-12-29): hom nay lop hoc gi / trong tam / nhan xet chung
const MAX_BUOI_KHOA = 200;         // lo trinh: toi da 200 buoi
const KN = ['nghe', 'noi', 'doc', 'viet', 'chu', 'np']; // ky nang luyen trong buoi (2026-12-29): nghe · noi · doc · viet · chu Han · ngu phap
const MAX_NX = 1500;               // nhan xet cua co (2026-12-24: 500 -> 1500 de chen duoc nhan xet mau "vi sao – sua – vi du")
const MAX_MAU_RIENG = 120;         // mau nhan xet co tu them / sua
const NGAY_MS = 864e5;
const NGAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const URL_RE = /^\/lessons\/[a-z0-9-]+\.html$/;
const ID_RE = /^[a-f0-9]{8,24}$/;
const PUB = path.join(__dirname, 'public');

const maMoi = (n) => crypto.randomBytes(n || 6).toString('hex');
const lamTron1 = (x) => Math.round(x * 10) / 10;
const ngayCong = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * NGAY_MS).toISOString().slice(0, 10);
const ngayHopLe = (s) => typeof s === 'string' && NGAY_RE.test(s) && !Number.isNaN(Date.parse(s + 'T00:00:00Z'));
const chuoi = (v, n) => String(v == null ? '' : v).replace(/\r\n?/g, '\n').trim().slice(0, n);

// Muc luc bai (ten cap, so bai, ten bai) — doc data.js 1 lan nhu MUC_LUC_BAI trong server.js
const MUC = (() => {
  const theoUrl = {};
  try {
    const d = vm.runInNewContext(
      fs.readFileSync(path.join(PUB, 'js', 'data.js'), 'utf8') + '\n;({ levels: APP_DATA.levels, lessons: APP_DATA.lessons })',
      {}, { timeout: 2000 }
    );
    const ten = {};
    (d.levels || []).forEach((l) => { ten[l.id] = l.name; });
    Object.keys(d.lessons || {}).forEach((lv) => {
      (d.lessons[lv] || []).forEach((b) => {
        if (b && b.fullPageUrl) theoUrl[b.fullPageUrl] = { url: b.fullPageUrl, lv, cap: ten[lv] || lv.toUpperCase(), so: b.number, ten: b.title || '', zh: b.titleHanzi || '' };
      });
    });
  } catch (e) { console.error('khoa-hoc: khong doc duoc muc luc bai —', e.message); }
  return theoUrl;
})();
const slug = (url) => url.slice('/lessons/'.length, -'.html'.length);
const linkBai = (url, phan) => '/?hoc=' + slug(url) + (phan ? '&mo=' + phan : '');
const nhanBai = (url) => { const b = MUC[url]; return b ? b.cap + ' · Bài ' + b.so : url; };
function baiView(url) {
  const b = MUC[url];
  return b ? { url, cap: b.cap, so: b.so, ten: b.ten, zh: b.zh, link: linkBai(url) } : { url, cap: '', so: '', ten: url, zh: '', link: '' };
}

// Bai co "Luyen tap sach bai tap" online = file <bai>-data.js co var wbData (doc 1 lan, luc can)
let SBT = null;
function dsSbt() {
  if (SBT) return SBT;
  SBT = new Set();
  Object.keys(MUC).forEach((url) => {
    const f = path.join(PUB, 'js', slug(url) + '-data.js');
    try { if (fs.existsSync(f) && /\bwbData\s*=/.test(fs.readFileSync(f, 'utf8'))) SBT.add(url); } catch (e) { /* bo qua */ }
  });
  return SBT;
}

// ── Phieu dap an cho sach bai tap giay (sbt-giay), sinh tu wbData ──
// Moi dong: { k (khoa on dinh), so (so cau in trong sach), num (so, de loc khoang), nhom (ten phan), loai, keys, ma, goi, dap, chap, dien }
//   loai: 'ds' (dung/sai: keys[0] = phuong an ✓, keys[1] = phuong an ✗) · 'chon' (chu cai) · 'go' (go chu / pinyin)
//         'tu-do' (tu viet, co xem qua anh). Khong co dap an -> khong cham tu dong.
//   Lay: cac cau 'mocktest' (so cau = so trong sach) + cac cau dien tu 'blankdrill' (dien: true, so cau 1..n trong bai do).
const PHIEU = new Map();
const chuanTl = (v) => String(v == null ? '' : v).trim().toLowerCase().replace(/[\s　]+/g, '');
const RE_DUNG = /^\s*(✓|√|对|đúng)/i, RE_SAI = /^\s*(✗|×|错|sai)/i;
function phieuBai(url) {
  if (PHIEU.has(url)) return PHIEU.get(url);
  const ds = [];
  try {
    const f = path.join(PUB, 'js', slug(url) + '-data.js');
    const sb = { window: {}, document: { addEventListener() {}, querySelector() { return null; } } };
    vm.runInNewContext(fs.readFileSync(f, 'utf8') + '\n;this.__wb = typeof wbData !== "undefined" ? wbData : null;', sb, { timeout: 3000 });
    const secs = (sb.__wb && sb.__wb.sections) || [];
    secs.forEach((sec, si) => (sec.blocks || []).forEach((b, bi) => {
      if (b.type === 'mocktest') {
        [['listening', 'Nghe'], ['reading', 'Đọc'], ['writing', 'Viết']].forEach(([g, tenG]) => {
          let part = '';
          (b[g] || []).forEach((q) => {
            if (!q || q.n == null) return;
            if (q.part) part = String(q.part);
            const r = {
              k: si + '.' + bi + '.' + g.charAt(0).toUpperCase() + q.n, so: String(q.n), num: typeof q.n === 'number' ? q.n : null,
              nhom: /^(Viết|Chữ Hán|Nghe|Đọc)/.test(part) ? part : tenG + (part ? ' · ' + part : ''), dien: false,
            };
            if (q.free) r.loai = 'tu-do';
            else if (q.input) { r.loai = 'go'; r.ma = Number(q.maxlength) || 4; }
            else {
              const opts = q.letters ? q.letters.map((k) => ({ key: String(k), text: '' })) : (q.options || []).map((op) => ({ key: String(op.key), text: String(op.text || '') }));
              const d = opts.length === 2 ? opts.find((op) => RE_DUNG.test(op.text)) : null;
              const sai = opts.length === 2 ? opts.find((op) => RE_SAI.test(op.text)) : null;
              if (d && sai) { r.loai = 'ds'; r.keys = [d.key, sai.key]; } else { r.loai = 'chon'; r.keys = opts.map((op) => op.key); }
            }
            if (r.loai !== 'tu-do' && q.answer) { r.dap = String(q.answer); r.chap = (q.accept || []).map(String); }
            ds.push(r);
          });
        });
      } else if (b.type === 'blankdrill') {
        (b.items || []).forEach((it, i) => {
          if (!it || !it.answer) return;
          ds.push({
            k: si + '.' + bi + '.d' + i, so: String(i + 1), num: null, nhom: String(b.caption || 'Điền vào chỗ trống'), dien: true,
            loai: 'go', ma: Number(b.maxlength) || 6, goi: String(it.before || '') + ' ＿＿ ' + String(it.after || ''),
            dap: String(it.answer), chap: (it.accept || []).map(String),
          });
        });
      }
    }));
  } catch (e) { ds.length = 0; }
  PHIEU.set(url, ds);
  return ds;
}
// Cac cau cua 1 bai tap sbt-giay (khoang cau tu–den ap cho de mo phong; kemDien = kem cau dien tu)
function phieuCua(it) {
  const coKhoang = it.tu != null || it.den != null;
  return phieuBai(it.bai).filter((r) => {
    if (r.dien) return !!it.kemDien;
    if (!coKhoang) return true;
    return r.num != null && (it.tu == null || r.num >= it.tu) && (it.den == null || r.num <= it.den);
  });
}
const tenCau = (r) => (r.dien ? 'điền từ ' + r.so : r.so);
// Cham phieu: tl = { khoa: lua chon } -> { dung, tong, sai: [khoa], diem }
function chamPhieu(rows, tl) {
  let dung = 0, tong = 0;
  const sai = [];
  rows.forEach((r) => {
    if (!r.dap) return;
    tong++;
    const v = tl[r.k];
    const ok = r.loai === 'go' ? !!chuanTl(v) && [r.dap].concat(r.chap || []).some((a) => chuanTl(a) === chuanTl(v)) : v === r.dap;
    if (ok) dung++; else sai.push(r.k);
  });
  return { dung, tong, sai, diem: tong ? lamTron1((10 * dung) / tong) : null };
}
function nhanXetTuDong(rows, kq) {
  const sai = rows.filter((r) => kq.sai.indexOf(r.k) >= 0).map(tenCau);
  const tuDo = rows.filter((r) => !r.dap).map(tenCau);
  let s = !kq.tong ? '' : !sai.length ? 'Đúng hết ' + kq.tong + '/' + kq.tong + ' câu, giỏi lắm!' : 'Đúng ' + kq.dung + '/' + kq.tong + ' câu. Sai câu ' + sai.join(', ') + ' — xem lại nhé.';
  if (tuDo.length) s += (s ? ' ' : '') + 'Câu ' + tuDo.join(', ') + ' (tự viết) cô xem qua ảnh.';
  return s + ' (Máy chấm theo phiếu đáp án.)';
}
// Phieu gui hoc sinh: KHONG co dap an
const phieuChoEm = (rows) => rows.map((r) => {
  const x = { k: r.k, so: r.so, nhom: r.nhom, loai: r.dap || r.loai === 'tu-do' ? r.loai : 'gv' };
  if (r.keys) x.keys = r.keys;
  if (r.ma) x.ma = r.ma;
  if (r.goi) x.goi = r.goi;
  return x;
});
const khoangCau = (it) => (it.tu != null || it.den != null ? 'câu ' + (it.tu != null ? it.tu : '…') + '–' + (it.den != null ? it.den : '…') : 'cả bài');

// De on: 'Bài 3 (khóa 1, 2) + ôn Bài 2' — nguon = ['3.1', '3.2', '2.1', …], bai lon nhat la bai dang hoc
function tenNguon(nguon, cap) {
  const theo = {};
  (nguon || []).forEach((x) => { const p = x.split('.'); (theo[p[0]] = theo[p[0]] || []).push(Number(p[1])); });
  const ds = Object.keys(theo).map(Number).sort((a, b) => b - a).map((b) => 'Bài ' + b + (theo[b].length < (cap ? khoaBai(cap, b).length : 4) ? ' (khóa ' + theo[b].sort().join(', ') + ')' : ''));
  if (ds.length > 3) return ds[0] + ' + ôn ' + (ds.length - 1) + ' bài trước';
  return ds[0] + (ds.length > 1 ? ' + ôn ' + ds.slice(1).join(', ') : '');
}
const TEN_CAP = deOn.TEN_CAP;
const cauDe = (it) => deOn.layCau(it.cap, it.cau || []);
const PHUT = { G: 0.5, X: 1, D: 9, S: 1.2, V: 1.3, T: 1.5, W: 7 };
const phutDe = (ds) => Math.max(5, Math.round(ds.reduce((t, c) => t + (c.loai === 'C' ? 3 : PHUT[c.loai]), 0) / 5) * 5);
// Tu vung tung bai khoa (trinh soan): doc vocabData + dialogData cua bai
const TU_KHOA = new Map();
function khoaBai(cap, so) {
  const k = cap + '-' + so;
  if (TU_KHOA.has(k)) return TU_KHOA.get(k);
  // cac bai khoa co trong kho (HSK 4 cu co 5 bai khoa, HSK 5–6 moi bai 1 bai khoa)
  const kk = deOn.kho()[cap];
  const so_k = kk ? [...new Set([...kk.cau.values()].filter((c) => c.khoa.split('.')[0] === String(so)).map((c) => Number(c.khoa.split('.')[1])))].sort((a, b) => a - b) : [];
  const ra = (so_k.length ? so_k : [1, 2, 3, 4]).map((i) => ({ k: i, ten: '', tu: [] }));
  const theoK = (i) => ra.filter((x) => x.k === i)[0];
  try {
    const sb = { window: {}, document: { addEventListener() {}, querySelector() { return null; } } };
    vm.runInNewContext(fs.readFileSync(path.join(PUB, 'js', deOn.tienToBai(cap) + so + '-data.js'), 'utf8') + '\n;this.__v = vocabData; this.__d = dialogData;', sb, { timeout: 3000 });
    sb.__v.forEach((v) => { const x = ra.length === 1 ? ra[0] : theoK(Number(v.lesson) || 1); if (x) x.tu.push(String(v.zh)); });
    sb.__d.forEach((d, i) => { const x = theoK(i + 1); if (x) x.ten = String(d.scene || d.title || ''); });
  } catch (e) { console.error('de-on: khong doc duoc tu vung', k, e.message); }
  TU_KHOA.set(k, ra);
  return ra;
}

// Tu dien cua ca cap (pinyin, nghia, Han Viet) — giai thich cau go chu / dien tu sau khi nop de on
const TU_DIEN = new Map();
const CAP_DUOI = deOn.CAP_DUOI;
const TEN_CAP_TU = deOn.TEN_CAP;
function tuDien(cap) {
  if (TU_DIEN.has(cap)) return TU_DIEN.get(cap);
  const m = new Map();
  for (const cd of CAP_DUOI[cap] || [cap]) for (let so = 1; so <= 40; so++) {
    const f = path.join(PUB, 'js', deOn.tienToBai(cd) + so + '-data.js'); // HSK 2 cu: bai-N-data.js
    if (!fs.existsSync(f)) continue;
    try {
      const sb = { window: {}, document: { addEventListener() {}, querySelector() { return null; } } };
      vm.runInNewContext(fs.readFileSync(f, 'utf8') + '\n;this.__v = vocabData;', sb, { timeout: 3000 });
      sb.__v.forEach((v) => { const zh = String(v.zh || '').trim(); if (zh && !m.has(zh)) m.set(zh, { py: String(v.py || ''), vn: String(v.vn || ''), hv: String(v.hv || ''), bai: (TEN_CAP_TU[cd] || cd) + ' · Bài ' + so }); });
    } catch (e) { console.error('de-on: khong doc duoc tu dien', f, e.message); }
  }
  TU_DIEN.set(cap, m);
  return m;
}
// Gan nghia tu cho dap an la 1 tu (go chu Han, dien tu)
function themTu(cap, ds, dapAn) {
  const td = tuDien(cap);
  deOn.oCua(ds).forEach((x) => {
    if (x.q || !(x.c.loai === 'G' || x.c.loai === 'C')) return;
    const a = dapAn[x.ma], t = a && td.get(a.mau);
    if (t) a.tu = t;
  });
  return dapAn;
}

// Nhan ngan gon cua 1 bai tap (trang hoc sinh, the trang chu, trang co giao deu dung)
function tenBt(it) {
  if (it.loai === 'bai-web') return 'Học trên web: ' + nhanBai(it.bai) + (it.phan && it.phan.length ? ' — ' + it.phan.map((p) => TEN_PHAN[p] || p).join(', ') : '');
  if (it.loai === 'sbt-web') return 'Sách bài tập online: ' + nhanBai(it.bai);
  if (it.loai === 'sbt-giay') {
    return 'Sách bài tập giấy + phiếu đáp án: ' + nhanBai(it.bai) + ' (' + khoangCau(it) + (it.kemDien && (it.tu != null || it.den != null) && phieuBai(it.bai).some((r) => r.dien) ? ' + điền từ' : '') + ')';
  }
  if (it.loai === 'chep-chu') {
    const tu = (it.tu || []).map((t) => t.zh);
    return 'Chép chữ Hán: ' + (tu.slice(0, 6).join(', ') + (tu.length > 6 ? '…' : '')) + ' (mỗi chữ ' + (it.dong || 3) + ' dòng)';
  }
  if (it.loai === 'de-on') return 'Đề ôn ' + (TEN_CAP[it.cap] || it.cap) + ': ' + tenNguon(it.nguon, it.cap);
  return it.tieuDe || 'Bài tập nộp ảnh';
}

// Nhan dang anh theo dau file (khong tin Content-Type)
function loaiAnh(buf) {
  if (!buf || buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

module.exports = function (app, o) {
  const FILE = path.join(o.DATA_DIR, 'khoa_hoc.json');
  const DIR_ANH = path.join(o.DATA_DIR, 'khoa_hoc_anh');
  const hanMs = (k) => Date.parse(k + 'T23:59:59Z') - o.VN_OFFSET_MS; // het ngay k (gio VN)

  /* ═════════════════ luu tru ═════════════════ */
  async function initTable() {
    if (!o.USE_DB) return;
    const db = o.db();
    await db.query(
      'CREATE TABLE IF NOT EXISTS kh_buoi (' +
        'id VARCHAR(16) PRIMARY KEY, class_id VARCHAR(16) NOT NULL, ngay CHAR(10) NOT NULL, data MEDIUMTEXT NOT NULL, ' +
        'created_ms BIGINT NOT NULL, updated_ms BIGINT NOT NULL, INDEX idx_lop (class_id, ngay)' +
      ')'
    );
    await db.query(
      'CREATE TABLE IF NOT EXISTS kh_nop (' +
        'item_id VARCHAR(16) NOT NULL, user_id VARCHAR(36) NOT NULL, buoi_id VARCHAR(16) NOT NULL, class_id VARCHAR(16) NOT NULL, ' +
        "status VARCHAR(10) NOT NULL DEFAULT 'cho', score DECIMAL(3,1) NULL, comment VARCHAR(500) NULL, " +
        'submitted_ms BIGINT NOT NULL DEFAULT 0, graded_ms BIGINT NOT NULL DEFAULT 0, photos_gone TINYINT NOT NULL DEFAULT 0, answers MEDIUMTEXT NULL, ' +
        'PRIMARY KEY (item_id, user_id), INDEX idx_lop (class_id, status), INDEX idx_buoi (buoi_id), INDEX idx_user (user_id)' +
      ')'
    );
    await db.query(
      'CREATE TABLE IF NOT EXISTS kh_anh (' +
        'id VARCHAR(24) PRIMARY KEY, item_id VARCHAR(16) NOT NULL, user_id VARCHAR(36) NOT NULL, mime VARCHAR(20) NOT NULL, ' +
        'size INT NOT NULL, created_ms BIGINT NOT NULL, data LONGBLOB NOT NULL, INDEX idx_bai (item_id, user_id)' +
      ')'
    );
    // Nhan xet dai hon (2026-12-24): cot comment VARCHAR(500) -> TEXT (chi doi 1 lan, xem kieu cot truoc)
    try {
      const [c] = await db.query("SELECT DATA_TYPE AS t FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'kh_nop' AND COLUMN_NAME = 'comment'");
      if (c.length && String(c[0].t).toLowerCase() === 'varchar') await db.query('ALTER TABLE kh_nop MODIFY `comment` TEXT NULL');
    } catch (e) { console.error('khoa-hoc: doi cot nhan xet loi —', e.message); }
    await db.query('CREATE TABLE IF NOT EXISTS kh_lo_trinh (class_id VARCHAR(16) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
    // Mau nhan xet cua co (ngan hang nhan xet mau): 1 dong trong cai_dat_web
    await db.query('CREATE TABLE IF NOT EXISTS cai_dat_web (k VARCHAR(80) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
    // De on dang lam do (2026-12-18): tu luu theo tai khoan, nop xong thi xoa
    await db.query(
      'CREATE TABLE IF NOT EXISTS kh_nhap (' +
        'item_id VARCHAR(16) NOT NULL, user_id VARCHAR(36) NOT NULL, class_id VARCHAR(16) NOT NULL, luyen TINYINT NOT NULL DEFAULT 0, ' +
        'so INT NOT NULL DEFAULT 0, tong INT NOT NULL DEFAULT 0, updated_ms BIGINT NOT NULL, data MEDIUMTEXT NOT NULL, ' +
        'PRIMARY KEY (item_id, user_id), INDEX idx_lop (class_id), INDEX idx_user (user_id)' +
      ')'
    );
  }

  // --- ban JSON (may thu, khong co MySQL) ---
  function docFile() {
    const d = o.readJsonFile(FILE) || {};
    return { buoi: d.buoi || [], nop: d.nop || {}, anh: d.anh || {}, nhap: d.nhap || {} };
  }
  function ghiFile(d) { o.writeJsonFile(FILE, d); }
  function fileAnh(id) { return path.join(DIR_ANH, id); }

  /* ───── lo trinh khoa hoc (1 / lop) ───── */
  const FILE_LT = path.join(o.DATA_DIR, 'khoa_hoc_lo_trinh.json');
  async function layLoTrinh(lop) {
    if (!o.USE_DB) return (o.readJsonFile(FILE_LT) || {})[lop] || null;
    const [rows] = await o.db().query('SELECT data FROM kh_lo_trinh WHERE class_id = ?', [lop]);
    if (!rows.length) return null;
    try { return JSON.parse(rows[0].data); } catch (e) { return null; }
  }
  async function ghiLoTrinh(lop, lt) {
    if (!o.USE_DB) { const d = o.readJsonFile(FILE_LT) || {}; if (lt) d[lop] = lt; else delete d[lop]; o.writeJsonFile(FILE_LT, d); return; }
    if (!lt) { await o.db().query('DELETE FROM kh_lo_trinh WHERE class_id = ?', [lop]); return; }
    await o.db().query('INSERT INTO kh_lo_trinh (class_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', [lop, JSON.stringify(lt), Date.now()]);
  }
  function chuanLoTrinh(b) {
    const tong = Math.round(Number(b && b.tongBuoi));
    if (!(tong >= 1 && tong <= MAX_BUOI_KHOA)) return { loi: 'Tổng số buổi từ 1 đến ' + MAX_BUOI_KHOA + '.' };
    const batDau = ngayHopLe(String(b.batDau || '')) ? String(b.batDau) : '';
    const giaiDoan = [];
    (Array.isArray(b.giaiDoan) ? b.giaiDoan : []).slice(0, 12).forEach((g) => {
      const ten = chuoi(g && g.ten, 60), den = Math.round(Number(g && g.den));
      if (ten && den >= 1 && den <= tong && !giaiDoan.some((x) => x.den === den)) giaiDoan.push({ ten, den });
    });
    giaiDoan.sort((x, y) => x.den - y.den);
    const keHoach = (Array.isArray(b.keHoach) ? b.keHoach : []).slice(0, tong).map((x) => chuoi(x, 160).replace(/\n+/g, ' '));
    while (keHoach.length && !keHoach[keHoach.length - 1]) keHoach.pop();
    const thu = (Array.isArray(b.thu) ? b.thu : []).map(Number).filter((x, i, a) => x >= 0 && x <= 6 && Number.isInteger(x) && a.indexOf(x) === i).sort();
    const gio = /^([01]\d|2[0-3]):[0-5]\d$/.test(String(b.gio || '')) ? String(b.gio) : '';
    return { ten: chuoi(b.ten, 80), tongBuoi: tong, batDau, lich: chuoi(b.lich, 120), thu, gio, mucTieu: chuoi(b.mucTieu, 800), giaiDoan, keHoach, sua: Date.now() };
  }
  app.get('/api/admin/khoa-hoc/lo-trinh', o.requireAdmin, o.asyncRoute(async (req, res) => {
    res.json({ loTrinh: await layLoTrinh(String(req.query.lop || '')) });
  }));
  app.post('/api/admin/khoa-hoc/lo-trinh', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const lop = String(req.body?.lop || '');
    const st = await o.loadClassState();
    if (!st.classes.some((c) => c.id === lop)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    if (req.body && req.body.xoa) { await ghiLoTrinh(lop, null); return res.json({ ok: true, loTrinh: null }); }
    const lt = chuanLoTrinh(req.body || {});
    if (lt.loi) return res.status(400).json({ error: lt.loi });
    const cu = await layLoTrinh(lop);
    if (cu && cu.nhanXetHs) lt.nhanXetHs = cu.nhanXetHs;
    await ghiLoTrinh(lop, lt);
    res.json({ ok: true, loTrinh: lt });
  }));
  // Nhan xet cuoi khoa cho 1 em (in tren phieu tong ket cua em do)
  app.post('/api/admin/khoa-hoc/nhan-xet-hs', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const lop = String(req.body?.lop || ''), uid = String(req.body?.uid || '');
    const st = await o.loadClassState();
    if (!st.members[uid] || st.members[uid].classId !== lop) return res.status(404).json({ error: 'Em này không ở lớp này.' });
    const lt = await layLoTrinh(lop);
    if (!lt) return res.status(400).json({ error: 'Cô lưu lộ trình cho lớp trước nhé.' });
    const nx = chuoi(req.body?.nx, 1000);
    lt.nhanXetHs = lt.nhanXetHs || {};
    if (nx) lt.nhanXetHs[uid] = nx; else delete lt.nhanXetHs[uid];
    await ghiLoTrinh(lop, lt);
    res.json({ ok: true });
  }));
  // thong-bao.js: lop co buoi hoc NGAY MAI theo lich (thu trong tuan) va chua hoc het lo trinh
  //   -> [{ lop, ngay, so, tong, noiDung, gio }] (so = buoi thu may)
  o.lichNhacMai = async () => {
    const st = await o.loadClassState(), out = [];
    const homNay = o.vnDayKey(), mai = ngayCong(homNay, 1), thuMai = new Date(mai + 'T00:00:00Z').getUTCDay();
    for (const c of st.classes) {
      const lt = await layLoTrinh(c.id).catch(() => null);
      if (!lt || !lt.thu || lt.thu.indexOf(thuMai) < 0 || (lt.batDau && lt.batDau > mai)) continue;
      const ds = await dsBuoi(c.id);
      const so = ds.filter((b) => b.ngay <= homNay).length + 1;
      if (so > lt.tongBuoi) continue;
      const b = ds.find((x) => x.ngay === mai);
      out.push({ lop: c.id, ngay: mai, so, tong: lt.tongBuoi, gio: lt.gio || '', noiDung: (b && b.tomTat) || (lt.keHoach && lt.keHoach[so - 1]) || '' });
    }
    return out;
  };

  function buoiTuDong(r) {
    let x = {};
    try { x = JSON.parse(r.data) || {}; } catch (e) { x = {}; }
    return { id: r.id, lop: r.class_id, ngay: String(r.ngay), bai: x.bai || [], ghiChu: x.ghiChu || '', tomTat: x.tomTat || '', trongTam: x.trongTam || '', nhanXet: x.nhanXet || '', kn: x.kn || [], kt: !!x.kt, bt: x.bt || [], tao: Number(r.created_ms), sua: Number(r.updated_ms) };
  }
  const sapBuoi = (a, b) => (a.ngay < b.ngay ? 1 : a.ngay > b.ngay ? -1 : b.tao - a.tao);

  async function dsBuoi(lop) {
    if (!o.USE_DB) return docFile().buoi.filter((b) => b.lop === lop).sort(sapBuoi);
    const [rows] = await o.db().query('SELECT * FROM kh_buoi WHERE class_id = ? ORDER BY ngay DESC, created_ms DESC', [lop]);
    return rows.map(buoiTuDong);
  }
  // Cho baiOnCua (server.js): bai cua cac buoi hoc da dien ra (ngay <= hom nay), buoi moi nhat truoc —
  // bai da hoc tren lop + bai giao lam tren web. "Hom nay em on gi" va nong trai on dung nhung bai nay.
  o.baiKhoaHoc = async (lop) => {
    const homNay = o.vnDayKey(), out = [];
    (await dsBuoi(lop)).filter((b) => b.ngay <= homNay).forEach((b) => {
      b.bt.map((it) => it.bai).concat(b.bai).forEach((u) => { if (u && MUC[u] && out.indexOf(u) < 0) out.push(u); });
    });
    return out;
  };
  async function layBuoi(id) {
    if (!o.USE_DB) return docFile().buoi.find((b) => b.id === id) || null;
    const [rows] = await o.db().query('SELECT * FROM kh_buoi WHERE id = ?', [id]);
    return rows.length ? buoiTuDong(rows[0]) : null;
  }
  async function ghiBuoi(b) {
    if (!o.USE_DB) {
      const d = docFile();
      const i = d.buoi.findIndex((x) => x.id === b.id);
      if (i >= 0) d.buoi[i] = b; else d.buoi.push(b);
      ghiFile(d);
      return;
    }
    await o.db().query(
      'INSERT INTO kh_buoi (id, class_id, ngay, data, created_ms, updated_ms) VALUES (?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE ngay = VALUES(ngay), data = VALUES(data), updated_ms = VALUES(updated_ms)',
      [b.id, b.lop, b.ngay, JSON.stringify({ bai: b.bai, ghiChu: b.ghiChu, tomTat: b.tomTat || '', trongTam: b.trongTam || '', nhanXet: b.nhanXet || '', kn: b.kn || [], kt: !!b.kt, bt: b.bt }), b.tao, b.sua]
    );
  }
  // Tim bai tap theo id (kem buoi chua no)
  async function timBt(btId) {
    if (!o.USE_DB) {
      for (const b of docFile().buoi) { const it = b.bt.find((x) => x.id === btId); if (it) return { buoi: b, it }; }
      return null;
    }
    // id bai tap nam trong cot JSON: LIKE thu hep truoc roi kiem lai
    const [rows] = await o.db().query('SELECT * FROM kh_buoi WHERE data LIKE ?', ['%"' + btId + '"%']);
    for (const r of rows) { const b = buoiTuDong(r); const it = b.bt.find((x) => x.id === btId); if (it) return { buoi: b, it }; }
    return null;
  }

  // Bai nop: khoa 'bt|uid' -> { bt, uid, buoi, lop, tt, diem, nx, nopLuc, chamLuc, anhXoa, anh: [{id, luc}] }
  // Doi cach cham de on (deOn.BAN_CHAM tang) -> cham lai bai da nop mot lan: diem chi NANG len (em lam dung ma may cu cham sai), khong bao gio ha.
  // kq.bc = ban cach cham da dung; kq.cuMay = diem may cu (de co biet vi sao diem doi).
  async function chamLaiDe(out) {
    const can = Object.values(out).filter((n) => n.tt === 'cham' && n.kq && n.tl && !Array.isArray(n.kq.sai) && (n.kq.bc || 1) < deOn.BAN_CHAM);
    if (!can.length) return;
    const bt = {};
    for (const n of can) {
      try {
        if (!(n.bt in bt)) bt[n.bt] = await timBt(n.bt);
        const f = bt[n.bt];
        if (!f || f.it.loai !== 'de-on') continue;
        const kq = deOn.cham(cauDe(f.it), n.tl, n.kq.sua);
        if (kq.diem > (n.diem || 0)) {
          n.kq.cuMay = n.diem; n.diem = kq.diem;
          Object.assign(n.kq, { dung: kq.dung, tong: kq.tong, diem: kq.diem });
        }
        n.kq.cao = Math.max(n.kq.cao == null ? 0 : n.kq.cao, n.diem || 0);
        n.kq.bc = deOn.BAN_CHAM;
        await ghiNop(n);
      } catch (e) { console.error('khoa-hoc: cham lai de on loi', n.bt, e.message); }
    }
  }
  async function dsNop(loc) {
    const out = await dsNop0(loc);
    await chamLaiDe(out);
    return out;
  }
  async function dsNop0(loc) {
    const out = {};
    if (!o.USE_DB) {
      const d = docFile();
      Object.keys(d.nop).forEach((k) => {
        const n = d.nop[k];
        if (loc.lop && n.lop !== loc.lop) return;
        if (loc.uid && n.uid !== loc.uid) return;
        if (loc.bt && n.bt !== loc.bt) return;
        out[k] = Object.assign({}, n, { anh: [] });
      });
      Object.keys(d.anh).forEach((id) => {
        const a = d.anh[id];
        const n = out[a.bt + '|' + a.uid];
        if (n) n.anh.push({ id, luc: a.luc });
      });
      Object.values(out).forEach((n) => n.anh.sort((a, b) => a.luc - b.luc));
      return out;
    }
    const w = [], p = [];
    if (loc.lop) { w.push('class_id = ?'); p.push(loc.lop); }
    if (loc.uid) { w.push('user_id = ?'); p.push(loc.uid); }
    if (loc.bt) { w.push('item_id = ?'); p.push(loc.bt); }
    const [rows] = await o.db().query('SELECT * FROM kh_nop' + (w.length ? ' WHERE ' + w.join(' AND ') : ''), p);
    if (!rows.length) return out;
    rows.forEach((r) => {
      out[r.item_id + '|' + r.user_id] = {
        bt: r.item_id, uid: r.user_id, buoi: r.buoi_id, lop: r.class_id, tt: r.status,
        diem: r.score == null ? null : Number(r.score), nx: r.comment || '', nopLuc: Number(r.submitted_ms), chamLuc: Number(r.graded_ms),
        anhXoa: !!r.photos_gone, anh: [],
      };
      if (r.answers) {
        try { const a = JSON.parse(r.answers); Object.assign(out[r.item_id + '|' + r.user_id], { tl: a.tl || {}, kq: a.kq || null, tuDong: !!a.tuDong }); } catch (e) { /* bo qua */ }
      }
    });
    const btIds = Array.from(new Set(rows.map((r) => r.item_id)));
    const [an] = await o.db().query('SELECT id, item_id, user_id, created_ms FROM kh_anh WHERE item_id IN (?) ORDER BY created_ms', [btIds]);
    an.forEach((a) => { const n = out[a.item_id + '|' + a.user_id]; if (n) n.anh.push({ id: a.id, luc: Number(a.created_ms) }); });
    return out;
  }
  async function layNop(btId, uid) { return (await dsNop({ bt: btId, uid }))[btId + '|' + uid] || null; }
  async function ghiNop(n) {
    if (!o.USE_DB) {
      const d = docFile();
      const x = Object.assign({}, n); delete x.anh;
      d.nop[n.bt + '|' + n.uid] = x;
      ghiFile(d);
      return;
    }
    await o.db().query(
      'INSERT INTO kh_nop (item_id, user_id, buoi_id, class_id, status, score, comment, submitted_ms, graded_ms, photos_gone, answers) VALUES (?,?,?,?,?,?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE status = VALUES(status), score = VALUES(score), comment = VALUES(comment), ' +
        'submitted_ms = VALUES(submitted_ms), graded_ms = VALUES(graded_ms), photos_gone = VALUES(photos_gone), answers = VALUES(answers)',
      [n.bt, n.uid, n.buoi, n.lop, n.tt, n.diem == null ? null : n.diem, n.nx || null, n.nopLuc || 0, n.chamLuc || 0, n.anhXoa ? 1 : 0,
        n.tl ? JSON.stringify({ tl: n.tl, kq: n.kq || null, tuDong: !!n.tuDong }) : null]
    );
  }
  async function xoaNop(btId, uid) {
    if (!o.USE_DB) { const d = docFile(); delete d.nop[btId + '|' + uid]; ghiFile(d); return; }
    await o.db().query('DELETE FROM kh_nop WHERE item_id = ? AND user_id = ?', [btId, uid]);
  }
  // De on dang lam do: { bt, uid, lop, luyen, so (cau da lam), tong, luc (cung la so ban), tl, cuoi (o lam gan nhat) }
  const nhapTuDong = (r) => ({ bt: r.item_id, uid: r.user_id, lop: r.class_id, luyen: !!r.luyen, so: Number(r.so), tong: Number(r.tong), luc: Number(r.updated_ms) });
  async function layNhap(btId, uid) {
    if (!o.USE_DB) return docFile().nhap[btId + '|' + uid] || null;
    const [rows] = await o.db().query('SELECT * FROM kh_nhap WHERE item_id = ? AND user_id = ?', [btId, uid]);
    if (!rows.length) return null;
    let x = {};
    try { x = JSON.parse(rows[0].data) || {}; } catch (e) { x = {}; }
    return Object.assign(nhapTuDong(rows[0]), { tl: x.tl || {}, cuoi: x.cuoi || '' });
  }
  // Chi so dem (khong lay bai lam) -> { 'bt|uid': nhap }
  async function dsNhap(loc) {
    const out = {};
    if (!o.USE_DB) {
      Object.entries(docFile().nhap).forEach(([k, n]) => { if ((!loc.lop || n.lop === loc.lop) && (!loc.uid || n.uid === loc.uid)) out[k] = n; });
      return out;
    }
    const [rows] = await o.db().query('SELECT item_id, user_id, class_id, luyen, so, tong, updated_ms FROM kh_nhap WHERE ' + (loc.lop ? 'class_id = ?' : 'user_id = ?'), [loc.lop || loc.uid]);
    rows.forEach((r) => { out[r.item_id + '|' + r.user_id] = nhapTuDong(r); });
    return out;
  }
  // Luu tam hong thi danh sach bai / nop bai van phai chay
  const loiNhap = (e) => { console.error('khoa-hoc: bai lam do —', e.message); return {}; };
  async function ghiNhap(n) {
    if (!o.USE_DB) { const d = docFile(); d.nhap[n.bt + '|' + n.uid] = n; ghiFile(d); return; }
    await o.db().query(
      'INSERT INTO kh_nhap (item_id, user_id, class_id, luyen, so, tong, updated_ms, data) VALUES (?,?,?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE class_id = VALUES(class_id), luyen = VALUES(luyen), so = VALUES(so), tong = VALUES(tong), updated_ms = VALUES(updated_ms), data = VALUES(data)',
      [n.bt, n.uid, n.lop, n.luyen ? 1 : 0, n.so, n.tong, n.luc, JSON.stringify({ tl: n.tl, cuoi: n.cuoi })]
    );
  }
  async function xoaNhap(btId, uid) {
    if (!o.USE_DB) { const d = docFile(); if (d.nhap[btId + '|' + uid]) { delete d.nhap[btId + '|' + uid]; ghiFile(d); } return; }
    await o.db().query('DELETE FROM kh_nhap WHERE item_id = ? AND user_id = ?', [btId, uid]);
  }
  async function themAnh(btId, uid, mime, buf) {
    const id = maMoi(12), luc = Date.now();
    if (!o.USE_DB) {
      if (!fs.existsSync(DIR_ANH)) fs.mkdirSync(DIR_ANH, { recursive: true });
      fs.writeFileSync(fileAnh(id), buf);
      const d = docFile();
      d.anh[id] = { bt: btId, uid, mime, size: buf.length, luc };
      ghiFile(d);
      return id;
    }
    await o.db().query('INSERT INTO kh_anh (id, item_id, user_id, mime, size, created_ms, data) VALUES (?,?,?,?,?,?,?)', [id, btId, uid, mime, buf.length, luc, buf]);
    return id;
  }
  async function metaAnh(id) {
    if (!o.USE_DB) { const a = docFile().anh[id]; return a ? { id, bt: a.bt, uid: a.uid, mime: a.mime } : null; }
    const [rows] = await o.db().query('SELECT id, item_id, user_id, mime FROM kh_anh WHERE id = ?', [id]);
    return rows.length ? { id, bt: rows[0].item_id, uid: rows[0].user_id, mime: rows[0].mime } : null;
  }
  async function docAnh(id) {
    if (!o.USE_DB) { try { return fs.readFileSync(fileAnh(id)); } catch (e) { return null; } }
    const [rows] = await o.db().query('SELECT data FROM kh_anh WHERE id = ?', [id]);
    return rows.length ? rows[0].data : null;
  }
  async function xoaAnhTheo(loc) { // loc: { id } | { bt, uid } | { btIds: [] }
    if (!o.USE_DB) {
      const d = docFile();
      let doi = false;
      Object.keys(d.anh).forEach((id) => {
        const a = d.anh[id];
        const trung = loc.id ? id === loc.id : loc.btIds ? loc.btIds.indexOf(a.bt) >= 0 : a.bt === loc.bt && a.uid === loc.uid;
        if (!trung) return;
        delete d.anh[id]; doi = true;
        try { fs.unlinkSync(fileAnh(id)); } catch (e) { /* da mat */ }
      });
      if (doi) ghiFile(d);
      return;
    }
    if (loc.id) await o.db().query('DELETE FROM kh_anh WHERE id = ?', [loc.id]);
    else if (loc.btIds) { if (loc.btIds.length) await o.db().query('DELETE FROM kh_anh WHERE item_id IN (?)', [loc.btIds]); }
    else await o.db().query('DELETE FROM kh_anh WHERE item_id = ? AND user_id = ?', [loc.bt, loc.uid]);
  }
  // Xoa ca bai tap (buoi bi xoa / bai tap bi bo khoi buoi): bai nop + anh
  async function xoaBtHet(btIds) {
    if (!btIds.length) return;
    await xoaAnhTheo({ btIds });
    if (!o.USE_DB) {
      const d = docFile();
      Object.keys(d.nop).forEach((k) => { if (btIds.indexOf(d.nop[k].bt) >= 0) delete d.nop[k]; });
      Object.keys(d.nhap).forEach((k) => { if (btIds.indexOf(d.nhap[k].bt) >= 0) delete d.nhap[k]; });
      ghiFile(d);
      return;
    }
    await o.db().query('DELETE FROM kh_nop WHERE item_id IN (?)', [btIds]);
    await o.db().query('DELETE FROM kh_nhap WHERE item_id IN (?)', [btIds]);
  }

  // Giu anh 60 ngay sau khi cham roi xoa (diem + nhan xet giu nguyen)
  async function donAnhCu() {
    const moc = Date.now() - GIU_ANH_NGAY * NGAY_MS;
    if (!o.USE_DB) {
      const d = docFile();
      const het = Object.values(d.nop).filter((n) => n.tt === 'cham' && n.chamLuc && n.chamLuc < moc && !n.anhXoa);
      if (!het.length) return 0;
      het.forEach((n) => { n.anhXoa = true; });
      ghiFile(d);
      for (const n of het) await xoaAnhTheo({ bt: n.bt, uid: n.uid });
      return het.length;
    }
    const db = o.db();
    await db.query(
      "DELETE a FROM kh_anh a JOIN kh_nop n ON a.item_id = n.item_id AND a.user_id = n.user_id WHERE n.status = 'cham' AND n.graded_ms > 0 AND n.graded_ms < ?",
      [moc]
    );
    const [r] = await db.query("UPDATE kh_nop SET photos_gone = 1 WHERE status = 'cham' AND graded_ms > 0 AND graded_ms < ? AND photos_gone = 0", [moc]);
    // Ra soat 2026-12-01: anh mo coi (bai da bi xoa / khong con ban nop) qua 7 ngay, va anh nhap (chua nop) qua 60 ngay.
    // Anh da nop cho co cham ('cho') thi KHONG bao gio tu xoa.
    await db.query('DELETE a FROM kh_anh a LEFT JOIN kh_nop n ON a.item_id = n.item_id AND a.user_id = n.user_id WHERE n.item_id IS NULL AND a.created_ms < ?', [Date.now() - 7 * NGAY_MS]);
    await db.query("DELETE a FROM kh_anh a JOIN kh_nop n ON a.item_id = n.item_id AND a.user_id = n.user_id WHERE n.status = 'nhap' AND a.created_ms < ?", [moc]);
    return r.affectedRows || 0;
  }
  const chayDon = () => donAnhCu().catch((e) => console.error('khoa-hoc: don anh cu loi —', e.message));
  setTimeout(chayDon, 60 * 1000).unref();
  setInterval(chayDon, 6 * 3600 * 1000).unref();

  /* ═════════════════ lop + trang thai ═════════════════ */
  async function lopCuaEm(uid) {
    const st = await o.loadClassState();
    const m = st.members[uid];
    const cls = m && st.classes.find((c) => c.id === m.classId);
    return cls ? { id: cls.id, ten: cls.name } : null;
  }

  // Trang thai 1 bai tap voi 1 hoc sinh
  function ttBt(it, uid, done, nop, now) {
    const han = hanMs(it.han);
    const quaHan = now > han;
    if (it.loai === 'sbt-web' || it.loai === 'bai-web') {
      const d = ((done[uid] || {})[it.bai]) || {};
      if (it.loai === 'sbt-web') {
        const w = d.workbook;
        if (!w) return { tt: quaHan ? 'qua-han' : 'chua' };
        return { tt: w.firstMs <= han ? 'xong' : 'muon', diem: w.total ? lamTron1((10 * w.correct) / w.total) : null, c: w.correct, t: w.total, luc: w.firstMs };
      }
      const can = it.phan && it.phan.length ? it.phan : null;
      const co = can ? can.filter((p) => d[p]) : Object.keys(d);
      if (can ? co.length < can.length : !co.length) return { tt: quaHan ? 'qua-han' : 'chua', xong: co.length, can: can ? can.length : 1, phanXong: co };
      const luc = can ? Math.max.apply(null, co.map((p) => d[p].firstMs)) : Math.min.apply(null, co.map((p) => d[p].firstMs));
      let c = 0, t = 0;
      co.forEach((p) => { c += d[p].correct || 0; t += d[p].total || 0; });
      return { tt: luc <= han ? 'xong' : 'muon', c, t, luc, xong: co.length, can: can ? can.length : 1, phanXong: co };
    }
    const n = nop[it.id + '|' + uid];
    if (!n) return { tt: quaHan ? 'qua-han' : 'chua' };
    const s = {
      tt: n.tt, diem: n.diem, nx: n.nx, anh: n.anh.map((a) => a.id), nopLuc: n.nopLuc, chamLuc: n.chamLuc,
      muon: !!n.nopLuc && n.nopLuc > han, anhXoa: !!n.anhXoa,
    };
    if (n.tt === 'nhap' && quaHan) s.quaHan = true;
    if (it.loai === 'de-on' && n.kq) { s.dung = n.kq.dung; s.tong = n.kq.tong; s.lan = n.kq.lan || 1; s.cao = n.kq.cao == null ? n.diem : n.kq.cao; s.coDoc = false; }
    if (it.loai === 'sbt-giay' && n.tl && n.kq) {
      // Sau khi nop: em thay cau nao sai; dap an dung chi hien khi da cham xong (lam lai thi chua lo dap an)
      s.ketQua = {
        dung: n.kq.dung, tong: n.kq.tong,
        ct: phieuCua(it).filter((r) => r.dap).map((r) => {
          const x = { k: r.k, ok: n.kq.sai.indexOf(r.k) < 0, chon: n.tl[r.k] == null ? '' : String(n.tl[r.k]) };
          if (n.tt === 'cham') x.dap = r.dap;
          return x;
        }),
      };
    }
    return s;
  }
  // De on lam do: them s.nhap = { so, tong, luc } (tt giu nguyen 'chua' / 'qua-han' / 'cham'… de cho khac khong phai doi)
  function kemNhap(s, it, uid, nhap) {
    const p = it.loai === 'de-on' ? nhap[it.id + '|' + uid] : null;
    if (p && p.so > 0 && p.luyen === (s.tt === 'cham')) s.nhap = { so: p.so, tong: p.tong, luc: p.luc };
    return s;
  }
  const daXong = (s) => ['xong', 'muon', 'cho', 'cham'].indexOf(s.tt) >= 0;

  function btView(it) {
    const v = { id: it.id, loai: it.loai, ten: tenBt(it), han: it.han, ghiChu: it.ghiChu || '' };
    if (it.bai) { v.bai = it.bai; v.baiTen = nhanBai(it.bai); }
    if (it.loai === 'bai-web') { v.phan = it.phan || []; v.link = linkBai(it.bai, it.phan && it.phan.length === 1 ? it.phan[0] : ''); }
    if (it.loai === 'sbt-web') v.link = linkBai(it.bai, 'workbook');
    if (it.loai === 'chep-chu') { v.tu = it.tu || []; v.dong = it.dong || 3; }
    if (it.loai === 'anh') v.tieuDe = it.tieuDe || '';
    if (it.loai === 'de-on') { const ds = cauDe(it); v.soCau = deOn.soCau(ds); v.phut = phutDe(ds); }
    if (it.loai === 'sbt-giay') { v.phieu = phieuChoEm(phieuCua(it)); v.khoang = khoangCau(it); }
    return v;
  }

  // Bai web giao nhieu phan: nut "Hoc tren web" mo thang phan DAU TIEN em chua lam (lam xong het thi ve muc luc bai);
  // phanDs = tung phan + da xong chua + link rieng (trang chu va /khoa-hoc ve thanh o bam duoc)
  function tiepPhan(v) {
    if (v.loai !== 'bai-web' || !v.phan || !v.phan.length) return v;
    const xong = v.phanXong || [];
    v.phanDs = v.phan.map((p) => ({ k: p, ten: TEN_PHAN[p] || p, ok: xong.indexOf(p) >= 0, link: linkBai(v.bai, p) }));
    const tiep = v.phanDs.find((p) => !p.ok);
    v.link = tiep ? tiep.link : linkBai(v.bai);
    delete v.phanXong;
    return v;
  }

  async function duLieuEm(uid, gioiHan) {
    const lop = await lopCuaEm(uid);
    if (!lop) return { lop: null, buoi: [] };
    const ds = (await dsBuoi(lop.id)).slice(0, gioiHan || 60);
    const coWeb = ds.some((b) => b.bt.some((it) => !LOAI_ANH[it.loai]));
    const done = coWeb ? await o.loadPartDone([uid]) : {};
    const nop = await dsNop({ uid });
    const nhap = ds.some((b) => b.bt.some((it) => it.loai === 'de-on')) ? await dsNhap({ uid }).catch(loiNhap) : {};
    const now = Date.now();
    return {
      lop,
      buoi: ds.map((b) => ({
        id: b.id, ngay: b.ngay, ghiChu: b.ghiChu, tomTat: b.tomTat || '', trongTam: b.trongTam || '', nhanXet: b.nhanXet || '', kn: b.kn || [], kt: !!b.kt, bai: b.bai.map(baiView),
        bt: b.bt.map((it) => tiepPhan(Object.assign(btView(it), kemNhap(ttBt(it, uid, done, nop, now), it, uid, nhap)))),
      })),
    };
  }

  /* ═════════════════ API hoc sinh ═════════════════ */
  app.get('/api/khoa-hoc', o.requireAuth, o.asyncRoute(async (req, res) => {
    const d = await duLieuEm(req.user.id, MAX_BUOI_KHOA + 40);
    if (d.lop) {
      d.loTrinh = await layLoTrinh(d.lop.id).catch(() => null);
      if (d.loTrinh) { d.nhanXetKhoa = (d.loTrinh.nhanXetHs || {})[req.user.id] || ''; delete d.loTrinh.nhanXetHs; }
      // Bai can bu (buoi vang): so phan bai em da hoc tren web
      const done = ((await o.loadPartDone([req.user.id]).catch(() => ({})))[req.user.id]) || {};
      d.daHoc = {};
      d.buoi.forEach((b) => b.bai.forEach((x) => { const p = done[x.url]; if (p) d.daHoc[x.url] = { so: Object.keys(p).length, cuoi: !!p.final }; }));
      d.diemDanh = o.diemDanhEm ? await o.diemDanhEm(d.lop.id, req.user.id).catch(() => null) : null;
    }
    res.json(Object.assign(d, { homNay: o.vnDayKey(), maxAnh: MAX_ANH, giuAnh: GIU_ANH_NGAY }));
  }));

  // The "📚 Bài tập hôm nay" o trang chu: buoi gan nhat (ngay <= hom nay) + so bai cu chua lam
  app.get('/api/khoa-hoc/hom-nay', o.requireAuth, o.asyncRoute(async (req, res) => {
    const d = await duLieuEm(req.user.id, 20);
    if (!d.lop) return res.json({ lop: null });
    const homNay = o.vnDayKey();
    const da = d.buoi.filter((b) => b.ngay <= homNay);
    const b = da.find((x) => x.bt.length) || da[0] || null;
    let cuChua = 0;
    da.forEach((x) => { if (x !== b) x.bt.forEach((it) => { if (['chua', 'qua-han', 'lam-lai', 'nhap'].indexOf(it.tt) >= 0) cuChua++; }); });
    // Lo trinh tom tat cho the "Lop cua em" o trang chu: buoi k/N, buoi toi (theo thu hoc), so buoi vang chua bu
    let lt = null;
    const loTrinh = await layLoTrinh(d.lop.id).catch(() => null);
    if (loTrinh) {
      const tat = await dsBuoi(d.lop.id);
      const daHoc = tat.filter((x) => x.ngay <= homNay);
      const so = daHoc.length;
      let toiNgay = '';
      if (loTrinh.thu && loTrinh.thu.length && so < loTrinh.tongBuoi) {
        for (let i = 1; i <= 7 && !toiNgay; i++) { const n = ngayCong(homNay, i); if (loTrinh.thu.indexOf(new Date(n + 'T00:00:00Z').getUTCDay()) >= 0) toiNgay = n; }
      }
      const homNayHoc = tat.some((x) => x.ngay === homNay);
      let vang = 0;
      const dd = o.diemDanhEm ? await o.diemDanhEm(d.lop.id, req.user.id).catch(() => null) : null;
      if (dd && dd.coTen) {
        const done = ((await o.loadPartDone([req.user.id]).catch(() => ({})))[req.user.id]) || {};
        daHoc.forEach((x) => {
          const st = dd.ngay[x.ngay];
          if (st !== 'vkp' && st !== 'vcp' && st !== '') return;
          if (x.bai.some((u) => { const p = done[u]; return !(p && (p.final || Object.keys(p).length >= 6)); })) vang++;
        });
      }
      lt = { so, tong: loTrinh.tongBuoi, toiNgay, gio: loTrinh.gio || '', toi: so < loTrinh.tongBuoi ? (loTrinh.keHoach && loTrinh.keHoach[so]) || '' : '', homNayHoc, vang };
    }
    res.json({
      lop: d.lop, homNay, cuChua, lt,
      buoi: b && { id: b.id, ngay: b.ngay, bai: b.bai.map((x) => ({ cap: x.cap, so: x.so, ten: x.ten })),
        bt: b.bt.map((it) => ({ id: it.id, loai: it.loai, ten: it.ten, han: it.han, tt: it.tt, diem: it.diem == null ? null : it.diem, link: it.link || '', phanDs: it.phanDs || null, nhap: it.nhap || null })) },
    });
  }));

  // Lay bai tap nop anh cua lop em (kiem tra quyen)
  async function btCuaEm(req, res) {
    const btId = String(req.params.bt || '');
    if (!ID_RE.test(btId)) { res.status(404).json({ error: 'Không tìm thấy bài tập.' }); return null; }
    const f = await timBt(btId);
    const lop = await lopCuaEm(req.user.id);
    if (!f || !lop || f.buoi.lop !== lop.id) { res.status(404).json({ error: 'Không tìm thấy bài tập này trong lớp của em.' }); return null; }
    if (!LOAI_ANH[f.it.loai]) { res.status(400).json({ error: 'Bài này làm trên web, không cần nộp ảnh.' }); return null; }
    return f;
  }

  const docRaw = express.raw({ type: () => true, limit: MAX_ANH_BYTES });
  function nhanAnh(req, res, next) {
    docRaw(req, res, (err) => {
      if (err) {
        const to = err.type === 'entity.too.large';
        return res.status(to ? 413 : 400).json({ error: to ? 'Ảnh lớn quá (tối đa 500 KB một ảnh). Em chụp lại hoặc chọn ảnh khác nhé.' : 'Không đọc được ảnh, em thử lại nhé.' });
      }
      next();
    });
  }
  const demGui = new Map(); // uid|ngay -> so anh
  app.post('/api/khoa-hoc/bt/:bt/anh', o.requireAuth, nhanAnh, o.asyncRoute(async (req, res) => {
    const buf = Buffer.isBuffer(req.body) ? req.body : null;
    const mime = loaiAnh(buf);
    if (!mime) return res.status(415).json({ error: 'Chỉ nhận ảnh JPG, PNG hoặc WebP.' });
    const f = await btCuaEm(req, res);
    if (!f) return;
    const uid = req.user.id;
    const khoaDem = uid + '|' + o.vnDayKey();
    if (o.USE_DB && !demGui.has(khoaDem)) { // dem tu DB (bo dem trong bo nho mat khi khoi dong lai)
      const dau = Date.parse(o.vnDayKey() + 'T00:00:00Z') - o.VN_OFFSET_MS;
      const [c] = await o.db().query('SELECT COUNT(*) AS n FROM kh_anh WHERE user_id = ? AND created_ms >= ?', [uid, dau]);
      demGui.set(khoaDem, Number(c[0].n) || 0);
    }
    if ((demGui.get(khoaDem) || 0) >= MAX_ANH_NGAY) return res.status(429).json({ error: 'Hôm nay em gửi nhiều ảnh quá rồi, mai gửi tiếp nhé.' });
    const n = await layNop(f.it.id, uid);
    if (n && n.tt === 'cham') return res.status(409).json({ error: 'Cô đã chấm bài này rồi nên không gửi thêm ảnh được.' });
    if (n && n.anh.length >= MAX_ANH) return res.status(409).json({ error: 'Mỗi bài nộp tối đa ' + MAX_ANH + ' ảnh. Em xóa bớt ảnh cũ rồi gửi lại nhé.' });
    const id = await themAnh(f.it.id, uid, mime, buf);
    if (demGui.size > 5000) { const hn = '|' + o.vnDayKey(); for (const k of [...demGui.keys()]) if (!k.endsWith(hn)) demGui.delete(k); }
    demGui.set(khoaDem, (demGui.get(khoaDem) || 0) + 1);
    const now = Date.now();
    // Nop / nop lai: ve 'cho' (cho co cham); giu nhan xet cu khi co yeu cau lam lai de em con doc.
    // sbt-giay: anh chi la bang chung — van la 'nhap' (lam-lai giu nguyen) cho toi khi em nop phieu dap an.
    const giay = f.it.loai === 'sbt-giay';
    const moi = n
      ? (giay ? n : Object.assign(n, { tt: 'cho', nopLuc: now }))
      : { bt: f.it.id, uid, buoi: f.buoi.id, lop: f.buoi.lop, tt: giay ? 'nhap' : 'cho', diem: null, nx: '', nopLuc: giay ? 0 : now, chamLuc: 0, anhXoa: false, anh: [] };
    await ghiNop(moi);
    res.json({ ok: true, id, soAnh: (n ? n.anh.length : 0) + 1 });
  }));

  app.delete('/api/khoa-hoc/bt/:bt/anh/:anh', o.requireAuth, o.asyncRoute(async (req, res) => {
    const f = await btCuaEm(req, res);
    if (!f) return;
    const uid = req.user.id;
    const n = await layNop(f.it.id, uid);
    const anhId = String(req.params.anh || '');
    if (!n || !n.anh.some((a) => a.id === anhId)) return res.status(404).json({ error: 'Không tìm thấy ảnh.' });
    if (n.tt === 'cham') return res.status(409).json({ error: 'Cô đã chấm bài này rồi nên không xóa ảnh được.' });
    await xoaAnhTheo({ id: anhId });
    const con = n.anh.length - 1;
    // Xoa het anh khi dang cho cham = chua nop (lam-lai thi giu nhan xet cua co)
    if (!con && (n.tt === 'cho' || (n.tt === 'nhap' && !n.tl))) await xoaNop(f.it.id, uid);
    res.json({ ok: true, soAnh: con });
  }));

  // Nop phieu dap an (sbt-giay): phai co it nhat 1 anh trang sach; may cham ngay
  app.post('/api/khoa-hoc/bt/:bt/phieu', o.requireAuth, o.asyncRoute(async (req, res) => {
    const f = await btCuaEm(req, res);
    if (!f) return;
    if (f.it.loai !== 'sbt-giay') return res.status(400).json({ error: 'Bài này không có phiếu đáp án.' });
    const uid = req.user.id;
    const n = await layNop(f.it.id, uid);
    if (n && n.tt === 'cham') return res.status(409).json({ error: 'Em đã nộp phiếu và được chấm rồi.' });
    if (!n || !n.anh.length) return res.status(400).json({ error: 'Em chụp ảnh trang sách bài tập gửi cô trước, rồi mới nộp phiếu nhé.' });
    const rows = phieuCua(f.it);
    const vao = req.body && req.body.tl && typeof req.body.tl === 'object' && !Array.isArray(req.body.tl) ? req.body.tl : {};
    const tl = {};
    rows.forEach((r) => {
      if (vao[r.k] == null || !r.dap) return;
      const v = String(vao[r.k]).slice(0, 30);
      if (r.keys) { if (r.keys.indexOf(v) >= 0) tl[r.k] = v; } else if (chuanTl(v)) tl[r.k] = v.trim().slice(0, 20);
    });
    const kq = chamPhieu(rows, tl);
    const now = Date.now();
    Object.assign(n, { tt: 'cham', tl, kq, tuDong: true, diem: kq.diem, nx: nhanXetTuDong(rows, kq), nopLuc: now, chamLuc: now });
    await ghiNop(n);
    res.json({ ok: true, dung: kq.dung, tong: kq.tong, diem: kq.diem });
  }));

  /* ── Đề ôn theo bài khóa: em lam ngay tren web, may cham lien ── */
  async function deCuaEm(req, res) {
    const btId = String(req.params.bt || '');
    const f = ID_RE.test(btId) ? await timBt(btId) : null;
    const lop = await lopCuaEm(req.user.id);
    if (!f || !lop || f.buoi.lop !== lop.id || f.it.loai !== 'de-on') { res.status(404).json({ error: 'Không tìm thấy đề ôn này trong lớp của em.' }); return null; }
    return f;
  }
  // May chi loi tung cau sai cua em (de-on.js chiLoi)
function chiLoiDe(cap, ds, tl, kq) {
  const td = tuDien(cap || 'hsk3'), out = {};
  deOn.oCua(ds).forEach((x) => { if (kq.ct[x.ma] && (kq.ct[x.ma].r < 1 || x.c.loai === 'W')) { try { const r = deOn.chiLoi(x, tl[x.ma], td); if (r && (r.loi.length || r.qt.length)) out[x.ma] = r; } catch (e) { /* bo qua */ } } });
  return out;
}
const ketQuaDe = (ds, tl, kq, them, cap) => Object.assign({ tl, ct: kq.ct, phan: kq.phan, dung: kq.dung, tong: kq.tong, dapAn: themTu(cap || 'hsk3', ds, deOn.dapAn(ds)), chiLoi: chiLoiDe(cap, ds, tl, kq) }, them);
  // 2026-12-21 co: "lam xong duoc xem di xem lai dap an nhieu lan" — giu bai cua moi lan luyen (n.kq.ls, toi da LUYEN_GIU lan gan nhat).
  // cacLan: danh sach de em chon xem lai; k = 0 la lan nop tinh diem, k >= 1 la lan luyen thu k trong ls.
  const LUYEN_GIU = 15;
  const cacLan = (n) => {
    const ls = (n.kq && Array.isArray(n.kq.ls)) ? n.kq.ls : [], tong = (n.kq && n.kq.lan) || 1;
    return [{ k: 0, so: 1, diem: n.diem, luc: n.nopLuc || 0, chinh: true }].concat(ls.map((x, i) => ({ k: i + 1, so: Math.max(2, tong - ls.length + i + 1), diem: x.diem, luc: x.luc })));
  };
  app.get('/api/khoa-hoc/de-on/:bt', o.requireAuth, o.asyncRoute(async (req, res) => {
    const f = await deCuaEm(req, res);
    if (!f) return;
    const ds = cauDe(f.it);
    const n = await layNop(f.it.id, req.user.id);
    const out = { id: f.it.id, ten: tenBt(f.it), han: f.it.han, ghiChu: f.it.ghiChu || '', phut: phutDe(ds), soCau: deOn.soCau(ds), cau: ds.map(deOn.choEm), tenLoai: deOn.TEN_LOAI, nguongChu: deOn.nguongCua(f.it.cap), nop: null };
    if (n && n.tt === 'lam-lai') out.nhan = n.nx || 'Cô muốn em làm lại đề này.';
    else if (n && n.kq) {
      const k = Math.floor(Number(req.query.lan) || 0), ls = Array.isArray(n.kq.ls) ? n.kq.ls : [], cao = n.kq.cao == null ? n.diem : n.kq.cao;
      if (k >= 1 && ls[k - 1]) { const tl = ls[k - 1].tl || {}, kq = deOn.cham(ds, tl); out.nop = ketQuaDe(ds, tl, kq, { diem: kq.diem, luyen: true, diemCo: n.diem, nx: '', luc: ls[k - 1].luc, lan: n.kq.lan || 1, cao, cacLan: cacLan(n), xem: k }, f.it.cap); }
      else out.nop = ketQuaDe(ds, n.tl || {}, deOn.cham(ds, n.tl || {}, n.kq.sua), { diem: n.diem, nx: n.nx || '', luc: n.nopLuc, lan: n.kq.lan || 1, cao, cacLan: cacLan(n), xem: 0 }, f.it.cap);
    }
    const p = await layNhap(f.it.id, req.user.id).catch(loiNhap);
    if (p && p.luyen === !!out.nop) { const tl = deOn.sachNhap(ds, p.tl); if (Object.keys(tl).length) out.nhap = { tl, ban: p.luc, cuoi: p.cuoi }; }
    res.json(out);
  }));
  // Tu luu bai dang lam do. ban = so ban em dang giu: khac ban tren may chu (em vua lam tren may khac) thi KHONG ghi de,
  // tra ban kia ve de trang gop lai roi gui tiep. Nop roi thi chi nhan ban luyen.
  app.post('/api/khoa-hoc/de-on/:bt/nhap', o.requireAuth, o.asyncRoute(async (req, res) => {
    const f = await deCuaEm(req, res);
    if (!f) return;
    const uid = req.user.id, ds = cauDe(f.it), b = req.body || {}, luyen = !!b.luyen;
    const n = await layNop(f.it.id, uid);
    const daNop = !!(n && n.tt === 'cham' && n.kq);
    if (daNop !== luyen) return res.json({ ok: false, daNop });
    const cu = await layNhap(f.it.id, uid), cung = cu && cu.luyen === luyen;
    if (cung && cu.luc !== Number(b.ban || 0)) return res.json({ ok: false, khac: { tl: deOn.sachNhap(ds, cu.tl), ban: cu.luc } });
    const tl = deOn.sachNhap(ds, b.tl), so = Object.keys(tl).length;
    if (!so && !cu) return res.json({ ok: true, ban: 0 });
    const luc = Math.max(Date.now(), cu ? cu.luc + 1 : 0);
    await ghiNhap({ bt: f.it.id, uid, lop: f.buoi.lop, luyen, so, tong: deOn.soCau(ds), luc, tl, cuoi: chuoi(b.cuoi, 40) });
    res.json({ ok: true, ban: luc });
  }));
  app.post('/api/khoa-hoc/de-on/:bt', o.requireAuth, o.asyncRoute(async (req, res) => {
    const f = await deCuaEm(req, res);
    if (!f) return;
    const uid = req.user.id, ds = cauDe(f.it);
    const tl = deOn.sachTl(ds, req.body && req.body.tl);
    if (!Object.keys(tl).length) return res.status(400).json({ error: 'Em chưa làm câu nào nên chưa nộp được.' });
    const kq = deOn.cham(ds, tl);
    const n = await layNop(f.it.id, uid);
    const now = Date.now();
    if (n && n.tt === 'cham' && n.kq) { // da nop roi: lan nay chi de luyen, diem cua co giu nguyen
      n.kq.lan = (n.kq.lan || 1) + 1;
      n.kq.cao = Math.max(n.kq.cao == null ? n.diem || 0 : n.kq.cao, kq.diem);
      n.kq.ls = (Array.isArray(n.kq.ls) ? n.kq.ls : []).concat([{ luc: now, diem: kq.diem, tl }]).slice(-LUYEN_GIU);
      await ghiNop(n);
      await xoaNhap(f.it.id, uid).catch(loiNhap);
      return res.json(ketQuaDe(ds, tl, kq, { diem: kq.diem, luyen: true, diemCo: n.diem, lan: n.kq.lan, cao: n.kq.cao, nx: '', luc: now, cacLan: cacLan(n), xem: n.kq.ls.length }, f.it.cap));
    }
    await ghiNop({
      bt: f.it.id, uid, buoi: f.buoi.id, lop: f.buoi.lop, tt: 'cham', diem: kq.diem, nx: '', nopLuc: now, chamLuc: now, anhXoa: false, anh: [],
      tl, kq: { dung: kq.dung, tong: kq.tong, diem: kq.diem, lan: 1, cao: kq.diem, bc: deOn.BAN_CHAM }, tuDong: false, // 2026-12-15 co giao: may cham het, tra ket qua ngay, khong cho co cham
    });
    await xoaNhap(f.it.id, uid).catch(loiNhap);
    res.json(ketQuaDe(ds, tl, kq, { diem: kq.diem, lan: 1, cao: kq.diem, nx: '', luc: now, cacLan: [{ k: 0, so: 1, diem: kq.diem, luc: now, chinh: true }], xem: 0 }, f.it.cap));
  }));

  // Xem anh: hoc sinh chu anh (Bearer) hoac co giao (X-Admin-Password)
  app.get('/api/khoa-hoc/anh/:id', (req, res, next) => {
    if (req.headers['x-admin-password']) return o.requireAdmin(req, res, () => { req.laGv = true; next(); });
    return o.requireAuth(req, res, next);
  }, o.asyncRoute(async (req, res) => {
    const id = String(req.params.id || '');
    const m = ID_RE.test(id) ? await metaAnh(id) : null;
    if (!m || (!req.laGv && m.uid !== req.user.id)) return res.status(404).json({ error: 'Không tìm thấy ảnh.' });
    const buf = await docAnh(id);
    if (!buf) return res.status(404).json({ error: 'Không tìm thấy ảnh.' });
    res.setHeader('Content-Type', m.mime);
    res.setHeader('Cache-Control', 'private, max-age=86400');
    res.setHeader('Content-Disposition', 'inline');
    res.end(buf);
  }));

  /* ═════════════════ API co giao ═════════════════ */
  async function hsCuaLop(st, lop) {
    const ten = await o.loadUserNames();
    const roster = st.roster.filter((r) => r.classId === lop).sort((a, b) => a.sort - b.sort);
    const ids = Object.keys(st.members).filter((u) => st.members[u].classId === lop);
    const daGan = {};
    const hs = [];
    roster.forEach((r) => {
      if (r.userId && ids.indexOf(r.userId) >= 0) { daGan[r.userId] = 1; hs.push({ id: r.userId, ten: r.name, tk: true }); }
      else hs.push({ id: 'r:' + r.id, ten: r.name, tk: false });
    });
    ids.filter((u) => !daGan[u]).sort((a, b) => String(ten[a] || '').localeCompare(String(ten[b] || ''), 'vi'))
      .forEach((u) => hs.push({ id: u, ten: ten[u] || 'Học sinh', tk: true }));
    return hs;
  }

  app.get('/api/admin/khoa-hoc', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const st = await o.loadClassState();
    const lops = st.classes.map((c) => ({ id: c.id, ten: c.name, ma: c.code, soHs: Object.keys(st.members).filter((u) => st.members[u].classId === c.id).length }));
    const lopId = String(req.query.lop || '');
    const lop = lops.find((c) => c.id === lopId) || null;
    const out = { lops, lop, sbt: Array.from(dsSbt()), giuAnh: GIU_ANH_NGAY, maxAnh: MAX_ANH, homNay: o.vnDayKey() };
    if (!lop) return res.json(out);
    const hs = await hsCuaLop(st, lop.id);
    const ids = hs.filter((h) => h.tk).map((h) => h.id);
    const ds = await dsBuoi(lop.id);
    out.loTrinh = await layLoTrinh(lop.id).catch(() => null);
    const done = await o.loadPartDone(ids);
    const nop = await dsNop({ lop: lop.id });
    const nhap = await dsNhap({ lop: lop.id }).catch(loiNhap);
    const now = Date.now();
    let choCham = 0, canXem = 0;
    const laDe = {}; ds.forEach((b) => b.bt.forEach((it) => { if (it.loai === 'de-on') laDe[it.id] = 1; }));
    // de on: may cham het, khong cho co xem (ke ca bai nop truoc 15/12 con co tuDong)
    Object.values(nop).forEach((n) => { if (n.tt === 'cho') choCham++; else if (n.tt === 'cham' && n.tuDong && !laDe[n.bt]) canXem++; });
    out.canXem = canXem;
    out.hs = hs;
    out.choCham = choCham;
    out.buoi = ds.map((b) => ({
      id: b.id, ngay: b.ngay, ghiChu: b.ghiChu, tomTat: b.tomTat || '', trongTam: b.trongTam || '', nhanXet: b.nhanXet || '', kn: b.kn || [], kt: !!b.kt, bai: b.bai.map(baiView), sua: b.sua,
      bt: b.bt.map((it) => {
        const v = btView(it);
        v.raw = it; // de mo lai trinh soan
        const m = {};
        const dem = { xong: 0, cho: 0, cham: 0, lamLai: 0, dang: 0, chua: 0 };
        ids.forEach((u) => {
          const s = kemNhap(ttBt(it, u, done, nop, now), it, u, nhap);
          m[u] = { tt: s.tt, diem: s.diem == null ? null : s.diem, soAnh: s.anh ? s.anh.length : 0, muon: !!s.muon };
          if (s.nhap && s.tt !== 'cham') m[u].nhap = s.nhap;
          if (it.loai === 'de-on' && s.tong) Object.assign(m[u], { dung: s.dung, tong: s.tong, lan: s.lan, cao: s.cao });
          if (s.tt === 'cho') dem.cho++;
          else if (s.tt === 'cham') dem.cham++;
          else if (s.tt === 'lam-lai') dem.lamLai++;
          else if (daXong(s)) dem.xong++;
          else if (s.nhap) dem.dang++;
          else dem.chua++;
        });
        v.m = m; v.dem = dem;
        return v;
      }),
    }));
    res.json(out);
  }));

  // Hang cho cham: bai nop anh cua 1 lop (mac dinh chi bai dang cho; ?tat=1 lay ca bai da cham / yeu cau lam lai)
  app.get('/api/admin/khoa-hoc/cho-cham', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const lopId = String(req.query.lop || '');
    const st = await o.loadClassState();
    if (!st.classes.some((c) => c.id === lopId)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const hs = await hsCuaLop(st, lopId);
    const tenHs = {};
    hs.forEach((h) => { tenHs[h.id] = h.ten; });
    const ds = await dsBuoi(lopId);
    const btCua = {};
    ds.forEach((b) => b.bt.forEach((it) => { btCua[it.id] = { b, it }; }));
    const nop = await dsNop({ lop: lopId });
    const tat = req.query.tat === '1';
    // can co xem: bai anh dang cho cham + phieu SBT giay may da cham (co xem anh doi chieu)
    const canXem = (n) => n.tt === 'cho' || (n.tt === 'cham' && n.tuDong && !(btCua[n.bt] && btCua[n.bt].it.loai === 'de-on'));
    const list = Object.values(nop).filter((n) => btCua[n.bt] && n.tt !== 'nhap' && (tat || canXem(n))).map((n) => {
      const { b, it } = btCua[n.bt];
      const x = {
        bt: n.bt, hs: n.uid, ten: tenHs[n.uid] || 'Học sinh (đã rời lớp)', ngay: b.ngay, btTen: tenBt(it), loai: it.loai,
        tu: it.tu || [], dong: it.dong || 3, ghiChu: it.ghiChu || '', han: it.han,
        tt: n.tt, diem: n.diem, nx: n.nx, nopLuc: n.nopLuc, chamLuc: n.chamLuc, muon: !!n.nopLuc && n.nopLuc > hanMs(it.han),
        anh: n.anh.map((a) => a.id), anhXoa: !!n.anhXoa, tuDong: !!n.tuDong,
      };
      // sbt-giay: phieu kem dap an (chi trang co giao) + lua chon cua em
      if (it.loai === 'sbt-giay') {
        x.phieu = phieuCua(it).map((r) => ({ k: r.k, so: r.so, nhom: r.nhom, loai: r.dap || r.loai === 'tu-do' ? r.loai : 'gv', keys: r.keys, dap: r.dap || '', goi: r.goi || '', dien: r.dien }));
        x.tl = n.tl || {}; x.kq = n.kq || null; x.khoang = khoangCau(it);
      }
      return x;
    });
    const uu = (x) => (x.tt === 'cho' ? 0 : x.tuDong ? 1 : 2);
    list.sort((a, b) => uu(a) - uu(b) || (uu(a) < 2 ? a.nopLuc - b.nopLuc : b.chamLuc - a.chamLuc));
    res.json({ list: tat ? list.slice(0, 200) : list, giuAnh: GIU_ANH_NGAY });
  }));

  // Cham / yeu cau lam lai. Cham duoc ca em chua nop anh (vd em nop vo giay tren lop).
  app.post('/api/admin/khoa-hoc/cham', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const btId = String(req.body?.bt || ''), uid = String(req.body?.hs || '');
    const f = ID_RE.test(btId) ? await timBt(btId) : null;
    if (!f) return res.status(404).json({ error: 'Không tìm thấy bài tập.' });
    if (!LOAI_ANH[f.it.loai] && !(f.it.loai === 'de-on' && req.body?.lamLai)) return res.status(400).json({ error: 'Bài làm trên web được máy tự chấm.' });
    const n = await layNop(btId, uid);
    if (!n) {
      const st = await o.loadClassState();
      const m = st.members[uid];
      if (!m || m.classId !== f.buoi.lop) return res.status(404).json({ error: 'Học sinh này không ở trong lớp.' });
    }
    const lamLai = !!req.body?.lamLai;
    let diem = null;
    if (!lamLai) {
      diem = Number(req.body?.diem);
      if (req.body?.diem === '' || req.body?.diem == null || !Number.isFinite(diem) || diem < 0 || diem > 10) return res.status(400).json({ error: 'Điểm phải từ 0 đến 10.' });
      diem = Math.round(diem * 2) / 2;
    }
    const nx = chuoi(req.body?.nx, MAX_NX);
    if (lamLai && !nx) return res.status(400).json({ error: 'Ghi vài chữ để em biết cần làm lại phần nào nhé.' });
    const now = Date.now();
    const moi = n || { bt: btId, uid, buoi: f.buoi.id, lop: f.buoi.lop, nopLuc: 0, anhXoa: false, anh: [] };
    Object.assign(moi, { tt: lamLai ? 'lam-lai' : 'cham', diem, nx, chamLuc: now, tuDong: false }); // co da xem -> het "can xem"
    await ghiNop(moi);
    res.json({ ok: true, tt: moi.tt, diem, nx });
    // 🔔 bao em: bai da cham / co yeu cau lam lai (chi khi CO cham tay; may tu cham phieu thi khong bao)
    if (o.thongBao) o.thongBao.daCham(uid, { bt: btId, ten: tenBt(f.it), tt: moi.tt, diem, nx });
  }));

  /* ── 📚 Ngân hàng nhận xét mẫu (2026-12-24) ──
     Mau goc: mau-nhan-xet.js. Co sua mau goc = ban rieng cung id (de len mau goc); co xoa mau goc = an (khoi phuc duoc);
     co them mau = id 'r-<hex>'. Luu: { rieng: [{id, nhom, ten, nd, luc}], an: [id] } — MySQL cai_dat_web k='kh-mau-nx' / DATA_DIR/kh_mau_nx.json. */
  const FILE_MAU = path.join(o.DATA_DIR, 'kh_mau_nx.json');
  const NHOM_MAU = new Set(mauNx.NHOM.map((x) => x.k));
  const ID_GOC = new Set(mauNx.MAU_GOC.map((x) => x.id));
  const MAU_ID_RE = /^(r-[a-f0-9]{8,16}|[a-z]-[a-z0-9-]{2,24})$/;
  let mauNho = null;
  function chuanMau(x) {
    x = x && typeof x === 'object' ? x : {};
    const rieng = (Array.isArray(x.rieng) ? x.rieng : []).filter((m) => m && MAU_ID_RE.test(String(m.id || ''))).slice(0, MAX_MAU_RIENG + ID_GOC.size)
      .map((m) => ({ id: String(m.id), nhom: NHOM_MAU.has(m.nhom) ? m.nhom : 'chung', ten: chuoi(m.ten, 80), nd: chuoi(m.nd, 600), luc: Number(m.luc) || 0 }))
      .filter((m) => m.ten && m.nd);
    const an = (Array.isArray(x.an) ? x.an : []).map(String).filter((id) => ID_GOC.has(id));
    return { rieng, an: Array.from(new Set(an)) };
  }
  async function docMau() {
    if (mauNho) return mauNho;
    let x = null;
    if (!o.USE_DB) x = o.readJsonFile(FILE_MAU);
    else {
      const [r] = await o.db().query('SELECT data FROM cai_dat_web WHERE k = ?', ['kh-mau-nx']);
      try { x = r.length ? JSON.parse(r[0].data) : null; } catch (e) { x = null; }
    }
    mauNho = chuanMau(x);
    return mauNho;
  }
  async function ghiMau(x) {
    x = chuanMau(x);
    if (!o.USE_DB) o.writeJsonFile(FILE_MAU, x);
    else {
      // chu Han / tieng Viet -> \uXXXX (giong lop-hoc.js: khong phu thuoc bang ma cua bang)
      const s2 = JSON.stringify(x).replace(/[\u007f-\uffff]/g, (c) => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4));
      await o.db().query('INSERT INTO cai_dat_web (k, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', ['kh-mau-nx', s2, Date.now()]);
    }
    mauNho = x;
    return x;
  }
  function dsMau(x) {
    const sua = {};
    x.rieng.forEach((m) => { sua[m.id] = m; });
    const an = new Set(x.an);
    const goc = mauNx.MAU_GOC.filter((m) => !an.has(m.id)).map((m) => Object.assign({}, m, sua[m.id] ? { ten: sua[m.id].ten, nd: sua[m.id].nd, nhom: sua[m.id].nhom } : {}, { goc: true, daSua: !!sua[m.id] }));
    const rieng = x.rieng.filter((m) => !ID_GOC.has(m.id)).sort((a, b) => b.luc - a.luc).map((m) => ({ id: m.id, nhom: m.nhom, ten: m.ten, nd: m.nd, goc: false, daSua: false }));
    return { nhom: mauNx.NHOM, mau: rieng.concat(goc), soAn: x.an.length, toiDa: MAX_MAU_RIENG, maxNx: MAX_NX };
  }
  app.get('/api/admin/khoa-hoc/mau-nx', o.requireAdmin, o.asyncRoute(async (req, res) => {
    res.json(dsMau(await docMau()));
  }));
  // Them / sua 1 mau: { id?, nhom, ten, nd }
  app.post('/api/admin/khoa-hoc/mau-nx', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const b = req.body || {};
    const ten = chuoi(b.ten, 80), nd = chuoi(b.nd, 600), nhom = NHOM_MAU.has(b.nhom) ? b.nhom : 'chung';
    if (!ten || !nd) return res.status(400).json({ error: 'Cô ghi tên mẫu và nội dung nhận xét nhé.' });
    const x = await docMau();
    let id = String(b.id || '');
    if (id && !MAU_ID_RE.test(id)) return res.status(400).json({ error: 'Mẫu không hợp lệ.' });
    const rieng = x.rieng.filter((m) => m.id !== id);
    if (!id) {
      if (rieng.filter((m) => !ID_GOC.has(m.id)).length >= MAX_MAU_RIENG) return res.status(400).json({ error: 'Đã đủ ' + MAX_MAU_RIENG + ' mẫu riêng — cô xóa bớt mẫu ít dùng nhé.' });
      id = 'r-' + maMoi(5);
    } else if (!ID_GOC.has(id) && !x.rieng.some((m) => m.id === id)) return res.status(404).json({ error: 'Không tìm thấy mẫu này.' });
    rieng.push({ id, nhom, ten, nd, luc: Date.now() });
    res.json(Object.assign({ ok: true, id }, dsMau(await ghiMau({ rieng, an: x.an }))));
  }));
  // Xoa: mau rieng -> xoa han; mau goc da sua -> ve ban goc; mau goc -> an
  app.delete('/api/admin/khoa-hoc/mau-nx/:id', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const id = String(req.params.id || '');
    const x = await docMau();
    const coSua = x.rieng.some((m) => m.id === id);
    let rieng = x.rieng, an = x.an;
    if (coSua) rieng = x.rieng.filter((m) => m.id !== id);
    else if (ID_GOC.has(id)) an = x.an.concat([id]);
    else return res.status(404).json({ error: 'Không tìm thấy mẫu này.' });
    res.json(Object.assign({ ok: true, veGoc: coSua && ID_GOC.has(id) }, dsMau(await ghiMau({ rieng, an }))));
  }));
  // Hien lai moi mau goc da an
  app.post('/api/admin/khoa-hoc/mau-nx/hien-lai', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const x = await docMau();
    res.json(Object.assign({ ok: true }, dsMau(await ghiMau({ rieng: x.rieng, an: [] }))));
  }));

  /* ── Đề ôn theo bài khóa: trinh soan + xem bai lam + thong ke ── */
  app.get('/api/admin/khoa-hoc/de-on/kho', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const kho = deOn.kho();
    res.json({
      loai: deOn.LOAI, tenLoai: deOn.TEN_LOAI,
      cap: deOn.CAP.filter((cap) => kho[cap]).map((cap) => ({
        cap, ten: TEN_CAP[cap] || cap,
        bai: kho[cap].bai.map((so) => { const m = MUC['/lessons/' + deOn.tienToBai(cap) + so + '.html']; return { so, url: m ? m.url : '', ten: m ? m.ten : '', zh: m ? m.zh : '', khoa: khoaBai(cap, so) }; }),
      })),
    });
  }));
  // Ca cau hoi + dap an cua cac bai khoa da tich (trinh soan tu rut cau, doi cau ngay tren may co)
  app.get('/api/admin/khoa-hoc/de-on/cau', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const k = deOn.kho()[String(req.query.cap || '')];
    if (!k) return res.status(404).json({ error: 'Cấp này chưa có kho câu hỏi.' });
    const ng = new Set(String(req.query.nguon || '').split(',').slice(0, 100));
    const ds = [...k.cau.values()].filter((c) => ng.has(c.khoa)), tr = deOn.trungCua(String(req.query.cap));
    res.json({ cau: ds.map((c) => Object.assign(deOn.choEm(c), { khoa: c.khoa, so: deOn.soCau([c]), dap: deOn.dapAn([c]), cach: (c.da || []).length, trung: tr[c.ma] || [] })) });
  }));
  // Bai lam cua 1 em: tung cau, cau tra loi, dap an, diem may cham
  app.get('/api/admin/khoa-hoc/de-on/bai', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const btId = String(req.query.bt || '');
    const f = ID_RE.test(btId) ? await timBt(btId) : null;
    const n = f && f.it.loai === 'de-on' ? await layNop(btId, String(req.query.hs || '')) : null;
    if (!n || !n.kq) return res.status(404).json({ error: 'Em này chưa nộp đề ôn.' });
    const ds = cauDe(f.it), kq = deOn.cham(ds, n.tl || {}, n.kq.sua);
    res.json({ diem: n.diem, nx: n.nx || '', tt: n.tt, lan: n.kq.lan || 1, cao: n.kq.cao, cuMay: n.kq.cuMay == null ? null : n.kq.cuMay, dung: kq.dung, tong: kq.tong, o: deOn.bangO(ds, n.tl || {}, kq, tuDien(f.it.cap || 'hsk3')) });
  }));
  // Co sua diem tung cau (0 / nua / dung) + nhan xet -> tinh lai diem
  app.post('/api/admin/khoa-hoc/de-on/cham', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const btId = String(req.body?.bt || ''), uid = String(req.body?.hs || '');
    const f = ID_RE.test(btId) ? await timBt(btId) : null;
    const n = f && f.it.loai === 'de-on' ? await layNop(btId, uid) : null;
    if (!n || !n.kq) return res.status(404).json({ error: 'Em này chưa nộp đề ôn.' });
    const ds = cauDe(f.it), vao = req.body?.sua && typeof req.body.sua === 'object' ? req.body.sua : {}, sua = {};
    deOn.oCua(ds).forEach((x) => { const v = Number(vao[x.ma]); if (vao[x.ma] != null && v >= 0 && v <= 1) sua[x.ma] = Math.round(v * 100) / 100; });
    const kq = deOn.cham(ds, n.tl || {}, sua);
    Object.assign(n.kq, { dung: kq.dung, tong: kq.tong, diem: kq.diem, sua, cao: Math.max(n.kq.cao || 0, kq.diem) });
    Object.assign(n, { tt: 'cham', diem: kq.diem, nx: chuoi(req.body?.nx, MAX_NX), chamLuc: Date.now(), tuDong: false });
    await ghiNop(n);
    res.json({ ok: true, diem: kq.diem, dung: kq.dung, tong: kq.tong });
    if (o.thongBao) o.thongBao.daCham(uid, { bt: btId, ten: tenBt(f.it), tt: 'cham', diem: kq.diem, nx: n.nx });
  }));
  // Bai lam ca lop cua 1 de on (co 2026-12-31: "muon xem thay tat ca bai lam cua hoc sinh"):
  // moi cau + cau tra loi cua tung em — em da nop (diem may/co cham) va em dang lam do (cham tam, chua tinh diem).
  app.get('/api/admin/khoa-hoc/de-on/ca-lop', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const btId = String(req.query.bt || '');
    const f = ID_RE.test(btId) ? await timBt(btId) : null;
    if (!f || f.it.loai !== 'de-on') return res.status(404).json({ error: 'Không tìm thấy đề ôn.' });
    const ds = cauDe(f.it), td = tuDien(f.it.cap || 'hsk3');
    const nop = Object.values(await dsNop({ bt: btId })).filter((n) => n.kq);
    const daNop = new Set(nop.map((n) => n.uid));
    let nhap = [];
    if (!o.USE_DB) nhap = Object.values(docFile().nhap).filter((n) => n.bt === btId);
    else {
      const [rows] = await o.db().query('SELECT * FROM kh_nhap WHERE item_id = ?', [btId]);
      nhap = rows.map((r) => { let x = {}; try { x = JSON.parse(r.data) || {}; } catch (e) { x = {}; } return Object.assign(nhapTuDong(r), { tl: x.tl || {} }); });
    }
    nhap = nhap.filter((n) => !n.luyen && !daNop.has(n.uid) && n.so > 0);
    const cau = deOn.oCua(ds).map((x) => ({ ma: x.ma, loai: x.c.loai, hoi: null, mau: null, diem: x.diem }));
    const viTri = {};
    cau.forEach((c, i) => { viTri[c.ma] = i; });
    const em = [];
    const them = (uid, tl, kq, kieu, n) => {
      const bang = deOn.bangO(ds, tl, kq, td), o2 = {};
      bang.forEach((x) => {
        const c = cau[viTri[x.ma]];
        if (c && c.hoi == null) { c.hoi = x.hoi; c.mau = x.mau; }
        if (x.tl) o2[x.ma] = [x.tl, Math.round(x.r * 100) / 100];
      });
      em.push(Object.assign({ hs: uid, kieu, o: o2 }, n));
    };
    nop.forEach((n) => { const kq = deOn.cham(ds, n.tl || {}, n.kq.sua); them(n.uid, n.tl || {}, kq, 'nop', { diem: n.diem, dung: kq.dung, tong: kq.tong, tt: n.tt, muon: !!n.nopLuc && n.nopLuc > hanMs(f.it.han) }); });
    nhap.forEach((n) => { const kq = deOn.cham(ds, n.tl || {}); them(n.uid, n.tl || {}, kq, 'nhap', { so: n.so, tong: n.tong, luc: n.luc }); });
    res.json({ cau, em });
  }));
  // Cau ca lop hay sai (tinh tu bai nop tinh diem)
  app.get('/api/admin/khoa-hoc/de-on/thong-ke', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const btId = String(req.query.bt || '');
    const f = ID_RE.test(btId) ? await timBt(btId) : null;
    if (!f || f.it.loai !== 'de-on') return res.status(404).json({ error: 'Không tìm thấy đề ôn.' });
    const ds = cauDe(f.it);
    const nop = Object.values(await dsNop({ bt: btId })).filter((n) => n.kq);
    res.json(deOn.thongKe(ds, nop.map((n) => ({ tl: n.tl || {}, kq: deOn.cham(ds, n.tl || {}, n.kq.sua), diem: n.diem }))));
  }));

  // Tu vung cua 1 bai (chon chu cho bai chep chu Han)
  app.get('/api/admin/khoa-hoc/tu', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const url = String(req.query.bai || '');
    if (!URL_RE.test(url) || !MUC[url]) return res.status(404).json({ error: 'Không tìm thấy bài.' });
    res.json({ tu: o.tuVungBai(url).slice(0, 120).map((v) => ({ zh: v.zh, py: v.py, vn: v.vn })) });
  }));

  // Phieu dap an cua 1 bai (trinh soan: xem so cau, ten phan, dap an de chon khoang cau)
  app.get('/api/admin/khoa-hoc/phieu', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const url = String(req.query.bai || '');
    if (!URL_RE.test(url) || !MUC[url] || !dsSbt().has(url)) return res.status(404).json({ error: 'Bài này chưa có dữ liệu sách bài tập.' });
    res.json({ cau: phieuBai(url).map((r) => ({ k: r.k, so: r.so, num: r.num, nhom: r.nhom, loai: r.loai, dap: r.dap || '', dien: r.dien })) });
  }));

  // Kiem tra + chuan hoa 1 buoi tu trinh soan cua co
  function chuanBuoi(body, cu) {
    const ngay = String(body?.ngay || '');
    if (!ngayHopLe(ngay)) return { loi: 'Chọn ngày học.' };
    const bai = [];
    (Array.isArray(body?.bai) ? body.bai : []).forEach((u) => {
      u = String(u || '');
      if (URL_RE.test(u) && MUC[u] && bai.indexOf(u) < 0) bai.push(u);
    });
    if (bai.length > MAX_BAI) return { loi: 'Mỗi buổi tối đa ' + MAX_BAI + ' bài.' };
    const ghiChu = chuoi(body?.ghiChu, 2000);
    const tomTat = chuoi(body?.tomTat, MAX_TOM), trongTam = chuoi(body?.trongTam, 800), nhanXet = chuoi(body?.nhanXet, MAX_TOM);
    const vao = Array.isArray(body?.bt) ? body.bt : [];
    if (vao.length > MAX_BT) return { loi: 'Mỗi buổi tối đa ' + MAX_BT + ' bài tập.' };
    const idCu = {};
    ((cu && cu.bt) || []).forEach((it) => { idCu[it.id] = it; });
    const bt = [];
    for (let i = 0; i < vao.length; i++) {
      const x = vao[i] || {};
      const so = 'Bài tập ' + (i + 1) + ': ';
      const loai = String(x.loai || '');
      if (LOAI.indexOf(loai) < 0) return { loi: so + 'chọn loại bài tập.' };
      // giu id cu (bai nop + anh gan theo id); doi loai thi coi la bai moi
      const id = x.id && idCu[x.id] && idCu[x.id].loai === loai ? String(x.id) : maMoi(6);
      const han = ngayHopLe(String(x.han || '')) ? String(x.han) : ngayCong(ngay, 1);
      if (han < ngay) return { loi: so + 'hạn nộp phải từ ngày học trở đi.' };
      const it = { id, loai, han, ghiChu: chuoi(x.ghiChu, 300) };
      const url = String(x.bai || '');
      const coBai = URL_RE.test(url) && !!MUC[url];
      if (loai === 'bai-web' || loai === 'sbt-web') {
        if (!coBai) return { loi: so + 'chọn bài học.' };
        if (loai === 'sbt-web' && !dsSbt().has(url)) return { loi: so + nhanBai(url) + ' chưa có sách bài tập online — chọn loại "Nộp ảnh" để em chụp trang sách giấy nhé.' };
        it.bai = url;
        if (loai === 'bai-web') it.phan = (Array.isArray(x.phan) ? x.phan : []).map(String).filter((p, j, a) => PHAN.indexOf(p) >= 0 && a.indexOf(p) === j);
      } else if (loai === 'sbt-giay') {
        if (!coBai) return { loi: so + 'chọn bài học.' };
        if (!dsSbt().has(url)) return { loi: so + nhanBai(url) + ' chưa có dữ liệu sách bài tập nên chưa làm được phiếu đáp án — chọn loại "Nộp ảnh" nhé.' };
        it.bai = url;
        const soCau = (v) => (v === '' || v == null ? null : Math.round(Number(v)));
        const tu = soCau(x.tu), den = soCau(x.den);
        if ((tu != null && !(tu >= 1 && tu <= 300)) || (den != null && !(den >= 1 && den <= 300))) return { loi: so + 'số câu không hợp lệ.' };
        if (tu != null && den != null && tu > den) return { loi: so + '"từ câu" phải nhỏ hơn hoặc bằng "đến câu".' };
        if (tu != null) it.tu = tu;
        if (den != null) it.den = den;
        it.kemDien = tu == null && den == null ? x.kemDien !== false : !!x.kemDien;
        if (!phieuCua(it).some((r) => r.dap)) return { loi: so + 'không có câu nào chấm được trong khoảng đã chọn (' + khoangCau(it) + ').' };
      } else if (loai === 'de-on') {
        const k = deOn.kho()[String(x.cap || '')];
        if (!k) return { loi: so + 'chọn cấp có kho câu hỏi.' };
        it.cap = String(x.cap);
        it.cau = (Array.isArray(x.cau) ? x.cau : []).map(String).filter((m, j, a) => k.cau.has(m) && a.indexOf(m) === j).slice(0, 150);
        if (!it.cau.length) return { loi: so + 'đề chưa có câu nào — tích bài khóa rồi bấm "Soạn đề" nhé.' };
        const co = new Set(it.cau.map((m) => k.cau.get(m).khoa));
        it.nguon = [...co].sort((a, b) => { const p = a.split('.'), q = b.split('.'); return q[0] - p[0] || p[1] - q[1]; });
      } else {
        if (coBai) it.bai = url;
        if (loai === 'chep-chu') {
          const tu = [];
          (Array.isArray(x.tu) ? x.tu : []).forEach((t) => {
            const zh = chuoi(t && t.zh, 12).replace(/\s+/g, '');
            if (!zh || !/[㐀-鿿]/.test(zh) || tu.some((y) => y.zh === zh)) return;
            tu.push({ zh, py: chuoi(t.py, 40), vn: chuoi(t.vn, 60) });
          });
          if (!tu.length) return { loi: so + 'nhập ít nhất 1 chữ Hán cần chép.' };
          if (tu.length > MAX_TU) return { loi: so + 'tối đa ' + MAX_TU + ' chữ / từ.' };
          it.tu = tu;
          it.dong = Math.max(1, Math.min(10, Math.round(Number(x.dong) || 3)));
        } else {
          it.tieuDe = chuoi(x.tieuDe, 120);
          if (!it.tieuDe) return { loi: so + 'ghi tên bài tập (vd: Sách bài tập trang 12–13).' };
        }
      }
      bt.push(it);
    }
    const kn = (Array.isArray(body?.kn) ? body.kn : []).map(String).filter((k, i, a) => KN.indexOf(k) >= 0 && a.indexOf(k) === i);
    return { ngay, bai, ghiChu, tomTat, trongTam, nhanXet, kn, kt: !!body?.kt, bt };
  }

  app.post('/api/admin/khoa-hoc/buoi', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const lop = String(req.body?.lop || '');
    const st = await o.loadClassState();
    if (!st.classes.some((c) => c.id === lop)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const c = chuanBuoi(req.body, null);
    if (c.loi) return res.status(400).json({ error: c.loi });
    const now = Date.now();
    const b = { id: maMoi(6), lop, ngay: c.ngay, bai: c.bai, ghiChu: c.ghiChu, tomTat: c.tomTat, trongTam: c.trongTam, nhanXet: c.nhanXet, kn: c.kn, kt: c.kt, bt: c.bt, tao: now, sua: now };
    await ghiBuoi(b);
    res.json({ ok: true, id: b.id });
    baoBaiMoi(lop, b.bt);
    if (b.tomTat) baoTongKet(b);
  }));
  // 🔔 hop-thu.js: co vua tong ket buoi hoc (lan dau co tom tat) -> bao ca lop trong Hop thu tren web
  function baoTongKet(b) {
    if (!o.hopThu || !b.tomTat || b.ngay > o.vnDayKey()) return;
    o.loadClassState().then((st) => {
      const ids = Object.keys(st.members).filter((u) => st.members[u].classId === b.lop);
      const p = b.ngay.split('-');
      return o.hopThu.themNhieu(ids, { khoa: 'tk:' + b.id, loai: 'tk', t: '📝 Cô đã tổng kết buổi học ' + (+p[2]) + '/' + (+p[1]), b: b.tomTat, u: '/khoa-hoc' });
    }).catch(() => {});
  }
  // 🔔 thong-bao.js: bao "Bài tập mới" cho ca lop (chi bai moi, chay nen; moi bai tap chi bao 1 lan)
  function baoBaiMoi(lop, ds) {
    if (o.thongBao && ds.length) o.thongBao.baiMoi(lop, ds.map((it) => ({ id: it.id, ten: tenBt(it), han: it.han })), '/khoa-hoc');
  }

  app.post('/api/admin/khoa-hoc/buoi/:id', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const cu = ID_RE.test(String(req.params.id)) ? await layBuoi(String(req.params.id)) : null;
    if (!cu) return res.status(404).json({ error: 'Không tìm thấy buổi học.' });
    const c = chuanBuoi(req.body, cu);
    if (c.loi) return res.status(400).json({ error: c.loi });
    // De on da co em nop: giu nguyen cau hoi (doi cau la sai bai lam cu)
    for (const it of c.bt) {
      const x = it.loai === 'de-on' && cu.bt.find((y) => y.id === it.id);
      if (x && x.cau.join() !== it.cau.join() && Object.values(await dsNop({ bt: it.id })).some((n) => n.kq)) return res.status(409).json({ error: 'Đề ôn này đã có em làm nên không đổi câu hỏi được. Cô giao thêm một đề mới nhé.' });
    }
    const conLai = new Set(c.bt.map((it) => it.id));
    const bo = cu.bt.filter((it) => !conLai.has(it.id)).map((it) => it.id);
    const idCu = new Set(cu.bt.map((it) => it.id));
    const tkCu = cu.tomTat || '';
    Object.assign(cu, { ngay: c.ngay, bai: c.bai, ghiChu: c.ghiChu, tomTat: c.tomTat, trongTam: c.trongTam, nhanXet: c.nhanXet, kn: c.kn, kt: c.kt, bt: c.bt, sua: Date.now() });
    await ghiBuoi(cu);
    await xoaBtHet(bo); // bai tap bi bo: xoa bai nop + anh
    res.json({ ok: true, id: cu.id, boBt: bo.length });
    baoBaiMoi(cu.lop, c.bt.filter((it) => !idCu.has(it.id)));
    if (!tkCu && cu.tomTat) baoTongKet(cu);
  }));

  app.delete('/api/admin/khoa-hoc/buoi/:id', o.requireAdmin, o.asyncRoute(async (req, res) => {
    const cu = ID_RE.test(String(req.params.id)) ? await layBuoi(String(req.params.id)) : null;
    if (!cu) return res.status(404).json({ error: 'Không tìm thấy buổi học.' });
    await xoaBtHet(cu.bt.map((it) => it.id));
    if (!o.USE_DB) {
      const d = docFile();
      d.buoi = d.buoi.filter((b) => b.id !== cu.id);
      ghiFile(d);
    } else {
      await o.db().query('DELETE FROM kh_buoi WHERE id = ?', [cu.id]);
    }
    res.json({ ok: true });
  }));

  return { initTable, donAnhCu };
};
