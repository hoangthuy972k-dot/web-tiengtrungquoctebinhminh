/* ══════════════════════════════════════════════════════════════════
   🧧 BO TRO CHOI TET 春节 — phan dung chung (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   4 tro mua Tet: tro-nha-tet-phao.js (Đốt pháo chữ) · tro-nha-tet-banh.js (Gói bánh chưng)
   · tro-nha-tet-den.js (Đèn lồng nghe đoán) · tro-nha-tet-loc.js (Hái lộc đầu xuân).
   File nay nap TRUOC 4 tro do va gan window.TetGame.

   Mua Tet: tu 11/1 (ngay sau mua Noel 1/12 – 10/1, khong chong len nhau) den het Ram thang Gieng
   元宵节 (tinh ca ngay do), gio Viet Nam. Ngay Tet / Ram lay tu BANG co dinh (am lich, khong tinh
   bang cong thuc — trung TET_BANG cua nong-trai-tet.js); het bang thi khong mo, them nam moi vao day.
   Them ?tet=1 vao dia chi de thu ngoai mua.
   Quy tac chung: tu vung lay tu cac bai em chon o Sân chơi, KHONG hien pinyin; moi van khong lap tu.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha;
  if (!T) return;

  var TET_BANG = [
    { nam: 2027, tet: '2027-02-06', yx: '2027-02-20', con: '羊' },
    { nam: 2028, tet: '2028-01-26', yx: '2028-02-09', con: '猴' },
    { nam: 2029, tet: '2029-02-13', yx: '2029-02-27', con: '鸡' },
    { nam: 2030, tet: '2030-02-03', yx: '2030-02-17', con: '狗' }
  ];
  var BAT_DAU = '-12-26'; // 2026-12-26: mua Tet mo ngay sau Noel (25/12) cua NAM TRUOC — khop nong-trai-tet.js

  function ngayVN(ms) { return new Date((ms || Date.now()) + 7 * 3600 * 1000).toISOString().slice(0, 10); }
  function muaNay(ms) {
    var hom = ngayVN(ms);
    for (var i = 0; i < TET_BANG.length; i++) {
      var b = TET_BANG[i];
      if (hom >= (b.nam - 1) + BAT_DAU && hom <= b.yx) return b;
    }
    return null;
  }
  function trongMua() {
    try { if (/[?&]tet=1\b/.test(location.search)) return true; } catch (e) { /* bo qua */ }
    return !!muaNay();
  }

  /* Hang tu cua 1 van: tron, bo tu trung chu Han, lay toi da n tu — KHONG lap tu trong van. */
  function hangTu(vocab, n, loc) {
    var thay = {}, ra = [];
    (T.xepTu || T.tron)(vocab).forEach(function (v) {
      if (!v || !v.zh || !v.vn || thay[v.zh]) return;
      if (loc && !loc(v)) return;
      thay[v.zh] = 1;
      ra.push(v);
    });
    return ra.slice(0, n);
  }

  /* Dap an nhieu: tu khac han tu dung (khac chu, khac nghia), giong nhau nhat truoc (T.nhieu). */
  function luaChon(vocab, tu, n, loc) {
    var pool = loc ? vocab.filter(loc) : vocab;
    // bai it tu: bu tu muon cua bai cung cap (chi lam lua chon sai; q.tu van la tu cua bai)
    if (T.buMuon) pool = pool.concat(T.buMuon(tu, pool.filter(function (v) { return v.zh !== tu.zh && v.vn !== tu.vn; }), loc));
    var khac = T.nhieu(pool, tu, n - 1);
    if (khac.length < n - 1) { // loc qua chat -> bu bang tu bat ky
      khac = khac.concat(T.nhieu(vocab.filter(function (v) { return khac.indexOf(v) < 0; }), tu, n - 1 - khac.length));
    }
    var lua = T.tron([tu].concat(khac.slice(0, n - 1)));
    return { lua: lua, dung: lua.indexOf(tu) };
  }

  /* ---------- giong doc: biet may co phat duoc tieng Trung khong (giong tro-nha-noel-cay.js) ---------- */
  var giongZh = null;
  function chonGiong() {
    try {
      return (speechSynthesis.getVoices() || []).filter(function (v) {
        var l = String(v.lang || '').toLowerCase().replace('_', '-');
        return /^(zh|cmn)/.test(l) && !/^(yue|zh-hk)/.test(l);
      })[0] || null;
    } catch (e) { return null; }
  }
  if (window.speechSynthesis) {
    try { speechSynthesis.addEventListener('voiceschanged', function () { giongZh = chonGiong(); }); } catch (e) { /* bo qua */ }
  }
  // true = doc duoc · false = chac chan khong · null = chua biet
  function coGiong() {
    if (window.AmGame && !AmGame.docTu()) return false; // em tat "Đọc từ" (am-game.js)
    if (window.DocZh && DocZh.bat && DocZh.bat()) return true;
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
    if (!giongZh) giongZh = chonGiong();
    if (giongZh) return true;
    try { return (speechSynthesis.getVoices() || []).length ? false : null; } catch (e) { return false; }
  }
  // noi(text, ket, het): ket(true) = may dang phat tieng, ket(false) = khong phat duoc; het() = doc xong
  function noi(text, ket, het) {
    var kq = null, bd = false, hen = 0, daHet = false;
    function tra(v) { if (kq === v || (kq === true && v === false)) return; kq = v; if (ket) ket(v); }
    function xong() { if (daHet) return; daHet = true; if (het) het(); }
    if (coGiong() === false) { tra(false); xong(); return; }
    try {
      if (window.DocZh && DocZh.doc) {
        DocZh.doc(text, {
          m: 'tu',
          onstart: function () { bd = true; clearTimeout(hen); tra(true); },
          onend: function () { clearTimeout(hen); if (kq === null) tra(bd); xong(); },
          onerror: function (e) {
            clearTimeout(hen); xong();
            if (e && (e.error === 'interrupted' || e.error === 'canceled')) { if (kq === null) kq = bd; return; }
            if (!bd) tra(false);
          }
        });
      } else {
        T.doc(text);
      }
    } catch (e) { tra(false); xong(); return; }
    hen = setTimeout(function () {
      if (kq !== null) return;
      var dang = false;
      try { dang = !!(window.speechSynthesis && speechSynthesis.speaking); } catch (e) { /* bo qua */ }
      tra(bd || dang);
      if (!bd && !dang) xong();
    }, window.DocZh && DocZh.bat && DocZh.bat() ? 5000 : 2500);
  }
  function im() {
    try { if (window.DocZh && DocZh.dung) DocZh.dung(); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
  }

  /* ---------- hieu ung: xac phao giay do / hoa roi bung ra tai (x, y) trong khung `canh` ---------- */
  var MAU_XAC = ['#c8372d', '#e2553f', '#f6c24a', '#ffd45e', '#f7a1b5'];
  function bung(canh, x, y, soMau, loai) {
    if (!canh || T.itChuyenDong) return;
    var n = soMau || 14;
    for (var i = 0; i < n; i++) {
      var m = T.tao('i', 'tg-xac' + (loai ? ' ' + loai : ''));
      m.style.left = x + 'px'; m.style.top = y + 'px';
      m.style.background = MAU_XAC[i % MAU_XAC.length];
      canh.appendChild(m);
      var g = Math.random() * Math.PI * 2, r = 40 + Math.random() * 70;
      var dx = Math.cos(g) * r, dy = Math.sin(g) * r - 20;
      if (m.animate) {
        m.animate([
          { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
          { transform: 'translate(' + dx.toFixed(0) + 'px,' + (dy + 60).toFixed(0) + 'px) rotate(' + (Math.random() * 540).toFixed(0) + 'deg)', opacity: 0 }
        ], { duration: 700 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
      }
      (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1200); })(m);
    }
  }

  /* Dong ho dem nguoc tung luot (2026-12-27, muc do Dễ/Vừa/Khó): moi giay goi moiGiay(con), het gio goi het().
     Tab dang an thi khong dem (em quay lai van con giay). Tra ve { dung, con }. */
  function dongHo(giay, moiGiay, het) {
    var con = giay, xong = false;
    var id = setInterval(function () {
      if (xong || document.hidden) return;
      con--;
      moiGiay(con);
      if (con <= 0) { xong = true; clearInterval(id); het(); }
    }, 1000);
    moiGiay(con);
    return { dung: function () { xong = true; clearInterval(id); }, con: function () { return con; } };
  }

  // Vi tri tam cua phan tu `el` tinh trong khung `canh`
  function tam(canh, el) {
    var a = canh.getBoundingClientRect(), b = el.getBoundingClientRect();
    return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 };
  }

  window.TetGame = {
    TET_BANG: TET_BANG, muaNay: muaNay, trongMua: trongMua,
    hangTu: hangTu, luaChon: luaChon, coGiong: coGiong, noi: noi, im: im, bung: bung, tam: tam, dongHo: dongHo
  };
})();
