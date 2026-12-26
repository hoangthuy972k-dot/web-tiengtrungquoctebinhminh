/* Tao tools/net-chu/them.json: net chu (HanziWriter) cho moi chu Han trong tu vung 12 cap ma public/js/*-strokes.js chua co.
   Nguon: goi hanzi-writer-data 2.0.1 (giay phep Arphic Public License, ban sao o ARPHICPL.TXT ben canh) da cai san o
   tools/hsk4v3/node_modules — khong tai gi tu mang. Server (bangNetChu trong server.js) doc file nay sau cac file -strokes.js.
   Chay khi them bai / cap moi:  node tools/net-chu/tao.js   (can may chu thu dang chay: PORT=3041 node server.js) */
const fs = require('fs');
const path = require('path');
const GOC = path.join(__dirname, '..', '..');
const GOI = path.join(GOC, 'tools', 'hsk4v3', 'node_modules', 'hanzi-writer-data');
const CAP = ['hsk1v3', 'hsk2v3', 'hsk3v3', 'hsk4v3', 'hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6', 'dingshi', 'yct'];
const MAY = process.env.MAY || 'http://localhost:3041';

function chuDaCo() {
  const co = new Set();
  const thu = path.join(GOC, 'public', 'js');
  for (const ten of fs.readdirSync(thu)) {
    if (!/-strokes\.js$/.test(ten)) continue;
    const m = fs.readFileSync(path.join(thu, ten), 'utf8').match(/const STROKE_DATA\s*=\s*(\{[\s\S]*\});?\s*$/);
    if (m) Object.keys(JSON.parse(m[1])).forEach((c) => co.add(c));
  }
  return co;
}

(async () => {
  const co = chuDaCo(), can = new Set();
  for (const c of CAP) {
    const r = await fetch(MAY + '/api/tu-cap/' + c);
    if (!r.ok) throw new Error('Khong lay duoc tu vung ' + c + ' (' + r.status + ')');
    const d = await r.json();
    for (const b of d.bai || []) for (const t of b.tu || []) for (const ch of String(t.zh || '')) if (/\p{Script=Han}/u.test(ch) && !co.has(ch)) can.add(ch);
  }
  const ra = {}, khong = [];
  for (const ch of [...can].sort()) {
    const f = path.join(GOI, ch + '.json');
    if (!fs.existsSync(f)) { khong.push(ch); continue; }
    const d = JSON.parse(fs.readFileSync(f, 'utf8'));
    ra[ch] = { strokes: d.strokes, medians: d.medians, radStrokes: d.radStrokes };
  }
  fs.writeFileSync(path.join(__dirname, 'them.json'), JSON.stringify(ra));
  console.log('Da co san:', co.size, '· them moi:', Object.keys(ra).length, '· goi khong co:', khong.length, khong.join(''));
})().catch((e) => { console.error(e.message); process.exit(1); });
