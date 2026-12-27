/* ══════════════════════════════════════════════════════════════════
   TRO CHOI TU CHOI O NHA — khung chung (Hi Han 喜汉, trang /game)
   ------------------------------------------------------------------
   Moi tro la mot doi tuong dang ky qua TroNha.dangKy({...}):
     key, ten, emoji, chu (chu Han trang tri tren the), nen (gradient),
     moTa, canToiThieu (so tu toi thieu), mo(hop, o) -> { dung: fn }
   o = { vocab: [{ zh, py, vn, hv, em, pos, hanzi[] }] }
   Tro dung cau cua bai (tro-nha-cau.js) khai them canCau: 'sorts' | 'mcs'
   — game-hub.js nap du lieu Che do lop hoc va truyen o = { cau, nhan, thoat }.

   Khung chung lo: tao cau hoi trac nghiem tu tu vung, thanh tren
   (diem · tim · gio), o dap an 4 mau, man ket qua co ky luc rieng
   tung tro (luu localStorage). Moi tro chi lo phan choi cua minh.
   window.Arcade giu nguyen giao dien cu de game-hub.js khong phai doi.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ---------------- tien ich ---------------- */
  function tao(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html != null) d.innerHTML = html;
    return d;
  }
  function tron(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  // Doc chu Han bang giong may cua trinh duyet; khong ho tro thi im lang.
  // Tieng doc + tieng bip di qua AmGame (am-game.js) de em tat rieng "Đọc từ" / "Hiệu ứng".
  function doc(zh) {
    if (window.AmGame) { window.AmGame.doc(zh); return; }
    try {
      if (!window.speechSynthesis || !zh) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(zh);
      u.lang = 'zh-CN';
      u.rate = 0.85;
      speechSynthesis.speak(u);
    } catch (e) { /* bo qua */ }
  }
  // Tieng bip ngan bang WebAudio — khong can file am thanh.
  var actx = null;
  function keu(tanSo, dai, kieu, tre) {
    if (window.AmGame) { window.AmGame.keu(tanSo, dai, kieu, tre); return; }
    try {
      if (!window.AudioContext && !window.webkitAudioContext) return;
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t0 = actx.currentTime + (tre || 0);
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = kieu || 'sine';
      o.frequency.value = tanSo;
      g.gain.setValueAtTime(0.06, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dai);
      o.connect(g); g.connect(actx.destination);
      o.start(t0);
      o.stop(t0 + dai);
    } catch (e) { /* bo qua */ }
  }
  /* ---------------- MUC DO · CANG CHOI CANG KHO · COMBO (2026-12-27) ----------------
     Co: "cac tro choi tat ca tang do kho va su thu vi len".
     · Muc do (chon o man gioi thieu, nho tren may: hyv_tn_muc): Dễ / Vừa / Khó. Tro doc T.muc(), T.gio(giay),
       T.timMuc(tim), T.heSo() (he so toc do) de doi gio, tim, toc do. Dễ toi da 2 sao man (de em muon len muc kho hon).
     · Cang choi cang kho: T.bac() 1..5 tang moi 4 cau dung trong van -> gio ngan dan, toc do nhanh dan, de bai kho dan
       (nhieu cau nghe / dien tu vao cau hon).
     · Combo: dung lien tiep -> tieng "ting" cao dan, bang "Combo x5 🔥", tu 5 tro len khung choi phat sang (sot);
       sai thi mat chuoi. Cau vang (boCau ~1/7 cau): dung duoc them sao. */
  var MUC = {
    de: { id: 'de', ten: 'Dễ', ic: '🌱', gio: 1.3, toc: 0.8, tim: 1, lua: 3, ghi: 'Nhiều thời gian, thêm 1 tim · tối đa 2 sao' },
    vua: { id: 'vua', ten: 'Vừa', ic: '⭐', gio: 1, toc: 1, tim: 0, lua: 4, ghi: 'Càng chơi càng nhanh, câu càng khó' },
    kho: { id: 'kho', ten: 'Khó', ic: '🔥', gio: 0.7, toc: 1.3, tim: -1, lua: 4, ghi: 'Ít giờ, bớt 1 tim, nhiều câu nghe và điền câu' }
  };
  function mucId() { try { var m = localStorage.getItem('hyv_tn_muc'); if (MUC[m]) return m; } catch (e) { /* */ } return 'vua'; }
  function muc() { return MUC[mucId()]; }
  var dungVan = 0, chuoiDung = 0, chuoiMax = 0;
  function bac() { return Math.min(5, 1 + Math.floor(dungVan / 4)); }
  function heSo() { return muc().toc * (1 + 0.08 * (bac() - 1)); }
  function gioMuc(giay, toiThieu) { return Math.max(toiThieu || 3, Math.round(giay * muc().gio * (1 - 0.05 * (bac() - 1)))); }
  function timMuc(n) { return Math.max(1, n + muc().tim); }
  function vanMoi() { dungVan = 0; chuoiDung = 0; chuoiMax = 0; tatSot(); }
  function gocTro() { return document.querySelector('.tn'); }
  function tatSot() { var g = gocTro(); if (g) g.classList.remove('tn-sot'); }
  var MOC = [3, 5, 8, 10, 15, 20, 25, 30, 40, 50];
  function bangCombo(chu, loai) {
    var g = gocTro();
    if (!g) return;
    var cu = g.querySelector('.tn-combo'); if (cu) cu.parentNode.removeChild(cu);
    var b = tao('div', 'tn-combo ' + (loai || ''), chu);
    b.setAttribute('aria-hidden', 'true');
    g.appendChild(b);
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 1300);
  }
  function demCombo(dung) {
    if (dung) {
      dungVan++; chuoiDung++; chuoiMax = Math.max(chuoiMax, chuoiDung);
      if (MOC.indexOf(chuoiDung) !== -1) {
        bangCombo('<b>Combo x' + chuoiDung + '</b>' + (chuoiDung >= 10 ? ' 🔥🔥' : ' 🔥'), chuoiDung >= 10 ? 'lon' : '');
        if (chuoiDung >= 5) keu(1320, 0.12, 'triangle', 0.16);
      } else if (dungVan % 4 === 0 && dungVan <= 16) bangCombo('⚡ Tăng tốc · mức ' + bac(), 'tang');
      if (chuoiDung >= 5) { var g = gocTro(); if (g) g.classList.add('tn-sot'); }
    } else {
      if (chuoiDung >= 5) bangCombo('💔 Mất chuỗi ' + chuoiDung, 'mat');
      chuoiDung = 0;
      tatSot();
    }
  }
  function keuDung() { var f = 1 + 0.035 * Math.min(chuoiDung, 12); keu(660 * f, 0.1); keu(990 * f, 0.14, 'sine', 0.08); }
  function keuSai() { keu(180, 0.22, 'square'); }
  // Moi cau dung +1 sao (sao-game.js); sai thi dat lai chuoi dung lien tiep
  function ghiSao(dung) { if (window.SaoGame) { if (dung) window.SaoGame.dung(); else window.SaoGame.sai(); } }
  function keuThang() { [523, 659, 784, 1047].forEach(function (f, i) { keu(f, 0.18, 'triangle', i * 0.11); }); }
  function rung(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* bo qua */ } }
  var itChuyenDong = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  // Hinh ve SVG cua tro choi (public/images/game/<ten>.svg) — thay cho emoji
  function anh(ten, cls) {
    return '<img class="' + (cls || 'tn-ic') + '" src="/images/game/' + ten + '.svg" alt="" draggable="false">';
  }

  /* ---------------- cau hoi trac nghiem tu tu vung ----------------
     kieu 'zh': hien chu Han (khong pinyin) -> chon nghia tieng Viet
     kieu 'vn': hien nghia tieng Viet -> chon chu Han
     kieu 'nghe': nghe doc tu -> chon chu Han hoac nghia (laZh cho biet)          (2026-12-19)
     kieu 'cau':  cau vi du trong bai bi khoet tu + nghia ca cau -> chon chu Han
     kieu 'tranh': anh that cua tu (v.hinh) -> chon chu Han
     Khong truyen kieu = tron cac dang tu do lam duoc. Dap an nhieu nhat 4 lua chon. */
  /* Dap an nhieu "gan giong" dap an dung (de kho hon chon bua): uu tien tu
     co chung chu Han, cung so chu, nghia tieng Viet co chung tu; van tron
     ngau nhien mot chut de moi lan mot khac.                              */
  var TU_THUONG = { 'cái': 1, 'con': 1, 'người': 1, 'của': 1, 'là': 1, 'có': 1, 'không': 1, 'được': 1, 'một': 1, 'đi': 1, 'làm': 1, 'rất': 1, 'và': 1 };
  function tuNghia(vn) {
    return String(vn || '').toLowerCase().split(/[\s,;/()（）.·…-]+/).filter(function (w) { return w.length > 1 && !TU_THUONG[w]; });
  }
  function giongNhau(a, b) {
    var d = 0, za = String(a.zh || ''), zb = String(b.zh || '');
    for (var i = 0; i < za.length; i++) if (zb.indexOf(za.charAt(i)) !== -1) { d += 3; break; }
    if (za.length === zb.length) d += 2;
    var wa = tuNghia(a.vn), wb = tuNghia(b.vn);
    if (wa.some(function (w) { return wb.indexOf(w) !== -1; })) d += 2;
    if (NM() && NM().cungLoai(a, b)) d += 1.5; // cung tu loai: khong de so lan giua danh tu
    if (b._muon) d -= 1;                        // tu muon (bai khac cung cap) chi bu khi tu cua bai khong du
    return d + Math.random() * 2.5;
  }
  /* Dap an nhieu muon cho bai it tu (nhieu-muon.js): game-hub truyen o.muon = tu cua bai cung cap gan nhat.
     Tu muon chi la chuoi lua chon trong q.lua — q.tu luon la tu cua bai, nen lich on / Tu kho / tu sai khong nhan tu muon. */
  function NM() { return window.NhieuMuon || null; }
  var muonVan = null;
  function datMuon(ds, vocab) {
    var co = {};
    (vocab || []).forEach(function (v) { co[v.zh] = 1; });
    muonVan = (Array.isArray(ds) ? ds : []).filter(function (v) { return v && v.zh && v.vn && !co[v.zh]; }).map(function (v) {
      return { zh: v.zh, vn: v.vn, pos: v.pos || '', pyGoc: v.pyGoc || v.py || '', py: '', em: '', hinh: '', ex_zh: '', ex_vn: '', _muon: 1, _gan: v._gan || 0 };
    });
    if (!muonVan.length) muonVan = null;
  }
  function nhieu(vocab, tu, n) {
    return vocab.filter(function (v) { return v.zh !== tu.zh && v.vn !== tu.vn; })
      .map(function (v) { return { v: v, d: giongNhau(tu, v) }; })
      .sort(function (a, b) { return b.d - a.d; })
      .map(function (x) { return x.v; })
      .filter(function (v, i, ds) { return !ds.slice(0, i).some(function (x) { return x.vn === v.vn || x.zh === v.zh; }); }) // 2 lua chon khong duoc trung chu
      .slice(0, n);
  }
  // Em bam "Khong nghe duoc?" thi bo het cau nghe cho toi khi dong tab; tat "Đọc từ" (am-game.js) cung vay
  function coNghe() {
    if (window.AmGame && !window.AmGame.docTu()) return false;
    try { if (sessionStorage.getItem('hyv_tn_tat_nghe')) return false; } catch (e) { /* bo qua */ }
    return !!window.speechSynthesis && (!window.DocZh || !window.DocZh.coTheNghe || window.DocZh.coTheNghe());
  }
  function amCua(v) { return String(v.pyGoc || v.py || '').toLowerCase().replace(/[\s'’·-]/g, ''); }
  function cungAm(a, b) { return a.zh === b.zh || (!!amCua(a) && amCua(a) === amCua(b)); } // 他 / 她: nghe khong phan biet duoc
  function chungNghia(a, b) { var w = tuNghia(b.vn); return tuNghia(a.vn).some(function (x) { return w.indexOf(x) !== -1; }); }
  // De bai dang nghe: nut loa + nut thoat cho em khong bat tieng duoc (doi thanh de bai thay)
  function deNghe(tu, nhac, thay) {
    setTimeout(function () { // chi doc khi de bai con tren man hinh
      var n = document.querySelector('[data-tn-nghe]');
      if (n && n.getAttribute('data-tn-nghe') === tu.zh) doc(tu.zh);
    }, 220);
    return '<span class="tn-nghe"><button type="button" class="tn-nghe-loa" data-tn-nghe="' + esc(tu.zh) + '" aria-label="Nghe lại">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></button>' +
      '<span class="tn-nghe-chu">' + nhac + '<button type="button" class="tn-nghe-tat" data-tn-thay="' + esc(thay) + '">Không nghe được?</button></span></span>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tn-nghe],[data-tn-thay]');
    if (!b) return;
    if (b.hasAttribute('data-tn-nghe')) { doc(b.getAttribute('data-tn-nghe')); return; }
    try { sessionStorage.setItem('hyv_tn_tat_nghe', '1'); } catch (er) { /* bo qua */ }
    var o = b.closest('.tn-nghe');
    if (o) o.outerHTML = b.getAttribute('data-tn-thay');
  });
  // Anh hong -> hien nghia tieng Viet
  document.addEventListener('error', function (e) {
    var i = e.target;
    if (i && i.classList && i.classList.contains('tn-hoi-tranh')) i.outerHTML = '<span class="tn-hoi-vn">' + esc(i.getAttribute('data-vn')) + '</span>';
  }, true);
  // Cau vi du khoet tu: tu phai co dung 1 lan, cau khong phai chinh tu do, khong qua dai
  var DAU_CAU = /[\s，。！？、；：,.!?;:"'“”‘’（）()…—]/g;
  function cauKhoet(tu, dai) {
    var s = String(tu.ex_zh || ''), p = s.split(tu.zh);
    if (p.length !== 2 || !tu.ex_vn || s.length > dai || s.replace(DAU_CAU, '').length < tu.zh.length + 2) return '';
    return esc(p[0]) + '<b class="tn-trong" data-tn-dap="' + esc(tu.zh) + '">＿＿</b>' + esc(p[1]);
  }
  // Tu nhieu hop voi tung dang, de chi co 1 dap an dung
  function hopDang(v, tu, kieu) {
    if (v.zh === tu.zh || v.vn === tu.vn) return false;
    if (NM() && NM().trungNghia(v, tu)) return false; // 他 «anh ấy, bạn ấy» / 她 «cô ấy, bạn ấy»: ca hai deu dung
    if (kieu === 'nghe') return !cungAm(v, tu);
    if (kieu === 'cau') return tu.ex_zh.indexOf(v.zh) < 0 && tu.zh.indexOf(v.zh) < 0 && v.zh.indexOf(tu.zh) < 0 && !chungNghia(v, tu);
    if (kieu === 'tranh') return !chungNghia(v, tu) && (!v.em || v.em !== tu.em);
    return true;
  }
  function khoHop(vocab, tu, kieu) {
    return vocab.filter(function (v) { return hopDang(v, tu, kieu); });
  }
  // Cho tro tu chon dap an nhieu bang T.nhieu (tro-nha-tet.js): tu muon them vao ds (khong dong am voi dap an)
  function buMuon(tu, ds, loc) {
    if (!muonVan || !NM() || !tu || !tu.zh) return [];
    return NM().bu(tu, ds || [], muonVan, { loc: function (v) { return !cungAm(v, tu) && (!loc || loc(v)); } });
  }
  // Ung vien sai: tu cua bai; bai it tu thi bu them tu muon (cung loai, do dai gan bang) cho du lua chon va khong lap mot bo
  function khoDu(vocab, tu, kieu) {
    var ds = khoHop(vocab, tu, kieu);
    if (!muonVan || !NM()) return ds;
    return ds.concat(NM().bu(tu, ds, muonVan, { loc: function (v) { return hopDang(v, tu, kieu); } }));
  }
  var kieuTruoc = '';
  function chonKieu(vocab, tu, soLua, dai) {
    var kho = mucId() === 'kho' || bac() >= 4, de = mucId() === 'de';
    var ung = kho ? ['zh', 'vn', 'vn'] : ['zh', 'zh', 'vn', 'vn'];
    function du(k) { return khoDu(vocab, tu, k).length >= soLua - 1; }
    if (coNghe() && du('nghe')) ung.push.apply(ung, de ? ['nghe'] : kho ? ['nghe', 'nghe', 'nghe'] : ['nghe', 'nghe']);
    if (cauKhoet(tu, dai) && du('cau')) ung.push.apply(ung, de ? ['cau'] : kho ? ['cau', 'cau', 'cau'] : ['cau', 'cau']);
    if (tu.hinh && /^Danh từ/.test(tu.pos || '') && du('tranh')) ung.push('tranh', 'tranh');
    var khac = ung.filter(function (k) { return k !== kieuTruoc; }); // khong hoi 2 cau lien cung dang
    return khac[Math.floor(Math.random() * khac.length)];
  }
  function cauHoi(vocab, tu, kieu, soLua, dai) {
    soLua = Math.min(soLua || 4, muc().lua < 4 ? Math.max(2, muc().lua) : 99, vocab.length + (muonVan ? muonVan.length : 0));
    kieu = kieu || chonKieu(vocab, tu, soLua, dai || 22);
    kieuTruoc = kieu;
    var laZh = kieu === 'nghe' ? Math.random() < 0.5 : kieu !== 'zh';   // lua chon la chu Han?
    var khac = tron(nhieu(khoDu(vocab, tu, kieu), tu, soLua - 1));
    var lua = tron([tu].concat(khac));
    var hoiZh = '<span class="tn-hoi-zh">' + esc(tu.zh) + '</span>', hoiVn = '<span class="tn-hoi-vn">' + esc(tu.vn) + '</span>'; /* tro choi khong hien pinyin (co giao 2026-12-01) */
    return {
      tu: tu,
      kieu: kieu,
      hoi: kieu === 'zh' ? hoiZh
        : kieu === 'nghe' ? deNghe(tu, laZh ? 'Nghe rồi chọn chữ Hán' : 'Nghe rồi chọn nghĩa', laZh ? hoiVn : hoiZh)
        : kieu === 'cau' ? '<span class="tn-hoi-cau"><span lang="zh-CN">' + cauKhoet(tu, 99) + '</span><small>' + esc(tu.ex_vn) + '</small></span>'
        : kieu === 'tranh' ? '<img class="tn-hoi-tranh" src="' + esc(tu.hinh) + '" data-vn="' + esc(tu.vn) + '" alt="Tranh của từ cần tìm"><span class="tn-hoi-nhac">Tranh này là chữ nào?</span>'
        : hoiVn,
      lua: lua.map(function (v) { return laZh ? v.zh : v.vn; }),
      laZh: laZh,
      dung: lua.indexOf(tu)
    };
  }
  /* Nho tu sai (nho-tu.js): dung / sai cua tung tu vao lich on; van sau hoi tu yeu truoc.
     xepTu(ds): thu tu hoi (phan tu DAU hoi truoc). ghiTu(tu, dung): bao 1 lan tra loi. */
  var boDang = null; // bo cau dang dung: tu sai quay lai sau 3-4 cau
  /* De dan theo suc em (2026-12-24): sai 2 cau lien -> cau sau chi con 3 lua chon (boCau), tro tinh gio
     hoi T.deHon() de cho them giay; tra loi dung 1 cau la ve muc cu. */
  var chuoiSai = 0;
  var tuVan = null; // tu vung cua van dang choi (Arcade.mo)
  function demChuoi(dung) { chuoiSai = dung ? 0 : chuoiSai + 1; demCombo(dung); }
  function deHon() { return chuoiSai >= 2 && mucId() !== 'kho'; } // muc Kho: khong giam do kho
  function xepTu(ds) { return window.NhoTu ? window.NhoTu.xep(ds) : tron(ds); }
  function ghiTu(tu, dung) {
    if (!tu || !tu.zh) return;
    if (window.NhoTu) window.NhoTu.ghi(tu, dung);
    if (!dung && boDang) boDang(tu);
  }
  // Bo cau xoay vong: het luot thi tron lai, khong lap mot tu hai lan lien. Tu lam sai quay lai sau 3 cau (toi da 2 lan / van).
  // dai: cau dien tu dai toi da may chu (tro tinh gio dung cau ngan)
  function boCau(vocab, dai) {
    var hang = [], truoc = null, lai = {}, soCauBo = 0;
    function nap() { return xepTu(vocab).reverse(); } // lay tu cuoi hang
    boDang = function (tu) {
      if (vocab.length < 6 || vocab.indexOf(tu) < 0 || (lai[tu.zh] = (lai[tu.zh] || 0) + 1) > 2) return;
      hang = hang.filter(function (v) { return v !== tu; });
      if (hang.length < 3) hang = nap().filter(function (v) { return v !== tu; }).concat(hang);
      hang.splice(hang.length - 3, 0, tu);
    };
    return function (kieu, soLua) {
      if (!soLua && deHon() && vocab.length >= 4) soLua = 3; // vua sai 2 cau lien: bot 1 lua chon
      if (!hang.length) hang = nap();
      var tu = hang.pop();
      if (truoc && tu.zh === truoc.zh && hang.length) { hang.unshift(tu); tu = hang.pop(); }
      truoc = tu;
      var q = cauHoi(vocab, tu, kieu, soLua, dai);
      if (++soCauBo > 2 && Math.random() < 1 / 7) q.vang = true; // cau vang: dung duoc them sao
      return q;
    };
  }

  /* ---------------- o dap an 4 mau ----------------
     ve(hop, q, cb): ve cac nut, bam -> to mau dung/sai -> cb(dung, chiSo).
     tuDong: true thi khong to mau (tro tu xu ly). Tra ve ham go bo.   */
  var HINH = ['▲', '◆', '●', '■'];
  function oDapAn(hop, q, cb, tuy) {
    tuy = tuy || {};
    var vang = q.vang && !tuy.khongGhi;
    var luoi = tao('div', 'tn-lua tn-lua-' + q.lua.length + (tuy.nho ? ' tn-lua-nho' : '') + (vang ? ' tn-lua-vang' : ''));
    var nhanVang = vang ? hop.appendChild(tao('div', 'tn-vang-nhan', '⭐ Câu vàng · đúng được thêm sao')) : null;
    Array.prototype.forEach.call(hop.querySelectorAll('.tn-vang-nhan'), function (x) { if (x !== nhanVang) x.parentNode.removeChild(x); }); // nhan cau truoc con sot
    var xong = false;
    q.lua.forEach(function (t, i) {
      var b = tao('button', 'tn-o tn-o' + i + (q.laZh ? ' is-zh' : ''),
        '<span class="tn-o-hinh" aria-hidden="true">' + HINH[i] + '</span><span class="tn-o-chu">' + esc(t) + '</span>');
      b.type = 'button';
      b.addEventListener('click', function () {
        if (xong) return;
        xong = true;
        var dung = i === q.dung;
        if (!tuy.khongGhi) { ghiSao(dung); ghiTu(q.tu, dung); demChuoi(dung); } // khongGhi: on lai tu sai sau van (khong sao, khong lich on)
        if (!tuy.khongToMau) {
          Array.prototype.forEach.call(luoi.children, function (x, k) {
            x.disabled = true;
            x.classList.add(k === q.dung ? 'is-dung' : k === i ? 'is-sai' : 'is-mo');
          });
        }
        if (dung) keuDung(); else { keuSai(); rung(120); }
        if (dung && vang) { ghiSao(true); bangCombo('⭐ Câu vàng! +1 sao', 'vang'); }
        // cau dien tu: dien chu dung vao cho trong
        var goc = hop.closest && hop.closest('.tn');
        if (goc) Array.prototype.forEach.call(goc.querySelectorAll('.tn-trong'), function (x) { x.textContent = x.getAttribute('data-tn-dap'); x.classList.add('is-hien'); });
        if (q.laZh || dung) doc(q.tu.zh);
        cb(dung, i);
      });
      luoi.appendChild(b);
    });
    hop.appendChild(luoi);
    return function () { xong = true; if (luoi.parentNode) luoi.parentNode.removeChild(luoi); if (nhanVang && nhanVang.parentNode) nhanVang.parentNode.removeChild(nhanVang); };
  }

  /* ---------------- khung tro choi ---------------- */
  function khung(hop, dinh, tuy) {
    tuy = tuy || {};
    hop.innerHTML = '';
    var goc = tao('div', 'tn tn-' + dinh.key);
    var tren = tao('div', 'tn-top');
    var deBai = tao('div', 'tn-de', '&nbsp;');
    var meta = tao('div', 'tn-meta');
    var oDiem = tao('span', 'tn-chip tn-chip-diem', '<i>Điểm</i><b>0</b>');
    var oTim = tao('span', 'tn-chip tn-chip-tim', '<b role="img"></b>');
    var timTruoc = -1;
    var oGio = tao('span', 'tn-chip tn-chip-gio', '<i>Giây</i><b>—</b>');
    meta.appendChild(oDiem);
    if (tuy.tim) meta.appendChild(oTim);
    if (tuy.gio) meta.appendChild(oGio);
    tren.appendChild(deBai);
    tren.appendChild(meta);
    var san = tao('div', 'tn-san');
    var duoi = tao('div', 'tn-duoi');
    goc.appendChild(tren); goc.appendChild(san); goc.appendChild(duoi);
    hop.appendChild(goc);
    var sk = {
      goc: goc, san: san, duoi: duoi,
      deBai: function (h) { deBai.innerHTML = h; },
      diem: function (n) {
        var b = oDiem.querySelector('b');
        if (b.textContent !== String(n)) { b.textContent = n; oDiem.classList.remove('nhun'); void oDiem.offsetWidth; oDiem.classList.add('nhun'); }
      },
      tim: function (n, toiDa) {
        var s = '', max = toiDa || 3, b = oTim.querySelector('b');
        for (var i = 0; i < max; i++) {
          // tim vua mat thi nhun nhe cho de thay
          s += anh(i < n ? 'ui-heart' : 'ui-heart-empty', 'tn-tim' + (i >= n && i < timTruoc ? ' vua-mat' : ''));
        }
        timTruoc = n;
        b.innerHTML = s;
        b.setAttribute('aria-label', 'Còn ' + Math.max(0, n) + '/' + max + ' tim');
      },
      gio: function (n) { oGio.querySelector('b').textContent = n; oGio.classList.toggle('thap', n <= 5); },
      // Hien tam mot dong chu bay len giua san (vd "+10", "Chuỗi 3!")
      bay: function (chu, loai) {
        var b = tao('div', 'tn-bay ' + (loai || ''), esc(chu));
        san.appendChild(b);
        setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 1100);
      }
    };
    if (tuy.tim) sk.tim(tuy.tim, tuy.tim);
    return sk;
  }

  /* ---------------- dong ho dem nguoc ---------------- */
  function demNguoc(giay, moiGiay, het) {
    var con = giay, id = setInterval(function () {
      con--;
      moiGiay(con);
      if (con <= 0) { clearInterval(id); het(); }
    }, 1000);
    moiGiay(con);
    return {
      dung: function () { clearInterval(id); },
      them: function (n) { con += n; moiGiay(con); },
      con: function () { return con; }
    };
  }

  /* ---------------- man ket qua + ky luc ---------------- */
  function kyLuc(key, diem) {
    var k = 'hyv_tn_kl_' + key, cu = 0;
    try { cu = parseInt(localStorage.getItem(k) || '0', 10) || 0; } catch (e) { /* bo qua */ }
    var moi = diem > cu;
    if (moi) { try { localStorage.setItem(k, String(diem)); } catch (e) { /* bo qua */ } }
    return { cu: cu, moi: moi && diem > 0 };
  }
  // Doc ky luc (game-hub.js hien tren the tro choi)
  function docKyLuc(key) {
    try { return parseInt(localStorage.getItem('hyv_tn_kl_' + key) || '0', 10) || 0; } catch (e) { return 0; }
  }

  /* Choi xong 1 van tu 5 cau tro len = 1 ngay hoc, cung quy tac voi trang chu
     (QUY_TAC_NGAY_HOC trong app.js: "lam tu 5 cau bai tap"). Ghi vao hyv_study_days
     cua may nay; trang chu tu gop + dong bo len tai khoan o lan mo tiep theo.
     So phut hoc thi widgets.js (server tu gan vao game.html) da tu dem khi dang choi. */
  var SO_CAU_NGAY_HOC = 5;
  function ghiNgayHoc(kq) {
    if (!kq || !(kq.tong >= SO_CAU_NGAY_HOC)) return false;
    try {
      var d = new Date();
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var ds = JSON.parse(localStorage.getItem('hyv_study_days') || '[]');
      if (!Array.isArray(ds)) ds = [];
      if (ds.indexOf(k) === -1) { ds.push(k); localStorage.setItem('hyv_study_days', JSON.stringify(ds)); }
      // 1 viec hoc hom nay (app.js GIU_CHUOI: 2 viec trong ngay = sua duoc chuoi lo hom qua)
      var g = JSON.parse(localStorage.getItem('hyv_chuoi_giu') || '{}') || {}, now = Date.now();
      if (!g.hd || g.hd.d !== k) g.hd = { d: k, n: 0, t: 0 };
      if (now - (Number(g.hd.t) || 0) > 30000) g.hd.n = (Number(g.hd.n) || 0) + 1;
      g.hd.t = now;
      localStorage.setItem('hyv_chuoi_giu', JSON.stringify(g));
      return true;
    } catch (e) { return false; }
  }

  // kq: { diem, dung, tong, chuoi, thang (true/false/undefined), loi }
  // Nhac nen: bat khi vao tro / bam Bat dau / Choi lai, tat o man ket qua va khi thoat
  function nhac() { if (window.NhacNen) window.NhacNen.bat({ kieu: 'vui' }); }
  function ketQua(sk, key, kq, choiLai) {
    if (window.NhacNen) window.NhacNen.tat();
    sk.san.innerHTML = '';
    sk.duoi.innerHTML = '';
    var pt = kq.tong ? kq.dung / kq.tong : 0;
    var sao = kq.thang === false ? (pt >= 0.6 ? 1 : 0) : pt >= 0.9 ? 3 : pt >= 0.7 ? 2 : pt >= 0.4 ? 1 : 0;
    if (kq.thang === true && sao < 2) sao = 2;
    // tro tinh gio, lam duoc bao nhieu cau thi tinh bay nhieu: trung 1–2 cau roi het gio chua duoc 2–3 sao
    if (/^(chemqua|doantau)$/.test(key) && kq.dung < SO_CAU_NGAY_HOC) sao = Math.min(sao, 1);
    var mKq = muc();
    if (mKq.id === 'de') sao = Math.min(sao, 2); // Dễ: toi da 2 sao — muon 3 sao thi choi muc Vừa / Khó
    var cMax = Math.max(chuoiMax, kq.chuoi || 0);
    tatSot();
    var kl = kyLuc(key, kq.diem);
    var tinhNgay = ghiNgayHoc(kq);
    var b = tao('div', 'tn-ketqua');
    b.innerHTML =
      '<div class="tn-kq-sao" aria-label="' + sao + ' sao">' + [0, 1, 2].map(function (i) {
        return '<span class="' + (i < sao ? 'on' : '') + '" style="animation-delay:' + (i * 0.18) + 's">' + anh(i < sao ? 'ui-star' : 'ui-star-empty', 'tn-kq-saoh') + '</span>';
      }).join('') + '</div>' +
      '<div class="tn-kq-tit">' + esc(kq.loi || (kq.thang === false ? 'Suýt nữa rồi!' : sao >= 3 ? 'Xuất sắc!' : sao >= 2 ? 'Giỏi lắm!' : 'Cố lên nhé!')) + '</div>' +
      '<div class="tn-kq-diem">' + kq.diem + ' <small>điểm</small></div>' +
      '<div class="tn-kq-chi">Đúng ' + kq.dung + '/' + kq.tong + (cMax > 1 ? ' · combo dài nhất ' + cMax : '') + '</div>' +
      '<div class="tn-kq-muc m-' + mKq.id + '">' + mKq.ic + ' Mức ' + mKq.ten + (mKq.id === 'de' && kq.tong && kq.dung / kq.tong >= 0.9 ? ' · chơi mức Vừa để lấy 3 sao!' : mKq.id === 'kho' && sao >= 3 ? ' · cao thủ!' : '') + '</div>' +
      '<div class="tn-kq-kl">' + (kl.moi ? anh('ui-trophy') + ' Kỷ lục mới!' : 'Kỷ lục của em: ' + Math.max(kl.cu, kq.diem)) + '</div>' +
      (tinhNgay ? '<div class="tn-kq-ngay">🔥 Đã tính 1 ngày học — giữ chuỗi ngày học của em</div>'
        : '<div class="tn-kq-ngay is-chua">Làm từ ' + SO_CAU_NGAY_HOC + ' câu trở lên để tính 1 ngày học</div>');
    var nut = tao('button', 'tn-nut tn-nut-chinh', '↻ Chơi lại');
    nut.type = 'button';
    nut.addEventListener('click', function () { nhac(); if (window.NhoTu) window.NhoTu.batDauVan(); chuoiSai = 0; vanMoi(); choiLai(); });
    b.appendChild(nut);
    var soXep = window.NhoTu ? window.NhoTu.hetVan(kq.saiDs) : 0;
    if (kq.saiDs && kq.saiDs.length) {
      kq.saiDs = kq.saiDs.filter(function (v, i, ds) { return v && v.zh && ds.map(function (x) { return x && x.zh; }).indexOf(v.zh) === i; }); // 1 tu sai nhieu lan: ke 1 dong
      var on = tao('div', 'tn-kq-on', '<b>Ôn lại các từ em làm sai:</b>' + kq.saiDs.slice(0, 8).map(function (v) {
        return '<span><em>' + esc(v.zh) + '</em> · ' + esc(v.vn) + '</span>';
      }).join('') + (soXep ? '<p class="tn-kq-lich">📅 Đã xếp <b>' + soXep + ' từ</b> vào lịch ôn ngày mai. Ván sau em cũng sẽ gặp lại.</p>' : ''));
      var dsOn = kq.saiDs.filter(function (v) { return v.vn; }).slice(0, 8);
      if (dsOn.length && tuVan && tuVan.length >= 4) {
        var nutOn = tao('button', 'tn-nut tn-nut-vang tn-kq-onngay', '🔁 Ôn ngay ' + dsOn.length + ' từ sai');
        nutOn.type = 'button';
        nutOn.addEventListener('click', function () { onNgay(sk, dsOn, tuVan, nut, choiLai); });
        on.appendChild(nutOn);
      }
      b.appendChild(on);
    }
    if (window.SaoGame) {
      var saoHtml = window.SaoGame.tongKetHtml();
      if (saoHtml) b.insertAdjacentHTML('beforeend', saoHtml);
      window.SaoGame.batDauVan();
    }
    sk.san.appendChild(b);
    // San choi /game: ghi sao man, nut man tiep theo, gui ky luc len tai khoan (game-hub.js)
    if (window.TroNha.sauVan) window.TroNha.sauVan({ key: key, diem: kq.diem, sao: sao, hop: b, nut: nut });
    // Bang tin (/bang-tin?chia=tro:<key>): may chu tu lay ky luc + sao man that cua em — dong bo xong roi moi mo trang
    try { if (window.ManChoi && sao > 0 && /"token"/.test(localStorage.getItem('hyv_auth') || '')) {
      var chia = tao('button', 'tn-nut tn-kq-chia', '📣 Chia sẻ lên Bảng tin'), diChia = function () { if (!chia.di) { chia.di = 1; location.href = '/bang-tin?chia=' + encodeURIComponent('tro:' + key); } };
      chia.type = 'button';
      chia.addEventListener('click', function () { chia.disabled = true; setTimeout(diChia, 3000); setTimeout(function () { window.ManChoi.dongBo(diChia); }, 400); });
      b.appendChild(chia);
    } } catch (e) { /* */ }
    if (sao >= 2) keuThang();
    if (sao >= 3 && !itChuyenDong) phaoGiay(b);
    setTimeout(function () { try { (b.querySelector('.tn-nut-chinh') || nut).focus(); } catch (e) { /* */ } }, 50);
  }

  /* ---------------- on ngay cac tu sai (2026-12-24) ----------------
     Bam "Ôn ngay N từ sai" o man ket qua: hoi lai tung tu sai (chu Han -> nghia hoac nguoc lai, KHONG pinyin
     o de bai), dap an nhieu lay tu tu vung cua van. Sai thi tu quay lai cuoi hang (toi da 2 lan).
     Khong cong sao, khong ghi lich on (van choi da ghi roi). Xong -> Choi lai. */
  function onNgay(sk, ds, vocab, nutChoi, choiLai) {
    var hang = ds.slice(), lan = {}, xong = 0, dau = 0, tong = ds.length;
    sk.duoi.innerHTML = '';
    function cau() {
      sk.san.innerHTML = '';
      if (!hang.length) { het(); return; }
      var tu = hang.shift();
      var q = cauHoi(vocab, tu, Math.random() < 0.5 ? 'zh' : 'vn', 4);
      var hop = tao('div', 'tn-onn',
        '<p class="tn-onn-dem">🔁 Ôn từ sai · còn <b>' + (hang.length + 1) + '</b> từ</p>' +
        '<div class="tn-onn-hoi">' + q.hoi + '</div>');
      sk.san.appendChild(hop);
      oDapAn(hop, q, function (dung) {
        if (dung) { xong++; if (!lan[tu.zh]) dau++; }
        else if ((lan[tu.zh] = (lan[tu.zh] || 0) + 1) <= 2) hang.push(tu);
        var py = tu.pyGoc || tu.py || '';
        var lo = tao('div', 'tn-onn-lo' + (dung ? ' dung' : ''),
          '<span lang="zh">' + esc(tu.zh) + '</span>' + (py ? '<i>' + esc(py) + '</i>' : '') + '<b>' + esc(tu.vn) + '</b>');
        var tiep = tao('button', 'tn-nut tn-nut-chinh', hang.length ? 'Từ tiếp ▶' : 'Xong ▶');
        tiep.type = 'button';
        tiep.addEventListener('click', cau);
        hop.appendChild(lo);
        hop.appendChild(tiep);
        setTimeout(function () { try { tiep.focus({ preventScroll: true }); } catch (e) { /* */ } }, 50);
      }, { khongGhi: true });
    }
    function het() {
      var b = tao('div', 'tn-ketqua tn-onn-het',
        '<div class="tn-kq-tit">' + (dau === tong ? 'Nhớ hết rồi! 太棒了！' : 'Ôn xong ' + tong + ' từ!') + '</div>' +
        '<div class="tn-kq-chi">Đúng ngay lần đầu ' + dau + '/' + tong + ' từ</div>');
      var lai = tao('button', 'tn-nut tn-nut-chinh', '↻ Chơi lại');
      lai.type = 'button';
      lai.addEventListener('click', function () { nutChoi.click(); });
      b.appendChild(lai);
      sk.san.appendChild(b);
      if (dau === tong) keuThang();
      setTimeout(function () { try { lai.focus(); } catch (e) { /* */ } }, 50);
    }
    cau();
  }

  /* ---------------- man gioi thieu truoc khi choi ----------------
     t = { ic, ten, luat (html), nut }. Bam nut -> batDau(). */
  // Phao giay khi duoc 3 sao (CSS tn-phao)
  function phaoGiay(hop) {
    var o = tao('div', 'tn-phao');
    o.setAttribute('aria-hidden', 'true');
    var mau = ['#e5484d', '#f6c24a', '#2f9e5b', '#3b82f6', '#e8792d', '#b05bd6'];
    for (var i = 0; i < 36; i++) {
      var p = tao('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = mau[i % mau.length];
      p.style.animationDelay = (Math.random() * 0.5) + 's';
      p.style.animationDuration = (1.4 + Math.random() * 1.2) + 's';
      o.appendChild(p);
    }
    hop.appendChild(o);
    setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 3200);
  }
  function manMoi(sk, t, batDau) {
    sk.san.innerHTML = '';
    sk.duoi.innerHTML = '';
    sk.deBai('');
    var b = tao('div', 'tn-moi',
      '<div class="tn-moi-ic" aria-hidden="true">' + (t.ic || '🎮') + '</div>' +
      '<h2>' + esc(t.ten) + '</h2><p>' + (t.luat || '') + '</p>');
    if (!t.khongMuc) {
      var chon = tao('div', 'tn-muc');
      chon.setAttribute('role', 'group');
      chon.setAttribute('aria-label', 'Mức độ');
      var ghi = tao('p', 'tn-muc-ghi');
      var veMuc = function () {
        var id = mucId();
        Array.prototype.forEach.call(chon.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-muc') === id ? 'true' : 'false'); });
        ghi.textContent = MUC[id].ghi;
      };
      ['de', 'vua', 'kho'].forEach(function (id) {
        var m = MUC[id], x = tao('button', 'tn-muc-o m-' + id, '<span aria-hidden="true">' + m.ic + '</span> ' + m.ten);
        x.type = 'button';
        x.setAttribute('data-muc', id);
        x.addEventListener('click', function () { try { localStorage.setItem('hyv_tn_muc', id); } catch (e) { /* */ } veMuc(); });
        chon.appendChild(x);
      });
      b.appendChild(chon);
      b.appendChild(ghi);
      veMuc();
    }
    var nut = tao('button', 'tn-nut tn-nut-chinh', esc(t.nut || 'Bắt đầu ▶'));
    nut.type = 'button';
    nut.addEventListener('click', function () { nhac(); vanMoi(); batDau(); });
    b.appendChild(nut);
    sk.san.appendChild(b);
    setTimeout(function () { try { nut.focus(); } catch (e) { /* */ } }, 50);
  }

  /* ---------------- dang ky ---------------- */
  var KHO = {}, THU_TU = [];
  window.TroNha = {
    tao: tao, tron: tron, esc: esc, doc: doc, anh: anh, keu: keu, keuDung: function (khongSao, tu) { keuDung(); if (!khongSao) ghiSao(true); ghiTu(tu, true); if (!khongSao) demChuoi(true); else chuoiSai = 0; },
    keuSai: function (tu) { keuSai(); ghiSao(false); ghiTu(tu, false); demChuoi(false); }, xepTu: xepTu, ghiTu: ghiTu, keuThang: keuThang, rung: rung,
    deHon: deHon, muc: muc, bac: bac, heSo: heSo, gio: gioMuc, timMuc: timMuc, combo: function () { return chuoiDung; }, vanMoi: vanMoi,
    itChuyenDong: itChuyenDong,
    cauHoi: cauHoi, boCau: boCau, buMuon: buMuon, coNghe: coNghe, deNghe: deNghe, cungAm: cungAm, nhieu: nhieu, oDapAn: oDapAn, khung: khung, demNguoc: demNguoc, ketQua: ketQua, manMoi: manMoi,
    docKyLuc: docKyLuc, kyLuc: kyLuc, ghiNgayHoc: ghiNgayHoc, SO_CAU_NGAY_HOC: SO_CAU_NGAY_HOC,
    // g.dau: dua len dau danh sach (vd tro theo mua — Giao qua Noel)
    dangKy: function (g) { if (!KHO[g.key]) { if (g.dau) THU_TU.unshift(g.key); else THU_TU.push(g.key); } KHO[g.key] = g; }
  };

  // Giao dien cu ma game-hub.js dang goi
  window.Arcade = {
    kho: KHO,
    danhSach: function () { return THU_TU.map(function (k) { return KHO[k]; }); },
    mo: function (hop, key, o) {
      var g = KHO[key];
      if (!g) return { dung: function () { } };
      o = o || {};
      // Tro dung cau (xep cau / trac nghiem) thay cho tu vung
      if (g.canCau) {
        var soCau = (o.cau || []).length;
        if (soCau < (g.canToiThieu || 1)) {
          hop.innerHTML = '<p class="tn-thieu">' + (g.thieu || ('Các bài đã chọn chưa đủ câu cho trò “' + esc(g.ten) + '”.')) +
            (soCau ? ' (mới có ' + soCau + ' câu)' : '') + ' Chọn thêm bài khác rồi chơi lại nhé.</p>';
          return { dung: function () { } };
        }
        if (window.SaoGame) window.SaoGame.batDauVan();
        return g.mo(hop, o);
      }
      var vocab = (o.vocab || []).filter(function (v) { return v && v.zh && v.vn; });
      if (vocab.length < (g.canToiThieu || 4)) {
        hop.innerHTML = '<p class="tn-thieu">Các bài đã chọn mới có ' + vocab.length +
          ' từ — trò “' + esc(g.ten) + '” cần ít nhất ' + (g.canToiThieu || 4) + ' từ. Chọn thêm bài rồi chơi lại nhé.</p>';
        return { dung: function () { } };
      }
      // Tro choi khong hien pinyin (co yeu cau hoc sinh doc chu Han) — bo py ngay tu dau vao
      o.vocab = vocab.map(function (v) { var c = {}; for (var k in v) c[k] = v[k]; c.pyGoc = c.py; c.py = ''; return c; });
      if (window.SaoGame) window.SaoGame.batDauVan();
      if (window.NhoTu) window.NhoTu.batDauVan();
      boDang = null;
      chuoiSai = 0;
      vanMoi();
      tuVan = o.vocab; // man ket qua: nut "On ngay cac tu sai" lay dap an nhieu tu day
      datMuon(o.muon, o.vocab); // bai it tu: dap an nhieu muon tu bai cung cap (chi lam lua chon sai)
      nhac();
      return g.mo(hop, o);
    }
  };
})();
