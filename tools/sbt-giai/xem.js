// node tools/sbt-giai/xem.js hsk3v3-bai-5  → in cac cau (khoa, de, phuong an, dap an, loi nghe, dich) de soan loi giai
const { dsCau } = require('./chung');
const id = process.argv[2];
let truoc = '';
for (const c of dsCau(id)) {
  if (c.loai === 'dien') {
    if (c.bang !== truoc) { console.log('\n### Bảng điền: ' + c.bang); truoc = c.bang; }
    const it = c.it;
    console.log(c.key + ' | ' + (it.before || '') + '（____）' + (it.after || '') + ' | đáp án: ' + it.answer + (it.accept ? ' (cũng đúng: ' + it.accept.join(', ') + ')' : '') + (it.py ? ' | ' + it.py : '') + (it.vn ? ' | ' + it.vn : ''));
    continue;
  }
  const q = c.q;
  if (q.part) console.log('\n### ' + q.part);
  if (q.bank) console.log('  NGÂN: ' + q.bank.map((b) => b.key + ' ' + (b.img ? '[tranh ' + b.img.replace(/^\//, "public/") + ']' : (b.text || '') + (b.py ? ' (' + b.py + ')' : ''))).join(' · '));
  const opts = q.options ? q.options.map((o) => o.key + ' ' + (o.img ? '[tranh ' + o.img.replace(/^\//, "public/") + ']' : o.text + (o.py ? ' (' + o.py + ')' : ''))).join(' · ') : q.letters ? 'chọn ' + q.letters.join('/') : q.input ? 'gõ chữ' : q.free ? 'tự viết câu' : '';
  console.log(c.key + (q.img ? ' [tranh riêng ' + q.img.replace(/^\//, "public/") + ']' : '') + ' | ĐỀ: ' + (q.prompt || '(nghe)').replace(/\n/g, ' / ') + ' | ' + opts + ' | ĐÁP ÁN: ' + (q.answer || '(tự viết)') + (q.accept ? ' (cũng đúng: ' + q.accept.join(', ') + ')' : '') + (q.must ? ' | từ bắt buộc: ' + q.must : ''));
  if (q.script) console.log('    LỜI NGHE/CÂU MẪU: ' + q.script.replace(/\n/g, ' / '));
  if (q.vn) console.log('    DỊCH CÓ SẴN: ' + q.vn.replace(/\n/g, ' / '));
}
