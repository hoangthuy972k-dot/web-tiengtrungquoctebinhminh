'use strict';
// "👥 Bạn cùng lớp" (/ban-lop, 2026-12-27, co giao: 'lam het' — huong 2 sau khi gon trang chu).
//  - Hoc sinh da vao lop thay the nho cua tung ban CUNG LOP: cap dang hoc, chuoi ngay hoc, sao tuan nay, so bai da hoc,
//    hom nay da hoc chua. Muc dich: thay ca lop cung hoc -> muon quay lai hoc (khong phai bang xep hang moi).
//  - An toan cho tre: chi ban cung lop xem duoc, chi ten goi ngan (2 chu cuoi), KHONG co email / anh / o nhan tin.
//  - Khong luu gi them: doc tu so lieu san co (scores, stars, users.cap_hoc). Nho 60 giay moi lop cho do ton truy van.
const NHO_MS = 60000;

module.exports = function (app, d) {
  const nho = new Map(); // classId -> { t, ds }

  async function lopCua(uid) {
    const st = await d.loadClassState();
    const r = (st.roster || []).find((x) => x.userId === uid);
    const id = r ? r.classId : st.members && st.members[uid] && st.members[uid].classId;
    if (!id) return null;
    const c = (st.classes || []).find((x) => x.id === id);
    if (!c) return null;
    const ten = new Map();
    const tenTk = await d.loadUserNames();
    (st.roster || []).forEach((x) => { if (x.classId === id && x.userId) ten.set(x.userId, x.name || tenTk[x.userId] || 'Bạn'); });
    Object.keys(st.members || {}).forEach((u) => { if (st.members[u] && st.members[u].classId === id && !ten.has(u)) ten.set(u, tenTk[u] || 'Bạn'); });
    return { id, ten: c.name, thanhVien: ten };
  }
  const tenNgan = (s) => { const p = String(s || 'Bạn').trim().split(/\s+/); return p.length > 2 ? p.slice(-2).join(' ') : p.join(' '); };

  // chuoi ngay hoc: so da dong bo tu may em (giong so tren trang chu) neu ngay hoc cuoi la hom nay / hom qua; khong thi 0
  function chuoiCua(sc, homNay, homQua) {
    const ngay = (sc && Array.isArray(sc.studyDays) ? sc.studyDays : []).filter((x) => typeof x === 'string').sort();
    const cuoi = ngay[ngay.length - 1] || '';
    if (cuoi !== homNay && cuoi !== homQua) return 0;
    if (sc.streak > 0) return Math.min(9999, Math.round(sc.streak));
    // so cu chua co streak: dem lui cac ngay lien tiep
    let n = 0, k = cuoi;
    const co = new Set(ngay);
    while (co.has(k) && n < 9999) { n++; k = d.vnDayKey(Date.parse(k + 'T12:00:00Z') - 86400000 - d.VN_OFFSET_MS); }
    return n;
  }

  async function dsLop(lop) {
    const cu = nho.get(lop.id);
    if (cu && Date.now() - cu.t < NHO_MS) return cu.ds;
    const homNay = d.vnDayKey(), homQua = d.vnDayKey(Date.now() - 86400000), tuan = d.vnWeekKey();
    const tenCap = (d.mucLucBai && d.mucLucBai() || {}).tenCap || {};
    const ds = [];
    for (const [uid, ten] of lop.thanhVien.entries()) {
      const [sc, sao, tk] = await Promise.all([
        d.loadScoreOf(uid).catch(() => null),
        d.loadStar(uid).catch(() => null),
        d.findUserById(uid).catch(() => null),
      ]);
      const cap = (tk && tk.capHoc) || (sc && sc.level) || '';
      const ngay = sc && Array.isArray(sc.studyDays) ? sc.studyDays : [];
      const hocSao = !!(sao && sao.day === homNay && ((sao.dayStars || 0) > 0 || (sao.dayAnswer || 0) > 0 || (sao.dayTasks || 0) > 0));
      ds.push({
        id: uid,
        ten: tenNgan(ten),
        cap: tenCap[cap] || '',
        chuoi: chuoiCua(sc, homNay, homQua),
        saoTuan: sao && sao.week === tuan ? Math.max(0, sao.weekStars || 0) : 0,
        baiHoc: sc && sc.lessonScores && typeof sc.lessonScores === 'object' ? Object.keys(sc.lessonScores).length : 0,
        homNay: ngay.indexOf(homNay) >= 0 || hocSao,
      });
    }
    nho.set(lop.id, { t: Date.now(), ds });
    return ds;
  }

  app.get('/api/ban-lop', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    const lop = await lopCua(uid);
    res.setHeader('Cache-Control', 'no-store');
    if (!lop) return res.json({ lop: null, ds: [] });
    const dsGoc = await dsLop(lop);
    // ho so tu dat (ho-so.js): biet danh + hinh dai dien — doc moi lan (khong nho 60 giay) de em vua doi la ban thay ngay
    const hs = d.hoSo ? await d.hoSo.nhieu(dsGoc.map((x) => x.id)).catch(() => ({})) : {};
    const ds = dsGoc.map((x) => ({
      // ma rieng cho trang nay (khong lo ma tai khoan); hat = 8 ky tu dau, de ve hinh mac dinh giong thanh tren cua ban do
      ma: x.id === uid ? 'em' : x.id.slice(0, 8), hat: x.id.slice(0, 8), ten: x.ten, bietDanh: (hs[x.id] && hs[x.id].bietDanh) || '',
      hdd: (hs[x.id] && hs[x.id].avatar) || null, cap: x.cap, chuoi: x.chuoi, saoTuan: x.saoTuan, baiHoc: x.baiHoc,
      homNay: x.homNay, laEm: x.id === uid,
    }));
    // da hoc hom nay len truoc, roi chuoi dai, roi sao tuan
    ds.sort((a, b) => (b.homNay - a.homNay) || (b.chuoi - a.chuoi) || (b.saoTuan - a.saoTuan) || a.ten.localeCompare(b.ten, 'vi'));
    res.json({ lop: { ten: lop.ten, siSo: ds.length, daHoc: ds.filter((x) => x.homNay).length }, ds });
  }));

  return {};
};
