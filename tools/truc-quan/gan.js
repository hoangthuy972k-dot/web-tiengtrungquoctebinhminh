/* Học trực quan cho MỌI khoá (trừ HSK4 3.0 — khoá đó có tools/hsk4v3/gan.js riêng).
   ------------------------------------------------------------------
   Đọc   tools/truc-quan/<khoa>/bai-N.json          (định dạng: tools/truc-quan/QUY-CACH.md)
   Kiểm  với chính dữ liệu bài public/js/<tiền tố>bai-N-data.js (từ mới, hội thoại, mọi câu đã có)
   Ghi   khối `var trucQuanData = …` vào CUỐI file -data.js đó, giữa hai dòng mốc:
           // ==== trucQuanData — tools/truc-quan/gan.js … ====
           // ==== hết trucQuanData ====
         Chạy lại thì thay đúng khối cũ (idempotent). Công cụ sinh bài của từng khoá ghi đè -data.js
         -> khối mất -> chạy lại lệnh này là có lại. truc-quan.js / lesson-engine.js / app.js tự nhận
         biến trucQuanData — không phải sửa trang bài hay công cụ sinh bài của khoá nào.

   Cách dùng (chạy ở gốc repo):
     node tools/truc-quan/gan.js --kiem                 kiểm mọi bài có JSON, không ghi gì
     node tools/truc-quan/gan.js --kiem hsk3 1          kiểm một bài (hoặc 1-5)
     node tools/truc-quan/gan.js hsk3 1                 kiểm rồi ghi (có lỗi thì không ghi)
     node tools/truc-quan/gan.js                        ghi lại MỌI bài có JSON (sau khi khoá sinh lại -data.js)
     node tools/truc-quan/gan.js --go hsk3 1            gỡ khối trucQuanData khỏi -data.js
   Ghi xong: node tools/stamp-assets.js --that (đóng dấu ?v= mới cho trang bài).            */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', '..');
const PUB = path.join(ROOT, 'public');
const NGUON = __dirname;

// khoá -> tiền tố file (HSK2 2.0 là bai-N-data.js không tiền tố); chuoi = các khoá học trước (để kiểm chữ đã học)
const KHOA = {
  hsk1: { tt: 'hsk1-', ten: 'HSK 1', chuoi: [] },
  hsk2: { tt: '', ten: 'HSK 2', chuoi: ['hsk1'] },
  hsk3: { tt: 'hsk3-', ten: 'HSK 3', chuoi: ['hsk1', 'hsk2'] },
  hsk4: { tt: 'hsk4-', ten: 'HSK 4', chuoi: ['hsk1', 'hsk2', 'hsk3'] },
  hsk5: { tt: 'hsk5-', ten: 'HSK 5', chuoi: ['hsk1', 'hsk2', 'hsk3', 'hsk4'], baiDoc: true },
  hsk6: { tt: 'hsk6-', ten: 'HSK 6', chuoi: ['hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5'], baiDoc: true },
  hsk1v3: { tt: 'hsk1v3-', ten: 'HSK 1 (3.0)', chuoi: [] },
  hsk2v3: { tt: 'hsk2v3-', ten: 'HSK 2 (3.0)', chuoi: ['hsk1v3'] },
  hsk3v3: { tt: 'hsk3v3-', ten: 'HSK 3 (3.0)', chuoi: ['hsk1v3', 'hsk2v3'] },
  yct: { tt: 'yct-', ten: 'YCT', chuoi: [] },
};
const MOC_DAU = '// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/';
const MOC_CUOI = '// ==== hết trucQuanData ====';
const ANH_TOI_DA = 10;        // ảnh riêng của một bài (repo được Hostinger clone — giữ nhẹ)
const ANH_KB = 45;            // webp ≤ 45 KB
const ANH_RONG = 720;         // cạnh dài ≤ 720 px
const GIAY_PHEP = /^(CC0( 1\.0)?|Public domain|PD|CC BY( \d\.\d)?|CC BY-SA( \d\.\d)?|Pixabay License|Pexels License|Unsplash License)$/;

let py = null; // phiên âm câu mới — dùng chung bộ phiên âm của HSK4 (3.0) (pinyin-pro + tu-ghep.json)
function P(zh) {
  if (!py) py = require('../hsk4v3/py');
  return py(zh);
}

const HAN = /[㐀-鿿]/g;
const docJ = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const chuan = (s) => String(s || '').replace(/<[^>]*>/g, '').replace(/[\s，。！？、；：“”‘’「」…—·,.!?;:'"()（）《》\-]/g, '');

// ---------- đọc dữ liệu một bài (var/const đều lấy được) ----------
const BIEN = ['vocabData', 'wuData', 'dialogData', 'trucQuanData', 'matchData', 'fillData', 'sortData', 'mcData', 'listenData',
  'errorFixData', 'speakingData', 'translateData', 'translateDataRev', 'wbData', 'synonymData', 'retellData', 'writingData',
  'situationData', 'registerData', 'listenExamData', 'vocabExtra', 'sgkData', 'hvBridgeData'];
function fileData(khoa, so) { return path.join(PUB, 'js', KHOA[khoa].tt + 'bai-' + so + '-data.js'); }
function boKhoi(s) {
  const i = s.indexOf(MOC_DAU);
  if (i < 0) return s;
  const j = s.indexOf(MOC_CUOI, i);
  if (j < 0) throw new Error('có mốc đầu mà không có mốc cuối trucQuanData');
  return (s.slice(0, i).replace(/\s+$/, '') + '\n' + s.slice(j + MOC_CUOI.length).replace(/^\s+/, '')).replace(/\n+$/, '\n');
}
const cacheBai = {};
function docBai(khoa, so) {
  const k = khoa + ':' + so;
  if (k in cacheBai) return cacheBai[k];
  const f = fileData(khoa, so);
  if (!fs.existsSync(f)) return (cacheBai[k] = null);
  const goc = fs.readFileSync(f, 'utf8');
  const code = goc + '\n;this.__x={' + BIEN.map((n) => n + ':typeof ' + n + "!=='undefined'?" + n + ':undefined').join(',') + '};';
  const ctx = { console: { log() {}, warn() {} } };
  ctx.window = ctx; ctx.self = ctx;
  vm.runInNewContext(code, ctx, { filename: f, timeout: 5000 });
  return (cacheBai[k] = { f, goc, x: ctx.__x });
}
function soBai(khoa) {
  const re = new RegExp('^' + KHOA[khoa].tt.replace(/-/g, '\\-') + 'bai-(\\d+)-data\\.js$');
  return fs.readdirSync(path.join(PUB, 'js')).map((f) => (f.match(re) || [])[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
}

// chữ Hán em đã học đến bài `so` của khoá (khoá trước: cả khoá) — từ mới + lời bài khoá
function chuDaHoc(khoa, so) {
  const chu = new Set();
  const them = (s) => (String(s || '').match(HAN) || []).forEach((c) => chu.add(c));
  const lay = (k, toi) => soBai(k).filter((n) => n <= toi).forEach((n) => {
    const B = docBai(k, n);
    if (!B) return;
    (B.x.vocabData || []).forEach((w) => them(w.zh));
    (B.x.dialogData || []).forEach((d) => (d.lines || []).forEach((l) => them(l.zh)));
  });
  KHOA[khoa].chuoi.forEach((k) => lay(k, 1e9));
  lay(khoa, so);
  return chu;
}

// mọi chuỗi có chữ Hán trong dữ liệu bài (trừ từ mới và trucQuanData) -> để bắt câu lặp
function moiCau(x) {
  const ds = new Map();
  const di = (o, noi) => {
    if (o == null) return;
    if (typeof o === 'string') { const c = chuan(o); if (c.length >= 4 && /[㐀-鿿]/.test(c)) ds.set(c, ds.get(c) || noi); return; }
    if (Array.isArray(o)) { o.forEach((v) => di(v, noi)); return; }
    if (typeof o === 'object') Object.keys(o).forEach((k) => di(o[k], noi));
  };
  BIEN.filter((n) => n !== 'vocabData' && n !== 'trucQuanData').forEach((n) => di(x[n], n));
  return ds;
}

// ---------- ảnh ----------
function coWebp(f) {
  try {
    const b = fs.readFileSync(f), loai = b.toString('ascii', 12, 16);
    if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
    let c = null;
    if (loai === 'VP8X') c = { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    if (loai === 'VP8 ') c = { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    if (loai === 'VP8L') { const n = b.readUInt32LE(21); c = { w: 1 + (n & 0x3fff), h: 1 + ((n >> 14) & 0x3fff) }; }
    if (c) c.kb = b.length / 1024;
    return c;
  } catch (e) { return null; }
}

// ---------- nhân vật (mặt SVG vẽ tay) ----------
const NV = docJ(path.join(NGUON, 'nhan-vat.json'));
function matNV(khoa, x, bao) {
  const ten = typeof x === 'string' ? x : x && x.ten;
  const ma = (x && typeof x === 'object' && x.anh) || (NV[khoa] && NV[khoa][ten]) || (NV.chung && NV.chung[ten]);
  if (!ten) { bao('hoiThoai: thiếu tên người nói'); return null; }
  if (!ma) { bao('hoiThoai: chưa có mặt cho “' + ten + '” — thêm vào tools/truc-quan/nhan-vat.json (mục ' + khoa + ' hoặc chung)'); return { ten, anh: '' }; }
  const src = '/images/nhan-vat/' + ma + '.svg';
  if (!fs.existsSync(path.join(PUB, src))) bao('hoiThoai: thiếu file ' + src + ' (vẽ bằng tools/truc-quan/ve-nhan-vat.js)');
  return { ten, anh: src };
}

// ---------- dựng trucQuanData một bài ----------
function dung(khoa, so) {
  const loi = [], canh = [];
  const bao = (s) => loi.push(khoa + ' bài ' + so + ': ' + s);
  const xem = (s) => canh.push(khoa + ' bài ' + so + ': ' + s);
  const fJ = path.join(NGUON, khoa, 'bai-' + so + '.json');
  const B = docBai(khoa, so);
  if (!B) { bao('không có file ' + path.relative(ROOT, fileData(khoa, so))); return { loi, canh }; }
  if (B.x.trucQuanData && B.goc.indexOf(MOC_DAU) < 0) { bao('file -data.js đã có trucQuanData do công cụ khác sinh — không ghi đè'); return { loi, canh }; }
  let TQ;
  try { TQ = docJ(fJ); } catch (e) { bao('JSON hỏng: ' + e.message); return { loi, canh }; }
  const K = KHOA[khoa];
  const T = B.x.vocabData || [], D = B.x.dialogData || [];
  const tuTheo = {};
  T.forEach((w, i) => { if (!(w.zh in tuTheo)) tuTheo[w.zh] = i; });
  const tuMoi = (zh, noi) => { const i = tuTheo[zh]; if (i == null) bao(noi + ': “' + zh + '” không phải từ mới của bài'); return i == null ? null : T[i]; };
  const DA_HOC = chuDaHoc(khoa, so);
  (TQ.choPhep || []).forEach((w) => (String(w).match(HAN) || []).forEach((c) => DA_HOC.add(c)));
  const CAU_CO = moiCau(B.x);
  const exCua = (w) => {
    const ds = (w.exList || []).map((e) => ({ zh: e.zh, py: e.py, vn: e.vn }));
    if (w.ex_zh && !ds.some((e) => e.zh === w.ex_zh)) ds.unshift({ zh: w.ex_zh, py: w.ex_py, vn: w.ex_vn });
    return ds;
  };
  const exMoi = new Map(); // câu ví dụ có sẵn của mọi từ -> từ
  T.forEach((w) => exCua(w).forEach((e) => { const c = chuan(e.zh); if (!exMoi.has(c)) exMoi.set(c, w.zh); }));
  const chuChuaHoc = (zh) => [...new Set((zh.match(HAN) || []).filter((c) => !DA_HOC.has(c)))];

  // ảnh
  const thuMuc = '/images/truc-quan/' + khoa + '/bai-' + so + '/';
  const anhDung = new Map();
  const hinh = (x, chu, noi) => {
    if (!x) { bao(noi + ': thiếu tên ảnh'); return null; }
    const src = /^\//.test(x) ? x : thuMuc + x + '.webp';
    const co = coWebp(path.join(PUB, src));
    if (!co) bao(noi + ': thiếu ảnh webp ' + src);
    else {
      if (co.kb > ANH_KB + 0.5) bao('ảnh ' + src + ' nặng ' + co.kb.toFixed(1) + ' KB (tối đa ' + ANH_KB + ' KB)');
      if (Math.max(co.w, co.h) > ANH_RONG) bao('ảnh ' + src + ' ' + co.w + '×' + co.h + ' (cạnh dài tối đa ' + ANH_RONG + ' px)');
    }
    anhDung.set(src, true);
    return { src, w: co ? co.w : 720, h: co ? co.h : 540, chu: chu || '' };
  };

  const out = {};
  if (TQ.anhMo) {
    const w = tuMoi(TQ.anhMo.zh, 'anhMo');
    out.anhMo = Object.assign(hinh(TQ.anhMo.anh, '', 'anhMo') || {}, { zh: TQ.anhMo.zh, py: w ? w.py : '', vn: w ? w.vn : '', chu: TQ.anhMo.chu || '' });
    if (!TQ.khoiDong) xem('anhMo chỉ hiện ở 看图配对 (khoiDong) — bài không có khoiDong thì anhMo không hiện');
  }

  if (TQ.khoiDong) {
    const KD = TQ.khoiDong;
    if (K.baiDoc) bao('khoiDong: trang bài ' + K.ten + ' không có mục Khởi động — bỏ khoiDong');
    if (!Array.isArray(KD.mon) || KD.mon.length < 2 || KD.mon.length > 6) bao('khoiDong.mon: cần 2–6 ảnh');
    const vi = (KD.vi || []).map((v) => (typeof v === 'string' ? (() => { const w = tuMoi(v, 'khoiDong.vi'); return { zh: v, py: w ? w.py : '', vn: w ? w.vn : '' }; })() : v));
    const daTen = {};
    out.khoiDong = {
      de: KD.de || '', goiY: KD.goiY || '', nhanTen: KD.nhanTen || '', nhanVi: KD.nhanVi || '', khen: KD.khen || '', vi,
      mon: (KD.mon || []).map((m, i) => {
        const w = tuMoi(m.ten, 'khoiDong ảnh ' + (i + 1));
        if (daTen[m.ten]) bao('khoiDong: “' + m.ten + '” dùng hai lần');
        daTen[m.ten] = 1;
        if (!m.giai) bao('khoiDong ảnh ' + (i + 1) + ': thiếu “giai” (giải thích tiếng Việt)');
        (m.vi || []).forEach((x) => { if (!vi.some((v) => v.zh === x)) bao('khoiDong: vị ' + x + ' không có trong danh sách vi'); });
        return Object.assign(hinh(m.anh, '', 'khoiDong ảnh ' + (i + 1)) || {}, { ten: m.ten, py: w ? w.py : '', vn: w ? w.vn : '', vi: m.vi || [], giai: m.giai || '' });
      }),
    };
    if (!vi.length) { delete out.khoiDong.vi; out.khoiDong.mon.forEach((m) => delete m.vi); }
    ['goiY', 'nhanTen', 'nhanVi', 'khen'].forEach((k) => { if (!out.khoiDong[k]) delete out.khoiDong[k]; });
  }

  if (TQ.capTu) {
    const coThe = {}, dungCau = new Map();
    const RIENG = /riêng/i;
    out.capTu = TQ.capTu.map((c, ci) => {
      const noi = 'cặp ' + (ci + 1);
      if (!Array.isArray(c.tu) || c.tu.length < 1 || c.tu.length > 2) bao(noi + ': “tu” cần 1–2 từ mới');
      if ((c.anh || []).length > 2) bao(noi + ': tối đa 2 ảnh');
      return {
        anh: (c.anh || []).map((a, ai) => hinh(a.anh, a.chu, noi + ' ảnh ' + (ai + 1))).filter(Boolean),
        tu: (c.tu || []).map((zh) => {
          const w = tuMoi(zh, noi);
          if (!w) return { zh };
          if (coThe[zh]) bao(noi + ': từ ' + zh + ' đã có ở cặp ' + coThe[zh]);
          coThe[zh] = ci + 1;
          const cumGoc = {};
          (w.colloFull || []).forEach((x) => { if (x && x.zh) cumGoc[x.zh] = x; });
          const cum = ((c.cum || {})[zh] || []).map((x) => {
            const z = Array.isArray(x) ? x[0] : x;
            const g = cumGoc[z];
            const vn = Array.isArray(x) ? x[1] : g && g.vn;
            if (vn == null) bao(noi + ': cụm “' + z + '” không có trong colloFull của ' + zh + ' (ghi [zh, nghĩa])');
            if (z.indexOf(zh) < 0 && !(zh.length > 1 && z.indexOf(zh.slice(0, 1)) >= 0)) xem(noi + ': cụm “' + z + '” không chứa ' + zh);
            if (/^(我|你|他|她|它|您)(?![们的俩])/.test(z) && z.length > 2) xem(noi + ': cụm “' + z + '” mở đầu bằng đại từ — có phải câu chủ–vị? (chỉ dùng cụm từ)');
            // cụm mới (không lấy từ colloFull của bài) chỉ được dùng chữ đã học
            const cc = g ? [] : chuChuaHoc(z);
            if (cc.length) bao(noi + ': cụm mới “' + z + '” có chữ chưa học: ' + cc.join(' '));
            let p = Array.isArray(x) && x[2] ? x[2] : (g && g.py) || '';
            if (!p) { const p0 = P(z); p = RIENG.test(w.pos) ? p0 : p0.charAt(0).toLowerCase() + p0.slice(1); p = p.replace(/[.。]$/, ''); }
            return { zh: z, py: p, vn: vn || '' };
          });
          const exW = exCua(w);
          const vdNguon = (c.vd || {})[zh] || exW.slice(0, 2).map((e) => e.zh);
          const vd = vdNguon.map((x) => {
            const z = Array.isArray(x) ? x[0] : x, cz = chuan(z);
            let o;
            if (Array.isArray(x)) {
              // câu mới: không trùng câu nào đã có trong bài (ví dụ, hội thoại, bài tập)
              if (exMoi.has(cz)) bao(noi + ': câu mới “' + z + '” trùng ví dụ có sẵn của ' + exMoi.get(cz) + ' — ghi dạng chuỗi nếu là ví dụ của chính từ này');
              else if (CAU_CO.has(cz)) bao(noi + ': câu mới “' + z + '” trùng câu đã có trong ' + CAU_CO.get(cz));
              const cc = chuChuaHoc(z);
              if (cc.length) bao(noi + ': câu “' + z + '” có chữ chưa học: ' + cc.join(' '));
              if (!x[1]) bao(noi + ': câu “' + z + '” thiếu nghĩa');
              o = { zh: z, py: x[2] || P(z), vn: x[1] || '' };
            } else {
              const e = exW.find((v) => chuan(v.zh) === cz);
              if (!e) { bao(noi + ': câu “' + z + '” không có trong ví dụ của ' + zh + ' (câu mới thì ghi [zh, nghĩa])'); o = { zh: z, py: '', vn: '' }; }
              else o = { zh: e.zh, py: e.py || P(e.zh), vn: e.vn || '' };
            }
            if (chuan(z).indexOf(chuan(zh)) < 0) bao(noi + ': câu “' + z + '” không chứa từ ' + zh);
            if (dungCau.has(cz)) bao('câu lặp lại: “' + z + '” (' + dungCau.get(cz) + ' và ' + noi + ')');
            dungCau.set(cz, noi);
            return o;
          });
          return { i: tuTheo[zh], zh, py: w.py, pos: w.pos || '', vn: w.vn, hv: w.hv || '', cum, vd };
        }),
      };
    });
    T.forEach((w) => {
      if (coThe[w.zh]) return;
      if (RIENG.test(w.pos || '')) xem('từ riêng ' + w.zh + ' chưa có thẻ (được phép)');
      else bao('từ ' + w.zh + ' chưa có trong thẻ nào (capTu)');
    });
  }

  if (TQ.hoiThoai) {
    const H = TQ.hoiThoai, h = {};
    if (H.kieu === 'chat') {
      if (K.baiDoc) bao('hoiThoai: bài khoá ' + K.ten + ' là bài đọc — không dùng kiểu chat (chỉ thêm ảnh “anh”)');
      h.kieu = 'chat';
    }
    if (H.nguoi) {
      if (H.nguoi.length !== D.length) bao('hoiThoai.nguoi: bài có ' + D.length + ' đoạn hội thoại, JSON có ' + H.nguoi.length);
      h.nguoi = H.nguoi.map((ds, di) => {
        const d = D[di];
        if (!ds || !ds.length) return null;
        if (d && d.nguoi) xem('hoiThoai.nguoi đoạn ' + (di + 1) + ': bài khoá đã có nhân vật riêng — dùng của bài khoá');
        const toiDa = d ? Math.max.apply(null, (d.lines || []).map((l) => l.sp || 0)) : 0;
        if (ds.length <= toiDa) bao('hoiThoai.nguoi đoạn ' + (di + 1) + ': có người nói sp=' + toiDa + ' mà chỉ ghi ' + ds.length + ' tên');
        return ds.map((x) => matNV(khoa, x, bao));
      });
    }
    if (H.anh) {
      h.anh = H.anh.map((a, di) => (a ? hinh(typeof a === 'string' ? a : a.anh, typeof a === 'string' ? '' : a.chu, 'hoiThoai.anh đoạn ' + (di + 1)) : null));
      if (H.anh.length > D.length) bao('hoiThoai.anh: nhiều hơn số đoạn bài khoá (' + D.length + ')');
    }
    out.hoiThoai = h;
  }

  // nguồn ảnh: mọi ảnh dùng trong bài phải có dòng nguồn; ảnh riêng của bài ≤ 10
  out.nguonAnh = (TQ.nguonAnh || []).map((n) => {
    const src = /^\//.test(n.anh || '') ? n.anh : thuMuc + n.anh + '.webp';
    ['tacPham', 'giayPhep', 'nguon'].forEach((k) => { if (!n[k]) bao('nguonAnh ' + n.anh + ': thiếu ' + k); });
    if (n.giayPhep && !GIAY_PHEP.test(n.giayPhep)) bao('nguonAnh ' + n.anh + ': giấy phép “' + n.giayPhep + '” không nằm trong danh sách cho phép');
    if (/BY/.test(n.giayPhep || '') && !n.tacGia) bao('nguonAnh ' + n.anh + ': CC BY / BY-SA bắt buộc ghi tác giả (tacGia)');
    if (!anhDung.has(src)) xem('nguonAnh ' + n.anh + ': ảnh không dùng ở đâu trong bài');
    return Object.assign({}, n, { anh: src });
  });
  const coNguon = new Set(out.nguonAnh.map((n) => n.anh));
  anhDung.forEach((v, src) => { if (!coNguon.has(src)) bao('ảnh ' + src + ' chưa ghi nguồn trong nguonAnh'); });
  const rieng = [...anhDung.keys()].filter((s) => s.indexOf(thuMuc) === 0).length;
  if (rieng > ANH_TOI_DA) bao('bài có ' + rieng + ' ảnh riêng (tối đa ' + ANH_TOI_DA + ') — dùng lại ảnh, hoặc bỏ ảnh cho từ trừu tượng');
  const thuMucDia = path.join(PUB, thuMuc);
  if (fs.existsSync(thuMucDia)) fs.readdirSync(thuMucDia).forEach((f) => { if (!anhDung.has(thuMuc + f)) xem('ảnh thừa (không dùng): ' + thuMuc + f + ' — xoá đi cho nhẹ repo'); });

  return { loi, canh, B, out };
}

function ghi(khoa, so, R) {
  const f = R.B.f;
  const goc = fs.readFileSync(f, 'utf8');
  const CR = /\r\n/.test(goc);
  const s = boKhoi(goc.replace(/\r\n/g, '\n'));
  const khoi = MOC_DAU + khoa + '/bai-' + so + '.json (đừng sửa tay) ====\n' +
    'var trucQuanData = ' + JSON.stringify(R.out) + ';\n' + MOC_CUOI + '\n';
  const moi = s.replace(/\s*$/, '\n\n') + khoi;
  fs.writeFileSync(f, CR ? moi.replace(/\n/g, '\r\n') : moi);
}
function go(khoa, so) {
  const f = fileData(khoa, so);
  const goc = fs.readFileSync(f, 'utf8'), CR = /\r\n/.test(goc);
  if (goc.indexOf(MOC_DAU) < 0) return false;
  const s = boKhoi(goc.replace(/\r\n/g, '\n'));
  fs.writeFileSync(f, CR ? s.replace(/\n/g, '\r\n') : s);
  return true;
}

// ---------- dòng lệnh ----------
const args = process.argv.slice(2);
const KIEM = args.includes('--kiem'), GO = args.includes('--go');
const vt = args.filter((a) => !/^--/.test(a));
function dsBai(khoa, pham) {
  const co = fs.existsSync(path.join(NGUON, khoa)) ? fs.readdirSync(path.join(NGUON, khoa)).map((f) => (f.match(/^bai-(\d+)\.json$/) || [])[1]).filter(Boolean).map(Number) : [];
  if (!pham) return co.sort((a, b) => a - b);
  const m = String(pham).match(/^(\d+)(?:-(\d+))?$/);
  if (!m) { console.error('Số bài không hợp lệ: ' + pham); process.exit(2); }
  const a = +m[1], b = m[2] ? +m[2] : a;
  return co.filter((n) => n >= a && n <= b).sort((x, y) => x - y).concat(GO ? [a] : []).filter((v, i, ds) => ds.indexOf(v) === i);
}
let viec = [];
if (vt[0]) {
  if (vt[0] === 'hsk4v3') { console.error('HSK4 (3.0) dùng tools/hsk4v3/gan.js (bai-N/truc-quan.json) — xem tools/hsk4v3/QUY-CACH.md'); process.exit(2); }
  if (!KHOA[vt[0]]) { console.error('Khoá không có: ' + vt[0] + ' (có: ' + Object.keys(KHOA).join(', ') + ')'); process.exit(2); }
  viec = dsBai(vt[0], vt[1]).map((n) => [vt[0], n]);
} else {
  Object.keys(KHOA).forEach((k) => dsBai(k).forEach((n) => viec.push([k, n])));
}
if (GO) {
  viec.forEach(([k, n]) => console.log((go(k, n) ? 'Đã gỡ' : 'Không có khối') + ' trucQuanData: ' + path.relative(ROOT, fileData(k, n))));
  process.exit(0);
}
if (!viec.length) { console.log('Không có bài nào (tools/truc-quan/<khoa>/bai-N.json).'); process.exit(0); }
let coLoi = false, daGhi = 0;
viec.forEach(([k, n]) => {
  const R = dung(k, n);
  R.canh.forEach((c) => console.log('  CẦN XEM  ' + c));
  if (R.loi.length) { coLoi = true; R.loi.forEach((l) => console.log('  LỖI      ' + l)); return; }
  if (KIEM) { console.log('OK  ' + k + ' bài ' + n); return; }
  ghi(k, n, R);
  daGhi++;
  console.log('Đã ghi ' + path.relative(ROOT, R.B.f) + ' (trucQuanData)');
});
if (KIEM) console.log(coLoi ? '\nCó lỗi — sửa JSON rồi kiểm lại.' : '\nKhông có lỗi.');
else if (daGhi) console.log('\nNhớ chạy: node tools/stamp-assets.js --that' + (coLoi ? '\n(Bài có lỗi ở trên KHÔNG được ghi.)' : ''));
process.exit(coLoi ? 1 : 0);
