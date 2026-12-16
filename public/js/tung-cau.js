/* ══════════════════════════════════════════════════════════
   HỘI THOẠI "TỪNG CÂU" — chế độ mặc định cho hội thoại YCT (thiếu nhi).
   Một câu một lần trong bong bóng to: nhân vật nói, chữ Hán to + pinyin + nghĩa,
   tự đọc câu, nút to "▶ Nghe lại" và "Tiếp →", chấm tròn tiến độ.
   Dùng chung cho trang bài học (lesson-engine.js) và màn Hội thoại trong app (app.js):
     var tc = TungCau.mount(hop, {
       lines,           // [{sp, zh, py, vn}] — chỉ dữ liệu của chính bài
       li,              // câu mở đầu (mặc định 0)
       ten(sp),         // tên nhân vật
       avatar(sp),      // html ảnh nhân vật
       say(zh),         // đọc câu (speakZh / vpSpeak)
       tuDoc,           // true: đọc luôn câu đầu khi vừa mở (chỉ khi do em bấm mở)
       nutCuoi,         // chữ trên nút Tiếp ở câu cuối (mặc định "Xong đoạn")
       onLine(li, n),   // mỗi lần hiện 1 câu (li = n-1 là tới câu cuối)
       onNghe(li),      // em bấm Nghe lại / chạm bong bóng
       onEnd(),         // em bấm Tiếp ở câu cuối — sau lời khen ngắn
       onCa()           // nút nhỏ "Xem cả bài" (không truyền thì không có nút)
     });
     tc.den(li, doc) · tc.huy()
   ══════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';
  var ANH_MUNG = '/images/wu/1f389.png';   // tranh 3D pháo giấy (dùng chung Khởi động / Luyện nói)
  var KHEN = ['Giỏi lắm!', 'Tuyệt vời!', 'Con làm tốt lắm!', 'Hay quá!'];
  var cssXong = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function napCss() {
    if (cssXong || !root.document) return;
    cssXong = true;
    if (document.querySelector('link[href*="/css/tung-cau.css"]')) return;
    var v = '';
    var s = document.querySelector('script[src*="/js/tung-cau.js"]');
    var m = s && s.getAttribute('src').match(/[?&]v=([^&]+)/);
    if (m) v = '?v=' + m[1];
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    // App: ?v= rieng cua file css (/asset-map); trang bai: cung dau chung voi tung-cau.js (tools/stamp-assets.js)
    l.href = root.__assetUrl ? root.__assetUrl('/css/tung-cau.css') : '/css/tung-cau.css' + v;
    document.head.appendChild(l);
  }
  function giam() { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  function mount(hop, o) {
    o = o || {};
    var lines = (o.lines || []).filter(function (l) { return l && l.zh; });
    if (!hop || !lines.length) return null;
    napCss();
    var N = lines.length, li = Math.min(Math.max(0, o.li || 0), N - 1), hen = null, song = true;

    hop.innerHTML =
      '<div class="tc" role="group" aria-label="Hội thoại từng câu">' +
        '<div class="tc-tren">' +
          '<ol class="tc-cham" aria-hidden="true">' + lines.map(function () { return '<li></li>'; }).join('') + '</ol>' +
          '<span class="tc-dem"></span>' +
          (o.onCa ? '<button type="button" class="tc-ca">Xem cả bài</button>' : '') +
        '</div>' +
        '<div class="tc-san">' +
          '<div class="tc-nv"><span class="tc-mat"></span><b class="tc-ten"></b></div>' +
          '<button type="button" class="tc-bong" aria-live="polite"></button>' +
        '</div>' +
        '<div class="tc-nut">' +
          '<button type="button" class="tc-nghe"><span aria-hidden="true">▶</span> Nghe lại</button>' +
          '<button type="button" class="tc-tiep"></button>' +
        '</div>' +
        '<div class="tc-vui" hidden><img src="' + ANH_MUNG + '" alt="" draggable="false"><b></b></div>' +
      '</div>';
    var goc = hop.querySelector('.tc'), san = hop.querySelector('.tc-san'), bong = hop.querySelector('.tc-bong');
    var mat = hop.querySelector('.tc-mat'), ten = hop.querySelector('.tc-ten'), dem = hop.querySelector('.tc-dem');
    var tiep = hop.querySelector('.tc-tiep'), vui = hop.querySelector('.tc-vui'), cham = hop.querySelectorAll('.tc-cham li');

    function doc() { if (o.say) o.say(lines[li].zh); }
    function ve(docLuon) {
      var l = lines[li], sp = typeof l.sp === 'number' ? l.sp : 0;
      san.classList.toggle('is-b', sp % 2 === 1);
      san.setAttribute('data-sp', sp % 4);
      mat.innerHTML = o.avatar ? o.avatar(sp) : esc('ABCD'.charAt(sp) || 'A');
      ten.textContent = o.ten ? o.ten(sp) : '';
      bong.innerHTML = '<span class="tc-zh" lang="zh-CN">' + l.zh + '</span>' +
        (l.py ? '<span class="tc-py">' + l.py + '</span>' : '') +
        (l.vn ? '<span class="tc-vn">' + l.vn + '</span>' : '');
      bong.title = 'Chạm để nghe lại';
      dem.textContent = (li + 1) + '/' + N;
      Array.prototype.forEach.call(cham, function (c, i) { c.className = i < li ? 'is-xong' : i === li ? 'is-nay' : ''; });
      tiep.innerHTML = li < N - 1 ? 'Tiếp <span aria-hidden="true">→</span>' : esc(o.nutCuoi || 'Xong đoạn') + ' <span aria-hidden="true">🎉</span>';
      if (!giam()) { san.classList.remove('is-moi'); void san.offsetWidth; san.classList.add('is-moi'); }
      if (o.onLine) o.onLine(li, N);
      if (docLuon) doc();
    }
    function nghe() { doc(); if (o.onNghe) o.onNghe(li); }
    bong.addEventListener('click', nghe);
    hop.querySelector('.tc-nghe').addEventListener('click', nghe);
    tiep.addEventListener('click', function () {
      if (hen) return;
      if (li < N - 1) { li++; ve(true); return; }
      // Cau cuoi: khen ngan roi moi sang doan sau
      if (root.speechSynthesis) try { root.speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
      vui.querySelector('b').textContent = KHEN[Math.floor(Math.random() * KHEN.length)];
      vui.hidden = false;
      goc.classList.add('dang-vui');
      hen = setTimeout(function () {
        hen = null;
        if (!song) return;
        vui.hidden = true;
        goc.classList.remove('dang-vui');
        if (o.onEnd) o.onEnd();
      }, giam() ? 700 : 1300);
    });
    var ca = hop.querySelector('.tc-ca');
    if (ca) ca.addEventListener('click', function () { if (o.onCa) o.onCa(); });
    ve(!!o.tuDoc);

    return {
      den: function (i, docLuon) { li = Math.min(Math.max(0, i), N - 1); ve(docLuon); },
      huy: function () { song = false; if (hen) { clearTimeout(hen); hen = null; } }
    };
  }

  // Che do dang chon (dung chung trang bai + app): mac dinh "tung cau"; em bam "Xem ca bai" thi nho lai
  var KHOA = 'hyv_tung_cau';
  function bat() { try { return localStorage.getItem(KHOA) !== '0'; } catch (e) { return true; } }
  function datBat(b) { try { localStorage.setItem(KHOA, b ? '1' : '0'); } catch (e) { /* bo qua */ } }

  root.TungCau = { mount: mount, bat: bat, datBat: datBat };
  napCss(); // nap san css (nut doi che do o man "Xem ca bai" cung dung)
})(window);
