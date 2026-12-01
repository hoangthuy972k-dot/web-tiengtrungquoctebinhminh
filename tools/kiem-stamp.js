/* Kiem tra ?v= cua cac trang bai hoc (public/lessons/*.html) co khop NOI DUNG file hien tai.
   Trang bai di thang qua CDN (khong qua Node), nen quen chay tools/stamp-assets.js --that
   sau khi sua lesson-engine.js / CSS / file -data.js thi hoc sinh giu ban cu toi 7 ngay.
   Cach dung:  node tools/kiem-stamp.js     -> exit 0 neu tat ca khop, exit 1 + danh sach neu lech
   Sua:        node tools/stamp-assets.js --that */
const { trangLech } = require('./stamp-assets');

const lech = trangLech();
if (lech.length) {
  console.error(lech.length + ' trang bai co ?v= cu (chay: node tools/stamp-assets.js --that):');
  lech.forEach((f) => console.error('  public/lessons/' + f));
  process.exit(1);
}
console.log('OK: moi trang bai da dong dau dung.');
