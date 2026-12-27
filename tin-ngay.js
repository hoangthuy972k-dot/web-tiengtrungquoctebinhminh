'use strict';
// "Tin 24 giờ" tren trang chu (2026-12-27, co giao: "muon hoc sinh moi ngay deu vao web ... giong facebook / tiktok, cai gi moi lien tuc").
//  Hang bong tron (giong story) ngay duoi loi chao; bam vao xem tung trang, tu chuyen ~6 giay. Noi dung DOI MOI NGAY (gio VN):
//   1. "Từ hôm nay"      — 3 tu trong chinh bai em dang hoc (dang nhap: baiOnCua -> uu tien bai gan nhat + tu em hay sai;
//                           khach: ?cap=&bai= tu localStorage; khong co gi: HSK 1 (3.0) Bai 1), co anh truc quan neu bai co,
//                           + 1 cau do nhanh (khong cong sao).
//   2. "Câu nói hay"     — 1 cau noi / tuc ngu quen thuoc (CAU_HAY ben duoi) + 1 thanh ngu trong kho san co public/js/idioms.js
//                           (lech nua vong voi "Thành ngữ hôm nay" cua trang chu -> khong trung cau trong ngay).
//   3. "Hôm nay ở Trung Quốc" — le tet (ngay duong lich 2026–2028 da tinh tu lich am Trung Quoc, kiem voi bang Tet cua nong-trai-tet.js),
//                           24 tiet khi (gio Bac Kinh), dem nguoc toi le sap toi, chuyen van hoa (an uong, danh thang, phong tuc).
//                           Chi noi dung trung tinh: khong ban do, khong chinh tri.
//   4. "Thử thách hôm nay" — 1 viec nho co nut bam, xoay vong theo ngay (choi 1 tro on bai, Moi ngay mot cau, Luot, On hom nay...).
//   5. "Cô nhắn"         — loi nhan ngan cua co (o /admin, tab "📣 Cô nhắn"), co link + ngay het han; trong / het han thi an.
//  GET /api/tin-ngay (khach duoc; ?cap=&bai=) — tinh 1 lan / em / ngay (giu trong bo nho).
//  GET/POST /api/admin/tin-ngay — loi nhan cua co. Luu: MySQL bang tin_ngay (k, data, updated_ms) dong 'co';
//   khong co MySQL thi DATA_DIR/tin_ngay.json { co: {...} }.
const path = require('path');
const fs = require('fs');
const vm = require('vm');

const VN = 7 * 3600000, NGAY_MS = 864e5;
const PUB = path.join(__dirname, 'public');
const BAI_THU = '/lessons/hsk1v3-bai-1.html';
const LA_NGAY = /^\d{4}-\d{2}-\d{2}$/;

function bam(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const soNgay = (k) => Math.floor(Date.parse(k + 'T00:00:00Z') / NGAY_MS);
const ngayCong = (k, n) => new Date(Date.parse(k + 'T00:00:00Z') + n * NGAY_MS).toISOString().slice(0, 10);
const ddmm = (k) => k.slice(8, 10) + '/' + k.slice(5, 7);
function tron(ds, hat) { return ds.map((x, i) => ({ x, h: bam(hat + '|' + i) })).sort((a, b) => a.h - b.h).map((o) => o.x); }

/* ======================= Cau noi hay (tuc ngu, cau noi quen thuoc) ======================= */
const CAU_HAY = [
  { zh: '好好学习，天天向上。', py: 'Hǎohǎo xuéxí, tiāntiān xiàngshàng.', vn: 'Học hành chăm chỉ, mỗi ngày một tiến bộ.' },
  { zh: '熟能生巧。', py: 'Shú néng shēng qiǎo.', vn: 'Làm nhiều thì quen, quen rồi thì khéo.' },
  { zh: '活到老，学到老。', py: 'Huó dào lǎo, xué dào lǎo.', vn: 'Còn sống là còn học.' },
  { zh: '有志者事竟成。', py: 'Yǒu zhì zhě shì jìng chéng.', vn: 'Có chí thì nên.' },
  { zh: '一日之计在于晨。', py: 'Yí rì zhī jì zài yú chén.', vn: 'Việc cả ngày bắt đầu từ buổi sáng — dậy sớm học bài nhé!' },
  { zh: '千里之行，始于足下。', py: 'Qiān lǐ zhī xíng, shǐ yú zú xià.', vn: 'Đường nghìn dặm bắt đầu từ một bước chân.' },
  { zh: '三人行，必有我师。', py: 'Sān rén xíng, bì yǒu wǒ shī.', vn: 'Ba người cùng đi, ắt có người là thầy ta.' },
  { zh: '温故而知新。', py: 'Wēn gù ér zhī xīn.', vn: 'Ôn bài cũ sẽ hiểu ra điều mới.' },
  { zh: '失败是成功之母。', py: 'Shībài shì chénggōng zhī mǔ.', vn: 'Thất bại là mẹ thành công.' },
  { zh: '只要功夫深，铁杵磨成针。', py: 'Zhǐyào gōngfu shēn, tiěchǔ mó chéng zhēn.', vn: 'Có công mài sắt, có ngày nên kim.' },
  { zh: '一寸光阴一寸金。', py: 'Yí cùn guāngyīn yí cùn jīn.', vn: 'Thời gian quý như vàng.' },
  { zh: '万事开头难。', py: 'Wànshì kāitóu nán.', vn: 'Vạn sự khởi đầu nan.' },
  { zh: '笨鸟先飞。', py: 'Bèn niǎo xiān fēi.', vn: 'Chim vụng thì bay trước — thấy mình chậm thì bắt đầu sớm hơn.' },
  { zh: '百闻不如一见。', py: 'Bǎi wén bùrú yí jiàn.', vn: 'Trăm nghe không bằng một thấy.' },
  { zh: '读万卷书，行万里路。', py: 'Dú wàn juàn shū, xíng wàn lǐ lù.', vn: 'Đọc vạn quyển sách, đi vạn dặm đường.' },
  { zh: '不怕慢，就怕站。', py: 'Bú pà màn, jiù pà zhàn.', vn: 'Không sợ chậm, chỉ sợ đứng yên.' },
  { zh: '一分耕耘，一分收获。', py: 'Yì fēn gēngyún, yì fēn shōuhuò.', vn: 'Gieo bao nhiêu, gặt bấy nhiêu.' },
  { zh: '冰冻三尺，非一日之寒。', py: 'Bīng dòng sān chǐ, fēi yí rì zhī hán.', vn: 'Băng dày ba thước đâu phải do lạnh một ngày — giỏi là nhờ học đều.' },
  { zh: '世上无难事，只怕有心人。', py: 'Shì shàng wú nán shì, zhǐ pà yǒuxīnrén.', vn: 'Trên đời không có việc gì khó, chỉ sợ lòng không bền.' },
  { zh: '少壮不努力，老大徒伤悲。', py: 'Shàozhuàng bù nǔlì, lǎodà tú shāngbēi.', vn: 'Trẻ không chịu cố gắng, về già hối tiếc cũng muộn.' },
  { zh: '学如逆水行舟，不进则退。', py: 'Xué rú nì shuǐ xíng zhōu, bú jìn zé tuì.', vn: 'Học như thuyền ngược nước, không tiến thì lùi.' },
  { zh: '好的开始是成功的一半。', py: 'Hǎo de kāishǐ shì chénggōng de yíbàn.', vn: 'Khởi đầu tốt là đã thành công một nửa.' },
  { zh: '在家靠父母，出门靠朋友。', py: 'Zài jiā kào fùmǔ, chū mén kào péngyou.', vn: 'Ở nhà nhờ cha mẹ, ra ngoài nhờ bạn bè.' },
  { zh: '己所不欲，勿施于人。', py: 'Jǐ suǒ bú yù, wù shī yú rén.', vn: 'Điều mình không muốn thì đừng làm cho người khác.' },
  { zh: '慢慢来，比较快。', py: 'Mànmàn lái, bǐjiào kuài.', vn: 'Cứ từ từ mà chắc, thế lại nhanh hơn.' },
  { zh: '机不可失，时不再来。', py: 'Jī bù kě shī, shí bú zài lái.', vn: 'Cơ hội đừng bỏ lỡ, thời cơ không quay lại.' },
  { zh: '有朋自远方来，不亦乐乎？', py: 'Yǒu péng zì yuǎnfāng lái, bú yì lè hū?', vn: 'Có bạn từ phương xa đến, chẳng vui lắm sao?' },
  { zh: '书山有路勤为径。', py: 'Shū shān yǒu lù qín wéi jìng.', vn: 'Núi sách có đường, chăm chỉ chính là lối đi.' },
  { zh: '三天打鱼，两天晒网。', py: 'Sān tiān dǎ yú, liǎng tiān shài wǎng.', vn: 'Ba ngày đánh cá, hai ngày phơi lưới — học thất thường thì khó giỏi.' },
  { zh: '知之为知之，不知为不知。', py: 'Zhī zhī wéi zhī zhī, bù zhī wéi bù zhī.', vn: 'Biết thì nói là biết, không biết thì nói là không biết.' },
];

/* ======================= Hom nay o Trung Quoc ======================= */
// Le theo duong lich (moi nam)
const LE_DUONG = {
  '01-01': { em: '🎆', zh: '元旦', py: 'Yuándàn', vn: 'Tết Dương lịch. Người Trung Quốc nghỉ 1 ngày và chúc nhau 新年快乐 xīnnián kuàilè.' },
  '03-08': { em: '💐', zh: '妇女节', py: 'Fùnǚ jié', vn: 'Ngày Quốc tế Phụ nữ. Nhiều nơi cho chị em nghỉ nửa ngày, tặng hoa và lời chúc.' },
  '03-12': { em: '🌳', zh: '植树节', py: 'Zhíshù jié', vn: 'Tết trồng cây. Học sinh, sinh viên rủ nhau đi trồng cây xanh.' },
  '05-01': { em: '🧳', zh: '劳动节', py: 'Láodòng jié', vn: 'Ngày Quốc tế Lao động, nghỉ 5 ngày liền. Điểm du lịch nào cũng đông nghịt người.' },
  '05-20': { em: '💌', zh: '520', py: 'wǔ èr líng', vn: '“520” đọc gần giống 我爱你 wǒ ài nǐ (anh yêu em), nên 20/5 thành ngày tỏ tình của giới trẻ.' },
  '06-01': { em: '🎈', zh: '儿童节', py: 'Értóng jié', vn: 'Ngày Quốc tế Thiếu nhi. Trẻ em được nghỉ học, đi chơi công viên và nhận quà.' },
  '09-10': { em: '🍎', zh: '教师节', py: 'Jiàoshī jié', vn: 'Ngày Nhà giáo ở Trung Quốc (Việt Nam là 20/11). Học sinh tặng thầy cô thiệp và hoa.' },
  '10-01': { em: '🚄', zh: '国庆节', py: 'Guóqìng jié', vn: 'Kỳ nghỉ dài 7 ngày, còn gọi là 黄金周 huángjīn zhōu “tuần lễ vàng” — mùa du lịch đông nhất năm.' },
  '11-11': { em: '🛍️', zh: '双十一', py: 'Shuāng shíyī', vn: 'Ngày 11/11 có bốn số 1 — nay là ngày hội mua sắm trên mạng lớn nhất Trung Quốc.' },
  '12-24': { em: '🍎', zh: '平安夜', py: 'Píng’ān yè', vn: 'Đêm Giáng sinh. Người ta tặng nhau quả táo 苹果 píngguǒ vì chữ 苹 đọc giống 平 (bình an).' },
};
// Le am lich (da doi sang duong lich, tinh theo lich Trung Quoc — gio Bac Kinh; Tet trung bang nong-trai-tet.js)
const LE_AM = {
  laba: { em: '🥣', zh: '腊八节', py: 'Làbā jié', vn: 'Mùng 8 tháng Chạp: ăn cháo 腊八粥 nấu từ 8 loại hạt. Người ta nói “过了腊八就是年” — qua Lạp Bát là Tết đến.' },
  xiaonian: { em: '🧹', zh: '小年', py: 'Xiǎonián', vn: '“Tết nhỏ” 23 tháng Chạp (phương Bắc): tiễn ông Táo, quét dọn nhà cửa đón Tết.' },
  chuxi: { em: '🏮', zh: '除夕', py: 'Chúxī', vn: 'Đêm Giao thừa: cả nhà ăn bữa cơm tất niên 年夜饭, xem chương trình 春晚 và thức đón năm mới 守岁.' },
  chunjie: { em: '🧧', zh: '春节', py: 'Chūnjié', vn: 'Tết Nguyên đán! Chúc Tết 拜年, lì xì 红包, dán câu đối 春联. Câu chúc: 新年快乐！' },
  yuanxiao: { em: '🏮', zh: '元宵节', py: 'Yuánxiāo jié', vn: 'Rằm tháng Giêng: ăn bánh trôi 汤圆, ngắm đèn lồng và đoán câu đố đèn 猜灯谜.' },
  longtaitou: { em: '🐉', zh: '龙抬头', py: 'Lóng tái tóu', vn: 'Mùng 2 tháng 2 âm lịch “rồng ngẩng đầu”: mùa xuân về, nhiều người đi cắt tóc lấy may.' },
  duanwu: { em: '🐲', zh: '端午节', py: 'Duānwǔ jié', vn: 'Tết Đoan ngọ 5/5 âm lịch: đua thuyền rồng 赛龙舟, ăn bánh ú 粽子 zòngzi, tưởng nhớ nhà thơ Khuất Nguyên.' },
  qixi: { em: '🌌', zh: '七夕节', py: 'Qīxī jié', vn: 'Mùng 7 tháng 7 âm lịch: ngày Ngưu Lang gặp Chức Nữ 牛郎织女 — “lễ tình nhân” kiểu Trung Quốc.' },
  zhongqiu: { em: '🥮', zh: '中秋节', py: 'Zhōngqiū jié', vn: 'Tết Trung thu rằm tháng 8: cả nhà sum họp, ăn bánh trung thu 月饼 và ngắm trăng.' },
  chongyang: { em: '🏔️', zh: '重阳节', py: 'Chóngyáng jié', vn: 'Tết Trùng cửu 9/9 âm lịch: leo núi, ngắm hoa cúc, và là ngày kính trọng người cao tuổi.' },
};
const LICH_AM = {
  '2026-01-26': 'laba', '2026-02-10': 'xiaonian', '2026-02-16': 'chuxi', '2026-02-17': 'chunjie', '2026-03-03': 'yuanxiao', '2026-03-20': 'longtaitou',
  '2026-06-19': 'duanwu', '2026-08-19': 'qixi', '2026-09-25': 'zhongqiu', '2026-10-18': 'chongyang',
  '2027-01-15': 'laba', '2027-01-30': 'xiaonian', '2027-02-05': 'chuxi', '2027-02-06': 'chunjie', '2027-02-20': 'yuanxiao', '2027-03-09': 'longtaitou',
  '2027-06-09': 'duanwu', '2027-08-08': 'qixi', '2027-09-15': 'zhongqiu', '2027-10-08': 'chongyang',
  '2028-01-04': 'laba', '2028-01-19': 'xiaonian', '2028-01-25': 'chuxi', '2028-01-26': 'chunjie', '2028-02-09': 'yuanxiao', '2028-02-26': 'longtaitou',
  '2028-05-28': 'duanwu', '2028-08-26': 'qixi', '2028-10-03': 'zhongqiu', '2028-10-26': 'chongyang',
};
// 24 tiet khi: noi dung + ngay (gio Bac Kinh, 2026–2028)
const TIET = [
  ['小寒', 'Xiǎohán', '❄️', 'Tiểu hàn — rét đậm bắt đầu. Ngoài trời lạnh buốt, nhà nhà ăn lẩu cho ấm.'],
  ['大寒', 'Dàhán', '🧣', 'Đại hàn — tiết lạnh nhất năm. Mọi người tất bật sắm sửa đón Tết.'],
  ['立春', 'Lìchūn', '🌱', 'Lập xuân — mùa xuân bắt đầu. Có tục 咬春 “cắn xuân”: ăn bánh cuốn 春卷 hoặc củ cải.'],
  ['雨水', 'Yǔshuǐ', '🌦️', 'Vũ thủy — mưa xuân nhiều lên, cây cối bắt đầu đâm chồi.'],
  ['惊蛰', 'Jīngzhé', '⚡', 'Kinh trập — sấm xuân vang lên, đánh thức côn trùng ngủ đông.'],
  ['春分', 'Chūnfēn', '🥚', 'Xuân phân — ngày và đêm dài bằng nhau. Trẻ em thi dựng đứng quả trứng 竖蛋.'],
  ['清明', 'Qīngmíng', '🌿', 'Thanh minh — đi tảo mộ tưởng nhớ ông bà, rồi dạo chơi ngắm cảnh xuân 踏青.'],
  ['谷雨', 'Gǔyǔ', '🍵', 'Cốc vũ — mưa giúp lúa và ngũ cốc lớn nhanh, cũng là mùa hái trà xuân.'],
  ['立夏', 'Lìxià', '☀️', 'Lập hạ — mùa hè bắt đầu. Có tục cân người 称人 xem mình béo hay gầy đi.'],
  ['小满', 'Xiǎomǎn', '🌾', 'Tiểu mãn — hạt lúa mì bắt đầu chắc nhưng chưa đầy hẳn.'],
  ['芒种', 'Mángzhòng', '🧑‍🌾', 'Mang chủng — mùa nông bận rộn nhất: vừa gặt lúa mì vừa cấy lúa.'],
  ['夏至', 'Xiàzhì', '🍜', 'Hạ chí — ngày dài nhất năm. Phương Bắc có tục ăn mì 夏至面.'],
  ['小暑', 'Xiǎoshǔ', '🌞', 'Tiểu thử — trời bắt đầu nóng gắt.'],
  ['大暑', 'Dàshǔ', '🍉', 'Đại thử — nóng nhất năm. Mọi người ăn dưa hấu, uống trà cho mát.'],
  ['立秋', 'Lìqiū', '🍂', 'Lập thu — mùa thu bắt đầu. Có tục 贴秋膘: ăn thịt bồi bổ sau mùa hè.'],
  ['处暑', 'Chǔshǔ', '🌤️', 'Xử thử — hết nóng, trời dịu dần.'],
  ['白露', 'Báilù', '💧', 'Bạch lộ — sáng sớm có sương trắng đọng trên lá, đêm se lạnh.'],
  ['秋分', 'Qiūfēn', '🌽', 'Thu phân — ngày đêm dài bằng nhau, cũng là Ngày hội mùa của nông dân Trung Quốc.'],
  ['寒露', 'Hánlù', '🍁', 'Hàn lộ — sương lạnh, mùa ngắm lá đỏ trên núi bắt đầu.'],
  ['霜降', 'Shuāngjiàng', '🟠', 'Sương giáng — sương muối xuất hiện; người ta ăn quả hồng 柿子.'],
  ['立冬', 'Lìdōng', '🥟', 'Lập đông — mùa đông bắt đầu. Phương Bắc ăn sủi cảo 饺子.'],
  ['小雪', 'Xiǎoxuě', '🌨️', 'Tiểu tuyết — phương Bắc có tuyết rơi nhẹ.'],
  ['大雪', 'Dàxuě', '☃️', 'Đại tuyết — tuyết rơi nhiều, ngoài trời phủ trắng.'],
  ['冬至', 'Dōngzhì', '🥣', 'Đông chí — đêm dài nhất năm. Phương Bắc ăn sủi cảo 饺子, phương Nam ăn bánh trôi 汤圆.'],
];
// Ngay cac tiet (thu tu TIET: 小寒 → 冬至), tinh theo kinh do mat troi, gio Bac Kinh
const NGAY_TIET = {
  2026: ['01-05', '01-20', '02-04', '02-18', '03-05', '03-20', '04-05', '04-20', '05-05', '05-21', '06-05', '06-21', '07-07', '07-23', '08-07', '08-23', '09-07', '09-23', '10-08', '10-23', '11-07', '11-22', '12-07', '12-22'],
  2027: ['01-05', '01-20', '02-04', '02-19', '03-06', '03-21', '04-05', '04-20', '05-06', '05-21', '06-06', '06-21', '07-07', '07-23', '08-08', '08-23', '09-08', '09-23', '10-08', '10-23', '11-07', '11-22', '12-07', '12-22'],
  2028: ['01-06', '01-20', '02-04', '02-19', '03-05', '03-20', '04-04', '04-19', '05-05', '05-20', '06-05', '06-21', '07-06', '07-22', '08-07', '08-22', '09-07', '09-22', '10-08', '10-23', '11-07', '11-22', '12-06', '12-21'],
};
const TIET_THEO_NGAY = {};
Object.keys(NGAY_TIET).forEach((y) => NGAY_TIET[y].forEach((md, i) => { TIET_THEO_NGAY[y + '-' + md] = i; }));
// Chuyen van hoa (xoay vong theo ngay khi hom nay khong co le)
const CHUYEN = [
  { em: '🥟', zh: '饺子', py: 'jiǎozi', vn: 'Sủi cảo — món không thể thiếu dịp Tết ở phương Bắc. Hình giống thỏi vàng xưa nên tượng trưng cho may mắn.' },
  { em: '🥢', zh: '筷子', py: 'kuàizi', vn: 'Đũa. Ở Trung Quốc, đừng cắm đũa dựng đứng vào bát cơm — giống nén hương cúng, bị coi là kiêng.' },
  { em: '🍲', zh: '火锅', py: 'huǒguō', vn: 'Lẩu. Lẩu Trùng Khánh, Tứ Xuyên nổi tiếng cay tê nhờ ớt và hoa tiêu 花椒.' },
  { em: '🦆', zh: '北京烤鸭', py: 'Běijīng kǎoyā', vn: 'Vịt quay Bắc Kinh: da giòn, cuốn bánh tráng mỏng với hành và nước tương ngọt.' },
  { em: '🥮', zh: '月饼', py: 'yuèbing', vn: 'Bánh trung thu. Bánh tròn như mặt trăng, tượng trưng cho sự đoàn viên 团圆.' },
  { em: '🍵', zh: '茶', py: 'chá', vn: 'Trà. Trung Quốc có trà xanh 绿茶, trà ô long 乌龙茶, trà Phổ Nhĩ 普洱茶… Mời trà là phép lịch sự.' },
  { em: '🥛', zh: '豆浆油条', py: 'dòujiāng yóutiáo', vn: 'Bữa sáng quen thuộc: sữa đậu nành ăn với quẩy.' },
  { em: '🍜', zh: '长寿面', py: 'chángshòu miàn', vn: 'Mì trường thọ — ăn vào ngày sinh nhật. Sợi mì dài tượng trưng cho sống lâu.' },
  { em: '🥡', zh: '外卖', py: 'wàimài', vn: 'Đồ ăn giao tận nơi. Ở thành phố lớn, đặt món qua điện thoại có khi chỉ 30 phút là tới.' },
  { em: '📱', zh: '扫码支付', py: 'sǎo mǎ zhīfù', vn: 'Quét mã để trả tiền. Từ quán ăn vỉa hè đến chợ rau, ai cũng trả bằng điện thoại.' },
  { em: '🚄', zh: '高铁', py: 'gāotiě', vn: 'Tàu cao tốc, chạy khoảng 300–350 km/h. Bắc Kinh – Thượng Hải chỉ hơn 4 tiếng.' },
  { em: '🧱', zh: '长城', py: 'Chángchéng', vn: 'Vạn Lý Trường Thành. Câu nổi tiếng: 不到长城非好汉 — chưa đến Trường Thành chưa phải hảo hán.' },
  { em: '🏯', zh: '故宫', py: 'Gùgōng', vn: 'Cố Cung ở Bắc Kinh, hoàng cung của 24 vị hoàng đế, nay là bảo tàng lớn.' },
  { em: '🏞️', zh: '桂林山水', py: 'Guìlín shānshuǐ', vn: 'Núi non sông nước Quế Lâm. Người ta nói 桂林山水甲天下 — đẹp nhất thiên hạ.' },
  { em: '🌸', zh: '西湖', py: 'Xī Hú', vn: 'Hồ Tây ở Hàng Châu, nổi tiếng với cầu đá, chùa cổ và trà Long Tỉnh 龙井.' },
  { em: '🗿', zh: '兵马俑', py: 'Bīngmǎyǒng', vn: 'Đội quân đất nung ở Tây An, hơn 2.000 năm tuổi, mỗi bức tượng một gương mặt khác nhau.' },
  { em: '⛰️', zh: '黄山', py: 'Huáng Shān', vn: 'Hoàng Sơn ở An Huy: đá lạ, tùng cổ, biển mây — cảnh như tranh thủy mặc.' },
  { em: '🐼', zh: '熊猫', py: 'xióngmāo', vn: 'Gấu trúc sống ở vùng núi Tứ Xuyên, mỗi ngày ăn khoảng 12–38 kg tre.' },
  { em: '🪭', zh: '京剧', py: 'jīngjù', vn: 'Kinh kịch. Màu mặt nạ có ý nghĩa: đỏ là trung thành, đen là ngay thẳng, trắng là gian xảo.' },
  { em: '🥋', zh: '太极拳', py: 'tàijíquán', vn: 'Thái cực quyền. Sáng sớm ở công viên, nhiều ông bà tập những động tác chậm rãi, mềm mại.' },
  { em: '💃', zh: '广场舞', py: 'guǎngchǎng wǔ', vn: 'Nhảy ở quảng trường — buổi tối, các cô các bác rủ nhau nhảy theo nhạc ở công viên.' },
  { em: '✂️', zh: '剪纸', py: 'jiǎnzhǐ', vn: 'Cắt giấy. Tết đến người ta dán hoa giấy đỏ 窗花 lên cửa sổ.' },
  { em: '🪢', zh: '中国结', py: 'Zhōngguó jié', vn: 'Nút thắt Trung Quốc màu đỏ, treo trong nhà để cầu may mắn, bình an.' },
  { em: '🖌️', zh: '书法', py: 'shūfǎ', vn: 'Thư pháp — viết chữ Hán bằng bút lông. Tết hay viết chữ 福 (phúc) dán ngược: 福到了 “phúc đến rồi”.' },
  { em: '🪁', zh: '风筝', py: 'fēngzheng', vn: 'Diều. Thành phố Duy Phường 潍坊 có lễ hội diều quốc tế mỗi mùa xuân.' },
  { em: '🐲', zh: '十二生肖', py: 'shí’èr shēngxiào', vn: '12 con giáp. Khác Việt Nam: Trung Quốc có con thỏ 兔 thay cho con mèo.' },
  { em: '🔴', zh: '红色', py: 'hóngsè', vn: 'Màu đỏ là màu may mắn, vui vẻ — áo cưới truyền thống, bao lì xì, câu đối đều màu đỏ.' },
  { em: '8️⃣', zh: '八', py: 'bā', vn: 'Số 8 đọc gần giống 发 fā (phát tài) nên được ưa chuộng; số 4 gần với 死 sǐ nên hay bị tránh.' },
  { em: '🗣️', zh: '普通话', py: 'pǔtōnghuà', vn: 'Tiếng phổ thông — tiếng chung của cả nước. Ngoài ra còn tiếng Quảng Đông, Thượng Hải… nghe rất khác.' },
  { em: '🔤', zh: '拼音', py: 'pīnyīn', vn: 'Pinyin ra đời năm 1958 để giúp học đọc chữ Hán. Trẻ em Trung Quốc cũng học pinyin trước tiên!' },
  { em: '📚', zh: '汉字', py: 'hànzì', vn: 'Biết khoảng 2.500 chữ thường dùng là đọc được phần lớn báo chí. Cứ mỗi ngày vài chữ là tới!' },
  { em: '🧧', zh: '红包', py: 'hóngbāo', vn: 'Bao lì xì. Nay người ta còn gửi lì xì qua điện thoại và “giành” lì xì trong nhóm chat.' },
  { em: '🍡', zh: '糖葫芦', py: 'tánghúlu', vn: 'Kẹo hồ lô: quả sơn tra xiên que phủ đường giòn — món ăn vặt mùa đông ở Bắc Kinh.' },
  { em: '🥠', zh: '小笼包', py: 'xiǎolóngbāo', vn: 'Bánh bao nhỏ hấp lồng tre, bên trong có nước súp nóng. Cắn nhẹ, hút nước trước nhé!' },
  { em: '🏮', zh: '灯笼', py: 'dēnglong', vn: 'Đèn lồng đỏ treo trước cửa dịp lễ Tết, mang ý nghĩa đoàn viên và rực rỡ.' },
  { em: '🎋', zh: '竹子', py: 'zhúzi', vn: 'Cây tre — cùng mai, lan, cúc là “tứ quân tử” 四君子, tượng trưng cho người ngay thẳng.' },
];
// Le sap toi (dem nguoc) trong 45 ngay
const LE_DEM = 45;

/* ======================= Thu thach hom nay ======================= */
const VIEC = [
  { k: 'game', em: '🎲', tieu: 'Bốc thăm 1 trò chơi', mo: 'Máy chọn ngẫu nhiên một trò chơi để em ôn những bài em đã học. Thắng 1 màn là xong!', nut: '🎲 Bốc thăm & chơi' },
  { k: 'moi-ngay', em: '📅', tieu: 'Mỗi ngày một câu', mo: '3 bước nhỏ: nghe – nói – viết một câu trong bài em đang học. Chỉ khoảng 2 phút.', nut: 'Làm ngay', url: '/moi-ngay' },
  { k: 'game', em: '🎮', tieu: 'Chơi để ôn bài', mo: 'Hôm nay thử một trò mới chưa? Bốc thăm rồi ôn từ của chính bài em học.', nut: '🎲 Bốc thăm & chơi' },
  { k: 'luot', em: '🔥', tieu: 'Lướt Hán ngữ 3 phút', mo: 'Vuốt lên như xem video: mỗi thẻ một từ, một câu hay một câu đố nhỏ.', nut: 'Lướt ngay', url: '/luot', can: 'luot.html' },
  { k: 'on', em: '📖', tieu: 'Ôn hôm nay', mo: 'Từ đến hạn ôn và câu em từng sai đang chờ em. Làm xong là giữ được chuỗi ngày học.', nut: 'Mở phần ôn' },
  { k: 'the-chu', em: '🃏', tieu: 'Sưu tầm thẻ chữ Hán', mo: 'Luyện đúng chữ để mở thẻ mới trong bộ sưu tập của em.', nut: 'Mở thẻ chữ', url: '/the-chu', can: 'the-chu.html' },
  { k: 'truyen', em: '📚', tieu: 'Đọc 1 truyện song ngữ', mo: 'Truyện ngắn theo đúng cấp em học, có pinyin và nghĩa. Đọc xong nhận sao.', nut: 'Đọc truyện', url: '/truyen', can: 'truyen.html' },
];

/* ======================= du lieu bai (tu vung + anh) ======================= */
const baiCache = new Map();
function duLieuBai(url) {
  if (baiCache.has(url)) return baiCache.get(url);
  let out = { tu: [], anh: {} };
  const m = /^\/lessons\/([a-z0-9-]+)\.html$/.exec(String(url || ''));
  const file = m && path.join(PUB, 'js', m[1] + '-data.js');
  if (file && fs.existsSync(file)) {
    try {
      const sb = { window: {}, document: { addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; } } };
      vm.runInNewContext(fs.readFileSync(file, 'utf8') + '\n;this.__tu = typeof vocabData !== "undefined" ? vocabData : null; this.__tq = typeof trucQuanData !== "undefined" ? trucQuanData : null;', sb, { timeout: 2000 });
      const anh = {};
      const tq = sb.__tq || {};
      ((tq.khoiDong && tq.khoiDong.mon) || []).forEach((x) => { if (x && x.ten && x.src && !anh[x.ten]) anh[x.ten] = String(x.src); });
      (tq.capTu || []).forEach((c) => {
        const src = c && c.anh && c.anh[0] && c.anh[0].src;
        if (src) (c.tu || []).forEach((t) => { if (t && t.zh && !anh[t.zh]) anh[t.zh] = String(src); });
      });
      const tu = (sb.__tu || []).filter((v) => v && v.zh && v.vn && v.py && String(v.zh).length <= 6).map((v) => ({
        zh: String(v.zh), py: String(v.py), vn: String(v.vn).slice(0, 90), em: typeof v.em === 'string' ? v.em.slice(0, 8) : '',
        vd: v.ex_zh ? { zh: String(v.ex_zh).slice(0, 60), py: String(v.ex_py || '').slice(0, 120), vn: String(v.ex_vn || '').slice(0, 120) } : null,
      }));
      out = { tu, anh };
    } catch (e) { out = { tu: [], anh: {} }; }
  }
  baiCache.set(url, out);
  return out;
}
let IDIOMS = null;
function thanhNgu() {
  if (IDIOMS) return IDIOMS;
  IDIOMS = [];
  try {
    const sb = {};
    vm.runInNewContext(fs.readFileSync(path.join(PUB, 'js', 'idioms.js'), 'utf8') + '\n;this.__i = IDIOMS;', sb, { timeout: 2000 });
    IDIOMS = (sb.__i || []).filter((x) => x && x.zh && x.py && x.vn);
  } catch (e) { IDIOMS = []; }
  return IDIOMS;
}
// Cat doan van dai o ranh gioi cau (<= n ky tu)
function catCau(s, n) {
  s = String(s || '').trim();
  if (s.length <= n) return s;
  const cat = s.slice(0, n);
  const i = Math.max(cat.lastIndexOf('. '), cat.lastIndexOf('! '), cat.lastIndexOf('? '));
  return i > 40 ? cat.slice(0, i + 1) : cat.replace(/\s+\S*$/, '') + '…';
}

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'tin_ngay.json');
  let CO = null; // { text, link, linkTen, han, luc }
  const cache = new Map();
  let cacheNgay = '';

  /* ---------------- luu tru loi nhan cua co ---------------- */
  async function initTable() {
    if (d.USE_DB) await d.db().query('CREATE TABLE IF NOT EXISTS tin_ngay (k VARCHAR(32) NOT NULL PRIMARY KEY, data TEXT NOT NULL, updated_ms BIGINT NOT NULL DEFAULT 0)');
    await docCo();
  }
  function chuanCo(x) {
    x = x && typeof x === 'object' ? x : {};
    return {
      text: String(x.text || '').replace(/\r/g, '').trim().slice(0, 280),
      link: String(x.link || '').trim().slice(0, 300),
      linkTen: String(x.linkTen || '').trim().slice(0, 30),
      han: LA_NGAY.test(String(x.han || '')) ? String(x.han) : '',
      luc: Number(x.luc) || 0,
    };
  }
  async function docCo() {
    if (CO) return CO;
    let x = null;
    try {
      if (!d.USE_DB) x = (d.readJsonFile(FILE) || {}).co || null;
      else {
        const [r] = await d.db().query('SELECT data FROM tin_ngay WHERE k = ?', ['co']);
        if (r.length) x = JSON.parse(r[0].data);
      }
    } catch (e) { x = null; }
    CO = chuanCo(x);
    return CO;
  }
  async function ghiCo(x) {
    if (!d.USE_DB) { const all = d.readJsonFile(FILE) || {}; all.co = x; d.writeJsonFile(FILE, all); }
    else await d.db().query('INSERT INTO tin_ngay (k, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data = VALUES(data), updated_ms = VALUES(updated_ms)', ['co', JSON.stringify(x), Date.now()]);
    CO = x;
    cache.clear();
  }
  // Link an toan: duong dan trong web (/...) hoac http(s)
  function linkHopLe(s) {
    if (!s) return '';
    if (/^\/(?!\/)[^\s]*$/.test(s)) return s;
    try { const u = new URL(s); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; } catch (e) { return ''; }
  }

  /* ---------------- 1. Tu hom nay ---------------- */
  function tenBai(url) {
    const ml = d.mucLucBai ? d.mucLucBai() : null;
    const x = ml && ml.theoUrl[url];
    if (!x) return '';
    return [(ml.tenCap && ml.tenCap[x.lv]) || '', x.so != null ? 'Bài ' + x.so : ''].filter(Boolean).join(' · ');
  }
  function capCua(url) { const ml = d.mucLucBai ? d.mucLucBai() : null; const x = ml && ml.theoUrl[url]; return x ? x.lv : ''; }
  function tinTu(urls, gan, sai, hat) {
    urls = urls.filter((u) => duLieuBai(u).tu.length);
    if (!urls.length) urls = [BAI_THU];
    const chinh = urls.indexOf(gan) >= 0 ? gan : urls[bam(hat + 'b') % urls.length];
    const dsChinh = duLieuBai(chinh).tu.map((t) => Object.assign({ u: chinh }, t));
    const dsKhac = [];
    urls.filter((u) => u !== chinh).forEach((u) => duLieuBai(u).tu.forEach((t) => dsKhac.push(Object.assign({ u }, t))));
    const chon = [], thay = {};
    function lay(t) { if (chon.length < 3 && t && !thay[t.zh]) { thay[t.zh] = 1; chon.push(t); } }
    // 1 tu em hay sai (neu co), 2 tu bai gan nhat, 1 tu bai khac
    tron(dsChinh.concat(dsKhac).filter((t) => sai.indexOf(t.zh) >= 0), hat + 's').slice(0, 1).forEach(lay);
    const tc = tron(dsChinh, hat + 'c'), tk = tron(dsKhac, hat + 'k');
    tc.slice(0, 2).forEach(lay);
    tk.slice(0, 1).forEach(lay);
    tc.concat(tk).forEach(lay);
    if (!chon.length) return null;
    const the = chon.map((t) => ({
      k: 'tu', zh: t.zh, py: t.py, vn: t.vn, em: t.em, anh: duLieuBai(t.u).anh[t.zh] || '', vd: t.vd, nguon: tenBai(t.u), url: t.u,
      sai: sai.indexOf(t.zh) >= 0 ? 1 : 0,
    }));
    // Cau do nhanh: 1 trong cac tu vua xem, 3 lua chon nghia (nghia nhieu cua cung bai)
    const hoi = chon[bam(hat + 'q') % chon.length];
    const kho = duLieuBai(hoi.u).tu.concat(dsKhac).filter((t) => t.zh !== hoi.zh && t.vn !== hoi.vn);
    const nhieu = [], vnThay = {};
    tron(kho, hat + 'n').forEach((t) => { const v = t.vn.split(/[;,，]/)[0].trim(); if (nhieu.length < 2 && v && !vnThay[v] && v !== hoi.vn.split(/[;,，]/)[0].trim()) { vnThay[v] = 1; nhieu.push(t); } });
    if (nhieu.length === 2) {
      const nguoc = bam(hat + 'ng') % 2 === 1; // ngay le: nhin nghia chon chu
      const ds = tron([hoi].concat(nhieu), hat + 'o');
      the.push(nguoc
        ? { k: 'do', hoi: 'Chữ nào nghĩa là “' + hoi.vn.split(/[;,，]/)[0].trim() + '”?', chon: ds.map((t) => ({ zh: t.zh, py: t.py })), dung: ds.indexOf(hoi), giai: hoi.zh + ' ' + hoi.py + ' — ' + hoi.vn }
        : { k: 'do', hoi: '“' + hoi.zh + '” nghĩa là gì?', zh: hoi.zh, py: hoi.py, chon: ds.map((t) => ({ vn: t.vn.split(/[;,，]/)[0].trim() })), dung: ds.indexOf(hoi), giai: hoi.zh + ' ' + hoi.py + ' — ' + hoi.vn });
    }
    return { id: 'tu', ten: 'Từ hôm nay', ic: chon[0].zh.slice(0, 1), mau: 'do', the };
  }

  /* ---------------- 2. Cau noi hay ---------------- */
  function tinCau(ngayIdx) {
    const the = [];
    const c = CAU_HAY[((ngayIdx % CAU_HAY.length) + CAU_HAY.length) % CAU_HAY.length];
    the.push({ k: 'cau', nhan: 'Câu nói hay', zh: c.zh, py: c.py, vn: c.vn });
    const I = thanhNgu();
    if (I.length) {
      // trang chu hien IDIOMS[ngay % n] -> o day lech nua vong
      const x = I[(((ngayIdx + Math.floor(I.length / 2)) % I.length) + I.length) % I.length];
      the.push({ k: 'cau', nhan: 'Thành ngữ 成语', zh: x.zh, py: x.py, hv: x.hv || '', vn: x.tv ? x.vn + ' · ≈ ' + x.tv : x.vn, ghi: catCau(x.mean, 170), vd: x.ex && x.ex[0] ? { zh: x.ex[0].zh, py: x.ex[0].py, vn: x.ex[0].vn } : null });
    }
    return { id: 'cau', ten: 'Câu nói hay', ic: '言', mau: 'xanh', the };
  }

  /* ---------------- 3. Hom nay o Trung Quoc ---------------- */
  function leNgay(k) {
    const out = [];
    if (LICH_AM[k]) out.push(Object.assign({ loai: 'am' }, LE_AM[LICH_AM[k]]));
    if (LE_DUONG[k.slice(5)]) out.push(Object.assign({ loai: 'duong' }, LE_DUONG[k.slice(5)]));
    if (TIET_THEO_NGAY[k] != null) {
      const t = TIET[TIET_THEO_NGAY[k]];
      out.push({ loai: 'tiet', em: t[2], zh: t[0], py: t[1], vn: t[3] });
    }
    return out;
  }
  function tinTQ(ngay, ngayIdx) {
    const the = [];
    leNgay(ngay).forEach((x) => the.push({ k: 'tq', nhan: x.loai === 'tiet' ? 'Hôm nay là tiết ' + x.zh : 'Hôm nay ở Trung Quốc', em: x.em, zh: x.zh, py: x.py, vn: x.vn, nen: x.loai === 'tiet' ? 'tiet' : 'le' }));
    // Dang o tiet khi nao (khi hom nay khong phai ngay doi tiet)
    if (TIET_THEO_NGAY[ngay] == null) {
      for (let i = 1; i <= 16; i++) {
        const k = ngayCong(ngay, -i);
        if (TIET_THEO_NGAY[k] != null) {
          const t = TIET[TIET_THEO_NGAY[k]];
          the.push({ k: 'tq', nhan: 'Bây giờ đang là tiết ' + t[0] + ' (từ ' + ddmm(k) + ')', em: t[2], zh: t[0], py: t[1], vn: t[3], nen: 'tiet' });
          break;
        }
      }
    }
    // Dem nguoc toi le sap toi
    for (let i = 1; i <= LE_DEM; i++) {
      const k = ngayCong(ngay, i);
      const le = leNgay(k).filter((x) => x.loai !== 'tiet' || x.zh === '冬至' || x.zh === '清明')[0];
      if (le) {
        the.push({ k: 'tq', nhan: i === 1 ? 'Ngày mai là' : 'Còn ' + i + ' ngày nữa là', dem: i, em: le.em, zh: le.zh, py: le.py, vn: le.vn, nen: 'dem', ngayLe: ddmm(k) });
        break;
      }
    }
    // Chuyen van hoa: luon co 1 (2 neu con cho)
    const n = CHUYEN.length;
    the.push(Object.assign({ k: 'tq', nhan: 'Em có biết?', nen: 'chuyen' }, CHUYEN[((ngayIdx * 7) % n + n) % n]));
    if (the.length < 3) the.push(Object.assign({ k: 'tq', nhan: 'Em có biết?', nen: 'chuyen' }, CHUYEN[((ngayIdx * 7 + 3) % n + n) % n]));
    return { id: 'tq', ten: 'Trung Quốc', ic: (the[0] && the[0].em) || '🏮', mau: 'vang', emo: 1, the: the.slice(0, 4) };
  }

  /* ---------------- 4. Thu thach hom nay ---------------- */
  function tinViec(ngayIdx, cap, urls) {
    const ds = VIEC.filter((v) => !v.can || fs.existsSync(path.join(PUB, v.can)));
    const v = ds[((ngayIdx % ds.length) + ds.length) % ds.length];
    const hanh = v.k === 'game' ? { loai: 'game', cap: cap || '', bai: urls.slice(0, 12) } : v.k === 'on' ? { loai: 'cuon', sel: '#ohnCard' } : { loai: 'link', url: v.url };
    return { id: 'viec', ten: 'Thử thách', ic: v.em, mau: 'tim', emo: 1, the: [{ k: 'viec', em: v.em, tieu: v.tieu, mo: v.mo, nut: v.nut, hanh }] };
  }

  /* ---------------- 5. Co nhan ---------------- */
  function tinCo(ngay) {
    const c = CO || chuanCo(null);
    if (!c.text || (c.han && c.han < ngay)) return null;
    return { id: 'co', ten: 'Cô nhắn', ic: '👩‍🏫', mau: 'hong', emo: 1, the: [{ k: 'co', text: c.text, link: linkHopLe(c.link), linkTen: c.linkTen || 'Mở xem', luc: c.luc }] };
  }

  function phienBan(t) { return (bam(JSON.stringify(t.the)) % 1e8).toString(36); }

  async function soan(user, q) {
    const ngay = d.vnDayKey();
    const ngayIdx = soNgay(ngay);
    await docCo();
    let urls = [], gan = '', sai = [], cap = '', hat;
    const ml = d.mucLucBai ? d.mucLucBai() : { theoUrl: {}, theoCap: {} };
    if (user) {
      try {
        const on = await d.baiOnCua(user);
        urls = (on.urls || []).filter((u) => ml.theoUrl[u]);
        gan = on.gan || '';
        sai = (on.sai || []).filter((z) => typeof z === 'string');
        cap = on.cap || '';
      } catch (e) { /* van ra bai mac dinh */ }
      if (!urls.length) {
        const lv = ml.theoCap[user.capHoc] ? user.capHoc : ml.theoCap[user.level] ? user.level : '';
        if (lv && ml.theoCap[lv][0]) { urls = [ml.theoCap[lv][0].url]; cap = lv; }
      }
      hat = user.id + '|' + ngay;
    } else {
      let bai = String(q.bai || '');
      if (bai && !/\.html$/.test(bai)) bai += '.html';
      const lv = ml.theoCap[q.cap] ? String(q.cap) : '';
      if (ml.theoUrl[bai]) { urls = [bai]; gan = bai; cap = ml.theoUrl[bai].lv; }
      else if (lv && ml.theoCap[lv][0]) { urls = [ml.theoCap[lv][0].url]; cap = lv; }
      hat = 'khach|' + (urls[0] || '') + '|' + ngay;
    }
    if (!urls.length) { urls = [BAI_THU]; cap = cap || capCua(BAI_THU); }
    if (!cap) cap = capCua(urls[0]);
    const tin = [tinCo(ngay), tinTu(urls, gan, sai, hat), tinCau(ngayIdx), tinTQ(ngay, ngayIdx), tinViec(ngayIdx, cap, urls)].filter(Boolean);
    tin.forEach((t) => { t.v = phienBan(t); });
    return { ngay, tin };
  }

  app.get('/api/tin-ngay', d.asyncRoute(async (req, res) => {
    const ngay = d.vnDayKey();
    if (cacheNgay !== ngay) { cache.clear(); cacheNgay = ngay; }
    let user = null;
    const uid = d.optionalUserId ? await d.optionalUserId(req) : null;
    if (uid && d.findUserById) { try { user = await d.findUserById(uid); } catch (e) { user = null; } }
    const q = { cap: String(req.query.cap || '').slice(0, 20), bai: String(req.query.bai || '').slice(0, 80) };
    const key = user ? 'u|' + user.id : 'k|' + q.cap + '|' + q.bai;
    let x = cache.get(key);
    if (!x) {
      x = await soan(user, q);
      if (cache.size > 3000) cache.clear();
      cache.set(key, x);
    }
    res.set('Cache-Control', 'private, no-store');
    res.json(x);
  }));

  app.get('/api/admin/tin-ngay', d.requireAdmin, d.asyncRoute(async (req, res) => {
    res.json({ co: await docCo(), homNay: d.vnDayKey() });
  }));
  app.post('/api/admin/tin-ngay', d.requireAdmin, d.asyncRoute(async (req, res) => {
    const b = req.body || {};
    const x = chuanCo({ text: b.text, link: b.link, linkTen: b.linkTen, han: b.han, luc: Date.now() });
    if (x.link && !linkHopLe(x.link)) return res.status(400).json({ error: 'Link chưa đúng — dùng đường dẫn bắt đầu bằng / (vd /moi-ngay) hoặc https://…' });
    if (!x.text) { x.link = ''; x.linkTen = ''; x.han = ''; }
    await ghiCo(x);
    res.json({ co: x, homNay: d.vnDayKey() });
  }));

  return { initTable, _thu: { soan, leNgay, duLieuBai, LICH_AM, NGAY_TIET } };
};
