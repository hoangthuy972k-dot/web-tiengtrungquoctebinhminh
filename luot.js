'use strict';
// "Lướt Hán ngữ 刷一刷" (/luot) — 2026-12-27, co giao: muon hoc sinh ngay nao cung vao web, "giong Facebook / TikTok, cai gi
// cung moi lien tuc". Mot dong the dung (cao bang man hinh), vuot len la the moi, khong bao gio het.
// Moi the lay tu CHINH bai em da hoc / duoc giao (d.baiOnCua -> du lieu bai public/js/<bai>-data.js), 7 loai:
//   tu    : tu moi lon + anh (Hoc truc quan / emoji cua bai) — cham de lat pinyin + nghia
//   do    : do nhanh — nhin tu, chon nghia (3 lua chon cung bai; dap an nam trong the, cham ngay tren may)
//   nhai  : cau vi du / cau hoi thoai — nghe roi doc theo
//   chu   : chuyen chu Han — bo thu, cau tao, so net, meo nho (CHI lay vocabData[].hanzi co san, khong tu viet)
//   on    : "Em co nho tu nay khong?" — tu den han on (scores.srs + tu em gui tu may) / tu hay sai; ghi qua NhoTu (nho-tu.js)
//   video : 1 video shadowing (anh + ten) — cham thi mo /shadowing#<id>, khong tu phat YouTube trong dong the
//   meo   : 1 diem ngu phap cua bai (ngu-phap-tab-<cap>.js): cau truc + 1 cau vi du + loi hay sai
// API: GET /api/luot?n=8&da=<id,id…>&truoc=<loai the cuoi>[&cap=<cap>&bai=<url,url>][&on=<zh,zh>]
//   Dang nhap (Bearer): bai = baiOnCua(user); chua dang nhap: cap/bai client gui tu may (hyv_visited_lessons, hyv_last_lesson),
//   khong co thi Bai 1 HSK 1 (3.0). Kho the cua 1 em giu 1 phut trong bo nho.
// Khong luu gi tren may chu (dem "hom nay N the" + sao: client; sao qua POST /api/stars/game co san, tran ngay o server.js).
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const JS_DIR = path.join(__dirname, 'public', 'js');
const BAI_THU = '/lessons/hsk1v3-bai-1.html';
const KHO_MS = 60 * 1000;      // giu kho the cua 1 em 1 phut
const N_MAX = 12;
const DA_MAX = 400;            // so id da xem client gui toi da
const HAN_G = /[㐀-鿿豈-﫿]/g;
const demHan = (s) => (String(s || '').match(HAN_G) || []).length;
const tron = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bam = (s) => crypto.createHash('sha1').update(String(s)).digest('hex').slice(0, 8);
const catNgan = (s, n) => { s = String(s || '').trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; };
const nghiaNgan = (s) => catNgan(String(s || '').split(/[;；]/)[0], 70);
const sandbox = () => ({ window: {}, document: { addEventListener() {}, querySelector() { return null; }, getElementById() { return null; } } });

/* ======================= muc luc bai (public/js/data.js) ======================= */
const ML = (() => {
  const theoUrl = {}, theoCap = {}, tenCap = {};
  try {
    const x = vm.runInNewContext(fs.readFileSync(path.join(JS_DIR, 'data.js'), 'utf8') + '\n;({ levels: APP_DATA.levels, lessons: APP_DATA.lessons })', {}, { timeout: 3000 });
    (x.levels || []).forEach((l) => { tenCap[l.id] = l.name; });
    Object.keys(x.lessons || {}).forEach((lv) => {
      theoCap[lv] = (x.lessons[lv] || []).filter((b) => b && b.fullPageUrl).map((b) => {
        theoUrl[b.fullPageUrl] = { lv, so: b.number, ten: String(b.titleHanzi || b.title || '') };
        return b.fullPageUrl;
      });
    });
  } catch (e) { console.error('Luot: khong doc duoc data.js:', e.message); }
  return { theoUrl, theoCap, tenCap };
})();
const capCua = (u) => (ML.theoUrl[u] ? ML.theoUrl[u].lv : '');
function tenNguon(u) {
  const b = ML.theoUrl[u];
  return b ? 'Bài ' + b.so + ' · ' + (ML.tenCap[b.lv] || b.lv.toUpperCase()) : '';
}
// so cap HSK (de chon video vua suc): hsk1 / hsk1v3 / yct -> 1 … dingshi -> 6
function soCap(lv) {
  if (lv === 'yct') return 1;
  if (lv === 'dingshi') return 6;
  const m = /^hsk(\d)/.exec(lv || '');
  return m ? +m[1] : 1;
}

/* ======================= du lieu 1 bai (chi doc, giu trong bo nho) ======================= */
// { tu: [{ zh, py, vn, hv, pos, em, vd:[cau], hanzi:[...] }], cau: [{ zh, py, vn }], anh: { zh: { src, w, h } } }
const baiCache = new Map();
function baiData(url) {
  if (baiCache.has(url)) return baiCache.get(url);
  let out = { tu: [], cau: [], anh: {} };
  const m = /^\/lessons\/([a-z0-9-]+)\.html$/.exec(String(url || ''));
  const file = m && path.join(JS_DIR, m[1] + '-data.js');
  if (file && fs.existsSync(file)) {
    try {
      const sb = sandbox();
      vm.runInNewContext(fs.readFileSync(file, 'utf8') +
        '\n;this.__tu = typeof vocabData !== "undefined" ? vocabData : null; this.__ht = typeof dialogData !== "undefined" ? dialogData : null;' +
        ' this.__tq = typeof trucQuanData !== "undefined" ? trucQuanData : null;', sb, { timeout: 3000 });
      const s = (x) => String(x == null ? '' : x).trim();
      const tu = (Array.isArray(sb.__tu) ? sb.__tu : []).filter((v) => v && v.zh && v.vn).map((v) => ({
        zh: s(v.zh), py: s(v.py), vn: s(v.vn), hv: s(v.hv), pos: s(v.pos), em: s(v.em).slice(0, 8),
        vd: (Array.isArray(v.exList) && v.exList.length ? v.exList : [{ zh: v.ex_zh, py: v.ex_py, vn: v.ex_vn }])
          .filter((x) => x && x.zh).map((x) => ({ zh: s(x.zh), py: s(x.py), vn: s(x.vn) })),
        hanzi: (Array.isArray(v.hanzi) ? v.hanzi : []).filter((h) => h && h.c),
      }));
      const cau = [];
      (Array.isArray(sb.__ht) ? sb.__ht : []).forEach((sc) => (sc && Array.isArray(sc.lines) ? sc.lines : []).forEach((l) => {
        if (l && l.zh) cau.push({ zh: s(l.zh), py: s(l.py), vn: s(l.vn) });
      }));
      // anh Hoc truc quan: anh khoi dong (ten = tu) + anh cap the tu
      const anh = {};
      const tq = sb.__tq || {};
      const themAnh = (zh, a) => {
        zh = s(zh);
        if (!zh || anh[zh] || !a || !/^\/images\/[\w\-./]+\.(webp|png|jpe?g|svg)$/i.test(String(a.src || ''))) return;
        anh[zh] = { src: String(a.src), w: +a.w || 0, h: +a.h || 0 };
      };
      ((tq.khoiDong && tq.khoiDong.mon) || []).forEach((x) => themAnh(x && x.ten, x));
      (Array.isArray(tq.capTu) ? tq.capTu : []).forEach((c) => {
        const a = c && Array.isArray(c.anh) ? c.anh[0] : null;
        (c && Array.isArray(c.tu) ? c.tu : []).forEach((t) => themAnh(t && t.zh, a));
      });
      out = { tu, cau, anh };
    } catch (e) { out = { tu: [], cau: [], anh: {} }; }
  }
  baiCache.set(url, out);
  return out;
}

// Ngu phap ca cap (ngu-phap-tab-<cap>.js): url -> [diem ngu phap]
const npCache = new Map();
function nguPhapCap(lv) {
  if (npCache.has(lv)) return npCache.get(lv);
  let out = {};
  const file = /^[a-z0-9]+$/.test(String(lv || '')) && path.join(JS_DIR, 'ngu-phap-tab-' + lv + '.js');
  if (file && fs.existsSync(file)) {
    try {
      const sb = { window: {} };
      vm.runInNewContext(fs.readFileSync(file, 'utf8'), sb, { timeout: 8000 });
      const t = sb.window.NGU_PHAP_TAB || {};
      Object.keys(t).forEach((u) => {
        out[u] = (Array.isArray(t[u]) ? t[u] : []).filter((p) => p && p.ten).map((p) => ({
          ten: String(p.ten), cauTruc: (Array.isArray(p.cauTruc) ? p.cauTruc : []).slice(0, 2).map(String),
          giai: catNgan(p.giaiThich, 170),
          vd: (Array.isArray(p.viDu) ? p.viDu : []).filter((v) => v && v.zh).slice(0, 3).map((v) => ({ zh: String(v.zh), py: String(v.py || ''), vn: String(v.vn || '') })),
          loi: (Array.isArray(p.loi) ? p.loi : []).filter((l) => l && l.sai && l.dung).slice(0, 1).map((l) => ({ sai: String(l.sai), dung: String(l.dung) }))[0] || null,
        }));
      });
    } catch (e) { out = {}; }
  }
  npCache.set(lv, out);
  return out;
}

/* ======================= video shadowing ======================= */
const TEN_LOAI_VIDEO = { truyen: 'Truyện kể', hat: 'Bài hát', tho: 'Thơ Đường', phim: 'Phim hoạt hình', 'phat-am': 'Luyện phát âm' };
let SAN_VIDEO = [];
try { SAN_VIDEO = require('./shadowing-bai.json'); } catch (e) { SAN_VIDEO = []; }
// Bai co giao them / sua o /shadowing-soan (shadowing.js: MySQL shadowing_bai hoac DATA_DIR/shadowing.json) — nap lai moi 5 phut
let VIDEO_THEM = [];
function dsVideo() {
  const ma = new Set(VIDEO_THEM.map((b) => b.id));
  return VIDEO_THEM.concat(SAN_VIDEO.filter((b) => !ma.has(b.id)));
}
// "HSK 2–3" -> [2, 3]; "HSK 4+" -> [4, 6]; khong phai cap HSK -> null
function khoangCap(s) {
  const m = /HSK\s*(\d)(?:\s*[–\-]\s*(\d)|(\+))?/.exec(String(s || ''));
  if (!m) return null;
  return [+m[1], m[2] ? +m[2] : m[3] ? 6 : +m[1]];
}
function videoHop(b, n) {
  if (b.loai === 'phat-am') return n <= 3;
  if (b.loai === 'tho') return n >= 3;
  const k = khoangCap(b.cap);
  return !k || (k[0] <= n + 1 && k[1] >= n - 1);
}

/* ======================= tao the ======================= */
// Moi the: { id, k (loai), u (bai), nguon, ...noi dung }
const laTuGon = (v) => v.zh && v.py && v.vn && demHan(v.zh) >= 1 && demHan(v.zh) <= 6 && v.zh.length <= 8;
const cauDung = (x) => { const n = demHan(x.zh); return n >= 3 && n <= 22 && x.py && x.vn && x.vn.length <= 140 && !/[_＿]|\.\.\./.test(x.zh); };

function theTu(v, u, b) {
  const vd = v.vd.find(cauDung) || null;
  return { id: 'tu-' + bam(v.zh), k: 'tu', u, nguon: tenNguon(u), zh: v.zh, py: v.py, vn: v.vn, hv: v.hv, pos: v.pos, em: v.em, hinh: b.anh[v.zh] || null, vd };
}
// 3 lua chon nghia: cung bai truoc, thieu thi lay bai khac trong kho
function theDo(v, u, kho) {
  const da = {}; da[nghiaNgan(v.vn).toLowerCase()] = 1;
  const nhieu = [];
  const cungBai = tron(baiData(u).tu), khac = tron(kho.tuTatCa);
  for (const x of cungBai.concat(khac)) {
    if (nhieu.length >= 2) break;
    const n = nghiaNgan(x.vn), k = n.toLowerCase();
    if (x.zh === v.zh || !n || da[k]) continue;
    da[k] = 1; nhieu.push(n);
  }
  if (nhieu.length < 2) return null;
  const dung = nghiaNgan(v.vn);
  const lua = tron([dung].concat(nhieu));
  return { id: 'do-' + bam(v.zh), k: 'do', u, nguon: tenNguon(u), zh: v.zh, py: v.py, vn: v.vn, hv: v.hv, lua, dap: lua.indexOf(dung) };
}
function theNhai(c, u) {
  return { id: 'nh-' + bam(c.zh), k: 'nhai', u, nguon: tenNguon(u), zh: c.zh, py: c.py, vn: c.vn };
}
function theChu(h, v, u) {
  return {
    id: 'ch-' + bam(h.c), k: 'chu', u, nguon: tenNguon(u), c: String(h.c), p: String(h.p || ''),
    hv: (() => { // Han Viet cua chu trong tu (vd 大家 'đại gia' -> 大 'đại')
      const chs = [...v.zh], hs = v.hv.split(/\s+/).filter(Boolean);
      const j = chs.indexOf(h.c);
      return j >= 0 && hs.length === chs.length ? hs[j] : '';
    })(),
    loai: catNgan(h.type, 40), net: Number(h.st) > 0 ? Number(h.st) : 0, thuTu: catNgan(h.ord, 80), bo: catNgan(h.rad, 60),
    nghia: catNgan(h.mean, 80), meo: catNgan(h.tip, 220), giong: catNgan(h.cf, 80), tuCo: catNgan(h.w, 60),
    tu: { zh: v.zh, py: v.py, vn: nghiaNgan(v.vn) },
  };
}
function theOn(v, u, laSrs) {
  return { id: 'on-' + bam(v.zh), k: 'on', u, nguon: tenNguon(u), zh: v.zh, py: v.py, vn: v.vn, hv: v.hv, tuLich: !!laSrs };
}
function theVideo(b) {
  return {
    id: 'vd-' + bam(b.id), k: 'video', ma: b.id, lk: TEN_LOAI_VIDEO[b.loai] ? b.loai : 'truyen', zh: b.zh, vi: b.vi || '', cap: b.cap || '', kenh: b.kenh || '',
    loai: TEN_LOAI_VIDEO[b.loai] || 'Video', so: (b.cau || []).length, nguon: 'Shadowing video',
  };
}
function theMeo(p, u) {
  const vd = p.vd.find((x) => x.py) || p.vd[0] || null;
  return { id: 'np-' + bam(u + p.ten), k: 'meo', u, nguon: tenNguon(u), ten: p.ten, cauTruc: p.cauTruc, giai: p.giai, vd, loi: p.loi };
}

// Kho the cua 1 bo bai: { tu:[], do:[], nhai:[], chu:[], on:[], video:[], meo:[] }
function taoKho(urls, cap, onZh, sai, batDau) {
  const kho = { tu: [], do: [], nhai: [], chu: [], on: [], video: [], meo: [], tuTatCa: [] };
  const daTu = {}, daCau = {}, daChu = {}, tuTheoZh = {};
  urls.forEach((u) => baiData(u).tu.forEach((v) => { if (laTuGon(v) && !tuTheoZh[v.zh]) { tuTheoZh[v.zh] = { v, u }; kho.tuTatCa.push(v); } }));
  urls.forEach((u) => {
    const b = baiData(u);
    b.tu.forEach((v) => {
      if (laTuGon(v) && !daTu[v.zh]) {
        daTu[v.zh] = 1;
        kho.tu.push(theTu(v, u, b));
        const q = theDo(v, u, kho);
        if (q) kho.do.push(q);
      }
      v.hanzi.forEach((h) => {
        if (!daChu[h.c] && (h.tip || h.rad) && /^[㐀-鿿豈-﫿]$/.test(h.c)) { daChu[h.c] = 1; kho.chu.push(theChu(h, v, u)); }
      });
      v.vd.forEach((x) => { if (cauDung(x) && !daCau[x.zh]) { daCau[x.zh] = 1; kho.nhai.push(theNhai(x, u)); } });
    });
    b.cau.forEach((x) => { if (cauDung(x) && !daCau[x.zh]) { daCau[x.zh] = 1; kho.nhai.push(theNhai(x, u)); } });
    ((nguPhapCap(capCua(u))[u]) || []).forEach((p) => { if (p.vd.length || p.cauTruc.length) kho.meo.push(theMeo(p, u)); });
  });
  // tu den han on (lich on) + tu hay sai truoc; khong co thi on lai tu cac bai em da hoc
  const daOn = {};
  onZh.concat(sai).forEach((zh) => {
    const x = tuTheoZh[zh] || timTu(zh, cap);
    if (x && !daOn[zh]) { daOn[zh] = 1; kho.on.push(theOn(x.v, x.u, true)); }
  });
  kho.onLich = kho.on.length;
  if (kho.on.length < 4 && !batDau) kho.tuTatCa.forEach((v) => { if (!daOn[v.zh]) { daOn[v.zh] = 1; kho.on.push(theOn(v, tuTheoZh[v.zh].u, false)); } });
  const n = soCap(cap);
  kho.video = dsVideo().filter((b) => !b.an && b.vid && videoHop(b, n)).map(theVideo);
  return kho;
}
// Tu trong lich on ma khong nam trong bo bai: tim trong cac bai cung cap
const capTuCache = new Map();
function timTu(zh, cap) {
  if (!cap || !ML.theoCap[cap]) return null;
  if (!capTuCache.has(cap)) {
    const m = {};
    ML.theoCap[cap].forEach((u) => baiData(u).tu.forEach((v) => { if (laTuGon(v) && !m[v.zh]) m[v.zh] = { v, u }; }));
    capTuCache.set(cap, m);
  }
  return capTuCache.get(cap)[zh] || null;
}

/* ======================= chon 1 dot the ======================= */
// Trong so moi loai; video / meo toi da 1 the moi dot. Khong 2 the cung loai lien nhau, khong 2 the cung chu lien nhau.
const TRONG_SO = { tu: 3, do: 3, nhai: 2, chu: 2, on: 2, video: 1, meo: 1.2 };
const TOI_DA_DOT = { video: 1, meo: 1 };
const chuCua = (t) => t.zh || t.c || '';
function chonDot(kho, n, da, truoc) {
  const daXem = new Set(da);
  const ganDay = new Set(da.slice(-30));
  const ra = [], dem = {};
  const dungRoi = new Set();
  let kTruoc = truoc || '', zhTruoc = '';
  for (let i = 0; i < n; i++) {
    const loai = Object.keys(TRONG_SO).filter((k) => k !== kTruoc && kho[k].length && (dem[k] || 0) < (TOI_DA_DOT[k] || 99));
    if (!loai.length) break;
    // uu tien loai con the chua xem
    const conMoi = loai.filter((k) => kho[k].some((t) => !daXem.has(t.id) && !dungRoi.has(t.id)));
    const ds = conMoi.length ? conMoi : loai;
    // loai da ra nhieu trong dot thi giam trong so -> dot nao cung du vi
    const w = (k) => TRONG_SO[k] * (k === 'on' && kho.onLich ? 1.6 : 1) / (1 + 1.5 * (dem[k] || 0));
    let r = Math.random() * ds.reduce((s, k) => s + w(k), 0), k = ds[ds.length - 1];
    for (const x of ds) { r -= w(x); if (r <= 0) { k = x; break; } }
    // the dau tien cua phien: tu moi (lam quen truoc khi do)
    if (i === 0 && !da.length && !truoc && ds.indexOf('tu') >= 0) k = 'tu';
    // the trong loai: chua xem truoc; het thi dung lai the da xem lau roi (khong nam trong 30 the gan nhat)
    let ung = kho[k].filter((t) => !daXem.has(t.id) && !dungRoi.has(t.id) && chuCua(t) !== zhTruoc);
    if (!ung.length) ung = kho[k].filter((t) => !ganDay.has(t.id) && !dungRoi.has(t.id) && chuCua(t) !== zhTruoc);
    if (!ung.length) ung = kho[k].filter((t) => !dungRoi.has(t.id) && chuCua(t) !== zhTruoc);
    if (!ung.length) { i--; dem[k] = 99; continue; }
    // the "on" theo lich + loai khac: lay theo thu tu (tu den han dung truoc); con lai ngau nhien
    const t = k === 'on' ? ung[0] : ung[Math.floor(Math.random() * ung.length)];
    const ban = k === 'do' ? Object.assign({}, t, { lua: tron(t.lua) }) : Object.assign({}, t);
    if (k === 'do') ban.dap = ban.lua.indexOf(nghiaNgan(t.vn));
    ra.push(ban);
    dungRoi.add(t.id);
    dem[k] = (dem[k] || 0) + 1;
    kTruoc = k; zhTruoc = chuCua(t);
  }
  return ra;
}

module.exports = function (app, d) {
  let videoLuc = 0;
  function napVideoThem() { // khong cho: lan nay dung danh sach cu, lan sau co ban moi
    if (Date.now() - videoLuc < 5 * 60 * 1000) return;
    videoLuc = Date.now();
    (async () => {
      if (!d.USE_DB) { const o = d.readJsonFile(path.join(d.DATA_DIR, 'shadowing.json')) || {}; return Object.keys(o).map((k) => o[k]); }
      const [rows] = await d.db().query('SELECT data FROM shadowing_bai');
      return rows.map((r) => { try { return JSON.parse(r.data); } catch (e) { return null; } });
    })().then((ds) => { VIDEO_THEM = (ds || []).filter((b) => b && b.id); }, () => { /* chua co bang: giu danh sach cu */ });
  }
  const LOAI = Object.keys(TRONG_SO);
  const khoNho = new Map(); // khoa -> { luc, kho, nguon }

  // Bo bai cua em: dang nhap -> baiOnCua; khach -> cap/bai tu may gui (kiem tra trong muc luc)
  async function boBai(req) {
    let uid = null, user = null;
    try { uid = d.optionalUserId ? await d.optionalUserId(req) : null; } catch (e) { uid = null; }
    if (uid && d.findUserById) { try { user = await d.findUserById(uid); } catch (e) { user = null; } }
    const q = req.query || {};
    const onMay = String(q.on || '').split(',').map((z) => z.trim()).filter((z) => z && z.length <= 12 && /[㐀-鿿]/.test(z)).slice(0, 30);
    if (user) {
      let on = { urls: [], sai: [], cap: '' };
      try { on = await d.baiOnCua(user); } catch (e) { /* van ra the Bai 1 */ }
      let urls = (on.urls || []).filter((u) => ML.theoUrl[u]);
      let cap = on.cap || (urls[0] && capCua(urls[0])) || '';
      let batDau = false;
      if (!urls.length) {
        cap = ML.theoCap[user.capHoc] ? user.capHoc : ML.theoCap[user.level] ? user.level : 'hsk1v3';
        urls = [(ML.theoCap[cap] || [])[0] || BAI_THU];
        batDau = true;
      }
      // tu den han on trong lich on cua tai khoan (hom nay + ngay mai), tu den han truoc
      let lich = [];
      try {
        const sc = d.loadScoreOf ? await d.loadScoreOf(user.id) : null;
        const srs = (sc && sc.srs) || {};
        const mai = d.vnDayKey(Date.now() + 864e5);
        lich = Object.keys(srs).filter((zh) => srs[zh] && srs[zh].due && srs[zh].due <= mai && (srs[zh].box || 0) >= 1)
          .sort((a, b) => (srs[a].due < srs[b].due ? -1 : srs[a].due > srs[b].due ? 1 : 0)).slice(0, 40);
      } catch (e) { lich = []; }
      const onZh = lich.concat(onMay.filter((z) => lich.indexOf(z) < 0));
      return { khoa: 'u:' + user.id, urls, cap, onZh, sai: (on.sai || []).filter((z) => typeof z === 'string').slice(0, 20), dangNhap: true, batDau };
    }
    const bai = String(q.bai || '').split(',').map((u) => u.trim()).filter((u) => ML.theoUrl[u]).slice(0, 12);
    let cap = ML.theoCap[q.cap] ? String(q.cap) : '';
    let urls = bai.filter((u) => !cap || capCua(u) === cap);
    if (!urls.length) urls = bai;
    let batDau = false;
    if (!urls.length) { urls = [cap ? ML.theoCap[cap][0] : BAI_THU]; batDau = true; }
    if (!cap) cap = capCua(urls[0]);
    return { khoa: 'k:' + cap + ':' + urls.join('|') + ':' + onMay.join('|'), urls, cap, onZh: onMay, sai: [], dangNhap: false, batDau };
  }

  function khoCua(b) {
    const x = khoNho.get(b.khoa);
    if (x && Date.now() - x.luc < KHO_MS) return x.kho;
    const kho = taoKho(b.urls, b.cap, b.onZh, b.sai, b.batDau);
    khoNho.set(b.khoa, { luc: Date.now(), kho });
    if (khoNho.size > 500) { // don bot kho cu
      const han = Date.now() - KHO_MS;
      khoNho.forEach((v, k) => { if (v.luc < han) khoNho.delete(k); });
    }
    return kho;
  }

  app.get('/api/luot', d.asyncRoute(async (req, res) => {
    napVideoThem();
    const q = req.query || {};
    const n = Math.max(1, Math.min(N_MAX, Math.floor(Number(q.n) || 8)));
    const da = String(q.da || '').split(',').map((s) => s.trim()).filter((s) => /^[a-z]{2}-[0-9a-f]{8}$/.test(s)).slice(-DA_MAX);
    const truoc = LOAI.indexOf(q.truoc) >= 0 ? String(q.truoc) : '';
    const b = await boBai(req);
    let kho = khoCua(b);
    let the = chonDot(kho, n, da, truoc);
    if (!the.length) { // bo bai khong co du lieu: lay Bai 1 HSK 1 (3.0)
      kho = taoKho([BAI_THU], 'hsk1v3', [], [], true);
      the = chonDot(kho, n, da, truoc);
    }
    const tongMoi = LOAI.reduce((s, k) => s + kho[k].filter((t) => da.indexOf(t.id) < 0).length, 0);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      the, cap: b.cap, tenCap: ML.tenCap[b.cap] || '', soBai: b.urls.length, dangNhap: b.dangNhap, batDau: b.batDau,
      conMoi: tongMoi, // so the chua xem con lai (het thi may dung lai the cu)
    });
  }));

  return { _thu: { taoKho, chonDot, baiData } };
};
