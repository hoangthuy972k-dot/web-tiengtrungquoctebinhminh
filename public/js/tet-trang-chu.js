/* ══════════════════════════════════════════════════════════════════
   🧧 THE "MÙA TẾT TRÊN HI HÁN" tren trang chu (2026-12-26) — css: public/css/tet-trang-chu.css (chi nap trong mua).
   - Chi hien trong mua Tet: 26/12 nam truoc → het Rằm tháng Giêng (gio Viet Nam), bang co dinh BANG ben duoi
     (khop TET_BANG cua nong-trai-tet.js / tro-nha-tet.js — them nam moi vao ca ba).
   - Dem nguoc "Còn N ngày đến 除夕"; ngay 除夕: "Đêm nay giao thừa"; tu mung 1: "Chúc mừng năm mới 新年快乐".
   - 4 o bam: 🧹 Chuẩn bị Tết (/nong-trai#tet-cb, viec moi mo hom nay tinh theo bang ngay mo cua may chu) ·
     🏆 Thi đua (/nong-trai#tet-thidua) · 🎮 Trò chơi Tết (/game) · 📖 Truyện (/truyen). Sau 除夕 o dau doi thanh 🧧 Lễ hội Tết (#tet).
   - Vi tri: hoc truoc — ngay DUOI the "Tiếp tục học" (#homeResume trong #homeToday); chua co bai thi duoi "Nhiệm vụ hôm nay".
   - Thu gon trong ngay (localStorage hyv_tet_tc_gon = ngay VN), bam lai de mo.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var NGAY = 86400000;
  // cb: ngay mo 6 viec Chuan bi Tet (trung TET_BANG[].cb + ngay mo mua cua nong-trai-tet.js); nam chua co cb -> chu chung
  var BANG = [
    { nam: 2027, tru: '2027-02-05', tet: '2027-02-06', yx: '2027-02-20', gc: '丁未', con: 'Dê',
      cb: [['2026-12-26', '🧹', 'Dọn nhà cuối năm'], ['2027-01-02', '🛒', 'Sắm Tết ở chợ'], ['2027-01-15', '🥣', 'Cháo mùng 8 tháng Chạp'],
        ['2027-01-20', '✍️', 'Viết câu đối'], ['2027-01-30', '🐟', 'Tiễn ông Công ông Táo'], ['2027-02-01', '🧧', 'Chuẩn bị lì xì & lời chúc']] },
    { nam: 2028, tru: '2028-01-25', tet: '2028-01-26', yx: '2028-02-09', gc: '戊申', con: 'Khỉ' },
    { nam: 2029, tru: '2029-02-12', tet: '2029-02-13', yx: '2029-02-27', gc: '己酉', con: 'Gà' },
    { nam: 2030, tru: '2030-02-02', tet: '2030-02-03', yx: '2030-02-17', gc: '庚戌', con: 'Chó' }
  ];
  var KHOA_GON = 'hyv_tet_tc_gon';

  function homNay() { return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); } // gio Viet Nam
  function ms(s) { return Date.parse(s + 'T00:00:00Z'); }
  function ngayVn(s) { return +s.slice(8) + '/' + +s.slice(5, 7); }
  function muaCua(h) {
    for (var i = 0; i < BANG.length; i++) if (h >= (BANG[i].nam - 1) + '-12-26' && h <= BANG[i].yx) return BANG[i];
    return null;
  }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* bo qua */ } return null; }
  function daDangNhap() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return !!(a && a.token); } catch (e) { return false; } }

  var h0 = homNay(), M = muaCua(h0);
  if (!M) return;
  var home = document.getElementById('home');
  if (!home) return;

  // viec Chuan bi Tet: moi mo hom nay / viec moi nhat / sap mo
  function viecCb(h) {
    if (!M.cb) return 'Dọn nhà, sắm Tết… làm trước giao thừa';
    var moi = null, sau = null;
    M.cb.forEach(function (x) { if (x[0] <= h) moi = x; else if (!sau) sau = x; });
    if (moi && moi[0] === h) return 'Hôm nay mở: ' + moi[2];
    if (moi) return 'Mới mở: ' + moi[2];
    return sau ? ngayVn(sau[0]) + ' mở: ' + sau[2] : 'Làm trước giao thừa';
  }

  function noiDung() {
    var h = homNay(), con = Math.round((ms(M.tru) - ms(h)) / NGAY), dn = daDangNhap();
    // chua dang nhap: o nong trai co o khoa nho (bam vao nong trai se hien loi moi dang nhap san co)
    var khoa = dn ? '' : '<span class="tet-tc-khoa" title="Cần đăng nhập"><span aria-hidden="true">🔒</span><span class="tet-tc-an"> (cần đăng nhập)</span></span>';
    var huy, tieuDe, phu;
    if (con > 0) {
      huy = '<b>' + con + '</b><small>ngày</small>';
      tieuDe = con === 1 ? 'Ngày mai là giao thừa <span lang="zh">除夕</span>!' : 'Còn ' + con + ' ngày đến <span lang="zh">除夕</span>';
      phu = 'Đêm giao thừa ' + ngayVn(M.tru) + ' · Tết <span lang="zh">' + M.gc + '</span> năm con ' + M.con;
    } else if (con === 0) {
      huy = '<b lang="zh">除夕</b>';
      tieuDe = 'Đêm nay là giao thừa <span lang="zh">除夕</span>!';
      phu = 'Tết <span lang="zh">' + M.gc + '</span> năm con ' + M.con + ' sắp đến — cùng đón năm mới nhé!';
    } else {
      huy = '<b lang="zh" class="to">福</b>';
      tieuDe = 'Chúc mừng năm mới! <span class="tet-tc-zh"><span lang="zh">新年快乐</span><small lang="zh-Latn">xīnnián kuàilè</small></span>';
      phu = 'Năm <span lang="zh">' + M.gc + '</span> — năm con ' + M.con + ' · lễ hội Tết đến Rằm tháng Giêng ' + ngayVn(M.yx);
    }
    var o1 = con >= 0
      ? o('/nong-trai#tet-cb', '🧹', 'Chuẩn bị Tết', con === 0 ? 'Hạn chót: hết đêm nay' : viecCb(h), khoa)
      : o('/nong-trai#tet', '🧧', 'Lễ hội Tết', 'Lì xì bạn, bếp Tết, đố đèn', khoa);
    return '<svg class="tet-tc-hoa" viewBox="0 0 120 90" aria-hidden="true" focusable="false">' + hoaSvg() + '</svg>' +
      '<div class="tet-tc-dau">' +
        '<span class="tet-tc-huy" aria-hidden="true"><span>' + huy + '</span></span>' +
        '<div class="tet-tc-chu"><p class="tet-tc-nhan">🧧 Mùa Tết trên Hi Hán</p>' +
          '<h2 id="tetTcTit">' + tieuDe + '</h2><p class="tet-tc-phu">' + phu + '</p></div>' +
        '<button type="button" class="tet-tc-gon" aria-expanded="true" aria-controls="tetTcLuoi" aria-label="Thu gọn thẻ Tết hôm nay">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 15l6-6 6 6"/></svg></button>' +
      '</div>' +
      '<div class="tet-tc-luoi" id="tetTcLuoi">' + o1 +
        o('/nong-trai#tet-thidua', '🏆', 'Thi đua đón Tết', 'Làng Tết, mâm cỗ cả lớp', khoa) +
        o('/game', '🎮', 'Trò chơi Tết', 'Đốt pháo, gói bánh chưng…', '') +
        o('/truyen', '📖', 'Truyện Tết', 'Đọc truyện ngày Tết', '') +
        o('/thiep-tet', '💌', 'Thiệp chúc Tết', 'Viết câu chúc chữ Hán, gửi bạn', '') +
        o('/bai-tet', '🏮', 'Học câu Tết', '5 bài: lì xì, chúc Tết…', '') +
        o('/cay-chuc', '🧧', 'Cây chúc Tết', 'Tặng bạn cùng lớp lời chúc tiếng Trung', '') +
      '</div>';
  }
  function o(href, ic, ten, phu, khoa) {
    return '<a class="tet-tc-o' + (khoa ? ' co-khoa' : '') + '" href="' + href + '"><span class="tet-tc-ic" aria-hidden="true">' + ic + '</span>' +
      '<span class="tet-tc-o-chu"><b>' + ten + '</b><small>' + phu + '</small></span>' + khoa + '</a>';
  }
  // canh mai net manh (mo, goc phai) — trang tri, khong mang noi dung
  function hoaSvg() {
    var hoa = function (x, y, r) {
      var c = '';
      for (var i = 0; i < 5; i++) {
        var a = (i * 72 - 90) * Math.PI / 180;
        c += '<circle cx="' + (x + Math.cos(a) * r).toFixed(1) + '" cy="' + (y + Math.sin(a) * r).toFixed(1) + '" r="' + (r * 0.72).toFixed(1) + '"/>';
      }
      return c + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.35).toFixed(1) + '"/>';
    };
    return '<path d="M118 6 C96 18 84 30 70 52 M92 24 C88 12 80 8 72 6 M80 38 C92 40 102 50 106 62 M70 52 C62 64 52 70 40 74"/>' +
      hoa(72, 8, 6) + hoa(104, 60, 7) + hoa(58, 62, 5) + hoa(88, 30, 4.5) + hoa(40, 74, 4);
  }

  var the = null, css = false, daiDn = null;
  function napCss(xong) {
    var p = '/css/tet-trang-chu.css', l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = window.__assetUrl ? window.__assetUrl(p) : p;
    var xn = false, ok = function () { if (xn) return; xn = true; css = true; xong(); };
    l.onload = ok; l.onerror = ok;
    setTimeout(ok, 4000);
    document.head.appendChild(l);
  }
  function gon(co) {
    if (!the) return;
    the.classList.toggle('is-gon', co);
    var b = the.querySelector('.tet-tc-gon');
    b.setAttribute('aria-expanded', co ? 'false' : 'true');
    b.setAttribute('aria-label', co ? 'Mở thẻ Tết' : 'Thu gọn thẻ Tết hôm nay');
    the.querySelector('.tet-tc-luoi').hidden = co;
  }
  function ve() {
    daiDn = daDangNhap();
    the.innerHTML = noiDung();
    the.querySelector('.tet-tc-gon').addEventListener('click', function (e) {
      e.stopPropagation();
      var co = !the.classList.contains('is-gon');
      ls(KHOA_GON, co ? homNay() : null);
      gon(co);
    });
    // dang thu gon: bam ca dai tieu de cung mo lai
    the.querySelector('.tet-tc-dau').addEventListener('click', function () {
      if (the.classList.contains('is-gon')) { ls(KHOA_GON, null); gon(false); }
    });
    gon(ls(KHOA_GON) === homNay());
  }
  // hoc truoc: duoi the "Tiếp tục học" khi no da len khu "hôm nay"; da dang nhap ma chua co bai (nut hoc nam trong canh pho
  // dau trang) -> vao khu "hôm nay" (css order 2: tren "Hôm nay em ôn gì"); khach chua hoc -> duoi loi chao / "Nhiệm vụ hôm nay"
  function datCho() {
    if (!the) return;
    var khu = document.getElementById('homeToday'), rs = document.getElementById('homeResume'), nv = document.getElementById('continueCard');
    if (khu && rs && rs.parentNode === khu) { if (rs.nextElementSibling !== the) rs.insertAdjacentElement('afterend', the); }
    else if (khu && daDangNhap()) { if (the.parentNode !== khu) khu.insertBefore(the, khu.firstChild); }
    else if (nv && nv.parentNode) { if (nv.nextElementSibling !== the) nv.insertAdjacentElement('afterend', the); }
    else if (the.parentNode !== home) home.appendChild(the);
    if (daiDn !== daDangNhap()) ve();
  }
  function batDau() {
    the = document.createElement('section');
    the.className = 'tet-tc';
    the.id = 'tetCard';
    the.setAttribute('aria-labelledby', 'tetTcTit');
    the.hidden = true;
    ve();
    datCho();
    napCss(function () { the.hidden = false; });
    if (window.MutationObserver) {
      var mo = new MutationObserver(datCho);
      var khu = document.getElementById('homeToday');
      if (khu) mo.observe(khu, { childList: true });
      mo.observe(home, { childList: true });
    }
    window.addEventListener('storage', function (e) { if (e.key === 'hyv_auth') datCho(); });
    // trang de mo qua nua dem / sang ngay moi: ve lai dem nguoc (het mua thi an)
    document.addEventListener('visibilitychange', function () {
      if (document.hidden || !the) return;
      var h = homNay();
      if (h === h0) { datCho(); return; }
      h0 = h;
      M = muaCua(h);
      if (!M) { the.remove(); the = null; return; }
      ve();
      datCho();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', batDau); else batDau();
})();
