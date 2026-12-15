#!/usr/bin/env node
/* Gan "Truyen dai ky" — doc tools/truyen-ky/nguon.js, tach tu + pinyin + nghia tu tu dien bai hoc,
   ghi truyen-ky-data.js o GOC du an (may chu doc qua truyen-doc.js; khong nam trong public/ nen ky chua mo
   khong ai tai truoc duoc).
     node tools/truyen-ky/gan.js       -> ghi file
     node tools/truyen-ky/gan.js xem   -> chi in thong ke, khong ghi
   Sau do chay node tools/kiem-truyen.js (kiem them ca truyen dai ky).
   Moc mo khoa "bai" cua moi bo = bai cao nhat (trong cap cua bo) ma truyen can toi. */
'use strict';
const fs = require('fs');
const path = require('path');
const K = require('../kiem-truyen.js');

const GOC = path.join(__dirname, '..', '..');
const RA = path.join(GOC, 'truyen-ky-data.js');
const XEM = process.argv[2] === 'xem';
const NGUON = require('./nguon.js');

const loi = [];
// Tu nhieu cach doc nhung co 1 cach dung nhieu nhat -> mac dinh (cach khac ghi ro ~)
const MAC_DINH = { 上: 'shang' };

// zh -> [{ cap, bai, py, vn }] theo thu tu hoc (cap thap -> cao, bai nho -> lon)
function tuDien(cap) {
  const map = new Map();
  const vt = K.CAP_THU_TU.indexOf(cap);
  K.CAP_THU_TU.slice(0, vt + 1).forEach((c) => {
    let b = 1;
    while (K.tuVungFile(c, b)) {
      K.tuVungFile(c, b).forEach((v) => {
        if (!map.has(v.zh)) map.set(v.zh, []);
        map.get(v.zh).push(v);
      });
      b++;
    }
  });
  return map;
}
function chuanPy(s) { return String(s).normalize('NFC').toLowerCase().replace(/[’'\s-]/g, ''); }
function hoaDau(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

// "一百二十" -> "yìbǎi'èrshí" (bien dieu 一 dau so lam sau)
function pySo(zh) {
  const am = K.soSangPy(zh).am;
  return am.map((a, i) => (i > 0 && /^[aoeāáǎàēéěèōóǒò]/.test(a) ? "'" + a : a)).join('');
}

// Tach 1 token nguon: "zh", "zh~py", "zh=nghia", "zh~py=nghia"
function tachToken(t) {
  let zh = t, py = null, vn = null;
  const iBang = zh.indexOf('=');
  if (iBang > 0) { vn = zh.slice(iBang + 1).trim(); zh = zh.slice(0, iBang); }
  const iNga = zh.indexOf('~');
  if (iNga > 0) { py = zh.slice(iNga + 1).trim(); zh = zh.slice(0, iNga); }
  return { zh: zh.trim(), py, vn };
}

// Mot cau nguon -> { w, vn } + bai cao nhat can toi (trong cap cua bo)
function ganCau(dong, bo, td, noi) {
  const [phanZh, phanVn] = dong.split(' | ');
  if (!phanVn) loi.push(noi + ': thiếu " | bản dịch"');
  const ten = bo.tenRieng || {};
  let baiMax = 0;
  const w = phanZh.split('/').map((s) => s.trim()).filter(Boolean).map((raw) => {
    const t = tachToken(raw);
    if (K.DAU_CAU.test(t.zh)) return [t.zh];
    if (ten[t.zh]) return [t.zh, ten[t.zh][0], t.vn || ten[t.zh][1]];
    if (K.SO.test(t.zh)) return [t.zh, t.py || pySo(t.zh), t.vn || K.soSangPy(t.zh).vn];
    const muc = td.get(t.zh);
    if (!muc) { loi.push(noi + ': "' + t.zh + '" CHƯA HỌC (không có trong từ điển tới ' + bo.cap + ')'); return [t.zh, '??', '??']; }
    let chon = muc;
    if (t.py) {
      chon = muc.filter((m) => String(m.py).split('/').some((p) => chuanPy(p) === chuanPy(t.py)));
      if (!chon.length) { loi.push(noi + ': "' + t.zh + '~' + t.py + '" không khớp từ điển (' + muc.map((m) => m.py).join(' / ') + ')'); chon = muc; }
    } else if (MAC_DINH[t.zh]) {
      chon = muc.filter((m) => chuanPy(m.py) === chuanPy(MAC_DINH[t.zh]));
    } else {
      const cacPy = new Set(muc.map((m) => chuanPy(String(m.py).split('/')[0])));
      if (cacPy.size > 1) loi.push(noi + ': "' + t.zh + '" có nhiều cách đọc (' + muc.map((m) => m.py + ' ' + m.cap + '-' + m.bai).join(' / ') + ') — ghi rõ ' + t.zh + '~…');
    }
    const m0 = chon[0];
    if (m0.cap === bo.cap) { baiMax = Math.max(baiMax, m0.bai); if (process.env.TK_BAI && m0.bai >= Number(process.env.TK_BAI)) console.log('  bài ' + m0.bai + ': ' + t.zh + ' (' + noi + ')'); }
    const py = t.py || (MAC_DINH[t.zh] && !t.py ? MAC_DINH[t.zh] : null) || String(m0.py).split('/')[0].trim();
    return [t.zh, py, t.vn || m0.vn];
  });
  // 了: cuoi cau / truoc dau cau = tro tu cuoi cau (thay doi); sau dong tu, truoc tu khac = hoan thanh
  const le = td.get('了') || [];
  w.forEach((t, i) => {
    if (t[0] !== '了' || t.length < 2 || le.length < 2) return;
    const sau = w[i + 1];
    t[2] = (!sau || sau.length < 2 ? le[0] : le[1]).vn;
  });
  bienDieu(w);
  return { cau: { w, vn: (phanVn || '').trim() }, baiMax };
}

// Bien dieu 一 / 不 o dau tu theo quy uoc cua kiem-truyen.js
function bienDieu(w) {
  const phang = [];
  w.forEach((t, ti) => {
    if (t.length < 2) { phang.push({ dauCau: true }); return; }
    const so = K.soChuHan(t[0]);
    if (!so) { phang.push({ ti, i: 0, am: t[1] }); return; }
    const coEr = /儿$/.test(t[0]) && /r$/i.test(t[1]) && !/er$/i.test(K.boDau(t[1]).goc);
    const r = K.tachPinyin(t[1], so, coEr);
    if (!r.am) return;
    const chu = Array.from(t[0]).filter((c) => /[㐀-鿿]/.test(c));
    r.am.forEach((a, i) => phang.push({ ti, i, am: a, chu: chu[i] }));
  });
  phang.forEach((x, k) => {
    if (x.dauCau || x.i !== 0 || (x.chu !== '一' && x.chu !== '不')) return;
    const t = w[x.ti];
    if (K.SO.test(t[0]) && K.soChuHan(t[0]) > 1 && x.chu === '一' && t[0] !== '一') { /* 一百… */ }
    const sau = phang[k + 1], truoc = phang[k - 1];
    const thanhSau = sau && !sau.dauCau ? K.thanhCua(sau.am) : -1;
    let mong;
    if (x.chu === '不') mong = thanhSau === 4 ? 2 : 4;
    else if ((truoc && !truoc.dauCau && truoc.chu === '第') || thanhSau === -1) mong = 1;
    else if (thanhSau === 4) mong = 2;
    else if (thanhSau >= 1 && thanhSau <= 3) mong = 4;
    else return; // truoc thanh nhe: giu nguyen
    if (K.thanhCua(x.am) === 0) return; // thanh nhe (A不A…) giu nguyen
    const moi = K.datThanh(K.boDau(x.am).goc, mong);
    const py = t[1].normalize('NFC');
    const cu = x.am.normalize('NFC');
    if (py.toLowerCase().indexOf(cu.toLowerCase()) === 0) t[1] = moi + py.slice(cu.length);
  });
}

function ganTieuDe(dong, bo, td, noi) {
  const { cau } = ganCau(dong, bo, td, noi);
  const py = hoaDau(cau.w.filter((t) => t.length > 1).map((t) => t[1]).join(' '));
  return { zh: cau.w.map((t) => t[0]).join(''), py, vn: cau.vn, w: cau.w };
}

const VN = 7 * 3600000;
const batDauMs = Date.parse(NGUON.batDau + 'T00:00:00+07:00');
if (!Number.isFinite(batDauMs) || new Date(batDauMs + VN).getUTCDay() !== 1) loi.push('batDau phải là một ngày thứ Hai (YYYY-MM-DD)');

const ra = { batDau: NGUON.batDau, bo: [] };
NGUON.bo.forEach((bo) => {
  const td = tuDien(bo.cap);
  let baiBo = 1;
  const tenBo = ganTieuDe(bo.ten.zh + ' | ' + bo.ten.vn, bo, td, '[' + bo.id + '] tên bộ');
  const ky = bo.ky.map((k, i) => {
    const so = i + 1;
    const id = bo.id.replace(/^ky-/, 'k') + '-' + so; // kqua-1, kanh-1 …
    const noi = '[' + id + ']';
    const tieuDe = ganTieuDe(k.tieuDe, bo, td, noi + ' tiêu đề');
    const cau = k.cau.map((d, ci) => {
      const g = ganCau(d, bo, td, noi + ' câu ' + (ci + 1));
      baiBo = Math.max(baiBo, g.baiMax);
      return g.cau;
    });
    if (!k.nhu) loi.push(noi + ': thiếu "nhu" (giới thiệu khi chưa mở)');
    return {
      id, so, tieuDe, nhu: k.nhu || '', cau,
      hoi: k.hoi.map((h) => ({ q: h[0], chon: h[1] })),
      dap: k.hoi.map((h) => [h[2], h[3]]),
    };
  });
  const tenRieng = {};
  Object.keys(bo.tenRieng || {}).forEach((z) => { tenRieng[z] = bo.tenRieng[z]; });
  ra.bo.push({ id: bo.id, cap: bo.cap, bai: baiBo, hinh: bo.hinh, chuDe: bo.chuDe, ten: tenBo, gioiThieu: bo.gioiThieu, tenRieng, ky });
});

ra.bo.forEach((b) => console.log(b.id + ' · ' + b.ten.zh + ' — ' + b.cap + ' mở sau bài ' + b.bai + ' · ' + b.ky.length + ' kỳ, ' +
  b.ky.reduce((s, k) => s + k.cau.length, 0) + ' câu'));
if (loi.length) {
  console.log('\n✗ ' + loi.length + ' lỗi:');
  loi.forEach((m) => console.log('  - ' + m));
  process.exit(1);
}
if (XEM) process.exit(0);
const dau = '// TU SINH boi tools/truyen-ky/gan.js tu tools/truyen-ky/nguon.js — dung sua tay.\n' +
  '// "Truyen dai ky" (/truyen): may chu doc file nay (truyen-doc.js), KHONG phuc vu tinh — ky chua mo khong tai truoc duoc.\n' +
  '// "dap" = [chi so dung, loi giai] cho tung cau hoi — chi o may chu.\n';
fs.writeFileSync(RA, dau + 'module.exports = ' + JSON.stringify(ra, null, 1) + ';\n');
console.log('✓ Đã ghi ' + path.relative(GOC, RA));
