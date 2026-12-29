'use strict';
// 🔐 Mật thất chữ Hán (/mat-that, 2026-12-29) — mỗi ngày 1 căn phòng khóa kín cho mỗi mức (Dễ: HSK 1–2 · Khó: HSK 3–4).
// Em bị nhốt trong thư phòng ông đồ. 4 đồ vật có 4 ổ khóa, mở được ổ nào thì nhận 1 mảnh giấy (1 chữ của câu mật mã 4 chữ):
//   0 📚 Tủ sách — khóa SỐ NÉT: đếm số nét của 3 chữ Hán
//   1 🖼️ Bức tranh — khóa THANH ĐIỆU: chọn thanh cho từng chữ của 1 từ 2 chữ (gợi ý: nghe đọc)
//   2 🧰 Rương gỗ — khóa CÂU: xếp các mảnh thành câu đúng (có nghĩa tiếng Việt)
//   3 🏮 Đèn lồng — khóa BỘ THỦ: chọn chữ có bộ cho trước
//   4 🚪 Cửa — ghép 4 mảnh giấy thành câu chúc / thành ngữ 4 chữ -> thoát!
// Thời gian = lúc thoát − lúc bắt đầu + 15 giây mỗi lần sai + 30 giây mỗi ổ có dùng gợi ý. Thoát càng nhanh càng nhiều ⭐ (5 -> 1), 1 lần / ngày / mức.
// Đáp án KHÔNG gửi xuống máy trước khi em thoát (máy chủ kiểm từng ổ).
// Đã đăng nhập: máy chủ giữ đồng hồ + ổ đã mở, có bảng "Lớp em hôm nay". Khách: chơi được, máy tự tính giờ, không có sao.
// Luu: MySQL bang mat_that · khong DB: DATA_DIR/mat_that.json { ngay: { 'uid|muc': { bd, xong, sai, gy, ket, giay } } } (giu 3 ngay).
const path = require('path');
const crypto = require('crypto');

const MUC = {
  de: { ten: 'Dễ', cap: ['hsk1', 'hsk1v3', 'hsk2', 'hsk2v3'], stMax: 12, cau: [5, 10], o: [4, 6] },
  kho: { ten: 'Khó', cap: ['hsk3', 'hsk3v3', 'hsk4', 'hsk4v3'], stMax: 16, cau: [7, 14], o: [5, 7] },
};
const NGAY_DAU = '2026-12-29';
const PHAT_SAI = 15, PHAT_GOI_Y = 30;
// cau mat ma o cua (4 chu)
const CAU_CUA = {
  de: [
    ['学习进步', 'xuéxí jìnbù', 'Học hành tiến bộ'], ['身体健康', 'shēntǐ jiànkāng', 'Sức khỏe dồi dào'],
    ['新年快乐', 'xīnnián kuàilè', 'Chúc mừng năm mới'], ['生日快乐', 'shēngrì kuàilè', 'Chúc mừng sinh nhật'],
    ['天天开心', 'tiāntiān kāixīn', 'Ngày nào cũng vui'], ['一路平安', 'yílù píng\'ān', 'Thượng lộ bình an'],
    ['万事如意', 'wànshì rúyì', 'Vạn sự như ý'], ['心想事成', 'xīn xiǎng shì chéng', 'Muốn gì được nấy'],
    ['好好学习', 'hǎohǎo xuéxí', 'Chăm chỉ học hành'], ['天天向上', 'tiāntiān xiàngshàng', 'Mỗi ngày một tiến bộ'],
    ['欢迎光临', 'huānyíng guānglín', 'Hoan nghênh quý khách'], ['工作顺利', 'gōngzuò shùnlì', 'Công việc thuận lợi'],
    ['家庭幸福', 'jiātíng xìngfú', 'Gia đình hạnh phúc'], ['马到成功', 'mǎ dào chénggōng', 'Mã đáo thành công'],
    ['恭喜发财', 'gōngxǐ fācái', 'Chúc phát tài'], ['一帆风顺', 'yì fān fēng shùn', 'Thuận buồm xuôi gió'],
    ['一模一样', 'yì mú yí yàng', 'Giống hệt nhau'], ['五颜六色', 'wǔ yán liù sè', 'Đủ màu sắc'],
    ['人山人海', 'rén shān rén hǎi', 'Biển người đông nghịt'], ['自由自在', 'zìyóu zìzài', 'Tự do tự tại'],
  ],
  kho: [
    ['熟能生巧', 'shú néng shēng qiǎo', 'Quen tay hay việc'], ['入乡随俗', 'rù xiāng suí sú', 'Nhập gia tùy tục'],
    ['画蛇添足', 'huà shé tiān zú', 'Vẽ rắn thêm chân (làm thừa lại hỏng việc)'], ['守株待兔', 'shǒu zhū dài tù', 'Ôm cây đợi thỏ'],
    ['对牛弹琴', 'duì niú tán qín', 'Đàn gảy tai trâu'], ['井底之蛙', 'jǐng dǐ zhī wā', 'Ếch ngồi đáy giếng'],
    ['亡羊补牢', 'wáng yáng bǔ láo', 'Mất bò mới lo làm chuồng (sửa sai vẫn còn kịp)'], ['一举两得', 'yì jǔ liǎng dé', 'Một công đôi việc'],
    ['半途而废', 'bàn tú ér fèi', 'Bỏ dở giữa chừng'], ['三心二意', 'sān xīn èr yì', 'Không chuyên tâm, đứng núi này trông núi nọ'],
    ['一心一意', 'yì xīn yí yì', 'Một lòng một dạ'], ['千方百计', 'qiān fāng bǎi jì', 'Trăm phương ngàn kế'],
    ['口是心非', 'kǒu shì xīn fēi', 'Miệng nói một đằng, lòng nghĩ một nẻo'], ['九牛一毛', 'jiǔ niú yì máo', 'Chín trâu mất một sợi lông (rất nhỏ bé)'],
    ['七上八下', 'qī shàng bā xià', 'Lòng thấp thỏm không yên'], ['乱七八糟', 'luàn qī bā zāo', 'Lộn xộn, bừa bộn'],
    ['东张西望', 'dōng zhāng xī wàng', 'Nhìn ngó lung tung'], ['四面八方', 'sì miàn bā fāng', 'Bốn phương tám hướng'],
    ['自言自语', 'zì yán zì yǔ', 'Tự nói một mình'], ['学无止境', 'xué wú zhǐ jìng', 'Việc học không bao giờ là đủ'],
    ['百发百中', 'bǎi fā bǎi zhòng', 'Bách phát bách trúng'], ['胸有成竹', 'xiōng yǒu chéng zhú', 'Đã tính sẵn trong lòng'],
    ['拔苗助长', 'bá miáo zhù zhǎng', 'Nóng vội hỏng việc (nhổ mạ cho mau lớn)'], ['一石二鸟', 'yì shí èr niǎo', 'Một mũi tên trúng hai đích'],
  ],
};
// ten bo phan (o khoa den long) — chi dung bo phan co trong bang nay
const TEN_BO = { '氵': 'thủy – nước', '亻': 'nhân – người', '口': 'khẩu – miệng', '木': 'mộc – cây', '女': 'nữ – con gái', '扌': 'thủ – tay',
  '讠': 'ngôn – lời nói', '日': 'nhật – mặt trời', '月': 'nguyệt – trăng', '艹': 'thảo – cỏ', '宀': 'miên – mái nhà', '辶': 'sước – bước đi',
  '心': 'tâm – trái tim', '忄': 'tâm – trái tim (đứng)', '纟': 'mịch – sợi tơ', '钅': 'kim – kim loại', '土': 'thổ – đất', '门': 'môn – cửa',
  '目': 'mục – mắt', '禾': 'hòa – cây lúa', '米': 'mễ – gạo', '火': 'hỏa – lửa', '灬': 'hỏa – lửa (4 chấm)', '力': 'lực – sức',
  '刂': 'đao – con dao (đứng)', '阝': 'phụ – gò đất', '饣': 'thực – ăn', '衤': 'y – áo', '礻': 'thị – thần', '犭': 'khuyển – con chó',
  '冫': 'băng – nước đá', '王': 'vương – vua', '贝': 'bối – vỏ sò', '车': 'xa – xe', '马': 'mã – ngựa', '子': 'tử – con', '田': 'điền – ruộng',
  '页': 'hiệt – đầu', '雨': 'vũ – mưa', '广': 'nghiễm – mái che', '疒': 'nạch – bệnh', '走': 'tẩu – chạy', '石': 'thạch – đá',
  '白': 'bạch – trắng', '立': 'lập – đứng', '山': 'sơn – núi', '足': 'túc – chân', '又': 'hựu – lại', '寸': 'thốn – tấc', '夕': 'tịch – buổi tối',
  '尸': 'thi – thây', '巾': 'cân – khăn', '彳': 'xích – bước chân', '攵': 'phộc – đánh nhẹ', '欠': 'khiếm – thiếu', '穴': 'huyệt – hang' };
// bo phan nhin giong nhau (bien the) — chu nhieu khong duoc chua ca bien the
const BIEN_THE = { '氵': '水', '水': '氵', '亻': '人', '人': '亻', '扌': '手', '手': '扌', '忄': '心', '心': '忄', '讠': '言', '言': '讠', '钅': '金', '金': '钅',
  '饣': '食', '食': '饣', '纟': '糸', '糸': '纟', '礻': '示', '示': '礻', '衤': '衣', '衣': '衤', '犭': '犬', '犬': '犭', '灬': '火', '火': '灬', '刂': '刀', '刀': '刂' };
let IDS = null;
function bangTach() { // bang tach chu cua tro Ghep bo thu (public/js/tro-nha-bothu-data.js)
  if (IDS) return IDS;
  try { IDS = require(path.join(__dirname, 'public', 'js', 'tro-nha-bothu-data.js')).CHU || {}; } catch (e) { IDS = {}; }
  return IDS;
}
// moi bo phan cua chu (tach long nhau qua bang)
function boPhan(c) {
  const T = bangTach(), o = new Set();
  (function di(x, n) {
    const e = T[x];
    if (!e || n > 4) return;
    e.manh.forEach((m) => { o.add(m); if (m !== x) di(m, n + 1); });
  })(c, 0);
  return o;
}
const laHan = (s) => /^[\u3400-\u9fff]+$/.test(s);
const DAU_THANH = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
// thanh dieu cua tung am tiet theo thu tu dau trong pinyin (chi dung khi moi am tiet deu co dau)
function thanhCua(py) {
  const t = [];
  for (const ch of String(py).normalize('NFD')) if (DAU_THANH[ch]) t.push(DAU_THANH[ch]);
  return t;
}
const boDauThanh = (py) => String(py).normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC');
const saoCho = (giay) => (giay <= 180 ? 5 : giay <= 300 ? 4 : giay <= 480 ? 3 : giay <= 720 ? 2 : 1);
const demBit = (n) => { let c = 0; for (let i = 0; i < 8; i++) if (n & (1 << i)) c++; return c; };

function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function tron(ds, r) { const a = ds.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

module.exports = function (app, d) {
  const FILE = path.join(d.DATA_DIR, 'mat_that.json');
  let nho = null, KHO = null;
  const phong = new Map(); // 'ngay|muc' -> phong (tinh 1 lan / ngay)

  async function initTable() {
    if (!d.USE_DB) return;
    await d.db().query('CREATE TABLE IF NOT EXISTS mat_that (ngay CHAR(10) NOT NULL, user_id VARCHAR(36) NOT NULL, muc VARCHAR(4) NOT NULL, bd BIGINT NOT NULL, xong INT NOT NULL, sai INT NOT NULL, gy INT NOT NULL, ket BIGINT NOT NULL, giay INT NOT NULL, PRIMARY KEY (ngay, user_id, muc), KEY k_mt_ngay (ngay))');
  }
  const sanSang = initTable().catch((e) => console.error('Mat that: khong tao duoc bang —', e.message));

  // kho du lieu cho moi muc (lap 1 lan): chu (so net, bo), tu 2 chu co du thanh, cau vi du, tu dien de tach cau
  function kho() {
    if (KHO) return KHO;
    KHO = {};
    const ml = d.mucLucBai();
    // tu dien chung (HSK 1–4) de tach cau thanh manh
    const tuDien = new Set();
    Object.keys(MUC).forEach((m) => MUC[m].cap.forEach((lv) => (ml.theoCap[lv] || []).forEach((b) => {
      (d.tuVungBai(b.url) || []).forEach((v) => { const zh = String(v.zh || '').trim(); if (laHan(zh)) tuDien.add(zh); });
    })));
    Object.keys(MUC).forEach((m) => {
      const M = MUC[m], chu = new Map(), tu2 = new Map(), cau = new Map();
      M.cap.forEach((lv) => (ml.theoCap[lv] || []).forEach((b) => {
        (d.tuVungBai(b.url) || []).forEach((v) => {
          const zh = String(v.zh || '').trim();
          if (!laHan(zh)) return;
          (v.han || []).forEach((h) => {
            const st = Math.floor(Number(h && h.st));
            if (!h || !h.c || !laHan(h.c) || h.c.length !== 1 || !st || st < 2 || st > M.stMax || chu.has(h.c)) return;
            chu.set(h.c, { c: h.c, st, rad: String(h.rad || '').trim() });
          });
          if (zh.length === 2 && v.py && v.vn && !tu2.has(zh) && !/riêng/i.test(String(v.pos || ''))) {
            const t = thanhCua(v.py);
            if (t.length === 2 && !/[0-9]/.test(v.py)) tu2.set(zh, { zh, py: String(v.py), vn: String(v.vn), thanh: t, url: b.url, cap: ml.tenCap[lv] || lv, so: b.so });
          }
          const ex = String(v.ex || '').trim(), exVn = String(v.exVn || '').trim();
          const than = ex.replace(/[。！？!?.]+$/, '');
          if (ex && exVn && laHan(than) && than.length >= M.cau[0] && than.length <= M.cau[1] && !cau.has(than)) {
            cau.set(than, { than, cuoi: ex.slice(than.length) || '。', vn: exVn });
          }
        });
      }));
      const tach = (s) => { // tach cau thanh manh theo tu dien (tu dai nhat, toi da 4 chu)
        const o = [];
        for (let i = 0; i < s.length;) {
          let k = Math.min(4, s.length - i);
          while (k > 1 && !tuDien.has(s.substr(i, k))) k--;
          o.push(s.substr(i, k)); i += k;
        }
        return o;
      };
      const dsCau = [];
      cau.forEach((c) => {
        const o = tach(c.than);
        // manh 1 chu phai la tu co nghia (khong tach ten rieng / tu la thanh tung chu)
        if (o.length >= M.o[0] && o.length <= M.o[1] && new Set(o).size >= 3 && o.every((t) => t.length > 1 || tuDien.has(t))) dsCau.push(Object.assign({}, c, { o }));
      });
      const dsChu = [...chu.values()].sort((a, b) => (a.c < b.c ? -1 : 1));
      // o khoa bo thu: chi chu co trong bang tach (biet chac chu gom nhung bo phan nao); bo phan phai co ten + >= 2 chu
      const T = bangTach(), coTach = dsChu.filter((x) => T[x.c]), theoBo = new Map();
      coTach.forEach((x) => {
        x.bp = boPhan(x.c);
        x.bp.forEach((k) => { if (TEN_BO[k] && k !== x.c) (theoBo.get(k) || theoBo.set(k, []).get(k)).push(x); });
      });
      KHO[m] = {
        chu: dsChu,
        tu2: [...tu2.values()].sort((a, b) => (a.zh < b.zh ? -1 : 1)),
        cau: dsCau.sort((a, b) => (a.than < b.than ? -1 : 1)),
        bo: [...theoBo.entries()].filter(([, ds]) => ds.length >= 2).sort((a, b) => (a[0] < b[0] ? -1 : 1)),
        coTach,
      };
    });
    return KHO;
  }

  const soPhong = (ngay) => Math.round((Date.parse(ngay + 'T00:00:00Z') - Date.parse(NGAY_DAU + 'T00:00:00Z')) / 86400000) + 1;
  // phong cua ngay: bam (ngay + muc) -> may nao cung giong nhau, khong doan truoc duoc
  function phongNgay(ngay, m) {
    const key = ngay + '|' + m;
    if (phong.has(key)) return phong.get(key);
    const K = kho()[m];
    if (!K || K.chu.length < 10 || !K.tu2.length || !K.cau.length || !K.bo.length) return null;
    const h = crypto.createHash('sha256').update('mat-that|' + m + '|' + ngay).digest();
    const r = rng(h.readUInt32BE(0));
    const chon = (ds) => ds[Math.floor(r() * ds.length)];
    // 0 so net: 3 chu khac nhau
    const ba = [];
    while (ba.length < 3) { const x = chon(K.chu); if (!ba.some((y) => y.c === x.c)) ba.push(x); }
    // 1 thanh dieu
    const tu = chon(K.tu2);
    // 2 cau: tron manh, khong trung thu tu goc
    const cau = chon(K.cau);
    let thu = tron(cau.o.map((_, i) => i), r);
    for (let n = 0; n < 6 && thu.every((v, i) => cau.o[v] === cau.o[i]); n++) thu = tron(thu, r);
    // 3 bo thu: 1 chu dung + 3 chu bo khac
    const [bo, dsBo] = chon(K.bo);
    const dung = chon(dsBo);
    const sai = [];
    for (let n = 0; sai.length < 3 && n < 400; n++) {
      const x = chon(K.coTach);
      if (x.c === dung.c || x.c === bo || x.bp.has(bo) || (BIEN_THE[bo] && x.bp.has(BIEN_THE[bo])) || sai.some((y) => y.c === x.c)) continue;
      sai.push(x);
    }
    if (sai.length < 3) return null;
    const bon = tron([dung].concat(sai), r);
    // 4 cua: cau 4 chu, moi o khoa cho 1 chu (thu tu tron)
    const cc = chon(CAU_CUA[m]);
    const viTri = tron([0, 1, 2, 3], r);
    const x = {
      ngay, m, so: soPhong(ngay),
      k0: ba, k1: tu, k2: { cau, thu }, k3: { bo, rad: bo + ' (' + TEN_BO[bo] + ')', bon, dung: bon.indexOf(dung) },
      cua: { zh: cc[0], py: cc[1], vn: cc[2], viTri },
    };
    phong.set(key, x);
    if (phong.size > 12) phong.delete(phong.keys().next().value);
    return x;
  }
  const manh = (p, k) => p.cua.zh[p.cua.viTri[k]];
  // de bai gui xuong may (khong co dap an)
  function deBai(p) {
    return [
      { ten: 'Tủ sách', ic: '📚', loai: 'net', chu: p.k0.map((x) => x.c) },
      { ten: 'Bức tranh', ic: '🖼️', loai: 'thanh', zh: p.k1.zh, py: boDauThanh(p.k1.py), vn: p.k1.vn },
      { ten: 'Rương gỗ', ic: '🧰', loai: 'cau', o: p.k2.thu.map((i) => p.k2.cau.o[i]), cuoi: p.k2.cau.cuoi, vn: p.k2.cau.vn },
      { ten: 'Đèn lồng', ic: '🏮', loai: 'bo', bo: p.k3.rad.replace(/\s+/g, ' '), chon: p.k3.bon.map((x) => x.c) },
    ];
  }
  function loiGiai(p) {
    return {
      cua: { zh: p.cua.zh, py: p.cua.py, vn: p.cua.vn },
      k0: p.k0.map((x) => ({ c: x.c, st: x.st })),
      k1: { zh: p.k1.zh, py: p.k1.py, vn: p.k1.vn, cap: p.k1.cap, so: p.k1.so, link: '/?hoc=' + p.k1.url.slice('/lessons/'.length, -'.html'.length) },
      k2: { cau: p.k2.cau.than + p.k2.cau.cuoi, vn: p.k2.cau.vn },
      k3: { c: p.k3.bon[p.k3.dung].c, rad: p.k3.rad },
    };
  }
  // kiem 1 o khoa -> { dung, them (goi y khi sai) }
  function kiem(p, k, tl) {
    if (k === 0) {
      const a = Array.isArray(tl) ? tl.map(Number) : [];
      const n = p.k0.filter((x, i) => a[i] === x.st).length;
      return { dung: n === 3, them: { dungSo: n } };
    }
    if (k === 1) {
      const a = Array.isArray(tl) ? tl.map(Number) : [];
      const n = p.k1.thanh.filter((t, i) => a[i] === t).length;
      return { dung: n === 2, them: { dungSo: n } };
    }
    if (k === 2) {
      const a = Array.isArray(tl) ? tl.map(Number) : [];
      const o = p.k2.thu.map((i) => p.k2.cau.o[i]);
      if (a.length !== o.length || new Set(a).size !== a.length || a.some((i) => !(i >= 0 && i < o.length))) return { dung: false, them: { dau: 0 } };
      const s = a.map((i) => o[i]);
      let dau = 0;
      while (dau < s.length && s[dau] === p.k2.cau.o[dau]) dau++;
      return { dung: s.join('') === p.k2.cau.than, them: { dau } };
    }
    if (k === 3) return { dung: Number(tl) === p.k3.dung, them: {} };
    if (k === 4) return { dung: String(tl || '') === p.cua.zh, them: {} };
    return { dung: false, them: {} };
  }
  function goiYCho(p, k) {
    if (k === 2) { const o = p.k2.thu.map((i) => p.k2.cau.o[i]); return { dau: o.indexOf(p.k2.cau.o[0]) }; }
    if (k === 3) return { bo: p.k3.bon.map((_, i) => i).filter((i) => i !== p.k3.dung).slice(0, 2) };
    if (k === 4) return { dau: p.cua.zh[0] };
    return {};
  }

  /* ── luu ket qua ── */
  function docFile() { if (!nho) nho = d.readJsonFile(FILE) || {}; return nho; }
  async function lay(ngay, uid, m) {
    await sanSang;
    if (!d.USE_DB) { const x = (docFile()[ngay] || {})[uid + '|' + m]; return x ? Object.assign({}, x) : null; }
    const [r] = await d.db().query('SELECT bd, xong, sai, gy, ket, giay FROM mat_that WHERE ngay = ? AND user_id = ? AND muc = ?', [ngay, uid, m]);
    if (!r.length) return null;
    return { bd: Number(r[0].bd), xong: r[0].xong, sai: r[0].sai, gy: r[0].gy, ket: Number(r[0].ket), giay: r[0].giay };
  }
  async function ghi(ngay, uid, m, x) {
    await sanSang;
    if (!d.USE_DB) {
      const f = docFile();
      (f[ngay] || (f[ngay] = {}))[uid + '|' + m] = x;
      Object.keys(f).sort().slice(0, -3).forEach((k) => { delete f[k]; });
      d.writeJsonFile(FILE, f);
      return;
    }
    await d.db().query('INSERT INTO mat_that (ngay, user_id, muc, bd, xong, sai, gy, ket, giay) VALUES (?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE bd = VALUES(bd), xong = VALUES(xong), sai = VALUES(sai), gy = VALUES(gy), ket = VALUES(ket), giay = VALUES(giay)',
      [ngay, uid, m, x.bd, x.xong, x.sai, x.gy, x.ket, x.giay]);
  }
  async function caNgay(ngay) {
    await sanSang;
    if (!d.USE_DB) return Object.entries(docFile()[ngay] || {}).map(([k, x]) => Object.assign({ uid: k.split('|')[0], muc: k.split('|')[1] }, x));
    const [r] = await d.db().query('SELECT user_id, muc, ket, giay FROM mat_that WHERE ngay = ? AND ket > 0', [ngay]);
    if (Math.random() < 0.02) d.db().query('DELETE FROM mat_that WHERE ngay < ?', [d.vnDayKey(Date.now() - 4 * 86400000)]).catch(() => {});
    return r.map((x) => ({ uid: x.user_id, muc: x.muc, ket: Number(x.ket), giay: x.giay }));
  }

  const mucCua = (q) => (q === 'kho' ? 'kho' : 'de');
  const cuaGui = (x) => (x ? { bd: x.bd, xong: [0, 1, 2, 3].map((k) => !!(x.xong & (1 << k))), sai: x.sai, gy: demBit(x.gy), ket: x.ket, giay: x.giay } : null);
  const uidCua = async (req) => (d.optionalUserId ? await d.optionalUserId(req) : null);
  function chan(req, res) {
    const ip = d.clientIp ? d.clientIp(req) : req.ip;
    if (d.quaNhieu && d.quaNhieu('mat-that', ip, 60, 60000)) { res.status(429).json({ error: 'Em bấm nhanh quá — đợi một chút nhé.' }); return true; }
    return false;
  }

  // GET /api/mat-that?muc=de|kho -> phong hom nay (de bai + manh giay em da co)
  app.get('/api/mat-that', d.asyncRoute(async (req, res) => {
    const m = mucCua(req.query.muc), ngay = d.vnDayKey();
    const p = phongNgay(ngay, m);
    if (!p) return res.status(503).json({ error: 'Phòng hôm nay chưa mở, em quay lại sau nhé.' });
    const uid = await uidCua(req);
    const x = uid ? await lay(ngay, uid, m) : null;
    const c = cuaGui(x);
    res.set('Cache-Control', 'no-store');
    res.json({ ngay, so: p.so, muc: m, tenMuc: MUC[m].ten, dangNhap: !!uid, khoa: deBai(p), cuaVn: p.cua.vn, phatSai: PHAT_SAI, phatGoiY: PHAT_GOI_Y,
      cua: c, manh: c ? c.xong.map((v, k) => (v ? manh(p, k) : null)) : null, loiGiai: x && x.ket ? loiGiai(p) : null, now: Date.now() });
  }));

  // POST /api/mat-that/bat-dau { muc } -> bat dong ho (chi dang nhap; khach tinh gio tren may)
  app.post('/api/mat-that/bat-dau', d.asyncRoute(async (req, res) => {
    if (chan(req, res)) return;
    const m = mucCua(req.body && req.body.muc), ngay = d.vnDayKey();
    if (!phongNgay(ngay, m)) return res.status(503).json({ error: 'Phòng hôm nay chưa mở.' });
    const uid = await uidCua(req);
    if (!uid) return res.json({ bd: Date.now() });
    let x = await lay(ngay, uid, m);
    if (!x) { x = { bd: Date.now(), xong: 0, sai: 0, gy: 0, ket: 0, giay: 0 }; await ghi(ngay, uid, m, x); }
    res.json({ bd: x.bd, now: Date.now() });
  }));

  // POST /api/mat-that/mo { muc, k, tl, giay (chi khach, o cua) } -> { dung, manh?, them, thoat?, giay?, sao?, loiGiai? }
  app.post('/api/mat-that/mo', d.asyncRoute(async (req, res) => {
    if (chan(req, res)) return;
    const b = req.body || {};
    const m = mucCua(b.muc), ngay = d.vnDayKey(), k = Math.floor(Number(b.k));
    const p = phongNgay(ngay, m);
    if (!p) return res.status(503).json({ error: 'Phòng hôm nay chưa mở.' });
    if (!(k >= 0 && k <= 4)) return res.status(400).json({ error: 'Ổ khóa không đúng.' });
    const kq = kiem(p, k, b.tl);
    const uid = await uidCua(req);
    if (!uid) { // khach: kiem khong luu
      if (k < 4) return res.json({ dung: kq.dung, manh: kq.dung ? manh(p, k) : null, them: kq.them });
      return res.json({ dung: kq.dung, thoat: kq.dung, loiGiai: kq.dung ? loiGiai(p) : null });
    }
    const x = (await lay(ngay, uid, m)) || { bd: Date.now(), xong: 0, sai: 0, gy: 0, ket: 0, giay: 0 };
    if (x.ket) return res.json({ dung: true, thoat: true, daXong: true, giay: x.giay, loiGiai: loiGiai(p) });
    if (k < 4) {
      if (x.xong & (1 << k)) return res.json({ dung: true, manh: manh(p, k), them: {}, cua: cuaGui(x) });
      if (kq.dung) x.xong |= (1 << k); else x.sai++;
      await ghi(ngay, uid, m, x);
      return res.json({ dung: kq.dung, manh: kq.dung ? manh(p, k) : null, them: kq.them, cua: cuaGui(x) });
    }
    if ((x.xong & 15) !== 15) return res.status(400).json({ error: 'Em cần đủ 4 mảnh giấy rồi mới mở được cửa.' });
    if (!kq.dung) { x.sai++; await ghi(ngay, uid, m, x); return res.json({ dung: false, them: {}, cua: cuaGui(x) }); }
    x.ket = Date.now();
    x.giay = Math.max(1, Math.round((x.ket - x.bd) / 1000)) + x.sai * PHAT_SAI + demBit(x.gy) * PHAT_GOI_Y;
    await ghi(ngay, uid, m, x);
    let sao = 0;
    if (d.congSaoGame) { try { sao = (await d.congSaoGame(uid, saoCho(x.giay))).nhan; } catch (e) { sao = 0; } }
    res.json({ dung: true, thoat: true, giay: x.giay, sao, cua: cuaGui(x), loiGiai: loiGiai(p) });
  }));

  // POST /api/mat-that/goi-y { muc, k } -> goi y cua o k (+30 giay, tinh 1 lan / o)
  app.post('/api/mat-that/goi-y', d.asyncRoute(async (req, res) => {
    if (chan(req, res)) return;
    const b = req.body || {};
    const m = mucCua(b.muc), ngay = d.vnDayKey(), k = Math.floor(Number(b.k));
    const p = phongNgay(ngay, m);
    if (!p) return res.status(503).json({ error: 'Phòng hôm nay chưa mở.' });
    if (!(k >= 0 && k <= 4)) return res.status(400).json({ error: 'Ổ khóa không đúng.' });
    const uid = await uidCua(req);
    if (uid) {
      const x = await lay(ngay, uid, m);
      if (x && !x.ket && !(x.gy & (1 << k))) { x.gy |= (1 << k); await ghi(ngay, uid, m, x); }
      return res.json({ goiY: goiYCho(p, k), cua: cuaGui(x) });
    }
    res.json({ goiY: goiYCho(p, k) });
  }));

  // GET /api/mat-that/lop -> ban cung lop da thoat hom nay (nhanh nhat truoc)
  app.get('/api/mat-that/lop', d.requireAuth, d.asyncRoute(async (req, res) => {
    const st = await d.loadClassState();
    const toi = st.members[req.user.id];
    if (!toi || !toi.classId) return res.json({ lop: null, ds: [] });
    const ids = Object.keys(st.members).filter((u) => st.members[u].classId === toi.classId);
    const coLop = new Set(ids);
    const kq = (await caNgay(d.vnDayKey())).filter((r) => coLop.has(r.uid) && r.ket);
    const ten = await d.loadUserNames();
    const hs = d.hoSo && d.hoSo.nhieu ? await d.hoSo.nhieu(kq.map((r) => r.uid)).catch(() => ({})) : {};
    const tenNgan = (s) => { const p = String(s || 'Bạn').trim().split(/\s+/); return p.length > 2 ? p.slice(-2).join(' ') : p.join(' '); };
    const ds = kq.map((r) => ({ ten: (hs[r.uid] && hs[r.uid].bietDanh) || tenNgan(ten[r.uid]), la: r.uid === req.user.id, muc: r.muc, giay: r.giay, ket: r.ket }))
      .sort((a, b) => (a.giay - b.giay) || (a.ket - b.ket)).slice(0, 60);
    const lop = (st.classes || []).find((c) => c.id === toi.classId);
    res.json({ lop: lop ? lop.name : '', ds, tong: ids.length });
  }));

  return { kho, phongNgay, kiem };
};
