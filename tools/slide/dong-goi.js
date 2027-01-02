/* Dong goi slide bai giang cho web (2027-01-02).
   Dau vao : <png>/<id>/001.png … + meta.json (xuat tu PowerPoint bang tools/slide/xuat-slide.ps1)
   Dau ra  : <web>/<id>/001-<bam>.webp (1600 px) + n001-<bam>.webp (anh nho 320 px) + .htaccess
             bai-giang/danh-sach.json (trong git: ten, so trang, ten tep anh — KHONG co anh)
             <zip>/slide-*.zip (<= ~160 MB moi tep) de co tai len ten mien phu: public_html/slide/ → "Giải nén ở đây".
   Chay: node tools/slide/dong-goi.js F:/slide-hihan/png F:/slide-hihan/web F:/slide-hihan/zip
   Can sharp: lay tu tools/hsk3v3-wb/node_modules (khong cai them). */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const sharp = require(path.join(ROOT, 'tools', 'hsk3v3-wb', 'node_modules', 'sharp'));

const [PNG, WEB, ZIP] = process.argv.slice(2);
if (!PNG || !WEB || !ZIP) { console.error('Cach chay: node tools/slide/dong-goi.js <png> <web> <zip>'); process.exit(1); }

// ten bai lay tu data.js (cap hsk1v3)
const DATA = fs.readFileSync(path.join(ROOT, 'public', 'js', 'data.js'), 'utf8');
function tenBai(id) {
  const i = DATA.indexOf("'/lessons/" + id + ".html'");
  if (i < 0) return null;
  const doan = DATA.slice(Math.max(0, i - 700), i);
  const so = [...doan.matchAll(/number: (\d+),/g)].pop();
  const vn = [...doan.matchAll(/title: '([^']*)'/g)].pop();
  const zh = [...doan.matchAll(/titleHanzi: '([^']*)'/g)].pop();
  return { so: so ? +so[1] : 0, vn: vn ? vn[1] : '', zh: zh ? zh[1] : '' };
}
const RIENG = {
  'hsk1v3-gioi-thieu': { ten: 'Giới thiệu khóa học HSK 1', nhom: 'Khác', thu: -1 },
  'hsk1v3-tet': { ten: 'Tết Trung Quốc 春节', nhom: 'Khác', thu: 99 },
};

const HTACCESS = [
  '# Anh slide bai giang Hi Han: chi mo duoc tu trang hihanchinese.online (the <img> gui Referer), khong cho mo thang / liet ke thu muc.',
  'Options -Indexes',
  '<IfModule mod_rewrite.c>',
  'RewriteEngine On',
  'RewriteCond %{HTTP_REFERER} !^https?://(www\\.)?hihanchinese\\.online/ [NC]',
  'RewriteRule \\.(webp|png|jpe?g)$ - [F,NC]',
  '</IfModule>',
  '<IfModule mod_headers.c>',
  'Header set X-Robots-Tag "noindex, nofollow"',
  'Header set Cache-Control "public, max-age=2592000, immutable"',
  '</IfModule>',
  '',
].join('\n');

// Lay am thanh nhung trong pptx: thu tu trang = ppt/presentation.xml (sldIdLst) → rels → slides/slideN.xml → rels audio/media.
// Tep pptx o <png>/../nguon/<id>.pptx. Ra: { so thu tu trang goc: [ten tep am thanh trong <web>/<id>] }
const TAR = process.platform === 'win32' ? path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe') : 'tar';
function amThanh(id, ra) {
  const pptx = path.join(PNG, '..', 'nguon', id + '.pptx');
  if (!fs.existsSync(pptx)) return {};
  const tam = path.join(require('os').tmpdir(), 'slide-am-' + id);
  fs.rmSync(tam, { recursive: true, force: true }); fs.mkdirSync(tam, { recursive: true });
  execFileSync(TAR, ['-xf', pptx, '-C', tam, 'ppt/presentation.xml', 'ppt/_rels/presentation.xml.rels', 'ppt/slides/_rels', 'ppt/media'], { stdio: 'ignore' });
  const doc = (p) => { try { return fs.readFileSync(path.join(tam, p), 'utf8'); } catch (e) { return ''; } };
  const rels = (xml) => { const m = {}; for (const x of xml.matchAll(/<Relationship\b[^>]*>/g)) { const idr = (x[0].match(/Id="([^"]+)"/) || [])[1], tg = (x[0].match(/Target="([^"]+)"/) || [])[1]; if (idr && tg) m[idr] = tg; } return m; };
  const pr = rels(doc('ppt/_rels/presentation.xml.rels'));
  const lst = (doc('ppt/presentation.xml').match(/<p:sldIdLst>([\s\S]*?)<\/p:sldIdLst>/) || [])[1] || '';
  const thuTu = [...lst.matchAll(/r:id="([^"]+)"/g)].map((m) => pr[m[1]]);
  const ra2 = {}, daChep = {};
  thuTu.forEach((tg, i) => {
    if (!tg) return;
    const ten = path.basename(tg);
    const r2 = rels(doc('ppt/slides/_rels/' + ten + '.rels'));
    const ds = [];
    Object.values(r2).forEach((t) => {
      const tm = path.basename(t);
      if (!/\.(mp3|m4a|wav)$/i.test(tm) || /^hieuung/i.test(tm)) return;
      const goc = path.join(tam, 'ppt', 'media', tm);
      if (!fs.existsSync(goc)) return;
      const kt = fs.statSync(goc).size;
      if (/\.wav$/i.test(tm) && kt < 60000) return;
      if (!daChep[tm]) {
        const buf = fs.readFileSync(goc), bam = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);
        daChep[tm] = 'am-' + bam + path.extname(tm).toLowerCase();
        fs.writeFileSync(path.join(ra, daChep[tm]), buf);
      }
      if (ds.indexOf(daChep[tm]) < 0) ds.push(daChep[tm]);
    });
    if (ds.length) ra2[i + 1] = ds;
  });
  fs.rmSync(tam, { recursive: true, force: true });
  return ra2;
}

(async () => {
  const bo = [];
  const ids = fs.readdirSync(PNG).filter((x) => fs.existsSync(path.join(PNG, x, 'meta.json')));
  for (const id of ids) {
    const meta = JSON.parse(fs.readFileSync(path.join(PNG, id, 'meta.json'), 'utf8').replace(/^\uFEFF/, ''));
    const trangVao = Array.isArray(meta.trang) ? meta.trang : [meta.trang];
    const ra = path.join(WEB, id);
    const nho = path.join(ra, '.trang.json'), mocPng = fs.statSync(path.join(PNG, id, 'meta.json')).mtimeMs;
    let trang = [];
    if (fs.existsSync(nho) && fs.statSync(nho).mtimeMs > mocPng) trang = JSON.parse(fs.readFileSync(nho, 'utf8'));
    else {
    fs.rmSync(ra, { recursive: true, force: true });
    fs.mkdirSync(ra, { recursive: true });
    for (const t of trangVao) {
      const goc = path.join(PNG, id, String(t.so).padStart(3, '0') + '.png');
      if (!fs.existsSync(goc)) continue;
      const to = await sharp(goc).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toBuffer();
      const nho = await sharp(goc).resize({ width: 320 }).webp({ quality: 58, effort: 5 }).toBuffer();
      const bam = crypto.createHash('sha1').update(to).digest('hex').slice(0, 8);
      const a = String(t.so).padStart(3, '0') + '-' + bam + '.webp', n = 'n' + a;
      fs.writeFileSync(path.join(ra, a), to);
      fs.writeFileSync(path.join(ra, n), nho);
      trang.push({ a, n, tieu: String(t.tieu || '').replace(/\s+/g, ' ').trim().slice(0, 70), am: t.media > 0 ? 1 : 0 });
    }
    fs.writeFileSync(nho, JSON.stringify(trang));
    }
    // am thanh cua tung trang (mp3/m4a/wav nhung trong PPT; bo hieu ung hieuung_* va wav nho < 60 KB)
    const am = amThanh(id, ra);
    trang.forEach((t, k) => { const g = trangVao[k] && trangVao[k].goc; const ds = g && am[g] ? am[g] : []; if (ds.length) t.am = ds; else delete t.am; });
    const r = RIENG[id], tb = r ? null : tenBai(id);
    bo.push({
      id, cap: 'hsk1v3', bai: r ? '' : '/lessons/' + id + '.html',
      ten: r ? r.ten : 'Bài ' + tb.so + ' · ' + tb.zh + (tb.vn ? ' — ' + tb.vn : ''),
      nhom: r ? r.nhom : 'HSK 1 (3.0)', thu: r ? r.thu : tb.so,
      so: r ? 0 : tb.so, zh: r ? '' : tb.zh, vn: r ? r.ten : tb.vn,
      w: meta.w, h: meta.h, trang,
    });
    console.log(id + ': ' + trang.length + ' trang');
  }
  bo.sort((a, b) => a.thu - b.thu);
  bo.forEach((b) => { delete b.thu; });
  fs.mkdirSync(path.join(ROOT, 'bai-giang'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'bai-giang', 'danh-sach.json'), JSON.stringify({ bo }, null, 1) + '\n');
  fs.writeFileSync(path.join(WEB, '.htaccess'), HTACCESS);

  // zip: chia theo bo slide, moi tep <= ~160 MB
  fs.mkdirSync(ZIP, { recursive: true });
  fs.readdirSync(ZIP).filter((f) => /^slide-\d+\.zip$/.test(f)).forEach((f) => fs.unlinkSync(path.join(ZIP, f)));
  const nhom = [[]]; let co = 0;
  const kichThuoc = (id) => fs.readdirSync(path.join(WEB, id)).filter((f) => f[0] !== '.').reduce((s, f) => s + fs.statSync(path.join(WEB, id, f)).size, 0);
  bo.forEach((b, i) => {
    const k = kichThuoc(b.id);
    if (co + k > 160e6 && nhom[nhom.length - 1].length) { nhom.push([]); co = 0; }
    nhom[nhom.length - 1].push(b.id); co += k;
  });
  nhom.forEach((ds, i) => {
    const tep = path.join(ZIP, 'slide-' + (i + 1) + '.zip');
    const vao = (i === 0 ? ['.htaccess'] : []).concat(ds.map((id) => id + '/*.webp'), ds.filter((id) => fs.readdirSync(path.join(WEB, id)).some((x) => /^am-/.test(x))).map((id) => id + '/am-*'));
    execFileSync(process.platform === 'win32' ? path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe') : 'tar', ['-a', '-cf', tep].concat(vao), { cwd: WEB, stdio: 'inherit' });
    console.log(path.basename(tep) + ': ' + ds.length + ' bo, ' + (fs.statSync(tep).size / 1e6).toFixed(1) + ' MB');
  });
  const tong = bo.reduce((s, b) => s + kichThuoc(b.id), 0);
  console.log('Tong ' + bo.length + ' bo, ' + bo.reduce((s, b) => s + b.trang.length, 0) + ' trang, ' + (tong / 1e6).toFixed(1) + ' MB');
})().catch((e) => { console.error(e); process.exit(1); });
