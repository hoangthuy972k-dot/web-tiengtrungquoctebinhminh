// Thi dua don Tet 春节比赛 cho nong trai (/nong-trai) — 2026-12-26, co giao: "thiết kế các hoạt động thi đua như noel".
// Cung mua voi nong-trai-tet.js (TET_BANG: 26/12 → ram thang Gieng; dong ho Tet._thu.ngayVn — NT_TET_GIO / POST /api/farm/tet/_gio).
// Pham vi = lop cua em (chung.phamVi: lop that hoac thi tran ao Tu Do 'tudo'). Moi du lieu khoa theo nam Tet (m.nam).
//  1. 🌸 Lang Tet ruc ro nhat (cay dao lang 桃花树): moi em treo 1 mon Tet MIEN PHI / ngay, them mon tra TREO_GIA xu (toi da
//     TREO_NGAY mon / ngay). Xep hang lop theo DIEM LANG = so mon tinh diem / max(si so, SI_MIN): moi em moi ngay chi tinh toi da
//     TINH_NGAY mon (mua them bang xu cho cay dep hon nhung khong "mua" duoc hang) va chia theo si so (lop nho khong thiet).
//     Cay mo den het ngay truoc 除夕; ngay 除夕 may chu CHOT 1 lan (KV 'tettd:langkq:<nam>'). Lop thang: danh hieu + moi em da
//     treo >= 1 mon nhan LANG_THANG 1 lan (Cup hoa dao — doc quyen); em da treo o lop khac nhan LANG_THAM.
//     KV cay: 'tettd:lang:<pk>:<nam>' = { ds: [{ ai, k, d, t }], ng: { uid: { d, n } } }
//  2. 🍲 Mam co tat nien ca lop 年夜饭: gop mon da nau o Bep Tet (f.tet.mon cua nong-trai-tet.js, MAY CHU tru 1 mon / lan gop)
//     den het ngay truoc 除夕. Muc tieu = mamMuc(si so). Xep hang lop theo % muc tieu. 除夕 → mung 3: lop du mon bay mam co giua
//     quang truong; ai da gop >= 1 mon nhan MAM_QUA (lop du mon them MAM_DU + Ban tron doan vien — doc quyen), 1 lan.
//     KV: 'tettd:mam:<pk>:<nam>' = { ds: { uid: n }, mon: { k: n }, n, xong: 'YYYY-MM-DD' | '', muc, cuoi }
//  3. 🏠 Nha dep don Tet: hang TRONG LOP theo diem dep Tet = tong diem dep cac do 'tet-*' DANG DAT tren nong trai (may chu tinh
//     tu farm doc). Chot ngay 除夕 (KV 'tettd:nha:<pk>:<nam>'); hang 1–3 (dong diem dong hang) nhan NHA_QUA[hang-1] + Bien
//     "Nhà đẹp nhất" (doc quyen); moi em co >= 1 do Tet dang dat nhan NHA_THAM.
//  4. 🐐 Tim chu de lac 找小羊: giong Tim tuan loc (nong-trai-noel-tuanloc.js) — de con nap tren nong trai ban cung lop, manh moi
//     tieng Trung khong pinyin (Goi y = nghia, Xem pinyin: moi lan ha 1 bac qua), cham de -> 1 cau tu bai em da hoc (sai vao lich on
//     qua h.onCau). DE_DAU chu tu ngay dau mua, them 1 chu moi DE_MOI ngay, tong DE_TONG. Du ca -> Gia dinh de con (doc quyen).
//     Bang lop: so de moi ban da tim. Du lieu: f.tetDe = { nam, mo, ve, ds: [...], q, sai, xong: [{ ban, d }], du }
//  5. 🎤 Chuc Tet ban 拜年: sang nong trai ban cung lop, doc to 1 loi chuc 新年祝福 (may chu cham nhu Hat mung Noel — soPhatAm,
//     >= CHUC_DAT %; khong dung micro duoc thi "Tự chấm", qua it hon). Bang "Chăm chúc Tết" cua lop: KV 'tettd:chuc:<pk>:<nam>' = { n, ai }.
//     f.tetChuc = { d, n, ai: [], thu } (nguoi chuc) · f.tetChucNg = { d, n } (chu nong trai nhan trong ngay)
// Qua 1 lan: f.tetTd = { nam, lang, mam, nha } (= nam khi da nhan).
const Tet = require('./nong-trai-tet');
const TL = require('./nong-trai-noel-tuanloc')._thu; // oCuaBen, mocCua, manhMoi (cung cach dat cho nap)
const Hat = require('./nong-trai-noel-hat')._thu;    // soPhatAm (cham phat am chung ca web)

const ngayVn = () => Tet._thu.ngayVn();
const cong = Tet._thu.cong, hieu = Tet._thu.hieu;

/* ---------------- 1. Lang Tet ruc ro nhat ---------------- */
const TREO = {
  hongbao: { zh: '红包', py: 'hóngbāo', vn: 'Bao lì xì', h: 'tet-hongbao' },
  denlong: { zh: '灯笼', py: 'dēnglong', vn: 'Đèn lồng', h: 'tet-denlong' },
  chunlian: { zh: '春联', py: 'chūnlián', vn: 'Câu đối', h: 'tet-chunlian' },
  fu: { zh: '福字', py: 'fúzì', vn: 'Chữ Phúc', h: 'tet-fu' },
  bianpao: { zh: '鞭炮', py: 'biānpào', vn: 'Dây pháo giấy', h: 'tet-bianpao' },
  jie: { zh: '中国结', py: 'Zhōngguójié', vn: 'Nút thắt đỏ', h: 'tet-zhongguojie' },
};
const TREO_GIA = 5, TREO_NGAY = 4, TREO_TOI_DA = 400, TREO_XP = 2;
const TINH_NGAY = 2;  // moi em moi ngay tinh diem toi da 2 mon
const SI_MIN = 5;     // lop duoi 5 ban van chia cho 5 (1–2 ban khong de dan dau)
const MOC_HOA = [
  { n: 0, vn: 'Cây còn nụ' }, { n: 10, vn: 'Hé nở' }, { n: 30, vn: 'Nở rộ' }, { n: 60, vn: 'Rực rỡ' }, { n: 100, vn: 'Rực rỡ nhất làng' },
];
const capHoa = (n) => { let i = 0; while (i < MOC_HOA.length - 1 && n >= MOC_HOA[i + 1].n) i++; return i; };
const K_CUP = 'tet-td-cup', K_BAN = 'tet-td-tuanyuan', K_BIEN = 'tet-td-bien', K_DE = 'tet-td-yangjia';
const LANG_THANG = { xu: 100, xp: 40, tt: K_CUP };
const LANG_THAM = { xu: 15, xp: 5 };

/* ---------------- 2. Mam co tat nien ca lop ---------------- */
const mamMuc = (si) => Math.min(60, Math.max(8, 2 * (si || 0)));
const MAM_XP = 2;
const MAM_QUA = { xu: 20, xp: 8 };          // moi ban da gop >= 1 mon
const MAM_DU = { xu: 25, xp: 10, tt: K_BAN }; // them khi lop du mon

/* ---------------- 3. Nha dep don Tet ---------------- */
const NHA_QUA = [{ xu: 80, xp: 30, tt: K_BIEN }, { xu: 60, xp: 24, tt: K_BIEN }, { xu: 40, xp: 16, tt: K_BIEN }];
const NHA_THAM = { xu: 15, xp: 5 };

/* ---------------- 4. Tim chu de lac ---------------- */
const DE_TONG = 12, DE_DAU = 3, DE_MOI = 3, DE_CUNG_LUC = 3, DE_CHO_SAI = 5000, DE_XP = 3;
const DE_QUA = [{ xu: 12 }, { xu: 8 }, { xu: 6 }, { xu: 4 }];
const DE_DU = { xu: 50, xp: 20, tt: K_DE };
const DE_TEN = { zh: '找小羊', py: 'zhǎo xiǎoyáng', vn: 'Tìm chú dê lạc' };
const deBac = (r) => DE_QUA[Math.min(DE_QUA.length - 1, Math.max(0, r.tru || 0))];
// so de da mo toi ngay n cua mua m
function deMo(n, m) {
  if (n < m.bd) return 0;
  return Math.min(DE_TONG, DE_DAU + Math.floor(hieu(n > m.yx ? m.yx : n, m.bd) / DE_MOI));
}

/* ---------------- 5. Chuc Tet ban ---------------- */
const CHUC = [
  { zh: '新年快乐！', py: 'Xīnnián kuàilè!', vn: 'Chúc mừng năm mới!', cap: 1 },
  { zh: '过年好！', py: 'Guònián hǎo!', vn: 'Chúc Tết vui vẻ! (câu chào ngày Tết)', cap: 1 },
  { zh: '恭喜发财！', py: 'Gōngxǐ fācái!', vn: 'Chúc phát tài!', cap: 1 },
  { zh: '万事如意！', py: 'Wànshì rúyì!', vn: 'Vạn sự như ý!', cap: 1 },
  { zh: '身体健康！', py: 'Shēntǐ jiànkāng!', vn: 'Chúc sức khỏe dồi dào!', cap: 1 },
  { zh: '祝你新年快乐！', py: 'Zhù nǐ xīnnián kuàilè!', vn: 'Chúc bạn năm mới vui vẻ!', cap: 2 },
  { zh: '祝你学习进步！', py: 'Zhù nǐ xuéxí jìnbù!', vn: 'Chúc bạn học hành tiến bộ!', cap: 2 },
  { zh: '心想事成，万事如意！', py: 'Xīn xiǎng shì chéng, wànshì rúyì!', vn: 'Ước gì được nấy, vạn sự như ý!', cap: 2 },
  { zh: '新年到了，祝你天天开心！', py: 'Xīnnián dào le, zhù nǐ tiāntiān kāixīn!', vn: 'Năm mới đến rồi, chúc bạn ngày nào cũng vui!', cap: 2 },
  { zh: '祝你和家人身体健康！', py: 'Zhù nǐ hé jiārén shēntǐ jiànkāng!', vn: 'Chúc bạn và gia đình mạnh khỏe!', cap: 3 },
  { zh: '新春快乐，年年有余！', py: 'Xīnchūn kuàilè, niánnián yǒu yú!', vn: 'Xuân mới vui vẻ, năm nào cũng dư dả!', cap: 3 },
  { zh: '祝你新的一年学习进步、万事如意！', py: 'Zhù nǐ xīn de yì nián xuéxí jìnbù, wànshì rúyì!', vn: 'Chúc bạn năm mới học hành tiến bộ, vạn sự như ý!', cap: 3 },
];
const CHUC_DAT = 70, CHUC_NGAY = 5, CHUC_NHAN = 8, CHUC_THU = 40;
const CHUC_XU = [0, 2, 3, 4], CHUC_XU_TU = 1, CHUC_XP = 3, CHUC_XP_TU = 1, CHUC_CHU = 1; // chu nong trai +1 xu / loi chuc nhan

/* ---------------- do trang tri doc quyen (khong ban, khong roi vong quay — doc: 1) ---------------- */
const TT = {
  [K_CUP]: { zh: '桃花杯', py: 'táohuā bēi', vn: 'Cúp hoa đào Làng Tết', lv: 1, dep: 30, doc: 1, tet: 1, qua: 1,
    mo: 'Cúp của làng thắng "Làng Tết rực rỡ nhất" — cả lớp cùng treo đồ lên cây đào làng.' },
  [K_BAN]: { zh: '团圆桌', py: 'tuányuán zhuō', vn: 'Bàn tròn đoàn viên', lv: 1, dep: 28, doc: 1, tet: 1, qua: 1,
    mo: '团圆 tuányuán = sum họp. Quà lớp góp đủ mâm cỗ tất niên 年夜饭 cả lớp.' },
  [K_BIEN]: { zh: '最美农家', py: 'zuì měi nóngjiā', vn: 'Biển "Nhà đẹp nhất" đón Tết', lv: 1, dep: 25, doc: 1, tet: 1, qua: 1,
    mo: '最美 zuì měi = đẹp nhất, 农家 nóngjiā = nhà nông. Quà top 3 "Nhà đẹp đón Tết" của lớp.' },
  [K_DE]: { zh: '小羊一家', py: 'xiǎoyáng yì jiā', vn: 'Gia đình dê con', lv: 1, dep: 40, doc: 1, tet: 1, qua: 1,
    mo: 'Quà tìm đủ ' + DE_TONG + ' chú dê lạc 找小羊 năm con Dê — cả nhà dê con đón xuân.' },
};

// Vat lam moc cho de nap: moc cua Tim tuan loc + cay Tet; bo moc Noel (cay thong, nguoi tuyet)
const CAY_TET = ['tet-taohua', 'tet-mai', 'tet-jinju', 'tet-yaoqianshu'];
function mocDe(o, CON) {
  if (CAY_TET.indexOf(o.k) >= 0) return { nhom: 'cay', zh: '树', py: 'shù', vn: 'cái cây', ben: ['trai', 'phai', 'duoi', 'sau'] };
  const m = TL.mocCua(o, CON);
  return m && m.nhom !== 'thong' && m.nhom !== 'tuyet' ? m : null;
}
function choTron(fb, kich, rong, CON) {
  const ra = [], W = (kich && kich.w) || 10, H = (kich && kich.h) || 8;
  const trong = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  (fb.o || []).forEach((o) => {
    const m = mocDe(o, CON);
    if (!m || !(o.x >= 0) || !(o.y >= 0)) return;
    const w = Math.max(1, rong(o));
    m.ben.forEach((ben) => {
      const p = TL.oCuaBen(ben, o.x, o.y, w).find((q) => trong(q[0], q[1]));
      if (p) ra.push({ vat: o.id, ben, x: p[0], y: p[1], nhom: m.nhom, w });
    });
  });
  return ra;
}
function chonCho(ds, bo) {
  let ung = ds.filter((c) => !bo || (c.vat + '|' + c.ben) !== bo);
  if (!ung.length) ung = ds;
  if (!ung.length) return null;
  const nhom = [...new Set(ung.map((c) => c.nhom))];
  const n = nhom[Math.floor(Math.random() * nhom.length)];
  const ds2 = ung.filter((c) => c.nhom === n);
  return ds2[Math.floor(Math.random() * ds2.length)];
}
// Manh moi: "小羊在{T}的农场，在房子的后边。" (dung cau truc cua Tim tuan loc, doi chu ngu)
function manhMoi(m, ben) {
  const x = TL.manhMoi(m, ben);
  return { zh: x.zh.replace('驯鹿', '小羊'), py: x.py.replace('Xùnlù', 'Xiǎoyáng'), vn: x.vn.replace('Tuần lộc', 'Chú dê con') };
}

// Diem lang: moi (em, ngay) tinh toi da TINH_NGAY mon, chia max(si so, SI_MIN)
function diemLang(cay, si) {
  const dem = {};
  ((cay && cay.ds) || []).forEach((x) => { const k = x.ai + '|' + (x.d || ''); dem[k] = (dem[k] || 0) + 1; });
  const tinh = Object.keys(dem).reduce((s, k) => s + Math.min(TINH_NGAY, dem[k]), 0);
  return { tinh, diem: Math.round((tinh / Math.max(SI_MIN, si || 0)) * 100) / 100 };
}
// Diem dep Tet cua 1 nong trai: do 'tet-*' dang dat
function depTet(f, TTall) {
  let diem = 0, so = 0;
  (f && f.o || []).forEach((o) => { if (o && /^tet-/.test(o.k) && TTall[o.k]) { diem += TTall[o.k].dep || 0; so++; } });
  return { diem, so };
}
// Hang kieu thi dau: dong diem dong hang (1 + so ban diem cao hon)
function xepHang(ds) {
  ds.forEach((x) => { x.hang = 1 + ds.filter((y) => y.diem > x.diem).length; });
  return ds;
}

function gan(app, d, h, c) {
  const loi = h.loi;
  if (h.TT) Object.assign(h.TT, TT);
  if (h.CATALOG) {
    h.CATALOG.TETTD = {
      TREO, TREO_GIA, TREO_NGAY, TINH_NGAY, SI_MIN, MOC_HOA, LANG_THANG, LANG_THAM, MAM_QUA, MAM_DU, NHA_QUA, NHA_THAM,
      DE: { TONG: DE_TONG, CUNG_LUC: DE_CUNG_LUC, QUA: DE_QUA, DU: DE_DU, TEN: DE_TEN, MOI: DE_MOI },
      CHUC: { CAU: CHUC, DAT: CHUC_DAT, NGAY: CHUC_NGAY, NHAN: CHUC_NHAN, XU: CHUC_XU, XU_TU: CHUC_XU_TU },
      K: { CUP: K_CUP, BAN: K_BAN, BIEN: K_BIEN, DE: K_DE },
      MON: Object.keys(Tet.MON).reduce((o, k) => { const x = Tet.MON[k]; o[k] = { zh: x.zh, py: x.py, vn: x.vn }; return o; }, {}),
    };
  }
  const nay = () => { const n = ngayVn(), x = Tet.muaCua(n); return x ? { m: x.m, n, thu: x.thu } : null; };
  const mua = () => { const x = nay(); if (!x) throw loi('Mùa thi đua đón Tết đã qua — hẹn em Tết năm sau nhé!'); return x; };
  const dua = (x) => x.n < x.m.tru;  // con thi dua (truoc 除夕)
  const kLang = (pk, nam) => 'tettd:lang:' + pk + ':' + nam;
  const kMam = (pk, nam) => 'tettd:mam:' + pk + ':' + nam;
  const kNha = (pk, nam) => 'tettd:nha:' + pk + ':' + nam;
  const kChuc = (pk, nam) => 'tettd:chuc:' + pk + ':' + nam;
  const kichCua = (fb) => (h.DAT && h.DAT[fb.dat]) || { w: 10, h: 8 };
  const ridHop = (s) => /^[a-z0-9]{6,32}$/i.test(s);
  const ridMoi = () => Math.random().toString(36).slice(2, 10);
  function tdCua(f, nam) {
    if (!f.tetTd || typeof f.tetTd !== 'object' || f.tetTd.nam !== nam) f.tetTd = { nam };
    return f.tetTd;
  }
  function trao(f, q) {
    f.xu = (f.xu || 0) + (q.xu || 0);
    f.xp = (f.xp || 0) + (q.xp || 0);
    if (q.tt) { f.tui = f.tui || {}; f.tui[q.tt] = (f.tui[q.tt] || 0) + 1; }
  }
  const monCua = (f, nam) => (f.tet && f.tet.nam === nam && f.tet.mon && typeof f.tet.mon === 'object' ? f.tet.mon : {});
  async function lopCua(me) {
    const pv = await c.phamVi(me);
    if (pv.loai !== 'lop') throw loi('Em mở nông trại để có lô đất trong thị trấn rồi cùng lớp thi đua nhé!');
    return pv;
  }
  // si so cac lop (ke ca thi tran Tu Do) tu bang lop
  async function cacLop() {
    const st = await d.loadClassState();
    const si = {};
    Object.keys(st.members).forEach((u) => { const id = st.members[u].classId; si[id] = (si[id] || 0) + 1; });
    return st.classes.filter((cl) => si[cl.id]).map((cl) => ({ id: cl.id, ten: cl.name, si: si[cl.id], tuDo: !!cl.tuDo }))
      .concat(si.tudo && !st.classes.some((cl) => cl.id === 'tudo') ? [{ id: 'tudo', ten: 'Tự Do 自由', si: si.tudo, tuDo: true }] : []);
  }

  /* ======== trang thai gui client (dong bo, chi doc f) ======== */
  h.ttThem.push((userId, f) => {
    const x = nay();
    if (!x) return { tetTd: null };
    const m = x.m, l = f.tetDe && f.tetDe.nam === m.nam ? f.tetDe : null;
    const ds = l && Array.isArray(l.ds) ? l.ds : [];
    const dot = x.n >= m.bd && x.n <= m.yx;
    const g = f.tetChuc && f.tetChuc.d === x.n ? f.tetChuc : { n: 0 };
    return { tetTd: { nam: m.nam, dua: dua(x), tru: m.tru,
      de: { dot, ban: dot ? [...new Set(ds.map((r) => r.ban))] : [], con: ds.length, ve: l ? l.ve || 0 : 0, tong: DE_TONG,
        moi: dot && ds.length < DE_CUNG_LUC && (l ? l.mo || 0 : 0) < deMo(x.n, m), du: !!(l && l.du) },
      chucCon: Math.max(0, CHUC_NGAY - (g.n || 0)) } };
  });

  /* ======== 1. Lang Tet ======== */
  let nhoLang = null; // { luc, nam, ds }
  async function bangLang(nam) {
    if (nhoLang && nhoLang.nam === nam && Date.now() - nhoLang.luc < 15000) return nhoLang.ds;
    const lops = await cacLop();
    const ds = await Promise.all(lops.map(async (cl) => {
      const cay = await c.docC(kLang('lop:' + cl.id, nam));
      const mon = (cay && Array.isArray(cay.ds)) ? cay.ds : [];
      const ai = {};
      mon.forEach((x) => { ai[x.ai] = 1; });
      const dl = diemLang(cay, cl.si);
      return { id: cl.id, ten: cl.ten, tuDo: cl.tuDo, si: cl.si, n: mon.length, tinh: dl.tinh, diem: dl.diem, ban: Object.keys(ai).length,
        ai: Object.keys(ai), cuoi: mon.length ? mon[mon.length - 1].t : 0 };
    }));
    ds.sort((a, b) => b.diem - a.diem || b.n - a.n || a.cuoi - b.cuoi || a.ten.localeCompare(b.ten, 'vi'));
    nhoLang = { luc: Date.now(), nam, ds };
    return ds;
  }
  async function ketQuaLang(x) {
    const nam = x.m.nam, k = 'tettd:langkq:' + nam;
    const co = await c.docC(k);
    if (co) return co;
    if (dua(x)) return null;
    return c.khoaC(k, async () => {
      const co2 = await c.docC(k);
      if (co2) return co2;
      nhoLang = null;
      const ds = await bangLang(nam);
      const max = ds.length ? ds[0].diem : 0;
      const thang = max > 0 ? ds.filter((y) => y.diem === max).map((y) => y.id) : [];
      const ai = {};
      ds.forEach((y) => { if (y.ai.length) ai[y.id] = y.ai; });
      const kq = { nam, ngay: x.n, luc: Date.now(), thang, ai,
        ds: ds.slice(0, 12).map((y) => ({ id: y.id, ten: y.ten, n: y.n, diem: y.diem, ban: y.ban, si: y.si, tuDo: y.tuDo })) };
      await c.ghiC(k, kq);
      return kq;
    });
  }
  function tomCay(cay, me, ten, laEm, ngay) {
    const ds = (cay && cay.ds) || [];
    const ai = {};
    ds.forEach((x) => { ai[x.ai] = (ai[x.ai] || 0) + 1; });
    const emNay = cay && cay.ng && cay.ng[me] && cay.ng[me].d === ngay ? cay.ng[me].n : 0;
    return {
      n: ds.length, cap: capHoa(ds.length),
      ds: ds.slice(-80).map((x) => ({ k: x.k, ten: ten[x.ai] || 'Bạn cũ', em: x.ai === me })), // ve 80 mon moi nhat
      ai: Object.keys(ai).filter((id) => ten[id]).map((id) => ({ ten: ten[id], n: ai[id], em: id === me })).sort((a, b) => b.n - a.n).slice(0, 30),
      em: laEm ? { homNay: emNay, mien: emNay === 0, con: Math.max(0, TREO_NGAY - emNay), treo: !!ai[me] } : null,
    };
  }
  // ?lop=<id>: xem cay lop khac (chi xem)
  app.get('/api/farm/tet/td/lang', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, x = nay();
    if (!x) return res.json({ mua: false });
    const m = x.m, nam = m.nam;
    const pv = await c.phamVi(me);
    const lopEm = pv.loai === 'lop' ? pv.k.slice(4) : '';
    let lop = lopEm;
    const muon = String(req.query.lop || '');
    if (muon && /^[\w-]{1,60}$/.test(muon)) lop = muon;
    const [kq, ten, f] = await Promise.all([ketQuaLang(x), d.loadUserNames(), h.doc(me)]);
    const bang = kq ? kq.ds : (await bangLang(nam)).slice(0, 30);
    const cay = lop ? await c.docC(kLang('lop:' + lop, nam)) : null;
    const thang = kq ? kq.thang : [];
    const td = f.tetTd && f.tetTd.nam === nam ? f.tetTd : {};
    let em = null;
    if (lopEm) {
      const hang = bang.findIndex((y) => y.id === lopEm);
      const daTreo = kq ? (kq.ai[lopEm] || []).indexOf(me) >= 0 : !!(cay && lop === lopEm && cay.ds.some((y) => y.ai === me));
      em = { lop: lopEm, hang: hang >= 0 ? hang + 1 : 0, thang: thang.indexOf(lopEm) >= 0, treo: daTreo, da: td.lang === nam };
      if (kq) em.qua = daTreo ? (em.thang ? LANG_THANG : LANG_THAM) : null;
    }
    res.json({ mua: true, nam, ngay: x.n, tru: m.tru, dua: dua(x), daChot: !!kq, lop, cuaEm: lop === lopEm,
      cay: lop ? tomCay(cay, me, ten, lop === lopEm, x.n) : null,
      ds: bang.map((y, i) => ({ hang: i + 1, id: y.id, ten: y.ten, n: y.n, diem: y.diem, ban: y.ban, si: y.si, tuDo: !!y.tuDo, la: y.id === lopEm, thang: thang.indexOf(y.id) >= 0 })),
      thang, em });
  }));
  app.post('/api/farm/tet/td/lang/treo', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, k = String((req.body && req.body.k) || '');
    await h.traLoi(res, (async () => {
      const x = mua();
      if (!dua(x)) throw loi('Cây đào làng đã chốt kết quả từ đêm giao thừa 除夕 — chúc mừng năm mới!');
      if (!TREO[k]) throw loi('Không có món trang trí này.');
      const pv = await lopCua(me), kc = kLang(pv.k, x.m.nam);
      return h.lanLuot(me, () => c.khoaC(kc, async () => {
        const f = await h.doc(me);
        const cay = (await c.docC(kc)) || { ds: [], ng: {} };
        cay.ds = Array.isArray(cay.ds) ? cay.ds : [];
        cay.ng = cay.ng || {};
        if (cay.ds.length >= TREO_TOI_DA) throw loi('Cây đào làng đã kín đồ trang trí rồi — đẹp quá!');
        const daNay = cay.ng[me] && cay.ng[me].d === x.n ? cay.ng[me].n : 0;
        if (daNay >= TREO_NGAY) throw loi('Hôm nay em đã treo ' + TREO_NGAY + ' món rồi — mai treo tiếp nhé!');
        const gia = daNay === 0 ? 0 : TREO_GIA;
        if (gia && (f.xu || 0) < gia) throw loi('Cần ' + gia + ' xu để treo thêm — em đang có ' + (f.xu || 0) + ' xu.');
        f.xu = (f.xu || 0) - gia;
        f.xp = (f.xp || 0) + TREO_XP;
        cay.ds.push({ ai: me, k, d: x.n, t: Date.now() });
        cay.ng[me] = { d: x.n, n: daNay + 1 };
        await c.ghiC(kc, cay);
        await h.ghi(me, f);
        nhoLang = null;
        const ten = await d.loadUserNames();
        return { ok: true, gia, xp: TREO_XP, tinh: daNay < TINH_NGAY, cay: tomCay(cay, me, ten, true, x.n), st: await h.trangThai(me, f) };
      }));
    })());
  }));
  app.post('/api/farm/tet/td/lang/nhan', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, (async () => {
      const x = mua();
      const kq = await ketQuaLang(x);
      if (!kq) throw loi('Chưa chốt kết quả — đêm giao thừa 除夕 (' + x.m.tru.slice(8) + '/' + x.m.tru.slice(5, 7) + ') mới biết làng nào rực rỡ nhất nhé!');
      const pv = await lopCua(me), lop = pv.k.slice(4);
      if ((kq.ai[lop] || []).indexOf(me) < 0) throw loi('Quà dành cho bạn đã treo ít nhất 1 món lên cây đào làng trước giao thừa.');
      const q = kq.thang.indexOf(lop) >= 0 ? LANG_THANG : LANG_THAM;
      return h.lanLuot(me, async () => {
        const f = await h.doc(me), td = tdCua(f, x.m.nam);
        if (td.lang === x.m.nam) throw loi('Em đã nhận quà Làng Tết rồi.');
        td.lang = x.m.nam;
        trao(f, q);
        h.ghiNk(f, { l: 'tettd', loai: 'lang', xu: q.xu, tt: q.tt || '' });
        await h.ghi(me, f);
        return { ok: true, qua: q, thang: q === LANG_THANG, st: await h.trangThai(me, f) };
      });
    })());
  }));

  /* ======== 2. Mam co tat nien ca lop ======== */
  let nhoMam = null;
  async function bangMam(nam) {
    if (nhoMam && nhoMam.nam === nam && Date.now() - nhoMam.luc < 15000) return nhoMam.ds;
    const lops = await cacLop();
    const ds = await Promise.all(lops.map(async (cl) => {
      const t = (await c.docC(kMam('lop:' + cl.id, nam))) || { n: 0, ds: {}, xong: '' };
      const muc = t.xong ? t.muc || mamMuc(cl.si) : mamMuc(cl.si);
      return { id: cl.id, ten: cl.ten, tuDo: cl.tuDo, si: cl.si, n: t.n || 0, muc, pct: Math.round(100 * (t.n || 0) / muc), xong: t.xong || '', cuoi: t.cuoi || 0 };
    }));
    ds.sort((a, b) => b.pct - a.pct || (a.xong || '9') .localeCompare(b.xong || '9') || a.cuoi - b.cuoi || a.ten.localeCompare(b.ten, 'vi'));
    nhoMam = { luc: Date.now(), nam, ds };
    return ds;
  }
  async function tomMam(pv, me, x, ten) {
    const t = (await c.docC(kMam(pv.k, x.m.nam))) || { ds: {}, mon: {}, n: 0, xong: '' };
    const ds = t.ds || {};
    const muc = t.xong ? t.muc || mamMuc(pv.ids.length) : mamMuc(pv.ids.length);
    const yen = !!t.xong && x.n >= x.m.tru && x.n <= cong(x.m.tet, 2);
    return { lop: pv.ten, n: t.n || 0, muc, mon: t.mon || {}, xong: t.xong || '', em: ds[me] || 0, yen, dua: dua(x),
      ban: Object.keys(ds).filter((u) => ds[u] > 0).length,
      top: Object.keys(ds).filter((u) => ds[u] > 0).sort((a, b) => ds[b] - ds[a]).slice(0, 8).map((u) => ({ ten: (ten && ten[u]) || 'Một bạn', n: ds[u], em: u === me })) };
  }
  app.get('/api/farm/tet/td/mam', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, x = nay();
    if (!x) return res.json({ mua: false });
    const pv = await c.phamVi(me);
    if (pv.loai !== 'lop') return res.json({ mua: true, lop: null });
    const [f, ten, bang] = await Promise.all([h.doc(me), d.loadUserNames(), bangMam(x.m.nam)]);
    const mam = await tomMam(pv, me, x, ten);
    const td = f.tetTd && f.tetTd.nam === x.m.nam ? f.tetTd : {};
    const lopEm = pv.k.slice(4);
    res.json({ mua: true, nam: x.m.nam, ngay: x.n, tru: x.m.tru, tet: x.m.tet, mam, kho: monCua(f, x.m.nam),
      nhan: { duoc: !dua(x) && mam.em > 0 && td.mam !== x.m.nam, da: td.mam === x.m.nam, qua: mam.xong ? { xu: MAM_QUA.xu + MAM_DU.xu, xp: MAM_QUA.xp + MAM_DU.xp, tt: K_BAN } : MAM_QUA },
      ds: bang.slice(0, 30).map((y, i) => ({ hang: i + 1, id: y.id, ten: y.ten, n: y.n, muc: y.muc, pct: y.pct, xong: y.xong, tuDo: !!y.tuDo, la: y.id === lopEm })) });
  }));
  // Nhe cho thi tran: tien do mam + co bay mam giua quang truong hom nay khong
  app.get('/api/farm/tet/td/tt', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, x = nay();
    if (!x) return res.json({ mua: false });
    const pv = await c.phamVi(me);
    if (pv.loai !== 'lop') return res.json({ mua: true, lop: null });
    res.json({ mua: true, mam: await tomMam(pv, me, x, null) });
  }));
  app.post('/api/farm/tet/td/mam/gop', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, k = String((req.body && req.body.k) || '');
    await h.traLoi(res, (async () => {
      const x = mua();
      if (!Tet.MON[k]) throw loi('Không có món này.');
      if (!dua(x)) throw loi('Mâm cỗ tất niên chỉ nhận món đến hết ngày trước giao thừa — cả lớp đang ăn cỗ rồi!');
      const pv = await lopCua(me), kc = kMam(pv.k, x.m.nam);
      return h.lanLuot(me, () => c.khoaC(kc, async () => {
        const f = await h.doc(me), mon = monCua(f, x.m.nam);
        if (!(mon[k] > 0)) throw loi('Em chưa có món ' + Tet.MON[k].zh + ' — vào Bếp Tết nấu trước nhé!');
        mon[k]--;
        if (!mon[k]) delete mon[k];
        const t = (await c.docC(kc)) || { ds: {}, mon: {}, n: 0, xong: '' };
        t.ds = t.ds || {}; t.mon = t.mon || {};
        t.ds[me] = (t.ds[me] || 0) + 1;
        t.mon[k] = (t.mon[k] || 0) + 1;
        t.n = (t.n || 0) + 1;
        t.cuoi = Date.now();
        let vuaXong = false;
        if (!t.xong && t.n >= mamMuc(pv.ids.length)) { t.xong = x.n; t.muc = mamMuc(pv.ids.length); vuaXong = true; }
        f.xp = (f.xp || 0) + MAM_XP;
        await c.ghiC(kc, t);
        await h.ghi(me, f);
        nhoMam = null;
        const ten = await d.loadUserNames();
        return { ok: true, k, xp: MAM_XP, vuaXong, mam: await tomMam(pv, me, x, ten), kho: monCua(f, x.m.nam), st: await h.trangThai(me, f) };
      }));
    })());
  }));
  app.post('/api/farm/tet/td/mam/nhan', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, (async () => {
      const x = mua();
      if (dua(x)) throw loi('Quà mâm cỗ nhận từ đêm giao thừa 除夕 nhé — giờ cả lớp cùng góp món đã!');
      const pv = await lopCua(me);
      const t = (await c.docC(kMam(pv.k, x.m.nam))) || { ds: {} };
      if (!((t.ds || {})[me] > 0)) throw loi('Quà dành cho bạn đã góp ít nhất 1 món vào mâm cỗ của lớp.');
      const q = t.xong ? { xu: MAM_QUA.xu + MAM_DU.xu, xp: MAM_QUA.xp + MAM_DU.xp, tt: K_BAN } : MAM_QUA;
      return h.lanLuot(me, async () => {
        const f = await h.doc(me), td = tdCua(f, x.m.nam);
        if (td.mam === x.m.nam) throw loi('Em đã nhận quà mâm cỗ rồi.');
        td.mam = x.m.nam;
        trao(f, q);
        h.ghiNk(f, { l: 'tettd', loai: 'mam', xu: q.xu, tt: q.tt || '' });
        await h.ghi(me, f);
        return { ok: true, qua: q, du: !!t.xong, st: await h.trangThai(me, f) };
      });
    })());
  }));

  /* ======== 3. Nha dep don Tet ======== */
  const nhoNha = {}; // pk -> { luc, nam, ds }
  async function bangNhaSong(pv, nam) {
    const nh = nhoNha[pv.k];
    if (nh && nh.nam === nam && Date.now() - nh.luc < 30000) return nh.ds;
    const farms = pv.ids.length ? await h.docNhieu(pv.ids) : {};
    const ds = xepHang(Object.keys(farms).map((u) => Object.assign({ u }, depTet(farms[u], h.TT))).filter((y) => y.diem > 0))
      .sort((a, b) => b.diem - a.diem || b.so - a.so);
    nhoNha[pv.k] = { luc: Date.now(), nam, ds };
    return ds;
  }
  async function chotNha(pv, x) {
    const k = kNha(pv.k, x.m.nam);
    const co = await c.docC(k);
    if (co || dua(x)) return co || null;
    return c.khoaC(k, async () => {
      const co2 = await c.docC(k);
      if (co2) return co2;
      delete nhoNha[pv.k];
      const ds = await bangNhaSong(pv, x.m.nam);
      const kq = { nam: x.m.nam, ngay: x.n, luc: Date.now(), ds: ds.map((y) => ({ u: y.u, diem: y.diem, so: y.so, hang: y.hang })) };
      await c.ghiC(k, kq);
      return kq;
    });
  }
  app.get('/api/farm/tet/td/nha', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, x = nay();
    if (!x) return res.json({ mua: false });
    const pv = await c.phamVi(me);
    if (pv.loai !== 'lop') return res.json({ mua: true, lop: null });
    const [kq, ten, f] = await Promise.all([chotNha(pv, x), d.loadUserNames(), h.doc(me)]);
    const ds = kq ? kq.ds : await bangNhaSong(pv, x.m.nam);
    const emX = ds.find((y) => y.u === me) || null;
    const td = f.tetTd && f.tetTd.nam === x.m.nam ? f.tetTd : {};
    const songEm = depTet(f, h.TT);
    let qua = null;
    if (kq && emX) qua = emX.hang <= 3 ? NHA_QUA[emX.hang - 1] : NHA_THAM;
    res.json({ mua: true, nam: x.m.nam, ngay: x.n, tru: x.m.tru, dua: dua(x), daChot: !!kq, lop: pv.ten, si: pv.ids.length,
      ds: ds.slice(0, 40).map((y) => ({ ten: ten[y.u] || 'Một bạn', diem: y.diem, so: y.so, hang: y.hang, em: y.u === me, id: y.u })),
      em: { diem: kq ? (emX ? emX.diem : 0) : songEm.diem, so: kq ? (emX ? emX.so : 0) : songEm.so, hang: emX ? emX.hang : 0, qua, da: td.nha === x.m.nam, bay: songEm } });
  }));
  app.post('/api/farm/tet/td/nha/nhan', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, (async () => {
      const x = mua();
      if (dua(x)) throw loi('Kết quả "Nhà đẹp đón Tết" chốt vào đêm giao thừa 除夕 — trang trí thêm đồ Tết đã nhé!');
      const pv = await lopCua(me);
      const kq = await chotNha(pv, x);
      const emX = kq && kq.ds.find((y) => y.u === me);
      if (!emX) throw loi('Quà dành cho bạn có ít nhất 1 đồ trang trí Tết trên nông trại lúc giao thừa.');
      const q = emX.hang <= 3 ? NHA_QUA[emX.hang - 1] : NHA_THAM;
      return h.lanLuot(me, async () => {
        const f = await h.doc(me), td = tdCua(f, x.m.nam);
        if (td.nha === x.m.nam) throw loi('Em đã nhận quà "Nhà đẹp đón Tết" rồi.');
        td.nha = x.m.nam;
        trao(f, q);
        h.ghiNk(f, { l: 'tettd', loai: 'nha', hang: emX.hang, xu: q.xu, tt: q.tt || '' });
        await h.ghi(me, f);
        return { ok: true, qua: q, hang: emX.hang, st: await h.trangThai(me, f) };
      });
    })());
  }));

  // Chot ket qua ca mua (Lang + Nha dep moi lop) ngay tu 除夕: may chu kiem moi 10 phut, khong doi ai mo bang
  let dangChot = false;
  async function chotTatCa() {
    const x = nay();
    if (!x || dua(x) || dangChot) return;
    dangChot = true;
    try {
      const kq = await c.docC('tettd:langkq:' + x.m.nam);
      if (!kq) await ketQuaLang(x);
      const lops = await cacLop();
      const st = await d.loadClassState();
      for (const cl of lops) {
        if (await c.docC(kNha('lop:' + cl.id, x.m.nam))) continue;
        const ids = Object.keys(st.members).filter((u) => st.members[u].classId === cl.id);
        await chotNha({ k: 'lop:' + cl.id, ids, ten: cl.ten, loai: 'lop' }, x);
      }
    } finally { dangChot = false; }
  }
  const hen = setInterval(() => { chotTatCa().catch(() => { /* lan sau thu lai */ }); }, 10 * 60000);
  if (hen.unref) hen.unref();

  /* ======== 4. Tim chu de lac ======== */
  function deCua(f, nam) {
    let l = f.tetDe;
    if (!l || typeof l !== 'object' || l.nam !== nam) l = f.tetDe = { nam, mo: 0, ve: 0, ds: [], xong: [] };
    l.ds = Array.isArray(l.ds) ? l.ds : [];
    l.xong = Array.isArray(l.xong) ? l.xong : [];
    return l;
  }
  const deDot = (x) => x.n >= x.m.bd && x.n <= x.m.yx;
  const choHienTai = (r, fb) => {
    const o = (fb.o || []).find((y) => y.id === r.vat);
    return o ? choTron({ o: [o] }, kichCua(fb), h.rong, h.CON).find((y) => y.ben === r.ben) || null : null;
  };
  async function thaDe(me, l, x) {
    const can = Math.min(DE_CUNG_LUC - l.ds.length, deMo(x.n, x.m) - (l.mo || 0));
    if (can <= 0) return { them: 0 };
    const pv = await c.phamVi(me);
    let ids = (pv.ids || []).filter((u) => u !== me);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    ids = ids.slice(0, 40);
    const farms = ids.length ? await h.docNhieu(ids) : {};
    const ung = ids.filter((u) => farms[u]).map((u) => ({ u, cho: choTron(farms[u], kichCua(farms[u]), h.rong, h.CON) })).filter((y) => y.cho.length);
    if (!ung.length) return { them: 0, thieuBan: true };
    let them = 0;
    for (let i = 0; i < can; i++) {
      const dang = new Set(l.ds.map((r) => r.ban));
      const moiBan = ung.filter((y) => !dang.has(y.u));
      const ds = moiBan.length ? moiBan : ung;
      const b = ds[Math.floor(Math.random() * ds.length)];
      const ch = chonCho(b.cho, null);
      if (!ch) break;
      l.ds.push({ id: ridMoi(), ban: b.u, vat: ch.vat, ben: ch.ben, tru: 0, t: Date.now() });
      l.mo = (l.mo || 0) + 1;
      them++;
    }
    return { them };
  }
  function doiCho(r, fb) {
    const ch = chonCho(choTron(fb, kichCua(fb), h.rong, h.CON), r.vat + '|' + r.ben);
    if (!ch) return false;
    r.vat = ch.vat; r.ben = ch.ben; delete r.vn; delete r.py; r.t = Date.now();
    return true;
  }
  function tomMoi(r, ten, m) {
    const mm = m ? manhMoi(m, r.ben) : { zh: '小羊在{T}的农场。', py: 'Xiǎoyáng zài {T} de nóngchǎng.', vn: 'Chú dê con ở nông trại của {T}.' };
    return { id: r.id, ban: r.ban, ten: ten[r.ban] || 'Một bạn', zh: mm.zh, vn: r.vn ? mm.vn : '', py: r.py ? mm.py : '', qua: deBac(r), tru: r.tru || 0 };
  }
  const nhoDe = {}; // pk -> { luc, nam, ds }
  async function bangDe(pv, nam, me, ten) {
    let nh = nhoDe[pv.k];
    if (!nh || nh.nam !== nam || Date.now() - nh.luc > 30000) {
      const farms = pv.ids.length ? await h.docNhieu(pv.ids) : {};
      const ds = Object.keys(farms).map((u) => { const l = farms[u].tetDe; return { u, ve: l && l.nam === nam ? l.ve || 0 : 0 }; })
        .filter((y) => y.ve > 0).sort((a, b) => b.ve - a.ve);
      nh = nhoDe[pv.k] = { luc: Date.now(), nam, ds };
    }
    return nh.ds.slice(0, 20).map((y) => ({ ten: ten[y.u] || 'Một bạn', ve: y.u === me ? null : y.ve, em: y.u === me, u: y.u }));
  }
  async function tomDe(me, f, x, them) {
    const nam = x.m.nam, l = f.tetDe && f.tetDe.nam === nam ? f.tetDe : { mo: 0, ve: 0, ds: [], xong: [] };
    const ids = [...new Set((l.ds || []).map((r) => r.ban))];
    const [ten, farms, pv] = await Promise.all([d.loadUserNames(), ids.length ? h.docNhieu(ids) : {}, c.phamVi(me)]);
    const moi = (l.ds || []).map((r) => {
      const fb = farms[r.ban], o = fb && (fb.o || []).find((y) => y.id === r.vat);
      return tomMoi(r, ten, o ? mocDe(o, h.CON) : null);
    });
    const bang = pv.loai === 'lop' ? (await bangDe(pv, nam, me, ten)).map((y) => ({ ten: y.ten, ve: y.em ? l.ve || 0 : y.ve, em: y.em })) : [];
    if (pv.loai === 'lop' && (l.ve || 0) > 0 && !bang.some((y) => y.em)) bang.push({ ten: ten[me] || 'Em', ve: l.ve, em: true });
    bang.sort((a, b) => b.ve - a.ve);
    const mo = deMo(x.n, x.m);
    return { mua: true, dot: deDot(x), ngay: x.n, nam, mo: l.mo || 0, moToi: mo, ve: l.ve || 0, tong: DE_TONG, du: !!l.du, moi, lop: pv.ten,
      xong: (l.xong || []).map((y) => ({ ten: ten[y.ban] || 'Một bạn', d: y.d })), bang,
      ngayMoi: mo < DE_TONG ? cong(x.m.bd, (mo - DE_DAU + 1) * DE_MOI) : '', thieuBan: !!(them && them.thieuBan) };
  }
  app.get('/api/farm/tet/td/de', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id;
    await h.traLoi(res, h.lanLuot(me, async () => {
      const x = nay();
      if (!x) return { mua: false };
      const f = await h.doc(me);
      let them = null;
      if (deDot(x)) { them = await thaDe(me, deCua(f, x.m.nam), x); if (them.them) await h.ghi(me, f); }
      return Object.assign(await tomDe(me, f, x, them), { st: them && them.them ? await h.trangThai(me, f) : undefined });
    }));
  }));
  app.post('/api/farm/tet/td/de/goi', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, id = String((req.body && req.body.id) || ''), muc = String((req.body && req.body.muc) || '');
    if (muc !== 'vn' && muc !== 'py') return res.status(400).json({ error: 'Không có gợi ý này.' });
    await h.traLoi(res, h.lanLuot(me, async () => {
      const x = mua();
      if (!deDot(x)) throw loi('Mùa tìm dê đã khép lại.');
      const f = await h.doc(me), l = deCua(f, x.m.nam), r = l.ds.find((y) => y.id === id);
      if (!r) throw loi('Chú dê này đã về nhà rồi.');
      if (!r[muc]) { r[muc] = 1; r.tru = (r.tru || 0) + 1; await h.ghi(me, f); }
      const [ten, fbs] = await Promise.all([d.loadUserNames(), h.docNhieu([r.ban])]);
      const o = fbs[r.ban] && (fbs[r.ban].o || []).find((y) => y.id === r.vat);
      return { ok: true, moi: tomMoi(r, ten, o ? mocDe(o, h.CON) : null) };
    }));
  }));
  app.get('/api/farm/tet/td/de/o/:ban', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, ban = String(req.params.ban || '');
    await h.traLoi(res, h.lanLuot(me, async () => {
      const x = nay();
      if (!x || !deDot(x) || !ban || ban === me) return { ds: [] };
      const f = await h.doc(me), l = f.tetDe && f.tetDe.nam === x.m.nam ? deCua(f, x.m.nam) : null;
      const cua = l ? l.ds.filter((r) => r.ban === ban) : [];
      if (!cua.length) return { ds: [] };
      const fb = (await h.docNhieu([ban]))[ban];
      if (!fb) return { ds: [] };
      let doi = false;
      const ds = [];
      for (const r of cua) {
        let ch = choHienTai(r, fb);
        if (!ch && doiCho(r, fb)) { doi = true; ch = choHienTai(r, fb); }
        if (ch) ds.push({ id: r.id, x: ch.x, y: ch.y, ben: r.ben, nhom: ch.nhom });
      }
      if (doi) await h.ghi(me, f);
      const ten = await d.loadUserNames();
      return { ds, doi, moi: cua.map((r) => { const o = (fb.o || []).find((y) => y.id === r.vat); return tomMoi(r, ten, o ? mocDe(o, h.CON) : null); }) };
    }));
  }));
  app.post('/api/farm/tet/td/de/cau', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, id = String((req.body && req.body.id) || '');
    const bo = await h.tuHocCua(req.user);
    await h.traLoi(res, h.lanLuot(me, async () => {
      const x = mua();
      if (!deDot(x)) throw loi('Mùa tìm dê đã khép lại.');
      const f = await h.doc(me), l = deCua(f, x.m.nam), r = l.ds.find((y) => y.id === id);
      if (!r) throw loi('Chú dê này đã về nhà rồi.');
      if (l.q && l.q.id === id) return { cau: { k: l.q.q.k, hoi: l.q.q.hoi, lua: l.q.q.lua } };
      const cho = (l.sai || 0) + DE_CHO_SAI - Date.now();
      if (cho > 0) throw loi('Chú dê vừa chạy mất — đợi ' + Math.ceil(cho / 1000) + ' giây rồi thử lại nhé!');
      if (!bo.coBai || bo.tu.length < 4) throw loi('Em hãy học ít nhất một bài (hoặc bài thầy cô giao) để dắt dê con về nhé!');
      const theoZh = (z) => bo.tu.find((v) => v.zh === z);
      const ung = (bo.den || []).map(theoZh).filter(Boolean).concat((bo.sai || []).map(theoZh).filter(Boolean));
      let cau = null;
      for (let lan = 0; lan < 10 && !cau; lan++) {
        const v = lan < 2 && ung.length ? ung[Math.floor(Math.random() * ung.length)] : bo.tu[Math.floor(Math.random() * bo.tu.length)];
        const kieu = ['nghia', 'chu', 'thieu'][Math.floor(Math.random() * 3)];
        const q = h.taoCau(bo, v, kieu, 4, false, false);
        if (h.cauDung(q) && ['nghia', 'chu', 'thieu'].indexOf(q.k) >= 0) cau = q;
      }
      if (!cau) throw loi('Chưa đủ từ trong bài em học để ra câu hỏi — học thêm một bài nhé!');
      l.q = { id, q: cau };
      await h.ghi(me, f);
      return { cau: { k: cau.k, hoi: cau.hoi, lua: cau.lua } };
    }));
  }));
  app.post('/api/farm/tet/td/de/tl', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {}, id = String(b.id || '');
    await h.traLoi(res, h.lanLuot(me, async () => {
      const x = mua();
      if (!deDot(x)) throw loi('Mùa tìm dê đã khép lại.');
      const f = await h.doc(me), l = deCua(f, x.m.nam), r = l.ds.find((y) => y.id === id);
      if (!r || !l.q || l.q.id !== id) throw loi('Câu hỏi đã hết — chạm chú dê để lấy câu mới.');
      const cau = l.q.q, dung = h.chamCau(cau, { chon: b.chon });
      h.onCau(f, cau, { chon: b.chon }, dung); // tu sai -> lich on cach quang cua nong trai
      l.q = null;
      const kq = Object.assign({ ok: true, dung }, h.ketQuaCau(cau));
      if (dung) {
        const q = deBac(r);
        l.ds = l.ds.filter((y) => y.id !== id);
        l.ve = (l.ve || 0) + 1;
        l.xong.push({ ban: r.ban, d: x.n });
        f.xu = (f.xu || 0) + q.xu;
        f.xp = (f.xp || 0) + DE_XP;
        kq.qua = { xu: q.xu, xp: DE_XP };
        if (l.ve >= DE_TONG && !l.du) { l.du = 1; trao(f, DE_DU); kq.du = DE_DU; }
        kq.ve = l.ve;
        delete nhoDe[(await c.phamVi(me)).k];
      } else {
        l.sai = Date.now();
        r.tru = (r.tru || 0) + 1;
        const fb = (await h.docNhieu([r.ban]))[r.ban];
        if (fb && doiCho(r, fb)) {
          const ch = choHienTai(r, fb), o = (fb.o || []).find((y) => y.id === r.vat);
          kq.cho = ch ? { id: r.id, x: ch.x, y: ch.y, ben: r.ben, nhom: ch.nhom } : null;
          kq.moi = tomMoi(r, await d.loadUserNames(), o ? mocDe(o, h.CON) : null);
        }
      }
      await h.ghi(me, f);
      kq.st = await h.trangThai(me, f);
      return kq;
    }));
  }));

  /* ======== 5. Chuc Tet ban ======== */
  const ngayG = (g, n) => (g && g.d === n ? g : { d: n, n: 0, ai: [], thu: 0 });
  const ngayNg = (g, n) => (g && g.d === n ? g : { d: n, n: 0 });
  async function tomChuc(pv, me, nam, ten) {
    const b = (await c.docC(kChuc(pv.k, nam))) || { n: 0, ai: {} };
    const ai = b.ai || {};
    return { n: b.n || 0, soBan: Object.keys(ai).length, em: ai[me] || 0,
      ds: Object.keys(ai).filter((u) => ten[u]).map((u) => ({ ten: ten[u], n: ai[u], em: u === me })).sort((a, z) => z.n - a.n).slice(0, 15) };
  }
  // ?id=<ban dang tham>
  app.get('/api/farm/tet/td/chuc', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, id = String(req.query.id || ''), x = nay();
    if (!x) return res.json({ mua: false });
    const pv = await c.phamVi(me);
    if (pv.loai !== 'lop') return res.json({ mua: true, lop: null });
    const [f, ten] = await Promise.all([h.doc(me), d.loadUserNames()]);
    const g = ngayG(f.tetChuc, x.n);
    const out = { mua: true, nam: x.m.nam, lop: pv.ten, em: { homNay: g.n, con: Math.max(0, CHUC_NGAY - g.n) }, bang: await tomChuc(pv, me, x.m.nam, ten) };
    if (id && id !== me) {
      const fb = (await h.docNhieu([id]))[id];
      const ng = ngayNg(fb && fb.tetChucNg, x.n);
      out.ban = { id, ten: ten[id] || 'Bạn', coNt: !!fb, cungLop: pv.ids.indexOf(id) >= 0, da: g.ai.indexOf(id) >= 0,
        conNhan: Math.max(0, CHUC_NHAN - ng.n), chan: !!(fb && (fb.tnChan || []).indexOf(me) >= 0) };
    }
    res.json(out);
  }));
  // Tap doc (khong thuong): { c, nghe } -> diem
  app.post('/api/farm/tet/td/chuc/cham', d.requireAuth, (req, res) => {
    const b = req.body || {}, i = Math.floor(Number(b.c));
    if (!Number.isInteger(i) || !CHUC[i]) return res.status(400).json({ error: 'Em chọn lời chúc trong danh sách nhé.' });
    const nghe = String(b.nghe || '').slice(0, 200);
    const s = Hat.soPhatAm(CHUC[i].zh, nghe);
    res.json({ ok: true, diem: s.diem, trung: s.trung, nghe, dat: s.diem >= CHUC_DAT });
  });
  // Chuc ban: { id, c, nghe, rid } (may cham) | { id, c, tu: 1, rid } (tu cham)
  app.post('/api/farm/tet/td/chuc/gui', d.requireAuth, d.asyncRoute(async (req, res) => {
    const me = req.user.id, b = req.body || {};
    const id = String(b.id || ''), i = Math.floor(Number(b.c)), rid = String(b.rid || ''), tu = !!b.tu;
    const nghe = tu ? '' : String(b.nghe || '').slice(0, 200);
    if (!ridHop(rid)) return res.status(400).json({ error: 'Thiếu mã yêu cầu, em thử lại nhé.' });
    if (!Number.isInteger(i) || !CHUC[i]) return res.status(400).json({ error: 'Em chọn lời chúc trong danh sách nhé.' });
    if (!tu && !nghe.trim()) return res.status(400).json({ error: 'Máy chưa nghe thấy em nói — bấm 🎤 rồi đọc to, rõ nhé.' });
    await h.traLoi(res, (async () => {
      const x = mua();
      const pv = await lopCua(me);
      if (!id || id === me || pv.ids.indexOf(id) < 0) throw loi('Em chúc Tết bạn cùng lớp nhé (sang thăm nông trại của bạn).');
      await h.cungLop(me, id);
      const kc = kChuc(pv.k, x.m.nam);
      return h.haiLuot(me, id, () => c.khoaC(kc, async () => {
        const fm = await h.doc(me), ff = await h.doc(id);
        const g = ngayG(fm.tetChuc, x.n), ng = ngayNg(ff.tetChucNg, x.n);
        g.rid = Array.isArray(g.rid) ? g.rid : [];
        if (g.rid.indexOf(rid) >= 0) return { ok: true, lap: true, st: await h.trangThai(me, fm) };
        if ((ff.tnChan || []).indexOf(me) >= 0) throw loi('Bạn này hiện chưa nhận lời chúc từ em.');
        if (g.n >= CHUC_NGAY) throw loi('Hôm nay em đã chúc Tết ' + CHUC_NGAY + ' bạn rồi — mai chúc tiếp nhé!');
        if (g.ai.indexOf(id) >= 0) throw loi('Hôm nay em đã chúc Tết bạn này rồi — sang chúc bạn khác nhé!');
        if (ng.n >= CHUC_NHAN) throw loi('Hôm nay bạn này đã nhận ' + CHUC_NHAN + ' lời chúc rồi — mai em quay lại nhé!');
        let s = null;
        if (!tu) {
          if ((g.thu || 0) >= CHUC_THU) throw loi('Hôm nay em thử nhiều quá rồi — nghỉ một chút, mai chúc tiếp nhé!');
          s = Hat.soPhatAm(CHUC[i].zh, nghe);
          if (s.diem < CHUC_DAT) {
            g.thu = (g.thu || 0) + 1; fm.tetChuc = g;
            await h.ghi(me, fm);
            return { ok: false, diem: s.diem, trung: s.trung, nghe, dat: false, can: CHUC_DAT };
          }
        }
        const xu = tu ? CHUC_XU_TU : CHUC_XU[CHUC[i].cap] || 1, xp = tu ? CHUC_XP_TU : CHUC_XP;
        g.n++; g.ai.push(id); g.rid = g.rid.concat(rid).slice(-10); fm.tetChuc = g;
        ng.n++; ff.tetChucNg = ng;
        fm.xu = (fm.xu || 0) + xu; fm.xp = (fm.xp || 0) + xp;
        ff.xu = (ff.xu || 0) + CHUC_CHU;
        h.ghiNk(ff, { ai: me, l: 'tetchuc', c: i, tu: tu ? 1 : 0 });
        const bang = (await c.docC(kc)) || { n: 0, ai: {} };
        bang.ai = bang.ai || {};
        bang.n = (bang.n || 0) + 1;
        bang.ai[me] = (bang.ai[me] || 0) + 1;
        await c.ghiC(kc, bang);
        await h.ghi(id, ff);
        await h.ghi(me, fm);
        return { ok: true, dat: true, tu, diem: s ? s.diem : null, trung: s ? s.trung : null, nghe, xu, xp, tong: bang.n,
          con: Math.max(0, CHUC_NGAY - g.n), st: await h.trangThai(me, fm) };
      }));
    })());
  }));

  // Chi may thu (NT_THU=1): xoa du lieu thi dua cua em / dat lai luot / chot ngay
  if (process.env.NT_THU === '1') {
    app.post('/api/farm/tet/td/_thu', d.requireAuth, d.asyncRoute(async (req, res) => {
      const me = req.user.id, b = req.body || {};
      await h.traLoi(res, h.lanLuot(me, async () => {
        const f = await h.doc(me);
        if (b.xoa) { delete f.tetTd; delete f.tetDe; delete f.tetChuc; delete f.tetChucNg; }
        if (b.mon) { const x = mua(); f.tet = f.tet && f.tet.nam === x.m.nam ? f.tet : { nam: x.m.nam, mon: {}, hop: [] }; f.tet.mon = Object.assign({}, b.mon); }
        if (b.xu != null && Number(b.xu) >= 0) f.xu = Math.floor(Number(b.xu));
        if (b.lai) { delete f.tetChuc; delete f.tetChucNg; if (f.tetDe) f.tetDe.sai = 0; }
        await h.ghi(me, f);
        if (b.chot) await chotTatCa();
        nhoLang = null; nhoMam = null;
        Object.keys(nhoNha).forEach((k) => { delete nhoNha[k]; });
        Object.keys(nhoDe).forEach((k) => { delete nhoDe[k]; });
        return { ok: true, ngay: ngayVn(), st: await h.trangThai(me, f) };
      }));
    }));
  }
}

module.exports = { gan, TT, TREO, CHUC, K_CUP, K_BAN, K_BIEN, K_DE,
  _thu: { diemLang, depTet, xepHang, deMo, mamMuc, manhMoi, mocDe, choTron, capHoa, SI_MIN, TINH_NGAY, DE_TONG } };
