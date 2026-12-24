/* Mo ta tung bai 顶石中文 — dung de sinh trang bang tools/build-dingshi-page.js.
   Moi bai mot file tools/dingshi-meta/bai-N.json: {zh, py, vn, topic, vocabCount,
   synonymCount, grammar:[{point, explain, rule, examples, errors}]}.
   Noi dung hoc (tu vung, bai doc, bai tap) nam o public/js/dingshi-bai-N-data.js  */
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'dingshi-meta');
const out = {};
fs.readdirSync(DIR).forEach(function (f) {
  const m = f.match(/^bai-(\d+)\.json$/);
  if (m) out[m[1]] = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
});
module.exports = out;
