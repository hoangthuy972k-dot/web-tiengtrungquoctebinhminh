/* Goi ten vui — man chieu chon ngau nhien hoc sinh theo 8 kieu:
   vong quay, dua vit, dua bi, ong kinh may man, gau truc bit mat, tha den troi, cau ca chep, chia cap / nhom.
   Dung chung hai nguon danh sach voi UFO goi tra bai:
   · lop tren he thong (GET /api/admin/oral, can mat khau quan tri);
   · danh sach nhanh luu tren may (localStorage hyv_ufo_lists).
   Mo bang window.LopGoiTen.mo({ kieu: 'quay'|'vit'|'bi'|'kinh'|'nhom' }). */
(function () {
  'use strict';

  var PW_KEY = 'hyv_admin_pw';
  var LIST_KEY = 'hyv_ufo_lists';
  var PREF_KEY = 'hyv_goiten_pref';
  var MAU = ['#e63946', '#f3722c', '#e9a400', '#43aa8b', '#1f9e9a', '#277da1', '#4361ee', '#7b2cbf', '#c9184a', '#e85d9e', '#3a86ff', '#6a994e'];
  var MAU_NHOM = ['#e63946', '#277da1', '#43aa8b', '#f3722c', '#7b2cbf', '#e85d9e', '#1f9e9a', '#e9a400', '#4361ee', '#6a994e', '#c9184a', '#3a86ff'];
  var KIEU = [
    { id: 'quay', ic: '🎡', ten: 'Vòng quay', mota: 'Quay bánh xe may mắn có tên cả lớp.', nut: 'Quay', phim: 'Q' },
    { id: 'vit', ic: '🦆', ten: 'Đua vịt', mota: 'Vịt cao su bơi thi trên sông — về nhất được gọi.', nut: 'Xuất phát', phim: 'V' },
    { id: 'bi', ic: '🔮', ten: 'Đua bi', mota: 'Bi lăn qua dốc và cọc — viên nào xuống đáy trước thắng.', nut: 'Thả bi', phim: 'B' },
    { id: 'kinh', ic: '🔍', ten: 'Ống kính may mắn', mota: 'Kính lúp lượn trên thẻ tên rồi dừng ở một bạn.', nut: 'Soi', phim: 'K' },
    { id: 'gau', ic: '🐼', ten: 'Gấu trúc', mota: 'Gấu trúc bịt mắt mò bắt bánh bao — bánh bao nào bị chụp được gọi.', nut: 'Bắt nào', phim: 'G' },
    { id: 'long', ic: '🏮', ten: 'Đèn trời', mota: 'Đèn trời bay dần lên — chiếc còn lại cuối cùng được gọi.', nut: 'Thả đèn', phim: 'L' },
    { id: 'ca', ic: '🎣', ten: 'Câu cá', mota: 'Cá chép bơi quanh phao câu — con nào cắn câu được gọi.', nut: 'Thả câu', phim: 'C' },
    { id: 'nhom', ic: '👥', ten: 'Chia cặp / nhóm', mota: 'Xáo cả lớp rồi chia bài vào từng nhóm.', nut: 'Chia nhóm', phim: 'N' }
  ];
  var FONT = "'Be Vietnam Pro', 'Noto Serif SC', sans-serif";
  var TAU = Math.PI * 2;

  var S = {
    src: '', classes: [], kids: [], ngan: {}, absent: {}, round: {}, daGoiMieng: {}, uuTien: true,
    per: 1, bo: true, kieu: 'quay', sound: true, voice: true, toc: 'cham',
    nhomKieu: 'cap', nhomN: 4, nhomK: 4, nhomKq: null,
    busy: false, built: false, lan: 0, srcDaNap: ''
  };
  var root;

  function $(sel) { return root.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function docLS(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function ghiLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo qua */ } }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  // Tro choi chieu len bang: hoat anh quay / dua CHINH LA tro choi, nen khong bo qua khi Windows tat
  // "Hien thi hoat anh" (prefers-reduced-motion) — may lop hay tat san, lam ket qua hien ngay, het hoi hop.
  function giam() { return false; }
  function kep(v, a, b) { return v < a ? a : v > b ? b : v; }
  function now() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function raf(f) { return window.requestAnimationFrame(f); }
  function tron(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; }
    return b;
  }
  // Toc do: he so keo dai thoi gian (vong quay, dua vit, ong kinh) — 'cham' cho hoi hop, 'vua' nhu cu
  var TOC = { cham: 1.8, vua: 1, nhanh: 0.6 };
  function tocK() { return TOC[S.toc] || 1; }
  function timKieu(id) { for (var i = 0; i < KIEU.length; i++) if (KIEU[i].id === id) return KIEU[i]; return null; }
  function mau(name) {
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return MAU[h % MAU.length];
  }
  function ngan(k) { return S.ngan[k.id] || k.name; }

  function api(path, opts) {
    opts = opts || {};
    opts.headers = { 'X-Admin-Password': pw() };
    return fetch(path, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d && d.error ? d.error : 'Lỗi máy chủ.'); e.status = r.status; throw e; }
        return d;
      });
    });
  }

  /* ---------------- am thanh & giong doc ---------------- */
  var ac = null;
  function tone(freq, dur, type, vol, delay, endFreq) {
    if (!S.sound) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!ac) ac = new AC();
      if (ac.state === 'suspended') ac.resume();
      var t0 = ac.currentTime + (delay || 0);
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ac.destination);
      o.start(t0); o.stop(t0 + dur + 0.03);
    } catch (e) { /* bo qua */ }
  }
  var lanTick = 0;
  function sndTick() { var t = now(); if (t - lanTick < 28) return; lanTick = t; tone(1750, 0.025, 'square', 0.035); }
  function sndBeep(cao) { tone(cao ? 1046 : 587, cao ? 0.35 : 0.16, 'square', 0.06); }
  function sndQuack() { tone(640, 0.09, 'sawtooth', 0.045, 0, 430); tone(600, 0.11, 'sawtooth', 0.04, 0.11, 400); }
  var lanCach = 0;
  function sndCach(manh) { var t = now(); if (t - lanCach < 45) return; lanCach = t; tone(2200 + Math.random() * 900, 0.03, 'triangle', Math.min(0.05, 0.012 + manh / 12000)); }
  function sndSoi(i) { tone(660 + (i % 6) * 70, 0.06, 'triangle', 0.06); }
  function sndChon() { tone(880, 0.12, 'triangle', 0.14); tone(1320, 0.25, 'triangle', 0.12, 0.1); }
  function sndChia() { tone(1500, 0.05, 'triangle', 0.04, 0, 800); }
  function sndKenGiay() {
    var n = [523, 659, 784, 1047];
    for (var i = 0; i < n.length; i++) tone(n[i], 0.16, 'triangle', 0.16, i * 0.11);
    tone(1047, 0.8, 'triangle', 0.12, 0.48); tone(1319, 0.8, 'triangle', 0.1, 0.48); tone(1568, 0.8, 'triangle', 0.08, 0.48);
  }

  function giongViet() {
    if (!window.speechSynthesis) return null;
    var v = window.speechSynthesis.getVoices() || [];
    for (var i = 0; i < v.length; i++) if (/^vi/i.test(v[i].lang)) return v[i];
    return null;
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
    var nhac = '🔇 Máy này chưa có giọng đọc tiếng Việt nên không đọc tên được. Mở web bằng Microsoft Edge (có sẵn giọng Việt) hoặc cài giọng Tiếng Việt trong Cài đặt Windows → Giọng nói.';
    var ph = $('#gtKqPhu');
    if (ph && !$('#gtKq').hidden) { ph.hidden = false; ph.insertAdjacentHTML('beforeend', '<span class="gt-kq-nhac">' + esc(nhac) + '</span>'); }
    else trangThai(nhac);
  }
  function imTen() { if (amTen) { try { amTen.pause(); } catch (e) { /* bo qua */ } amTen = null; } }
  function docTen(text) {
    if (!S.voice) return;
    imTen();
    var g = giongViet();
    if (!g) { docTenMayChu(text); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.voice = g; u.lang = g.lang; u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  /* ---------------- luu lua chon ---------------- */
  function luuPref() {
    ghiLS(PREF_KEY, { src: S.src, kieu: S.kieu, per: S.per, bo: S.bo, uuTien: S.uuTien, sound: S.sound, voice: S.voice, toc: S.toc,
      nhomKieu: S.nhomKieu, nhomN: S.nhomN, nhomK: S.nhomK });
  }
  function napPref() {
    var p = docLS(PREF_KEY, {}) || {};
    S.src = typeof p.src === 'string' ? p.src : '';
    S.kieu = timKieu(p.kieu) ? p.kieu : 'quay';
    S.per = p.per >= 1 && p.per <= 3 ? p.per : 1;
    S.bo = p.bo !== false;
    S.uuTien = p.uuTien !== false;
    S.sound = p.sound !== false;
    S.voice = p.voice !== false;
    S.toc = TOC[p.toc] ? p.toc : 'cham';
    S.nhomKieu = p.nhomKieu === 'n' || p.nhomKieu === 'k' ? p.nhomKieu : 'cap';
    S.nhomN = p.nhomN >= 2 && p.nhomN <= 6 ? p.nhomN : 4;
    S.nhomK = p.nhomK >= 2 && p.nhomK <= 12 ? p.nhomK : 4;
  }

  /* ---------------- danh sach nhanh (chung voi UFO) ---------------- */
  function docDs() { var l = docLS(LIST_KEY, []); return Array.isArray(l) ? l : []; }
  function ghiDs(l) { ghiLS(LIST_KEY, l); }
  function timDs(id) { var l = docDs(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }

  /* ---------------- dung khung ---------------- */
  function dung() {
    root = document.createElement('div');
    root.id = 'lopGoiTen';
    root.className = 'gt';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Gọi tên vui');
    var tabs = KIEU.map(function (k) {
      return '<button type="button" data-k="' + k.id + '" title="' + esc(k.ten) + ' (' + k.phim + ')"><span aria-hidden="true">' + k.ic + '</span><span class="gt-tab-ten">' + esc(k.ten) + '</span></button>';
    }).join('');
    root.innerHTML =
      '<header class="gt-bar">' +
        '<b class="gt-title">🎲 Gọi tên vui</b>' +
        '<select class="gt-src" id="gtSrc" aria-label="Chọn lớp"></select>' +
        '<button type="button" class="gt-btn" id="gtEdit" hidden title="Sửa danh sách nhanh">✏️</button>' +
        '<button type="button" class="gt-btn" id="gtDiem" title="Điểm danh & chọn trò (D)">👥 <span id="gtSiSo">0</span></button>' +
        '<nav class="gt-tabs" id="gtTabs" aria-label="Kiểu gọi">' + tabs + '</nav>' +
        '<span class="gt-bar-gap"></span>' +
        '<button type="button" class="gt-btn gt-ic" id="gtVoice"></button>' +
        '<button type="button" class="gt-btn gt-ic" id="gtSound"></button>' +
        '<button type="button" class="gt-btn gt-ic" id="gtFull" title="Toàn màn hình (F)">⛶</button>' +
        '<button type="button" class="gt-btn" id="gtClose" title="Đóng (Esc)">✕</button>' +
      '</header>' +

      '<main class="gt-stage" id="gtStage">' +
        '<div class="gt-view gt-v-quay" data-v="quay" hidden><canvas id="gtWheel" aria-label="Vòng quay tên"></canvas></div>' +
        '<div class="gt-view gt-v-vit" data-v="vit" hidden><canvas id="gtVit" aria-label="Đua vịt"></canvas></div>' +
        '<div class="gt-view gt-v-bi" data-v="bi" hidden><canvas id="gtBi" aria-label="Đua bi"></canvas></div>' +
        '<div class="gt-view gt-v-kinh" data-v="kinh" hidden>' +
          '<div class="gt-grid" id="gtGrid"></div>' +
          '<div class="gt-toi" id="gtToi" aria-hidden="true"></div>' +
          '<div class="gt-lens" id="gtLens" aria-hidden="true"><span class="gt-lens-can"></span><span class="gt-lens-kinh"></span></div>' +
        '</div>' +
        '<div class="gt-view gt-canh gt-v-gau" data-v="gau" id="gtCanh-gau" hidden></div>' +
        '<div class="gt-view gt-canh gt-v-long" data-v="long" id="gtCanh-long" hidden></div>' +
        '<div class="gt-view gt-canh gt-v-ca" data-v="ca" id="gtCanh-ca" hidden></div>' +
        '<div class="gt-view gt-v-nhom" data-v="nhom" hidden>' +
          '<div class="gt-groups" id="gtGroups"></div>' +
          '<div class="gt-deck" id="gtDeck" hidden aria-hidden="true"><span></span><span></span><span></span></div>' +
        '</div>' +
        '<div class="gt-dachon" id="gtDaChon" aria-live="polite"></div>' +
        '<div class="gt-empty" id="gtEmpty" hidden></div>' +
      '</main>' +

      '<footer class="gt-foot">' +
        '<span class="gt-per" id="gtPer" role="group" aria-label="Số bạn mỗi lượt">Mỗi lượt' +
          '<button type="button" data-n="1">1</button><button type="button" data-n="2">2</button><button type="button" data-n="3">3</button>' +
        '</span>' +
        '<span class="gt-per gt-toc" id="gtToc" role="group" aria-label="Tốc độ">Tốc độ' +
          '<button type="button" data-t="cham" title="Quay / đua lâu hơn, dừng sát nút">🐢 Hồi hộp</button>' +
          '<button type="button" data-t="vua">Vừa</button><button type="button" data-t="nhanh">⚡ Nhanh</button>' +
        '</span>' +
        '<label class="gt-bo" id="gtBoWrap"><input type="checkbox" id="gtBo"> <span>Bỏ bạn đã được gọi khỏi lượt sau</span></label>' +
        '<label class="gt-bo" id="gtUuWrap" title="Bạn chưa được chấm điểm miệng lần nào được gọi trước; hết rồi mới gọi cả lớp"><input type="checkbox" id="gtUu"> <span>Ưu tiên bạn chưa có điểm miệng</span></label>' +
        '<button type="button" class="gt-btn" id="gtRound" title="Cho cả lớp vào lại vòng gọi">↺ Vòng mới</button>' +
        '<span class="gt-nhom-opt" id="gtNhomOpt">' +
          '<select id="gtNhomKieu" aria-label="Cách chia">' +
            '<option value="cap">Chia cặp đôi</option>' +
            '<option value="n">Nhóm N người</option>' +
            '<option value="k">Chia thành K nhóm</option>' +
          '</select>' +
          '<span class="gt-step" id="gtStep"><button type="button" data-d="-1" aria-label="Bớt">−</button><b id="gtSo">4</b><button type="button" data-d="1" aria-label="Thêm">＋</button></span>' +
        '</span>' +
        '<span class="gt-status" id="gtStatus" aria-live="polite"></span>' +
        '<button type="button" class="gt-go" id="gtGo"><span id="gtGoTen">Quay</span> <kbd>Space</kbd></button>' +
      '</footer>' +

      '<div class="gt-kq" id="gtKq" hidden><div class="gt-kq-card" role="dialog" aria-labelledby="gtKqTitle">' +
        '<p class="gt-kq-title" id="gtKqTitle"></p>' +
        '<div class="gt-kq-list" id="gtKqList"></div>' +
        '<p class="gt-kq-phu" id="gtKqPhu" hidden></p>' +
        '<div class="gt-kq-foot">' +
          '<button type="button" class="gt-btn gt-btn-sang" id="gtKqDong">Xong</button>' +
          '<button type="button" class="gt-go gt-go-sm" id="gtKqTiep">🎲 Gọi tiếp <kbd>Space</kbd></button>' +
          '<button type="button" class="gt-go gt-go-sm gt-kq-kt" id="gtKqKt" hidden>📝 Kiểm tra bạn này <kbd>Enter</kbd></button>' +
        '</div>' +
      '</div></div>' +
      '<canvas class="gt-confetti" id="gtConfetti" aria-hidden="true"></canvas>' +
      '<div class="gt-panel" id="gtPanel" hidden><div class="gt-panel-card" id="gtPanelCard"></div></div>' + HINH_DEFS;
    document.body.appendChild(root);

    $('#gtSrc').addEventListener('change', doiNguon);
    $('#gtEdit').addEventListener('click', function () { var l = timDs(S.src.slice(3)); if (l) moSua(l); });
    $('#gtDiem').addEventListener('click', moDiemDanh);
    $all('#gtTabs button').forEach(function (b) {
      b.addEventListener('click', function () { chonKieu(b.getAttribute('data-k')); });
    });
    $all('#gtPer button').forEach(function (b) {
      b.addEventListener('click', function () { S.per = +b.getAttribute('data-n'); luuPref(); veNut(); });
    });
    $all('#gtToc button').forEach(function (b) {
      b.addEventListener('click', function () { S.toc = b.getAttribute('data-t'); luuPref(); veNut(); });
    });
    $('#gtBo').addEventListener('change', function () { S.bo = this.checked; luuPref(); if (!S.busy) veView(); });
    $('#gtUu').addEventListener('change', function () { S.uuTien = this.checked; luuPref(); if (!S.busy) veView(); });
    $('#gtRound').addEventListener('click', vongMoi);
    $('#gtNhomKieu').addEventListener('change', function () { S.nhomKieu = this.value; S.nhomKq = null; luuPref(); veNut(); if (!S.busy) veView(); });
    $all('#gtStep button').forEach(function (b) {
      b.addEventListener('click', function () { doiSo(+b.getAttribute('data-d')); });
    });
    $('#gtVoice').addEventListener('click', function () { S.voice = !S.voice; luuPref(); veNut(); if (S.voice) docTen('Đã bật đọc tên'); });
    $('#gtSound').addEventListener('click', function () { S.sound = !S.sound; luuPref(); veNut(); if (S.sound) sndChon(); });
    $('#gtFull').addEventListener('click', toanManHinh);
    $('#gtClose').addEventListener('click', dong);
    $('#gtGo').addEventListener('click', function () { chay(); });
    $('#gtKqDong').addEventListener('click', dongKq);
    $('#gtKqKt').addEventListener('click', function () {
      var k = S.kqKid, t = S.tuKt, src = S.src;
      if (!k || !t) return;
      dong();
      t.chon(src, k.id, k.name);
    });
    $('#gtKqTiep').addEventListener('click', function () { dongKq(); chay(); });
    $('#gtKq').addEventListener('click', function (e) { if (e.target.id === 'gtKq') dongKq(); });
    $('#gtPanel').addEventListener('click', function (e) { if (e.target.id === 'gtPanel') dongPanel(); });
    $('#gtWheel').addEventListener('click', function () { if (!S.busy) chay(); });
    window.addEventListener('keydown', phim, true);
    var hen = 0;
    window.addEventListener('resize', function () {
      if (!root || root.hidden) return;
      clearTimeout(hen);
      hen = setTimeout(doiCo, 120);
    });
    if (window.speechSynthesis && window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', veNut);
    S.built = true;
  }

  function veNut() {
    var nhom = S.kieu === 'nhom';
    $all('#gtTabs button').forEach(function (b) {
      var on = b.getAttribute('data-k') === S.kieu;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $all('#gtPer button').forEach(function (b) { b.classList.toggle('is-on', +b.getAttribute('data-n') === S.per); });
    $all('#gtToc button').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-t') === S.toc); });
    $('#gtBo').checked = S.bo;
    $('#gtUu').checked = S.uuTien;
    $('#gtPer').hidden = nhom;
    $('#gtToc').hidden = nhom;
    $('#gtBoWrap').hidden = nhom;
    $('#gtUuWrap').hidden = nhom || !S.kids.some(function (k) { return 'chuaMieng' in k; });
    $('#gtRound').hidden = nhom || !S.bo;
    $('#gtNhomOpt').hidden = !nhom;
    $('#gtNhomKieu').value = S.nhomKieu;
    $('#gtStep').hidden = S.nhomKieu === 'cap';
    $('#gtSo').textContent = S.nhomKieu === 'k' ? S.nhomK : S.nhomN;
    var k = timKieu(S.kieu);
    $('#gtGoTen').textContent = k.ic + ' ' + (nhom && S.nhomKq ? 'Chia lại' : k.nut);
    var v = $('#gtVoice'), coGiong = !!giongViet();
    v.textContent = S.voice && coGiong ? '🗣️' : '🤐';
    v.title = !coGiong ? 'Máy này chưa có giọng đọc tiếng Việt' : (S.voice ? 'Đang đọc tên — bấm để tắt' : 'Đang tắt đọc tên — bấm để bật');
    v.classList.toggle('is-off', !S.voice || !coGiong);
    var s = $('#gtSound');
    s.textContent = S.sound ? '🔊' : '🔇';
    s.title = S.sound ? 'Đang bật tiếng — bấm để tắt' : 'Đang tắt tiếng — bấm để bật';
    s.classList.toggle('is-off', !S.sound);
    $('#gtEdit').hidden = S.src.indexOf('ls:') !== 0;
    var cm = coMat().length;
    $('#gtSiSo').textContent = S.kids.length ? (cm + '/' + S.kids.length) : '0';
  }

  function doiSo(d) {
    if (S.nhomKieu === 'k') S.nhomK = kep(S.nhomK + d, 2, 12);
    else S.nhomN = kep(S.nhomN + d, 2, 6);
    S.nhomKq = null;
    luuPref(); veNut();
    if (!S.busy) veView();
  }

  /* ---------------- danh sach & trang thai ---------------- */
  function coMat() { return S.kids.filter(function (k) { return !S.absent[k.id]; }); }
  // Mo tu Kiem tra bai cu: bo qua ban da co diem mieng (sau moc "vong moi" ben do)
  function daCoDiem(k) {
    if (!S.tuKt || !k.lastMs) return false;
    var moc = 0;
    try { moc = +(JSON.parse(localStorage.getItem('hyv_kt_moc') || '{}') || {})[S.src] || 0; } catch (e) { /* bo qua */ }
    return k.lastMs > moc;
  }
  // 2026-12-11 (co giao): uu tien goi ban CHUA CO DIEM MIENG (chua lan nao duoc cham + co chua go tay o Bao cao)
  // — con ban chua co diem thi chi quay trong nhom do; het roi moi goi ca lop nhu cu
  function chuaMieng(k) { return !!k.chuaMieng && !S.daGoiMieng[k.id]; }
  function ungVien() {
    var c = coMat().filter(function (k) { return !daCoDiem(k); });
    c = S.bo ? c.filter(function (k) { return !S.round[k.id]; }) : c;
    if (S.uuTien) { var u = c.filter(chuaMieng); if (u.length) return u; }
    return c;
  }
  function trangThai(extra) {
    var tong = S.kids.length, vang = 0, xong = 0;
    S.kids.forEach(function (k) { if (S.absent[k.id]) vang++; else if (S.round[k.id]) xong++; });
    var t = '';
    if (tong) {
      t = 'Có mặt ' + (tong - vang) + '/' + tong;
      if (S.kieu !== 'nhom' && S.bo) t += ' · đã gọi ' + xong + ' · còn ' + (tong - vang - xong);
      if (S.tuKt) { var cd = S.kids.filter(function (k) { return !S.absent[k.id] && daCoDiem(k); }).length; if (cd) t += ' · bỏ qua ' + cd + ' bạn đã có điểm miệng'; }
      if (S.uuTien && S.kieu !== 'nhom') { var cm = S.kids.filter(function (k) { return !S.absent[k.id] && chuaMieng(k); }).length; if (cm) t += ' · ưu tiên ' + cm + ' bạn chưa có điểm miệng'; }
    }
    $('#gtStatus').innerHTML = (extra ? '<b>' + esc(extra) + '</b>' : esc(t));
    $('#gtGo').disabled = S.busy || !(S.kieu === 'nhom' ? coMat().length >= 2 : ungVien().length >= 1);
  }
  function vongMoi() {
    if (S.busy) return;
    S.round = {};
    veView();
    trangThai('Vòng mới — cả lớp lại có thể được gọi.');
  }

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
    var sel = $('#gtSrc');
    sel.innerHTML = o.join('');
    if (S.src) sel.value = S.src;
  }
  function coNguon(v) {
    if (v.indexOf('sv:') === 0) return S.classes.some(function (c) { return 'sv:' + c.id === v; });
    if (v.indexOf('ls:') === 0) return !!timDs(v.slice(3));
    return false;
  }
  function doiNguon() {
    var v = this.value;
    this.value = S.src;
    if (v === 'key') return moKhoa();
    if (v === 'new') return moSua(null);
    if (S.busy) huy();
    chonNguon(v, true);
  }

  // Ten goi ngan (chu cuoi); trung thi them chu dem, van trung thi ca ho ten
  function tinhNgan() {
    var dem = {};
    S.ngan = {};
    S.kids.forEach(function (k) {
      var w = String(k.name).trim().split(/\s+/);
      var n1 = w[w.length - 1], n2 = w.slice(-2).join(' ');
      dem[n1] = (dem[n1] || 0) + 1;
      if (n2 !== n1) dem[n2] = (dem[n2] || 0) + 1;
    });
    S.kids.forEach(function (k) {
      var w = String(k.name).trim().split(/\s+/);
      var n1 = w[w.length - 1], n2 = w.slice(-2).join(' ');
      S.ngan[k.id] = dem[n1] === 1 ? n1 : dem[n2] === 1 ? n2 : k.name;
    });
  }

  // Diem danh hom nay dung chung (lop-diemdanh.js): vang co / khong phep -> khong vao vong quay, cuoc dua, cap, nhom
  function ddAp() {
    if (!window.DiemDanh) return;
    S.absent = {};
    S.kids.forEach(function (k) { if (!window.DiemDanh.coMat(S.src, k.id)) S.absent[k.id] = 1; });
  }
  function ddDat(id, vang) { if (window.DiemDanh) window.DiemDanh.dat(S.src, id, vang ? 'vkp' : 'co').catch(function () { /* bo qua */ }); }
  function chonNguon(v, moLobby) {
    var cung = v === S.srcDaNap;
    S.src = v;
    if (!cung) { S.round = {}; S.absent = {}; S.nhomKq = null; S.daGoiMieng = {}; }
    luuPref();
    napNguon();
    var xong = function (kids) {
      S.kids = kids;
      S.srcDaNap = v;
      tinhNgan();
      // Bo nhung id khong con trong danh sach
      var co = {};
      kids.forEach(function (k) { co[k.id] = 1; });
      Object.keys(S.absent).forEach(function (id) { if (!co[id]) delete S.absent[id]; });
      Object.keys(S.round).forEach(function (id) { if (!co[id]) delete S.round[id]; });
      ddAp();
      veNut();
      veView();
      if (moLobby && kids.length) moDiemDanh();
    };
    if (v.indexOf('ls:') === 0) {
      var l = timDs(v.slice(3));
      xong(l ? l.kids.map(function (k) { return { id: String(k.id), name: String(k.name), lastMs: k.lastMs || 0 }; }) : []);
      return Promise.resolve();
    }
    S.kids = [];
    veNut();
    hienRong('Đang tải danh sách lớp…');
    return api('/api/admin/oral?classId=' + encodeURIComponent(v.slice(3)))
      .then(function (d) { return window.DiemDanh ? window.DiemDanh.nap(v).then(function () { return d; }) : d; })
      .then(function (d) {
        xong((d.roster || []).map(function (r) { return { id: String(r.id), name: String(r.name), no: r.no, lastMs: r.lastMs || 0, chuaMieng: r.coMieng === false }; }));
        if (!S.kids.length) hienRong('Lớp này chưa có danh sách. Vào Báo cáo → Lớp & bài giao để dán danh sách, hoặc tạo danh sách nhanh.');
      })
      .catch(loiMay);
  }
  function loiMay(e) {
    if (e && (e.status === 401 || e.status === 403)) {
      try { sessionStorage.removeItem(PW_KEY); } catch (x) { /* bo qua */ }
      S.classes = [];
      S.src = '';
      napNguon();
      moKhoa('Mật khẩu không đúng hoặc đã hết phiên. Nhập lại nhé.');
    } else {
      hienRong(e && e.message ? e.message : 'Không tải được danh sách.');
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

  /* ---------------- chuyen kieu & ve san khau ---------------- */
  function chonKieu(id) {
    if (!timKieu(id)) return;
    if (S.busy) huy();
    if (!$('#gtKq').hidden) dongKq(true);
    S.kieu = id;
    luuPref();
    veNut();
    veView();
  }

  function hienRong(html, nut) {
    var e = $('#gtEmpty');
    e.innerHTML = '<p>' + esc(html) + '</p>' + (nut ? nut : '');
    e.hidden = false;
    var b = e.querySelector('[data-x]');
    if (b) b.addEventListener('click', function () {
      var x = b.getAttribute('data-x');
      if (x === 'vong') vongMoi();
      else if (x === 'tao') moSua(null);
      else if (x === 'diem') moDiemDanh();
    });
  }

  function veView() {
    if (!root) return;
    $all('.gt-view').forEach(function (v) { v.hidden = v.getAttribute('data-v') !== S.kieu; });
    $('#gtEmpty').hidden = true;
    veDaChon([]);
    trangThai();
    veNut();
    if (!S.kids.length) {
      if (S.src) hienRong('Danh sách trống.', '<button type="button" class="gt-btn gt-btn-sang" data-x="tao">＋ Tạo danh sách nhanh</button>');
      else hienRong('Chọn lớp ở ô phía trên, hoặc tạo một danh sách nhanh.', '<button type="button" class="gt-btn gt-btn-sang" data-x="tao">＋ Tạo danh sách nhanh</button>');
      xoaCanvas();
      return;
    }
    if (S.kieu === 'nhom') {
      if (coMat().length < 2) { hienRong('Cần ít nhất 2 bạn có mặt để chia nhóm.', '<button type="button" class="gt-btn gt-btn-sang" data-x="diem">👥 Điểm danh</button>'); return; }
      return nhomVe();
    }
    var c = ungVien();
    if (!c.length) {
      if (coMat().length) hienRong('Cả lớp đã được gọi trong vòng này 🎉', '<button type="button" class="gt-btn gt-btn-sang" data-x="vong">↺ Vòng mới</button>');
      else hienRong('Không còn bạn nào có mặt.', '<button type="button" class="gt-btn gt-btn-sang" data-x="diem">👥 Điểm danh</button>');
      xoaCanvas();
      return;
    }
    if (S.kieu === 'quay') quayChuanBi(c);
    else if (S.kieu === 'vit') vitTao(c);
    else if (S.kieu === 'bi') biTao(c);
    else if (S.kieu === 'kinh') kinhVe();
    else if (laCanh(S.kieu)) canhTao(S.kieu, c);
  }
  function xoaCanvas() {
    canhXoa();
    ['#gtWheel', '#gtVit', '#gtBi'].forEach(function (id) {
      var cv = $(id); var c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    });
    $('#gtGrid').innerHTML = '';
    $('#gtGroups').innerHTML = '';
  }

  function doiCo() {
    if (S.busy) {
      if (S.kieu === 'quay') { quayDung(); quayVe(); }
      else if (S.kieu === 'vit') vuaCanvas($('#gtVit'));
      else if (S.kieu === 'bi') vuaCanvas($('#gtBi'));
      return;
    }
    if (S.kieu === 'nhom' && S.nhomKq) { nhomBoTri(); return; }
    if (S.kieu === 'quay') { quayDung(); quayVe(); return; }
    if (S.kieu === 'vit' && V) { vuaCanvas($('#gtVit')); vitVe(); return; }
    if (S.kieu === 'bi' && B) { vuaCanvas($('#gtBi')); biVe(); return; }
    if (S.kieu === 'kinh') { kinhBoTri(); return; }
    if (laCanh(S.kieu) && S.busy) return;
    veView();
  }

  function vuaCanvas(cv) {
    var r = cv.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (cv._w !== w || cv._h !== h || cv._dpr !== dpr) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cv._w = w; cv._h = h; cv._dpr = dpr;
    }
    var c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return c;
  }

  function veDaChon(list) {
    var e = $('#gtDaChon');
    e.innerHTML = list.map(function (k) {
      return '<span style="--c:' + mau(k.name) + '">⭐ ' + esc(k.name) + '</span>';
    }).join('');
  }

  // Duong vien bo tron cho canvas (khong dung roundRect de chay ca trinh duyet cu)
  function hopTron(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function chuSang(hex) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
  }

  // Dem nguoc 3-2-1 ve tren canvas; tra ve true khi da xong
  function demNguoc(c, w, h, t, chu) {
    if (t >= 3.0) return true;
    var so = t < 2.4 ? 3 - Math.floor(t / 0.8) : 0;
    var p = t < 2.4 ? (t % 0.8) / 0.8 : (t - 2.4) / 0.6;
    var txt = so ? String(so) : chu;
    var size = Math.min(w, h) * (so ? 0.32 : 0.16) * (1.25 - 0.25 * p);
    c.save();
    c.globalAlpha = 1 - p * 0.75;
    c.font = '800 ' + Math.round(size) + 'px ' + FONT;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = Math.max(4, size * 0.06);
    c.strokeStyle = 'rgba(20,16,40,.75)';
    c.strokeText(txt, w / 2, h / 2);
    c.fillStyle = so ? '#fff' : '#ffd43b';
    c.fillText(txt, w / 2, h / 2);
    c.restore();
    return false;
  }

  /* ================= 1. VONG QUAY ================= */
  var Q = { items: [], key: '', rot: 0, off: null, D: 0, hl: [], flick: 0 };

  function quayChuanBi(c) {
    var key = c.map(function (k) { return k.id; }).sort().join('|');
    if (key !== Q.key) { Q.key = key; Q.items = tron(c); }
    Q.hl = [];
    quayDung();
    quayVe();
  }
  function mauLat(i, n) {
    var m = MAU.length, idx = i % m;
    if (i === n - 1 && n > 1 && idx === 0) idx = ((n - 2) % m + 2) % m || 3;
    return MAU[idx];
  }
  function quayDung() {
    var cv = $('#gtWheel');
    vuaCanvas(cv);
    var w = cv._w, h = cv._h, dpr = cv._dpr;
    var D = Math.max(160, Math.min(w - 24, h - 34));
    Q.D = D;
    var n = Q.items.length;
    var off = document.createElement('canvas');
    off.width = off.height = Math.round(D * dpr);
    var c = off.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.translate(D / 2, D / 2);
    var rw = Math.max(10, D * 0.035), Rs = D / 2 - rw;
    Q.Rs = Rs; Q.rw = rw;
    if (!n) { Q.off = off; return; }
    var seg = TAU / n;
    var f0 = Math.max(10, Math.min(Rs * (n <= 6 ? 0.12 : 0.095), Rs * seg * 0.55));
    var maxW = Rs * 0.7;
    for (var i = 0; i < n; i++) {
      var col = mauLat(i, n);
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, Rs, i * seg, (i + 1) * seg);
      c.closePath();
      c.fillStyle = col;
      c.fill();
      // vet sang nhe tao chieu sau
      var gr = c.createRadialGradient(0, 0, Rs * 0.2, 0, 0, Rs);
      gr.addColorStop(0, 'rgba(255,255,255,.18)');
      gr.addColorStop(0.7, 'rgba(255,255,255,0)');
      gr.addColorStop(1, 'rgba(0,0,0,.18)');
      c.fillStyle = gr;
      c.fill();
      if (n > 1) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = Math.max(1, D * 0.003); c.stroke(); }
      // chu
      var txt = ngan(Q.items[i]), f = f0;
      c.save();
      c.rotate((i + 0.5) * seg);
      c.font = '700 ' + Math.round(f) + 'px ' + FONT;
      var tw = c.measureText(txt).width;
      if (tw > maxW) { f = Math.max(f0 * 0.72, f * maxW / tw); c.font = '700 ' + Math.round(f) + 'px ' + FONT; tw = c.measureText(txt).width; }
      if (tw > maxW) {
        while (txt.length > 2 && c.measureText(txt + '…').width > maxW) txt = txt.slice(0, -1);
        txt += '…';
      }
      c.textAlign = 'right'; c.textBaseline = 'middle';
      var sang = chuSang(col);
      if (!sang) { c.lineWidth = Math.max(2, f * 0.16); c.strokeStyle = 'rgba(0,0,0,.28)'; c.strokeText(txt, Rs * 0.92, 0); }
      c.fillStyle = sang ? '#2b1d10' : '#fff';
      c.fillText(txt, Rs * 0.92, 0);
      c.restore();
    }
    Q.off = off;
  }
  function quayVe(t) {
    var cv = $('#gtWheel');
    var c = cv.getContext('2d');
    var w = cv._w, h = cv._h, D = Q.D;
    if (!w || !Q.off) return;
    c.setTransform(cv._dpr, 0, 0, cv._dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    var cx = w / 2, cy = h / 2 + 12, Rs = Q.Rs, rw = Q.rw, n = Q.items.length;
    // bong do
    c.save();
    c.beginPath(); c.arc(cx, cy + D * 0.02, D / 2, 0, TAU);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = D * 0.06;
    c.fill();
    c.restore();
    // banh xe quay
    c.save();
    c.translate(cx, cy);
    c.rotate(Q.rot - Math.PI / 2);
    c.drawImage(Q.off, -D / 2, -D / 2, D, D);
    if (n && Q.hl.length) {
      var seg = TAU / n;
      Q.hl.forEach(function (i) {
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, Rs, i * seg, (i + 1) * seg); c.closePath();
        c.fillStyle = 'rgba(255,255,255,.3)'; c.fill();
        c.lineWidth = Math.max(4, D * 0.012); c.strokeStyle = '#ffe066'; c.stroke();
      });
    }
    c.restore();
    // vanh
    c.beginPath(); c.arc(cx, cy, Rs + rw / 2, 0, TAU);
    c.lineWidth = rw; c.strokeStyle = '#2b2350'; c.stroke();
    c.beginPath(); c.arc(cx, cy, Rs + rw, 0, TAU);
    c.lineWidth = 3; c.strokeStyle = '#ffd166'; c.stroke();
    c.beginPath(); c.arc(cx, cy, Rs, 0, TAU);
    c.lineWidth = 2; c.strokeStyle = '#ffd166'; c.stroke();
    // bong den tren vanh
    var nb = 24, tt = (t || 0) / 1000, buoc = Math.floor(tt * (S.busy ? 8 : 1.5));
    for (var i = 0; i < nb; i++) {
      var a = i / nb * TAU;
      var on = (i + buoc) % 2 === 0;
      c.beginPath();
      c.arc(cx + Math.cos(a) * (Rs + rw / 2), cy + Math.sin(a) * (Rs + rw / 2), Math.max(2.5, rw * 0.24), 0, TAU);
      c.fillStyle = on ? '#fff3b0' : '#b88a2a';
      c.fill();
    }
    // nut giua
    var hr = Math.max(18, Rs * 0.15);
    var g = c.createRadialGradient(cx - hr * 0.3, cy - hr * 0.3, hr * 0.1, cx, cy, hr);
    g.addColorStop(0, '#fff6c8'); g.addColorStop(0.6, '#ffc94a'); g.addColorStop(1, '#d48a12');
    c.beginPath(); c.arc(cx, cy, hr, 0, TAU);
    c.fillStyle = g; c.fill();
    c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
    c.font = '800 ' + Math.round(hr * 0.62) + 'px ' + FONT;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#6b3d00';
    c.fillText(S.busy ? '★' : 'QUAY', cx, cy + 1);
    // kim chi (tren dinh), lech theo tung tieng tach
    var py = cy - Rs - rw, ph = Math.max(26, D * 0.085), pw2 = ph * 0.42;
    c.save();
    c.translate(cx, py - ph * 0.25);
    c.rotate(-Q.flick * 0.38);
    c.beginPath();
    c.moveTo(-pw2, -ph * 0.15);
    c.lineTo(pw2, -ph * 0.15);
    c.lineTo(0, ph);
    c.closePath();
    c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 8; c.shadowOffsetY = 3;
    c.fillStyle = '#e63946'; c.fill();
    c.shadowColor = 'transparent';
    c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
    c.beginPath(); c.arc(0, 0, pw2 * 0.38, 0, TAU); c.fillStyle = '#fff'; c.fill();
    c.restore();
  }
  function quayChiSo(rot, n) {
    var a = ((-rot) % TAU + TAU) % TAU;
    return Math.floor(a / (TAU / n)) % n;
  }
  function quayMot(token, k, dau) {
    return new Promise(function (res) {
      var n = Q.items.length, seg = TAU / n, wi = Q.items.indexOf(k);
      // cham: hay dung sat mep o (vua lot qua vach) cho hoi hop; quay lau hon va bo cham dan dai hon o cuoi
      var cham = S.toc === 'cham', K2 = tocK();
      var f = cham && Math.random() < 0.6 ? 0.04 + Math.random() * 0.12 : 0.18 + Math.random() * 0.64;
      var r0 = Q.rot;
      var delta = (((-(wi + f) * seg) - r0) % TAU + TAU) % TAU;
      var vong = dau ? 5 + Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 2);
      var tong = delta + vong * TAU;
      var dur = (dau ? 6200 + Math.random() * 1200 : 4200 + Math.random() * 600) * K2;
      var mu = cham ? 4.6 : 3.4;
      if (giam()) { Q.rot = r0 + tong; Q.hl.push(wi); quayVe(); res(wi); return; }
      var t0 = now(), cu = quayChiSo(r0, n);
      function buoc(ts) {
        if (token !== S.lan) return;
        var p = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - p, mu);
        Q.rot = r0 + tong * e;
        var idx = quayChiSo(Q.rot, n);
        if (idx !== cu) { cu = idx; Q.flick = 1; sndTick(); }
        Q.flick *= 0.82;
        quayVe(ts);
        if (p < 1) raf(buoc);
        else { Q.flick = 0; Q.hl.push(wi); quayVe(ts); res(wi); }
      }
      raf(buoc);
    });
  }
  function quayChay(token, cands, need) {
    var chon = tron(cands).slice(0, need);
    var p = Promise.resolve(), xong = [];
    chon.forEach(function (k, i) {
      p = p.then(function () {
        if (token !== S.lan) return null;
        if (i > 0) {
          // bo ban vua trung khoi banh xe roi quay luot tiep
          var cu = xong[xong.length - 1];
          Q.items = Q.items.filter(function (x) { return x !== cu; });
          Q.key = '';
          Q.hl = [];
          quayDung(); quayVe();
        }
        return quayMot(token, k, i === 0).then(function () {
          if (token !== S.lan) return null;
          xong.push(k);
          sndChon();
          veDaChon(xong);
          return wait(i < chon.length - 1 ? 1100 : 500);
        });
      });
    });
    return p.then(function () { return xong; });
  }

  /* ================= 2. DUA VIT ================= */
  var V = null;
  function vitTao(c) {
    V = {
      ducks: tron(c).map(function (k, i) {
        return { k: k, ten: ngan(k), mau: mau(k.name), x: 0, v: 0, tg: 0, next: 0, ph: Math.random() * TAU, lane: i, xong: 0, bur: 0, tw: 0 };
      }),
      L: 1000, cam: 0, t: 0, tp: 0, td: 99, thu: [], phase: 'cho', font: 0, lead: null, quack: 0, demSo: -1
    };
    vuaCanvas($('#gtVit'));
    vitVe();
  }
  function vitBo(w, h) {
    var n = V.ducks.length;
    var top = kep(h * 0.12, 46, 124), bot = kep(h * 0.06, 18, 46);
    var rh = h - top - bot, laneH = rh / n;
    var s = kep(laneH * 1.7, 24, Math.min(124, rh * 0.24));
    var font = Math.round(kep(laneH * 0.5, 11, Math.max(22, h / 34)));
    return { top: top, bot: bot, rh: rh, laneH: laneH, s: s, font: font };
  }
  function hinhVit(c, x, y, s, mu, vay) {
    c.save();
    c.translate(x, y);
    c.fillStyle = 'rgba(0,40,70,.22)';
    c.beginPath(); c.ellipse(0, s * 0.27, s * 0.6, s * 0.1, 0, 0, TAU); c.fill();
    c.fillStyle = '#ffd43b'; c.strokeStyle = '#d99a00'; c.lineWidth = Math.max(1, s * 0.04);
    c.beginPath();
    c.moveTo(-s * 0.55, -s * 0.04);
    c.quadraticCurveTo(-s * 0.64, -s * 0.34, -s * 0.42, -s * 0.27);
    c.quadraticCurveTo(-s * 0.2, -s * 0.14, s * 0.04, -s * 0.13);
    c.quadraticCurveTo(s * 0.5, -s * 0.16, s * 0.52, s * 0.06);
    c.quadraticCurveTo(s * 0.45, s * 0.28, 0, s * 0.27);
    c.quadraticCurveTo(-s * 0.5, s * 0.27, -s * 0.55, -s * 0.04);
    c.fill(); c.stroke();
    c.beginPath(); c.arc(s * 0.22, -s * 0.36, s * 0.22, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#ff8c1a';
    c.beginPath();
    c.moveTo(s * 0.38, -s * 0.39);
    c.quadraticCurveTo(s * 0.64, -s * 0.37, s * 0.61, -s * 0.29);
    c.quadraticCurveTo(s * 0.5, -s * 0.24, s * 0.37, -s * 0.29);
    c.closePath(); c.fill();
    c.fillStyle = '#1b1b1b';
    c.beginPath(); c.arc(s * 0.28, -s * 0.42, Math.max(1.2, s * 0.04), 0, TAU); c.fill();
    c.strokeStyle = '#d99a00'; c.lineWidth = Math.max(1, s * 0.05);
    c.beginPath(); c.moveTo(-s * 0.28, -s * 0.03); c.quadraticCurveTo(-s * 0.06, s * (0.12 + vay), s * 0.16, -s * 0.03); c.stroke();
    // mu mau rieng moi ban de de nhan ra
    c.fillStyle = mu;
    c.beginPath(); c.arc(s * 0.2, -s * 0.44, s * 0.2, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
    c.fillRect(s * 0.02, -s * 0.47, s * 0.42, s * 0.05);
    c.restore();
  }
  function vitVe() {
    var cv = $('#gtVit'), c = cv.getContext('2d');
    var w = cv._w, h = cv._h;
    if (!w || !V) return;
    c.setTransform(cv._dpr, 0, 0, cv._dpr, 0, 0);
    var bo = vitBo(w, h), t = V.tp;
    if (V.font !== bo.font) {
      V.font = bo.font;
      c.font = '700 ' + bo.font + 'px ' + FONT;
      V.ducks.forEach(function (d) { d.tw = c.measureText(d.ten).width; });
    }
    var maxTw = 0;
    V.ducks.forEach(function (d) { if (d.tw > maxTw) maxTw = d.tw; });
    var sx = Math.min(w * 0.32, maxTw + bo.font + bo.s * 0.7 + 22);
    var P = Math.max(w * 2.2, 1500);
    var fin = sx + P;
    V.sx = sx; V.P = P;
    var cam = V.cam;
    // troi + bo song tren
    var g = c.createLinearGradient(0, 0, 0, bo.top);
    g.addColorStop(0, '#8fd3ff'); g.addColorStop(1, '#c9f0ff');
    c.fillStyle = g; c.fillRect(0, 0, w, bo.top);
    c.fillStyle = '#5cb85c'; c.fillRect(0, bo.top - 14, w, 14);
    c.fillStyle = '#4a9e4a';
    var i, x;
    for (x = -((cam * 0.5) % 46) - 46; x < w + 46; x += 46) {
      c.beginPath(); c.moveTo(x, bo.top - 14); c.lineTo(x + 8, bo.top - 26); c.lineTo(x + 16, bo.top - 14); c.fill();
    }
    // song
    g = c.createLinearGradient(0, bo.top, 0, bo.top + bo.rh);
    g.addColorStop(0, '#2b8fd6'); g.addColorStop(1, '#1667a8');
    c.fillStyle = g; c.fillRect(0, bo.top, w, bo.rh);
    // gon song di theo camera
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 2;
    var hang = Math.max(3, Math.floor(bo.rh / 34));
    for (i = 0; i < hang; i++) {
      var yy = bo.top + (i + 0.5) * bo.rh / hang;
      var lech = (i * 53) % 140;
      for (x = -((cam - lech) % 140 + 140) % 140; x < w + 20; x += 140) {
        var xx = x + Math.sin(t * 1.6 + i) * 6;
        c.beginPath(); c.arc(xx, yy, 9, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      }
    }
    // day phao chia lan
    if (bo.laneH >= 24) {
      for (i = 1; i < V.ducks.length; i++) {
        var ly = bo.top + i * bo.laneH;
        for (x = -((cam % 28) + 28) % 28; x < w; x += 28) {
          c.fillStyle = Math.round((x + cam) / 28) % 2 ? '#ffffff' : '#ef476f';
          c.globalAlpha = 0.55;
          c.beginPath(); c.arc(x, ly, 3, 0, TAU); c.fill();
        }
      }
      c.globalAlpha = 1;
    }
    // bo song duoi
    c.fillStyle = '#6cc46c'; c.fillRect(0, h - bo.bot, w, bo.bot);
    c.fillStyle = '#b08a5a'; c.fillRect(0, h - bo.bot, w, 4);
    // vach xuat phat
    var xs = sx - cam;
    if (xs > -10 && xs < w + 10) {
      c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(xs - 2, bo.top, 4, bo.rh);
    }
    // cot moc quang duong
    c.font = '700 ' + Math.round(kep(bo.top * 0.24, 11, 16)) + 'px ' + FONT;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (i = 1; i < 4; i++) {
      var mx = sx + P * i / 4 - cam;
      if (mx < -40 || mx > w + 40) continue;
      c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(mx - 1, bo.top, 2, bo.rh);
      c.fillStyle = '#fff'; hopTron(c, mx - 22, bo.top + 4, 44, 20, 6); c.fill();
      c.fillStyle = '#1667a8'; c.fillText((i * 25) + 'm', mx, bo.top + 14);
    }
    // vach dich o ca ro
    var xf = fin - cam;
    if (xf > -30 && xf < w + 30) {
      var o = 12;
      for (var yq = 0; yq * o < bo.rh; yq++) {
        for (var xq = 0; xq < 2; xq++) {
          c.fillStyle = (xq + yq) % 2 ? '#111' : '#fff';
          c.fillRect(xf + xq * o, bo.top + yq * o, o, Math.min(o, bo.rh - yq * o));
        }
      }
      c.fillStyle = '#e63946'; hopTron(c, xf - 34, 6, 92, Math.max(26, bo.top - 30), 8); c.fill();
      c.fillStyle = '#fff'; c.font = '800 ' + Math.round(kep(bo.top * 0.3, 12, 20)) + 'px ' + FONT;
      c.fillText('ĐÍCH', xf + 12, 6 + Math.max(26, bo.top - 30) / 2);
    }
    // vit (lan tren ve truoc de lan duoi de len)
    c.font = '700 ' + bo.font + 'px ' + FONT;
    c.textBaseline = 'middle';
    var ph = bo.font * 1.45;
    V.ducks.forEach(function (d) {
      var y = bo.top + (d.lane + 0.5) * bo.laneH + Math.sin(t * 5 + d.ph) * bo.s * 0.04;
      var x = sx + (d.x / V.L) * P - cam;
      if (x < -bo.s * 2 - d.tw - 40 || x > w + bo.s) return;
      var tx = x - bo.s * 0.66 - 6;
      c.fillStyle = d.mau;
      hopTron(c, tx - d.tw - 14, y - ph / 2, d.tw + 14, ph, ph / 2); c.fill();
      if (d.xong) { c.lineWidth = 3; c.strokeStyle = '#ffd43b'; c.stroke(); }
      c.fillStyle = '#fff'; c.textAlign = 'right';
      c.fillText(d.ten, tx - 7, y + 1);
      if (d.bur > 0 && V.phase === 'dua') {
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2;
        c.beginPath(); c.arc(x - bo.s * 0.62, y + bo.s * 0.12, bo.s * 0.18, Math.PI * 0.6, Math.PI * 1.3); c.stroke();
        c.beginPath(); c.arc(x - bo.s * 0.78, y + bo.s * 0.1, bo.s * 0.12, Math.PI * 0.6, Math.PI * 1.3); c.stroke();
      }
      hinhVit(c, x, y, bo.s, d.mau, Math.sin(t * 9 + d.ph) * 0.06);
      if (d.xong && d.xong <= 3) {
        c.font = Math.round(bo.s * 0.5) + 'px ' + FONT; c.textAlign = 'center';
        c.fillText(['🥇', '🥈', '🥉'][d.xong - 1], x + bo.s * 0.2, y - bo.s * 0.85);
        c.font = '700 ' + bo.font + 'px ' + FONT;
      }
    });
    // ban do nho + top 3 tren bo song
    var xep = V.ducks.slice().sort(function (a, b) { return (a.xong || 1e9) - (b.xong || 1e9) || b.x - a.x; });
    var mmW = Math.max(120, w * 0.5), mmX = 16, mmY = bo.top * 0.36;
    c.fillStyle = 'rgba(255,255,255,.75)'; hopTron(c, mmX - 6, mmY - 9, mmW + 12, 18, 9); c.fill();
    c.fillStyle = '#1667a8'; c.fillRect(mmX, mmY - 1.5, mmW, 3);
    c.fillStyle = '#e63946'; c.fillRect(mmX + mmW - 2, mmY - 8, 4, 16);
    V.ducks.forEach(function (d) {
      c.beginPath(); c.arc(mmX + Math.min(1, d.x / V.L) * mmW, mmY, Math.max(4.5, bo.top * 0.06), 0, TAU);
      c.fillStyle = d.mau; c.fill(); c.lineWidth = 1; c.strokeStyle = '#fff'; c.stroke();
    });
    var lbF = Math.round(kep(bo.top * 0.24, 11, 28));
    c.font = '700 ' + lbF + 'px ' + FONT; c.textAlign = 'left';
    var lx = mmX + mmW + 22, med = ['🥇', '🥈', '🥉'];
    for (i = 0; i < Math.min(3, xep.length); i++) {
      if (lx > w - 30) break;
      var s1 = med[i] + ' ' + xep[i].ten;
      var sw = c.measureText(s1).width;
      c.fillStyle = 'rgba(255,255,255,.8)'; hopTron(c, lx - 6, mmY - lbF * 0.8, sw + 12, lbF * 1.6, 8); c.fill();
      c.fillStyle = '#123'; c.fillText(s1, lx, mmY + 1);
      lx += sw + 22;
    }
    if (V.td < 3) demNguoc(c, w, h, V.td, 'Bơi!');
  }
  function vitChay(token, cands, need) {
    var can = Math.min(cands.length, Math.max(need, 3));
    if (giam()) {
      var thu = tron(V.ducks);
      thu.forEach(function (d, i) { d.xong = i + 1; d.x = V.L * (1 - i * 0.04 - Math.random() * 0.02); });
      var cv = $('#gtVit');
      vuaCanvas(cv);
      V.cam = Math.max(0, V.sx + V.P + cv._w * 0.22 - cv._w);
      vitVe();
      return Promise.resolve(thu.map(function (d) { return d.k; }));
    }
    return new Promise(function (res) {
      // cham: boi lau hon va bay vit ban sat nhau hon (vit sau duoc day manh hon) de ve dich nghet tho
      var K2 = tocK(), base = V.L / (8.6 * K2), duoi = S.toc === 'cham' ? 1.7 : 1.1, t0 = now(), truoc = t0, ketThuc = 0;
      V.phase = 'dem'; V.t = 0; V.td = 0; V.demSo = 4;
      function buoc(ts) {
        if (token !== S.lan) return;
        var dt = Math.min(0.05, (ts - truoc) / 1000); truoc = ts;
        V.tp += dt;
        var cv = $('#gtVit');
        vuaCanvas(cv);
        if (V.td < 3) V.td += dt;
        if (V.phase === 'dem') {
          var so = V.td < 2.4 ? 3 - Math.floor(V.td / 0.8) : 0;
          if (so !== V.demSo) { V.demSo = so; sndBeep(!so); }
          if (V.td >= 2.4) { V.phase = 'dua'; V.t = 0; }
        } else {
          V.t += dt;
          var dau = 0, ld = null;
          V.ducks.forEach(function (d) { if (d.x > dau) { dau = d.x; ld = d; } });
          V.ducks.forEach(function (d) {
            if (V.t >= d.next) {
              var r = Math.random();
              if (r < 0.14) { d.tg = base * (1.45 + Math.random() * 0.35); d.next = V.t + 0.5 + Math.random() * 0.5; d.bur = 1; }
              else if (r < 0.23) { d.tg = base * (0.42 + Math.random() * 0.2); d.next = V.t + 0.35 + Math.random() * 0.4; d.bur = 0; }
              else { d.tg = base * (0.75 + Math.random() * 0.5); d.next = V.t + 0.4 + Math.random() * 0.9; d.bur = 0; }
            }
            var tg = d.tg;
            if (d.xong) tg = base * 0.25;
            else tg *= 1 + Math.min(0.35, Math.max(0, (dau - d.x) / V.L)) * duoi;
            d.v += (tg - d.v) * Math.min(1, dt * 2.6);
            d.x = Math.min(V.L * 1.08, d.x + d.v * dt);
            if (!d.xong && d.x >= V.L) {
              V.thu.push(d); d.xong = V.thu.length;
              if (d.xong === 1) { sndChon(); } else sndCach(400);
              if (d.xong <= need) veDaChon(V.thu.slice(0, need).map(function (z) { return z.k; }));
            }
          });
          if (ld && ld !== V.lead && V.t - V.quack > 0.7) { V.quack = V.t; if (V.lead) sndQuack(); }
          V.lead = ld;
          // camera bam theo con dan dau
          var w = cv._w;
          var lx = V.sx + (Math.min(dau, V.L) / V.L) * V.P;
          var camMax = V.sx + V.P + w * 0.22 - w;
          var tgc = kep(lx - w * 0.62, 0, Math.max(0, camMax));
          V.cam += (tgc - V.cam) * Math.min(1, dt * 4);
          if (!ketThuc && V.thu.length >= can) ketThuc = V.t;
        }
        vitVe();
        if (ketThuc && V.t - ketThuc > 1.3) {
          V.phase = 'xong';
          var con = V.ducks.filter(function (d) { return !d.xong; }).sort(function (a, b) { return b.x - a.x; });
          res(V.thu.concat(con).map(function (d) { return d.k; }));
          return;
        }
        if (V.t > 40 * K2 && V.phase === 'dua') { ketThuc = V.t - 2; }
        raf(buoc);
      }
      raf(buoc);
    });
  }

  /* ================= 3. DUA BI ================= */
  var B = null;
  function biTao(c) {
    var WW = 600, n = c.length;
    var r = n <= 10 ? 15 : n <= 20 ? 12.5 : n <= 32 ? 10.5 : 9;
    var kc = 2 * r + 5, cot = Math.max(1, Math.floor((WW - 20) / kc)), hang = Math.ceil(n / cot);
    var gateY = 26 + hang * kc + 6;
    var balls = tron(c).map(function (k, i) {
      var row = Math.floor(i / cot), col = i % cot;
      var inRow = Math.min(cot, n - row * cot);
      var x0 = (WW - inRow * kc) / 2 + kc / 2;
      return { k: k, ten: ngan(k), mau: mau(k.name), x: x0 + col * kc + (Math.random() - 0.5) * 3, y: gateY - r - 1 - row * kc, vx: 0, vy: 0, xong: 0, nghi: 0 };
    });
    var segs = [], pegs = [], y = gateY + 60;
    var pr = 6, le = 2 * r + 14;
    function bai(rows) {
      var gx = 58 + Math.random() * 10, gy = 44 + Math.random() * 6;
      for (var i = 0; i < rows; i++) {
        var lech = i % 2 ? gx / 2 : 0;
        for (var x = le + lech + Math.random() * 8; x <= WW - le; x += gx) {
          if (Math.random() < 0.12) continue;
          pegs.push({ x: x + (Math.random() - 0.5) * 12, y: y + i * gy + (Math.random() - 0.5) * 8 });
        }
      }
      // tam chan nghieng o hai vach day bi vao giua
      if (Math.random() < 0.8) segs.push({ x1: 0, y1: y + gy * 0.5, x2: 46, y2: y + gy * 0.5 + 34, th: 4 });
      if (Math.random() < 0.8) segs.push({ x1: WW, y1: y + gy * 1.5, x2: WW - 46, y2: y + gy * 1.5 + 34, th: 4 });
      y += rows * gy + 30;
    }
    function zigzag(so) {
      var trai = Math.random() < 0.5;
      for (var i = 0; i < so; i++) {
        var goc = (9 + Math.random() * 6) * Math.PI / 180;
        var dai = WW * (0.72 + Math.random() * 0.08);
        var x1 = trai ? 0 : WW, x2 = trai ? dai : WW - dai, y2 = y + dai * Math.tan(goc);
        segs.push({ x1: x1, y1: y, x2: x2, y2: y2, th: 5, doc: 1 });
        y = y2 + 52 + 2 * r;
        trai = !trai;
      }
      y += 10;
    }
    bai(4 + Math.floor(Math.random() * 3));
    zigzag(2 + Math.floor(Math.random() * 2));
    bai(3 + Math.floor(Math.random() * 3));
    zigzag(2 + Math.floor(Math.random() * 2));
    bai(3 + Math.floor(Math.random() * 2));
    var finishY = y + 30, Ht = finishY + 4 * r + 80;
    segs.push({ x1: 0, y1: Ht - 8, x2: WW, y2: Ht - 8, th: 6 });
    var bins = {};
    pegs.forEach(function (p) { var b = Math.floor(p.y / 40); (bins[b] = bins[b] || []).push(p); });
    B = { WW: WW, r: r, pr: pr, balls: balls, segs: segs, pegs: pegs, bins: bins, gateY: gateY, gate: true,
      finishY: finishY, Ht: Ht, cam: 0, t: 0, td: 99, thu: [], phase: 'cho', demSo: -1 };
    vuaCanvas($('#gtBi'));
    biVe();
  }
  function biBo(w, h) {
    var rong = w >= 1000;
    var pw2 = Math.min(w - 16 - (rong ? 280 : 0), h * 1.2);
    pw2 = Math.max(200, pw2);
    var sc = pw2 / B.WW;
    var side = rong ? Math.min(340, w - pw2 - 40) : 0;
    var x0 = rong ? (w - pw2 - side - 20) / 2 : (w - pw2) / 2;
    return { pw: pw2, sc: sc, x0: x0, side: side, sideX: x0 + pw2 + 20, viewU: h / sc };
  }
  function dayRa(b, px, py, rr, e, ma) {
    var dx = b.x - px, dy = b.y - py, m = B.r + rr, d2 = dx * dx + dy * dy;
    if (d2 >= m * m) return 0;
    var d = Math.sqrt(d2) || 0.0001, nx = dx / d, ny = dy / d;
    b.x = px + nx * m; b.y = py + ny * m;
    var vn = b.vx * nx + b.vy * ny;
    if (vn < 0) {
      b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny;
      var tx = -ny, ty = nx, vt = b.vx * tx + b.vy * ty;
      b.vx -= vt * ma * tx; b.vy -= vt * ma * ty;
      return -vn;
    }
    return 0.0001;
  }
  function biBuoc(h) {
    var g = 980, r = B.r, WW = B.WW, balls = B.balls, i, j, b;
    for (i = 0; i < balls.length; i++) {
      b = balls[i];
      b.vy += g * h;
      b.vx *= 0.9994; b.vy *= 0.9994;
      var sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (sp > 950) { b.vx *= 950 / sp; b.vy *= 950 / sp; }
      b.x += b.vx * h; b.y += b.vy * h;
      if (b.x < r) { b.x = r; if (b.vx < 0) b.vx = -b.vx * 0.5; }
      if (b.x > WW - r) { b.x = WW - r; if (b.vx > 0) b.vx = -b.vx * 0.5; }
      if (B.gate && b.y + r > B.gateY && b.y < B.gateY + 12) { b.y = B.gateY - r; if (b.vy > 0) b.vy = -b.vy * 0.15; b.vx *= 0.97; }
      for (j = 0; j < B.segs.length; j++) {
        var s = B.segs[j];
        var ymin = Math.min(s.y1, s.y2) - r - s.th, ymax = Math.max(s.y1, s.y2) + r + s.th;
        if (b.y < ymin || b.y > ymax) continue;
        var sx = s.x2 - s.x1, sy = s.y2 - s.y1;
        var tt = kep(((b.x - s.x1) * sx + (b.y - s.y1) * sy) / (sx * sx + sy * sy), 0, 1);
        dayRa(b, s.x1 + sx * tt, s.y1 + sy * tt, s.th, 0.22, 0.002);
      }
      var b0 = Math.floor((b.y - r - B.pr) / 40), b1 = Math.floor((b.y + r + B.pr) / 40);
      for (var bb = b0; bb <= b1; bb++) {
        var ds = B.bins[bb];
        if (!ds) continue;
        for (j = 0; j < ds.length; j++) {
          var va = dayRa(b, ds[j].x, ds[j].y, B.pr, 0.5, 0.01);
          if (va) {
            b.vx += (Math.random() - 0.5) * 18;
            if (va > 140 && B.phase === 'dua') sndCach(va);
          }
        }
      }
    }
    // va cham giua cac vien bi
    var m = 2 * r, m2 = m * m;
    for (i = 0; i < balls.length; i++) {
      var a = balls[i];
      for (j = i + 1; j < balls.length; j++) {
        b = balls[j];
        var dx = b.x - a.x, dy = b.y - a.y;
        if (dx > m || dx < -m || dy > m || dy < -m) continue;
        var d2 = dx * dx + dy * dy;
        if (d2 >= m2 || d2 === 0) continue;
        var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = (m - d) / 2;
        a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
        var vr = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (vr < 0) {
          var im = -(1 + 0.55) * vr / 2;
          a.vx -= im * nx; a.vy -= im * ny; b.vx += im * nx; b.vy += im * ny;
        }
      }
    }
  }
  function biVe() {
    var cv = $('#gtBi'), c = cv.getContext('2d');
    var w = cv._w, h = cv._h;
    if (!w || !B) return;
    c.setTransform(cv._dpr, 0, 0, cv._dpr, 0, 0);
    var L = biBo(w, h), sc = L.sc, cam = B.cam, i;
    c.clearRect(0, 0, w, h);
    // nen duong dua
    c.save();
    c.beginPath(); c.rect(L.x0, 0, L.pw, h); c.clip();
    var g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1d2b55'); g.addColorStop(1, '#141d3d');
    c.fillStyle = g; c.fillRect(L.x0, 0, L.pw, h);
    c.translate(L.x0, -cam * sc);
    c.scale(sc, sc);
    // cham luoi nen
    c.fillStyle = 'rgba(255,255,255,.05)';
    var yA = Math.floor(cam / 40) * 40, yB = cam + L.viewU + 40;
    for (var yy = yA; yy < yB; yy += 40) for (var xx = 20; xx < B.WW; xx += 40) c.fillRect(xx - 1, yy - 1, 2, 2);
    // cong xuat phat
    if (B.gate) {
      c.fillStyle = '#ffd166'; c.fillRect(0, B.gateY, B.WW, 8);
      c.fillStyle = '#e63946';
      for (var gx = 0; gx < B.WW; gx += 40) c.fillRect(gx, B.gateY, 20, 8);
    }
    // vach dich
    var o = 15;
    for (var q = 0; q * o < B.WW; q++) for (var q2 = 0; q2 < 2; q2++) {
      c.fillStyle = (q + q2) % 2 ? '#111' : '#fff';
      c.fillRect(q * o, B.finishY + q2 * o, o, o);
    }
    c.fillStyle = 'rgba(255,209,102,.12)'; c.fillRect(0, B.finishY + 2 * o, B.WW, B.Ht - B.finishY);
    // doc
    c.lineCap = 'round';
    B.segs.forEach(function (s) {
      if (Math.max(s.y1, s.y2) < cam - 20 || Math.min(s.y1, s.y2) > cam + L.viewU + 20) return;
      c.strokeStyle = s.doc ? '#b5703a' : '#8d99c7';
      c.lineWidth = s.th * 2;
      c.beginPath(); c.moveTo(s.x1, s.y1); c.lineTo(s.x2, s.y2); c.stroke();
      c.strokeStyle = s.doc ? '#e2a66b' : '#c6cff0';
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(s.x1, s.y1 - s.th + 1.5); c.lineTo(s.x2, s.y2 - s.th + 1.5); c.stroke();
    });
    // coc
    var b0 = Math.floor((cam - 20) / 40), b1 = Math.floor((cam + L.viewU + 20) / 40);
    for (var bb = b0; bb <= b1; bb++) {
      var ds = B.bins[bb];
      if (!ds) continue;
      for (i = 0; i < ds.length; i++) {
        var p = ds[i];
        var pg = c.createRadialGradient(p.x - 2, p.y - 2, 1, p.x, p.y, B.pr);
        pg.addColorStop(0, '#ffffff'); pg.addColorStop(1, '#8aa0d6');
        c.fillStyle = pg;
        c.beginPath(); c.arc(p.x, p.y, B.pr, 0, TAU); c.fill();
      }
    }
    // bi
    var r = B.r;
    B.balls.forEach(function (b) {
      if (b.y < cam - r * 3 || b.y > cam + L.viewU + r * 3) return;
      var bg = c.createRadialGradient(b.x - r * 0.35, b.y - r * 0.4, r * 0.1, b.x, b.y, r);
      bg.addColorStop(0, '#ffffff'); bg.addColorStop(0.3, b.mau); bg.addColorStop(1, 'rgba(0,0,0,.55)');
      c.fillStyle = b.mau;
      c.beginPath(); c.arc(b.x, b.y, r, 0, TAU); c.fill();
      c.fillStyle = bg; c.fill();
      if (b.xong && b.xong <= 3) { c.lineWidth = 3; c.strokeStyle = '#ffd43b'; c.stroke(); }
    });
    c.restore();
    // vien duong dua
    c.strokeStyle = '#ffd166'; c.lineWidth = 3;
    c.strokeRect(L.x0 - 1.5, -2, L.pw + 3, h + 4);
    // nhan ten (ve theo toa do man hinh cho chu khong bi phong to)
    var fs = Math.round(kep(r * sc * 0.95, 11, Math.max(18, h / 44)));
    c.font = '700 ' + fs + 'px ' + FONT;
    c.textBaseline = 'middle';
    c.lineJoin = 'round';
    B.balls.forEach(function (b) {
      var sx = L.x0 + b.x * sc, sy = (b.y - cam) * sc;
      if (sy < -20 || sy > h + 20) return;
      var tw = c.measureText(b.ten).width;
      var phai = sx + r * sc + 4 + tw < L.x0 + L.pw - 2;
      c.textAlign = phai ? 'left' : 'right';
      var tx = phai ? sx + r * sc + 4 : sx - r * sc - 4;
      c.lineWidth = 3.5; c.strokeStyle = 'rgba(10,12,30,.85)'; c.strokeText(b.ten, tx, sy);
      c.fillStyle = '#fff'; c.fillText(b.ten, tx, sy);
    });
    // bang xep hang
    var xep = B.balls.slice().sort(function (a, b) { return (a.xong || 1e9) - (b.xong || 1e9) || b.y - a.y; });
    var med = ['🥇', '🥈', '🥉', '4', '5'];
    if (L.side >= 180) {
      var sx0 = L.sideX, top = 20, lf = Math.round(kep(L.side / 14, 14, 22));
      c.fillStyle = 'rgba(255,255,255,.08)'; hopTron(c, sx0, top, L.side, lf * 2.2 * 5 + lf * 3, 16); c.fill();
      c.fillStyle = '#ffd166'; c.font = '800 ' + lf + 'px ' + FONT; c.textAlign = 'left';
      c.fillText('Bảng xếp hạng', sx0 + 14, top + lf * 1.2);
      for (i = 0; i < Math.min(5, xep.length); i++) {
        var b = xep[i], ly = top + lf * 3 + i * lf * 2.2;
        c.font = '700 ' + lf + 'px ' + FONT; c.fillStyle = '#fff';
        c.fillText(med[i], sx0 + 12, ly);
        c.beginPath(); c.arc(sx0 + 12 + lf * 1.9, ly, lf * 0.45, 0, TAU); c.fillStyle = b.mau; c.fill();
        c.fillStyle = '#fff';
        var tn = b.ten;
        while (tn.length > 2 && c.measureText(tn).width > L.side - lf * 3.5 - 20) tn = tn.slice(0, -1);
        c.fillText(tn, sx0 + 12 + lf * 2.8, ly);
        var pct = b.xong ? 1 : kep((b.y - B.gateY) / (B.finishY - B.gateY), 0, 1);
        c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(sx0 + 12, ly + lf * 0.75, L.side - 24, 4);
        c.fillStyle = b.mau; c.fillRect(sx0 + 12, ly + lf * 0.75, (L.side - 24) * pct, 4);
      }
    } else if (B.phase !== 'cho') {
      var lf2 = 13, bx = L.x0 + L.pw - 150, by = 8;
      c.fillStyle = 'rgba(10,12,30,.7)'; hopTron(c, bx, by, 142, lf2 * 1.7 * 3 + 10, 10); c.fill();
      c.font = '700 ' + lf2 + 'px ' + FONT; c.textAlign = 'left';
      for (i = 0; i < Math.min(3, xep.length); i++) {
        c.fillStyle = '#fff';
        c.fillText(med[i] + ' ' + xep[i].ten, bx + 8, by + 5 + lf2 * 0.85 + i * lf2 * 1.7);
      }
    }
    if (B.td < 3) demNguoc(c, w, h, B.td, 'Lăn!');
  }
  function biChay(token, cands, need) {
    var can = Math.min(cands.length, Math.max(need, 3));
    if (giam()) {
      var thu = tron(B.balls);
      thu.forEach(function (b, i) { b.xong = i + 1; });
      biVe();
      return Promise.resolve(thu.map(function (b) { return b.k; }));
    }
    return new Promise(function (res) {
      var truoc = now(), ketThuc = 0, tg = 0;
      B.phase = 'dem'; B.t = 0; B.td = 0; B.demSo = 4;
      function buoc(ts) {
        if (token !== S.lan) return;
        var dt = Math.min(1 / 30, (ts - truoc) / 1000); truoc = ts;
        var cv = $('#gtBi');
        vuaCanvas(cv);
        // cham: bi lan nhu quay cham (thoi gian mo phong chay cham hon thoi gian that)
        var mp = B.phase === 'dem' ? dt : dt * Math.min(1, 1 / Math.pow(tocK(), 0.3));
        var steps = Math.max(1, Math.ceil(mp / (1 / 240))), hh = mp / steps;
        for (var k = 0; k < steps; k++) biBuoc(hh);
        B.t += dt;
        if (B.td < 3) B.td += dt;
        if (B.phase === 'dem') {
          var so = B.td < 2.4 ? 3 - Math.floor(B.td / 0.8) : 0;
          if (so !== B.demSo) { B.demSo = so; sndBeep(!so); }
          if (B.td >= 2.4) { B.phase = 'dua'; B.gate = false; tg = 0; }
        } else {
          tg += dt;
          B.balls.forEach(function (b) {
            if (!b.xong && b.y > B.finishY) {
              B.thu.push(b); b.xong = B.thu.length;
              if (b.xong === 1) sndChon(); else sndCach(500);
              if (b.xong <= need) veDaChon(B.thu.slice(0, need).map(function (z) { return z.k; }));
            }
            // bi ket thi hich nhe
            var sp = Math.abs(b.vx) + Math.abs(b.vy);
            if (!b.xong && sp < 25) { b.nghi += dt; if (b.nghi > 1) { b.nghi = 0; b.vy = -220; b.vx = (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 90); } }
            else b.nghi = 0;
          });
          if (!ketThuc && B.thu.length >= can) ketThuc = tg;
          if (!ketThuc && tg > 45) ketThuc = tg - 1.3;
        }
        // camera theo vien dan dau
        var L = biBo(cv._w, cv._h), lead = 0;
        B.balls.forEach(function (b) { if (b.y > lead) lead = b.y; });
        var tgc = kep(lead - L.viewU * 0.45, 0, Math.max(0, B.Ht - L.viewU));
        B.cam += (tgc - B.cam) * Math.min(1, dt * 3.2);
        biVe();
        if (ketThuc && tg - ketThuc > 1.3) {
          B.phase = 'xong';
          var con = B.balls.filter(function (b) { return !b.xong; }).sort(function (a, b) { return b.y - a.y; });
          res(B.thu.concat(con).map(function (b) { return b.k; }));
          return;
        }
        raf(buoc);
      }
      raf(buoc);
    });
  }

  /* ================= 4. ONG KINH MAY MAN ================= */
  var K = { x: 0, y: 0, r: 80 };
  function kinhVe() {
    var ds = coMat();
    $('#gtGrid').innerHTML = ds.map(function (k) {
      var xong = S.bo && S.round[k.id];
      return '<div class="gt-card' + (xong ? ' is-xong' : '') + '" data-id="' + esc(k.id) + '" title="' + esc(k.name) + '" style="--c:' + mau(k.name) + '">' +
        '<span>' + esc(ngan(k)) + '</span></div>';
    }).join('');
    $('.gt-v-kinh').classList.remove('is-soi');
    kinhBoTri();
  }
  function kinhBoTri() {
    var g = $('#gtGrid'), v = $('.gt-v-kinh');
    var n = g.children.length;
    if (!n) return;
    var W = v.clientWidth - 32, H = v.clientHeight - 32, gap = n > 30 ? 8 : 12;
    var best = { h: 0, cols: 1 };
    for (var cols = 1; cols <= n; cols++) {
      var rows = Math.ceil(n / cols);
      var cw = (W - gap * (cols - 1)) / cols, ch = (H - gap * (rows - 1)) / rows;
      var hh = Math.min(ch, cw / 2.1);
      if (hh > best.h) best = { h: hh, cols: cols, cw: cw };
    }
    var ch2 = Math.min(best.h, 150);
    g.style.gridTemplateColumns = 'repeat(' + best.cols + ', minmax(0, 1fr))';
    g.style.gap = gap + 'px';
    g.style.setProperty('--ch', Math.floor(ch2) + 'px');
    g.style.setProperty('--cf', Math.round(kep(Math.min(ch2 * 0.36, best.cw / 6), 12, 54)) + 'px');
    K.r = kep(Math.max(ch2 * 0.85, best.cw * 0.42), 46, 170);
    var l = $('#gtLens');
    l.style.setProperty('--ls', Math.round(K.r * 2) + 'px');
    if (!S.busy) { K.x = v.clientWidth / 2; K.y = v.clientHeight / 2; datLens(); }
  }
  function datLens() {
    var l = $('#gtLens'), t = $('#gtToi');
    l.style.transform = 'translate(' + Math.round(K.x - K.r) + 'px,' + Math.round(K.y - K.r) + 'px)';
    t.style.setProperty('--x', Math.round(K.x) + 'px');
    t.style.setProperty('--y', Math.round(K.y) + 'px');
    t.style.setProperty('--r', Math.round(K.r) + 'px');
  }
  function tamThe(el) {
    var v = $('.gt-v-kinh').getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - v.left + r.width / 2, y: r.top - v.top + r.height / 2 };
  }
  function lensToi(token, x, y, ms) {
    return new Promise(function (res) {
      var x0 = K.x, y0 = K.y, dx = x - x0, dy = y - y0, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var cong = (Math.random() - 0.5) * Math.min(140, len * 0.4), t0 = now();
      function f(ts) {
        if (token !== S.lan) return;
        var p = Math.min(1, (ts - t0) / ms);
        var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        var off = Math.sin(p * Math.PI) * cong;
        K.x = x0 + dx * e - dy / len * off;
        K.y = y0 + dy * e + dx / len * off;
        datLens();
        if (p < 1) raf(f); else res();
      }
      raf(f);
    });
  }
  function kinhLuot(token, k, soBuoc, daChon) {
    var the = $all('#gtGrid .gt-card:not(.is-xong):not(.is-chon)');
    var dich = null;
    the.forEach(function (el) { if (el.getAttribute('data-id') === k.id) dich = el; });
    if (!dich) return Promise.resolve();
    var g = giam();
    var p = Promise.resolve(), truoc = null;
    var khac = the.filter(function (el) { return el !== dich; });
    if (!g && khac.length) {
      for (var i = 0; i < soBuoc; i++) {
        (function (i) {
          p = p.then(function () {
            if (token !== S.lan) return null;
            var ung = khac.filter(function (el) { return el !== truoc; });
            var el = ung[Math.floor(Math.random() * ung.length)] || khac[0];
            truoc = el;
            var pos = tamThe(el);
            var ms = (120 + 520 * Math.pow(i / soBuoc, 2.3)) * tocK();
            return lensToi(token, pos.x, pos.y, ms).then(function () {
              if (token !== S.lan) return null;
              el.classList.add('is-soi');
              sndSoi(i);
              return wait(Math.min(260, 40 + ms * 0.35)).then(function () { el.classList.remove('is-soi'); });
            });
          });
        })(i);
      }
    }
    return p.then(function () {
      if (token !== S.lan) return null;
      var pos = tamThe(dich);
      var den;
      if (g) { K.x = pos.x; K.y = pos.y; datLens(); den = Promise.resolve(); }
      else den = lensToi(token, pos.x, pos.y, 900 * tocK());
      return den.then(function () {
        if (token !== S.lan) return null;
        dich.classList.add('is-chon');
        sndChon();
        daChon.push(k);
        veDaChon(daChon);
        return wait(g ? 150 : 900);
      });
    });
  }
  function kinhChay(token, cands, need) {
    var chon = tron(cands).slice(0, need), da = [];
    $('.gt-v-kinh').classList.add('is-soi');
    var p = Promise.resolve();
    chon.forEach(function (k, i) {
      p = p.then(function () { return token === S.lan ? kinhLuot(token, k, i === 0 ? 16 + Math.floor(Math.random() * 5) : 8, da) : null; });
    });
    return p.then(function () { return chon; });
  }

  /* ================= 6. CANH VE TAY (2026-12-09) =================
     Ba canh rieng cua Hi Han (khong chep tro nao): moi ban la mot nhan vat co the ten.
     · gau  — Gau truc bit mat bat banh bao: banh bao chay tron, gau mo mam roi chup duoc mot ban.
     · long — Tha den troi: ca lop la den troi, tung chiec bay mat — chiec con lai cuoi cung duoc goi.
     · ca   — Cau ca chep: ca chep boi trong ao, phao cau rung vai lan roi mot con can cau.
     Nguoi duoc goi duoc boc TRUOC (tron) roi canh dien cho toi do — cong bang nhu cac kieu khac.
     Moi canh: tao(cands) dung san khau; buoc(dt) chay lien tuc (vong lap chung); chay(token, cands, need) -> Promise(chon). */
  var VIEN = '#2b1d3a';
  var HINH_DEFS =
    '<svg class="gt-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>' +
    // banh bao: than kem, nep gap tren dinh, giay lot mau cua ban (currentColor)
    '<symbol id="gtH-bao" viewBox="0 0 100 96">' +
      '<ellipse cx="50" cy="86" rx="40" ry="7" fill="currentColor" stroke="' + VIEN + '" stroke-width="4"/>' +
      '<path d="M10 72 Q6 30 50 18 Q94 30 90 72 Q90 86 50 86 Q10 86 10 72Z" fill="#fffaf0" stroke="' + VIEN + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M50 18 Q44 30 38 34 M50 18 Q56 30 62 34 M50 18 Q40 24 30 30 M50 18 Q60 24 70 30" fill="none" stroke="' + VIEN + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M43 20 Q50 6 57 20" fill="#fffaf0" stroke="' + VIEN + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="28" cy="66" rx="7" ry="4" fill="#ffb4b4"/><ellipse cx="72" cy="66" rx="7" ry="4" fill="#ffb4b4"/>' +
      '<g style="display:var(--mt,inline)"><circle cx="38" cy="58" r="4.5" fill="' + VIEN + '"/><circle cx="62" cy="58" r="4.5" fill="' + VIEN + '"/>' +
      '<path d="M45 66 Q50 71 55 66" fill="none" stroke="' + VIEN + '" stroke-width="3" stroke-linecap="round"/></g>' +
      '<g style="display:var(--ms,none)"><path d="M33 54 L41 58 L33 62 M67 54 L59 58 L67 62" fill="none" stroke="' + VIEN + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<ellipse cx="50" cy="69" rx="4" ry="5" fill="' + VIEN + '"/></g>' +
    '</symbol>' +
    // gau truc bit khan do, hai tay dua ra phia truoc
    '<symbol id="gtH-gau" viewBox="0 0 130 150">' +
      '<ellipse cx="44" cy="138" rx="15" ry="10" fill="' + VIEN + '"/><ellipse cx="86" cy="138" rx="15" ry="10" fill="' + VIEN + '"/>' +
      '<ellipse cx="65" cy="104" rx="40" ry="36" fill="#fff" stroke="' + VIEN + '" stroke-width="5"/>' +
      '<ellipse cx="65" cy="110" rx="22" ry="20" fill="#f3efe6"/>' +
      '<ellipse cx="20" cy="84" rx="12" ry="22" transform="rotate(-50 20 84)" fill="' + VIEN + '"/>' +
      '<ellipse cx="110" cy="84" rx="12" ry="22" transform="rotate(50 110 84)" fill="' + VIEN + '"/>' +
      '<circle cx="34" cy="20" r="13" fill="' + VIEN + '"/><circle cx="96" cy="20" r="13" fill="' + VIEN + '"/>' +
      '<circle cx="65" cy="50" r="36" fill="#fff" stroke="' + VIEN + '" stroke-width="5"/>' +
      '<ellipse cx="48" cy="50" rx="10" ry="12" fill="' + VIEN + '"/><ellipse cx="82" cy="50" rx="10" ry="12" fill="' + VIEN + '"/>' +
      '<rect x="24" y="40" width="82" height="17" rx="7" fill="#e63946" stroke="' + VIEN + '" stroke-width="4"/>' +
      '<path d="M104 44 L124 34 L119 52Z M104 52 L121 64 L110 68Z" fill="#e63946" stroke="' + VIEN + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="65" cy="66" rx="7" ry="5" fill="' + VIEN + '"/>' +
      '<path d="M58 74 Q65 81 72 74" fill="none" stroke="' + VIEN + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="40" cy="70" rx="6" ry="3.5" fill="#ffb4b4"/><ellipse cx="90" cy="70" rx="6" ry="3.5" fill="#ffb4b4"/>' +
    '</symbol>' +
    // den troi (den Khong Minh): giay mau cua ban, nan tre, ngon lua o mieng den
    '<symbol id="gtH-long" viewBox="0 0 80 104">' +
      '<path d="M14 12 Q40 0 66 12 L60 80 Q40 88 20 80Z" fill="currentColor" stroke="' + VIEN + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M22 16 Q30 10 38 9 L34 78 Q28 78 24 76Z" fill="#fff" opacity=".28"/>' +
      '<path d="M27 11 L30 82 M53 11 L50 82" stroke="' + VIEN + '" stroke-width="2.2" opacity=".55"/>' +
      '<ellipse cx="40" cy="81" rx="18" ry="5" fill="' + VIEN + '"/>' +
      '<path style="opacity:var(--lua,.45)" d="M40 98 Q32 90 37 83 Q40 88 42 82 Q49 90 40 98Z" fill="#ffd54f" stroke="#e9a23b" stroke-width="2"/>' +
    '</symbol>' +
    // ca chep nhin tu tren xuong, dau quay sang phai; mang mau cua ban (currentColor)
    '<symbol id="gtH-ca" viewBox="0 0 130 64">' +
      '<path d="M22 32 L4 12 Q14 32 4 52Z" fill="currentColor" stroke="' + VIEN + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M60 14 Q70 2 82 10 M60 50 Q70 62 82 54" fill="#fff" stroke="' + VIEN + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M18 32 Q36 10 76 12 Q108 14 122 32 Q108 50 76 52 Q36 54 18 32Z" fill="#fffaf2" stroke="' + VIEN + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M44 20 Q58 14 66 22 Q60 32 46 30Z M70 36 Q86 30 96 40 Q84 48 72 44Z M98 18 Q110 20 112 28 Q102 28 98 18Z" fill="currentColor"/>' +
      '<circle cx="108" cy="25" r="3.2" fill="' + VIEN + '"/><circle cx="108" cy="39" r="3.2" fill="' + VIEN + '"/>' +
    '</symbol>' +
    // khom tre (trang tri san)
    '<symbol id="gtH-tre" viewBox="0 0 90 160">' +
      '<path d="M22 160 L24 20 M46 160 L46 6 M68 160 L66 30" stroke="#4f9a4a" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M22 160 L24 20 M46 160 L46 6 M68 160 L66 30" stroke="' + VIEN + '" stroke-width="2" stroke-dasharray="2 26" stroke-linecap="round"/>' +
      '<path d="M24 50 Q6 40 2 46 Q12 54 24 50Z M46 34 Q66 22 74 28 Q62 38 46 34Z M66 70 Q86 62 90 68 Q78 78 66 70Z M24 92 Q4 84 0 90 Q12 98 24 92Z M46 80 Q30 70 26 76 Q34 84 46 80Z" fill="#7cc36b" stroke="' + VIEN + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '</symbol>' +
    // la sen
    '<symbol id="gtH-sen" viewBox="0 0 100 100">' +
      '<path d="M50 50 L92 36 A44 44 0 1 1 86 28Z" fill="#6cc26a" stroke="' + VIEN + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M50 50 L20 30 M50 50 L22 72 M50 50 L60 88" stroke="#3f8f45" stroke-width="2.5"/>' +
    '</symbol>' +
    '<symbol id="gtH-hoa" viewBox="0 0 60 50">' +
      '<path d="M30 46 Q14 40 10 22 Q22 26 30 40 Q38 26 50 22 Q46 40 30 46Z" fill="#ff9fc0" stroke="' + VIEN + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M30 42 Q22 24 30 4 Q38 24 30 42Z" fill="#ffc2d6" stroke="' + VIEN + '" stroke-width="3" stroke-linejoin="round"/>' +
    '</symbol>' +
    '</defs></svg>';

  var CA = {};
  var canhLap = false;
  function laCanh(id) { return id === 'gau' || id === 'long' || id === 'ca'; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function canhCo(n, W, H, k) { return kep(Math.sqrt(W * H / Math.max(n, 4)) * k, 46, 124); }
  function spHtml(k, hinh, lop) {
    return '<div class="gt-sp ' + (lop || '') + '" data-id="' + esc(k.id) + '" style="--c:' + mau(k.name) + ';color:' + mau(k.name) + '">' +
      '<svg class="gt-sp-h" aria-hidden="true"><use href="#gtH-' + hinh + '"/></svg>' +
      '<span class="gt-sp-ten">' + esc(ngan(k)) + '</span></div>';
  }
  function datSp(o, quay) {
    o.el.style.transform = 'translate(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px)' + (o.sc && o.sc !== 1 ? ' scale(' + o.sc.toFixed(3) + ')' : '');
    if (quay != null && o.h) o.h.style.transform = quay;
  }
  function batVongLap() {
    if (canhLap) return;
    canhLap = true;
    var truoc = now();
    function f() {
      var c = CA[S.kieu];
      if (!root || root.hidden || !c || !c.sp) { canhLap = false; return; }
      var t = now(), dt = Math.min(0.05, (t - truoc) / 1000);
      truoc = t;
      c.buoc(dt);
      raf(f);
    }
    raf(f);
  }
  function cho(token, dk) {
    return new Promise(function (res) {
      (function f() {
        if (token !== S.lan) return res(false);
        if (dk()) return res(true);
        raf(f);
      })();
    });
  }
  function canhTao(id, cands) {
    var v = $('#gtCanh-' + id);
    CA[id].tao(v, cands);
    batVongLap();
  }
  function canhXoa() {
    ['gau', 'long', 'ca'].forEach(function (id) { var e = $('#gtCanh-' + id); if (e) e.innerHTML = ''; if (CA[id]) CA[id].sp = null; });
  }
  function sndBao() { tone(900, 0.05, 'triangle', 0.04, 0, 1500); }
  function sndBuoc() { tone(150, 0.06, 'sine', 0.09, 0, 90); }
  function sndVut() { tone(380, 0.35, 'sine', 0.035, 0, 980); }
  function sndToe() { tone(260, 0.18, 'sine', 0.06, 0, 520); tone(1200, 0.06, 'triangle', 0.03, 0.05, 1800); }

  /* ---------- 6a. gau truc bit mat bat banh bao ---------- */
  CA.gau = {
    sp: null,
    tao: function (v, cands) {
      var W = v.clientWidth, H = v.clientHeight, s = canhCo(cands.length, W, H, 0.4);
      this.W = W; this.H = H; this.s = s; this.v = v;
      v.style.setProperty('--s', Math.round(s) + 'px');
      v.style.setProperty('--sf', Math.round(kep(s * 0.21, 12, 24)) + 'px');
      v.innerHTML =
        '<svg class="gt-trang" style="left:-10px;top:4%;height:46%" aria-hidden="true"><use href="#gtH-tre"/></svg>' +
        '<svg class="gt-trang" style="right:-14px;top:30%;height:52%" aria-hidden="true"><use href="#gtH-tre"/></svg>' +
        '<svg class="gt-trang" style="left:38%;top:-6%;height:24%;opacity:.8" aria-hidden="true"><use href="#gtH-tre"/></svg>' +
        cands.map(function (k) { return spHtml(k, 'bao', 'gt-bao'); }).join('') +
        '<div class="gt-sp gt-gau"><svg class="gt-sp-h" aria-hidden="true"><use href="#gtH-gau"/></svg></div>';
      var m = s * 0.7, self = this;
      this.sp = $all('#gtCanh-gau .gt-bao').map(function (el, i) {
        var k = cands[i];
        return { k: k, el: el, h: el.querySelector('.gt-sp-h'), x: rnd(m, W - m), y: rnd(m + s * 0.3, H - m - s * 0.3), vx: rnd(-20, 20), vy: rnd(-20, 20), dung: false, chon: false, so: false };
      });
      // gau dung giua, cac banh bao khong dung sat gau luc dau
      var g = { el: $('#gtCanh-gau .gt-gau'), x: W / 2, y: H / 2, vx: 0, vy: 0, dich: null, toc: 0, t: 0, huong: 1, sc: 1 };
      g.h = g.el.querySelector('.gt-sp-h');
      this.g = g;
      this.sp.forEach(function (o) {
        var dx = o.x - g.x, dy = o.y - g.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < s * 2) { o.x = kep(g.x + dx / d * s * 2.2, m, W - m); o.y = kep(g.y + dy / d * s * 2.2, m, H - m); }
        datSp(o);
      });
      datSp(g);
      self.buocNghe = 0;
    },
    buoc: function (dt) {
      var W = this.v.clientWidth, H = this.v.clientHeight, s = this.s, g = this.g, m = s * 0.6;
      this.W = W; this.H = H;
      g.t += dt;
      // gau di toi dich (neu co), mo mam lac lu
      if (g.dich) {
        var dx = g.dich.x - g.x, dy = g.dich.y - g.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var v = Math.min(g.toc, d / Math.max(dt, 0.001));
        g.vx += (dx / d * v - g.vx) * Math.min(1, dt * 5);
        g.vy += (dy / d * v - g.vy) * Math.min(1, dt * 5);
      } else { g.vx *= 0.9; g.vy *= 0.9; }
      g.x = kep(g.x + g.vx * dt, s * 0.7, W - s * 0.7);
      g.y = kep(g.y + g.vy * dt, s * 0.8, H - s * 0.7);
      var dang = Math.abs(g.vx) + Math.abs(g.vy) > 10;
      if (Math.abs(g.vx) > 8) g.huong = g.vx > 0 ? 1 : -1;
      var lac = dang ? Math.sin(g.t * 11) * 9 : Math.sin(g.t * 2) * 3;
      if (dang) { this.buocNghe += dt; if (this.buocNghe > 0.32) { this.buocNghe = 0; sndBuoc(); } }
      datSp(g, 'scaleX(' + (-g.huong) + ') rotate(' + lac.toFixed(1) + 'deg)');
      var R = s * 2.1;
      this.sp.forEach(function (o) {
        if (o.chon) { datSp(o); return; }
        var dx = o.x - g.x, dy = o.y - g.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var so = !o.dung && d < R && dang;
        if (o.dung) { o.vx *= 0.8; o.vy *= 0.8; }
        else if (so) {
          var luc = (1 - d / R) * s * 26;
          o.vx += dx / d * luc * dt; o.vy += dy / d * luc * dt;
        } else {
          o.vx += rnd(-1, 1) * s * 2.2 * dt; o.vy += rnd(-1, 1) * s * 2.2 * dt;
        }
        var vmax = so ? s * 4.4 : s * 0.55, sp = Math.sqrt(o.vx * o.vx + o.vy * o.vy);
        if (sp > vmax) { o.vx *= vmax / sp; o.vy *= vmax / sp; }
        if (!so && !o.dung) { o.vx *= 0.985; o.vy *= 0.985; }
        o.x += o.vx * dt; o.y += o.vy * dt;
        if (o.x < m) { o.x = m; o.vx = Math.abs(o.vx); } else if (o.x > W - m) { o.x = W - m; o.vx = -Math.abs(o.vx); }
        if (o.y < m + s * 0.2) { o.y = m + s * 0.2; o.vy = Math.abs(o.vy); } else if (o.y > H - m - s * 0.4) { o.y = H - m - s * 0.4; o.vy = -Math.abs(o.vy); }
        if (so !== o.so) { o.so = so; o.el.classList.toggle('is-so', so); if (so && Math.random() < 0.5) sndBao(); }
        o.el.classList.toggle('is-chay', sp > s * 0.9);
        datSp(o, o.vx < -5 ? 'scaleX(-1)' : o.vx > 5 ? 'scaleX(1)' : null);
      });
    },
    chay: function (token, cands, need) {
      var self = this, chon = tron(cands).slice(0, need), da = [];
      var p = Promise.resolve();
      chon.forEach(function (k, i) {
        p = p.then(function () {
          if (token !== S.lan) return null;
          var g = self.g, dich = null;
          self.sp.forEach(function (o) { if (o.k === k) dich = o; });
          var tim = (i === 0 ? rnd(4.2, 5.4) : rnd(2.2, 2.8)) * tocK(), t0 = now(), doi = 0;
          g.toc = Math.max(self.W, self.H) / 5.5;
          // tim: mo mam — lao toi cho banh bao khac (ho chay kip), doi huong lien tuc
          return cho(token, function () {
            var t = (now() - t0) / 1000;
            if (t > doi) {
              doi = t + rnd(0.7, 1.3);
              var khac = self.sp.filter(function (o) { return !o.chon && o !== dich; });
              if (khac.length && Math.random() < 0.65) { var o = khac[Math.floor(Math.random() * khac.length)]; g.dich = { x: o.x, y: o.y }; }
              else g.dich = { x: rnd(self.s, self.W - self.s), y: rnd(self.s, self.H - self.s) };
            }
            return t >= tim;
          }).then(function (ok) {
            if (!ok) return null;
            // duoi: banh bao duoc boc "dung hinh", gau toi chup
            dich.dung = true;
            dich.el.classList.add('is-dung');
            sndBao();
            g.toc = Math.max(self.W, self.H) / 3.2;
            return cho(token, function () {
              g.dich = { x: dich.x, y: dich.y - self.s * 0.2 };
              var dx = dich.x - g.x, dy = dich.y - g.y;
              return dx * dx + dy * dy < self.s * self.s * 0.5;
            });
          }).then(function (ok) {
            if (!ok) return null;
            g.dich = null;
            dich.chon = true;
            dich.el.classList.remove('is-dung', 'is-so', 'is-chay');
            dich.el.classList.add('is-chon');
            dich.sc = 1.35;
            sndChon();
            da.push(k);
            veDaChon(da);
            return wait(1000);
          });
        });
      });
      return p.then(function () { return token === S.lan ? chon : null; });
    }
  };

  /* ---------- 6b. tha den troi ---------- */
  CA.long = {
    sp: null,
    tao: function (v, cands) {
      var W = v.clientWidth, H = v.clientHeight, n = cands.length;
      // bo tri luoi o nua duoi bau troi
      var vungH = H * 0.62, best = { s: 0, cols: 1 };
      for (var cols = 1; cols <= n; cols++) {
        var rows = Math.ceil(n / cols), cw = (W - 40) / cols, ch = vungH / rows;
        var s = Math.min(cw * 0.86, ch / 1.3 * 0.86);
        if (s > best.s) best = { s: s, cols: cols, cw: cw, ch: ch, rows: rows };
      }
      var s2 = kep(best.s, 40, 130);
      this.s = s2; this.v = v; this.t = 0;
      v.style.setProperty('--s', Math.round(s2) + 'px');
      v.style.setProperty('--sf', Math.round(kep(s2 * 0.2, 11, 24)) + 'px');
      var sao = '';
      for (var i = 0; i < 46; i++) sao += '<i class="gt-sao" style="left:' + rnd(1, 99).toFixed(1) + '%;top:' + rnd(1, 55).toFixed(1) + '%;animation-delay:' + rnd(0, 3).toFixed(2) + 's"></i>';
      v.innerHTML = '<div class="gt-dem" aria-hidden="true">' + sao + '<span class="gt-trang-ram"></span><span class="gt-nui"></span><span class="gt-song"></span></div>' +
        cands.map(function (k) { return spHtml(k, 'long', 'gt-den'); }).join('');
      var y0 = H - vungH - 10;
      this.sp = $all('#gtCanh-long .gt-den').map(function (el, i) {
        var r = Math.floor(i / best.cols), c = i % best.cols;
        var hangN = Math.min(best.cols, n - r * best.cols);
        var lech = (best.cols - hangN) * best.cw / 2;
        var x = 20 + lech + best.cw * (c + 0.5) + rnd(-best.cw * 0.08, best.cw * 0.08);
        var y = y0 + best.ch * (r + 0.55) + rnd(-best.ch * 0.06, best.ch * 0.06);
        return { k: cands[i], el: el, h: el.querySelector('.gt-sp-h'), x: x, y: y, bx: x, by: y, pha: rnd(0, TAU), bay: false, vy: 0, len: 0, sc: 1, chon: false, a: 1 };
      });
      this.sp.forEach(function (o) { datSp(o); });
    },
    buoc: function (dt) {
      var self = this;
      this.t += dt;
      var H = this.v.clientHeight;
      this.sp.forEach(function (o) {
        if (o.bay) {
          o.vy -= H * 0.25 * dt;
          o.y += o.vy * dt;
          o.x += Math.sin(self.t * 2 + o.pha) * 30 * dt;
          o.sc = Math.max(0.35, o.sc - dt * 0.28);
          if (o.y < -self.s * 1.5 && !o.an) { o.an = true; o.el.style.visibility = 'hidden'; }
        } else {
          o.by -= o.len * dt;
          o.x = o.bx + Math.sin(self.t * 1.3 + o.pha) * self.s * 0.06;
          o.y = o.by + Math.sin(self.t * 1.7 + o.pha) * self.s * 0.05;
        }
        datSp(o, 'rotate(' + (Math.sin(self.t * 1.5 + o.pha) * 4).toFixed(1) + 'deg)');
      });
    },
    chay: function (token, cands, need) {
      var self = this, chon = tron(cands).slice(0, need);
      var thang = {}; chon.forEach(function (k) { thang[k.id] = 1; });
      var bo = tron(self.sp.filter(function (o) { return !thang[o.k.id]; }));
      var M = bo.length;
      self.sp.forEach(function (o) { o.len = self.s * 0.12; o.el.classList.add('is-sang'); });
      sndVut();
      var T = Math.min(13, 4.5 + M * 0.12) * tocK(), t0 = now(), i = 0;
      return wait(900 * tocK()).then(function () {
        t0 = now();
        return cho(token, function () {
          var t = (now() - t0) / 1000;
          while (i < M && t >= T * Math.pow((i + 1) / M, 1.7)) {
            var o = bo[i++];
            o.bay = true; o.vy = -self.s * 0.6;
            o.el.classList.add('is-bay');
            if (M - i < 6 || i % 3 === 0) sndVut();
          }
          return i >= M;
        });
      }).then(function (ok) {
        if (!ok) return null;
        var con = self.sp.filter(function (o) { return !o.bay; });
        var W = self.v.clientWidth, H = self.v.clientHeight;
        con.forEach(function (o, j) {
          o.len = 0;
          o.chon = true;
          o.el.classList.add('is-chon');
          // bay ve giua bau troi, to hon
          var x1 = W * (j + 1) / (con.length + 1), y1 = H * 0.42, x0 = o.bx, y0 = o.by, t1 = now();
          (function f() {
            if (token !== S.lan) return;
            var p = Math.min(1, (now() - t1) / 900), e = 1 - Math.pow(1 - p, 3);
            o.bx = x0 + (x1 - x0) * e; o.by = y0 + (y1 - y0) * e; o.sc = 1 + 0.5 * e;
            if (p < 1) raf(f);
          })();
        });
        sndChon();
        veDaChon(chon);
        return wait(1300).then(function () { return token === S.lan ? chon : null; });
      });
    }
  };

  /* ---------- 6c. cau ca chep ---------- */
  CA.ca = {
    sp: null,
    tao: function (v, cands) {
      var W = v.clientWidth, H = v.clientHeight, s = canhCo(cands.length, W, H, 0.42);
      this.s = s; this.v = v; this.t = 0;
      v.style.setProperty('--s', Math.round(s) + 'px');
      v.style.setProperty('--sf', Math.round(kep(s * 0.2, 11, 24)) + 'px');
      var trang = '';
      [[6, 10, 0.13], [80, 6, 0.1], [88, 70, 0.14], [4, 74, 0.11], [44, 84, 0.09]].forEach(function (a) {
        trang += '<svg class="gt-trang gt-la" style="left:' + a[0] + '%;top:' + a[1] + '%;width:' + (a[2] * 100) + 'vmin;height:' + (a[2] * 100) + 'vmin" aria-hidden="true"><use href="#gtH-sen"/></svg>';
      });
      trang += '<svg class="gt-trang" style="left:11%;top:12%;width:7vmin;height:6vmin" aria-hidden="true"><use href="#gtH-hoa"/></svg>';
      trang += '<svg class="gt-trang" style="left:90%;top:73%;width:7vmin;height:6vmin" aria-hidden="true"><use href="#gtH-hoa"/></svg>';
      v.innerHTML = '<div class="gt-ao" aria-hidden="true"></div>' + trang +
        '<svg class="gt-day" aria-hidden="true"><line id="gtDayCau" x1="0" y1="0" x2="0" y2="0"/></svg>' +
        '<div class="gt-phao" id="gtPhao" hidden><span></span></div>' +
        cands.map(function (k) { return spHtml(k, 'ca', 'gt-ca'); }).join('');
      var self = this;
      this.sp = $all('#gtCanh-ca .gt-ca').map(function (el, i) {
        var a = rnd(0, TAU), r = Math.sqrt(Math.random()) * 0.8;
        return { k: cands[i], el: el, h: el.querySelector('.gt-sp-h'), x: W / 2 + Math.cos(a) * r * W * 0.42, y: H / 2 + Math.sin(a) * r * H * 0.38,
          ang: rnd(0, TAU), v: rnd(0.5, 0.8), muc: null, tron: 0, chon: false, sc: 1, lac: rnd(0, TAU) };
      });
      this.phao = null;
      this.sp.forEach(function (o) { datSp(o); });
      self.veDay();
    },
    trong: function (x, y) { // 0 o tam ao, 1 o mep
      var W = this.v.clientWidth, H = this.v.clientHeight;
      var dx = (x - W / 2) / (W * 0.44), dy = (y - H / 2) / (H * 0.4);
      return Math.sqrt(dx * dx + dy * dy);
    },
    veDay: function () {
      var l = $('#gtDayCau'), ph = this.phao;
      if (!l) return;
      if (!ph) { l.setAttribute('x2', '0'); l.setAttribute('y2', '0'); l.setAttribute('x1', '0'); l.setAttribute('y1', '0'); return; }
      var W = this.v.clientWidth;
      l.setAttribute('x1', String(W + 20)); l.setAttribute('y1', '-20');
      l.setAttribute('x2', ph.x.toFixed(1)); l.setAttribute('y2', (ph.y - 6).toFixed(1));
    },
    buoc: function (dt) {
      var self = this, s = this.s, W = this.v.clientWidth, H = this.v.clientHeight;
      this.t += dt;
      this.sp.forEach(function (o) {
        if (o.keo) { o.keo(dt); }
        else {
          var goc;
          if (o.muc) {
            goc = Math.atan2(o.muc.y - o.y, o.muc.x - o.x);
          } else if (self.trong(o.x, o.y) > 0.85) {
            goc = Math.atan2(H / 2 - o.y, W / 2 - o.x);
          } else goc = o.ang + rnd(-1, 1) * 0.9;
          var lech = Math.atan2(Math.sin(goc - o.ang), Math.cos(goc - o.ang));
          o.ang += kep(lech, -3 * dt, 3 * dt) * (o.muc ? 2.2 : 1);
          var v = s * (o.tron > 0 ? 3.2 : o.muc ? 1.7 : o.v);
          if (o.tron > 0) o.tron -= dt;
          if (o.muc) {
            var dx = o.muc.x - o.x, dy = o.muc.y - o.y, d = Math.sqrt(dx * dx + dy * dy);
            if (d < s * 0.45) v = 0;
          }
          o.x += Math.cos(o.ang) * v * dt; o.y += Math.sin(o.ang) * v * dt;
        }
        o.lac += dt * (o.tron > 0 ? 18 : 7);
        var deg = o.ang * 180 / Math.PI + Math.sin(o.lac) * 6;
        datSp(o, 'rotate(' + deg.toFixed(1) + 'deg)');
      });
      if (this.phao) {
        var ph = this.phao, e = $('#gtPhao');
        ph.t += dt;
        var nhun = ph.chim > 0 ? Math.sin(ph.t * 26) * s * 0.07 + s * 0.05 : Math.sin(ph.t * 3) * 2;
        if (ph.chim > 0) ph.chim -= dt;
        if (e) e.style.transform = 'translate(' + ph.x.toFixed(1) + 'px,' + (ph.y + nhun).toFixed(1) + 'px)';
        this.veDay();
      }
    },
    chay: function (token, cands, need) {
      var self = this, chon = tron(cands).slice(0, need), da = [];
      var p = Promise.resolve();
      chon.forEach(function (k, i) {
        p = p.then(function () {
          if (token !== S.lan) return null;
          var W = self.v.clientWidth, H = self.v.clientHeight, s = self.s;
          var a = rnd(0, TAU), r = rnd(0.15, 0.55);
          var ph = { x: W / 2 + Math.cos(a) * r * W * 0.44, y: H / 2 + Math.sin(a) * r * H * 0.4, t: 0, chim: 0 };
          self.phao = ph;
          var e = $('#gtPhao'); e.hidden = false; e.classList.remove('is-tha'); void e.offsetWidth; e.classList.add('is-tha');
          sndToe();
          var dich = null;
          self.sp.forEach(function (o) { if (o.k === k) dich = o; });
          var khac = self.sp.filter(function (o) { return !o.chon && o !== dich; })
            .sort(function (x, y) { return (Math.hypot(x.x - ph.x, x.y - ph.y)) - (Math.hypot(y.x - ph.x, y.y - ph.y)); }).slice(0, 4);
          var soGia = khac.length ? (i === 0 ? 2 + (Math.random() < 0.5 ? 1 : 0) : 1) : 0;
          var q = wait(700 * tocK());
          for (var j = 0; j < soGia; j++) {
            (function (o, j) {
              q = q.then(function () {
                if (token !== S.lan) return false;
                o.muc = ph;
                var t0 = now();
                return cho(token, function () { return Math.hypot(o.x - ph.x, o.y - ph.y) < s * 0.55 || now() - t0 > 4000; }).then(function (ok) {
                  if (!ok) return false;
                  ph.chim = 0.45; sndTick(); sndSoi(j);
                  return wait(rnd(500, 900) * tocK());
                }).then(function () {
                  o.muc = null; o.tron = 0.9; o.ang += Math.PI + rnd(-0.6, 0.6);
                  return wait(rnd(350, 650) * tocK());
                });
              });
            })(khac[j % khac.length], j);
          }
          return q.then(function () {
            if (token !== S.lan) return null;
            dich.muc = ph;
            var t0 = now();
            return cho(token, function () { return Math.hypot(dich.x - ph.x, dich.y - ph.y) < s * 0.55 || now() - t0 > 6000; });
          }).then(function (ok) {
            if (!ok) return null;
            ph.chim = 1.2; sndTick();
            return wait(700 * tocK());
          }).then(function () {
            if (token !== S.lan) return null;
            // giat can: ca bay len giua man, to ra, phao bien mat
            dich.muc = null; dich.chon = true;
            dich.el.classList.add('is-chon');
            var x0 = dich.x, y0 = dich.y, W2 = self.v.clientWidth, H2 = self.v.clientHeight;
            var x1 = W2 * (i + 1) / (need + 1), y1 = H2 * 0.32, t1 = now();
            dich.keo = function () {
              var p2 = Math.min(1, (now() - t1) / 800), e2 = 1 - Math.pow(1 - p2, 3);
              dich.x = x0 + (x1 - x0) * e2; dich.y = y0 + (y1 - y0) * e2 - Math.sin(p2 * Math.PI) * s * 0.8;
              dich.sc = 1 + 0.45 * e2; dich.ang = -Math.PI / 2 * (1 - e2);
              ph.x = dich.x; ph.y = dich.y;
            };
            sndToe(); sndChon();
            da.push(k); veDaChon(da);
            return wait(950).then(function () { self.phao = null; $('#gtPhao').hidden = true; self.veDay(); });
          });
        });
      });
      return p.then(function () { return token === S.lan ? chon : null; });
    }
  };

  /* ================= 5. CHIA CAP / NHOM ================= */
  function nhomSoNhom(m) {
    if (S.nhomKieu === 'cap') return Math.max(1, Math.floor(m / 2));
    if (S.nhomKieu === 'n') return Math.max(1, Math.ceil(m / S.nhomN));
    return Math.max(1, Math.min(S.nhomK, m));
  }
  function nhomKeHoach(m) {
    var G = nhomSoNhom(m), base = Math.floor(m / G), du = m % G;
    var ten = S.nhomKieu === 'cap' ? 'cặp' : 'nhóm';
    var t = m + ' bạn có mặt → ';
    if (!du) t += G + ' ' + ten + ' × ' + base + ' bạn';
    else t += G + ' ' + ten + ' (' + du + ' ' + ten + ' ' + (base + 1) + ' bạn, ' + (G - du) + ' ' + ten + ' ' + base + ' bạn)';
    return t;
  }
  function nhomVe() {
    var box = $('#gtGroups');
    var cm = coMat();
    if (S.nhomKq) {
      // Ket qua cu chi hien neu dung danh sach co mat hien tai
      var dem = 0, hop = true;
      S.nhomKq.forEach(function (gr) { gr.forEach(function (k) { dem++; if (S.absent[k.id]) hop = false; }); });
      if (!hop || dem !== cm.length) S.nhomKq = null;
    }
    if (!S.nhomKq) {
      box.className = 'gt-groups';
      box.innerHTML = '<div class="gt-nhom-plan"><b>👥 ' + esc(nhomKeHoach(cm.length)) + '</b>' +
        '<span>Bấm “Chia nhóm” hoặc phím <kbd>Space</kbd> để xáo và chia.</span></div>';
      box.style.gridTemplateColumns = '';
      veNut();
      return;
    }
    nhomDung(S.nhomKq, false);
  }
  function nhomDung(groups, an) {
    var box = $('#gtGroups');
    var G = groups.length;
    var html = groups.map(function (gr, gi) {
      return '<div class="gt-box" style="--c:' + MAU_NHOM[gi % MAU_NHOM.length] + '">' +
        '<div class="gt-box-h">' + (S.nhomKieu === 'cap' ? 'Cặp ' : 'Nhóm ') + (gi + 1) + '<small>' + gr.length + ' bạn</small></div>' +
        '<div class="gt-box-ds">' + gr.map(function (k, si) {
          return '<span class="gt-ten' + (an ? ' is-an' : '') + '" data-j="' + (si * G + gi) + '" title="' + esc(k.name) + '">' + esc(ngan(k)) + '</span>';
        }).join('') + '</div></div>';
    }).join('');
    box.className = 'gt-groups is-co';
    box.innerHTML = html;
    nhomBoTri();
  }
  function nhomBoTri() {
    var box = $('#gtGroups'), v = $('.gt-v-nhom');
    var G = box.querySelectorAll('.gt-box').length;
    if (!G) return;
    var smax = 1, lmax = 3;
    (S.nhomKq || []).forEach(function (gr) {
      if (gr.length > smax) smax = gr.length;
      gr.forEach(function (k) { lmax = Math.max(lmax, ngan(k).length); });
    });
    var W = v.clientWidth - 32, H = v.clientHeight - 32, gap = 12, best = { f: 0, cols: 1 };
    for (var cols = 1; cols <= Math.min(G, 10); cols++) {
      var rows = Math.ceil(G / cols);
      var bw = (W - gap * (cols - 1)) / cols, bh = (H - gap * (rows - 1)) / rows;
      var head = Math.min(bh * 0.24, 44);
      var area = Math.max(1, (bw - 20) * (bh - head - 16));
      var f = Math.sqrt(area / (smax * 9.5));
      f = Math.min(f, (bw - 30) / (Math.min(lmax, 14) * 0.62 + 1.6), (bh - head - 16) / 1.9);
      if (f > best.f) best = { f: f, cols: cols };
    }
    box.style.gridTemplateColumns = 'repeat(' + best.cols + ', minmax(0, 1fr))';
    box.style.gridTemplateRows = 'repeat(' + Math.ceil(G / best.cols) + ', minmax(0, 1fr))';
    // Uoc luong xong thi do thuc te: con tran khung thi giam co chu dan
    var f2 = Math.round(kep(best.f, 11, 40)), ds = $all('#gtGroups .gt-box-ds');
    var tran = function () {
      for (var i = 0; i < ds.length; i++) if (ds[i].scrollHeight > ds[i].clientHeight + 1 || ds[i].scrollWidth > ds[i].clientWidth + 1) return true;
      return false;
    };
    box.style.setProperty('--gf', f2 + 'px');
    while (f2 > 11 && tran()) { f2--; box.style.setProperty('--gf', f2 + 'px'); }
  }
  function chiaNhom() {
    if (S.busy) return;
    var cm = coMat();
    if (cm.length < 2) { trangThai('Cần ít nhất 2 bạn có mặt để chia nhóm.'); return; }
    if (!$('#gtKq').hidden) dongKq(true);
    var token = ++S.lan;
    S.busy = true; root.classList.add('is-busy');
    $('#gtEmpty').hidden = true;
    trangThai();
    var xs = tron(cm), G = nhomSoNhom(xs.length), groups = [], i;
    for (i = 0; i < G; i++) groups.push([]);
    xs.forEach(function (k, j) { groups[j % G].push(k); });
    S.nhomKq = groups;
    var g = giam();
    nhomDung(groups, !g);
    var xong = function () {
      if (token !== S.lan) return;
      $('#gtDeck').hidden = true;
      S.busy = false; root.classList.remove('is-busy');
      veNut(); trangThai();
      sndKenGiay();
      phaoGiay(70);
    };
    if (g) { xong(); return; }
    var v = $('.gt-v-nhom'), deck = $('#gtDeck');
    deck.hidden = false;
    var cach = kep(3600 / xs.length, 70, 220);
    var p = wait(250);
    xs.forEach(function (k, j) {
      p = p.then(function () {
        if (token !== S.lan) return null;
        var slot = v.querySelector('.gt-ten[data-j="' + j + '"]');
        if (!slot) return null;
        var vr = v.getBoundingClientRect(), dr = deck.getBoundingClientRect(), sr = slot.getBoundingClientRect();
        var bay = document.createElement('span');
        bay.className = 'gt-bay';
        bay.textContent = slot.textContent;
        bay.style.fontSize = getComputedStyle(slot).fontSize;
        var x0 = dr.left - vr.left + dr.width / 2, y0 = dr.top - vr.top + dr.height / 2;
        bay.style.left = x0 + 'px'; bay.style.top = y0 + 'px';
        bay.style.transform = 'translate(-50%,-50%) rotate(' + Math.round((Math.random() - 0.5) * 40) + 'deg) scale(.6)';
        v.appendChild(bay);
        var dx = sr.left - vr.left + sr.width / 2 - x0, dy = sr.top - vr.top + sr.height / 2 - y0;
        bay.getBoundingClientRect();
        bay.style.transform = 'translate(calc(-50% + ' + Math.round(dx) + 'px), calc(-50% + ' + Math.round(dy) + 'px)) rotate(0deg) scale(1)';
        sndChia();
        setTimeout(function () {
          if (bay.parentNode) bay.parentNode.removeChild(bay);
          slot.classList.remove('is-an');
        }, 430);
        return wait(cach);
      });
    });
    p.then(function () { return wait(450); }).then(xong);
  }

  /* ---------------- chay mot luot & the ket qua ---------------- */
  function chay() {
    if (S.busy || !S.kids.length) return;
    if (!$('#gtPanel').hidden) return;
    if (!$('#gtKq').hidden) dongKq(true);
    if (S.kieu === 'nhom') return chiaNhom();
    var c = ungVien();
    if (!c.length) { veView(); if (S.tuKt) trangThai('Các bạn có mặt đều đã có điểm miệng — bấm “Vòng mới” bên Kiểm tra bài cũ để gọi lại cả lớp.'); return; }
    var need = Math.min(S.per, c.length);
    var token = ++S.lan;
    S.busy = true; root.classList.add('is-busy');
    // ve lai trang thai xuat phat moi cho moi luot
    if (S.kieu === 'quay') quayChuanBi(c);
    else if (S.kieu === 'vit') vitTao(c);
    else if (S.kieu === 'bi') biTao(c);
    else if (S.kieu === 'kinh') kinhVe();
    else if (laCanh(S.kieu)) canhTao(S.kieu, c);
    veDaChon([]);
    trangThai();
    var p;
    if (c.length === 1) p = Promise.resolve(c.slice());
    else if (S.kieu === 'quay') p = quayChay(token, c, need);
    else if (S.kieu === 'vit') p = vitChay(token, c, need);
    else if (S.kieu === 'bi') p = biChay(token, c, need);
    else if (laCanh(S.kieu)) p = CA[S.kieu].chay(token, c, need);
    else p = kinhChay(token, c, need);
    p.then(function (thu) {
      if (token !== S.lan || !thu) return;
      S.busy = false; root.classList.remove('is-busy');
      var win = thu.slice(0, need);
      var dua = S.kieu === 'vit' || S.kieu === 'bi';
      var phu = dua && c.length >= 6 && need < 3 ? thu.slice(need, 3) : [];
      if (S.bo) win.forEach(function (k) { S.round[k.id] = 1; });
      win.forEach(function (k) { if (k.chuaMieng) S.daGoiMieng[k.id] = 1; });
      moKq(win, phu, dua);
    });
  }

  function moKq(win, phu, dua) {
    var med = ['🥇', '🥈', '🥉'];
    $('#gtKqTitle').textContent = win.length > 1 ? '🎉 ' + win.length + ' bạn may mắn!' : '🎉 Bạn may mắn là…';
    var list = $('#gtKqList');
    list.className = 'gt-kq-list' + (win.length > 1 ? ' is-nhieu' : '');
    list.innerHTML = win.map(function (k, i) {
      var dau = dua ? med[i] : (win.length > 1 ? String(i + 1) : '');
      return '<div class="gt-kq-hs" style="--c:' + mau(k.name) + '">' +
        (dau ? '<span class="gt-kq-so">' + dau + '</span>' : '') +
        '<span class="gt-kq-ten">' + esc(k.name) + '</span></div>';
    }).join('');
    var ph = $('#gtKqPhu');
    ph.hidden = !phu.length;
    ph.innerHTML = phu.map(function (k, i) {
      return '<span>' + med[win.length + i] + ' ' + esc(k.name) + '</span>';
    }).join('');
    S.kqKid = win.length === 1 ? win[0] : null;
    var nutKt = $('#gtKqKt');
    nutKt.hidden = !(S.tuKt && S.kqKid);
    $('#gtKq').hidden = false;
    trangThai();
    sndKenGiay();
    phaoGiay(180);
    docTen('Mời ' + win.map(function (k) { return k.name; }).join(', '));
    setTimeout(function () { var b = nutKt.hidden ? $('#gtKqTiep') : nutKt; if (b && !$('#gtKq').hidden) b.focus(); }, 60);
  }
  function dongKq(giuNguyen) {
    $('#gtKq').hidden = true;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    imTen();
    if (giuNguyen !== true) veView();
  }

  /* ---------------- phao giay ---------------- */
  var CF = { parts: [], chay: false };
  function phaoGiay(so) {
    if (giam()) return;
    var cv = $('#gtConfetti'), c = vuaCanvas(cv);
    var w = cv._w, h = cv._h;
    var mauCf = ['#ffd43b', '#e63946', '#43aa8b', '#4361ee', '#f15bb5', '#f3722c', '#ffffff', '#3a86ff'];
    for (var i = 0; i < so; i++) {
      var trai = i % 2 === 0, tren = i % 5 === 0;
      CF.parts.push({
        x: tren ? Math.random() * w : (trai ? -10 : w + 10),
        y: tren ? -20 : h * (0.75 + Math.random() * 0.2),
        vx: tren ? (Math.random() - 0.5) * 120 : (trai ? 1 : -1) * (250 + Math.random() * 520),
        vy: tren ? 60 + Math.random() * 120 : -(520 + Math.random() * 520),
        a: Math.random() * TAU, va: (Math.random() - 0.5) * 14,
        w: 7 + Math.random() * 8, h: 4 + Math.random() * 6,
        mau: mauCf[i % mauCf.length], song: 0
      });
    }
    if (CF.chay) return;
    CF.chay = true;
    var truoc = now();
    function f(ts) {
      var dt = Math.min(0.05, (ts - truoc) / 1000); truoc = ts;
      c = vuaCanvas(cv);
      c.clearRect(0, 0, cv._w, cv._h);
      CF.parts = CF.parts.filter(function (p) {
        p.song += dt;
        p.vy += 700 * dt; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
        if (p.y > cv._h + 30 || p.song > 6) return false;
        c.save(); c.translate(p.x, p.y); c.rotate(p.a);
        c.scale(1, Math.abs(Math.cos(p.a * 1.7)) * 0.8 + 0.2);
        c.fillStyle = p.mau; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        c.restore();
        return true;
      });
      if (CF.parts.length && !root.hidden) raf(f);
      else { CF.chay = false; CF.parts = []; c.clearRect(0, 0, cv._w, cv._h); }
    }
    raf(f);
  }

  /* ---------------- bang phu: diem danh / mat khau / danh sach ---------------- */
  function moPanel(html, rong) {
    var card = $('#gtPanelCard');
    card.className = 'gt-panel-card' + (rong ? ' is-rong' : '');
    card.innerHTML = html;
    $('#gtPanel').hidden = false;
    var f = card.querySelector('input, textarea, [data-dau], button');
    if (f) f.focus();
  }
  function dongPanel() {
    var laDiem = !!$('#gtPanelCard .gt-chips');
    $('#gtPanel').hidden = true;
    $('#gtPanelCard').innerHTML = '';
    if (laDiem && !S.busy) veView();
  }

  function moDiemDanh() {
    if (S.busy) return;
    if (!S.kids.length) { moSua(null); return; }
    var chips = S.kids.map(function (k) {
      var vang = !!S.absent[k.id], coD = daCoDiem(k), da = !!S.round[k.id] || coD;
      return '<button type="button" class="gt-chip' + (vang ? ' is-vang' : '') + (da ? ' is-da' : '') + '" data-id="' + esc(k.id) + '" style="--c:' + mau(k.name) + '" aria-pressed="' + (vang ? 'true' : 'false') + '">' +
        '<span class="gt-chip-ten">' + esc(k.name) + '</span><span class="gt-chip-tag">' + (vang ? 'vắng' : coD ? '✓ có điểm' : da ? '✓ đã gọi' : chuaMieng(k) ? 'chưa có miệng' : '') + '</span></button>';
    }).join('');
    var the = KIEU.map(function (k) {
      return '<button type="button" class="gt-mode' + (k.id === S.kieu ? ' is-on' : '') + '" data-k="' + k.id + '"' + (k.id === S.kieu ? ' data-dau' : '') + '>' +
        '<span class="gt-mode-ic" aria-hidden="true">' + k.ic + '</span><b>' + esc(k.ten) + '</b><small>' + esc(k.mota) + '</small></button>';
    }).join('');
    moPanel(
      '<h2>👥 Điểm danh & chọn trò</h2>' +
      '<p>Bấm vào tên để đánh dấu <b>vắng</b> — bạn vắng sẽ không có trong vòng quay, cuộc đua hay nhóm.</p>' +
      '<div class="gt-lobby-tools"><b id="gtDemCoMat"></b>' +
        '<button type="button" class="gt-btn gt-btn-sang" data-x="comat">Có mặt tất cả</button>' +
        (Object.keys(S.round).length ? '<button type="button" class="gt-btn gt-btn-sang" data-x="vong">↺ Xoá lượt đã gọi</button>' : '') +
      '</div>' +
      '<div class="gt-chips">' + chips + '</div>' +
      '<h3>Chọn trò</h3>' +
      '<div class="gt-modes">' + the + '</div>' +
      '<div class="gt-form-act"><button type="button" class="gt-go gt-go-sm" data-dong>Bắt đầu ▶</button></div>',
      true
    );
    var card = $('#gtPanelCard');
    var dem = function () {
      var cm = coMat().length;
      $('#gtDemCoMat').textContent = 'Có mặt ' + cm + '/' + S.kids.length;
      veNut();
    };
    dem();
    card.querySelector('.gt-chips').addEventListener('click', function (e) {
      var b = e.target.closest('.gt-chip');
      if (!b) return;
      var id = b.getAttribute('data-id');
      if (S.absent[id]) delete S.absent[id]; else S.absent[id] = 1;
      var vang = !!S.absent[id];
      ddDat(id, vang);
      b.classList.toggle('is-vang', vang);
      b.setAttribute('aria-pressed', vang ? 'true' : 'false');
      b.querySelector('.gt-chip-tag').textContent = vang ? 'vắng' : S.round[id] ? '✓ đã gọi' : '';
      S.nhomKq = null;
      dem();
    });
    card.querySelector('[data-x="comat"]').addEventListener('click', function () {
      Object.keys(S.absent).forEach(function (id) { ddDat(id, false); });
      S.absent = {}; S.nhomKq = null;
      $all('.gt-chip').forEach(function (b) {
        b.classList.remove('is-vang'); b.setAttribute('aria-pressed', 'false');
        b.querySelector('.gt-chip-tag').textContent = S.round[b.getAttribute('data-id')] ? '✓ đã gọi' : '';
      });
      dem();
    });
    var vb = card.querySelector('[data-x="vong"]');
    if (vb) vb.addEventListener('click', function () {
      S.round = {};
      $all('.gt-chip').forEach(function (b) { b.classList.remove('is-da'); if (!b.classList.contains('is-vang')) b.querySelector('.gt-chip-tag').textContent = ''; });
      vb.parentNode.removeChild(vb);
    });
    $all('#gtPanelCard .gt-mode').forEach(function (b) {
      b.addEventListener('click', function () {
        S.kieu = b.getAttribute('data-k');
        luuPref();
        dongPanel();
      });
    });
    card.querySelector('[data-dong]').addEventListener('click', dongPanel);
  }

  function moKhoa(loi) {
    moPanel(
      '<h2>Lớp trên hệ thống</h2>' +
      '<p>Nhập mật khẩu quản trị để lấy danh sách lớp.</p>' +
      '<form class="gt-form" id="gtKhoa">' +
        '<input type="password" id="gtPw" placeholder="Mật khẩu quản trị" autocomplete="current-password" required>' +
        '<div class="gt-form-act"><button type="button" class="gt-btn gt-btn-sang" data-dong>Huỷ</button><button type="submit" class="gt-go gt-go-sm">Mở danh sách</button></div>' +
      '</form>' +
      '<p class="gt-loi" id="gtLoi"' + (loi ? '' : ' hidden') + '>' + esc(loi || '') + '</p>'
    );
    $('#gtPanelCard [data-dong]').addEventListener('click', dongPanel);
    $('#gtKhoa').addEventListener('submit', function (e) {
      e.preventDefault();
      try { sessionStorage.setItem(PW_KEY, $('#gtPw').value); } catch (x) { /* bo qua */ }
      napLop().then(function () {
        if (!S.classes.length) {
          var l = $('#gtLoi');
          l.hidden = false;
          l.textContent = pw() ? 'Chưa có lớp nào trên hệ thống.' : 'Mật khẩu không đúng.';
          return;
        }
        dongPanel();
        chonNguon('sv:' + S.classes[0].id, true);
      });
    });
  }

  // Trinh sua danh sach nhanh — cung dinh dang luu voi UFO (giu lich su goi)
  function moSua(l) {
    moPanel(
      '<h2>' + (l ? 'Sửa danh sách' : 'Tạo danh sách nhanh') + '</h2>' +
      '<p>Mỗi dòng một tên. Danh sách chỉ lưu trên trình duyệt của máy này (dùng chung với UFO gọi trả bài), không gửi lên mạng.</p>' +
      '<form class="gt-form" id="gtSua">' +
        '<input type="text" id="gtTenDs" placeholder="Tên lớp, ví dụ: HSK2 tối thứ 3" maxlength="60" required value="' + esc(l ? l.name : '') + '">' +
        '<textarea id="gtDsTen" rows="10" placeholder="Nguyễn Văn An&#10;Trần Thị Bình&#10;…" required>' + esc(l ? l.kids.map(function (k) { return k.name; }).join('\n') : '') + '</textarea>' +
        '<div class="gt-form-act">' +
          (l ? '<button type="button" class="gt-btn gt-btn-sang gt-btn-xoa" id="gtXoaDs">Xoá danh sách</button>' : '') +
          '<button type="button" class="gt-btn gt-btn-sang" data-dong>Huỷ</button>' +
          '<button type="submit" class="gt-go gt-go-sm">Lưu</button>' +
        '</div>' +
      '</form>'
    );
    $('#gtPanelCard [data-dong]').addEventListener('click', dongPanel);
    var xoa = $('#gtXoaDs');
    if (xoa) xoa.addEventListener('click', function () {
      if (!window.confirm('Xoá danh sách “' + l.name + '” khỏi máy này?')) return;
      ghiDs(docDs().filter(function (x) { return x.id !== l.id; }));
      S.src = ''; S.srcDaNap = '';
      dongPanel();
      chonDau(false);
    });
    $('#gtSua').addEventListener('submit', function (e) {
      e.preventDefault();
      var ten = $('#gtTenDs').value.trim();
      var cu = {};
      if (l) l.kids.forEach(function (k) { cu[k.name.toLowerCase()] = k; });
      var thay = {};
      var kids = $('#gtDsTen').value.split(/\r?\n/).map(function (s) {
        return s.replace(/^\s*\d+[.)\-\s]+/, '').replace(/\s+/g, ' ').trim();
      }).filter(function (s) {
        var key = s.toLowerCase();
        if (!s || thay[key]) return false;
        thay[key] = 1;
        return true;
      }).map(function (s, i) {
        return cu[s.toLowerCase()] || { id: 'k' + Date.now().toString(36) + i, name: s, times: 0, lastMs: 0, scores: [] };
      });
      if (!ten || !kids.length) return;
      var lists = docDs();
      if (l) lists = lists.map(function (x) { return x.id === l.id ? { id: l.id, name: ten, kids: kids } : x; });
      else { l = { id: 'l' + Date.now().toString(36), name: ten, kids: kids }; lists.push(l); }
      ghiDs(lists);
      dongPanel();
      S.srcDaNap = S.src === 'ls:' + l.id ? S.srcDaNap : '';
      chonNguon('ls:' + l.id, true);
    });
  }

  /* ---------------- mo / dong / phim tat ---------------- */
  function toanManHinh() {
    if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen(); }
    else if (root.requestFullscreen) root.requestFullscreen().catch(function () { /* bo qua */ });
  }

  function phim(e) {
    if (!root || root.hidden) return;
    var trongO = e.target && /input|select|textarea/i.test(e.target.tagName) && e.target.type !== 'checkbox';
    if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      if (!$('#gtPanel').hidden) dongPanel();
      else if (!$('#gtKq').hidden) dongKq();
      else if (!document.fullscreenElement) dong();
      return;
    }
    if (trongO) return;
    // Man goi ten dang mo thi phim tat cua tro choi phia sau khong duoc chay
    e.stopImmediatePropagation();
    if (!$('#gtPanel').hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var key = e.key;
    if (e.code === 'Space' || key === 'Enter' && (e.target === document.body || e.target === root)) {
      e.preventDefault();
      if (!$('#gtKq').hidden) dongKq(true);
      chay();
    } else if (key === 'f' || key === 'F') {
      toanManHinh();
    } else if (key === 'd' || key === 'D') {
      moDiemDanh();
    } else if (key >= '1' && key <= '3' && S.kieu !== 'nhom') {
      S.per = +key; luuPref(); veNut();
    } else if (!S.busy) {
      var up = String(key).toUpperCase();
      for (var i = 0; i < KIEU.length; i++) if (KIEU[i].phim === up) { chonKieu(KIEU[i].id); break; }
    }
  }

  function chonDau(moLobby) {
    napNguon();
    veNut();
    if (S.src && coNguon(S.src)) return chonNguon(S.src, moLobby);
    if (S.classes.length) return chonNguon('sv:' + S.classes[0].id, moLobby);
    var l = docDs();
    if (l.length) return chonNguon('ls:' + l[0].id, moLobby);
    S.src = '';
    S.kids = [];
    veView();
    moSua(null);
  }

  function huy() {
    S.lan++;
    S.busy = false;
    if (root) root.classList.remove('is-busy');
    if (root) { var d = $('#gtDeck'); if (d) d.hidden = true; $all('.gt-bay').forEach(function (x) { x.parentNode.removeChild(x); }); }
  }

  function mo(opt) {
    opt = opt || {};
    if (!S.built) dung();
    napPref();
    var coKieu = !!timKieu(opt.kieu);
    // mo tu Kiem tra bai cu: dung luon lop dang chon ben do
    if (typeof opt.src === 'string' && /^(sv|ls):/.test(opt.src)) S.src = opt.src;
    S.tuKt = opt.tuKt && typeof opt.tuKt.chon === 'function' ? opt.tuKt : null;
    if (coKieu) S.kieu = opt.kieu;
    root.hidden = false;
    document.documentElement.classList.add('gt-open');
    if (!S.ddNghe && window.DiemDanh) {
      S.ddNghe = 1;
      window.DiemDanh.on(function (src) {
        if (!root || root.hidden || src !== S.src || S.busy || $('#gtPanelCard .gt-chips')) return;
        ddAp(); S.nhomKq = null; veNut(); veView();
      });
    }
    veNut();
    $all('.gt-view').forEach(function (v) { v.hidden = v.getAttribute('data-v') !== S.kieu; });
    napLop().then(function () { return chonDau(!coKieu); });
  }
  function dong() {
    if (!root) return;
    huy();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    imTen();
    $('#gtPanel').hidden = true;
    $('#gtPanelCard').innerHTML = '';
    $('#gtKq').hidden = true;
    root.hidden = true;
    document.documentElement.classList.remove('gt-open');
  }

  window.LopGoiTen = { mo: mo, dong: dong };
})();
