/* Bao loi (2026-12-20): may hoc sinh gap loi thi lang le gui ve may chu de co thay o /admin tab "🛠 Lỗi học sinh gặp".
   Chi gui: loai loi, noi dung loi, file bi loi, duong dan trang. KHONG gui ten, tai khoan, dieu em go.
   Moi loi 1 lan / ngay / may; toi da 6 loi moi lan mo trang. May chu loc tiep loi cua ung dung khac chen vao (loi-may.js).
   Nap som trong <head>: may chu tu chen vao moi trang (tru /admin); trang bai hoc gan san trong file. */
(function () {
  'use strict';
  if (window.BaoLoi) return;
  var KHOA = 'hyv_bao_loi', con = 6, goc = location.origin;

  function daGui(k) { // 1 loi / ngay / may
    var ngay = new Date().toISOString().slice(0, 10), m;
    try {
      m = JSON.parse(localStorage.getItem(KHOA) || 'null');
      if (!m || m.ngay !== ngay) m = { ngay: ngay, ds: [] };
      if (m.ds.indexOf(k) >= 0) return true;
      m.ds.push(k); if (m.ds.length > 40) m.ds.shift();
      localStorage.setItem(KHOA, JSON.stringify(m));
    } catch (e) { /* khong luu duoc: van con gioi han moi lan mo trang */ }
    return false;
  }
  function duong(u) { // chi nhan file cua web minh
    u = String(u || '');
    if (u.indexOf(goc) === 0) u = u.slice(goc.length);
    else if (/^https:\/\/amthanh\.hihanchinese\.online\//.test(u)) u = u.replace(/^https:\/\/[^/]+/, '');
    else if (u.charAt(0) !== '/') return '';
    return u.split(/[?#]/)[0];
  }
  function ghi(loai, nd, cho) {
    try {
      nd = String(nd || '').slice(0, 220); cho = String(cho || '').slice(0, 140);
      if (!nd || con <= 0 || navigator.onLine === false || daGui(loai + '|' + nd.slice(0, 80) + '|' + cho)) return;
      con--;
      fetch('/api/loi-may', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loai: loai, nd: nd, cho: cho, trang: location.pathname }) }).catch(function () { /* bo qua */ });
    } catch (e) { /* khong de viec bao loi gay them loi */ }
  }

  window.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t !== window && t.tagName) { // file / anh / am thanh trong trang khong tai duoc
      var u = duong(t.currentSrc || t.src || t.href);
      if (!u) return;
      if (t.tagName === 'SCRIPT' || t.tagName === 'LINK') ghi('file', 'Không tải được file của trang', u);
      else if (t.tagName === 'IMG') ghi('anh', 'Không tải được ảnh', u);
      return;
    }
    var f = duong(e.filename);
    if (!f) return; // loi cua tien ich / ung dung chen vao
    ghi('lenh', e.message || (e.error && e.error.message), f + ':' + (e.lineno || 0));
  }, true);

  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason, s = r && r.stack ? String(r.stack) : '', m = s.split(goc)[1];
    if (!r || !m || /^(AbortError|NotAllowedError)$/.test(r.name || '')) return;
    var f = /^(\/[^\s?#:)]+)[^\s:)]*:(\d+)/.exec(m);
    ghi('lenh', r.message || String(r), f ? f[1] + ':' + f[2] : '');
  });

  // Am thanh: file hong / khong co, hoac em vua cham ma may van khong cho phat
  var P = window.HTMLMediaElement && HTMLMediaElement.prototype, play0 = P && P.play;
  if (play0) {
    P.play = function () {
      var el = this, vuaCham = !!(navigator.userActivation && navigator.userActivation.isActive), p = play0.apply(el, arguments);
      if (p && p.catch) p.catch(function (e) {
        var ten = e && e.name, u = duong(el.currentSrc || el.src);
        if (!u) return;
        if (ten === 'NotSupportedError') ghi('tieng', 'Không phát được file âm thanh', u);
        else if (ten === 'NotAllowedError' && vuaCham) ghi('tieng', 'Máy chặn phát âm thanh dù em vừa bấm', u);
      });
      return p;
    };
  }
  window.BaoLoi = { ghi: ghi };
})();
