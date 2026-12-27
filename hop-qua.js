'use strict';
// "🎁 Hộp quà mỗi ngày" (2026-12-27, co giao: hoc sinh ngay nao cung muon vao web).
//  - Moi em (da dang nhap) 1 hop / ngay VN. Mo hop: may chu boc qua (ngau nhien co trong so), mo lai trong ngay = tra dung qua cu.
//  - Qua: sao nho (1–3 thuong gap, 5 hiem, 10 rat hiem) + 1 the "câu chúc tiếng Trung" (bo suu tap 40 cau, uu tien cau em chua co).
//    Sao cong giong ruong vui-hoc.js: vao tong + sao tuan, KHONG tinh vao tran sao tro choi / sao hoc trong ngay
//    (mo hop khong phai la "da hoc" — khong giu chuoi ngay hoc).
//  - Chuoi mo hop: mo 7 ngay lien tiep -> ngay thu 7 (14, 21...) la HOP LON: sao chac chan >= 5 + uu tien the chuc vang.
//  - Khong tang the giu chuoi / do nong trai / the chu: cac he do khong co ham tang an toan tu module ngoai.
// Du lieu 1 em: { d: ngay mo gan nhat, chuoi, chuoiMax, soHop, saoTong, bo: { idChuc: so lan }, hom: { d, sao, chuc, moi, lon } }
// Luu: MySQL bang hop_qua (user_id, data, updated_ms) · khong DB: DATA_DIR/hop_qua.json.
const path = require('path');

// Câu chúc (id co dinh — dung lam khoa bo suu tap). vang: the chuc vang (hiem hon)
const CHUC = [
  { id: 'wsry', zh: '万事如意', py: 'wàn shì rú yì', vn: 'Vạn sự như ý — mọi việc đều suôn sẻ.' },
  { id: 'xxsc', zh: '心想事成', py: 'xīn xiǎng shì chéng', vn: 'Cầu được ước thấy.' },
  { id: 'stjk', zh: '身体健康', py: 'shēntǐ jiànkāng', vn: 'Chúc em luôn khỏe mạnh.' },
  { id: 'xxjb', zh: '学习进步', py: 'xuéxí jìnbù', vn: 'Chúc em học hành tiến bộ.' },
  { id: 'ttkx', zh: '天天开心', py: 'tiāntiān kāixīn', vn: 'Ngày nào cũng vui.' },
  { id: 'yffs', zh: '一帆风顺', py: 'yì fān fēng shùn', vn: 'Thuận buồm xuôi gió.' },
  { id: 'bbgs', zh: '步步高升', py: 'bù bù gāo shēng', vn: 'Mỗi bước một lên cao.' },
  { id: 'jbtm', zh: '金榜题名', py: 'jīn bǎng tí míng', vn: 'Thi đâu đỗ đó, tên ghi bảng vàng.', vang: 1 },
  { id: 'hyll', zh: '好运连连', py: 'hǎoyùn liánlián', vn: 'May mắn nối tiếp may mắn.' },
  { id: 'xkck', zh: '笑口常开', py: 'xiào kǒu cháng kāi', vn: 'Lúc nào cũng tươi cười.' },
  { id: 'qcsj', zh: '前程似锦', py: 'qiánchéng sì jǐn', vn: 'Tương lai rực rỡ như gấm hoa.', vang: 1 },
  { id: 'mdcg', zh: '马到成功', py: 'mǎ dào chénggōng', vn: 'Mã đáo thành công — làm gì cũng thành.', vang: 1 },
  { id: 'paxl', zh: '平安喜乐', py: 'píng’ān xǐlè', vn: 'Bình an và vui vẻ.' },
  { id: 'nnyy', zh: '年年有余', py: 'nián nián yǒu yú', vn: 'Năm nào cũng dư dả.' },
  { id: 'jxry', zh: '吉祥如意', py: 'jíxiáng rúyì', vn: 'Cát tường như ý.' },
  { id: 'mxcz', zh: '梦想成真', py: 'mèngxiǎng chéng zhēn', vn: 'Ước mơ thành sự thật.', vang: 1 },
  { id: 'jy', zh: '加油！', py: 'jiāyóu!', vn: 'Cố lên nào!' },
  { id: 'yqsl', zh: '一切顺利', py: 'yíqiè shùnlì', vn: 'Mọi việc thuận lợi.' },
  { id: 'kssl', zh: '考试顺利', py: 'kǎoshì shùnlì', vn: 'Chúc em thi cử thuận lợi.' },
  { id: 'ylyh', zh: '越来越好', py: 'yuè lái yuè hǎo', vn: 'Ngày càng tốt hơn.' },
  { id: 'kl1t', zh: '快乐每一天', py: 'kuàilè měi yì tiān', vn: 'Vui vẻ mỗi ngày.' },
  { id: 'hscs', zh: '好事成双', py: 'hǎo shì chéng shuāng', vn: 'Chuyện vui đến từng đôi.' },
  { id: 'djdl', zh: '大吉大利', py: 'dà jí dà lì', vn: 'Đại cát đại lợi.' },
  { id: 'pcwl', zh: '鹏程万里', py: 'péng chéng wàn lǐ', vn: 'Như chim bằng bay vạn dặm — tiền đồ rộng mở.', vang: 1 },
  { id: 'ylpa', zh: '一路平安', py: 'yí lù píng’ān', vn: 'Thượng lộ bình an.' },
  { id: 'qccz', zh: '青春常在', py: 'qīngchūn cháng zài', vn: 'Mãi trẻ trung.' },
  { id: 'xyyc', zh: '学业有成', py: 'xuéyè yǒu chéng', vn: 'Học hành thành đạt.' },
  { id: 'xfmm', zh: '幸福美满', py: 'xìngfú měimǎn', vn: 'Hạnh phúc viên mãn.' },
  { id: 'xqyy', zh: '喜气洋洋', py: 'xǐqì yángyáng', vn: 'Niềm vui tràn ngập.' },
  { id: 'ttxs', zh: '天天向上', py: 'tiāntiān xiàngshàng', vn: 'Mỗi ngày một tiến lên.' },
  { id: 'sssx', zh: '事事顺心', py: 'shì shì shùnxīn', vn: 'Việc gì cũng vừa lòng.' },
  { id: 'jkkl', zh: '健康快乐', py: 'jiànkāng kuàilè', vn: 'Khỏe mạnh và vui vẻ.' },
  { id: 'lmjs', zh: '龙马精神', py: 'lóng mǎ jīngshén', vn: 'Tinh thần hăng hái như long mã.', vang: 1 },
  { id: 'wsdj', zh: '万事大吉', py: 'wàn shì dà jí', vn: 'Mọi việc đều tốt lành.' },
  { id: 'xqyk', zh: '心情愉快', py: 'xīnqíng yúkuài', vn: 'Tâm trạng luôn vui tươi.' },
  { id: 'zrcg', zh: '早日成功', py: 'zǎo rì chénggōng', vn: 'Sớm ngày thành công.' },
  { id: 'cygj', zh: '财源广进', py: 'cáiyuán guǎng jìn', vn: 'Tiền vào như nước.' },
  { id: 'slyz', zh: '时来运转', py: 'shí lái yùn zhuǎn', vn: 'Vận may đã tới.' },
  { id: 'fxgz', zh: '福星高照', py: 'fúxīng gāo zhào', vn: 'Sao phúc chiếu rọi.', vang: 1 },
  { id: 'hhxx', zh: '好好学习', py: 'hǎohǎo xuéxí', vn: 'Học hành thật chăm nhé!' },
];
const THEO_ID = {};
CHUC.forEach((c) => { THEO_ID[c.id] = c; });
// Sao trong hop thuong / hop lon (trong so %)
const SAO_THUONG = [{ sao: 1, ts: 30 }, { sao: 2, ts: 30 }, { sao: 3, ts: 25 }, { sao: 5, ts: 11 }, { sao: 10, ts: 4 }];
const SAO_LON = [{ sao: 5, ts: 45 }, { sao: 8, ts: 35 }, { sao: 10, ts: 15 }, { sao: 15, ts: 5 }];
const CHUOI_LON = 7;
const VANG_TS = 0.12; // hop thuong: 12% ra the vang (neu con the vang chua co thi uu tien no)

function boc(bang) {
  let q = Math.random() * bang.reduce((s, o) => s + o.ts, 0);
  for (const o of bang) { if (q < o.ts) return o; q -= o.ts; }
  return bang[bang.length - 1];
}

module.exports = function (app, d) {
  const R = '/api/hop-qua';
  const FILE = path.join(d.DATA_DIR, 'hop_qua.json');
  const nguyen = (x, a, b) => { const n = Math.floor(Number(x)); return Number.isFinite(n) ? Math.max(a, Math.min(b, n)) : a; };
  const homQua = () => d.vnDayKey(Date.now() - 86400000);

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query(
      'CREATE TABLE IF NOT EXISTS hop_qua (' +
        'user_id VARCHAR(36) PRIMARY KEY, ' +
        'data TEXT NOT NULL, ' +
        'updated_ms BIGINT NOT NULL, ' +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE' +
      ')'
    );
  }
  function chuan(x) {
    x = x && typeof x === 'object' ? x : {};
    const bo = {};
    Object.keys(x.bo || {}).forEach((k) => { if (THEO_ID[k]) bo[k] = nguyen(x.bo[k], 1, 1e6); });
    const h = x.hom && typeof x.hom === 'object' ? x.hom : null;
    return {
      d: typeof x.d === 'string' ? x.d : '',
      chuoi: nguyen(x.chuoi, 0, 1e6), chuoiMax: nguyen(x.chuoiMax, 0, 1e6),
      soHop: nguyen(x.soHop, 0, 1e6), saoTong: nguyen(x.saoTong, 0, 1e9),
      bo,
      hom: h && typeof h.d === 'string' && THEO_ID[h.chuc] ? { d: h.d, sao: nguyen(h.sao, 0, 100), chuc: h.chuc, moi: h.moi ? 1 : 0, lon: h.lon ? 1 : 0 } : null,
    };
  }
  async function doc(uid) {
    let x = null;
    if (!d.USE_DB) x = (d.readJsonFile(FILE) || {})[uid] || null;
    else {
      const [rows] = await d.db().query('SELECT data FROM hop_qua WHERE user_id = ?', [uid]);
      if (rows.length) { try { x = JSON.parse(rows[0].data); } catch (e) { x = null; } }
    }
    return chuan(x);
  }
  async function ghi(uid, r) {
    if (!d.USE_DB) { const all = d.readJsonFile(FILE) || {}; all[uid] = r; d.writeJsonFile(FILE, all); return; }
    await d.db().query(
      'INSERT INTO hop_qua (user_id, data, updated_ms) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_ms=VALUES(updated_ms)',
      [uid, JSON.stringify(r), Date.now()]
    );
  }
  // moi doc/ghi cua 1 em chay lan luot
  const khoa = new Map();
  function tuanTu(uid, fn) {
    const p = (khoa.get(uid) || Promise.resolve()).catch(() => {}).then(fn);
    khoa.set(uid, p);
    const don = () => { if (khoa.get(uid) === p) khoa.delete(uid); };
    p.then(don, don);
    return p;
  }

  function giayToiMai() {
    const vn = Date.now() + d.VN_OFFSET_MS;
    return Math.max(1, Math.ceil((Math.ceil(vn / 86400000) * 86400000 - vn) / 1000));
  }
  function xem(r) {
    const ngay = d.vnDayKey();
    const daMo = !!(r.hom && r.hom.d === ngay);
    // chuoi con song neu hom nay hoac hom qua co mo
    const chuoi = r.d === ngay || r.d === homQua() ? r.chuoi : 0;
    const chuoiSau = daMo ? chuoi : chuoi + 1; // hop hom nay (chua mo) se la ngay thu may
    const conLon = daMo ? CHUOI_LON - (chuoi % CHUOI_LON) : (chuoiSau % CHUOI_LON === 0 ? 0 : CHUOI_LON - (chuoiSau % CHUOI_LON));
    const out = {
      ngay, daMo, chuoi, chuoiMax: r.chuoiMax, soHop: r.soHop, saoTong: r.saoTong,
      homNayLon: !daMo && chuoiSau % CHUOI_LON === 0, conLon, // conLon: con bao nhieu ngay toi hop lon (0 = hom nay)
      boCo: Object.keys(r.bo).length, boTong: CHUC.length, giayToiMai: giayToiMai(),
    };
    if (daMo) out.qua = quaXem(r.hom, r);
    return out;
  }
  function quaXem(h, r) {
    const c = THEO_ID[h.chuc];
    return { sao: h.sao, lon: !!h.lon, hiem: h.sao >= 5, chuc: { id: c.id, zh: c.zh, py: c.py, vn: c.vn, vang: !!c.vang }, moi: !!h.moi, lan: r.bo[c.id] || 1 };
  }

  app.get(R, d.requireAuth, d.asyncRoute(async (req, res) => {
    const r = await tuanTu(req.user.id, () => doc(req.user.id));
    res.json(xem(r));
  }));

  // Bo suu tap cau chuc cua em (the chua co chi hien dau ?)
  app.get(R + '/bo', d.requireAuth, d.asyncRoute(async (req, res) => {
    const r = await tuanTu(req.user.id, () => doc(req.user.id));
    res.json({ bo: CHUC.map((c) => (r.bo[c.id] ? { id: c.id, zh: c.zh, py: c.py, vn: c.vn, vang: !!c.vang, lan: r.bo[c.id] } : { id: c.id, vang: !!c.vang, chua: true })) });
  }));

  app.post(R + '/mo', d.requireAuth, d.asyncRoute(async (req, res) => {
    const uid = req.user.id;
    if (d.quaNhieu && d.quaNhieu('hop-qua', uid, 20, 60 * 1000)) return res.status(429).json({ error: 'Em bấm nhanh quá — chờ một chút rồi thử lại nhé.' });
    const x = await tuanTu(uid, async () => {
      const r = await doc(uid);
      const ngay = d.vnDayKey();
      if (r.hom && r.hom.d === ngay) return Object.assign(xem(r), { vuaMo: false }); // da mo: tra lai dung qua cu
      const chuoi = r.d === homQua() ? r.chuoi + 1 : 1;
      const lon = chuoi % CHUOI_LON === 0;
      const sao = boc(lon ? SAO_LON : SAO_THUONG).sao;
      // the chuc: uu tien the chua co; hop lon / may man -> the vang
      const chua = CHUC.filter((c) => !r.bo[c.id]);
      const muonVang = lon || Math.random() < VANG_TS;
      let nhom = chua.filter((c) => !!c.vang === muonVang);
      if (!nhom.length) nhom = chua.length && Math.random() < 0.8 ? chua : CHUC.filter((c) => !!c.vang === muonVang);
      if (!nhom.length) nhom = CHUC;
      const c = nhom[Math.floor(Math.random() * nhom.length)];
      const moi = !r.bo[c.id];
      // Cong sao vao tong + tuan (giong ruong vui hoc), ngoai tran sao tro choi
      const s = await d.loadStar(uid);
      d.rollStarDay(s);
      d.addStars(s, sao);
      await d.saveStar(uid, s);
      r.bo[c.id] = (r.bo[c.id] || 0) + 1;
      r.chuoi = chuoi; r.chuoiMax = Math.max(r.chuoiMax, chuoi); r.d = ngay;
      r.soHop += 1; r.saoTong += sao;
      r.hom = { d: ngay, sao, chuc: c.id, moi: moi ? 1 : 0, lon: lon ? 1 : 0 };
      await ghi(uid, r);
      return Object.assign(xem(r), { vuaMo: true, tongSao: s.total });
    });
    res.json(x);
  }));

  async function kiem(uid) { // tu-kiem.js (neu co giao them vao danh sach PHAN)
    const x = chuan({ d: d.vnDayKey(), chuoi: 1, soHop: 1, bo: { jy: 1 } });
    await ghi(uid, x); await ghi(uid, x);
    require('./tu-kiem').giong(await doc(uid), x, 'hộp quà');
  }
  return { initTable, kiem, _thu: { CHUC, SAO_THUONG, SAO_LON, chuan } };
};

// cay-chuc.js dung chung 40 cau chuc (the tang ban cung lop)
module.exports.CHUC = CHUC;
