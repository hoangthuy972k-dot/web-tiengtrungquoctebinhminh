/* Ban rut gon cho cac file JS/CSS lon cua trang chu va /lop:
     node tools/gon/gon.js          -> viet public/js/app.gon.js, public/css/style.gon.css, ...
     node tools/gon/gon.js --kiem   -> chi kiem ban gon nao con khop nguon (khong viet)
   Ban gon = bo chu thich + khoang trang dau dong, GIU NGUYEN ten bien / code (terser: compress va
   mangle deu tat) -> nhe hon ~17-20% khi tai, chay y het file goc.
   Dong dau ban gon ghi dau noi dung file nguon ("/" "*gon:<sha1 12 ky tu>*" "/"). server.js (banGon) chi dung
   ban gon khi dau nay khop file nguon hien tai — quen chay lai tool sau khi sua file goc thi trang tu
   quay ve file goc, khong bao gio phat ban cu.
   CDN cua Hostinger phat thang thu muc js, css tu dia nen khong rut gon luc phuc vu duoc: phai tao san o day.
   Can: cd tools/gon && npm install (terser, chi tren may soan). */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const GOC = path.join(__dirname, '..', '..', 'public');
// Chi file lon, tai tren trang chu / trang lop (Node gan the <script>/<link>)
const DS = [
  'js/app.js', 'js/data.js', 'js/on-hom-nay.js', 'js/doc-zh.js', 'js/tin-ngay.js', 'js/hoi-thoai.js', 'js/dau-trang.js',
  'js/lop.js', 'js/lop-kiemtra.js',
  'css/style.css', 'css/lop.css', 'css/cap-tab.css'
];

function dau(buf) { return crypto.createHash('sha1').update(buf).digest('hex').slice(0, 12); }
function tenGon(rel) { return rel.replace(/\.(js|css)$/, '.gon.$1'); }

// CSS: bo chu thich ngoai chuoi, cat khoang trang dau/cuoi dong, bo dong trong. Khong dong vao gia tri.
function gonCss(s) {
  let out = '';
  for (let i = 0, n = s.length; i < n;) {
    const c = s[i];
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && s[j] !== c && s[j] !== '\n') { if (s[j] === '\\') j++; j++; }
      out += s.slice(i, j + 1); i = j + 1; continue;
    }
    if (c === '/' && s[i + 1] === '*') {
      const j = s.indexOf('*/', i + 2);
      i = j < 0 ? n : j + 2;
      if (out && !/\s$/.test(out)) out += ' ';
      continue;
    }
    out += c; i++;
  }
  return out.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).join('\n') + '\n';
}

async function gonJs(s) {
  const terser = require('terser');
  const r = await terser.minify(s, { compress: false, mangle: false, format: { comments: false, ascii_only: false }, ecma: 2020 });
  if (!r || typeof r.code !== 'string' || !r.code) throw new Error('terser khong tra ket qua');
  return r.code + '\n';
}

(async () => {
  const kiem = process.argv.includes('--kiem');
  let loi = 0, tong0 = 0, tong1 = 0;
  for (const rel of DS) {
    const f = path.join(GOC, rel), g = path.join(GOC, tenGon(rel));
    const src = fs.readFileSync(f);
    const d = dau(src);
    if (kiem) {
      let ok = false;
      try { ok = fs.readFileSync(g, 'utf8').slice(0, 30).startsWith('/*gon:' + d + '*/'); } catch (e) { /* chua co */ }
      console.log((ok ? 'khop  ' : 'LECH  ') + rel);
      if (!ok) loi++;
      continue;
    }
    try {
      const txt = src.toString('utf8');
      const gon = rel.endsWith('.css') ? gonCss(txt) : await gonJs(txt);
      const out = '/*gon:' + d + '*/\n' + gon;
      fs.writeFileSync(g, out);
      tong0 += src.length; tong1 += Buffer.byteLength(out);
      console.log(rel.padEnd(22), String(src.length).padStart(8), '->', String(Buffer.byteLength(out)).padStart(8));
    } catch (e) {
      loi++;
      try { fs.unlinkSync(g); } catch (x) { /* khong co */ }
      console.log('LOI   ' + rel + ': ' + e.message + ' (bo ban gon, trang dung file goc)');
    }
  }
  if (!kiem) console.log('Tong', tong0, '->', tong1);
  process.exit(loi ? 1 : 0);
})();
