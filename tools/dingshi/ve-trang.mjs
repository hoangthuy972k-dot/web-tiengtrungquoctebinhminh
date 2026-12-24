// Ve trang PDF thanh anh JPEG (pdfjs + @napi-rs/canvas, muon tu tools/hsk3v3-wb/node_modules).
// Dung: node ve-trang.mjs "<file.pdf>" <thu-muc-ra> [tu] [den] [scale=1.6]
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const req = createRequire(path.resolve('C:/Users/Admin/Desktop/New folder/tools/hsk3v3-wb/x.js'));
const { createCanvas } = req('@napi-rs/canvas');
const pdfjsPath = req.resolve('pdfjs-dist/legacy/build/pdf.mjs');
const { getDocument } = await import('file:///' + pdfjsPath.replace(/\\/g, '/'));
const [, , F, OUT, TU, DEN, SC] = process.argv;
fs.mkdirSync(OUT, { recursive: true });
const std = path.dirname(req.resolve('pdfjs-dist/package.json')) + '/standard_fonts/';
const cmaps = path.dirname(req.resolve('pdfjs-dist/package.json')) + '/cmaps/';
const doc = await getDocument({ data: new Uint8Array(fs.readFileSync(F)), standardFontDataUrl: std, cMapUrl: cmaps, cMapPacked: true, useSystemFonts: false }).promise;
const tu = +(TU || 1), den = Math.min(+(DEN || doc.numPages), doc.numPages);
console.log('So trang:', doc.numPages);
for (let p = tu; p <= den; p++) {
  const page = await doc.getPage(p);
  const vp = page.getViewport({ scale: +(SC || 1.6) });
  const cv = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  fs.writeFileSync(path.join(OUT, 'p' + String(p).padStart(3, '0') + '.jpg'), await cv.encode('jpeg', 80));
}
console.log('xong', tu, den);
