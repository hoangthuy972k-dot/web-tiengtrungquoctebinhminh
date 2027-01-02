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

// dau noi dung: doi CRLF -> LF truoc (git luu LF, may soan Windows co the checkout CRLF) de may chu Linux tinh ra cung dau
function dau(buf) { return crypto.createHash('sha1').update(Buffer.from(buf.toString('utf8').replace(/\r\n/g, '\n'), 'utf8')).digest('hex').slice(0, 12); }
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

// Goi CSS (2027-01-02): khoi <!--goi:TEN--> ... <!--/goi--> trong trang HTML -> public/css/goi-TEN.css
// (noi cac file theo dung thu tu, moi file da bo chu thich). Dong dau "/" "*goi:<dau>*" "/" = sha1 cua danh sach
// dau tung file nguon; server.js (goiCss) chi thay khoi the bang 1 the khi dau khop -> quen chay tool thi trang dung cac file le.
const GOI = [{ trang: 'index.html', ten: 'trang-chu' }];
const GOI_RE = /<!--goi:([a-z0-9-]+)-->([\s\S]*?)<!--\/goi-->/;
function dsGoi(html) {
  const m = html.match(GOI_RE);
  if (!m) return null;
  return { ten: m[1], tep: [...m[2].matchAll(/<link rel="stylesheet" href="\/(css\/[^"?#]+\.css)"/g)].map((x) => x[1]) };
}
function dauGoi(tep) { return dau(Buffer.from(tep.map((r) => r + ':' + dau(fs.readFileSync(path.join(GOC, r)))).join('\n'))); }
// ngoac {} phai can bang trong tung file (bo chuoi + chu thich) — mot file loi khong duoc lam hong cac file sau trong goi
function canNgoac(s) {
  let d = 0;
  for (let i = 0, n = s.length; i < n; i++) {
    const c = s[i];
    if (c === '"' || c === "'") { let j = i + 1; while (j < n && s[j] !== c && s[j] !== '\n') { if (s[j] === '\\') j++; j++; } i = j; continue; }
    if (c === '/' && s[i + 1] === '*') { const j = s.indexOf('*/', i + 2); i = j < 0 ? n : j + 1; continue; }
    if (c === '{') d++; else if (c === '}') { d--; if (d < 0) return false; }
  }
  return d === 0;
}
function lamGoi(kiem) {
  let loi = 0;
  for (const g of GOI) {
    const ds = dsGoi(fs.readFileSync(path.join(GOC, g.trang), 'utf8'));
    if (!ds || ds.ten !== g.ten || !ds.tep.length) { console.log('LOI   goi ' + g.ten + ': khong thay khoi <!--goi:' + g.ten + '--> trong ' + g.trang); loi++; continue; }
    const ra = path.join(GOC, 'css', 'goi-' + g.ten + '.css'), d = dauGoi(ds.tep);
    if (kiem) {
      let ok = false;
      try { ok = fs.readFileSync(ra, 'utf8').slice(0, 40).startsWith('/*goi:' + d + '*/'); } catch (e) { /* chua co */ }
      console.log((ok ? 'khop  ' : 'LECH  ') + 'css/goi-' + g.ten + '.css (' + ds.tep.length + ' file)');
      if (!ok) loi++;
      continue;
    }
    const phan = [];
    let hong = '';
    for (const r of ds.tep) {
      const s = fs.readFileSync(path.join(GOC, r), 'utf8').replace(/^\uFEFF/, '');
      if (/@import|@charset/i.test(s.replace(/\/\*[\s\S]*?\*\//g, ''))) { hong = r + ' co @import/@charset'; break; }
      if (!canNgoac(s)) { hong = r + ' lech ngoac {}'; break; }
      phan.push(gonCss(s));
    }
    if (hong) { loi++; try { fs.unlinkSync(ra); } catch (e) { /* khong co */ } console.log('LOI   goi ' + g.ten + ': ' + hong + ' (bo goi, trang dung cac file le)'); continue; }
    const out = '/*goi:' + d + '*/\n' + phan.join('');
    fs.writeFileSync(ra, out);
    console.log(('css/goi-' + g.ten + '.css').padEnd(22), String(ds.tep.length).padStart(8), 'file ->', String(Buffer.byteLength(out)).padStart(8));
  }
  return loi;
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
  loi += lamGoi(kiem);
  process.exit(loi ? 1 : 0);
})();
