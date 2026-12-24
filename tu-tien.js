// Tu tien Han ngu 修仙 (/tu-tien) — y tuong cua hoc sinh (2026-12-08): "moi lan hoc xong 1 bai la xong 1 cong phap;
// thuoc toan bo tu vung + ngu phap thi cong phap do max cap; moi cong phap max cap tang diem tiem nang;
// du diem thi do kiep len canh gioi moi (lam bai test)".
//
// · CONG PHAP = 1 bai hoc. "Linh ngo" (mo khoa) khi em DA HOC bai do tren web (lam Kiem tra cuoi bai, hoac >= CAN_PHAN phan
//   cua bai) hoac thay co da GIAO bai do cho lop. Bai chua hoc thi khoa — khong ra cau cua bai em chua hoc.
// · TANG 1–9: luyen ngay trong tro ("Tu luyen"). Moi tu cua bai can dung TU_CAN lan (lan 1: chu Han → nghia, lan 2: nghia → chu Han,
//   o 2 luot khac nhau); ngu phap can dung NP_CAN cau KHAC NHAU cua bai (kho cau lop hoc public/js/lop-<cap>.js: dien tu, xep cau,
//   cau dung/sai — rai deu cac diem ngu phap). Tang = floor(9 x tien do); du 100% = VIEN MAN (tang 9), giu mai.
// · TIEM NANG = 10 x so cong phap vien man. Du tiem nang cua canh gioi ke tiep thi duoc DO KIEP: bai test lay tu cac cong phap
//   da vien man (uu tien cong phap moi), co gio moi cau, sai MANG_KIEP cau la that bai. Qua: len canh gioi + SAO_DOT_PHA sao.
//   That bai / bo do: phai tu luyen xong 1 luot roi moi do kiep lai.
// · Khong hien pinyin trong cau hoi (quy tac chung cua cac tro choi). May chu giu dap an va cham (cau-hoi.js).
// Luu: MySQL bang tu_tien (1 dong / hoc sinh, JSON + cot xep hang) hoac file DATA_DIR/tu-tien.json.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const CauHoi = require('./cau-hoi');

const TANG_MAX = 9;
const TU_CAN = 2;            // moi tu can dung 2 lan
const NP_CAN = 15;           // so cau ngu phap khac nhau can dung / cong phap
const SO_CAU = 10;           // cau / luot tu luyen
const SO_TU_LUOT = 6;        // trong do toi da bay nhieu cau tu vung (khi con ca ngu phap)
const MIN_MS = 700;          // tra loi nhanh hon thi khong tinh
const MIN_MS_XEP = 1500;
const PHIEN_MS = 40 * 60 * 1000;
const TIEM_NANG = 10;        // moi cong phap vien man
const MANG_KIEP = 3;         // sai 3 cau la do kiep that bai
const SAO_DOT_PHA = 10;      // thuong sao moi lan dot pha
const CAN_PHAN = 3;          // so phan cua bai phai lam thi tinh la da hoc
// gio moi cau do kiep: dong ho chay tren may em; may chu chi chan truong hop treo qua lau (tinh ca luc em doc loi giai cau truoc)
const GIAY_MC = 20, GIAY_XEP = 45, GIAY_DU = 90;
const NGUON_BO = { tu: 1, hk: 1, noi: 1, dich: 1 }; // tu vung tu ra rieng; doc hieu / noi cum / dich cau khong phai ngu phap

// can = so cong phap vien man can co de do kiep len canh gioi nay
const CANH_GIOI = [
  { ten: 'Phàm nhân', zh: '凡人', can: 0 },
  { ten: 'Luyện Khí', zh: '炼气', can: 1 },
  { ten: 'Trúc Cơ', zh: '筑基', can: 3 },
  { ten: 'Kim Đan', zh: '金丹', can: 6 },
  { ten: 'Nguyên Anh', zh: '元婴', can: 10 },
  { ten: 'Hóa Thần', zh: '化神', can: 15 },
  { ten: 'Luyện Hư', zh: '炼虚', can: 22 },
  { ten: 'Hợp Thể', zh: '合体', can: 30 },
  { ten: 'Đại Thừa', zh: '大乘', can: 40 },
  { ten: 'Độ Kiếp', zh: '渡劫', can: 52 },
  { ten: 'Chân Tiên', zh: '真仙', can: 66 },
  { ten: 'Kim Tiên', zh: '金仙', can: 82 },
  { ten: 'Đại La', zh: '大罗', can: 100 },
  { ten: 'Tiên Đế', zh: '仙帝', can: 125 },
];

function tronMang(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function jsonAscii(o) {
  return JSON.stringify(o).replace(/[\u007f-￿]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
}
function ngan(s, max) {
  s = String(s || '').split(/[;；]/)[0].trim();
  max = max || 46;
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}
function bam(s) {
  let h = 5381;
  s = String(s);
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
// loi giai dai: cat o cuoi cau gan nhat (cau-hoi.js chi giu 300 ky tu, cat ngang giua chu)
function gonLoi(s, max) {
  s = String(s || '').trim();
  max = max || 290;
  if (s.length <= max) return s;
  const dau = s.slice(0, max), vt = Math.max(dau.lastIndexOf('. '), dau.lastIndexOf('。'), dau.lastIndexOf('; '), dau.lastIndexOf('！'), dau.lastIndexOf('? '));
  return vt > max * 0.5 ? dau.slice(0, vt + 1) : dau.slice(0, max - 1) + '…';
}
function soLoi(cg) { return Math.min(15, 9 + 3 * Math.floor((cg - 1) / 4)); } // so cau cua lan do kiep len canh gioi cg

module.exports = function (app, d) {
  const PUBLIC = path.join(__dirname, 'public');
  const FILE = path.join(d.DATA_DIR, 'tu-tien.json');
  const R = '/api/tu-tien';

  /* ---------------- muc luc bai (public/js/data.js) ---------------- */
  let mucLuc = null;
  function mlBai() {
    if (mucLuc) return mucLuc;
    const theoUrl = {}, theoCap = {}, tenCap = {}, thuTuCap = [];
    try {
      const x = vm.runInNewContext(
        fs.readFileSync(path.join(PUBLIC, 'js', 'data.js'), 'utf8') + '\n;({ levels: APP_DATA.levels, lessons: APP_DATA.lessons })', {}, { timeout: 3000 });
      (x.levels || []).forEach((l) => { tenCap[l.id] = l.name; thuTuCap.push(l.id); });
      Object.keys(x.lessons || {}).forEach((lv) => {
        theoCap[lv] = (x.lessons[lv] || []).filter((b) => b && b.fullPageUrl).map((b, i) => {
          theoUrl[b.fullPageUrl] = { u: b.fullPageUrl, lv, i, so: b.number, ten: b.title || '', zh: b.titleHanzi || '' };
          return b.fullPageUrl;
        });
        if (thuTuCap.indexOf(lv) < 0) thuTuCap.push(lv);
      });
    } catch (e) { console.error('Tu tien: khong doc duoc data.js:', e.message); }
    mucLuc = { theoUrl, theoCap, tenCap, thuTuCap: thuTuCap.filter((lv) => (theoCap[lv] || []).length) };
    return mucLuc;
  }

  /* ---------------- tu vung 1 bai (khong trung, co nghia ngan) ---------------- */
  const tuCache = new Map();
  function tuBai(url) {
    if (tuCache.has(url)) return tuCache.get(url);
    const co = {}, ds = [];
    d.tuVungBai(url).forEach((v) => {
      const zh = String(v.zh || '').trim(), nghia = ngan(v.vn);
      if (!zh || !nghia || co[zh]) return;
      co[zh] = 1;
      ds.push({ zh, nghia, py: v.py || '', pos: v.pos || '' });
    });
    tuCache.set(url, ds);
    return ds;
  }

  /* ---------------- kho cau ngu phap 1 bai (public/js/lop-<cap>.js, giu toi da 4 cap trong bo nho) ---------------- */
  const khoCap = new Map(); // lv -> Map(url -> [{ h, c, p, goi, co }])
  // Bo pinyin khoi de bai (giong /game — tro-nha-cau.js): cau co dap an / chu Han kem pinyin thi bo ca cau,
  // ngu canh / goi y con pinyin thi xoa phan pinyin. Loi giai (why) hien sau khi tra loi nen giu nguyen.
  const PY_RIENG = /[āǎēěīǐōǒūǔǖǘǚǜĀǍĒĚĪǏŌǑŪǓ]/;
  const TU_PY = /[A-Za-zÀ-ỹāǎēěīǐōǒūǔǖǘǚǜü']*[āǎēěīǐōǒūǔǖǘǚǜĀǍĒĚĪǏŌǑŪǓ][A-Za-zÀ-ỹāǎēěīǐōǒūǔǖǘǚǜü']*/g;
  const boPy = (s) => (!s || !PY_RIENG.test(s) ? String(s || '') : String(s).replace(TU_PY, '').replace(/[（(]\s*[,·\-–—\s]*[)）]/g, '').replace(/\s{2,}/g, ' ').trim());
  function doiBai(bai) {
    const out = [], daCo = {};
    const them = (h, c, p, goi, coDinh) => {
      if (!c || daCo[h]) return;
      daCo[h] = 1;
      out.push({ h, c, p: String(p || ''), goi: goi || '', coDinh: !!coDinh });
    };
    (bai.mcs || []).forEach((q) => {
      if (!q || NGUON_BO[q.src]) return;
      const opts = (Array.isArray(q.options) ? q.options : []).map((o) => String(o));
      const dung = Number(q.answer);
      if (opts.length < 2 || !opts[dung]) return;
      if (PY_RIENG.test(opts.join(' ') + ' ' + (q.pre || '') + ' ' + (q.post || ''))) return;
      const zh = q.noBlank ? String(q.pre || '') : String(q.pre || '') + '____' + String(q.post || '');
      // ngu canh chi nhac lai lenh ("Chọn từ đúng điền vào chỗ trống.") thi bo
      let ctx = boPy(q.context || q.hint || '');
      if (/^Chọn (từ|đáp án|câu)/i.test(ctx)) ctx = boPy(q.context && q.hint ? q.hint : '');
      them(bam('m|' + zh + '|' + opts[dung]),
        CauHoi.chuan({ lenh: q.noBlank ? 'Chọn đáp án đúng' : 'Chọn từ điền vào chỗ trống', zh, ctx, why: gonLoi(q.why), opts, dung }),
        q.point, q.context && q.hint && ctx !== boPy(q.hint) ? boPy(q.hint).slice(0, 140) : '');
    });
    (bai.sorts || []).forEach((q) => {
      if (!q || !Array.isArray(q.words) || !q.answer) return;
      if (PY_RIENG.test(q.words.join('') + q.answer)) return;
      const c = CauHoi.chuan({ k: 'xep', lenh: 'Xếp các từ thành câu đúng', ctx: boPy(q.context), why: gonLoi(q.why), tu: q.words, dap: q.answer });
      if (!c || c.tu.length < 3) return;
      them(bam('x|' + q.answer), c, q.point, '');
    });
    (bai.judges || []).forEach((q) => {
      if (!q || !q.sentence || PY_RIENG.test(q.sentence)) return;
      const why = gonLoi((q.isCorrect ? '' : (q.fix ? 'Câu đúng: ' + q.fix + ' — ' : '')) + String(q.why || ''));
      them(bam('j|' + q.sentence),
        CauHoi.chuan({ lenh: 'Câu này đúng hay sai ngữ pháp?', zh: q.sentence, ctx: boPy(q.note), why, opts: ['Đúng', 'Sai'], dung: q.isCorrect ? 0 : 1 }),
        q.point, '', true);
    });
    return out;
  }
  function khoNP(url) {
    const b = mlBai().theoUrl[url];
    if (!b) return [];
    let m = khoCap.get(b.lv);
    if (m) { khoCap.delete(b.lv); khoCap.set(b.lv, m); } // vua dung -> xep cuoi (bo cap lau khong dung truoc)
    else {
      m = new Map();
      const f = path.join(PUBLIC, 'js', 'lop-' + b.lv + '.js');
      if (fs.existsSync(f)) {
        try {
          const sb = { window: {} };
          vm.runInNewContext(fs.readFileSync(f, 'utf8'), sb, { timeout: 10000 });
          (((sb.window.LOP_DATA || {})[b.lv]) || []).forEach((bai) => { if (bai && bai.url) m.set(bai.url, doiBai(bai)); });
        } catch (e) { console.error('Tu tien: khong doc duoc kho cau', b.lv, e.message); }
      }
      khoCap.set(b.lv, m);
      if (khoCap.size > 4) khoCap.delete(khoCap.keys().next().value);
    }
    return m.get(url) || [];
  }

  /* ---------------- luu tru ---------------- */
  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS tu_tien (' +
        'user_id VARCHAR(36) PRIMARY KEY, ' +
        'data MEDIUMTEXT NOT NULL, ' +
        'canh_gioi INT NOT NULL DEFAULT 0, ' +
        'vien_man INT NOT NULL DEFAULT 0, ' +
        'tu_vi INT NOT NULL DEFAULT 0, ' +
        'updated_ms BIGINT NOT NULL, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
    // Phong Van Bang "Tuan nay": tu vi kiem duoc trong tuan (tuan = thu Hai 'YYYY-MM-DD' gio VN)
    for (const cot of ['tuan VARCHAR(10) NULL', 'tu_vi_tuan INT NOT NULL DEFAULT 0']) {
      try { await d.db().query('ALTER TABLE tu_tien ADD COLUMN ' + cot); } catch (e) { if (e.code !== 'ER_DUP_FIELDNAME') throw e; }
    }
  }
  // ban ghi: { b: { url: { w: { zh: 1|2 }, g: [ma cau np da dung], vm: ms vien man } }, cg, cgT, nghi, tv, tt: { w: tuan, n: tu vi tuan }, kq: { thu, qua } }
  async function doc(uid) {
    let raw = null;
    if (!d.USE_DB) raw = (d.readJsonFile(FILE) || {})[uid] || null;
    else {
      const [rows] = await d.db().query('SELECT data FROM tu_tien WHERE user_id = ?', [uid]);
      if (rows.length) { try { raw = JSON.parse(rows[0].data); } catch (e) { raw = null; } }
    }
    const r = Object.assign({ b: {}, cg: 0, cgT: 0, nghi: 0, tv: 0 }, raw || {});
    if (!r.b || typeof r.b !== 'object') r.b = {};
    r.cg = Math.max(0, Math.min(CANH_GIOI.length - 1, Math.floor(Number(r.cg) || 0)));
    return r;
  }
  function soVienMan(r) { return Object.keys(r.b).filter((u) => r.b[u] && r.b[u].vm).length; }
  async function ghi(uid, r) {
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      all[uid] = r;
      d.writeJsonFile(FILE, all);
      return;
    }
    await d.db().query(
      'INSERT INTO tu_tien (user_id, data, canh_gioi, vien_man, tu_vi, tuan, tu_vi_tuan, updated_ms) VALUES (?,?,?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE data=VALUES(data), canh_gioi=VALUES(canh_gioi), vien_man=VALUES(vien_man), tu_vi=VALUES(tu_vi), tuan=VALUES(tuan), tu_vi_tuan=VALUES(tu_vi_tuan), updated_ms=VALUES(updated_ms)',
      [uid, jsonAscii(r), r.cg || 0, soVienMan(r), r.tv || 0, (r.tt && r.tt.w) || null, (r.tt && r.tt.n) || 0, Date.now()]
    );
  }
  const khoa = new Map();
  function tuanTu(uid, fn) {
    const truoc = khoa.get(uid) || Promise.resolve();
    const p = truoc.catch(() => {}).then(fn);
    khoa.set(uid, p);
    p.catch(() => {}).then(() => { if (khoa.get(uid) === p) khoa.delete(uid); });
    return p;
  }

  /* ---------------- tien do 1 cong phap ---------------- */
  function tienDo(r, url) {
    const W = tuBai(url), NP = khoNP(url), x = r.b[url] || null;
    const G = Math.min(NP_CAN, NP.length);
    const tong = W.length * TU_CAN + G;
    if (!tong) return null;
    if (x && x.vm) return { tong, co: tong, tang: TANG_MAX, pt: 100, vm: true, tu: { co: W.length, tong: W.length }, np: { co: G, tong: G } };
    const w = (x && x.w) || {}, g = (x && x.g) || [];
    let diemTu = 0, thuoc = 0;
    W.forEach((v) => { const n = Math.min(TU_CAN, w[v.zh] || 0); diemTu += n; if (n >= TU_CAN) thuoc++; });
    const gCo = Math.min(G, g.length);
    const co = diemTu + gCo;
    return {
      tong, co, vm: false,
      tang: Math.min(TANG_MAX - 1, Math.floor((co / tong) * TANG_MAX)),
      pt: Math.min(99, Math.floor((co / tong) * 100)),
      tu: { co: thuoc, tong: W.length }, np: { co: gCo, tong: G },
    };
  }
  // Bai em da hoc tren web / thay co da giao -> cong phap mo
  async function nguonMo(user) {
    const uid = user.id;
    const [pd, st] = await Promise.all([d.loadPartDone([uid]), d.loadClassState()]);
    const lam = (pd && pd[uid]) || {};
    const giao = {};
    const mem = st && st.members ? st.members[uid] : null;
    if (mem) d.baiGiaoLop(st, mem.classId).forEach((u) => { giao[u] = 1; });
    return { lam, giao, mem, st };
  }
  function soPhan(ng, url) { return ng.lam[url] ? Object.keys(ng.lam[url]).length : 0; }
  function daMo(r, ng, url) {
    if (r.b[url]) return true;
    if (ng.giao[url]) return true;
    const p = ng.lam[url];
    return !!(p && (p.final || Object.keys(p).length >= CAN_PHAN));
  }
  function tomTatCp(r, ng, url) {
    const b = mlBai().theoUrl[url], td = tienDo(r, url);
    if (!b || !td) return null;
    const mo = daMo(r, ng, url);
    return {
      u: url, so: b.so, zh: b.zh, ten: b.ten, mo,
      tang: mo ? td.tang : 0, pt: mo ? td.pt : 0, vm: td.vm,
      tu: mo ? td.tu : { co: 0, tong: td.tu.tong }, np: mo ? td.np : { co: 0, tong: td.np.tong },
      lam: mo ? 0 : soPhan(ng, url), giao: !!ng.giao[url],
    };
  }
  function thongTinTu(r) {
    const vmN = soVienMan(r), sau = CANH_GIOI[r.cg + 1] || null;
    return {
      cg: r.cg, vm: vmN, tiemNang: vmN * TIEM_NANG, tuVi: r.tv || 0,
      sau: sau ? { ten: sau.ten, zh: sau.zh, can: sau.can * TIEM_NANG, so: soLoi(r.cg + 1) } : null,
      duocKiep: !!sau && vmN >= sau.can && !r.nghi,
      duDiem: !!sau && vmN >= sau.can,
      nghi: !!r.nghi,
    };
  }

  /* ---------------- ra cau ---------------- */
  const phien = new Map(); // uid -> { id, loai: 'luyen' | 'kiep', u, cau, xong, tao, truoc, ... }
  setInterval(() => {
    const bay = Date.now();
    phien.forEach((p, k) => { if (bay - p.tao > PHIEN_MS) phien.delete(k); });
  }, 5 * 60 * 1000).unref();

  // Tu nhieu cho cau tu vung: tu cua bai nay + cac bai TRUOC trong cung cap (tu em da gap)
  function khoNhieu(url) {
    const ml = mlBai(), b = ml.theoUrl[url];
    let ds = tuBai(url).slice();
    if (b && ds.length < 12) (ml.theoCap[b.lv] || []).slice(Math.max(0, b.i - 3), b.i).forEach((u) => { ds = ds.concat(tuBai(u)); });
    return ds;
  }
  // huong 0: chu Han -> nghia · huong 1: nghia -> chu Han
  function cauTu(v, huong, url) {
    const kho = khoNhieu(url).filter((y) => y.zh !== v.zh && y.nghia !== v.nghia);
    const cungLoai = tronMang(kho.filter((y) => v.pos && y.pos === v.pos));
    const xep = cungLoai.concat(tronMang(kho.filter((y) => !(v.pos && y.pos === v.pos))));
    const nhieu = [], daCo = {};
    xep.forEach((y) => {
      const k = huong ? y.zh : y.nghia;
      if (nhieu.length >= 3 || daCo[k]) return;
      daCo[k] = 1; nhieu.push(k);
    });
    if (nhieu.length < 2) return null;
    const dapAn = huong ? v.zh : v.nghia;
    const opts = tronMang([dapAn].concat(nhieu));
    const c = CauHoi.chuan({
      lenh: huong ? 'Chữ Hán nào có nghĩa này?' : 'Từ này nghĩa là gì?',
      zh: huong ? '' : v.zh, ctx: huong ? v.nghia : '', opts, dung: opts.indexOf(dapAn),
    });
    return c ? { loai: 'tu', hg: huong, zh: v.zh, nghia: v.nghia, py: v.py || '', u: url, c } : null;
  }
  // 1 ban cua cau ngu phap: tron dap an / tron tu (khong trung thu tu dung)
  function cauNP(q, url) {
    const c = Object.assign({}, q.c);
    if (c.k === 'xep') {
      let tu = tronMang(c.tu);
      for (let i = 0; i < 6 && CauHoi.khoaZh(tu.join('')) === CauHoi.khoaZh(c.dap); i++) tu = tronMang(c.tu);
      c.tu = tu;
    } else if (!q.coDinh) {
      const dapAn = c.opts[c.dung];
      c.opts = tronMang(c.opts);
      c.dung = c.opts.indexOf(dapAn);
    }
    return { loai: 'np', h: q.h, u: url, goi: q.goi, c };
  }
  // chon n cau ngu phap rai deu cac diem ngu phap
  function chonNP(ds, n) {
    const nhom = {};
    tronMang(ds).forEach((q) => { (nhom[q.p] = nhom[q.p] || []).push(q); });
    const khoa = tronMang(Object.keys(nhom)), out = [];
    for (let v = 0; out.length < n; v++) {
      let them = 0;
      khoa.forEach((k) => { if (out.length < n && nhom[k][v]) { out.push(nhom[k][v]); them++; } });
      if (!them) break;
    }
    return out;
  }
  function taoLuyen(r, url) {
    const W = tuBai(url), NP = khoNP(url), x = r.b[url] || {};
    const G = Math.min(NP_CAN, NP.length);
    let tu = [], np = [], tinh = true;
    if (x.vm) { // da vien man: on lai, khong tinh tien do
      tinh = false;
      tu = tronMang(W).slice(0, NP.length ? SO_TU_LUOT : SO_CAU).map((v) => cauTu(v, Math.random() < 0.5 ? 1 : 0, url));
      np = chonNP(NP, SO_CAU - tu.length).map((q) => cauNP(q, url));
    } else {
      const w = x.w || {}, gDa = {};
      (x.g || []).forEach((h) => { gDa[h] = 1; });
      const tuCon = tronMang(W.filter((v) => (w[v.zh] || 0) < TU_CAN));
      const npCon = (x.g || []).length >= G ? [] : NP.filter((q) => !gDa[q.h]);
      const canNP = Math.max(0, G - (x.g || []).length);
      const nTu = Math.min(tuCon.length, npCon.length ? SO_TU_LUOT : SO_CAU);
      const nNP = Math.min(npCon.length, canNP, SO_CAU - nTu);
      tu = tuCon.slice(0, Math.min(tuCon.length, SO_CAU - nNP)).map((v) => cauTu(v, (w[v.zh] || 0) >= 1 ? 1 : 0, url));
      np = chonNP(npCon, nNP).map((q) => cauNP(q, url));
    }
    const cau = tronMang(tu.filter(Boolean).concat(np.filter(Boolean)));
    cau.forEach((q) => { q.tinh = tinh; });
    return cau;
  }
  function choHs(q) {
    return Object.assign(CauHoi.choHs(q.c), { loai: q.loai, hg: q.hg || 0, goi: q.goi || '' });
  }
  function giayCua(q) { return q.c.k === 'xep' ? GIAY_XEP : GIAY_MC; }

  /* ---------------- API ---------------- */
  // Tong quan: canh gioi, tiem nang, cac cong phap cua 1 cap
  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const ml = mlBai();
    const [r, ng] = await Promise.all([doc(req.user.id), nguonMo(req.user)]);
    const capDs = ml.thuTuCap.map((lv) => {
      const us = ml.theoCap[lv] || [];
      return { id: lv, ten: ml.tenCap[lv] || lv, tong: us.length, mo: us.filter((u) => daMo(r, ng, u)).length, vm: us.filter((u) => r.b[u] && r.b[u].vm).length };
    });
    let cap = typeof req.query.cap === 'string' && ml.theoCap[req.query.cap] ? req.query.cap : '';
    if (!cap) {
      let on = null;
      try { on = await d.baiOnCua(req.user); } catch (e) { on = null; }
      cap = (on && ml.theoCap[on.cap] && on.cap) || (capDs.slice().sort((a, b) => b.mo - a.mo)[0] || {}).id || ml.thuTuCap[0] || '';
    }
    const cp = (ml.theoCap[cap] || []).map((u) => tomTatCp(r, ng, u)).filter(Boolean);
    res.json(Object.assign(thongTinTu(r), {
      canhGioi: CANH_GIOI.map((c) => ({ ten: c.ten, zh: c.zh, can: c.can * TIEM_NANG })),
      cap, capDs, cp,
      luat: { tuCan: TU_CAN, npCan: NP_CAN, tiemNang: TIEM_NANG, mang: MANG_KIEP, canPhan: CAN_PHAN, sao: SAO_DOT_PHA },
    }));
  }));

  // Bat dau 1 luot tu luyen: { u } -> cau hoi (khong kem dap an)
  app.post(R + '/luyen', d.requireAuth, d.asyncRoute(async (req, res) => {
    const url = String(req.body?.u || '');
    const b = mlBai().theoUrl[url];
    if (!b) return res.status(400).json({ error: 'Không tìm thấy công pháp này.' });
    const [r, ng] = await Promise.all([doc(req.user.id), nguonMo(req.user)]);
    if (!daMo(r, ng, url)) return res.status(403).json({ error: 'Em chưa lĩnh ngộ công pháp này — học bài đó trước nhé.', khoa: true });
    const cau = taoLuyen(r, url);
    if (!cau.length) return res.status(400).json({ error: 'Công pháp này chưa có câu luyện.' });
    const id = Math.random().toString(36).slice(2, 10);
    phien.set(req.user.id, { id, loai: 'luyen', u: url, cau, xong: {}, n: 0, tao: Date.now(), truoc: Date.now() });
    res.json({ id, on: !cau[0].tinh, cau: cau.map(choHs), cp: tomTatCp(r, ng, url) });
  }));

  // Tra loi 1 cau tu luyen: { id, i, chon | xep }
  app.post(R + '/tra-loi', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, p = phien.get(uid);
    if (!p || p.loai !== 'luyen' || p.id !== req.body?.id) return res.status(410).json({ error: 'Lượt tu luyện đã hết hạn — bắt đầu lượt mới nhé.', het: true });
    const i = Math.floor(Number(req.body?.i)), q = p.cau[i];
    if (!q) return res.status(400).json({ error: 'Câu hỏi không hợp lệ.' });
    if (p.xong[i]) return res.status(409).json({ error: 'Câu này em trả lời rồi.' });
    const kq = CauHoi.cham(q.c, req.body);
    if (!kq.hopLe) return res.status(400).json({ error: 'Câu trả lời không hợp lệ.' });
    p.xong[i] = 1; p.n++;
    const bay = Date.now(), cach = bay - p.truoc;
    p.truoc = bay;
    const duGio = cach >= (q.c.k === 'xep' ? MIN_MS_XEP : MIN_MS);
    const het = p.n >= p.cau.length;
    if (het) phien.delete(uid);
    const out = await tuanTu(uid, async () => {
      // luot nay da duoc mo o /luyen (da kiem tra em hoc bai nay) -> khong can doc lai bai da hoc / bai giao moi cau
      const r = await doc(uid), ng = { lam: {}, giao: { [p.u]: 1 } };
      const truoc = tienDo(r, p.u) || { tang: 0, vm: false };
      let doi = false, nhanh = false;
      if (kq.dung && q.tinh) {
        if (!duGio) nhanh = true;
        else {
          const x = r.b[p.u] || (r.b[p.u] = {});
          if (!x.vm) {
            if (q.loai === 'tu') {
              x.w = x.w || {};
              if ((x.w[q.zh] || 0) < TU_CAN) { x.w[q.zh] = (x.w[q.zh] || 0) + 1; doi = true; }
            } else {
              x.g = x.g || [];
              const G = Math.min(NP_CAN, khoNP(p.u).length);
              if (x.g.indexOf(q.h) < 0 && x.g.length < G) { x.g.push(q.h); doi = true; }
            }
            if (doi) {
              r.tv = (r.tv || 0) + 1;
              const w = d.vnWeekKey();
              r.tt = r.tt && r.tt.w === w ? { w, n: (r.tt.n || 0) + 1 } : { w, n: 1 };
              const td = tienDo(r, p.u);
              if (td && td.co >= td.tong) { r.b[p.u] = { vm: bay }; }
            }
          }
        }
      }
      if (het && r.nghi) { r.nghi = 0; doi = true; }
      if (doi) await ghi(uid, r);
      const sau = tienDo(r, p.u) || truoc;
      return Object.assign(thongTinTu(r), {
        cp: tomTatCp(r, ng, p.u), nhanh, tinh: doi && kq.dung,
        lenTang: sau.tang > truoc.tang, vienMan: !!sau.vm && !truoc.vm,
      });
    });
    res.json(Object.assign({
      dung: kq.dung, dap: CauHoi.dapAn(q.c), why: q.c.why || '',
      tu: q.loai === 'tu' ? { zh: q.zh, nghia: q.nghia, py: q.py || '' } : null, xong: het,
    }, out));
  }));

  // Bat dau do kiep
  app.post(R + '/kiep', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    const kq = await tuanTu(uid, async () => {
      const r = await doc(uid);
      const sau = CANH_GIOI[r.cg + 1];
      if (!sau) return { loi: 'Em đã đứng trên đỉnh cao nhất rồi!' };
      const vmN = soVienMan(r);
      if (vmN < sau.can) return { loi: 'Chưa đủ tiềm năng — cần ' + sau.can * TIEM_NANG + ' điểm để độ kiếp lên ' + sau.ten + '.' };
      if (r.nghi) return { loi: 'Em vừa độ kiếp chưa qua — tu luyện xong 1 lượt rồi thử lại nhé.', nghi: true };
      // cong phap moi vien man (tu lan dot pha truoc) ra nhieu hon
      const us = Object.keys(r.b).filter((u) => r.b[u].vm && mlBai().theoUrl[u]);
      const moi = us.filter((u) => r.b[u].vm > (r.cgT || 0)), cu = us.filter((u) => !(r.b[u].vm > (r.cgT || 0)));
      const so = soLoi(r.cg + 1), cau = [], daCo = {};
      for (let lan = 0; cau.length < so && lan < so * 12; lan++) {
        const nhom = moi.length && (!cu.length || Math.random() < 0.6) ? moi : cu.length ? cu : moi;
        const u = nhom[Math.floor(Math.random() * nhom.length)];
        const NP = khoNP(u), W = tuBai(u);
        let q = null;
        if (NP.length && (!W.length || cau.length % 2 === 1)) {
          const x = NP[Math.floor(Math.random() * NP.length)];
          if (!daCo[u + '|' + x.h]) { daCo[u + '|' + x.h] = 1; q = cauNP(x, u); }
        } else if (W.length) {
          const v = W[Math.floor(Math.random() * W.length)];
          if (!daCo[v.zh]) { daCo[v.zh] = 1; q = cauTu(v, Math.random() < 0.5 ? 1 : 0, u); }
        }
        if (q) cau.push(q);
      }
      if (cau.length < Math.min(so, 5)) return { loi: 'Chưa đủ câu để độ kiếp — em báo thầy cô giúp nhé.' };
      r.nghi = 1; // bo do giua chung cung tinh la chua qua
      r.kq = r.kq || { thu: 0, qua: 0 };
      r.kq.thu++;
      await ghi(uid, r);
      const id = Math.random().toString(36).slice(2, 10);
      phien.set(uid, { id, loai: 'kiep', cau, vt: 0, sai: 0, tao: Date.now(), truoc: Date.now(), den: r.cg + 1 });
      return { id, cau: cau.map((q) => Object.assign(choHs(q), { giay: giayCua(q), goi: '' })), mang: MANG_KIEP, den: { cg: r.cg + 1, ten: sau.ten, zh: sau.zh } };
    });
    if (kq.loi) return res.status(400).json({ error: kq.loi, nghi: !!kq.nghi });
    res.json(kq);
  }));

  // Tra loi 1 cau do kiep (theo thu tu): { id, i, chon | xep | het: true }
  app.post(R + '/kiep/tra-loi', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id, p = phien.get(uid);
    if (!p || p.loai !== 'kiep' || p.id !== req.body?.id) return res.status(410).json({ error: 'Lần độ kiếp này đã kết thúc.', het: true });
    const i = Math.floor(Number(req.body?.i)), q = p.cau[i];
    if (!q || i !== p.vt) return res.status(409).json({ error: 'Câu này em trả lời rồi.' });
    const bay = Date.now(), quaGio = bay - p.truoc > (giayCua(q) + GIAY_DU) * 1000;
    let dung = false;
    if (!req.body?.het && !quaGio) {
      const kq = CauHoi.cham(q.c, req.body);
      if (!kq.hopLe) return res.status(400).json({ error: 'Câu trả lời không hợp lệ.' });
      dung = kq.dung;
    }
    p.vt++; p.truoc = bay;
    if (!dung) p.sai++;
    let ket = '';
    if (p.sai >= MANG_KIEP) ket = 'bai';
    else if (p.vt >= p.cau.length) ket = 'qua';
    const out = { dung, quaGio: !dung && (quaGio || !!req.body?.het), dap: CauHoi.dapAn(q.c), why: q.c.why || '', tu: q.loai === 'tu' ? { zh: q.zh, nghia: q.nghia, py: q.py || '' } : null, sai: p.sai, con: MANG_KIEP - p.sai, ket };
    if (ket) {
      phien.delete(uid);
      const them = await tuanTu(uid, async () => {
        const r = await doc(uid);
        let sao = 0;
        if (ket === 'qua' && r.cg + 1 === p.den) {
          r.cg = p.den; r.cgT = bay; r.nghi = 0;
          r.kq = r.kq || { thu: 0, qua: 0 }; r.kq.qua++;
          await ghi(uid, r);
          try {
            const s = await d.loadStar(uid);
            d.rollStarDay(s); d.addStars(s, SAO_DOT_PHA);
            await d.saveStar(uid, s);
            sao = SAO_DOT_PHA;
          } catch (e) { console.error('Tu tien: khong cong duoc sao dot pha:', e.message); }
        }
        return Object.assign(thongTinTu(r), { sao });
      });
      Object.assign(out, them);
    }
    res.json(out);
  }));

  // PHONG VAN BANG 风云榜 (2026-12-09, co giao): ?pham=lop (dong mon — cung lop, ten day du) | web (thien ha — ca web, ten rut gon)
  //   | tuan (tuan nay — tu vi kiem duoc tu thu Hai, ca web). Xep theo canh gioi > so cong phap vien man > tu vi (tuan: tu vi tuan).
  // Tra ve top 20 + dong cua em (hang that, ke ca khi ngoai top) + 'hang' cua em o ca 3 bang de hien o dong phu.
  const TOP_BANG = 20;
  function tuanCua(r) { return r && r.tt && r.tt.w === d.vnWeekKey() ? r.tt.n || 0 : 0; }
  async function dsBang(pham, ids) {
    const tuan = d.vnWeekKey();
    if (!d.USE_DB) {
      const all = d.readJsonFile(FILE) || {};
      return Object.keys(all).filter((k) => !ids || ids.indexOf(k) >= 0).map((k) => {
        const r = all[k] || {};
        return { k, cg: r.cg || 0, vm: Object.keys(r.b || {}).filter((u) => r.b[u] && r.b[u].vm).length, tv: r.tv || 0, tvt: tuanCua(r) };
      });
    }
    const cot = 'SELECT user_id, canh_gioi, vien_man, tu_vi, tuan, tu_vi_tuan FROM tu_tien ';
    let rows = [];
    if (ids) { if (ids.length) [rows] = await d.db().query(cot + 'WHERE user_id IN (?)', [ids]); }
    else if (pham === 'tuan') [rows] = await d.db().query(cot + 'WHERE tuan = ? AND tu_vi_tuan > 0 ORDER BY tu_vi_tuan DESC LIMIT 60', [tuan]);
    else [rows] = await d.db().query(cot + 'WHERE tu_vi > 0 ORDER BY canh_gioi DESC, vien_man DESC, tu_vi DESC LIMIT 60');
    return rows.map((x) => ({ k: x.user_id, cg: x.canh_gioi, vm: x.vien_man, tv: x.tu_vi, tvt: x.tuan === tuan ? x.tu_vi_tuan : 0 }));
  }
  const xepCg = (a, b) => b.cg - a.cg || b.vm - a.vm || b.tv - a.tv;
  const xepTuan = (a, b) => b.tvt - a.tvt || b.cg - a.cg || b.tv - a.tv;
  const bangNho = new Map(); // khoa 'pham|lop' -> { t, ds } — ca web: giu 20 giay cho do nang may chu
  async function bangXep(pham, ids, khoaNho) {
    const nho = bangNho.get(khoaNho);
    if (nho && Date.now() - nho.t < 20000 && pham !== 'lop') return nho.ds;
    const ten = await d.loadUserNames();
    const tuan = pham === 'tuan';
    const ds = (await dsBang(pham, ids)).filter((x) => ten[x.k] && (tuan ? x.tvt > 0 : x.tv > 0)).sort(tuan ? xepTuan : xepCg);
    let hang = 0, truoc = null;
    ds.forEach((x, i) => {
      if (!truoc || (tuan ? truoc.tvt !== x.tvt : xepCg(truoc, x) !== 0)) hang = i + 1;
      x.hang = hang; x.tenDu = String(ten[x.k]); truoc = x;
    });
    bangNho.set(khoaNho, { t: Date.now(), ds });
    if (bangNho.size > 300) bangNho.delete(bangNho.keys().next().value);
    return ds;
  }
  // hang cua em trong 1 bang (ca khi ngoai top 60 cua ca web: dem so ban dung tren)
  async function hangEm(pham, ds, me) {
    const tuan = pham === 'tuan';
    if (tuan ? !me.tvt : !me.tv) return 0;
    const co = ds.find((x) => x.k === me.k);
    if (co) return co.hang;
    const tren = ds.filter((x) => (tuan ? xepTuan(x, me) : xepCg(x, me)) < 0).length;
    if (ds.length < 60 || !d.USE_DB) return tren + 1;
    const [[c]] = tuan
      ? await d.db().query('SELECT COUNT(*) n FROM tu_tien WHERE tuan = ? AND tu_vi_tuan > ?', [d.vnWeekKey(), me.tvt])
      : await d.db().query('SELECT COUNT(*) n FROM tu_tien WHERE canh_gioi > ? OR (canh_gioi = ? AND (vien_man > ? OR (vien_man = ? AND tu_vi > ?)))', [me.cg, me.cg, me.vm, me.vm, me.tv]);
    return (c ? Number(c.n) : 0) + 1;
  }
  app.get(R + '/bang', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    const st = await d.loadClassState();
    const mem = st && st.members ? st.members[uid] : null;
    let tenLop = '', ids = null;
    if (mem) {
      const lop = (st.classes || []).find((c) => c.id === mem.classId);
      tenLop = lop ? lop.name : '';
      ids = Object.keys(st.members).filter((k) => st.members[k].classId === mem.classId);
    }
    let pham = ['lop', 'web', 'tuan'].indexOf(req.query.pham) >= 0 ? req.query.pham : (ids ? 'lop' : 'web');
    if (pham === 'lop' && !ids) pham = 'web';
    const r = await doc(uid);
    const me = { k: uid, cg: r.cg || 0, vm: soVienMan(r), tv: r.tv || 0, tvt: tuanCua(r) };
    const ds = await bangXep(pham, pham === 'lop' ? ids : null, pham + '|' + (pham === 'lop' ? mem.classId : ''));
    const hang = await hangEm(pham, ds, me);
    // 2026-12-09 co giao: hien DU ho ten o ca 3 bang (truoc day Thien ha / Tuan nay rut gon)
    const dong = (x, h) => ({ hang: h, ten: x.tenDu, cg: x.cg, vm: x.vm, tv: x.tv, tvt: x.tvt, laEm: x.k === uid });
    const top = ds.slice(0, TOP_BANG).map((x) => dong(x.k === uid ? Object.assign({}, x, me) : x, x.hang)); // dong cua em: so moi nhat
    if (hang && !top.some((x) => x.laEm)) top.push(dong(Object.assign({}, me, { tenDu: String(req.user.name || 'Em') }), hang));
    const tuanHet = Date.parse(d.vnWeekKey() + 'T00:00:00Z') - d.VN_OFFSET_MS + 7 * 86400000;
    res.json({ pham, coLop: !!ids, tenLop, ds: top, hang, tvTuan: me.tvt, conMs: Math.max(0, tuanHet - Date.now()) });
  }));
  async function kiem(uid) { // tu-kiem.js
    const r = await doc(uid);
    r.tv = 5; r.tt = { w: d.vnWeekKey(), n: 5 };
    await ghi(uid, r); await ghi(uid, r);
    require('./tu-kiem').giong(await doc(uid), r, 'tu vi');
  }
  return { initTable, kiem, _thu: { tienDo, taoLuyen, khoNP, tuBai, CANH_GIOI, soLoi } };
};
