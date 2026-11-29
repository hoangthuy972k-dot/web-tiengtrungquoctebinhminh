// "Tính năng nông trại được dùng" (muc trong tab "🎯 Học vs Chơi" o /admin) — 2026-11-29.
// De sau 1–2 tuan co giao thay tinh nang nao cua nong trai (~40 tinh nang) khong ai dung, roi quyet dinh an bot.
//
// Dem gi (moi hoc sinh / moi tinh nang / moi ngay gio VN):
//  - dung (uses): moi yeu cau POST /api/farm/... thanh cong (status < 400), quy ve 1 tinh nang theo duong dan
//    (/api/farm/xuong/... -> 'xuong', /api/farm/noel/tuyet/... -> 'noel-tuyet', /api/farm/act {a:'tuoi'} -> 'tuoi'...).
//    Bo qua: duong thu nghiem (/_...), danh dau "da xem" (xemnk, capxem, .../xem cua tiem/thue/tuthien/Tet),
//    viec client tu goi khi mo nong trai (cothuong/nhan, noel/qua/xin). GET chi tinh "thăm nông trại bạn" (/xem/:id).
//  - mo (opens): client goi POST /api/farm/mo { k: data-mo | id nut, t: tab } khi em bam 1 nut o thanh duoi
//    hoac trong bang "⋯ Thêm" (public/js/nong-trai.js). Khoa la ngoai danh sach thi gop vao 'khac'.
// Luu: gom trong bo nho, ghi 1 lan / phut (cung nhip voi farm_activity cua hoc-choi.js), giu 120 ngay.
//   MySQL: bang farm_feature_use (day, feature, user_id, uses, opens) — 1 dong / em / tinh nang / ngay
//          -> dem dung so em KHAC NHAU trong 7 / 14 / 30 ngay (khong cong don so em tung ngay).
//   File JSON (may thu): DATA_DIR/farm_feature_use.json { 'YYYY-MM-DD': { feature: { userId: [uses, opens] } } }
// Doc: GET /api/admin/farm-tinh-nang (chi giao vien, giu 5 phut; ?moi=1 doc lai ngay).
const path = require('path');

// Danh sach tinh nang (ten giong bang "⋯ Thêm" / So tay nong trai public/js/nong-trai-huongdan.js).
// nhom: trong | hoc | lam | ban | giai | cap | noel | tet | khac. Thu tu = thu tu hien khi bang nhau.
const TINH_NANG = [
  // 🌱 Trồng trọt & chăn nuôi
  ['trongtrot', '🌱', 'Trồng & thu hoạch cây', 'trong'],
  ['tuoi', '💧', 'Tưới cây (1 câu hỏi)', 'trong'],
  ['choan', '🍚', 'Cho vật nuôi ăn (3 câu hỏi)', 'trong'],
  ['tuoihet', '🚿', 'Tưới hết / Cho ăn hết (1 lượt câu hỏi)', 'trong'],
  ['nhat', '🥚', 'Nhặt trứng, sữa… của vật nuôi', 'trong'],
  ['cuahang', '🏪', 'Cửa hàng (mua, đặt đồ)', 'trong'],
  ['morong', '🏡', 'Mở rộng đất & nâng nhà', 'trong'],
  ['sapxep', '↔️', 'Sắp xếp nông trại (dời, cất, phóng to)', 'trong'],
  ['kho', '🧺', 'Kho · bán nông sản', 'trong'],
  ['quangay', '🎁', 'Quà mỗi ngày', 'trong'],
  ['gioqua', '🧺', 'Giỏ quà trong bụi cây', 'trong'],
  ['ruong', '🗝️', 'Rương quà', 'trong'],
  ['nhanvat', '🧑‍🌾', 'Nhân vật & trang phục', 'trong'],
  ['doisao', '⭐', 'Đổi sao lấy xu', 'trong'],
  ['thientai', '⛈️', 'Thiên tai & khiên bảo vệ', 'trong'],
  // 📚 Học & thử thách
  ['nhiemvu', '🎯', 'Học hôm nay & nhiệm vụ', 'hoc'],
  ['chuhan', '字', 'Thử thách chữ Hán', 'hoc'],
  ['vuon', '🌷', 'Vườn từ khó', 'hoc'],
  ['cay7', '🌸', 'Cây chăm chỉ', 'hoc'],
  ['truyen', '📖', 'Câu chuyện làng Tre Xanh', 'hoc'],
  ['bando', '🗺️', 'Bản đồ phiêu lưu', 'hoc'],
  ['bonmua', '🌦️', 'Bốn mùa 春夏秋冬', 'hoc'],
  ['thoitiet', '📻', 'Bản tin thời tiết', 'hoc'],
  ['homthu', '✉️', 'Hòm thư làng 信箱', 'hoc'],
  ['baotang', '🏛️', 'Bảo tàng nông trại', 'hoc'],
  ['sotay', '📒', 'Sổ tay nông trại', 'hoc'],
  ['thiduatuan', '📊', 'Thi đua tuần (bảng sao)', 'hoc'],
  ['thuthachlop', '🏆', 'Thưởng Thử thách cả lớp', 'hoc'],
  // 💰 Làm ăn
  ['donhang', '📦', 'Đơn hàng', 'lam'],
  ['sapban', '🛒', 'Sạp bán hàng của em', 'lam'],
  ['nhahang', '🍜', 'Bếp & nhà hàng', 'lam'],
  ['cho', '📈', 'Chợ nông sản', 'lam'],
  ['tiem', '🏬', 'Cửa hàng riêng', 'lam'],
  ['daugia', '🔨', 'Đấu giá', 'lam'],
  ['xuong', '🏭', 'Nhà máy chế biến', 'lam'],
  ['nhancong', '👷', 'Nhân công', 'lam'],
  ['xuatkhau', '🚚', 'Xuất khẩu', 'lam'],
  ['lai', '🧬', 'Lai giống', 'lam'],
  ['chodem', '🏮', 'Chợ đêm 夜市', 'lam'],
  ['hoicho', '🎪', 'Hội chợ nông sản', 'lam'],
  ['thuonglai', '🧑‍💼', 'Thương lái', 'lam'],
  ['hdtuan', '📋', 'Đơn hàng thị trấn tuần', 'lam'],
  ['cholop', '🛍️', 'Mua sạp của bạn · mặc cả', 'lam'],
  ['canmua', '📝', 'Cần mua (đăng nhu cầu)', 'lam'],
  ['thue', '🧾', 'Thuế nông trại', 'lam'],
  // 👫 Cùng bạn bè
  ['thitran', '🏘️', 'Thị trấn của lớp', 'ban'],
  ['thamban', '❤️', 'Thăm nông trại bạn', 'ban'],
  ['tim', '💗', 'Thả tim cho bạn', 'ban'],
  ['giup', '🤲', 'Giúp bạn tưới cây / cho ăn', 'ban'],
  ['tang', '🎀', 'Tặng bạn nông sản', 'ban'],
  ['chao', '👋', 'Gửi lời chào', 'ban'],
  ['nhatky', '💬', 'Câu hỏi & trả lời trong nhật ký', 'ban'],
  ['tinnhan', '✏️', 'Nhắn tin tự do', 'ban'],
  ['cungnhau', '🤝', 'Cùng nhau (bảng)', 'ban'],
  ['congtrinh', '🧱', 'Công trình chung của lớp', 'ban'],
  ['lehoichung', '🥟', 'Lễ hội chung (nấu món)', 'ban'],
  ['banhoc', '👫', 'Bạn học cặp đôi', 'ban'],
  ['thachdauch', '⚔️', 'Thách đấu chữ Hán (8 câu)', 'ban'],
  ['thachdau', '⏱️', 'Thách đấu học 24 giờ', 'ban'],
  ['congdong', '🌏', 'Cộng đồng', 'ban'],
  ['cup', '🏆', 'Cúp các trại', 'ban'],
  ['binhchon', '👍', 'Nông trại đẹp (bình chọn)', 'ban'],
  ['tuthien', '🎁', 'Từ thiện · Tặng quà', 'ban'],
  ['thuongtt', '🏅', 'Thưởng thị trấn', 'ban'],
  ['covu', '📣', 'Cổ vũ lớp khác', 'ban'],
  ['loidai', '🥊', 'Lôi đài', 'ban'],
  ['dukhach', '🧳', 'Du khách', 'ban'],
  ['bangtin', '📌', 'Bảng tin thị trấn', 'ban'],
  ['uoc', '🌠', 'Cây điều ước', 'ban'],
  // 🎲 Giải trí
  ['vongquay', '🎡', 'Vòng quay may mắn', 'giai'],
  ['hocau', '🎣', 'Hồ câu cá', 'giai'],
  ['thucung', '🐶', 'Thú cưng 宠物', 'giai'],
  // 🏅 Cấp độ & cài đặt
  ['capdo', '🏅', 'Cấp độ & phần thưởng', 'cap'],
  ['caphd', '🌟', 'Hoạt động cấp cao (bảng)', 'cap'],
  ['nhakinh', '🏡', 'Nhà kính', 'cap'],
  ['chuyengia', '🎓', 'Nhiệm vụ chuyên gia', 'cap'],
  ['lehoi', '🎪', 'Lễ hội nông trại (cấp cao)', 'cap'],
  ['hoctro', '👩‍🏫', 'Kèm học trò', 'cap'],
  ['chedonhe', '🪶', 'Chế độ nhẹ (cài đặt)', 'cap'],
  ['gocnhin', '🧭', 'Góc nhìn 3D (cài đặt)', 'cap'],
  // 🎄 Mùa Noel (17/11 – 6/1)
  ['noel-cay', '🎄', 'Cây thông Noel (treo đồ)', 'noel'],
  ['noel-tat', '🧦', 'Treo tất Noel', 'noel'],
  ['noel-thiep', '💌', 'Thiệp Giáng sinh', 'noel'],
  ['noel-tuyet', '⛄', 'Đắp người tuyết', 'noel'],
  ['noel-tv', '📚', 'Học từ Noel', 'noel'],
  ['noel-lich', '📅', 'Lịch Noel', 'noel'],
  ['noel-qua', '🎅', 'Quà ông già Noel (bắt hộp quà)', 'noel'],
  ['noel-sangnhat', '✨', 'Thị trấn sáng nhất (nhận thưởng)', 'noel'],
  ['noel-namoi', '🎆', 'Đếm ngược năm mới', 'noel'],
  // 🧧 Tết
  ['tet', '🧧', 'Lễ hội Tết', 'tet'],
  // 🏠 Trang chủ (2026-11-29: co giao muon biet hoc sinh co bam 'Tiep tuc hoc' / 'Hom nay em on gi' khong) — client public/js/dem-trang-chu.js
  ['tc-xem', '🏠', 'Mở trang chủ (đã đăng nhập, 1 lần/ngày)', 'trangchu'],
  ['tc-hoctiep', '▶️', 'Tiếp tục học · nút Học tiếp', 'trangchu'],
  ['tc-chonbai', '📖', 'Tiếp tục học · nút Chọn bài khác', 'trangchu'],
  ['tc-on-batdau', '📅', 'Hôm nay em ôn gì · nút Bắt đầu / Làm tiếp', 'trangchu'],
  ['tc-on-xong', '🏁', 'Hôm nay em ôn gì · làm xong cả kế hoạch', 'trangchu'],
  ['tc-on-moi', '🆕', 'Hôm nay em ôn gì · Học bài mới (khi hết việc ôn)', 'trangchu'],
  ['tc-baitap', '📌', 'Lớp của em · bấm Làm bài / Nộp bài', 'trangchu'],
  ['tc-nav-capdo', '🎓', 'Thanh bên · chọn bài theo Cấp độ', 'trangchu'],
  ['tc-nav-on', '🗓', 'Thanh bên · Hôm nay ôn gì', 'trangchu'],
  ['tc-nav-kh', '📚', 'Thanh bên · Khóa học của tôi', 'trangchu'],
  ['tc-tu-mo', '📖', '3 từ hôm nay · mở trang học (từ thông báo)', 'trangchu'],
  ['tc-tu-xong', '🎯', '3 từ hôm nay · làm xong đố nhanh', 'trangchu'],
  // khac
  ['khac', '❔', 'Khác (chưa phân loại)', 'khac'],
];
const NHOM = { trong: '🌱 Trồng trọt & chăn nuôi', hoc: '📚 Học & thử thách', lam: '💰 Làm ăn', ban: '👫 Cùng bạn bè',
  giai: '🎲 Giải trí', cap: '⚙ Cấp độ & cài đặt', noel: '🎄 Mùa Noel', tet: '🧧 Mùa Tết', trangchu: '🏠 Trang chủ (học bài)', khac: '❔ Khác' };
const CO = new Set(TINH_NANG.map((x) => x[0]));

// /api/farm/act { a } -> tinh nang
const ACT = {
  trong: 'trongtrot', trongHet: 'trongtrot', thu: 'trongtrot', tuoi: 'tuoi', choan: 'choan', nhat: 'nhat',
  ban: 'kho', mua: 'cuahang', dat: 'cuahang', doi: 'sapxep', cat: 'sapxep', phongto: 'sapxep', trangtri: 'noel-cay',
  morong: 'morong', nangnha: 'morong', qua: 'quangay', don: 'donhang', dondb: 'donhang', sap: 'sapban', gosap: 'sapban',
  nhanvat: 'nhanvat', chai: 'gioqua', ruong: 'ruong', nau: 'nhahang', phucvu: 'nhahang', nvqua: 'nhiemvu',
  doisao: 'doisao', quay: 'vongquay',
};
// doan dau duong dan -> tinh nang (POST)
const DAU = {
  thientai: 'thientai', tuoihet: 'tuoihet', chuhan: 'chuhan', hocau: 'hocau', tim: 'tim', giup: 'giup', tang: 'tang', chao: 'chao',
  tin: 'nhatky', traloi: 'nhatky', tn: 'tinnhan', nhucau: 'canmua', macca: 'cholop', muasap: 'cholop',
  thuonglai: 'thuonglai', hd: 'hdtuan', nhakinh: 'nhakinh', chuyengia: 'chuyengia', lehoi: 'lehoi', hoctro: 'hoctro',
  ct: 'congtrinh', lh: 'lehoichung', hb: 'banhoc', td: 'thachdauch', thuongtt: 'thuongtt', covu: 'covu', ld: 'loidai',
  dukhach: 'dukhach', bangtin: 'bangtin', uoc: 'uoc', dep: 'binhchon', tdh: 'thachdau', vuon: 'vuon', cay7: 'cay7',
  mk: 'cho', tiem: 'tiem', dg: 'daugia', xuong: 'xuong', nc: 'nhancong', xk: 'xuatkhau', pl: 'bando', truyen: 'truyen',
  tuthien: 'tuthien', thue: 'thue', lai: 'lai', chodem: 'chodem', thucung: 'thucung', bonmua: 'bonmua',
  thoitiet: 'thoitiet', homthu: 'homthu', baotang: 'baotang', hoicho: 'hoicho', tet: 'tet', thuthachlop: 'thuthachlop',
};
const NOEL = { treo: 'noel-cay', cay: 'noel-cay', tat: 'noel-tat', thiep: 'noel-thiep', tuyet: 'noel-tuyet', tv: 'noel-tv',
  lich: 'noel-lich', qua: 'noel-qua', sangnhat: 'noel-sangnhat', namoi: 'noel-namoi' };
// POST khong tinh: danh dau da xem / client tu goi khi mo nong trai
const BO = /^\/(cothuong\/nhan|noel\/qua\/xin|(tiem|thue|tuthien)\/xem|tet\/lx\/xem)$/;

// nut bam (data-mo[:tab] hoac id nut) -> tinh nang
const NUT = {
  cuahang: 'cuahang', 'cuahang:dat': 'morong', kho: 'kho', 'kho:bep': 'nhahang', thitran: 'thitran', don: 'donhang',
  hoc: 'nhiemvu', 'hoc:muc': 'nhiemvu', 'hoc:chuhan': 'chuhan', 'hoc:thidua': 'thiduatuan',
  chung: 'cungnhau', 'chung:hd': 'hdtuan', congdong: 'congdong', 'congdong:tl': 'thuonglai',
  thidua: 'cup', 'thidua:cup': 'cup', 'thidua:dep': 'binhchon', 'thidua:tdh': 'thachdau', 'thidua:ke': 'cup',
  tuthien: 'tuthien', vuon: 'vuon', cay7: 'cay7', thientai: 'thientai', vongquay: 'vongquay',
  'kt-sotay': 'sotay', 'kt-truyen': 'truyen', 'kt-pl': 'bando', 'kt-mk': 'cho', 'kt-xuong': 'xuong', 'kt-tiem': 'tiem',
  'kt-nc': 'nhancong', 'kt-xk': 'xuatkhau', 'kt-dg': 'daugia', 'kt-thue': 'thue',
  'cap-capdo': 'capdo', 'cap-hd': 'caphd', 'cap-hd:nk': 'nhakinh', 'cap-hd:cg': 'chuyengia', 'cap-hd:le': 'lehoi', 'cap-hd:ht': 'hoctro',
  ntChuHan: 'chuhan', ntVongQuay: 'vongquay', ntHoCauNut: 'hocau', ntThemVuon: 'vuon', ntThemQua: 'tuthien',
  ntCheDoNhe: 'chedonhe', ntGocNhin: 'gocnhin', ntvThem: 'noel-tv', ntThemLai: 'lai', ntHcnTtNut: 'hoicho',
  baotang: 'baotang', bonmua: 'bonmua', chodem: 'chodem', hoicho: 'hoicho', homthu: 'homthu', lai: 'lai',
  'noel-lich': 'noel-lich', 'noel-thiep': 'noel-thiep', 'noel-tuyet': 'noel-tuyet', 'noel-tv': 'noel-tv',
  tet: 'tet', thoitiet: 'thoitiet', thucung: 'thucung',
};
// nut trang chu: khoa 'tc-...' trung ten tinh nang
TINH_NANG.forEach((x) => { if (x[3] === 'trangchu') NUT[x[0]] = x[0]; });
function nutRaTinhNang(k, t) {
  k = String(k || '').slice(0, 40); t = String(t || '').slice(0, 20);
  if (!/^[\w-]+$/.test(k)) return null;
  return NUT[k + ':' + t] || NUT[k] || 'khac';
}

// 1 yeu cau /api/farm -> { f: tinh nang, mo: 1 neu la luot mo bang } | null (khong dem)
function phanLoaiTN(method, p, body) {
  if (method === 'GET') return /^\/xem\/[^/]+$/.test(p) ? { f: 'thamban' } : null;
  if (method !== 'POST' || /(^|\/)_/.test(p)) return null;
  if (p === '/mo') {
    const f = nutRaTinhNang(body && body.k, body && body.t);
    if (f && /^tc-/.test(f)) return { f }; // nut trang chu: tinh la 1 lan dung (cot 'Số em' dem ca em nay)
    return f ? { f, mo: 1 } : null;
  }
  if (p === '/act') {
    const a = String((body && body.a) || '');
    if (a === 'xemnk' || a === 'capxem') return null;
    return { f: ACT[a] || 'khac' };
  }
  if (BO.test(p)) return null;
  const seg = p.split('/').filter(Boolean);
  if (!seg.length) return null;
  if (seg[0] === 'noel') return { f: NOEL[seg[1]] || 'khac' };
  return { f: DAU[seg[0]] || 'khac' };
}

module.exports = function (app, o) {
  const NGAY = 864e5;
  const GIU_NGAY = 120;
  const NHO_MS = 5 * 60 * 1000;
  const FILE = path.join(o.DATA_DIR, 'farm_feature_use.json');
  const hanGiu = () => new Date(Date.now() - GIU_NGAY * NGAY).toISOString().slice(0, 10);

  const dem = new Map(); // 'ngay|feature|userId' -> { u, m } chua ghi
  // Goi tu middleware /api/farm cua hoc-choi.js (truoc cac route nong trai)
  function ghiNhan(req, res) {
    let loai = null;
    try { loai = phanLoaiTN(req.method, req.path, req.body); } catch (e) { loai = null; }
    if (!loai) return;
    res.on('finish', () => {
      try {
        if (res.statusCode >= 400 || !req.user || !req.user.id) return;
        const k = o.vnDayKey() + '|' + loai.f + '|' + req.user.id;
        const x = dem.get(k) || { u: 0, m: 0 };
        if (loai.mo) x.m++; else x.u++;
        dem.set(k, x);
      } catch (e) { /* khong bao gio lam hong nong trai */ }
    });
  }

  // Luot mo bang (client goi khi bam nut o thanh duoi / bang "Thêm") — chi tra ok, viec dem o ghiNhan.
  // hoc-choi.js goi ham nay SAU khi gan middleware /api/farm (route gan truoc thi middleware khong chay).
  function ganRoute() {
    app.post('/api/farm/mo', o.requireAuth, (req, res) => { res.json({ ok: true }); });
  }

  let dangGhi = null, donNgay = '';
  async function ghi() {
    if (dangGhi) return dangGhi;
    if (!dem.size) return;
    const ds = Array.from(dem, ([k, x]) => { const p = k.split('|'); return { ngay: p[0], f: p[1], uid: p.slice(2).join('|'), x }; });
    dem.clear();
    dangGhi = (async () => {
      try {
        if (!o.USE_DB) {
          const all = o.readJsonFile(FILE) || {};
          ds.forEach(({ ngay, f, uid, x }) => {
            const m = all[ngay] || (all[ngay] = {});
            const g = m[f] || (m[f] = {});
            const r = g[uid] || (g[uid] = [0, 0]);
            r[0] += x.u; r[1] += x.m;
          });
          const han = hanGiu();
          Object.keys(all).forEach((d) => { if (d < han) delete all[d]; });
          o.writeJsonFile(FILE, all);
          return;
        }
        for (let i = 0; i < ds.length; i += 200) {
          const lo = ds.slice(i, i + 200);
          await o.db().query(
            'INSERT INTO farm_feature_use (day, feature, user_id, uses, opens) VALUES ' + lo.map(() => '(?,?,?,?,?)').join(',') +
              ' ON DUPLICATE KEY UPDATE uses = uses + VALUES(uses), opens = opens + VALUES(opens)',
            lo.flatMap(({ ngay, f, uid, x }) => [ngay, f, uid, x.u, x.m])
          );
        }
        // don dong qua 120 ngay: moi ngay 1 lan
        const homNay = o.vnDayKey();
        if (donNgay !== homNay) { donNgay = homNay; await o.db().query('DELETE FROM farm_feature_use WHERE day < ?', [hanGiu()]); }
      } catch (err) {
        console.error('Tinh nang nong trai — khong ghi duoc bo dem:', err.message);
      }
    })().finally(() => { dangGhi = null; });
    return dangGhi;
  }
  setInterval(ghi, 60 * 1000).unref();

  async function initTable() {
    if (!o.USE_DB) return;
    await o.db().query(
      'CREATE TABLE IF NOT EXISTS farm_feature_use (' +
        'day CHAR(10) NOT NULL, feature VARCHAR(32) NOT NULL, user_id VARCHAR(36) NOT NULL, ' +
        'uses INT NOT NULL DEFAULT 0, opens INT NOT NULL DEFAULT 0, ' +
        'PRIMARY KEY (day, feature, user_id), INDEX idx_ft (feature, day), ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
    await o.db().query('DELETE FROM farm_feature_use WHERE day < ?', [hanGiu()]);
    donNgay = o.vnDayKey();
  }

  // ---------------- Tong hop cho trang quan tri ----------------
  function ngayTru(n) { // ngay VN cach day n ngay (n = 6 -> cua so 7 ngay tinh ca hom nay)
    return o.vnDayKey(Date.now() - n * NGAY);
  }
  async function tongHop() {
    await ghi();
    const CUA_SO = [7, 14, 30];
    const tuCua = {}; CUA_SO.forEach((n) => { tuCua[n] = ngayTru(n - 1); });
    const kq = {}; CUA_SO.forEach((n) => { kq[n] = { hsNT: 0, tn: {} }; });
    const cuoi = {}; // feature -> ngay cuoi co dung / mo (trong 120 ngay)
    let demTu = null;
    if (!o.USE_DB) {
      const all = o.readJsonFile(FILE) || {};
      const ngays = Object.keys(all).sort();
      demTu = ngays[0] || null;
      const nguoi = {}; CUA_SO.forEach((n) => { nguoi[n] = { tat: new Set(), tn: {} }; });
      ngays.forEach((ngay) => Object.keys(all[ngay] || {}).forEach((f) => {
        const g = all[ngay][f] || {};
        Object.keys(g).forEach((uid) => {
          const r = g[uid] || [0, 0];
          if ((r[0] || 0) + (r[1] || 0) > 0 && (!cuoi[f] || ngay > cuoi[f])) cuoi[f] = ngay;
          CUA_SO.forEach((n) => {
            if (ngay < tuCua[n]) return;
            const t = kq[n].tn[f] || (kq[n].tn[f] = { dung: 0, mo: 0 });
            t.dung += r[0] || 0; t.mo += r[1] || 0;
            const s = nguoi[n].tn[f] || (nguoi[n].tn[f] = { hs: new Set(), hsDung: new Set() });
            s.hs.add(uid); if (r[0] > 0) s.hsDung.add(uid);
            nguoi[n].tat.add(uid);
          });
        });
      }));
      CUA_SO.forEach((n) => {
        kq[n].hsNT = nguoi[n].tat.size;
        Object.keys(nguoi[n].tn).forEach((f) => { kq[n].tn[f].hs = nguoi[n].tn[f].hs.size; kq[n].tn[f].hsDung = nguoi[n].tn[f].hsDung.size; });
      });
    } else {
      const [[mn]] = await o.db().query('SELECT MIN(day) AS d FROM farm_feature_use');
      demTu = mn && mn.d ? String(mn.d) : null;
      const [cs] = await o.db().query('SELECT feature, MAX(day) AS d FROM farm_feature_use GROUP BY feature');
      cs.forEach((r) => { cuoi[r.feature] = String(r.d); });
      for (const n of CUA_SO) {
        const [rows] = await o.db().query(
          'SELECT feature, COUNT(DISTINCT user_id) AS hs, COUNT(DISTINCT CASE WHEN uses > 0 THEN user_id END) AS hsDung, ' +
            'SUM(uses) AS dung, SUM(opens) AS mo FROM farm_feature_use WHERE day >= ? GROUP BY feature', [tuCua[n]]);
        rows.forEach((r) => { kq[n].tn[r.feature] = { hs: Number(r.hs) || 0, hsDung: Number(r.hsDung) || 0, dung: Number(r.dung) || 0, mo: Number(r.mo) || 0 }; });
        const [[t]] = await o.db().query('SELECT COUNT(DISTINCT user_id) AS n FROM farm_feature_use WHERE day >= ?', [tuCua[n]]);
        kq[n].hsNT = Number(t && t.n) || 0;
      }
    }
    // danh sach tinh nang: du ca tinh nang chua ai dung; khoa la (neu co) them vao cuoi
    const ds = TINH_NANG.map(([k, ic, ten, nhom]) => ({ k, ic, ten, nhom }));
    const la = new Set();
    Object.keys(cuoi).forEach((k) => { if (!CO.has(k)) la.add(k); });
    CUA_SO.forEach((n) => Object.keys(kq[n].tn).forEach((k) => { if (!CO.has(k)) la.add(k); }));
    la.forEach((k) => ds.push({ k, ic: '❔', ten: k, nhom: 'khac' }));
    ds.forEach((x) => {
      x.cuoi = cuoi[x.k] || null;
      CUA_SO.forEach((n) => { const t = kq[n].tn[x.k]; x['d' + n] = t ? [t.hs || 0, t.hsDung || 0, t.dung || 0, t.mo || 0] : [0, 0, 0, 0]; });
    });
    // 'khac' khong co so lieu thi khong hien
    const out = ds.filter((x) => x.k !== 'khac' || x.cuoi);
    return {
      taoLuc: Date.now(), homNay: o.vnDayKey(), demTu, nhom: NHOM,
      cuaSo: CUA_SO.map((n) => ({ n, tu: tuCua[n], hsNT: kq[n].hsNT })),
      ds: out, // d7/d14/d30 = [so em (dung hoac mo), so em dung, luot dung, luot mo]
    };
  }

  let nho = null, dangTinh = null;
  app.get('/api/admin/farm-tinh-nang', o.requireAdmin, o.asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (nho && Date.now() - nho.taoLuc < NHO_MS && req.query.moi !== '1') return res.json(Object.assign({ nho: true }, nho));
    if (!dangTinh) dangTinh = tongHop().finally(() => { dangTinh = null; });
    nho = await dangTinh;
    res.json(nho);
  }));

  return { ghiNhan, ganRoute, ghi, initTable };
};
module.exports.phanLoaiTN = phanLoaiTN;
module.exports.TINH_NANG = TINH_NANG;
