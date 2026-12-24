/* Dong dau phien ban len CSS/JS dung chung cua cac trang bai hoc.
   ------------------------------------------------------------------
   Vi sao can: CDN cua Hostinger phuc vu thang duong dan co duoi .html,
   khong qua may chu Node, nen trang bai KHONG duoc dong dau ?v= tu dong
   nhu trang chu. Neu duong dan CSS/JS khong co ?v=, trinh duyet giu ban
   cu hang thang — sua engine hay CSS xong ma hoc sinh khong thay doi gi.

   Dau duoc tinh tu NOI DUNG cac file dung chung, nen chi doi khi file
   that su doi. Chay lai sau moi lan sua lesson-engine.js / *.css / file
   du lieu bai (-data.js, -strokes.js).

   server.js dung lai chinh cac ham o day (dauChung, dauFile) de kiem tra:
   chi khi ?v= KHOP noi dung file hien tai thi moi cho trinh duyet cache
   1 nam (immutable). Quen chay lai script nay thi ?v= cu khong khop ->
   server tra no-cache (van dung, chi la khong duoc cache lau).

   Cach dung:  node tools/stamp-assets.js          (chay thu)
               node tools/stamp-assets.js --that   (ghi de)             */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'public', 'lessons');

// Cac file dung chung cho moi trang bai
const SHARED = [
  'css/lesson-template.css',
  'css/widgets.css',
  'css/hsk5.css',
  'css/vocab-h4.css',
  'css/toi-bai.css',
  'js/lesson-engine.js',
  'js/widgets.js',
  'js/hsk5-extra.js',
  'js/theme.js',
  'js/bao-loi.js',      // ghi loi tren may hoc sinh (loi-may.js)
  'css/luyen-viet.css',
  'js/luyen-viet.js',
  'js/ke-lai.js',
  'js/phan-biet.js',
  'js/khong-goi-y.js',
  'js/nghe-dien.js',
  'js/bai-tap-sgk.js',
  'js/doc-zh.js',     // lesson-engine.js tu nap (cung ?v=) — giong doc may chu khi bat Azure
  'js/pinyin-che-do.js', // lesson-engine.js tu nap (cung ?v=) — quy tac phien am dung chung
  'js/ve-nong-trai.js', // lesson-engine.js tu nap (cung ?v=) — nut "Về nông trại" khi di tu nong trai sang
  'js/luyen-noi.js',    // lesson-engine.js tu nap (cung ?v=) khi mo buoc Luyen noi
  'css/luyen-noi.css',
  'js/doc-to.js',       // cham tung chu cho Luyen noi (app.js cung dung, lay ?v= rieng qua /asset-map)
  'js/tung-cau.js',     // YCT: hoi thoai "Tung cau" — lesson-engine.js tu nap (cung ?v=); app.js cung dung
  'css/tung-cau.css',
  'js/the-on-lai.js',   // lesson-engine.js tu nap (cung ?v=) — the on lai tai cho khi lam sai
  'css/the-on-lai.css',
  'js/truc-quan.js',    // lesson-engine.js tu nap (cung ?v=) khi bai co trucQuanData — hoc truc quan
  'css/truc-quan.css',
  'js/doc-cap.js',      // lesson-engine.js tu nap (cung ?v=) khi bat "Đọc theo câu" o Bai khoa; app.js cung dung
  'css/doc-cap.css',
  'js/so-tu.js',        // nap kem doc-cap.js tren trang bai (nut "+ Sổ từ"); app.js cung dung
  'css/so-tu.css',
  'js/zalo-noi.js'     // widgets.js tu nap (cung ?v=) tren trang bai tinh — nut "Hỏi cô qua Zalo"
];

// Git luu file voi LF, may Windows checkout ra CRLF (core.autocrlf), con may chu
// Hostinger nhan LF. Doi CRLF -> LF truoc khi bam de dau tinh tren Windows KHOP
// voi dau server tinh lai tren Hostinger (neu khong, server se khong bao gio
// cong nhan ?v= cua trang bai va khong cho cache lau).
function boCRLF(buf) {
  return buf.indexOf(13) === -1 ? buf : Buffer.from(buf.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
}

// Dau chung cua ca bo file dung chung (thu muc public/ truyen vao de server dung lai)
function dauChung(publicDir) {
  const h = crypto.createHash('sha1');
  SHARED.forEach(function (rel) {
    const p = path.join(publicDir, rel);
    if (fs.existsSync(p)) h.update(boCRLF(fs.readFileSync(p)));
  });
  return 'rd' + h.digest('hex').slice(0, 10);
}

// Dau rieng cua mot file (file du lieu / net chu cua tung bai)
function dauFile(buf) {
  return 'rd' + crypto.createHash('sha1').update(boCRLF(buf)).digest('hex').slice(0, 10);
}

const SHARED_RE = SHARED.map(function (rel) {
  // Bat ca ba kieu: khong co ?v=, co ?v= cu, va co tham so khac
  return [rel, new RegExp('(["\'])/' + rel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\?[^"\']*)?\\1', 'g')];
});
const DATA_RE = /(["'])(\/js\/[a-z0-9-]+-(?:data|strokes)\.js)(\?[^"']*)?\1/g;

// Noi dung trang bai SAU khi dong dau dung. stamp = dauChung(...); dauCua(duong) -> dau rieng
// cua file /js/...-data.js hoac null neu khong co file (mac dinh doc tu dia; server.js truyen
// ham dung bo nho dau san co).
function dongDauTrang(s, stamp, dauCua) {
  SHARED_RE.forEach(function (x) {
    s = s.replace(x[1], function (_m, q) { return q + '/' + x[0] + '?v=' + stamp + q; });
  });
  // File du lieu rieng cua tung bai (-data.js) va net chu (-strokes.js, nap
  // luc can): dong dau bang chinh noi dung file do, de sua noi dung mot bai
  // khong lam het han cache cac bai con lai.
  return s.replace(DATA_RE, function (m, q, duong) {
    const v = dauCua(duong);
    return v ? q + duong + '?v=' + v + q : m;
  });
}
function dauCuaDia(publicDir) {
  return function (duong) {
    const fp = path.join(publicDir, duong.replace(/^\//, ''));
    return fs.existsSync(fp) ? dauFile(fs.readFileSync(fp)) : null;
  };
}
// Danh sach trang bai co ?v= KHONG khop noi dung hien tai (quen chay --that) — dung cho
// tools/kiem-stamp.js va canh bao luc server khoi dong.
function trangLech(publicDir, dauCua, stamp) {
  publicDir = publicDir || path.join(ROOT, 'public');
  dauCua = dauCua || dauCuaDia(publicDir);
  stamp = stamp || dauChung(publicDir);
  const dir = path.join(publicDir, 'lessons');
  return fs.readdirSync(dir).filter((f) => /\.html$/.test(f)).sort().filter(function (f) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    return dongDauTrang(s, stamp, dauCua) !== s;
  });
}

module.exports = { SHARED, dauChung, dauFile, dongDauTrang, trangLech };

if (require.main === module) {
  const THAT = process.argv.includes('--that');
  const PUB = path.join(ROOT, 'public');
  const STAMP = dauChung(PUB);
  const dauCua = dauCuaDia(PUB);
  console.log('Dau phien ban: ' + STAMP);

  let doi = 0, nguyen = 0;
  fs.readdirSync(DIR).filter((f) => /\.html$/.test(f)).sort().forEach(function (f) {
    const p = path.join(DIR, f);
    const truoc = fs.readFileSync(p, 'utf8');
    const s = dongDauTrang(truoc, STAMP, dauCua);
    if (s !== truoc) { if (THAT) fs.writeFileSync(p, s); doi++; } else nguyen++;
  });

  console.log(THAT ? '=== DA GHI ===' : '=== CHAY THU, khong ghi ===');
  console.log('Trang duoc dong dau lai : ' + doi);
  console.log('Trang da dung dau       : ' + nguyen);
}
