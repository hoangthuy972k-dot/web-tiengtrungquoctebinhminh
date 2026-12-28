/* Kiem tra bai cu — man chieu goi tung hoc sinh len bang on lai cac bai truoc.
   Thay/co chon lop (lop tren he thong hoac danh sach nhanh dung chung voi
   "UFO goi tra bai"), may goi uu tien em lau chua duoc goi, em len bang choi
   mot trong tam tro: Hop qua bi mat · Leo thang trieu phu · Ghe nong ·
   Boc tham nhiem vu · Kiem tra theo dang · Vong quay · Do min · San kho bau.
   Xong luot may goi y diem 0-10, thay/co chinh lai roi luu
   (lop he thong -> cot "Mieng"; danh sach nhanh -> chi luu tren may nay).
   Mo bang window.LopKiemTra.mo({ nhan, vocab, mcs, sorts, trans, dialogs, phuTu }) — phuTu (lop.js) cho biet
   tu nao da hoi tren lop de uu tien tu chua hoi.
   Phan sinh cau hoi (LopKiemTra._taoCau) khong dung DOM, chay duoc trong Node. */
(function () {
  'use strict';

  /* =====================================================================
     PHAN 1 — SINH CAU HOI (ham thuan, khong dung DOM)
     ===================================================================== */
  var KHO = { doc: 1, nghia: 1, viet: 2, nguphap: 2, xepcau: 2, dichtv: 2, dich: 3, datcau: 3, hoidap: 3,
    noi: 1, nghe: 2, dien: 2, sualoi: 3, nghechu: 1, hoinguoc: 3 };
  var LOAI = ['doc', 'nghia', 'viet', 'noi', 'nghe', 'nghechu', 'nguphap', 'dien', 'xepcau', 'sualoi', 'dichtv', 'dich', 'datcau', 'hoidap', 'hoinguoc'];
  var TEN_LOAI = {
    doc: '📖 Đọc từ', nghia: '💡 Nghĩa của từ', viet: '✍️ Nói chữ Hán', nguphap: '🧩 Ngữ pháp',
    xepcau: '🔀 Xếp câu', dichtv: '🔁 Dịch sang tiếng Việt', dich: '🔁 Dịch sang tiếng Trung',
    datcau: '✍️ Đặt câu', hoidap: '💬 Hỏi – đáp',
    noi: '🔗 Nối từ – nghĩa', nghe: '🎧 Nghe – hiểu', dien: '🕳️ Điền từ vào câu', sualoi: '🔍 Sửa câu sai',
    nghechu: '👂 Nghe – chọn chữ Hán', hoinguoc: '🙋 Đặt câu hỏi'
  };
  var CHU = ['A', 'B', 'C', 'D', 'E', 'F'];
  var MAU_NOI = ['#3f7fb5', '#2f8a57', '#c77d3a', '#9b6bc7'];

  function str(s) { return s == null ? '' : String(s).replace(/\s+/g, ' ').trim(); }
  function mang(a) { return Array.isArray(a) ? a : []; }
  function coHan(s) { return /[㐀-鿿]/.test(str(s)); }
  // Bo dau cau, khoang trang -> khoa so khop cau Trung
  function khoaZh(s) { return str(s).replace(/[\s，。？！、；：,.?!;:"'“”‘’「」『』《》（）()…—\-·~～]/g, ''); }
  // Cau "dien tu": khong lay tu dong nghia lam phuong an sai (汉语 / 中文 deu dien duoc vao 我的＿＿老师)
  var NHOM_DN = [['汉语', '中文'], ['爸爸', '父亲'], ['妈妈', '母亲'], ['二', '两'], ['会', '能', '可以'], ['高兴', '快乐', '开心'],
    ['漂亮', '好看', '美丽'], ['饭店', '饭馆'], ['商店', '店'], ['时候', '时间'], ['觉得', '认为'], ['已经', '早就'], ['刚', '刚才'],
    ['一起', '一块儿'], ['还是', '或者'], ['非常', '很', '特别', '真'], ['想', '要'], ['电脑', '计算机'], ['再见', '拜拜'], ['谢谢', '感谢'],
    ['房子', '房间'], ['马上', '立刻'], ['常常', '经常', '常'], ['一点儿', '有点儿'], ['朋友', '好朋友'], ['小姐', '女士'], ['先生', '男士']];
  function cumNghia(vn) {
    return str(vn).toLowerCase().replace(/\([^)]*\)|（[^）]*）/g, ',').split(/[,;/、]|\bhoặc\b/)
      .map(function (p) { return p.replace(/[.…!?"“”«»]/g, '').replace(/\s+/g, ' ').trim(); }).filter(Boolean);
  }
  function dongNghia(a, b) {
    var za = str(a.zh), zb = str(b.zh);
    if (!za || !zb) return false;
    if (za === zb || za.indexOf(zb) >= 0 || zb.indexOf(za) >= 0) return true;
    for (var i = 0; i < NHOM_DN.length; i++) if (NHOM_DN[i].indexOf(za) >= 0 && NHOM_DN[i].indexOf(zb) >= 0) return true;
    var ca = cumNghia(a.vn), cb = cumNghia(b.vn);
    return ca.some(function (x) {
      return cb.some(function (y) {
        if (x === y) return true;
        var ngan = x.length < y.length ? x : y, dai = ngan === x ? y : x;
        return ngan.split(' ').length >= 2 && (' ' + dai + ' ').indexOf(' ' + ngan + ' ') >= 0;
      });
    });
  }
  /* Bai it tu: opt.muon = tu cua bai cung cap gan nhat (nhieu-muon.js, /api/tu-muon) — CHI lam phuong an sai
     (nghia / viet tren dien thoai, dien tu, nghe chon chu). Khong bao gio thanh cau hoi hay vao lich on. */
  function NM() { return (typeof window !== 'undefined' && window.NhieuMuon) || (typeof globalThis !== 'undefined' && globalThis.NhieuMuon) || null; }
  function buMuon(P, v, ds, loc) {
    var nm = NM();
    if (!nm || !P.muon || !P.muon.length) return [];
    return nm.bu(v, ds, P.muon, { loc: loc });
  }
  function tron(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function dauCau(s, n) {
    var w = str(s).split(' ');
    return w.slice(0, n).join(' ') + (w.length > n ? '…' : '');
  }
  function laCauHoi(zh) { return /[？?]\s*$/.test(zh) || /(吗|呢|什么|谁|哪|几|多少|怎么|为什么|是不是|好不好|对不对)/.test(zh); }

  // Gom du lieu tho thanh cac "kho" cau hoi da loc sach
  /* ---------- Bo moi cau hoi lien quan den ten nguoi (theo yeu cau co giao) ----------
     Ten nhan vat trong sach (do tu pinyin viet hoa cua toan bo du lieu bai, loc tay) + dang
     lao/tieu + ho, ho + chuc danh, cau hoi/gioi thieu ten. Tu vung la ten nguoi cung bo. */
  var TEN_NGUOI = "诸葛亮 蔺相如 李文 小罗 周瑜 翟峰 俞伯牙 伯牙 钟子期 子期 鲁迅 老舍 杨同乐 同乐 白家月 家月 孙瀛洲 钱小奇 小奇 廉颇 赵括 赵奢 陈天中 天中 徐健 王静 王建男 建男 鲁肃 李广 李真 王一雪 一雪 王一飞 一飞 曹操 小丽 孙月 郁达夫 李进 刘明 王方 鲍全 张远 林静静 周力 郝琳硕 赵福根 徐前 张小龙 扬雄 钱学森 朱江 李月 王红 刘炽平 刘辰 周明 李静 梅兰芳 李小美 建伟 李芳芳 芳芳 张光宁 张欢 谢朋 杨笑笑 王芳 刘长春 高春来 赵高 王朵朵 朵朵 朱自清 张心悦 心悦 心心 安藤百福 戚石川 小雪 小明 小语 辉杰 志强 文文 子路 七郎 安妮 大卫 马可 马克 小刚 小美 小文 小红 小云 丽丽 果果 乐乐 林林 刘小雪 刘小明 李雪 王老师 孔子 爱迪生 詹森 麦布里奇 德里克 帕菲特 理查德 希尔斯 盖茨 梅西 卢米埃尔 丹尼尔 卡内曼 乔布斯 甜甜 大山 阿毛 休谟 赫拉克利特 博尔特 鲍威尔 詹姆士 奈史密斯 科恩 玛丽 李白 杜甫".split(' ');
  var HO1 = '王李张刘陈杨赵周吴徐孙朱胡林郭何高罗郑梁谢宋唐许韩冯邓曹彭曾田董袁潘蒋蔡杜苏魏吕丁沈姚卢姜崔谭陆汪廖贾夏邹孟秦邱尹薛雷侯史陶黎贺郝龚邵严戴';
  var HO2 = HO1.replace('高', '') + '黄叶钟顾范孔熊程汤白段';
  var HO3 = HO1.replace('孙', '');
  var RE_TEN = new RegExp('老[' + HO1 + ']|小[' + HO3 + ']|[' + HO2 + '](老师|先生|女士|小姐|经理|医生|大夫|阿姨|叔叔|大爷|师傅|教授|校长|太太|主任|记者|律师)' +
    '|[叫是]明明|叫什么|什么名字|名字叫|名字是|贵姓|姓什么|[我你他她]姓|[我你他她]叫[' + HO1 + HO2 + ']');
  function coTen(t) {
    // bo truoc cac cum de nham: 谢谢老师, 历史老师, 下小雪, 一座大山...
    t = str(t).replace(/谢谢|历史|下小[雪雨]|小雪花|[座片的高这那]大山/g, '');
    if (!t) return false;
    if (RE_TEN.test(t)) return true;
    for (var i = 0; i < TEN_NGUOI.length; i++) if (t.indexOf(TEN_NGUOI[i]) >= 0) return true;
    return false;
  }
  function laTenVocab(v) {
    var zh = str(v.zh), vn = str(v.vn), rieng = /riêng/i.test(str(v.pos));
    if (TEN_NGUOI.indexOf(zh) >= 0 || RE_TEN.test(zh)) return true;
    return rieng && (/·/.test(zh) || /tên người|\(họ\)|^họ |nhân vật|nhà văn|nhà thơ|nhà phát minh|cầu thủ|chủ tịch|danh tướng|lão tướng|học trò|^vua |cô giáo|anh hùng|cô\/thầy|bút danh/i.test(vn));
  }
  function boTen(opt) {
    var o = {}, k;
    for (k in opt) o[k] = opt[k];
    o.vocab = mang(opt.vocab).filter(function (v) { return v && !laTenVocab(v); }).map(function (v) {
      if (!coTen(v.ex_zh)) return v;
      var c = {}; for (var x in v) c[x] = v[x];
      c.ex_zh = ''; c.ex_py = ''; c.ex_vn = '';
      return c;
    });
    var sach = function (t) { return t && !coTen(t.zh); };
    o.trans = mang(opt.trans).filter(sach);
    o.transRev = mang(opt.transRev).filter(sach);
    o.cauDich = mang(opt.cauDich).filter(sach);
    o.mcs = mang(opt.mcs).filter(function (m) { return m && !coTen(str(m.pre) + '|' + str(m.post) + '|' + mang(m.options).join('|') + '|' + str(m.context)); });
    o.sorts = mang(opt.sorts).filter(function (x) { return x && !coTen(str(x.answer) + '|' + mang(x.words).join('|') + '|' + str(x.context)); });
    // Hoi thoai: cat thanh tung doan cac cau khong co ten, cap hoi–dap chi ghep trong mot doan
    var hts = [];
    mang(opt.dialogs).forEach(function (d) {
      if (!d) return;
      var doan = [];
      var dong = function () { if (doan.length >= 2) { var c = {}; for (var x in d) c[x] = d[x]; c.lines = doan; hts.push(c); } doan = []; };
      mang(d.lines).forEach(function (l) { if (l && !coTen(l.zh)) doan.push(l); else dong(); });
      dong();
    });
    o.dialogs = hts;
    return o;
  }
  function chuanHoa(opt) {
    opt = boTen(opt || {});
    var P = { vocab: [], mcs: [], sorts: [], dtv: [[], [], []], dich: [[], [], []], dat: [[], []], hd: [[], []], nghia: {}, soTrans: 0, soHt: 0,
      dien: [], sl: [], nghe: [[], []], muon: [] };
    var map = P.nghia;
    function ghiMap(zh, py, vn) {
      var k = khoaZh(zh);
      if (!k || !str(vn)) return;
      if (!map[k]) map[k] = { zh: str(zh), py: str(py), vn: str(vn) };
      else if (!map[k].py && str(py)) map[k].py = str(py);
    }
    var thayV = {};
    mang(opt.vocab).forEach(function (v) {
      if (!v || !str(v.zh) || !str(v.vn) || thayV[str(v.zh)]) return;
      thayV[str(v.zh)] = 1;
      var x = { id: 'v' + str(v.zh), zh: str(v.zh), py: str(v.py), vn: str(v.vn), hv: str(v.hv), pos: str(v.pos),
        ex_zh: str(v.ex_zh), ex_py: str(v.ex_py), ex_vn: str(v.ex_vn) };
      P.vocab.push(x);
      if (x.ex_zh && x.ex_vn) ghiMap(x.ex_zh, x.ex_py, x.ex_vn);
    });
    // tu muon: bo tu trung voi tu cua bai, ten rieng; py chi de tranh 2 tu dong am o dang nghe (khong hien)
    var thayM = {};
    mang(opt.muon).forEach(function (v, i) {
      if (!v || !str(v.zh) || !str(v.vn) || thayV[str(v.zh)] || thayM[str(v.zh)] || laTenVocab(v)) return;
      thayM[str(v.zh)] = 1;
      P.muon.push({ zh: str(v.zh), py: str(v.pyGoc || v.py), vn: str(v.vn), pos: str(v.pos), _muon: 1, _gan: v._gan != null ? v._gan : i });
    });
    var trans = [];
    mang(opt.trans).concat(mang(opt.transRev)).forEach(function (t) {
      if (!t || !str(t.vi) || !coHan(t.zh)) return;
      trans.push({ id: 'c' + khoaZh(t.zh), zh: str(t.zh), py: str(t.py), vn: str(t.vi) });
      ghiMap(t.zh, t.py, t.vi);
    });
    P.soTrans = trans.length;
    var cap = [];
    mang(opt.dialogs).forEach(function (d) {
      var ls = mang(d && d.lines).filter(function (l) { return l && coHan(l.zh); });
      if (ls.length < 2) return;
      P.soHt++;
      ls.forEach(function (l) { ghiMap(l.zh, l.py, l.vn); });
      for (var i = 0; i + 1 < ls.length; i++) {
        var a = ls[i], b = ls[i + 1];
        if ((a.sp || 0) === (b.sp || 0)) continue;
        cap.push({ id: 'h' + khoaZh(a.zh) + '|' + khoaZh(b.zh), canh: str(d.scene),
          a: { zh: str(a.zh), py: str(a.py), vn: str(a.vn) }, b: { zh: str(b.zh), py: str(b.py), vn: str(b.vn) } });
      }
    });
    cap.forEach(function (c) { P.hd[laCauHoi(c.a.zh) ? 0 : 1].push(c); });

    var thayM = {};
    mang(opt.mcs).forEach(function (m, i) {
      if (!m || mang(m.options).length < 2 || typeof m.answer !== 'number' || m.answer < 0 || m.answer >= m.options.length) return;
      var opts = m.options.map(str);
      if (opts.some(function (o) { return !o; })) return;
      var x = { id: 'm' + i + khoaZh(str(m.pre) + opts[m.answer] + str(m.post)), pre: str(m.pre), post: str(m.post), noBlank: !!m.noBlank,
        options: opts, answer: m.answer, context: str(m.context), why: str(m.why), hint: str(m.hint), point: str(m.point), src: str(m.src) };
      if (!x.pre && !x.post) return;
      x.full = x.noBlank ? '' : x.pre + opts[m.answer] + x.post;
      if (x.full && !coHan(x.full)) x.full = '';
      // khong lap cau: cung noi dung (cung cau o hai nguon / cung tu) chi giu cau dau
      var nd = ndCua(x)[0];
      if (nd && thayM[nd]) return;
      if (nd) thayM[nd] = 1;
      P.mcs.push(x);
    });
    var thayS = {};
    mang(opt.sorts).forEach(function (s) {
      if (!s || !str(s.answer)) return;
      var tu = mang(s.words).map(str).filter(function (w) { return khoaZh(w); });
      var k = khoaZh(s.answer);
      if (tu.length < 2 || thayS[k]) return;
      thayS[k] = 1;
      P.sorts.push({ id: 'c' + k, tu: tu, answer: str(s.answer), context: str(s.context), why: str(s.why), point: str(s.point) });
    });

    var thayD = {}, thayN = {};
    // Co bo cau dich theo bai thi cau dich cu (khong biet tu bai nao) xep sau cau on xoan oc
    var t0 = mang(opt.cauDich).length ? 1 : 0;
    // Cau dich gom tu cac bai (lop.js cauDichOn): nhom 0 = cau cua bai dang kiem tra CO dung lai tu
    // bai truoc (on xoan oc), nhom 1 = cau khac cua bai dang kiem tra, nhom 2 = cau cua bai truoc (on lai)
    mang(opt.cauDich).forEach(function (d) {
      if (!d || !coHan(d.zh) || !str(d.vn)) return;
      var k = khoaZh(d.zh);
      var x = { id: 'c' + k, zh: str(d.zh), py: '', vn: str(d.vn), cu: mang(d.cu), n: d.n, chon: !!d.chon };
      var tier = !x.chon ? 2 : x.cu.length ? 0 : 1;
      ghiMap(x.zh, '', x.vn);
      if (!thayN[k]) { thayN[k] = 1; P.dich[tier].push(x); }
      if (!thayD[k]) { thayD[k] = 1; P.dtv[tier].push(x); }
    });

    // Dich Trung -> Viet: cau dich co san, cau xep tu biet nghia, roi cau vi du cua tu vung
    function themDtv(x, tier) { var k = khoaZh(x.zh); if (!k || thayD[k]) return; thayD[k] = 1; P.dtv[tier].push(x); }
    trans.forEach(function (t) { themDtv(t, t0); });
    P.sorts.forEach(function (s) {
      var m = map[khoaZh(s.answer)];
      if (m) themDtv({ id: s.id, zh: s.answer, py: m.py, vn: m.vn }, t0);
    });
    P.vocab.forEach(function (v) { if (v.ex_zh && v.ex_vn) themDtv({ id: 'c' + khoaZh(v.ex_zh), zh: v.ex_zh, py: v.ex_py, vn: v.ex_vn }, 1); });
    // Dich Viet -> Trung
    trans.forEach(function (t) { var k = khoaZh(t.zh); if (thayN[k]) return; thayN[k] = 1; P.dich[t0].push(t); });
    P.vocab.forEach(function (v) {
      var k = khoaZh(v.ex_zh);
      if (!v.ex_zh || !v.ex_vn || thayN[k]) return;
      thayN[k] = 1;
      P.dich[1].push({ id: 'c' + k, zh: v.ex_zh, py: v.ex_py, vn: v.ex_vn });
    });
    // Dat cau: tu co cau mau + diem ngu phap; tu chua co cau mau de sau
    // Ten rieng (ten nguoi, dia danh) kho dat cau -> de nhom sau
    P.vocab.forEach(function (v) {
      var rieng = /tên (người|riêng|địa danh|nước|thành phố)|họ của/i.test(v.vn);
      P.dat[v.ex_zh && !rieng ? 0 : 1].push({ id: v.id, kieu: 'tu', v: v });
    });
    var diem = {}, dsDiem = [];
    P.mcs.concat(P.sorts).forEach(function (m) {
      if (!m.point) return;
      var d = diem[m.point];
      if (!d) { d = diem[m.point] = { id: 'p' + m.point, kieu: 'nguphap', point: m.point, vd: '', why: '' }; dsDiem.push(d); }
      if (!d.vd) d.vd = m.answer && typeof m.answer === 'string' ? m.answer : (m.full || '');
      if (!d.why && m.why) d.why = m.why;
    });
    dsDiem.forEach(function (d) { P.dat[0].push(d); });

    // Dien tu vao cau: cau vi du co chua dung tu do -> khoet tu ra
    P.vocab.forEach(function (v) {
      var i = v.ex_zh ? v.ex_zh.indexOf(v.zh) : -1;
      if (i < 0 || khoaZh(v.ex_zh) === khoaZh(v.zh)) return;
      P.dien.push({ id: 'e' + khoaZh(v.ex_zh), v: v, pre: v.ex_zh.slice(0, i), post: v.ex_zh.slice(i + v.zh.length) });
    });
    // Sua cau sai: cau xep tu dao hai cum lien nhau
    P.sorts.forEach(function (x) {
      var tt = thuTuTu(x.answer, x.tu);
      if (tt && tt.length >= 3) P.sl.push({ id: x.id, tu: tt, answer: x.answer, why: x.why });
    });
    // Nghe – hieu: tu vung truoc, cau vi du / cau dich sau
    P.vocab.forEach(function (v) { P.nghe[0].push({ id: 'n' + v.id, zh: v.zh, py: v.py, vn: v.vn }); });
    P.dtv[0].concat(P.dtv[1]).forEach(function (x) { if (khoaZh(x.zh).length <= 14) P.nghe[1].push({ id: 'n' + x.id, zh: x.zh, py: x.py, vn: x.vn }); });
    return P;
  }

  /* Khoa NOI DUNG cua mot muc trong kho (khong lap cau trong mot buoi / mot bo cau):
     cung tu (doc / nghia / viet / noi / nghe tu / dien tu / cau tu vung cua bai) -> 't'+tu;
     cung cau (ngu phap, xep cau, sua cau, dich, nghe cau, cau vi du) -> 'c'+cau (bo dau cau). Dien tu vao cau vi du = ca hai. */
  function ndCua(x) {
    if (!x) return [];
    if (x.v && x.v.zh) return x.pre != null ? ['t' + x.v.zh, 'c' + khoaZh(x.v.ex_zh)] : ['t' + x.v.zh];
    if (x.kieu === 'nguphap') return ['p' + x.point];
    if (x.a && x.b) return ['c' + khoaZh(x.a.zh)];
    if (x.options) {
      var dung = str(x.options[x.answer]);
      if (x.src === 'tu') { var g = /^«([^»]+)»/.exec(x.pre); return ['t' + (g && coHan(g[1]) ? g[1] : dung)]; }
      if (x.full) return ['c' + khoaZh(x.full)];
      return [coHan(x.pre) ? 'q' + khoaZh(x.pre) + '|' + khoaZh(dung) : 'c' + khoaZh(dung)];
    }
    if (x.tu && x.answer) return ['c' + khoaZh(x.answer)];
    if (x.zh) return [/^n?v/.test(String(x.id)) ? 't' + x.zh : 'c' + khoaZh(x.zh)];
    return [];
  }

  // Sap cac cum tu theo thu tu xuat hien trong cau dung; khong khop het thi bo
  function thuTuTu(answer, tu) {
    var goc = khoaZh(answer), dung = [], ds = [];
    for (var i = 0; i < tu.length; i++) {
      var k = khoaZh(tu[i]), tu0 = 0, p = -1;
      while ((p = goc.indexOf(k, tu0)) >= 0) {
        var trung = dung.some(function (d) { return p < d[1] && p + k.length > d[0]; });
        if (!trung) break;
        tu0 = p + 1;
      }
      if (p < 0) return null;
      dung.push([p, p + k.length]);
      ds.push({ p: p, w: tu[i] });
    }
    ds.sort(function (a, b) { return a.p - b.p; });
    var ra = ds.map(function (x) { return x.w; });
    return khoaZh(ra.join('')) === goc ? ra : null;
  }
  // Dau cau cuoi (。？！) cua cau goc de gan vao cau da dao
  function dauCuoi(s) { var m = /[。？！?!.]\s*$/.exec(str(s)); return m ? m[0].trim() : ''; }

  function coLoai(P, l) {
    switch (l) {
      case 'doc': case 'nghia': case 'viet': return P.vocab.length > 0;
      case 'nguphap': return P.mcs.length > 0;
      case 'xepcau': return P.sorts.length > 0;
      case 'dichtv': return P.dtv[0].length + P.dtv[1].length + P.dtv[2].length > 0;
      case 'dich': return P.dich[0].length + P.dich[1].length + P.dich[2].length > 0;
      case 'datcau': return P.dat[0].length + P.dat[1].length > 0;
      case 'hoidap': return P.hd[0].length + P.hd[1].length > 0;
      case 'noi': return P.vocab.length >= 4;
      case 'nghe': return P.nghe[0].length + P.nghe[1].length > 0;
      case 'dien': return P.dien.length > 0 && P.vocab.length >= 3;
      case 'sualoi': return P.sl.length > 0;
      case 'nghechu': return P.vocab.length >= 4;
      case 'hoinguoc': return P.hd[0].some(function (c) { return !laCauHoi(c.b.zh); });
    }
    return false;
  }
  function loaiCo(P) { return LOAI.filter(function (l) { return coLoai(P, l); }); }

  function nhoSach(nho) {
    nho = nho || {};
    nho.da = nho.da || {};      // da hoi trong buoi:  loai|id
    nho.luot = nho.luot || {};  // da hoi trong luot cua em nay: id
    nho.loai = nho.loai || {};  // so lan moi dang cau trong luot nay
    nho.nd = nho.nd || {};      // noi dung (tu / cau) da hoi trong buoi — xem ndCua
    // nho.phu (tu lop.js): { co(zh), ghi(zh) } — tu da hoi tren lop (ca tro choi, ca cac buoi truoc)
    return nho;
  }

  // Uu tien: chua hoi em nay > chua hoi trong buoi > nhom uu tien dau, them chut ngau nhien
  // Ghi chu cho cau dich: cau on cua bai truoc / co tu cua bai truoc (khong lo chu Han tren de)
  function phuDich(x) {
    if (!x || !x.n) return '';
    if (!x.chon) return '🔁 Ôn lại câu của bài ' + x.n;
    var bai = [];
    mang(x.cu).forEach(function (c) { if (bai.indexOf(c[1]) < 0) bai.push(c[1]); });
    return bai.length ? '🔁 Câu có từ của bài ' + bai.sort(function (a, b) { return a - b; }).join(', ') : '';
  }
  function tuCu(x) {
    return mang(x && x.cu).length ? 'Từ đã học: ' + x.cu.map(function (c) { return c[0] + ' (bài ' + c[1] + ')'; }).join(' · ') : '';
  }
  // Tu vung ma muc nay hoi toi (doc / nghia / viet / noi / nghe / dien / dat cau), '' neu khong phai cau ve mot tu
  function tuCuaMuc(x) {
    if (!x) return '';
    if (x.v && x.v.zh) return x.v.zh;
    if (/^n?v/.test(String(x.id)) && x.zh) return x.zh;
    return '';
  }
  // Tu chua hoi lan nao tren lop duoc uu tien hon tu da hoi — de qua cac buoi phu het tu cua bai
  function chonMuc(tiers, loai, nho) {
    var best = null, bw = -1, phu = nho.phu;
    tiers.forEach(function (list, ti) {
      list.forEach(function (x) {
        var tu = phu ? tuCuaMuc(x) : '';
        // noi dung chua hoi trong buoi (khong lap tu / cau du khac dang) duoc uu tien nhat
        var lap = ndCua(x).some(function (k) { return nho.nd[k]; });
        // nho.moi (lop.js): diem them cho noi dung chua chieu trong buoi / chua chieu bao gio — choi lai ra cau khac
        // cau nhieu noi dung (cau dai, nhieu tu) duoc uu tien hon chut — trong cac cau cung muc 'chua hoi'
        var dai = khoaZh(x.zh || x.answer || x.full || (x.v && x.v.ex_zh) || '').length;
        var w = Math.min(1.5, dai / 10) + (lap ? 0 : 5) + (nho.moi ? nho.moi(ndCua(x)) : 0) + (nho.luot[x.id] ? 0 : 4) + (nho.da[loai + '|' + x.id] ? 0 : 2) + (tu && !phu.co(tu) ? 3 : 0) +
          (ti === 0 ? 1 : ti === 1 ? 0.5 : 0) + Math.random() * 0.9;
        if (w > bw) { bw = w; best = x; }
      });
    });
    if (best) {
      nho.da[loai + '|' + best.id] = 1; nho.luot[best.id] = 1;
      // cuBuoi: noi dung da chieu trong buoi (vd. van truoc) — boCauDt bo qua, thu dang khac truoc khi phai lay lai
      if (nho.moi && nho.moi(ndCua(best)) < 3) nho.cuBuoi = true;
      ndCua(best).forEach(function (k) { if (nho.nd[k]) nho.lapNd = true; nho.nd[k] = 1; });
      var t = phu ? tuCuaMuc(best) : '';
      if (t) phu.ghi(t);
    }
    return best;
  }

  function taoCauP(P, loai, nho) {
    nho = nhoSach(nho);
    var x, q = null, m;
    switch (loai) {
      case 'doc':
        x = chonMuc([P.vocab], loai, nho);
        if (x) q = { lenh: 'Đọc to từ này', de: { lon: x.zh, zh: true },
          dap: { py: x.py, vn: x.vn, them: x.hv ? 'Hán Việt: ' + x.hv : '' },
          doc: x.zh, tuDoc: 'dap', goiY: 'Nghĩa của từ: ' + x.vn, tu: x };
        break;
      case 'nghia':
        x = chonMuc([P.vocab], loai, nho);
        if (x) q = { lenh: 'Từ này nghĩa là gì?', de: { lon: x.zh, zh: true, phu: x.py },
          dap: { vn: x.vn, them: x.hv ? 'Hán Việt: ' + x.hv : '' },
          doc: x.zh, tuDoc: '', goiY: x.hv ? 'Âm Hán Việt: ' + x.hv : (x.ex_vn ? 'Câu ví dụ: ' + x.ex_vn : 'Từ có ' + x.zh.length + ' chữ'), tu: x };
        break;
      case 'viet':
        x = chonMuc([P.vocab], loai, nho);
        if (x) q = { lenh: 'Nói (hoặc viết lên bảng) chữ Hán của từ', de: { lon: x.vn },
          dap: { zh: x.zh, py: x.py, them: x.hv ? 'Hán Việt: ' + x.hv : '' },
          doc: x.zh, tuDoc: 'dap', goiY: x.py ? 'Pinyin: ' + x.py : 'Âm Hán Việt: ' + x.hv, tu: x };
        break;
      case 'nguphap':
        x = chonMuc([P.mcs], loai, nho);
        if (x) {
          var idx = tron(x.options.map(function (o, i) { return i; }));
          var dung = idx.indexOf(x.answer);
          m = P.nghia[khoaZh(x.full)] || {};
          q = { lenh: x.noBlank ? 'Chọn đáp án đúng' : 'Chọn từ điền vào chỗ trống',
            de: { mc: { pre: x.pre, post: x.post, noBlank: x.noBlank }, phu: x.context },
            luaChon: { opts: idx.map(function (i) { return x.options[i]; }), dung: dung },
            dap: x.noBlank
              ? { them: 'Đáp án ' + CHU[dung] + ': ' + x.options[x.answer], giai: x.why }
              : { zh: x.full, py: m.py || '', vn: m.vn || '', them: 'Đáp án ' + CHU[dung] + ': ' + x.options[x.answer], giai: x.why },
            doc: x.full, tuDoc: 'dap', goiY: x.hint ? 'Gợi ý: ' + x.hint : '' };
        }
        break;
      case 'xepcau':
        x = chonMuc([P.sorts], loai, nho);
        if (x) {
          var tu = x.tu, lan = 0;
          do { tu = tron(x.tu); lan++; } while (lan < 8 && tu.join('|') === x.tu.join('|'));
          m = P.nghia[khoaZh(x.answer)] || {};
          q = { lenh: 'Xếp các từ thành câu đúng', de: { tu: tu, phu: x.context },
            dap: { zh: x.answer, py: m.py || '', vn: m.vn || '', giai: x.why },
            doc: x.answer, tuDoc: 'dap', goiY: 'Câu bắt đầu bằng «' + x.tu[0] + '»' };
        }
        break;
      case 'dichtv':
        x = chonMuc(P.dtv, loai, nho);
        if (x) q = { lenh: 'Dịch câu này sang tiếng Việt', de: { lon: x.zh, zh: true, phu: [x.py, phuDich(x)].filter(Boolean).join(' · ') },
          dap: { vn: x.vn, them: tuCu(x) }, doc: x.zh, tuDoc: '', goiY: 'Câu dịch bắt đầu: «' + dauCau(x.vn, 3) + '»' };
        break;
      case 'dich':
        x = chonMuc(P.dich, loai, nho);
        if (x) q = { lenh: 'Dịch câu này sang tiếng Trung', de: { lon: x.vn, phu: phuDich(x) },
          dap: { zh: x.zh, py: x.py, them: tuCu(x) }, doc: x.zh, tuDoc: 'dap',
          goiY: 'Câu bắt đầu: ' + x.zh.slice(0, 2) + '…' + (x.py ? ' (' + dauCau(x.py, 2) + ')' : '') };
        break;
      case 'datcau':
        x = chonMuc(P.dat, loai, nho);
        if (x && x.kieu === 'tu') {
          var v = x.v;
          q = { lenh: 'Đặt một câu có dùng từ này', de: { lon: v.zh, zh: true, phu: (v.py ? v.py + ' · ' : '') + v.vn },
            dap: v.ex_zh
              ? { zh: v.ex_zh, py: v.ex_py, vn: v.ex_vn, them: 'Câu mẫu — câu của em đúng ngữ pháp, đúng nghĩa là đạt.' }
              : { them: 'Không có câu mẫu — thầy/cô chấm theo câu của em.' },
            doc: v.ex_zh, tuDoc: 'dap',
            goiY: v.ex_vn ? 'Thử nói ý này: «' + v.ex_vn + '»' : 'Thử mẫu: 我 / 他 … ' + v.zh + ' …', tu: v };
        } else if (x) {
          m = P.nghia[khoaZh(x.vd)] || {};
          q = { lenh: 'Đặt một câu dùng điểm ngữ pháp này', de: { lon: x.point },
            dap: x.vd
              ? { zh: x.vd, py: m.py || '', vn: m.vn || '', them: 'Câu mẫu — thầy/cô chấm theo câu của em.', giai: x.why }
              : { them: 'Thầy/cô chấm theo câu của em.', giai: x.why },
            doc: x.vd, tuDoc: 'dap', goiY: x.why ? 'Nhắc lại: ' + x.why : (x.vd ? 'Câu mẫu bắt đầu: ' + x.vd.slice(0, 2) + '…' : '') };
        }
        break;
      case 'hoidap':
        x = chonMuc(P.hd, loai, nho);
        if (x) q = { lenh: 'Nghe câu này rồi đáp lại bằng tiếng Trung', de: { lon: x.a.zh, zh: true, phu: x.a.py, canh: x.canh },
          dap: { zh: x.b.zh, py: x.b.py, vn: x.b.vn, them: x.a.vn ? 'Câu hỏi: ' + x.a.vn : '' },
          doc: x.a.zh, tuDoc: 'de', goiY: x.a.vn ? 'Câu này nghĩa là: «' + x.a.vn + '»' : 'Câu đáp bắt đầu: ' + x.b.zh.slice(0, 2) + '…' };
        break;
      case 'noi': {
        // 4 tu ben trai (1–4), 4 nghia xao ben phai (A–D); em noi cap "1 – C"
        var bon = [], thayZh = {}, thayVn = {};
        while (bon.length < 4) {
          var con = P.vocab.filter(function (v) { return !thayZh[v.zh] && !thayVn[v.vn]; });
          var y = con.length ? chonMuc([con], loai, nho) : null;
          if (!y) break;
          thayZh[y.zh] = 1; thayVn[y.vn] = 1; bon.push(y);
        }
        if (bon.length < 3) break;
        x = bon[0];
        var phai = tron(bon.map(function (v, i) { return i; }));
        q = { lenh: 'Bấm một từ rồi bấm nghĩa của nó để nối (hoặc nói: 1 – C…)',
          de: { noi: { trai: bon.map(function (v) { return v.zh; }), phai: phai.map(function (i) { return bon[i].vn; }), dap: bon.map(function (v, i) { return phai.indexOf(i); }) } },
          dap: { them: bon.map(function (v, i) { return (i + 1) + ' – ' + CHU[phai.indexOf(i)]; }).join('   ·   ') },
          doc: '', tuDoc: '', goiY: 'Từ số 1 «' + bon[0].zh + '» nghĩa là «' + bon[0].vn + '»' };
        break;
      }
      case 'nghe':
        x = chonMuc(P.nghe, loai, nho);
        if (x) q = { lenh: 'Nghe rồi nói nghĩa tiếng Việt', de: { nghe: khoaZh(x.zh).length > 4 ? 'câu' : 'từ' },
          dap: { zh: x.zh, py: x.py, vn: x.vn }, doc: x.zh, tuDoc: 'de',
          goiY: 'Có ' + khoaZh(x.zh).length + ' chữ, bắt đầu bằng «' + x.zh.charAt(0) + '»' };
        break;
      case 'dien':
        x = chonMuc([P.dien], loai, nho);
        if (x) {
          var hopDien = function (w) { return w.zh !== v2.zh && x.pre.indexOf(w.zh) < 0 && x.post.indexOf(w.zh) < 0 && !dongNghia(w, v2); };
          var v2 = x.v, khac = tron(P.vocab.filter(hopDien));
          khac = khac.concat(buMuon(P, v2, khac, hopDien)); // bai it tu: bu tu bai cung cap cho du 4 phuong an
          // uu tien tu cung so chu de kho doan theo do dai
          khac.sort(function (a, b) { return Math.abs(a.zh.length - v2.zh.length) - Math.abs(b.zh.length - v2.zh.length); });
          var opts2 = tron([v2.zh].concat(khac.slice(0, 3).map(function (w) { return w.zh; })));
          q = { lenh: 'Chọn từ điền vào chỗ trống', de: { mc: { pre: x.pre, post: x.post }, phu: v2.ex_vn },
            luaChon: { opts: opts2, dung: opts2.indexOf(v2.zh) },
            dap: { zh: v2.ex_zh, py: v2.ex_py, vn: v2.ex_vn, them: 'Từ cần điền: ' + v2.zh + ' — ' + v2.vn },
            doc: v2.ex_zh, tuDoc: 'dap', goiY: 'Từ cần điền nghĩa là «' + v2.vn + '»' };
        }
        break;
      case 'nghechu': {
        // May doc mot tu, em chon dung chu Han trong 4 tu cua bai — uu tien tu co chu chung / cung so chu (phai nghe ky)
        x = chonMuc([P.vocab], loai, nho);
        if (!x) break;
        var giong = function (w) {
          var n = 0;
          for (var c = 0; c < w.zh.length; c++) if (x.zh.indexOf(w.zh.charAt(c)) >= 0) n += 2;
          return n + (w.zh.length === x.zh.length ? 1 : 0) + Math.random();
        };
        var lay = [], thay3 = {};
        thay3[x.zh] = 1;
        var cungAmX = function (w) { return !!w.py && !!x.py && w.py.toLowerCase().replace(/[\s'’·-]/g, '') === x.py.toLowerCase().replace(/[\s'’·-]/g, ''); };
        var ungNc = P.vocab.filter(function (w) { return w.zh !== x.zh; });
        // bai it tu: bu tu bai cung cap (khong dong am voi tu doc) — chi lam phuong an sai
        ungNc = ungNc.concat(buMuon(P, x, ungNc, function (w) { return !cungAmX(w); }));
        ungNc.sort(function (a, b) { return giong(b) - giong(a); })
          .forEach(function (w) { if (lay.length < 3 && !thay3[w.zh]) { thay3[w.zh] = 1; lay.push(w.zh); } });
        if (lay.length < 2) break;
        var opts3 = tron([x.zh].concat(lay));
        q = { lenh: 'Nghe rồi chọn đúng chữ Hán', de: { nghe: 'từ' }, luaChon: { opts: opts3, dung: opts3.indexOf(x.zh) },
          dap: { zh: x.zh, py: x.py, vn: x.vn, them: x.hv ? 'Hán Việt: ' + x.hv : '' }, doc: x.zh, tuDoc: 'de',
          goiY: 'Nghĩa của từ: ' + x.vn, tu: x };
        break;
      }
      case 'hoinguoc':
        // Cho cau TRA LOI trong hoi thoai cua bai, em dat lai cau hoi (luyen tu de hoi 什么 / 哪 / 几 / 谁 / 吗…)
        x = chonMuc([P.hd[0].filter(function (c) { return !laCauHoi(c.b.zh); })], loai, nho);
        if (x) {
          var tuHoi = (x.a.zh.match(/为什么|怎么样|怎么|什么|哪儿|哪里|哪|多少|几|谁|吗|呢/) || [''])[0];
          q = { lenh: 'Đây là câu TRẢ LỜI — em hỏi câu hỏi phù hợp', de: { lon: x.b.zh, zh: true, phu: [x.b.py, x.b.vn].filter(Boolean).join(' · '), canh: x.canh },
            dap: { zh: x.a.zh, py: x.a.py, vn: x.a.vn, them: 'Câu hỏi khác mà vẫn hợp với câu trả lời cũng tính đúng.' },
            doc: x.b.zh, tuDoc: 'de', goiY: tuHoi ? 'Dùng từ để hỏi «' + tuHoi + '»' : 'Câu hỏi bắt đầu: ' + x.a.zh.slice(0, 2) + '…' };
        }
        break;
      case 'sualoi':
        x = chonMuc([P.sl], loai, nho);
        if (x) {
          // dao hai cum lien nhau khac nhau; doi khi dao cum dau voi cum cuoi
          var t2 = x.tu.slice(), lan2 = 0, viTri = 0;
          do {
            t2 = x.tu.slice();
            viTri = Math.floor(Math.random() * (t2.length - 1));
            var tam = t2[viTri]; t2[viTri] = t2[viTri + 1]; t2[viTri + 1] = tam;
            lan2++;
          } while (lan2 < 10 && khoaZh(t2.join('')) === khoaZh(x.answer));
          if (khoaZh(t2.join('')) === khoaZh(x.answer)) { q = null; break; }
          var sai = t2.map(function (w) { return w.replace(/[。？！?!.]+$/, ''); }).join('') + dauCuoi(x.answer);
          m = P.nghia[khoaZh(x.answer)] || {};
          q = { lenh: 'Câu này sai trật tự từ — em đọc lại câu đúng', de: { lon: sai, zh: true, sai: true, phu: m.vn ? 'Nghĩa: ' + m.vn : '' },
            dap: { zh: x.answer, py: m.py || '', vn: m.vn || '', giai: x.why },
            doc: x.answer, tuDoc: 'dap', goiY: 'Chỗ sai ở quanh «' + t2[viTri] + t2[viTri + 1] + '»' };
        }
        break;
    }
    if (!q) return null;
    q.loai = loai;
    q.kho = KHO[loai];
    q.tieuDe = TEN_LOAI[loai];
    q.key = loai + '|' + x.id;
    nho.loai[loai] = (nho.loai[loai] || 0) + 1;
    return q;
  }

  // Chon dang cau trong danh sach uu tien; it dung nhat trong luot truoc
  function chonLoai(P, ds, nho) {
    var co = mang(ds).filter(function (l) { return coLoai(P, l); });
    if (!co.length) return '';
    nho = nhoSach(nho);
    var min = Infinity;
    co.forEach(function (l) { min = Math.min(min, nho.loai[l] || 0); });
    co = co.filter(function (l) { return (nho.loai[l] || 0) === min; });
    return co[Math.floor(Math.random() * co.length)];
  }
  // Khong co dang nao trong ds thi lay dang co do kho gan nhat
  function loaiTheoKho(P, kho, ds, nho) {
    var l = ds ? chonLoai(P, ds, nho) : '';
    if (l) return l;
    var all = loaiCo(P);
    if (!all.length) return '';
    var min = 9;
    all.forEach(function (x) { min = Math.min(min, Math.abs(KHO[x] - kho)); });
    return chonLoai(P, all.filter(function (x) { return Math.abs(KHO[x] - kho) === min; }), nho);
  }

  /* Bo cau cho tro choi tren dien thoai (Thi dua tren dien thoai, Doi khang, Cuoc dua ki thu):
     lay tu ngan hang Kiem tra bai cu, chi cac dang may tu cham duoc — KHONG co cau dich.
     Tra ve dinh dang cua cau-hoi.js (may chu): trac nghiem { lenh, zh, ctx, why, opts, dung },
     xep cau { k:'xep', lenh, ctx, why, tu, dap }, noi tu { k:'noi', lenh, why, trai, phai, dap }. */
  var LOAI_DT = ['nghia', 'viet', 'nguphap', 'dien', 'xepcau', 'noi'];
  function nhieuTu(P, v, khoa, n) {
    var thay = {}; thay[v[khoa]] = 1;
    var nm = NM();
    var ds = tron(P.vocab.filter(function (w) {
      if (!w[khoa] || thay[w[khoa]] || (nm && nm.trungNghia(w, v))) return false; // 2 nghia trung nhau thi ca hai deu dung
      thay[w[khoa]] = 1; return true;
    }));
    var them = buMuon(P, v, ds, function (w) { return !!w[khoa] && !thay[w[khoa]]; });
    if (!them.length) return ds.slice(0, n);
    // bai it tu: tron tu cua bai voi tu muon, uu tien cung tu loai -> bo dap an moi cau mot khac, khong lo dap an vi khac loai
    var diem = function (w) { return (nm.cungLoai(w, v) ? 2 : 0) + (w.zh.length === v.zh.length ? 1 : 0) + (w._muon ? -0.5 : 0) + Math.random() * 1.5; };
    return ds.concat(them).map(function (w) { return { w: w, d: diem(w) }; }).sort(function (a, b) { return b.d - a.d; })
      .map(function (x) { return x.w; }).slice(0, n);
  }
  function sangDt(P, q) {
    var de = q.de || {}, dap = q.dap || {}, l = q.loai, opts, x;
    if (l === 'nghia' || l === 'viet') {
      x = q.tu;
      var khoa = l === 'nghia' ? 'vn' : 'zh';
      var ds = [x].concat(nhieuTu(P, x, khoa, 3));
      if (ds.length < 3) return null;
      opts = tron(ds.map(function (w) { return w[khoa]; }));
      return l === 'nghia'
        ? { lenh: 'Từ này nghĩa là gì?', zh: x.zh, ctx: x.py || '', why: x.hv ? 'Hán Việt: ' + x.hv : '', opts: opts, dung: opts.indexOf(x.vn) }
        : { lenh: 'Chọn chữ Hán đúng nghĩa', zh: x.vn, ctx: '', why: x.py ? x.zh + ' — ' + x.py : '', opts: opts, dung: opts.indexOf(x.zh) };
    }
    if ((l === 'nguphap' || l === 'dien') && q.luaChon && de.mc) {
      return { lenh: q.lenh, zh: de.mc.pre + (de.mc.noBlank ? '' : '＿＿') + de.mc.post, ctx: de.phu || '', why: dap.giai || dap.them || '',
        opts: q.luaChon.opts.slice(0, 4), dung: q.luaChon.dung };
    }
    if (l === 'xepcau' && de.tu && dap.zh) return { k: 'xep', lenh: 'Xếp các từ thành câu đúng', ctx: dap.vn || de.phu || '', why: dap.giai || '', tu: de.tu.slice(), dap: dap.zh };
    if (l === 'noi' && de.noi) return { k: 'noi', lenh: 'Nối từ với nghĩa đúng', why: '', trai: de.noi.trai, phai: de.noi.phai, dap: de.noi.dap };
    return null;
  }
  // n cau, cac dang xen ke deu nhau; ds = danh sach dang (mac dinh LOAI_DT)
  function boCauDt(opt, n, ds) {
    var P = chuanHoa(opt), nho = nhoSach({ moi: typeof opt.moi === 'function' ? opt.moi : null }), out = [], thay = {}, lan = 0;
    while (out.length < n && lan < n * 6 + 20) {
      lan++;
      var l = chonLoai(P, ds || LOAI_DT, nho);
      if (!l) break;
      nho.lapNd = false; nho.cuBuoi = false;
      var q = taoCauP(P, l, nho);
      // khong lap: bo cau trung noi dung voi cau da co trong bo (cung tu hoi theo dang khac, cung cau o nguon khac)
      // cau da chieu o van truoc: chi lay lai khi da thu het cac dang khac (lan > n * 3)
      if (!q || thay[q.key] || nho.lapNd || (nho.cuBuoi && lan <= n * 3)) continue;
      var c = sangDt(P, q);
      if (!c || (c.opts && c.dung < 0)) continue;
      thay[q.key] = 1;
      out.push(c);
    }
    return out;
  }
  // So cau toi da lam duoc (de giao vien chon "Tat ca")
  function soCauDt(opt) {
    var P = chuanHoa(opt), k = {};
    // moi tu / moi cau chi hoi mot lan trong bo (xem ndCua) -> so noi dung khac nhau
    P.vocab.concat(P.mcs, P.sorts).forEach(function (x) { var c = ndCua(x)[0]; if (c) k[c] = 1; });
    return Object.keys(k).length;
  }

  var LOI = {
    _boCauDt: boCauDt,
    _dongNghia: dongNghia,
    _soCauDt: soCauDt,
    _taoCau: function (opt, loai, nho) { return taoCauP(chuanHoa(opt), loai, nho); },
    _loaiCo: function (opt) { return loaiCo(chuanHoa(opt)); },
    _taoTheoKho: function (opt, kho, ds, nho) {
      var P = chuanHoa(opt), l = loaiTheoKho(P, kho, ds, nho);
      return l ? taoCauP(P, l, nho) : null;
    },
    _chuanHoa: chuanHoa,
    _KHO: KHO,
    // Cho trang tu on cua hoc sinh (public/js/on-bai-cu.js): lam viec tren kho P da chuan hoa san (khong chuan hoa lai moi cau)
    _taoCauP: taoCauP,
    _sangDt: sangDt,
    _coLoai: coLoai,
    _chonLoai: chonLoai,
    _loaiTheoKho: loaiTheoKho,
    _khoaZh: khoaZh,
    _TEN_LOAI: TEN_LOAI
  };

  if (typeof document === 'undefined') {
    var g0 = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {});
    g0.LopKiemTra = LOI;
    if (typeof module !== 'undefined' && module.exports) module.exports = LOI;
    return;
  }

  /* =====================================================================
     PHAN 2 — MAN CHIEU
     ===================================================================== */
  var PW_KEY = 'hyv_admin_pw';
  var LIST_KEY = 'hyv_ufo_lists';
  var PREF_KEY = 'hyv_kt_pref';
  var MAU = ['#e0644f', '#e8a33d', '#4f9d69', '#3f88c5', '#9b6bc7', '#d4588f', '#2fa3a0', '#c77d3a', '#6c7fd8', '#b8574a'];
  var MAU_HOP = ['#b8432f', '#e9a23b', '#2f8a57', '#c75b3a', '#d4882a', '#3d7f68', '#9e3a2a', '#e0a040', '#4a8c5c', '#b85a7a', '#5a7fb8', '#8a6a2f'];

  var MODE = {
    hop: { ic: '🎁', sp: 'm-hop', ten: 'Hộp quà bí mật', mo: '12 hộp quà — mở 10 hộp, mỗi hộp một câu; có hộp ⭐ nhân đôi điểm.' },
    thang: { ic: '🏆', sp: 'm-thang', ten: 'Leo thang triệu phú', mo: '10 bậc khó dần, 10 câu, 2 quyền trợ giúp: đúng leo 1 bậc, sai đứng yên.' },
    ghe: { ic: '🔥', sp: 'm-ghe', ten: 'Ghế nóng', mo: '90 giây, thẻ từ vựng dồn dập — trả lời đúng ít nhất 15 từ là đạt điểm 10!' },
    boc: { ic: '🎴', sp: 'm-boc', ten: 'Bốc thăm nhiệm vụ', mo: 'Bốc 10 lá thăm từ 4 chồng nhiệm vụ, mỗi lá chấm 0–3 điểm.' },
    dang: { ic: '📋', sp: 'm-dang', ten: 'Kiểm tra theo dạng', mo: 'Cô chọn dạng bài (xếp câu, dịch câu, điền từ…) — hỏi lần lượt 10 câu.' },
    quay: { ic: '🎡', sp: 'm-quay', ten: 'Vòng quay dạng câu', mo: '10 lượt quay bánh xe: dừng ở dạng nào làm dạng đó, có ô ⭐ nhân đôi.' },
    min: { ic: '💣', sp: 'm-min', ten: 'Dò mìn', mo: '10 câu vượt 10 cột mìn: đúng cắm cờ tiến lên, sai thì 💥 nổ, chọn ô khác.' },
    kb: { ic: '💎', sp: 'm-kb', ten: 'Săn kho báu', mo: '10 câu, mỗi câu đúng lật 1 chữ Hán của từ khoá bí mật — cuối lượt giải từ khoá.' },
    lat: { ic: '🃏', sp: 'm-lat', ten: 'Lật thẻ ghép đôi', mo: 'Lật 2 thẻ một lần, ghép 10 cặp chữ Hán – nghĩa — nhớ vị trí để ghép hết.' },
    tieu: { ic: '🎯', sp: 'm-tieu', ten: 'Phi tiêu', mo: '10 phi tiêu, em tự chọn vòng: ngoài dễ 1 điểm, giữa 2, hồng tâm khó 3.' },
    co: { ic: '🎲', sp: 'm-co', ten: 'Đường về đích', mo: '10 lượt gieo xúc xắc, trả lời câu ở ô định tới — đúng mới được đi.' },
    tau: { ic: '🚂', sp: 'm-tau', ten: 'Đoàn tàu 10 toa', mo: '10 câu trộn đủ dạng: 2 câu khởi động, rồi khó dần — nửa sau là câu khó. Mỗi câu đúng chất hàng lên một toa.' },
    keo: { ic: '🤼', sp: 'm-keo', ten: 'Kéo co với Rồng con', mo: '10 câu: đúng thì em kéo dây về mình, sai thì Rồng con kéo lại. Hết câu bên nào dẫn thì thắng.' },
    phao: { ic: '🎆', sp: 'm-phao', ten: 'Pháo hoa giao thừa', mo: 'Mới! Trời đêm Tết, 10 quả pháo xếp dưới phố: đúng thì pháo bay lên nở hoa (câu khó nở hoa to có chữ 福), đúng liền 3 câu nổ đôi, sai thì pháo xịt. Đúng từ 7 câu: cả trời pháo hoa mừng năm mới.' },
    cuoc: { ic: '💰', sp: 'm-cuoc', ten: 'Đặt cược ngôi sao', mo: 'Mở màn 3-2-1 · trước mỗi câu em tự cược 1–3 sao · đồng hồ đếm ngược, trả lời nhanh được ⚡ thưởng. Hợp khởi động đầu giờ.' },
    toc: { ic: '⏳', sp: 'm-toc', ten: 'Nhanh tay 10 câu', mo: '10 câu, mỗi câu có đồng hồ cát đếm ngược — hết giờ tính sai. Giữ chuỗi đúng 🔥 thật dài!' }
  };
  // 2026-12-09 co giao: moi tro deu dung 10 cau moi luot goi hoc sinh
  var SO_CAU = 10;
  // 2026-12-11 (co giao: 'cac dang 10 cau can day cau kho, noi dung nhieu de bao quat'): 2 cau khoi dong de,
  // 3 cau vua, 5 cau kho (truoc day ~30/40/30). Dung cho Do min, San kho bau, Doan tau, Keo co, Nhanh tay.
  function khoMuoi(i, n) { return i < n * 0.2 ? 1 : i < n * 0.5 ? 2 : 3; }
  var MODE_DS = ['phao', 'cuoc', 'hop', 'thang', 'ghe', 'boc', 'dang', 'quay', 'min', 'kb', 'lat', 'tieu', 'co', 'tau', 'keo', 'toc'];
  // Mau tung dang tren vong quay
  var MAU_LOAI = { nghechu: '#7a5cc2', hoinguoc: '#a8582b', doc: '#3f7fb5', nghia: '#2fa3a0', viet: '#6c7fd8', noi: '#4f9d69', nghe: '#9b6bc7', nguphap: '#d48a1f',
    dien: '#e0644f', xepcau: '#c77d3a', sualoi: '#b8432f', dichtv: '#2f8a57', dich: '#3d7f68', datcau: '#d4588f', hoidap: '#8e5a3c' };
  var HOP_TIER = {
    de: { kho: 1, diem: 1, ten: 'Dễ', ic: '🍬', sp: 'candy' },
    vua: { kho: 2, diem: 2, ten: 'Vừa', ic: '🍀', sp: 'clover' },
    kho: { kho: 3, diem: 3, ten: 'Khó', ic: '🌶️', sp: 'chili' },
    sao: { kho: 0, diem: 0, ten: 'Ngôi sao may mắn', ic: '⭐', sp: 'star' }
  };
  var BAC = [
    { diem: 2, kho: 1, loai: ['doc', 'nghe', 'nghechu'], ten: 'Đọc / nghe từ' },
    { diem: 4, kho: 1, loai: ['nghia', 'viet', 'noi'], ten: 'Nghĩa / chữ Hán', an: true },
    { diem: 6, kho: 2, loai: ['nguphap', 'dien'], ten: 'Ngữ pháp / điền từ' },
    { diem: 8, kho: 3, loai: ['dich', 'xepcau', 'sualoi'], ten: 'Dịch / xếp / sửa câu' },
    { diem: 10, kho: 3, loai: ['datcau', 'hoidap', 'hoinguoc'], ten: 'Đặt câu / hỏi – đáp' }
  ];
  var CHONG = [
    { ic: '📖', sp: 'c-book', ten: 'Từ vựng', loai: ['doc', 'nghia', 'nghe', 'noi', 'nghechu'], mau: '#3f7fb5' },
    { ic: '🔁', sp: 'c-dich', ten: 'Dịch câu', loai: ['dich', 'dichtv'], mau: '#2f8a57' },
    { ic: '✍️', sp: 'c-pen', ten: 'Câu', loai: ['datcau', 'xepcau', 'sualoi', 'dien'], mau: '#d48a1f' },
    { ic: '💬', sp: 'c-chat', ten: 'Hỏi – đáp', loai: ['hoidap', 'hoinguoc'], du: ['nguphap'], mau: '#b8432f' }
  ];
  var VONG = 2 * Math.PI * 52;
  // Hinh ve SVG (public/images/game/kt-*.svg) thay cho emoji lam vat the tren man chieu
  function hinh(ten, cls) { return '<img class="kt-sp' + (cls ? ' ' + cls : '') + '" src="/images/game/kt-' + ten + '.svg" alt="" draggable="false">'; }
  function icMode(m) { return hinh(MODE[m].sp, 'kt-sp-mode'); }

  var S = {
    built: false, sound: true,
    goc: null, P: null, loai: [], nhan: '', ky: '',
    src: '', roundSrc: '', classes: [], kids: [], round: {}, absent: {}, dangTai: false, loiDs: '',
    mode: 'hop', gheGiay: 60, dangLoai: ['xepcau', 'dich'], tocGiay: 15, cuocGiay: 10, phanXa: 10,
    nho: { da: {}, luot: {}, loai: {} }, log: [], luotSo: 0,
    pha: 'sanh', cur: null, van: 0, dk: [], busy: false, soCu: '', soMs: 0
  };
  var root, man, lop;

  function $(sel) { return root.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function docLS(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function ghiLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo qua */ } }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function giamChuyenDong() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function moc(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function soDiem(x) { return Math.round(x * 10) / 10; }

  // Hen gio gan voi "phien" hien tai: doi man la cac hen cu tu huy
  var hen = [];
  function sau(ms, fn) {
    var ve = S.van;
    var id = setTimeout(function () { if (ve === S.van && root && !root.hidden) fn(); }, ms);
    hen.push(id);
    return id;
  }
  function huyHen() {
    S.van++;
    hen.forEach(clearTimeout);
    hen = [];
    S.dk.forEach(clearInterval);
    S.dk = [];
  }

  function api(path, opts) {
    opts = opts || {};
    opts.headers = { 'X-Admin-Password': pw() };
    if (opts.body) opts.headers['Content-Type'] = 'application/json';
    return fetch(path, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d && d.error ? d.error : 'Lỗi máy chủ.'); e.status = r.status; throw e; }
        return d;
      });
    });
  }

  /* ---------------- am thanh & giong doc ---------------- */
  var ac = null, onBuf = null;
  function ctx() {
    if (!S.sound) return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ac) ac = new AC();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(freq, dur, type, vol, delay, endFreq) {
    var a = ctx();
    if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function noise(dur, vol, delay, freq) {
    var a = ctx();
    if (!a) return;
    if (!onBuf) {
      onBuf = a.createBuffer(1, a.sampleRate, a.sampleRate);
      var d = onBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var t0 = a.currentTime + (delay || 0);
    var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = onBuf;
    f.type = 'bandpass'; f.frequency.setValueAtTime(freq || 800, t0); f.frequency.exponentialRampToValueAtTime((freq || 800) * 3, t0 + dur); f.Q.value = 1.2;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(a.destination);
    s.start(t0); s.stop(t0 + dur + 0.02);
  }
  function sndChon() { tone(660, 0.08, 'square', 0.05); tone(990, 0.1, 'square', 0.04, 0.07); }
  function sndTick(i) { tone(520 + (i % 6) * 70, 0.06, 'square', 0.04); }
  function sndMo() { noise(0.4, 0.2, 0, 600); tone(392, 0.12, 'triangle', 0.12, 0.25); tone(523, 0.12, 'triangle', 0.12, 0.35); tone(784, 0.25, 'triangle', 0.14, 0.45); }
  function sndLat() { noise(0.25, 0.18, 0, 900); tone(600, 0.18, 'sine', 0.08, 0, 1200); }
  function sndXao() { for (var i = 0; i < 8; i++) noise(0.09, 0.12, i * 0.12, 1200 + i * 80); }
  function sndDung() { tone(784, 0.14, 'triangle', 0.2); tone(1175, 0.3, 'triangle', 0.18, 0.12); }
  function sndNua() { tone(660, 0.14, 'triangle', 0.16); tone(784, 0.22, 'triangle', 0.14, 0.12); }
  function sndSai() { tone(240, 0.2, 'square', 0.07, 0, 180); tone(180, 0.35, 'square', 0.07, 0.18, 120); }
  function sndBo() { tone(440, 0.1, 'sine', 0.08, 0, 330); }
  function sndXong() { tone(988, 0.14, 'triangle', 0.2); tone(1319, 0.3, 'triangle', 0.18, 0.12); }
  function sndHet() { tone(880, 0.25, 'square', 0.08); tone(660, 0.25, 'square', 0.08, 0.28); tone(440, 0.5, 'square', 0.08, 0.56); }
  function sndKen() {
    [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.16, i * 0.11); });
    tone(1047, 0.6, 'triangle', 0.14, 0.6); tone(1319, 0.6, 'triangle', 0.12, 0.6); tone(1568, 0.7, 'triangle', 0.12, 0.6);
  }

  function giong(re1, re2) {
    if (!window.speechSynthesis) return null;
    var v = window.speechSynthesis.getVoices() || [], i;
    for (i = 0; i < v.length; i++) if (re1.test(v[i].lang)) return v[i];
    if (re2) for (i = 0; i < v.length; i++) if (re2.test(v[i].lang)) return v[i];
    return null;
  }
  function docTrung(t) {
    if (!t || !S.sound || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t);
    var g = giong(/^zh[-_]CN/i, /^(zh|cmn)/i);
    if (g) u.voice = g;
    u.lang = 'zh-CN';
    u.rate = 0.8;
    window.speechSynthesis.speak(u);
  }
  // May khong co giong tieng Viet (Chrome tren Windows thuong khong co) -> doc bang giong Viet cua may chu
  var amTen = null;
  function docTenMayChu(text) {
    try {
      if (amTen) amTen.pause();
      amTen = new Audio('/api/tts-ten?t=' + encodeURIComponent(String(text).slice(0, 120)));
      amTen.addEventListener('error', khongGiongViet);
      var p = amTen.play();
      if (p && p.catch) p.catch(function () { /* bo qua */ });
    } catch (e) { /* bo qua */ }
  }
  var daNhacGiong = false;
  function khongGiongViet() {
    if (daNhacGiong) return;
    daNhacGiong = true;
    bao('🔇 Máy này chưa có giọng đọc tiếng Việt nên không đọc tên được. Mở web bằng Microsoft Edge (có sẵn giọng Việt) hoặc cài giọng Tiếng Việt trong Cài đặt Windows → Giọng nói.');
  }
  function imTen() { if (amTen) { try { amTen.pause(); } catch (e) { /* bo qua */ } amTen = null; } }
  function docTen(t) {
    if (!S.sound) return;
    imTen();
    var g = window.speechSynthesis ? giong(/^vi/i) : null;
    if (!g) { docTenMayChu(t); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t);
    u.voice = g; u.lang = g.lang; u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }
  function imLang() { if (window.speechSynthesis) window.speechSynthesis.cancel(); imTen(); }

  /* ---------------- luu lua chon ---------------- */
  function luuPref() {
    ghiLS(PREF_KEY, { src: S.src, mode: S.mode, gheGiay: S.gheGiay, dangLoai: S.dangLoai, tocGiay: S.tocGiay, cuocGiay: S.cuocGiay, phanXa: S.phanXa, sound: S.sound });
  }
  function napPref() {
    var p = docLS(PREF_KEY, {});
    S.src = typeof p.src === 'string' ? p.src : '';
    S.mode = MODE[p.mode] ? p.mode : 'hop';
    S.gheGiay = [30, 60, 90].indexOf(p.gheGiay) >= 0 ? p.gheGiay : 60;
    S.dangLoai = Array.isArray(p.dangLoai) && p.dangLoai.length ? p.dangLoai.filter(function (l) { return TEN_LOAI[l]; }) : ['xepcau', 'dich'];
    if (!S.dangLoai.length) S.dangLoai = ['xepcau', 'dich'];
    S.tocGiay = [10, 15, 20, 30].indexOf(p.tocGiay) >= 0 ? p.tocGiay : 15;
    S.cuocGiay = [8, 10, 15, 20].indexOf(p.cuocGiay) >= 0 ? p.cuocGiay : 10;
    S.phanXa = PX_DS.indexOf(p.phanXa) >= 0 ? p.phanXa : 10;
    S.sound = p.sound !== false;
  }

  /* ---------------- danh sach nhanh (chung voi UFO goi tra bai) ---------------- */
  function docDs() { var l = docLS(LIST_KEY, []); return Array.isArray(l) ? l : []; }
  function ghiDs(l) { ghiLS(LIST_KEY, l); }
  function timDs(id) { var l = docDs(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }

  /* ---------------- dung khung ---------------- */
  function dung() {
    root = document.createElement('div');
    root.id = 'lopKiemTra';
    root.className = 'kt';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Kiểm tra bài cũ');
    root.innerHTML =
      '<div class="kt-nen" aria-hidden="true"></div>' +
      '<header class="kt-bar">' +
        '<b class="kt-title">📝 Kiểm tra bài cũ</b>' +
        '<span class="kt-sub" id="ktSub"></span>' +
        '<select class="kt-src" id="ktSrc" aria-label="Chọn lớp"></select>' +
        '<button type="button" class="kt-btn" id="ktEdit" data-k="suaDs" hidden>✏️ Sửa danh sách</button>' +
        '<span class="kt-bar-gap"></span>' +
        '<button type="button" class="kt-btn" data-k="goiTen" title="Mở Gọi tên vui (vòng quay, đua vịt, gấu trúc, đèn trời, câu cá…) ngay trên màn này — đóng lại là quay về đây">🎲 Gọi tên vui</button>' +
        '<button type="button" class="kt-btn kt-ic" id="ktSound" data-k="am"></button>' +
        '<button type="button" class="kt-btn kt-ic" data-k="full" title="Toàn màn hình (F)">⛶</button>' +
        '<button type="button" class="kt-btn" data-k="dong">✕ Đóng</button>' +
      '</header>' +
      '<main class="kt-man" id="ktMan"></main>' +
      '<p class="kt-phim" id="ktPhim" aria-hidden="true"></p>' +
      '<div class="kt-toast" id="ktToast" role="status" aria-live="polite"></div>' +
      '<div class="kt-px" id="ktPx" role="timer" aria-live="off" hidden></div>' +
      '<div class="kt-lop" id="ktLop" hidden><div class="kt-lop-the" id="ktLopThe"></div></div>' +
      '<div class="kt-panel" id="ktPanel" hidden><div class="kt-panel-card" id="ktPanelCard" role="dialog" aria-modal="true"></div></div>';
    document.body.appendChild(root);
    man = $('#ktMan');
    lop = $('#ktLop');
    $('#ktSrc').addEventListener('change', doiNguon);
    root.addEventListener('click', bam);
    $('#ktPanel').addEventListener('click', function (e) { if (e.target.id === 'ktPanel') dongPanel(); });
    window.addEventListener('keydown', phim, true);
    setInterval(pxTick, 150); // dong ho phan xa: chi chay sau khi da dung khung
    S.built = true;
  }

  function veNut() {
    var s = $('#ktSound');
    s.textContent = S.sound ? '🔊' : '🔇';
    s.title = S.sound ? 'Đang bật tiếng & giọng đọc — bấm để tắt (M)' : 'Đang tắt tiếng — bấm để bật (M)';
    s.classList.toggle('is-off', !S.sound);
    $('#ktEdit').hidden = S.src.indexOf('ls:') !== 0;
    $('#ktSub').textContent = S.nhan ? '· ' + S.nhan : '';
  }

  var toastT = 0;
  function bao(t) {
    var el = $('#ktToast');
    el.textContent = t;
    el.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }

  /* ---------------- nguon danh sach ---------------- */
  function napNguon() {
    var o = [];
    S.classes.forEach(function (c) {
      o.push('<option value="sv:' + esc(c.id) + '">🏫 ' + esc(c.name) + ' (' + c.size + ')</option>');
    });
    if (!S.classes.length) o.push('<option value="key">🔑 Lớp trên hệ thống (cần mật khẩu)…</option>');
    docDs().forEach(function (l) {
      o.push('<option value="ls:' + esc(l.id) + '">📋 ' + esc(l.name) + ' (' + l.kids.length + ')</option>');
    });
    o.push('<option value="new">＋ Tạo danh sách nhanh…</option>');
    o.push('<option value="none">🙈 Không dùng danh sách</option>');
    if (!S.src) o.unshift('<option value="">— Chọn lớp —</option>');
    var sel = $('#ktSrc');
    sel.innerHTML = o.join('');
    sel.value = S.src;
  }
  function coNguon(v) {
    if (v === 'none') return true;
    if (v.indexOf('sv:') === 0) return S.classes.some(function (c) { return 'sv:' + c.id === v; });
    if (v.indexOf('ls:') === 0) return !!timDs(v.slice(3));
    return false;
  }
  function doiNguon() {
    var v = this.value;
    this.value = S.src;
    if (v === 'key') return moKhoa();
    if (v === 'new') return moSua(null);
    if (v) chonNguon(v);
  }

  function chonNguon(v) {
    if (v !== S.roundSrc) { S.round = {}; S.absent = {}; S.roundSrc = v; }
    S.src = v;
    S.kids = [];
    S.loiDs = '';
    S.dangTai = false;
    luuPref();
    napNguon();
    veNut();
    if (v === 'none') { veLai(); return Promise.resolve(); }
    if (v.indexOf('ls:') === 0) {
      var l = timDs(v.slice(3));
      S.kids = l ? l.kids.map(function (k) {
        var sc = k.scores || [];
        return { id: k.id, name: k.name, times: k.times || 0, lastMs: k.lastMs || 0, lastScore: sc.length ? sc[sc.length - 1] : null,
          avg: sc.length ? Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / sc.length * 10) / 10 : null };
      }) : [];
      veLai();
      return Promise.resolve();
    }
    S.dangTai = true;
    veLai();
    return api('/api/admin/oral?classId=' + encodeURIComponent(v.slice(3)))
      .then(function (d) {
        S.dangTai = false;
        S.kids = (d.roster || []).map(function (r) {
          return { id: r.id, name: r.name, no: r.no, times: r.times || 0, lastMs: r.lastMs || 0, lastScore: r.lastScore, avg: r.avg };
        });
        if (!S.kids.length) S.loiDs = 'Lớp này chưa có danh sách. Vào Báo cáo → Lớp & bài giao để dán danh sách, hoặc tạo danh sách nhanh.';
        veLai();
      })
      .catch(function (e) { S.dangTai = false; loiMay(e); });
  }
  function loiMay(e) {
    if (e && (e.status === 401 || e.status === 403)) {
      try { sessionStorage.removeItem(PW_KEY); } catch (x) { /* bo qua */ }
      S.classes = [];
      S.src = '';
      napNguon();
      veLai();
      moKhoa('Mật khẩu không đúng hoặc đã hết phiên. Nhập lại nhé.');
    } else {
      S.loiDs = e && e.message ? e.message : 'Không tải được danh sách.';
      veLai();
    }
  }
  function napLop() {
    if (!pw()) return Promise.resolve();
    return api('/api/admin/oral').then(function (d) { S.classes = d.classes || []; })
      .catch(function (e) {
        if (e && (e.status === 401 || e.status === 403)) { try { sessionStorage.removeItem(PW_KEY); } catch (x) { /* bo qua */ } }
        S.classes = [];
      });
  }
  function chonDau() {
    napNguon();
    veNut();
    if (S.src && coNguon(S.src)) return chonNguon(S.src);
    if (S.classes.length) return chonNguon('sv:' + S.classes[0].id);
    var l = docDs();
    if (l.length) return chonNguon('ls:' + l[0].id);
    S.src = '';
    S.kids = [];
    S.dangTai = false;
    napNguon();
    veLai();
  }
  function veLai() { if (S.pha === 'sanh') veSanh(); }

  /* ---------------- hoc sinh ---------------- */
  function tenNgan(k, dem) {
    var w = String(k.name).trim().split(/\s+/);
    var n1 = w[w.length - 1], n2 = w.slice(-2).join(' ');
    if (dem[n1] === 1) return n1;
    if (dem[n2] === 1) return n2;
    return k.name;
  }
  function demTen() {
    var dem = {};
    S.kids.forEach(function (k) {
      var w = String(k.name).trim().split(/\s+/);
      var n1 = w[w.length - 1], n2 = w.slice(-2).join(' ');
      dem[n1] = (dem[n1] || 0) + 1;
      if (n2 !== n1) dem[n2] = (dem[n2] || 0) + 1;
    });
    return dem;
  }
  function mau(name) {
    var h = 0;
    name = String(name || '');
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return MAU[h % MAU.length];
  }
  function meta(k) {
    var m = [];
    if (k.no) m.push('Số ' + k.no);
    if (k.lastMs) {
      var d = Math.floor((Date.now() - k.lastMs) / 86400000);
      m.push('gọi gần nhất ' + (d <= 0 ? 'hôm nay' : d + ' ngày trước'));
    } else m.push('chưa được gọi lần nào');
    if (k.times) m.push('đã gọi ' + k.times + ' lần');
    if (k.avg !== null && k.avg !== undefined) m.push('điểm TB ' + k.avg);
    return m.join(' · ');
  }
  function timHs(id) { return S.kids.filter(function (x) { return x.id === id; })[0] || null; }
  function demLop() {
    var vang = 0, xong = 0;
    S.kids.forEach(function (k) { if (S.absent[k.id]) vang++; else if (S.round[k.id] || daCoDiem(k)) xong++; });
    return { tong: S.kids.length, vang: vang, xong: xong, con: S.kids.length - vang - xong };
  }

  // Uu tien: chua goi lan nao > lau chua goi > it lan bi goi, them chut ngau nhien
  // Ban da co diem mieng (sau moc "vong moi" cua lop nay) thi may khong goi nua
  var MOC_KEY = 'hyv_kt_moc';
  function docMoc() { try { return JSON.parse(localStorage.getItem(MOC_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function mocSrc() { return +docMoc()[S.src] || 0; }
  function datMoc() { var o = docMoc(); o[S.src] = Date.now(); try { localStorage.setItem(MOC_KEY, JSON.stringify(o)); } catch (e) { /* bo qua */ } }
  function daCoDiem(k) { return !!(k && k.lastMs && k.lastMs > mocSrc()); }
  function chonEm(tranh) {
    var now = Date.now();
    var pool = S.kids.filter(function (k) { return !S.round[k.id] && !S.absent[k.id] && !daCoDiem(k) && tranh.indexOf(k) < 0; });
    if (!pool.length) return null;
    var best = null, bw = -Infinity;
    pool.forEach(function (k) {
      var days = k.lastMs ? (now - k.lastMs) / 86400000 : 999;
      var w = Math.min(days, 60) * 10 - k.times * 3 + Math.random() * 25;
      if (w > bw) { bw = w; best = k; }
    });
    return best;
  }

  function luuDiem(k, diem) {
    var luu;
    if (S.src.indexOf('sv:') === 0) {
      luu = api('/api/admin/oral', { method: 'POST', body: JSON.stringify({ classId: S.src.slice(3), rosterId: k.id, score: diem }) });
    } else {
      var lists = docDs();
      lists.forEach(function (l) {
        if ('ls:' + l.id !== S.src) return;
        l.kids.forEach(function (x) {
          if (x.id !== k.id) return;
          x.times = (x.times || 0) + 1;
          x.lastMs = Date.now();
          x.scores = (x.scores || []).concat(diem).slice(-30);
        });
      });
      ghiDs(lists);
      luu = Promise.resolve();
    }
    return luu.then(function () {
      k.times = (k.times || 0) + 1;
      k.lastMs = Date.now();
    });
  }

  /* ---------------- cau hoi dung chung ---------------- */
  function cauTheo(kho, ds) {
    var l = loaiTheoKho(S.P, kho, ds, S.nho);
    return l ? taoCauP(S.P, l, S.nho) : null;
  }
  function saoKho(n) { var s = ''; for (var i = 1; i <= 3; i++) s += i <= n ? '★' : '☆'; return s; }
  function coDai(t, zh) {
    var n = String(t || '').length;
    if (zh) return n > 16 ? ' is-rat-dai' : n > 5 ? ' is-dai' : '';
    return n > 70 ? ' is-rat-dai' : n > 26 ? ' is-dai' : '';
  }

  function htmlCau(q, o) {
    o = o || {};
    var d = q.de || {}, h = '';
    h += '<div class="kt-cau kt-kho' + q.kho + (o.moi ? ' is-moi' : '') + '" data-loai="' + q.loai + '">';
    h += '<div class="kt-cau-hd"><span class="kt-cau-loai">' + esc(q.tieuDe) + '</span>' +
      '<span class="kt-cau-kho" title="Độ khó">' + saoKho(q.kho) + '</span>' +
      (o.nhan ? '<span class="kt-cau-nhan">' + o.nhan + '</span>' : '') +
      (q.doc ? '<button type="button" class="kt-nghe" data-k="nghe" title="Đọc to (S)">🔊</button>' : '') + '</div>';
    if (d.canh) h += '<p class="kt-cau-canh">🎬 ' + esc(d.canh) + '</p>';
    h += '<p class="kt-cau-lenh">' + esc(q.lenh) + '</p>';
    if (d.tu) {
      h += htmlXep(q, o);
    } else if (d.mc) {
      var dien = o.lo && q.luaChon ? q.luaChon.opts[q.luaChon.dung] : '';
      h += d.mc.noBlank
        ? '<p class="kt-cau-mc' + coDai(d.mc.pre, false) + '">' + esc(d.mc.pre) + '</p>'
        : '<p class="kt-cau-mc zh">' + esc(d.mc.pre) + '<span class="kt-trong' + (dien ? ' is-dien' : '') + '">' + (dien ? esc(dien) : '＿＿') + '</span>' + esc(d.mc.post) + '</p>';
    } else if (d.noi) {
      // Hai cot bam duoc: bam tu ben trai roi nghia ben phai (hoac nguoc lai) de noi.
      // Noi dung -> hai o cung mau + nhan "→ C"; lat dap an thi hien het cap dung.
      var tt = q.noiTT || {}, cap = tt.cap || {}, nh = tt.nhay || {};
      var capP = {};
      Object.keys(cap).forEach(function (k) { capP[cap[k]] = +k; });
      var khoaNoi = o.khoa || o.lo;
      h += '<div class="kt-noi' + (khoaNoi ? '' : ' is-bam') + '"><ol class="kt-noi-trai">' + d.noi.trai.map(function (t, i) {
        var da = cap[i] != null;
        var cls = (da ? ' is-cap' : '') + (tt.chonT === i ? ' is-chon' : '') + (nh.t === i ? ' is-sai' : '');
        return '<li><button type="button" class="kt-noi-o' + cls + '" data-k="noiTrai" data-v="' + i + '"' +
          (da ? ' style="--m:' + MAU_NOI[i % 4] + '"' : '') + (khoaNoi || da ? ' disabled' : '') + '>' +
          '<b>' + (i + 1) + '</b><span class="zh">' + esc(t) + '</span>' +
          (da ? '<em class="kt-noi-dap">→ ' + CHU[cap[i]] + '</em>' : o.lo ? '<em class="kt-noi-dap">' + CHU[d.noi.dap[i]] + '</em>' : '') +
          '</button></li>';
      }).join('') + '</ol><ol class="kt-noi-phai">' + d.noi.phai.map(function (t, j) {
        var da = capP[j] != null;
        var cls = (da ? ' is-cap' : '') + (tt.chonP === j ? ' is-chon' : '') + (nh.p === j ? ' is-sai' : '');
        return '<li><button type="button" class="kt-noi-o' + cls + '" data-k="noiPhai" data-v="' + j + '"' +
          (da ? ' style="--m:' + MAU_NOI[capP[j] % 4] + '"' : '') + (khoaNoi || da ? ' disabled' : '') + '>' +
          '<b>' + CHU[j] + '</b><span>' + esc(t) + '</span></button></li>';
      }).join('') + '</ol></div>' +
        (tt.sai || Object.keys(cap).length ? '<p class="kt-noi-tt">Đã nối đúng <b>' + Object.keys(cap).length + '</b>/' + d.noi.trai.length +
          (tt.sai ? ' · nối nhầm <b>' + tt.sai + '</b> lần' : '') + '</p>' : '');
      tt.nhay = null;
    } else if (d.nghe) {
      h += '<button type="button" class="kt-nghe-to" data-k="nghe" title="Nghe lại (S)"><span aria-hidden="true">' + hinh('headphones') + '</span>' +
        'Nghe ' + esc(d.nghe) + ' — bấm để nghe lại</button>';
    } else if (d.lon) {
      h += '<p class="kt-cau-lon' + (d.zh ? ' zh' : '') + (d.sai ? ' is-sai-cau' : '') + coDai(d.lon, d.zh) + '">' + esc(d.lon) + '</p>';
    }
    if (d.phu) h += '<p class="kt-cau-phu">' + esc(d.phu) + '</p>';
    if (q.luaChon) {
      h += '<div class="kt-opts">' + q.luaChon.opts.map(function (t, i) {
        var an = o.an50 && o.an50.indexOf(i) >= 0;
        var cls = 'kt-opt' + (an ? ' is-an' : '') + (o.lo && i === q.luaChon.dung ? ' is-dung' : '') +
          (o.lo && o.chon === i && i !== q.luaChon.dung ? ' is-sai' : '') + (o.chon === i ? ' is-chon' : '');
        return '<button type="button" data-k="opt" data-v="' + i + '" class="' + cls + '"' + (an || o.khoa ? ' disabled' : '') + '>' +
          '<b>' + CHU[i] + '</b><span' + (coHan(t) ? ' class="zh"' : '') + '>' + esc(t) + '</span></button>';
      }).join('') + '</div>';
    }
    if (o.goiY && q.goiY) h += '<p class="kt-goiy">💡 ' + esc(q.goiY) + '</p>';
    if (o.lo) {
      var a = q.dap || {};
      h += '<div class="kt-dap"><p class="kt-dap-nhan">Đáp án</p>' +
        (a.zh ? '<p class="kt-dap-zh zh">' + esc(a.zh) + '</p>' : '') +
        (a.py ? '<p class="kt-dap-py">' + esc(a.py) + '</p>' : '') +
        (a.vn ? '<p class="kt-dap-vn">' + esc(a.vn) + '</p>' : '') +
        (a.them ? '<p class="kt-dap-them">' + esc(a.them) + '</p>' : '') +
        (a.giai ? '<p class="kt-dap-giai">📌 ' + esc(a.giai) + '</p>' : '') + '</div>';
    }
    return h + '</div>';
  }

  // Thanh cham: kieu 'hop' (dung / gan dung / sai), 'thang' (dung / sai), 'boc' (0-3)
  function thanhCham(g, kieu) {
    var h = '<div class="kt-cham">';
    if (g.cho) return h + '<button type="button" class="kt-go kt-go-sm" data-k="tiep">' + esc(g.choNhan || 'Tiếp tục') + ' ▶ <kbd>Space</kbd></button></div>';
    if (!g.lo) h += '<button type="button" class="kt-btn2 kt-lo" data-k="lo">👁 Xem đáp án <kbd>Enter</kbd></button>';
    var goi = g.q && g.q.luaChon && g.chon >= 0 ? (g.chon === g.q.luaChon.dung ? 'dung' : 'sai') : '';
    var nt = g.q && g.q.de && g.q.de.noi && g.q.noiTT;
    if (nt && Object.keys(nt.cap || {}).length === g.q.de.noi.trai.length) goi = !nt.sai ? 'dung' : nt.sai >= 2 ? 'sai' : '';
    if (g.q && g.q.de && g.q.de.tu && g.q.xepTT) goi = xepKq(g.q) || goi;
    if (kieu === 'boc') {
      h += '<span class="kt-cham-nhan">Chấm lá này:</span>';
      for (var n = 0; n <= 3; n++) {
        var gy = goi === 'dung' && n === 3 || goi === 'sai' && n === 0;
        h += '<button type="button" class="kt-cham-so' + (gy ? ' is-goiy' : '') + '" data-k="cham" data-v="' + n + '">' + n + '<small>điểm</small></button>';
      }
    } else {
      h += '<button type="button" class="kt-cham-nut is-sai' + (goi === 'sai' ? ' is-goiy' : '') + '" data-k="cham" data-v="0">✗ Sai <kbd>←</kbd></button>';
      if (kieu === 'hop') h += '<button type="button" class="kt-cham-nut is-nua" data-k="cham" data-v="0.5">½ Gần đúng <kbd>↓</kbd></button>';
      h += '<button type="button" class="kt-cham-nut is-dung' + (goi === 'dung' ? ' is-goiy' : '') + '" data-k="cham" data-v="1">✓ Đúng <kbd>→</kbd></button>';
    }
    return h + '</div>';
  }

  function khung(cls, noiDung, tt) {
    var c = S.cur;
    return '<div class="kt-choi kt-choi-' + cls + '">' +
      '<div class="kt-strip">' +
        '<span class="kt-strip-ten" style="--c:' + mau(c.ten) + '">' + esc(c.ten) + '</span>' +
        '<span class="kt-strip-mode">' + icMode(c.mode) + ' ' + esc(MODE[c.mode].ten) + '</span>' +
        '<span class="kt-strip-tt" id="ktTt">' + (tt || '') + '</span>' +
        '<span class="kt-bar-gap"></span>' +
        '<button type="button" class="kt-btn3" data-k="huyLuot" title="Esc">✕ Dừng lượt</button>' +
      '</div>' + noiDung + '</div>';
  }

  // Sau khi cham: neu da xem dap an thi qua nhanh, chua xem thi lat dap an va cho bam Tiep
  function sauCham(g, daLo, tiep, nhan) {
    g.tiep = tiep;
    if (daLo) { g.khoa = true; GAME[S.cur.mode].ve(); sau(800, function () { g.khoa = false; g.tiep = null; tiep(); }); }
    else { g.cho = true; g.choNhan = nhan || 'Tiếp tục'; GAME[S.cur.mode].ve(); }
  }
  // Da hien dap an thi cuon lop phu xuong cho thay thanh cham / nut Tiep (man chieu thap)
  function cuonCham(sel, g) {
    var el = man.querySelector(sel);
    if (el && g.lo) el.scrollTop = el.scrollHeight;
  }
  function boCho(g) { g.cho = false; g.choNhan = ''; g.khoa = false; var t = g.tiep; g.tiep = null; if (t) t(); }

  /* ---- Xep cau keo tha (2026-12-11, co giao: 'thiet ke tren giao dien co the keo tha dap an') ----
     q.xepTT.dat = [chi so o tu theo thu tu da dat]. Bam o duoi -> dat vao cuoi dong; bam o tren dong -> tra ve.
     Keo (chuot / ngon tay / bang tuong tac): tha vao dong tra loi o vi tri bat ky, keo trong dong de doi cho, tha ra ngoai -> tra ve.
     Du o -> tu cham, nhan ca cach xep khac cung dung (XepCau: trang ngu thoi gian truoc / sau chu ngu). */
  function xepTT(q) { return q.xepTT || (q.xepTT = { dat: [] }); }
  function xepCau(q) { var tt = xepTT(q); return tt.dat.map(function (i) { return q.de.tu[i]; }).join(''); }
  function xepKq(q) {
    var tt = xepTT(q);
    if (tt.dat.length !== q.de.tu.length) return '';
    var dap = (q.dap && q.dap.zh) || '', cau = xepCau(q);
    var ok = window.XepCau ? XepCau.dung(cau, dap, q.de.tu) : khoaZh(cau) === khoaZh(dap);
    if (!ok && window.XepCau) ok = XepCau.khac(q.de.tu, dap).concat([dap]).some(function (x) { return khoaZh(x) === khoaZh(cau); });
    return ok ? 'dung' : 'sai';
  }
  function htmlXep(q, o) {
    var d = q.de, tt = xepTT(q), khoa = !!(o.khoa || o.lo), kq = xepKq(q), co = {};
    tt.dat.forEach(function (i) { co[i] = 1; });
    var dong = tt.dat.map(function (i, vt) {
      return '<button type="button" class="kt-tu-o zh is-dat" data-k="xepBo" data-v="' + vt + '" data-xep-vt="' + vt + '"' + (khoa ? ' disabled' : '') + '>' + esc(d.tu[i]) + '</button>';
    }).join('');
    var kho = d.tu.map(function (w, i) {
      return co[i] ? '<span class="kt-tu-o zh is-trong" aria-hidden="true">' + esc(w) + '</span>'
        : '<button type="button" class="kt-tu-o zh" data-k="xepTu" data-v="' + i + '" data-xep-tu="' + i + '"' + (khoa ? ' disabled' : '') + '>' + esc(w) + '</button>';
    }).join('');
    return '<div class="kt-xep' + (khoa ? '' : ' is-keo') + '">' +
      '<div class="kt-xep-dong' + (kq ? ' is-' + kq : '') + '" data-xep-dong>' +
        (dong || '<span class="kt-xep-goi">Kéo các ô chữ xuống đây (hoặc bấm vào ô) để xếp thành câu</span>') +
        (kq ? '<span class="kt-xep-kq">' + (kq === 'dung' ? '✓ Đúng rồi!' : '✗ Chưa đúng — kéo đổi chỗ thử lại') + '</span>' : '') + '</div>' +
      '<div class="kt-tu kt-xep-kho" data-xep-kho>' + kho + '</div>' +
      (tt.dat.length && !khoa ? '<button type="button" class="kt-btn3 kt-xep-lai" data-k="xepLai">↺ Xếp lại</button>' : '') +
    '</div>';
  }
  function xepDoi(fn) {
    var g = gHien(), q = g && g.q;
    if (!q || !q.de || !q.de.tu || g.khoa || g.cho || g.lo) return;
    var tt = xepTT(q), truoc = xepKq(q);
    fn(tt, q);
    var sau = xepKq(q);
    if (sau && sau !== truoc) { if (sau === 'dung') sndXong(); else sndSai(); } else sndChon();
    GAME[S.cur.mode].ve();
  }
  function xepThem(i, vt) {
    xepDoi(function (tt) {
      var cu = tt.dat.indexOf(i);
      if (cu >= 0) { tt.dat.splice(cu, 1); if (vt != null && vt > cu) vt--; }
      if (vt == null || vt > tt.dat.length) vt = tt.dat.length;
      tt.dat.splice(vt, 0, i);
    });
  }
  function xepBo(vt) { xepDoi(function (tt) { tt.dat.splice(vt, 1); }); }
  // Keo tha bang Pointer Events (chuot + cam ung + bang tuong tac); di chuyen < 8px coi nhu bam
  var keo = null;
  function xepViTri(dong, x, y) {
    var os = Array.prototype.slice.call(dong.querySelectorAll('[data-xep-vt]')), vt = os.length;
    for (var k = 0; k < os.length; k++) {
      var r = os[k].getBoundingClientRect();
      if (y < r.top - 6) { vt = k; break; }
      if (y <= r.bottom + 6 && x < r.left + r.width / 2) { vt = k; break; }
    }
    return vt;
  }
  function keoXuong(e) {
    var o = e.target.closest && e.target.closest('.kt-xep.is-keo [data-xep-tu], .kt-xep.is-keo [data-xep-vt]');
    if (!o || o.disabled || (e.button != null && e.button > 0)) return;
    var g = gHien(), q = g && g.q;
    if (!q || !q.de || !q.de.tu) return;
    var tu = o.hasAttribute('data-xep-tu') ? +o.getAttribute('data-xep-tu') : xepTT(q).dat[+o.getAttribute('data-xep-vt')];
    keo = { o: o, tu: tu, tuDong: o.hasAttribute('data-xep-vt'), x0: e.clientX, y0: e.clientY, ma: null, id: e.pointerId };
  }
  function keoDi(e) {
    if (!keo || e.pointerId !== keo.id) return;
    if (!keo.ma) {
      if (Math.abs(e.clientX - keo.x0) + Math.abs(e.clientY - keo.y0) < 8) return;
      var r = keo.o.getBoundingClientRect();
      keo.ma = keo.o.cloneNode(true);
      keo.ma.className += ' kt-xep-ma';
      keo.ma.style.width = r.width + 'px'; keo.ma.style.height = r.height + 'px';
      keo.dx = keo.x0 - r.left; keo.dy = keo.y0 - r.top;
      document.body.appendChild(keo.ma);
      keo.o.classList.add('is-dang-keo');
    }
    e.preventDefault();
    keo.ma.style.left = (e.clientX - keo.dx) + 'px'; keo.ma.style.top = (e.clientY - keo.dy) + 'px';
    var dong = man && man.querySelector('[data-xep-dong]');
    if (dong) {
      var rd = dong.getBoundingClientRect(), tren = e.clientX >= rd.left && e.clientX <= rd.right && e.clientY >= rd.top - 20 && e.clientY <= rd.bottom + 20;
      dong.classList.toggle('is-tha', tren);
    }
  }
  function keoTha(e) {
    if (!keo || (e.pointerId != null && e.pointerId !== keo.id)) return;
    var k = keo; keo = null;
    if (!k.ma) return; // chi la bam -> de su kien click lo
    k.ma.remove();
    k.o.classList.remove('is-dang-keo');
    chanClick = Date.now();
    var dong = man && man.querySelector('[data-xep-dong]');
    if (!dong) return;
    dong.classList.remove('is-tha');
    var rd = dong.getBoundingClientRect();
    var tren = e.clientX >= rd.left && e.clientX <= rd.right && e.clientY >= rd.top - 20 && e.clientY <= rd.bottom + 20;
    if (tren) xepThem(k.tu, xepViTri(dong, e.clientX, e.clientY));
    else if (k.tuDong) xepDoi(function (tt) { var i = tt.dat.indexOf(k.tu); if (i >= 0) tt.dat.splice(i, 1); });
  }
  var chanClick = 0;
  document.addEventListener('pointerdown', keoXuong, true);
  document.addEventListener('pointermove', keoDi, { passive: false });
  document.addEventListener('pointerup', keoTha, true);
  document.addEventListener('pointercancel', function () { if (keo && keo.ma) { keo.ma.remove(); keo.o.classList.remove('is-dang-keo'); } keo = null; }, true);

  // Noi tu – nghia: bam mot o moi ben; du hai ben thi kiem tra cap
  function noiBam(ben, v) {
    var g = gHien(), q = g && g.q;
    if (!q || !q.de || !q.de.noi || g.khoa || g.cho || g.lo) return;
    var tt = q.noiTT || (q.noiTT = { cap: {}, sai: 0, chonT: -1, chonP: -1 });
    if (ben === 'T') tt.chonT = tt.chonT === v ? -1 : v; else tt.chonP = tt.chonP === v ? -1 : v;
    if (tt.chonT >= 0 && tt.chonP >= 0) {
      if (q.de.noi.dap[tt.chonT] === tt.chonP) { tt.cap[tt.chonT] = tt.chonP; sndDung(); }
      else { tt.sai++; tt.nhay = { t: tt.chonT, p: tt.chonP }; sndSai(); }
      tt.chonT = -1; tt.chonP = -1;
      if (Object.keys(tt.cap).length === q.de.noi.trai.length) sndXong();
    } else sndChon();
    GAME[S.cur.mode].ve();
  }

  function loCau(g) {
    if (!g.q || g.lo) return;
    g.lo = true;
    if (g.q.tuDoc === 'dap') docTrung(g.q.doc);
    GAME[S.cur.mode].ve();
  }
  function chonDa(g, i) {
    if (!g.q || !g.q.luaChon || g.khoa || g.cho) return;
    if (g.an50 && g.an50.indexOf(i) >= 0) return;
    g.chon = i;
    var dungRoi = i === g.q.luaChon.dung;
    if (dungRoi) sndDung(); else sndSai();
    g.lo = true;
    if (g.q.tuDoc === 'dap') docTrung(g.q.doc);
    GAME[S.cur.mode].ve();
  }

  /* =================== TRO 1: HOP QUA BI MAT =================== */
  var HOP = {
    bat: function () {
      var t = tron(['de', 'de', 'de', 'de', 'vua', 'vua', 'vua', 'vua', 'kho', 'kho', 'kho', 'sao']);
      S.cur.g = { hop: t.map(function (x) { return { tier: x, q: null, kq: null, mo: false, diem: 0, saoKho: 0 }; }),
        can: SO_CAU, dang: -1, q: null, lo: false, chon: -1, doi: 1, khoa: false, cho: false };
      HOP.ve();
    },
    soMo: function (g) { return g.hop.filter(function (h) { return h.mo; }).length; },
    tinh: function (g) {
      var duoc = 0, max = 0, cham = 0;
      g.hop.forEach(function (h) {
        if (!h.mo) return;
        max += h.diem;
        if (h.kq !== null) { duoc += h.kq * h.diem; cham++; }
      });
      return { duoc: duoc, max: max, cham: cham };
    },
    ve: function (moi) {
      var g = S.cur.g, so = HOP.soMo(g), t = HOP.tinh(g);
      var het = so >= g.can;
      var luoi = '<div class="kt-hop-luoi">' + g.hop.map(function (h, i) {
        var tr = HOP_TIER[h.tier];
        if (!h.mo) {
          return '<button type="button" class="kt-hop" data-k="hop" data-v="' + i + '" style="--h:' + MAU_HOP[i] + '"' +
            (het || g.dang >= 0 ? ' disabled' : '') + ' aria-label="Hộp số ' + (i + 1) + '">' +
            '<span class="kt-hop-nap"></span><span class="kt-hop-than"></span><span class="kt-hop-so">' + (i + 1) + '</span></button>';
        }
        var kq = h.kq === null ? '' : h.kq === 1 ? ' kq-dung' : h.kq > 0 ? ' kq-nua' : ' kq-sai';
        return '<div class="kt-hop is-da t-' + h.tier + kq + '">' +
          '<span class="kt-hop-ic">' + hinh(tr.sp) + '</span>' +
          '<span class="kt-hop-tier">' + (h.tier === 'sao' ? 'Ngôi sao ×2' : tr.ten) + '</span>' +
          '<span class="kt-hop-diem">' + (h.kq === null ? h.diem + ' điểm' : (h.kq === 1 ? '✓ ' : h.kq > 0 ? '½ ' : '✗ ') + soDiem(h.kq * h.diem) + '/' + h.diem) + '</span></div>';
      }).join('') + '</div>';
      var ben = '<div class="kt-hop-ben"><p class="kt-hop-dem"><b>' + so + '</b>/' + g.can + ' hộp đã mở</p>' +
        '<p class="kt-hop-luat">' + hinh('candy') + ' Dễ 1 điểm · ' + hinh('clover') + ' Vừa 2 điểm<br>' + hinh('chili') + ' Khó 3 điểm · ' + hinh('star') + ' May mắn ×2</p>' +
        (g.dang < 0 && !het ? '<p class="kt-hop-moi">Chọn một hộp quà!<br><small>Bấm vào hộp (gõ 1–9, 0 = hộp 10)</small></p>' : '') + '</div>';
      var cau = '';
      if (g.dang >= 0) {
        var h = g.hop[g.dang], tr = HOP_TIER[h.tier];
        cau = '<div class="kt-hop-cau"><div class="kt-hop-cau-the">' +
          '<p class="kt-hop-nhan t-' + h.tier + '">Hộp ' + (g.dang + 1) + ' · ' +
            hinh(tr.sp) + ' ' + (h.tier === 'sao' ? 'Ngôi sao may mắn — điểm nhân đôi: ' + h.diem + ' điểm!' : tr.ten + ' — ' + h.diem + ' điểm') + '</p>' +
          htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa }) +
          thanhCham(g, 'hop') +
          (g.doi > 0 && !g.lo && !g.cho ? '<button type="button" class="kt-doi" data-k="doiCau">🔄 Đổi câu khác (còn 1 lần) <kbd>X</kbd></button>' : '') +
        '</div></div>';
      }
      man.innerHTML = khung('hop', '<div class="kt-hop-wrap">' + luoi + ben + '</div>' + cau,
        'Điểm: <b>' + soDiem(t.duoc) + '</b>/' + t.max);
      cuonCham('.kt-hop-cau', g);
      phimTat();
    },
    mo: function (i) {
      var g = S.cur.g, h = g.hop[i];
      if (!h || h.mo || g.khoa || g.dang >= 0 || HOP.soMo(g) >= g.can) return;
      g.khoa = true;
      var el = man.querySelector('.kt-hop[data-v="' + i + '"]');
      if (el) el.classList.add('is-dang-mo');
      sndMo();
      sau(giamChuyenDong() ? 150 : 900, function () {
        var tr = HOP_TIER[h.tier];
        var kho = h.tier === 'sao' ? 1 + Math.floor(Math.random() * 3) : tr.kho;
        h.q = cauTheo(kho, null);
        h.mo = true;
        h.diem = h.tier === 'sao' ? 2 * (h.q ? h.q.kho : kho) : tr.diem;
        g.dang = i; g.q = h.q; g.lo = false; g.chon = -1; g.khoa = false;
        if (h.tier === 'sao') sndKen();
        HOP.ve(true);
        if (g.q && g.q.tuDoc === 'de') docTrung(g.q.doc);
      });
    },
    doiCau: function () {
      var g = S.cur.g;
      if (g.dang < 0 || g.doi < 1 || g.lo || g.cho) return;
      var h = g.hop[g.dang];
      var q = cauTheo(h.q.kho, null);
      if (!q) return;
      g.doi--;
      h.q = g.q = q;
      g.chon = -1;
      sndLat();
      HOP.ve(true);
      if (q.tuDoc === 'de') docTrung(q.doc);
    },
    cham: function (v) {
      var g = S.cur.g;
      if (g.dang < 0 || g.khoa || g.cho) return;
      var h = g.hop[g.dang], daLo = g.lo;
      h.kq = v;
      if (v === 1) sndDung(); else if (v > 0) sndNua(); else sndSai();
      if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      sauCham(g, daLo, function () {
        g.dang = -1; g.q = null; g.lo = false; g.chon = -1;
        var t = HOP.tinh(g);
        if (t.cham >= g.can) { HOP.ve(); sau(500, ketThuc); } else HOP.ve();
      }, HOP.tinh(g).cham >= g.can ? 'Xem kết quả' : 'Chọn hộp tiếp');
    },
    ket: function () {
      var g = S.cur.g, t = HOP.tinh(g);
      var d = t.max ? Math.round(10 * t.duoc / t.max) : 0;
      if (t.cham >= g.can && d < 2) d = 2;
      var ct = '<ul class="kt-kq-ds">' + g.hop.map(function (h, i) {
        if (!h.mo) return '';
        var tr = HOP_TIER[h.tier];
        return '<li><span>Hộp ' + (i + 1) + ' · ' + (h.tier === 'sao' ? '⭐ ×2' : tr.ic + ' ' + tr.ten) + (h.q ? ' · ' + esc(h.q.tieuDe) : '') + '</span>' +
          '<b>' + (h.kq === null ? 'chưa chấm' : soDiem(h.kq * h.diem) + '/' + h.diem) + '</b></li>';
      }).join('') + '</ul><p class="kt-kq-cong">Được <b>' + soDiem(t.duoc) + '</b> / ' + t.max + ' điểm hộp quà</p>';
      return { diem: d, ct: ct };
    },
    phim: function (e, k, g) {
      if (g.dang < 0) {
        if (e.key >= '0' && e.key <= '9' && e.key.length === 1) { HOP.mo(e.key === '0' ? 9 : +e.key - 1); return true; }
        return false;
      }
      return phimCau(e, k, g, function (v) { HOP.cham(v); }, true) || (k === 'x' && (HOP.doiCau(), true));
    }
  };

  // Phim chung khi dang hien mot cau: Enter xem dap an, mui ten cham, A-D chon dap an
  function phimCau(e, k, g, cham, coNua) {
    if (g.cho) return false;
    if (e.key === 'Enter') { loCau(g); return true; }
    if (e.key === 'ArrowRight') { cham(1); return true; }
    if (e.key === 'ArrowLeft') { cham(0); return true; }
    if (e.key === 'ArrowDown' && coNua) { cham(0.5); return true; }
    if (g.q && g.q.luaChon && k.length === 1) {
      var i = 'abcd'.indexOf(k);
      if (i >= 0 && i < g.q.luaChon.opts.length) { chonDa(g, i); return true; }
    }
    return false;
  }

  /* =================== TRO 2: LEO THANG TRIEU PHU =================== */
  // 2026-12-09: 10 bac (moi bac 1 diem), dung 10 cau: dung leo 1 bac, sai dung yen va hoi cau khac cung do kho.
  var BAC10 = [];
  for (var bi = 0; bi < SO_CAU; bi++) {
    var bg = BAC[Math.min(BAC.length - 1, Math.floor(bi * BAC.length / SO_CAU))];
    BAC10.push({ diem: bi + 1, kho: bg.kho, loai: bg.loai, ten: bg.ten });
  }
  var THANG = {
    bat: function () {
      S.cur.g = { bac: 0, so: 0, ds: [], q: null, lo: false, chon: -1, an50: null, goiY: false, da50: false, daBan: false,
        banHet: 0, khoa: false, cho: false, tb: '', sai: false };
      THANG.cau();
    },
    cau: function () {
      var g = S.cur.g, b = BAC10[Math.min(g.bac, SO_CAU - 1)];
      g.q = cauTheo(b.kho, b.loai);
      g.lo = false; g.chon = -1; g.an50 = null; g.goiY = false; g.tb = '';
      THANG.ve(true);
      if (g.q && g.q.tuDoc === 'de') docTrung(g.q.doc);
    },
    ve: function (moi) {
      var g = S.cur.g;
      var thang = '<ol class="kt-bacs is-10">' + BAC10.map(function (x, i) { return i; }).reverse().map(function (i) {
        var x = BAC10[i];
        var cls = i < g.bac ? ' is-qua' : i === g.bac ? ' is-dang' : '';
        return '<li class="kt-bac' + cls + '"><span class="kt-bac-so">' + (i + 1) + '</span>' +
          '<span class="kt-bac-ten">' + esc(x.ten) + '</span><b class="kt-bac-diem">' + x.diem + '</b></li>';
      }).join('') + '</ol>';
      var tg = '<div class="kt-tg">' +
        '<button type="button" class="kt-tg-nut" data-k="tg50"' + (g.da50 || g.cho || g.khoa ? ' disabled' : '') + ' title="' +
          (g.q && g.q.luaChon ? 'Bỏ bớt 2 đáp án sai' : 'Hiện một gợi ý') + '">50:50 <kbd>5</kbd></button>' +
        '<button type="button" class="kt-tg-nut" data-k="tgBan"' + (g.daBan || g.cho || g.khoa ? ' disabled' : '') + '>👥 Hỏi bạn cùng bàn <kbd>H</kbd></button>' +
        '<span class="kt-tg-dem" id="ktBan"' + (g.banHet ? '' : ' hidden') + '></span>' +
      '</div>';
      var cau = g.q ? htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, an50: g.an50, goiY: g.goiY, khoa: g.khoa || g.cho,
        nhan: 'Câu ' + Math.min(g.so + 1, SO_CAU) + '/' + SO_CAU + ' · bậc ' + Math.min(g.bac + 1, SO_CAU) }) : '<p class="kt-trong-cau">Không có câu cho bậc này.</p>';
      var tb = g.tb ? '<p class="kt-thang-tb' + (g.sai ? ' is-roi' : '') + '">' + esc(g.tb) + '</p>' : '';
      man.innerHTML = khung('thang', '<div class="kt-thang"><div class="kt-thang-giua">' + tg + cau + tb + thanhCham(g, 'thang') + '</div>' +
        '<aside class="kt-thang-ben">' + hinh('trophy', 'kt-thang-cup') + thang + '<p class="kt-thang-giu">Đã leo <b>' + g.bac + '</b>/' + SO_CAU + ' bậc</p>' +
        '<p class="kt-thang-meo">Đúng leo 1 bậc · sai đứng yên, hỏi câu khác cùng độ khó.</p></aside></div>',
        'Câu <b>' + Math.min(g.so + 1, SO_CAU) + '</b>/' + SO_CAU + ' · bậc <b>' + g.bac + '</b>/' + SO_CAU);
      THANG.demBan();
      if (g.lo) man.scrollTop = man.scrollHeight;
      phimTat();
    },
    tg50: function () {
      var g = S.cur.g;
      if (g.da50 || g.cho || g.khoa || !g.q) return;
      g.da50 = true;
      if (g.q.luaChon) {
        var sai = [];
        g.q.luaChon.opts.forEach(function (o, i) { if (i !== g.q.luaChon.dung) sai.push(i); });
        g.an50 = tron(sai).slice(0, Math.min(2, sai.length - 1));
        if (!g.an50.length) g.goiY = true;
      } else g.goiY = true;
      if (g.q.luaChon && g.q.goiY && g.an50.length < 2) g.goiY = true;
      sndLat();
      THANG.ve();
    },
    tgBan: function () {
      var g = S.cur.g;
      if (g.daBan || g.cho || g.khoa) return;
      g.daBan = true;
      g.banHet = Date.now() + 15000;
      sndChon();
      THANG.ve();
      var giayCu = 16;
      S.dk.push(setInterval(function () {
        if (g.banHet <= 0) return; // da cham cau / da het gio
        var con = Math.ceil((g.banHet - Date.now()) / 1000);
        if (con !== giayCu) { giayCu = con; if (con <= 5 && con > 0) sndTick(con); }
        THANG.demBan();
        if (con <= 0) { g.banHet = -1; sndHet(); THANG.demBan(); }
      }, 200));
    },
    demBan: function () {
      var g = S.cur && S.cur.g, el = $('#ktBan');
      if (!el || !g || !g.banHet) return;
      el.hidden = false;
      if (g.banHet < 0) { el.textContent = '⏰ Hết 15 giây hỏi bạn!'; el.classList.add('is-het'); return; }
      var con = Math.max(0, Math.ceil((g.banHet - Date.now()) / 1000));
      el.textContent = '👥 ' + con + ' giây';
      el.classList.toggle('is-gap', con <= 5);
    },
    cham: function (v) {
      var g = S.cur.g;
      if (!g.q || g.khoa || g.cho) return;
      var daLo = g.lo, dung = v === 1;
      g.lo = true;
      if (!daLo && g.q.tuDoc === 'dap') docTrung(g.q.doc);
      g.banHet = 0;
      g.so++;
      g.ds.push({ q: g.q, dung: dung });
      g.sai = !dung;
      if (dung) { g.bac++; sndDung(); } else sndSai();
      var xong = g.so >= SO_CAU;
      g.tb = dung ? (g.bac >= SO_CAU ? '🏆 Chinh phục đỉnh thang — 10/10 bậc!' : '✓ Chính xác! Đã leo ' + g.bac + '/' + SO_CAU + ' bậc')
        : '✗ Chưa đúng — đứng yên ở bậc ' + g.bac + (xong ? '' : ', thử câu khác');
      if (xong && g.bac >= SO_CAU) sndKen();
      g.cho = true;
      g.choNhan = xong ? 'Xem kết quả' : 'Câu ' + (g.so + 1) + '/' + SO_CAU;
      g.tiep = xong ? ketThuc : function () { g.sai = false; THANG.cau(); };
      THANG.ve();
    },
    ket: function () {
      var g = S.cur.g;
      var ct = '<p class="kt-kq-cong">' + (g.bac >= SO_CAU ? '🏆 Leo hết 10 bậc!' : '🏆 Leo được <b>' + g.bac + '</b>/' + SO_CAU + ' bậc') +
        (g.da50 || g.daBan ? ' · đã dùng trợ giúp: ' + [g.da50 ? '50:50' : '', g.daBan ? 'hỏi bạn' : ''].filter(Boolean).join(', ') : '') + '</p>' +
        '<ul class="kt-kq-ds">' + g.ds.map(function (x, i) {
          return '<li><span>' + (i + 1) + '. ' + esc(x.q.tieuDe) + '</span><b>' + (x.dung ? '✓ Lên bậc' : '✗ Đứng yên') + '</b></li>';
        }).join('') + '</ul>';
      return { diem: Math.min(10, g.bac), ct: ct };
    },
    phim: function (e, k, g) {
      if (k === '5') { THANG.tg50(); return true; }
      if (k === 'h') { THANG.tgBan(); return true; }
      return phimCau(e, k, g, function (v) { THANG.cham(v); }, false);
    }
  };

  /* =================== TRO 3: GHE NONG =================== */
  var GHE_LOAI = ['doc', 'nghia', 'viet'];
  var GHE_LENH = { doc: 'Đọc to', nghia: 'Nghĩa là gì?', viet: 'Nói chữ Hán' };
  var GHE_GIAY = 90, GHE_MUC = 15;
  var GHE = {
    bat: function () {
      // Ghe nong giu luat rieng: 90 giay, the ra lien tuc den het gio, dung 15 tu = 10 diem
      S.cur.g = { giay: GHE_GIAY, muc: GHE_MUC, dat: false, du: false, chay: false, xong: false, conMs: GHE_GIAY * 1000, tLast: 0,
        dung: 0, sai: 0, bo: 0, sot: [], the: null, i: 0, xem: false, truoc: null, nhay: '' };
      GHE.moi();
      GHE.ve();
    },
    moi: function () {
      var g = S.cur.g;
      g.the = taoCauP(S.P, GHE_LOAI[g.i % 3], S.nho);
      g.i++;
      g.xem = false;
    },
    ve: function () {
      var g = S.cur.g;
      var vong = '<div class="kt-ghe-dh">' + hinh('flame', 'kt-ghe-lua') + '<svg viewBox="0 0 120 120" aria-hidden="true">' +
        '<circle cx="60" cy="60" r="58" class="kt-dh-vien"/>' +
        '<circle cx="60" cy="60" r="52" class="kt-dh-nen"/>' +
        '<circle cx="60" cy="60" r="52" class="kt-dh-vong" id="ktVong" stroke-dasharray="' + VONG.toFixed(1) + '"/></svg>' +
        '<b class="kt-dh-so" id="ktGiay"></b><span class="kt-dh-nhan">giây</span></div>';
      var nut = '<div class="kt-ghe-nut">' +
        '<button type="button" class="kt-cham-nut is-sai" data-k="ghe" data-v="sai">✗ Sai <kbd>←</kbd></button>' +
        '<button type="button" class="kt-cham-nut is-bo" data-k="ghe" data-v="bo">⤼ Bỏ qua <kbd>↓</kbd></button>' +
        '<button type="button" class="kt-cham-nut is-dung" data-k="ghe" data-v="dung">✓ Đúng <kbd>→</kbd></button></div>';
      man.innerHTML = khung('ghe', '<div class="kt-ghe">' + vong +
        '<div class="kt-ghe-giua"><div class="kt-ghe-the" id="ktThe"></div>' + nut +
        '<p class="kt-ghe-truoc" id="ktTruoc"></p></div>' +
        '<div class="kt-ghe-dem" id="ktGheDem"></div></div>', '');
      GHE.veThe();
      GHE.veGio();
      phimTat();
    },
    veThe: function () {
      var g = S.cur.g, el = $('#ktThe');
      if (!el) return;
      var q = g.the, h;
      if (!q) h = '<p class="kt-ghe-lenh">Không có từ vựng.</p>';
      else if (g.xong) h = '<p class="kt-ghe-het">' + '⏰ Hết giờ!' + '</p>';
      else if (!g.chay && g.conMs === g.giay * 1000) {
        h = '<p class="kt-ghe-lenh">' + g.giay + ' giây · đúng ít nhất ' + g.muc + ' từ</p>' +
          '<button type="button" class="kt-go" data-k="gheBat">🔥 Bắt đầu <kbd>Space</kbd></button>' +
          '<p class="kt-ghe-meo">Thầy/cô bấm → đúng · ← sai · ↓ bỏ qua — thẻ qua ngay lập tức.</p>';
      } else {
        var d = q.de, a = q.dap;
        h = '<p class="kt-ghe-lenh">' + GHE_LENH[q.loai] + '</p>' +
          '<p class="kt-ghe-lon' + (d.zh ? ' zh' : '') + coDai(d.lon, d.zh) + '">' + esc(d.lon) + '</p>' +
          (d.phu ? '<p class="kt-ghe-phu">' + esc(d.phu) + '</p>' : '') +
          (g.xem ? '<p class="kt-ghe-dap">' + esc([a.zh, a.py, a.vn].filter(Boolean).join(' · ')) + '</p>'
            : '<p class="kt-ghe-xem">Enter: xem đáp án</p>') +
          (!g.chay ? '<div class="kt-ghe-dung"><p>⏸ Tạm dừng</p><button type="button" class="kt-go kt-go-sm" data-k="gheBat">▶ Chơi tiếp <kbd>Space</kbd></button></div>' : '');
      }
      el.innerHTML = h;
      // Go class roi gan lai de hieu ung nhay chay lai ca khi hai the lien tiep cung ket qua
      el.className = 'kt-ghe-the';
      if (g.nhay) { void el.offsetWidth; el.className = 'kt-ghe-the is-' + g.nhay; g.nhay = ''; }
      var t = g.truoc;
      $('#ktTruoc').innerHTML = t ? 'Vừa rồi: <b class="zh">' + esc(t.tu.zh) + '</b> ' + esc(t.tu.py) + ' · ' + esc(t.tu.vn) : '&nbsp;';
      $('#ktGheDem').innerHTML =
        '<span class="is-dung">✓ <b>' + g.dung + '</b></span><span class="is-sai">✗ <b>' + g.sai + '</b></span><span class="is-bo">⤼ <b>' + g.bo + '</b></span>' +
        '<span class="kt-ghe-muc' + (g.dung >= g.muc ? ' is-dat' : '') + '">Đúng <b>' + g.dung + '</b>/' + g.muc + ' từ<br>' + (g.dung >= g.muc ? '🎉 Đạt rồi — làm tiếp đến hết giờ!' : 'Đúng ' + g.muc + ' từ = 10 điểm') + '</span>';
    },
    veGio: function () {
      var g = S.cur.g, v = $('#ktVong'), s = $('#ktGiay');
      if (!v) return;
      var tong = g.giay * 1000, con = Math.max(0, g.conMs);
      v.setAttribute('stroke-dashoffset', (VONG * (1 - con / tong)).toFixed(1));
      v.classList.toggle('is-gap', con <= 10000);
      s.textContent = Math.ceil(con / 1000);
    },
    batDung: function () {
      var g = S.cur.g;
      if (g.xong || !g.the) return;
      if (g.chay) { g.chay = false; GHE.veThe(); phimTat(); return; }
      g.chay = true;
      g.tLast = Date.now();
      sndChon();
      GHE.veThe();
      phimTat();
      if (S.dk.length) return;
      var giayCu = Math.ceil(g.conMs / 1000);
      S.dk.push(setInterval(function () {
        var now = Date.now();
        if (g.chay) g.conMs -= now - g.tLast;
        g.tLast = now;
        var giay = Math.ceil(g.conMs / 1000);
        if (giay !== giayCu) { giayCu = giay; if (giay <= 5 && giay > 0) sndTick(giay); }
        GHE.veGio();
        if (g.conMs <= 0 && !g.xong) GHE.het();
      }, 100));
    },
    het: function () {
      var g = S.cur.g;
      g.chay = false; g.xong = true; g.conMs = 0;
      S.dk.forEach(clearInterval); S.dk = [];
      sndHet();
      GHE.veThe();
      GHE.veGio();
      sau(1400, ketThuc);
    },
    cham: function (kieu) {
      var g = S.cur.g;
      if (!g.chay || g.xong || !g.the) return;
      g[kieu]++;
      if (kieu !== 'dung') g.sot.push({ zh: g.the.tu.zh, py: g.the.tu.py, vn: g.the.tu.vn, kieu: kieu });
      if (kieu === 'dung') sndDung(); else if (kieu === 'sai') sndSai(); else sndBo();
      g.truoc = g.the;
      g.nhay = kieu;
      if (kieu === 'dung' && g.dung === g.muc && !g.dat) { g.dat = true; sndKen(); }
      GHE.moi();
      GHE.veThe();
    },
    ket: function () {
      var g = S.cur.g;
      var d = Math.min(10, Math.round(10 * g.dung / g.muc)), tong = g.dung + g.sai + g.bo;
      var sot = {}, ds = [];
      g.sot.forEach(function (x) { if (!sot[x.zh]) { sot[x.zh] = 1; ds.push(x); } });
      var ct = '<p class="kt-kq-cong">✓ Đúng <b>' + g.dung + '</b> · ✗ Sai <b>' + g.sai + '</b> · ⤼ Bỏ qua <b>' + g.bo + '</b> — ' + tong + ' thẻ trong ' + g.giay + ' giây · ' + (g.dung >= g.muc ? '🎉 đạt mục tiêu ' + g.muc + ' từ' : 'mục tiêu ' + g.muc + ' từ đúng') + '</p>' +
        (ds.length ? '<p class="kt-kq-sot-nhan">Từ cần ôn lại:</p><div class="kt-kq-sot">' + ds.map(function (x) {
          return '<span class="kt-sot is-' + x.kieu + '"><b class="zh">' + esc(x.zh) + '</b> ' + esc(x.py) + ' · ' + esc(x.vn) + '</span>';
        }).join('') + '</div>' : '<p class="kt-kq-cong">Không sót từ nào! 🎉</p>');
      return { diem: d, ct: ct };
    },
    phim: function (e, k, g) {
      if (e.key === 'ArrowRight') { GHE.cham('dung'); return true; }
      if (e.key === 'ArrowLeft') { GHE.cham('sai'); return true; }
      if (e.key === 'ArrowDown') { GHE.cham('bo'); return true; }
      if (e.key === 'Enter') { if (g.chay) { g.xem = !g.xem; g.nhay = ''; GHE.veThe(); } return true; }
      return false;
    }
  };

  /* =================== TRO 4: BOC THAM NHIEM VU =================== */
  function chongCo(c) { return CHONG_LOAI(c) !== ''; }
  function CHONG_LOAI(c) { return chonLoai(S.P, c.loai, S.nho) || chonLoai(S.P, c.du || [], S.nho); }
  var BOC = {
    bat: function () {
      S.cur.g = { chong: CHONG.filter(chongCo), can: SO_CAU, la: [], dang: -1, q: null, lo: false, chon: -1, xao: true, khoa: false, cho: false };
      BOC.ve();
      sndXao();
      sau(giamChuyenDong() ? 100 : 1500, function () { S.cur.g.xao = false; BOC.ve(); });
    },
    tong: function (g) { var t = 0; g.la.forEach(function (l) { if (l.diem !== null) t += l.diem; }); return t; },
    ve: function (moi) {
      var g = S.cur.g, het = g.la.length >= g.can;
      var chong = '<div class="kt-chongs' + (g.xao ? ' is-xao' : '') + '">' + g.chong.map(function (c, i) {
        var lung = '';
        for (var n = 0; n < 4; n++) lung += '<span class="kt-la-lung" style="--n:' + n + '"></span>';
        return '<button type="button" class="kt-chong" data-k="boc" data-v="' + i + '" style="--m:' + c.mau + '"' +
          (g.xao || het || g.dang >= 0 ? ' disabled' : '') + '>' +
          '<span class="kt-chong-lung">' + lung + '<span class="kt-chong-ic">' + hinh(c.sp) + '</span></span>' +
          '<span class="kt-chong-ten">' + esc(c.ten) + ' <kbd>' + (i + 1) + '</kbd></span></button>';
      }).join('') + '</div>';
      var hang = '<div class="kt-la-hang">';
      for (var i = 0; i < g.can; i++) {
        var l = g.la[i];
        if (!l) { hang += '<div class="kt-la-o is-trong">?</div>'; continue; }
        var c = g.chong[l.chong];
        hang += '<div class="kt-la-o" style="--m:' + c.mau + '"><span>' + hinh(c.sp) + ' ' + esc(c.ten) + '</span>' +
          '<b>' + (l.diem === null ? '…' : l.diem + '/3') + '</b></div>';
      }
      hang += '</div>';
      var moiBoc = g.xao ? '<p class="kt-boc-moi">🔀 Đang xáo thăm…</p>'
        : !het && g.dang < 0 ? '<p class="kt-boc-moi">Mời bạn bốc lá thăm thứ <b>' + (g.la.length + 1) + '</b>/' + g.can + '</p>' : '';
      var cau = '';
      if (g.dang >= 0) {
        var la = g.la[g.dang], cc = g.chong[la.chong];
        cau = '<div class="kt-boc-cau"><div class="kt-boc-the' + (moi ? ' is-lat' : '') + '" style="--m:' + cc.mau + '">' +
          '<p class="kt-boc-nhan">' + hinh(cc.sp) + ' Lá ' + (g.dang + 1) + '/' + g.can + ' · ' + esc(cc.ten) + '</p>' +
          (g.q ? htmlCau(g.q, { lo: g.lo, chon: g.chon, khoa: g.khoa }) : '<p>Không có câu.</p>') +
          thanhCham(g, 'boc') + '</div></div>';
      }
      man.innerHTML = khung('boc', '<div class="kt-boc">' + moiBoc + chong + hang + '</div>' + cau,
        'Điểm: <b>' + BOC.tong(g) + '</b>/' + 3 * g.can);
      cuonCham('.kt-boc-cau', g);
      phimTat();
    },
    boc: function (i) {
      var g = S.cur.g, c = g.chong[i];
      if (!c || g.xao || g.khoa || g.dang >= 0 || g.la.length >= g.can) return;
      var l = CHONG_LOAI(c);
      var q = l ? taoCauP(S.P, l, S.nho) : null;
      g.la.push({ chong: i, q: q, diem: null });
      g.dang = g.la.length - 1;
      g.q = q; g.lo = false; g.chon = -1;
      sndLat();
      BOC.ve(true);
      if (q && q.tuDoc === 'de') sau(500, function () { docTrung(q.doc); });
    },
    cham: function (n) {
      var g = S.cur.g;
      if (g.dang < 0 || g.khoa || g.cho) return;
      var daLo = g.lo;
      g.la[g.dang].diem = n;
      if (n === 3) sndDung(); else if (n > 0) sndNua(); else sndSai();
      if (!g.lo) { g.lo = true; if (g.q && g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      var xong = g.la.length >= g.can;
      sauCham(g, daLo, function () {
        g.dang = -1; g.q = null; g.lo = false; g.chon = -1;
        BOC.ve();
        if (xong) sau(500, ketThuc);
      }, xong ? 'Xem kết quả' : 'Bốc lá tiếp');
    },
    ket: function () {
      var g = S.cur.g, t = BOC.tong(g);
      var ct = '<ul class="kt-kq-ds">' + g.la.map(function (l, i) {
        var c = g.chong[l.chong];
        return '<li><span>Lá ' + (i + 1) + ' · ' + (l.q ? esc(l.q.tieuDe) : c.ic + ' ' + esc(c.ten)) + '</span><b>' +
          (l.diem === null ? 'chưa chấm' : l.diem + '/3') + '</b></li>';
      }).join('') + '</ul><p class="kt-kq-cong">Tổng <b>' + t + '</b> / ' + 3 * g.can + ' điểm thăm</p>';
      return { diem: Math.round(10 * t / (3 * g.can)), ct: ct };
    },
    phim: function (e, k, g) {
      if (g.dang < 0) {
        if (e.key >= '1' && e.key <= '4' && e.key.length === 1) { BOC.boc(+e.key - 1); return true; }
        return false;
      }
      if (!g.cho && e.key >= '0' && e.key <= '3' && e.key.length === 1) { BOC.cham(+e.key); return true; }
      return phimCau(e, k, g, function (v) { BOC.cham(v ? 3 : 0); }, false);
    }
  };

  /* =================== TRO 5: KIEM TRA THEO DANG =================== */
  // Thay/co tu chon dang (xep cau, dich cau, dien tu...) — moi cau xoay vong cac dang da chon
  function dangCo() { return S.dangLoai.filter(function (l) { return coLoai(S.P, l); }); }
  function cauDang() {
    var ds = dangCo();
    var l = chonLoai(S.P, ds.length ? ds : loaiCo(S.P), S.nho);
    return l ? taoCauP(S.P, l, S.nho) : null;
  }
  var DANG = {
    bat: function () {
      S.cur.g = { n: SO_CAU, i: 0, kq: [], ds: [], q: null, lo: false, chon: -1, doi: 1, khoa: false, cho: false };
      DANG.cau();
    },
    cau: function () {
      var g = S.cur.g;
      g.q = cauDang();
      g.lo = false; g.chon = -1;
      if (!g.q) { ketThuc(); return; }
      DANG.ve(true);
      if (g.q.tuDoc === 'de') docTrung(g.q.doc);
    },
    tong: function (g) { var t = 0; g.kq.forEach(function (x) { t += x || 0; }); return t; },
    ve: function (moi) {
      var g = S.cur.g, o = '';
      for (var i = 0; i < g.n; i++) {
        var k = g.kq[i];
        o += '<span class="kt-dang-o' + (k == null ? (i === g.i ? ' is-dang' : '') : k === 1 ? ' is-dung' : k > 0 ? ' is-nua' : ' is-sai') + '">' +
          (k == null ? i + 1 : k === 1 ? '✓' : k > 0 ? '½' : '✗') + '</span>';
      }
      var cau = htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa, nhan: 'Câu ' + (g.i + 1) + '/' + g.n }) +
        thanhCham(g, 'hop') +
        (g.doi > 0 && !g.lo && !g.cho ? '<button type="button" class="kt-doi kt-doi-toi" data-k="doiCau">🔄 Đổi câu khác (còn 1 lần) <kbd>X</kbd></button>' : '');
      man.innerHTML = khung('dang', '<div class="kt-dang"><div class="kt-dang-dong" aria-label="Tiến độ">' + o + '</div>' +
        '<div class="kt-dang-the">' + cau + '</div></div>', 'Đúng: <b>' + soDiem(DANG.tong(g)) + '</b>/' + g.n);
      phimTat();
    },
    doiCau: function () {
      var g = S.cur.g;
      if (!g.q || g.doi < 1 || g.lo || g.cho) return;
      var q = cauDang();
      if (!q) return;
      g.doi--; g.q = q; g.chon = -1;
      sndLat();
      DANG.ve(true);
      if (q.tuDoc === 'de') docTrung(q.doc);
    },
    cham: function (v) {
      var g = S.cur.g;
      if (!g.q || g.khoa || g.cho) return;
      var daLo = g.lo;
      g.kq[g.i] = v; g.ds[g.i] = g.q;
      if (v === 1) sndDung(); else if (v > 0) sndNua(); else sndSai();
      if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      var xong = g.i + 1 >= g.n;
      sauCham(g, daLo, function () {
        if (xong) { sau(300, ketThuc); return; }
        g.i++;
        DANG.cau();
      }, xong ? 'Xem kết quả' : 'Câu tiếp');
    },
    ket: function () {
      var g = S.cur.g, t = DANG.tong(g);
      var ct = '<ul class="kt-kq-ds">' + g.ds.map(function (q, i) {
        var k = g.kq[i];
        return '<li><span>Câu ' + (i + 1) + ' · ' + esc(q.tieuDe) + '</span><b>' + (k === 1 ? '✓ Đúng' : k > 0 ? '½ Gần đúng' : '✗ Sai') + '</b></li>';
      }).join('') + '</ul><p class="kt-kq-cong">Đúng <b>' + soDiem(t) + '</b> / ' + g.n + ' câu</p>';
      return { diem: Math.round(10 * t / g.n), ct: ct };
    },
    phim: function (e, k, g) {
      return phimCau(e, k, g, function (v) { DANG.cham(v); }, true) || (k === 'x' && (DANG.doiCau(), true));
    }
  };

  /* =================== TRO 6: VONG QUAY DANG CAU =================== */
  var TEN_NGAN = { doc: 'Đọc từ', nghia: 'Nghĩa', viet: 'Chữ Hán', noi: 'Nối từ', nghe: 'Nghe', nguphap: 'Ngữ pháp',
    dien: 'Điền từ', xepcau: 'Xếp câu', sualoi: 'Sửa câu', dichtv: 'Dịch → Việt', dich: 'Dịch → Trung', datcau: 'Đặt câu', hoidap: 'Hỏi đáp',
    nghechu: 'Nghe chữ', hoinguoc: 'Hỏi ngược' };
  function icLoai(l) { return TEN_LOAI[l].split(' ')[0]; }
  function quaySeg() {
    var co = loaiCo(S.P);
    // Toi da 9 dang de chu tren banh xe con doc duoc, giu thu tu tu de den kho
    if (co.length > 9) co = tron(co).slice(0, 9).sort(function (a, b) { return LOAI.indexOf(a) - LOAI.indexOf(b); });
    var seg = co.map(function (l) { return { loai: l }; });
    while (seg.length && seg.length < 6) seg = seg.concat(co.map(function (l) { return { loai: l }; }));
    seg.splice(Math.floor(seg.length / 2), 0, { sao: true });
    return seg;
  }
  var QUAY = {
    bat: function () {
      S.cur.g = { seg: quaySeg(), can: SO_CAU, luot: [], goc: 0, dangQuay: false, dang: -1, q: null, lo: false, chon: -1, khoa: false, cho: false };
      QUAY.ve();
    },
    tinh: function (g) {
      var duoc = 0, max = 0, cham = 0;
      g.luot.forEach(function (l) { max += l.diem; if (l.kq !== null) { duoc += l.kq * l.diem; cham++; } });
      return { duoc: duoc, max: max, cham: cham };
    },
    banh: function (g) {
      var n = g.seg.length, b = 360 / n;
      var grad = g.seg.map(function (s, i) {
        return (s.sao ? '#f2c94c' : MAU_LOAI[s.loai]) + ' ' + (i * b).toFixed(2) + 'deg ' + ((i + 1) * b).toFixed(2) + 'deg';
      }).join(', ');
      var nhan = g.seg.map(function (s, i) {
        // Nua trai banh xe: lat chu 180 do cho khoi doc nguoc
        var goc = i * b + b / 2;
        return '<span class="kt-quay-nhan' + (s.sao ? ' is-sao' : '') + (goc > 180 ? ' is-lat' : '') + '" style="--a:' + goc.toFixed(2) + 'deg"><i>' +
          (s.sao ? hinh('star') + ' ×2' : icLoai(s.loai) + ' ' + esc(TEN_NGAN[s.loai])) + '</i></span>';
      }).join('');
      return '<div class="kt-quay-khung"><div class="kt-quay-kim" aria-hidden="true"></div>' +
        '<div class="kt-quay-banh" id="ktBanh" style="background: conic-gradient(' + grad + '); transform: rotate(' + g.goc.toFixed(2) + 'deg)">' +
        nhan + '</div><span class="kt-quay-tam" aria-hidden="true">' + hinh('wheel-hub') + '</span></div>';
    },
    ve: function (moi) {
      var g = S.cur.g, t = QUAY.tinh(g), het = g.luot.length >= g.can;
      var hang = '<div class="kt-quay-hang">';
      for (var i = 0; i < g.can; i++) {
        var l = g.luot[i];
        if (!l) { hang += '<div class="kt-quay-o is-trong">' + (i + 1) + '</div>'; continue; }
        var kq = l.kq === null ? '' : l.kq === 1 ? ' kq-dung' : l.kq > 0 ? ' kq-nua' : ' kq-sai';
        hang += '<div class="kt-quay-o' + kq + '" style="--m:' + (l.sao ? '#d9a521' : MAU_LOAI[l.q.loai]) + '">' +
          '<span>' + (l.sao ? '⭐ ' : '') + icLoai(l.q.loai) + ' ' + esc(TEN_NGAN[l.q.loai]) + '</span>' +
          '<b>' + (l.kq === null ? l.diem + ' điểm' : soDiem(l.kq * l.diem) + '/' + l.diem) + '</b></div>';
      }
      hang += '</div>';
      var ben = '<div class="kt-quay-ben">' +
        (!het && g.dang < 0 ? '<p class="kt-quay-moi">Lượt quay <b>' + (g.luot.length + 1) + '</b>/' + g.can + '</p>' +
          '<button type="button" class="kt-go" data-k="quay"' + (g.dangQuay ? ' disabled' : '') + '>🎡 Quay <kbd>Space</kbd></button>' : '') +
        '<p class="kt-quay-luat">Mỗi dạng 1–3 điểm theo độ khó (★). Ô ⭐ ×2: câu bất kỳ, điểm nhân đôi.</p>' + hang + '</div>';
      var cau = '';
      if (g.dang >= 0) {
        var la = g.luot[g.dang];
        cau = '<div class="kt-boc-cau"><div class="kt-boc-the">' +
          '<p class="kt-boc-nhan' + (la.sao ? ' t-sao' : '') + '">' + (la.sao ? '⭐ May mắn ×2 · ' : '') + 'Lượt ' + (g.dang + 1) + '/' + g.can + ' · ' + la.diem + ' điểm</p>' +
          htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa }) + thanhCham(g, 'hop') + '</div></div>';
      }
      man.innerHTML = khung('quay', '<div class="kt-quay">' + QUAY.banh(g) + ben + '</div>' + cau,
        'Điểm: <b>' + soDiem(t.duoc) + '</b>/' + t.max);
      cuonCham('.kt-boc-cau', g);
      phimTat();
    },
    quay: function () {
      var g = S.cur.g;
      if (g.dangQuay || g.dang >= 0 || g.luot.length >= g.can || !g.seg.length) return;
      var n = g.seg.length, b = 360 / n, k = Math.floor(Math.random() * n);
      var giua = k * b + b / 2 + (Math.random() - 0.5) * b * 0.6;
      // Kim o dinh (0 do): quay them sao cho (giua + goc) chia het cho 360
      var dich = (((-giua - g.goc) % 360) + 720) % 360;
      g.goc += 360 * 5 + dich;
      g.dangQuay = true;
      var ms = giamChuyenDong() ? 300 : 4200;
      var el = $('#ktBanh'), nut = man.querySelector('[data-k="quay"]');
      if (nut) nut.disabled = true;
      if (el) {
        el.style.transition = 'transform ' + ms + 'ms cubic-bezier(.12, .75, .12, 1)';
        void el.offsetWidth;
        el.style.transform = 'rotate(' + g.goc.toFixed(2) + 'deg)';
      }
      for (var t = 0, d = 60, i = 0; t < ms - 400; t += d, d = Math.round(d * 1.13), i++) sau(t, sndTick.bind(null, i));
      sau(ms + 150, function () { g.dangQuay = false; QUAY.mo(k); });
    },
    mo: function (k) {
      var g = S.cur.g, s = g.seg[k];
      var l = s.sao ? loaiTheoKho(S.P, 1 + Math.floor(Math.random() * 3), null, S.nho) : s.loai;
      var q = l ? taoCauP(S.P, l, S.nho) : null;
      if (!q) { bao('Dạng này đã hết câu — quay lại nhé!'); QUAY.ve(); return; }
      g.luot.push({ q: q, sao: !!s.sao, diem: s.sao ? 2 * q.kho : q.kho, kq: null });
      g.dang = g.luot.length - 1; g.q = q; g.lo = false; g.chon = -1;
      if (s.sao) sndKen(); else sndMo();
      QUAY.ve(true);
      if (q.tuDoc === 'de') sau(500, function () { docTrung(q.doc); });
    },
    cham: function (v) {
      var g = S.cur.g;
      if (g.dang < 0 || g.khoa || g.cho) return;
      var daLo = g.lo;
      g.luot[g.dang].kq = v;
      if (v === 1) sndDung(); else if (v > 0) sndNua(); else sndSai();
      if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      var xong = g.luot.length >= g.can;
      sauCham(g, daLo, function () {
        g.dang = -1; g.q = null; g.lo = false; g.chon = -1;
        QUAY.ve();
        if (xong) sau(500, ketThuc);
      }, xong ? 'Xem kết quả' : 'Quay tiếp');
    },
    ket: function () {
      var g = S.cur.g, t = QUAY.tinh(g);
      var ct = '<ul class="kt-kq-ds">' + g.luot.map(function (l, i) {
        return '<li><span>Lượt ' + (i + 1) + ' · ' + (l.sao ? '⭐ ×2 · ' : '') + esc(l.q.tieuDe) + '</span><b>' +
          (l.kq === null ? 'chưa chấm' : soDiem(l.kq * l.diem) + '/' + l.diem) + '</b></li>';
      }).join('') + '</ul><p class="kt-kq-cong">Được <b>' + soDiem(t.duoc) + '</b> / ' + t.max + ' điểm vòng quay</p>';
      return { diem: t.max ? Math.round(10 * t.duoc / t.max) : 0, ct: ct };
    },
    phim: function (e, k, g) {
      if (g.dang < 0) {
        if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { QUAY.quay(); return true; }
        return false;
      }
      return phimCau(e, k, g, function (v) { QUAY.cham(v); }, true);
    }
  };

  /* =================== TRO 7: DO MIN =================== */
  // 2026-12-09: bai min nam ngang 10 cot, moi cot 3 o A · B · C; dung 10 cau. Dung: cam co, sang cot ke.
  // Sai: min no, van o cot do va chon o khac (no ca 3 o thi cot duoc rai min moi). Diem = so cot vuot qua.
  var MIN = {
    bat: function () {
      var h = [];
      for (var i = 0; i < SO_CAU; i++) h.push([0, 0, 0]); // 0 chua mo, 1 co (dung), 2 min no
      S.cur.g = { hang: h, n: SO_CAU, tren: 0, so: 0, dang: -1, q: null, lo: false, chon: -1, khoa: false, cho: false, het: false, ds: [] };
      MIN.ve();
    },
    kho: function (g) { return khoMuoi(g.so, SO_CAU); },
    ve: function (moi) {
      var g = S.cur.g;
      var bai = '<div class="kt-min-bai is-ngang"><div class="kt-min-dau">' + hinh('kid') + ' Xuất phát</div>';
      for (var r = 0; r < g.n; r++) {
        var dangO = r === g.tren && !g.het;
        bai += '<div class="kt-min-hang' + (dangO ? ' is-dang' : r < g.tren ? ' is-qua' : '') + '"><span class="kt-min-so">' + (r + 1) + '</span>';
        g.hang[r].forEach(function (v, c) {
          if (v === 1) bai += '<div class="kt-min-o is-co">' + hinh('flag') + '</div>';
          else if (v === 2) bai += '<div class="kt-min-o is-no">' + hinh('boom') + '</div>';
          else if (dangO) bai += '<button type="button" class="kt-min-o" data-k="oMin" data-v="' + c + '"' + (g.dang >= 0 || g.khoa ? ' disabled' : '') + '>' + 'ABC'.charAt(c) + '</button>';
          else bai += '<div class="kt-min-o is-kin">' + (r < g.tren ? '·' : '?') + '</div>';
        });
        bai += '</div>';
      }
      bai += '<div class="kt-min-dich">' + hinh('goal') + ' Đích</div></div>';
      var ben = '<div class="kt-min-ben is-ngang">' +
        '<p class="kt-min-tt">Câu <b>' + Math.min(g.so + 1, SO_CAU) + '</b>/' + SO_CAU + ' · đã vượt <b>' + g.tren + '</b>/' + g.n + ' cột</p>' +
        (g.dang < 0 && !g.het ? '<p class="kt-hop-moi">Chọn một ô ở cột ' + (g.tren + 1) + '!<br><small>Bấm ô hoặc gõ A / B / C</small></p>' : '') +
        '<p class="kt-quay-luat">Đúng: cắm cờ ' + hinh('flag') + ' sang cột kế. Sai: ' + hinh('boom') + ' mìn nổ, chọn ô khác cùng cột. Câu khó dần; 10 câu, mỗi cột vượt qua 1 điểm.</p></div>';
      var cau = '';
      if (g.dang >= 0) {
        cau = '<div class="kt-boc-cau"><div class="kt-boc-the"><p class="kt-boc-nhan">Câu ' + (g.so + 1) + '/' + SO_CAU + ' · cột ' + (g.tren + 1) + ' · ô ' + 'ABC'.charAt(g.dang) + '</p>' +
          htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa }) + thanhCham(g, 'thang') + '</div></div>';
      }
      man.innerHTML = khung('min', '<div class="kt-min is-ngang">' + bai + ben + '</div>' + cau,
        'Câu <b>' + Math.min(g.so + 1, SO_CAU) + '</b>/' + SO_CAU + ' · cột <b>' + g.tren + '</b>/' + g.n);
      cuonCham('.kt-boc-cau', g);
      phimTat();
    },
    mo: function (c) {
      var g = S.cur.g;
      if (g.het || g.dang >= 0 || g.khoa || g.hang[g.tren][c] !== 0) return;
      var q = cauTheo(MIN.kho(g), null);
      if (!q) return;
      g.dang = c; g.q = q; g.lo = false; g.chon = -1;
      sndLat();
      MIN.ve(true);
      if (q.tuDoc === 'de') sau(400, function () { docTrung(q.doc); });
    },
    cham: function (v) {
      var g = S.cur.g;
      if (g.dang < 0 || g.khoa || g.cho) return;
      var daLo = g.lo, dung = v >= 1, c = g.dang;
      g.ds.push({ q: g.q, dung: dung, hang: g.tren });
      g.so++;
      if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      if (dung) sndDung(); else { noise(0.6, 0.35, 0, 300); sndSai(); }
      var cot = g.tren;
      if (dung) { g.hang[cot][c] = 1; g.tren++; }
      else g.hang[cot][c] = 2;
      var xong = g.so >= SO_CAU || g.tren >= g.n;
      sauCham(g, daLo, function () {
        g.dang = -1; g.q = null; g.lo = false; g.chon = -1;
        // no ca 3 o: rai min moi cho cot nay
        if (!xong && g.hang[cot].every(function (x) { return x === 2; })) g.hang[cot] = [0, 0, 0];
        if (xong) { g.het = true; MIN.ve(); if (g.tren >= g.n) sndKen(); sau(700, ketThuc); } else MIN.ve();
      }, xong ? 'Xem kết quả' : dung ? 'Sang cột tiếp' : 'Chọn ô khác');
    },
    ket: function () {
      var g = S.cur.g;
      var ct = '<p class="kt-kq-cong">' + (g.tren >= g.n ? '🏁 Về đích' : '💣 Dừng ở cột ' + (g.tren + 1)) + ' · vượt <b>' + g.tren + '</b>/' + g.n + ' cột sau ' + g.so + ' câu</p>' +
        '<ul class="kt-kq-ds">' + g.ds.map(function (x, i) {
          return '<li><span>' + (i + 1) + '. Cột ' + (x.hang + 1) + ' · ' + esc(x.q.tieuDe) + '</span><b>' + (x.dung ? '🚩 Đúng' : '💥 Sai') + '</b></li>';
        }).join('') + '</ul>';
      return { diem: Math.min(10, g.tren), ct: ct };
    },
    phim: function (e, k, g) {
      if (g.dang < 0) {
        var c = 'abc'.indexOf(k);
        if (k.length === 1 && c >= 0) { MIN.mo(c); return true; }
        return false;
      }
      return phimCau(e, k, g, function (v) { MIN.cham(v); }, false);
    }
  };

  /* =================== TRO 8: SAN KHO BAU =================== */
  // Tu khoa bi mat (mot tu / cau ngan trong bai). Moi cau dung lat them mot chu Han;
  // cuoi cung (hoac bat cu luc nao) em doan tu khoa va nghia.
  function chonKhoa() {
    var P = S.P, ung = [];
    P.sorts.forEach(function (s) { var k = khoaZh(s.answer); if (k.length >= 3 && k.length <= 7) ung.push({ zh: k, vn: (P.nghia[k] || {}).vn || '' }); });
    P.vocab.forEach(function (v) {
      var k = khoaZh(v.ex_zh);
      if (k.length >= 3 && k.length <= 6) ung.push({ zh: k, vn: v.ex_vn || '' });
      if (khoaZh(v.zh).length >= 2) ung.push({ zh: khoaZh(v.zh), vn: v.vn });
    });
    // uu tien cau 3–6 chu cho du so luot lat; khong co thi lay tu
    var dai = ung.filter(function (x) { return x.zh.length >= 3; });
    var ds = dai.length ? dai : ung;
    return ds.length ? ds[Math.floor(Math.random() * ds.length)] : null;
  }
  var KHOBAU = {
    bat: function () {
      var bi = chonKhoa();
      S.cur.g = { bi: bi, n: SO_CAU, i: 0, dung: 0, mo: {}, conAn: bi ? tron(bi.zh.split('').map(function (_, i) { return i; })) : [],
        q: null, lo: false, chon: -1, khoa: false, cho: false, doan: false, doanKq: null, moi: -1, ds: [] };
      if (!bi) { ketThuc(); return; }
      KHOBAU.cau();
    },
    cau: function () {
      var g = S.cur.g;
      g.q = cauTheo(khoMuoi(g.i, g.n), null);
      g.lo = false; g.chon = -1;
      if (!g.q) { KHOBAU.doan(); return; }
      KHOBAU.ve(true);
      if (g.q.tuDoc === 'de') docTrung(g.q.doc);
    },
    o: function (g) {
      return '<div class="kt-kb-khoa" aria-label="Từ khoá bí mật">' + g.bi.zh.split('').map(function (ch, i) {
        var hien = g.mo[i] || g.doanKq !== null;
        return '<span class="kt-kb-o' + (hien ? ' is-mo' : '') + (i === g.moi ? ' is-vua' : '') + '"><b class="zh">' + (hien ? esc(ch) : '?') + '</b></span>';
      }).join('') + '</div>';
    },
    ve: function (moi) {
      var g = S.cur.g, soMo = Object.keys(g.mo).length;
      var dau = '<div class="kt-kb-dau"><span class="kt-kb-ruong" aria-hidden="true">' + hinh(g.doanKq ? 'chest-open' : 'chest-closed') + '</span><div>' +
        '<p class="kt-kb-tit">Từ khoá bí mật — ' + g.bi.zh.length + ' chữ</p>' + KHOBAU.o(g) +
        '<p class="kt-kb-tt">Đã lật <b>' + soMo + '</b>/' + g.bi.zh.length + ' chữ · câu ' + Math.min(g.i + 1, g.n) + '/' + g.n + '</p></div></div>';
      var than;
      if (g.doan) {
        than = '<div class="kt-cau kt-kho3' + (moi ? ' is-moi' : '') + '"><div class="kt-cau-hd"><span class="kt-cau-loai">🗝️ Giải từ khoá</span></div>' +
          '<p class="kt-cau-lenh">Em đọc to từ khoá bí mật và nói nghĩa tiếng Việt</p>' +
          (g.doanKq !== null || g.lo ? '<div class="kt-dap"><p class="kt-dap-nhan">Đáp án</p><p class="kt-dap-zh zh">' + esc(g.bi.zh) + '</p>' +
            (g.bi.vn ? '<p class="kt-dap-vn">' + esc(g.bi.vn) + '</p>' : '') + '</div>' : '') + '</div>' +
          (g.doanKq === null ? thanhCham(g, 'thang') : '');
      } else {
        than = htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa, nhan: 'Câu ' + (g.i + 1) + '/' + g.n }) + thanhCham(g, 'thang');
      }
      man.innerHTML = khung('kb', '<div class="kt-kb' + (g.doan ? ' is-doan' : '') + '">' + dau + '<div class="kt-dang-the">' + than + '</div></div>',
        'Đúng: <b>' + g.dung + '</b>/' + g.i);
      phimTat();
    },
    doan: function () {
      var g = S.cur.g;
      if (g.doan || g.cho) return;
      g.doan = true; g.lo = false; g.q = null;
      sndMo();
      KHOBAU.ve(true);
    },
    cham: function (v) {
      var g = S.cur.g;
      if (g.khoa || g.cho) return;
      var dung = v >= 1;
      if (g.doan) {
        g.doanKq = dung;
        g.lo = true;
        if (dung) sndKen(); else sndSai();
        docTrung(g.bi.zh);
        KHOBAU.ve();
        sau(1600, ketThuc);
        return;
      }
      if (!g.q) return;
      var daLo = g.lo;
      g.ds.push({ q: g.q, dung: dung });
      if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      g.moi = -1;
      if (dung) {
        g.dung++;
        var i = g.conAn.shift();
        if (i != null) { g.mo[i] = 1; g.moi = i; }
        sndXong();
      } else sndSai();
      g.i++;
      var xong = g.i >= g.n;
      sauCham(g, daLo, function () { if (xong) KHOBAU.doan(); else KHOBAU.cau(); }, xong ? 'Giải từ khoá' : 'Câu tiếp');
    },
    ket: function () {
      var g = S.cur.g;
      if (!g.bi) return { diem: 0, ct: '<p class="kt-kq-cong">Bài chưa có câu để làm từ khoá.</p>' };
      var d = Math.round(7 * g.dung / g.n + (g.doanKq ? 3 : 0));
      var ct = '<p class="kt-kq-cong">Từ khoá: <b class="zh">' + esc(g.bi.zh) + '</b>' + (g.bi.vn ? ' — ' + esc(g.bi.vn) : '') +
        ' · ' + (g.doanKq ? '💎 Giải đúng (+3)' : g.doanKq === false ? 'Chưa giải được' : 'Chưa giải') + '</p>' +
        '<ul class="kt-kq-ds">' + g.ds.map(function (x, i) {
          return '<li><span>Câu ' + (i + 1) + ' · ' + esc(x.q.tieuDe) + '</span><b>' + (x.dung ? '✓ lật 1 chữ' : '✗') + '</b></li>';
        }).join('') + '</ul><p class="kt-kq-cong">Đúng ' + g.dung + '/' + g.n + ' câu (7 điểm) + giải từ khoá (3 điểm)</p>';
      return { diem: d, ct: ct };
    },
    phim: function (e, k, g) {
      if (g.doan) {
        if (g.doanKq !== null) return true;
        if (e.key === 'Enter') { g.lo = true; KHOBAU.ve(); return true; }
        if (e.key === 'ArrowRight') { KHOBAU.cham(1); return true; }
        if (e.key === 'ArrowLeft') { KHOBAU.cham(0); return true; }
        return false;
      }
      return phimCau(e, k, g, function (v) { KHOBAU.cham(v); }, false);
    }
  };

  /* =================== TRO 9: LAT THE GHEP DOI (2026-12-09) =================== */
  // N cap the: chu Han <-> nghia. Moi lan lat 2 the; trung cap thi giu mo (may doc to tu do), khong trung thi up lai.
  // Lat sai qua so lan cho phep (N + 2) thi het luot. May tu cham — khong can thay/co bam dung/sai.
  var LAT = {
    bat: function () {
      var P = S.P, ds = [], thayZh = {}, thayVn = {};
      while (ds.length < SO_CAU) {
        var con = P.vocab.filter(function (v) { return !thayZh[v.zh] && !thayVn[v.vn]; });
        var y = con.length ? chonMuc([con], 'noi', S.nho) : null;
        if (!y) break;
        thayZh[y.zh] = 1; thayVn[y.vn] = 1; ds.push(y);
      }
      var the = [];
      ds.forEach(function (v, i) { the.push({ cap: i, zh: true, t: v.zh }); the.push({ cap: i, zh: false, t: v.vn }); });
      S.cur.g = { tu: ds, the: tron(the), mo: [], xong: {}, soXong: 0, sai: 0, toiDa: ds.length + 8, het: false, khoa: false, cho: false, q: null };
      LAT.ve();
    },
    ve: function () {
      var g = S.cur.g, n = g.the.length;
      var cot = n > 12 ? 5 : 4, hang = Math.ceil(n / cot);
      var luoi = '<div class="kt-lat-luoi" style="--cot:' + cot + ';--hang:' + hang + '">' + g.the.map(function (t, i) {
        var lo = g.mo.indexOf(i) >= 0 || g.xong[t.cap];
        var cls = 'kt-lat-the' + (lo ? ' is-lo' : '') + (g.xong[t.cap] ? ' is-xong' : '') + (g.khoa && g.mo.indexOf(i) >= 0 && !g.xong[t.cap] ? ' is-sai' : '');
        return '<button type="button" class="' + cls + '" data-k="latThe" data-v="' + i + '"' + (lo || g.khoa || g.het ? ' disabled' : '') +
          (g.xong[t.cap] ? ' style="--m:' + MAU_NOI[t.cap % 4] + '"' : '') + '>' +
          (lo ? '<span class="kt-lat-mat' + (t.zh ? ' zh' : '') + coDai(t.t, t.zh) + '">' + esc(t.t) + '</span>'
              : '<span class="kt-lat-lung">' + hinh('card-back') + '<b>' + (i + 1) + '</b></span>') +
          '</button>';
      }).join('') + '</div>';
      var con = g.toiDa - g.sai;
      var ben = '<div class="kt-min-ben">' +
        '<p class="kt-min-tt">Đã ghép <b>' + g.soXong + '</b>/' + g.tu.length + ' cặp</p>' +
        '<p class="kt-lat-con' + (con <= 2 ? ' is-it' : '') + '">Còn <b>' + Math.max(0, con) + '</b> lần lật sai</p>' +
        (!g.het ? '<p class="kt-hop-moi">' + (g.mo.length === 1 ? 'Lật thêm 1 thẻ nữa!' : 'Chọn 2 thẻ để lật') + '<br><small>Em nói số thẻ, thầy/cô bấm</small></p>' : '') +
        '<p class="kt-quay-luat">Mỗi lần lật 2 thẻ. Chữ Hán ghép đúng với nghĩa thì 2 thẻ được giữ lại, em đọc to từ đó. Không khớp thì thẻ úp lại — nhớ vị trí nhé!</p></div>';
      man.innerHTML = khung('lat', '<div class="kt-lat">' + luoi + ben + '</div>',
        'Ghép <b>' + g.soXong + '</b>/' + g.tu.length + ' · lật sai <b>' + g.sai + '</b>/' + g.toiDa);
      phimTat();
    },
    lat: function (i) {
      var g = S.cur.g, t = g.the[i];
      if (!t || g.het || g.khoa || g.xong[t.cap] || g.mo.indexOf(i) >= 0 || g.mo.length >= 2) return;
      g.mo.push(i);
      sndLat();
      if (t.zh) docTrung(t.t);
      if (g.mo.length < 2) { LAT.ve(); return; }
      var a = g.the[g.mo[0]], b = g.the[g.mo[1]];
      if (a.cap === b.cap) {
        g.xong[a.cap] = 1; g.soXong++; g.mo = [];
        sndDung();
        sau(500, function () { docTrung(g.tu[a.cap].zh); });
        if (g.soXong >= g.tu.length) { g.het = true; LAT.ve(); sndKen(); sau(1300, ketThuc); return; }
        LAT.ve();
      } else {
        g.sai++; g.khoa = true;
        sndSai();
        LAT.ve();
        sau(1400, function () {
          g.mo = []; g.khoa = false;
          if (g.sai >= g.toiDa) { g.het = true; LAT.ve(); sau(600, ketThuc); } else LAT.ve();
        });
      }
    },
    ket: function () {
      var g = S.cur.g;
      var d = Math.round(10 * g.soXong / Math.max(1, g.tu.length));
      var ct = '<p class="kt-kq-cong">' + (g.soXong >= g.tu.length ? '🃏 Ghép hết ' : '🃏 Ghép được ') + '<b>' + g.soXong + '</b>/' + g.tu.length + ' cặp · lật sai ' + g.sai + ' lần</p>' +
        '<ul class="kt-kq-ds">' + g.tu.map(function (v, i) {
          return '<li><span><span class="zh">' + esc(v.zh) + '</span> — ' + esc(v.vn) + '</span><b>' + (g.xong[i] ? '✓ Ghép được' : '—') + '</b></li>';
        }).join('') + '</ul>';
      return { diem: d, ct: ct };
    },
    phim: function () { return false; }
  };

  /* =================== TRO 10: PHI TIEU (2026-12-09) =================== */
  // Em tu chon vong truoc khi nem: ngoai (de, 1 diem) · giua (vua, 2) · hong tam (kho, 3). Tra loi dung = phi tieu cam vao vong do.
  // Diem 10 khi tong = 2 x so phi tieu (vd. 4 phi tieu toan vong giua dung) — khuyen khich thu cau kho hon.
  var VONG_TIEU = [
    { kho: 1, diem: 1, ten: 'Vòng ngoài', sp: 'candy', r0: 96, r1: 140 },
    { kho: 2, diem: 2, ten: 'Vòng giữa', sp: 'clover', r0: 48, r1: 92 },
    { kho: 3, diem: 3, ten: 'Hồng tâm', sp: 'chili', r0: 0, r1: 42 }
  ];
  var TIEU = {
    bat: function () {
      S.cur.g = { so: SO_CAU, con: SO_CAU, diem: 0, dang: -1, q: null, lo: false, chon: -1, khoa: false, cho: false, het: false, ds: [], phi: [] };
      TIEU.ve();
    },
    ve: function (moi) {
      var g = S.cur.g;
      var bia = '<svg class="kt-tieu-bia" viewBox="-150 -150 300 300" aria-hidden="true">' +
        '<circle r="146" fill="#2b1d3a"/>' +
        '<circle r="140" fill="#fff3dc" stroke="#2b1d3a" stroke-width="4"/>' +
        '<circle r="118" fill="none" stroke="#e9a23b" stroke-width="8" stroke-dasharray="14 10"/>' +
        '<circle r="92" fill="#9fd27a" stroke="#2b1d3a" stroke-width="4"/>' +
        '<circle r="70" fill="none" stroke="#5ea84a" stroke-width="6" stroke-dasharray="10 8"/>' +
        '<circle r="42" fill="#e63946" stroke="#2b1d3a" stroke-width="4"/>' +
        '<circle r="16" fill="#ffd23f" stroke="#2b1d3a" stroke-width="3"/>';
      g.phi.forEach(function (p) {
        if (p.vong < 0) return;
        var x = Math.cos(p.goc) * p.r, y = Math.sin(p.goc) * p.r;
        bia += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(-35)">' +
          '<line x1="0" y1="0" x2="0" y2="-46" stroke="#2b1d3a" stroke-width="6" stroke-linecap="round"/>' +
          '<line x1="0" y1="0" x2="0" y2="-44" stroke="#c9d3e0" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M0 -40 L-11 -58 L0 -52 L11 -58Z" fill="' + (p.vong === 2 ? '#ffd23f' : p.vong === 1 ? '#4361ee' : '#e85d9e') + '" stroke="#2b1d3a" stroke-width="2.5" stroke-linejoin="round"/>' +
          '<circle r="4" fill="#2b1d3a"/></g>';
      });
      bia += '</svg>';
      var nut = '<div class="kt-tieu-chon">' + VONG_TIEU.map(function (v, i) {
        return '<button type="button" class="kt-tieu-nut v' + i + '" data-k="tieuVong" data-v="' + i + '"' + (g.dang >= 0 || g.khoa || g.het ? ' disabled' : '') + '>' +
          hinh(v.sp) + '<b>' + v.ten + '</b><small>' + saoKho(v.kho) + ' · ' + v.diem + ' điểm</small><kbd>' + (i + 1) + '</kbd></button>';
      }).join('') + '</div>';
      var tieu = '';
      for (var t = 0; t < g.so; t++) {
        var p = g.phi[t];
        tieu += '<span class="kt-tieu-mui' + (p ? (p.vong < 0 ? ' is-truot' : ' is-trung') : '') + '" title="' + (p ? (p.vong < 0 ? 'Trượt' : 'Trúng') : 'Chưa ném') + '">🎯</span>';
      }
      var ben = '<div class="kt-min-ben">' +
        '<p class="kt-tieu-con">' + tieu + '</p>' +
        '<p class="kt-min-tt">Điểm: <b>' + g.diem + '</b> · còn ' + g.con + ' phi tiêu</p>' +
        (g.dang < 0 && !g.het ? '<p class="kt-hop-moi">Em nhắm vòng nào?<br><small>Bấm vòng hoặc gõ 1 / 2 / 3</small></p>' : '') + nut +
        '<p class="kt-quay-luat">Vòng càng nhỏ câu càng khó, điểm càng cao. Trả lời đúng: phi tiêu cắm vào vòng. Sai: phi tiêu trượt ra ngoài.</p></div>';
      var cau = '';
      if (g.dang >= 0) {
        cau = '<div class="kt-boc-cau"><div class="kt-boc-the"><p class="kt-boc-nhan">🎯 ' + VONG_TIEU[g.dang].ten + ' · ' + VONG_TIEU[g.dang].diem + ' điểm</p>' +
          htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa }) + thanhCham(g, 'thang') + '</div></div>';
      }
      man.innerHTML = khung('tieu', '<div class="kt-tieu"><div class="kt-tieu-trai">' + bia + '</div>' + ben + '</div>' + cau,
        'Điểm <b>' + g.diem + '</b> · phi tiêu <b>' + (g.so - g.con) + '</b>/' + g.so);
      cuonCham('.kt-boc-cau', g);
      phimTat();
    },
    nem: function (v) {
      var g = S.cur.g;
      if (g.het || g.dang >= 0 || g.khoa || g.con <= 0 || !VONG_TIEU[v]) return;
      var q = cauTheo(VONG_TIEU[v].kho, null);
      if (!q) return;
      g.dang = v; g.q = q; g.lo = false; g.chon = -1;
      sndLat();
      TIEU.ve(true);
      if (q.tuDoc === 'de') sau(400, function () { docTrung(q.doc); });
    },
    cham: function (v) {
      var g = S.cur.g;
      if (g.dang < 0 || g.khoa || g.cho) return;
      var daLo = g.lo, dung = v >= 1, vg = VONG_TIEU[g.dang];
      g.ds.push({ q: g.q, dung: dung, vong: g.dang });
      if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      g.con--;
      if (dung) {
        g.diem += vg.diem;
        g.phi.push({ vong: g.dang, goc: Math.random() * Math.PI * 2, r: vg.r0 + 6 + Math.random() * (vg.r1 - vg.r0 - 12) });
        sndDung();
      } else { g.phi.push({ vong: -1 }); noise(0.3, 0.2, 0, 500); sndSai(); }
      var xong = g.con <= 0;
      sauCham(g, daLo, function () {
        g.dang = -1; g.q = null; g.lo = false; g.chon = -1;
        if (xong) { g.het = true; TIEU.ve(); sau(800, ketThuc); } else TIEU.ve();
      }, xong ? 'Xem kết quả' : 'Ném tiếp');
    },
    ket: function () {
      var g = S.cur.g;
      var d = Math.min(10, Math.round(10 * g.diem / (2 * g.so)));
      var ct = '<p class="kt-kq-cong">🎯 ' + g.diem + ' điểm từ ' + g.so + ' phi tiêu · trúng ' + g.ds.filter(function (x) { return x.dung; }).length + '</p>' +
        '<ul class="kt-kq-ds">' + g.ds.map(function (x) {
          return '<li><span>' + VONG_TIEU[x.vong].ten + ' · ' + esc(x.q.tieuDe) + '</span><b>' + (x.dung ? '🎯 +' + VONG_TIEU[x.vong].diem : '✗ Trượt') + '</b></li>';
        }).join('') + '</ul>';
      return { diem: d, ct: ct };
    },
    phim: function (e, k, g) {
      if (g.dang < 0) {
        if (k === '1' || k === '2' || k === '3') { TIEU.nem(+k - 1); return true; }
        return false;
      }
      return phimCau(e, k, g, function (v) { TIEU.cham(v); }, false);
    }
  };

  /* =================== TRO 11: DUONG VE DICH (2026-12-09) =================== */
  // Duong ziczac (so luot x 2 + 2 o). Gieo xuc xac 1–3 -> cau hoi cua o dinh toi (kho dan ve dich); dung moi duoc di.
  // O ⭐: dung thi di them 1 o. Het luot hoac ve dich thi xong; diem theo quang duong.
  var CO = {
    bat: function () {
      var n = SO_CAU * 2 + 2, o = [], i;
      for (i = 0; i < n; i++) o.push({ kho: i === 0 ? 0 : Math.min(3, 1 + Math.floor((i - 1) * 3 / (n - 2))), sao: false });
      // 2 o sao: mot o nua dau, mot o nua sau duong (khong nam sat nhau)
      var giua = Math.floor(n / 2);
      o[2 + Math.floor(Math.random() * (giua - 2))].sao = true;
      o[giua + Math.floor(Math.random() * (n - 1 - giua))].sao = true;
      S.cur.g = { o: o, n: n, vt: 0, con: SO_CAU, luot: SO_CAU, xx: 0, mat: 1, toi: -1, quay: false,
        dang: false, q: null, lo: false, chon: -1, khoa: false, cho: false, het: false, ds: [] };
      CO.ve();
    },
    ve: function (moi) {
      var g = S.cur.g, cot = Math.ceil(g.n / 2);
      var bai = '<div class="kt-co-bai" style="--cot:' + cot + '">';
      g.o.forEach(function (x, i) {
        var hang = i < cot ? 2 : 1, c = i < cot ? i + 1 : cot - (i - cot);
        var cls = 'kt-co-o k' + x.kho + (i === g.vt ? ' is-dang' : '') + (i < g.vt ? ' is-qua' : '') + (g.dang && i === g.toi ? ' is-toi' : '') + (x.sao ? ' is-sao' : '');
        var noi = i === 0 ? '<b class="kt-co-nhan">Xuất phát</b>' : i === g.n - 1 ? hinh('goal') + '<b class="kt-co-nhan">Đích</b>' :
          '<span class="kt-co-so">' + i + '</span>' + hinh(x.kho === 1 ? 'candy' : x.kho === 2 ? 'clover' : 'chili') + (x.sao ? '<span class="kt-co-sao">⭐</span>' : '');
        bai += '<div class="' + cls + '" style="grid-row:' + hang + ';grid-column:' + c + '">' + noi + (i === g.vt ? '<span class="kt-co-quan">' + hinh('kid') + '</span>' : '') + '</div>';
      });
      bai += '</div>';
      var cham = '';
      for (var d = 0; d < 9; d++) {
        var co = g.mat === 1 ? d === 4 : g.mat === 2 ? d === 0 || d === 8 : d === 0 || d === 4 || d === 8;
        cham += '<i' + (co ? ' class="is-co"' : '') + '></i>';
      }
      var ben = '<div class="kt-min-ben">' +
        '<div class="kt-co-xx' + (g.quay ? ' is-quay' : '') + '" aria-label="Xúc xắc: ' + g.mat + '">' + cham + '</div>' +
        '<p class="kt-min-tt">Còn <b>' + g.con + '</b>/' + g.luot + ' lượt · đã đi ' + g.vt + '/' + (g.n - 1) + ' ô</p>' +
        (!g.dang && !g.het ? '<button type="button" class="kt-go kt-go-sm" data-k="coGieo"' + (g.quay || g.khoa ? ' disabled' : '') + '>' +
          (g.vt >= g.n - 1 ? '⭐ Câu thưởng' : '🎲 Gieo xúc xắc') + ' <kbd>Space</kbd></button>' : '') +
        '<p class="kt-quay-luat">10 lượt, mỗi câu đúng 1 điểm. Xúc xắc 1–3: trả lời câu ở ô định tới — đúng thì đi, sai thì đứng yên. ' + hinh('candy') + ' dễ · ' + hinh('clover') + ' vừa · ' + hinh('chili') + ' khó. Ô ⭐: đúng được đi thêm 1 ô.</p></div>';
      var cau = '';
      if (g.dang) {
        cau = '<div class="kt-boc-cau"><div class="kt-boc-the"><p class="kt-boc-nhan">' + (g.xx ? '🎲 ' + g.xx + ' bước → ô ' + (g.toi === g.n - 1 ? 'Đích' : g.toi) + (g.o[g.toi].sao ? ' ⭐' : '') : '🏁 Đã về đích · ⭐ câu thưởng') +
          ' · lượt ' + (g.luot - g.con + 1) + '/' + g.luot + '</p>' +
          htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa }) + thanhCham(g, 'thang') + '</div></div>';
      }
      man.innerHTML = khung('co', '<div class="kt-co">' + bai + ben + '</div>' + cau,
        'Ô <b>' + g.vt + '</b>/' + (g.n - 1) + ' · còn <b>' + g.con + '</b> lượt');
      cuonCham('.kt-boc-cau', g);
      phimTat();
    },
    gieo: function () {
      var g = S.cur.g;
      if (g.het || g.dang || g.quay || g.khoa || g.con <= 0) return;
      g.quay = true;
      var lan = 0;
      (function lac() {
        g.mat = 1 + Math.floor(Math.random() * 3);
        tone(500 + Math.random() * 400, 0.04, 'square', 0.04);
        CO.ve();
        if (++lan < 9) { sau(70 + lan * 12, lac); return; }
        g.quay = false;
        g.xx = g.vt >= g.n - 1 ? 0 : g.mat;
        g.toi = Math.min(g.n - 1, g.vt + g.xx);
        var kho = g.xx ? g.o[g.toi].kho || 3 : 3;
        var q = cauTheo(kho, null);
        if (!q) { CO.ve(); return; }
        g.dang = true; g.q = q; g.lo = false; g.chon = -1;
        sndLat();
        sau(350, function () {
          CO.ve(true);
          if (q.tuDoc === 'de') sau(400, function () { docTrung(q.doc); });
        });
      })();
    },
    cham: function (v) {
      var g = S.cur.g;
      if (!g.dang || g.khoa || g.cho) return;
      var daLo = g.lo, dung = v >= 1, toi = g.toi;
      g.ds.push({ q: g.q, dung: dung, toi: toi, xx: g.xx });
      if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
      g.con--;
      if (dung) { sndDung(); } else sndSai();
      sauCham(g, daLo, function () {
        g.dang = false; g.q = null; g.lo = false; g.chon = -1;
        if (dung) { g.vt = toi; if (g.o[toi].sao && g.vt < g.n - 1) { g.vt++; sndXong(); } }
        var xong = g.con <= 0;
        if (dung && toi === g.n - 1 && !g.daDich) { g.daDich = true; sndKen(); }
        if (xong) { g.het = true; CO.ve(); sau(900, ketThuc); } else CO.ve();
      }, g.con <= 0 ? 'Xem kết quả' : !g.xx ? 'Lượt sau' : dung ? 'Đi tới ô ' + (toi === g.n - 1 ? 'Đích' : toi) : 'Đứng yên — lượt sau');
    },
    ket: function () {
      var g = S.cur.g;
      var dung = g.ds.filter(function (x) { return x.dung; }).length;
      var d = Math.round(10 * dung / g.luot);
      var ct = '<p class="kt-kq-cong">' + (g.vt >= g.n - 1 ? '🏁 Về đích' : '🎲 Đi được ' + g.vt + '/' + (g.n - 1) + ' ô') + ' · đúng ' + dung + '/' + g.luot + ' câu</p>' +
        '<ul class="kt-kq-ds">' + g.ds.map(function (x) {
          return '<li><span>🎲 ' + x.xx + ' · ' + esc(x.q.tieuDe) + '</span><b>' + (x.dung ? '✓ Đi tới ô ' + x.toi : '✗ Đứng yên') + '</b></li>';
        }).join('') + '</ul>';
      return { diem: d, ct: ct };
    },
    phim: function (e, k, g) {
      if (!g.dang) {
        if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { CO.gieo(); return true; }
        return false;
      }
      return phimCau(e, k, g, function (v) { CO.cham(v); }, false);
    }
  };

  /* =================== TRO 12–14: CHUOI IT NHAT 10 CAU (2026-12-09) ===================
     Co giao: moi luot goi hoc sinh phai tra loi it nhat 10 cau. Ba tro dung chung mot "may chuoi":
     tron du dang cau cua bai (chonLoai can bang so lan moi dang), de truoc kho sau (khoMuoi: 20% de · 30% vua · 50% kho — 2026-12-11),
     trong mot luot khong hoi lai cung mot tu / cau (ke ca o dang khac). Diem = so cau dung quy ra thang 10. */
  function idCau(q) { return q.key.slice(q.key.indexOf('|') + 1); }
  function cauLuot(g) {
    var kho = khoMuoi(g.i, g.n);
    var thu = [kho, kho, kho, 2, 1, 3], q = null;
    for (var t = 0; t < thu.length; t++) {
      var c = cauTheo(thu[t], null);
      if (!c) continue;
      q = c;
      // 3 lan dau: bo qua neu trung dang voi cau truoc (cho cau ke tiep khac kieu, vui hon)
      if (!g.daId[idCau(c)] && (t >= 3 || c.loai !== g.loaiTruoc)) break;
    }
    if (q) { g.daId[idCau(q)] = 1; g.loaiTruoc = q.loai; }
    return q;
  }
  function taoChuoi(cfg) {
    var G = {
      chuoi: true,
      bat: function () {
        S.cur.g = { n: SO_CAU, i: 0, kq: [], ds: [], daId: {}, q: null, lo: false, chon: -1, khoa: false, cho: false, het: false,
          lien: 0, lienMax: 0, pos: 0, hetGio: false, dem: 0 };
        G.cau();
      },
      cau: function () {
        var g = S.cur.g;
        g.q = cauLuot(g);
        g.lo = false; g.chon = -1; g.hetGio = false;
        if (!g.q) { g.n = g.i; ketThuc(); return; }
        G.ve(true);
        if (g.q.tuDoc === 'de') sau(400, function () { docTrung(g.q.doc); });
        if (cfg.batDem) cfg.batDem(g, G);
      },
      ve: function (moi) {
        var g = S.cur.g;
        var cau = htmlCau(g.q, { lo: g.lo, chon: g.chon, moi: moi, khoa: g.khoa, nhan: 'Câu ' + (g.i + 1) + '/' + g.n }) +
          thanhCham(g, cfg.coNua ? 'hop' : 'thang');
        man.innerHTML = khung(cfg.id, '<div class="kt-chuoi"><div class="kt-chuoi-canh">' + cfg.canh(g) + '</div>' +
          '<div class="kt-dang-the">' + cau + '</div></div>', cfg.tt(g));
        cuonCham('.kt-chuoi', g);
        phimTat();
      },
      cham: function (v) {
        var g = S.cur.g;
        if (!g.q || g.khoa || g.cho || g.het) return;
        if (g.dem) { clearInterval(g.dem); g.dem = 0; }
        var daLo = g.lo;
        g.kq[g.i] = v;
        g.ds.push({ q: g.q, v: v, hetGio: g.hetGio });
        if (v >= 1) { g.lien++; g.lienMax = Math.max(g.lienMax, g.lien); sndDung(); } else { g.lien = 0; sndSai(); }
        if (!g.lo) { g.lo = true; if (g.q.tuDoc === 'dap') docTrung(g.q.doc); }
        if (cfg.sauCham) cfg.sauCham(g, v);
        var xong = g.i + 1 >= g.n;
        sauCham(g, daLo, function () {
          if (xong) { g.het = true; ketThuc(); } else { g.i++; G.cau(); }
        }, xong ? 'Xem kết quả' : 'Câu tiếp theo');
      },
      tong: function (g) { var t = 0; g.kq.forEach(function (x) { t += x || 0; }); return t; },
      ket: function () {
        var g = S.cur.g, t = G.tong(g);
        var ct = '<p class="kt-kq-cong">' + cfg.ketDong(g, t) + '</p>' +
          '<ul class="kt-kq-ds">' + g.ds.map(function (x, i) {
            return '<li><span>' + (i + 1) + '. ' + esc(x.q.tieuDe) + '</span><b>' +
              (x.v >= 1 ? '✓ Đúng' : x.v > 0 ? '½ Gần đúng' : x.hetGio ? '⏰ Hết giờ' : '✗ Sai') + '</b></li>';
          }).join('') + '</ul>';
        return { diem: Math.round(10 * t / Math.max(1, g.n)), ct: ct };
      },
      phim: function (e, k, g) { return phimCau(e, k, g, function (v) { G.cham(v); }, cfg.coNua); }
    };
    return G;
  }
  function soDung(g) { var t = 0; g.kq.forEach(function (x) { t += x || 0; }); return soDiem(t); }

  // 12. Doan tau: moi toa mot cau — dung thi toa duoc chat hang (keo / co ba la / ot theo do kho)
  var TAU = taoChuoi({
    id: 'tau', coNua: true,
    canh: function (g) {
      var h = '<div class="kt-tau" style="--n:' + g.n + '">' +
        '<span class="kt-tau-dau" aria-hidden="true"><svg viewBox="0 0 90 64"><rect x="30" y="8" width="16" height="14" rx="3" fill="#3a3150" stroke="#2b1d3a" stroke-width="3"/>' +
        '<path d="M26 8 h24" stroke="#2b1d3a" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="8" y="20" width="56" height="30" rx="8" fill="#e63946" stroke="#2b1d3a" stroke-width="3"/>' +
        '<rect x="44" y="6" width="34" height="44" rx="6" fill="#e63946" stroke="#2b1d3a" stroke-width="3"/>' +
        '<rect x="50" y="12" width="22" height="16" rx="3" fill="#bfe3ff" stroke="#2b1d3a" stroke-width="2.5"/>' +
        '<path d="M8 44 L0 52 H16Z" fill="#ffd23f" stroke="#2b1d3a" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<circle cx="22" cy="52" r="8" fill="#3a3150" stroke="#2b1d3a" stroke-width="3"/><circle cx="60" cy="52" r="8" fill="#3a3150" stroke="#2b1d3a" stroke-width="3"/>' +
        '<circle cx="22" cy="52" r="2.5" fill="#ffd23f"/><circle cx="60" cy="52" r="2.5" fill="#ffd23f"/></svg></span>';
      for (var i = 0; i < g.n; i++) {
        var k = g.kq[i], x = g.ds[i];
        var cls = k == null ? (i === g.i ? ' is-dang' : '') : k >= 1 ? ' is-dung' : k > 0 ? ' is-nua' : ' is-sai';
        var hang = k != null && k > 0 ? hinh(['candy', 'clover', 'chili'][(x.q.kho || 1) - 1]) : k != null ? '<i>✗</i>' : '<b>' + (i + 1) + '</b>';
        h += '<span class="kt-tau-toa' + cls + '">' + hang + '</span>';
      }
      return h + '</div><p class="kt-chuoi-tt">Đã chất hàng <b>' + soDung(g) + '</b>/' + g.n + ' toa' +
        (g.lien >= 3 ? ' · 🔥 ' + g.lien + ' câu đúng liền' : '') + '</p>';
    },
    tt: function (g) { return 'Toa <b>' + Math.min(g.i + 1, g.n) + '</b>/' + g.n + ' · đúng <b>' + soDung(g) + '</b>'; },
    ketDong: function (g, t) { return '🚂 Chất hàng ' + soDiem(t) + '/' + g.n + ' toa · đúng liền dài nhất ' + g.lienMax + ' câu'; }
  });

  // 13. Keo co voi Rong con: dung keo day ve phia em, sai thi Rong con keo lai; ½ dung yen
  var RONG_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M18 16 L22 4 L28 14 L33 2 L38 14 L44 4 L47 17Z" fill="#ffd23f" stroke="#2b1d3a" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<ellipse cx="32" cy="38" rx="24" ry="22" fill="#5ec27a" stroke="#2b1d3a" stroke-width="3"/>' +
    '<ellipse cx="32" cy="46" rx="14" ry="10" fill="#c9f0b8"/>' +
    '<circle cx="23" cy="32" r="6" fill="#fff8ec" stroke="#2b1d3a" stroke-width="2"/><circle cx="41" cy="32" r="6" fill="#fff8ec" stroke="#2b1d3a" stroke-width="2"/>' +
    '<circle cx="21.5" cy="33" r="2.8" fill="#2b1d3a"/><circle cx="39.5" cy="33" r="2.8" fill="#2b1d3a"/>' +
    '<path d="M25 44 Q32 50 39 44" fill="#e63946" stroke="#2b1d3a" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M28 45.5 l1.5 2.5 l1.5 -2.3 M33 45.8 l1.5 2.4 l1.5 -2.6" fill="#fff" stroke="#2b1d3a" stroke-width="1"/>' +
    '<ellipse cx="15" cy="42" rx="3" ry="1.8" fill="#ff8fa3" opacity=".9"/><ellipse cx="49" cy="42" rx="3" ry="1.8" fill="#ff8fa3" opacity=".9"/></svg>';
  var KEO = taoChuoi({
    id: 'keo', coNua: true,
    sauCham: function (g, v) { g.pos += v >= 1 ? 1 : v > 0 ? 0 : -1; },
    canh: function (g) {
      var p = Math.max(-5, Math.min(5, g.pos));
      var nhan = g.pos > 0 ? 'Em đang dẫn <b>+' + g.pos + '</b>' : g.pos < 0 ? 'Rồng con đang dẫn <b>+' + (-g.pos) + '</b>' : 'Đang <b>hoà</b>';
      return '<div class="kt-keo' + (g.pos > 0 ? ' is-em' : g.pos < 0 ? ' is-may' : '') + '">' +
        '<span class="kt-keo-ben">' + hinh('kid') + '<b>Em</b></span>' +
        '<div class="kt-keo-san"><span class="kt-keo-vach" aria-hidden="true"></span>' +
          '<span class="kt-keo-day" style="--x:' + (-p * 8) + '%" aria-hidden="true"><i class="kt-keo-co">🚩</i></span></div>' +
        '<span class="kt-keo-ben is-may">' + RONG_SVG + '<b>Rồng con</b></span></div>' +
        '<p class="kt-chuoi-tt">' + nhan + ' · đúng ' + soDung(g) + '/' + g.n + '</p>';
    },
    tt: function (g) { return 'Câu <b>' + Math.min(g.i + 1, g.n) + '</b>/' + g.n + ' · ' + (g.pos > 0 ? 'em +' + g.pos : g.pos < 0 ? 'Rồng con +' + (-g.pos) : 'hoà'); },
    ketDong: function (g, t) {
      return (g.pos > 0 ? '🏆 Em kéo thắng Rồng con' : g.pos < 0 ? '🐲 Rồng con thắng lần này' : '🤝 Hai bên hoà') + ' · đúng ' + soDiem(t) + '/' + g.n + ' câu';
    }
  });

  // 14. Nhanh tay: moi cau co dong ho cat dem nguoc — het gio tinh sai (thay/co bam ✓ truoc khi het gio)
  var TOC = taoChuoi({
    id: 'toc', coNua: false,
    batDem: function (g, G) {
      var tong = S.tocGiay * 1000 + (g.q.tuDoc === 'de' ? 1500 : 0), han = Date.now() + tong, bip = 4;
      g.tongMs = tong;
      g.dem = setInterval(function () {
        if (S.cur.g !== g || g.lo || g.cho || g.khoa || g.het) { clearInterval(g.dem); g.dem = 0; return; }
        var con = han - Date.now(), el = man.querySelector('.kt-toc-dem');
        if (el) {
          el.style.setProperty('--p', Math.max(0, con / tong).toFixed(3));
          el.classList.toggle('is-gap', con < 4000);
          el.querySelector('b').textContent = Math.max(0, Math.ceil(con / 1000)) + ' giây';
        }
        if (con < bip * 1000 && con > 0) { bip--; tone(880, 0.07, 'square', 0.05); }
        if (con <= 0) { clearInterval(g.dem); g.dem = 0; g.hetGio = true; G.cham(0); }
      }, 150);
      S.dk.push(g.dem);
    },
    canh: function (g) {
      var o = '';
      for (var i = 0; i < g.n; i++) {
        var k = g.kq[i];
        o += '<span class="kt-dang-o' + (k == null ? (i === g.i ? ' is-dang' : '') : k >= 1 ? ' is-dung' : ' is-sai') + '">' +
          (k == null ? i + 1 : k >= 1 ? '✓' : '✗') + '</span>';
      }
      var cho = g.lo || g.cho || g.khoa;
      return '<div class="kt-toc"><div class="kt-dang-dong">' + o + '</div>' +
        '<div class="kt-toc-dem' + (cho ? ' is-dung-lai' : '') + '" style="--p:' + (cho ? 0 : 1) + '"><span class="kt-toc-cat" aria-hidden="true">⏳</span>' +
        '<span class="kt-toc-ray"><i></i></span><b>' + (cho ? (g.hetGio ? 'Hết giờ!' : 'Đã dừng') : S.tocGiay + ' giây') + '</b></div>' +
        (g.lien >= 2 ? '<span class="kt-toc-lien">🔥 ' + g.lien + ' câu đúng liền</span>' : '') + '</div>';
    },
    tt: function (g) { return 'Câu <b>' + Math.min(g.i + 1, g.n) + '</b>/' + g.n + ' · đúng <b>' + soDung(g) + '</b>'; },
    ketDong: function (g, t) {
      var het = g.ds.filter(function (x) { return x.hetGio; }).length;
      return '⏳ Đúng ' + soDiem(t) + '/' + g.n + ' câu · đúng liền dài nhất ' + g.lienMax + (het ? ' · hết giờ ' + het + ' câu' : '');
    }
  });

  // 15. Dat cuoc ngoi sao (2026-12-27, co giao: 'soi dong dau gio + dem thoi gian de phan xa nhanh'):
  // mo man dem 3-2-1, truoc moi cau em chi thay DANG + DO KHO roi tu dat cuoc 1-3 sao (von 5 sao);
  // dat xong cau hien ra cung dong ho dem nguoc — dung: +cuoc (tra loi trong nua dau thoi gian: them ⚡+1),
  // sai / het gio: -cuoc. Diem mieng van theo so cau dung (cong bang); sao + 'doan dung suc minh' de vui va tu danh gia.
  var CUOC_VON = 5;
  var NHAN_CUOC = ['Chưa chắc lắm', 'Khá chắc', 'Chắc chắn!'];
  function chipSao(n) { var s = ''; for (var i = 0; i < n; i++) s += '<i class="kt-cuoc-chip" style="--i:' + i + '">★</i>'; return '<span class="kt-cuoc-chips">' + s + '</span>'; }
  function sndTrong(i) { noise(0.12, 0.22, 0, 160); tone(110 + i * 30, 0.14, 'sine', 0.22, 0, 60); }
  function sndBatDau() { noise(0.18, 0.2, 0, 220); [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.16, 'square', 0.07, 0.05 + i * 0.07); }); }
  function sndNhanh() { [1047, 1319, 1568].forEach(function (f, i) { tone(f, 0.1, 'triangle', 0.14, i * 0.06); }); }
  var CFG_CUOC = {
    id: 'cuoc', coNua: true,
    batDem: function (g, G) {
      if (!g.cuoc) return; // chua dat cuoc: chua chay dong ho
      var tong = S.cuocGiay * 1000 + (g.q.tuDoc === 'de' ? 1500 : 0), bip = 3;
      g.batLuc = Date.now(); g.tongMs = tong; g.tlMs = 0;
      var han = g.batLuc + tong;
      g.dem = setInterval(function () {
        if (S.cur.g !== g || g.het) { clearInterval(g.dem); g.dem = 0; return; }
        if (g.lo || g.cho || g.khoa) { if (!g.tlMs) g.tlMs = Date.now() - g.batLuc; clearInterval(g.dem); g.dem = 0; return; }
        var con = han - Date.now(), el = man.querySelector('.kt-cuoc-dh');
        if (el) {
          el.style.setProperty('--p', Math.max(0, con / tong).toFixed(3));
          el.classList.toggle('is-gap', con < 4000);
          el.classList.toggle('is-nhanh', con > tong / 2);
          el.querySelector('b').textContent = Math.max(0, Math.ceil(con / 1000));
          el.querySelector('small').textContent = con > tong / 2 ? '⚡ nhanh' : 'giây';
        }
        if (con < bip * 1000 && con > 0) { bip--; tone(880, 0.07, 'square', 0.05); }
        if (con <= 0) { clearInterval(g.dem); g.dem = 0; g.hetGio = true; G.cham(0); }
      }, 120);
      S.dk.push(g.dem);
    },
    sauCham: function (g, v) {
      var c = g.cuoc || 1, tl = g.tlMs || (Date.now() - (g.batLuc || Date.now()));
      var nhanh = v >= 1 && !g.hetGio && g.tongMs && tl <= g.tongMs / 2;
      var d = v >= 1 ? c + (nhanh ? 1 : 0) : v > 0 ? 0 : -c;
      g.sao = Math.max(0, g.sao + d);
      g.saoMax = Math.max(g.saoMax, g.sao);
      g.lsCuoc.push({ c: c, d: d, nhanh: nhanh });
      if (nhanh) { g.soNhanh++; sau(250, sndNhanh); }
      if ((c >= 2 && v >= 1) || (c === 1 && v < 1)) g.khop++;
      g.vuaDoi = d; g.vuaNhanh = nhanh;
    },
    canh: function (g) {
      var o = '';
      for (var i = 0; i < g.n; i++) {
        var x = g.lsCuoc[i];
        o += '<span class="kt-dang-o kt-cuoc-o' + (!x ? (i === g.i ? ' is-dang' : '') : x.d > 0 ? ' is-dung' : x.d < 0 ? ' is-sai' : ' is-nua') + '">' +
          (!x ? i + 1 : (x.d > 0 ? '+' : '') + x.d) + '</span>';
      }
      var daCham = g.kq[g.i] != null;
      var bien = g.vuaDoi != null && daCham
        ? '<span class="kt-cuoc-bien ' + (g.vuaDoi > 0 ? 'is-len' : g.vuaDoi < 0 ? 'is-xuong' : '') + '">' + (g.vuaDoi > 0 ? '+' : '') + g.vuaDoi + ' ★' + (g.vuaNhanh ? ' ⚡' : '') + '</span>' : '';
      var dh;
      if (!g.cuoc) dh = '<div class="kt-cuoc-dh is-cho" style="--p:1"><b>' + S.cuocGiay + '</b><small>giây</small></div>';
      else if (daCham || g.lo) dh = '<div class="kt-cuoc-dh is-dung-lai' + (g.hetGio ? ' is-het' : '') + '" style="--p:0"><b>' + (g.hetGio ? '⏰' : daCham ? '✓' : '⏸') + '</b><small>' + (g.hetGio ? 'Hết giờ!' : daCham ? 'Đã chấm' : 'Đã dừng') + '</small></div>';
      else dh = '<div class="kt-cuoc-dh is-nhanh" style="--p:1"><b>' + S.cuocGiay + '</b><small>⚡ nhanh</small></div>';
      return '<div class="kt-cuoc-bang">' +
        '<div class="kt-cuoc-hu"><span class="kt-cuoc-hu-ic" aria-hidden="true">💰</span><span class="kt-cuoc-hu-so"><b class="kt-cuoc-so' + (daCham && g.vuaDoi ? (g.vuaDoi > 0 ? ' is-len' : ' is-xuong') : '') + '">' + g.sao + '</b><small>sao</small></span>' + bien + '</div>' +
        '<div class="kt-cuoc-giua"><div class="kt-dang-dong">' + o + '</div>' +
          '<p class="kt-cuoc-dat">' + (g.cuoc ? 'Đang cược ' + chipSao(g.cuoc) + ' <b>' + g.cuoc + ' sao</b>' : 'Câu <b>' + (g.i + 1) + '</b>/' + g.n + ' · chọn mức cược') +
            (g.lien >= 2 ? ' <span class="kt-cuoc-lua">🔥 ' + g.lien + ' câu đúng liền</span>' : '') + '</p></div>' +
        dh + '</div>';
    },
    tt: function (g) { return 'Câu <b>' + Math.min(g.i + 1, g.n) + '</b>/' + g.n + ' · 💰 <b>' + g.sao + '</b> sao'; },
    ketDong: function (g, t) {
      var phao = '';
      if (g.sao >= CUOC_VON + 5) for (var i = 0; i < 26; i++) phao += '<i style="--x:' + ((i * 37) % 100) + ';--d:' + (i % 7) + ';--m:' + i % 5 + '"></i>';
      return (phao ? '<span class="kt-cuoc-phao" aria-hidden="true">' + phao + '</span>' : '') +
        '<span class="kt-cuoc-kq"><span class="kt-cuoc-kq-so">💰 ' + g.sao + ' sao</span><small>' + (g.sao > CUOC_VON ? 'Lãi ' + (g.sao - CUOC_VON) + ' sao so với lúc đầu!' : g.sao === CUOC_VON ? 'Giữ nguyên ' + CUOC_VON + ' sao' : 'Lúc đầu có ' + CUOC_VON + ' sao') + '</small></span>' +
        'Cao nhất ' + g.saoMax + ' sao · đúng ' + soDiem(t) + '/' + g.n + ' câu' + (g.soNhanh ? ' · ⚡ nhanh tay ' + g.soNhanh + ' lần' : '') +
        '<br><small>🎯 Đoán đúng sức mình ' + g.khop + '/' + g.n + ' câu (cược nhiều mà đúng, hoặc cược ít khi chưa chắc)</small>';
    }
  };
  var CUOC = taoChuoi(CFG_CUOC);
  (function () {
    var batGoc = CUOC.bat, phimGoc = CUOC.phim;
    CUOC.bat = function () {
      batGoc.call(CUOC);
    };
    // thay G.cau: moi cau qua buoc dat cuoc truoc (taoChuoi goi G.cau = CUOC.cau)
    CUOC.cau = function () {
      var g = S.cur.g;
      if (g.sao == null) { g.sao = CUOC_VON; g.saoMax = CUOC_VON; g.lsCuoc = []; g.khop = 0; g.soNhanh = 0; g.cuoc = 0; g.moMan = true; }
      g.q = cauCuoc(g);
      if (g.q) g.loaiTruoc = g.q.loai;
      g.lo = false; g.chon = -1; g.hetGio = false; g.cuoc = 0; g.vuaDoi = null;
      if (!g.q) { g.n = g.i; ketThuc(); return; }
      if (g.moMan) { g.moMan = false; moMan(g); return; }
      veCuoc(g);
    };
    // Doan dang cau moi hap dan: tranh lap lai dang cua cau truoc (do kho chenh toi da 1 bac so voi lo trinh)
    function cauCuoc(g) {
      var kho = khoMuoi(g.i, g.n);
      var ds = loaiCo(S.P).filter(function (l) { return l !== g.loaiTruoc && Math.abs(KHO[l] - kho) <= 1; });
      for (var t = 0; ds.length && t < 4; t++) {
        var c = cauTheo(kho, ds);
        if (c && !g.daId[idCau(c)]) { g.daId[idCau(c)] = 1; return c; }
      }
      return cauLuot(g);
    }
    function moMan(g) { // dem 3-2-1 dau luot cho khi the soi dong
      var buoc = function (i) {
        if (S.cur.g !== g) return;
        var chu = i > 0 ? String(i) : 'Bắt đầu!';
        man.innerHTML = khung('cuoc', '<div class="kt-cuoc-mo"><p class="kt-cuoc-mo-nhan">💰 Em có ' + CUOC_VON + ' sao để đặt cược</p>' +
          '<b class="kt-cuoc-mo-so' + (i > 0 ? '' : ' is-go') + '" aria-live="assertive">' + chu + '</b>' +
          '<p class="kt-cuoc-mo-ghi">Đúng: được cộng sao · Sai hoặc hết giờ: mất sao đã cược · Trả lời nhanh: ⚡ +1</p></div>', CFG_CUOC.tt(g));
        if (i > 0) { sndTrong(3 - i); sau(800, function () { buoc(i - 1); }); }
        else { sndBatDau(); sau(700, function () { if (S.cur.g === g) veCuoc(g); }); }
      };
      buoc(3);
    }
    function veCuoc(g) {
      var q = g.q, toiDa = Math.max(1, Math.min(3, g.sao));
      var nut = [1, 2, 3].map(function (n) {
        var khoa = n > toiDa;
        return '<button type="button" class="kt-cuoc-nut kt-cuoc-n' + n + (khoa ? ' is-khoa' : '') + '" data-k="cuoc" data-v="' + n + '"' + (khoa ? ' disabled' : '') + '>' +
          chipSao(n) + '<b>Cược ' + n + ' sao</b><small>' + (khoa ? 'Chưa đủ sao' : NHAN_CUOC[n - 1]) + '</small><kbd>' + n + '</kbd></button>';
      }).join('');
      man.innerHTML = khung('cuoc', '<div class="kt-chuoi"><div class="kt-chuoi-canh">' + CFG_CUOC.canh(g) + '</div>' +
        '<div class="kt-dang-the"><div class="kt-cuoc-hoi">' +
          '<p class="kt-cuoc-nhan">Câu tiếp theo là</p>' +
          '<p class="kt-cuoc-loai">' + esc(TEN_LOAI[q.loai] || 'Câu hỏi') + '</p>' +
          '<p class="kt-cuoc-kho">Độ khó <span>' + saoKho(q.kho) + '</span></p>' +
          '<p class="kt-cuoc-moi">Em chắc đến đâu? Cược xong là đồng hồ <b>' + S.cuocGiay + ' giây</b> chạy!</p>' +
          '<div class="kt-cuoc-ds">' + nut + '</div></div></div></div>', CFG_CUOC.tt(g));
      phimTat();
    }
    CUOC.datCuoc = function (n) {
      var g = S.cur && S.cur.g;
      if (!g || !g.q || g.cuoc || g.het) return;
      n = Math.max(1, Math.min(3, Math.max(1, Math.min(3, g.sao)), n));
      g.cuoc = n;
      for (var i = 0; i < n; i++) tone(1200 + i * 180, 0.07, 'triangle', 0.12, i * 0.08); // tieng xu
      CUOC.ve(true);
      if (g.q.tuDoc === 'de') sau(400, function () { docTrung(g.q.doc); });
      CFG_CUOC.batDem(g, CUOC);
    };
    CUOC.phim = function (e, k, g) {
      if (!g.cuoc) {
        if (e.key === '1' || e.key === '2' || e.key === '3') { CUOC.datCuoc(+e.key); return true; }
        return true; // chua cuoc: khong cho cham / lo dap an
      }
      return phimGoc.call(CUOC, e, k, g);
    };
  })();

  // 16. Phao hoa giao thua (2026-12-27, co giao: 'thiet ke theme tro moi'): bau troi dem tren mai pho co, 10 qua phao xep duoi dat.
  // Dung: phao bay len no hoa (de: hoa vang nho · vua: hoa do-vang · kho: hoa lon 2 lop + chu 福), dung lien >= 3 cau: no them 1 qua.
  // ½: phao toe tia nho · sai / het gio: phao xit khoi. Dung >= 7/10: man ket qua bat dau mua phao hoa 新年快乐.
  // Toa do hat luu theo ti le 0..1 nen ve lai khung (doi cau) van giu nguyen hoa dang no; giam chuyen dong: hoa dung yen.
  var PHAO_MAU = [['#ffd23f', '#fff3b0'], ['#ff5d73', '#ffd23f'], ['#7ad7ff', '#ffffff'], ['#c79bff', '#ffd1f0'], ['#5ee08a', '#e9ffb0'], ['#ff9f43', '#fff3b0']];
  var phaoFx = { ten: [], hat: [], chu: [], hoa: [], raf: 0, sao: null, kq: 0, kqLan: 0 };
  function phaoSao() {
    if (phaoFx.sao) return phaoFx.sao;
    var s = [];
    for (var i = 0; i < 70; i++) s.push({ x: ((i * 7919) % 1000) / 1000, y: ((i * 104729) % 620) / 1000, r: 0.6 + (i % 3) * 0.45, p: i * 0.7 });
    return (phaoFx.sao = s);
  }
  function phaoBan(x, kho, tre, doi) { // phong 1 qua tu vi tri x (0..1)
    var m = PHAO_MAU[(Math.random() * PHAO_MAU.length) | 0];
    if (kho === 1) m = PHAO_MAU[0]; else if (kho === 2 && Math.random() < 0.6) m = PHAO_MAU[1];
    phaoFx.ten.push({ x: x, y: 0.97, vx: (0.5 - x) * 0.0016 + (Math.random() - 0.5) * 0.001, vy: -(0.0165 + kho * 0.0012 + Math.random() * 0.002),
      dinh: 0.3 + Math.random() * 0.16 + (3 - kho) * 0.05, kho: kho, m: m, tre: tre || 0, doi: !!doi });
    sau(tre || 0, function () { tone(420, 0.7, 'sine', 0.05, 0, 1700); });
  }
  function phaoNo(t) {
    var n = t.kho === 3 ? 90 : t.kho === 2 ? 64 : 40, toc = t.kho === 3 ? 0.0105 : t.kho === 2 ? 0.0085 : 0.0065, i, a;
    if (giamChuyenDong()) { phaoFx.hoa.push({ x: t.x, y: t.y, r: toc * 9, m: t.m, kho: t.kho }); if (phaoFx.hoa.length > 5) phaoFx.hoa.shift(); return; }
    for (i = 0; i < n; i++) {
      a = (i / n) * Math.PI * 2 + Math.random() * 0.08;
      var v = toc * (0.45 + Math.random() * 0.6);
      phaoFx.hat.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, song: 1, giam: 0.0055 + Math.random() * 0.004, c: i % 3 ? t.m[0] : t.m[1], r: t.kho === 1 ? 1.6 : 2.1, nhay: t.kho === 3 && i % 4 === 0 });
    }
    if (t.kho === 3) { // lop trong
      for (i = 0; i < 36; i++) {
        a = (i / 36) * Math.PI * 2;
        phaoFx.hat.push({ x: t.x, y: t.y, vx: Math.cos(a) * toc * 0.45, vy: Math.sin(a) * toc * 0.45, song: 1, giam: 0.008, c: '#ffffff', r: 1.8, nhay: true });
      }
      phaoFx.chu.push({ x: t.x, y: t.y, song: 1, c: t.m[0] });
    }
    noise(0.5, t.kho === 3 ? 0.4 : 0.28, 0, 260);
    for (i = 0; i < (t.kho === 3 ? 6 : 3); i++) noise(0.05, 0.06, 0.35 + i * 0.09 + Math.random() * 0.05, 3500);
  }
  function phaoXit(x) { // phao xit: vai cum khoi xam
    for (var i = 0; i < 12; i++) phaoFx.hat.push({ x: x + (Math.random() - 0.5) * 0.02, y: 0.9, vx: (Math.random() - 0.5) * 0.0012, vy: -0.0015 - Math.random() * 0.0015, song: 1, giam: 0.012, c: '#8b8aa3', r: 3 + Math.random() * 3, khoi: true });
    noise(0.6, 0.12, 0, 500);
  }
  function phaoTia(x) { // ½: toe vai tia nho sat dat
    for (var i = 0; i < 18; i++) { var a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6, v = 0.004 + Math.random() * 0.004; phaoFx.hat.push({ x: x, y: 0.88, vx: Math.cos(a) * v, vy: Math.sin(a) * v, song: 1, giam: 0.02, c: '#ffd23f', r: 1.6 }); }
    noise(0.25, 0.1, 0, 2400);
  }
  function phaoNen(c, w, h, t) { // troi, sao, mai pho, den long
    var gr = c.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#0b0f2e'); gr.addColorStop(0.65, '#1c1846'); gr.addColorStop(1, '#3a1d3f');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    phaoSao().forEach(function (s) {
      c.globalAlpha = 0.35 + 0.35 * Math.sin(t / 700 + s.p);
      c.fillStyle = '#fff6d6'; c.beginPath(); c.arc(s.x * w, s.y * h, s.r, 0, 7); c.fill();
    });
    c.globalAlpha = 1;
    // mai pho: 5 day nha mai cong
    c.fillStyle = '#120a24';
    var day = [[0, 0.16, 0.8], [0.15, 0.36, 0.74], [0.34, 0.6, 0.7], [0.58, 0.8, 0.76], [0.78, 1, 0.79]];
    day.forEach(function (d) {
      var x0 = d[0] * w, x1 = d[1] * w, y = d[2] * h, cao = h * 0.05;
      c.beginPath(); c.moveTo(x0 - 8, y + cao * 0.3);
      c.quadraticCurveTo(x0 + (x1 - x0) * 0.12, y - cao * 0.1, x0 + (x1 - x0) * 0.18, y - cao);
      c.lineTo(x1 - (x1 - x0) * 0.18, y - cao);
      c.quadraticCurveTo(x1 - (x1 - x0) * 0.12, y - cao * 0.1, x1 + 8, y + cao * 0.3);
      c.lineTo(x1, h); c.lineTo(x0, h); c.closePath(); c.fill();
    });
    // den long do lap lanh
    for (var i = 0; i < 9; i++) {
      var lx = (0.06 + i * 0.111) * w, ly = (0.84 + (i % 2) * 0.03) * h, rr = Math.max(4, h * 0.022);
      c.globalAlpha = 0.25; c.fillStyle = '#ff6b4a'; c.beginPath(); c.arc(lx, ly, rr * 2.4, 0, 7); c.fill();
      c.globalAlpha = 1; c.fillStyle = '#e63946'; c.beginPath(); c.ellipse(lx, ly, rr, rr * 0.8, 0, 0, 7); c.fill();
      c.fillStyle = '#ffd23f'; c.fillRect(lx - rr * 0.35, ly - rr * 1.05, rr * 0.7, rr * 0.3); c.fillRect(lx - 1, ly + rr * 0.8, 2, rr * 0.6);
    }
  }
  function phaoBe(c, w, h, g) { // 10 qua phao xep duoi dat
    if (!g) return;
    for (var i = 0; i < g.n; i++) {
      var k = g.kq[i], x = ((i + 0.5) / g.n) * w, y = h * 0.965, cao = Math.max(14, h * 0.085), rong = Math.max(6, cao * 0.32);
      if (k != null && k >= 1) { c.fillStyle = 'rgba(255,210,63,.35)'; c.fillRect(x - rong * 0.7, y - 3, rong * 1.4, 3); continue; }
      var dang = k == null && i === g.i;
      var nay = dang && !giamChuyenDong() ? Math.sin(Date.now() / 160) * 2.5 : 0;
      c.save(); c.translate(x, y - cao + nay);
      if (dang) { c.shadowColor = '#ffd23f'; c.shadowBlur = 18; }
      c.fillStyle = k != null ? (k > 0 ? '#a08a3a' : '#55506b') : '#e63946';
      c.fillRect(-rong / 2, 0, rong, cao);
      c.fillStyle = k != null ? '#77708f' : '#ffd23f';
      c.beginPath(); c.moveTo(-rong / 2 - 2, 0); c.lineTo(0, -rong * 1.1); c.lineTo(rong / 2 + 2, 0); c.closePath(); c.fill();
      c.shadowBlur = 0;
      if (k == null) { c.fillStyle = '#ffd23f'; c.fillRect(-rong / 2, cao * 0.45, rong, cao * 0.12); }
      c.restore();
    }
  }
  function phaoKhung() {
    phaoFx.raf = 0;
    if (!root || root.hidden) return;
    var cv = root.querySelector('.kt-phao-kq') || (S.cur && S.cur.mode === 'phao' && S.pha === 'choi' ? man.querySelector('.kt-phao-cv') : null);
    if (!cv) { phaoFx.hat = []; phaoFx.ten = []; phaoFx.chu = []; return; }
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) { phaoFx.raf = requestAnimationFrame(phaoKhung); return; }
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var c = cv.getContext('2d'), t = Date.now(), kq = cv.classList.contains('kt-phao-kq');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    phaoNen(c, w, h, t);
    if (!kq) phaoBe(c, w, h, S.cur && S.cur.g);
    // man ket qua: mua phao hoa trong ~7 giay
    if (kq && phaoFx.kq > t && t - phaoFx.kqLan > 380) { phaoFx.kqLan = t; phaoBan(0.15 + Math.random() * 0.7, 1 + ((Math.random() * 3) | 0)); }
    c.globalCompositeOperation = 'lighter';
    phaoFx.ten = phaoFx.ten.filter(function (r) {
      if (r.tre > 0) { r.tre -= 16; return true; }
      r.x += r.vx; r.y += r.vy; r.vy += 0.00028;
      c.fillStyle = '#fff3b0'; c.beginPath(); c.arc(r.x * w, r.y * h, 2.4, 0, 7); c.fill();
      for (var j = 1; j < 6; j++) { c.globalAlpha = 0.5 - j * 0.08; c.beginPath(); c.arc((r.x - r.vx * j * 1.5) * w, (r.y - r.vy * j * 1.5) * h, 1.8, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      if (r.y <= r.dinh || r.vy >= 0) { phaoNo(r); return false; }
      return true;
    });
    phaoFx.hat = phaoFx.hat.filter(function (p) {
      p.x += p.vx; p.y += p.vy; p.vx *= 0.965; p.vy = p.vy * 0.965 + (p.khoi ? -0.00002 : 0.00006);
      p.song -= p.giam;
      if (p.song <= 0) return false;
      c.globalAlpha = p.khoi ? p.song * 0.45 : p.nhay ? (Math.sin(t / 40 + p.x * 90) > 0 ? p.song : p.song * 0.3) : p.song;
      if (p.khoi) { c.fillStyle = p.c; c.beginPath(); c.arc(p.x * w, p.y * h, p.r * (2 - p.song), 0, 7); c.fill(); }
      else { // vet sang keo duoi cho tia phao mem nhu that
        c.strokeStyle = p.c; c.lineWidth = p.r * 1.3; c.lineCap = 'round';
        c.beginPath(); c.moveTo((p.x - p.vx * 4) * w, (p.y - p.vy * 4) * h); c.lineTo(p.x * w, p.y * h); c.stroke();
      }
      return true;
    });
    phaoFx.hoa.forEach(function (f) { // giam chuyen dong: hoa dung yen
      for (var i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2; c.fillStyle = i % 2 ? f.m[1] : f.m[0]; c.beginPath(); c.arc(f.x * w + Math.cos(a) * f.r * w * 0.5, f.y * h + Math.sin(a) * f.r * w * 0.5, 2, 0, 7); c.fill(); }
    });
    c.globalCompositeOperation = 'source-over';
    phaoFx.chu = phaoFx.chu.filter(function (ch) {
      ch.song -= 0.006;
      if (ch.song <= 0) return false;
      c.globalAlpha = Math.min(1, ch.song * 1.6);
      c.font = '900 ' + Math.round(h * 0.2) + 'px "Noto Serif SC", serif';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = ch.c; c.shadowBlur = 20;
      c.fillStyle = '#fff3b0'; c.fillText('福', ch.x * w, ch.y * h);
      c.shadowBlur = 0;
      return true;
    });
    c.globalAlpha = 1;
    if (kq && t < phaoFx.kq + 2500) {
      c.font = '900 ' + Math.round(Math.min(h * 0.2, w * 0.09)) + 'px "Noto Serif SC", serif';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff5d73'; c.shadowBlur = 24;
      c.fillStyle = '#ffd23f'; c.fillText('新年快乐', w / 2, h * 0.42); c.shadowBlur = 0;
    }
    phaoFx.raf = requestAnimationFrame(phaoKhung);
  }
  function phaoChay() { if (!phaoFx.raf) phaoFx.raf = requestAnimationFrame(phaoKhung); }
  var PHAO = taoChuoi({
    id: 'phao', coNua: true,
    sauCham: function (g, v) {
      var x = (g.i + 0.5) / g.n, kho = g.q.kho || 1;
      g.hoa = g.hoa || 0;
      if (v >= 1) {
        g.hoa++; phaoBan(x, kho);
        if (g.lien >= 3) { g.hoa++; phaoBan(Math.min(0.92, Math.max(0.08, x + (x < 0.5 ? 0.18 : -0.18))), Math.min(3, kho + 1), 350, true); }
      } else if (v > 0) phaoTia(x);
      else sau(120, function () { phaoXit(x); });
      phaoChay();
    },
    canh: function (g) {
      var hoa = g.hoa || 0;
      return '<div class="kt-phao"><canvas class="kt-phao-cv" aria-hidden="true"></canvas>' +
        '<p class="kt-phao-tt"><span>🎆 Đã bắn <b>' + hoa + '</b> quả pháo hoa</span>' +
        (g.lien >= 3 ? '<span class="kt-phao-lua">🔥 ' + g.lien + ' câu đúng liền · nổ đôi!</span>' : g.lien === 2 ? '<span class="kt-phao-lua is-nho">Đúng thêm 1 câu là nổ đôi!</span>' : '') +
        '</p></div>';
    },
    tt: function (g) { return 'Quả pháo <b>' + Math.min(g.i + 1, g.n) + '</b>/' + g.n + ' · 🎆 <b>' + (g.hoa || 0) + '</b>'; },
    ketDong: function (g, t) {
      var mua = soDiem(t) >= 7;
      phaoFx.ten = []; phaoFx.hat = []; phaoFx.chu = []; phaoFx.hoa = [];
      phaoFx.kq = mua ? Date.now() + 7000 : 0;
      if (mua) setTimeout(phaoChay, 60);
      return (mua ? '<canvas class="kt-phao-kq" aria-hidden="true"></canvas>' : '') +
        '🎆 Bắn được ' + (g.hoa || 0) + ' quả pháo hoa · đúng ' + soDiem(t) + '/' + g.n + ' câu · đúng liền dài nhất ' + g.lienMax +
        (mua ? '<br><b class="kt-phao-chuc">新年快乐！Cả lớp vỗ tay chúc mừng bạn nào!</b>' : '<br><small>Đúng từ 7 câu trở lên là cả bầu trời bắn pháo hoa mừng năm mới.</small>');
    }
  });
  (function () {
    var veGoc = PHAO.ve, batGoc = PHAO.bat;
    PHAO.bat = function () { phaoFx.ten = []; phaoFx.hat = []; phaoFx.chu = []; phaoFx.hoa = []; phaoFx.kq = 0; batGoc.call(PHAO); };
    PHAO.ve = function (moi) { veGoc.call(PHAO, moi); phaoChay(); };
  })();

  var GAME = { phao: PHAO, hop: HOP, thang: THANG, ghe: GHE, boc: BOC, dang: DANG, quay: QUAY, min: MIN, kb: KHOBAU, lat: LAT, tieu: TIEU, co: CO, tau: TAU, keo: KEO, toc: TOC, cuoc: CUOC };

  function coMode(m) {
    if (!S.P || !S.loai.length) return false;
    if (m === 'ghe') return S.P.vocab.length >= 3;
    if (m === 'boc') return CHONG.some(chongCo);
    if (m === 'quay' || m === 'min') return loaiCo(S.P).length > 0;
    if (m === 'kb') return S.P.vocab.length > 0 || S.P.sorts.length > 0;
    if (m === 'lat') return S.P.vocab.length >= 4;
    if (m === 'tieu' || m === 'co' || m === 'tau' || m === 'keo' || m === 'toc' || m === 'cuoc' || m === 'phao') return loaiCo(S.P).length > 0;
    return true;
  }
  function modeDau() { for (var i = 0; i < MODE_DS.length; i++) if (coMode(MODE_DS[i])) return MODE_DS[i]; return 'hop'; }

  /* ---------------- lop phu (banner / ket qua / tong ket) ---------------- */
  function moLop(html, cls) {
    // Man goi ten che mat thanh tren: them nut X de ve sanh
    var x = cls === 'is-banner' ? '<button type="button" class="kt-x" data-k="veSanh" title="Đóng (Esc)" aria-label="Đóng, về sảnh">✕</button>' : '';
    $('#ktLopThe').innerHTML = x + html;
    $('#ktLopThe').className = 'kt-lop-the' + (cls ? ' ' + cls : '');
    lop.hidden = false;
  }
  function dongLop() { lop.hidden = true; $('#ktLopThe').innerHTML = ''; }

  /* ---------------- sanh ---------------- */
  function rong() {
    return '<div class="kt-rong"><div class="kt-rong-ic">' + hinh('books') + '</div>' +
      '<h2>Cô chọn bài ở bước 2 trước nhé</h2>' +
      '<p>Chọn một hoặc vài bài đã học ở màn chuẩn bị, rồi mở lại “Kiểm tra bài cũ”. Câu hỏi được lấy từ từ vựng, ngữ pháp, câu dịch và hội thoại của các bài đã chọn.</p>' +
      '<button type="button" class="kt-go kt-go-sm" data-k="dong">← Quay lại chọn bài</button></div>';
  }
  function nhomNut(nhan, key, ds, cur, dv) {
    return '<div class="kt-cai-hang"><span class="kt-cai-nhan">' + nhan + '</span><span class="kt-seg">' + ds.map(function (n) {
      return '<button type="button" data-k="cai" data-v="' + key + ':' + n + '" class="' + (n === cur ? 'is-on' : '') + '">' + n + dv + '</button>';
    }).join('') + '</span></div>';
  }

  /* ---- Dong ho phan xa dung chung (2026-12-27, co giao: 'toi uu cac tro' sau khi thich dong ho o Dat cuoc):
     11 tro hoi tung cau (tru Ghe nong, Lat the, Nhanh tay, Dat cuoc da co dong ho rieng). Cau hien ra la chay;
     cau vua ×1,5 thoi gian, cau kho ×2; xem dap an / chon dap an / cham thi dung; het gio -> cham 0 (sai).
     Tam dung khi mo bang phu (lop/panel) hoac tab bi an. Dung g.q chung cua moi tro nen khong sua tung tro. */
  var PX_MODE = { phao: 1, hop: 1, thang: 1, boc: 1, dang: 1, quay: 1, min: 1, kb: 1, tieu: 1, co: 1, tau: 1, keo: 1 };
  var PX_DS = [0, 8, 10, 15];
  var px = { q: null, han: 0, tong: 0, luc: 0, het: false, bip: 0 };
  function pxAn() {
    var el = root && $('#ktPx'); if (el && !el.hidden) el.hidden = true;
    if (man) Array.prototype.forEach.call(man.querySelectorAll('.kt-px-mini'), function (m) { m.remove(); });
  }
  function pxVe(el, p, chu, nho, cls) {
    el.className = 'kt-px' + (cls ? ' ' + cls : '');
    el.style.setProperty('--p', p.toFixed(3));
    var trong = '<i class="kt-px-vong" aria-hidden="true"></i><b>' + chu + '</b><small>' + nho + '</small>';
    // 2026-12-28 co giao (anh chup man chieu phong to): thanh tren bi cuon khuat -> khong thay dong ho. Co the cau hoi
    // (nhan 'Cau 1/10') thi dat dong ho ngay canh nhan do, luon nam trong tam mat; khong co the cau moi dung vien thuoc o thanh tren.
    var nh = man && (man.querySelector('.kt-cau-nhan') || man.querySelector('.kt-cau-hd .kt-cau-kho'));
    if (nh && nh.parentNode) {
      var mi = nh.nextElementSibling;
      if (!mi || !mi.classList.contains('kt-px-mini')) { mi = document.createElement('span'); mi.setAttribute('role', 'timer'); nh.parentNode.insertBefore(mi, nh.nextSibling); }
      mi.className = 'kt-px-mini' + (cls ? ' ' + cls : '');
      mi.style.setProperty('--p', p.toFixed(3));
      if (mi.innerHTML !== trong) mi.innerHTML = trong;
      el.hidden = true;
      return;
    }
    el.innerHTML = trong;
    var st = man && man.querySelector('.kt-strip');
    // dat ben trai nut 'Dung luot' (giua thanh tren la nhan 'La 1/10', 'Hop 1'... cua bang cau hoi bat len)
    if (st) {
      var r = st.getBoundingClientRect(), nut = st.querySelector('.kt-btn3'), rn = nut ? nut.getBoundingClientRect() : null;
      el.style.top = (r.top + r.height / 2) + 'px';
      el.style.left = ((rn ? rn.left : r.right) - 14) + 'px';
    }
    el.hidden = false;
  }
  function pxTick() {
    var now = Date.now(), dt = now - (px.luc || now);
    px.luc = now;
    var el = root && $('#ktPx');
    if (!el || root.hidden || S.pha !== 'choi' || !S.cur || !PX_MODE[S.cur.mode] || !S.phanXa) { pxAn(); px.q = null; return; }
    var g = S.cur.g, q = g && g.q;
    if (!q || g.het) { pxAn(); px.q = null; return; }
    if (q !== px.q) {
      px.q = q; px.het = false; px.bip = 3;
      px.tong = S.phanXa * 1000 * (q.kho >= 3 ? 2 : q.kho === 2 ? 1.5 : 1) + (q.tuDoc === 'de' ? 1500 : 0);
      px.han = now + px.tong + 700; // 0,7 giay cho hieu ung mo hop / quay xong
    }
    if (g.lo || g.cho || g.khoa) {
      pxVe(el, 0, px.het ? '⏰' : '⏸', px.het ? 'Hết giờ!' : 'Đã dừng', px.het ? 'is-het' : 'is-dung');
      return;
    }
    // tam dung: bang phu dang mo, tab an, hoac Leo thang dang dem 15 giay 'Hoi ban cung ban'
    if (!lop.hidden || !$('#ktPanel').hidden || document.hidden || g.banHet > 0) { px.han += dt; return; }
    var con = px.han - now;
    if (con <= 0) {
      px.het = true; g.hetGio = true;
      sndHet();
      bao('⏰ Hết giờ!');
      HANH.cham(0);
      return;
    }
    if (con < px.bip * 1000) { px.bip--; tone(880, 0.07, 'square', 0.05); }
    var giay = Math.ceil(Math.min(con, px.tong) / 1000);
    pxVe(el, Math.min(1, con / px.tong), giay, con > px.tong / 2 ? '⚡ nhanh' : 'giây', con < 4000 ? 'is-gap' : con > px.tong / 2 ? 'is-nhanh' : '');
  }
  function hangPhanXa() {
    return '<div class="kt-cai-hang"><span class="kt-cai-nhan">⏱️ Đồng hồ phản xạ</span><span class="kt-seg">' + PX_DS.map(function (n) {
        return '<button type="button" data-k="cai" data-v="phanXa:' + n + '" class="' + (n === S.phanXa ? 'is-on' : '') + '">' + (n ? n + ' giây' : 'Tắt') + '</button>';
      }).join('') + '</span></div>' +
      '<p class="kt-cai-mo">' + (S.phanXa
        ? 'Câu hiện ra là đồng hồ chạy (câu ★★ được ×1,5 thời gian, câu ★★★ ×2). Hết giờ tự tính sai; bấm “Xem đáp án” hoặc chọn đáp án thì đồng hồ dừng.'
        : 'Đồng hồ đang tắt — học sinh trả lời không giới hạn thời gian.') + '</p>';
  }
  function htmlCai() { return htmlCaiGoc() + (PX_MODE[S.mode] ? hangPhanXa() : ''); }
  function htmlCaiGoc() {
    var m = S.mode, moi = '<b>Mỗi lượt 10 câu.</b> ';
    if (m === 'hop') return '<p class="kt-cai-mo">' + moi + '12 hộp: 4 🍬 dễ (1 điểm) · 4 🍀 vừa (2 điểm) · 3 🌶️ khó (3 điểm) · 1 ⭐ ngôi sao may mắn (câu bất kỳ, điểm ×2) — em mở 10 hộp. Mỗi bạn được đổi câu 1 lần.</p>';
    if (m === 'thang') return '<p class="kt-cai-mo">' + moi + '10 bậc khó dần (đọc/nghe từ → nghĩa, chữ Hán → ngữ pháp, điền từ → dịch, xếp câu, sửa câu → đặt câu, hỏi – đáp). Đúng leo 1 bậc, sai đứng yên và hỏi câu khác cùng độ khó. Điểm = số bậc leo được. Trợ giúp 50:50 và Hỏi bạn cùng bàn (15 giây), mỗi loại 1 lần.</p>';
    if (m === 'ghe') return '<p class="kt-cai-mo"><b>90 giây, đúng ít nhất 15 từ.</b> Thẻ ra liên tục đến hết giờ, xen kẽ: đọc to chữ Hán → nói nghĩa → nói chữ Hán từ nghĩa tiếng Việt. Đúng 15 từ = 10 điểm (ít hơn thì tính theo tỉ lệ).</p>';
    if (m === 'dang') {
      var co = loaiCo(S.P);
      return '<div class="kt-cai-hang"><span class="kt-cai-nhan">Dạng bài</span><span class="kt-dang-chon">' + co.map(function (l) {
          var on = S.dangLoai.indexOf(l) >= 0;
          return '<button type="button" class="kt-chip' + (on ? ' is-on' : '') + '" data-k="dangLoai" data-v="' + l + '" aria-pressed="' + on + '">' + esc(TEN_LOAI[l]) + '</button>';
        }).join('') + '</span></div>' +
        '<p class="kt-cai-mo">' + moi + 'Chọn một hay nhiều dạng — máy hỏi xoay vòng các dạng đã chọn. Chấm ✓ đúng · ½ gần đúng · ✗ sai; mỗi câu đúng 1 điểm. Mỗi bạn được đổi câu 1 lần.</p>';
    }
    if (m === 'min') return '<p class="kt-cai-mo">' + moi + 'Bãi mìn 10 cột, mỗi cột 3 ô A · B · C. Em chọn ô rồi trả lời: đúng cắm cờ 🚩 sang cột kế, sai thì 💥 nổ và chọn ô khác cùng cột. Câu khó dần; mỗi cột vượt qua 1 điểm.</p>';
    if (m === 'kb') return '<p class="kt-cai-mo">' + moi + 'Máy giấu một từ / câu ngắn trong bài làm từ khoá. Mỗi câu đúng lật 1 chữ Hán. Hết 10 câu em đọc to từ khoá và nói nghĩa. Điểm: câu đúng 7 điểm + giải từ khoá 3 điểm.</p>';
    if (m === 'lat') return '<p class="kt-cai-mo">' + moi + '10 cặp thẻ (ít hơn nếu các bài đã chọn chưa đủ 10 từ): mỗi từ thành 2 thẻ — chữ Hán và nghĩa tiếng Việt, úp và xáo đều. Em nói số 2 thẻ muốn lật; khớp thì giữ lại và đọc to từ đó. Được lật sai tối đa (số cặp + 8) lần. Máy tự chấm: mỗi cặp 1 điểm.</p>';
    if (m === 'tieu') return '<p class="kt-cai-mo">' + moi + '10 phi tiêu. Trước mỗi lần ném, em tự chọn vòng: 🍬 vòng ngoài (câu dễ, 1 điểm) · 🍀 vòng giữa (vừa, 2 điểm) · 🌶️ hồng tâm (khó, 3 điểm). Đúng thì cắm vào vòng, sai thì trượt. 20 điểm phi tiêu = 10 điểm — dám chọn câu khó thì điểm cao.</p>';
    if (m === 'co') return '<p class="kt-cai-mo">' + moi + 'Đường ziczac 21 ô, câu khó dần về đích. Mỗi lượt gieo xúc xắc 1–3, trả lời câu của ô định tới: đúng thì đi, sai đứng yên. 2 ô ⭐ — đúng được đi thêm 1 ô. Về đích sớm thì các lượt còn lại là ⭐ câu thưởng. Mỗi câu đúng 1 điểm.</p>';
    var chuoiMo = '<p class="kt-cai-mo">' + moi + 'Câu trộn đủ các dạng của bài, dễ trước khó sau; trong một lượt không hỏi lại cùng một từ / câu. Mỗi câu đúng 1 điểm.';
    if (m === 'tau') return chuoiMo + ' Mỗi câu đúng chất hàng lên 1 toa (🍬 câu dễ · 🍀 vừa · 🌶️ khó), ½ gần đúng được nửa điểm.</p>';
    if (m === 'phao') return chuoiMo + ' Bầu trời đêm giao thừa, 10 quả pháo xếp dưới phố. Đúng: pháo bay lên nở hoa (🍬 câu dễ hoa vàng nhỏ · 🍀 vừa hoa đỏ vàng · 🌶️ khó hoa to có chữ 福) · đúng liền 3 câu trở lên: nổ thêm 1 quả · ½: pháo toé tia, được nửa điểm · sai / hết giờ: pháo xịt khói. Đúng từ 7 câu: màn kết quả bắn pháo hoa 新年快乐.</p>';
    if (m === 'keo') return chuoiMo + ' Đúng: em kéo dây 1 nấc về phía mình · sai: Rồng con kéo lại 1 nấc · ½: đứng yên. Hết câu bên nào dẫn thì thắng.</p>';
    if (m === 'cuoc') return nhomNut('Thời gian mỗi câu', 'cuocGiay', [8, 10, 15, 20], S.cuocGiay, ' giây') +
      '<p class="kt-cai-mo">' + moi + 'Mở màn đếm 3-2-1 có trống. Em có sẵn ' + CUOC_VON + ' sao. Trước mỗi câu chỉ thấy <b>dạng câu + độ khó</b>, em tự cược 1–3 sao rồi câu mới hiện kèm đồng hồ. Đúng: được cộng số sao đã cược (trả lời trong nửa đầu thời gian: ⚡ thêm 1 sao) · sai hoặc hết giờ: mất số sao đã cược · ½: giữ nguyên. Điểm miệng tính theo số câu đúng; số sao để thi đua và để cô thấy em có biết sức mình không.</p>';
    if (m === 'toc') return nhomNut('Thời gian mỗi câu', 'tocGiay', [10, 15, 20, 30], S.tocGiay, ' giây') +
      chuoiMo + ' Đồng hồ cát chạy ngay khi hiện câu (câu nghe được cộng thêm 1,5 giây); thầy/cô bấm ✓ trước khi hết giờ, hết giờ tự tính sai. Bấm “Xem đáp án” thì đồng hồ dừng.</p>';
    if (m === 'quay') return '<p class="kt-cai-mo">' + moi + '10 lượt quay. Bánh xe chia theo các dạng câu của bài (đọc, nghe, nối từ, điền từ, xếp câu, sửa câu sai, dịch, đặt câu…). Dạng dễ 1 điểm, vừa 2, khó 3; ô ⭐ nhân đôi.</p>';
    return '<p class="kt-cai-mo">' + moi + 'Bốc 10 lá từ 3–4 chồng thăm: 📖 Từ vựng (đọc, nghe, nối từ) · 🔁 Dịch câu · ✍️ Câu (đặt câu, xếp câu, sửa câu sai, điền từ) · 💬 Hỏi – đáp. Mỗi lá chấm 0–3 điểm.</p>';
  }
  function htmlDs() {
    if (S.src === 'none') return '<p class="kt-meo">🙈 Đang chơi không dùng danh sách: mỗi lượt chỉ hiện điểm trên màn hình, không lưu vào đâu cả.</p>' +
      '<p class="kt-meo">Muốn lưu điểm “Miệng”? Chọn lớp ở ô phía trên.</p>';
    if (S.dangTai) return '<p class="kt-meo">Đang tải danh sách lớp…</p>';
    if (S.loiDs) return '<p class="kt-meo kt-loi">' + esc(S.loiDs) + '</p>';
    if (!S.kids.length) {
      return '<p class="kt-meo">Chọn lớp ở ô phía trên — hoặc:</p><div class="kt-ds-act">' +
        (S.classes.length ? '' : '<button type="button" class="kt-btn2" data-k="khoa">🔑 Lớp trên hệ thống</button>') +
        '<button type="button" class="kt-btn2" data-k="taoDs">＋ Tạo danh sách nhanh</button>' +
        '<button type="button" class="kt-btn2" data-k="khongDs">🙈 Không dùng danh sách</button></div>';
    }
    var dem = demTen();
    return '<div class="kt-ds">' + S.kids.map(function (k) {
      var r = S.round[k.id], vang = S.absent[k.id], coD = !r && daCoDiem(k);
      var tag = vang ? 'vắng' : r && typeof r.diem === 'number' ? String(r.diem) : r ? '✓' : coD ? (typeof k.lastScore === 'number' ? String(k.lastScore) : '✓') : '';
      return '<button type="button" class="kt-hs' + (vang ? ' is-vang' : (r || coD) ? ' is-xong' : '') + '" data-k="hs" data-v="' + esc(k.id) + '"' +
        ' title="' + esc(k.name) + (coD ? ' — đã có điểm miệng, máy không gọi' : '') + ' — bấm để ' + (vang ? 'đánh dấu có mặt' : 'đánh dấu vắng') + '" style="--c:' + mau(k.name) + '">' +
        '<span class="kt-hs-ten">' + esc(tenNgan(k, dem)) + '</span>' + (tag ? '<span class="kt-hs-tag">' + esc(tag) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function htmlLog() {
    if (!S.log.length) return '<p class="kt-meo">Chưa có ai — bấm “Gọi học sinh” để bắt đầu.</p>';
    return '<ul class="kt-log">' + S.log.map(function (x) {
      return '<li><span class="kt-log-ic">' + icMode(x.mode) + '</span><span class="kt-log-ten">' + esc(x.ten) + '</span>' +
        '<b class="kt-log-d' + (x.diem === null ? ' is-trong' : '') + '" title="' + (x.diem === null ? 'Bỏ qua, không lưu' : x.luu ? 'Đã lưu' : 'Chỉ hiện trên màn hình') + '">' +
        (x.diem === null ? '—' : x.diem) + '</b></li>';
    }).join('') + '</ul>';
  }
  function veSanh() {
    if (window.NhacNen) window.NhacNen.tat();
    huyHen();
    S.pha = 'sanh';
    S.cur = null;
    dongLop();
    root.setAttribute('data-pha', 'sanh');
    if (!S.loai.length) { man.innerHTML = rong(); phimTat(); return; }
    if (!coMode(S.mode)) S.mode = modeDau();
    var P = S.P;
    var kho = [];
    if (P.vocab.length) {
      var chua = S.nho.phu ? P.vocab.filter(function (v) { return !S.nho.phu.co(v.zh); }).length : 0;
      kho.push(P.vocab.length + ' từ vựng' + (chua ? ' (' + chua + ' từ chưa hỏi trên lớp — máy hỏi trước)' : ''));
    }
    if (P.mcs.length) kho.push(P.mcs.length + ' câu ngữ pháp');
    if (P.sorts.length) kho.push(P.sorts.length + ' câu xếp từ');
    if (P.soTrans) kho.push(P.soTrans + ' câu dịch');
    if (P.soHt) kho.push(P.soHt + ' đoạn hội thoại');
    var modes = '<div class="kt-modes">' + MODE_DS.map(function (m, i) {
      var co = coMode(m);
      return '<button type="button" class="kt-mode m-' + m + (S.mode === m ? ' is-on' : '') + '" data-k="mode" data-v="' + m + '"' + (co ? '' : ' disabled') + '>' +
        '<span class="kt-mode-ic">' + icMode(m) + '</span><b>' + esc(MODE[m].ten) + '</b>' +
        '<small>' + (co ? esc(MODE[m].mo) : 'Cần ít nhất 3 từ vựng trong các bài đã chọn.') + '</small>' + (i < 9 ? '<kbd>' + (i + 1) + '</kbd>' : '') + '</button>';
    }).join('') +
      // 2026-12-09 co giao: dua Goi ten vui vao luoi chon tro — mo de len tren, dong lai la ve day
      '<button type="button" class="kt-mode m-goiten" data-k="goiTen"><span class="kt-mode-ic">' + hinh('m-goiten', 'kt-sp-mode') + '</span><b>Gọi tên vui</b>' +
        '<small>Vòng quay, đua vịt, gấu trúc bịt mắt, thả đèn trời, câu cá… — gọi một bạn lên bảng rồi quay lại đây.</small></button>' +
      '</div>';
    var dl = demLop(), coDs = S.src !== 'none' && S.kids.length > 0;
    var goiNhan = S.src === 'none' || !S.kids.length ? '▶ Bắt đầu lượt mới' : '🎯 Gọi học sinh';
    var tt = coDs ? dl.tong + ' học sinh · đã kiểm tra ' + dl.xong + ' · còn ' + dl.con + (dl.vang ? ' · vắng ' + dl.vang : '') : '';
    man.innerHTML =
      '<div class="kt-sanh">' +
        '<section class="kt-sanh-trai">' +
          '<h1 class="kt-h1">Ôn bài cũ — gọi lên bảng<small>' + esc(S.nhan || '') + '</small></h1>' +
          '<p class="kt-kho">Ngân hàng câu hỏi: ' + esc(kho.join(' · ')) + '</p>' +
          '<h2 class="kt-h2">1. Chọn trò <small class="kt-h2-phu">· mỗi lượt 10 câu (Ghế nóng: 90 giây, ít nhất 15 từ)</small></h2>' + modes +
          '<div class="kt-cai">' + htmlCai() + '</div>' +
          '<h2 class="kt-h2">2. Gọi học sinh</h2>' +
          '<div class="kt-goi-hang">' +
            '<button type="button" class="kt-go" data-k="goi">' + goiNhan + ' <kbd>Space</kbd></button>' +
            (coDs ? '<button type="button" class="kt-btn2" data-k="chonTen">👆 Chọn tên</button>' : '') +
          '</div>' +
          (coDs ? '<p class="kt-meo">Máy ưu tiên bạn chưa được gọi lần nào, rồi bạn lâu chưa được gọi, có thêm chút ngẫu nhiên. Mỗi bạn chỉ được gọi một lần trong một vòng.</p>' : '') +
        '</section>' +
        '<aside class="kt-sanh-phai">' +
          '<div class="kt-ben-hd"><b>Cả lớp</b><span class="kt-ben-tt">' + esc(tt) + '</span>' +
            (coDs ? '<button type="button" class="kt-btn3" data-k="vongMoi" title="Cho cả lớp vào lại vòng gọi">↺ Vòng mới</button>' : '') + '</div>' +
          (coDs ? '<p class="kt-meo kt-meo-nho">Bấm vào tên để đánh dấu vắng / có mặt.</p>' : '') +
          htmlDs() +
          '<div class="kt-ben-hd kt-ben-hd2"><b>Hôm nay đã kiểm tra</b>' +
            (S.log.length ? '<button type="button" class="kt-btn3" data-k="tongKet">📊 Tổng kết</button>' : '') + '</div>' +
          htmlLog() +
        '</aside>' +
      '</div>';
    phimTat();
  }

  /* ---------------- goi hoc sinh ---------------- */
  function goiHs(chiDinh, tranh) {
    if (!S.loai.length || S.pha === 'goi') return;
    if (!coMode(S.mode)) S.mode = modeDau();
    // Goi tu man ket qua: ve lai sanh phia sau de khong con bang cua ban truoc
    if (S.pha === 'kq' || S.pha === 'choi' || S.pha === 'tong') veSanh();
    if (S.src === 'none' || (!S.kids.length && !chiDinh)) {
      if (S.dangTai) return;
      // Khong co danh sach: choi an danh, chi hien diem
      S.luotSo++;
      S.cur = { kid: null, ten: 'Lượt ' + S.luotSo, mode: S.mode };
      veBanner(true);
      return;
    }
    var k = chiDinh || chonEm(tranh || []);
    if (!k) {
      if (S.pha !== 'sanh') veSanh();
      moPanel('<h2>Cả lớp đã có điểm miệng 🎉</h2><p>Các bạn có mặt đều đã lên bảng hoặc đã có điểm miệng, nên máy không gọi nữa. Bấm “Vòng mới” để bắt đầu vòng điểm mới — cả lớp lại được gọi.</p>' +
        '<div class="kt-form-act"><button type="button" class="kt-btn2" data-k="dongPanel">Đóng</button>' +
        '<button type="button" class="kt-btn2" data-k="tongKet">📊 Tổng kết</button>' +
        '<button type="button" class="kt-go kt-go-sm" data-k="vongMoi">↺ Vòng mới</button></div>');
      return;
    }
    S.cur = { kid: k, ten: k.name, mode: S.mode };
    xaoTen(k);
  }
  function moGoiTen() {
    if (!window.LopGoiTen) return;
    window.LopGoiTen.mo({ src: S.src, tuKt: { chon: nhanTuGoiTen } });
  }
  // Goi ten vui chon xong mot ban -> doi sang lop do (neu khac), hien ten tren man Kiem tra bai cu
  function nhanTuGoiTen(src, id, ten) {
    var xong = function () {
      var k = S.kids.filter(function (x) { return String(x.id) === String(id); })[0];
      if (!k) { bao('Không thấy ' + ten + ' trong danh sách lớp.'); return; }
      if (!S.loai.length) return;
      if (S.pha !== 'sanh') veSanh();
      if (!coMode(S.mode)) S.mode = modeDau();
      delete S.absent[k.id];
      S.cur = { kid: k, ten: k.name, mode: S.mode };
      veBanner();
    };
    if (src && src !== S.src) chonNguon(src).then(xong); else xong();
  }
  function xaoTen(k) {
    huyHen();
    S.pha = 'goi';
    root.setAttribute('data-pha', 'goi');
    var pool = S.kids.filter(function (x) { return !S.absent[x.id]; });
    moLop('<div class="kt-banner is-xao"><p class="kt-banner-moi">Ai sẽ lên bảng nhỉ…</p><div class="kt-banner-ten" id="ktXao">' + hinh('dice', 'kt-xao-ic') + '</div></div>', 'is-banner');
    phimTat();
    if (giamChuyenDong() || pool.length < 2) { veBanner(); return; }
    var buoc = [], t = 0, d = 50;
    while (t < 1500) { buoc.push(d); t += d; d = Math.round(d * 1.13); }
    var i = 0, cu = null, el = $('#ktXao');
    (function chay() {
      if (i >= buoc.length) { veBanner(); return; }
      var x;
      do { x = pool[Math.floor(Math.random() * pool.length)]; } while (x === cu);
      cu = x;
      el.textContent = x.name;
      el.style.setProperty('--c', mau(x.name));
      sndTick(i);
      sau(buoc[i++], chay);
    })();
  }
  function veBanner(docLai) {
    huyHen();
    S.pha = 'banner';
    root.setAttribute('data-pha', 'banner');
    var c = S.cur;
    var chips = MODE_DS.map(function (m, i) {
      var co = coMode(m);
      return '<button type="button" class="kt-chip' + (c.mode === m ? ' is-on' : '') + '" data-k="mode" data-v="' + m + '"' + (co ? '' : ' disabled') + '>' +
        icMode(m) + ' ' + esc(MODE[m].ten) + ' <kbd>' + (i + 1) + '</kbd></button>';
    }).join('');
    moLop('<div class="kt-banner">' +
      '<p class="kt-banner-moi">' + (c.kid ? 'Mời lên bảng!' : 'Mời một bạn lên bảng!') + '</p>' +
      '<div class="kt-banner-ten" style="--c:' + mau(c.ten) + '">' + esc(c.ten) + '</div>' +
      '<p class="kt-banner-meta">' + esc(c.kid ? meta(c.kid) : 'Không dùng danh sách — điểm chỉ hiện trên màn hình') + '</p>' +
      '<div class="kt-banner-modes">' + chips + '</div>' +
      '<div class="kt-act">' +
        (c.kid ? '<button type="button" class="kt-btn2" data-k="vang">🚫 Vắng</button><button type="button" class="kt-btn2" data-k="banKhac">🔄 Gọi bạn khác</button>'
          : '<button type="button" class="kt-btn2" data-k="veSanh">← Về sảnh</button><button type="button" class="kt-btn2" data-k="goiTen">🎲 Gọi tên vui</button>') +
        '<button type="button" class="kt-go" data-k="batDau">▶ Bắt đầu <kbd>Space</kbd></button>' +
      '</div></div>', 'is-banner');
    if (docLai !== false) {
      sndXong();
      if (c.kid) docTen('Mời ' + c.kid.name + ' lên bảng');
    }
    phimTat();
  }
  function batDau() {
    if (!S.cur) return;
    if (!coMode(S.cur.mode)) S.cur.mode = modeDau();
    huyHen();
    dongLop();
    imLang();
    S.nho.luot = {};
    S.nho.loai = {};
    S.pha = 'choi';
    root.setAttribute('data-pha', 'choi');
    root.setAttribute('data-mode', S.cur.mode);
    GAME[S.cur.mode].bat();
    if (window.NhacNen) window.NhacNen.bat({ kieu: 'vui' });
  }

  /* ---------------- ket qua ---------------- */
  function ketThuc() {
    if (!S.cur || !S.cur.g) return;
    var r = GAME[S.cur.mode].ket();
    huyHen();
    imLang();
    S.pha = 'kq';
    root.setAttribute('data-pha', 'kq');
    S.cur.goiY = moc(r.diem, 0, 10);
    S.cur.chon = S.cur.goiY;
    S.cur.ct = r.ct;
    S.cur.tt = '';
    veKq();
    if (S.cur.goiY >= 8) sndKen(); else sndXong();
  }
  function veKq() {
    if (window.NhacNen) window.NhacNen.tat();
    var c = S.cur, so = '';
    for (var n = 0; n <= 10; n++) {
      so += '<button type="button" class="kt-num' + (n === c.chon ? ' is-chon' : '') + (n === c.goiY ? ' is-goiy' : '') + '" data-k="diem" data-v="' + n + '"' +
        (S.busy ? ' disabled' : '') + '>' + n + '</button>';
    }
    var luuDuoc = !!c.kid;
    var act = luuDuoc
      ? '<button type="button" class="kt-btn2" data-k="vangKq">🚫 Vắng</button>' +
        '<button type="button" class="kt-btn2" data-k="boQua">Bỏ qua (không lưu)</button>' +
        '<button type="button" class="kt-btn2" data-k="luu">💾 Lưu <kbd>Enter</kbd></button>' +
        '<button type="button" class="kt-btn2 kt-btn-gt" data-k="luuGoiTen">💾 Lưu & 🎲 Gọi tên vui <kbd>G</kbd></button>' +
        '<button type="button" class="kt-go kt-go-sm" data-k="luuTiep">💾 Lưu & gọi bạn khác <kbd>Space</kbd></button>'
      : '<button type="button" class="kt-btn2" data-k="luu">← Về sảnh <kbd>Enter</kbd></button>' +
        '<button type="button" class="kt-btn2 kt-btn-gt" data-k="luuGoiTen">🎲 Gọi bạn khác (Gọi tên vui) <kbd>G</kbd></button>' +
        '<button type="button" class="kt-go kt-go-sm" data-k="luuTiep">▶ Lượt tiếp theo <kbd>Space</kbd></button>';
    moLop('<div class="kt-kq">' +
      '<p class="kt-kq-mode">' + icMode(c.mode) + ' ' + esc(MODE[c.mode].ten) + ' · kết quả</p>' +
      '<div class="kt-kq-ten" style="--c:' + mau(c.ten) + '">' + esc(c.ten) + '</div>' +
      '<div class="kt-kq-dau"><div class="kt-kq-so' + (c.chon >= 8 ? ' is-cao' : c.chon < 5 ? ' is-thap' : '') + '"><b>' + c.chon + '</b><small>/10</small></div>' +
        '<div class="kt-kq-ct">' + c.ct + '<p class="kt-kq-goiy">Máy gợi ý <b>' + c.goiY + '</b> điểm — thầy/cô có thể chọn lại:</p></div></div>' +
      '<div class="kt-kq-diem" role="group" aria-label="Điểm miệng">' + so + '</div>' +
      '<div class="kt-act">' + act + '</div>' +
      '<p class="kt-kq-tt" id="ktKqTt">' + esc(c.tt || (luuDuoc ? (S.src.indexOf('sv:') === 0 ? 'Điểm sẽ lên cột “Miệng” của bảng lớp.' : 'Điểm lưu trong danh sách nhanh trên máy này.') : 'Không dùng danh sách — điểm không được lưu.')) + '</p>' +
    '</div>', 'is-kq');
    phimTat();
  }
  function luuKq(tiep) {
    var c = S.cur;
    if (!c || S.busy || S.pha !== 'kq') return;
    var d = c.chon;
    if (!c.kid) {
      S.log.unshift({ ten: c.ten, diem: d, mode: c.mode, luu: false });
      if (tiep === 'gt') { veSanh(); moGoiTen(); } else if (tiep) goiHs(); else veSanh();
      return;
    }
    S.busy = true;
    c.tt = 'Đang lưu…';
    veKq();
    luuDiem(c.kid, d).then(function () {
      S.busy = false;
      S.round[c.kid.id] = { diem: d };
      c.kid.lastMs = Date.now(); c.kid.times = (c.kid.times || 0) + 1; c.kid.lastScore = d;
      S.log.unshift({ ten: c.kid.name, diem: d, mode: c.mode, luu: true, id: c.kid.id });
      bao('✓ Đã lưu ' + d + ' điểm cho ' + c.kid.name + (S.src.indexOf('sv:') === 0 ? ' (cột Miệng)' : ''));
      if (tiep === 'gt') { veSanh(); moGoiTen(); } else if (tiep) goiHs(); else veSanh();
    }).catch(function (e) {
      S.busy = false;
      c.tt = (e && e.message ? e.message : 'Không lưu được') + ' — thử lại nhé.';
      if (S.pha === 'kq') veKq();
    });
  }

  /* ---------------- tong ket ---------------- */
  function tongKet() {
    dongPanel();
    huyHen();
    S.pha = 'tong';
    root.setAttribute('data-pha', 'tong');
    var co = S.log.filter(function (x) { return x.diem !== null; });
    var tb = co.length ? Math.round(co.reduce(function (a, x) { return a + x.diem; }, 0) / co.length * 10) / 10 : null;
    var ds = S.log.slice().reverse();
    moLop('<div class="kt-tong"><h2>📊 Hôm nay đã kiểm tra</h2>' +
      '<p class="kt-tong-tt">' + ds.length + ' lượt' + (tb !== null ? ' · điểm trung bình <b>' + tb + '</b>' : '') + '</p>' +
      (ds.length ? '<ol class="kt-tong-ds">' + ds.map(function (x) {
        return '<li><span class="kt-log-ic">' + icMode(x.mode) + '</span><span class="kt-log-ten">' + esc(x.ten) + '</span>' +
          '<span class="kt-tong-luu">' + (x.diem === null ? 'bỏ qua' : x.luu ? 'đã lưu' : 'không lưu') + '</span>' +
          '<b class="kt-log-d' + (x.diem === null ? ' is-trong' : '') + '">' + (x.diem === null ? '—' : x.diem) + '</b></li>';
      }).join('') + '</ol>' : '<p class="kt-meo">Chưa có lượt nào.</p>') +
      '<div class="kt-act"><button type="button" class="kt-btn2" data-k="dong">✕ Đóng</button>' +
      '<button type="button" class="kt-go kt-go-sm" data-k="veSanh">← Về sảnh <kbd>Space</kbd></button></div></div>', 'is-tong');
    phimTat();
  }

  /* ---------------- bang phu ---------------- */
  function moPanel(html) {
    $('#ktPanelCard').innerHTML = html;
    $('#ktPanel').hidden = false;
    var f = $('#ktPanelCard').querySelector('input, textarea, .kt-go, button');
    if (f) f.focus();
  }
  function dongPanel() { $('#ktPanel').hidden = true; $('#ktPanelCard').innerHTML = ''; }

  function moKhoa(loi) {
    moPanel(
      '<h2>Lớp trên hệ thống</h2>' +
      '<p>Nhập mật khẩu quản trị để lấy danh sách lớp. Điểm chấm sẽ lên cột “Miệng” ở bảng lớp.</p>' +
      '<form class="kt-form" id="ktKhoa">' +
        '<input type="password" id="ktPw" placeholder="Mật khẩu quản trị" autocomplete="current-password" required>' +
        '<div class="kt-form-act"><button type="button" class="kt-btn2" data-k="dongPanel">Huỷ</button><button type="submit" class="kt-go kt-go-sm">Mở danh sách</button></div>' +
      '</form>' +
      '<p class="kt-loi" id="ktLoi"' + (loi ? '' : ' hidden') + '>' + esc(loi || '') + '</p>'
    );
    $('#ktKhoa').addEventListener('submit', function (e) {
      e.preventDefault();
      try { sessionStorage.setItem(PW_KEY, $('#ktPw').value); } catch (x) { /* bo qua */ }
      napLop().then(function () {
        if (!S.classes.length) {
          var l = $('#ktLoi');
          if (!l) return;
          l.hidden = false;
          l.textContent = pw() ? 'Chưa có lớp nào trên hệ thống.' : 'Mật khẩu không đúng.';
          return;
        }
        dongPanel();
        chonNguon('sv:' + S.classes[0].id);
      });
    });
  }

  function moSua(l) {
    moPanel(
      '<h2>' + (l ? 'Sửa danh sách' : 'Tạo danh sách nhanh') + '</h2>' +
      '<p>Mỗi dòng một tên. Danh sách chỉ lưu trên trình duyệt của máy này (dùng chung với “UFO gọi trả bài”), không gửi lên mạng.</p>' +
      '<form class="kt-form" id="ktSua">' +
        '<input type="text" id="ktTenDs" placeholder="Tên lớp, ví dụ: HSK2 tối thứ 3" maxlength="60" required value="' + esc(l ? l.name : '') + '">' +
        '<textarea id="ktDsTen" rows="10" placeholder="Nguyễn Văn An&#10;Trần Thị Bình&#10;…" required>' + esc(l ? l.kids.map(function (k) { return k.name; }).join('\n') : '') + '</textarea>' +
        '<div class="kt-form-act">' +
          (l ? '<button type="button" class="kt-btn2 kt-btn-xoa" id="ktXoaDs">Xoá danh sách</button>' : '') +
          '<button type="button" class="kt-btn2" data-k="dongPanel">Huỷ</button>' +
          '<button type="submit" class="kt-go kt-go-sm">Lưu</button>' +
        '</div>' +
      '</form>'
    );
    var xoa = $('#ktXoaDs');
    if (xoa) xoa.addEventListener('click', function () {
      if (!window.confirm('Xoá danh sách “' + l.name + '” khỏi máy này?')) return;
      ghiDs(docDs().filter(function (x) { return x.id !== l.id; }));
      S.src = '';
      dongPanel();
      chonDau();
    });
    $('#ktSua').addEventListener('submit', function (e) {
      e.preventDefault();
      var ten = $('#ktTenDs').value.trim();
      var cu = {};
      if (l) l.kids.forEach(function (k) { cu[k.name.toLowerCase()] = k; });
      var thay = {};
      var kids = $('#ktDsTen').value.split(/\r?\n/).map(function (s) {
        return s.replace(/^\s*\d+[.)\-\s]+/, '').replace(/\s+/g, ' ').trim();
      }).filter(function (s) {
        var key = s.toLowerCase();
        if (!s || thay[key]) return false;
        thay[key] = 1;
        return true;
      }).map(function (s, i) {
        // Giu lai lich su goi cua em co ten trung voi danh sach cu
        return cu[s.toLowerCase()] || { id: 'k' + Date.now().toString(36) + i, name: s, times: 0, lastMs: 0, scores: [] };
      });
      if (!ten || !kids.length) return;
      var lists = docDs();
      if (l) lists = lists.map(function (x) { return x.id === l.id ? { id: l.id, name: ten, kids: kids } : x; });
      else { l = { id: 'l' + Date.now().toString(36), name: ten, kids: kids }; lists.push(l); }
      ghiDs(lists);
      dongPanel();
      chonNguon('ls:' + l.id);
    });
  }

  function moChonTen() {
    var dem = demTen();
    var ds = S.kids.filter(function (k) { return !S.absent[k.id]; });
    moPanel('<h2>Chọn bạn lên bảng</h2><p>Bạn đã kiểm tra trong vòng này có dấu ✓ — vẫn gọi lại được.</p>' +
      '<div class="kt-chon-ds">' + ds.map(function (k) {
        var r = S.round[k.id];
        return '<button type="button" class="kt-chon-hs' + (r ? ' is-xong' : '') + '" data-k="goiNay" data-v="' + esc(k.id) + '" style="--c:' + mau(k.name) + '" title="' + esc(k.name) + '">' +
          esc(tenNgan(k, dem)) + (r ? ' <small>' + (typeof r.diem === 'number' ? r.diem : '✓') + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="kt-form-act"><button type="button" class="kt-btn2" data-k="dongPanel">Đóng</button></div>');
  }

  function moHuyLuot() {
    moPanel('<h2>Dừng lượt của ' + esc(S.cur.ten) + '?</h2><p>Có thể chấm điểm luôn với phần đã làm, hoặc bỏ lượt này (không lưu gì).</p>' +
      '<div class="kt-form-act"><button type="button" class="kt-btn2" data-k="boLuot">Bỏ lượt, về sảnh</button>' +
      '<button type="button" class="kt-btn2" data-k="chamLuon">Chấm điểm luôn</button>' +
      '<button type="button" class="kt-go kt-go-sm" data-k="dongPanel">Chơi tiếp</button></div>');
  }

  /* ---------------- hanh dong (bam chuot) ---------------- */
  function gHien() { return S.cur && S.cur.g; }
  var HANH = {
    am: function () { S.sound = !S.sound; luuPref(); veNut(); if (S.sound) sndChon(); else imLang(); },
    full: toanManHinh,
    // 2026-12-09 co giao: mo Goi ten vui ngay trong Kiem tra bai cu (khong phai thoat ra); dung chung lop dang chon
    goiTen: function () { moGoiTen(); },
    luuGoiTen: function () { luuKq('gt'); },
    dong: function () { dong(); },
    suaDs: function () { var l = timDs(S.src.slice(3)); if (l) moSua(l); },
    khoa: function () { moKhoa(); },
    taoDs: function () { moSua(null); },
    khongDs: function () { chonNguon('none'); },
    dongPanel: dongPanel,
    mode: function (v) {
      if (!MODE[v] || !coMode(v)) return;
      S.mode = v;
      luuPref();
      sndChon();
      if (S.pha === 'banner' && S.cur) { S.cur.mode = v; veBanner(false); } else if (S.pha === 'sanh') veSanh();
    },
    cai: function (v) {
      var p = String(v).split(':'), n = +p[1];
      if (['gheGiay', 'tocGiay', 'cuocGiay', 'phanXa'].indexOf(p[0]) < 0 || (!n && p[0] !== 'phanXa')) return;
      S[p[0]] = n;
      luuPref();
      veSanh();
    },
    dangLoai: function (v) {
      if (!TEN_LOAI[v]) return;
      var i = S.dangLoai.indexOf(v);
      if (i >= 0) { if (dangCo().length <= 1 && coLoai(S.P, v)) { bao('Cần chọn ít nhất một dạng.'); return; } S.dangLoai.splice(i, 1); }
      else S.dangLoai.push(v);
      luuPref();
      sndChon();
      veSanh();
    },
    hs: function (v) {
      var k = timHs(v);
      if (!k) return;
      if (S.absent[v]) delete S.absent[v]; else { S.absent[v] = 1; delete S.round[v]; }
      veSanh();
    },
    vongMoi: function () { dongPanel(); S.round = {}; datMoc(); if (S.pha !== 'sanh') veSanh(); else veSanh(); bao('↺ Vòng mới — cả lớp lại có thể được gọi.'); },
    goi: function () { goiHs(); },
    chonTen: moChonTen,
    goiNay: function (v) { var k = timHs(v); dongPanel(); if (k) goiHs(k); },
    tongKet: tongKet,
    veSanh: function () { veSanh(); },
    batDau: batDau,
    banKhac: function () { if (S.cur && S.cur.kid) goiHs(null, [S.cur.kid]); },
    vang: function () {
      if (!S.cur || !S.cur.kid) return;
      S.absent[S.cur.kid.id] = 1;
      delete S.round[S.cur.kid.id];
      bao('🚫 ' + S.cur.kid.name + ' vắng hôm nay');
      goiHs(null, [S.cur.kid]);
    },
    huyLuot: moHuyLuot,
    boLuot: function () { dongPanel(); if (S.cur && !S.cur.kid) S.luotSo = Math.max(0, S.luotSo - 1); veSanh(); },
    chamLuon: function () { dongPanel(); ketThuc(); },
    // trong tro choi
    nghe: function () { var g = gHien(); if (g && S.cur.mode === 'cuoc' && !g.cuoc) return; var q = g && (g.q || g.the); if (q && q.doc) { var s = S.sound; S.sound = true; docTrung(q.doc); S.sound = s; } },
    lo: function () {
      var g = gHien();
      if (g && S.cur.mode === 'kb' && g.doan) { g.lo = true; KHOBAU.ve(); return; }
      if (g) loCau(g);
    },
    opt: function (v) { var g = gHien(); if (g) chonDa(g, +v); },
    cuoc: function (v) { if (S.cur && S.cur.mode === 'cuoc') CUOC.datCuoc(+v); },
    xepTu: function (v) { if (Date.now() - chanClick > 300) xepThem(+v); },
    xepBo: function (v) { if (Date.now() - chanClick > 300) xepBo(+v); },
    xepLai: function () { xepDoi(function (tt) { tt.dat = []; }); },
    noiTrai: function (v) { noiBam('T', +v); },
    noiPhai: function (v) { noiBam('P', +v); },
    tiep: function () { var g = gHien(); if (g && g.cho) boCho(g); },
    cham: function (v) {
      var m = S.cur && S.cur.mode;
      if (m === 'hop') HOP.cham(+v); else if (m === 'thang') THANG.cham(+v); else if (m === 'boc') BOC.cham(+v);
      else if (m === 'dang') DANG.cham(+v); else if (m === 'quay') QUAY.cham(+v);
      else if (m === 'min') MIN.cham(+v); else if (m === 'kb') KHOBAU.cham(+v);
      else if (m === 'tieu') TIEU.cham(+v); else if (m === 'co') CO.cham(+v);
      else if (GAME[m] && GAME[m].chuoi) GAME[m].cham(+v);
    },
    hop: function (v) { HOP.mo(+v); },
    doiCau: function () { if (S.cur && S.cur.mode === 'dang') DANG.doiCau(); else HOP.doiCau(); },
    quay: function () { QUAY.quay(); },
    oMin: function (v) { MIN.mo(+v); },
    latThe: function (v) { LAT.lat(+v); },
    tieuVong: function (v) { TIEU.nem(+v); },
    coGieo: function () { CO.gieo(); },
    tg50: function () { THANG.tg50(); },
    tgBan: function () { THANG.tgBan(); },
    gheBat: function () { GHE.batDung(); },
    ghe: function (v) { GHE.cham(v); },
    boc: function (v) { BOC.boc(+v); },
    // ket qua
    diem: function (v) { if (S.cur && !S.busy) { S.cur.chon = +v; sndChon(); veKq(); } },
    luu: function () { luuKq(false); },
    luuTiep: function () { luuKq(true); },
    boQua: function () {
      var c = S.cur;
      if (!c || S.busy) return;
      if (c.kid) { S.round[c.kid.id] = { diem: null }; S.log.unshift({ ten: c.kid.name, diem: null, mode: c.mode, luu: false }); }
      veSanh();
    },
    vangKq: function () {
      var c = S.cur;
      if (!c || !c.kid || S.busy) return;
      S.absent[c.kid.id] = 1;
      delete S.round[c.kid.id];
      veSanh();
    }
  };
  function bam(e) {
    var b = e.target.closest('[data-k]');
    if (!b || b.disabled || !root.contains(b)) return;
    var f = HANH[b.getAttribute('data-k')];
    if (f) { e.preventDefault(); f(b.getAttribute('data-v'), b); }
  }

  /* ---------------- phim tat ---------------- */
  function phimTat() {
    var t = '', g = gHien();
    if (S.pha === 'sanh') t = S.loai.length ? 'Space gọi học sinh · 1–9 chọn trò · F toàn màn hình · M tắt/bật tiếng · Esc đóng' : 'Esc đóng';
    else if (S.pha === 'banner') t = 'Space bắt đầu · 1–9 đổi trò · Esc về sảnh';
    else if (S.pha === 'kq') t = 'Space ' + (S.cur && S.cur.kid ? 'lưu & gọi bạn khác' : 'lượt tiếp') + ' · G ' + (S.cur && S.cur.kid ? 'lưu & ' : '') + 'Gọi tên vui · Enter ' + (S.cur && S.cur.kid ? 'lưu' : 'về sảnh') + ' · gõ 0–9 (1 rồi 0 = 10) để đổi điểm · Esc về sảnh';
    else if (S.pha === 'tong') t = 'Space về sảnh · Esc về sảnh';
    else if (S.pha === 'choi' && g) {
      var m = S.cur.mode;
      if (g.cho) t = 'Space tiếp tục';
      else if (m === 'hop') t = g.dang < 0 ? '1–9, 0 mở hộp' : 'Enter xem đáp án · → đúng · ↓ gần đúng · ← sai · A–D chọn đáp án · X đổi câu · S đọc to';
      else if (m === 'thang') t = 'Enter xem đáp án · → đúng · ← sai · A–D chọn đáp án · 5 = 50:50 · H hỏi bạn · S đọc to';
      else if (m === 'ghe') t = 'Space ' + (g.chay ? 'tạm dừng' : 'bắt đầu') + ' · → đúng · ← sai · ↓ bỏ qua · Enter xem đáp án';
      else if (m === 'boc') t = g.dang < 0 ? '1–4 bốc lá ở chồng tương ứng' : 'Enter xem đáp án · 0–3 chấm điểm · A–D chọn đáp án · S đọc to';
      else if (m === 'dang') t = 'Enter xem đáp án · → đúng · ↓ gần đúng · ← sai · A–D chọn đáp án · X đổi câu · S đọc to';
      else if (m === 'quay') t = g.dang < 0 ? 'Space quay bánh xe' : 'Enter xem đáp án · → đúng · ↓ gần đúng · ← sai · A–D chọn đáp án · S đọc to';
      else if (m === 'min') t = g.dang < 0 ? 'A / B / C chọn ô' : 'Enter xem đáp án · → đúng · ← sai · A–D chọn đáp án · S đọc to';
      else if (m === 'lat') t = 'Bấm 2 thẻ theo số em nói · máy tự chấm';
      else if (m === 'tieu') t = g.dang < 0 ? '1 vòng ngoài · 2 vòng giữa · 3 hồng tâm' : 'Enter xem đáp án · → trúng · ← trượt · A–D chọn đáp án · S đọc to';
      else if (m === 'co') t = !g.dang ? 'Space gieo xúc xắc' : 'Enter xem đáp án · → đúng (đi) · ← sai (đứng yên) · A–D chọn đáp án · S đọc to';
      else if (m === 'tau' || m === 'keo' || m === 'phao') t = 'Enter xem đáp án · → đúng · ↓ gần đúng · ← sai · A–D chọn đáp án · S đọc to';
      else if (m === 'cuoc') t = !g.cuoc ? '1 · 2 · 3 đặt cược số sao' : '→ đúng · ↓ gần đúng · ← sai · Enter xem đáp án (dừng đồng hồ) · A–D chọn đáp án · S đọc to';
      else if (m === 'toc') t = '→ đúng · ← sai · Enter xem đáp án (dừng đồng hồ) · A–D chọn đáp án · S đọc to';
      else if (m === 'kb') t = g.doan ? 'Enter xem từ khoá · → giải đúng · ← chưa đúng' : 'Enter xem đáp án · → đúng · ← sai · A–D chọn đáp án · S đọc to';
      t += ' · Esc dừng lượt';
    }
    $('#ktPhim').textContent = t;
    // Dang choi / cham diem thi khong cho doi lop (tranh luu nham sang lop khac)
    $('#ktSrc').disabled = S.pha !== 'sanh';
    $('#ktEdit').disabled = S.pha !== 'sanh';
  }

  function toanManHinh() {
    if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen(); }
    else if (root.requestFullscreen) root.requestFullscreen().catch(function () { /* bo qua */ });
  }
  function nhapDiem(d) {
    var now = Date.now();
    if (d === '0' && S.soCu === '1' && now - S.soMs < 900) { S.cur.chon = 10; S.soCu = ''; }
    else { S.cur.chon = +d; S.soCu = d; S.soMs = now; }
    sndChon();
    veKq();
  }
  function banPhimDung(nut) {
    try { return nut && nut.matches(':focus-visible'); } catch (e) { return false; }
  }

  function phim(e) {
    if (!root || root.hidden) return;
    if (document.documentElement.classList.contains('gt-open')) return; // Goi ten vui dang mo de len tren
    var trongO = e.target && /input|select|textarea/i.test(e.target.tagName);
    if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      if (!$('#ktPanel').hidden) dongPanel();
      else if (S.pha === 'choi') moHuyLuot();
      else if (S.pha === 'goi' || S.pha === 'banner' || S.pha === 'kq' || S.pha === 'tong') { if (!S.busy) veSanh(); }
      else if (!document.fullscreenElement) dong();
      return;
    }
    if (trongO) return;
    // Man kiem tra dang mo thi phim tat cua tro choi phia sau khong duoc chay
    e.stopImmediatePropagation();
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var nut = e.target && e.target.tagName === 'BUTTON' && root.contains(e.target) ? e.target : null;
    var space = e.code === 'Space' || e.key === ' ', enter = e.key === 'Enter';
    if (!$('#ktPanel').hidden) {
      if (nut && (space || enter)) { e.preventDefault(); nut.click(); }
      return;
    }
    // Nguoi dung tab den nut bang ban phim: Enter bam dung nut do
    if (enter && banPhimDung(nut)) { e.preventDefault(); nut.click(); return; }
    var k = (e.key || '').toLowerCase();
    if (space || enter || /^Arrow/.test(e.key)) e.preventDefault();
    if (k === 'f') { toanManHinh(); return; }
    if (k === 'm') { HANH.am(); return; }
    var so = e.key.length === 1 && e.key >= '0' && e.key <= '9';
    switch (S.pha) {
      case 'sanh':
        if (space) goiHs();
        else if (so && +e.key >= 1 && +e.key <= MODE_DS.length) HANH.mode(MODE_DS[+e.key - 1]);
        break;
      case 'banner':
        if (space || enter) batDau();
        else if (so && +e.key >= 1 && +e.key <= MODE_DS.length) HANH.mode(MODE_DS[+e.key - 1]);
        break;
      case 'kq':
        if (space) luuKq(true);
        else if (enter) luuKq(false);
        else if (k === 'g') luuKq('gt');
        else if (so && !S.busy) nhapDiem(e.key);
        break;
      case 'tong':
        if (space || enter) veSanh();
        break;
      case 'choi':
        var g = gHien();
        if (!g) break;
        if (k === 's' && !(S.cur.mode === 'ghe')) { HANH.nghe(); break; }
        if (g.cho) { if (space || enter || e.key === 'ArrowRight') boCho(g); break; }
        if (S.cur.mode === 'ghe') {
          if (space) GHE.batDung(); else GHE.phim(e, k, g);
          break;
        }
        if (GAME[S.cur.mode].phim(e, k, g)) break;
        if (space && g.q && !g.lo) loCau(g);
        break;
    }
  }

  /* ---------------- mo / dong ---------------- */
  function mo(opt) {
    opt = opt || {};
    if (!S.built) dung();
    napPref();
    S.goc = opt;
    S.P = chuanHoa(opt);
    S.loai = loaiCo(S.P);
    S.nhan = str(opt.nhan);
    var ky = S.nhan + '|' + S.P.vocab.length + '|' + S.P.mcs.length + '|' + S.P.sorts.length + '|' + S.P.soTrans + '|' + S.P.soHt;
    if (ky !== S.ky) { S.ky = ky; S.nho = { da: {}, luot: {}, loai: {} }; }
    S.nho.phu = opt.phuTu && typeof opt.phuTu.co === 'function' ? opt.phuTu : null;
    root.hidden = false;
    document.documentElement.classList.add('kt-open');
    S.pha = 'sanh';
    // Dang nap danh sach: chua cho goi (tranh choi an danh vi danh sach chua ve)
    S.dangTai = true;
    S.kids = [];
    veNut();
    napNguon();
    veSanh();
    napLop().then(chonDau);
  }
  function dong() {
    if (window.NhacNen) window.NhacNen.tat();
    if (!root) return;
    huyHen();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    imLang();
    dongPanel();
    dongLop();
    S.pha = 'sanh';
    S.cur = null;
    S.busy = false;
    root.hidden = true;
    man.innerHTML = '';
    document.documentElement.classList.remove('kt-open');
  }

  LOI.mo = mo;
  LOI.dong = dong;
  window.LopKiemTra = LOI;
})();
