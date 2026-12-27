'use strict';
// Loc chu hoc sinh tu dang len Bang tin (bang-tin-hs.js) — 2026-12-27. Nhieu em la tre nho nen chan han (khong che):
//   link / ten mien · email · so dien thoai (9–11 so, ke ca viet cach / cham / gach) · nick lien lac (zalo, fb, @ten, "kết bạn",
//   "ib", "inbox", "sđt"…) · tu tuc tieu tieng Viet + tieng Anh (danh sach nho).
// Tra ve '' neu duoc, hoac 1 cau nhac nhe nhang noi vi sao (hien ngay duoi o viet).
// Tu co dau de nham khi bo dau (vd "lồn" -> "lon" = "lớn", "buồi" -> "buoi" = "buổi") chi so tren chu CO DAU.

// bo dau tieng Viet: "Kết Bạn" -> "ket ban"
function boDau(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}
// tim cum tu nguyen tu (khong dinh chu cai / so 2 ben)
function coTu(chu, ds) {
  for (let i = 0; i < ds.length; i++) {
    const t = ds[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s*');
    if (new RegExp('(^|[^\\p{L}\\p{N}])' + t + '(?=$|[^\\p{L}\\p{N}])', 'u').test(chu)) return ds[i];
  }
  return '';
}

const TEN_MIEN = 'com|vn|net|org|io|me|ly|gl|co|info|xyz|link|site|online|app|tk|biz|edu|gov|top|club|shop|store|live|tv|cc|ru|cn|us|uk';
const RE_LINK = new RegExp('(https?:\\/\\/|www\\.|\\b[a-z0-9][a-z0-9-]{0,62}\\s*(\\.|\\(\\.\\)|\\[\\.\\]|\\bcham\\b|\\bdot\\b)\\s*(' + TEN_MIEN + ')\\b|\\b(bit\\.ly|tinyurl|t\\.me|wa\\.me|m\\.me|zalo\\.me|fb\\.com|fb\\.me))', 'i');
const RE_EMAIL = /[a-z0-9._%+-]+\s*(@|\(at\)|\[at\])\s*[a-z0-9.-]+\s*\.\s*[a-z]{2,}/i;
// 9+ chu so, cho phep cach / cham / gach / gach duoi giua cac so (vd 0912 345 678, 0912.345.678, +84 912-345-678)
const RE_SDT = /(\+\s*84|\b84|\b0)?(\d[\s.\-_,()]*){9,}/;
// nick / cach lien lac (so tren chu da bo dau)
const LIEN_LAC = ['zalo', 'zl', 'za lo', 'fb', 'facebook', 'face book', 'facebok', 'phây', 'fây', 'insta', 'instagram', 'telegram', 'tele', 'messenger',
  'mess', 'ib', 'inbox', 'in box', 'sdt', 'so dt', 'so dien thoai', 'nick', 'nik', 'ket ban', 'kb nhe', 'add friend', 'add fr',
  'lien he', 'lien lac', 'nhan tin rieng', 'nhan rieng', 'snapchat', 'discord', 'whatsapp', 'viber', 'wechat', 'weixin', 'line id', 'id zalo', 'call me'];
// tuc tieu: (a) so tren chu CO DAU (chu thuong) · (b) so tren chu bo dau (chi tu khong nham voi tu thuong)
const TUC_CO_DAU = ['địt', 'đụ', 'đéo', 'đếch', 'lồn', 'buồi', 'cặc', 'đĩ', 'vãi lồn', 'vãi l', 'mẹ mày', 'bố mày', 'con mẹ mày', 'óc chó', 'chó chết',
  'thằng chó', 'đồ chó', 'mất dạy', 'khốn nạn', 'súc vật', 'đồ ngu', 'thằng ngu', 'con ngu', 'ngu như bò', 'ngu như chó', 'câm mồm', 'cút đi', 'đần độn', 'thằng điên', 'con điên'];
const TUC_BO_DAU = ['dit me', 'ditme', 'dit mia', 'dit con', 'dit', 'du ma', 'du me', 'dume', 'duma', 'dmm', 'dcm', 'dkm', 'dm', 'dmcs', 'cmm', 'cmn', 'clgt',
  'vcl', 'vkl', 'vl', 'vcc', 'cc', 'cl', 'clm', 'ccc', 'lol', 'loz', 'deo me', 'me may', 'bo may', 'oc cho', 'thang cho', 'do cho', 'mat day', 'khon nan', 'suc vat',
  'do ngu', 'thang ngu', 'con ngu', 'cam mom', 'cut di',
  'fuck', 'fucking', 'fck', 'fuk', 'fk', 'f*ck', 'shit', 'bitch', 'bastard', 'asshole', 'dick', 'pussy', 'cunt', 'motherfucker', 'wtf', 'stfu', 'slut', 'whore',
  'nigger', 'nigga', 'retard', 'kill yourself', 'kys', 'damn you', 'sex', 'porn', 'xxx'];

function kiemChu(s) {
  const goc = String(s || '');
  const thuong = goc.toLowerCase();
  const bd = boDau(goc);
  if (RE_EMAIL.test(goc) || /@\s*[a-z0-9_.]{2,}/i.test(bd)) return 'Bảng tin không ghi email hay nick @… đâu em — để giữ an toàn cho các bạn nhỏ nhé.';
  if (RE_LINK.test(bd)) return 'Bảng tin không cho dán link hay tên trang web em nhé. Muốn chia sẻ bài học thì bấm nút 📘 Bài học.';
  const m = RE_SDT.exec(goc);
  if (m && m[0].replace(/\D/g, '').length >= 9 && m[0].replace(/\D/g, '').length <= 13) return 'Không ghi số điện thoại lên Bảng tin em nhé — số của em là bí mật, chỉ cho bố mẹ và cô thôi.';
  if (coTu(bd, LIEN_LAC)) return 'Bảng tin chỉ để khoe việc học thôi em — không rủ kết bạn, nhắn riêng hay ghi Zalo / Facebook nhé. Có gì cần thì hỏi cô.';
  if (coTu(thuong, TUC_CO_DAU) || coTu(bd, TUC_BO_DAU)) return 'Câu này có từ chưa hay lắm. Em viết lại nhẹ nhàng hơn nhé — các bạn nhỏ cũng đọc Bảng tin đấy 🌱';
  return '';
}

module.exports = { kiemChu, boDau };
