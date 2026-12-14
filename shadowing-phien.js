// Dien pinyin + Han Viet cho tung chu Han trong 1 cau (dung cho trang soan bai Shadowing va tools/shadowing/gan.js).
//   pinyin  : thu vien pinyin-pro (nhan chu nhieu am theo tu), co bien dieu 一/不 nhu cach ghi cua giao trinh HSK (yí ge, bú tài).
//   Han Viet: lay tu chinh tu vung cua web (truong hv trong public/js/*-data.js): khop TU dai nhat truoc
//             (了解 = lieu giai), chu le thi lay am hay gap nhat; chu web chua co -> '' (co giao tu dien).
const fs = require('fs');
const path = require('path');
const HAN = /[㐀-鿿豈-﫿]/;
const JS_DIR = path.join(__dirname, 'public', 'js');

// Chu web chua co hoac am hay gap nhat khong hop khi dung le
const THEM = { 了: 'liễu', 的: 'đích', 吗: 'ma', 呀: 'nha', 啊: 'a', 哦: 'nga', 嘛: 'ma', 吧: 'ba', 呢: 'ni', 得: 'đắc', 着: 'trứ', 地: 'địa',
  眸: 'mâu', 删: 'san', 贱: 'tiện', 摩: 'ma', 蜜: 'mật', 窦: 'đậu', 柜: 'quỹ', 欠: 'khiếm', 豆: 'đậu', 浆: 'tương', 躲: 'đoá' };

let bo = null;
function tuDien() {
  if (bo) return bo;
  const tu = new Map(), dem = new Map();
  for (const f of fs.readdirSync(JS_DIR)) {
    if (!/data.*\.js$|^data/.test(f)) continue;
    const s = fs.readFileSync(path.join(JS_DIR, f), 'utf8');
    if (s.indexOf('hv') < 0) continue;
    // moi muc tu: "hanzi": "旅游", ... "hv": "lữ du" (khong chay ma, chi doc chu)
    const re = /["']?(?:hanzi|zh|word|w)["']?\s*:\s*["']([^"'\n]{1,12})["'][^{}]{0,400}?["']?hv["']?\s*:\s*["']([^"'\n]{1,60})["']/g;
    let m;
    while ((m = re.exec(s))) {
      const chu = m[1].replace(/[^㐀-鿿豈-﫿]/g, ''), am = m[2].toLowerCase().split(/[;,/(]/)[0].trim().split(/\s+/);
      if (!chu || chu.length !== am.length) continue;
      if (chu.length > 1 && !tu.has(chu)) tu.set(chu, am);
      [...chu].forEach((c, i) => { const d = dem.get(c) || {}; d[am[i]] = (d[am[i]] || 0) + 1; dem.set(c, d); });
    }
  }
  const le = new Map();
  dem.forEach((d, c) => le.set(c, Object.keys(d).sort((a, b) => d[b] - d[a])[0]));
  bo = { tu, le };
  return bo;
}

function hanViet(zh) {
  const { tu, le } = tuDien();
  const a = [...zh], kq = a.map(() => '');
  for (let i = 0; i < a.length; i++) {
    if (!HAN.test(a[i])) continue;
    let dai = 0;
    for (let n = Math.min(6, a.length - i); n > 1; n--) { const am = tu.get(a.slice(i, i + n).join('')); if (am) { am.forEach((x, k) => { kq[i + k] = x; }); dai = n; break; } }
    if (dai) i += dai - 1; else kq[i] = THEM[a[i]] || le.get(a[i]) || '';
  }
  return kq;
}
// Tu giao trinh ghi thanh nhe ma thu vien ghi du dieu (xet theo dung cum chu)
const NHE = [['只留下', 'zhǐ - -'], ['只愿', 'zhǐ -'], ['还愿意', 'hái - -'], ['突然地', '- - de'], ['普通地', '- - de'], ['脾气', '- qi'], ['厉害', '- hai'], ['说中', '- zhòng'],
  ['个', 'ge'], ['东西', '- xi'], ['朋友', '- you'], ['谢谢', '- xie'], ['告诉', '- su'], ['先生', '- sheng'], ['学生', '- sheng'], ['客气', '- qi'], ['哦', 'o'], ['名字', '- zi'], ['衣服', '- fu'], ['时候', '- hou'],
  ['地方', '- fang'], ['太阳', '- yang'], ['高兴地', '- - de'], ['开心地', '- - de'], ['慢慢地', '- - de'], ['漂亮', '- liang'], ['明白', '- bai'], ['休息', '- xi'], ['爸爸', '- ba'], ['妈妈', '- ma'], ['哥哥', '- ge'], ['弟弟', '- di'], ['妹妹', '- mei'], ['姐姐', '- jie']];
function thanhNhe(zh) {
  const a = [...zh], kq = a.map(() => '');
  NHE.forEach(([cum, py]) => { const n = [...cum].length, am = py.split(' '); for (let k = 0; k + n <= a.length; k++) if (a.slice(k, k + n).join('') === cum) am.forEach((x, j) => { if (x !== '-') kq[k + j] = x; }); });
  return kq;
}
function pinyin(zh) {
  const { pinyin: py } = require('pinyin-pro');
  const ds = py(zh, { type: 'all', toneSandhi: true });
  const a = [...zh], nhe = thanhNhe(zh);
  // type:'all' tra ve 1 muc / ky tu (ke ca dau cau); lech so thi dien tung chu cho chac
  if (ds.length === a.length) return a.map((c, i) => (HAN.test(c) ? nhe[i] || ds[i].pinyin : ''));
  return a.map((c, i) => (HAN.test(c) ? nhe[i] || py(c) : ''));
}
// Chu trong 'nghe' cung am + cung thanh voi mot chu cua 'goc' (tinh ca am doc da bien dieu) thi doi thanh chu do; chu khac giu nguyen.
function doiDongAm(nghe, goc) {
  const { pinyin: py } = require('pinyin-pro');
  const g = [...goc], co = new Set(g), bang = new Map();
  const le = (c) => py(c, { type: 'array', multiple: true });
  g.forEach((c) => { if (HAN.test(c)) le(c).forEach((am) => { if (!bang.has(am)) bang.set(am, c); }); });
  pinyin(goc).forEach((am, i) => { if (am && !bang.has(am)) bang.set(am, g[i]); });
  const n = [...nghe], am = pinyin(nghe);
  return n.map((c, i) => (!HAN.test(c) || co.has(c) ? c : bang.get(am[i]) || le(c).map((x) => bang.get(x)).find(Boolean) || c)).join('');
}
// -> { py: [...], hv: [...] } cung do dai voi [...zh]
module.exports = { HAN, doiDongAm, phien: (zh) => ({ py: pinyin(zh), hv: hanViet(zh) }), tuDien };
