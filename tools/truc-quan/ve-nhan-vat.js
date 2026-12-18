/* Vẽ mặt nhân vật (SVG phẳng, tự vẽ — không lấy tranh sách) cho hội thoại kiểu chat.
   Cùng nét với 11 mặt vẽ tay có sẵn của giáo trình 3.0 (public/images/nhan-vat/xiaoyu.svg, bai.svg…):
   khung tròn 96×96, viền #2b1d3a 2.4, má hồng, nền pastel. 11 mặt cũ KHÔNG được vẽ lại ở đây.
   Chạy: node tools/truc-quan/ve-nhan-vat.js            (ghi mọi mặt trong danh sách NV dưới)
         node tools/truc-quan/ve-nhan-vat.js dawei       (chỉ một mặt)
   Thêm nhân vật: thêm một dòng vào NV (mã = tên file), chạy lệnh, rồi ghi tên -> mã vào nhan-vat.json. */
'use strict';
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', '..', 'public', 'images', 'nhan-vat');
const CU = ['xiaoyu', 'bai', 'annie', 'chen', 'liwen', 'yifei', 'yixue', 'liuming', 'xiaoxue', 'xiaoming', 'tongle'];

const VIEN = '#2b1d3a';
const S = 'stroke="' + VIEN + '" stroke-width="2.4" stroke-linejoin="round"';
const DA = { sang: '#f9dfcb', vua: '#f6d3b6', ngam: '#eec1a0', nau: '#d9a27c' };

// ---- tóc sau (vẽ trước thân) ----
const TOC_SAU = {
  dai: 'M23 50 Q20 18 48 18 Q76 18 73 50 Q77 66 73 88 L23 88 Q19 66 23 50 Z',
  thang: 'M24 50 Q21 19 48 18 Q75 19 72 50 L74 88 L22 88 Z',
  ngan: 'M24 50 Q21 19 48 18 Q75 19 72 50 L72 67 Q60 71 48 69 Q36 71 24 67 Z',
  xoandai: 'M23 50 Q19 17 48 17 Q77 17 73 50 Q79 61 72 71 Q79 80 71 90 L25 90 Q17 80 24 71 Q17 61 23 50 Z',
};
// ---- tóc trước (vẽ sau mặt) ----
const TOC_TRUOC = {
  gon: 'M29 45 Q27 22 48 21 Q69 22 67 45 Q65 32 57 29 Q48 27 40 31 Q33 34 29 45 Z',
  mai: 'M28 47 Q25 21 48 20 Q71 21 68 47 Q67 35 62 31 Q56 36 49 33 Q42 37 36 33 Q30 37 28 47 Z',
  nhon: 'M28 46 Q25 27 33 22 L35 15 L41 20 L46 12 L51 19 L57 13 L59 21 Q71 25 68 46 Q66 33 57 31 Q48 30 38 32 Q31 36 28 46 Z',
  rengoi: 'M28 46 Q26 21 49 20 Q71 21 68 46 Q66 32 60 29 Q53 31 45 28 Q36 31 31 37 Q29 41 28 46 Z',
  benu: 'M27 49 Q25 20 48 19 Q71 20 69 49 Q66 32 56 28 Q50 34 38 33 Q30 38 27 49 Z',
  ngoigiua: 'M27 50 Q25 21 48 20 Q71 21 69 50 Q67 30 50 27 L48 31 L46 27 Q29 30 27 50 Z',
  bang: 'M27 48 Q25 20 48 19 Q71 20 69 48 Q68 37 64 34 L32 34 Q28 39 27 48 Z',
  xoan: 'M27 48 Q22 36 28 28 Q30 18 40 19 Q46 13 54 17 Q64 15 67 25 Q74 32 69 48 Q66 36 58 33 Q48 36 38 33 Q30 37 27 48 Z',
  hoi: 'M29 47 Q26 34 31 28 Q35 36 33 47 Z M67 47 Q70 34 65 28 Q61 36 63 47 Z',
  tre: 'M28 47 Q26 22 48 21 Q70 22 68 47 Q66 35 60 33 Q54 37 48 34 Q42 37 36 33 Q30 36 28 47 Z',
};

function ao(o) {
  const c = o.ao || '#8ec5e8';
  let h = '<path d="M12 100 Q14 75 48 72 Q82 75 84 100 Z" fill="' + c + '" ' + S + '/>';
  switch (o.co) {
    case 'somi': h += '<path d="M40 73 L48 84 L56 73 L52 72 L48 77 L44 72 Z" fill="#fff" ' + S + '/>'; break;
    case 'vest': h += '<path d="M38 74 L48 96 L58 74 Q48 77 38 74 Z" fill="#fff" ' + S + '/><path d="M46 77 L50 77 L52 82 L48 96 L44 82 Z" fill="' + (o.caVat || '#c8412c') + '" ' + S + '/>'; break;
    case 'blu': h += '<path d="M40 73 L46 82 L48 76 L50 82 L56 73 Z" fill="' + (o.co2 || '#fff') + '" ' + S + '/>'; break;
    case 'blouse': h += '<path d="M36 76 Q48 90 60 76" fill="none" stroke="' + VIEN + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="48" cy="86" r="2" fill="' + (o.co2 || '#fff') + '" stroke="' + VIEN + '" stroke-width="1.3"/>'; break;
    case 'blouse-trang': h += '<path d="M33 77 L44 100 M63 77 L52 100" stroke="' + VIEN + '" stroke-width="2.2" fill="none"/><path d="M40 73 L48 84 L56 73 Z" fill="' + (o.co2 || '#9fd0c7') + '" ' + S + '/><path d="M37 80 Q34 92 42 94 Q48 95 50 90" fill="none" stroke="#3b6d8f" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="90" r="2.4" fill="#3b6d8f"/>'; break;
    case 'tapde': h += '<path d="M39 74 Q48 80 57 74" fill="none" stroke="' + VIEN + '" stroke-width="2.2" stroke-linecap="round"/><path d="M34 84 L62 84 L64 100 L32 100 Z" fill="' + (o.co2 || '#fff') + '" ' + S + '/><path d="M34 84 L30 76 M62 84 L66 76" stroke="' + VIEN + '" stroke-width="2"/>'; break;
    default: h += '<path d="M39 74 Q48 80 57 74" fill="none" stroke="' + VIEN + '" stroke-width="2.2" stroke-linecap="round"/>';
  }
  return h;
}

// phần ruột một khuôn mặt (không nền, không viền tròn) — dùng lại cho mặt nhóm
function ruot(o) {
  const da = DA[o.da] || o.da || DA.vua, toc = o.toc || '#231d1f';
  let h = '';
  if (o.bui2) h += '<path d="M18 34 a9 9 0 1 1 14 -10 Z M78 34 a9 9 0 1 0 -14 -10 Z" fill="' + toc + '" ' + S + '/>';
  if (o.duoi) h += '<path d="M64 26 Q86 30 82 64 Q77 52 68 46 Z" fill="' + toc + '" ' + S + '/>';
  if (o.buiDinh) h += '<circle cx="48" cy="17" r="9" fill="' + toc + '" ' + S + '/>';
  if (o.sau) h += '<path d="' + TOC_SAU[o.sau] + '" fill="' + toc + '" ' + S + '/>';
  h += ao(o);
  h += '<path d="M41 60 L55 60 L55 72 Q48 77 41 72 Z" fill="' + da + '" ' + S + '/>';
  h += '<path d="M30 47 Q24 46 25 52 Q26 57 31 56 Z" fill="' + da + '" ' + S + '/><path d="M66 47 Q72 46 71 52 Q70 57 65 56 Z" fill="' + da + '" ' + S + '/>';
  if (o.khuyen) h += '<circle cx="27" cy="58" r="2.2" fill="' + o.khuyen + '" stroke="' + VIEN + '" stroke-width="1.2"/><circle cx="69" cy="58" r="2.2" fill="' + o.khuyen + '" stroke="' + VIEN + '" stroke-width="1.2"/>';
  h += '<ellipse cx="48" cy="47" rx="19" ry="21" fill="' + da + '" ' + S + '/>';
  if (o.truoc) h += '<path d="' + TOC_TRUOC[o.truoc] + '" fill="' + toc + '" ' + S + '/>';
  if (o.xoay) h += '<path d="M47 21 Q49 15 53 16" stroke="' + VIEN + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (o.bui2) h += '<circle cx="26" cy="27" r="3" fill="' + (o.day || '#ffd34d') + '" stroke="' + VIEN + '" stroke-width="1.3"/><circle cx="70" cy="27" r="3" fill="' + (o.day || '#ffd34d') + '" stroke="' + VIEN + '" stroke-width="1.3"/>';
  if (o.no) h += '<path d="M58 26 L66 22 L66 32 Z M58 26 L50 22 L50 32 Z" fill="' + o.no + '" stroke="' + VIEN + '" stroke-width="1.6" stroke-linejoin="round"/><circle cx="58" cy="27" r="2.4" fill="' + o.no + '" stroke="' + VIEN + '" stroke-width="1.4"/>';
  if (o.bac) h += '<path d="M30 40 Q31 36 33 34M66 40 Q65 36 63 34" stroke="#9a9590" stroke-width="2" fill="none" stroke-linecap="round"/>';
  // lông mày + mắt
  const may = o.may || VIEN, mY = o.tre ? 49 : 48, r = o.tre ? 3.2 : 2.8;
  h += '<path d="M37 41 Q41 38.5 45 41M51 41 Q55 38.5 59 41" fill="none" stroke="' + may + '" stroke-width="2.2" stroke-linecap="round"/>';
  if (o.matCuoi) h += '<path d="M37.5 48.5 Q41 45 44.5 48.5M51.5 48.5 Q55 45 58.5 48.5" fill="none" stroke="' + VIEN + '" stroke-width="2.4" stroke-linecap="round"/>';
  else h += '<circle cx="41" cy="' + mY + '" r="' + r + '" fill="' + VIEN + '"/><circle cx="55" cy="' + mY + '" r="' + r + '" fill="' + VIEN + '"/><circle cx="42" cy="' + (mY - 1) + '" r="1" fill="#fff"/><circle cx="56" cy="' + (mY - 1) + '" r="1" fill="#fff"/>';
  if (o.mi) h += '<path d="M37.5 ' + (mY - 2) + ' L36 ' + (mY - 3.5) + 'M58.5 ' + (mY - 2) + ' L60 ' + (mY - 3.5) + '" stroke="' + VIEN + '" stroke-width="1.6" stroke-linecap="round"/>';
  if (o.gia) h += '<path d="M33 51 l-3 1.2M63 51 l3 1.2M42 33.5 Q48 32 54 33.5" fill="none" stroke="#b98f73" stroke-width="1.4" stroke-linecap="round"/>';
  h += '<ellipse cx="35" cy="55" rx="3.6" ry="2.2" fill="#ff8f80" opacity=".55"/><ellipse cx="61" cy="55" rx="3.6" ry="2.2" fill="#ff8f80" opacity=".55"/>';
  if (o.tanNhang) h += '<g fill="#c98d63"><circle cx="34" cy="52" r=".9"/><circle cx="37" cy="53.5" r=".9"/><circle cx="59" cy="53.5" r=".9"/><circle cx="62" cy="52" r=".9"/></g>';
  h += o.muiCao ? '<path d="M48 47 L46 54 Q48 55.5 50 54.5" fill="none" stroke="' + VIEN + '" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>'
    : '<path d="M48 51 Q47 53.5 49 54" fill="none" stroke="' + VIEN + '" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>';
  if (o.rau) h += '<path d="M41 57 Q44.5 54 48 56 Q51.5 54 55 57 Q51 58.5 48 57.5 Q45 58.5 41 57 Z" fill="' + (o.rau === true ? toc : o.rau) + '" stroke="' + VIEN + '" stroke-width="1.4" stroke-linejoin="round"/>';
  h += o.mieng === 'cuoi' ? '<path d="M43 59 Q48 63.5 53 59" fill="none" stroke="' + VIEN + '" stroke-width="2.2" stroke-linecap="round"/>'
    : '<path d="M43.5 58.5 Q48 63 52.5 58.5 Q48 60 43.5 58.5 Z" fill="#d9544f" stroke="' + VIEN + '" stroke-width="1.6" stroke-linejoin="round"/>';
  if (o.kinh) h += '<g fill="#fff" fill-opacity=".18" stroke="' + (o.kinh === true ? VIEN : o.kinh) + '" stroke-width="2"><circle cx="41" cy="48" r="6"/><circle cx="55" cy="48" r="6"/></g><path d="M47 48 L49 48M35 47 L29.5 45.5M61 47 L66.5 45.5" stroke="' + (o.kinh === true ? VIEN : o.kinh) + '" stroke-width="2" stroke-linecap="round"/>';
  if (o.mu) h += '<path d="M27 36 Q27 16 48 15 Q69 16 69 36 Z" fill="' + o.mu + '" ' + S + '/><path d="M60 34 Q76 33 80 38 Q70 41 58 38 Z" fill="' + o.mu + '" ' + S + '/>';
  return h;
}

function svg(ten, nen, than) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-label="' + ten + '"><title>' + ten + '</title>' +
    '<defs><clipPath id="k"><circle cx="48" cy="48" r="46"/></clipPath></defs><circle cx="48" cy="48" r="46" fill="' + nen + '"/>' +
    '<g clip-path="url(#k)"><circle cx="80" cy="18" r="10" fill="#fff" opacity=".35"/><circle cx="14" cy="70" r="6" fill="#fff" opacity=".3"/>' +
    than + '</g><circle cx="48" cy="48" r="46" fill="none" stroke="' + VIEN + '" stroke-width="2.5"/></svg>';
}
const mat = (o) => svg(o.ten, o.nen, ruot(o));
// mặt nhóm: hai bạn nhỏ đứng cạnh nhau
const nhom = (o) => svg(o.ten, o.nen, '<g transform="translate(-12 20) scale(.8)">' + ruot(o.a) + '</g><g transform="translate(34 20) scale(.8)">' + ruot(o.b) + '</g>');

// ---- danh sách nhân vật (mã file: tên) — ngoại hình tự nghĩ ra, không chép tranh sách ----
const NV = {
  // HSK 1–2 (2.0) — 《HSK标准教程》
  dawei: { ten: '大卫', nen: '#dceefc', da: 'sang', toc: '#c98a3a', truoc: 'rengoi', ao: '#3f7cc4', co: 'somi', muiCao: true, tanNhang: true },
  wangfang: { ten: '王方', nen: '#ffe3d6', toc: '#2a2022', sau: 'ngan', truoc: 'bang', ao: '#f08a6c', co: 'blouse', mi: true },
  liyue: { ten: '李月', nen: '#fff0c2', toc: '#3a2a22', sau: 'dai', truoc: 'benu', ao: '#7cbf8e', mi: true, khuyen: '#f6c453' },
  xiepeng: { ten: '谢朋', nen: '#e2f3e6', toc: '#1e1918', truoc: 'mai', ao: '#4f9a6b', co: 'somi' },
  zhanghuan: { ten: '张欢', nen: '#efe2fb', toc: '#231d1f', truoc: 'nhon', ao: '#8a6cc8' },
  yangxiaoxiao: { ten: '杨笑笑', nen: '#ffdbe6', toc: '#2a2022', duoi: true, truoc: 'benu', ao: '#f28aa5', mi: true, matCuoi: true },
  // HSK 3 (2.0)
  xiaoli: { ten: '小丽', nen: '#ffe1ec', toc: '#2b2120', sau: 'thang', truoc: 'ngoigiua', ao: '#e86f8f', co: 'blouse', mi: true },
  xiaogang: { ten: '小刚', nen: '#d6eef2', toc: '#1e1918', truoc: 'nhon', ao: '#2f8fb0' },
  zhouming: { ten: '周明', nen: '#e8e2d6', toc: '#221c1a', truoc: 'gon', ao: '#4a5568', co: 'vest', caVat: '#2f6db5', kinh: true },
  xiaoming2: { ten: '小明', nen: '#fff3cf', toc: '#1e1918', truoc: 'rengoi', ao: '#e05d5d', co: 'somi', tre: true },
  lixiaomei: { ten: '李小美', nen: '#fde2f3', toc: '#3a2a22', duoi: true, truoc: 'bang', ao: '#c86cb0', mi: true, no: '#ff8fb1' },
  dashan: { ten: '大山', nen: '#e3ecf7', da: 'sang', toc: '#7a5a3a', truoc: 'xoan', ao: '#5a7fa8', co: 'somi', muiCao: true, kinh: true },
  xiaoyu2: { ten: '小雨', nen: '#dff1fb', toc: '#2a2022', sau: 'dai', truoc: 'bang', ao: '#5bb6d9', mi: true },
  // HSK 4 (2.0)
  sunyue: { ten: '孙月', nen: '#fff0c2', toc: '#3b2a24', sau: 'xoandai', truoc: 'benu', ao: '#e0a93b', co: 'blouse', mi: true },
  wangjing: { ten: '王静', nen: '#fbd9d3', toc: '#1f1a1d', sau: 'thang', truoc: 'ngoigiua', ao: '#d0604b', mi: true, khuyen: '#f6c453' },
  lijin: { ten: '李进', nen: '#d8f0dc', toc: '#221c1a', truoc: 'mai', ao: '#2d6a4f', co: 'somi' },
  make: { ten: '马克', nen: '#e3ecf7', da: 'sang', toc: '#d9a441', truoc: 'xoan', ao: '#c8412c', muiCao: true },
  zhangyuan: { ten: '张远', nen: '#ece4f7', toc: '#231d1f', truoc: 'rengoi', ao: '#3b3444', co: 'vest', caVat: '#8a6cc8' },
  wanghong: { ten: '王红', nen: '#ffe0e0', toc: '#2a2022', buiDinh: true, truoc: 'benu', ao: '#d9544f', co: 'blouse', mi: true },
  xiaoxia: { ten: '小夏', nen: '#e0f5ec', toc: '#2a2022', sau: 'ngan', truoc: 'bang', ao: '#3fa58a', co: 'blouse', co2: '#fff7d6', mi: true },
  xiaolin: { ten: '小林', nen: '#fdebd3', toc: '#1e1918', truoc: 'nhon', ao: '#e07a3a', co: 'somi' },
  xiaozhang: { ten: '小张', nen: '#e2ebfb', toc: '#231d1f', truoc: 'gon', ao: '#5b7fd0', kinh: true },
  anna: { ten: '安娜', nen: '#f3e6fb', da: 'sang', toc: '#d9a441', sau: 'dai', truoc: 'benu', ao: '#9b6cc8', co: 'blouse', mi: true, muiCao: true },
  'ma-jingli': { ten: '马经理', nen: '#e9e4dc', toc: '#221c1a', truoc: 'gon', ao: '#2f3e5a', co: 'vest', caVat: '#e0a93b', bac: true },
  'wang-jingli': { ten: '王经理', nen: '#dceee8', toc: '#1e1918', truoc: 'mai', ao: '#4a3b30', co: 'vest', caVat: '#2f8fb0', kinh: true },
  shifu: { ten: '师傅', nen: '#fff0d0', da: 'ngam', toc: '#231d1f', truoc: 'gon', ao: '#3f6e9c', co: 'somi', mu: '#2f6db5', mieng: 'cuoi' },
  'wang-jiaoshou': { ten: '王教授', nen: '#ece6f5', toc: '#a7a29c', truoc: 'gon', ao: '#5a5568', co: 'vest', caVat: '#7a4a2a', kinh: true, gia: true, mieng: 'cuoi' },
  'hieu-truong': { ten: '校长', nen: '#e6edf2', toc: '#3a3330', truoc: 'gon', ao: '#2d4a3e', co: 'vest', caVat: '#c8412c', bac: true, gia: true },
  'wang-laoban': { ten: '王老板', nen: '#fdf0dc', toc: '#1e1918', truoc: 'rengoi', ao: '#7a2e2e', co: 'vest', caVat: '#f5b041', mieng: 'cuoi' },
  'tac-gia': { ten: '作者', nen: '#e8f0e4', toc: '#2a2022', sau: 'thang', truoc: 'ngoigiua', ao: '#4a7a6a', co: 'blouse', mi: true, kinh: '#7a4a2a' },
  // YCT
  mingming: { ten: '明明', nen: '#dff4ff', toc: '#1e1918', truoc: 'tre', ao: '#4aa3df', tre: true, mu: '#f5b041' },
  lele: { ten: '乐乐', nen: '#ffe6f0', toc: '#2a2022', bui2: true, truoc: 'bang', ao: '#ff8fb1', tre: true, mi: true, day: '#7fd1ae' },
  tiantian: { ten: '甜甜', nen: '#fff4cc', toc: '#3a2a22', sau: 'dai', truoc: 'mai', ao: '#ffb347', tre: true, mi: true, no: '#e05d9a', matCuoi: true },
  // Vai chung (khi sách không đặt tên)
  'vai-me': { ten: '妈妈', nen: '#ffe6d9', toc: '#2a2022', buiDinh: true, truoc: 'benu', ao: '#e58a6a', co: 'blouse', mi: true, khuyen: '#f6c453' },
  'vai-bo': { ten: '爸爸', nen: '#dde8f3', toc: '#221c1a', truoc: 'gon', ao: '#3f6e9c', co: 'somi', bac: true },
  'vai-con-trai': { ten: '儿子', nen: '#e5f6da', toc: '#1e1918', truoc: 'tre', xoay: true, ao: '#6cbf5a', tre: true },
  'vai-con-gai': { ten: '女儿', nen: '#ffe1ec', toc: '#2a2022', duoi: true, truoc: 'bang', ao: '#f9a03f', tre: true, mi: true, no: '#ff6f91' },
  'vai-co-giao': { ten: '老师', nen: '#efe6ff', toc: '#2a2022', sau: 'ngan', truoc: 'ngoigiua', ao: '#7a68c2', co: 'blouse', mi: true, kinh: '#7a4a2a' },
  'vai-thay-giao': { ten: '老师', nen: '#e6eef8', toc: '#221c1a', truoc: 'gon', ao: '#4a5568', co: 'vest', caVat: '#c8412c', kinh: true },
  'vai-ban-nam': { ten: '朋友', nen: '#d6eef2', toc: '#26201d', truoc: 'rengoi', ao: '#f5b041' },
  'vai-ban-nu': { ten: '朋友', nen: '#fde8d4', toc: '#3a2a22', duoi: true, truoc: 'benu', ao: '#4fb3a6', mi: true },
  'vai-phuc-vu': { ten: '服务员', nen: '#fff1d6', toc: '#231d1f', truoc: 'mai', ao: '#3b3444', co: 'tapde', co2: '#fff' },
  'vai-bac-si': { ten: '医生', nen: '#e0f4f1', toc: '#221c1a', truoc: 'gon', ao: '#ffffff', co: 'blouse-trang', kinh: true },
  'vai-ong': { ten: '爷爷', nen: '#efe8dc', toc: '#c9c4bd', truoc: 'hoi', ao: '#8b6b4a', co: 'somi', gia: true, rau: '#c9c4bd', mieng: 'cuoi', kinh: true },
  'vai-ba': { ten: '奶奶', nen: '#f6e6ef', toc: '#cfcac4', buiDinh: true, truoc: 'benu', ao: '#a86b8f', co: 'blouse', gia: true, mieng: 'cuoi' },
  'vai-ban-hang': { ten: '售货员', nen: '#e9f5e1', toc: '#2a2022', duoi: true, truoc: 'benu', ao: '#5aa469', co: 'tapde', co2: '#fff7d6', mi: true },
  'vai-hoc-sinh': { ten: '同学们', nen: '#fff3cf', nhom: true,
    a: { toc: '#1e1918', truoc: 'tre', xoay: true, ao: '#4aa3df', tre: true },
    b: { toc: '#2a2022', bui2: true, truoc: 'bang', ao: '#ff8fb1', tre: true, mi: true } },
};

const chon = process.argv.slice(2);
let n = 0;
Object.keys(NV).forEach((ma) => {
  if (chon.length && chon.indexOf(ma) < 0) return;
  if (CU.indexOf(ma) >= 0) throw new Error(ma + ' là mặt vẽ tay cũ — không ghi đè');
  const o = NV[ma];
  fs.writeFileSync(path.join(OUT, ma + '.svg'), o.nhom ? nhom(o) : mat(o));
  n++;
});
console.log('Đã vẽ ' + n + ' mặt vào public/images/nhan-vat/');
