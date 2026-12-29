/* ══════════════════════════════════════════════════════════════════
   TRANG TRO CHOI TU HOC  (/game) — hoc sinh tu choi o nha
   ------------------------------------------------------------------
   Mot trang duy nhat phuc vu ca hai:
     · hoc sinh tu choi  — co dong ho, co diem
     · thay/co chieu lop — chu to, khong dem nguoc

   Danh sach bai lay tu APP_DATA (public/js/data.js) nen PHU DU
   moi cap do va moi bai dang co tren web — chon bai nao thi tro
   choi lay dung tu vung cua bai do.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var $ = function (s, g) { return (g || document).querySelector(s); };
  var $all = function (s, g) { return Array.prototype.slice.call((g || document).querySelectorAll(s)); };

  var state = {
    cheDo: 'hoc',
    level: 'hsk1',
    lessons: [],      // [{url, ten, so}]
    picked: {},       // url -> 1
    phien: null,      // phien choi dang mo
    tro: '',          // tro choi gan nhat (nut Choi ngay)
    goiY: '',         // tro dang hien o the Choi ngay
    loc: '',          // nhom dang loc ('' = tat ca)
    man: null,        // man dang choi (null = choi tron)
    banDo: false      // dang xem ban do man cua state.tro
  };

  /* ---------------- nho lua chon ---------------- */
  function luu() {
    try {
      localStorage.setItem('hyv_game', JSON.stringify({
        cheDo: state.cheDo, level: state.level, picked: Object.keys(state.picked), tro: state.tro
      }));
    } catch (e) { /* bo qua */ }
  }
  var chuaTungChon = false; // lan dau vao San choi (chua luu lua chon nao) -> tu chon theo cap em dang hoc
  function doc() {
    try {
      var d = JSON.parse(localStorage.getItem('hyv_game') || '{}');
      if (d.level) state.level = d.level;
      if (typeof d.tro === 'string') state.tro = d.tro;
      if (Array.isArray(d.picked)) d.picked.forEach(function (u) { state.picked[u] = 1; });
      chuaTungChon = !d.level || !Array.isArray(d.picked) || !d.picked.length;
    } catch (e) { chuaTungChon = true; }
  }
  /* Ra soat bo cuc 2026-12-08: truoc day o cap do luon mac dinh "HSK 1" (giao trinh cu) va moi tro bi khoa cho toi
     khi em tu chon bai. Gio: chua tung chon thi lay CAP EM DANG HOC (giong trang chu: tai khoan -> may -> bai mo
     gan nhat) va chon san cac bai em da hoc (chua hoc bai nao thi Bai 1) -> vao la choi duoc. */
  function docJSON(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function capDangHoc() {
    var a = docJSON('hyv_auth'), c = '';
    if (a && a.user) c = a.user.capHoc || '';
    else c = (docJSON('hyv_cap_hoc') || {}).lv || '';
    if (!c) c = (docJSON('hyv_last_lesson') || {}).levelId || '';
    if (capDo().some(function (l) { return l.id === c; })) return c;
    // chua ghim cap, chua co bai mo gan nhat: lay cap em da hoc nhieu bai nhat
    var nhat = '', soNhat = 0;
    capDo().forEach(function (l) { var n = baiDaHoc(l.id).length; if (n > soNhat) { soNhat = n; nhat = l.id; } });
    return nhat;
  }
  function baiDaHoc(level) {
    var diem = docJSON('hyv_lesson_scores') || {}, mo = docJSON('hyv_visited_lessons') || {};
    return baiCua(level).filter(function (l) {
      return mo[l.url] || (diem[l.url] && Object.keys(diem[l.url]).length);
    });
  }
  function chonSanTheoCap(level) {
    state.picked = {};
    var ds = baiDaHoc(level);
    if (!ds.length) ds = baiCua(level).slice(0, 1);
    ds.forEach(function (l) { state.picked[l.url] = 1; });
  }
  function macDinhTheoCapHoc() {
    if (!chuaTungChon) return;
    // khach moi / chua hoc bai nao: HSK 1 giao trinh moi (cap trang chu goi y cho nguoi moi bat dau), Bai 1
    var c = capDangHoc() || (capDo().some(function (l) { return l.id === 'hsk1v3'; }) ? 'hsk1v3' : '');
    if (!c) return;
    state.level = c;
    chonSanTheoCap(c);
  }

  /* ---------------- danh sach cap do & bai ---------------- */
  // data.js khai bao `const APP_DATA` nen bien nam o pham vi script
  // chung chu KHONG gan len window — phai doc thang bang typeof.
  function duLieu() {
    return (typeof APP_DATA !== 'undefined') ? APP_DATA : {};
  }

  function capDo() {
    var D = duLieu();
    return (D.levels || []).filter(function (l) {
      return (D.lessons && D.lessons[l.id] || []).length;
    });
  }
  function baiCua(level) {
    var D = duLieu();
    var ds = (D.lessons && D.lessons[level]) || [];
    return ds.filter(function (b) { return b && b.fullPageUrl; }).map(function (b, i) {
      return {
        url: b.fullPageUrl,
        so: b.number || b.id || (i + 1),
        ten: b.title || b.name || ('Bài ' + (i + 1))
      };
    });
  }

  /* ---------------- nap tu vung cua mot bai ----------------
     File du lieu bai hoc la script gan bien toan cuc (vocabData...),
     nen nap trong iframe an de khong lam ban bien cua trang nay va
     de bai sau khong de len bai truoc.                              */
  var kho = {};
  // Anh cua phan Hoc truc quan: chi lay anh co nhan dung y tu do ("面条儿 — mì sợi"), khong lay anh minh hoa cum tu
  function hinhCuaTu(t) {
    var ra = {};
    if (!t) return ra;
    ((t.khoiDong || {}).mon || []).forEach(function (m) { if (m && m.ten && m.src) ra[m.ten] = m.src; });
    (t.capTu || []).forEach(function (c) {
      (c.anh || []).forEach(function (a) { var m = /^([㐀-鿿]+)\s*(?:—|–|-|:|$)/.exec(a && a.chu || ''); if (m && a.src && !ra[m[1]]) ra[m[1]] = a.src; });
    });
    return ra;
  }
  function napBai(url) {
    if (kho[url]) return Promise.resolve(kho[url]);
    var src = url.replace('/lessons/', '/js/').replace('.html', '-data.js');
    return new Promise(function (resolve) {
      var ifr = document.createElement('iframe');
      ifr.style.display = 'none';
      document.body.appendChild(ifr);
      var xong = false;
      function tra(ds) {
        if (xong) return;
        xong = true;
        kho[url] = ds;
        try { document.body.removeChild(ifr); } catch (e) { /* bo qua */ }
        resolve(ds);
      }
      var d = ifr.contentDocument;
      var sc = d.createElement('script');
      sc.src = src;
      sc.onload = function () {
        var raw = (ifr.contentWindow && ifr.contentWindow.vocabData) || [];
        var hinh = hinhCuaTu((ifr.contentWindow && ifr.contentWindow.trucQuanData) || null);
        tra(raw.filter(function (v) { return v && v.zh && v.vn; }).map(function (v) {
          return {
            zh: v.zh, py: v.py || '', vn: v.vn, hv: v.hv || '',
            url: url, // bai cua tu: nho-tu.js xep tu sai vao lich on
            hinh: hinh[v.zh] || '', // anh that dung tu nay (tro Nhin tranh doc chu)
            em: v.em || '', pos: v.pos || '',     // pos: tro xep tu theo tu loai can
            hanzi: Array.isArray(v.hanzi) ? v.hanzi : [],
            // cau vi du cua tu: On bai cu (on-bai-cu.js) dung cho dang 'dien tu vao cau'
            ex_zh: v.ex_zh || '', ex_py: v.ex_py || '', ex_vn: v.ex_vn || ''
          };
        }));
      };
      sc.onerror = function () { tra([]); };
      d.body.appendChild(sc);
      setTimeout(function () { tra([]); }, 8000);   // file hong thi khong treo mai
    });
  }
  /* ---------------- nap cau cua bai (cho tro dung cau) ----------------
     Cau sap xep (sorts) va trac nghiem (mcs) cua tung bai nam trong file du lieu
     Che do lop hoc /js/lop-<cap>.js (tools/build-lop.js) — gan window.LOP_DATA[cap]. */
  var napLopHua = {};
  function napLop(level) {
    if (!napLopHua[level]) {
      napLopHua[level] = new Promise(function (resolve) {
        var sc = document.createElement('script');
        sc.src = '/js/lop-' + level + '.js';
        sc.onload = function () { resolve((window.LOP_DATA && window.LOP_DATA[level]) || []); };
        sc.onerror = function () { delete napLopHua[level]; resolve([]); };
        document.head.appendChild(sc);
      });
    }
    return napLopHua[level];
  }
  // loai: 'sorts' | 'mcs' — gop cau cua cac bai dang chon (khop theo duong dan bai, khong thi theo so bai)
  function napCauDaChon(loai) {
    var ds = state.lessons.filter(function (l) { return state.picked[l.url]; });
    return napLop(state.level).then(function (list) {
      var out = [];
      ds.forEach(function (l) {
        var b = null;
        for (var i = 0; i < list.length && !b; i++) if (list[i].url === l.url) b = list[i];
        for (i = 0; i < list.length && !b; i++) if (String(list[i].n) === String(l.so)) b = list[i];
        // _url: bai cua cau (tro cau ghi cau em lam sai vao kho "Câu em từng sai" — tro-nha-cau.js)
        if (b && Array.isArray(b[loai])) out = out.concat(b[loai].map(function (q) { var c = {}; for (var k in q) c[k] = q[k]; c._url = l.url; return c; }));
      });
      return out;
    });
  }

  /* Bai it tu (duoi NhieuMuon.IT tu): lay them tu cua bai cung cap gan nhat CHI de lam dap an nhieu (nhieu-muon.js).
     Tu muon khong vao vocab cua tro -> khong thanh cau hoi, khong vao lich on / Tu kho / danh sach tu sai. */
  function napMuon(vocab) {
    var NM = window.NhieuMuon;
    if (!NM || !vocab || vocab.length >= NM.IT) return Promise.resolve([]);
    var urls = [];
    vocab.forEach(function (v) { if (v.url && urls.indexOf(v.url) < 0) urls.push(v.url); });
    return NM.tai(urls, vocab.length).catch(function () { return []; });
  }
  // Tu sai cua bai nay co duoc THEM vao lich on khong: bai em da hoc, hoac thuoc cap em dang hoc.
  // Choi thu bai cap khac (xem thu) thi khong day tu la vao lich on.
  function baiVaoLichOn() {
    var diem = docJSON('hyv_lesson_scores') || {}, mo = docJSON('hyv_visited_lessons') || {}, cap = capDangHoc();
    return function (url) { return !!(mo[url] || diem[url] || !cap || cap === state.level); };
  }
  function napDaChon() {
    return napTuBai(state.lessons.filter(function (l) { return state.picked[l.url]; }).map(function (l) { return l.url; }));
  }
  function napTuBai(urls) {
    return Promise.all(urls.map(napBai)).then(function (phan) {
      var ra = [], thay = {}, duocThem = baiVaoLichOn();
      phan.forEach(function (ds) {
        ds.forEach(function (v) {
          if (thay[v.zh]) return;
          thay[v.zh] = 1;
          v.on = duocThem(v.url) ? 1 : 0;
          ra.push(v);
        });
      });
      return ra;
    });
  }

  /* ---------------- ve man chuan bi ---------------- */
  function veCapDo() {
    var sel = $('#ghLevel');
    sel.innerHTML = capDo().map(function (l) {
      return '<option value="' + l.id + '">' + l.name + '</option>';
    }).join('');
    if (!capDo().some(function (l) { return l.id === state.level; })) {
      state.level = (capDo()[0] || {}).id || 'hsk1';
    }
    sel.value = state.level;
    sel.addEventListener('change', function () {
      state.level = sel.value;
      state.picked = {};
      // doi cap: chon san cac bai em da hoc o cap do (chua hoc bai nao thi de em tu chon)
      baiDaHoc(state.level).forEach(function (l) { state.picked[l.url] = 1; });
      veBai();
      luu();
    });
  }

  function veBai() {
    state.lessons = baiCua(state.level);
    var wrap = $('#ghLessons');
    if (!state.lessons.length) {
      wrap.innerHTML = '<span class="gh-trong">Cấp này chưa có bài nào.</span>';
      demBai();
      return;
    }
    wrap.innerHTML = state.lessons.map(function (l) {
      return '<button type="button" class="gh-bai-o' + (state.picked[l.url] ? ' on' : '') +
        '" data-url="' + l.url + '" title="' + String(l.ten).replace(/"/g, '&quot;') + '">Bài ' + l.so + '</button>';
    }).join('');
    $all('.gh-bai-o', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        var u = b.getAttribute('data-url');
        if (state.picked[u]) delete state.picked[u]; else state.picked[u] = 1;
        b.classList.toggle('on');
        demBai();
        luu();
      });
    });
    demBai();
  }

  function demBai() {
    var ds = state.lessons.filter(function (l) { return state.picked[l.url]; });
    var p = $('#ghCount');
    if (!ds.length) {
      p.innerHTML = 'Chưa chọn bài nào — bấm vào số bài ở trên.';
      p.classList.remove('on');
      moChon(true); // chua co bai thi khong choi duoc: mo san phan chon bai
    } else {
      p.innerHTML = '✓ Đang chọn: <b>' + ds.map(function (l) { return 'Bài ' + l.so; }).join(' · ') + '</b>';
      p.classList.add('on');
    }
    veTom(ds);
    veTro();
    veNgay();
  }

  /* ---------------- phan chon bai (thu gon) ---------------- */
  function moChon(mo) {
    $('#ghChonThan').hidden = !mo;
    $('#ghChonNut').setAttribute('aria-expanded', mo ? 'true' : 'false');
    $('#ghChonDoi').textContent = mo ? 'Xong' : 'Đổi bài';
  }
  // "1–4, 7, 9"
  function gonSo(ds) {
    var so = ds.map(function (l) { return Number(l.so); });
    if (so.some(isNaN)) return ds.map(function (l) { return l.so; }).join(', ');
    so.sort(function (a, b) { return a - b; });
    var ra = [];
    for (var i = 0; i < so.length; i++) {
      var j = i;
      while (j + 1 < so.length && so[j + 1] === so[j] + 1) j++;
      ra.push(j - i >= 2 ? so[i] + '–' + so[j] : so.slice(i, j + 1).join(', '));
      i = j;
    }
    return ra.join(', ');
  }
  function veTom(ds) {
    var cap = capDo().filter(function (l) { return l.id === state.level; })[0];
    $('#ghChonTom').textContent = (cap ? cap.name : '') + ' · ' +
      (!ds.length ? 'chưa chọn bài' : ds.length === state.lessons.length ? 'tất cả ' + ds.length + ' bài' : 'Bài ' + gonSo(ds));
  }

  /* ---------------- danh sach tro choi ---------------- */
  // Nhom tro: moi tro nam trong 1 nhom; tro co nghe thi hien them khi loc "Nghe" (NGHE)
  var NHOM = [
    { id: 'mua', ten: 'Đang mùa lễ hội', ic: '🎉', ds: ['noel', 'noel-goi', 'noel-cay', 'noel-truot', 'tet-phao', 'tet-banh', 'tet-den', 'tet-loc'] },
    { id: 'noi', ten: 'Luyện phát âm', ic: '🎤', ds: ['pinyin', 'gochu', 'noiam', 'doctranh'] },
    { id: 'phanxa', ten: 'Nhanh tay nhanh mắt', ic: '⚡', ds: ['chemqua', 'zombie', 'chaydua', 'thienthach', 'keoco', 'doantau', 'tocdo'] },
    { id: 'suyluan', ten: 'Suy luận', ic: '🧠', ds: ['domin', 'manhghep'] },
    { id: 'ghep', ten: 'Ghép chữ, ghép câu', ic: '🧩', ds: ['vuonchu', 'bothu', 'keotha', 'tubay', 'noitoa'] },
    { id: 'on', ten: 'Ôn kỹ', ic: '📖', ds: ['onbaicu', 'thelat'] },
    { id: 'vandong', ten: 'Vận động với camera', ic: '🤸', ds: ['nghieng', 'vd_chem', 'vd_theduc', 'vd_ngoisao', 'vd_dam'] }
  ];
  var NGHE = { pinyin: 1, noiam: 1, doctranh: 1, tocdo: 1, keoco: 1, doantau: 1, domin: 1, manhghep: 1, zombie: 1, chemqua: 1, chaydua: 1, 'noel-cay': 1, 'tet-den': 1, onbaicu: 1 };
  // Tro Noel chi hien trong mua Noel 17/11–25/12 (gio VN) — het mua thi nhom "Đang mùa lễ hội" chi con tro Tet
  function noelMua() { var md = new Date(Date.now() + 7 * 3600000).toISOString().slice(5, 10); return md >= '11-17' && md <= '12-25'; }
  function anTro(k) { return /^noel/.test(k) && !noelMua(); }
  function cacNhom() {
    var con = {}, kho = window.Arcade.danhSach().filter(function (g) { return !anTro(g.key); });
    kho.forEach(function (g) { con[g.key] = g; });
    var ra = NHOM.map(function (n) {
      return { id: n.id, ten: n.ten, ic: n.ic, ds: n.ds.filter(function (k) { return con[k]; }).map(function (k) { var g = con[k]; delete con[k]; return g; }) };
    });
    var le = kho.filter(function (g) { return con[g.key]; }); // tro moi chua xep nhom
    if (le.length) ra.push({ id: 'khac', ten: 'Trò khác', ic: '🎮', ds: le });
    return ra.filter(function (n) { return n.ds.length; });
  }

  /* ---------------- the "Choi ngay" ---------------- */
  function hopGoiY(k) { // tro goi y: khong can camera, khong phai man chon rieng
    return window.Arcade.kho[k] && !anTro(k) && !/^(vd_|nghieng$|onbaicu$|thelat$)/.test(k);
  }
  function veNgay() {
    var k = state.goiY;
    if (!hopGoiY(k)) k = state.goiY = hopGoiY(state.tro) ? state.tro : 'chemqua';
    var g = window.Arcade.kho[k];
    if (!g) { $('#ghNgay').hidden = true; return; }
    var co = state.lessons.some(function (l) { return state.picked[l.url]; });
    $('#ghNgayNho').textContent = k === state.tro ? 'Chơi tiếp' : 'Thử trò này nhé';
    $('#ghNgayTen').textContent = g.ten;
    $('#ghNgayTranh').innerHTML = tranhCua(g);
    $('#ghNgayTranh').style.setProperty('--nen', g.nen || '');
    $('#ghChoi').disabled = !co;
    var yeu = 0;
    if (co && window.NhoTu && !/^(bothu|vuonchu|tubay|noitoa|pinyin|noiam)$/.test(k)) yeu = window.NhoTu.demYeu(state.picked);
    $('#ghNgayYeu').hidden = !yeu;
    if (yeu) $('#ghNgayYeu').innerHTML = '🎯 <b>' + yeu + ' từ</b> em từng làm sai sẽ được hỏi lại trước';
  }
  function troKhac() {
    var ds = window.Arcade.danhSach().map(function (g) { return g.key; }).filter(function (k) { return hopGoiY(k) && k !== state.goiY; });
    if (!ds.length) return;
    state.goiY = ds[Math.floor(Math.random() * ds.length)];
    veNgay();
  }
  function tranhCua(g) {
    if (TRANH[g.key]) return '<img class="gh-game-anh" src="/images/tro-choi/' + g.key + '.svg?v=' + TRANH_V + '" alt="" decoding="async">';
    return '<span class="gh-game-chu">' + (g.chu || '') + '</span><span class="gh-game-emoji">' + g.emoji + '</span>';
  }

  // Tranh minh hoa ve rieng cho tung tro (public/images/tro-choi/<key>.svg); tro moi chua co tranh thi dung emoji
  var TRANH = { tocdo: 1, thelat: 1, keoco: 1, doantau: 1, manhghep: 1, zombie: 1, chemqua: 1, nghieng: 1, domin: 1, keotha: 1,
    vd_chem: 1, vd_theduc: 1, vd_ngoisao: 1, vd_dam: 1, noel: 1 };
  TRANH['noel-goi'] = 1; // 🎁 Xưởng gói quà (tro-nha-noel-goi.js)
  var TRANH_V = '2';
  TRANH.doctranh = 1; TRANH.vuonchu = 1; TRANH.pinyin = 1; TRANH.noiam = 1; TRANH.gochu = 1; // Vườn ghép chữ (tro-nha-vuonchu.js)
  // Nhin tranh doc chu (tro-nha-doctranh.js)
  TRANH['noel-cay'] = 1; // 🎄 Trang tri cay thong theo loi (tro-nha-noel-cay.js)
  TRANH['noel-truot'] = 1; // Trượt tuyết qua cổng chữ (tro-nha-noel-truot.js)
  // 🧧 Bo tro mua Tet (tro-nha-tet*.js)
  TRANH['tet-phao'] = 1; TRANH['tet-banh'] = 1; TRANH['tet-den'] = 1; TRANH['tet-loc'] = 1;
  function veTro() {
    var wrap = $('#ghGames');
    var soBai = state.lessons.filter(function (l) { return state.picked[l.url]; }).length;
    var nhom = cacNhom();
    veLoc(nhom);
    if (state.loc === 'nghe') nhom = [{ id: 'nghe', ten: 'Có luyện nghe', ic: '👂', ds: window.Arcade.danhSach().filter(function (g) { return NGHE[g.key]; }) }];
    else if (state.loc) nhom = nhom.filter(function (n) { return n.id === state.loc; });
    wrap.innerHTML = nhom.map(function (n) {
      return '<section class="gh-nhom" aria-labelledby="ghN_' + n.id + '"><h2 class="gh-nhom-ten" id="ghN_' + n.id + '"><span aria-hidden="true">' + n.ic + '</span> ' + n.ten +
        ' <small>' + n.ds.length + ' trò</small></h2><div class="gh-games">' + n.ds.map(theTro).join('') + '</div></section>';
    }).join('');
    function theTro(g) {
      var moTa = state.cheDo === 'lop' ? (g.moTaLop || g.moTa) : g.moTa;
      // Tro nao co tranh rieng thi dung tranh, khong thi dung emoji co lon.
      var coTranh = TRANH[g.key];
      var hinh = coTranh
        ? '<img class="gh-game-anh" src="/images/tro-choi/' + g.key + '.svg?v=' + TRANH_V + '" alt="" loading="lazy" decoding="async">'
        : g.anh
        ? '<span class="gh-game-hinh" style="background-image:url(\'' + g.anh + '\')"></span>'
        : '<span class="gh-game-emoji">' + g.emoji + '</span>';
      // Ky luc ca nhan cua tro nay (tro-nha.js luu khi ket thuc van)
      var kl = window.TroNha && window.TroNha.docKyLuc ? window.TroNha.docKyLuc(g.key) : 0;
      var man = coMan(g.key) && window.ManChoi ? { co: window.ManChoi.tong(g.key, state.level), max: cacMan().length * 3 } : null;
      return '<button type="button" class="gh-game" data-game="' + g.key + '"' + (soBai || man ? '' : ' disabled') + '>' +
        '<span class="gh-game-tranh' + (coTranh ? ' co-tranh' : '') + '" style="--nen:' + (g.nen || '') + '">' +
          (coTranh ? '' : '<span class="gh-game-chu" aria-hidden="true">' + (g.chu || '') + '</span>') +
          hinh +
        '</span>' +
        '<span class="gh-game-duoi">' +
          '<span class="gh-game-ten">' + g.ten + '</span>' +
          '<span class="gh-game-mo">' + moTa + '</span>' +
          '<span class="gh-game-chan">' +
            '<span class="gh-game-nhan">' + (man ? '<span class="gh-game-sao' + (man.co ? ' co' : '') + '" aria-label="' + man.co + ' trên ' + man.max + ' sao màn">★ ' + man.co + '/' + man.max + '</span>' : '') +
            (kl > 0 || !man ? '<span class="gh-game-kl' + (kl > 0 ? ' has-kl' : '') + '">' + (kl > 0 ? (man ? '<span aria-label="Kỷ lục">🏆</span> <b>' : '🏆 Kỷ lục <b>') + kl + '</b>' : '✨ Chưa chơi') + '</span>' : '') + '</span>' +
            '<span class="gh-game-choi" aria-hidden="true">' + (man ? 'Chọn màn ▶' : 'Chơi ngay ▶') + '</span>' +
          '</span>' +
        '</span>' +
      '</button>';
    }
    if (!soBai) {
      wrap.insertAdjacentHTML('afterbegin', '<p class="gh-nhac">Chưa chọn bài nào ở trên: em vẫn chơi được các trò có chia màn (★).</p>');
    }
    $all('.gh-game[data-game]', wrap).forEach(function (b) {
      b.addEventListener('click', function () { cuonCu = window.pageYOffset || 0; vaoTro(b.getAttribute('data-game')); });
    });
    // Tranh loi tai (mang yeu) thi ve lai emoji tren nen mau
    $all('.gh-game-anh', wrap).forEach(function (img) {
      img.addEventListener('error', function () {
        var g = window.Arcade.kho[img.closest('.gh-game').getAttribute('data-game')];
        var khung = img.parentNode;
        khung.classList.remove('co-tranh');
        khung.innerHTML = '<span class="gh-game-chu" aria-hidden="true">' + (g.chu || '') + '</span><span class="gh-game-emoji">' + g.emoji + '</span>';
      });
    });
  }

  function veLoc(nhom) {
    var ds = [{ id: '', ten: 'Tất cả', ic: '' }].concat(nhom.map(function (n) { return { id: n.id, ten: n.id === 'mua' ? 'Lễ hội' : n.id === 'noi' ? 'Phát âm' : n.id === 'phanxa' ? 'Phản xạ' : n.id === 'ghep' ? 'Ghép chữ' : n.id === 'vandong' ? 'Vận động' : n.ten, ic: n.ic }; }));
    ds.splice(ds.length > 6 ? 6 : ds.length, 0, { id: 'nghe', ten: 'Nghe', ic: '👂' });
    if (!ds.some(function (x) { return x.id === state.loc; })) state.loc = '';
    var hop = $('#ghLoc');
    if (!hop.children.length) {
      hop.innerHTML = ds.map(function (x) { return '<button type="button" class="gh-loc" data-loc="' + x.id + '">' + (x.ic ? '<span aria-hidden="true">' + x.ic + '</span> ' : '') + x.ten + '</button>'; }).join('');
      $all('.gh-loc', hop).forEach(function (b) {
        b.addEventListener('click', function () { state.loc = b.getAttribute('data-loc'); veTro(); });
      });
    }
    $all('.gh-loc', hop).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-loc') === state.loc ? 'true' : 'false'); });
  }

  /* ---------------- vao choi ---------------- */
  var cuonCu = 0; // cho dang xem trong danh sach tro, de quay lai dung cho do
  var luotVao = 0; // bam man khac / thoat trong luc tu vung dang tai: bo luot cu
  // man: phan tu cua cacMan() — choi 1 man; khong co: tron cac bai em dang chon
  function batDau(key, man) {
    var g = window.Arcade.kho[key], luot = ++luotVao;
    var ds = state.lessons.filter(function (l) { return state.picked[l.url]; });
    if (state.phien) { state.phien.dung(); state.phien = null; }
    state.tro = key; state.goiY = ''; state.man = man || null; state.banDo = false;
    luu();
    moManChoi(g, man ? man.ten : 'Bài ' + gonSo(ds), coMan(key) ? 'Các màn' : '');
    $('#ghStage').innerHTML = '<p class="gh-dangtai">' + (g.canCau ? 'Đang lấy câu của bài…' : 'Đang lấy từ vựng…') + '</p>';
    document.body.classList.toggle('gh-dang-lop', state.cheDo === 'lop');

    // Tro tu lo du lieu (On bai cu — on-bai-cu.js): can ca tu vung (con pinyin, tro tu bo), cau trac nghiem va cau sap xep
    if (g.tuLay) {
      $('#ghStage').innerHTML = '<p class="gh-dangtai">Đang lấy từ vựng và câu của bài…</p>';
      Promise.all([napDaChon(), napCauDaChon('mcs'), napCauDaChon('sorts')]).then(function (r) {
        return napMuon(r[0]).then(function (m) { r.push(m); return r; });
      }).then(function (r) {
        if (luot !== luotVao || $('#ghPlay').hidden) return; // da thoat trong luc tai
        if (state.phien) state.phien.dung();
        state.phien = g.mo($('#ghStage'), {
          vocab: r[0], mcs: r[1], sorts: r[2], muon: r[3], level: state.level,
          nhan: ds.map(function (l) { return 'Bài ' + l.so; }).join(' · '),
          thoat: thoat
        });
      });
      return;
    }

    // Tro dung cau (tro-nha-cau.js): lay cau sap xep / trac nghiem thay cho tu vung
    if (g.canCau) {
      napCauDaChon(g.canCau).then(function (cau) {
        if (luot !== luotVao || $('#ghPlay').hidden) return; // da thoat trong luc tai
        if (g.chuanCau) cau = g.chuanCau(cau);
        if (state.phien) state.phien.dung();
        state.phien = window.Arcade.mo($('#ghStage'), key, {
          cau: cau,
          nhan: ds.map(function (l) { return 'Bài ' + l.so; }).join(' · '),
          thoat: thoat
        });
      });
      return;
    }

    var muon = [];
    (man ? napMan(man) : napDaChon()).then(function (vocab) {
      return napMuon(vocab).then(function (m) { muon = m; return vocab; });
    }).then(function (vocab) {
      if (luot !== luotVao || $('#ghPlay').hidden) return; // da thoat / doi man trong luc tai
      if (!vocab.length) {
        $('#ghStage').innerHTML = '<p class="ar-thieu">Những bài vừa chọn chưa có dữ liệu từ vựng. Chọn bài khác giúp mình nhé.</p>';
        return;
      }
      if (state.phien) state.phien.dung();
      state.phien = window.Arcade.mo($('#ghStage'), key, {
        vocab: vocab,
        muon: muon, // chi lam dap an nhieu (tro-nha.js cauHoi)
        cheDo: state.cheDo
      });
    });
  }

  function thoat() {
    luotVao++;
    if (window.NhacNen) window.NhacNen.tat();
    if (state.phien) { state.phien.dung(); state.phien = null; }
    state.man = null; state.banDo = false;
    document.body.classList.remove('gh-ban-do');
    $('#ghStage').innerHTML = '';
    $('#ghPlay').hidden = true;
    $('#ghSetup').hidden = false;
    document.body.classList.remove('gh-dang-lop');
    veTro(); // ky luc vua lap hien ngay tren the tro choi
    veNgay();
    veHang($('#ghHang'), '');
    window.scrollTo(0, cuonCu);
  }
  // Nut quay lai: dang choi 1 tro co chia man thi ve ban do man, khong thi ve danh sach tro
  function luiLai() {
    if (!state.banDo && coMan(state.tro)) veBanDo(state.tro); else thoat();
  }
  function moManChoi(g, nhan, lui) {
    $('#ghSetup').hidden = true;
    $('#ghPlay').hidden = false;
    document.body.classList.toggle('gh-ban-do', !!state.banDo);
    $('#ghPlayTen').textContent = g.emoji + ' ' + g.ten;
    $('#ghPlayBai').textContent = nhan;
    $('.gh-back-dai').textContent = lui || 'Đổi bài · đổi trò';
    $('.gh-back-ngan').textContent = lui || 'Đổi trò';
    window.scrollTo(0, 0);
  }

  /* ---------------- man choi 3 sao (2026-12-20) ----------------
     Moi bai = 1 man; het moi chang 5 bai co 1 man on. Man it tu (duoi TU_IT) lay them tu bai truoc.
     Khong khoa man nao: em hoc bai nao thi choi bai do, bai chua hoc chi ve nhat hon.
     Chi nhung tro lay cau hoi thang tu tu vung cua bai va co man ket qua chung (TroNha.ketQua). */
  var CO_MAN = { pinyin: 1, gochu: 1, noiam: 1, vuonchu: 1, doctranh: 1, chemqua: 1, zombie: 1, chaydua: 1, thienthach: 1, keoco: 1, doantau: 1, tocdo: 1, domin: 1, manhghep: 1, keotha: 1 };
  var CHANG = 5, TU_IT = 8;
  function coMan(key) { return !!CO_MAN[key] && !!window.ManChoi && state.cheDo !== 'lop'; }
  function cacMan() {
    var ra = [], ds = state.lessons, dau = 0;
    ds.forEach(function (l, i) {
      ra.push({ id: state.level + ':' + (i + 1), so: String(l.so), ten: 'Bài ' + l.so, bai: [l], i: i, chang: Math.floor(i / CHANG) });
      if ((i + 1) % CHANG && i + 1 < ds.length) return;
      var nhom = ds.slice(dau, i + 1);
      if (nhom.length > 1) ra.push({ id: state.level + ':on' + (i + 1), on: 1, ten: 'Ôn Bài ' + nhom[0].so + '–' + l.so, bai: nhom, i: i, chang: Math.floor(i / CHANG) });
      dau = i + 1;
    });
    return ra;
  }
  function daHocUrl() { var ra = {}; baiDaHoc(state.level).forEach(function (l) { ra[l.url] = 1; }); return ra; }
  function daHocMan(m, hoc) { return m.bai.every(function (l) { return hoc[l.url]; }); }
  // Man nen choi tiep: man da hoc chua choi -> man da hoc chua du 3 sao -> man chua choi dau tien
  function manTiep(key, sau) {
    var ds = cacMan(), hoc = daHocUrl(), tu = 0;
    if (sau) ds.forEach(function (m, i) { if (m.id === sau.id) tu = i + 1; });
    function sao(m) { return window.ManChoi.o(key, m.id)[0]; }
    function tim(dk) { return ds.slice(tu).filter(dk)[0] || ds.slice(0, tu).filter(function (m) { return (!sau || m.id !== sau.id) && dk(m); })[0]; }
    return tim(function (m) { return daHocMan(m, hoc) && !sao(m); }) ||
      tim(function (m) { return daHocMan(m, hoc) && sao(m) < 3; }) ||
      tim(function (m) { return !sao(m); }) || (sau ? null : ds[0]);
  }
  function napMan(man) {
    var bai = man.bai.slice(), k = state.lessons.indexOf(bai[0]);
    function nap() {
      return napTuBai(bai.map(function (l) { return l.url; })).then(function (ds) {
        if (ds.length >= TU_IT || k <= 0) {
          var hoc = daHocUrl(); // choi thu bai chua hoc: tu sai khong day vao lich on
          ds.forEach(function (v) { v.on = hoc[v.url] ? 1 : 0; });
          return ds;
        }
        bai.push(state.lessons[--k]);
        return nap();
      });
    }
    return nap();
  }
  function saoChu(n) { return '<span class="gh-sao" aria-hidden="true">' + [0, 1, 2].map(function (i) { return '<i' + (i < n ? ' class="on"' : '') + '>★</i>'; }).join('') + '</span>'; }

  function vaoTro(key) { if (coMan(key)) veBanDo(key); else batDau(key); }
  function veBanDo(key) {
    var g = window.Arcade.kho[key], ds = cacMan(), hoc = daHocUrl(), M = window.ManChoi;
    luotVao++;
    if (window.NhacNen) window.NhacNen.tat();
    if (state.phien) { state.phien.dung(); state.phien = null; }
    state.tro = key; state.goiY = ''; state.man = null; state.banDo = true;
    luu();
    var cap = capDo().filter(function (l) { return l.id === state.level; })[0];
    moManChoi(g, cap ? cap.name : '', '');
    var tiep = manTiep(key), chon = state.lessons.filter(function (l) { return state.picked[l.url]; }), coLa = false;
    var chang = [];
    ds.forEach(function (m) { (chang[m.chang] = chang[m.chang] || []).push(m); });
    function o(m) {
      var s = M.o(key, m.id)[0], la = !daHocMan(m, hoc);
      if (la) coLa = true;
      return '<button type="button" class="gh-man' + (m.on ? ' gh-man-on' : '') + (la ? ' la' : '') + (s >= 3 ? ' du' : '') + (tiep && m.id === tiep.id ? ' tiep' : '') + '" data-man="' + m.id + '" aria-label="' +
        m.ten + ', ' + s + ' sao' + (la ? ', chưa học' : '') + '"><b>' + (m.on ? m.ten : m.so) + '</b>' + saoChu(s) + '</button>';
    }
    $('#ghStage').innerHTML =
      '<div class="gh-bd"><div class="gh-bd-dau">' +
        '<p class="gh-bd-tong"><b>★ ' + M.tong(key, state.level) + '/' + ds.length * 3 + '</b> sao màn' + (cap ? ' · ' + cap.name : '') + '</p>' +
        (tiep ? '<button type="button" class="gh-choi-to" data-man="' + tiep.id + '">▶ Chơi ' + tiep.ten + '</button>' : '') +
        (chon.length > 1 ? '<button type="button" class="gh-mini gh-mini-vui" id="ghTron">🔀 Trộn Bài ' + gonSo(chon) + '</button>' : '') +
        '<p class="gh-bd-luat">Đúng từ 90% là được 3 sao. Chơi lại chỉ có lên, không bị mất sao.</p>' +
      '</div>' +
      '<div class="gh-hang-lop" id="ghHangTro" hidden></div>' +
      '<div class="gh-chang-ds">' + chang.map(function (c) { return '<div class="gh-chang">' + c.map(o).join('') + '</div>'; }).join('') + '</div>' +
      (coLa ? '<p class="gh-bd-chu"><i class="gh-man la" aria-hidden="true"></i> Bài em chưa học — vẫn chơi thử được.</p>' : '') +
      (M.daDangNhap() ? '' : '<p class="gh-bd-chu">Sao đang lưu trên máy này. <a href="/?ve=%2Fgame#dang-nhap">Đăng nhập</a> để đổi máy vẫn còn và có tên trong bảng xếp hạng lớp.</p>') +
      '</div>';
    $all('[data-man]', $('#ghStage')).forEach(function (b) {
      b.addEventListener('click', function () {
        var m = ds.filter(function (x) { return x.id === b.getAttribute('data-man'); })[0];
        if (m) batDau(key, m);
      });
    });
    var t = $('#ghTron');
    if (t) t.addEventListener('click', function () { batDau(key); });
    veHang($('#ghHangTro'), key);
  }

  /* ---------------- xep hang trong lop: 5 ban dau + hang cua em ---------------- */
  function chuThuong(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function veHang(hop, tro) {
    if (!hop || !window.ManChoi || !window.ManChoi.daDangNhap()) return;
    window.ManChoi.xepHang(tro).then(function (d) {
      if (!hop.isConnected) return;
      if (!d.lop || !d.top) { hop.hidden = true; return; }
      var em = d.em, trongTop = d.top.some(function (x) { return x.la; });
      function dong(x) { return '<li' + (x.la ? ' class="la"' : '') + '><span class="h">' + x.hang + '</span><span class="t">' + chuThuong(x.ten) + (x.la ? ' (em)' : '') + '</span><span class="s">★ ' + x.sao + '</span></li>'; }
      var mo = hop.querySelector('details') ? hop.querySelector('details').open : false;
      hop.innerHTML = '<details' + (mo ? ' open' : '') + '><summary><span>🏅 ' + (tro ? 'Xếp hạng trò này' : 'Xếp hạng sao màn') + ' · ' + chuThuong(d.lop) + '</span><b>' +
        (em ? 'Em thứ ' + em.hang : d.top.length ? 'Em chưa có sao' : 'Chưa ai có sao') + '</b></summary>' +
        (d.top.length ? '<ol>' + d.top.map(dong).join('') + (em && !trongTop ? dong({ hang: em.hang, ten: 'Em', sao: em.sao, la: false }).replace('<li>', '<li class="la cach">') : '') + '</ol>'
          : '<p>Cả lớp chưa bạn nào có sao ở đây. Em chơi một màn là đứng đầu ngay!</p>') +
        (em && em.canThem ? '<p>Thêm <b>' + em.canThem + ' ★</b> nữa là em bằng bạn ngay phía trên.</p>' : '') +
        '<p class="nho">Chỉ hiện 5 bạn đứng đầu và thứ hạng của em.</p></details>';
      hop.hidden = false;
    }).catch(function () { /* mat mang / het phien dang nhap: khong hien */ });
  }

  /* ---------------- man ket qua (TroNha.ketQua goi) ---------------- */
  /* Boc tham 1 tro on tu vung (2026-12-27): bo tro can cau, micro, camera, Noel het mua; khong lap tro vua choi */
  var ngauNhien = false;
  var KHONG_BOC = { doctranh: 1, onbaicu: 1, tubay: 1, noitoa: 1 };
  function troNgauNhien(truoc) {
    var ds = [];
    NHOM.forEach(function (n) {
      if (n.id === 'vandong') return;
      n.ds.forEach(function (k) { var g = window.Arcade.kho[k]; if (g && !g.canCau && !KHONG_BOC[k] && !anTro(k) && k !== truoc) ds.push(k); });
    });
    return ds.length ? ds[Math.floor(Math.random() * ds.length)] : '';
  }
  function sauVan(kq) {
    var man = state.man, key = state.tro;
    if (ngauNhien && !man && kq.nut && kq.nut.parentNode) {
      var bk = document.createElement('button');
      bk.type = 'button'; bk.className = 'tn-nut tn-nut-chinh gh-boc-lai'; bk.textContent = '🎲 Bốc trò khác';
      bk.addEventListener('click', function () { var k = troNgauNhien(key); if (k) batDau(k); });
      kq.nut.classList.remove('tn-nut-chinh');
      kq.nut.parentNode.insertBefore(bk, kq.nut);
    }
    // doctranh tu danh dau (may khong cham duoc): luu ky luc rieng, khong tinh sao man
    if (man && kq.key === key) {
      var r = window.ManChoi.ghi(key, man.id, kq.sao, kq.diem), tiep = manTiep(key, man);
      var h = document.createElement('div');
      h.className = 'gh-kq-man';
      h.innerHTML = '<p>' + man.ten + (kq.sao > r.cu ? ' · <b>thêm ' + (kq.sao - r.cu) + ' ★</b>' : r.cao ? ' · cao nhất ' + r.cao + ' ★' : '') +
        (r.cao < 3 ? '<small>Đúng từ 90% là được 3 sao</small>' : '') + '</p>' +
        '<div class="gh-kq-nut"></div>';
      kq.nut.parentNode.insertBefore(h, kq.nut);
      var nut = h.querySelector('.gh-kq-nut');
      if (tiep && kq.sao > 0) {
        var la = !daHocMan(tiep, daHocUrl()); // man ke tiep la bai chua hoc: chi moi choi thu, nut chinh van la choi lai
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'tn-nut' + (la ? '' : ' tn-nut-chinh'); b.textContent = (la ? 'Thử ' : 'Chơi ') + tiep.ten + (la ? ' (chưa học)' : '') + ' ▶';
        b.addEventListener('click', function () { batDau(key, tiep); });
        nut.appendChild(b);
        if (!la) kq.nut.classList.remove('tn-nut-chinh');
      }
      nut.appendChild(kq.nut);
    }
    if (window.ManChoi) window.ManChoi.dongBo();
  }

  /* ---------------- khoi dong ---------------- */
  function chay() {
    doc();
    macDinhTheoCapHoc();

    $all('#ghMode button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-mode') === state.cheDo);
      b.addEventListener('click', function () {
        state.cheDo = b.getAttribute('data-mode');
        $all('#ghMode button').forEach(function (x) {
          x.classList.toggle('active', x === b);
        });
        veTro();
        luu();
      });
    });

    $('#ghAll').addEventListener('click', function () {
      state.lessons.forEach(function (l) { state.picked[l.url] = 1; });
      veBai(); luu();
    });
    $('#ghNone').addEventListener('click', function () {
      state.picked = {};
      veBai(); luu();
    });
    $('#ghRand').addEventListener('click', function () {
      if (!state.lessons.length) return;
      state.picked = {};
      var l = state.lessons[Math.floor(Math.random() * state.lessons.length)];
      state.picked[l.url] = 1;
      veBai(); luu();
    });
    $('#ghBack').addEventListener('click', luiLai);
    $('#ghChoi').addEventListener('click', function () { cuonCu = window.pageYOffset || 0; if (!state.goiY || !window.Arcade.kho[state.goiY]) return; batDau(state.goiY); });
    $('#ghTroKhac').addEventListener('click', troKhac);
    $('#ghChonNut').addEventListener('click', function () { moChon($('#ghChonThan').hidden); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('#ghPlay').hidden) luiLai();
    });

    veCapDo();
    veBai();
    window.TroNha.sauVan = sauVan;
    // lay ky luc + sao man tu tai khoan ve may nay, roi ve lai cac the
    if (window.ManChoi) window.ManChoi.dongBo(function (doi) {
      if (doi) { if (state.banDo) veBanDo(state.tro); else if (!$('#ghSetup').hidden) veTro(); }
      veHang($('#ghHang'), '');
    });

    // /game?tro=<khoa>: mo thang mot tro (vd. lien ket 'On bai cu' tu trang chu). Chua chon bai thi cuon toi the tro do.
    var tro = '', on = false;
    try { var qs = new URLSearchParams(location.search); tro = qs.get('tro') || ''; on = qs.get('on') === '1'; } catch (e) { /* bo qua */ }
    // Tab "Ôn tập ngẫu nhiên" o trang cap (app.js ctOnTap): ?tro=<khoa|ngaunhien>&on=1 -> choi ngay voi bai da chon (khong qua ban do man)
    if (tro === 'ngaunhien') { ngauNhien = true; tro = troNgauNhien(''); }
    if (!tro) hoiBai();
    if (tro && window.Arcade.kho[tro]) {
      if (on && state.lessons.some(function (l) { return state.picked[l.url]; })) batDau(tro);
      else if (coMan(tro)) vaoTro(tro);
      else if (state.lessons.some(function (l) { return state.picked[l.url]; })) batDau(tro);
      else {
        var the = $('.gh-game[data-game="' + tro + '"]');
        if (the) { the.classList.add('gh-game-goi'); try { the.scrollIntoView({ block: 'center' }); } catch (e) { /* bo qua */ } }
      }
    }
  }

  /* ---------------- hoi "Hom nay em on bai nao?" (2026-12-27) ----------------
     Co: "khi hoc sinh vao san choi cho giao dien nhac hoc sinh chon bai on". Moi lan mo trang (1 lan / phien tab)
     hien hop chon bai: nut nhanh (bai moi hoc · tat ca bai da hoc · nhu lan truoc) + luoi bai cua cap.
     Mo bang /game?tro=... (lien ket thang vao tro) thi khong hoi. Dong hop = giu bai cu, phien nay khong hoi lai. */
  var KHOA_HOI = 'hyv_game_hoi_bai';
  function hoiBai() {
    try { if (sessionStorage.getItem(KHOA_HOI)) return; } catch (e) { /* bo qua */ }
    if (!capDo().length) return;
    var lv = state.level, sel = {}, cu = {}, cuLv = state.level, truocDo = document.activeElement;
    Object.keys(state.picked).forEach(function (u) { sel[u] = 1; cu[u] = 1; });
    var coCu = !chuaTungChon && Object.keys(cu).length > 0;

    var nen = document.createElement('div');
    nen.className = 'gh-hoi';
    nen.innerHTML =
      '<div class="gh-hoi-hop" role="dialog" aria-modal="true" aria-labelledby="ghHoiTen">' +
      '<button type="button" class="gh-hoi-x" aria-label="Đóng, giữ bài đang chọn">×</button>' +
      '<div class="gh-hoi-dau"><span class="gh-hoi-ic" aria-hidden="true">📚</span><div>' +
      '<h2 id="ghHoiTen">Hôm nay em ôn bài nào?</h2><p>Trò chơi lấy từ vựng của bài em chọn.</p></div></div>' +
      '<div class="gh-hoi-nhanh" data-nhanh></div>' +
      '<div class="gh-hoi-cap"><label class="gh-sel"><span>Cấp độ</span><select data-cap></select></label>' +
      '<span class="gh-hoi-chu"><i class="gh-hoi-cham" aria-hidden="true"></i> bài em đã học</span></div>' +
      '<div class="gh-bai gh-hoi-bai" data-bai></div>' +
      '<div class="gh-hoi-chan"><p class="gh-hoi-dem" data-dem aria-live="polite"></p>' +
      '<button type="button" class="gh-choi-to gh-hoi-vao" data-vao>▶ Vào sân chơi</button></div>' +
      '</div>';
    document.body.appendChild(nen);
    document.body.classList.add('gh-hoi-mo');
    var hop = nen.querySelector('.gh-hoi-hop');
    var selCap = nen.querySelector('[data-cap]');
    selCap.innerHTML = capDo().map(function (l) { return '<option value="' + l.id + '">' + l.name + '</option>'; }).join('');
    selCap.value = lv;

    function tenCap(id) { var c = capDo().filter(function (l) { return l.id === id; })[0]; return c ? c.name : ''; }
    function baiMoiNhat() {
      var last = docJSON('hyv_last_lesson') || {}, p = String(last.url || '').replace(/\.html$/, '');
      if (!p || (last.levelId && last.levelId !== lv)) return null;
      return baiCua(lv).filter(function (l) { return String(l.url).replace(/\.html$/, '') === p; })[0] || null;
    }
    function veNhanh() {
      var moi = baiMoiNhat(), daHoc = baiDaHoc(lv), h = '';
      if (moi) h += '<button type="button" class="gh-hoi-nut" data-k="moi"><b>⭐ Bài mới học</b><span>Bài ' + moi.so + '</span></button>';
      if (daHoc.length > 1) h += '<button type="button" class="gh-hoi-nut" data-k="dahoc"><b>📚 Ôn tất cả bài đã học</b><span>' + daHoc.length + ' bài</span></button>';
      if (coCu && lv === cuLv) {
        var dsCu = baiCua(cuLv).filter(function (l) { return cu[l.url]; });
        if (dsCu.length) h += '<button type="button" class="gh-hoi-nut" data-k="cu"><b>↺ Như lần trước</b><span>Bài ' + gonSo(dsCu) + '</span></button>';
      }
      var o = nen.querySelector('[data-nhanh]');
      o.innerHTML = h;
      o.hidden = !h;
    }
    function veLuoi() {
      var daHoc = {};
      baiDaHoc(lv).forEach(function (l) { daHoc[l.url] = 1; });
      var ds = baiCua(lv);
      nen.querySelector('[data-bai]').innerHTML = ds.length ? ds.map(function (l) {
        return '<button type="button" class="gh-bai-o' + (sel[l.url] ? ' on' : '') + (daHoc[l.url] ? ' da-hoc' : '') + '" data-url="' + l.url +
          '" aria-pressed="' + (sel[l.url] ? 'true' : 'false') + '" title="' + String(l.ten).replace(/"/g, '&quot;') + '">Bài ' + l.so + '</button>';
      }).join('') : '<span class="gh-trong">Cấp này chưa có bài nào.</span>';
      var chon = ds.filter(function (l) { return sel[l.url]; });
      nen.querySelector('[data-dem]').innerHTML = chon.length
        ? '✓ Em chọn: <b>' + tenCap(lv) + ' · Bài ' + gonSo(chon) + '</b>'
        : 'Bấm vào số bài để chọn (chọn được nhiều bài).';
      nen.querySelector('[data-vao]').disabled = !chon.length;
      // nut nhanh dang khop voi lua chon thi to dam
      var k = Object.keys(sel).sort().join('|');
      Array.prototype.forEach.call(nen.querySelectorAll('.gh-hoi-nut'), function (b) {
        b.classList.toggle('on', Object.keys(boNhanh(b.getAttribute('data-k'))).sort().join('|') === k && !!k);
      });
    }
    function boNhanh(kieu) {
      var o = {};
      if (kieu === 'moi') { var m = baiMoiNhat(); if (m) o[m.url] = 1; }
      else if (kieu === 'dahoc') baiDaHoc(lv).forEach(function (l) { o[l.url] = 1; });
      else if (kieu === 'cu') Object.keys(cu).forEach(function (u) { o[u] = 1; });
      return o;
    }

    nen.querySelector('[data-nhanh]').addEventListener('click', function (e) {
      var b = e.target.closest('.gh-hoi-nut');
      if (!b) return;
      sel = boNhanh(b.getAttribute('data-k'));
      veLuoi();
    });
    nen.querySelector('[data-bai]').addEventListener('click', function (e) {
      var b = e.target.closest('.gh-bai-o');
      if (!b) return;
      var u = b.getAttribute('data-url');
      if (sel[u]) delete sel[u]; else sel[u] = 1;
      veLuoi();
    });
    selCap.addEventListener('change', function () {
      lv = selCap.value;
      sel = lv === cuLv ? JSON.parse(JSON.stringify(cu)) : {};
      if (lv !== cuLv) { var m = baiMoiNhat(); if (m) sel[m.url] = 1; }
      veNhanh(); veLuoi();
    });
    function dong() {
      try { sessionStorage.setItem(KHOA_HOI, '1'); } catch (e) { /* bo qua */ }
      document.removeEventListener('keydown', phim, true);
      document.body.classList.remove('gh-hoi-mo');
      if (nen.parentNode) nen.parentNode.removeChild(nen);
      try { (truocDo && truocDo.focus ? truocDo : $('#ghChoi')).focus({ preventScroll: true }); } catch (e) { /* */ }
    }
    nen.querySelector('[data-vao]').addEventListener('click', function () {
      state.level = lv;
      state.picked = sel;
      $('#ghLevel').value = lv;
      veBai();
      luu();
      dong();
      try { $('#ghChoi').focus({ preventScroll: true }); } catch (e) { /* */ }
    });
    nen.querySelector('.gh-hoi-x').addEventListener('click', dong);
    nen.addEventListener('click', function (e) { if (e.target === nen) dong(); });
    function phim(e) {
      if (e.key === 'Escape') { e.stopPropagation(); dong(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(hop.querySelectorAll('button:not([disabled]),select'), function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    document.addEventListener('keydown', phim, true);
    veNhanh(); veLuoi();
    setTimeout(function () { var f = hop.querySelector('.gh-hoi-nut') || hop.querySelector('[data-vao]:not([disabled])') || selCap; try { f.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chay);
  else chay();
})();
