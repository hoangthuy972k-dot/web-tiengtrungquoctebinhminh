// Kiem public/js/muc-tieu-bai.js: moi trang bai (public/lessons/*bai-N.html) co 2–3 muc tieu, moi muc <= 70 ky tu,
// buoc hop le voi cap, cau mau co NGUYEN VAN trong tep du lieu cua bai (hoac trong chinh trang bai: vi du ngu phap),
// khong muc tieu nao trung nhau tren toan bo tep.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const c = { window: {} };
vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/js/muc-tieu-bai.js'), 'utf8'), c);
const M = c.window.MUC_TIEU_BAI || {};
const BUOC = (u) => /hsk[56]-bai/.test(u) ? ['dialog', 'grammar', 'writing', 'retell'] : /hsk4v3-bai/.test(u) ? ['dialog', 'grammar', 'speak', 'writing'] : ['dialog', 'grammar', 'speak'];
const loi = [], thay = {};
const trang = fs.readdirSync(path.join(ROOT, 'public/lessons')).filter((f) => /bai-\d+\.html$/.test(f)).map((f) => '/lessons/' + f);
trang.forEach((u) => {
  const ds = M[u];
  if (!ds) { loi.push(u + ': thieu'); return; }
  if (ds.length < 2 || ds.length > 3) loi.push(u + ': ' + ds.length + ' muc (can 2–3)');
  const html = fs.readFileSync(path.join(ROOT, 'public', u), 'utf8');
  const m = html.match(/src="\/js\/([^"?]*-data\.js)/);
  const data = m ? fs.readFileSync(path.join(ROOT, 'public/js', m[1]), 'utf8') : '';
  ds.forEach((x, i) => {
    const ten = u + ' #' + (i + 1);
    if (!x.m || x.m.length > 70) loi.push(ten + ': muc tieu rong hoac dai ' + (x.m || '').length + ' ky tu');
    if (BUOC(u).indexOf(x.b) < 0) loi.push(ten + ': buoc "' + x.b + '" khong co o cap nay');
    // Bai khong co writingData / retellData thi lo trinh bo qua buoc do -> muc tieu khong duoc noi vao buoc ay
    else if ((x.b === 'writing' || x.b === 'retell') && !new RegExp('\\b' + x.b + 'Data\\s*=').test(data)) loi.push(ten + ': bai khong co buoc ' + x.b);
    if (!x.zh || !/[一-鿿]/.test(x.zh)) loi.push(ten + ': thieu cau mau');
    else if (data.indexOf(x.zh) < 0 && html.indexOf(x.zh) < 0) loi.push(ten + ': cau mau khong co trong bai: ' + x.zh);
    const k = String(x.m).toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
    if (thay[k]) loi.push(ten + ': trung muc tieu voi ' + thay[k] + ': ' + x.m); else thay[k] = ten;
  });
});
Object.keys(M).forEach((u) => { if (trang.indexOf(u) < 0) loi.push(u + ': khong co trang bai'); });
console.log('Trang bai: ' + trang.length + ' · co muc tieu: ' + trang.filter((u) => M[u]).length + ' · tong muc tieu: ' + Object.keys(thay).length);
if (loi.length) { console.log(loi.slice(0, 80).join('\n')); console.log('✗ ' + loi.length + ' loi'); process.exit(1); }
console.log('✓ Moi bai co 2–3 muc tieu, cau mau lay dung tu bai, khong trung lap.');
