// "🔔 Thông báo" — Web Push len man hinh khoa cua dien thoai (2026-11-29, co giao chon: CHI thong bao tu dong
// + hoc sinh tu bat / tat, co gioi han moi ngay. KHONG co o de co soan va gui tin bat ky).
//
// 3 loai thong bao tu dong (moi loai co tat duoc cho ca web — tab 📚 Khóa học › 🔔 Thông báo o /admin):
//   'bai'  — Bai tap moi: co tao / sua buoi hoc o Khoa hoc (khoa-hoc.js) co bai tap MOI con han -> bao ca lop
//            (moi bai tap chi bao 1 lan: khoa chong lap 'bt:<id bai tap>'; nhieu bai trong 1 lan luu gop 1 tin).
//            Bai giao kieu cu (/api/admin/assignments trong server.js) cung bao.
//   'cham' — Bai da cham / co yeu cau lam lai (co cham tay o /api/admin/khoa-hoc/cham). May tu cham phieu thi KHONG bao.
//   'nhac' — Nhac hoc buoi toi (mac dinh 19:30 gio VN): em da bat thong bao ma hom nay chua hoc gi (sao hoc = 0).
//   'tu'   — 📖 3 tu vung moi ngay (mac dinh 07:00, co doi gio duoc; co giao yeu cau 2026-11-29): moi em 3 tu lay tu
//            chinh cac bai em dang hoc theo cap (baiOnCua: cap em chon > bai giao > bai da hoc; chua hoc bai nao = Bai 1 cua cap),
//            uu tien tu em hay sai, khong lap lai tu da gui (khoa 'tu:<chu>' — 60 ngay). Tin tu vung KHONG tinh vao gioi han 3 tin/ngay.
// Gioi han: toi da 3 tin / em / ngay (gio VN, moi loai cong chung). Gio yen lang 21:30–06:30:
//   nhac hoc bo qua; bai moi / da cham thi HOAN toi 06:30 (hang cho, qua 20 tieng chua gui duoc thi bo).
// Loi nhac xoay vong (2026-12-24, bao cao "Thiết kế giữ chân người học" muc 4): moi loai nhac (toi / giu chuoi /
//   nghi lau / email) co 12 mau cau than thien, KHONG trach moc; moi em khong bao gio nhan lai mau vua nhan
//   (nho vai mau gan nhat theo tung em: cai_dat_web 'mau:<uid>').
// 'chuoi' — 🔥 nhac giu chuoi buoi toi (GIO_CHUOI 20:45, truoc gio yen lang): em co chuoi tu 3 ngay, hom qua co hoc
//   (hoac the giu chuoi / sua chuoi giu hom qua) ma hom nay chua hoc. Em nhu vay KHONG nhan nhac 19:30 (1 tin thay vi 2),
//   va luon duoc DANH 1 trong 3 luot/ngay cho tin nay: tin bai moi / da cham thu 3 trong ngay se hoan sang sang mai.
// 'lich' — 📅 Mai có buổi học (2026-12-29): lop co lo trinh + lich hoc (thu trong tuan) -> 20:00 toi hom truoc bao ca lop
//   'Mai học buổi k/N: <noi dung>' (khoa-hoc.js o.lichNhacMai). Hoc sinh tat bang o "Bài tập mới" (PREF_CUA). Tinh vao gioi han 3 tin.
// Hoc sinh: bat o /khoa-hoc hoac muc "🔔 Bật thông báo" o thanh ben trang chu (public/js/thong-bao.js),
//   tat tung loai hoac "Tắt hết". Moi em co the bat tren nhieu may (toi da 8).
//
// Thu vien web-push (npm): thieu (Hostinger chua chay npm install) thi web van chay, chi tat thong bao.
// Khoa VAPID: tu tao lan dau, luu o may chu (bang cai_dat_web / DATA_DIR/cai_dat_web.json) — KHONG o trong ma nguon,
//   khong ghi log; chi khoa CONG KHAI duoc tra ra (GET /api/push/khoa).
// Bang MySQL: push_sub (may da bat) · push_pref (tuy chon cua em) · push_khoa (khoa chong gui lap) · push_log (tin da gui / hoan / bo).
// Local (khong DB): DATA_DIR/thong_bao.json.
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const vm = require('vm');

let webpush = null;
try { webpush = require('web-push'); } catch (e) { console.warn('Thong bao: chua cai thu vien web-push (npm install) — tam tat thong bao day.'); }

const SUBJECT = 'https://hihanchinese.online';
const MAX_NGAY = 3;              // tin / em / ngay
const MAX_MAY = 8;               // may / em
const YEN_TU = 21 * 60 + 30;     // 21:30
const YEN_DEN = 6 * 60 + 30;     // 06:30
// tin hoan qua 25 tieng chua gui duoc thi bo. Phai > 24h: tin bai moi / da cham hoan tu sang (de danh luot cho
// tin giu chuoi 🔥) chi gui duoc 06:30 sang hom sau — 20h cu se bo mat tin tao truoc 10:30.
const HOAN_MAX_MS = 25 * 3600e3;
const GIU_LOG_NGAY = 60;
const LOAI = ['bai', 'cham', 'nhac', 'tu'];
// Giu chan (2026-12-15): 'quay' = nhac em nghi lau (thay nhac buoi toi), 'tuan' = tong ket tuan sang thu Hai,
// 'mail' = email nhac quay lai (Brevo). Hoc sinh tat 'quay'/'tuan' bang chinh o "Nhắc học buổi tối" (PREF_CUA).
// 'chuc' (2026-12-27) = ban cung lop tang loi chuc tren Cay chuc Tet — toi da 1 tin / ngay / em, tat chung voi 'Nhắc học buổi tối'.
// 'nammoi' (2026-12-31, co yeu cau) = loi chuc mung nam moi dung 0 gio ngay 1/1 — ngoai le duy nhat cua gio yen lang
//   va gioi han 3 tin/ngay; 1 tin / em / nam; tat chung voi 'Nhắc học buổi tối'.
const LOAI_CFG = LOAI.concat(['quay', 'tuan', 'mail', 'chuoi', 'chuc', 'lich', 'nammoi']);
const PREF_CUA = { quay: 'nhac', tuan: 'nhac', chuoi: 'nhac', chuc: 'nhac', lich: 'bai', nammoi: 'nhac' };
const GIO_LICH = 20 * 60;          // nhac 'mai co buoi hoc': 20:00
const MAC_DINH_CFG = { bai: true, cham: true, nhac: true, tu: true, quay: true, tuan: true, mail: true, chuoi: true, chuc: true, lich: true, nammoi: true, gioNhac: '19:30', gioTu: '07:00' };
const GIO_CHUOI = 20 * 60 + 45;  // nhac giu chuoi: 20:45 (gio nhac toi muon hon thi theo gio do), truoc gio yen lang 21:30
const CHUOI_TU = 3;              // chuoi tu 3 ngay moi nhac giu chuoi
const NHO_MAU = 4;               // moi loai nho 4 mau gan nhat da gui cho em (khong lap lai)
const MOC_NGHI = [3, 7, 14, 30]; // nghi tu 3 ngay: chi nhac o cac moc nay (khong nhac moi toi nua)
const NGHI_MAX = 45;             // nghi qua 45 ngay: thoi nhac
const GIO_TUAN = 8 * 60;         // tong ket tuan: thu Hai 08:00
const GIO_MAIL = 10 * 60;        // email nhac quay lai: 10:00 moi ngay
const MAIL_TU = 7, MAIL_DEN = 30, MAIL_MAX_NGAY = 50; // em nghi 7–30 ngay, 1 email / 1 lan nghi, toi da 50 email / ngay
// 👋 Em nghi lau (moc 3 / 7 / 14 / 30 ngay) — x: { b: bai dang hoc { ten } | null }
const QUAY = [
  { title: '👋 Hi Hán nhớ em!', body: (x) => (x.b ? x.b.ten + ' đang chờ em' : 'Bài học của em đang chờ') + '. 5 phút thôi nhé!' },
  { title: '🌱 Quay lại nhẹ nhàng nhé', body: (x) => 'Bắt đầu bằng 1 phần nhỏ' + (x.b ? ' của ' + x.b.ten : '') + ' thôi.' },
  { title: '🏮 Hi Hán vẫn ở đây', body: () => 'Khi nào rảnh, em vào ôn 5 phút nhé — từ cũ sẽ nhớ lại nhanh thôi.' },
  { title: '💌 Gửi em một lời chào', body: (x) => '你好！Mở lại ' + (x.b ? x.b.ten : 'bài đang học') + ' một chút nhé.' },
  { title: '🍵 Một tách trà, vài từ tiếng Trung', body: () => 'Học lại 5 phút thôi, không cần vội.' },
  { title: '🌟 Mỗi lần quay lại đều đáng khen', body: (x) => 'Một bước nhỏ hôm nay là đủ' + (x.b ? ' — ' + x.b.ten : '') + '.' },
  { title: '🐼 Gấu trúc đang đợi em', body: () => 'Ôn nhanh 3 phút cho những từ em đã học nhé.' },
  { title: '📖 Trang sách vẫn mở', body: (x) => (x.b ? x.b.ten : 'Bài của em') + ' vẫn ở chỗ em dừng lại. Học tiếp 1 bước nhé!' },
  { title: '✨ 欢迎回来 · Chào em quay lại', body: () => 'Khởi động bằng 5 câu ôn thôi, dễ lắm.' },
  { title: '🎧 Nghe lại một câu nhé', body: () => 'Mở bài, nghe một câu tiếng Trung rồi đọc theo — 2 phút cũng được.' },
  { title: '🌸 好久不见 · Lâu rồi không gặp', body: () => 'Hi Hán giữ nguyên tiến độ cho em, vào học tiếp lúc nào cũng được.' },
  { title: '🧭 Bước tiếp theo đã sẵn sàng', body: (x) => (x.b ? x.b.ten : 'Bài tiếp theo') + ' — chỉ cần 5 phút.' },
];
const HAN1 = /[㐀-鿿]/;
const tron = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const GIO_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
// Chi gui toi may chu push that cua trinh duyet (khong de ai dang ky 1 dia chi bat ky roi bat may chu goi toi)
const ENDPOINT_RE = /^https:\/\/(fcm\.googleapis\.com|android\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+(\.[a-z0-9-]+)*\.push\.services\.mozilla\.com|[a-z0-9-]+(\.[a-z0-9-]+)*\.notify\.windows\.com|web\.push\.apple\.com|[a-z0-9-]+(\.[a-z0-9-]+)*\.push\.apple\.com)\/[^\s]+$/i;
const P256_RE = /^[A-Za-z0-9_-]{60,140}={0,2}$/;
const AUTH_RE = /^[A-Za-z0-9_-]{16,44}={0,2}$/;

const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const ngayNgan = (k) => { const d = new Date(k + 'T00:00:00Z'); return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
const cat = (s, n) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const diemDep = (x) => String(x).replace('.', ',');
const bam = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');

// Loi nhac buoi toi (xoay vong theo tung em, khong lap mau vua gui) — co chut tieng Trung. x: { b, n: chuoi }
const NHAC = [
  { title: '🌙 今天学习了吗？', body: () => 'Hôm nay mình học một chút nhé — 5 phút là đủ!' },
  { title: '🌙 加油！Jiāyóu!', body: () => 'Ôn vài từ trước khi nghỉ nào, chỉ 5 phút thôi.' },
  { title: '🌙 每天一点点 · Mỗi ngày một chút', body: (x) => (x.b ? x.b.ten + ' đang chờ em — mở một phần nhỏ thôi nhé!' : 'Một phần nhỏ thôi là hôm nay đã có 1 ngày học.') },
  { title: '🌙 你好！Nǐ hǎo!', body: () => 'Hi Hán nhớ em đó — vào ôn 5 phút rồi nghỉ nhé.' },
  { title: '🌙 学习时间到了 · Đến giờ học rồi', body: () => 'Một lượt ôn ngắn thôi, em làm được mà!' },
  { title: '📖 Một bước nhỏ thôi', body: (x) => (x.b ? 'Học tiếp ' + x.b.ten + ': chỉ 1 bước là xong việc hôm nay.' : 'Chỉ 1 bước bài học là xong việc hôm nay.') },
  { title: '🍵 Pha ấm trà, ôn 5 từ', body: () => 'Vừa nghỉ ngơi vừa ôn 5 từ — nhẹ nhàng mà nhớ lâu.' },
  { title: '🌟 慢慢来 · Từ từ mà chắc', body: () => 'Mỗi ngày vài phút, chữ Hán sẽ quen dần. Vào ôn chút nhé!' },
  { title: '🎧 Nghe một câu tiếng Trung', body: () => 'Mở bài, nghe một câu và đọc theo — 3 phút thôi.' },
  { title: '🏮 Tối nay học gì nhỉ?', body: (x) => (x.b ? 'Gợi ý: ' + x.b.ten + ', một phần ngắn thôi.' : 'Gợi ý: một lượt ôn từ ngắn, 3 phút thôi.') },
  { title: '✨ 积少成多 · Góp gió thành bão', body: () => 'Góp từng chút, lâu dần thành nhiều. Vào ôn 5 phút nhé!' },
  { title: '🐼 Gấu trúc nhắc nhẹ', body: () => 'Ôn 5 từ cùng Hi Hán trước khi đi ngủ nhé 🐼' },
  // 2026-12-27: tinh nang "moi moi ngay" (hop-qua.js, luot.js) — mo thang trang chu / trang Luot
  { title: '🎁 Hộp quà hôm nay đã mở chưa?', body: () => 'Mỗi ngày một hộp quà trên trang chủ — mở hộp rồi ôn 5 phút nhé!', url: '/#home' },
  { title: '🔥 Lướt Hán ngữ 3 phút', body: () => 'Vuốt vài thẻ từ chính bài em học — nhanh như lướt video!', url: '/luot' },
];
// 🔥 Nhac giu chuoi buoi toi (em co chuoi tu 3 ngay, hom nay chua hoc). x: { b, n: so ngay chuoi }
const CHUOI = [
  { title: (x) => '🔥 Chuỗi ' + x.n + ' ngày', body: () => 'Một bước nhỏ tối nay là chuỗi của em đi tiếp. 加油！' },
  { title: (x) => '🔥 ' + x.n + ' ngày liên tiếp rồi đó!', body: () => 'Giữ nhịp nhé: 1 lượt ôn 3 phút là đủ cho hôm nay.' },
  { title: (x) => '🌙 Giữ chuỗi ' + x.n + ' ngày nhé', body: (x) => (x.b ? '1 bước của ' + x.b.ten + ' là xong việc hôm nay.' : '1 bước bài học hoặc 1 lượt ôn là xong việc hôm nay.') },
  { title: () => '🏮 Đèn chuỗi vẫn sáng', body: (x) => 'Chuỗi ' + x.n + ' ngày đang chờ thêm 1 ngày nữa. Trả lời 5 câu thôi nhé!' },
  { title: (x) => '⭐ ' + x.n + ' ngày chăm chỉ', body: () => 'Thật đáng khen! Thêm 1 bước nhỏ trước 21:30 nhé.' },
  { title: () => '🔥 坚持就是胜利', body: (x) => 'Kiên trì là thắng — chuỗi ' + x.n + ' ngày chỉ cần 5 câu tối nay.' },
  { title: (x) => '🌱 Ngày thứ ' + (x.n + 1) + ' đang đợi em', body: (x) => 'Trả lời 5 câu là hôm nay thành ngày thứ ' + (x.n + 1) + '.' },
  { title: () => '🎯 Vẫn kịp giữ chuỗi', body: (x) => 'Một lượt ôn ngắn trước giờ nghỉ là chuỗi ' + x.n + ' ngày đi tiếp.' },
  { title: () => '🔥 Chuỗi đẹp quá!', body: (x) => x.n + ' ngày liền rồi — mình làm thêm 1 bước nhỏ nhé.' },
  { title: () => '🐉 一天一步 · Mỗi ngày một bước', body: (x) => 'Bước của hôm nay: ' + (x.b ? x.b.ten : 'ôn nhanh 3 phút') + '.' },
  { title: () => '💪 Em làm được mà', body: (x) => 'Chuỗi ' + x.n + ' ngày là công sức của em — 3 phút tối nay để giữ tiếp nhé.' },
  { title: () => '🌙 Trước khi ngủ', body: (x) => 'Ôn 5 từ để ngày thứ ' + (x.n + 1) + ' trọn vẹn nhé.' },
];
// ✉️ Email "Hi Hán nhớ em" (em nghi 7–30 ngay). x: { b }
const MAIL = [
  { tieuDe: 'Hi Hán nhớ em — học tiếp 5 phút nhé', dong1: (x) => (x.b ? x.b.ten + ' vẫn đang chờ em.' : 'Bài học của em vẫn đang chờ.'), dong2: () => 'Chỉ cần 5 phút mỗi ngày là từ vựng không bị quên — em mở lại một phần nhỏ thôi nhé!' },
  { tieuDe: '你好！Hi Hán gửi em lời chào', dong1: () => 'Lâu rồi không gặp, Hi Hán vẫn giữ nguyên tiến độ của em.', dong2: () => 'Khi rảnh, em mở lại một phần nhỏ — vài phút thôi là nhớ lại ngay.' },
  { tieuDe: 'Một bước nhỏ để quay lại tiếng Trung', dong1: (x) => (x.b ? 'Bước tiếp theo của em: ' + x.b.ten + '.' : 'Bước tiếp theo của em đã sẵn sàng.'), dong2: () => 'Không cần học nhiều — 1 bước nhỏ hôm nay là đủ.' },
  { tieuDe: 'Ôn 5 phút cùng Hi Hán nhé', dong1: () => 'Từ cũ quay lại nhanh lắm nếu mình ôn một chút.', dong2: () => 'Một lượt ôn 3–5 phút là em đã bắt đầu lại rồi.' },
  { tieuDe: 'Bài học của em vẫn ở đây', dong1: (x) => (x.b ? x.b.ten : 'Bài của em') + ' vẫn ở đúng chỗ em dừng lại.', dong2: () => 'Mở lại và làm tiếp 1 phần thôi nhé.' },
  { tieuDe: '好久不见 — lâu rồi không gặp em', dong1: () => 'Hi Hán mong được học cùng em tiếp.', dong2: () => 'Mỗi ngày một chút, tiếng Trung sẽ tiến bộ dần.' },
  { tieuDe: 'Mỗi lần quay lại đều đáng khen', dong1: () => 'Bắt đầu lại lúc nào cũng được — hôm nay cũng là một ngày đẹp để học.', dong2: (x) => (x.b ? 'Gợi ý: học tiếp ' + x.b.ten + ', một phần ngắn thôi.' : 'Gợi ý: một lượt ôn từ ngắn, 3 phút thôi.') },
  { tieuDe: 'Một tách trà và vài từ tiếng Trung?', dong1: () => 'Pha một tách trà rồi ôn vài từ cùng Hi Hán nhé.', dong2: () => 'Nhẹ nhàng thôi, 5 phút là đủ.' },
  { tieuDe: 'Hi Hán giữ chỗ cho em', dong1: () => 'Tiến độ, sổ từ và bài đang học của em vẫn được lưu đầy đủ.', dong2: () => 'Em vào là học tiếp được ngay.' },
  { tieuDe: 'Học lại tiếng Trung — dễ hơn em nghĩ', dong1: () => 'Chỉ cần mở lại một bài quen thuộc.', dong2: () => 'Một bước nhỏ hôm nay, mai sẽ dễ hơn nữa. 加油！' },
  { tieuDe: 'Từ vựng của em đang chờ được ôn', dong1: () => 'Vài từ em từng học đã đến lúc ôn lại — ôn bây giờ là nhớ lâu hơn.', dong2: () => 'Một lượt ôn ngắn thôi, 3 phút là xong.' },
  { tieuDe: 'Chào em, học cùng Hi Hán một chút nhé', dong1: (x) => (x.b ? 'Hôm nay thử mở lại ' + x.b.ten + ' xem sao.' : 'Hôm nay thử mở lại bài em đang học xem sao.'), dong2: () => 'Học ít mà đều quan trọng hơn học nhiều một lần. 慢慢来！' },
];

// "Ten may" ngan gon tu User-Agent (khong luu ca chuoi)
function tenMay(ua) {
  ua = String(ua || '');
  const hdh = /iPhone/i.test(ua) ? 'iPhone' : /iPad/i.test(ua) ? 'iPad' : /Android/i.test(ua) ? 'Android' : /Windows/i.test(ua) ? 'Windows' : /Mac OS X|Macintosh/i.test(ua) ? 'Mac' : /Linux/i.test(ua) ? 'Linux' : 'Máy khác';
  const tdd = /SamsungBrowser/i.test(ua) ? 'Samsung' : /Edg\//i.test(ua) ? 'Edge' : /OPR\/|Opera/i.test(ua) ? 'Opera' : /Firefox|FxiOS/i.test(ua) ? 'Firefox'
    : /CriOS|Chrome/i.test(ua) ? 'Chrome' : /Safari/i.test(ua) ? 'Safari' : '';
  return (hdh + (tdd ? ' · ' + tdd : '')).slice(0, 40);
}

module.exports = function (app, o) {
  const FILE = path.join(o.DATA_DIR, 'thong_bao.json');
  const KV_FILE = path.join(o.DATA_DIR, 'cai_dat_web.json'); // dung chung voi tts-azure.js (moi tinh nang 1 khoa rieng)
  const bayGio = () => (o.bayGio ? o.bayGio() : Date.now()); // o.bayGio: chi de chay thu (gia lap gio)
  const homNay = () => o.vnDayKey(bayGio());
  const phutVN = (ms) => Math.floor((((ms == null ? bayGio() : ms) + o.VN_OFFSET_MS) % 864e5) / 6e4);
  const gioYen = (ms) => { const m = phutVN(ms); return m >= YEN_TU || m < YEN_DEN; };

  let cfg = Object.assign({}, MAC_DINH_CFG);
  let vapid = null; // { publicKey, privateKey } — chi giu trong bo nho
  let sanSang = null;
  const bat = () => !!(webpush && vapid);

  /* ═════════════════ luu tru ═════════════════ */
  async function docKv(k) {
    if (!o.USE_DB) return (o.readJsonFile(KV_FILE) || {})[k] || null;
    const [rows] = await o.db().query('SELECT data FROM cai_dat_web WHERE k = ?', [k]);
    if (!rows.length) return null;
    try { return JSON.parse(rows[0].data); } catch (e) { return null; }
  }
  async function ghiKv(k, v) {
    if (!o.USE_DB) { const all = o.readJsonFile(KV_FILE) || {}; all[k] = v; o.writeJsonFile(KV_FILE, all); return; }
    await o.db().query('INSERT INTO cai_dat_web (k, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_ms=VALUES(updated_ms)',
      [k, JSON.stringify(v), Date.now()]);
  }
  // Mau loi nhac xoay vong: chon ngau nhien 1 mau KHONG nam trong NHO_MAU mau gan nhat em da nhan (cung loai),
  // ghi lai truoc khi gui. Luu cai_dat_web 'mau:<uid>' = { nhac: [chi so...], chuoi: [...], quay: [...], mail: [...] }
  async function chonMau(uid, loai, soMau) {
    const k = 'mau:' + uid;
    const da = (await docKv(k)) || {};
    const gan = Array.isArray(da[loai]) ? da[loai].filter((i) => Number.isInteger(i) && i >= 0 && i < soMau) : [];
    const tranh = gan.slice(-Math.min(NHO_MAU, soMau - 1));
    const con = [];
    for (let i = 0; i < soMau; i++) if (tranh.indexOf(i) < 0) con.push(i);
    const chon = con.length ? con[Math.floor(Math.random() * con.length)] : 0;
    da[loai] = gan.concat([chon]).slice(-NHO_MAU);
    await ghiKv(k, da);
    return chon;
  }
  function chuanCfg(c) {
    c = c || {};
    const x = {};
    LOAI_CFG.forEach((l) => { x[l] = c[l] == null ? MAC_DINH_CFG[l] : !!c[l]; });
    x.gioNhac = GIO_RE.test(String(c.gioNhac || '')) && gioNhacHopLe(c.gioNhac) ? c.gioNhac : MAC_DINH_CFG.gioNhac;
    x.gioTu = GIO_RE.test(String(c.gioTu || '')) && gioNhacHopLe(c.gioTu) ? c.gioTu : MAC_DINH_CFG.gioTu;
    return x;
  }
  // Gio nhac phai ngoai gio yen lang: 06:30 – 21:15
  function gioNhacHopLe(s) {
    const m = GIO_RE.exec(String(s || ''));
    if (!m) return false;
    const p = Number(m[1]) * 60 + Number(m[2]);
    return p >= YEN_DEN && p <= YEN_TU - 15;
  }

  async function taoBang() {
    if (!o.USE_DB) return;
    const db = o.db();
    await db.query('CREATE TABLE IF NOT EXISTS cai_dat_web (k VARCHAR(80) PRIMARY KEY, data MEDIUMTEXT NOT NULL, updated_ms BIGINT NOT NULL)');
    await db.query(
      'CREATE TABLE IF NOT EXISTS push_sub (' +
        'ep_hash CHAR(64) PRIMARY KEY, user_id VARCHAR(36) NOT NULL, endpoint TEXT NOT NULL, p256dh VARCHAR(200) NOT NULL, auth VARCHAR(64) NOT NULL, ' +
        'ua VARCHAR(40) NULL, created_ms BIGINT NOT NULL, last_ok_ms BIGINT NOT NULL DEFAULT 0, fail_count INT NOT NULL DEFAULT 0, INDEX idx_user (user_id)' +
      ')'
    );
    await db.query(
      'CREATE TABLE IF NOT EXISTS push_pref (' +
        'user_id VARCHAR(36) PRIMARY KEY, bai TINYINT NOT NULL DEFAULT 1, cham TINYINT NOT NULL DEFAULT 1, nhac TINYINT NOT NULL DEFAULT 1, tu TINYINT NOT NULL DEFAULT 1, updated_ms BIGINT NOT NULL' +
      ')'
    );
    // bang tao truoc 2026-11-29 chua co cot tu (3 tu vung moi ngay) — em da bat thong bao thi mac dinh nhan
    try { await db.query('ALTER TABLE push_pref ADD COLUMN tu TINYINT NOT NULL DEFAULT 1'); } catch (e) { /* da co cot */ }
    await db.query(
      'CREATE TABLE IF NOT EXISTS push_khoa (' +
        'user_id VARCHAR(36) NOT NULL, khoa VARCHAR(80) NOT NULL, created_ms BIGINT NOT NULL, PRIMARY KEY (user_id, khoa), INDEX idx_tg (created_ms)' +
      ')'
    );
    await db.query(
      'CREATE TABLE IF NOT EXISTS push_log (' +
        'id BIGINT AUTO_INCREMENT PRIMARY KEY, user_id VARCHAR(36) NOT NULL, loai VARCHAR(8) NOT NULL, gom VARCHAR(80) NULL, day CHAR(10) NOT NULL, ' +
        "tt VARCHAR(6) NOT NULL, created_ms BIGINT NOT NULL, sent_ms BIGINT NOT NULL DEFAULT 0, ok_may INT NOT NULL DEFAULT 0, loi_may INT NOT NULL DEFAULT 0, " +
        'payload TEXT NULL, INDEX idx_user_day (user_id, day), INDEX idx_day (day), INDEX idx_tt (tt)' +
      ')'
    );
  }

  // Chuan bi 1 lan: bang + cai dat + khoa VAPID (tu tao lan dau)
  function chuanBi() {
    if (!sanSang) {
      sanSang = (async () => {
        await taoBang();
        cfg = chuanCfg(await docKv('push-cfg'));
        if (!webpush) return;
        let k = await docKv('push-vapid');
        if (!k || !k.publicKey || !k.privateKey) {
          k = webpush.generateVAPIDKeys();
          await ghiKv('push-vapid', { publicKey: k.publicKey, privateKey: k.privateKey, created: Date.now() });
          console.log('Thong bao: da tao khoa VAPID moi (luu o may chu).');
        }
        vapid = { publicKey: k.publicKey, privateKey: k.privateKey };
      })().catch((e) => { sanSang = null; throw e; });
    }
    return sanSang;
  }

  // --- ban JSON (may thu) ---
  function docFile() {
    const d = o.readJsonFile(FILE) || {};
    return { sub: d.sub || {}, pref: d.pref || {}, khoa: d.khoa || {}, log: d.log || [], soLog: d.soLog || 0 };
  }
  function ghiFile(d) { o.writeJsonFile(FILE, d); }

  const subTuDong = (r) => ({ hash: r.ep_hash, uid: r.user_id, endpoint: r.endpoint, p256dh: r.p256dh, auth: r.auth, ua: r.ua || '',
    tao: Number(r.created_ms), okLuc: Number(r.last_ok_ms), loi: Number(r.fail_count) });
  async function subCua(uid) {
    if (!o.USE_DB) return Object.values(docFile().sub).filter((s) => s.uid === uid).sort((a, b) => a.tao - b.tao);
    const [rows] = await o.db().query('SELECT * FROM push_sub WHERE user_id = ? ORDER BY created_ms', [uid]);
    return rows.map(subTuDong);
  }
  // Ai co may da bat: { uid: so may }
  async function nguoiCoMay() {
    const out = {};
    if (!o.USE_DB) { Object.values(docFile().sub).forEach((s) => { out[s.uid] = (out[s.uid] || 0) + 1; }); return out; }
    const [rows] = await o.db().query('SELECT user_id, COUNT(*) AS n FROM push_sub GROUP BY user_id');
    rows.forEach((r) => { out[r.user_id] = Number(r.n); });
    return out;
  }
  async function luuSub(s) {
    if (!o.USE_DB) { const d = docFile(); d.sub[s.hash] = s; ghiFile(d); return; }
    await o.db().query(
      'INSERT INTO push_sub (ep_hash, user_id, endpoint, p256dh, auth, ua, created_ms, last_ok_ms, fail_count) VALUES (?,?,?,?,?,?,?,?,?) ' +
        'ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), p256dh = VALUES(p256dh), auth = VALUES(auth), ua = VALUES(ua), fail_count = 0',
      [s.hash, s.uid, s.endpoint, s.p256dh, s.auth, s.ua, s.tao, s.okLuc || 0, 0]
    );
  }
  async function xoaSub(loc) { // { hash } | { uid } | { uid, hash }
    if (!o.USE_DB) {
      const d = docFile();
      Object.keys(d.sub).forEach((h) => { const s = d.sub[h]; if ((loc.hash ? h === loc.hash : true) && (loc.uid ? s.uid === loc.uid : true)) delete d.sub[h]; });
      ghiFile(d);
      return;
    }
    const w = [], p = [];
    if (loc.hash) { w.push('ep_hash = ?'); p.push(loc.hash); }
    if (loc.uid) { w.push('user_id = ?'); p.push(loc.uid); }
    if (!w.length) return;
    await o.db().query('DELETE FROM push_sub WHERE ' + w.join(' AND '), p);
  }
  async function ketQuaSub(hash, ok) {
    const now = Date.now();
    if (!o.USE_DB) {
      const d = docFile(); const s = d.sub[hash]; if (!s) return 0;
      if (ok) { s.okLuc = now; s.loi = 0; } else s.loi = (s.loi || 0) + 1;
      ghiFile(d); return s.loi;
    }
    if (ok) { await o.db().query('UPDATE push_sub SET last_ok_ms = ?, fail_count = 0 WHERE ep_hash = ?', [now, hash]); return 0; }
    await o.db().query('UPDATE push_sub SET fail_count = fail_count + 1 WHERE ep_hash = ?', [hash]);
    const [r] = await o.db().query('SELECT fail_count FROM push_sub WHERE ep_hash = ?', [hash]);
    return r.length ? Number(r[0].fail_count) : 0;
  }

  const prefMacDinh = () => ({ bai: true, cham: true, nhac: true, tu: true });
  async function prefCua(uid) {
    if (!o.USE_DB) return Object.assign(prefMacDinh(), docFile().pref[uid] || {});
    const [rows] = await o.db().query('SELECT bai, cham, nhac, tu FROM push_pref WHERE user_id = ?', [uid]);
    return rows.length ? { bai: !!rows[0].bai, cham: !!rows[0].cham, nhac: !!rows[0].nhac, tu: rows[0].tu == null ? true : !!rows[0].tu } : prefMacDinh();
  }
  async function luuPref(uid, p) {
    if (!o.USE_DB) { const d = docFile(); d.pref[uid] = { bai: !!p.bai, cham: !!p.cham, nhac: !!p.nhac, tu: !!p.tu }; ghiFile(d); return; }
    await o.db().query('INSERT INTO push_pref (user_id, bai, cham, nhac, tu, updated_ms) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE bai=VALUES(bai), cham=VALUES(cham), nhac=VALUES(nhac), tu=VALUES(tu), updated_ms=VALUES(updated_ms)',
      [uid, p.bai ? 1 : 0, p.cham ? 1 : 0, p.nhac ? 1 : 0, p.tu ? 1 : 0, Date.now()]);
  }
  // Tu vung da gui cho em: { chu: luc gui } (khoa 'tu:<chu>' trong push_khoa, tu xoa sau 60 ngay)
  async function tuDaGui(uid) {
    const out = {};
    if (!o.USE_DB) {
      const d = docFile(), p = uid + '|tu:';
      Object.keys(d.khoa).forEach((k) => { if (k.indexOf(p) === 0) out[k.slice(p.length)] = d.khoa[k]; });
      return out;
    }
    const [rows] = await o.db().query("SELECT khoa, created_ms FROM push_khoa WHERE user_id = ? AND khoa LIKE 'tu:%'", [uid]);
    rows.forEach((r) => { out[String(r.khoa).slice(3)] = Number(r.created_ms); });
    return out;
  }
  async function ghiTuDaGui(uid, chu) {
    const khoa = ('tu:' + chu).slice(0, 80);
    if (!o.USE_DB) { const d = docFile(); d.khoa[uid + '|' + khoa] = bayGio(); ghiFile(d); return; }
    await o.db().query('INSERT INTO push_khoa (user_id, khoa, created_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE created_ms = VALUES(created_ms)', [uid, khoa, bayGio()]);
  }

  // Khoa da co chua (chi doc, khong ghi)
  async function coKhoa(uid, khoa) {
    if (!o.USE_DB) return !!docFile().khoa[uid + '|' + khoa];
    const [r] = await o.db().query('SELECT 1 FROM push_khoa WHERE user_id = ? AND khoa = ? LIMIT 1', [uid, khoa]);
    return r.length > 0;
  }
  // Khoa chong gui lap: true neu khoa nay MOI (chua tung gui cho em nay)
  async function giuKhoa(uid, khoa) {
    if (!o.USE_DB) {
      const d = docFile(); const k = uid + '|' + khoa;
      if (d.khoa[k]) return false;
      d.khoa[k] = bayGio(); ghiFile(d); return true;
    }
    const [r] = await o.db().query('INSERT IGNORE INTO push_khoa (user_id, khoa, created_ms) VALUES (?,?,?)', [uid, khoa, bayGio()]);
    return (r.affectedRows || 0) > 0;
  }

  // Nhat ky tin: { id, uid, loai, gom, day, tt: 'cho' (hoan) | 'gui' | 'loi' (moi may deu loi) | 'bo' (qua gioi han / het han), tao, gui, ok, loi, payload }
  async function themLog(r) {
    if (!o.USE_DB) {
      const d = docFile(); d.soLog += 1; r.id = d.soLog; d.log.push(r);
      if (d.log.length > 20000) d.log = d.log.slice(-15000);
      ghiFile(d); return r.id;
    }
    const [x] = await o.db().query('INSERT INTO push_log (user_id, loai, gom, day, tt, created_ms, sent_ms, ok_may, loi_may, payload) VALUES (?,?,?,?,?,?,?,?,?,?)',
      [r.uid, r.loai, r.gom || null, r.day, r.tt, r.tao, r.gui || 0, r.ok || 0, r.loi || 0, r.payload ? JSON.stringify(r.payload) : null]);
    return x.insertId;
  }
  async function suaLog(id, f) {
    if (!o.USE_DB) { const d = docFile(); const r = d.log.find((x) => x.id === id); if (r) { Object.assign(r, f); if (f.tt !== 'cho') delete r.payload; } ghiFile(d); return; }
    await o.db().query('UPDATE push_log SET tt = ?, day = ?, sent_ms = ?, ok_may = ?, loi_may = ?, payload = NULL WHERE id = ?', [f.tt, f.day, f.gui || 0, f.ok || 0, f.loi || 0, id]);
  }
  async function demGuiNgay(uid, day) {
    if (!o.USE_DB) return docFile().log.filter((r) => r.uid === uid && r.day === day && r.tt === 'gui' && r.loai !== 'tu').length;
    const [r] = await o.db().query("SELECT COUNT(*) AS n FROM push_log WHERE user_id = ? AND day = ? AND tt = 'gui' AND loai <> 'tu'", [uid, day]);
    return Number(r[0].n) || 0;
  }
  async function dsCho() {
    if (!o.USE_DB) return docFile().log.filter((r) => r.tt === 'cho').sort((a, b) => a.tao - b.tao);
    const [rows] = await o.db().query("SELECT * FROM push_log WHERE tt = 'cho' ORDER BY created_ms LIMIT 2000");
    return rows.map((r) => { let p = null; try { p = JSON.parse(r.payload); } catch (e) { p = null; } return { id: Number(r.id), uid: r.user_id, loai: r.loai, gom: r.gom, tao: Number(r.created_ms), payload: p }; });
  }
  async function boChoGom(uid, gom) { // tin hoan cung "nhom" (vd cung 1 bai duoc cham lai) -> bo tin cu, giu tin moi nhat
    if (!o.USE_DB) { const d = docFile(); d.log.forEach((r) => { if (r.tt === 'cho' && r.uid === uid && r.gom === gom) { r.tt = 'bo'; delete r.payload; } }); ghiFile(d); return; }
    await o.db().query("UPDATE push_log SET tt = 'bo', payload = NULL WHERE tt = 'cho' AND user_id = ? AND gom = ?", [uid, gom]);
  }
  async function donCu() {
    const moc = bayGio() - GIU_LOG_NGAY * 864e5;
    const ngayMoc = o.vnDayKey(moc);
    if (!o.USE_DB) {
      const d = docFile();
      d.log = d.log.filter((r) => r.day >= ngayMoc);
      Object.keys(d.khoa).forEach((k) => { if (d.khoa[k] < moc) delete d.khoa[k]; });
      ghiFile(d); return;
    }
    await o.db().query('DELETE FROM push_log WHERE day < ?', [ngayMoc]);
    await o.db().query('DELETE FROM push_khoa WHERE created_ms < ?', [moc]);
  }

  /* ═════════════════ gui ═════════════════ */
  // Gui 1 tin toi moi may cua 1 em. 404/410 = may da huy dang ky -> xoa; loi khac 5 lan lien tiep cung xoa.
  async function guiMay(s, payload, ttl) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), {
        TTL: ttl, timeout: 10000, vapidDetails: { subject: SUBJECT, publicKey: vapid.publicKey, privateKey: vapid.privateKey },
      });
      await ketQuaSub(s.hash, true);
      return true;
    } catch (e) {
      const code = Number(e && e.statusCode) || 0;
      if (code === 404 || code === 410) await xoaSub({ hash: s.hash });
      else {
        const n = await ketQuaSub(s.hash, false);
        if (n >= 5) await xoaSub({ hash: s.hash });
        console.warn('Thong bao: gui loi (' + (code || (e && e.code) || 'mang') + ')');
      }
      return false;
    }
  }

  // Loai tin con duoc gui cho em nay khong (co tat ca web / em tat loai nay)
  async function duocGui(uid, loai) {
    if (!bat() || !cfg[loai]) return false;
    return !!(await prefCua(uid))[PREF_CUA[loai] || loai];
  }

  // msg: { loai, gom, title, body, tag, url, ttl }. Tra ve: 'gui' | 'loi' | 'hoan' | 'gioi-han' | 'yen' | 'tat' | 'khong-may'
  async function guiChoEm(uid, msg, choId) {
    if (!(await duocGui(uid, msg.loai))) { if (choId) await suaLog(choId, { tt: 'bo', day: homNay() }); return 'tat'; }
    const may = await subCua(uid);
    if (!may.length) { if (choId) await suaLog(choId, { tt: 'bo', day: homNay() }); return 'khong-may'; }
    const now = bayGio(), day = homNay();
    const payload = { title: msg.title, body: msg.body, tag: msg.tag, url: msg.url, ttl: msg.ttl };
    if (gioYen(now)) {
      if (msg.loai === 'nhac' || msg.loai === 'quay' || msg.loai === 'chuoi' || choId) return 'yen';
      if (msg.gom) await boChoGom(uid, msg.gom);
      await themLog({ uid, loai: msg.loai, gom: msg.gom || null, day, tt: 'cho', tao: now, payload });
      return 'hoan';
    }
    const daGui = msg.loai === 'tu' ? 0 : await demGuiNgay(uid, day);
    const coTheHoan = msg.loai === 'bai' || msg.loai === 'cham';
    // Tin bai moi / da cham bi hoan HOM NAY (de danh luot cho tin giu chuoi) ma het luot: doi sang sang mai, khong bo
    if (daGui >= MAX_NGAY && choId && coTheHoan && msg.taoCho && o.vnDayKey(msg.taoCho) === day) return 'yen';
    if (daGui >= MAX_NGAY) {
      if (choId) await suaLog(choId, { tt: 'bo', day }); else await themLog({ uid, loai: msg.loai, gom: msg.gom || null, day, tt: 'bo', tao: now });
      return 'gioi-han';
    }
    // Danh 1 trong 3 luot cho tin 🔥 giu chuoi buoi toi: tin thu 3 cua em dang can giu chuoi -> bai moi / da cham hoan sang sang mai
    if (daGui === MAX_NGAY - 1 && msg.loai !== 'chuoi' && msg.loai !== 'tu' && (await canDanhCho(uid, day))) {
      if (coTheHoan) {
        if (choId) return 'yen';
        if (msg.gom) await boChoGom(uid, msg.gom);
        await themLog({ uid, loai: msg.loai, gom: msg.gom || null, day, tt: 'cho', tao: now, payload });
        return 'hoan';
      }
      if (choId) await suaLog(choId, { tt: 'bo', day }); else await themLog({ uid, loai: msg.loai, gom: msg.gom || null, day, tt: 'bo', tao: now });
      return 'gioi-han';
    }
    const kq = await Promise.all(may.map((s) => guiMay(s, { title: payload.title, body: payload.body, tag: payload.tag, url: payload.url }, payload.ttl || 86400)));
    const ok = kq.filter(Boolean).length;
    const f = { tt: ok ? 'gui' : 'loi', day, gui: bayGio(), ok, loi: kq.length - ok };
    if (choId) await suaLog(choId, f); else await themLog(Object.assign({ uid, loai: msg.loai, gom: msg.gom || null, tao: now }, f));
    return f.tt;
  }

  // Hang cho (tin hoan trong gio yen lang): gui khi het gio yen lang; qua 20 tieng thi bo
  async function guiHangCho() {
    if (gioYen()) return 0;
    let n = 0;
    for (const r of await dsCho()) {
      if (!r.payload || bayGio() - r.tao > HOAN_MAX_MS) { await suaLog(r.id, { tt: 'bo', day: homNay() }); continue; }
      const kq = await guiChoEm(r.uid, Object.assign({ loai: r.loai, gom: r.gom, taoCho: r.tao }, r.payload), r.id);
      if (kq === 'gui') n++;
    }
    return n;
  }

  // 🔔 Hop thu trong web (hop-thu.js): luu tin cho MOI em — khong phu thuoc may / tuy chon thong bao day
  function hop(uid, x) { if (o.hopThu) o.hopThu.them(uid, x).catch(() => {}); }

  /* ═════════════════ 3 loai tin tu dong ═════════════════ */
  // Bai tap moi cho 1 lop. items: [{ id, ten, han }] (chi bai MOI; han da qua thi bo). Tra ve so em duoc bao.
  async function baiMoi(lopId, items, url) {
    try {
      if (o.hopThu) {
        const hn0 = homNay();
        const con0 = (items || []).filter((it) => it && it.id && (!it.han || it.han >= hn0));
        if (con0.length) {
          const st0 = await o.loadClassState();
          const ids0 = Object.keys(st0.members).filter((u) => st0.members[u].classId === lopId);
          for (const it of con0) {
            await o.hopThu.themNhieu(ids0, { khoa: 'bt:' + it.id, loai: 'bai', t: '📚 Cô vừa giao bài tập mới', b: cat(it.ten, 110) + (it.han ? ' · hạn ' + ngayNgan(it.han) : ''), u: url || '/khoa-hoc' });
          }
        }
      }
      await chuanBi();
      if (!bat() || !cfg.bai) return 0;
      const hn = homNay();
      const con = (items || []).filter((it) => it && it.id && (!it.han || it.han >= hn));
      if (!con.length) return 0;
      const st = await o.loadClassState();
      const ids = Object.keys(st.members).filter((u) => st.members[u].classId === lopId);
      const coMay = await nguoiCoMay();
      let n = 0;
      for (const uid of ids) {
        if (!coMay[uid] || !(await duocGui(uid, 'bai'))) continue;
        const moi = [];
        for (const it of con) if (await giuKhoa(uid, 'bt:' + it.id)) moi.push(it);
        if (!moi.length) continue;
        const han = moi.map((it) => it.han).filter(Boolean).sort()[0];
        const body = (moi.length === 1 ? 'Cô vừa giao: ' + cat(moi[0].ten, 90) : 'Cô vừa giao ' + moi.length + ' bài: ' + cat(moi.map((it) => it.ten).join(' · '), 100)) +
          (han ? ' · hạn ' + ngayNgan(han) : '');
        const kq = await guiChoEm(uid, { loai: 'bai', title: '📚 Bài tập mới', body, tag: 'bai-moi', url: url || '/khoa-hoc', ttl: 86400 });
        if (kq === 'gui' || kq === 'hoan') n++;
      }
      return n;
    } catch (e) { console.error('Thong bao: bao bai tap moi loi —', e.message); return 0; }
  }

  // Co cham tay / yeu cau lam lai 1 bai cua 1 em. x: { bt, ten, tt: 'cham' | 'lam-lai', diem, nx }
  async function daCham(uid, x) {
    try {
      if (x && x.bt) {
        const ll = x.tt === 'lam-lai';
        hop(uid, ll ? { khoa: 'cham:' + x.bt + ':ll:' + bam(x.nx || '').slice(0, 8), loai: 'cham', t: '✏️ Cô yêu cầu làm lại', b: cat(x.ten, 70) + (x.nx ? ' — ' + cat(x.nx, 150) : ''), u: '/khoa-hoc' }
          : { khoa: 'cham:' + x.bt + ':' + String(x.diem), loai: 'cham', t: '✅ Bài đã chấm: ' + diemDep(x.diem) + '/10', b: cat(x.ten, 110) + (x.nx ? ' — ' + cat(x.nx, 150) : ''), u: '/khoa-hoc' });
      }
      await chuanBi();
      if (!bat() || !cfg.cham || !x || !x.bt) return 'tat';
      const lamLai = x.tt === 'lam-lai';
      const khoa = 'cham:' + x.bt + ':' + (lamLai ? 'll:' + bam(x.nx || '').slice(0, 8) : String(x.diem)) + ':' + homNay();
      if (!(await duocGui(uid, 'cham')) || !(await subCua(uid)).length) return 'tat';
      if (!(await giuKhoa(uid, khoa))) return 'trung';
      const msg = lamLai
        ? { title: '✏️ Cô yêu cầu làm lại', body: cat(x.ten, 70) + (x.nx ? ' — ' + cat(x.nx, 80) : '') }
        : { title: '✅ Bài đã chấm: ' + diemDep(x.diem) + '/10', body: cat(x.ten, 110) };
      return await guiChoEm(uid, Object.assign(msg, { loai: 'cham', gom: 'cham:' + x.bt, tag: 'cham-' + x.bt, url: '/khoa-hoc', ttl: 86400 }));
    } catch (e) { console.error('Thong bao: bao bai da cham loi —', e.message); return 'loi'; }
  }

  // Co tra loi cau hoi em hoi trong bai (hoi-co.js) — dung loai 'cham' (co phan hoi viec hoc cua em), 1 tin / cau hoi.
  // x: { id, tenBai, tl, url }
  async function coTraLoi(uid, x) {
    try {
      if (x && x.id) hop(uid, { khoa: 'hoi:' + x.id, loai: 'hoi', t: '💬 Cô đã trả lời câu hỏi của em', b: cat((x.tenBai ? x.tenBai + ' — ' : '') + x.tl, 280), u: x.url || '/' });
      await chuanBi();
      if (!bat() || !cfg.cham || !x || !x.id) return 'tat';
      if (!(await duocGui(uid, 'cham')) || !(await subCua(uid)).length) return 'tat';
      if (!(await giuKhoa(uid, 'hoi:' + x.id))) return 'trung';
      return await guiChoEm(uid, { loai: 'cham', gom: 'hoi:' + x.id, title: '💬 Cô đã trả lời câu hỏi của em',
        body: cat((x.tenBai ? x.tenBai + ' — ' : '') + x.tl, 120), tag: 'hoi-' + x.id, url: x.url || '/', ttl: 86400 });
    } catch (e) { console.error('Thong bao: bao co tra loi loi —', e.message); return 'loi'; }
  }

  // Ban cung lop tang loi chuc (cay-chuc.js): 1 tin / ngay / em (ban thu 2, 3... trong ngay khong bao them). x: { ten }
  async function coLoiChuc(uid, x) {
    try {
      hop(uid, { khoa: 'chuc:' + homNay(), loai: 'chuc', t: '🧧 Em vừa nhận được lời chúc Tết', b: (x && x.ten ? x.ten : 'Một bạn cùng lớp') + ' vừa treo bao lì xì lên cây mai của em.', u: '/cay-chuc' });
      await chuanBi();
      if (!bat() || !cfg.chuc) return 'tat';
      if (!(await duocGui(uid, 'chuc')) || !(await subCua(uid)).length) return 'tat';
      const day = homNay();
      if (!(await giuKhoa(uid, 'chuc:' + day))) return 'trung';
      return await guiChoEm(uid, { loai: 'chuc', gom: 'chuc:' + day, title: '🧧 Em vừa nhận được lời chúc Tết',
        body: cat((x && x.ten ? x.ten : 'Một bạn cùng lớp') + ' vừa treo bao lì xì lên cây mai của em — mở xem bạn chúc gì nhé!', 120),
        tag: 'cay-chuc', url: '/cay-chuc', ttl: 12 * 3600 });
    } catch (e) { console.error('Thong bao: bao loi chuc loi —', e.message); return 'loi'; }
  }

  // Hom nay em da hoc chua: sao hoc (gio hoc, cau dung, tro choi, nhiem vu) — chi mo web (sao "vao web") khong tinh
  function daHoc(s, day) {
    if (!s || s.day !== day) return false;
    return (s.dayStars || 0) > 0 || (s.dayAnswer || 0) > 0 || (s.dayGame || 0) > 0 || !!s.dayTasks || (s.daySec || 0) >= 120;
  }
  // Nhac hoc buoi toi: 1 lan / ngay (luu ngay da chay), tu gio nhac toi truoc 21:30
  async function nhacToi(epChay) {
    if (!bat() || !cfg.nhac) return null;
    const day = homNay();
    const m = phutVN();
    const g = GIO_RE.exec(cfg.gioNhac);
    if (!epChay && (m < Number(g[1]) * 60 + Number(g[2]) || gioYen())) return null;
    const da = await docKv('push-nhac');
    if (!epChay && da && da.ngay === day) return null;
    await ghiKv('push-nhac', { ngay: day, luc: bayGio() }); // ghi truoc khi gui: khoi dong lai giua chung khong gui lai (khoa 'nhac:<ngay>' chan them 1 lop)
    const coMay = await nguoiCoMay();
    const kq = { gui: 0, quay: 0, daHoc: 0, chuoi: 0, khac: 0 };
    for (const uid of Object.keys(coMay)) {
      if (!(await duocGui(uid, 'nhac'))) { kq.khac++; continue; }
      if (daHoc(await o.loadStar(uid), day)) { kq.daHoc++; continue; }
      if (cfg.quay) {
        // Em nghi tu 3 ngay: 1 tin rieng (bai em dang hoc) o moc 3 / 7 / 14 / 30 ngay thay cho nhac moi toi
        const cuoi = await ngayHocCuoi(uid);
        if (cuoi === day) { kq.daHoc++; continue; }
        const nghi = cuoi ? soNgay(cuoi, day) : -1;
        if (nghi >= MOC_NGHI[0]) {
          if (nghi > NGHI_MAX) { kq.khac++; continue; }
          const moc = MOC_NGHI.filter((m) => m <= nghi).pop();
          if (!(await giuKhoa(uid, 'quay:' + cuoi + ':' + moc))) { kq.khac++; continue; }
          const b = await baiGanNhat(uid);
          const t = QUAY[await chonMau(uid, 'quay', QUAY.length)];
          const r = await guiChoEm(uid, { loai: 'quay', title: t.title, body: t.body({ nghi, b }), tag: 'quay-lai', url: b ? b.link : '/#hom-nay', ttl: 6 * 3600 });
          if (r === 'gui') kq.quay++; else kq.khac++;
          continue;
        }
      }
      // Em dang can giu chuoi tu 3 ngay: de danh cho tin 🔥 giu chuoi (GIO_CHUOI) — 1 tin buoi toi thay vi 2
      if (cfg.chuoi && (await duocGui(uid, 'chuoi')) && (await chuoiCanGiu(uid, day))) { kq.chuoi++; continue; }
      if (!(await giuKhoa(uid, 'nhac:' + day))) { kq.khac++; continue; }
      const b = await baiGanNhat(uid);
      const t = NHAC[await chonMau(uid, 'nhac', NHAC.length)];
      const r = await guiChoEm(uid, { loai: 'nhac', title: t.title, body: t.body({ b }), tag: 'nhac-hoc', url: t.url || (b ? b.link : '/#hom-nay'), ttl: 2 * 3600 });
      if (r === 'gui') kq.gui++; else kq.khac++;
    }
    return kq;
  }

  /* ═════════════════ 🔥 nhac giu chuoi buoi toi ═════════════════ */
  // So ngay chuoi em dang giu (>= CHUOI_TU) neu hom qua chuoi con giu (ngay hoc / the giu chuoi / da sua) ma hom nay
  // chua hoc. 0 = khong can nhac giu chuoi. streak = so client tinh (ca ngay nghi phep + the giu chuoi) luc dong bo gan nhat.
  async function chuoiCanGiu(uid, day) {
    let sc = null;
    try { sc = await o.loadScoreOf(uid); } catch (e) { return 0; }
    const n = Math.round(Number(sc && sc.streak) || 0);
    if (n < CHUOI_TU) return 0;
    const ngay = new Set(((sc && sc.studyDays) || []).filter((d) => typeof d === 'string'));
    if (ngay.has(day)) return 0;
    const homQua = congNgay(day, -1);
    let giuHomQua = ngay.has(homQua);
    if (!giuHomQua && o.chuoiGiu) {
      try { const g = await o.chuoiGiu.cua(uid); giuHomQua = (g.dung || []).indexOf(homQua) >= 0 || (g.sua || []).indexOf(homQua) >= 0; } catch (e) { /* bo qua */ }
    }
    if (!giuHomQua) return 0;
    try { if (daHoc(await o.loadStar(uid), day)) return 0; } catch (e) { /* bo qua */ }
    return n;
  }
  // Gio gui nhac giu chuoi: 20:45, hoac gio nhac toi neu co dat muon hon (toi da 21:15)
  const gioChuoi = () => { const g = GIO_RE.exec(cfg.gioNhac); return Math.max(GIO_CHUOI, g ? Number(g[1]) * 60 + Number(g[2]) : 0); };
  // Con phai danh 1 luot cho tin giu chuoi hom nay khong (chua gui, chua toi gio yen lang, em dang can giu chuoi)
  async function canDanhCho(uid, day) {
    if (!cfg.chuoi || phutVN() >= YEN_TU) return false;
    if (await coKhoa(uid, 'chuoi:' + day)) return false;
    if (!(await duocGui(uid, 'chuoi'))) return false;
    return (await chuoiCanGiu(uid, day)) > 0;
  }
  async function nhacGiuChuoi(epChay) {
    if (!bat() || !cfg.chuoi) return null;
    const day = homNay();
    if (!epChay && (phutVN() < gioChuoi() || gioYen())) return null;
    const da = await docKv('push-chuoi');
    if (!epChay && da && da.ngay === day) return null;
    await ghiKv('push-chuoi', { ngay: day, luc: bayGio() }); // ghi truoc: khoi dong lai giua chung khong chay lai
    const kq = { gui: 0, khongCan: 0, khac: 0 };
    for (const uid of Object.keys(await nguoiCoMay())) {
      try {
        if (!(await duocGui(uid, 'chuoi'))) { kq.khac++; continue; }
        const n = await chuoiCanGiu(uid, day);
        if (!n) { kq.khongCan++; continue; }
        if (!(await giuKhoa(uid, 'chuoi:' + day))) { kq.khac++; continue; }
        const x = { n, b: await baiGanNhat(uid) };
        const t = CHUOI[await chonMau(uid, 'chuoi', CHUOI.length)];
        // het han truoc gio yen lang: may bat lai mang luc 23:00 thi khong hien tin nua
        const ttl = Math.max(300, (YEN_TU - phutVN()) * 60);
        const r = await guiChoEm(uid, { loai: 'chuoi', title: t.title(x), body: t.body(x), tag: 'giu-chuoi', url: x.b ? x.b.link : '/#hom-nay', ttl });
        if (r === 'gui') kq.gui++; else kq.khac++;
      } catch (e) { kq.khac++; console.error('Thong bao: nhac giu chuoi loi —', e.message); }
    }
    return kq;
  }

  /* ═════════════════ 📖 3 tu vung moi ngay ═════════════════ */
  // Moi em moi ngay 1 bo 3 tu (luu o cai_dat_web 'tu-ngay:<uid>' = { ngay, cap, tu:[{zh,py,vn,u}], mo, xong }):
  // tin thong bao va trang /tu-hom-nay (bam vao thong bao -> mo ra hoc luon) dung CUNG bo tu do.
  const BO_MAC = { theoUrl: {}, theoCap: {}, tenCap: {} };
  const tenCapNgan = (ml, lv) => String(ml.tenCap[lv] || '').replace(/\s*\(3\.0[^)]*\)/, ' 3.0');
  const nghiaNgan = (vn) => cat(String(vn).split(/[;；]/)[0], 34);
  // Tu dung duoc cua 1 bai (bo cum dai / co dau cach / chua chu Han)
  function tuDungDuoc(u) {
    const out = [];
    (o.tuVungBai ? o.tuVungBai(u) : []).forEach((v) => {
      const zh = String(v.zh || '').trim();
      if (!HAN1.test(zh) || zh.length > 6 || /[\s_＿（(…/]/.test(zh) || !v.vn) return;
      out.push({ zh, py: String(v.py || '').trim(), vn: String(v.vn).trim(), u });
    });
    return out;
  }
  // Bai em dang hoc (cung cap): baiOnCua; chua hoc bai nao -> Bai 1 cua cap em chon / dang ky
  async function baiCuaEm(user) {
    const ml = o.mucLucBai ? o.mucLucBai() : BO_MAC;
    let on = { urls: [], sai: [], cap: '' };
    try { on = await o.baiOnCua(user); } catch (e) { /* chua hoc: Bai 1 */ }
    let urls = (on.urls || []).filter((u) => tuDungDuoc(u).length);
    if (!urls.length) {
      const lv = ml.theoCap[user.capHoc] ? user.capHoc : ml.theoCap[user.level] ? user.level : 'hsk1';
      const b1 = (ml.theoCap[lv] || [])[0];
      if (b1) urls = [b1.url];
    }
    return { ml, urls, sai: new Set((on.sai || []).filter((z) => typeof z === 'string')), cap: on.cap || '' };
  }
  // Chon 3 tu: uu tien tu em hay sai, tu chua gui; het tu moi thi lay tu gui lau nhat
  async function chonTu(uid) {
    const user = o.findUserById ? await o.findUserById(uid) : null;
    if (!user || !o.tuVungBai) return null;
    const b = await baiCuaEm(user);
    const pool = [], thay = {};
    b.urls.forEach((u) => tuDungDuoc(u).forEach((x) => { if (!thay[x.zh]) { thay[x.zh] = 1; pool.push(x); } }));
    if (!pool.length) return null;
    const da = await tuDaGui(uid);
    const moi = tron(pool.filter((x) => !da[x.zh])).sort((a, c) => (b.sai.has(c.zh) ? 1 : 0) - (b.sai.has(a.zh) ? 1 : 0));
    let chon = moi.slice(0, 3);
    if (chon.length < 3) chon = chon.concat(pool.filter((x) => da[x.zh]).sort((a, c) => da[a.zh] - da[c.zh]).slice(0, 3 - chon.length));
    const lv = (b.ml.theoUrl[chon[0].u] || {}).lv || b.cap || '';
    return { tu: chon, cap: tenCapNgan(b.ml, lv) };
  }
  // Bo tu hom nay cua em (chua co thi chon + luu + danh dau da gui). null = khong co tu nao
  async function tuHomNay(uid) {
    const day = homNay();
    const cu = await docKv('tu-ngay:' + uid);
    if (cu && cu.ngay === day && Array.isArray(cu.tu) && cu.tu.length) return cu;
    const x = await chonTu(uid);
    if (!x) return null;
    const rec = { ngay: day, cap: x.cap, tu: x.tu, mo: 0, xong: 0 };
    await ghiKv('tu-ngay:' + uid, rec);
    for (const t of x.tu) await ghiTuDaGui(uid, t.zh);
    return rec;
  }
  function tinTu(rec) {
    return {
      loai: 'tu', tag: 'tu-vung', url: '/tu-hom-nay', ttl: 8 * 3600,
      title: '📖 3 từ hôm nay' + (rec.cap ? ' · ' + rec.cap : '') + ' ✨',
      body: rec.tu.map((x) => x.zh + (x.py ? ' ' + x.py : '') + ' · ' + nghiaNgan(x.vn)).join('\n') + '\n👉 Chạm để nghe & đố vui 1 phút!',
    };
  }
  // Gui 3 tu cho 1 em. thu = true: tin thu cua co (bo qua tuy chon / gio, tra { may, ok })
  async function guiTuCho(uid, thu) {
    const rec = await tuHomNay(uid);
    if (!rec) return thu ? { may: 0, ok: 0, khongTu: true } : 'khong-tu';
    return thu ? guiThuCho(uid, tinTu(rec)) : guiChoEm(uid, tinTu(rec));
  }

  // Chi tiet tu cho trang hoc: Han Viet + 1 cau vi du (doc thang vocabData cua bai, giu trong bo nho)
  const chiTietCache = new Map();
  function chiTietBai(url) {
    if (chiTietCache.has(url)) return chiTietCache.get(url);
    const out = {};
    const m = /^\/lessons\/([a-z0-9-]+)\.html$/.exec(String(url || ''));
    const file = m && path.join(__dirname, 'public', 'js', m[1] + '-data.js');
    if (file && fs.existsSync(file)) {
      try {
        const sb = { window: {}, document: { addEventListener() {}, querySelector() { return null; }, getElementById() { return null; } } };
        vm.runInNewContext(fs.readFileSync(file, 'utf8') + '\n;this.__tu = typeof vocabData !== "undefined" ? vocabData : null;', sb, { timeout: 3000 });
        (Array.isArray(sb.__tu) ? sb.__tu : []).forEach((v) => {
          if (!v || !v.zh) return;
          const vd = (Array.isArray(v.exList) && v.exList.length ? v.exList : [{ zh: v.ex_zh, py: v.ex_py, vn: v.ex_vn }])
            .find((x) => x && x.zh && String(x.zh).length <= 30);
          out[String(v.zh).trim()] = {
            hv: String(v.hv || '').trim().slice(0, 40),
            vd: vd ? { zh: String(vd.zh).trim(), py: String(vd.py || '').trim(), vn: String(vd.vn || '').trim() } : null,
          };
        });
      } catch (e) { /* bo qua bai loi */ }
    }
    chiTietCache.set(url, out);
    return out;
  }

  // Trang /tu-hom-nay: the tu (nghe, nghia, Han Viet, cau vi du) + do nhanh (chu Han -> chon nghia, 3 lua chon)
  app.get('/api/tu-hom-nay', o.requireAuth, o.asyncRoute(async (req, res) => {
    await chuanBi();
    const uid = req.user.id;
    const rec = await tuHomNay(uid);
    if (!rec) return res.json({ tu: [] });
    if (!rec.mo) { rec.mo = bayGio(); await ghiKv('tu-ngay:' + uid, rec); }
    const ml = o.mucLucBai ? o.mucLucBai() : BO_MAC;
    const tu = rec.tu.map((x) => {
      const ct = chiTietBai(x.u)[x.zh] || {};
      // 2 nghia nhieu tu cac tu khac trong bai (khac nghia that)
      const nhieu = tron(tuDungDuoc(x.u).filter((y) => y.zh !== x.zh && nghiaNgan(y.vn) !== nghiaNgan(x.vn))).slice(0, 2).map((y) => nghiaNgan(y.vn));
      const chon = tron([nghiaNgan(x.vn)].concat(nhieu));
      return { zh: x.zh, py: x.py, vn: x.vn, hv: ct.hv || '', vd: ct.vd || null, chon, dung: chon.indexOf(nghiaNgan(x.vn)) };
    });
    const u0 = rec.tu[0].u, b0 = ml.theoUrl[u0];
    res.json({ ngay: rec.ngay, cap: rec.cap, tu, xong: !!rec.xong, bai: { url: u0, so: b0 ? b0.so : null } });
  }));
  app.post('/api/tu-hom-nay/xong', o.requireAuth, o.asyncRoute(async (req, res) => {
    await chuanBi();
    const uid = req.user.id;
    const rec = await docKv('tu-ngay:' + uid);
    if (rec && rec.ngay === homNay() && !rec.xong) {
      const dung = Math.max(0, Math.min(3, Number(req.body && req.body.dung) || 0));
      rec.xong = bayGio(); rec.dung = dung;
      await ghiKv('tu-ngay:' + uid, rec);
    }
    res.json({ ok: true });
  }));
  // So lieu cho co: hom nay bao nhieu em co bo tu / da mo trang hoc / da do xong
  async function soLieuTu() {
    const day = homNay(), kq = { co: 0, mo: 0, xong: 0 };
    let ds = [];
    if (!o.USE_DB) { const all = o.readJsonFile(KV_FILE) || {}; ds = Object.keys(all).filter((k) => k.indexOf('tu-ngay:') === 0).map((k) => all[k]); }
    else { const [rows] = await o.db().query("SELECT data FROM cai_dat_web WHERE k LIKE 'tu-ngay:%'"); ds = rows.map((r) => { try { return JSON.parse(r.data); } catch (e) { return null; } }); }
    ds.forEach((r) => { if (r && r.ngay === day) { kq.co++; if (r.mo) kq.mo++; if (r.xong) kq.xong++; } });
    return kq;
  }
  // Moi ngay 1 lan, tu gio gui tu (mac dinh 07:00) toi truoc 21:30
  async function tuMoiNgay(epChay) {
    if (!bat() || !cfg.tu) return null;
    const day = homNay();
    const g = GIO_RE.exec(cfg.gioTu);
    if (!epChay && (phutVN() < Number(g[1]) * 60 + Number(g[2]) || gioYen())) return null;
    const da = await docKv('push-tu');
    if (!epChay && da && da.ngay === day) return null;
    await ghiKv('push-tu', { ngay: day, luc: bayGio() });
    const kq = { gui: 0, khac: 0 };
    for (const uid of Object.keys(await nguoiCoMay())) {
      try {
        if (!(await duocGui(uid, 'tu'))) { kq.khac++; continue; }
        if (!(await giuKhoa(uid, 'tn:' + day))) { kq.khac++; continue; }
        if ((await guiTuCho(uid)) === 'gui') kq.gui++; else kq.khac++;
      } catch (e) { kq.khac++; console.error('Thong bao: gui tu vung loi —', e.message); }
    }
    return kq;
  }

  /* ═════════════════ 👋 giu chan: em nghi lau · 📊 tong ket tuan · ✉️ email quay lai ═════════════════ */
  const soNgay = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
  const congNgay = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  // Ngay hoc gan nhat cua em ('' = chua hoc bao gio): scores.studyDays + sao hoc cua ngay cuoi vao web
  async function ngayHocCuoi(uid) {
    const hn = homNay();
    let cuoi = '';
    try {
      const sc = await o.loadScoreOf(uid);
      ((sc && sc.studyDays) || []).forEach((d) => { if (typeof d === 'string' && d > cuoi && d <= hn) cuoi = d; });
    } catch (e) { /* bo qua */ }
    try { const st = await o.loadStar(uid); if (st && st.day && st.day > cuoi && st.day <= hn && daHoc(st, st.day)) cuoi = st.day; } catch (e) { /* bo qua */ }
    return cuoi;
  }
  // Bai em lam gan nhat (part_done) -> { ten: 'HSK 1 3.0 · Bài 4', link: '/?hoc=hsk1v3-bai-4' }
  async function baiGanNhat(uid) {
    if (!o.loadPartDone) return null;
    const ml = o.mucLucBai ? o.mucLucBai() : BO_MAC;
    let pd = {};
    try { pd = (await o.loadPartDone([uid]))[uid] || {}; } catch (e) { return null; }
    let url = '', t = -1;
    Object.keys(pd).forEach((u) => {
      if (!ml.theoUrl[u]) return;
      Object.values(pd[u] || {}).forEach((x) => { const m = Math.max(Number(x && x.lastMs) || 0, Number(x && x.firstMs) || 0); if (m > t) { t = m; url = u; } });
    });
    if (!url) return null;
    const b = ml.theoUrl[url];
    const id = (/\/lessons\/([a-z0-9-]+)\.html$/.exec(url) || [])[1];
    return { ten: (tenCapNgan(ml, b.lv) || 'Bài') + ' · Bài ' + (b.so != null ? b.so : b.i + 1), link: id ? '/?hoc=' + id : '/#hom-nay' };
  }

  function loiTuan(n) {
    if (n >= 6) return 'Quá đỉnh — giữ nhịp tuần này nhé! 加油！';
    if (n >= 4) return 'Rất đều đặn, tuần này thêm 1 ngày nữa nhé!';
    if (n >= 2) return 'Tuần này thử học thêm vài ngày nhé!';
    return 'Mỗi ngày 5 phút là đủ — tuần này mình cùng cố gắng nhé!';
  }
  // So lieu tuan truoc cua 1 em: { ngay, bai, sao }
  async function soTuanTruoc(uid, tuanNay) {
    const lw = congNgay(tuanNay, -7), cn = congNgay(tuanNay, -1);
    const tu = Date.parse(lw + 'T00:00:00Z') - o.VN_OFFSET_MS, den = tu + 7 * 864e5;
    const sc = await o.loadScoreOf(uid);
    const ngay = new Set(((sc && sc.studyDays) || []).filter((d) => typeof d === 'string' && d >= lw && d <= cn)).size;
    let bai = 0;
    if (o.loadPartDone) {
      const ml = o.mucLucBai ? o.mucLucBai() : BO_MAC;
      const pd = (await o.loadPartDone([uid]))[uid] || {};
      Object.keys(pd).forEach((u) => {
        if (ml.theoUrl[u] && Object.values(pd[u] || {}).some((x) => [x && x.firstMs, x && x.lastMs].some((m) => Number(m) >= tu && Number(m) < den))) bai++;
      });
    }
    const st = await o.loadStar(uid);
    const sao = !st ? 0 : st.week === lw ? (st.weekStars || 0) : st.prevWeek === lw ? (st.prevWeekStars || 0) : 0;
    return { ngay, bai, sao, lw };
  }
  // 📊 Sang thu Hai 08:00: moi em (da bat, tuan truoc co hoc it nhat 1 ngay) 1 tin tong ket tuan
  async function tongKetTuan(epChay) {
    if (!bat() || !cfg.tuan) return null;
    const now = bayGio(), day = homNay();
    const tuanNay = o.vnWeekKey(now);
    if (!epChay && (day !== tuanNay || phutVN() < GIO_TUAN || gioYen())) return null;
    const da = await docKv('push-tuan');
    if (!epChay && da && da.tuan === tuanNay) return null;
    await ghiKv('push-tuan', { tuan: tuanNay, luc: now });
    const kq = { gui: 0, khongHoc: 0, khac: 0 };
    for (const uid of Object.keys(await nguoiCoMay())) {
      try {
        if (!(await duocGui(uid, 'tuan'))) { kq.khac++; continue; }
        const x = await soTuanTruoc(uid, tuanNay);
        if (!x.ngay) { kq.khongHoc++; continue; } // tuan truoc khong hoc: de tin "nhớ em" lo
        if (!(await giuKhoa(uid, 'tuan:' + x.lw))) { kq.khac++; continue; }
        let body = 'Học ' + x.ngay + '/7 ngày' + (x.bai ? ' · ' + x.bai + ' bài' : '') + (x.sao ? ' · ' + x.sao + ' ⭐' : '') + '. ' + loiTuan(x.ngay);
        // giai-dau.js (neu co): 1 dong ngan ket qua giai dau tuan — goi luc gui nen thu tu nap module khong quan trong
        const gd = o.giaiDau && o.giaiDau.dongTomTat ? await o.giaiDau.dongTomTat(uid) : '';
        if (gd) body += ' ' + gd;
        const r = await guiChoEm(uid, { loai: 'tuan', title: '📊 Tuần qua của em', body, tag: 'tong-ket-tuan', url: '/#hom-nay', ttl: 12 * 3600 });
        if (r === 'gui') kq.gui++; else kq.khac++;
      } catch (e) { kq.khac++; console.error('Thong bao: tong ket tuan loi —', e.message); }
    }
    return kq;
  }

  // ✉️ Email "Hi Hán nhớ em": em co email, nghi 7–30 ngay, moi lan nghi chi 1 email; co link tat (bam nut xac nhan)
  const escH = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const webGoc = () => String(process.env.SITE_URL || '').trim().replace(/\/+$/, '') || 'https://hihanchinese.online';
  async function biMatMail() {
    let k = await docKv('mail-bi-mat');
    if (!k || !k.k) { k = { k: crypto.randomBytes(32).toString('hex') }; await ghiKv('mail-bi-mat', k); }
    return k.k;
  }
  const kyTat = (bm, uid) => crypto.createHmac('sha256', bm).update('tat:' + uid).digest('hex').slice(0, 32);
  const coDichVuMail = () => !!(o.guiEmail && o.coEmail && o.coEmail() && o.dsTaiKhoanEmail);
  // mau: 1 phan tu cua MAIL (xoay vong theo em — chonMau 'mail')
  function noiDungMail(ten, nghi, b, linkTat, mau) {
    const goc = webGoc();
    const hoc = goc + (b ? b.link : '/');
    const chao = ten ? 'Chào ' + ten + ',' : 'Chào em,';
    const m = mau || MAIL[0];
    const dong1 = m.dong1({ b, nghi });
    const dong2 = m.dong2({ b, nghi });
    const nut = b ? 'Học tiếp ' + b.ten : 'Vào học 5 phút';
    const html = '<div style="background:#f7f1e8;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#3a2e2a">' +
      '<div style="max-width:480px;margin:0 auto;background:#fffdf9;border:1px solid #ead9c2;border-radius:16px;padding:28px 24px">' +
      '<p style="margin:0 0 4px;font-size:22px;font-weight:bold;color:#b3392b">Hi Hán 喜汉</p>' +
      '<p style="margin:16px 0 8px;font-size:16px">' + escH(chao) + '</p>' +
      '<p style="margin:0 0 8px;font-size:16px;line-height:1.55">' + escH(dong1) + '</p>' +
      '<p style="margin:0 0 20px;font-size:16px;line-height:1.55">' + escH(dong2) + '</p>' +
      '<p style="margin:0 0 24px"><a href="' + escH(hoc) + '" style="display:inline-block;background:#b3392b;color:#ffffff;text-decoration:none;font-weight:bold;font-size:16px;padding:12px 22px;border-radius:10px">' + escH(nut) + '</a></p>' +
      '<p style="margin:0;font-size:15px">加油！Jiāyóu!</p></div>' +
      '<p style="max-width:480px;margin:14px auto 0;font-size:12px;line-height:1.5;color:#7a6a60;text-align:center">Em nhận email này vì đã có tài khoản ở Hi Hán. ' +
      '<a href="' + escH(linkTat) + '" style="color:#7a6a60">Không muốn nhận thư nhắc học nữa?</a></p></div>';
    const text = chao + '\n\n' + dong1 + '\n' + dong2 + '\n\n' + nut + ': ' + hoc + '\n\nKhông muốn nhận thư nhắc học nữa: ' + linkTat;
    return { tieuDe: m.tieuDe, html, text };
  }
  async function emailQuay(epChay) {
    if (!cfg.mail || !coDichVuMail()) return null;
    const day = homNay();
    if (!epChay && (phutVN() < GIO_MAIL || gioYen())) return null;
    const da = await docKv('mail-quay');
    if (!epChay && da && da.ngay === day) return null;
    const kq = { ngay: day, gui: 0, loi: 0, nghi: 0 };
    await ghiKv('mail-quay', kq); // ghi truoc: khoi dong lai giua chung khong chay lai
    const tat = (await docKv('mail-tat')) || {};
    const bm = await biMatMail();
    for (const u of await o.dsTaiKhoanEmail()) {
      if (kq.gui >= MAIL_MAX_NGAY || kq.loi >= 3) break; // loi lien tiep (khoa sai / het luot) thi dung, mai thu lai
      if (!u || !u.id || !u.email || tat[u.id]) continue;
      try {
        const cuoi = await ngayHocCuoi(u.id);
        if (!cuoi) continue;
        const nghi = soNgay(cuoi, day);
        if (nghi < MAIL_TU || nghi > MAIL_DEN) continue;
        kq.nghi++;
        if (!(await giuKhoa(u.id, 'mail:' + cuoi))) continue;
        const mau = MAIL[await chonMau(u.id, 'mail', MAIL.length)];
        const nd = noiDungMail(cat(u.name, 40), nghi, await baiGanNhat(u.id), webGoc() + '/email/tat?u=' + encodeURIComponent(u.id) + '&k=' + kyTat(bm, u.id), mau);
        await o.guiEmail(u.email, u.name, nd.tieuDe, nd.html, nd.text);
        kq.gui++;
      } catch (e) { kq.loi++; console.error('Email nhac quay lai loi —', cat(e.message, 160)); }
    }
    await ghiKv('mail-quay', kq);
    return kq;
  }
  // Trang tat email: GET chi hien nut xac nhan (trinh quet link trong hop thu khong tu tat ho), POST moi tat
  function trangTat(noiDung) {
    return '<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">' +
      '<title>Thư nhắc học · Hi Hán</title></head><body style="margin:0;background:#f7f1e8;font-family:Arial,Helvetica,sans-serif;color:#3a2e2a">' +
      '<div style="max-width:440px;margin:48px auto;background:#fffdf9;border:1px solid #ead9c2;border-radius:16px;padding:28px 24px">' +
      '<p style="margin:0 0 12px;font-size:22px;font-weight:bold;color:#b3392b">Hi Hán 喜汉</p>' + noiDung + '</div></body></html>';
  }
  async function kiemTat(req) {
    const uid = String((req.query && req.query.u) || (req.body && req.body.u) || '').slice(0, 64);
    const k = String((req.query && req.query.k) || (req.body && req.body.k) || '');
    if (!uid || !/^[a-f0-9]{32}$/.test(k)) return null;
    const dung = kyTat(await biMatMail(), uid);
    return crypto.timingSafeEqual(Buffer.from(dung), Buffer.from(k)) ? uid : null;
  }
  app.get('/email/tat', o.asyncRoute(async (req, res) => {
    const uid = await kiemTat(req);
    res.set('Cache-Control', 'no-store');
    if (!uid) return res.status(400).send(trangTat('<p style="font-size:16px;line-height:1.55">Đường link này không đúng hoặc đã cũ.</p>'));
    res.send(trangTat('<p style="font-size:16px;line-height:1.55">Em muốn thôi nhận thư nhắc học (khi em nghỉ học lâu) từ Hi Hán?</p>' +
      '<form method="post" action="/email/tat"><input type="hidden" name="u" value="' + escH(uid) + '"><input type="hidden" name="k" value="' + escH(req.query.k) + '">' +
      '<button type="submit" style="min-height:44px;padding:10px 20px;border:0;border-radius:10px;background:#b3392b;color:#fff;font-size:16px;font-weight:bold;cursor:pointer">Thôi nhận thư nhắc học</button></form>' +
      '<p style="margin:16px 0 0"><a href="/" style="color:#b3392b">Về trang Hi Hán</a></p>'));
  }));
  app.post('/email/tat', require('express').urlencoded({ extended: false, limit: '2kb' }), o.asyncRoute(async (req, res) => {
    const uid = await kiemTat(req);
    res.set('Cache-Control', 'no-store');
    if (!uid) return res.status(400).send(trangTat('<p style="font-size:16px;line-height:1.55">Đường link này không đúng hoặc đã cũ.</p>'));
    const tat = (await docKv('mail-tat')) || {};
    tat[uid] = Date.now();
    await ghiKv('mail-tat', tat);
    res.send(trangTat('<p style="font-size:16px;line-height:1.55">✅ Đã tắt. Hi Hán sẽ không gửi thư nhắc học cho em nữa (thư đặt lại mật khẩu vẫn gửi khi em cần).</p><p style="margin:16px 0 0"><a href="/" style="color:#b3392b">Về trang Hi Hán</a></p>'));
  }));

  /* ═════════════════ 📅 mai co buoi hoc (lo trinh khoa hoc) ═════════════════ */
  async function nhacBuoiMai(epChay) {
    if (!bat() || !cfg.lich || !o.lichNhacMai) return null;
    const day = homNay();
    if (!epChay && (phutVN() < GIO_LICH || gioYen())) return null;
    const da = await docKv('push-lich');
    if (!epChay && da && da.ngay === day) return null;
    await ghiKv('push-lich', { ngay: day, luc: bayGio() });
    const ds = await o.lichNhacMai();
    if (!ds.length) return { gui: 0 };
    const st = await o.loadClassState();
    const coMay = await nguoiCoMay();
    let gui = 0;
    for (const x of ds) {
      const ids = Object.keys(st.members).filter((u) => st.members[u].classId === x.lop);
      for (const uid of ids) {
        if (!coMay[uid] || !(await duocGui(uid, 'lich')) || !(await giuKhoa(uid, 'lich:' + x.lop + ':' + x.ngay))) continue;
        const body = (x.noiDung ? cat(x.noiDung, 90) : 'Em xem lại bài buổi trước và làm bài tập nhé.') + (x.gio ? ' · ' + x.gio : '');
        const r = await guiChoEm(uid, { loai: 'lich', title: '📅 Mai học buổi ' + x.so + '/' + x.tong, body, tag: 'lich-hoc', url: '/khoa-hoc', ttl: 4 * 3600 });
        if (r === 'gui') gui++;
      }
    }
    return { gui };
  }

  /* ═════════════════ 🎆 chuc mung nam moi luc 0 gio 1/1 (gio VN) ═════════════════ */
  // Chi chay 00:00–00:29 ngay 1/1. Ca lop deu nhan loi chuc trong Hop thu tren web; em da bat thong bao nhan
  // them 1 tin tren dien thoai (khoa 'nammoi:<nam>' chan gui lap, ke ca khi may chu khoi dong lai).
  async function chucNamMoi(epChay) {
    if (!bat() || !cfg.nammoi) return null;
    const day = homNay();
    if (!epChay && (day.slice(5) !== '01-01' || phutVN() >= 30)) return null;
    const nam = day.slice(0, 4);
    const da = await docKv('push-nammoi');
    if (!epChay && da && da.nam === nam) return null;
    await ghiKv('push-nammoi', { nam, luc: bayGio() });
    const tin = { title: '🎆 Chúc mừng năm mới ' + nam + '!', body: '新年快乐 Xīnnián kuàilè! Cô chúc em năm mới thật vui, khỏe mạnh và học tiếng Trung tiến bộ mỗi ngày.', tag: 'nam-moi', url: '/?nam-moi=1' };
    const hopTin = { khoa: 'nammoi:' + nam, loai: 'chuc', t: tin.title, b: tin.body, u: '/?nam-moi=1' };
    try {
      if (o.hopThu && o.hopThu.themNhieu && o.loadClassState) {
        const st = await o.loadClassState();
        const ids = Object.keys(st.members || {});
        if (ids.length) await o.hopThu.themNhieu(ids, hopTin);
      }
    } catch (e) { console.warn('Chuc nam moi: hop thu loi —', e.message); }
    const coMay = await nguoiCoMay();
    let gui = 0;
    for (const uid of Object.keys(coMay)) {
      if (!(await duocGui(uid, 'nammoi')) || !(await giuKhoa(uid, 'nammoi:' + nam))) continue;
      hop(uid, hopTin);
      const may = await subCua(uid);
      const kq = await Promise.all(may.map((x) => guiMay(x, tin, 3 * 3600)));
      const ok = kq.filter(Boolean).length;
      await themLog({ uid, loai: 'nammoi', day, tt: ok ? 'gui' : 'loi', tao: bayGio(), gui: bayGio(), ok, loi: kq.length - ok });
      if (ok) gui++;
    }
    console.log('Chuc nam moi ' + nam + ': gui ' + gui + ' em');
    return { gui };
  }

  /* ═════════════════ lich chay moi phut ═════════════════ */
  let dangChay = false, ngayDon = '';
  async function moiPhut() {
    if (dangChay) return;
    dangChay = true;
    try {
      await chuanBi();
      try { await emailQuay(); } catch (e) { console.error('Email nhac quay lai: lich chay loi —', e.message); }
      if (!bat()) return;
      try { await chucNamMoi(); } catch (e) { console.error('Chuc nam moi loi —', e.message); }
      await guiHangCho();
      await nhacToi();
      await nhacGiuChuoi();
      await nhacBuoiMai();
      await tuMoiNgay();
      await tongKetTuan();
      if (ngayDon !== homNay()) { ngayDon = homNay(); await donCu(); }
    } catch (e) { console.error('Thong bao: lich chay loi —', e.message); } finally { dangChay = false; }
  }
  if (!o.khongLich) {
    setTimeout(moiPhut, 30 * 1000).unref();
    setInterval(moiPhut, 60 * 1000).unref();
  }

  /* ═════════════════ API hoc sinh ═════════════════ */
  const cauHinhChoEm = () => ({ bat: bat(), khoa: bat() ? vapid.publicKey : null, loai: { bai: cfg.bai, cham: cfg.cham, nhac: cfg.nhac, tu: cfg.tu }, gioNhac: cfg.gioNhac, gioTu: cfg.gioTu, maxNgay: MAX_NGAY });

  app.get('/api/push/khoa', o.asyncRoute(async (req, res) => {
    try { await chuanBi(); } catch (e) { /* bat() = false */ }
    res.json({ bat: bat(), khoa: bat() ? vapid.publicKey : null });
  }));

  // Trang thai cua em: tuy chon + "dau" cac may da bat (sha256 cua endpoint, 16 ky tu dau) de may nay tu biet minh da bat chua
  app.get('/api/push/cua-em', o.requireAuth, o.asyncRoute(async (req, res) => {
    await chuanBi();
    const may = await subCua(req.user.id);
    res.json(Object.assign(cauHinhChoEm(), { pref: await prefCua(req.user.id), may: may.map((s) => ({ dau: s.hash.slice(0, 16), ten: s.ua })) }));
  }));

  app.post('/api/push/dangky', o.requireAuth, o.asyncRoute(async (req, res) => {
    await chuanBi();
    if (!bat()) return res.status(503).json({ error: 'Thông báo đang tạm tắt trên máy chủ.' });
    const sub = req.body && req.body.sub;
    const endpoint = String((sub && sub.endpoint) || '');
    const p256dh = String((sub && sub.keys && sub.keys.p256dh) || '');
    const auth = String((sub && sub.keys && sub.keys.auth) || '');
    if (endpoint.length > 1000 || !ENDPOINT_RE.test(endpoint) || !P256_RE.test(p256dh) || !AUTH_RE.test(auth)) {
      return res.status(400).json({ error: 'Trình duyệt này chưa bật được thông báo.' });
    }
    const uid = req.user.id;
    const hash = bam(endpoint);
    const cu = await subCua(uid);
    const daCo = cu.find((s) => s.hash === hash);
    await luuSub({ hash, uid, endpoint, p256dh, auth, ua: tenMay(req.headers['user-agent']), tao: daCo ? daCo.tao : Date.now(), okLuc: daCo ? daCo.okLuc : 0, loi: 0 });
    // qua 8 may: bo may cu nhat
    const khac = cu.filter((s) => s.hash !== hash);
    for (let i = 0; i < khac.length - (MAX_MAY - 1); i++) await xoaSub({ hash: khac[i].hash });
    // lan dau bat (hoac da "Tắt hết" truoc do) -> bat ca 3 loai
    let pref = await prefCua(uid);
    if (!cu.length && !pref.bai && !pref.cham && !pref.nhac && !pref.tu) { pref = prefMacDinh(); await luuPref(uid, pref); }
    res.json({ ok: true, pref, dau: hash.slice(0, 16) });
  }));

  // Tat: { endpoint } = chi may nay · { tatHet: true } = moi may cua em + tat ca 3 loai
  app.post('/api/push/huy', o.requireAuth, o.asyncRoute(async (req, res) => {
    await chuanBi();
    const uid = req.user.id;
    if (req.body && req.body.tatHet) {
      await xoaSub({ uid });
      await luuPref(uid, { bai: false, cham: false, nhac: false, tu: false });
      return res.json({ ok: true });
    }
    const endpoint = String((req.body && req.body.endpoint) || '');
    if (endpoint) await xoaSub({ uid, hash: bam(endpoint) });
    res.json({ ok: true });
  }));

  app.post('/api/push/tuy-chon', o.requireAuth, o.asyncRoute(async (req, res) => {
    await chuanBi();
    const uid = req.user.id;
    const p = await prefCua(uid);
    LOAI.forEach((l) => { if (req.body && typeof req.body[l] === 'boolean') p[l] = req.body[l]; });
    await luuPref(uid, p);
    res.json({ ok: true, pref: p });
  }));

  /* ═════════════════ API co giao: chi bat / tat loai tin + gio nhac + so lieu (KHONG gui tin tu soan) ═════════════════ */
  async function thongKe() {
    const st = await o.loadClassState();
    const coMay = await nguoiCoMay();
    const lops = st.classes.map((c) => {
      const ids = Object.keys(st.members).filter((u) => st.members[u].classId === c.id);
      return { id: c.id, ten: c.name, soHs: ids.length, soBat: ids.filter((u) => coMay[u]).length };
    });
    const hn = homNay(), tu7 = o.vnDayKey(bayGio() - 6 * 864e5);
    let rows;
    if (!o.USE_DB) rows = docFile().log.filter((r) => r.day >= tu7).map((r) => ({ day: r.day, loai: r.loai, tt: r.tt, n: 1 }));
    else {
      const [r] = await o.db().query('SELECT day, loai, tt, COUNT(*) AS n FROM push_log WHERE day >= ? GROUP BY day, loai, tt', [tu7]);
      rows = r.map((x) => ({ day: String(x.day), loai: x.loai, tt: x.tt, n: Number(x.n) }));
    }
    const gui = { homNay: 0, bayNgay: 0, loi7: 0, bo7: 0, cho: 0, theoLoai: { bai: 0, cham: 0, nhac: 0, tu: 0, quay: 0, tuan: 0, chuoi: 0, chuc: 0, lich: 0 } };
    rows.forEach((r) => {
      if (r.tt === 'gui') { gui.bayNgay += r.n; if (r.day === hn) gui.homNay += r.n; if (gui.theoLoai[r.loai] != null) gui.theoLoai[r.loai] += r.n; }
      else if (r.tt === 'loi') gui.loi7 += r.n;
      else if (r.tt === 'bo') gui.bo7 += r.n;
      else if (r.tt === 'cho') gui.cho += r.n;
    });
    let mayLoi = 0;
    if (!o.USE_DB) mayLoi = Object.values(docFile().sub).filter((s) => s.loi > 0).length;
    else { const [r] = await o.db().query('SELECT COUNT(*) AS n FROM push_sub WHERE fail_count > 0'); mayLoi = Number(r[0].n) || 0; }
    const nhac = await docKv('push-nhac');
    const tuKv = await docKv('push-tu');
    const tuanKv = await docKv('push-tuan');
    const chuoiKv = await docKv('push-chuoi');
    const mailKv = await docKv('mail-quay');
    const mailTat = (await docKv('mail-tat')) || {};
    return {
      bat: bat(), coThuVien: !!webpush, cfg, lops, gui, mayLoi,
      hsBat: Object.keys(coMay).length, soMay: Object.values(coMay).reduce((a, b) => a + b, 0),
      tuHomNay: await soLieuTu(), nhacGanNhat: nhac && nhac.ngay ? nhac.ngay : '', tuGanNhat: tuKv && tuKv.ngay ? tuKv.ngay : '',
      tuanGanNhat: tuanKv && tuanKv.tuan ? tuanKv.tuan : '', chuoiGanNhat: chuoiKv && chuoiKv.ngay ? chuoiKv.ngay : '', gioChuoi: gioChuoi(),
      mail: { coDichVu: coDichVuMail(), ganNhat: mailKv || null, soTat: Object.keys(mailTat).length, maxNgay: MAIL_MAX_NGAY },
      maxNgay: MAX_NGAY, gioYen: '21:30–06:30',
    };
  }

  app.get('/api/admin/thong-bao', o.requireAdmin, o.asyncRoute(async (req, res) => {
    try { await chuanBi(); } catch (e) { /* van tra so lieu co duoc */ }
    res.json(await thongKe());
  }));

  app.post('/api/admin/thong-bao', o.requireAdmin, o.asyncRoute(async (req, res) => {
    await chuanBi();
    const b = req.body || {};
    const moi = Object.assign({}, cfg);
    LOAI_CFG.forEach((l) => { if (typeof b[l] === 'boolean') moi[l] = b[l]; });
    if (b.gioNhac != null) {
      if (!gioNhacHopLe(b.gioNhac)) return res.status(400).json({ error: 'Giờ nhắc phải từ 06:30 đến 21:15 (sau 21:30 là giờ yên lặng).' });
      moi.gioNhac = String(b.gioNhac);
    }
    if (b.gioTu != null) {
      if (!gioNhacHopLe(b.gioTu)) return res.status(400).json({ error: 'Giờ gửi từ vựng phải từ 06:30 đến 21:15.' });
      moi.gioTu = String(b.gioTu);
    }
    cfg = chuanCfg(moi);
    await ghiKv('push-cfg', cfg);
    res.json(Object.assign({ ok: true }, await thongKe()));
  }));

  /* ═════════════════ GUI THU (noi dung CO DINH, khong phai o soan tin) ═════════════════
     - Hoc sinh bam "👀 Xem thử": may chu gui 1 tin that toi cac may cua chinh em (kiem tra ca duong di qua may chu push).
     - Co bam "📨 Gửi thử" o 1 lop: gui 1 tin thu toi moi em DA BAT cua lop do, bao lai bao nhieu may nhan duoc.
     Tin thu KHONG tinh vao gioi han 3 tin/ngay, khong gui trong gio yen lang. Gioi han: em 5 lan/ngay, moi lop 3 lan/ngay. */
  const demThu = new Map(); // 'e:<uid>:<ngay>' | 'l:<lop>:<ngay>' -> so lan (chi trong bo nho)
  function conLuotThu(k, max) {
    const key = k + ':' + homNay();
    const n = demThu.get(key) || 0;
    if (n >= max) return false;
    if (demThu.size > 5000) demThu.clear();
    demThu.set(key, n + 1);
    return true;
  }
  async function guiThuCho(uid, payload) {
    const may = await subCua(uid);
    const kq = await Promise.all(may.map((s) => guiMay(s, payload, 3600)));
    return { may: may.length, ok: kq.filter(Boolean).length };
  }

  app.post('/api/push/thu', o.requireAuth, o.asyncRoute(async (req, res) => {
    await chuanBi();
    if (!bat()) return res.status(503).json({ error: 'Thông báo đang tạm tắt trên máy chủ.' });
    if (!conLuotThu('e:' + req.user.id, 5)) return res.status(429).json({ error: 'Hôm nay em đã xem thử 5 lần rồi, mai thử tiếp nhé.' });
    // Xem thu = tin 3 tu vung hom nay cua chinh em (giong tin that luc 7:00); chua co tu thi tin mau
    let rec = null;
    try { rec = await tuHomNay(req.user.id); } catch (e) { rec = null; }
    const r = await guiThuCho(req.user.id, rec ? tinTu(rec) : { title: '🔔 Hi Hán 喜汉', body: 'Thông báo hiện như thế này đó. 加油！', tag: 'xem-thu', url: '/khoa-hoc' });
    res.json(r);
  }));

  app.post('/api/admin/thong-bao/thu', o.requireAdmin, o.asyncRoute(async (req, res) => {
    await chuanBi();
    if (!bat()) return res.status(503).json({ error: 'Thông báo chưa sẵn sàng trên máy chủ.' });
    if (gioYen()) return res.status(400).json({ error: 'Đang giờ yên lặng (21:30–6:30) — cô gửi thử sau 6:30 sáng nhé.' });
    const lopId = String((req.body && req.body.lopId) || '');
    const st = await o.loadClassState();
    const lop = st.classes.find((c) => String(c.id) === lopId);
    if (!lop) return res.status(404).json({ error: 'Không tìm thấy lớp.' });
    const coMay = await nguoiCoMay();
    const ids = Object.keys(st.members).filter((u) => st.members[u].classId === lop.id && coMay[u]);
    if (!ids.length) return res.status(400).json({ error: 'Lớp này chưa em nào bật thông báo.' });
    const laTu = req.body && req.body.kieu === 'tu';
    if (!conLuotThu('l:' + lop.id + (laTu ? ':tu' : ''), 3)) return res.status(429).json({ error: 'Hôm nay lớp này đã gửi thử 3 lần rồi.' });
    if (laTu) { // 📖 moi em nhan 3 tu cua rieng em ngay bay gio
      let may = 0, ok = 0, hsNhan = 0;
      let khongTu = 0, loi = '';
      for (const u of ids) {
        try { const r = await guiTuCho(u, true); may += r.may; ok += r.ok; if (r.ok) hsNhan++; if (r.khongTu) khongTu++; }
        catch (e) { loi = e.message; console.error('Thong bao: gui thu 3 tu loi —', e.message); }
      }
      return res.json({ ok: true, kieu: 'tu', lop: lop.name, hs: ids.length, hsNhan, may, mayOk: ok, khongTu, loi: loi ? cat(loi, 160) : '' });
    }
    const payload = { title: '🔔 Hi Hán 喜汉 · Thử thông báo', body: 'Cô đang thử thông báo. Em thấy tin này là đã bật thành công — không cần làm gì nhé!', tag: 'thu-lop', url: '/khoa-hoc' };
    let may = 0, ok = 0, hsNhan = 0;
    for (const u of ids) {
      const r = await guiThuCho(u, payload);
      may += r.may; ok += r.ok; if (r.ok) hsNhan++;
    }
    res.json({ ok: true, lop: lop.name, hs: ids.length, hsNhan, may, mayOk: ok });
  }));

  const api = { initTable: chuanBi, baiMoi, daCham, coTraLoi, coLoiChuc, moiPhut, nhacToi, nhacGiuChuoi, nhacBuoiMai, chuoiCanGiu, chonMau, tuMoiNgay, tongKetTuan, emailQuay, ngayHocCuoi, chonTu, guiHangCho, gioYen, daHoc, _cfg: () => cfg };
  o.thongBao = api; // khoa-hoc.js / server.js goi qua HOC_THEM_DEPS.thongBao
  return api;
};
