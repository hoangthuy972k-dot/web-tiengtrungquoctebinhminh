const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');

// Minimal .env loader (no extra dependency) — only sets vars not already
// present in the environment, and never overwrites real env vars.
(function loadDotEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eq = trimmed.indexOf('=');
    if (eq === -1) return;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  });
})();

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const GOOGLE_TTS_API_KEY = process.env.GOOGLE_TTS_API_KEY || '';
// Giong doc va toc do doc doi duoc tu bien moi truong (hPanel), khong phai sua code.
// TTS_VOICE_FALLBACK la giong chac chan chay duoc: neu giong chinh bi tu choi
// (ten sai, chua mo cho khu vuc...) thi thu lai bang giong nay de hoc sinh
// khong mat tieng doc.
const TTS_VOICE = process.env.TTS_VOICE || 'cmn-CN-Wavenet-A';
const TTS_VOICE_FALLBACK = process.env.TTS_VOICE_FALLBACK || 'cmn-CN-Wavenet-A';
const TTS_SPEED = Number(process.env.TTS_SPEED || 0.9);
const AZURE_SPEECH_KEY = process.env.AZURE_SPEECH_KEY || '';
const AZURE_SPEECH_REGION = process.env.AZURE_SPEECH_REGION || '';
// Am thanh bai hoc (/audio/...) khong nam trong git (kho qua nang, Hostinger tai ve khong kip):
// file nao khong co tren may chu thi chuyen huong sang ten mien phu chi chua am thanh.
// (trinh quan ly tep cua Hostinger bat giai nen vao thu muc rieng -> file nam o public_html/audio/audio/...)
const AUDIO_BASE = (process.env.AUDIO_BASE || 'https://amthanh.hihanchinese.online/audio').replace(/\/+$/, '');
const AUDIO_ORIGIN = new URL(AUDIO_BASE).origin; // CSP chi can ten mien
// Anh slide bai giang (bai-giang.js) cung nam o ten mien phu; may thu dat SLIDE_BASE=http://localhost:PORT/slide-thu
const SLIDE_ORIGIN = new URL(process.env.SLIDE_BASE || 'https://amthanh.hihanchinese.online/slide').origin;

app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'blob:', SLIDE_ORIGIN],
        mediaSrc: ["'self'", 'data:', 'blob:', AUDIO_ORIGIN],
        connectSrc: ["'self'", AUDIO_ORIGIN],
      },
    },
  })
);
// Quiz nghieng dau (/nghieng) va tro van dong (/van-dong) nhan dien mat / tay / dang nguoi bang MediaPipe nap tu CDN: rieng hai trang
// nay duoc phep tai script + wasm tu cdn.jsdelivr.net va mo hinh tu storage.googleapis.com.
const CSP_NGHIENG = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "script-src 'self' 'wasm-unsafe-eval' https://cdn.jsdelivr.net",
  "script-src-attr 'none'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob: " + AUDIO_ORIGIN,
  "connect-src 'self' https://cdn.jsdelivr.net https://storage.googleapis.com " + AUDIO_ORIGIN,
  "worker-src 'self' blob:",
].join('; ');
app.use((req, res, next) => {
  if (/^\/(nghieng|van-dong)(\.html)?$/.test(req.path)) res.setHeader('Content-Security-Policy', CSP_NGHIENG);
  next();
});
// Shadowing (/shadowing, /shadowing-soan): rieng hai trang nay duoc nhung trinh phat YouTube va lay anh bia i.ytimg.com.
// /nong-trai: mua Tet hoc sinh bam nghe bai 春风十里报新年 (khung YouTube, public/js/nong-trai-tet-nhac.js) — chi frame-src, khong anh bia.
// Khong tai script nao cua YouTube: dieu khien khung nhung bang postMessage (public/js/shadowing-may.js).
app.use((req, res, next) => {
  if (/^\/shadowing(-soan)?(\.html)?$/.test(req.path)) {
    const c = String(res.getHeader('Content-Security-Policy') || '');
    res.setHeader('Content-Security-Policy', c.replace(/img-src ([^;]*)/, 'img-src $1 https://i.ytimg.com') + ';frame-src https://www.youtube.com');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin'); // YouTube doi biet ten mien nhung, khong co thi bao loi 153
  } else if (/^\/nong-trai(\.html)?$/.test(req.path)) {
    const c = String(res.getHeader('Content-Security-Policy') || '');
    if (c) res.setHeader('Content-Security-Policy', c + ';frame-src https://www.youtube.com');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  }
  next();
});
app.use(compression());
// Yeu cau /api tra 500 -> ghi vao so "Lỗi học sinh gặp" (loi-may.js; khong ghi ten / IP / noi dung)
let loiMay = null;
app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) res.on('finish', () => { if (res.statusCode === 500 && loiMay) loiMay.ghiMayChu(req); });
  next();
});
// Gioi han kich thuoc JSON gui len (ra soat 2026-12-01: truoc day 10 MB cho MOI duong dan, ke ca khong can dang nhap).
// Lon chi cho: cham phat am (ghi am base64), dong bo diem / bai dang lam, trang quan tri. Con lai 1 MB.
const jsonLon = express.json({ limit: '10mb' }), jsonVua = express.json({ limit: '5mb' }), jsonNho = express.json({ limit: '1mb' });
app.use((req, res, next) => {
  const p = req.path;
  if (p === '/api/speech-assess' || p.startsWith('/api/admin/')) return jsonLon(req, res, next);
  if (p === '/api/scores/sync' || p === '/api/resume/sync') return jsonVua(req, res, next);
  return jsonNho(req, res, next);
});
// Phien choi truc tiep tren dien thoai (Che do lop hoc -> /choi)
// (auth: hoc sinh da dang nhap moi duoc tu mo phong on bai voi ban — requireAuth khai bao phia duoi nen goi qua ham boc)
require('./live')(app, { auth: (req, res, next) => requireAuth(req, res, next) });
// Game doi khang 1-1 tren dien thoai (/dk) — phong trong bo nho nhu live.js
require('./doikhang')(app);
// Cache — ba muc:
// 1) HTML, JSON, manifest, robots.txt, sitemap.xml: luon no-cache (van luu tren
//    may nhung moi lan dung phai hoi lai server bang ETag, thuong chi la 304 rat
//    nhe), nen deploy xong mo trang la thay ban moi ngay, khong bao gio dinh ban cu.
// 2) JS/CSS KHONG co ?v= (hoac ?v= khong con khop noi dung file): cung no-cache
//    nhu tren — khong co gi bao dam URL doi khi noi dung doi.
// 3) JS/CSS CO ?v= KHOP voi noi dung file hien tai (xem phienBanHopLe):
//    'public, max-age=31536000, immutable' — dien thoai giu 1 nam va KHONG hoi lai
//    server lan nao nua (bot 1 vong mang cho moi file moi lan mo trang, rat dang ke
//    tren 3G/4G yeu). An toan vi ?v= sinh ra tu NOI DUNG file: noi dung doi -> ?v=
//    trong HTML doi -> URL moi -> trinh duyet tai ban moi; HTML thi luon no-cache
//    nen luon tro dung URL moi. Ai quen chay tools/stamp-assets.js sau khi sua file
//    (trang bai hoc), hoac file bi sua khi server dang chay, thi ?v= cu khong khop
//    -> tra no-cache: khong bao gio "khoa" mot ban sai tren may hoc sinh suot 1 nam.
// Audio/anh thi cache dai 30 ngay vi gan nhu khong bao gio doi.
const REVALIDATE_EXT = new Set(['.html', '.css', '.js', '.json', '.webmanifest', '.txt', '.xml']);
const IMMUTABLE_EXT = new Set(['.js', '.css']);
const CACHE_IMMUTABLE = 'public, max-age=31536000, immutable';

// CDN cua Hostinger (hcdn) phuc vu thang /js/*, /css/*, anh va moi duong dan *.html
// tu lop tinh voi 'Cache-Control: public, max-age=604800' (7 ngay), khoa cache GOM ca
// query string — nen phan Cache-Control cua express.static ben duoi chi co tac dung
// khi chay local. Dieu duy nhat bao dam hoc sinh nhan ban moi la ?v= DOI khi noi dung
// doi: Node gan ?v= vao MOI the <script>/<link> tro toi /js/, /css/, /exam/ trong HTML
// no tra ve ("/", CLEAN_PAGES, ...).
// ?v= = dau NOI DUNG RIENG tung file ('rd' + sha1, giong het tools/stamp-assets.js):
// deploy sua 1 file thi dien thoai chi tai lai dung file do (truoc day ca thu muc chung
// mot ma -> moi lan deploy tai lai ~50 file). File app.js/lop.js/on-hom-nay.js tu nap
// sau (ngu phap tung cap, du lieu bai, idioms.js...) lay ?v= tu window.__assetMap do
// /asset-map phat (Node, no-cache); thieu map thi dung ASSET_VERSION chung (data-av tren
// <html>) — ma chung doi khi BAT KY file js/css/exam/lessons nao doi, nen luon dung.
// Trang bai hoc (public/lessons/*.html) di thang qua CDN, khong qua day: ?v= cua
// chung do tools/stamp-assets.js ghi san vao file (kiem: tools/kiem-stamp.js; server
// canh bao luc khoi dong neu lech).
const stampAssets = require('./tools/stamp-assets');

// Dau noi dung tung file (giong het tools/stamp-assets.js), nho theo mtime+size
const LESSON_SHARED = new Set(stampAssets.SHARED.map((r) => path.join(PUBLIC_DIR, r)));
const dauFileNho = new Map();
function dauFileHienTai(filePath, stat) {
  const k = stat.mtimeMs + ':' + stat.size;
  const c = dauFileNho.get(filePath);
  if (c && c.k === k) return c.v;
  let v = '';
  try { v = stampAssets.dauFile(fs.readFileSync(filePath)); } catch (e) { /* bo qua */ }
  dauFileNho.set(filePath, { k, v });
  return v;
}

// Bang dau cua moi file trong public/js, css, exam, lessons. Quet lai (chi stat, chi bam
// lai file co mtime/size doi) toi da moi TN_KIEM_LAI_MS — production khong bao gio doi
// giua hai lan deploy (deploy = khoi dong lai), local thi sua file la thay sau vai giay.
const TN_THU_MUC = ['js', 'css', 'exam', 'lessons'];
const TN_KIEM_LAI_MS = 3000;
let tnNho = null; // { t, khoa, map, ver, js, etag }
function quetTaiNguyen() {
  const tep = [];
  const duyet = (dir) => {
    let ds;
    try { ds = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
    ds.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)).forEach((d) => {
      const p = path.join(dir, d.name);
      if (d.isDirectory()) return duyet(p);
      if (!/\.(?:js|css|html)$/i.test(d.name)) return;
      let st;
      try { st = fs.statSync(p); } catch (e) { return; }
      tep.push({ url: '/' + path.relative(PUBLIC_DIR, p).split(path.sep).join('/'), fp: p, st });
    });
  };
  TN_THU_MUC.forEach((d) => duyet(path.join(PUBLIC_DIR, d)));
  return tep;
}
function taiNguyen() {
  const now = Date.now();
  if (tnNho && now - tnNho.t < TN_KIEM_LAI_MS) return tnNho;
  const tep = quetTaiNguyen();
  const khoa = tep.map((x) => x.url + ':' + x.st.mtimeMs + ':' + x.st.size).join('|');
  if (tnNho && tnNho.khoa === khoa) { tnNho.t = now; return tnNho; }
  const map = {};
  const conMap = {}; // phan gui cho trinh duyet: chi /js/ va /css/ (file app.js... tu nap)
  const h = crypto.createHash('sha1');
  tep.forEach((x) => {
    const v = dauFileHienTai(x.fp, x.st);
    map[x.url] = v;
    h.update(x.url + '\0' + v + '\0');
    if (/^\/(?:js|css)\//.test(x.url)) conMap[x.url] = v;
  });
  const ver = 'a' + h.digest('hex').slice(0, 10);
  const js = 'window.__assetVersion=' + JSON.stringify(ver) + ';window.__assetMap=' + JSON.stringify(conMap) + ';\n';
  tnNho = { t: now, khoa, map, ver, js, etag: 'W/"' + ver + '"' };
  return tnNho;
}
taiNguyen(); // bam san luc khoi dong (giong truoc day), yeu cau dau tien khong phai cho

// ?v= gan vao 1 URL trong HTML: dau noi dung rieng cua file (nhu tools/stamp-assets.js)
function dauChoUrl(url) {
  const tn = taiNguyen();
  if (tn.map[url]) return tn.map[url];
  try {
    const fp = path.join(PUBLIC_DIR, url);
    const v = dauFileHienTai(fp, fs.statSync(fp));
    if (v) return v;
  } catch (e) { /* file khong co: dung ma chung */ }
  return tn.ver;
}
let dauChungNho = { k: null, v: '' };
function dauChungHienTai() {
  const k = stampAssets.SHARED.map((r) => {
    try { const s = fs.statSync(path.join(PUBLIC_DIR, r)); return s.mtimeMs + ':' + s.size; } catch (e) { return '-'; }
  }).join('|');
  if (k !== dauChungNho.k) dauChungNho = { k, v: stampAssets.dauChung(PUBLIC_DIR) };
  return dauChungNho.v;
}
// ?v= nay co dung la phien ban cua noi dung file dang phuc vu khong? (chi co tac dung khi
// request toi duoc Node — local; production CDN tu dat Cache-Control cho /js, /css)
function phienBanHopLe(v, filePath, stat) {
  if (typeof v !== 'string' || !v) return false;
  // Ma chung (ban cu cua trang da mo / tu nap khi chua co __assetMap)
  if (v === taiNguyen().ver) return true;
  // Ma rieng tung file (Node gan vao HTML, /asset-map, tools/stamp-assets.js)
  if (/^rd[0-9a-f]{10}$/.test(v)) {
    if (LESSON_SHARED.has(filePath) && v === dauChungHienTai()) return true;
    return v === dauFileHienTai(filePath, stat);
  }
  return false;
}

// Trang bai hoc quen dong dau lai (?v= cu -> CDN giu ban cu 7 ngay): bao 1 lan luc khoi dong
setImmediate(() => {
  try {
    const tn = taiNguyen();
    const lech = stampAssets.trangLech(PUBLIC_DIR, (u) => tn.map[u] || null, dauChungHienTai());
    if (lech.length) console.warn('CANH BAO: ' + lech.length + ' trang bai co ?v= cu (chay node tools/stamp-assets.js --that): ' + lech.join(', '));
  } catch (e) { /* bo qua */ }
});

// Hai nut noi (Tro ly AI + Tin nhan) duoc gan vao MOI trang HTML ngay tai may chu,
// nen khong phai sua tung file bai hoc. Bo qua phong thi HSK (/exam/test/) de hoc
// sinh khong hoi AI trong luc thi, va bo qua trang quan tri.
// zalo-noi.js: nut "Hỏi cô qua Zalo" vao cot nut noi (chi hien khi co da dien link o /admin).
const WIDGET_TAGS = '<link rel="stylesheet" href="/css/widgets.css" />\n<script src="/js/widgets.js" defer></script>\n<script src="/js/zalo-noi.js" defer></script>\n' + '<script src="/js/nam-moi.js" defer></script>\n'; // nam-moi.js: dem nguoc + loi chuc Tet Duong lich, tu tat ngoai 31/12–1/1
// Trang lop.html la man hinh chieu len lop — khong gan nut noi cho do roi mat.
const WIDGET_EXCLUDE_RE = /[\\/](exam[\\/]test[\\/]index\.html|admin\.html|lop\.html|choi\.html|quet\.html|nghieng\.html|van-dong\.html|dk\.html|dua\.html|hsk30\.html|thi-lop\.html|tiem\.html|ho-chieu\.html|diem-danh\.html|dd\.html|bai-giang\.html)$/;
// Bao loi tren may hoc sinh (public/js/bao-loi.js -> loi-may.js): chen som trong <head> moi trang, tru trang quan tri
const BAO_LOI_TAG = '<script src="/js/bao-loi.js"></script>\n';
const ASSET_REF_RE = /(<(?:script|link)\b[^>]*?\b(?:src|href)=")(\/(?:js|css|exam)\/[^"?#]+\.(?:js|css))(")/g;

// HTML da xu ly, nho theo file: chi lam lai khi file HTML doi (mtime/size) hoac bat ky
// js/css/exam/lessons nao doi (ma chung ver) — truoc day moi yeu cau doc + regex lai.
const htmlNho = new Map();
// Ban rut gon (tools/gon/gon.js): /js/app.js -> /js/app.gon.js khi dong dau ban gon ghi dung dau
// noi dung file goc hien tai (sha1 12 ky tu); lech / chua co thi tra null -> trang dung file goc.
const gonNho = new Map();
// dau 12 ky tu cua noi dung, CRLF -> LF truoc (giong tools/gon/gon.js)
function dauLF(buf) { return crypto.createHash('sha1').update(Buffer.from(buf.toString('utf8').replace(/\r\n/g, '\n'), 'utf8')).digest('hex').slice(0, 12); }
function banGon(url) {
  const g = url.replace(/\.(js|css)$/, '.gon.$1');
  if (g === url || url.indexOf('.gon.') >= 0) return null;
  try {
    const fp = path.join(PUBLIC_DIR, url), gp = path.join(PUBLIC_DIR, g);
    if (!fs.existsSync(gp)) return null;
    const st = fs.statSync(fp), sg = fs.statSync(gp);
    const k = st.mtimeMs + ':' + st.size + ':' + sg.mtimeMs + ':' + sg.size;
    let c = gonNho.get(url);
    if (!c || c.k !== k) {
      const d = dauLF(fs.readFileSync(fp));
      const dong = Buffer.alloc(30);
      const fd = fs.openSync(gp, 'r');
      try { fs.readSync(fd, dong, 0, 30, 0); } finally { fs.closeSync(fd); }
      c = { k, ok: dong.toString('utf8').startsWith('/*gon:' + d + '*/') };
      gonNho.set(url, c);
    }
    return c.ok ? g : null;
  } catch (e) { return null; }
}
// Goi CSS (tools/gon/gon.js): khoi <!--goi:TEN--> ... <!--/goi--> -> 1 the /css/goi-TEN.css khi dong dau goi
// khop dau cac file le hien tai; lech / chua co goi thi giu nguyen cac the le (chi bo 2 dong danh dau).
const GOI_RE = /<!--goi:([a-z0-9-]+)-->\r?\n?([\s\S]*?)<!--\/goi-->\r?\n?/g;
function dauTep(rel) {
  const fp = path.join(PUBLIC_DIR, rel), st = fs.statSync(fp), k = st.mtimeMs + ':' + st.size;
  let c = gonNho.get('dau:' + rel);
  if (!c || c.k !== k) { c = { k, d: dauLF(fs.readFileSync(fp)) }; gonNho.set('dau:' + rel, c); }
  return c.d;
}
function goiCss(html) {
  return html.replace(GOI_RE, (m, ten, khoi) => {
    try {
      const tep = [...khoi.matchAll(/<link rel="stylesheet" href="\/(css\/[^"?#]+\.css)"/g)].map((x) => x[1]);
      const d = crypto.createHash('sha1').update(tep.map((r) => r + ':' + dauTep(r)).join('\n')).digest('hex').slice(0, 12);
      const gp = path.join(PUBLIC_DIR, 'css', 'goi-' + ten + '.css');
      const dong = Buffer.alloc(40);
      const fd = fs.openSync(gp, 'r');
      try { fs.readSync(fd, dong, 0, 40, 0); } finally { fs.closeSync(fd); }
      if (tep.length && dong.toString('utf8').startsWith('/*goi:' + d + '*/')) return '<link rel="stylesheet" href="/css/goi-' + ten + '.css" />\n';
    } catch (e) { /* chua co goi */ }
    return khoi;
  });
}
function sendVersionedHtml(res, filePath) {
  const tn = taiNguyen();
  const st = fs.statSync(filePath);
  const k = st.mtimeMs + ':' + st.size + ':' + tn.ver;
  let c = htmlNho.get(filePath);
  if (!c || c.k !== k) {
    let html = fs.readFileSync(filePath, 'utf8');
    if (!WIDGET_EXCLUDE_RE.test(filePath) && html.indexOf('/js/widgets.js') === -1 && html.lastIndexOf('</body>') !== -1) {
      const at = html.lastIndexOf('</body>');
      html = html.slice(0, at) + WIDGET_TAGS + html.slice(at);
    }
    if (!/[\\/](admin|offline)\.html$/.test(filePath) && html.indexOf('/js/bao-loi.js') === -1) html = html.replace(/<meta charset="[^"]*"\s*\/?>\r?\n?/i, (m) => m + BAO_LOI_TAG);
    html = html.replace(/<meta[^>]*\bdata-chi-tep\b[^>]*>\n?/g, ''); // the chi danh cho khi CDN phuc vu thang file .html (vd admin.html -> /bao-cao)
    if (html.indexOf('<!--goi:') >= 0) html = goiCss(html);
    html = html.replace(ASSET_REF_RE, (m, before, url, after) => { const u = banGon(url) || url; return before + u + '?v=' + dauChoUrl(u) + after; });
    html = html.replace(/<html\b/i, '<html data-av="' + tn.ver + '"'); // ma chung cho file tu nap khi khong co /asset-map
    c = { k, html, etag: 'W/"' + crypto.createHash('sha1').update(html).digest('base64').slice(0, 27) + '"' };
    htmlNho.set(filePath, c);
  }
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('X-Asset-Version', tn.ver);
  res.setHeader('ETag', c.etag);
  res.type('html').send(c.html);
}

// Bang ?v= cho file JS tu nap (ngu phap tung cap, du lieu bai, idioms...): duong dan KHONG
// duoi file nen hcdn chuyen ve Node (khong cache 7 ngay o edge nhu /js/*), no-cache + ETag
// -> moi lan mo trang chi la 1 lan hoi lai 304 rat nhe.
app.get('/asset-map', (req, res) => {
  const tn = taiNguyen();
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('ETag', tn.etag);
  res.type('application/javascript; charset=utf-8').send(tn.js);
});

// CDN cua Hostinger phuc vu thang cac duong dan co duoi .html nen chung khong di
// qua day, khong duoc dong dau ?v= va trinh duyet giu mai ban CSS/JS cu. Cac trang
// dung thuong xuyen co them duong dan khong duoi file de luon qua Node.
const CLEAN_PAGES = { '/lop': 'lop.html', '/choi': 'choi.html', '/quet': 'quet.html', '/nghieng': 'nghieng.html', '/van-dong': 'van-dong.html', '/dk': 'dk.html', '/dua': 'dua.html','/game': 'game.html', '/bao-cao': 'admin.html', '/admin': 'admin.html', '/hsk30': 'hsk30.html', '/nong-trai': 'nong-trai.html', '/truyen': 'truyen.html', '/shadowing': 'shadowing.html', '/shadowing-soan': 'shadowing-soan.html', '/the-chu': 'the-chu.html', '/moi-ngay': 'moi-ngay.html', '/dau': 'dau.html', '/thu-thach-lop': 'thu-thach-lop.html', '/khoa-hoc': 'khoa-hoc.html', '/tu-hom-nay': 'tu-hom-nay.html', '/tu-tien': 'tu-tien.html', '/tiem': 'tiem.html', '/ho-chieu': 'ho-chieu.html', '/thi-lop': 'thi-lop.html', '/xep-trinh-do': 'xep-trinh-do.html', '/vui-hoc': 'vui-hoc.html', '/giai-dau': 'giai-dau.html', '/so-tu': 'so-tu.html', '/diem-danh': 'diem-danh.html', '/dd': 'dd.html', '/lop-hoc': 'lop-hoc.html', '/thiep-tet': 'thiep-tet.html', '/bai-tet': 'bai-tet.html', '/thi': 'exam/test/index.html', '/luot': 'luot.html', '/bang-tin': 'bang-tin.html', '/cay-chuc': 'cay-chuc.html', '/ban-lop': 'ban-lop.html', '/tai-khoan': 'tai-khoan.html', '/tham-tu': 'tham-tu.html', '/mat-that': 'mat-that.html', '/ten-han': 'ten-han.html', '/ca-lop': 'ca-lop.html', '/bai-giang': 'bai-giang.html', '/nhat-ky': 'nhat-ky.html' };

// Trang Phat am da bo: ai con giu duong dan cu thi dua ve trang chu
app.get(['/phat-am', '/phat-am.html'], (req, res) => res.redirect(301, '/'));

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  let p;
  try { p = decodeURIComponent(req.path); } catch (e) { return res.status(400).send('Bad request'); }
  if (CLEAN_PAGES[p]) {
    const f = path.join(PUBLIC_DIR, CLEAN_PAGES[p]);
    if (fs.existsSync(f)) return sendVersionedHtml(res, f);
  }
  if (p.endsWith('/')) p += 'index.html';
  if (!p.endsWith('.html')) return next();
  const filePath = path.join(PUBLIC_DIR, p);
  if (!filePath.startsWith(PUBLIC_DIR) || !fs.existsSync(filePath)) return next();
  sendVersionedHtml(res, filePath);
});

app.use(
  express.static(PUBLIC_DIR, {
    extensions: ['html'],
    etag: true,
    lastModified: true,
    setHeaders(res, filePath, stat) {
      const ext = path.extname(filePath).toLowerCase();
      if (IMMUTABLE_EXT.has(ext) && res.req && phienBanHopLe(res.req.query.v, filePath, stat)) {
        res.setHeader('Cache-Control', CACHE_IMMUTABLE);
      } else if (REVALIDATE_EXT.has(ext)) {
        res.setHeader('Cache-Control', 'no-cache');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=2592000');
      }
    },
  })
);

// Am thanh khong co tren may chu (da tach khoi git) -> lay tu ten mien phu AUDIO_BASE
app.use('/audio', (req, res) => {
  // 301 + cache 1 ngay: lan sau trinh duyet (va CDN) di thang toi ten mien am thanh, khong
  // ton them mot vong qua Node. lesson-engine.js / app.js da tro thang toi do (AUDIO_HOST).
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.redirect(301, AUDIO_BASE + '/audio' + req.url);
});

// Simple content API so lesson/vocab data can later move server-side
// without changing the frontend contract.
app.get('/api/health', asyncRoute(async (req, res) => {
  // storage + so luong tai khoan/phien (khong co du lieu ca nhan) — de kiem
  // tra nhanh production dang luu vao MySQL hay file JSON (file JSON bi xoa
  // moi lan deploy lai tu GitHub nen phien dang nhap se mat).
  let users = 0, sessions = 0, storage = USE_DB ? 'mysql' : 'json';
  try {
    if (USE_DB) {
      const [[u]] = await dbPool.query('SELECT COUNT(*) AS c FROM users');
      const [[s]] = await dbPool.query('SELECT COUNT(*) AS c FROM sessions');
      users = u.c; sessions = s.c;
    } else {
      users = (readJsonFile(USERS_FILE) || []).length;
      sessions = Object.keys(readJsonFile(SESSIONS_FILE) || {}).length;
    }
  } catch (err) {
    storage = storage + '-error:' + err.code;
  }
  res.json({ status: 'ok', time: new Date().toISOString(), storage, coTaiKhoan: users > 0, coPhien: sessions > 0 });
}));

// ══════════════════════════════════════════════════════════════════
// Tai khoan hoc sinh THAT + Bang xep hang — luu vao file JSON tren
// server (khong co database rieng, day la giai phap don gian nhat
// khong can them dependency). KHONG chua du lieu gia — bang xep hang
// chi hien thi hoc sinh da that su dang ky va nop diem.
// ══════════════════════════════════════════════════════════════════
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(__dirname, 'data'); // DATA_DIR: chi dung cho may thu song song (moi may 1 thu muc rieng)
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const SCORES_FILE = path.join(DATA_DIR, 'scores.json');
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}
function readJsonFile(file) {
  let txt;
  try { txt = fs.readFileSync(file, 'utf8'); } catch (e) { return null; } // chua co file
  try {
    return JSON.parse(txt);
  } catch (e) {
    // File hong (vd may tat giua luc ghi): sao luu lai truoc khi lan ghi sau thay bang du lieu moi
    try { fs.copyFileSync(file, file + '.hong-' + Date.now()); console.error('File JSON hong, da sao luu:', path.basename(file)); } catch (x) { /* bo qua */ }
    return null;
  }
}
function writeJsonFile(file, data) {
  ensureDataDir();
  // Ghi ra file tam roi doi ten: may tat giua chung khong de lai file cut nua chung
  const tam = file + '.tmp-' + process.pid;
  fs.writeFileSync(tam, JSON.stringify(data), 'utf8');
  fs.renameSync(tam, file);
}

// ── Tai khoan hoc sinh + diem so: MySQL khi co cau hinh (production tren
// Hostinger, du lieu song song voi ma nguon nen KHONG mat khi deploy lai),
// hoac file JSON khi chay local (khong can cai MySQL de dev). Ca hai duong
// deu di qua cung 4 ham loadUsers/saveUsers/loadScores/saveScores ben duoi
// nen phan con lai cua server khong can biet dang dung backend nao.
const USE_DB = !!process.env.DB_HOST;
let dbPool = null;
// tu-kiem.js (nut "Kiem tra may chu"): trong luc thu, cau lenh chay tren ket noi dang giao dich roi huy; binh thuong = dbPool
const kiemDb = new (require('async_hooks').AsyncLocalStorage)();
const dbNay = () => kiemDb.getStore() || dbPool;
if (USE_DB) {
  const mysql = require('mysql2/promise');
  dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 5,
  });
}

async function initDb() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS users (' +
      'id VARCHAR(36) PRIMARY KEY, ' +
      'name VARCHAR(255) NOT NULL, ' +
      'email VARCHAR(255) NOT NULL UNIQUE, ' +
      'level VARCHAR(32) NOT NULL, ' +
      'password_salt VARCHAR(64) NOT NULL, ' +
      'password_hash VARCHAR(255) NOT NULL, ' +
      'created_at DATETIME NOT NULL' +
    ')'
  );
  // Moi lan dang nhap tao 1 session RIENG thay vi ghi de 1 token duy nhat —
  // de hoc sinh dang nhap tren nhieu thiet bi (dien thoai + may tinh) cung
  // luc ma khong bi thiet bi kia tu dong dang xuat.
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS sessions (' +
      'token VARCHAR(64) PRIMARY KEY, ' +
      'user_id VARCHAR(36) NOT NULL, ' +
      'created_at DATETIME NOT NULL, ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS scores (' +
      'user_id VARCHAR(36) PRIMARY KEY, ' +
      'name VARCHAR(255), ' +
      'level VARCHAR(32), ' +
      'total_correct INT DEFAULT 0, ' +
      'total_questions INT DEFAULT 0, ' +
      'streak INT DEFAULT 0, ' +
      'lessons_done INT DEFAULT 0, ' +
      'study_days LONGTEXT, ' +
      'lesson_scores LONGTEXT, ' +
      'review_wrong_words LONGTEXT, ' +
      'updated_at DATETIME, ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  // Bang scores co the da ton tai tu truoc khi co cot nay (deploy cu) —
  // ALTER them cot, bo qua loi "da co cot roi" de khong crash khi khoi dong lai.
  try {
    await dbPool.query('ALTER TABLE scores ADD COLUMN review_wrong_words LONGTEXT');
  } catch (err) {
    if (err.code !== 'ER_DUP_FIELDNAME') throw err;
  }
  try {
    await dbPool.query('ALTER TABLE scores ADD COLUMN peak_correct INT NULL');
  } catch (err) {
    if (err.code !== 'ER_DUP_FIELDNAME') throw err;
  }
  try {
    await dbPool.query('ALTER TABLE scores ADD COLUMN srs LONGTEXT');
  } catch (err) {
    if (err.code !== 'ER_DUP_FIELDNAME') throw err;
  }
  // "Cap em dang hoc" do hoc sinh tu chon (2026-11-16): loi khac thi chi ghi log — tinh nang tu tat, web van chay
  try {
    await dbPool.query('ALTER TABLE users ADD COLUMN cap_hoc VARCHAR(32) NULL');
  } catch (err) {
    if (err.code !== 'ER_DUP_FIELDNAME') console.error('Khong them duoc cot users.cap_hoc:', err.message);
  }
  await initExamAttemptsTable();
  await initDailyPointsTable();
  await initResumeTable();
  await initChatTables();
  await initGopYTable();
  await initStarsTable();
  await nongTrai.initTable();
  await thiLop.initTable();
  await hocChoi.initTable();
  // tinh nang hoc them: loi khoi tao 1 tinh nang khong duoc chan cac bang khac (lop hoc, quen mat khau...)
  for (const m of hocThem) if (m && m.initTable) { try { await m.initTable(); } catch (e) { console.error('Tinh nang hoc them: khong tao duoc bang —', e.message); } }
  await initClassTables();
  await initQuenMkTables();
  console.log('MySQL: da san sang (bang users/scores/exam_attempts).');
  await migrateJsonToDbIfNeeded();
}

// Chuyen du lieu tu file JSON (data/) sang MySQL DUY NHAT 1 LAN, khi vua
// cau hinh DB_HOST lan dau tren mot server truoc do chay bang file JSON —
// de tai khoan hoc sinh da dang ky khong bi mat, VA giu nguyen session
// token cu de thiet bi da dang nhap tu truoc khong bi dang xuat. Chi chay
// khi bang users con trong (chua tung migrate) VA file JSON co du lieu.
async function migrateJsonToDbIfNeeded() {
  const [[{ c }]] = await dbPool.query('SELECT COUNT(*) AS c FROM users');
  if (c > 0) return; // da co du lieu (migrate roi hoac da dang dung DB tu dau) — khong lam gi ca
  const oldUsers = readJsonFile(USERS_FILE);
  if (!Array.isArray(oldUsers) || oldUsers.length === 0) return; // khong co du lieu JSON cu de chuyen

  await saveUsers(oldUsers);

  const oldSessions = readJsonFile(SESSIONS_FILE) || {};
  for (const token of Object.keys(oldSessions)) {
    const s = oldSessions[token];
    if (!s || !s.userId) continue;
    await dbPool.query(
      'INSERT INTO sessions (token, user_id, created_at) VALUES (?,?,?) ON DUPLICATE KEY UPDATE user_id=VALUES(user_id)',
      [token, s.userId, s.createdAt || new Date()]
    );
  }

  const oldScores = readJsonFile(SCORES_FILE) || {};
  if (Object.keys(oldScores).length > 0) await saveScores(oldScores);

  console.log(
    'MySQL: da chuyen ' + oldUsers.length + ' tai khoan + ' + Object.keys(oldSessions).length +
    ' phien dang nhap + ' + Object.keys(oldScores).length + ' ban ghi diem tu file JSON sang MySQL.'
  );
}

function userFromRow(r) {
  return {
    id: r.id,
    name: r.name,
    email: r.email,
    level: r.level,
    capHoc: r.cap_hoc || '',
    passwordSalt: r.password_salt,
    passwordHash: r.password_hash,
    createdAt: r.created_at,
  };
}
async function loadUsers() {
  if (!USE_DB) return readJsonFile(USERS_FILE) || [];
  const [rows] = await dbPool.query('SELECT * FROM users');
  return rows.map(userFromRow);
}
// Tra DUNG MOT nguoi (moi yeu cau cua hoc sinh da dang nhap deu can) — khong doc ca bang
async function findUserById(id) {
  if (!USE_DB) return (readJsonFile(USERS_FILE) || []).find((u) => u.id === id) || null;
  const [rows] = await dbPool.query('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
  return rows[0] ? userFromRow(rows[0]) : null;
}
async function findUserByEmail(email) {
  if (!USE_DB) return (readJsonFile(USERS_FILE) || []).find((u) => u.email === email) || null;
  const [rows] = await dbPool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
  return rows[0] ? userFromRow(rows[0]) : null;
}
// Them mot tai khoan moi (truoc day ghi lai ca danh sach nguoi dung)
async function insertUser(u) {
  if (!USE_DB) {
    const all = readJsonFile(USERS_FILE) || [];
    all.push(u);
    return writeJsonFile(USERS_FILE, all);
  }
  await dbPool.query(
    'INSERT INTO users (id,name,email,level,password_salt,password_hash,created_at) VALUES (?,?,?,?,?,?,?)',
    [u.id, u.name, u.email, u.level, u.passwordSalt, u.passwordHash, u.createdAt]
  );
}
async function saveUsers(users) {
  if (!USE_DB) return writeJsonFile(USERS_FILE, users);
  for (const u of users) {
    await dbPool.query(
      'INSERT INTO users (id,name,email,level,password_salt,password_hash,created_at) VALUES (?,?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE name=VALUES(name), level=VALUES(level), password_salt=VALUES(password_salt), ' +
        'password_hash=VALUES(password_hash)',
      [u.id, u.name, u.email, u.level, u.passwordSalt, u.passwordHash, u.createdAt]
    );
  }
}

// Session rieng cho tung lan dang nhap (khong ghi de nhau) — dung chung
// cho ca che do file (local dev) va MySQL (production).
async function createSession(userId) {
  const token = makeToken();
  if (!USE_DB) {
    const sessions = readJsonFile(SESSIONS_FILE) || {};
    sessions[token] = { userId, createdAt: new Date().toISOString() };
    writeJsonFile(SESSIONS_FILE, sessions);
    return token;
  }
  await dbPool.query('INSERT INTO sessions (token, user_id, created_at) VALUES (?,?,?)', [token, userId, new Date()]);
  return token;
}
// Phien dang nhap het han sau 180 ngay (truoc day khong bao gio het han)
const SESSION_MAX_MS = 180 * 24 * 3600 * 1000;
// Don phien het han moi ngay (truoc day chi xoa khi co ai dung lai dung token cu -> bang sessions phinh mai)
setInterval(() => {
  if (!USE_DB || !dbPool) return;
  dbPool.query('DELETE FROM sessions WHERE created_at < ?', [new Date(Date.now() - SESSION_MAX_MS)]).catch((e) => console.error('Don phien cu loi:', e.message));
}, 24 * 3600 * 1000).unref();
// Luoi an toan: 1 loi bat dong bo bi quen .catch khong duoc lam sap ca web (Node mac dinh thoat tien trinh)
process.on('unhandledRejection', (e) => { console.error('Loi chua bat (unhandledRejection):', e && e.stack ? e.stack : e); });
async function findUserIdBySession(token) {
  if (!USE_DB) {
    const sessions = readJsonFile(SESSIONS_FILE) || {};
    const ss = sessions[token];
    if (!ss) return null;
    if (ss.createdAt && Date.now() - new Date(ss.createdAt).getTime() > SESSION_MAX_MS) return null;
    return ss.userId;
  }
  const [rows] = await dbPool.query('SELECT user_id, created_at FROM sessions WHERE token = ? LIMIT 1', [token]);
  if (!rows[0]) return null;
  if (rows[0].created_at && Date.now() - new Date(rows[0].created_at).getTime() > SESSION_MAX_MS) {
    dbPool.query('DELETE FROM sessions WHERE token = ?', [token]).catch(() => {});
    return null;
  }
  return rows[0].user_id;
}
async function deleteSession(token) {
  if (!USE_DB) {
    const sessions = readJsonFile(SESSIONS_FILE) || {};
    delete sessions[token];
    writeJsonFile(SESSIONS_FILE, sessions);
    return;
  }
  await dbPool.query('DELETE FROM sessions WHERE token = ?', [token]);
}
async function deleteUserSessions(userId) {
  if (!USE_DB) {
    const sessions = readJsonFile(SESSIONS_FILE) || {};
    Object.keys(sessions).forEach((t) => { if (sessions[t] && sessions[t].userId === userId) delete sessions[t]; });
    writeJsonFile(SESSIONS_FILE, sessions);
    return;
  }
  await dbPool.query('DELETE FROM sessions WHERE user_id = ?', [userId]);
}
// Mot dong diem trong MySQL -> doi tuong diem
function scoreFromRow(r) {
  return {
    name: r.name,
    level: r.level,
    totalCorrect: r.total_correct,
    totalQuestions: r.total_questions,
    streak: r.streak,
    lessonsDone: r.lessons_done,
    studyDays: JSON.parse(r.study_days || '[]'),
    lessonScores: JSON.parse(r.lesson_scores || '{}'),
    reviewWrongWords: JSON.parse(r.review_wrong_words || '{}'),
    srs: JSON.parse(r.srs || '{}'),
    peakCorrect: r.peak_correct == null ? null : r.peak_correct,
    updatedAt: r.updated_at,
  };
}
async function loadScores() {
  if (!USE_DB) return readJsonFile(SCORES_FILE) || {};
  const [rows] = await dbPool.query('SELECT * FROM scores');
  const out = {};
  rows.forEach((r) => { out[r.user_id] = scoreFromRow(r); });
  return out;
}
// Doc / ghi diem cua DUNG MOT hoc sinh. Truoc day moi lan dong bo doc ca bang
// roi ghi lai ca bang: hai em luu cung luc thi ban ghi sau chep ban cu cua em
// kia de len (mat tien do), va cang nhieu hoc sinh cang cham.
async function loadScoreOf(userId) {
  if (!USE_DB) return (readJsonFile(SCORES_FILE) || {})[userId] || null;
  const [rows] = await dbNay().query('SELECT * FROM scores WHERE user_id = ? LIMIT 1', [userId]);
  return rows[0] ? scoreFromRow(rows[0]) : null;
}
async function saveScoreOf(userId, s) {
  if (!USE_DB) {
    const all = readJsonFile(SCORES_FILE) || {};
    all[userId] = s;
    return writeJsonFile(SCORES_FILE, all);
  }
  await dbNay().query(
    'INSERT INTO scores (user_id,name,level,total_correct,total_questions,streak,lessons_done,study_days,lesson_scores,review_wrong_words,srs,peak_correct,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ' +
      'ON DUPLICATE KEY UPDATE name=VALUES(name), level=VALUES(level), total_correct=VALUES(total_correct), ' +
      'total_questions=VALUES(total_questions), streak=VALUES(streak), lessons_done=VALUES(lessons_done), ' +
      'study_days=VALUES(study_days), lesson_scores=VALUES(lesson_scores), review_wrong_words=VALUES(review_wrong_words), srs=VALUES(srs), peak_correct=VALUES(peak_correct), updated_at=VALUES(updated_at)',
    [
      userId, s.name, s.level, s.totalCorrect, s.totalQuestions, s.streak, s.lessonsDone,
      JSON.stringify(s.studyDays || []), JSON.stringify(s.lessonScores || {}), JSON.stringify(s.reviewWrongWords || {}), JSON.stringify(s.srs || {}),
      s.peakCorrect == null ? null : s.peakCorrect, s.updatedAt,
    ]
  );
}
async function saveScores(scores) {
  if (!USE_DB) return writeJsonFile(SCORES_FILE, scores);
  for (const userId of Object.keys(scores)) await saveScoreOf(userId, scores[userId]);
}

// Cung mot hoc sinh dong bo tu 2 may cung luc: xep hang lan luot de khong de nhau
const hangDoiHs = new Map();
function theoLuot(key, fn) {
  const truoc = hangDoiHs.get(key) || Promise.resolve();
  const lan = truoc.then(fn, fn);
  const giu = lan.catch(() => {});
  hangDoiHs.set(key, giu);
  giu.then(() => { if (hangDoiHs.get(key) === giu) hangDoiHs.delete(key); });
  return lan;
}

// Gioi han so lan: dem lan sai (dang nhap) va so lan goi dich vu tra phi theo IP
const demLan = new Map(); // "loai|khoa" -> [ms ...]
function soLanGanDay(k, ms) {
  const now = Date.now();
  const ds = (demLan.get(k) || []).filter((t) => now - t < ms);
  if (ds.length) demLan.set(k, ds); else demLan.delete(k);
  return ds;
}
const SAI_MS = 15 * 60 * 1000;
function biKhoa(loai, key, toiDa) { return soLanGanDay(loai + '|' + key, SAI_MS).length >= toiDa; }
function ghiSai(loai, key) {
  const k = loai + '|' + key;
  const ds = soLanGanDay(k, SAI_MS); ds.push(Date.now()); demLan.set(k, ds.slice(-50));
}
// true = da qua so lan cho phep trong cua so thoi gian (lan nay khong tinh)
function quaNhieu(loai, key, toiDa, ms) {
  const k = loai + '|' + key;
  const ds = soLanGanDay(k, ms);
  if (ds.length >= toiDa) return true;
  ds.push(Date.now()); demLan.set(k, ds);
  return false;
}
setInterval(() => {
  const now = Date.now();
  for (const [k, ds] of demLan) if (!ds.length || now - ds[ds.length - 1] > 2 * 3600 * 1000) demLan.delete(k);
}, 10 * 60 * 1000).unref();
// So mat khau khong lo thoi gian (chong do tung ky tu)
function bangNhau(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}
function makeToken() {
  return crypto.randomBytes(24).toString('hex');
}

// Express 4 khong tu bat loi trong async handler — wrapper nho nay dam
// bao 1 loi DB bat ngo tra ve 500 gon gang thay vi treo request.
function asyncRoute(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

const requireAuth = asyncRoute(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Chưa đăng nhập.' });
  const userId = await findUserIdBySession(token);
  if (!userId) return res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.' });
  const user = await findUserById(userId);
  if (!user) return res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.' });
  req.user = user;
  req.sessionToken = token;
  next();
});

// Cac cap do hop le = APP_DATA.levels trong public/js/data.js (doc 1 lan khi khoi dong).
// Dang ky voi cap la (hoac bi sua tay) thi ve 'hsk1'.
const KNOWN_LEVELS = (() => {
  try {
    const ids = vm.runInNewContext(
      fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'data.js'), 'utf8') + '\n;APP_DATA.levels.map(function (l) { return l.id; })',
      {}, { timeout: 2000 }
    );
    if (Array.isArray(ids) && ids.length) return new Set(ids.map(String));
  } catch (err) { console.error('Khong doc duoc danh sach cap do tu data.js:', err.message); }
  return new Set(['hsk1', 'hsk1v3', 'hsk2v3', 'hsk3v3', 'hsk4v3', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6', 'dingshi', 'yct']);
})();

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, level: user.level, capHoc: user.capHoc || '' };
}

// "Cap em dang hoc" (2026-11-16, co giao: hoc sinh HSK1 to mo bam xem HSK4 roi may cu day bai HSK4 vao on tap).
// Hoc sinh chon 1 lan (hoac tra loi "chi xem thu"); tu do On hom nay, nong trai, "Tiep tuc hoc" chi lay bai cap nay
// (+ bai thay co giao). '' = bo chon, may tu doan theo so cau da lam that.
async function datCapHoc(user, cap) {
  user.capHoc = cap;
  if (USE_DB) await dbPool.query('UPDATE users SET cap_hoc = ? WHERE id = ?', [cap || null, user.id]);
  else {
    const users = await loadUsers();
    const u = users.find((x) => x.id === user.id);
    if (u) { if (cap) u.capHoc = cap; else delete u.capHoc; await saveUsers(users); }
  }
}
app.post('/api/auth/cap-hoc', requireAuth, asyncRoute(async (req, res) => {
  const cap = typeof req.body?.cap === 'string' ? req.body.cap.trim() : '';
  if (cap && !KNOWN_LEVELS.has(cap)) return res.status(400).json({ error: 'Cấp độ không hợp lệ.' });
  await datCapHoc(req.user, cap);
  res.json({ ok: true, capHoc: cap });
}));

// Tra ve toan bo tien do da luu tren server cho 1 user — dung de dong bo
// lai xuong bat ky thiet bi nao dang nhap dung tai khoan (may tinh, dien
// thoai...), khong chi con so streak ma ca danh sach ngay hoc that va
// diem tung bai, de tai khoan dong nhat tren moi thiet bi.
async function userProgress(userId) {
  const sc = await loadScoreOf(userId);
  const resumeState = await loadResume(userId);
  if (!sc) return { studyDays: [], lessonScores: {}, reviewWrongWords: {}, srs: {}, resumeState, streak: 0, totalCorrect: 0, totalQuestions: 0, lessonsDone: 0, chuoiGiu: await chuoiGiuCua(userId) };
  return {
    resumeState,
    studyDays: sc.studyDays || [],
    lessonScores: sc.lessonScores || {},
    reviewWrongWords: sc.reviewWrongWords || {},
    srs: sc.srs || {},
    streak: sc.streak || 0,
    totalCorrect: sc.totalCorrect || 0,
    totalQuestions: sc.totalQuestions || 0,
    lessonsDone: sc.lessonsDone || 0,
    chuoiGiu: await chuoiGiuCua(userId),
  };
}
// The giu chuoi / ngay sua chuoi cua em (chuoi-giu.js) — null neu module chua chay
async function chuoiGiuCua(userId) {
  if (!HOC_THEM_DEPS.chuoiGiu) return null;
  try { return await HOC_THEM_DEPS.chuoiGiu.cua(userId); } catch (e) { console.error('Chuoi giu:', e.message); return null; }
}

app.post('/api/auth/register', asyncRoute(async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  // bo dau cach 2 dau (ban phim dien thoai hay tu them) de lan sau dang nhap tren may khac van khop
  const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  const levelIn = typeof req.body?.level === 'string' ? req.body.level.trim() : '';
  const level = KNOWN_LEVELS.has(levelIn) ? levelIn : 'hsk1';
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ error: 'Thiếu họ tên, email hoặc mật khẩu (tối thiểu 6 ký tự).' });
  }
  if (name.length > 60 || email.length > 120) return res.status(400).json({ error: 'Họ tên hoặc email dài quá.' });
  if (quaNhieu('dk', clientIp(req), 10, 3600 * 1000)) {
    return res.status(429).json({ error: 'Máy này tạo nhiều tài khoản quá, đợi một lúc rồi thử lại nhé.' });
  }
  if (await findUserByEmail(email)) {
    return res.status(409).json({ error: 'Email này đã được đăng ký.' });
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    level,
    passwordSalt: salt,
    passwordHash: hashPassword(password, salt),
    createdAt: new Date().toISOString(),
  };
  await insertUser(user);
  const token = await createSession(user.id);
  res.json({ token, user: publicUser(user), progress: await userProgress(user.id) });
}));

app.post('/api/auth/login', asyncRoute(async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!email || !password) return res.status(400).json({ error: 'Thiếu email hoặc mật khẩu.' });
  const ipDn = clientIp(req);
  if (biKhoa('dn-ip', ipDn, 30) || biKhoa('dn-em', email, 8)) {
    return res.status(429).json({ error: 'Đăng nhập sai nhiều lần quá. Em đợi khoảng 15 phút rồi thử lại, hoặc nhờ thầy/cô đặt lại mật khẩu.' });
  }
  const user = await findUserByEmail(email);
  if (!user) ghiSai('dn-ip', ipDn);
  // Bao ro email chua dang ky hay sai mat khau de hoc sinh biet phai sua cho nao
  // (trang dang ky von da bao "Email nay da duoc dang ky" nen khong lo them gi).
  if (!user) {
    return res.status(401).json({ error: 'Email này chưa được đăng ký. Em kiểm tra lại từng chữ của email (đúng như lúc đăng ký), hoặc bấm "Đăng ký" để tạo tài khoản.' });
  }
  // Ban phim dien thoai hay tu them dau cach o cuoi -> chap nhan ca mat khau da bo dau cach 2 dau
  const khop = (p) => hashPassword(p, user.passwordSalt) === user.passwordHash;
  if (!khop(password) && !(password.trim() !== password && khop(password.trim()))) {
    ghiSai('dn-ip', ipDn); ghiSai('dn-em', email);
    return res.status(401).json({ error: 'Mật khẩu không đúng. Lưu ý chữ hoa/chữ thường. Nếu quên mật khẩu, em bấm "Quên mật khẩu?" ngay bên dưới.', quenMk: true });
  }
  const token = await createSession(user.id);
  res.json({ token, user: publicUser(user), progress: await userProgress(user.id) });
}));

// ---------- Dang nhap bang ma lop ----------
// Hoc sinh hay quen email (dang ky email khac tren may tinh -> 2 tai khoan). Cach nay:
// nhap ma lop -> chon ten minh -> nhap mat khau => vao DUNG tai khoan da gan voi ten do,
// tren may nao cung vay. Ten chua gan tai khoan thi phai dang nhap/dang ky bang email truoc.
function maLop(v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); }

app.post('/api/auth/lop-ds', asyncRoute(async (req, res) => {
  if (quaNhieu('lopds', clientIp(req), 30, 10 * 60 * 1000)) {
    return res.status(429).json({ error: 'Em thử nhiều lần quá. Đợi 10 phút rồi thử lại nhé.' });
  }
  const code = maLop(req.body?.code);
  const st = await loadClassState();
  const cls = code && st.classes.find((c) => c.code === code);
  if (!cls) return res.status(404).json({ error: 'Không tìm thấy lớp có mã này. Kiểm tra lại mã thầy cô đưa nhé.' });
  const roster = st.roster.filter((r) => r.classId === cls.id).sort((a, b) => a.sort - b.sort);
  if (!roster.length) return res.status(400).json({ error: 'Lớp này chưa có danh sách tên. Em đăng nhập bằng email nhé.' });
  res.json({ class: { name: cls.name }, roster: roster.map((r) => ({ id: r.id, name: r.name, stt: sttCua(r), coTk: !!r.userId })) });
}));

app.post('/api/auth/login-lop', asyncRoute(async (req, res) => {
  const code = maLop(req.body?.code);
  const rosterId = String(req.body?.rosterId || '');
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!code || !rosterId || !password) return res.status(400).json({ error: 'Thiếu mã lớp, tên hoặc mật khẩu.' });
  const ip = clientIp(req);
  if (biKhoa('dn-ip', ip, 30) || biKhoa('dn-lop', rosterId, 8)) {
    return res.status(429).json({ error: 'Đăng nhập sai nhiều lần quá. Em đợi khoảng 15 phút rồi thử lại, hoặc nhờ thầy/cô đặt lại mật khẩu.' });
  }
  const st = await loadClassState();
  const cls = st.classes.find((c) => c.code === code);
  const r = cls && st.roster.find((x) => x.id === rosterId && x.classId === cls.id);
  if (!r) { ghiSai('dn-ip', ip); return res.status(404).json({ error: 'Không tìm thấy tên này trong lớp.' }); }
  const user = r.userId ? await findUserById(r.userId) : null;
  if (!user) {
    return res.status(409).json({ chuaCo: true, error: 'Tên này chưa gắn với tài khoản nào. Em đăng nhập (hoặc đăng ký) bằng email, rồi nhập mã lớp và chọn tên mình — lần sau là đăng nhập bằng mã lớp được.' });
  }
  const khop = (p) => hashPassword(p, user.passwordSalt) === user.passwordHash;
  if (!khop(password) && !(password.trim() !== password && khop(password.trim()))) {
    ghiSai('dn-ip', ip); ghiSai('dn-lop', rosterId);
    return res.status(401).json({ quenMk: true, goiY: cheEmail(user.email),
      error: 'Mật khẩu không đúng. Đây là mật khẩu em đặt lúc tạo tài khoản ' + cheEmail(user.email) + '.' });
  }
  const token = await createSession(user.id);
  res.json({ token, user: publicUser(user), progress: await userProgress(user.id) });
}));

app.post('/api/auth/logout', requireAuth, asyncRoute(async (req, res) => {
  await deleteSession(req.sessionToken);
  res.json({ ok: true });
}));


// ---------------- Quen mat khau ----------------
// Web khong gui email duoc, nen: hoc sinh gui yeu cau (email, hoac ho ten neu quen ca
// email) -> trang Bao cao hien yeu cau -> co bam "Cap ma" duoc ma 6 so (het han sau 48
// gio, sai 5 lan thi huy) -> co nhan ma qua Zalo / tren lop -> hoc sinh nhap email + ma
// + mat khau moi la tu doi duoc, khong ai phai biet mat khau cua em.
// Chi luu BAM cua ma (giong mat khau), khong luu ma that.
const QMK_FILE = path.join(DATA_DIR, 'quen_mk.json');
const QMK_HAN_MS = 48 * 3600 * 1000;
const QMK_SAI_TOI_DA = 5;
async function initQuenMkTables() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS pw_resets (' +
      'user_id VARCHAR(36) PRIMARY KEY, code_salt VARCHAR(64) NOT NULL, code_hash VARCHAR(255) NOT NULL, ' +
      'expires_ms BIGINT NOT NULL, tries INT NOT NULL DEFAULT 0, issued_ms BIGINT NOT NULL, ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS pw_requests (' +
      'id VARCHAR(16) PRIMARY KEY, user_id VARCHAR(36) NULL, nhap VARCHAR(120) NOT NULL, ' +
      'created_ms BIGINT NOT NULL, done TINYINT NOT NULL DEFAULT 0)'
  );
}
function qmkFile() {
  const d = readJsonFile(QMK_FILE) || {};
  return { resets: d.resets || {}, requests: d.requests || [] };
}
async function qmkLayMa(userId) {
  if (!USE_DB) return qmkFile().resets[userId] || null;
  const [rows] = await dbPool.query('SELECT * FROM pw_resets WHERE user_id = ?', [userId]);
  if (!rows.length) return null;
  const r = rows[0];
  return { salt: r.code_salt, hash: r.code_hash, het: Number(r.expires_ms), sai: r.tries, luc: Number(r.issued_ms) };
}
async function qmkGhiMa(userId, m) {
  if (!USE_DB) {
    const d = qmkFile();
    if (m) d.resets[userId] = m; else delete d.resets[userId];
    writeJsonFile(QMK_FILE, d);
    return;
  }
  if (!m) { await dbPool.query('DELETE FROM pw_resets WHERE user_id = ?', [userId]); return; }
  await dbPool.query(
    'INSERT INTO pw_resets (user_id, code_salt, code_hash, expires_ms, tries, issued_ms) VALUES (?,?,?,?,?,?) ' +
      'ON DUPLICATE KEY UPDATE code_salt=VALUES(code_salt), code_hash=VALUES(code_hash), expires_ms=VALUES(expires_ms), tries=VALUES(tries), issued_ms=VALUES(issued_ms)',
    [userId, m.salt, m.hash, m.het, m.sai, m.luc]
  );
}
async function qmkDsYeuCau() {
  if (!USE_DB) return qmkFile().requests;
  const [rows] = await dbPool.query('SELECT * FROM pw_requests WHERE done = 0 ORDER BY created_ms DESC LIMIT 300');
  return rows.map((r) => ({ id: r.id, userId: r.user_id || '', nhap: r.nhap, luc: Number(r.created_ms), xong: !!r.done }));
}
async function qmkThemYeuCau(userId, nhap) {
  const now = Date.now();
  if (!USE_DB) {
    const d = qmkFile();
    // trung yeu cau chua xu ly trong 24 gio thi chi cap nhat gio, khong them dong moi
    const cu = d.requests.find((r) => !r.xong && (userId ? r.userId === userId : r.nhap.toLowerCase() === nhap.toLowerCase()) && now - r.luc < 86400000);
    if (cu) cu.luc = now; else d.requests.unshift({ id: newShortId(), userId, nhap, luc: now, xong: false });
    d.requests = d.requests.filter((r) => !r.xong || now - r.luc < 30 * 86400000).slice(0, 500);
    writeJsonFile(QMK_FILE, d);
    return;
  }
  const [cu] = await dbPool.query(
    userId ? 'SELECT id FROM pw_requests WHERE done = 0 AND user_id = ? AND created_ms > ?' : 'SELECT id FROM pw_requests WHERE done = 0 AND user_id IS NULL AND nhap = ? AND created_ms > ?',
    [userId || nhap, now - 86400000]
  );
  if (cu.length) await dbPool.query('UPDATE pw_requests SET created_ms = ? WHERE id = ?', [now, cu[0].id]);
  else await dbPool.query('INSERT INTO pw_requests (id, user_id, nhap, created_ms, done) VALUES (?,?,?,?,0)', [newShortId(), userId || null, nhap, now]);
}
async function qmkXongYeuCau(loc) { // loc: { id } hoac { userId }
  if (!USE_DB) {
    const d = qmkFile();
    d.requests.forEach((r) => { if ((loc.id && r.id === loc.id) || (loc.userId && r.userId === loc.userId)) { r.xong = true; } });
    writeJsonFile(QMK_FILE, d);
    return;
  }
  if (loc.id) await dbPool.query('UPDATE pw_requests SET done = 1 WHERE id = ?', [loc.id]);
  if (loc.userId) await dbPool.query('UPDATE pw_requests SET done = 1 WHERE user_id = ?', [loc.userId]);
}
async function datMatKhau(user, password) {
  user.passwordSalt = crypto.randomBytes(16).toString('hex');
  user.passwordHash = hashPassword(password, user.passwordSalt);
  if (USE_DB) await dbPool.query('UPDATE users SET password_salt = ?, password_hash = ? WHERE id = ?', [user.passwordSalt, user.passwordHash, user.id]);
  else {
    const users = await loadUsers();
    const u = users.find((x) => x.id === user.id);
    if (u) { u.passwordSalt = user.passwordSalt; u.passwordHash = user.passwordHash; await saveUsers(users); }
  }
}
function chuanTen(t) { return String(t || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim(); }

// ---------------- Gui email (ma dat lai mat khau) ----------------
// Bat khi co BREVO_API_KEY hoac RESEND_API_KEY trong bien moi truong (.env / Hostinger),
// cung MAIL_FROM dang "Hi Hán <no-reply@ten-mien-cua-co>" (dia chi da xac minh o dich vu).
// SITE_URL (tuy chon) = dia chi web dat trong email, mac dinh lay theo yeu cau.
// Chua cau hinh thi moi thu van chay nhu cu: co cap ma tren trang Bao cao.
const QMK_EMAIL_HAN_MS = 60 * 60 * 1000; // ma tu gui qua email dung 1 gio
function cauHinhEmail() {
  const from = String(process.env.MAIL_FROM || '').trim();
  const m = from.match(/^\s*(.*?)\s*<\s*([^<>\s]+@[^<>\s]+)\s*>\s*$/) || from.match(/^()([^<>\s]+@[^<>\s]+)$/);
  if (!m) return null;
  const nguoiGui = { ten: (m[1] || 'Hi Hán').replace(/^"|"$/g, ''), email: m[2] };
  // Khoa dan vao Hostinger hay dinh dau cach / dau ngoac kep -> bo di
  const sach = (k) => String(k || '').trim().replace(/^["']+|["']+$/g, '').trim();
  if (sach(process.env.BREVO_API_KEY)) return { dv: 'brevo', khoa: sach(process.env.BREVO_API_KEY), nguoiGui };
  if (sach(process.env.RESEND_API_KEY)) return { dv: 'resend', khoa: sach(process.env.RESEND_API_KEY), nguoiGui };
  return null;
}
// Loi thuong gap khi cau hinh khoa (hien o trang Bao cao, khong lo khoa)
function canhBaoKhoa(ch) {
  if (!ch) return '';
  if (ch.dv === 'brevo' && /^xsmtpsib-/.test(ch.khoa)) return 'Đang dùng SMTP key (xsmtpsib-…). Cần API key bắt đầu bằng xkeysib-… (Brevo → SMTP & API → API Keys).';
  if (ch.dv === 'brevo' && !/^xkeysib-/.test(ch.khoa)) return 'Khoá Brevo thường bắt đầu bằng xkeysib-… — kiểm tra lại khoá đã dán đủ chưa.';
  return '';
}
async function guiEmail(to, tenNhan, tieuDe, html, text) {
  const ch = cauHinhEmail();
  if (!ch) throw new Error('Chưa cấu hình dịch vụ email.');
  const ctrl = new AbortController();
  const hen = setTimeout(() => ctrl.abort(), 15000);
  try {
    let r;
    if (ch.dv === 'brevo') {
      r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST', signal: ctrl.signal,
        headers: { 'api-key': ch.khoa, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ sender: { name: ch.nguoiGui.ten, email: ch.nguoiGui.email }, to: [{ email: to, name: tenNhan || to }], subject: tieuDe, htmlContent: html, textContent: text }),
      });
    } else {
      r = await fetch('https://api.resend.com/emails', {
        method: 'POST', signal: ctrl.signal,
        headers: { Authorization: 'Bearer ' + ch.khoa, 'content-type': 'application/json' },
        body: JSON.stringify({ from: ch.nguoiGui.ten + ' <' + ch.nguoiGui.email + '>', to: [to], subject: tieuDe, html, text }),
      });
    }
    if (!r.ok) {
      const loi = await r.text().catch(() => '');
      // khong ghi dia chi nguoi nhan vao log
      console.error('Gui email loi (' + ch.dv + '): HTTP ' + r.status + ' ' + loi.slice(0, 200));
      // Kem ly do cua dich vu (vd "Key not found") de co biet sua gi
      let lyDo = '';
      try { const j = JSON.parse(loi); lyDo = String(j.message || j.error || '').slice(0, 160); } catch (e) { /* bo qua */ }
      const goiY = r.status === 401 ? ' Khoá API không đúng hoặc đã bị xoá — tạo API key mới (xkeysib-…) trên Brevo, dán lại vào Hostinger rồi khởi động lại.' : '';
      throw new Error('Dịch vụ email báo lỗi ' + r.status + (lyDo ? ' (' + lyDo + ')' : '') + '.' + goiY);
    }
  } finally { clearTimeout(hen); }
}
function diaChiWeb(req) {
  const env = String(process.env.SITE_URL || '').trim().replace(/\/+$/, '');
  if (env) return env;
  // Ra soat 2026-12-01: khong dung Host header (ke xau gia duoc -> link trong email tro sang trang khac)
  const host = String(req.get('host') || '');
  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return 'http://' + host; // chay thu tren may
  return 'https://hihanchinese.online';
}
function escHtml(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
// Tao ma moi cho em (thay ma cu neu co), tra ve ma that de gui di
async function taoMaDatLai(user, hanMs) {
  const ma = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  const salt = crypto.randomBytes(16).toString('hex');
  const het = Date.now() + hanMs;
  await qmkGhiMa(user.id, { salt, hash: hashPassword(ma, salt), het, sai: 0, luc: Date.now() });
  return { ma, het };
}
async function guiMaQuaEmail(req, user, ma, hanMs) {
  const web = diaChiWeb(req);
  const ten = String(user.name || '').trim().split(/\s+/).pop() || 'em';
  const gio = Math.round(hanMs / 3600000);
  const han = gio >= 1 ? gio + ' giờ' : Math.round(hanMs / 60000) + ' phút';
  const link = web + '/#quen-mat-khau';
  const text = 'Chào ' + ten + ',\n\nMã đặt lại mật khẩu Hi Hán của em là: ' + ma + ' (dùng được trong ' + han + ').\n\n' +
    'Em vào ' + link + ' → mục "Đã có mã 6 số" → nhập email ' + user.email + ', mã trên và mật khẩu mới.\n\n' +
    'Nếu em không yêu cầu đổi mật khẩu thì cứ bỏ qua email này, mật khẩu cũ vẫn dùng bình thường.\n\nHi Hán 喜汉';
  const html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:auto;color:#3a2a24;line-height:1.6">' +
    '<h2 style="color:#a8321f;margin:0 0 12px">Hi Hán 喜汉 — đặt lại mật khẩu</h2>' +
    '<p>Chào <b>' + escHtml(ten) + '</b>,</p>' +
    '<p>Mã đặt lại mật khẩu của em là:</p>' +
    '<p style="font-size:34px;font-weight:bold;letter-spacing:8px;color:#a8321f;background:#fff6dc;border-radius:12px;padding:14px;text-align:center;margin:8px 0">' + escHtml(ma) + '</p>' +
    '<p>Mã dùng được trong <b>' + han + '</b>. Em bấm nút dưới đây, nhập email <b>' + escHtml(user.email) + '</b>, mã trên và mật khẩu mới:</p>' +
    '<p style="text-align:center"><a href="' + escHtml(link) + '" style="display:inline-block;background:#c8372d;color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold">Đặt mật khẩu mới</a></p>' +
    '<p style="color:#7a6558;font-size:13px">Nếu em không yêu cầu đổi mật khẩu thì cứ bỏ qua email này — mật khẩu cũ vẫn dùng bình thường.</p></div>';
  await guiEmail(user.email, user.name, 'Mã đặt lại mật khẩu Hi Hán: ' + ma, html, text);
}

// Hoc sinh gui yeu cau. Luon tra loi giong nhau (khong lo email nao co tai khoan).
app.post('/api/auth/forgot', asyncRoute(async (req, res) => {
  const nhap = String(req.body?.nhap || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 120);
  if (nhap.length < 3) return res.status(400).json({ error: 'Em nhập email (hoặc họ tên đầy đủ) nhé.' });
  if (quaNhieu('qmk-ip', clientIp(req), 8, 3600000)) return res.status(429).json({ error: 'Em gửi nhiều lần quá, đợi một lúc rồi thử lại hoặc nhắn trực tiếp cho cô.' });
  let user = null;
  const laEmail = nhap.indexOf('@') > 0;
  if (laEmail) user = await findUserByEmail(nhap.toLowerCase());
  else {
    const ten = chuanTen(nhap);
    const trung = (await loadUsers()).filter((u) => chuanTen(u.name) === ten);
    if (trung.length === 1) user = trung[0];
  }
  // Co dich vu email va em nhap dung email da dang ky: gui ma thang vao hop thu.
  // Tra loi "kenh: email" cho moi email (ke ca chua dang ky) de khong lo tai khoan nao ton tai.
  if (laEmail && cauHinhEmail()) {
    if (user && !quaNhieu('qmk-mail', user.id, 3, 3600000)) {
      try {
        const m = await taoMaDatLai(user, QMK_EMAIL_HAN_MS);
        await guiMaQuaEmail(req, user, m.ma, QMK_EMAIL_HAN_MS);
        return res.json({ ok: true, kenh: 'email' });
      } catch (e) {
        // gui loi: yeu cau hien o trang Bao cao de co cap ma. Van tra loi "email" nhu moi
        // truong hop khac de khong lo email nao co tai khoan (thong bao da dan "khong thay thi bao co").
        await qmkThemYeuCau(user.id, nhap);
        return res.json({ ok: true, kenh: 'email' });
      }
    }
    if (user) await qmkThemYeuCau(user.id, nhap); // gui email qua nhieu lan trong 1 gio
    return res.json({ ok: true, kenh: 'email' });
  }
  await qmkThemYeuCau(user ? user.id : '', nhap);
  res.json({ ok: true, kenh: 'co' });
}));

// Hoc sinh nhap email + ma co cap + mat khau moi -> doi xong dang nhap luon
app.post('/api/auth/reset', asyncRoute(async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const ma = String(req.body?.ma || '').replace(/\D/g, '');
  const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  if (!email || ma.length !== 6) return res.status(400).json({ error: 'Em nhập email và mã 6 số cô gửi nhé.' });
  if (password.length < 6) return res.status(400).json({ error: 'Mật khẩu mới cần ít nhất 6 ký tự.' });
  const ip = clientIp(req);
  if (biKhoa('qmk-dl', ip, 20)) return res.status(429).json({ error: 'Nhập sai nhiều lần quá. Em đợi 15 phút rồi thử lại.' });
  const sai = (msg) => { ghiSai('qmk-dl', ip); return res.status(400).json({ error: msg }); };
  const user = await findUserByEmail(email);
  if (!user) return sai('Email này chưa đăng ký. Em kiểm tra lại từng chữ của email nhé.');
  const m = await qmkLayMa(user.id);
  if (!m) return sai('Tài khoản này chưa được cấp mã. Em bấm "Gửi yêu cầu" rồi chờ cô gửi mã nhé.');
  if (Date.now() > m.het) { await qmkGhiMa(user.id, null); return sai('Mã đã hết hạn (48 giờ). Em gửi yêu cầu lại để cô cấp mã mới nhé.'); }
  if (!bangNhau(hashPassword(ma, m.salt), m.hash)) {
    m.sai = (m.sai || 0) + 1;
    if (m.sai >= QMK_SAI_TOI_DA) { await qmkGhiMa(user.id, null); return sai('Nhập sai mã ' + QMK_SAI_TOI_DA + ' lần nên mã đã bị huỷ. Em gửi yêu cầu lại để cô cấp mã mới.'); }
    await qmkGhiMa(user.id, m);
    return sai('Mã chưa đúng. Em còn ' + (QMK_SAI_TOI_DA - m.sai) + ' lần thử.');
  }
  await datMatKhau(user, password);
  await qmkGhiMa(user.id, null);
  await qmkXongYeuCau({ userId: user.id });
  await deleteUserSessions(user.id);
  const token = await createSession(user.id);
  res.json({ token, user: publicUser(user), progress: await userProgress(user.id) });
}));

// Dang dang nhap: doi mat khau (can mat khau cu). Dang xuat cac may khac.
app.post('/api/auth/change-password', requireAuth, asyncRoute(async (req, res) => {
  const cu = typeof req.body?.cu === 'string' ? req.body.cu : '';
  const moi = typeof req.body?.moi === 'string' ? req.body.moi.trim() : '';
  if (moi.length < 6) return res.status(400).json({ error: 'Mật khẩu mới cần ít nhất 6 ký tự.' });
  if (biKhoa('dmk', req.user.id, 8)) return res.status(429).json({ error: 'Sai nhiều lần quá, em đợi 15 phút rồi thử lại.' });
  const user = await findUserById(req.user.id);
  const khop = (p) => hashPassword(p, user.passwordSalt) === user.passwordHash;
  if (!khop(cu) && !khop(cu.trim())) { ghiSai('dmk', req.user.id); return res.status(400).json({ error: 'Mật khẩu hiện tại chưa đúng.' }); }
  await datMatKhau(user, moi);
  await deleteUserSessions(user.id);
  const token = await createSession(user.id);
  res.json({ ok: true, token });
}));

// Trang Bao cao: danh sach yeu cau + cap ma
app.get('/api/admin/pw-requests', requireAdmin, asyncRoute(async (req, res) => {
  const ds = (await qmkDsYeuCau()).filter((r) => !r.xong);
  const users = await loadUsers();
  const theoId = new Map(users.map((u) => [u.id, u]));
  const out = [];
  for (const r of ds) {
    const u = r.userId ? theoId.get(r.userId) : null;
    const m = u ? await qmkLayMa(u.id) : null;
    out.push({ id: r.id, nhap: r.nhap, luc: r.luc, userId: u ? u.id : '', ten: u ? u.name : '', email: u ? u.email : '',
      daCap: !!(m && m.het > Date.now()), hetLuc: m ? m.het : 0 });
  }
  res.json({ ds: out });
}));
app.post('/api/admin/reset-code', requireAdmin, asyncRoute(async (req, res) => {
  const user = await findUserById(String(req.body?.userId || ''));
  if (!user) return res.status(404).json({ error: 'Không tìm thấy học sinh.' });
  const { ma, het } = await taoMaDatLai(user, QMK_HAN_MS);
  // yeu cau go bang ho ten ma co da chon dung em -> gan vao em do
  if (req.body?.requestId) await qmkXongYeuCau({ id: String(req.body.requestId) });
  // Co chon "gui qua email": gui luon vao hop thu cua em
  let daGui = false, loiGui = '';
  if (req.body?.guiEmail) {
    try { await guiMaQuaEmail(req, user, ma, QMK_HAN_MS); daGui = true; } catch (e) { loiGui = e.message; }
  }
  res.json({ ma, het, ten: user.name, email: user.email, daGui, loiGui });
}));
// Trang Bao cao: dich vu email da bat chua + gui thu
app.get('/api/admin/mail-status', requireAdmin, (req, res) => {
  const ch = cauHinhEmail();
  res.json(ch ? { bat: true, dv: ch.dv, from: ch.nguoiGui.email, canhBao: canhBaoKhoa(ch) } : { bat: false });
});
app.post('/api/admin/mail-test', requireAdmin, asyncRoute(async (req, res) => {
  const to = String(req.body?.to || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) return res.status(400).json({ error: 'Email nhận thử chưa đúng.' });
  try {
    await guiEmail(to, '', 'Hi Hán — email thử', '<p>Email thử từ trang Báo cáo Hi Hán: dịch vụ gửi email đã chạy. 🎉</p>', 'Email thử từ trang Báo cáo Hi Hán: dịch vụ gửi email đã chạy.');
    res.json({ ok: true });
  } catch (e) { res.status(502).json({ error: e.message }); }
}));
app.post('/api/admin/pw-requests/xong', requireAdmin, asyncRoute(async (req, res) => {
  await qmkXongYeuCau({ id: String(req.body?.id || '') });
  res.json({ ok: true });
}));

app.get('/api/auth/me', requireAuth, asyncRoute(async (req, res) => {
  res.json({ user: publicUser(req.user), progress: await userProgress(req.user.id) });
}));

// Lich on tap ngat quang do client gui: { "<chu Han>": { url, box, due, at } } — loc lai truoc khi gop
function docSrsGui(srsIn) {
  const out = {};
  if (!srsIn || typeof srsIn !== 'object' || Array.isArray(srsIn)) return out;
  Object.keys(srsIn).slice(0, 5000).forEach((k) => {
    const e = srsIn[k];
    if (typeof k !== 'string' || k.length > 24 || !e || typeof e !== 'object') return;
    const box = Math.max(0, Math.min(6, Math.round(Number(e.box) || 0)));
    const due = typeof e.due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.due) ? e.due : null;
    const at = Math.round(Number(e.at) || 0);
    if (!due || !at) return;
    out[k] = { url: typeof e.url === 'string' ? e.url.slice(0, 80) : '', box, due, at };
    // sai = so lan sai (toi da 1 lan/ngay; >= 5 la "Tu kho"); n = so lan da on (dem "chu da on") — chi tang
    const sai = Math.max(0, Math.min(9999, Math.round(Number(e.sai) || 0)));
    const n = Math.max(0, Math.min(99999, Math.round(Number(e.n) || 0)));
    if (sai) out[k].sai = sai;
    if (n) out[k].n = n;
  });
  return out;
}
// Gop 1 tu: ban moi hon (at) thang, rieng so lan sai / so lan on lay so lon nhat (khong bao gio giam).
// Tra ve null neu ban dang co moi hon (giu nguyen).
function gopTuSrs(cu, moi) {
  if (cu && (cu.at || 0) >= moi.at) return null;
  const ra = Object.assign({}, moi);
  const sai = Math.max(Number(cu && cu.sai) || 0, Number(moi.sai) || 0);
  const n = Math.max(Number(cu && cu.n) || 0, Number(moi.n) || 0);
  if (sai) ra.sai = sai; else delete ra.sai;
  if (n) ra.n = n; else delete ra.n;
  return ra;
}
// Tro choi (public/js/nho-tu.js): chi gop vai tu vua lam dung / sai vao lich on, khong dung toi diem.
// Tai khoan chua co ban diem nao thi bo qua — trang chu gui ca kho o lan mo toi.
app.post('/api/srs/gop', requireAuth, asyncRoute(async (req, res) => {
  const moi = docSrsGui(req.body?.srs), ks = Object.keys(moi).slice(0, 200);
  const n = ks.length ? await theoLuot('sc:' + req.user.id, async () => {
    const r = await loadScoreOf(req.user.id);
    if (!r) return 0;
    const srs = Object.assign({}, r.srs || {});
    let doi = 0;
    ks.forEach((k) => { const g = gopTuSrs(srs[k], moi[k]); if (g) { srs[k] = g; doi++; } });
    if (doi) await saveScoreOf(req.user.id, Object.assign({}, r, { name: req.user.name, level: req.user.level, srs }));
    return doi;
  }) : 0;
  res.json({ ok: true, n });
}));

// Hoc sinh gui len tong diem THAT (tinh san o client tu du lieu that da
// luu), server luu lai de xep hang VA de dong bo nguoc xuong bat ky
// thiet bi nao khac dang nhap cung tai khoan. studyDays va lessonScores
// duoc GOP (khong ghi de) voi du lieu da co tren server, vi 2 thiet bi
// co the co lich su khac nhau (vd hoc tren dien thoai hom qua, may tinh
// hom nay) — gop lai moi khong bi mat ngay hoc/diem da co.
app.post('/api/scores/sync', requireAuth, asyncRoute(async (req, res) => {
  const totalCorrect = Number(req.body?.totalCorrect) || 0;
  const totalQuestions = Number(req.body?.totalQuestions) || 0;
  const streak = Number(req.body?.streak) || 0;
  const lessonsDone = Number(req.body?.lessonsDone) || 0;
  const incomingDays = Array.isArray(req.body?.studyDays)
    ? req.body.studyDays.filter((d) => typeof d === 'string' && d.length === 10).slice(0, 3660)
    : [];
  // Ra soat 2026-12-01: truoc day nhan BAT KY khoa / kich thuoc nao (gia "da lam bai", phinh DB, moi lan dong bo
  // ghi lai het). Nay: duong dan bai phai la bai THAT trong muc luc, toi da 400 khoa, moi khoa <= 8 KB.
  const incomingLessonScores = {};
  const lsIn = req.body?.lessonScores;
  if (lsIn && typeof lsIn === 'object' && !Array.isArray(lsIn)) {
    Object.keys(lsIn).slice(0, 400).forEach((k) => {
      if (typeof k !== 'string' || k.length > 120) return;
      if (LESSON_URL_RE.test(k) && !MUC_LUC_BAI.theoUrl[k]) return; // bai khong co that
      const v = lsIn[k];
      if (!v || typeof v !== 'object') return;
      let n = 0;
      try { n = JSON.stringify(v).length; } catch (e) { return; }
      if (n > 8000) return;
      incomingLessonScores[k] = v;
    });
  }
  // reviewWrongWords: { "hsk3:1,2,3": ["词典", "腿", ...], ... } — moi nhom
  // bai la 1 khoa. Khac voi studyDays (chi cong don), tu sai co the duoc
  // XOA khoi mang khi hoc sinh tra loi dung lai, nen GHI DE theo tung khoa
  // nhom bai (nhu lessonScores) thay vi gop (union) tung tu — thiet bi vua
  // dong bo se thang cho dung nhom bai no vua sua, cac nhom khac giu nguyen.
  const incomingReviewWrongWords = {};
  if (req.body?.reviewWrongWords && typeof req.body.reviewWrongWords === 'object' && !Array.isArray(req.body.reviewWrongWords)) {
    Object.keys(req.body.reviewWrongWords).slice(0, 200).forEach((key) => {
      if (typeof key !== 'string' || key.length > 100) return;
      const val = req.body.reviewWrongWords[key];
      if (!Array.isArray(val)) return;
      incomingReviewWrongWords[key] = val.filter((w) => typeof w === 'string' && w.length <= 40).slice(0, 500);
    });
  }
  const incomingSrs = docSrsGui(req.body?.srs);
  await theoLuot('sc:' + req.user.id, async () => {
  const truocDo = await loadScoreOf(req.user.id);
  const hadRecord = !!truocDo;
  const existing = truocDo || {};
  const mergedSrs = Object.assign({}, existing.srs || {});
  Object.keys(incomingSrs).forEach((k) => { const g = gopTuSrs(mergedSrs[k], incomingSrs[k]); if (g) mergedSrs[k] = g; });
  // Diem "hom nay" = so cau dung vuot qua MUC CAO NHAT tung dat (peakCorrect),
  // nen lam lai 1 bai cho diem tut roi lam lai cho diem len khong duoc cong 2 lan.
  // Lan dong bo dau tien cua tai khoan chi lay moc (tien do cu tu truoc khi dang
  // nhap khong tinh vao hom nay); moi lan chi nhan toi da 300 cau.
  const oldPeak = existing.peakCorrect == null ? (Number(existing.totalCorrect) || 0) : Number(existing.peakCorrect);
  const newPeak = Math.max(oldPeak, Math.max(0, Math.round(totalCorrect)));
  const gainedCorrect = Math.round(totalCorrect) - oldPeak;
  if (hadRecord && gainedCorrect > 0) {
    await addDailyPoints(req.user.id, vnDayKey(), { lessonCorrect: Math.min(gainedCorrect, 300) });
  }
  const mergedDays = Array.from(new Set((existing.studyDays || []).concat(incomingDays))).sort();
  const mergedLessonScores = Object.assign({}, existing.lessonScores || {}, incomingLessonScores);
  const mergedReviewWrongWords = Object.assign({}, existing.reviewWrongWords || {}, incomingReviewWrongWords);
  const banMoi = {
    name: req.user.name,
    level: req.user.level,
    totalCorrect: Math.max(0, Math.round(totalCorrect)),
    totalQuestions: Math.max(0, Math.round(totalQuestions)),
    streak: Math.max(0, Math.round(streak)),
    lessonsDone: Math.max(0, Math.round(lessonsDone)),
    studyDays: mergedDays,
    lessonScores: mergedLessonScores,
    reviewWrongWords: mergedReviewWrongWords,
    srs: mergedSrs,
    peakCorrect: newPeak,
    updatedAt: new Date().toISOString(),
  };
  await saveScoreOf(req.user.id, banMoi);
  // Bai nao da lam Kiem tra cuoi -> ghi thoi diem (de biet bai giao dung han hay nop muon)
  // chi ghi cac bai VUA gui len (truoc day ghi lai toan bo lich su moi lan dong bo)
  try { await recordPartsDone(req.user.id, incomingLessonScores); } catch (err) { console.error('recordLessonDone', err.message); }
  });
  // Ngay em dung the giu chuoi / da sua chuoi (chuoi-giu.js kiem con the moi nhan)
  if (HOC_THEM_DEPS.chuoiGiu && req.body?.chuoiGiu) {
    try { await HOC_THEM_DEPS.chuoiGiu.gop(req.user.id, req.body.chuoiGiu); } catch (err) { console.error('Chuoi giu gop:', err.message); }
  }
  res.json({ ok: true, progress: await userProgress(req.user.id) });
}));

// Bai dang lam do: client gui len nhung bai vua thay doi (gop theo tung phan).
app.post('/api/resume/sync', requireAuth, asyncRoute(async (req, res) => {
  const incoming = req.body && req.body.resumeState;
  if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
    return res.status(400).json({ error: 'Thiếu dữ liệu bài đang làm.' });
  }
  const merged = mergeResumeState(await loadResume(req.user.id), incoming);
  await saveResume(req.user.id, merged);
  res.json({ ok: true });
}));

// ── Doc GON cho cac bang xep hang (mo trang chu la goi): chi lay vai cot, KHONG SELECT * (cot
// LONGTEXT study_days/lesson_scores/srs cua moi hoc sinh, roi JSON.parse tung dong). Ket qua
// giong het loadUsers()/loadScores() o nhung truong bang xep hang dung.
async function loadUsersGon() { // [{ id, name, level }]
  if (!USE_DB) return (readJsonFile(USERS_FILE) || []).map((u) => ({ id: u.id, name: u.name, level: u.level }));
  const [rows] = await dbPool.query('SELECT id, name, level FROM users');
  return rows.map((r) => ({ id: r.id, name: r.name, level: r.level }));
}
async function loadStreaksGon() { // { userId: streak }
  const out = {};
  if (!USE_DB) {
    const all = readJsonFile(SCORES_FILE) || {};
    Object.keys(all).forEach((id) => { out[id] = (all[id] || {}).streak; });
    return out;
  }
  const [rows] = await dbPool.query('SELECT user_id, streak FROM scores');
  rows.forEach((r) => { out[r.user_id] = r.streak; });
  return out;
}
async function loadScoresGon() { // [{ name, level, totalCorrect, totalQuestions, streak }] theo thu tu cua loadScores()
  if (!USE_DB) {
    const all = readJsonFile(SCORES_FILE) || {};
    return Object.keys(all).map((id) => {
      const s = all[id];
      return { name: s.name, level: s.level, totalCorrect: s.totalCorrect, totalQuestions: s.totalQuestions, streak: s.streak };
    });
  }
  const [rows] = await dbPool.query('SELECT user_id, name, level, total_correct, total_questions, streak FROM scores');
  return rows.map((r) => ({ name: r.name, level: r.level, totalCorrect: r.total_correct, totalQuestions: r.total_questions, streak: r.streak }));
}
// Nho du lieu nguon cua bang xep hang 30 giay (giong bxhNho): trang chu goi /today + /stars moi lan
// mo. Nho PROMISE (yeu cau den cung luc dung chung 1 lan doc); doc loi thi bo khoi bo nho ngay.
const LB_NHO_MS = 30000;
const lbNho = new Map();
function lbNhoLay(khoa, tai) {
  const now = Date.now();
  const c = lbNho.get(khoa);
  if (c && now - c.t < LB_NHO_MS) return c.p;
  lbNho.forEach((v, k) => { if (now - v.t >= LB_NHO_MS) lbNho.delete(k); });
  const p = Promise.resolve().then(tai);
  lbNho.set(khoa, { t: now, p });
  p.catch(() => { const x = lbNho.get(khoa); if (x && x.p === p) lbNho.delete(khoa); });
  return p;
}

// Bang xep hang cong khai: nho 60 giay (truoc day moi lan mo deu doc diem cua moi hoc sinh)
let bxhNho = { t: 0, data: null };
// Khach chua dang nhap chi thay ten goi + chu cai dau cua ho ("Nguyen Thanh Huyen" -> "Huyen N."):
// bang vang nam ngay tren trang chu cong khai, khong de lo ho ten day du cua hoc sinh.
function tenCongKhai(name, daDangNhap) {
  const t = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (daDangNhap || t.length < 2) return String(name || '');
  return t[t.length - 1] + ' ' + t[0].charAt(0).toUpperCase() + '.';
}
app.get('/api/leaderboard', asyncRoute(async (req, res) => {
  const xem = !!(await optionalUserId(req));
  const anTen = (d) => (xem ? d : { leaderboard: d.leaderboard.map((r) => Object.assign({}, r, { name: tenCongKhai(r.name, false) })) });
  if (bxhNho.data && Date.now() - bxhNho.t < 60000) return res.json(anTen(bxhNho.data));
  const rows = await loadScoresGon(); // chi cac cot can (khong parse study_days/lesson_scores/srs cua moi hoc sinh)
  rows.sort((a, b) => b.totalCorrect - a.totalCorrect || b.streak - a.streak);
  const top = rows.slice(0, 50).map((row, i) => ({
    rank: i + 1,
    name: row.name,
    level: row.level,
    totalCorrect: row.totalCorrect,
    totalQuestions: row.totalQuestions,
    streak: row.streak,
  }));
  bxhNho = { t: Date.now(), data: { leaderboard: top } };
  res.json(anTen({ leaderboard: top }));
}));

// ══════════════════════════════════════════════════════════════════
// Bang vang hom nay (trang chu): vinh danh top 5 hoc sinh co nhieu cau tra
// loi dung nhat TRONG NGAY theo gio Viet Nam. Diem = cau dung khi hoc bai
// (phan tang them moi lan dong bo) + cau dung o luot thi thu dau tien.
// ══════════════════════════════════════════════════════════════════
const DAILY_POINTS_FILE = path.join(DATA_DIR, 'daily_points.json');
const VN_OFFSET_MS = 7 * 3600 * 1000;

function vnDayKey(ms) {
  return new Date((ms || Date.now()) + VN_OFFSET_MS).toISOString().slice(0, 10);
}
function secondsToVnMidnight() {
  const vnNow = Date.now() + VN_OFFSET_MS;
  const next = Math.floor(vnNow / 86400000 + 1) * 86400000;
  return Math.max(0, Math.round((next - vnNow) / 1000));
}

// ── Bai dang lam do (hoc sinh quay lai lam tiep, doi thiet bi van giu) ──
// Luu rieng 1 dong / hoc sinh (khong nhet vao bang scores) de bang xep hang
// khong phai doc them du lieu nay. Cau truc giong localStorage hyv_resume:
// { "<lessonUrl>": { "<phan>": { t: ms, v: trang thai | null } } }.
const RESUME_FILE = path.join(DATA_DIR, 'resume.json');
const RESUME_TTL_MS = 90 * 864e5;
const RESUME_TOMBSTONE_MS = 30 * 864e5;
const RESUME_MAX_BYTES = 400 * 1024;
const RESUME_ENTRY_MAX_BYTES = 24 * 1024;

async function initResumeTable() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS resume_states (' +
      'user_id VARCHAR(36) PRIMARY KEY, ' +
      'data LONGTEXT, ' +
      'updated_ms BIGINT NOT NULL, ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
}

async function loadResume(userId) {
  if (!USE_DB) {
    const all = readJsonFile(RESUME_FILE) || {};
    return all[userId] || {};
  }
  const [rows] = await dbPool.query('SELECT data FROM resume_states WHERE user_id = ?', [userId]);
  if (!rows.length) return {};
  try { return JSON.parse(rows[0].data || '{}') || {}; } catch (e) { return {}; }
}

async function saveResume(userId, data) {
  const now = Date.now();
  if (!USE_DB) {
    const all = readJsonFile(RESUME_FILE) || {};
    all[userId] = data;
    writeJsonFile(RESUME_FILE, all);
    return;
  }
  await dbPool.query(
    'INSERT INTO resume_states (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)',
    [userId, JSON.stringify(data), now]
  );
}

// Gop ban hoc sinh gui len vao ban dang luu: tung phan lay ban co moc thoi gian moi hon.
function mergeResumeState(existing, incoming) {
  const now = Date.now();
  const out = existing && typeof existing === 'object' ? existing : {};
  if (incoming && typeof incoming === 'object' && !Array.isArray(incoming)) {
    Object.keys(incoming).slice(0, 300).forEach((url) => {
      if (typeof url !== 'string' || url.length > 160 || !/^\/lessons\/[\w.-]+\.html$/.test(url)) return;
      const parts = incoming[url];
      if (!parts || typeof parts !== 'object' || Array.isArray(parts)) return;
      Object.keys(parts).slice(0, 60).forEach((key) => {
        if (typeof key !== 'string' || key.length > 60) return;
        const e = parts[key];
        if (!e || typeof e !== 'object' || typeof e.t !== 'number' || !isFinite(e.t)) return;
        const t = Math.min(Math.round(e.t), now + 5 * 60 * 1000);
        const v = e.v === undefined ? null : e.v;
        if (v !== null && Buffer.byteLength(JSON.stringify(v), 'utf8') > RESUME_ENTRY_MAX_BYTES) return;
        out[url] = out[url] || {};
        const cur = out[url][key];
        if (!cur || typeof cur.t !== 'number' || t > cur.t) out[url][key] = { t, v };
      });
    });
  }
  // Don dep: bo ban qua cu va dau "da xoa" qua 30 ngay
  Object.keys(out).forEach((url) => {
    const parts = out[url] || {};
    Object.keys(parts).forEach((key) => {
      const e = parts[key];
      if (!e || now - e.t > RESUME_TTL_MS || (e.v === null && now - e.t > RESUME_TOMBSTONE_MS)) delete parts[key];
    });
    if (!Object.keys(parts).length) delete out[url];
  });
  // Qua lon thi bo dan cac bai lau khong dong toi nhat
  let size = Buffer.byteLength(JSON.stringify(out), 'utf8');
  if (size > RESUME_MAX_BYTES) {
    const byAge = Object.keys(out).map((url) => ({
      url, last: Math.max.apply(null, Object.values(out[url]).map((e) => e.t)),
    })).sort((a, b) => a.last - b.last);
    for (const item of byAge) {
      if (size <= RESUME_MAX_BYTES) break;
      delete out[item.url];
      size = Buffer.byteLength(JSON.stringify(out), 'utf8');
    }
  }
  return out;
}

async function initDailyPointsTable() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS daily_points (' +
      'user_id VARCHAR(36) NOT NULL, ' +
      'day CHAR(10) NOT NULL, ' +
      'lesson_correct INT NOT NULL DEFAULT 0, ' +
      'exam_correct INT NOT NULL DEFAULT 0, ' +
      'updated_ms BIGINT NOT NULL, ' +
      'PRIMARY KEY (user_id, day), ' +
      'INDEX idx_day (day), ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
}

async function addDailyPoints(userId, day, add) {
  const lesson = Math.max(0, Math.round(add.lessonCorrect || 0));
  const exam = Math.max(0, Math.round(add.examCorrect || 0));
  if (!lesson && !exam) return;
  const now = Date.now();
  if (!USE_DB) {
    const all = readJsonFile(DAILY_POINTS_FILE) || {};
    const dayMap = all[day] || (all[day] = {});
    const rec = dayMap[userId] || (dayMap[userId] = { lessonCorrect: 0, examCorrect: 0, updatedMs: now });
    rec.lessonCorrect += lesson;
    rec.examCorrect += exam;
    rec.updatedMs = now;
    // chi giu 14 ngay gan nhat de file khong phinh ra
    Object.keys(all).sort().slice(0, -14).forEach((d) => { delete all[d]; });
    writeJsonFile(DAILY_POINTS_FILE, all);
    return;
  }
  await dbPool.query(
    'INSERT INTO daily_points (user_id, day, lesson_correct, exam_correct, updated_ms) VALUES (?,?,?,?,?) ' +
      'ON DUPLICATE KEY UPDATE lesson_correct = lesson_correct + VALUES(lesson_correct), ' +
      'exam_correct = exam_correct + VALUES(exam_correct), updated_ms = VALUES(updated_ms)',
    [userId, day, lesson, exam, now]
  );
}

async function loadDailyPoints(day) {
  if (!USE_DB) {
    const dayMap = (readJsonFile(DAILY_POINTS_FILE) || {})[day] || {};
    return Object.keys(dayMap).map((userId) => Object.assign({ userId }, dayMap[userId]));
  }
  const [rows] = await dbPool.query('SELECT * FROM daily_points WHERE day = ?', [day]);
  return rows.map((r) => ({ userId: r.user_id, lessonCorrect: r.lesson_correct, examCorrect: r.exam_correct, updatedMs: Number(r.updated_ms) }));
}

// Tong diem tung hoc sinh trong cac ngay tu `from` den `to` (khoa ngay gio VN, tinh ca 2 dau)
async function loadPointsRange(from, to) {
  const out = {};
  if (!USE_DB) {
    const all = readJsonFile(DAILY_POINTS_FILE) || {};
    Object.keys(all).forEach((day) => {
      if (day < from || day > to) return;
      const dayMap = all[day] || {};
      Object.keys(dayMap).forEach((userId) => {
        const r = dayMap[userId] || {};
        const o = out[userId] || (out[userId] = { lessonCorrect: 0, examCorrect: 0, updatedMs: 0 });
        o.lessonCorrect += r.lessonCorrect || 0;
        o.examCorrect += r.examCorrect || 0;
        o.updatedMs = Math.max(o.updatedMs, r.updatedMs || 0);
      });
    });
    return out;
  }
  const [rows] = await dbPool.query(
    'SELECT user_id, SUM(lesson_correct) AS lc, SUM(exam_correct) AS ec, MAX(updated_ms) AS um FROM daily_points WHERE day >= ? AND day <= ? GROUP BY user_id',
    [from, to]
  );
  rows.forEach((r) => { out[r.user_id] = { lessonCorrect: Number(r.lc) || 0, examCorrect: Number(r.ec) || 0, updatedMs: Number(r.um) || 0 }; });
  return out;
}
function dayKeyAdd(key, n) {
  return new Date(Date.parse(key + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
}

// Pham vi bang xep hang: "Lop em" (mac dinh khi hoc sinh da vao lop) hoac "Toan truong".
// ?scope=class|school; khong gui = tu chon. Hoc sinh chua vao lop thi luon la toan truong.
async function lbScopeOf(req, meId) {
  const want = req.query.scope === 'school' ? 'school' : 'auto';
  let lop = null;
  if (meId) {
    const st = await loadClassState();
    const mem = st.members[meId];
    const cls = mem && st.classes.find((c) => c.id === mem.classId);
    if (cls) lop = { name: cls.name, ids: new Set(Object.keys(st.members).filter((u) => st.members[u].classId === cls.id)) };
  }
  const scope = lop && want !== 'school' ? 'class' : 'school';
  return { scope, myClass: lop ? { name: lop.name } : null, allow: scope === 'class' ? lop.ids : null };
}

// "Tien bo nhat tuan": xep theo so diem/sao TANG THEM so voi tuan truoc (so tuyet doi,
// khong chia ti le de 1 em tu 1 len 5 diem khong thanh "tang 400%"). Phai hoc du
// mot muc toi thieu trong tuan nay moi duoc vao bang.
const IMPROVE_MIN_POINTS = 20; // it nhat 20 cau dung trong tuan nay
const IMPROVE_MIN_POINTS_GAIN = 5;
const IMPROVE_MIN_STARS = 30;  // it nhat 30 sao trong tuan nay
const IMPROVE_MIN_STARS_GAIN = 10;

// ?period=day (hom nay) | week (tuan nay) | improve (tien bo nhat tuan).
// Khong gui period: hoc sinh co lop -> tuan nay, con lai -> hom nay.
app.get('/api/leaderboard/today', asyncRoute(async (req, res) => {
  const day = vnDayKey();
  const meId = await optionalUserId(req);
  const pham = await lbScopeOf(req, meId);
  const period = ['day', 'week', 'improve'].includes(req.query.period) ? req.query.period : (pham.myClass ? 'week' : 'day');
  const week = vnWeekKey();
  // So ngay da qua trong tuan (0 = thu Hai). Tien bo: so voi CUNG SO NGAY dau tuan truoc.
  const soNgay = Math.round((Date.parse(day) - Date.parse(week)) / 86400000);
  // (du lieu nguon nho 30 giay — lbNhoLay; chi doc, khong sua cac doi tuong nho)
  const [pts, prev, users, streaks] = await Promise.all([
    period === 'day'
      ? lbNhoLay('ngay|' + day, async () => { const o = {}; (await loadDailyPoints(day)).forEach((d) => { o[d.userId] = d; }); return o; })
      : lbNhoLay('khoang|' + week + '|' + day, () => loadPointsRange(week, day)),
    period === 'improve'
      ? lbNhoLay('khoang|' + dayKeyAdd(week, -7) + '|' + dayKeyAdd(week, -7 + soNgay), () => loadPointsRange(dayKeyAdd(week, -7), dayKeyAdd(week, -7 + soNgay)))
      : null,
    lbNhoLay('users', loadUsersGon),
    lbNhoLay('streaks', loadStreaksGon),
  ]);
  const userById = {};
  users.forEach((u) => { userById[u.id] = u; });
  const board = Object.keys(pts)
    .filter((id) => userById[id] && (!pham.allow || pham.allow.has(id)))
    .map((id) => {
      const d = pts[id];
      const sc = { streak: streaks[id] };
      const points = (d.lessonCorrect || 0) + (d.examCorrect || 0);
      const r = {
        userId: id,
        name: userById[id].name,
        level: userById[id].level,
        lessonCorrect: d.lessonCorrect || 0,
        examCorrect: d.examCorrect || 0,
        points,
        streak: sc.streak || 0,
        updatedMs: d.updatedMs || 0,
      };
      if (prev) {
        const p = prev[id];
        r.thisWeek = points;
        r.lastWeek = p ? (p.lessonCorrect || 0) + (p.examCorrect || 0) : 0;
        r.points = points - r.lastWeek; // diem tang them
      }
      return r;
    })
    .filter((r) => (prev ? r.thisWeek >= IMPROVE_MIN_POINTS && r.points >= IMPROVE_MIN_POINTS_GAIN : r.points > 0))
    // bang diem thi chuoi ngay hoc dai hon dung tren, roi ai dat diem som hon
    .sort((a, b) => b.points - a.points || (prev ? b.thisWeek - a.thisWeek : 0) || b.streak - a.streak || a.updatedMs - b.updatedMs);
  const toRow = (r, i) => {
    const row = {
      rank: i + 1, name: tenCongKhai(r.name, !!meId), level: r.level, points: r.points,
      lessonCorrect: r.lessonCorrect, examCorrect: r.examCorrect, streak: r.streak, isMe: r.userId === meId,
    };
    if (prev) { row.gain = r.points; row.thisWeek = r.thisWeek; row.lastWeek = r.lastWeek; }
    return row;
  };
  const meIdx = meId ? board.findIndex((r) => r.userId === meId) : -1;
  const fifth = board[4];
  res.json({
    period,
    scope: pham.scope,
    myClass: pham.myClass,
    week,
    minPoints: period === 'improve' ? IMPROVE_MIN_POINTS : null,
    date: day,
    resetInSec: period === 'day' ? secondsToVnMidnight() : secondsToVnWeekEnd(),
    count: board.length,
    top: board.slice(0, 5).map(toRow),
    me: meIdx >= 0 ? toRow(board[meIdx], meIdx) : null,
    // so diem con thieu de chen vao top 5 (neu minh dang dung ngoai top 5)
    toTop5: meIdx >= 5 && fifth ? fifth.points - board[meIdx].points + 1 : null,
  });
}));

// ══════════════════════════════════════════════════════════════════
// Ngoi sao cham chi: +5 sao lan dau mo web moi ngay, +5 sao cho moi 5 phut
// hoc that (tab dang mo va co thao tac). May chu tu dem gio theo thoi gian
// thuc troi qua giua 2 lan client bao, nen khong gui gia gio hoc len duoc;
// mo 2 tab cung luc cung khong duoc tinh gap doi.
// ══════════════════════════════════════════════════════════════════
const STARS_FILE = path.join(DATA_DIR, 'stars.json');
const STAR_VISIT = 5;          // sao khi mo web, 1 lan / ngay (gio VN)
const STAR_BLOCK_SEC = 300;    // moi 5 phut hoc...
const STAR_PER_BLOCK = 5;      // ...duoc 5 sao
const STAR_DAY_CAP = 120;      // toi da 120 sao / ngay tu gio hoc (= 2 tieng)
const STAR_TICK_MAX_SEC = 90;  // moi lan client bao toi da 90 giay
// +1 sao ngay khi tra loi dung 1 cau. Moi cau co 1 khoa (bai + phan + so thu
// tu); may chu ghi nho khoa da thuong nen lam lai cau cu khong duoc them sao.
// Gioi han/ngay chan viec tu che khoa gia.
const STAR_ANSWER_DAY_CAP = 300;
const STAR_TASKS = 10;         // sao khi xong ca 3 "nhiem vu hom nay" (1 lan / ngay)
// +1 sao moi cau dung trong tro choi (/game, quiz nghieng dau, van dong, choi tren lop).
// Game sinh cau ngau nhien nen khong nho khoa tung cau nhu bai tap — chi dem, co tran
// rieng moi ngay de hoc sinh van phai hoc bai moi co nhieu sao.
const STAR_GAME_DAY_CAP = 80;
const STAR_GAME_MIN_MS = 700;  // it nhat 0,7 giay moi cau — chan gui so ao
const starGameLuc = new Map(); // userId -> lan cuoi cong sao game (ms)
const STAR_ANSWERS_FILE = path.join(DATA_DIR, 'star_answers.json');
const STAR_KEY_RE = /^[\w\/.:|㐀-鿿-]{3,160}$/u;

async function initStarsTable() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS stars (' +
      'user_id VARCHAR(36) PRIMARY KEY, ' +
      'total INT NOT NULL DEFAULT 0, ' +
      'carry_sec INT NOT NULL DEFAULT 0, ' +
      'day CHAR(10), ' +
      'day_visit TINYINT NOT NULL DEFAULT 0, ' +
      'day_stars INT NOT NULL DEFAULT 0, ' +
      'last_tick_ms BIGINT NOT NULL DEFAULT 0, ' +
      'updated_ms BIGINT NOT NULL, ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS star_answers (' +
      'user_id VARCHAR(36) NOT NULL, ' +
      'qkey VARCHAR(160) NOT NULL, ' +
      'PRIMARY KEY (user_id, qkey), ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  for (const col of ['answer_peak INT NULL', 'day_answer INT NOT NULL DEFAULT 0', 'day_tasks TINYINT NOT NULL DEFAULT 0', 'day_sec INT NOT NULL DEFAULT 0',
    'week CHAR(10) NULL', 'week_stars INT NOT NULL DEFAULT 0', 'prev_week CHAR(10) NULL', 'prev_week_stars INT NOT NULL DEFAULT 0',
    'day_game INT NOT NULL DEFAULT 0']) {
    try {
      await dbPool.query('ALTER TABLE stars ADD COLUMN ' + col);
    } catch (err) {
      if (err.code !== 'ER_DUP_FIELDNAME') throw err;
    }
  }
}
function blankStar() {
  return { total: 0, carrySec: 0, day: '', dayVisit: 0, dayStars: 0, dayAnswer: 0, dayTasks: 0, daySec: 0, dayGame: 0, week: '', weekStars: 0, prevWeek: '', prevWeekStars: 0, answerPeak: null, lastTickMs: 0, updatedMs: 0 };
}
async function loadStar(userId) {
  if (!USE_DB) {
    const all = readJsonFile(STARS_FILE) || {};
    return Object.assign(blankStar(), all[userId] || {});
  }
  const [rows] = await dbPool.query('SELECT * FROM stars WHERE user_id = ?', [userId]);
  if (!rows.length) return blankStar();
  const r = rows[0];
  return {
    total: r.total, carrySec: r.carry_sec, day: r.day || '', dayVisit: r.day_visit, dayStars: r.day_stars,
    dayAnswer: r.day_answer || 0, dayTasks: r.day_tasks || 0, daySec: r.day_sec || 0, dayGame: r.day_game || 0, week: r.week || '', weekStars: r.week_stars || 0,
    prevWeek: r.prev_week || '', prevWeekStars: r.prev_week_stars || 0,
    answerPeak: r.answer_peak == null ? null : r.answer_peak,
    lastTickMs: Number(r.last_tick_ms), updatedMs: Number(r.updated_ms),
  };
}
// Su kien cho nong trai (nong-trai-thidua.js): moi lan luu sao (dua hoc 24 gio), cham diem mieng (Co thuong)
const suKienNt = new (require('events'))();
function baoNt(ten, ...a) { try { suKienNt.emit(ten, ...a); } catch (e) { console.error('Nong trai su kien ' + ten + ':', e.message); } }
async function saveStar(userId, s) {
  s.updatedMs = Date.now();
  baoNt('sao', userId, s);
  if (!USE_DB) {
    const all = readJsonFile(STARS_FILE) || {};
    all[userId] = s;
    writeJsonFile(STARS_FILE, all);
    return;
  }
  await dbPool.query(
    'INSERT INTO stars (user_id,total,carry_sec,day,day_visit,day_stars,day_answer,day_tasks,day_sec,day_game,week,week_stars,prev_week,prev_week_stars,answer_peak,last_tick_ms,updated_ms) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ' +
      'ON DUPLICATE KEY UPDATE total=VALUES(total), carry_sec=VALUES(carry_sec), day=VALUES(day), day_visit=VALUES(day_visit), ' +
      'day_stars=VALUES(day_stars), day_answer=VALUES(day_answer), day_tasks=VALUES(day_tasks), day_sec=VALUES(day_sec), day_game=VALUES(day_game), week=VALUES(week), week_stars=VALUES(week_stars), prev_week=VALUES(prev_week), prev_week_stars=VALUES(prev_week_stars), ' +
      'answer_peak=VALUES(answer_peak), last_tick_ms=VALUES(last_tick_ms), updated_ms=VALUES(updated_ms)',
    [userId, s.total, s.carrySec, s.day, s.dayVisit, s.dayStars, s.dayAnswer || 0, s.dayTasks || 0, s.daySec || 0, s.dayGame || 0, s.week || null, s.weekStars || 0, s.prevWeek || null, s.prevWeekStars || 0,
      s.answerPeak == null ? null : s.answerPeak, s.lastTickMs, s.updatedMs]
  );
}
async function loadAllStars() {
  if (!USE_DB) {
    const all = readJsonFile(STARS_FILE) || {};
    return Object.keys(all).map((id) => Object.assign({ userId: id }, blankStar(), all[id]));
  }
  const [rows] = await dbPool.query('SELECT user_id, total, day, day_visit, day_stars, day_answer, day_tasks, day_game, week, week_stars, prev_week, prev_week_stars, updated_ms FROM stars WHERE total > 0 ORDER BY total DESC, updated_ms ASC LIMIT 2000');
  return rows.map((r) => ({ userId: r.user_id, total: r.total, day: r.day || '', dayVisit: r.day_visit, dayStars: r.day_stars, dayAnswer: r.day_answer || 0,
    dayTasks: r.day_tasks || 0, dayGame: r.day_game || 0, week: r.week || '', weekStars: r.week_stars || 0,
    prevWeek: r.prev_week || '', prevWeekStars: r.prev_week_stars || 0, updatedMs: Number(r.updated_ms) }));
}
// So sao cua mot nhom hoc sinh (bang lop / so diem): { userId: { total, week } }
async function loadStarsFor(userIds) {
  const ids = (userIds || []).filter(Boolean);
  const out = {};
  if (!ids.length) return out;
  const week = vnWeekKey();
  let rows;
  if (!USE_DB) {
    const all = readJsonFile(STARS_FILE) || {};
    rows = ids.filter((id) => all[id]).map((id) => Object.assign({ userId: id }, blankStar(), all[id]));
  } else {
    const [r] = await dbPool.query('SELECT user_id, total, week, week_stars FROM stars WHERE user_id IN (?)', [ids]);
    rows = r.map((x) => ({ userId: x.user_id, total: x.total, week: x.week || '', weekStars: x.week_stars || 0 }));
  }
  rows.forEach((x) => { out[x.userId] = { total: x.total || 0, week: x.week === week ? (x.weekStars || 0) : 0 }; });
  return out;
}
// Tuan tinh tu thu Hai (gio VN); khoa = ngay thu Hai dau tuan
function vnWeekKey(ms) {
  const d = new Date((ms || Date.now()) + VN_OFFSET_MS);
  const dow = (d.getUTCDay() + 6) % 7; // 0 = thu Hai
  return new Date(d.getTime() - dow * 86400000).toISOString().slice(0, 10);
}
function secondsToVnWeekEnd() {
  const monday = Date.parse(vnWeekKey() + 'T00:00:00Z') - VN_OFFSET_MS;
  return Math.max(0, Math.round((monday + 7 * 86400000 - Date.now()) / 1000));
}
// Sang ngay / tuan moi (gio VN) thi dat lai phan "hom nay" / "tuan nay"
function rollStarDay(s) {
  const day = vnDayKey();
  if (s.day !== day) { s.day = day; s.dayVisit = 0; s.dayStars = 0; s.dayAnswer = 0; s.dayTasks = 0; s.daySec = 0; s.dayGame = 0; }
  const week = vnWeekKey();
  // giu lai so sao tuan truoc de tinh "Tien bo nhat tuan"
  if (s.week !== week) { s.prevWeek = s.week || ''; s.prevWeekStars = s.weekStars || 0; s.week = week; s.weekStars = 0; }
}
// So sao cua tuan truoc lien ke (0 neu tuan do khong hoc)
function starsLastWeek(s) {
  const lw = vnWeekKey(Date.now() - 7 * 86400000);
  if (s.week === lw) return s.weekStars || 0;
  if (s.prevWeek === lw) return s.prevWeekStars || 0;
  return 0;
}
// Moi lan cong sao deu cong ca vao tong va vao "tuan nay"
function addStars(s, n) {
  s.total += n;
  s.weekStars = (s.weekStars || 0) + n;
}
function starsToday(s) {
  return s.dayStars + (s.dayAnswer || 0) + (s.dayGame || 0) + (s.dayVisit ? STAR_VISIT : 0) + (s.dayTasks ? STAR_TASKS : 0);
}
function starView(s, awarded, answerAwarded) {
  return {
    total: s.total,
    secToNext: STAR_BLOCK_SEC - s.carrySec,
    today: starsToday(s),
    todayMin: Math.floor((s.daySec || 0) / 60),
    tasksDone: !!s.dayTasks,
    tasksStars: STAR_TASKS,
    answerAwarded: answerAwarded || 0,
    capped: s.dayStars >= STAR_DAY_CAP,
    awarded: awarded || 0,
    blockSec: STAR_BLOCK_SEC,
    perBlock: STAR_PER_BLOCK,
    gameToday: s.dayGame || 0,
    gameCap: STAR_GAME_DAY_CAP,
  };
}

app.get('/api/stars/me', requireAuth, asyncRoute(async (req, res) => {
  const s = await loadStar(req.user.id);
  rollStarDay(s);
  res.json(starView(s, 0));
}));

// Mo web: cong sao lan dau trong ngay, va lay moc bat dau dem gio cho phien nay.
app.post('/api/stars/visit', requireAuth, asyncRoute(async (req, res) => {
  const s = await loadStar(req.user.id);
  rollStarDay(s);
  let awarded = 0;
  if (!s.dayVisit) { s.dayVisit = 1; addStars(s, STAR_VISIT); awarded = STAR_VISIT; }
  s.lastTickMs = Date.now();
  await saveStar(req.user.id, s);
  res.json(starView(s, awarded));
}));

// Ghi cac khoa cau moi dung; tra ve so khoa CHUA tung duoc thuong.
async function addStarAnswerKeys(userId, keys) {
  if (!keys.length) return 0;
  if (!USE_DB) {
    const all = readJsonFile(STAR_ANSWERS_FILE) || {};
    const mine = all[userId] || (all[userId] = {});
    let fresh = 0;
    keys.forEach((k) => { if (!mine[k]) { mine[k] = 1; fresh++; } });
    if (fresh) writeJsonFile(STAR_ANSWERS_FILE, all);
    return fresh;
  }
  const [r] = await dbPool.query(
    'INSERT IGNORE INTO star_answers (user_id, qkey) VALUES ' + keys.map(() => '(?,?)').join(','),
    keys.flatMap((k) => [userId, k])
  );
  return r.affectedRows || 0;
}

// Hoc sinh vua tra loi dung: +1 sao cho moi cau dung lan dau.
app.post('/api/stars/correct', requireAuth, asyncRoute(async (req, res) => {
  const keys = Array.from(new Set(
    (Array.isArray(req.body?.keys) ? req.body.keys : [])
      .filter((k) => typeof k === 'string' && STAR_KEY_RE.test(k))
  )).slice(0, 50);
  const s = await loadStar(req.user.id);
  rollStarDay(s);
  const room = Math.max(0, STAR_ANSWER_DAY_CAP - (s.dayAnswer || 0));
  let gained = 0;
  if (room > 0 && keys.length) {
    // Da het han muc trong ngay thi khong ghi khoa, de hom sau lam lai van duoc sao
    const fresh = await addStarAnswerKeys(req.user.id, keys.slice(0, room));
    gained = Math.min(fresh, room);
    addStars(s, gained);
    s.dayAnswer = (s.dayAnswer || 0) + gained;
    if (gained) await saveStar(req.user.id, s);
  }
  res.json(starView(s, 0, gained));
}));

// Tro choi: client gom cac cau dung roi gui { n } (1–10). Khong cho nhanh hon 0,7 giay / cau
// tinh tu lan cong truoc, va khong qua tran STAR_GAME_DAY_CAP moi ngay.
app.post('/api/stars/game', requireAuth, asyncRoute(async (req, res) => {
  let n = Math.max(0, Math.min(10, Math.floor(Number(req.body?.n) || 0)));
  const now = Date.now();
  const truoc = starGameLuc.get(req.user.id) || 0;
  if (truoc) n = Math.min(n, Math.floor((now - truoc) / STAR_GAME_MIN_MS));
  const s = await loadStar(req.user.id);
  rollStarDay(s);
  const gained = Math.max(0, Math.min(n, STAR_GAME_DAY_CAP - (s.dayGame || 0)));
  if (gained) {
    starGameLuc.set(req.user.id, now);
    addStars(s, gained);
    s.dayGame = (s.dayGame || 0) + gained;
    await saveStar(req.user.id, s);
  } else if (!truoc) starGameLuc.set(req.user.id, now);
  // Nhiem vu vui hoc (vui-hoc.js): tinh ca khi da het tran sao — em van dang choi that
  let nv = null;
  if (n > 0 && HOC_THEM_DEPS.vuiHoc) {
    const tro = HOC_THEM_DEPS.vuiHoc.troTuTrang(typeof req.body?.tro === 'string' ? req.body.tro : (req.get('referer') || ''));
    if (tro) { try { nv = await HOC_THEM_DEPS.vuiHoc.ghi(req.user.id, tro, n); } catch (e) { console.error('Vui hoc ghi:', e.message); } }
  }
  res.json(Object.assign(starView(s, 0), { gameAwarded: gained }, nv ? { vuiHoc: nv } : {}));
}));

// Cong n sao tro choi do MAY CHU tinh (ho-chieu.js) — chung tran ngay voi POST /api/stars/game
async function congSaoGame(uid, n) {
  const s = await loadStar(uid);
  rollStarDay(s);
  const nhan = Math.max(0, Math.min(Math.floor(n) || 0, STAR_GAME_DAY_CAP - (s.dayGame || 0)));
  if (nhan) { addStars(s, nhan); s.dayGame = (s.dayGame || 0) + nhan; await saveStar(uid, s); }
  return { nhan, tong: s.total };
}

// Xong ca 3 "nhiem vu hom nay" (on tu cu + hoc tiep + doc thanh ngu): +10 sao, 1 lan / ngay.
app.post('/api/stars/tasks', requireAuth, asyncRoute(async (req, res) => {
  const s = await loadStar(req.user.id);
  rollStarDay(s);
  let awarded = 0;
  if (!s.dayTasks) { s.dayTasks = 1; addStars(s, STAR_TASKS); awarded = STAR_TASKS; await saveStar(req.user.id, s); }
  res.json(starView(s, awarded));
}));

// "📅 Hom nay em on gi" (public/js/on-hom-nay.js): xong ke hoach on cua ngay -> +5 sao, 1 lan / ngay (gio VN).
// Ghi bang 1 khoa trong star_answers ('/onhn-xong|<ngay VN>') nen bam lai / goi lai khong duoc them,
// va trang Bao cao doc chinh khoa nay de hien "Da on hom nay ✓".
const STAR_OHN = 5;
function khoaOnHomNay(day) { return '/onhn-xong|' + (day || vnDayKey()); }
app.post('/api/stars/on-hom-nay', requireAuth, asyncRoute(async (req, res) => {
  const s = await loadStar(req.user.id);
  rollStarDay(s);
  let awarded = 0;
  const fresh = await addStarAnswerKeys(req.user.id, [khoaOnHomNay()]);
  if (fresh) {
    addStars(s, STAR_OHN);
    s.dayAnswer = (s.dayAnswer || 0) + STAR_OHN;
    awarded = STAR_OHN;
    await saveStar(req.user.id, s);
  }
  res.json(Object.assign(starView(s, 0), { ohnAwarded: awarded }));
}));
// Nhung hoc sinh (trong danh sach) da xong ke hoach on hom nay: Set userId
async function daOnHomNay(userIds) {
  const ids = (userIds || []).filter(Boolean);
  const out = new Set();
  if (!ids.length) return out;
  const key = khoaOnHomNay();
  if (!USE_DB) {
    const all = readJsonFile(STAR_ANSWERS_FILE) || {};
    ids.forEach((id) => { if (all[id] && all[id][key]) out.add(id); });
    return out;
  }
  const [rows] = await dbPool.query('SELECT user_id FROM star_answers WHERE qkey = ? AND user_id IN (?)', [key, ids]);
  rows.forEach((r) => out.add(r.user_id));
  return out;
}

// Client bao "toi vua hoc them N giay" (chi khi tab dang mo va co thao tac).
app.post('/api/stars/tick', requireAuth, asyncRoute(async (req, res) => {
  const s = await loadStar(req.user.id);
  rollStarDay(s);
  const now = Date.now();
  let sec = Math.min(STAR_TICK_MAX_SEC, Math.max(0, Math.round(Number(req.body?.seconds) || 0)));
  // Khong tin so giay client gui: toi da bang thoi gian thuc troi qua tu lan bao truoc.
  if (s.lastTickMs) sec = Math.min(sec, Math.floor((now - s.lastTickMs) / 1000));
  s.lastTickMs = now;
  let awarded = 0;
  if (sec > 0) s.daySec = (s.daySec || 0) + sec;
  if (sec > 0 && s.dayStars < STAR_DAY_CAP) {
    s.carrySec += sec;
    while (s.carrySec >= STAR_BLOCK_SEC && s.dayStars < STAR_DAY_CAP) {
      s.carrySec -= STAR_BLOCK_SEC;
      addStars(s, STAR_PER_BLOCK);
      s.dayStars += STAR_PER_BLOCK;
      awarded += STAR_PER_BLOCK;
    }
    if (s.dayStars >= STAR_DAY_CAP) s.carrySec = 0;
  }
  await saveStar(req.user.id, s);
  res.json(starView(s, awarded));
}));

// Tab "🎯 Học vs Chơi" o /admin (GET /api/admin/hoc-choi, chi giao vien): moi tuan hoc sinh hoc nhieu hay choi nong trai nhieu.
// Dang ky TRUOC nong trai vi co them 1 bo dem nhe cho moi yeu cau /api/farm (bang farm_activity) — xem hoc-choi.js.
const hocChoi = require('./hoc-choi')(app, {
  DATA_DIR, USE_DB, db: () => dbPool, readJsonFile, writeJsonFile, requireAuth, requireAdmin, asyncRoute, vnDayKey, vnWeekKey, VN_OFFSET_MS,
  loadUserNames, loadClassState, loadPartDone, loadAllStars, DAILY_POINTS_FILE, SCORES_FILE,
});

// Tinh nang hoc them (2026-11-23, co giao: 'them cac tinh nang cho web thu vi'): moi tinh nang 1 file rieng, 1 trang rieng.
//   truyen-doc.js (/truyen: truyen song ngu theo cap) · the-chu.js (/the-chu: bo suu tap the chu Han)
//   moi-ngay.js (/moi-ngay: moi ngay mot cau) · dau-mot.js (/dau: dau 1-1 truc tuyen). File chua co thi bo qua.
//   tu-tien.js (/tu-tien: moi bai = 1 cong phap, luyen thuoc tu + ngu phap de len tang, du tiem nang thi do kiep).
//   shadowing.js (/shadowing: xem video YouTube kem phu de tung cau, doc theo co cham; co them bai o /shadowing-soan).
//   tiem-ben-song.js (/tiem: mo tiem ban hang, hoc 47 mon hang + luong tu + doc gia tien — tu moi duoc DAY truoc roi moi hoi).
// Quy tac chung: cau hoi / tu / cau chi lay tu bai em DA HOC hoac duoc giao (baiOnCua -> tuVungBai).
const HOC_THEM_DEPS = {
  DATA_DIR, USE_DB, db: dbNay, kiemDb, readJsonFile, writeJsonFile, requireAuth, requireAdmin, asyncRoute, vnDayKey, vnWeekKey, VN_OFFSET_MS,
  baiOnCua, tuVungBai, loadUserNames, loadClassState, loadStar, saveStar, rollStarDay, addStars,
  STAR_GAME_DAY_CAP, congSaoGame, // ho-chieu.js: sao khi dong dau, trong tran sao tro choi moi ngay
  loadAllStars, // giai-dau.js: giai dau tuan theo sao tuan
  loadScoreOf, loadResume, loadPartDone, loadExamDef, gradeExam, cleanExamAnswers, // bai-thi.js, bao-cao-tuan.js (giu-chan.js dung loadPartDone)
  findUserById, mucLucBai: () => MUC_LUC_BAI, // thong-bao.js: 3 tu vung moi ngay theo cap em dang hoc
  // diem-danh.js (diem danh QR /diem-danh, hoc sinh quet /dd): doc / ghi CHUNG kho diem danh theo ngay cua /lop
  docDiemDanh: (classId) => readAttendance(classId), ghiDiemDanhNgay: (classId, day, doi) => ghiDiemDanhNgay(classId, day, doi),
  quaNhieu, clientIp,
  baiGiaoLop: (st, classId) => numberedAssignments(st, classId).map((a) => a.lessonUrl), // tu-tien.js: bai thay co da giao = cong phap mo
  // thong-bao.js: email "Hi Hán nhớ em" (em nghi 7–30 ngay) qua dich vu email da cau hinh cho quen mat khau
  guiEmail, coEmail: () => !!cauHinhEmail(),
  // tu-kiem.js: ham ghi thu cua tung tinh nang (cac module tu them vao qua m.kiem)
  kiem: {
    'on-tap': async (uid) => {
      const srs = { 你好: { at: 1, lv: 1 } };
      await saveScoreOf(uid, { name: 'Thử', level: 'hsk1', totalCorrect: 0, totalQuestions: 0, streak: 0, lessonsDone: 0, updatedAt: new Date() });
      await saveScoreOf(uid, Object.assign({}, await loadScoreOf(uid), { srs })); // giong POST /api/srs/gop
      if (JSON.stringify((await loadScoreOf(uid)).srs) !== JSON.stringify(srs)) throw new Error('Đọc lại lịch ôn không giống lúc ghi');
    },
  },
  examTestsDir: () => EXAM_TESTS_DIR, loadExamAttempts, // bai-thi-co.js
  suKienSao: suKienNt, // chuoi-nhom.js: moi lan luu sao -> ghi ngay hoc cua thanh vien nhom
  optionalUserId, tenCongKhai, // bang-vang.js: bang vang cong khai, khach chi thay ten goi + chu cai dau cua ho
  dsTaiKhoanEmail: async () => (await loadUsers()).filter((u) => u && u.email).map((u) => ({ id: u.id, name: u.name, email: u.email })),
};
// thong-bao.js (Web Push tu dong: bai tap moi / bai da cham / nhac hoc buoi toi) tu gan HOC_THEM_DEPS.thongBao de khoa-hoc.js goi.
const hocThem = ['truyen-doc', 'the-chu', 'moi-ngay', 'dau-mot', 'bao-cao-tuan', 'giu-chan', 'thu-thach-lop', 'thong-bao', 'khoa-hoc', 'tu-tien', 'tiem-ben-song', 'ho-chieu', 'shadowing', 'giai-dau', 'vui-hoc', 'so-tu', 'hoi-co', 'diem-danh', 'doc-am', 'bai-thi', 'man-choi', 'loi-may', 'sao-luu', 'lop-hoc', 'tu-kiem', 'bai-thi-co', 'chuoi-giu', 'chuoi-nhom', 'bang-vang', 'lien-he', 'so-tay', 'luot', 'bang-tin', 'tin-ngay', 'hop-qua', 'cay-chuc', 'ho-so', 'ban-lop', 'tim-kiem', 'hop-thu', 'tham-tu', 'mat-that', 'bai-giang', 'nhat-ky'].map((ten) => {
  try {
    const m = require('./' + ten)(app, HOC_THEM_DEPS);
    if (m && m.kiem) HOC_THEM_DEPS.kiem[ten] = m.kiem;
    if (ten === 'loi-may') loiMay = m; // ghi yeu cau /api tra 500
    if (ten === 'vui-hoc') HOC_THEM_DEPS.vuiHoc = m; // POST /api/stars/game ghi nhiem vu vui hoc
    return m;
  } catch (e) {
    if (e.code === 'MODULE_NOT_FOUND' && String(e.message).indexOf("'./" + ten + "'") >= 0) return null;
    throw e;
  }
});

// Nong trai cua em (/nong-trai): tieu sao hoc tap de trang tri nong trai — xem nong-trai.js
const nongTrai = require('./nong-trai')(app, {
  DATA_DIR, USE_DB, db: () => dbPool, readJsonFile, writeJsonFile, requireAuth, asyncRoute,
  loadStar, vnDayKey, loadClassState, loadUserNames,
  loadAllStars, starsToday, vnWeekKey, secondsToVnWeekEnd, loadScoreOf, baiOnCua, tuVungBai, findUserById,
  suKien: suKienNt, requireAdmin, loadStarAnswerKeys,
  // Vi sao dung chung: sao da doi the giu chuoi (chuoi-giu.js) cung tru vao so du nong trai
  saoTieuNgoai: (uid) => (HOC_THEM_DEPS.chuoiGiu ? HOC_THEM_DEPS.chuoiGiu.saoDaTieu(uid) : 0),
});
HOC_THEM_DEPS.saoTieuNongTrai = nongTrai.saoTieuCua;
HOC_THEM_DEPS.khoaVi = (uid, fn) => nongTrai.lanLuot(uid, fn); // chuoi-giu.js: doi the giu chuoi cung hang doi voi nong trai -> 2 tab mua cung luc khong tieu lo sao // chuoi-giu.js: so du sao = tong - nong trai - the giu chuoi
// Thi tren lop (/thi-lop giao vien, /thi hoc sinh): de lay tu kho thi thu HSK — xem thi-lop.js
const thiLop = require('./thi-lop')(app, {
  DATA_DIR, USE_DB, db: () => dbPool, readJsonFile, writeJsonFile, requireAdmin, asyncRoute,
  loadClassState, loadUserNames, optionalUserId, loadExamDef, listExamDefs, gradeExam, cleanExamAnswers, PUBLIC_DIR,
});

// ---------- Bai on cho nong trai ----------
// Cau hoi cho vat nuoi an lay tu SO LIEU LAM BAI THAT cua hoc sinh tren may chu
// (diem tung bai, cau da tra loi dung, phan dang lam do) -> dung cap, dung bai em dang hoc,
// may nao cung giong nhau.
const MUC_LUC_BAI = (() => {
  const theoUrl = {}, theoCap = {}, tenCap = {};
  try {
    const d = vm.runInNewContext(
      fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'data.js'), 'utf8') + '\n;({ levels: APP_DATA.levels, lessons: APP_DATA.lessons })',
      {}, { timeout: 2000 }
    );
    (d.levels || []).forEach((l) => { tenCap[l.id] = l.name; });
    Object.keys(d.lessons || {}).forEach((lv) => {
      theoCap[lv] = (d.lessons[lv] || []).filter((b) => b && b.fullPageUrl).map((b, i) => {
        const x = { url: b.fullPageUrl, lv, i, so: b.number };
        theoUrl[x.url] = x;
        return x;
      });
    });
  } catch (err) { console.error('Khong doc duoc muc luc bai tu data.js:', err.message); }
  return { theoUrl, theoCap, tenCap };
})();

async function loadStarAnswerKeys(userId) {
  if (!USE_DB) return Object.keys((readJsonFile(STAR_ANSWERS_FILE) || {})[userId] || {});
  const [rows] = await dbPool.query('SELECT qkey FROM star_answers WHERE user_id = ?', [userId]);
  return rows.map((r) => r.qkey);
}

function tenNguonOn(ds, loai) {
  if (!ds.length) return '';
  // ghi dung tung bai (1, 2, 5) — chi viet "1–3" khi cac bai lien nhau
  const theoCap = {};
  ds.forEach((x) => { (theoCap[x.lv] = theoCap[x.lv] || []).push(x.so); });
  const phan = Object.keys(theoCap).map((lv) => {
    const so = theoCap[lv].filter((n) => n != null).sort((a, b) => a - b);
    const lien = so.length > 2 && so.every((n, i) => i === 0 || n === so[i - 1] + 1);
    const bai = !so.length ? '' : so.length === 1 ? 'Bài ' + so[0] : lien ? 'Bài ' + so[0] + '–' + so[so.length - 1] : 'Bài ' + so.join(', ');
    return [bai, MUC_LUC_BAI.tenCap[lv] || ''].filter(Boolean).join(' · ');
  });
  return 'Ôn từ ' + phan.join(' + ') + ' (' + loai + ')';
}

app.get('/api/farm/on', requireAuth, asyncRoute(async (req, res) => { res.json(await baiOnCua(req.user)); }));
// Bai em dang hoc (dung cho cau hoi nong trai va Thu thach chu Han): { urls, nguon, sai, cap }
async function baiOnCua(user) {
  const uid = user.id;
  const [sc, rs, keys] = await Promise.all([loadScoreOf(uid), loadResume(uid), loadStarAnswerKeys(uid)]);
  // hd[url] = { cau: so cau/luot da lam, t: lan cuoi lam (neu biet) }
  const hd = {};
  function them(url, cau, t) {
    if (!MUC_LUC_BAI.theoUrl[url]) return;
    const h = hd[url] || (hd[url] = { cau: 0, t: 0 });
    h.cau += cau;
    if (t > h.t) h.t = t;
  }
  function demCau(v) {
    if (!v || typeof v !== 'object') return v ? 1 : 0;
    if (typeof v.total === 'number') return v.total;
    return Object.values(v).reduce((s, x) => s + (x && typeof x === 'object' && typeof x.total === 'number' ? x.total : 0), 0) || 1;
  }
  Object.entries((sc && sc.lessonScores) || {}).forEach(([url, phan]) => {
    them(url, Object.values(phan || {}).reduce((s, v) => s + demCau(v), 0), 0);
  });
  Object.entries(rs || {}).forEach(([url, phan]) => {
    let t = 0;
    Object.values(phan || {}).forEach((v) => { if (v && v.t > t) t = v.t; });
    them(url, 0, t);
  });
  keys.forEach((k) => them(String(k).split('|')[0], 1, 0));

  // Tu em hay sai o cac bai on (dong bo tu moi may)
  const sai = [];
  Object.values((sc && sc.reviewWrongWords) || {}).forEach((ds) => {
    (Array.isArray(ds) ? ds : []).forEach((z) => { if (typeof z === 'string' && sai.length < 80 && sai.indexOf(z) < 0) sai.push(z); });
  });

  // Bo bai cho cau hoi nong trai = (a) bai em DA HOC + (b) bai thay co GIAO cho lop. Khong bao gio lay bai
  // em chua hoc ma cung khong duoc giao (co giao: "tuyet doi khong ra cau hoi ma hoc sinh chua hoc").
  // Khong co bai nao -> urls rong: nong trai bao em hoc 1 bai truoc, khong tu ra cau.
  const daLam = Object.keys(hd).map((u) => Object.assign({}, MUC_LUC_BAI.theoUrl[u], hd[u]));
  // Bai thay co giao cho lop (giao = da day tren lop): 6 bai giao gan nhat, ke ca bai em chua mo
  const st = await loadClassState();
  const mem = st.members[uid];
  const giao = [];
  if (mem) {
    // Khoa hoc cua toi (nhat ky buoi hoc, 2026-12-10): bai co day/giao o cac buoi gan day dung truoc
    if (HOC_THEM_DEPS.baiKhoaHoc) {
      try {
        (await HOC_THEM_DEPS.baiKhoaHoc(mem.classId)).forEach((u) => {
          const x = MUC_LUC_BAI.theoUrl[u];
          if (x && giao.length < 6 && giao.indexOf(x) < 0) giao.push(x);
        });
      } catch (e) { console.error('baiOnCua: khong doc duoc buoi hoc —', e.message); }
    }
    numberedAssignments(st, mem.classId).reverse().forEach((a) => {
      const x = MUC_LUC_BAI.theoUrl[a.lessonUrl];
      if (x && giao.length < 6 && giao.indexOf(x) < 0) giao.push(x);
    });
  }
  // Cap em dang hoc — mo xem thu bai cap khac (to mo) KHONG duoc keo ca bo on sang cap do:
  //  1. cap em tu chon (user.capHoc)  2. cap cua bai thay co giao moi nhat
  //  3. cap em da luyen THAT (>= 20 cau) co bai lam gan nhat  4. cap em lam nhieu cau nhat
  const ghim = user.capHoc && KNOWN_LEVELS.has(user.capHoc) ? user.capHoc : '';
  let ds = [], lv = ghim || (giao[0] && giao[0].lv) || '';
  if (daLam.length) {
    const tong = {};
    daLam.forEach((x) => { tong[x.lv] = (tong[x.lv] || 0) + x.cau; });
    if (!lv) {
      const that = Object.keys(tong).filter((l) => tong[l] >= 20);
      const ganNhat = daLam.filter((x) => x.t > 0 && (!that.length || that.indexOf(x.lv) >= 0)).sort((a, b) => b.t - a.t)[0];
      lv = (ganNhat && ganNhat.lv) || Object.keys(tong).sort((a, b) => tong[b] - tong[a])[0];
    }
    // toi da 6 bai em lam gan day nhat trong cap do (chua biet thoi diem thi lay bai sau cung)
    ds = daLam.filter((x) => x.lv === lv).sort((a, b) => (b.t - a.t) || (b.i - a.i)).slice(0, 6);
  }
  const daCo = {};
  ds.forEach((x) => { daCo[x.url] = 1; });
  const coGiao = giao.filter((x) => !daCo[x.url]);
  ds = ds.map((x) => MUC_LUC_BAI.theoUrl[x.url]).concat(coGiao);
  if (!lv && ds.length) lv = ds[0].lv;
  ds.sort((a, b) => (a.lv === b.lv ? a.i - b.i : a.lv < b.lv ? -1 : 1));
  const loai = daLam.length && giao.length ? 'bài em đã học + bài được giao' : daLam.length ? 'bài em đã học' : 'bài thầy cô giao';
  // gan: bai em hoc gan nhat (nut 'Học kiếm sao' mo bai nay), chua hoc bai nao thi bai giao moi nhat
  const ganUrl = (daLam.filter((x) => x.t > 0 && x.lv === lv).sort((a, b) => b.t - a.t)[0] || {}).url || (giao[0] && giao[0].url) || (ds[0] && ds[0].url) || '';
  return { urls: ds.map((x) => x.url), gan: ganUrl, nguon: tenNguonOn(ds, loai), sai, cap: lv || '', ghim };
}
// Tu vung 1 bai: doc vocabData trong public/js/<bai>-data.js (chi doc 1 lan, giu trong bo nho)
const tuVungCache = new Map();
function tuVungBai(url) {
  if (tuVungCache.has(url)) return tuVungCache.get(url);
  let ds = [];
  const m = /^\/lessons\/([a-z0-9-]+)\.html$/.exec(String(url || ''));
  const file = m && path.join(PUBLIC_DIR, 'js', m[1] + '-data.js');
  if (file && fs.existsSync(file)) {
    try {
      const sb = { window: {}, document: { addEventListener() {}, querySelector() { return null; } } };
      vm.runInNewContext(fs.readFileSync(file, 'utf8') + '\n;this.__tu = typeof vocabData !== "undefined" ? vocabData : null;', sb, { timeout: 2000 });
      ds = (sb.__tu || []).filter((v) => v && v.zh && v.vn).map((v) => ({ zh: String(v.zh), py: String(v.py || ''), vn: String(v.vn), pos: String(v.pos || ''), hv: String(v.hv || ''),
        // tham-tu.js: cau vi du + bo thu / so net tung chu (manh moi)
        ex: String(v.ex_zh || ''), exVn: String(v.ex_vn || ''), han: Array.isArray(v.hanzi) ? v.hanzi.slice(0, 4).map((h) => ({ c: String((h && h.c) || ''), st: Number(h && h.st) || 0, rad: String((h && h.rad) || '').slice(0, 40) })) : [] }));
    } catch (err) { ds = []; }
  }
  tuVungCache.set(url, ds);
  return ds;
}

// Ban do HSK (public/js/ban-do-hsk.js): danh sach tu cua tung bai theo cap — de tinh "em da biet X% tu"
// cua moi cap / moi bai tu lich on tren may hoc sinh. Chi chu Han (khong pinyin/nghia); tinh 1 lan roi giu.
let tuCapCache = null;
function tuCapDuLieu() {
  if (tuCapCache) return tuCapCache;
  const cap = {};
  Object.keys(MUC_LUC_BAI.theoCap).forEach((lv) => {
    const bai = {};
    MUC_LUC_BAI.theoCap[lv].forEach((x) => {
      const ds = [];
      tuVungBai(x.url).forEach((v) => { const zh = v.zh.trim(); if (zh && zh.length <= 12 && ds.indexOf(zh) < 0) ds.push(zh); });
      if (ds.length) bai[x.url] = ds;
    });
    if (Object.keys(bai).length) cap[lv] = bai;
  });
  const body = JSON.stringify({ cap });
  tuCapCache = { body, etag: '"tc-' + crypto.createHash('sha1').update(body).digest('hex').slice(0, 16) + '"' };
  return tuCapCache;
}
app.get('/api/tu-cap', (req, res) => {
  const d = tuCapDuLieu();
  res.set('Cache-Control', 'public, max-age=3600');
  res.set('ETag', d.etag);
  if (req.headers['if-none-match'] === d.etag) return res.status(304).end();
  res.type('application/json').send(d.body);
});
// Tu vung ca cap theo tung bai (tab "Từ vựng" o trang cap do, app.js veTabCap): zh + py + vn, chi cap co trong muc luc.
// Net chu (HanziWriter) cho tab "Chữ Hán" o trang cap do: gom moi public/js/*-strokes.js thanh 1 bang chu -> net,
// dung luc goi lan dau (khong lam cham luc khoi dong). Cap chua co file net van tra duoc chu da co o cap khac.
let netChuBang = null;
function bangNetChu() {
  if (netChuBang) return netChuBang;
  netChuBang = new Map();
  const thu = path.join(__dirname, 'public', 'js');
  for (const ten of fs.readdirSync(thu)) {
    if (!/-strokes\.js$/.test(ten)) continue;
    try {
      const m = fs.readFileSync(path.join(thu, ten), 'utf8').match(/const STROKE_DATA\s*=\s*(\{[\s\S]*\});?\s*$/);
      if (!m) continue;
      const d = JSON.parse(m[1]);
      for (const c of Object.keys(d)) if (!netChuBang.has(c) && d[c] && Array.isArray(d[c].strokes)) netChuBang.set(c, JSON.stringify({ strokes: d[c].strokes, medians: d[c].medians, radStrokes: d[c].radStrokes }));
    } catch (e) { /* file hong thi bo qua */ }
  }
  // chu cap cao (HSK5/6, 顶石…) chua co file -strokes.js: tools/net-chu/them.json (tao bang tools/net-chu/tao.js)
  try {
    const d = JSON.parse(fs.readFileSync(path.join(__dirname, 'tools', 'net-chu', 'them.json'), 'utf8'));
    for (const c of Object.keys(d)) if (!netChuBang.has(c) && d[c] && Array.isArray(d[c].strokes)) netChuBang.set(c, JSON.stringify(d[c]));
  } catch (e) { /* chua co file thi thoi */ }
  return netChuBang;
}
app.get('/api/net-chu/:chu', (req, res) => {
  const c = String(req.params.chu || '');
  if ([...c].length !== 1) return res.status(400).json({ error: 'Một chữ thôi' });
  const d = bangNetChu().get(c);
  res.set('Cache-Control', 'public, max-age=86400');
  if (!d) return res.status(404).json({ error: 'Chưa có nét chữ này' });
  res.type('application/json').send(d);
});
// Thong tin them cua 1 chu (Han Viet, chu de nham, cung thanh phan) cho hop xem chu — chu-han.js
require('./chu-han')(app, { PUBLIC_DIR });
// Danh sach chu da co net (de trang biet chu nao bam xem net duoc)
app.get('/api/net-chu', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json({ chu: [...bangNetChu().keys()].join('') });
});

const tuCapBaiCache = new Map();
app.get('/api/tu-cap/:cap', (req, res) => {
  const lv = String(req.params.cap || '');
  const ds = MUC_LUC_BAI.theoCap[lv];
  if (!ds) return res.status(404).json({ error: 'Không có cấp này' });
  let body = tuCapBaiCache.get(lv);
  if (!body) {
    const bai = ds.map((x) => {
      const thay = new Set();
      const tu = tuVungBai(x.url).filter((v) => { const zh = v.zh.trim(); if (!zh || thay.has(zh)) return false; thay.add(zh); return true; })
        .map((v) => ({ zh: v.zh.trim(), py: v.py.trim(), vn: v.vn.trim() }));
      return { url: x.url, so: x.so, tu };
    });
    body = JSON.stringify({ cap: lv, bai });
    tuCapBaiCache.set(lv, body);
  }
  res.set('Cache-Control', 'public, max-age=3600');
  res.type('application/json').send(body);
});
// Tu muon lam dap an nhieu cho bai it tu (public/js/nhieu-muon.js): ?u=/lessons/a.html,/lessons/b.html (cac bai dang choi).
// Chi lay bai CUNG CAP (khong bao gio cap khac): bai truoc gan nhat truoc; bai dau cap chua du tu moi lay bai sau gan nhat.
// Bo tu trung voi tu cua cac bai dang choi. py chi de may tranh 2 tu dong am o dang nghe (tro choi khong hien pinyin).
const TU_MUON_TOI_DA = 60, TU_MUON_DU_TRUOC = 24;
const tuMuonCache = new Map();
function tuMuonCua(urls) {
  const dau = MUC_LUC_BAI.theoUrl[urls[0]];
  const cung = Array.from(new Set(urls.filter((u) => MUC_LUC_BAI.theoUrl[u] && MUC_LUC_BAI.theoUrl[u].lv === dau.lv))).sort();
  const key = cung.join(',');
  if (tuMuonCache.has(key)) return tuMuonCache.get(key);
  const dsBai = MUC_LUC_BAI.theoCap[dau.lv] || [];
  const chon = new Set(cung.map((u) => MUC_LUC_BAI.theoUrl[u].i));
  const cuoi = Math.max(...chon);
  const co = new Set();
  cung.forEach((u) => tuVungBai(u).forEach((v) => co.add(v.zh.trim())));
  // bai truoc mot bai dang choi: xep theo khoang cach toi bai dang choi gan nhat phia sau no; bai sau bai cuoi: xep sau cung
  const truoc = [], sau = [];
  dsBai.forEach((x) => {
    if (chon.has(x.i)) return;
    if (x.i < cuoi) {
      let k = Infinity;
      chon.forEach((c) => { if (c > x.i) k = Math.min(k, c - x.i); });
      truoc.push({ x, k });
    } else sau.push({ x, k: x.i - cuoi });
  });
  truoc.sort((a, b) => a.k - b.k);
  sau.sort((a, b) => a.k - b.k);
  const ra = [];
  function lay(ds, toiDa) {
    for (const { x } of ds) {
      if (ra.length >= toiDa) return;
      for (const v of tuVungBai(x.url)) {
        const zh = v.zh.trim(), vn = v.vn.trim();
        if (ra.length >= toiDa) return;
        if (!zh || !vn || zh.length > 8 || vn.length > 60 || co.has(zh)) continue;
        co.add(zh);
        ra.push({ zh, vn, pos: v.pos || '', py: v.py || '' });
      }
    }
  }
  lay(truoc, TU_MUON_TOI_DA);
  if (ra.length < TU_MUON_DU_TRUOC) lay(sau, TU_MUON_DU_TRUOC);
  const body = JSON.stringify({ cap: dau.lv, tu: ra });
  if (tuMuonCache.size > 500) tuMuonCache.clear();
  tuMuonCache.set(key, body);
  return body;
}
app.get('/api/tu-muon', (req, res) => {
  const urls = String(req.query.u || '').split(',').map((s) => s.trim()).filter((u) => MUC_LUC_BAI.theoUrl[u]).slice(0, 40);
  res.set('Cache-Control', 'public, max-age=3600');
  if (!urls.length) return res.type('application/json').send('{"cap":"","tu":[]}');
  res.type('application/json').send(tuMuonCua(urls));
});
// Doc san tu vung cac bai sau khi khoi dong, tung bai mot (nhuong vong lap su kien) — lan goi /api/tu-cap dau tien khong bi dung may
setTimeout(() => {
  const urls = [];
  Object.keys(MUC_LUC_BAI.theoCap).forEach((lv) => MUC_LUC_BAI.theoCap[lv].forEach((x) => urls.push(x.url)));
  (function buoc(i) {
    if (i >= urls.length) { try { tuCapDuLieu(); } catch (e) { /* bo qua */ } return; }
    try { tuVungBai(urls[i]); } catch (e) { /* bo qua */ }
    setImmediate(() => buoc(i + 1));
  })(0);
}, 15000).unref();

// Bang xep hang "nguoi cham chi nhat": tong sao, kem so sao hom nay.
app.get('/api/leaderboard/stars', asyncRoute(async (req, res) => {
  const meId = await optionalUserId(req);
  const pham = await lbScopeOf(req, meId);
  // nho 30 giay (lbNhoLay) + chi doc id/ten/cap cua nguoi dung; `all` chi duoc loc (mang moi), khong sua
  const [all, users] = await Promise.all([lbNhoLay('stars', loadAllStars), lbNhoLay('users', loadUsersGon)]);
  const byId = {};
  users.forEach((u) => { byId[u.id] = u; });
  const today = vnDayKey();
  // ?period=week: chi tinh sao kiem duoc trong tuan nay (thu Hai → Chu nhat, gio VN)
  // ?period=improve: sao tuan nay tang them bao nhieu so voi CUNG THOI DIEM tuan truoc
  // (tuan truoc chi luu tong ca tuan nen chia deu theo so ngay da qua)
  const period = req.query.period === 'week' || req.query.period === 'improve' ? req.query.period : 'all';
  const weekly = period !== 'all';
  const improve = period === 'improve';
  const thisWeek = vnWeekKey();
  const soNgay = Math.round((Date.parse(today) - Date.parse(thisWeek)) / 86400000) + 1; // 1..7
  const weekOf = (s) => (s.week === thisWeek ? s.weekStars || 0 : 0);
  const lastOf = (s) => Math.round(starsLastWeek(s) * soNgay / 7);
  const score = (s) => (improve ? weekOf(s) - lastOf(s) : weekly ? weekOf(s) : s.total);
  const board = all
    .filter((s) => byId[s.userId] && (!pham.allow || pham.allow.has(s.userId)))
    .filter((s) => (improve ? weekOf(s) >= IMPROVE_MIN_STARS && score(s) >= IMPROVE_MIN_STARS_GAIN : score(s) > 0))
    .sort((a, b) => score(b) - score(a) || (improve ? weekOf(b) - weekOf(a) : 0) || a.updatedMs - b.updatedMs);
  const toRow = (s, i) => {
    const row = {
      rank: i + 1, name: tenCongKhai(byId[s.userId].name, !!meId), level: byId[s.userId].level, total: score(s),
      today: s.day === today ? starsToday(s) : 0, isMe: s.userId === meId,
    };
    if (improve) { row.gain = score(s); row.thisWeek = weekOf(s); row.lastWeek = lastOf(s); }
    return row;
  };
  const meIdx = meId ? board.findIndex((s) => s.userId === meId) : -1;
  res.json({
    period, scope: pham.scope, myClass: pham.myClass, minStars: improve ? IMPROVE_MIN_STARS : null,
    week: thisWeek, resetInSec: weekly ? secondsToVnWeekEnd() : null,
    rows: board.slice(0, 50).map(toRow), me: meIdx >= 0 ? toRow(board[meIdx], meIdx) : null, count: board.length,
  });
}));

// ══════════════════════════════════════════════════════════════════
// Bang xep hang Thi thu HSK. May chu tu cham bai (doc dap an tu chinh
// file de /exam/tests/<id>.js) va tu bam gio tu luc bat dau lam bai, nen
// hoc sinh khong the gui diem hay thoi gian gia len bang xep hang.
//
// Diem xep hang (toi da 1000) = diem bai thi x 800 + thuong thoi gian x 200,
// trong do thuong thoi gian = ti le diem x ti le thoi gian con thua. Nhan
// voi ti le diem de nop bai that nhanh ma lam sai thi gan nhu khong duoc
// thuong. Chi LUOT NOP DAU TIEN cua moi hoc sinh voi moi de duoc tinh xep
// hang: nop xong la thay dap an, lam lai se khong con cong bang.
// ══════════════════════════════════════════════════════════════════
const EXAM_ATTEMPTS_FILE = path.join(DATA_DIR, 'exam_attempts.json');
const EXAM_TESTS_DIR = path.join(PUBLIC_DIR, 'exam', 'tests');
const EXAM_ID_RE = /^[a-z0-9-]{1,40}$/;
const examDefCache = {};

function loadExamDef(examId) {
  if (typeof examId !== 'string' || !EXAM_ID_RE.test(examId)) return null;
  if (examDefCache[examId]) return examDefCache[examId];
  const file = path.join(EXAM_TESTS_DIR, examId + '.js');
  if (!fs.existsSync(file)) return null;
  const sandbox = { window: {} };
  try {
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { timeout: 1000 });
  } catch (err) {
    return null;
  }
  const d = sandbox.window.EXAM_DATA;
  if (!d || !Array.isArray(d.sections) || !d.sections.length) return null;
  const sections = d.sections.map((sec) => {
    const answers = [];
    (sec.parts || []).forEach((part) => {
      const qs = part.groups ? [].concat(...part.groups.map((g) => g.questions || [])) : (part.questions || []);
      // Cau tu viet (sap xep cau, viet chu Han) cham theo chu, bo khoang trang + dau cau
      const isText = part.type === 'arrange' || part.type === 'write';
      // Nhin tranh viet cau (HSK 4): cham so bo giong exam.js — co tu cho san + du dai
      if (part.type === 'summary') {
        qs.forEach((q) => answers.push([String(q.n), { min: Number(q.minHan) || 300, max: Math.round((Number(q.soChu) || 400) * 1.5) }, 'summary']));
        return;
      }
      if (part.type === 'essay') {
        qs.forEach((q) => answers.push([String(q.n), { words: (q.words || []).map(String), min: Number(q.minHan) || 60 }, 'essay']));
        return;
      }
      if (part.type === 'pic-write') {
        qs.forEach((q) => answers.push([String(q.n), { word: String(q.word || ''), min: Number(q.minHan) || 5 }, 'pw']));
        return;
      }
      qs.forEach((q) => answers.push([String(q.n), isText ? [q.answer].concat(q.accept || []) : q.answer, isText]));
    });
    return { id: sec.id, name: sec.name, answers };
  });
  const def = {
    id: examId,
    level: examId.split('-')[0],
    title: d.title || examId,
    durationSec: Number(d.durationSec) || 0,
    maxScore: Number(d.maxScore) || 0,
    passScore: Number(d.passScore) || 0,
    sections,
    total: sections.reduce((a, s) => a + s.answers.length, 0),
  };
  examDefCache[examId] = def;
  return def;
}

function listExamDefs(level) {
  let files = [];
  try { files = fs.readdirSync(EXAM_TESTS_DIR); } catch (err) { return []; }
  return files
    .filter((f) => f.endsWith('.js'))
    .map((f) => loadExamDef(f.slice(0, -3)))
    .filter((def) => def && (!level || def.level === level))
    .sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
}

// Cung cach cham voi phong thi (exam.js): moi phan thi chia deu diem toi da.
function normExamText(v) {
  return String(v == null ? '' : v).replace(/[\s，。！？、,.!?；;：:“”"'‘’（）()]/g, '');
}

// Tra them diem tung phan (sec) va dung/sai tung cau (dung) — phong thi tren lop (thi-lop.js) dung de thong ke.
function gradeExam(def, answers) {
  let correct = 0, score = 0;
  const perSection = def.maxScore / def.sections.length;
  const sec = [], dung = {};
  def.sections.forEach((sec0) => {
    let c = 0;
    sec0.answers.forEach(([n, ans, isText]) => {
      const c0 = c;
      chamCau(n, ans, isText);
      dung[n] = c > c0;
    });
    // def.theoCau (de sach bai tap tren lop): diem theo so cau dung tren ca de, khong chia deu tung phan
    const sc = def.theoCau ? Math.round(def.total ? (c / def.total) * def.maxScore : 0)
      : Math.round(sec0.answers.length ? (c / sec0.answers.length) * perSection : 0);
    sec.push({ id: sec0.id, c, t: sec0.answers.length, score: sc });
    correct += c;
    score += sc;
    function chamCau(n, ans, isText) {
      if (!Object.prototype.hasOwnProperty.call(answers, n)) return;
      if (isText === 'summary') {
        const got = typeof answers[n] === 'string' ? normExamText(answers[n]) : '';
        const han = (got.match(/[\u3400-\u9fff]/g) || []).length;
        if (han >= ans.min && han <= ans.max) c++;
      }
      else if (isText === 'essay') {
        const got = typeof answers[n] === 'string' ? normExamText(answers[n]) : '';
        const han = (got.match(/[\u3400-\u9fff]/g) || []).length;
        if (han >= ans.min && han <= 200 && ans.words.every((w) => got.includes(w))) c++;
      }
      else if (isText === 'pw') {
        const got = typeof answers[n] === 'string' ? normExamText(answers[n]) : '';
        const han = (got.match(/[\u3400-\u9fff]/g) || []).length;
        if (got && ans.word && got.includes(ans.word) && han >= ans.min && han <= 40) c++;
      }
      else if (isText) {
        const got = typeof answers[n] === 'string' ? normExamText(answers[n]) : '';
        if (got !== '' && ans.some((a) => got === normExamText(a))) c++;
      }
      else if (answers[n] === ans) c++;
    }
  });
  if (def.theoCau) score = Math.round(def.total ? (correct / def.total) * def.maxScore : 0);
  return { correct, total: def.total, score, sec, dung };
}

function examRankPoints(score, maxScore, usedSec, durationSec) {
  const acc = maxScore ? Math.max(0, Math.min(1, score / maxScore)) : 0;
  const timeLeft = durationSec ? Math.max(0, 1 - usedSec / durationSec) : 0;
  const base = Math.round(acc * 800);
  const bonus = Math.round(acc * timeLeft * 200);
  return { base, bonus, points: base + bonus };
}

// Chi nhan dap an dang {"12": "A"} / {"3": true}, bo moi thu khac.
function cleanExamAnswers(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  Object.keys(raw).slice(0, 400).forEach((k) => {
    if (!/^\d{1,3}$/.test(k)) return;
    const v = raw[k];
    // bai viet doan HSK 5 (~80 chu) / tom tat HSK 6 (~400 chu) dai hon nhieu so voi 1 dap an
    if (typeof v === 'boolean' || (typeof v === 'string' && v.length <= 1500)) out[k] = v;
  });
  return out;
}

async function initExamAttemptsTable() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS exam_attempts (' +
      'id VARCHAR(48) PRIMARY KEY, ' +
      'user_id VARCHAR(36) NOT NULL, ' +
      'exam_id VARCHAR(40) NOT NULL, ' +
      'level VARCHAR(16) NOT NULL, ' +
      'started_ms BIGINT NOT NULL, ' +
      'submitted_ms BIGINT NULL, ' +
      'used_sec INT NULL, ' +
      'correct INT NULL, ' +
      'total INT NULL, ' +
      'score INT NULL, ' +
      'max_score INT NULL, ' +
      'rank_points INT NULL, ' +
      'time_bonus INT NULL, ' +
      'is_ranked TINYINT(1) NOT NULL DEFAULT 0, ' +
      'auto_submit TINYINT(1) NOT NULL DEFAULT 0, ' +
      'INDEX idx_exam_ranked (exam_id, is_ranked), ' +
      'INDEX idx_level_ranked (level, is_ranked), ' +
      'INDEX idx_user_exam (user_id, exam_id), ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
}

function attemptFromRow(r) {
  return {
    id: r.id, userId: r.user_id, examId: r.exam_id, level: r.level,
    startedMs: Number(r.started_ms), submittedMs: r.submitted_ms == null ? null : Number(r.submitted_ms),
    usedSec: r.used_sec, correct: r.correct, total: r.total, score: r.score, maxScore: r.max_score,
    rankPoints: r.rank_points, timeBonus: r.time_bonus, isRanked: !!r.is_ranked, autoSubmit: !!r.auto_submit,
  };
}

async function createExamAttempt(a) {
  if (!USE_DB) {
    const list = readJsonFile(EXAM_ATTEMPTS_FILE) || [];
    list.push(Object.assign({ submittedMs: null, isRanked: false }, a));
    writeJsonFile(EXAM_ATTEMPTS_FILE, list);
    return;
  }
  await dbPool.query(
    'INSERT INTO exam_attempts (id,user_id,exam_id,level,started_ms) VALUES (?,?,?,?,?)',
    [a.id, a.userId, a.examId, a.level, a.startedMs]
  );
}

async function getExamAttempt(id) {
  if (!USE_DB) return (readJsonFile(EXAM_ATTEMPTS_FILE) || []).find((a) => a.id === id) || null;
  const [rows] = await dbPool.query('SELECT * FROM exam_attempts WHERE id = ? LIMIT 1', [id]);
  return rows[0] ? attemptFromRow(rows[0]) : null;
}

async function getRankedExamAttempt(userId, examId) {
  if (!USE_DB) return (readJsonFile(EXAM_ATTEMPTS_FILE) || []).find((a) => a.userId === userId && a.examId === examId && a.isRanked) || null;
  const [rows] = await dbPool.query('SELECT * FROM exam_attempts WHERE user_id = ? AND exam_id = ? AND is_ranked = 1 LIMIT 1', [userId, examId]);
  return rows[0] ? attemptFromRow(rows[0]) : null;
}

// Ghi ket qua 1 lan duy nhat; tra ve false neu luot nay da nop truoc do.
async function finishExamAttempt(id, f) {
  if (!USE_DB) {
    const list = readJsonFile(EXAM_ATTEMPTS_FILE) || [];
    const a = list.find((x) => x.id === id);
    if (!a || a.submittedMs != null) return false;
    Object.assign(a, f);
    writeJsonFile(EXAM_ATTEMPTS_FILE, list);
    return true;
  }
  const [r] = await dbPool.query(
    'UPDATE exam_attempts SET submitted_ms=?, used_sec=?, correct=?, total=?, score=?, max_score=?, rank_points=?, time_bonus=?, is_ranked=?, auto_submit=? ' +
      'WHERE id = ? AND submitted_ms IS NULL',
    [f.submittedMs, f.usedSec, f.correct, f.total, f.score, f.maxScore, f.rankPoints, f.timeBonus, f.isRanked ? 1 : 0, f.autoSubmit ? 1 : 0, id]
  );
  return r.affectedRows === 1;
}

// Moi luot da nop (ke ca thi lai khong xep hang) — tab "Thi thu" cua co giao (bai-thi-co.js)
async function loadExamAttempts() {
  if (!USE_DB) return (readJsonFile(EXAM_ATTEMPTS_FILE) || []).filter((a) => a.submittedMs != null);
  const [r] = await dbPool.query('SELECT * FROM exam_attempts WHERE submitted_ms IS NOT NULL ORDER BY submitted_ms DESC LIMIT 5000');
  return r.map(attemptFromRow);
}

async function listRankedExamAttempts(filter) {
  let rows;
  if (!USE_DB) {
    rows = (readJsonFile(EXAM_ATTEMPTS_FILE) || []).filter((a) => a.isRanked &&
      (!filter.examId || a.examId === filter.examId) && (!filter.level || a.level === filter.level));
  } else {
    const where = ['is_ranked = 1'];
    const params = [];
    if (filter.examId) { where.push('exam_id = ?'); params.push(filter.examId); }
    if (filter.level) { where.push('level = ?'); params.push(filter.level); }
    const [r] = await dbPool.query('SELECT * FROM exam_attempts WHERE ' + where.join(' AND '), params);
    rows = r.map(attemptFromRow);
  }
  const users = await loadUsers();
  const nameById = {};
  users.forEach((u) => { nameById[u.id] = u.name; });
  return rows.filter((a) => nameById[a.userId]).map((a) => Object.assign({ name: nameById[a.userId] }, a));
}

// Bang theo 1 de: diem xep hang -> diem thi -> thoi gian ngan hon -> nop som hon
function sortExamRows(rows) {
  return rows.sort((a, b) =>
    b.rankPoints - a.rankPoints || b.score - a.score || a.usedSec - b.usedSec || a.submittedMs - b.submittedMs);
}

// Bang tong hop 1 cap do: cong diem xep hang cua moi de da thi.
function aggregateExamRows(rows) {
  const byUser = {};
  rows.forEach((a) => {
    const u = byUser[a.userId] || (byUser[a.userId] = { userId: a.userId, name: a.name, rankPoints: 0, exams: 0, score: 0, maxScore: 0, usedSec: 0, lastMs: 0 });
    u.rankPoints += a.rankPoints; u.exams += 1; u.score += a.score; u.maxScore += a.maxScore; u.usedSec += a.usedSec;
    u.lastMs = Math.max(u.lastMs, a.submittedMs);
  });
  return Object.values(byUser).sort((a, b) =>
    b.rankPoints - a.rankPoints || b.exams - a.exams || a.usedSec - b.usedSec || a.lastMs - b.lastMs);
}

async function optionalUserId(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  try { return await findUserIdBySession(header.slice(7)); } catch (err) { return null; }
}

app.post('/api/exam/start', requireAuth, asyncRoute(async (req, res) => {
  const def = loadExamDef(req.body?.examId);
  if (!def) return res.status(404).json({ error: 'Không tìm thấy đề thi.' });
  const attempt = {
    id: crypto.randomBytes(18).toString('hex'),
    userId: req.user.id,
    examId: def.id,
    level: def.level,
    startedMs: Date.now(),
  };
  await createExamAttempt(attempt);
  const ranked = await getRankedExamAttempt(req.user.id, def.id);
  res.json({ attemptId: attempt.id, startedAt: attempt.startedMs, counts: !ranked });
}));

app.post('/api/exam/submit', requireAuth, asyncRoute(async (req, res) => {
  const attemptId = typeof req.body?.attemptId === 'string' ? req.body.attemptId.slice(0, 48) : '';
  const attempt = attemptId ? await getExamAttempt(attemptId) : null;
  if (!attempt || attempt.userId !== req.user.id) return res.status(404).json({ error: 'Không tìm thấy lượt thi.' });
  const def = loadExamDef(attempt.examId);
  if (!def) return res.status(404).json({ error: 'Không tìm thấy đề thi.' });

  if (attempt.submittedMs == null) {
    const now = Date.now();
    const usedSec = Math.max(0, Math.min(def.durationSec, Math.round((now - attempt.startedMs) / 1000)));
    const g = gradeExam(def, cleanExamAnswers(req.body?.answers));
    const rp = examRankPoints(g.score, def.maxScore, usedSec, def.durationSec);
    const already = await getRankedExamAttempt(req.user.id, def.id);
    const saved = await finishExamAttempt(attempt.id, {
      submittedMs: now, usedSec, correct: g.correct, total: g.total, score: g.score, maxScore: def.maxScore,
      rankPoints: rp.points, timeBonus: rp.bonus, isRanked: !already, autoSubmit: !!req.body?.auto,
    });
    // Chi luot thi dau tien moi cong vao Bang vang hom nay (lam lai da biet dap an)
    if (saved && !already) await addDailyPoints(req.user.id, vnDayKey(now), { examCorrect: g.correct });
  }

  const mine = await getExamAttempt(attempt.id);
  const rankedAttempt = await getRankedExamAttempt(req.user.id, def.id);
  const board = sortExamRows(await listRankedExamAttempts({ examId: def.id }));
  const pos = rankedAttempt ? board.findIndex((a) => a.id === rankedAttempt.id) + 1 : 0;
  res.json({
    ok: true,
    attempt: {
      score: mine.score, maxScore: mine.maxScore, correct: mine.correct, total: mine.total, usedSec: mine.usedSec,
      rankPoints: mine.rankPoints, timeBonus: mine.timeBonus, basePoints: mine.rankPoints - mine.timeBonus, isRanked: mine.isRanked,
    },
    ranked: rankedAttempt ? { rankPoints: rankedAttempt.rankPoints, score: rankedAttempt.score, usedSec: rankedAttempt.usedSec, rank: pos, of: board.length } : null,
  });
}));


// ---------- Thi thu HSK 3.0 (bo de co ban quyen) ----------
// Noi dung de (cau hoi, anh, am thanh) nam trong protected/hsk30/<id>/, KHONG nam trong public/:
// chi hoc sinh da dang nhap moi tai duoc. Trang /hsk30 tai de.json + tung tep qua cac API duoi day.
const HSK30_DIR = path.join(__dirname, 'protected', 'hsk30');
const HSK30_ID_RE = /^hsk30-[1-9]-\d{1,2}$/;
const HSK30_FILE_RE = /^[a-zA-Z0-9-]{1,40}\.(jpg|png|mp3)$/;
let hsk30Cache = null;
function hsk30List() {
  if (hsk30Cache) return hsk30Cache;
  let ids = [];
  try { ids = fs.readdirSync(HSK30_DIR).filter((d) => HSK30_ID_RE.test(d)); } catch (err) { return []; }
  hsk30Cache = ids.map((id) => {
    try {
      const d = JSON.parse(fs.readFileSync(path.join(HSK30_DIR, id, 'de.json'), 'utf8'));
      return {
        id, capDo: d.capDo, de: d.de, ten: d.ten, tenZh: d.tenZh,
        phan: d.sections.map((s) => ({ ten: s.ten, soCau: s.parts.reduce((a, p) => a + p.cau.length, 0), phut: s.phut })),
      };
    } catch (err) { return null; }
  }).filter(Boolean).sort((a, b) => a.capDo - b.capDo || a.de - b.de);
  return hsk30Cache;
}
// Danh sach de (chi ten, so cau) — ai cung xem duoc de biet co de nao
app.get('/api/hsk30/list', (req, res) => { res.json({ items: hsk30List() }); });
app.get('/api/hsk30/de/:id', requireAuth, (req, res) => {
  const id = req.params.id;
  if (!HSK30_ID_RE.test(id) || !fs.existsSync(path.join(HSK30_DIR, id, 'de.json'))) return res.status(404).json({ error: 'Không tìm thấy đề thi.' });
  res.set('Cache-Control', 'private, no-store');
  res.sendFile(path.join(HSK30_DIR, id, 'de.json'));
});
app.get('/api/hsk30/tep/:id/:file', requireAuth, (req, res) => {
  const { id, file } = req.params;
  if (!HSK30_ID_RE.test(id) || !HSK30_FILE_RE.test(file)) return res.status(404).end();
  const p = path.join(HSK30_DIR, id, file);
  if (!fs.existsSync(p)) return res.status(404).end();
  res.set('Cache-Control', 'private, max-age=86400');
  res.sendFile(p);
});

app.get('/api/exam/leaderboard', asyncRoute(async (req, res) => {
  const meId = await optionalUserId(req);
  const examId = typeof req.query.exam === 'string' ? req.query.exam : '';
  if (examId) {
    const def = loadExamDef(examId);
    if (!def) return res.status(404).json({ error: 'Không tìm thấy đề thi.' });
    const board = sortExamRows(await listRankedExamAttempts({ examId: def.id }));
    const toRow = (a, i) => ({
      rank: i + 1, name: tenCongKhai(a.name, !!meId), isMe: a.userId === meId, rankPoints: a.rankPoints, timeBonus: a.timeBonus,
      score: a.score, maxScore: a.maxScore, correct: a.correct, total: a.total, usedSec: a.usedSec,
      pass: a.score >= def.passScore, submittedAt: a.submittedMs,
    });
    const meIdx = meId ? board.findIndex((a) => a.userId === meId) : -1;
    return res.json({
      mode: 'exam', exam: { id: def.id, title: def.title, durationSec: def.durationSec, maxScore: def.maxScore, passScore: def.passScore },
      count: board.length, rows: board.slice(0, 50).map(toRow), me: meIdx >= 0 ? toRow(board[meIdx], meIdx) : null,
      exams: listExamDefs(def.level).map((d) => ({ id: d.id, title: d.title })),
    });
  }
  const level = typeof req.query.level === 'string' && EXAM_ID_RE.test(req.query.level) ? req.query.level : 'hsk2';
  const exams = listExamDefs(level);
  const board = aggregateExamRows(await listRankedExamAttempts({ level }));
  const toRow = (u, i) => ({
    rank: i + 1, name: tenCongKhai(u.name, !!meId), isMe: u.userId === meId, rankPoints: u.rankPoints, exams: u.exams,
    score: u.score, maxScore: u.maxScore, usedSec: u.usedSec,
  });
  const meIdx = meId ? board.findIndex((u) => u.userId === meId) : -1;
  res.json({
    mode: 'level', level, examCount: exams.length, count: board.length,
    rows: board.slice(0, 50).map(toRow), me: meIdx >= 0 ? toRow(board[meIdx], meIdx) : null,
    exams: exams.map((d) => ({ id: d.id, title: d.title })),
  });
}));

// ══════════════════════════════════════════════════════════════════
// Tro ly AI + Tin nhan giua hoc sinh + trang thai truc tuyen.
// Hai nut noi o goc phai moi trang (tru phong thi HSK) goi cac API nay.
//
// Tro ly AI dung LAN LUOT nhieu nha cung cap, bat nha nao co khoa trong bien moi truong:
//   GROQ_API_KEY      -> Groq, mo hinh Qwen (goi mien phi co gioi han theo ngay)
//   GEMINI_API_KEY    -> Google Gemini (goi mien phi co gioi han)
//   ANTHROPIC_API_KEY -> Claude (tra phi, tuy chon)
// Thu tu mac dinh groq -> gemini -> anthropic, doi bang AI_PROVIDERS="gemini,groq".
// Nha dau het luot / loi truoc khi kip tra chu nao thi tu chuyen sang nha tiep theo.
// ══════════════════════════════════════════════════════════════════
// So cau hoi moi ngay cho moi nguoi: 0 = KHONG GIOI HAN. Khach chua dang nhap mac dinh
// 30 cau/ngay (theo IP) de nguoi la khong dot het han muc; hoc sinh da dang nhap mac
// dinh khong gioi han. Doi bang AI_DAILY_LIMIT_GUEST / AI_DAILY_LIMIT_USER trong hPanel.
const AI_DAILY_LIMIT_GUEST = (Number.isFinite(parseInt(process.env.AI_DAILY_LIMIT_GUEST, 10)) ? Math.max(0, parseInt(process.env.AI_DAILY_LIMIT_GUEST, 10)) : 30);
const AI_DAILY_LIMIT_USER = (Number.isFinite(parseInt(process.env.AI_DAILY_LIMIT_USER, 10)) ? Math.max(0, parseInt(process.env.AI_DAILY_LIMIT_USER, 10)) : 60); // 2026-12-01: mac dinh 60 cau / ngay (truoc la khong gioi han; dat 0 trong hPanel = khong gioi han)
// Chong spam: toi da bao nhieu cau trong 1 phut cho moi nguoi (0 = tat), de mot nguoi
// hoac may tu dong khong dot het han muc mien phi chung cua ca website.
const AI_PER_MINUTE = (Number.isFinite(parseInt(process.env.AI_PER_MINUTE, 10)) ? Math.max(0, parseInt(process.env.AI_PER_MINUTE, 10)) : 10);
const aiBurst = new Map(); // "u:id" | "ip:addr" -> [ms cac cau hoi trong 60 giay qua]
const AI_FIRST_TOKEN_TIMEOUT_MS = 25000;
const aiUsage = new Map(); // "day|key" -> so cau da hoi (bo nho, tu reset moi ngay)

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';
const GROQ_MODEL = process.env.GROQ_MODEL || 'qwen/qwen3.8-27b';
const GROQ_BASE_URL = (process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/+$/, '');
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const GEMINI_BASE_URL = (process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/+$/, '');

// Nap thu vien Claude trong try: thieu goi thi chi bo qua nha cung cap nay, khong sap website.
let Anthropic = null;
try { Anthropic = require('@anthropic-ai/sdk'); } catch (err) { console.error('Khong nap duoc @anthropic-ai/sdk, bo qua Claude:', err.message); }
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || '';
const anthropic = Anthropic && ANTHROPIC_API_KEY ? new Anthropic({ apiKey: ANTHROPIC_API_KEY }) : null;
const ANTHROPIC_MODEL = 'claude-opus-5';

const AI_SYSTEM_PROMPT = [
  'Bạn là "Tiểu Hán", trợ lý học tiếng Trung của website Hi Hán 喜汉 dành cho học sinh Việt Nam (HSK 1-6, HSK 3.0 mới và YCT).',
  'Luôn trả lời bằng tiếng Việt. Khi đưa ra từ hoặc câu tiếng Trung, viết chữ Hán giản thể kèm pinyin có dấu thanh và nghĩa tiếng Việt.',
  'Việc bạn làm: tra cứu từ vựng và chữ Hán (nghĩa, bộ thủ, cách dùng, ví dụ), giải thích ngữ pháp ngắn gọn với ví dụ, dịch Việt-Trung và Trung-Việt tự nhiên, luyện hội thoại đơn giản (bạn đóng một vai, mỗi lượt chỉ vài câu, sửa lỗi nhẹ nhàng).',
  'Chọn từ và cấu trúc vừa trình độ người hỏi; nếu không rõ trình độ thì dùng từ HSK 1-3.',
  'Trả lời gọn, dễ đọc trên điện thoại: đoạn ngắn, gạch đầu dòng khi liệt kê, dùng **đậm** cho từ khoá. Không dùng bảng.',
  'Nếu câu hỏi không liên quan tới việc học tiếng Trung hoặc văn hoá Trung Quốc, nhẹ nhàng từ chối và gợi ý một câu hỏi về tiếng Trung.',
  'Người dùng là học sinh, có thể là trẻ vị thành niên: giữ nội dung lành mạnh, không hỏi thông tin cá nhân.',
].join('\n');
const AI_REFUSAL_TEXT = 'Xin lỗi, mình không thể trả lời câu này. Bạn thử hỏi một câu khác về tiếng Trung nhé.';
const AI_TRUNCATED_TEXT = '\n\n(Câu trả lời dài quá nên bị cắt bớt, bạn hỏi tiếp phần còn lại nhé.)';

class AiProviderError extends Error {
  constructor(provider, status, detail) {
    super(provider + ' ' + status + ': ' + String(detail || '').slice(0, 300));
    this.provider = provider;
    this.status = status;
  }
}

// Doc tung dong "data: ..." cua luong Server-Sent Events
async function* sseData(body) {
  const decoder = new TextDecoder();
  let buf = '';
  for await (const chunk of body) {
    buf += decoder.decode(chunk, { stream: true });
    let nl;
    while ((nl = buf.indexOf('\n')) !== -1) {
      const line = buf.slice(0, nl).replace(/\r$/, '');
      buf = buf.slice(nl + 1);
      if (line.startsWith('data:')) yield line.slice(5).trim();
    }
  }
  buf += decoder.decode();
  if (buf.startsWith('data:')) yield buf.slice(5).trim();
}

async function openStream(provider, url, init, signal) {
  let res;
  try {
    res = await fetch(url, Object.assign({}, init, { signal }));
  } catch (err) {
    throw new AiProviderError(provider, 0, err.message);
  }
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new AiProviderError(provider, res.status, text);
  }
  return res;
}

// Groq (API kieu OpenAI). Tai lieu Groq khuyen khong dung system prompt voi Qwen
// nen gop huong dan vao tin nhan dau; tat suy nghi (reasoning_effort none) de
// khong ton token cua goi mien phi.
// o (tuy chon): { sys, temperature } — dung khi goi AI cho viec khac tro chuyen
// (vd. cham cau). Bo trong thi giu nguyen hanh vi cua Tro ly AI.
async function* streamGroq(messages, signal, o) {
  const sys = (o && o.sys) || AI_SYSTEM_PROMPT;
  const recent = messages.slice(-6);
  while (recent.length && recent[0].role !== 'user') recent.shift();
  const msgs = recent.map((m, i) => ({
    role: m.role,
    content: i === 0 ? sys + '\n\n---\n\n' + (o && o.sys ? '' : 'Câu hỏi của học sinh:\n') + m.content : m.content,
  }));
  const res = await openStream('groq', GROQ_BASE_URL + '/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + GROQ_API_KEY },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: msgs,
      stream: true,
      temperature: o && o.temperature != null ? o.temperature : 0.6,
      max_completion_tokens: 2048,
      reasoning_effort: 'none',
    }),
  }, signal);
  for await (const data of sseData(res.body)) {
    if (data === '[DONE]') return;
    let j;
    try { j = JSON.parse(data); } catch (e) { continue; }
    if (j.error) throw new AiProviderError('groq', 500, j.error.message || JSON.stringify(j.error));
    const choice = j.choices && j.choices[0];
    const text = choice && choice.delta && choice.delta.content;
    if (text) yield text;
    if (choice && choice.finish_reason === 'length') yield AI_TRUNCATED_TEXT;
  }
}

// Google Gemini qua generateContent (Google xac nhan API nay van duoc ho tro day du).
async function* streamGemini(messages, signal, o) {
  const url = GEMINI_BASE_URL + '/models/' + encodeURIComponent(GEMINI_MODEL) + ':streamGenerateContent?alt=sse';
  const res = await openStream('gemini', url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: (o && o.sys) || AI_SYSTEM_PROMPT }] },
      contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      // du cho ca phan suy nghi noi bo cua mo hinh, tranh cau tra loi bi cat cut
      generationConfig: { maxOutputTokens: 8192, temperature: o && o.temperature != null ? o.temperature : 0.7 },
    }),
  }, signal);
  let yielded = false;
  for await (const data of sseData(res.body)) {
    let j;
    try { j = JSON.parse(data); } catch (e) { continue; }
    if (j.error) throw new AiProviderError('gemini', j.error.code || 500, j.error.message);
    if (j.promptFeedback && j.promptFeedback.blockReason) { yield AI_REFUSAL_TEXT; return; }
    const cand = j.candidates && j.candidates[0];
    if (!cand) continue;
    const parts = (cand.content && cand.content.parts) || [];
    for (const p of parts) {
      if (p && typeof p.text === 'string' && p.text && !p.thought) { yielded = true; yield p.text; }
    }
    if (cand.finishReason === 'MAX_TOKENS') yield AI_TRUNCATED_TEXT;
    else if (!yielded && ['SAFETY', 'PROHIBITED_CONTENT', 'BLOCKLIST', 'SPII', 'RECITATION'].indexOf(cand.finishReason) !== -1) {
      yield AI_REFUSAL_TEXT;
      return;
    }
  }
}

// Claude qua thu vien chinh thuc @anthropic-ai/sdk (tuy chon, tra phi).
async function* streamAnthropic(messages, signal, o) {
  const stream = anthropic.beta.messages.stream({
    model: ANTHROPIC_MODEL,
    max_tokens: 16000,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'low' },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: ((o && o.sys) || AI_SYSTEM_PROMPT) + '\nLatency-sensitive; begin your visible answer immediately.',
    messages,
  });
  const onAbort = () => stream.abort();
  signal.addEventListener('abort', onAbort);
  try {
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') yield event.delta.text;
    }
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') yield AI_REFUSAL_TEXT;
    else if (final.stop_reason === 'max_tokens') yield AI_TRUNCATED_TEXT;
  } catch (err) {
    if (Anthropic && err instanceof Anthropic.APIError) throw new AiProviderError('anthropic', err.status || 500, err.message);
    throw new AiProviderError('anthropic', 0, err && err.message);
  } finally {
    signal.removeEventListener('abort', onAbort);
  }
}

const AI_PROVIDER_DEFS = {
  groq: { enabled: () => !!GROQ_API_KEY, stream: streamGroq },
  gemini: { enabled: () => !!GEMINI_API_KEY, stream: streamGemini },
  anthropic: { enabled: () => !!anthropic, stream: streamAnthropic },
};
function aiProviders() {
  const order = String(process.env.AI_PROVIDERS || 'groq,gemini,anthropic').split(',').map((s) => s.trim().toLowerCase());
  return order.filter((name, i) => AI_PROVIDER_DEFS[name] && order.indexOf(name) === i && AI_PROVIDER_DEFS[name].enabled())
    .map((name) => ({ name, stream: AI_PROVIDER_DEFS[name].stream }));
}

function clientIp(req) {
  // lay dia chi do proxy cua hosting them vao CUOI danh sach (phan dau do trinh duyet tu gui, gia duoc)
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',').pop().trim();
  return fwd || req.socket.remoteAddress || 'unknown';
}

async function aiQuotaFor(req) {
  const userId = await optionalUserId(req);
  const key = userId ? 'u:' + userId : 'ip:' + clientIp(req);
  const limit = userId ? AI_DAILY_LIMIT_USER : AI_DAILY_LIMIT_GUEST;
  const unlimited = limit === 0;
  const mapKey = vnDayKey() + '|' + key;
  const used = aiUsage.get(mapKey) || 0;
  return { key, mapKey, limit, used, unlimited, remaining: unlimited ? null : Math.max(0, limit - used), loggedIn: !!userId };
}

app.get('/api/ai/quota', asyncRoute(async (req, res) => {
  const q = await aiQuotaFor(req);
  res.json({ enabled: aiProviders().length > 0, unlimited: q.unlimited, limit: q.unlimited ? null : q.limit, remaining: q.remaining, loggedIn: q.loggedIn });
}));

app.post('/api/ai/chat', asyncRoute(async (req, res) => {
  const providers = aiProviders();
  if (!providers.length) return res.status(503).json({ error: 'Trợ lý AI chưa được bật trên máy chủ.' });
  const raw = Array.isArray(req.body?.messages) ? req.body.messages.slice(-12) : [];
  const messages = raw
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Hãy nhập câu hỏi.' });
  }
  const q = await aiQuotaFor(req);
  if (!q.unlimited && q.remaining <= 0) {
    return res.status(429).json({
      error: q.loggedIn
        ? 'Hôm nay bạn đã dùng hết ' + q.limit + ' câu hỏi. Mai quay lại nhé!'
        : 'Bạn đã dùng hết ' + q.limit + ' câu hỏi miễn phí hôm nay. Đăng nhập để được hỏi ' +
          (AI_DAILY_LIMIT_USER ? AI_DAILY_LIMIT_USER + ' câu mỗi ngày.' : 'không giới hạn.'),
      remaining: 0, limit: q.limit,
    });
  }
  // Chong spam: qua nhieu cau trong 1 phut thi nhac doi mot chut
  if (AI_PER_MINUTE > 0) {
    const now = Date.now();
    const recent = (aiBurst.get(q.key) || []).filter((t) => now - t < 60000);
    if (recent.length >= AI_PER_MINUTE) {
      return res.status(429).json({ error: 'Bạn hỏi nhanh quá, đợi khoảng một phút rồi hỏi tiếp nhé.', burst: true });
    }
    recent.push(now);
    aiBurst.set(q.key, recent);
    if (aiBurst.size > 5000) {
      aiBurst.forEach((list, k) => { if (!list.some((t) => now - t < 60000)) aiBurst.delete(k); });
    }
  }
  // Co gioi han theo ngay: tru luot truoc de request song song khong vuot; loi thi hoan lai.
  if (!q.unlimited) {
    aiUsage.set(q.mapKey, q.used + 1);
    if (aiUsage.size > 5000) {
      const today = vnDayKey() + '|';
      Array.from(aiUsage.keys()).forEach((k) => { if (!k.startsWith(today)) aiUsage.delete(k); });
    }
  }
  const refund = () => { if (!q.unlimited) aiUsage.set(q.mapKey, Math.max(0, (aiUsage.get(q.mapKey) || 1) - 1)); };

  res.status(200);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  // no-transform: middleware compression khong gom lai, chu hien dan tren man hinh
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  if (!q.unlimited) {
    res.setHeader('X-AI-Remaining', String(q.remaining - 1));
    res.setHeader('X-AI-Limit', String(q.limit));
  }

  let clientGone = false;
  let current = null;
  res.on('close', () => {
    if (res.writableFinished) return;
    clientGone = true;
    if (current) current.abort();
  });

  let wroteText = false;
  let lastErr = null;
  for (const p of providers) {
    if (clientGone) break;
    current = new AbortController();
    const timer = setTimeout(() => current.abort(), AI_FIRST_TOKEN_TIMEOUT_MS);
    try {
      for await (const text of p.stream(messages, current.signal)) {
        clearTimeout(timer);
        if (clientGone) break;
        wroteText = true;
        res.write(text);
      }
      clearTimeout(timer);
      if (!wroteText && !clientGone) throw new AiProviderError(p.name, 502, 'empty response');
      lastErr = null;
      break;
    } catch (err) {
      clearTimeout(timer);
      if (clientGone) break;
      lastErr = err;
      console.error('Tro ly AI: ' + p.name + ' loi', err.status != null ? err.status : '', err.message);
      // da tra mot phan cau tra loi thi khong ghep them cau cua nha khac
      if (wroteText) break;
    }
  }

  if (!clientGone && lastErr) {
    if (!wroteText) refund();
    // Phan biet ro tung loai loi — neu khong, thay/co cu doi mai ma khong biet
    // la khoa API het han muc chu khong phai may chu ban.
    let msg = 'Trợ lý AI đang bận, bạn thử lại sau ít phút nhé.';
    if (lastErr.status === 429) msg = 'Trợ lý AI đã dùng hết lượt miễn phí hoặc đang quá tải, bạn thử lại sau nhé.';
    else if (lastErr.status === 402) msg = 'Khoá AI của website đã hết hạn mức sử dụng. Báo thầy/cô nạp thêm hoặc đổi khoá mới nhé!';
    else if (lastErr.status === 401 || lastErr.status === 403) msg = 'Khoá AI của website chưa đúng hoặc đã bị thu hồi. Báo thầy/cô kiểm tra lại nhé!';
    res.write((wroteText ? '\n\n' : '') + '⚠️ ' + msg);
  }
  res.end();
}));

// ---------------- AI cham cau van dung ngu phap ----------------
// Hoc sinh viet cau dung mot diem ngu phap (HSK 4) -> AI cham thang 10, chi ra
// tung loi kem cach sua. Dung chung nha cung cap va han muc voi Tro ly AI.
const CHAM_CAU_SYS = [
  'Bạn là giáo viên tiếng Trung, chấm câu viết của học sinh Việt Nam trình độ HSK 4 để luyện một điểm ngữ pháp.',
  'Thang điểm 10:',
  '- 9–10: dùng đúng điểm ngữ pháp, câu đúng ngữ pháp, tự nhiên, đúng ý đề.',
  '- 7–8: dùng đúng điểm ngữ pháp nhưng còn lỗi nhỏ (chọn từ chưa hay, viết sai chữ, hơi thiếu tự nhiên).',
  '- 5–6: có dùng điểm ngữ pháp nhưng sai vị trí, sai từ hô ứng, hoặc còn lỗi ngữ pháp khác rõ ràng.',
  '- 3–4: không dùng điểm ngữ pháp được yêu cầu, hoặc câu sai nhiều chỗ.',
  '- 0–2: không phải câu tiếng Trung, lạc đề hoặc không hiểu được.',
  'Cách nói khác đáp án mẫu mà vẫn đúng ngữ pháp, đúng ý và dùng đúng điểm ngữ pháp thì vẫn được điểm tối đa. Không trừ điểm vì thiếu dấu câu cuối câu.',
  'Liệt kê TỪNG lỗi cụ thể: đoạn sai, sửa thành gì, giải thích ngắn gọn bằng tiếng Việt (một câu). Câu đã đúng thì "loi" là mảng rỗng — không bịa lỗi.',
  '"cauSua" là câu của học sinh sau khi sửa, giữ ý và cách nói của em nhiều nhất có thể; câu đã đúng thì chép lại nguyên câu.',
  '"nhanXet" là một câu tiếng Việt ngắn, khích lệ, nói rõ em làm tốt gì hoặc cần nhớ gì.',
  'Chỉ trả về DUY NHẤT một đối tượng JSON, không thêm chữ nào khác, không bọc trong ```:',
  '{"diem": 0-10, "dungCauTruc": true|false, "loi": [{"sai": "...", "sua": "...", "giai": "..."}], "cauSua": "...", "nhanXet": "..."}',
].join('\n');

function docKetQuaCham(text) {
  const t = String(text || '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  let j;
  try { j = JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; }
  const diem = Math.round(Number(j.diem));
  if (!Number.isFinite(diem)) return null;
  const cat = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  return {
    diem: Math.max(0, Math.min(10, diem)),
    dungCauTruc: j.dungCauTruc === true || j.dungCauTruc === 'true',
    loi: (Array.isArray(j.loi) ? j.loi : []).slice(0, 6).map((l) => ({ sai: cat(l && l.sai, 120), sua: cat(l && l.sua, 120), giai: cat(l && l.giai, 240) }))
      .filter((l) => l.sai || l.sua || l.giai),
    cauSua: cat(j.cauSua, 300),
    nhanXet: cat(j.nhanXet, 300),
  };
}

app.post('/api/ai/cham-cau', asyncRoute(async (req, res) => {
  const b = req.body || {};
  const cat = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  const tra = cat(b.tra, 300);
  if (!tra) return res.status(400).json({ error: 'Em chưa viết câu trả lời.' });
  if (!/[㐀-鿿]/.test(tra)) return res.status(400).json({ error: 'Em hãy viết câu bằng chữ Hán nhé.' });
  const providers = aiProviders();
  if (!providers.length) return res.status(503).json({ error: 'AI chấm bài chưa được bật trên máy chủ.' });

  // Han muc: dung chung voi Tro ly AI (moi lan cham = 1 luot)
  const q = await aiQuotaFor(req);
  if (!q.unlimited && q.remaining <= 0) {
    return res.status(429).json({ error: 'Hôm nay em đã dùng hết lượt AI. Em so với đáp án mẫu nhé, mai AI chấm tiếp.' });
  }
  if (AI_PER_MINUTE > 0) {
    const now = Date.now();
    const recent = (aiBurst.get(q.key) || []).filter((t) => now - t < 60000);
    if (recent.length >= AI_PER_MINUTE) {
      return res.status(429).json({ error: 'Em bấm chấm nhanh quá, đợi khoảng một phút rồi chấm tiếp nhé.' });
    }
    recent.push(now);
    aiBurst.set(q.key, recent);
  }
  if (!q.unlimited) aiUsage.set(q.mapKey, q.used + 1);
  const refund = () => { if (!q.unlimited) aiUsage.set(q.mapKey, Math.max(0, (aiUsage.get(q.mapKey) || 1) - 1)); };

  const cauTruc = (Array.isArray(b.cauTruc) ? b.cauTruc : []).slice(0, 8).map((x) => cat(x, 200)).filter(Boolean);
  const de = cat(b.de, 300), goiY = cat(b.goiY, 300), mau = cat(b.mau, 300);
  const noiDung = [
    'ĐIỂM NGỮ PHÁP: ' + cat(b.diem, 200),
    cauTruc.length ? 'CẤU TRÚC: ' + cauTruc.join(' | ') : '',
    b.tuDo
      ? 'ĐỀ: Học sinh tự đặt một câu có dùng điểm ngữ pháp trên.' + (goiY ? ' (' + goiY + ')' : '')
      : 'ĐỀ: Hoàn thành câu 「' + de + '」' + (goiY ? ' — ý cần diễn đạt: ' + goiY : ''),
    mau ? 'ĐÁP ÁN MẪU (chỉ để tham khảo): ' + mau : '',
    'CÂU CỦA HỌC SINH: ' + tra,
  ].filter(Boolean).join('\n');
  const messages = [{ role: 'user', content: noiDung }];

  let lastErr = null;
  for (const p of providers) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 30000);
    try {
      let text = '';
      for await (const t of p.stream(messages, ctl.signal, { sys: CHAM_CAU_SYS, temperature: 0.2 })) text += t;
      clearTimeout(timer);
      const kq = docKetQuaCham(text);
      if (kq) return res.json(Object.assign(kq, { nguon: p.name }));
      lastErr = new AiProviderError(p.name, 502, 'không đọc được JSON: ' + text.slice(0, 120));
      console.error('Cham cau AI: ' + p.name + ' tra loi sai dinh dang');
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      console.error('Cham cau AI: ' + p.name + ' loi', err.status != null ? err.status : '', err.message);
    }
  }
  refund();
  let msg = 'AI chấm bài đang bận, em so với đáp án mẫu hoặc thử lại sau ít phút nhé.';
  if (lastErr && lastErr.status === 429) msg = 'AI đã dùng hết lượt miễn phí hoặc đang quá tải, em thử lại sau nhé.';
  else if (lastErr && lastErr.status === 402) msg = 'AI chấm bài đang tạm dừng vì khoá AI của website đã hết hạn mức. Báo thầy/cô nạp thêm hoặc đổi khoá nhé!';
  else if (lastErr && (lastErr.status === 401 || lastErr.status === 403)) msg = 'Khoá AI của website chưa đúng hoặc đã bị thu hồi. Báo thầy/cô kiểm tra lại nhé!';
  res.status(502).json({ error: msg });
}));

// ---------------- Cham cau NOI trong Hoi thoai phan xa ----------------
// Hoc sinh dap lai mot cau trong hoi thoai bang giong noi (may nhan dien -> chu Han). Khong so voi
// cau trong bai khoa: moi em tra loi mot kieu (vd nha em co 5 nguoi), chi can dung y cuoc hoi thoai
// va dung ngu phap. Cau bai khoa chi de tham khao.
const CHAM_NOI_SYS = [
  'Bạn là giáo viên tiếng Trung, chấm câu NÓI của học sinh Việt Nam mới học (HSK 1–2) trong bài luyện hội thoại phản xạ.',
  'Bạn nhận: câu người kia vừa nói, ý học sinh cần diễn đạt (tiếng Việt), câu trong bài khoá (CHỈ để tham khảo), và câu học sinh nói (do máy nhận dạng giọng nói chuyển thành chữ).',
  'KHÔNG bắt học sinh nói giống bài khoá. Mỗi người có câu trả lời riêng: thông tin khác bài (số người trong nhà, tên, tuổi, nghề, quốc tịch, thời gian...) vẫn ĐÚNG nếu câu hợp với câu người kia vừa nói và đúng ngữ pháp.',
  'Câu do máy nhận dạng giọng nói nên có thể sai chữ đồng âm (他/她/它, 在/再, 的/得...), thiếu dấu câu: hiểu theo ý hợp lý nhất, KHÔNG trừ điểm vì những lỗi đó.',
  'Thang điểm 10:',
  '- 9–10: trả lời / đáp lại đúng ý câu người kia, tự nhiên, đúng ngữ pháp.',
  '- 7–8: đúng ý, còn lỗi nhỏ (thiếu 了/的, chọn từ chưa hay) nhưng vẫn hiểu rõ.',
  '- 5–6: hiểu được nhưng sai ngữ pháp rõ (sai trật tự từ, sai lượng từ...) hoặc chỉ trả lời được một phần.',
  '- 3–4: không trả lời đúng câu hỏi / lạc ý cuộc hội thoại.',
  '- 0–2: không phải tiếng Trung hoặc không hiểu được.',
  '"dungCauTruc" = true nếu câu hợp với cuộc hội thoại (đúng ý), false nếu lạc ý.',
  'Liệt kê TỪNG lỗi ngữ pháp thật sự (đoạn sai, sửa thành gì, giải thích một câu tiếng Việt). Câu đúng thì "loi" là mảng rỗng — không bịa lỗi, không coi khác bài khoá là lỗi.',
  '"cauSua": câu của học sinh sau khi sửa, giữ thông tin của em; câu đúng thì chép lại nguyên câu.',
  '"nhanXet": một câu tiếng Việt ngắn, khích lệ.',
  'Chỉ trả về DUY NHẤT một đối tượng JSON, không thêm chữ nào khác, không bọc trong ```:',
  '{"diem": 0-10, "dungCauTruc": true|false, "loi": [{"sai": "...", "sua": "...", "giai": "..."}], "cauSua": "...", "nhanXet": "..."}',
].join('\n');

app.post('/api/ai/cham-noi', asyncRoute(async (req, res) => {
  const b = req.body || {};
  const cat = (x, n) => String(x == null ? '' : x).trim().slice(0, n);
  const tra = cat(b.tra, 200);
  if (!tra || !/[㐀-鿿]/.test(tra)) return res.status(400).json({ error: 'Máy chưa nghe được câu tiếng Trung.' });
  const providers = aiProviders();
  if (!providers.length) return res.status(503).json({ error: 'AI chấm chưa được bật trên máy chủ.' });
  const q = await aiQuotaFor(req);
  if (!q.unlimited && q.remaining <= 0) return res.status(429).json({ error: 'Hôm nay đã hết lượt AI — máy chấm theo câu trong bài.' });
  if (AI_PER_MINUTE > 0) {
    const now = Date.now();
    // noi lien tuc ca doan: cho phep gap doi han muc moi phut cua chat
    const recent = (aiBurst.get(q.key) || []).filter((t) => now - t < 60000);
    if (recent.length >= AI_PER_MINUTE * 2) return res.status(429).json({ error: 'Nói nhanh quá, đợi một chút — máy chấm theo câu trong bài.' });
    recent.push(now);
    aiBurst.set(q.key, recent);
  }
  if (!q.unlimited) aiUsage.set(q.mapKey, q.used + 1);
  const refund = () => { if (!q.unlimited) aiUsage.set(q.mapKey, Math.max(0, (aiUsage.get(q.mapKey) || 1) - 1)); };
  const noiDung = [
    b.hoi ? 'NGƯỜI KIA VỪA NÓI: ' + cat(b.hoi, 200) : 'NGƯỜI KIA: (chưa nói gì — học sinh mở đầu cuộc hội thoại)',
    b.vn ? 'Ý HỌC SINH CẦN DIỄN ĐẠT: ' + cat(b.vn, 200) : '',
    b.mau ? 'CÂU TRONG BÀI KHOÁ (chỉ tham khảo): ' + cat(b.mau, 200) : '',
    'CÂU HỌC SINH NÓI: ' + tra,
  ].filter(Boolean).join('\n');
  let lastErr = null;
  for (const p of providers) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);
    try {
      let text = '';
      for await (const t of p.stream([{ role: 'user', content: noiDung }], ctl.signal, { sys: CHAM_NOI_SYS, temperature: 0.2 })) text += t;
      clearTimeout(timer);
      const kq = docKetQuaCham(text);
      if (kq) return res.json(Object.assign(kq, { nguon: p.name }));
      lastErr = new AiProviderError(p.name, 502, 'không đọc được JSON');
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      console.error('Cham noi AI: ' + p.name + ' loi', err.status != null ? err.status : '', err.message);
    }
  }
  refund();
  const ma = lastErr && lastErr.status;
  res.status(502).json({ error: ma === 402 ? 'AI chấm đang tạm dừng (khoá AI của website hết hạn mức) — máy chấm theo câu trong bài.'
    : ma === 429 ? 'AI đang quá tải — máy chấm theo câu trong bài.' : 'AI đang bận — máy chấm theo câu trong bài.' });
}));

// ---------------- Cham doan van viet (HSK 5 · 书写 cau 99) ----------------
// Hoc sinh nop doan ~80 chu dung 5 tu cho san -> AI cham theo 4 tieu chi,
// liet ke tung loi (sai -> sua -> vi sao), goi y cau truc nen dung, tra ve
// bai da sua. May cua hoc sinh da tu soat loi hinh thuc truoc (luyen-viet.js),
// nen AI hong thi hoc sinh van co ket qua so bo.
const CHAM_DOAN_SYS = [
  'Bạn là giáo viên tiếng Trung 10 năm kinh nghiệm luyện thi HSK 5 cho học sinh Việt Nam (cấp 3).',
  'Học sinh nộp một đoạn văn khoảng 80 chữ, bắt buộc dùng đủ các từ cho sẵn (dạng câu 99 phần 书写 HSK 5). Hãy chấm theo 4 tiêu chí:',
  '- noiDung (0–25): đúng yêu cầu đề, có câu chuyện/ý rõ ràng, logic, không lạc đề.',
  '- tuVung (0–25): dùng ĐỦ và ĐÚNG nghĩa, đúng từ loại các từ cho sẵn; chọn từ phù hợp trình độ HSK 5. Thiếu mỗi từ cho sẵn trừ 5 điểm; dùng sai nghĩa/từ loại trừ 3 điểm mỗi từ.',
  '- nguPhap (0–30): câu đúng ngữ pháp, trật tự từ đúng (trạng ngữ thời gian/nơi chốn trước động từ), dùng đúng 了/过/的/地/得, cặp từ nối hô ứng đúng, chữ Hán viết đúng.',
  '- boCuc (0–20): có mở – thân – kết, có từ nối giữa các câu, độ dài 70–110 chữ (quá ngắn trừ nhiều).',
  'Không bịa lỗi: chỗ nào đúng thì không liệt kê. Cách diễn đạt khác bài mẫu mà vẫn đúng thì không trừ điểm.',
  'Lỗi hay gặp của học sinh Việt cần soát kỹ: trật tự từ theo kiểu tiếng Việt, thiếu/thừa 了, 是 + tính từ, 和 nối hai vế câu, 很 + thành ngữ, thành ngữ mang tân ngữ, dùng phó từ trước chủ ngữ, 比 đi với 很, dịch từng chữ từ tiếng Việt.',
  '"loi": liệt kê TỪNG lỗi (tối đa 10): "sai" = đoạn chữ sai chép nguyên văn từ bài, "sua" = đoạn sửa lại, "loai" là một trong: "ngữ pháp", "từ vựng", "trật tự từ", "chữ viết", "dấu câu", "liên kết"; "giai" = giải thích ngắn bằng tiếng Việt vì sao sai và quy tắc đúng (một đến hai câu).',
  '"goiY": 2–4 cấu trúc HSK 4–5 nên dùng để bài hay hơn, ưu tiên các cấu trúc của bài học được gửi kèm; mỗi mục có "cauTruc" (công thức), "viDu" (một câu ví dụ viết lại TỪ chính ý trong bài của học sinh), "giai" (nên dùng ở chỗ nào, tiếng Việt).',
  '"baiSua": toàn bộ đoạn văn sau khi sửa, giữ ý và cách nói của học sinh nhiều nhất có thể, chỉ sửa chỗ sai và chỗ thiếu liên kết.',
  '"nhanXet": hai đến ba câu tiếng Việt: điểm làm tốt, điều quan trọng nhất cần sửa, lời khích lệ.',
  '"diem" = tổng 4 tiêu chí (0–100).',
  'Chỉ trả về DUY NHẤT một đối tượng JSON, không thêm chữ nào khác, không bọc trong ```:',
  '{"diem": 0-100, "tieuChi": {"noiDung": 0-25, "tuVung": 0-25, "nguPhap": 0-30, "boCuc": 0-20}, "loi": [{"sai": "...", "sua": "...", "loai": "...", "giai": "..."}], "goiY": [{"cauTruc": "...", "viDu": "...", "giai": "..."}], "baiSua": "...", "nhanXet": "..."}',
].join('\n');

// HSK 6: de 运用·写一写 cua SGK — thuong la 缩写 bai khoa khoang 300 chu (giong cau 101 de HSK 6).
// Cung 4 tieu chi / cung dinh dang JSON voi CHAM_DOAN_SYS de giao dien dung chung.
const CHAM_SGK_SYS = [
  'Bạn là giáo viên tiếng Trung 10 năm kinh nghiệm luyện thi HSK 6 cho học sinh Việt Nam (cấp 3).',
  'Học sinh làm đề 运用·写一写 của giáo trình 《HSK标准教程6》: thường là 缩写 — viết lại bài khoá thành bài ngắn khoảng SỐ CHỮ YÊU CẦU (giống câu 101 phần 书写 đề HSK 6). Nguyên văn bài khoá và dàn ý gợi ý của sách được gửi kèm để đối chiếu. Chấm theo 4 tiêu chí:',
  '- noiDung (0–25): đủ các ý chính theo dàn ý (thời gian, địa điểm, nhân vật, diễn biến, kết quả, ý nghĩa), ĐÚNG với bài khoá (không bịa, không đổi tình tiết), bỏ được chi tiết phụ; nếu đề không phải 缩写 thì chấm đúng yêu cầu đề.',
  '- tuVung (0–25): dùng từ chính xác, đúng nghĩa và đúng kết hợp; có dùng từ mới/cấu trúc của bài (danh sách "TỪ NÊN DÙNG") hợp lý; không chép nguyên cả câu dài của bài khoá.',
  '- nguPhap (0–30): câu đúng ngữ pháp, trật tự từ đúng, câu ghép hô ứng đúng, 了/过/着/的/地/得 đúng, lời thoại trực tiếp đã chuyển thành lời kể hợp lý, chữ Hán viết đúng.',
  '- boCuc (0–20): mạch lạc theo trình tự câu chuyện, có từ nối (起初/后来/于是/结果/从此…), độ dài gần số chữ yêu cầu (dưới 70% hoặc trên 150% thì trừ nhiều).',
  'Không bịa lỗi: chỗ nào đúng thì không liệt kê. Cách diễn đạt khác bài khoá mà vẫn đúng ý thì không trừ điểm.',
  'Lỗi hay gặp của học sinh Việt: trật tự từ kiểu tiếng Việt, thiếu/thừa 了, 是 + tính từ, 和 nối hai vế câu, dịch từng chữ, câu quá dài không dấu câu, dùng sai lượng từ.',
  '"loi": liệt kê TỪNG lỗi (tối đa 10, ưu tiên lỗi nặng): "sai" = đoạn chữ sai chép nguyên văn từ bài, "sua" = đoạn sửa lại, "loai" là một trong: "ngữ pháp", "từ vựng", "trật tự từ", "chữ viết", "dấu câu", "liên kết", "nội dung"; "giai" = giải thích ngắn tiếng Việt (một đến hai câu). Ý chính bị thiếu/sai so với bài khoá: "loai" = "nội dung", "sai" = câu liên quan trong bài (hoặc "(thiếu)"), "sua" = câu nên viết.',
  '"goiY": 2–4 cấu trúc HSK 5–6 nên dùng để bài hay hơn, ưu tiên từ/cấu trúc của bài học; mỗi mục có "cauTruc", "viDu" (câu viết lại TỪ chính ý trong bài của học sinh), "giai" (tiếng Việt).',
  '"baiSua": toàn bộ bài sau khi sửa, giữ ý và cách nói của học sinh nhiều nhất có thể, chỉ sửa chỗ sai, thêm ý chính còn thiếu thật ngắn.',
  '"nhanXet": hai đến ba câu tiếng Việt: điểm làm tốt, ý/lỗi quan trọng nhất cần sửa, lời khích lệ.',
  '"diem" = tổng 4 tiêu chí (0–100).',
  'Chỉ trả về DUY NHẤT một đối tượng JSON, không thêm chữ nào khác, không bọc trong ```:',
  '{"diem": 0-100, "tieuChi": {"noiDung": 0-25, "tuVung": 0-25, "nguPhap": 0-30, "boCuc": 0-20}, "loi": [{"sai": "...", "sua": "...", "loai": "...", "giai": "..."}], "goiY": [{"cauTruc": "...", "viDu": "...", "giai": "..."}], "baiSua": "...", "nhanXet": "..."}',
].join('\n');

// Bai nghi luan (顶石中文 · cao cap): de 写作 cua sach la bai luan / so sanh / phan bac, KHONG phai 缩写
const CHAM_NL_SYS = CHAM_SGK_SYS
  .replace('luyện thi HSK 6 cho học sinh Việt Nam (cấp 3).', 'dạy tiếng Trung cao cấp (sau HSK 6) cho học sinh Việt Nam.')
  .split('\n').map(function (d) {
    if (/^Học sinh làm đề/.test(d)) return 'Học sinh làm đề 写作 của giáo trình cao cấp 《顶石中文》 theo đúng đề và hướng dẫn kỹ năng viết của sách, khoảng SỐ CHỮ YÊU CẦU. Thể loại do ĐỀ quyết định: thường là NGHỊ LUẬN (so sánh, phản bác, nêu ý kiến), nhưng có đề là viết thư, thư kêu gọi (倡议书), báo cáo khảo sát, hay viết tiếp câu chuyện (续写) — hãy chấm theo đúng thể loại đó. Nguyên văn bài khoá (nếu có) chỉ để biết chủ đề — học sinh KHÔNG phải tóm tắt bài khoá.';
    if (/^- noiDung/.test(d)) return '- noiDung (0–25): đúng đề và đúng thể loại; bài nghị luận: luận điểm rõ, luận cứ/ví dụ cụ thể, làm đúng yêu cầu kỹ năng (so sánh, phản bác…), có kết luận; thư/thư kêu gọi: đúng đối tượng, mục đích, lời lẽ phù hợp; báo cáo: có số liệu, phân tích, kết luận; viết tiếp truyện: nối mạch với phần sách cho, nhân vật nhất quán, có chủ đề rõ. Không lạc đề, không chép nguyên bài khoá.';
    if (/^- boCuc/.test(d)) return '- boCuc (0–20): bố cục đúng thể loại (nghị luận: mở bài → thân bài từng ý → kết bài, có từ nối lập luận 首先/其次/然而/由此可见…; thư: xưng hô, lời chào, thân thư, ký tên; truyện: mạch kể rõ ràng, có cao trào và kết); độ dài gần số chữ yêu cầu (dưới 70% hoặc trên 150% thì trừ nhiều).';
    return d;
  }).join('\n');

function docKetQuaChamDoan(text, dai) {
  const t = String(text || '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  let j;
  try { j = JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; }
  const cat = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  const so = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
  const tc = j.tieuChi && typeof j.tieuChi === 'object' ? j.tieuChi : null;
  const tieuChi = tc ? { noiDung: so(tc.noiDung, 25), tuVung: so(tc.tuVung, 25), nguPhap: so(tc.nguPhap, 30), boCuc: so(tc.boCuc, 20) } : null;
  let diem = tieuChi ? tieuChi.noiDung + tieuChi.tuVung + tieuChi.nguPhap + tieuChi.boCuc : Math.round(Number(j.diem));
  if (!Number.isFinite(diem)) return null;
  return {
    diem: Math.max(0, Math.min(100, diem)),
    tieuChi,
    loi: (Array.isArray(j.loi) ? j.loi : []).slice(0, 10).map((l) => ({
      sai: cat(l && l.sai, 120), sua: cat(l && l.sua, 120), loai: cat(l && l.loai, 20), giai: cat(l && l.giai, 300),
    })).filter((l) => l.sai || l.sua || l.giai),
    goiY: (Array.isArray(j.goiY) ? j.goiY : []).slice(0, 4).map((g) => ({
      cauTruc: cat(g && g.cauTruc, 80), viDu: cat(g && g.viDu, 160), giai: cat(g && g.giai, 240),
    })).filter((g) => g.cauTruc),
    baiSua: cat(j.baiSua, dai || 600),
    nhanXet: cat(j.nhanXet, 500),
  };
}

app.post('/api/ai/cham-doan', asyncRoute(async (req, res) => {
  const b = req.body || {};
  const cat = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  const laSgk = b.kieu === 'sgk';
  const bai = cat(b.bai, laSgk ? 1500 : 400);
  if (!bai) return res.status(400).json({ error: 'Em chưa viết bài.' });
  if ((bai.match(/[㐀-鿿]/g) || []).length < 20) return res.status(400).json({ error: 'Bài còn ngắn quá (dưới 20 chữ Hán) — em viết thêm rồi nộp nhé.' });
  const providers = aiProviders();
  if (!providers.length) return res.status(503).json({ error: 'AI chấm bài chưa được bật trên máy chủ.' });

  const q = await aiQuotaFor(req);
  if (!q.unlimited && q.remaining <= 0) {
    return res.status(429).json({ error: 'Hôm nay em đã dùng hết lượt AI. Em xem phần máy soát lỗi và bài mẫu nhé, mai AI chấm tiếp.' });
  }
  if (AI_PER_MINUTE > 0) {
    const now = Date.now();
    const recent = (aiBurst.get(q.key) || []).filter((t) => now - t < 60000);
    if (recent.length >= AI_PER_MINUTE) {
      return res.status(429).json({ error: 'Em nộp nhanh quá, đợi khoảng một phút rồi nộp lại nhé.' });
    }
    recent.push(now);
    aiBurst.set(q.key, recent);
  }
  if (!q.unlimited) aiUsage.set(q.mapKey, q.used + 1);
  const refund = () => { if (!q.unlimited) aiUsage.set(q.mapKey, Math.max(0, (aiUsage.get(q.mapKey) || 1) - 1)); };

  const tu = (Array.isArray(b.tu) ? b.tu : []).slice(0, 6).map((x) => cat(x, 12)).filter(Boolean);
  const cauTruc = (Array.isArray(b.cauTruc) ? b.cauTruc : []).slice(0, 8).map((x) => cat(x, 80)).filter(Boolean);
  const soChu = Math.max(80, Math.min(1000, Math.round(Number(b.soChu) || 300)));
  const dan = laSgk ? (Array.isArray(b.dan) ? b.dan : []).slice(0, 10).map((x) => cat(x, 200)).filter(Boolean) : [];
  const tuNen = laSgk ? (Array.isArray(b.tuNen) ? b.tuNen : []).slice(0, 12).map((x) => cat(x, 20)).filter(Boolean) : [];
  const noiDung = [
    'CẤP ĐỘ: ' + (cat(b.capDo, 20) || (laSgk ? 'HSK 6' : 'HSK 5')),
    'ĐỀ: ' + (cat(b.de, laSgk ? 600 : 300) || 'Viết đoạn văn khoảng 80 chữ.'),
    laSgk ? 'SỐ CHỮ YÊU CẦU: khoảng ' + soChu + ' chữ Hán' : '',
    dan.length ? 'DÀN Ý GỢI Ý CỦA SÁCH:\n- ' + dan.join('\n- ') : '',
    tuNen.length ? 'TỪ NÊN DÙNG: ' + tuNen.join('、') : '',
    laSgk && b.goc ? 'NGUYÊN VĂN BÀI KHOÁ (để đối chiếu, KHÔNG chấm phần này):\n' + cat(b.goc, 3500) : '',
    tu.length ? 'TỪ CHO SẴN (phải dùng đủ): ' + tu.join('、') : '',
    cauTruc.length ? 'CẤU TRÚC CỦA BÀI HỌC: ' + cauTruc.join(' | ') : '',
    'BÀI CỦA HỌC SINH (' + (bai.match(/[㐀-鿿]/g) || []).length + ' chữ Hán):\n' + bai,
  ].filter(Boolean).join('\n');
  const messages = [{ role: 'user', content: noiDung }];

  let lastErr = null;
  for (const p of providers) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), laSgk ? 90000 : 45000);
    try {
      let text = '';
      for await (const t of p.stream(messages, ctl.signal, { sys: laSgk ? (b.theLoai === 'nghi-luan' ? CHAM_NL_SYS : CHAM_SGK_SYS) : CHAM_DOAN_SYS, temperature: 0.2 })) text += t;
      clearTimeout(timer);
      const kq = docKetQuaChamDoan(text, laSgk ? 1800 : 600);
      if (kq) return res.json(Object.assign(kq, { nguon: p.name }));
      lastErr = new AiProviderError(p.name, 502, 'không đọc được JSON: ' + text.slice(0, 120));
      console.error('Cham doan AI: ' + p.name + ' tra loi sai dinh dang');
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      console.error('Cham doan AI: ' + p.name + ' loi', err.status != null ? err.status : '', err.message);
    }
  }
  refund();
  let msg = 'AI chấm bài đang bận — em xem phần máy soát lỗi bên dưới, hoặc nộp lại sau ít phút nhé.';
  if (lastErr && lastErr.status === 429) msg = 'AI đã dùng hết lượt miễn phí hoặc đang quá tải — em xem phần máy soát lỗi bên dưới, thử lại sau nhé.';
  else if (lastErr && lastErr.status === 402) msg = 'AI chấm bài đang tạm dừng vì khoá AI của website đã hết hạn mức. Em xem phần máy soát lỗi bên dưới và báo thầy/cô nhé!';
  else if (lastErr && (lastErr.status === 401 || lastErr.status === 403)) msg = 'Khoá AI của website chưa đúng hoặc đã bị thu hồi. Em xem phần máy soát lỗi bên dưới và báo thầy/cô nhé!';
  res.status(502).json({ error: msg });
}));

// ---------------- Gop y cua hoc sinh gui thay/co ----------------
// Hoc sinh gui tu nut "Tro giup" o moi trang (khong can dang nhap). Thay/co
// doc + tra loi o trang Bao cao; em nao dang nhap thi thay cau tra loi ngay
// trong muc Gop y. Noi dung nam trong CSDL / data/ — khong vao ma nguon.
const GOP_Y_FILE = path.join(DATA_DIR, 'gop-y.json');
const GOP_Y_LOAI = { noidung: 'Bài học có lỗi', web: 'Web bị lỗi', dexuat: 'Đề xuất', khac: 'Khác' };
const gopYLog = new Map(); // "u:id" | "ip:addr" -> [ms cac lan gui trong 10 phut]

async function initGopYTable() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS gop_y (' +
      'id VARCHAR(16) PRIMARY KEY, ' +
      'user_id VARCHAR(36) NULL, ' +
      'ten VARCHAR(80) NULL, ' +
      'loai VARCHAR(16) NOT NULL, ' +
      'noi_dung TEXT NOT NULL, ' +
      'trang VARCHAR(300) NULL, ' +
      'created_ms BIGINT NOT NULL, ' +
      'doc_ms BIGINT NULL, ' +
      'tra_loi TEXT NULL, ' +
      'tra_loi_ms BIGINT NULL, ' +
      'INDEX idx_user (user_id, created_ms), ' +
      'INDEX idx_created (created_ms)' +
    ')'
  );
}
function gopYRow(r) {
  return {
    id: r.id, userId: r.user_id || null, ten: r.ten || '', loai: r.loai, noiDung: r.noi_dung,
    trang: r.trang || '', createdMs: Number(r.created_ms), docMs: r.doc_ms == null ? null : Number(r.doc_ms),
    traLoi: r.tra_loi || '', traLoiMs: r.tra_loi_ms == null ? null : Number(r.tra_loi_ms),
  };
}
async function docGopY(chiUser) {
  if (!USE_DB) {
    const ds = (readJsonFile(GOP_Y_FILE) || {}).items || [];
    return ds.filter((x) => !chiUser || x.userId === chiUser).sort((a, b) => b.createdMs - a.createdMs);
  }
  const [rows] = chiUser
    ? await dbPool.query('SELECT * FROM gop_y WHERE user_id = ? ORDER BY created_ms DESC LIMIT 30', [chiUser])
    : await dbPool.query('SELECT * FROM gop_y ORDER BY created_ms DESC LIMIT 500');
  return rows.map(gopYRow);
}

app.post('/api/gop-y', asyncRoute(async (req, res) => {
  const b = req.body || {};
  const loai = GOP_Y_LOAI[b.loai] ? b.loai : 'khac';
  const noiDung = String(b.noiDung || '').trim().slice(0, 1000);
  if (noiDung.length < 3) return res.status(400).json({ error: 'Em viết nội dung góp ý giúp cô nhé.' });
  const userId = await optionalUserId(req);
  const key = userId ? 'u:' + userId : 'ip:' + clientIp(req);
  const now = Date.now();
  const gan = (gopYLog.get(key) || []).filter((t) => now - t < 600000);
  if (gan.length >= 5) return res.status(429).json({ error: 'Em gửi nhiều quá rồi, đợi mười phút rồi gửi tiếp nhé.' });
  gan.push(now);
  gopYLog.set(key, gan);
  if (gopYLog.size > 5000) gopYLog.forEach((ds, k) => { if (!ds.some((t) => now - t < 600000)) gopYLog.delete(k); });

  const row = {
    id: newShortId(), userId: userId || null,
    ten: userId ? '' : String(b.ten || '').trim().slice(0, 60),
    loai, noiDung, trang: String(b.trang || '').slice(0, 300), createdMs: now,
    docMs: null, traLoi: '', traLoiMs: null,
  };
  if (!USE_DB) {
    const d = readJsonFile(GOP_Y_FILE) || {};
    d.items = (d.items || []).concat(row);
    writeJsonFile(GOP_Y_FILE, d);
  } else {
    await dbPool.query('INSERT INTO gop_y (id, user_id, ten, loai, noi_dung, trang, created_ms) VALUES (?,?,?,?,?,?,?)',
      [row.id, row.userId, row.ten || null, row.loai, row.noiDung, row.trang || null, row.createdMs]);
  }
  res.json({ ok: true, id: row.id });
}));

// Gop y cua chinh em (kem cau tra loi cua thay/co)
app.get('/api/gop-y/cua-toi', requireAuth, asyncRoute(async (req, res) => {
  const ds = (await docGopY(req.user.id)).slice(0, 30).map((x) => ({
    id: x.id, loai: x.loai, noiDung: x.noiDung, createdMs: x.createdMs, daDoc: !!x.docMs, traLoi: x.traLoi, traLoiMs: x.traLoiMs,
  }));
  res.json({ items: ds });
}));

app.get('/api/admin/gop-y', requireAdmin, asyncRoute(async (req, res) => {
  const ds = await docGopY(null);
  const ten = await loadUserNames();
  res.json({
    loai: GOP_Y_LOAI,
    chuaDoc: ds.filter((x) => !x.docMs).length,
    items: ds.map((x) => Object.assign({}, x, { ten: x.userId ? (ten[x.userId] || 'Học sinh') : (x.ten || 'Khách') })),
  });
}));

// Danh dau da doc / tra loi
app.post('/api/admin/gop-y/:id', requireAdmin, asyncRoute(async (req, res) => {
  const id = String(req.params.id || '');
  const now = Date.now();
  const traLoi = req.body && req.body.traLoi != null ? String(req.body.traLoi).trim().slice(0, 1000) : null;
  const daDoc = req.body && req.body.daDoc === false ? false : true;
  if (!USE_DB) {
    const d = readJsonFile(GOP_Y_FILE) || {};
    const x = (d.items || []).find((y) => y.id === id);
    if (!x) return res.status(404).json({ error: 'Không tìm thấy góp ý.' });
    x.docMs = daDoc ? (x.docMs || now) : null;
    if (traLoi != null) { x.traLoi = traLoi; x.traLoiMs = traLoi ? now : null; }
    writeJsonFile(GOP_Y_FILE, d);
  } else {
    const [r] = await dbPool.query('UPDATE gop_y SET doc_ms = ? WHERE id = ?', [daDoc ? now : null, id]);
    if (!r.affectedRows) return res.status(404).json({ error: 'Không tìm thấy góp ý.' });
    if (traLoi != null) await dbPool.query('UPDATE gop_y SET tra_loi = ?, tra_loi_ms = ? WHERE id = ?', [traLoi || null, traLoi ? now : null, id]);
  }
  res.json({ ok: true });
}));

// ---------------- Trang thai truc tuyen ----------------
const presence = new Map(); // userId -> lastSeenMs
const ONLINE_WINDOW_MS = 150 * 1000;
function isOnline(userId) { return Date.now() - (presence.get(userId) || 0) < ONLINE_WINDOW_MS; }

app.post('/api/presence', requireAuth, (req, res) => {
  presence.set(req.user.id, Date.now());
  res.json({ ok: true });
});

// ---------------- Tin nhan ----------------
const CHAT_FILE = path.join(DATA_DIR, 'chat.json');
const CHAT_BODY_MAX = 1000;
const chatSendLog = new Map(); // userId -> [ms...] de gioi han toc do gui

async function initChatTables() {
  if (!USE_DB) return;
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS chat_messages (' +
      'id BIGINT AUTO_INCREMENT PRIMARY KEY, ' +
      'from_id VARCHAR(36) NOT NULL, ' +
      'to_id VARCHAR(36) NOT NULL, ' +
      'body TEXT NOT NULL, ' +
      'created_ms BIGINT NOT NULL, ' +
      'read_ms BIGINT NULL, ' +
      'INDEX idx_pair (from_id, to_id, created_ms), ' +
      'INDEX idx_inbox (to_id, read_ms), ' +
      'FOREIGN KEY (from_id) REFERENCES users(id) ON DELETE CASCADE, ' +
      'FOREIGN KEY (to_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS chat_contacts (' +
      'user_id VARCHAR(36) NOT NULL, ' +
      'peer_id VARCHAR(36) NOT NULL, ' +
      "status VARCHAR(16) NOT NULL, " + // accepted | blocked
      'updated_ms BIGINT NOT NULL, ' +
      'PRIMARY KEY (user_id, peer_id), ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, ' +
      'FOREIGN KEY (peer_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
}

function readChatFile() {
  const d = readJsonFile(CHAT_FILE) || {};
  return { seq: d.seq || 0, messages: d.messages || [], contacts: d.contacts || [] };
}

// Moi tin nhan va trang thai lien quan toi 1 hoc sinh
async function chatStateFor(userId) {
  if (!USE_DB) {
    const d = readChatFile();
    return {
      messages: d.messages.filter((m) => m.fromId === userId || m.toId === userId),
      contacts: d.contacts.filter((c) => c.userId === userId || c.peerId === userId),
    };
  }
  const [msgs] = await dbPool.query(
    'SELECT id, from_id, to_id, body, created_ms, read_ms FROM chat_messages WHERE from_id = ? OR to_id = ? ORDER BY id DESC LIMIT 3000',
    [userId, userId]
  );
  msgs.reverse();
  const [cts] = await dbPool.query('SELECT user_id, peer_id, status FROM chat_contacts WHERE user_id = ? OR peer_id = ?', [userId, userId]);
  return {
    messages: msgs.map((m) => ({ id: Number(m.id), fromId: m.from_id, toId: m.to_id, body: m.body, createdMs: Number(m.created_ms), readMs: m.read_ms == null ? null : Number(m.read_ms) })),
    contacts: cts.map((c) => ({ userId: c.user_id, peerId: c.peer_id, status: c.status })),
  };
}

async function setContact(userId, peerId, status) {
  if (!USE_DB) {
    const d = readChatFile();
    d.contacts = d.contacts.filter((c) => !(c.userId === userId && c.peerId === peerId));
    if (status) d.contacts.push({ userId, peerId, status, updatedMs: Date.now() });
    writeJsonFile(CHAT_FILE, d);
    return;
  }
  if (!status) {
    await dbPool.query('DELETE FROM chat_contacts WHERE user_id = ? AND peer_id = ?', [userId, peerId]);
    return;
  }
  await dbPool.query(
    'INSERT INTO chat_contacts (user_id, peer_id, status, updated_ms) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE status = VALUES(status), updated_ms = VALUES(updated_ms)',
    [userId, peerId, status, Date.now()]
  );
}

// Quan he giua "toi" va 1 nguoi: accepted (da ket noi) | request (ho gui loi moi) |
// pending (toi dang cho ho chap nhan) | blocked (toi da chan) | none
function relation(state, me, peer) {
  const mine = state.contacts.find((c) => c.userId === me && c.peerId === peer);
  const theirs = state.contacts.find((c) => c.userId === peer && c.peerId === me);
  if (mine && mine.status === 'blocked') return 'blocked';
  const iSent = state.messages.some((m) => m.fromId === me && m.toId === peer);
  const theySent = state.messages.some((m) => m.fromId === peer && m.toId === me);
  const iAccepted = (mine && mine.status === 'accepted') || iSent;
  const theyAccepted = (theirs && theirs.status === 'accepted') || theySent;
  if (iAccepted && theyAccepted) return 'accepted';
  if (theySent && !iAccepted) return 'request';
  if (iSent && !theyAccepted) return 'pending';
  return 'none';
}

function isBlockedBy(state, blocker, other) {
  return state.contacts.some((c) => c.userId === blocker && c.peerId === other && c.status === 'blocked');
}

// Bo dau tieng Viet de tim 'tran duc minh' van ra 'Trần Đức Minh'
function foldVi(s) {
  return String(s || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
}

function publicPeer(u) {
  return { id: u.id, name: u.name, level: u.level, online: isOnline(u.id) };
}

let usersByIdNho = null; // { luc, v } — cache 60 giay: badge chat poll 30 giay / em, truoc day moi lan doc ca bang users
async function usersById() {
  if (usersByIdNho && Date.now() - usersByIdNho.luc < 60000) return usersByIdNho.v;
  const users = await loadUsers();
  const map = {};
  users.forEach((u) => { map[u.id] = { id: u.id, name: u.name, level: u.level }; });
  const v = { users: users.map((u) => map[u.id]), map };
  usersByIdNho = { luc: Date.now(), v };
  return v;
}
// An toan cho hoc sinh (ra soat 2026-12-01): ai cung tu dang ky duoc tai khoan, nen CHI cho tim ten, xem ai dang
// truc tuyen va nhan tin voi BAN CUNG LOP (members.classId). Chua vao lop = khong nhan tin moi duoc.
let cungLopNho = null; // { luc, lopCua: { uid: classId } } — cache 60 giay
async function lopCuaEm() {
  if (cungLopNho && Date.now() - cungLopNho.luc < 60000) return cungLopNho.lopCua;
  const st = await loadClassState();
  const lopCua = {};
  Object.keys(st.members || {}).forEach((uid) => { const m = st.members[uid]; if (m && m.classId) lopCua[uid] = m.classId; });
  cungLopNho = { luc: Date.now(), lopCua };
  return lopCua;
}
async function cungLop(a, b) {
  const l = await lopCuaEm();
  return !!(l[a] && l[a] === l[b]);
}

app.get('/api/chat/online', requireAuth, asyncRoute(async (req, res) => {
  presence.set(req.user.id, Date.now());
  const [{ map }, state, lop] = await Promise.all([usersById(), chatStateFor(req.user.id), lopCuaEm()]);
  const online = [];
  const lopToi = lop[req.user.id];
  presence.forEach((seen, uid) => {
    if (uid === req.user.id || !map[uid] || Date.now() - seen >= ONLINE_WINDOW_MS) return;
    if (!lopToi || lop[uid] !== lopToi) return; // chi ban cung lop
    if (isBlockedBy(state, req.user.id, uid) || isBlockedBy(state, uid, req.user.id)) return;
    online.push({ user: publicPeer(map[uid]), seen });
  });
  online.sort((a, b) => b.seen - a.seen);
  res.json({ users: online.slice(0, 30).map((o) => o.user), count: online.length });
}));

app.get('/api/chat/users', requireAuth, asyncRoute(async (req, res) => {
  const q = foldVi(req.query.q);
  if (q.length < 2) return res.json({ users: [] });
  const [{ users }, state, lop] = await Promise.all([usersById(), chatStateFor(req.user.id), lopCuaEm()]);
  const lopToi = lop[req.user.id];
  if (!lopToi) return res.json({ users: [], canLop: true });
  const found = users
    .filter((u) => u.id !== req.user.id && lop[u.id] === lopToi && !isBlockedBy(state, u.id, req.user.id))
    .filter((u) => foldVi(u.name).includes(q))
    .slice(0, 20)
    .map(publicPeer);
  res.json({ users: found });
}));

app.get('/api/chat/conversations', requireAuth, asyncRoute(async (req, res) => {
  const me = req.user.id;
  presence.set(me, Date.now());
  const [{ map }, state] = await Promise.all([usersById(), chatStateFor(me)]);
  const peers = new Set();
  state.messages.forEach((m) => peers.add(m.fromId === me ? m.toId : m.fromId));
  state.contacts.forEach((c) => { if (c.userId === me) peers.add(c.peerId); });
  const conversations = [];
  const blocked = [];
  peers.forEach((pid) => {
    const u = map[pid];
    if (!u) return;
    const rel = relation(state, me, pid);
    if (rel === 'blocked') { blocked.push(publicPeer(u)); return; }
    const thread = state.messages.filter((m) => (m.fromId === me && m.toId === pid) || (m.fromId === pid && m.toId === me));
    if (!thread.length) return;
    const last = thread[thread.length - 1];
    conversations.push({
      peer: publicPeer(u),
      status: rel,
      last: { body: last.body.slice(0, 120), mine: last.fromId === me, at: last.createdMs },
      unread: thread.filter((m) => m.toId === me && m.readMs == null).length,
    });
  });
  conversations.sort((a, b) => b.last.at - a.last.at);
  res.json({ conversations, blocked, unreadTotal: conversations.reduce((a, c) => a + c.unread, 0) });
}));

app.get('/api/chat/messages', requireAuth, asyncRoute(async (req, res) => {
  const me = req.user.id;
  const peerId = String(req.query.with || '');
  const [{ map }, state] = await Promise.all([usersById(), chatStateFor(me)]);
  if (!map[peerId] || peerId === me) return res.status(404).json({ error: 'Không tìm thấy người dùng.' });
  const rel = relation(state, me, peerId);
  const thread = state.messages
    .filter((m) => (m.fromId === me && m.toId === peerId) || (m.fromId === peerId && m.toId === me))
    .slice(-100);
  // Mo cuoc tro chuyen = da doc tin nhan cua nguoi kia gui cho minh
  const unreadIds = thread.filter((m) => m.toId === me && m.readMs == null).map((m) => m.id);
  if (unreadIds.length) {
    const now = Date.now();
    if (!USE_DB) {
      const d = readChatFile();
      d.messages.forEach((m) => { if (unreadIds.indexOf(m.id) !== -1) m.readMs = now; });
      writeJsonFile(CHAT_FILE, d);
    } else {
      await dbPool.query('UPDATE chat_messages SET read_ms = ? WHERE to_id = ? AND from_id = ? AND read_ms IS NULL', [now, me, peerId]);
    }
  }
  res.json({
    peer: publicPeer(map[peerId]),
    status: rel,
    blockedMe: isBlockedBy(state, peerId, me),
    messages: thread.map((m) => ({ id: m.id, mine: m.fromId === me, body: m.body, at: m.createdMs, read: m.readMs != null })),
  });
}));

app.post('/api/chat/send', requireAuth, asyncRoute(async (req, res) => {
  const me = req.user.id;
  const peerId = String(req.body?.to || '');
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (!body) return res.status(400).json({ error: 'Tin nhắn trống.' });
  if (body.length > CHAT_BODY_MAX) return res.status(400).json({ error: 'Tin nhắn tối đa ' + CHAT_BODY_MAX + ' ký tự.' });
  const now = Date.now();
  const recent = (chatSendLog.get(me) || []).filter((t) => now - t < 60000);
  if (recent.length >= 20) return res.status(429).json({ error: 'Bạn gửi nhanh quá, đợi một chút nhé.' });
  const [{ map }, state] = await Promise.all([usersById(), chatStateFor(me)]);
  if (!map[peerId] || peerId === me) return res.status(404).json({ error: 'Không tìm thấy người dùng.' });
  if (isBlockedBy(state, me, peerId)) return res.status(403).json({ error: 'Bạn đã chặn người này. Bỏ chặn để nhắn tin.' });
  if (isBlockedBy(state, peerId, me)) return res.status(403).json({ error: 'Không thể gửi tin nhắn cho người này.' });
  if (!(await cungLop(me, peerId))) return res.status(403).json({ error: 'Em chỉ nhắn tin được với bạn cùng lớp.' });
  const rel = relation(state, me, peerId);
  // Chua ket noi: chi duoc gui 1 tin loi moi, doi nguoi kia chap nhan moi nhan tiep
  if (rel === 'pending') {
    return res.status(403).json({ error: 'Đã gửi lời mời. Đợi bạn ấy chấp nhận rồi mới nhắn tiếp được nhé.' });
  }
  recent.push(now);
  chatSendLog.set(me, recent);
  if (!USE_DB) {
    const d = readChatFile();
    d.seq += 1;
    d.messages.push({ id: d.seq, fromId: me, toId: peerId, body, createdMs: now, readMs: null });
    writeJsonFile(CHAT_FILE, d);
  } else {
    await dbPool.query('INSERT INTO chat_messages (from_id, to_id, body, created_ms) VALUES (?,?,?,?)', [me, peerId, body, now]);
  }
  // Tra loi mot loi moi = chap nhan
  if (rel === 'request') await setContact(me, peerId, 'accepted');
  presence.set(me, now);
  res.json({ ok: true, status: rel === 'request' || rel === 'accepted' ? 'accepted' : 'pending' });
}));

app.post('/api/chat/action', requireAuth, asyncRoute(async (req, res) => {
  const me = req.user.id;
  const peerId = String(req.body?.peer || '');
  const action = String(req.body?.action || '');
  const { map } = await usersById();
  if (!map[peerId] || peerId === me) return res.status(404).json({ error: 'Không tìm thấy người dùng.' });
  if (action === 'accept') {
    await setContact(me, peerId, 'accepted');
  } else if (action === 'block') {
    await setContact(me, peerId, 'blocked');
  } else if (action === 'unblock') {
    await setContact(me, peerId, null);
  } else if (action === 'decline') {
    // Tu choi loi moi: xoa tin nhan nguoi do da gui cho minh (chua ket noi)
    if (!USE_DB) {
      const d = readChatFile();
      d.messages = d.messages.filter((m) => !(m.fromId === peerId && m.toId === me));
      writeJsonFile(CHAT_FILE, d);
    } else {
      await dbPool.query('DELETE FROM chat_messages WHERE from_id = ? AND to_id = ?', [peerId, me]);
    }
  } else {
    return res.status(400).json({ error: 'Thao tác không hợp lệ.' });
  }
  res.json({ ok: true });
}));

// ══════════════════════════════════════════════════════════════════
// Thong ke truy cap + thoi gian hoc (Analytics) — luu vao file JSON
// tren server, khong dung dich vu ngoai. Chi xem duoc qua /admin,
// yeu cau mat khau quan tri (bien moi truong ADMIN_PASSWORD).
// ══════════════════════════════════════════════════════════════════
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const VISITS_FILE = path.join(DATA_DIR, 'visits.json');
const STUDYTIME_FILE = path.join(DATA_DIR, 'studytime.json');

// Ra soat 2026-12-01: truoc day MOI lan goi /api/track/* doc + ghi lai ca file (chan may chu), khong gioi han,
// va tin userId gui len (ai cung cong phut hoc cho em khac duoc). Nay: giu trong bo nho, ghi file 1 phut / lan,
// gioi han theo IP, userId lay tu phien dang nhap, bo du lieu cu (khach > 180 ngay, tung ngay > 120 ngay).
let visitsMem = null, studyMem = null, visitsBan = false, studyBan = false;
function loadVisits() {
  if (!visitsMem) visitsMem = readJsonFile(VISITS_FILE) || { visitors: {}, dailyPageviews: {} };
  return visitsMem;
}
function saveVisits(v) { visitsMem = v; visitsBan = true; }
function loadStudyTime() {
  if (!studyMem) studyMem = readJsonFile(STUDYTIME_FILE) || {};
  return studyMem;
}
function saveStudyTime(s) { studyMem = s; studyBan = true; }
function donThongKeCu() {
  const nay = Date.now();
  const mocKhach = new Date(nay - 180 * 864e5).toISOString(), mocNgay = new Date(nay - 120 * 864e5).toISOString().slice(0, 10);
  if (visitsMem) {
    Object.keys(visitsMem.visitors).forEach((k) => { if (String(visitsMem.visitors[k].lastSeen || '') < mocKhach) delete visitsMem.visitors[k]; });
    visitsBan = true;
  }
  if (studyMem) {
    Object.keys(studyMem).forEach((k) => {
      const e = studyMem[k];
      if (!e.userId && String(e.lastActive || '') < mocKhach) { delete studyMem[k]; return; }
      Object.keys(e.daily || {}).forEach((d) => { if (d < mocNgay) delete e.daily[d]; });
    });
    studyBan = true;
  }
}
function ghiThongKe() {
  try {
    if (visitsBan && visitsMem) { visitsBan = false; writeJsonFile(VISITS_FILE, visitsMem); }
    if (studyBan && studyMem) { studyBan = false; writeJsonFile(STUDYTIME_FILE, studyMem); }
  } catch (e) { console.error('Khong ghi duoc thong ke truy cap:', e.message); }
}
setInterval(ghiThongKe, 60 * 1000).unref();
setInterval(donThongKeCu, 12 * 3600 * 1000).unref();
process.on('SIGTERM', () => { ghiThongKe(); process.exit(0); });
process.on('SIGINT', () => { ghiThongKe(); process.exit(0); });
function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

app.post('/api/track/visit', (req, res) => {
  const visitorId = typeof req.body?.visitorId === 'string' ? req.body.visitorId.slice(0, 64) : '';
  if (!visitorId) return res.status(400).json({ error: 'Thiếu visitorId.' });
  if (quaNhieu('tv', clientIp(req), 120, 60 * 1000)) return res.status(429).json({ error: 'Quá nhiều yêu cầu.' });
  const visits = loadVisits();
  const now = new Date().toISOString();
  const day = todayKey();
  if (!visits.visitors[visitorId]) {
    visits.visitors[visitorId] = { firstSeen: now, lastSeen: now, visitCount: 1 };
  } else {
    visits.visitors[visitorId].lastSeen = now;
    visits.visitors[visitorId].visitCount++;
  }
  visits.dailyPageviews[day] = (visits.dailyPageviews[day] || 0) + 1;
  saveVisits(visits);
  res.json({ ok: true });
});

app.post('/api/track/heartbeat', asyncRoute(async (req, res) => {
  const visitorId = typeof req.body?.visitorId === 'string' ? req.body.visitorId.slice(0, 64) : '';
  const seconds = Math.min(120, Math.max(0, Number(req.body?.seconds) || 0));
  if (!visitorId || !seconds) return res.status(400).json({ error: 'Thiếu visitorId hoặc seconds.' });
  // ca lop dung chung 1 wifi -> 1 IP: 30 em x 1 nhip / phut van con du cho
  if (quaNhieu('th', clientIp(req), 240, 60 * 1000)) return res.status(429).json({ error: 'Quá nhiều yêu cầu.' });
  const userId = await optionalUserId(req); // KHONG tin userId gui len trong body
  const key = userId ? 'u:' + userId : 'v:' + visitorId;
  const studyTime = loadStudyTime();
  const now = new Date().toISOString();
  const day = todayKey();
  const minutes = seconds / 60;
  if (!studyTime[key]) {
    studyTime[key] = { userId: userId, visitorId: visitorId, totalMinutes: 0, lastActive: now, daily: {} };
  }
  const entry = studyTime[key];
  entry.userId = userId || entry.userId;
  entry.visitorId = visitorId;
  entry.totalMinutes += minutes;
  entry.lastActive = now;
  entry.daily[day] = (entry.daily[day] || 0) + minutes;
  saveStudyTime(studyTime);
  res.json({ ok: true });
}));

function requireAdmin(req, res, next) {
  if (!ADMIN_PASSWORD) return res.status(503).json({ error: 'Trang quản trị chưa được cấu hình (thiếu ADMIN_PASSWORD trên server).' });
  const provided = req.headers['x-admin-password'] || '';
  const ipQt = clientIp(req);
  if (biKhoa('qt', ipQt, 10)) return res.status(429).json({ error: 'Sai mật khẩu quản trị nhiều lần, đợi 15 phút rồi thử lại.' });
  if (!bangNhau(provided, ADMIN_PASSWORD)) { ghiSai('qt', ipQt); return res.status(401).json({ error: 'Sai mật khẩu quản trị.' }); }
  next();
}

app.post('/api/admin/login', (req, res) => {
  if (!ADMIN_PASSWORD) return res.status(503).json({ error: 'Trang quản trị chưa được cấu hình (thiếu ADMIN_PASSWORD trên server).' });
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const ipQt = clientIp(req);
  if (biKhoa('qt', ipQt, 10)) return res.status(429).json({ error: 'Sai mật khẩu quản trị nhiều lần, đợi 15 phút rồi thử lại.' });
  if (!bangNhau(password, ADMIN_PASSWORD)) { ghiSai('qt', ipQt); return res.status(401).json({ error: 'Sai mật khẩu quản trị.' }); }
  res.json({ ok: true });
});

app.get('/api/admin/stats', requireAdmin, asyncRoute(async (req, res) => {
  const visits = loadVisits();
  const studyTime = loadStudyTime();
  const users = await loadUsers();
  const scores = await loadScores();

  function daysAgoKey(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().slice(0, 10);
  }
  const last7 = [];
  for (let i = 0; i < 7; i++) last7.push(daysAgoKey(i));
  const last30 = [];
  for (let i = 0; i < 30; i++) last30.push(daysAgoKey(i));

  const today = todayKey();
  const visitorList = Object.keys(visits.visitors).map((id) => visits.visitors[id]);
  const uniqueVisitorsAllTime = visitorList.length;
  const uniqueVisitorsToday = visitorList.filter((v) => v.lastSeen.slice(0, 10) === today).length;
  const uniqueVisitors7d = visitorList.filter((v) => last7.indexOf(v.lastSeen.slice(0, 10)) !== -1).length;

  const pageviewsToday = visits.dailyPageviews[today] || 0;
  const pageviews7d = last7.reduce((sum, d) => sum + (visits.dailyPageviews[d] || 0), 0);
  const pageviews30d = last30.reduce((sum, d) => sum + (visits.dailyPageviews[d] || 0), 0);
  const pageviewsAllTime = Object.keys(visits.dailyPageviews).reduce((sum, d) => sum + visits.dailyPageviews[d], 0);

  const students = users.map((u) => {
    const st = studyTime['u:' + u.id];
    const sc = scores[u.id];
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      level: u.level,
      createdAt: u.createdAt,
      totalMinutes: st ? Math.round(st.totalMinutes) : 0,
      lastActive: st ? st.lastActive : null,
      totalCorrect: sc ? sc.totalCorrect : 0,
      totalQuestions: sc ? sc.totalQuestions : 0,
      streak: sc ? sc.streak : 0,
      lessonsDone: sc ? sc.lessonsDone : 0,
    };
  });
  students.sort((a, b) => (b.lastActive || '').localeCompare(a.lastActive || ''));

  res.json({
    traffic: {
      uniqueVisitorsAllTime,
      uniqueVisitorsToday,
      uniqueVisitors7d,
      pageviewsToday,
      pageviews7d,
      pageviews30d,
      pageviewsAllTime,
    },
    students,
    totalRegisteredStudents: users.length,
  });
}));

// ================================================================
// LOP HOC + BAI GIAO
// - Moi lop co 1 ma lop; hoc sinh nhap ma 1 lan la vao lop (moi hoc sinh 1 lop).
// - Giao vien (trang quan tri) giao bai: 1 bai hoc + han nop cho 1 hoac nhieu lop.
// - "Da lam" = da lam bai Kiem tra cuoi (phan "final") cua bai do. Thoi diem lam
//   lan dau duoc ghi lai (lesson_done) khi dong bo diem -> biet dung han hay nop muon.
// ================================================================
const CLASSES_FILE = path.join(DATA_DIR, 'classes.json');
const CLASS_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // bo O/0/I/1 de khoi doc nham
const LESSON_URL_RE = /^\/lessons\/[a-z0-9-]+\.html$/;

function newClassCode() {
  let s = '';
  for (let i = 0; i < 6; i++) s += CLASS_CODE_CHARS[crypto.randomInt(CLASS_CODE_CHARS.length)];
  return s;
}
function newShortId() { return crypto.randomBytes(6).toString('hex'); }

async function initClassTables() {
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS class_roster (' +
      'id VARCHAR(16) PRIMARY KEY, class_id VARCHAR(16) NOT NULL, name VARCHAR(100) NOT NULL, ' +
      'user_id VARCHAR(36) NULL, sort INT NOT NULL DEFAULT 0, INDEX idx_class (class_id), INDEX idx_user (user_id)' +
    ')'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS classes (' +
      'id VARCHAR(16) PRIMARY KEY, name VARCHAR(100) NOT NULL, code VARCHAR(12) NOT NULL UNIQUE, created_ms BIGINT NOT NULL' +
    ')'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS class_members (' +
      'user_id VARCHAR(36) PRIMARY KEY, class_id VARCHAR(16) NOT NULL, joined_ms BIGINT NOT NULL, ' +
      'INDEX idx_class (class_id), ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS assignments (' +
      'id VARCHAR(16) PRIMARY KEY, class_id VARCHAR(16) NOT NULL, lesson_url VARCHAR(120) NOT NULL, ' +
      'note VARCHAR(300) NULL, due_ms BIGINT NOT NULL, created_ms BIGINT NOT NULL, INDEX idx_class (class_id)' +
    ')'
  );
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS part_done (' +
      'user_id VARCHAR(36) NOT NULL, lesson_url VARCHAR(120) NOT NULL, part VARCHAR(20) NOT NULL, ' +
      'first_ms BIGINT NOT NULL, correct INT NOT NULL DEFAULT 0, total INT NOT NULL DEFAULT 0, last_ms BIGINT NOT NULL, ' +
      'PRIMARY KEY (user_id, lesson_url, part), ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  // Bai da lam truoc khi co tinh nang giao theo phan: giu nguyen moc thoi gian
  await dbPool.query(
    "INSERT IGNORE INTO part_done (user_id, lesson_url, part, first_ms, correct, total, last_ms) " +
      "SELECT user_id, lesson_url, 'final', first_ms, correct, total, last_ms FROM lesson_done"
  );
  try {
    await dbPool.query('ALTER TABLE assignments ADD COLUMN parts VARCHAR(200) NULL');
  } catch (err) {
    if (err.code !== 'ER_DUP_FIELDNAME') throw err;
  }
  // Ma hoc vien trong so cua co (vd HV261585) — dien khi "Danh so theo so" (2026-12-16)
  try {
    await dbPool.query('ALTER TABLE class_roster ADD COLUMN ma VARCHAR(20) NULL');
  } catch (err) {
    if (err.code !== 'ER_DUP_FIELDNAME') throw err;
  }
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS lesson_done (' +
      'user_id VARCHAR(36) NOT NULL, lesson_url VARCHAR(120) NOT NULL, first_ms BIGINT NOT NULL, ' +
      'correct INT NOT NULL DEFAULT 0, total INT NOT NULL DEFAULT 0, last_ms BIGINT NOT NULL, ' +
      'PRIMARY KEY (user_id, lesson_url), ' +
      'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
    ')'
  );
  // Kiem tra mieng dau gio: moi lan goi 1 em len bang ghi 1 dong
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS oral_checks (' +
      'id VARCHAR(16) PRIMARY KEY, class_id VARCHAR(16) NOT NULL, roster_id VARCHAR(16) NOT NULL, ' +
      'ms BIGINT NOT NULL, score INT NULL, ' +
      'INDEX idx_class (class_id), INDEX idx_roster (roster_id)' +
    ')'
  );
  // So diem thay/co cham tay: xay dung bai (cong tung diem mot khi em gio tay),
  // diem giua ki va cuoi ki. Diem chuyen can KHONG luu o day — no duoc tinh tu
  // so bai tap da hoan thanh nen luon tu khop voi thuc te.
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS class_points (' +
      'id VARCHAR(16) PRIMARY KEY, class_id VARCHAR(16) NOT NULL, roster_id VARCHAR(16) NOT NULL, ' +
      'kind VARCHAR(12) NOT NULL, value DECIMAL(6,2) NOT NULL, ms BIGINT NOT NULL, note VARCHAR(200) NULL, ' +
      'INDEX idx_class (class_id), INDEX idx_roster (roster_id), INDEX idx_kind (kind)' +
    ')'
  );
  // Diem kiem tra co le (9,75) tu 2026-12-10: bang cu de cot value la INT -> doi sang DECIMAL(6,2)
  try {
    const [kieu] = await dbPool.query("SELECT DATA_TYPE AS t FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'class_points' AND COLUMN_NAME = 'value'");
    if (kieu[0] && String(kieu[0].t).toLowerCase() !== 'decimal') await dbPool.query('ALTER TABLE class_points MODIFY COLUMN value DECIMAL(6,2) NOT NULL');
  } catch (err) {
    console.error('Khong doi duoc cot class_points.value sang so le:', err.message);
  }
  // Diem danh theo ngay (Che do lop hoc): chi luu em KHONG co mat binh thuong (vcp / vkp / muon)
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS class_attendance (' +
      'class_id VARCHAR(16) NOT NULL, day CHAR(10) NOT NULL, roster_id VARCHAR(16) NOT NULL, ' +
      'st VARCHAR(4) NOT NULL, ms BIGINT NOT NULL, ' +
      'PRIMARY KEY (class_id, day, roster_id), INDEX idx_class (class_id)' +
    ')'
  );
  // Diem thuong lop (+1/+2/+3 vi phat bieu...): moi dong 1 em, lan = ma 1 lan bam (hoan tac ca lan)
  await dbPool.query(
    'CREATE TABLE IF NOT EXISTS class_bonus (' +
      'id VARCHAR(16) PRIMARY KEY, lan VARCHAR(16) NOT NULL, class_id VARCHAR(16) NOT NULL, roster_id VARCHAR(16) NOT NULL, ' +
      'user_id VARCHAR(36) NULL, diem INT NOT NULL, ly VARCHAR(40) NOT NULL, ms BIGINT NOT NULL, ' +
      'INDEX idx_class (class_id), INDEX idx_lan (lan)' +
    ')'
  );
}

function readClassFile() {
  const d = readJsonFile(CLASSES_FILE) || {};
  return { classes: d.classes || [], members: d.members || {}, assignments: d.assignments || [], roster: d.roster || [], done: d.done || {}, oral: d.oral || [], points: d.points || [], attendance: d.attendance || [], bonus: d.bonus || [] };
}

// Moi hoc sinh mo trang chu deu goi /api/class/me; 6 lop x 50 em co the doc lien
// tuc nen giu ket qua trong bo nho vai giay. Moi thay doi (tao lop, giao bai, vao
// lop, sua danh sach...) deu goi classChanged() nen giao vien bam xong la thay ngay.
const CLASS_CACHE_MS = 5000;
let classCache = null;
let classCacheAt = 0;
let userNameCache = null;
let userNameCacheAt = 0;
function classChanged() { classCache = null; }
function writeClassFile(d) {
  writeJsonFile(CLASSES_FILE, d);
  classChanged();
}
// Chi can id + ten de hien bang lop (khong doc ca bang users kem mat khau ma hoa)
async function loadUserNames() {
  if (userNameCache && Date.now() - userNameCacheAt < 60000) return userNameCache;
  const map = {};
  if (!USE_DB) (await loadUsers()).forEach((u) => { map[u.id] = u.name; });
  else {
    const [rows] = await dbPool.query('SELECT id, name FROM users');
    rows.forEach((r) => { map[r.id] = r.name; });
  }
  userNameCache = map;
  userNameCacheAt = Date.now();
  return map;
}

async function classDbWrite(sql, params) {
  const r = await dbPool.query(sql, params);
  classChanged();
  return r;
}

// Toan bo trang thai lop (du nho: vai lop, vai tram hoc sinh)
async function loadClassState() {
  if (classCache && Date.now() - classCacheAt < CLASS_CACHE_MS) return classCache;
  const st = await readClassState();
  classCache = st;
  classCacheAt = Date.now();
  return st;
}
async function readClassState() {
  if (!USE_DB) return readClassFile();
  const [c] = await dbPool.query('SELECT * FROM classes ORDER BY created_ms');
  const [m] = await dbPool.query('SELECT * FROM class_members');
  const [a] = await dbPool.query('SELECT * FROM assignments ORDER BY due_ms');
  const [ro] = await dbPool.query('SELECT * FROM class_roster ORDER BY sort');
  const members = {};
  m.forEach((r) => { members[r.user_id] = { classId: r.class_id, joinedMs: Number(r.joined_ms) }; });
  return {
    classes: c.map((r) => ({ id: r.id, name: r.name, code: r.code, createdMs: Number(r.created_ms) })),
    members,
    assignments: a.map((r) => ({ id: r.id, classId: r.class_id, lessonUrl: r.lesson_url, note: r.note || '', parts: r.parts ? String(r.parts).split(',') : [], dueMs: Number(r.due_ms), createdMs: Number(r.created_ms) })),
    roster: ro.map((r) => ({ id: r.id, classId: r.class_id, name: r.name, userId: r.user_id || null, sort: r.sort, ma: r.ma || '' })),
  };
}
// So thu tu trong so diem danh cua co (STT) = cot sort cua danh sach lop. Lop chua danh so: sort 1..N tu luc dan
// danh sach nen van hien dung. Ten khong co trong so (sau "Danh so theo so") co sort >= 1000 -> khong co so.
function sttCua(r) {
  const n = Number(r && r.sort);
  return Number.isInteger(n) && n >= 1 && n < 1000 ? n : null;
}
// Cac phan cua 1 bai hoc ma giao vien co the giao rieng (khoa = ten phan trong
// lessonScores cua hoc sinh). Giao "ca bai" = chi can lam Kiem tra cuoi ('final').
const LESSON_PARTS = ['warmup', 'vocab', 'flash', 'grammar', 'dialog', 'roleplay', 'listen', 'game', 'speak', 'translate', 'workbook', 'page', 'final'];

// 1 muc diem cua 1 phan -> { correct, total } hay null (phan chi danh dau da xem)
function partScore(v) {
  if (!v || typeof v !== 'object') return null;
  if (typeof v.correct === 'number' && typeof v.total === 'number') return { correct: v.correct, total: v.total };
  if (v.done) return { correct: 0, total: 0 };
  let c = 0, t = 0, any = false;
  Object.keys(v).forEach((k) => {
    const x = partScore(v[k]);
    if (!x) return;
    any = true; c += x.correct; t += x.total;
  });
  return any ? { correct: c, total: t } : null;
}
// Diem 1 bai cua hoc sinh -> { vocab: {correct,total}, game: {...}, ... }
function partsOfLesson(scores) {
  const out = {};
  Object.keys(scores || {}).forEach((k) => {
    let key = k;
    // Trang bai hoc (lesson-engine) ghi 'page-<buoc>': van gop vao 'page', va (2026-12-16) cac buoc co tren lo trinh
    // cung tinh cho chinh buoc do — truoc day Hoi thoai / Luyen noi lam o trang bai khong duoc dem (bao cao Giu chan, bai giao)
    if (k.indexOf('page-') === 0) {
      const buoc = k.slice(5);
      if (['warmup', 'vocab', 'dialog', 'speak'].indexOf(buoc) >= 0) {
        const y = partScore(scores[k]);
        if (y) { const c = out[buoc]; out[buoc] = c ? { correct: c.correct + y.correct, total: c.total + y.total } : y; }
      }
      key = 'page';
    }
    else if (k.indexOf('workbook') === 0) key = 'workbook';
    else if (k === 'quiz' || k === 'quick') key = 'final';
    if (LESSON_PARTS.indexOf(key) === -1) return;
    const x = partScore(scores[k]);
    if (!x) return;
    const cur = out[key];
    out[key] = cur ? { correct: cur.correct + x.correct, total: cur.total + x.total } : x;
  });
  return out;
}

// Hoc sinh da lam nhung phan nao, lan dau luc nao (de biet dung han hay nop muon)
async function loadPartDone(userIds) {
  if (!USE_DB) {
    const all = readClassFile().done;
    const out = {};
    (userIds || Object.keys(all)).forEach((id) => { if (all[id]) out[id] = all[id]; });
    return out;
  }
  let rows;
  if (userIds) {
    if (!userIds.length) return {};
    [rows] = await dbPool.query('SELECT * FROM part_done WHERE user_id IN (?)', [userIds]);
  } else {
    [rows] = await dbPool.query('SELECT * FROM part_done');
  }
  const out = {};
  rows.forEach((r) => {
    const byUrl = out[r.user_id] = out[r.user_id] || {};
    (byUrl[r.lesson_url] = byUrl[r.lesson_url] || {})[r.part] = {
      firstMs: Number(r.first_ms), correct: r.correct, total: r.total, lastMs: Number(r.last_ms),
    };
  });
  return out;
}

// Goi khi dong bo diem: ghi lai tung phan hoc sinh da lam (lan dau + diem moi nhat)
async function recordPartsDone(userId, lessonScores) {
  const now = Date.now();
  const items = [];
  Object.keys(lessonScores || {}).forEach((url) => {
    if (!LESSON_URL_RE.test(url) || !MUC_LUC_BAI.theoUrl[url]) return;
    const parts = partsOfLesson(lessonScores[url]);
    Object.keys(parts).forEach((part) => {
      items.push({
        url, part,
        correct: Math.max(0, Math.round(parts[part].correct || 0)),
        total: Math.max(0, Math.round(parts[part].total || 0)),
      });
    });
  });
  if (!items.length) return;
  if (!USE_DB) {
    const d = readClassFile();
    const mine = d.done[userId] || (d.done[userId] = {});
    let changed = false;
    items.forEach((it) => {
      const byUrl = mine[it.url] = mine[it.url] || {};
      const cur = byUrl[it.part];
      if (!cur) { byUrl[it.part] = { firstMs: now, correct: it.correct, total: it.total, lastMs: now }; changed = true; }
      else if (cur.correct !== it.correct || cur.total !== it.total) { cur.correct = it.correct; cur.total = it.total; cur.lastMs = now; changed = true; }
    });
    if (changed) writeClassFile(d);
    return;
  }
  // Ghi theo lo 200 dong / cau lenh (truoc day 1 cau lenh / phan bai)
  for (let i = 0; i < items.length && i < 2000; i += 200) {
    const lo = items.slice(i, i + 200);
    await dbPool.query(
      'INSERT INTO part_done (user_id, lesson_url, part, first_ms, correct, total, last_ms) VALUES ' + lo.map(() => '(?,?,?,?,?,?,?)').join(',') + ' ' +
        'ON DUPLICATE KEY UPDATE last_ms = IF(correct <> VALUES(correct) OR total <> VALUES(total), VALUES(last_ms), last_ms), ' +
        'correct = VALUES(correct), total = VALUES(total)',
      [].concat(...lo.map((it) => [userId, it.url, it.part, now, it.correct, it.total, now]))
    );
  }
}

// Trang thai 1 bai giao voi 1 hoc sinh.
// a.parts rong = giao ca bai (chi tinh Kiem tra cuoi); co parts = phai lam du cac phan do.
function assignmentStatus(a, doneOfLesson, now) {
  const need = a.parts && a.parts.length ? a.parts : ['final'];
  const have = need.filter((p) => doneOfLesson && doneOfLesson[p]);
  const info = { need: need.length, doneParts: have.length };
  if (have.length < need.length) {
    return Object.assign(info, { status: now > a.dueMs ? 'overdue' : 'todo' });
  }
  // xong phan cuoi cung luc nao -> so voi han nop
  const doneMs = Math.max.apply(null, have.map((p) => doneOfLesson[p].firstMs));
  let correct = 0, total = 0;
  have.forEach((p) => { correct += doneOfLesson[p].correct || 0; total += doneOfLesson[p].total || 0; });
  return Object.assign(info, {
    status: doneMs <= a.dueMs ? 'done' : 'late',
    correct, total, doneMs,
  });
}

// Han nop: het ngay YYYY-MM-DD (23:59:59 gio VN)
function dueMsFromDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const ms = Date.parse(s + 'T23:59:59Z') - VN_OFFSET_MS;
  return Number.isFinite(ms) ? ms : null;
}

// ---------- Phia hoc sinh ----------
const joinAttempts = new Map(); // userId -> [ms...] chong do ma lop

// Buoi 1, 2, 3... = thu tu giao bai cua lop
function numberedAssignments(st, classId) {
  return st.assignments.filter((a) => a.classId === classId)
    .sort((a, b) => a.createdMs - b.createdMs || a.dueMs - b.dueMs)
    .map((a, i) => Object.assign({ session: i + 1 }, a));
}

// Bang lop cho hoc sinh: danh sach lop (theo thu tu giao vien dan) + ai da lam bai nao.
// Rieng tu: chi dong CUA EM moi co diem (so cau dung, xay dung, mieng, giua ki,
// cuoi ki). Dong cua ban khac chi co dau tick da lam / chua lam va so bai da xong —
// may chu khong gui diem cua ban khac (khong chi an tren giao dien).
function boardMarkPublic(status) {
  // nop muon / qua han la chuyen rieng cua tung em: ban khac chi thay da lam hay chua
  if (status === 'late') return 'done';
  if (status === 'overdue') return 'todo';
  return status;
}
async function classBoard(st, classId, meId) {
  const list = numberedAssignments(st, classId);
  const roster = st.roster.filter((r) => r.classId === classId).sort((a, b) => a.sort - b.sort);
  const memberIds = Object.keys(st.members).filter((u) => st.members[u].classId === classId);
  const linked = new Set(roster.map((r) => r.userId).filter(Boolean));
  const nameById = await loadUserNames();
  const done = await loadPartDone(memberIds);
  const sao = await loadStarsFor(memberIds);
  const now = Date.now();
  function marks(userId) {
    if (!userId || !st.members[userId] || st.members[userId].classId !== classId) return null;
    const d = done[userId] || {};
    const laEm = !!meId && userId === meId;
    // Dong cua em: kem SO CAU DUNG. Dong cua ban khac: chi trang thai da lam / chua lam.
    return list.map((a) => {
      const s = assignmentStatus(a, d[a.lessonUrl], now);
      return laEm ? { s: s.status, c: s.correct || 0, t: s.total || 0 } : { s: boardMarkPublic(s.status) };
    });
  }
  // So diem cua lop — de hoc sinh thay minh duoc cong bao nhieu
  const tongDiem = sumPoints(await readClassPoints(), classId);
  // Diem goi len bang dau gio — cham o che do lop thi len thang bang nay
  const tongMieng = sumOral(await readOralChecks(), classId);
  const phatBieu = await phatBieuCua(classId);
  function diem(r) {
    const m = marks(r.userId);
    // Chuyen can = so bai tap da lam xong; tinh thang tu marks nen luon khop bang tren
    const chuyenCan = m ? m.filter((x) => x.s === 'done' || x.s === 'late').length : 0;
    // 2026-12-11 (co giao: 'toi muon hien thi het ca lop'): ca lop thay diem cua nhau — truoc day ban khac hien '🔒 rieng'
    const p = tongDiem[r.id] || { build: 0, mid: null, final: null };
    const o = tongMieng[r.id] || { mieng: null, so: 0, lan: null };
    const xd = p.build + (phatBieu[r.id] || 0);
    const mg = p.mieng != null ? p.mieng : o.mieng; // co nhap tay thi dung diem co nhap
    return { chuyenCan, build: xd, mid: p.mid, final: p.final,
      mieng: mg, miengTay: p.mieng != null, miengSo: o.so, miengLan: o.lan,
      tkCt: tongKetCt({ final: p.final, mieng: mg, chuyenCan, tongBai: list.length, build: xd }) };
  }
  // So sao cong khai voi ca lop (bang xep hang sao von da cong khai)
  const saoCua = (u) => (u && st.members[u] && st.members[u].classId === classId && sao[u]) || { total: 0, week: 0 };
  const rows = roster.map((r) => ({ name: r.name, me: !!meId && r.userId === meId, joined: !!(r.userId && st.members[r.userId] && st.members[r.userId].classId === classId), marks: marks(r.userId), diem: diem(r), sao: saoCua(r.userId) }));
  // Hoc sinh da vao lop nhung chua co ten trong danh sach (hoac lop chua co danh sach)
  memberIds.filter((u) => !linked.has(u) && nameById[u]).sort((a, b) => nameById[a].localeCompare(nameById[b], 'vi'))
    .forEach((u) => {
      const m = marks(u);
      // Em nay chua co ten trong danh sach nen khong co so diem cham tay,
      // nhung chuyen can van tinh duoc tu bai da lam.
      const cc = m ? m.filter((x) => x.s === 'done' || x.s === 'late').length : 0;
      rows.push({
        name: nameById[u], me: u === meId, joined: true, extra: roster.length > 0, marks: m, sao: saoCua(u),
        diem: { chuyenCan: cc, build: 0, mid: null, final: null, mieng: null, miengSo: 0, miengLan: null }
      });
    });
  return {
    sessions: list.map((a) => ({ id: a.id, session: a.session, lessonUrl: a.lessonUrl, dueMs: a.dueMs })),
    rows,
  };
}

app.get('/api/class/me', requireAuth, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const mem = st.members[req.user.id];
  const cls = mem && st.classes.find((c) => c.id === mem.classId);
  if (!cls) return res.json({ class: null, assignments: [] });
  const done = (await loadPartDone([req.user.id]))[req.user.id] || {};
  const now = Date.now();
  const list = numberedAssignments(st, cls.id).map((a) => Object.assign({
    id: a.id, session: a.session, lessonUrl: a.lessonUrl, note: a.note, parts: a.parts || [], dueMs: a.dueMs, createdMs: a.createdMs,
  }, assignmentStatus(a, done[a.lessonUrl], now)));
  const roster = st.roster.filter((r) => r.classId === cls.id);
  const mine = roster.find((r) => r.userId === req.user.id);
  const out = { class: { id: cls.id, name: cls.name }, assignments: list, board: await classBoard(st, cls.id, req.user.id) };
  // Lop co danh sach ma em chua chon ten minh -> hien o chon ten
  if (roster.length && !mine) {
    out.needPick = true;
    out.roster = await rosterChoHocSinh(roster.sort((a, b) => a.sort - b.sort), req.user.id);
  }
  res.json(out);
}));

// Email che bot (ng•••@gmail.com) cua tai khoan da chon ten: hoc sinh dang nhap nham tai khoan
// (vd dang ky email khac tren may tinh) nhan ra minh can dang nhap bang email nao
function cheEmail(email) {
  const [ten, mien] = String(email || '').split('@');
  if (!ten || !mien) return '';
  return ten.slice(0, ten.length > 3 ? 2 : 1) + '•••@' + mien;
}
async function rosterChoHocSinh(roster, userId) {
  const goiY = {};
  await Promise.all([...new Set(roster.filter((r) => r.userId && r.userId !== userId).map((r) => r.userId))].map(async (id) => {
    const u = await findUserById(id);
    goiY[id] = u ? cheEmail(u.email) : '';
  }));
  return roster.map((r) => {
    const taken = !!r.userId && r.userId !== userId;
    // stt: so thu tu trong so cua co — 2 ban trung ten nhin so la biet ten nao cua minh
    return taken ? { id: r.id, name: r.name, stt: sttCua(r), taken, goiY: goiY[r.userId] || '' } : { id: r.id, name: r.name, stt: sttCua(r), taken };
  });
}

// Gan 1 ten trong danh sach lop cho tai khoan (ten da co nguoi chon thi khong chon duoc)
async function claimRoster(st, userId, classId, rosterId) {
  const r = st.roster.find((x) => x.id === rosterId && x.classId === classId);
  if (!r) return 'Không tìm thấy tên này trong danh sách lớp.';
  if (r.userId && r.userId !== userId) return 'Tên này đã gắn với một tài khoản khác. Nếu em đã chọn tên này trên máy khác (ví dụ điện thoại), hãy đăng xuất rồi đăng nhập bằng đúng email đó. Nếu không phải, báo thầy cô gỡ tên giúp nhé.';
  if (!USE_DB) {
    const d = readClassFile();
    d.roster.forEach((x) => { if (x.userId === userId) x.userId = null; });
    d.roster.find((x) => x.id === rosterId).userId = userId;
    writeClassFile(d);
  } else {
    await classDbWrite('UPDATE class_roster SET user_id = NULL WHERE user_id = ?', [userId]);
    const [r2] = await classDbWrite('UPDATE class_roster SET user_id = ? WHERE id = ? AND (user_id IS NULL OR user_id = ?)', [userId, rosterId, userId]);
    if (!r2.affectedRows) return 'Tên này vừa có bạn khác chọn.';
  }
  return null;
}

async function setMember(userId, classId) {
  const now = Date.now();
  if (!USE_DB) {
    const d = readClassFile();
    d.members[userId] = { classId, joinedMs: now };
    d.roster.forEach((x) => { if (x.userId === userId && x.classId !== classId) x.userId = null; });
    writeClassFile(d);
  } else {
    await classDbWrite('INSERT INTO class_members (user_id, class_id, joined_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE class_id = VALUES(class_id), joined_ms = VALUES(joined_ms)',
      [userId, classId, now]);
    await classDbWrite('UPDATE class_roster SET user_id = NULL WHERE user_id = ? AND class_id <> ?', [userId, classId]);
  }
}

// Ra khoi lop: go ten trong danh sach (diem thay co cham nam o dong danh sach nen khong mat), bai da hoc giu nguyen
async function removeMember(userId) {
  if (!USE_DB) {
    const d = readClassFile();
    delete d.members[userId];
    d.roster.forEach((x) => { if (x.userId === userId) x.userId = null; });
    writeClassFile(d);
  } else {
    await classDbWrite('DELETE FROM class_members WHERE user_id = ?', [userId]);
    await classDbWrite('UPDATE class_roster SET user_id = NULL WHERE user_id = ?', [userId]);
  }
}

// Hoc sinh tu roi lop
app.post('/api/class/leave', requireAuth, asyncRoute(async (req, res) => {
  await removeMember(req.user.id);
  res.json({ ok: true });
}));

// B1: gui { code } -> lop co danh sach thi tra ve danh sach de chon ten (chua vao lop).
// B2: gui { code, rosterId } -> chon ten + vao lop. Lop khong co danh sach thi vao luon o B1.
app.post('/api/class/join', requireAuth, asyncRoute(async (req, res) => {
  const now = Date.now();
  const recent = (joinAttempts.get(req.user.id) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 10) return res.status(429).json({ error: 'Bạn nhập sai mã quá nhiều lần. Đợi 10 phút rồi thử lại nhé.' });
  const code = String(req.body?.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  const st = await loadClassState();
  const cls = code && st.classes.find((c) => c.code === code);
  if (!cls) {
    recent.push(now);
    joinAttempts.set(req.user.id, recent);
    return res.status(404).json({ error: 'Không tìm thấy lớp có mã này. Kiểm tra lại mã thầy cô đưa nhé.' });
  }
  const roster = st.roster.filter((r) => r.classId === cls.id).sort((a, b) => a.sort - b.sort);
  const mem = st.members[req.user.id];
  if (mem && mem.classId === cls.id && (!roster.length || roster.some((r) => r.userId === req.user.id))) {
    return res.status(400).json({ error: 'Em đang ở lớp ' + cls.name + ' rồi. Nhập mã của lớp khác nhé.' });
  }
  const rosterId = req.body?.rosterId ? String(req.body.rosterId) : '';
  if (roster.length && !rosterId) {
    return res.json({ needPick: true, class: { id: cls.id, name: cls.name },
      roster: await rosterChoHocSinh(roster, req.user.id) });
  }
  if (roster.length) {
    const err = await claimRoster(st, req.user.id, cls.id, rosterId);
    if (err) return res.status(409).json({ error: err });
  }
  await setMember(req.user.id, cls.id);
  res.json({ ok: true, class: { id: cls.id, name: cls.name } });
}));

// Hoc sinh da o trong lop nhung chua chon ten (lop them danh sach sau)
app.post('/api/class/claim', requireAuth, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const mem = st.members[req.user.id];
  if (!mem) return res.status(400).json({ error: 'Em chưa vào lớp nào.' });
  const err = await claimRoster(st, req.user.id, mem.classId, String(req.body?.rosterId || ''));
  if (err) return res.status(409).json({ error: err });
  res.json({ ok: true });
}));

// ---------- Danh sach lop (giao vien dan tu Excel / Word) ----------
// Bo so thu tu, cot rong; dong copy tu Excel co nhieu cot thi lay cot dai nhat khong phai so.
function cleanRosterNames(raw) {
  const out = [];
  String(raw || '').split(/\r?\n/).forEach((line) => {
    const cells = line.split('\t').map((c) => c.trim()).filter(Boolean);
    let name = cells.length > 1
      ? cells.filter((c) => !/^[\d.,/\-\s]+$/.test(c) && !/@/.test(c)).sort((a, b) => b.length - a.length)[0] || ''
      : (cells[0] || '');
    name = chuanTenHs(name.replace(/^\s*\d+\s*[.)\-:]\s*/, ''));
    if (name && !/^(stt|họ và tên|họ tên|ho va ten|tên|name)$/i.test(name)) out.push(name);
  });
  return out.slice(0, 300);
}
// Gon khoang trang; ten viet HOA toan bo (hay gap khi copy tu so diem) -> "Nguyen Van An"
function chuanTenHs(s) {
  let name = String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim().slice(0, 100);
  if (name && name === name.toLocaleUpperCase('vi') && /[A-ZÀ-Ỹ]/.test(name)) {
    name = name.toLocaleLowerCase('vi').replace(/(^|\s)(\S)/g, (m, sp, ch) => sp + ch.toLocaleUpperCase('vi'));
  }
  return name;
}

// ---------- Danh so theo so diem danh cua co (2026-12-16) ----------
// Co dan danh sach trong so (moi dong: STT [ma hoc vien] Ho ten — copy tu Excel cung duoc) -> STT thanh cot sort
// cua danh sach lop, de man diem danh hien "4. Nguyen Van A" va "Chua quet: so 3, 7, 12" cho co danh vao so.
// Khop tung dong voi ten tren web: trung ma hoc vien (neu da luu) > dung ten > dung ten khi bo dau > cung bo chu
// (so viet "Thi Bao Tran Le", web "Le Thi Bao Tran"). Ten trung nhau (2 em cung ho ten) khop theo thu tu cu, danh dau
// trung de co kiem lai. Khong bao gio xoa ten hay go tai khoan: ten tren web khong co trong so -> sort 1000+ (khong so).
const MA_HV_RE = /^[A-Z]{1,4}\d{3,}$/i;
const STT_TOI_DA = 999;
function docDongSo(raw) {
  const loi = [], dong = [];
  String(raw || '').split(/\r?\n/).slice(0, 400).forEach((line) => {
    if (!line.trim()) return;
    let stt = null, ma = '', ten = '';
    if (line.indexOf('\t') >= 0) {
      const cells = line.split('\t').map((c) => c.trim()).filter(Boolean);
      const iSo = cells.findIndex((c) => /^\d{1,4}[.)]?$/.test(c));
      if (iSo >= 0) stt = parseInt(cells[iSo], 10);
      const conLai = cells.filter((c, i) => i !== iSo);
      const iMa = conLai.findIndex((c) => MA_HV_RE.test(c));
      if (iMa >= 0) ma = conLai[iMa].toUpperCase();
      ten = conLai.filter((c, i) => i !== iMa && !/\d/.test(c) && !/@/.test(c))
        .sort((a, b) => b.length - a.length)[0] || '';
    } else {
      const m = line.match(/^\s*(\d{1,4})(?:\s*[.)\-:]\s*|\s+)(.*)$/);
      if (m) {
        stt = parseInt(m[1], 10);
        const tu = m[2].trim().split(/\s+/);
        const iMa = tu.findIndex((t) => MA_HV_RE.test(t));
        if (iMa >= 0) ma = tu.splice(iMa, 1)[0].toUpperCase();
        ten = tu.filter((t) => !/\d/.test(t) && !/@/.test(t)).join(' ');
      }
    }
    ten = chuanTenHs(ten);
    if (stt == null || !ten) { loi.push(line.trim().slice(0, 120)); return; }
    if (stt < 1 || stt > STT_TOI_DA) { loi.push(line.trim().slice(0, 120)); return; }
    dong.push({ stt, ma: ma.slice(0, 20), tenSo: ten });
  });
  return { dong, loi };
}
const tenThuong = (s) => String(s || '').normalize('NFC').toLocaleLowerCase('vi').replace(/\s+/g, ' ').trim();
const tenBoDau = (s) => tenThuong(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const boChu = (s) => s.split(' ').sort().join(' ');
// -> { matched, new, notInBook, conflicts, ignored }
function khopSo(roster, dong) {
  const ro = roster.slice().sort((a, b) => a.sort - b.sort);
  const daLay = new Set();
  const ketQua = new Array(dong.length).fill(null);
  const cach = [
    ['ma', (x) => x.ma ? String(x.ma).toUpperCase() : '', (d) => d.ma],
    ['chinh-xac', (x) => tenThuong(x.name), (d) => tenThuong(d.tenSo)],
    ['bo-dau', (x) => tenBoDau(x.name), (d) => tenBoDau(d.tenSo)],
    ['dao-tu', (x) => boChu(tenThuong(x.name)), (d) => boChu(tenThuong(d.tenSo))],
    ['dao-tu', (x) => boChu(tenBoDau(x.name)), (d) => boChu(tenBoDau(d.tenSo))],
  ];
  // Khop het cac dong o muc chat truoc roi moi sang muc long hon (ten dung chinh xac khong bi dong khac "cuop")
  cach.forEach(([ten, khoaWeb, khoaSo]) => {
    dong.forEach((d, i) => {
      if (ketQua[i]) return;
      const k = khoaSo(d);
      if (!k) return;
      // Nhieu ten cung khoa (2 em trung ten): uu tien dong dang mang dung so nay (dan lai lan 2 khong bi dao so), roi theo thu tu cu
      const ung = ro.filter((x) => !daLay.has(x.id) && khoaWeb(x) === k);
      const r = ung.find((x) => sttCua(x) === d.stt) || ung[0];
      if (r) { daLay.add(r.id); ketQua[i] = { r, cach: ten }; }
    });
  });
  const demWeb = {}, demSo = {};
  ro.forEach((x) => { const k = tenBoDau(x.name); demWeb[k] = (demWeb[k] || 0) + 1; });
  dong.forEach((d) => { const k = tenBoDau(d.tenSo); demSo[k] = (demSo[k] || 0) + 1; });
  const matched = [], moi = [];
  dong.forEach((d, i) => {
    const kq = ketQua[i];
    if (!kq) { moi.push({ stt: d.stt, ma: d.ma, tenSo: d.tenSo, trung: (demSo[tenBoDau(d.tenSo)] || 0) > 1 || (demWeb[tenBoDau(d.tenSo)] || 0) > 0 }); return; }
    const k = tenBoDau(kq.r.name);
    matched.push({ stt: d.stt, ma: d.ma, tenSo: d.tenSo, ten: kq.r.name, rosterId: kq.r.id, cachKhop: kq.cach,
      trung: (demWeb[k] || 0) > 1 || (demSo[tenBoDau(d.tenSo)] || 0) > 1, coTk: !!kq.r.userId, sttCu: sttCua(kq.r) });
  });
  const notInBook = ro.filter((x) => !daLay.has(x.id)).map((x) => ({ rosterId: x.id, ten: x.name, sttCu: sttCua(x), coTk: !!x.userId }));
  const theoSo = {};
  dong.forEach((d) => { (theoSo[d.stt] = theoSo[d.stt] || []).push(d.tenSo); });
  const conflicts = Object.keys(theoSo).filter((s) => theoSo[s].length > 1).map((s) => ({ stt: Number(s), ten: theoSo[s] }));
  matched.sort((a, b) => a.stt - b.stt);
  moi.sort((a, b) => a.stt - b.stt);
  return { matched, new: moi, notInBook, conflicts };
}

// { classId, text, apply } -> apply false: xem truoc; apply true: luu (co so trung thi tu choi)
app.post('/api/admin/roster/stt', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.body?.classId || '');
  const st = await loadClassState();
  if (!st.classes.some((c) => c.id === classId)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
  const { dong, loi } = docDongSo(req.body?.text);
  if (!dong.length) return res.status(400).json({ error: 'Không đọc được dòng nào. Mỗi dòng bắt đầu bằng số thứ tự, ví dụ: 1 HV000001 Nguyễn Văn An', ignored: loi });
  const roster = st.roster.filter((r) => r.classId === classId);
  const kq = Object.assign(khopSo(roster, dong), { ignored: loi });
  if (!req.body?.apply) return res.json(Object.assign({ ok: true, applied: false }, kq));
  if (kq.conflicts.length) {
    return res.status(400).json(Object.assign({ error: 'Có số thứ tự bị trùng (' + kq.conflicts.map((c) => c.stt).join(', ') + '). Sửa lại trong ô dán rồi lưu nhé.' }, kq));
  }
  // Ten khong co trong so: giu thu tu cu, xuong cuoi (sort 1000+)
  const doi = {}; // rosterId -> { sort, ma? }
  kq.matched.forEach((m) => { doi[m.rosterId] = { sort: m.stt, ma: m.ma || null }; });
  kq.notInBook.forEach((x, i) => { doi[x.rosterId] = { sort: 1000 + i + 1 }; });
  const them = kq.new.map((n) => ({ id: newShortId(), classId, name: n.tenSo, userId: null, sort: n.stt, ma: n.ma || '' }));
  if (!USE_DB) {
    const d = readClassFile();
    d.roster.forEach((x) => {
      const o = doi[x.id];
      if (!o || x.classId !== classId) return;
      x.sort = o.sort;
      if (o.ma) x.ma = o.ma;
    });
    d.roster = d.roster.concat(them);
    writeClassFile(d);
  } else {
    for (const id of Object.keys(doi)) {
      const o = doi[id];
      if (o.ma) await dbPool.query('UPDATE class_roster SET sort = ?, ma = ? WHERE id = ? AND class_id = ?', [o.sort, o.ma, id, classId]);
      else await dbPool.query('UPDATE class_roster SET sort = ? WHERE id = ? AND class_id = ?', [o.sort, id, classId]);
    }
    for (const r of them) {
      await dbPool.query('INSERT INTO class_roster (id, class_id, name, user_id, sort, ma) VALUES (?,?,?,?,?,?)', [r.id, r.classId, r.name, null, r.sort, r.ma || null]);
    }
    classChanged();
  }
  res.json(Object.assign({ ok: true, applied: true, soKhop: kq.matched.length, soMoi: them.length, soNgoaiSo: kq.notInBook.length }, kq));
}));

app.post('/api/admin/roster', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.body?.classId || '');
  const st = await loadClassState();
  if (!st.classes.some((c) => c.id === classId)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
  const names = cleanRosterNames(req.body?.text);
  if (!names.length) return res.status(400).json({ error: 'Không đọc được tên nào. Mỗi dòng 1 học sinh nhé.' });
  const existing = st.roster.filter((r) => r.classId === classId);
  const have = new Set(existing.map((r) => r.name.toLowerCase()));
  let sort = existing.reduce((m, r) => Math.max(m, r.sort), 0);
  const added = [];
  const skipped = [];
  names.forEach((n) => {
    if (have.has(n.toLowerCase())) { skipped.push(n); return; }
    have.add(n.toLowerCase());
    added.push({ id: newShortId(), classId, name: n, userId: null, sort: ++sort });
  });
  if (!USE_DB) {
    const d = readClassFile();
    d.roster = d.roster.concat(added);
    writeClassFile(d);
  } else {
    for (const r of added) {
      await classDbWrite('INSERT INTO class_roster (id, class_id, name, user_id, sort) VALUES (?,?,?,?,?)', [r.id, r.classId, r.name, null, r.sort]);
    }
  }
  res.json({ ok: true, added: added.length, skipped });
}));

// Sua ten / go lien ket tai khoan
app.post('/api/admin/roster/:id', requireAdmin, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const r = st.roster.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'Không tìm thấy tên này.' });
  const name = req.body?.name != null ? String(req.body.name).replace(/\s+/g, ' ').trim().slice(0, 100) : r.name;
  if (!name) return res.status(400).json({ error: 'Tên không được để trống.' });
  let userId = req.body?.unlink ? null : r.userId;
  if (req.body?.userId) {
    const users = await loadUsers();
    if (!users.some((u) => u.id === String(req.body.userId))) return res.status(404).json({ error: 'Không tìm thấy tài khoản.' });
    userId = String(req.body.userId);
    const other = st.roster.find((x) => x.userId === userId && x.id !== r.id);
    if (other) return res.status(409).json({ error: 'Tài khoản này đang gắn với tên "' + other.name + '". Gỡ ở đó trước nhé.' });
    await setMember(userId, r.classId);
  }
  if (!USE_DB) {
    const d = readClassFile();
    const x = d.roster.find((y) => y.id === r.id);
    x.name = name; x.userId = userId;
    writeClassFile(d);
  } else {
    await classDbWrite('UPDATE class_roster SET name = ?, user_id = ? WHERE id = ?', [name, userId, r.id]);
  }
  res.json({ ok: true });
}));

app.delete('/api/admin/roster/:id', requireAdmin, asyncRoute(async (req, res) => {
  if (!USE_DB) {
    const d = readClassFile();
    d.roster = d.roster.filter((x) => x.id !== req.params.id);
    writeClassFile(d);
  } else {
    await classDbWrite('DELETE FROM class_roster WHERE id = ?', [req.params.id]);
  }
  res.json({ ok: true });
}));

// ---------- Phia giao vien (trang quan tri) ----------
app.get('/api/admin/classes', requireAdmin, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const done = await loadPartDone(Object.keys(st.members));
  res.json(Object.assign({}, st, { done, now: Date.now() }));
}));

app.post('/api/admin/classes', requireAdmin, asyncRoute(async (req, res) => {
  const name = String(req.body?.name || '').trim().slice(0, 100);
  if (!name) return res.status(400).json({ error: 'Nhập tên lớp.' });
  const st = await loadClassState();
  const used = new Set(st.classes.map((c) => c.code));
  let code = newClassCode();
  while (used.has(code)) code = newClassCode();
  const cls = { id: newShortId(), name, code, createdMs: Date.now() };
  if (!USE_DB) {
    const d = readClassFile();
    d.classes.push(cls);
    writeClassFile(d);
  } else {
    await classDbWrite('INSERT INTO classes (id, name, code, created_ms) VALUES (?,?,?,?)', [cls.id, cls.name, cls.code, cls.createdMs]);
  }
  res.json({ ok: true, class: cls });
}));

// Doi ten / tao ma moi
app.post('/api/admin/classes/:id', requireAdmin, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const cls = st.classes.find((c) => c.id === req.params.id);
  if (!cls) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
  const name = req.body?.name != null ? String(req.body.name).trim().slice(0, 100) : cls.name;
  if (!name) return res.status(400).json({ error: 'Tên lớp không được để trống.' });
  let code = cls.code;
  if (req.body?.newCode) {
    const used = new Set(st.classes.map((c) => c.code));
    do { code = newClassCode(); } while (used.has(code));
  }
  if (!USE_DB) {
    const d = readClassFile();
    const c = d.classes.find((x) => x.id === cls.id);
    c.name = name; c.code = code;
    writeClassFile(d);
  } else {
    await classDbWrite('UPDATE classes SET name = ?, code = ? WHERE id = ?', [name, code, cls.id]);
  }
  res.json({ ok: true, class: Object.assign({}, cls, { name, code }) });
}));

// Xoa lop: xoa ca bai giao cua lop; hoc sinh trong lop tro ve "chua vao lop"
app.delete('/api/admin/classes/:id', requireAdmin, asyncRoute(async (req, res) => {
  const id = req.params.id;
  if (!USE_DB) {
    const d = readClassFile();
    d.classes = d.classes.filter((c) => c.id !== id);
    d.assignments = d.assignments.filter((a) => a.classId !== id);
    d.roster = d.roster.filter((x) => x.classId !== id);
    Object.keys(d.members).forEach((u) => { if (d.members[u].classId === id) delete d.members[u]; });
    writeClassFile(d);
  } else {
    await classDbWrite('DELETE FROM assignments WHERE class_id = ?', [id]);
    await classDbWrite('DELETE FROM class_roster WHERE class_id = ?', [id]);
    await classDbWrite('DELETE FROM class_members WHERE class_id = ?', [id]);
    await classDbWrite('DELETE FROM classes WHERE id = ?', [id]);
  }
  res.json({ ok: true });
}));

// Thay/co dat lai mat khau cho hoc sinh quen mat khau (khong co email khoi phuc).
// Dang xuat moi thiet bi cu cua em do de mat khau moi co hieu luc ngay.
app.post('/api/admin/reset-password', requireAdmin, asyncRoute(async (req, res) => {
  const userId = String(req.body?.userId || '');
  const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  if (password.length < 4) return res.status(400).json({ error: 'Mật khẩu mới cần ít nhất 4 ký tự.' });
  const users = await loadUsers();
  const user = users.find((u) => u.id === userId);
  if (!user) return res.status(404).json({ error: 'Không tìm thấy học sinh.' });
  user.passwordSalt = crypto.randomBytes(16).toString('hex');
  user.passwordHash = hashPassword(password, user.passwordSalt);
  if (USE_DB) await dbPool.query('UPDATE users SET password_salt = ?, password_hash = ? WHERE id = ?', [user.passwordSalt, user.passwordHash, user.id]);
  else await saveUsers(users); // che do file JSON ghi ca danh sach, nen phai truyen du
  await deleteUserSessions(user.id);
  res.json({ ok: true });
}));

// Chuyen hoc sinh sang lop khac (classId) hoac cho ra khoi lop (classId rong)
app.post('/api/admin/members', requireAdmin, asyncRoute(async (req, res) => {
  const userId = String(req.body?.userId || '');
  const classId = req.body?.classId ? String(req.body.classId) : '';
  const users = await loadUsers();
  if (!users.some((u) => u.id === userId)) return res.status(404).json({ error: 'Không tìm thấy học sinh.' });
  const st = await loadClassState();
  if (classId && !st.classes.some((c) => c.id === classId)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
  if (classId) {
    await setMember(userId, classId);
  } else {
    await removeMember(userId);
  }
  res.json({ ok: true });
}));

// Chi nhan ten phan co that trong bai; rong = giao ca bai (Kiem tra cuoi)
function cleanParts(v) {
  if (!Array.isArray(v)) return [];
  const out = [];
  v.slice(0, 20).forEach((p) => {
    const k = String(p);
    if (LESSON_PARTS.indexOf(k) !== -1 && out.indexOf(k) === -1) out.push(k);
  });
  return out.length === 1 && out[0] === 'final' ? [] : out;
}

// Giao 1 bai cho 1 hoac nhieu lop
/* ---------- Kiem tra mieng dau gio ----------
   Che do lop hoc goi hai API nay: doc danh sach kem lan goi gan nhat de quay
   ten cong bang (uu tien em lau chua goi), va ghi diem ngay sau khi em tra loi. */
async function readOralChecks() {
  if (!USE_DB) return readClassFile().oral || [];
  const [rows] = await dbPool.query('SELECT * FROM oral_checks ORDER BY ms');
  return rows.map((r) => ({ id: r.id, classId: r.class_id, rosterId: r.roster_id, ms: Number(r.ms), score: r.score == null ? null : Number(r.score) }));
}

// ---------------- So diem cua lop ----------------
// build = xay dung bai (cong 1 diem moi lan gio tay), mid = giua ki, final = cuoi ki
// mieng (2026-12-11): diem mieng thay/co go tay o trang Bao cao — co thi DUNG diem nay thay trung binh cac lan goi len bang
const POINT_KINDS = ['build', 'mid', 'final', 'mieng'];

async function readClassPoints() {
  if (!USE_DB) return readClassFile().points || [];
  const [rows] = await dbPool.query('SELECT * FROM class_points ORDER BY ms');
  return rows.map((r) => ({
    id: r.id, classId: r.class_id, rosterId: r.roster_id,
    kind: r.kind, value: Number(r.value), ms: Number(r.ms), note: r.note || ''
  }));
}

// Gop so diem cua ca lop lai: { rosterId: {build, mid, final} }
// build cong don; mid/final/mieng lay ban ghi MOI NHAT vi thay/co co the sua lai diem (-1 = da xoa diem).
function sumPoints(points, classId) {
  const out = {};
  points.filter((p) => p.classId === classId).forEach((p) => {
    const e = out[p.rosterId] = out[p.rosterId] || { build: 0, mid: null, final: null, mieng: null, midMs: 0, finalMs: 0, miengMs: 0 };
    const v = p.value < 0 ? null : p.value;
    if (p.kind === 'build') e.build += p.value;
    else if (p.kind === 'mid' && p.ms >= e.midMs) { e.mid = v; e.midMs = p.ms; }
    else if (p.kind === 'final' && p.ms >= e.finalMs) { e.final = v; e.finalMs = p.ms; }
    else if (p.kind === 'mieng' && p.ms >= e.miengMs) { e.mieng = v; e.miengMs = p.ms; }
  });
  return out;
}

// Diem kiem tra dau gio (goi ten len bang). Hoc sinh nhin thay diem TRUNG BINH
// va so lan da goi, khong hien tung lan mot de khong bien bang lop thanh so
// theo doi tung em.
// Diem TONG KET (2026-12-10, co giao chot): Cuoi ki 60% + Mieng 25% + Chuyen can 15%
// (chuyen can = bai tap web da lam / da giao, doi ra thang 10). Xay dung = diem CONG THUONG +0,1 moi diem, toi da +1.
// Thieu phan nao (chua co cuoi ki / mieng / chua giao bai) -> chia lai ti le cho phan dang co: hoc sinh luon thay
// DIEM HIEN TAI ("tam tinh" khi chua co cuoi ki). Chua co phan nao -> null. Lam tron 1 chu so le, toi da 10.
const TONG_KET = { ck: 0.6, mieng: 0.25, cc: 0.15, xdMoi: 0.1, xdToiDa: 1 };
// -> { v, tam, ct: [{ k, d, tl }], tb, cong } (ct/tb/cong de hien cach tinh cho hoc sinh)
function tongKetCt(x) {
  const so = (v) => v != null && v !== '' && Number.isFinite(Number(v));
  const ct = [];
  if (so(x.final)) ct.push({ k: 'ck', d: Number(x.final), tl: TONG_KET.ck });
  if (so(x.mieng)) ct.push({ k: 'mieng', d: Number(x.mieng), tl: TONG_KET.mieng });
  if (x.tongBai > 0) ct.push({ k: 'cc', d: Math.round(Math.min(10, (10 * (x.chuyenCan || 0)) / x.tongBai) * 100) / 100, tl: TONG_KET.cc });
  if (!ct.length) return null;
  const w = ct.reduce((s, p) => s + p.tl, 0);
  const tb = ct.reduce((s, p) => s + p.d * p.tl, 0) / w;
  const cong = Math.round(Math.min(TONG_KET.xdToiDa, Math.max(0, (x.build || 0) * TONG_KET.xdMoi)) * 10) / 10;
  return { v: Math.round(Math.min(10, tb + cong) * 10) / 10, tam: !so(x.final), ct, tb: Math.round(tb * 100) / 100, cong };
}
function tongKet(x) { const t = tongKetCt(x); return t ? t.v : null; }

// Diem thuong lop ly do "Phat bieu" (🏅 o Che do lop hoc) cung la xay dung bai (em gio tay) -> cong vao cot Xay dung
async function phatBieuCua(classId) {
  const out = {};
  try { (await readBonus(classId)).forEach((b) => { if (b.ly === 'Phát biểu') out[b.rosterId] = (out[b.rosterId] || 0) + (Number(b.diem) || 0); }); }
  catch (e) { console.error('phatBieuCua:', e.message); }
  return out;
}

function sumOral(checks, classId) {
  const out = {};
  checks.filter((c) => c.classId === classId && typeof c.score === 'number').forEach((c) => {
    const e = out[c.rosterId] = out[c.rosterId] || { so: 0, tong: 0, lan: null, lanMs: 0 };
    e.so++; e.tong += c.score;
    if (c.ms >= e.lanMs) { e.lan = c.score; e.lanMs = c.ms; }
  });
  Object.keys(out).forEach((k) => {
    out[k].mieng = Math.round((out[k].tong / out[k].so) * 10) / 10;
  });
  return out;
}

// ---------------- Kiem tra khoa AI (chi quan tri) ----------------
// De thay/co tu biet khoa con dung duoc khong, khong phai doan qua thong bao
// hien cho hoc sinh. KHONG bao gio tra ve gia tri khoa.
app.get('/api/admin/ai-status', requireAdmin, asyncRoute(async (req, res) => {
  const cauHinh = {
    groq: !!GROQ_API_KEY,
    gemini: !!GEMINI_API_KEY,
    anthropic: !!anthropic
  };
  const dangDung = aiProviders().map((p) => p.name);
  if (!dangDung.length) {
    return res.json({
      ok: false,
      cauHinh,
      dangDung,
      ketLuan: 'Chua co khoa AI nao tren may chu. Them GROQ_API_KEY (hoac GEMINI_API_KEY) vao bien moi truong roi khoi dong lai.'
    });
  }
  // Goi thu mot cau that ngan de biet khoa con han muc khong
  let ok = false; let loi = null;
  const thu = { write() {}, end() {}, headersSent: true };
  try {
    await aiProviders()[0].stream(thu, [{ role: 'user', content: 'ping' }]);
    ok = true;
  } catch (e) {
    loi = { status: e.status || null, message: String(e.message || e).slice(0, 300) };
  }
  res.json({
    ok,
    cauHinh,
    dangDung,
    loi,
    ketLuan: ok
      ? 'Khoa AI dang hoat dong binh thuong (' + dangDung[0] + ').'
      : (loi && loi.status === 402 ? 'Khoa ' + dangDung[0] + ' da HET TIN DUNG — can nap them hoac doi khoa khac.'
        : loi && (loi.status === 401 || loi.status === 403) ? 'Khoa ' + dangDung[0] + ' KHONG HOP LE hoac da bi thu hoi.'
        : 'Khoa ' + dangDung[0] + ' goi thu bi loi — xem phan loi ben duoi.')
  });
}));

app.get('/api/admin/oral', requireAdmin, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const checks = await readOralChecks();
  const classId = String(req.query.classId || '');
  const byRoster = {};
  checks.forEach((c) => {
    const k = byRoster[c.rosterId] || (byRoster[c.rosterId] = { times: 0, lastMs: 0, lastScore: null, scores: [], lan: [] });
    k.times++;
    k.lan.push({ id: c.id, ms: c.ms, score: c.score });
    if (c.ms >= k.lastMs) { k.lastMs = c.ms; k.lastScore = c.score; }
    if (typeof c.score === 'number') k.scores.push(c.score);
  });
  const classes = st.classes.map((c) => ({ id: c.id, name: c.name, size: st.roster.filter((r) => r.classId === c.id).length }));
  // diem mieng co go tay o trang Bao cao (class_points kind 'mieng') -> coMieng (Goi ten vui uu tien ban chua co diem mieng)
  const tayMieng = classId ? sumPoints(await readClassPoints(), classId) : {};
  const roster = !classId ? [] : st.roster
    .filter((r) => r.classId === classId)
    .sort((a, b) => a.sort - b.sort)
    .map((r) => {
      const k = byRoster[r.id] || { times: 0, lastMs: 0, lastScore: null, scores: [], lan: [] };
      const avg = k.scores.length ? Math.round((k.scores.reduce((s, x) => s + x, 0) / k.scores.length) * 10) / 10 : null;
      // lan: tung lan cham (cho Bang diem lop o man Cham diem mieng)
      const coMieng = k.scores.length > 0 || (tayMieng[r.id] && tayMieng[r.id].mieng != null) || false;
      return { id: r.id, name: r.name, no: sttCua(r), times: k.times, lastMs: k.lastMs, lastScore: k.lastScore, avg: avg, coMieng, lan: k.lan.sort((a, b) => a.ms - b.ms) };
    });
  res.json({ classes, roster });
}));

app.post('/api/admin/oral', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.body?.classId || '');
  const rosterId = String(req.body?.rosterId || '');
  const raw = req.body?.score;
  const score = raw === null || raw === undefined || raw === '' ? null : Math.max(0, Math.min(10, Math.round(Number(raw))));
  if (score !== null && !Number.isFinite(score)) return res.status(400).json({ error: 'Điểm không hợp lệ.' });
  const st = await loadClassState();
  const r = st.roster.find((x) => x.id === rosterId && x.classId === classId);
  if (!r) return res.status(404).json({ error: 'Không tìm thấy học sinh trong lớp này.' });
  const row = { id: newShortId(), classId, rosterId, ms: Date.now(), score };
  if (!USE_DB) {
    const d = readClassFile();
    d.oral = (d.oral || []).concat(row);
    writeClassFile(d);
  } else {
    await classDbWrite('INSERT INTO oral_checks (id, class_id, roster_id, ms, score) VALUES (?,?,?,?,?)',
      [row.id, row.classId, row.rosterId, row.ms, row.score]);
  }
  // diem tu 9: nong trai cua em (chi khi ten trong danh sach da gan tai khoan) nhan qua 'Co thuong'
  baoNt('mieng', { id: row.id, classId, score, userId: r.userId || null });
  res.json({ ok: true, id: row.id });
}));
// Xoa mot lan cham mieng vua ghi nham (man "Cham diem mieng" o Che do lop hoc co nut Hoan tac)
app.delete('/api/admin/oral/:id', requireAdmin, asyncRoute(async (req, res) => {
  const id = String(req.params.id || '');
  if (!id) return res.status(400).json({ error: 'Thiếu mã lần chấm.' });
  if (!USE_DB) {
    const d = readClassFile();
    const truoc = (d.oral || []).length;
    d.oral = (d.oral || []).filter((x) => x.id !== id);
    if (d.oral.length === truoc) return res.status(404).json({ error: 'Không tìm thấy lần chấm này.' });
    writeClassFile(d);
  } else {
    await classDbWrite('DELETE FROM oral_checks WHERE id = ?', [id]);
  }
  baoNt('mieng-xoa', id);
  res.json({ ok: true });
}));

/* ---------- Diem danh hom nay (Che do lop hoc /lop, lop-diemdanh.js) ----------
   Mac dinh ai cung co mat; chi luu em vang co phep (vcp) / vang khong phep (vkp) / di muon (muon)
   theo lop + ngay VN. Cac man goi ten (UFO, Goi ten vui, Cham diem mieng) bo qua em vang. */
const DD_ST = ['vcp', 'vkp', 'muon'];
async function readAttendance(classId) {
  if (!USE_DB) return (readClassFile().attendance || []).filter((x) => x.classId === classId);
  const [rows] = await dbPool.query('SELECT * FROM class_attendance WHERE class_id = ?', [classId]);
  return rows.map((r) => ({ classId: r.class_id, day: r.day, rosterId: r.roster_id, st: r.st, ms: Number(r.ms) }));
}
// ngay hop le: YYYY-MM-DD, khong o tuong lai, toi da 60 ngay truoc (sua diem danh hom qua...)
function ngayDiemDanh(v) {
  const hom = vnDayKey();
  const s = v ? String(v) : hom;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number.isNaN(Date.parse(s + 'T00:00:00Z'))) return null;
  if (s > hom || Date.parse(hom + 'T00:00:00Z') - Date.parse(s + 'T00:00:00Z') > 60 * 86400000) return null;
  return s;
}
app.get('/api/admin/attendance', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.query.classId || '');
  const day = ngayDiemDanh(req.query.date);
  if (!day) return res.status(400).json({ error: 'Ngày điểm danh không hợp lệ.' });
  const st = await loadClassState();
  if (!st.classes.some((c) => c.id === classId)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
  const ids = new Set(st.roster.filter((r) => r.classId === classId).map((r) => r.id));
  const marks = {}, tong = {};
  (await readAttendance(classId)).forEach((x) => {
    if (!ids.has(x.rosterId)) return;
    if (x.day === day) marks[x.rosterId] = x.st;
    const t = tong[x.rosterId] || (tong[x.rosterId] = { vcp: 0, vkp: 0, muon: 0 });
    if (t[x.st] != null) t[x.st]++;
  });
  res.json({ date: day, marks, tong });
}));
// marks: { rosterId: 'co' | 'vcp' | 'vkp' | 'muon' } — 'co' = xoa dong (co mat la mac dinh)
app.post('/api/admin/attendance', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.body?.classId || '');
  const day = ngayDiemDanh(req.body?.date);
  if (!day) return res.status(400).json({ error: 'Ngày điểm danh không hợp lệ.' });
  const raw = req.body?.marks;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return res.status(400).json({ error: 'Thiếu danh sách điểm danh.' });
  const st = await loadClassState();
  if (!st.classes.some((c) => c.id === classId)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
  const ids = new Set(st.roster.filter((r) => r.classId === classId).map((r) => r.id));
  const doi = [];
  for (const k of Object.keys(raw).slice(0, 300)) {
    const v = String(raw[k]);
    if (v !== 'co' && DD_ST.indexOf(v) === -1) return res.status(400).json({ error: 'Trạng thái điểm danh không hợp lệ.' });
    if (ids.has(k)) doi.push([k, v]);
  }
  await ghiDiemDanhNgay(classId, day, doi);
  res.json({ ok: true, date: day, so: doi.length });
}));
// Ghi diem danh 1 ngay cua 1 lop: doi = [[rosterId, 'co'|'vcp'|'vkp'|'muon'], ...] ('co' = xoa dong).
// Dung chung: POST /api/admin/attendance (/lop) va diem-danh.js (diem danh QR /diem-danh, hoc sinh quet /dd).
async function ghiDiemDanhNgay(classId, day, doi) {
  if (!doi.length) return;
  const now = Date.now();
  if (!USE_DB) {
    const d = readClassFile();
    const doiMap = new Map(doi);
    d.attendance = (d.attendance || []).filter((x) => !(x.classId === classId && x.day === day && doiMap.has(x.rosterId)));
    doi.forEach(([rid, v]) => { if (v !== 'co') d.attendance.push({ classId, day, rosterId: rid, st: v, ms: now }); });
    writeClassFile(d);
  } else {
    for (const [rid, v] of doi) {
      if (v === 'co') await classDbWrite('DELETE FROM class_attendance WHERE class_id = ? AND day = ? AND roster_id = ?', [classId, day, rid]);
      else await classDbWrite('INSERT INTO class_attendance (class_id, day, roster_id, st, ms) VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE st = VALUES(st), ms = VALUES(ms)', [classId, day, rid, v, now]);
    }
  }
}

/* ---------- Diem thuong lop (+1/+2/+3, lop-diemthuong.js) ----------
   Moi dong = 1 em (roster row); lan = 1 lan bam (thuong ca lop = nhieu dong cung lan) de hoan tac ca lan.
   Nong trai: chi em co roster.userId (da chon ten trong lop) moi nhan xu — xem nong-trai-thidua.js 'diem-thuong'. */
const DT_LY = ['Phát biểu', 'Làm bài tốt', 'Giúp bạn', 'Tiến bộ'];
const dtLog = [];
async function readBonus(classId) {
  if (!USE_DB) return (readClassFile().bonus || []).filter((x) => x.classId === classId);
  const [rows] = await dbPool.query('SELECT * FROM class_bonus WHERE class_id = ? ORDER BY ms', [classId]);
  return rows.map((r) => ({ id: r.id, lan: r.lan, classId: r.class_id, rosterId: r.roster_id, userId: r.user_id || null, diem: Number(r.diem), ly: r.ly, ms: Number(r.ms) }));
}
app.get('/api/admin/bonus', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.query.classId || '');
  const st = await loadClassState();
  if (!st.classes.some((c) => c.id === classId)) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
  const thangNay = vnDayKey().slice(0, 7), thang = {}, tong = {}, lanMap = {};
  (await readBonus(classId)).forEach((x) => {
    tong[x.rosterId] = (tong[x.rosterId] || 0) + x.diem;
    if (vnDayKey(x.ms).slice(0, 7) === thangNay) thang[x.rosterId] = (thang[x.rosterId] || 0) + x.diem;
    const l = lanMap[x.lan] || (lanMap[x.lan] = { lan: x.lan, diem: x.diem, ly: x.ly, ms: x.ms, ds: [] });
    l.ds.push(x.rosterId);
  });
  const gan = Object.values(lanMap).sort((a, b) => b.ms - a.ms).slice(0, 15);
  res.json({ thang, tong, gan });
}));
app.post('/api/admin/bonus', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.body?.classId || '');
  const rosterId = String(req.body?.rosterId || '');
  const diem = Math.round(Number(req.body?.diem));
  const ly = String(req.body?.ly || '');
  if ([1, 2, 3].indexOf(diem) === -1) return res.status(400).json({ error: 'Điểm thưởng chỉ từ 1 đến 3.' });
  if (DT_LY.indexOf(ly) === -1) return res.status(400).json({ error: 'Chọn lý do thưởng.' });
  const now = Date.now();
  while (dtLog.length && now - dtLog[0] > 3600000) dtLog.shift();
  if (dtLog.length >= 300) return res.status(429).json({ error: 'Thưởng nhiều quá trong 1 giờ — đợi một lúc nhé.' });
  const st = await loadClassState();
  let ro = st.roster.filter((r) => r.classId === classId && (rosterId === '*' || r.id === rosterId));
  if (!ro.length) return res.status(404).json({ error: 'Không tìm thấy học sinh trong lớp này.' });
  if (rosterId === '*') {
    // ca lop = cac em co mat hom nay (di muon van tinh)
    const hom = vnDayKey();
    const vang = new Set((await readAttendance(classId)).filter((x) => x.day === hom && x.st !== 'muon').map((x) => x.rosterId));
    ro = ro.filter((r) => !vang.has(r.id));
    if (!ro.length) return res.status(400).json({ error: 'Hôm nay cả lớp đều vắng.' });
  }
  const lan = newShortId();
  const rows = ro.map((r) => ({ id: newShortId(), lan, classId, rosterId: r.id, userId: r.userId || null, diem, ly, ms: now }));
  if (!USE_DB) {
    const d = readClassFile();
    d.bonus = (d.bonus || []).concat(rows);
    writeClassFile(d);
  } else {
    await classDbWrite('INSERT INTO class_bonus (id, lan, class_id, roster_id, user_id, diem, ly, ms) VALUES ' + rows.map(() => '(?,?,?,?,?,?,?,?)').join(','),
      [].concat(...rows.map((x) => [x.id, x.lan, x.classId, x.rosterId, x.userId, x.diem, x.ly, x.ms])));
  }
  dtLog.push(now);
  // chi dong co lien ket tai khoan that (roster.userId) — khong bao gio doan theo ten
  rows.forEach((x) => { if (x.userId) baoNt('diem-thuong', { id: x.id, userId: x.userId, diem, ly }); });
  res.json({ ok: true, lan, ds: rows.map((x) => x.rosterId), coTk: rows.filter((x) => x.userId).length });
}));
// Hoan tac 1 lan thuong: xoa diem; xu nong trai chua nhan thi rut lai
app.delete('/api/admin/bonus/:lan', requireAdmin, asyncRoute(async (req, res) => {
  const lan = String(req.params.lan || '');
  if (!/^[0-9a-f]{12}$/.test(lan)) return res.status(400).json({ error: 'Mã lần thưởng không hợp lệ.' });
  let rows;
  if (!USE_DB) {
    const d = readClassFile();
    rows = (d.bonus || []).filter((x) => x.lan === lan);
    if (!rows.length) return res.status(404).json({ error: 'Không tìm thấy lần thưởng này.' });
    d.bonus = d.bonus.filter((x) => x.lan !== lan);
    writeClassFile(d);
  } else {
    const [r] = await dbPool.query('SELECT id, user_id FROM class_bonus WHERE lan = ?', [lan]);
    rows = r.map((x) => ({ id: x.id, userId: x.user_id || null }));
    if (!rows.length) return res.status(404).json({ error: 'Không tìm thấy lần thưởng này.' });
    await classDbWrite('DELETE FROM class_bonus WHERE lan = ?', [lan]);
  }
  rows.forEach((x) => { if (x.userId) baoNt('diem-thuong-xoa', { id: x.id, userId: x.userId }); });
  res.json({ ok: true, xoa: rows.length });
}));

// ---------------- So diem lop (chi quan tri) ----------------
// Bon cot diem:
//   chuyenCan — TU DONG: moi bai tap duoc giao ma em hoan thanh = +1
//   build     — thay/co bam cong tay khi em gio tay xay dung bai
//   mid/final — diem kiem tra giua ki / cuoi ki, thay/co nhap
app.get('/api/admin/points', requireAdmin, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const classId = String(req.query.classId || (st.classes[0] && st.classes[0].id) || '');
  const classes = st.classes.map((c) => ({
    id: c.id, name: c.name,
    size: st.roster.filter((r) => r.classId === c.id).length
  }));
  if (!classId) return res.json({ classes, classId: '', sessions: 0, roster: [] });

  const list = numberedAssignments(st, classId);
  const roster = st.roster.filter((r) => r.classId === classId).sort((a, b) => a.sort - b.sort);
  const memberIds = Object.keys(st.members).filter((u) => st.members[u].classId === classId);
  const done = await loadPartDone(memberIds);
  const points = await readClassPoints();
  const tong = sumPoints(points, classId);
  const mieng = sumOral(await readOralChecks(), classId);
  const phatBieu = await phatBieuCua(classId);
  const sao = await loadStarsFor(memberIds);
  const now = Date.now();

  const out = roster.map((r) => {
    const d = (r.userId && st.members[r.userId] && st.members[r.userId].classId === classId)
      ? (done[r.userId] || {}) : null;
    // Chuyen can = so bai tap da lam xong (dung han hoac muon deu tinh)
    let chuyenCan = 0;
    if (d) {
      list.forEach((a) => {
        const s = assignmentStatus(a, d[a.lessonUrl], now).status;
        if (s === 'done' || s === 'late') chuyenCan++;
      });
    }
    const p = tong[r.id] || { build: 0, mid: null, final: null };
    const o = mieng[r.id] || { mieng: null, so: 0, lan: null };
    const xd = p.build + (phatBieu[r.id] || 0);
    const mg = p.mieng != null ? p.mieng : o.mieng;
    return {
      id: r.id, no: sttCua(r), name: r.name,
      joined: !!d,
      chuyenCan, tongBai: list.length,
      build: xd, mid: p.mid, final: p.final,
      mieng: mg, miengTay: p.mieng != null, miengTb: o.mieng, miengSo: o.so, miengLan: o.lan,
      tk: tongKet({ final: p.final, mieng: mg, chuyenCan, tongBai: list.length, build: xd }),
      tkTam: p.final == null,
      sao: (d && sao[r.userId]) || { total: 0, week: 0 }
    };
  });
  res.json({ classes, classId, sessions: list.length, roster: out });
}));

app.post('/api/admin/points', requireAdmin, asyncRoute(async (req, res) => {
  const classId = String(req.body?.classId || '');
  const rosterId = String(req.body?.rosterId || '');
  const kind = String(req.body?.kind || '');
  if (POINT_KINDS.indexOf(kind) < 0) return res.status(400).json({ error: 'Loại điểm không hợp lệ.' });

  const st = await loadClassState();
  const r = st.roster.find((x) => x.id === rosterId && x.classId === classId);
  if (!r) return res.status(404).json({ error: 'Không tìm thấy học sinh trong lớp này.' });

  let value;
  if (kind === 'build' && req.body?.tong != null) {
    // Sua TONG diem xay dung o trang Bao cao (2026-12-11): ghi 1 dong chenh lech so voi tong hien tai
    // (diem cong o Che do lop hoc + 🏅 Phat bieu) — lan bam +1 tren lop sau do van cong tiep tu tong moi
    const tong = Math.round(Number(String(req.body.tong).trim().replace(',', '.') || 0));
    if (!Number.isFinite(tong) || tong < 0 || tong > 99) return res.status(400).json({ error: 'Điểm xây dựng phải từ 0 đến 99.' });
    const hienTai = ((sumPoints(await readClassPoints(), classId)[rosterId] || {}).build || 0) + ((await phatBieuCua(classId))[rosterId] || 0);
    value = tong - hienTai;
    if (!value) return res.json({ ok: true, build: tong });
    if (!req.body?.note) req.body.note = 'Sửa tổng ở Báo cáo: ' + hienTai + ' → ' + tong;
  } else if (kind === 'build') {
    // Cong (hoac tru) diem xay dung bai — moi lan ghi mot dong de con xem lai duoc
    value = Math.round(Number(req.body?.value));
    if (!Number.isFinite(value) || value === 0) value = 1;
    value = Math.max(-5, Math.min(5, value));
  } else {
    // Diem kiem tra: cho phep so le toi 2 chu so (9,75 hoac 9.75). Xoa o (gui chuoi rong) -> ghi -1 = "xoa diem"
    const raw = String(req.body?.value ?? '').trim();
    if (raw === '') value = -1;
    else {
      value = Math.round(Number(raw.replace(',', '.')) * 100) / 100;
      if (!Number.isFinite(value)) return res.status(400).json({ error: 'Điểm không hợp lệ.' });
      value = Math.max(0, Math.min(10, value));
    }
  }

  const row = {
    id: newShortId(), classId, rosterId, kind, value, ms: Date.now(),
    note: String(req.body?.note || '').trim().slice(0, 200)
  };
  if (!USE_DB) {
    const d = readClassFile();
    d.points = (d.points || []).concat(row);
    writeClassFile(d);
  } else {
    await classDbWrite(
      'INSERT INTO class_points (id, class_id, roster_id, kind, value, ms, note) VALUES (?,?,?,?,?,?,?)',
      [row.id, row.classId, row.rosterId, row.kind, row.value, row.ms, row.note]
    );
  }
  // Tra ve tong moi de giao dien cap nhat ngay, khong phai goi lai ca bang
  const tong = sumPoints(await readClassPoints(), classId)[rosterId] || { build: 0, mid: null, final: null };
  res.json({ ok: true, build: tong.build, mid: tong.mid, final: tong.final });
}));

app.post('/api/admin/assignments', requireAdmin, asyncRoute(async (req, res) => {
  const classIds = Array.isArray(req.body?.classIds) ? req.body.classIds.map(String).slice(0, 50) : [];
  const lessonUrl = String(req.body?.lessonUrl || '');
  const dueMs = dueMsFromDate(req.body?.dueDate);
  const note = String(req.body?.note || '').trim().slice(0, 300);
  const parts = cleanParts(req.body?.parts);
  if (!LESSON_URL_RE.test(lessonUrl)) return res.status(400).json({ error: 'Chọn bài học cần giao.' });
  if (!dueMs) return res.status(400).json({ error: 'Chọn hạn nộp.' });
  const st = await loadClassState();
  const valid = classIds.filter((id) => st.classes.some((c) => c.id === id));
  if (!valid.length) return res.status(400).json({ error: 'Chọn ít nhất 1 lớp.' });
  const now = Date.now();
  const created = valid.map((classId) => ({ id: newShortId(), classId, lessonUrl, note, parts, dueMs, createdMs: now }));
  if (!USE_DB) {
    const d = readClassFile();
    d.assignments = d.assignments.concat(created);
    writeClassFile(d);
  } else {
    for (const a of created) {
      await classDbWrite('INSERT INTO assignments (id, class_id, lesson_url, note, parts, due_ms, created_ms) VALUES (?,?,?,?,?,?,?)',
        [a.id, a.classId, a.lessonUrl, a.note || null, a.parts.length ? a.parts.join(',') : null, a.dueMs, a.createdMs]);
    }
  }
  res.json({ ok: true, assignments: created });
  // 🔔 bao "Bài tập mới" toi dien thoai hoc sinh da bat thong bao (thong-bao.js; chay nen, loi khong anh huong)
  if (HOC_THEM_DEPS.thongBao) {
    const m = MUC_LUC_BAI.theoUrl[lessonUrl];
    const ten = 'Học trên web: ' + (m ? (MUC_LUC_BAI.tenCap[m.lv] || m.lv.toUpperCase()) + ' · Bài ' + m.so : 'bài mới');
    created.forEach((a) => { HOC_THEM_DEPS.thongBao.baiMoi(a.classId, [{ id: 'a' + a.id, ten, han: vnDayKey(a.dueMs) }], '/'); });
  }
}));

// Sua han nop / ghi chu
app.post('/api/admin/assignments/:id', requireAdmin, asyncRoute(async (req, res) => {
  const st = await loadClassState();
  const a = st.assignments.find((x) => x.id === req.params.id);
  if (!a) return res.status(404).json({ error: 'Không tìm thấy bài giao.' });
  const dueMs = req.body?.dueDate != null ? dueMsFromDate(req.body.dueDate) : a.dueMs;
  if (!dueMs) return res.status(400).json({ error: 'Hạn nộp không hợp lệ.' });
  const note = req.body?.note != null ? String(req.body.note).trim().slice(0, 300) : a.note;
  const parts = req.body?.parts != null ? cleanParts(req.body.parts) : a.parts;
  if (!USE_DB) {
    const d = readClassFile();
    const x = d.assignments.find((y) => y.id === a.id);
    x.dueMs = dueMs; x.note = note; x.parts = parts;
    writeClassFile(d);
  } else {
    await classDbWrite('UPDATE assignments SET due_ms = ?, note = ?, parts = ? WHERE id = ?', [dueMs, note || null, parts.length ? parts.join(',') : null, a.id]);
  }
  res.json({ ok: true });
}));

app.delete('/api/admin/assignments/:id', requireAdmin, asyncRoute(async (req, res) => {
  if (!USE_DB) {
    const d = readClassFile();
    d.assignments = d.assignments.filter((a) => a.id !== req.params.id);
    writeClassFile(d);
  } else {
    await classDbWrite('DELETE FROM assignments WHERE id = ?', [req.params.id]);
  }
  res.json({ ok: true });
}));

// Bao cao hoc tap cho giao vien: moi hoc sinh kem diem tung bai, sao, ngay hoc,
// phut hoc 30 ngay gan nhat, bai thi thu va tu can on. Chi tra cac truong can
// thiet (khong tra mat khau / salt).
app.get('/api/admin/report', requireAdmin, asyncRoute(async (req, res) => {
  const users = await loadUsers();
  const scores = await loadScores();
  const studyTime = loadStudyTime();
  const starById = {};
  (await loadAllStars()).forEach((s) => { starById[s.userId] = s; });
  let attempts = [];
  try { attempts = await listRankedExamAttempts({}); } catch (err) { attempts = []; }
  const examTitle = {};
  function titleOf(id) {
    if (!(id in examTitle)) {
      let t = id;
      try { const def = loadExamDef(id); if (def && def.title) t = def.title; } catch (err) { /* giu id */ }
      examTitle[id] = t;
    }
    return examTitle[id];
  }
  const classSt = await loadClassState();
  // Bai hoc gan nhat cua tung em (phan nao lam/cap nhat sau cung) — cho danh sach "Can nhac hoc"
  const lastLessonOf = {};
  try {
    const partDone = await loadPartDone(null);
    Object.keys(partDone).forEach((uid) => {
      let best = null;
      Object.keys(partDone[uid] || {}).forEach((url) => {
        const parts = partDone[uid][url] || {};
        Object.keys(parts).forEach((p) => {
          const ms = Math.max(Number(parts[p].firstMs) || 0, Number(parts[p].lastMs) || 0);
          if (!best || ms > best.ms) best = { url, ms };
        });
      });
      if (best) {
        best.parts = Object.keys(partDone[uid][best.url] || {});
        lastLessonOf[uid] = best;
      }
    });
  } catch (err) { console.error('lastLesson', err.message); }
  const today = vnDayKey();
  const week = vnWeekKey();
  let onHomNay = new Set();
  try { onHomNay = await daOnHomNay(users.map((u) => u.id)); } catch (err) { console.error('onHomNay', err.message); }
  const days30 = [];
  for (let i = 29; i >= 0; i--) days30.push(new Date(Date.now() - i * 86400000).toISOString().slice(0, 10));
  const students = users.map((u) => {
    const sc = scores[u.id] || {};
    const st = studyTime['u:' + u.id] || {};
    const s = starById[u.id];
    const daily = st.daily || {};
    const minutes30 = {};
    days30.forEach((d) => { if (daily[d]) minutes30[d] = Math.round(daily[d]); });
    const srs = sc.srs || {};
    const srsKeys = Object.keys(srs);
    const wrong = new Set();
    Object.values(sc.reviewWrongWords || {}).forEach((arr) => (arr || []).forEach((w) => wrong.add(w)));
    const updatedIso = sc.updatedAt ? new Date(sc.updatedAt).toISOString() : null;
    const lastActive = [st.lastActive || null, updatedIso].filter(Boolean).sort().pop() || null;
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      level: u.level,
      classId: classSt.members[u.id] ? classSt.members[u.id].classId : null,
      createdAt: u.createdAt,
      lastActive,
      totalMinutes: Math.round(st.totalMinutes || 0),
      minutes30,
      studyDays: (sc.studyDays || []).slice(-120),
      streak: sc.streak || 0,
      totalCorrect: sc.totalCorrect || 0,
      totalQuestions: sc.totalQuestions || 0,
      lessonScores: sc.lessonScores || {},
      lastLesson: lastLessonOf[u.id] || null,
      wrongWords: Array.from(wrong).slice(0, 60),
      srsTotal: srsKeys.length,
      srsDue: srsKeys.filter((k) => srs[k].due <= today).length,
      onHomNay: onHomNay.has(u.id), // da xong ke hoach "📅 Hom nay em on gi" hom nay
      stars: s ? {
        total: s.total || 0,
        week: s.week === week ? (s.weekStars || 0) : 0,
        lastWeek: starsLastWeek(s),
        today: s.day === today ? starsToday(s) : 0,
      } : { total: 0, week: 0, lastWeek: 0, today: 0 },
      exams: attempts.filter((a) => a.userId === u.id && a.submittedMs).map((a) => ({
        examId: a.examId, title: titleOf(a.examId), level: a.level, score: a.score, maxScore: a.maxScore,
        correct: a.correct, total: a.total, usedSec: a.usedSec, submittedMs: a.submittedMs,
      })).sort((a, b) => b.submittedMs - a.submittedMs),
    };
  });
  res.json({ generatedAt: Date.now(), today, students });
}));

// Tab "📊 Câu lớp hay sai" o /admin: cau / tu ca lop hay sai trong tuan (kho "Câu em từng sai" da dong bo
// + tu dang no) — GET /api/admin/cau-sai, chi giao vien. Xem cau-lop-sai.js.
require('./cau-lop-sai')(app, {
  requireAdmin, asyncRoute, loadClassState, loadUserNames, loadScoreOf, loadResume, loadPartDone,
  MUC_LUC_BAI, tuVungBai, vnWeekKey, VN_OFFSET_MS,
});

// Giong doc tieng Trung (/api/tts GET + POST, /api/tts/cauhinh, tab "🔊 Giong doc" o /admin):
// Google nhu truoc hoac Azure neural (co giao chon o trang quan tri), co bo nho dem va han muc thang — xem tts-azure.js.
// Khoa API chi nam o may chu, khong bao gio toi trinh duyet.
require('./tts-azure')(app, {
  DATA_DIR, USE_DB, db: () => dbPool, readJsonFile, writeJsonFile, requireAdmin, asyncRoute, quaNhieu, clientIp,
  GOOGLE_TTS_API_KEY, TTS_VOICE, TTS_VOICE_FALLBACK, TTS_SPEED, AZURE_SPEECH_KEY, AZURE_SPEECH_REGION,
});

// Liet ke giong doc tieng Trung dang dung duoc voi khoa hien tai, kem giong
// nao dang chay. Dung de chon giong moi ma khong phai doan ten.
app.get('/api/tts/voices', async (req, res) => {
  if (quaNhieu('ttsv', clientIp(req), 20, 3600 * 1000)) return res.status(429).json({ error: 'Thử lại sau nhé.' });
  if (!GOOGLE_TTS_API_KEY) {
    return res.status(503).json({ error: 'TTS chưa được cấu hình (thiếu GOOGLE_TTS_API_KEY).' });
  }
  try {
    const r = await fetch(
      `https://texttospeech.googleapis.com/v1/voices?languageCode=cmn-CN&key=${encodeURIComponent(GOOGLE_TTS_API_KEY)}`
    );
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: data?.error?.message || 'Lỗi từ Google TTS.' });
    res.json({
      dangDung: TTS_VOICE,
      tocDo: TTS_SPEED,
      giong: (data.voices || []).map((v) => ({
        ten: v.name,
        gioiTinh: v.ssmlGender,
        tanSo: v.naturalSampleRateHertz,
      })),
    });
  } catch (err) {
    res.status(502).json({ error: 'Không gọi được dịch vụ TTS.' });
  }
});

// Proxies Azure Speech Pronunciation Assessment so the key never reaches
// the browser. Client sends { audioBase64, mimeType, referenceText },
// gets back { accuracy, fluency, completeness, pronunciation, recognizedText }.
app.post('/api/speech-assess', async (req, res) => {
  if (!AZURE_SPEECH_KEY || !AZURE_SPEECH_REGION) {
    return res.status(503).json({ error: 'Chấm điểm AI chưa được cấu hình (thiếu AZURE_SPEECH_KEY / AZURE_SPEECH_REGION).' });
  }
  // Moi IP toi da 120 lan cham / gio (moi lan cham deu ton phi)
  if (quaNhieu('cpa', clientIp(req), 120, 3600 * 1000)) {
    return res.status(429).json({ error: 'Em chấm phát âm nhiều quá, nghỉ một lúc rồi luyện tiếp nhé.' });
  }
  const { audioBase64, mimeType, referenceText } = req.body || {};
  if (typeof audioBase64 !== 'string' || !audioBase64 || typeof referenceText !== 'string' || !referenceText.trim()) {
    return res.status(400).json({ error: 'Thiếu audioBase64 hoặc referenceText.' });
  }
  if (referenceText.length > 300) {
    return res.status(400).json({ error: 'referenceText quá dài.' });
  }
  let audioBuffer;
  try {
    audioBuffer = Buffer.from(audioBase64, 'base64');
  } catch (e) {
    return res.status(400).json({ error: 'audioBase64 không hợp lệ.' });
  }
  if (audioBuffer.length > 8 * 1024 * 1024) {
    return res.status(400).json({ error: 'File ghi âm quá lớn.' });
  }
  const assessConfig = Buffer.from(JSON.stringify({
    ReferenceText: referenceText,
    GradingSystem: 'HundredMark',
    Granularity: 'Phoneme',
    Dimension: 'Comprehensive',
    EnableMiscue: true,
  })).toString('base64');
  const contentType = mimeType && typeof mimeType === 'string' ? mimeType : 'audio/webm; codecs=opus';
  try {
    const azureRes = await fetch(
      `https://${AZURE_SPEECH_REGION}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=zh-CN&format=detailed`,
      {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': AZURE_SPEECH_KEY,
          'Content-Type': contentType,
          Accept: 'application/json',
          'Pronunciation-Assessment': assessConfig,
        },
        body: audioBuffer,
      }
    );
    const data = await azureRes.json();
    if (!azureRes.ok) {
      return res.status(502).json({ error: data?.message || 'Lỗi từ dịch vụ chấm điểm.' });
    }
    const best = data?.NBest?.[0];
    const pa = best?.PronunciationAssessment;
    if (!pa) {
      return res.status(502).json({ error: 'Không nhận diện được giọng nói, hãy thử ghi âm lại rõ hơn.' });
    }
    res.json({
      recognizedText: data.DisplayText || best.Display || '',
      accuracy: pa.AccuracyScore,
      fluency: pa.FluencyScore,
      completeness: pa.CompletenessScore,
      pronunciation: pa.PronScore,
    });
  } catch (err) {
    res.status(502).json({ error: 'Không gọi được dịch vụ chấm điểm.' });
  }
});

app.get('*', (req, res) => {
  // Duong dan co duoi file (.png, .js, .html, .txt...) ma khong co file that thi
  // tra 404 that. Truoc day /x.png cung nhan index.html voi ma 200: bot tim kiem
  // tuong la mot trang that, con anh/script hong thi trinh duyet khong bao loi.
  // Duong dan khong co duoi (route cua trang chu SPA) van tra index.html.
  // (robots.txt va sitemap.xml la file that trong public/, express.static phuc vu
  // truoc khi toi day.)
  if (/\.[A-Za-z0-9]{1,8}$/.test(req.path)) {
    res.setHeader('Cache-Control', 'no-cache');
    return res.status(404).type('text/plain').send('404 Not Found');
  }
  sendVersionedHtml(res, path.join(PUBLIC_DIR, 'index.html'));
});

initDb()
  .catch((err) => {
    console.error('Khong ket noi duoc MySQL, kiem tra lai DB_HOST/DB_USER/DB_PASSWORD/DB_NAME:', err.message);
  })
  .finally(() => {
    app.listen(PORT, () => {
      console.log(`Chinese learning website running on port ${PORT}`);
      console.log(USE_DB ? 'Tai khoan/diem so: MySQL (' + process.env.DB_NAME + '@' + process.env.DB_HOST + ')' : 'Tai khoan/diem so: file JSON (data/) — chi dung cho local dev.');
    });
  });
