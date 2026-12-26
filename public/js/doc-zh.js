/* DocZh — giong doc tieng Trung dung chung cho moi trang co doc.
   ------------------------------------------------------------------
   Khi co giao bat giong Azure (/admin -> tab 🔊 Giong doc), tieng Trung duoc doc bang am thanh
   cua may chu (GET /api/tts, co cache) thay cho giong cua trinh duyet — ca dien thoai khong co
   giong Trung cung nghe duoc. Khi cai dat la Google (mac dinh) moi thu chay Y HET truoc day.

   1) window.DocZh.doc(text, { m: 'tu'|'cau'|'doan', cap: 'hsk1'…, onstart, onend, onerror, toc })
      toc (2026-12-24, trinh doc doc-cap.js): he so toc do rieng 0.5–1.5 — bo qua muc Cham/Vua/Nhanh chung.
      Utterance cua trang dat u._hyvTocX = he so thi cung vay (giong may: rate = 0.9 × he so; file: playbackRate).
   2) "Mieng va" speechSynthesis (lap som tren moi trang co doc):
      - speechSynthesis.speak(u): u la tieng Trung (lang zh… hoac phan lon la chu Han) va dang bat
        Azure -> phat am thanh may chu, ban lai su kien start / end / error cho u nhu giong that.
        Cau khong phai tieng Trung (tieng Viet…) -> di thang giong trinh duyet, khong dung gi toi.
      - speechSynthesis.cancel() -> dung ca am thanh may chu.
      - speechSynthesis.speaking -> true ca khi dang phat am thanh may chu (nhac nen tu nho tieng,
        kiem tra "may co phat tieng khong" cua nong trai / on bai van dung).
      May chu loi / mat mang / tra khac 200 -> doc lai bang giong trinh duyet.
   4) CHON GIONG (2026-12-12): moi cau tieng Trung doc bang giong trinh duyet deu dung chung 1 giong —
      giong nguoi dung da chon (DocZh.moChon(), localStorage hyv_giong_doc) hoac giong tu nhien nhat
      tren may (Natural cua Edge > Google > giong san cua may). Giong can mang ma hong -> doc lai bang giong trong may.
   Trang tu tat tieng thi khong goi speak -> khong co gi phat. Luon goi play() qua
   HTMLMediaElement.prototype luc phat (khong giu ban cu) de cac bai test tat tieng van tat duoc. */
(function () {
  'use strict';
  if (window.DocZh) return;
  var SS = window.speechSynthesis || null;
  var CFG_KEY = 'hyv_tts_cfg', TTL = 10 * 60 * 1000;
  var CHU_HOP_LE = /^[㐀-鿿豈-﫿A-Za-z0-9À-ɏ̀-ͯ\s　-〿＀-￯.,!?;:'"()\-…·•—~/|]+$/;
  var HAN = /[㐀-鿿豈-﫿]/g;
  var cfg = null, hongDen = 0;

  try {
    var luu = JSON.parse(localStorage.getItem(CFG_KEY) || 'null');
    if (luu && luu.c && Date.now() - luu.t < TTL) cfg = luu.c;
  } catch (e) { /* bo qua */ }
  function taiCfg() {
    if (!window.fetch) return;
    fetch('/api/tts/cauhinh').then(function (r) { return r.ok ? r.json() : null; }).then(function (c) {
      if (!c) return;
      cfg = { p: c.p, on: !!c.on, gg: !!c.gg, v: String(c.v || '') };
      try { localStorage.setItem(CFG_KEY, JSON.stringify({ t: Date.now(), c: cfg })); } catch (e) { /* bo qua */ }
    }).catch(function () { /* giu cau hinh cu / giong trinh duyet */ });
  }
  taiCfg();

  /* ---------- dien thoai KHONG co giong tieng Trung (2026-12-15: hoc sinh Android bam loa khong ra tieng) ----------
     Nhieu may Android (nhat la Samsung) dung bo doc cua hang, khong co tieng Trung -> speechSynthesis im lang.
     Nhan biet: danh sach giong da nap ma khong co giong Quan thoai, hoac cau tieng Trung 3,5 giay khong bat dau doc.
     Khi do: may chu co giong Google (cfg.gg) thi doc bang am thanh may chu; khong thi hien huong dan cai giong. */
  var KG_KEY = 'hyv_khong_giong', kgTam = false;
  function daGhiKhong() { try { return Date.now() - (+localStorage.getItem(KG_KEY) || 0) < 3 * 864e5; } catch (e) { return false; } }
  function khongGiong() {
    if (!SS) return true;
    if (kgTam || daGhiKhong()) return true;
    var all = [];
    try { all = SS.getVoices() || []; } catch (e) { /* bo qua */ }
    return all.length > 0 && !dsGiong().length;
  }
  function danhDauKhong() { if (!kgTam && window.BaoLoi) window.BaoLoi.ghi('tieng', 'Máy không đọc được tiếng Trung, chuyển sang file giọng đọc', 'giọng đọc'); kgTam = true; try { localStorage.setItem(KG_KEY, String(Date.now())); } catch (e) { /* bo qua */ } }
  /* ---------- file am thanh tao san (giong Edge, 2026-12-15) cho tu / cau trong bai ----------
     /audio/tts/<2 ky tu dau>/<ma>.mp3 — ma = cyrb53(chu bo dau cau & khoang trang), giong het tools/tts-tao (scratch tao.js).
     Dung khi may khong co giong Trung va may chu khong doc thay. File khong co (chu ngoai bai) -> bao "chua nghe duoc". */
  var BO_DAU = /[\s，。！？、；：,.!?;:"'“”‘’（）()…·—~]/g, FILE_OK = 'hyv_tts_file_ok';
  function cyrb53(str) { var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, ch; for (i = 0; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); }
  // Tren web that: lay thang tu may am thanh (bot 1 vong chuyen huong qua Node); may thu (localhost) van qua /audio
  var GOC_FILE = /(^|\.)hihanchinese\.online$/.test(location.hostname) ? 'https://amthanh.hihanchinese.online/audio/audio/tts/' : '/audio/tts/';
  function fileUrl(t) { var ma = cyrb53(String(t).replace(BO_DAU, '')); return GOC_FILE + ma.slice(0, 2) + '/' + ma + '.mp3'; }
  function fileDaChay() { try { return !!localStorage.getItem(FILE_OK); } catch (e) { return false; } }
  // iPhone / iPad: giong may (speechSynthesis) bi tat khi gat cong tac im lang va bi chan khi doc tu dong (sau khi tai cau hoi)
  // -> uu tien file Edge (the <audio> van phat), thieu file thi quay ve giong may (2026-12-16)
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent || '') || (/Macintosh/.test(navigator.userAgent || '') && (navigator.maxTouchPoints || 0) > 1);
  /* 2026-12-26 "Giọng Hi Hán" — de giong doc giong nhau tren moi may (co giao: nong trai / lop hoc phai giong trang bai):
     che do Tu dong (chua chon giong) tren may co giong Trung nhung khong phai giong "rat tu nhien" (Google cua Chrome,
     giong san cua Android…) -> uu tien file Edge Xiaoxiao tao san; chon han "Giọng Hi Hán" trong hop Chọn giọng -> luon file.
     Doan dai > 120 chu (khong co file tao san) -> giong may. Trinh doc co toc do rieng (truyen, doc-cap): file + playbackRate.
     File thieu -> doc bang giong may (khong bao loi). */
  var HIHAN = '@hihan', fileThieu = {};
  function fileMacDinh() {
    var c = giongChon();
    if (c === HIHAN) return true;
    if (c) return false;
    var ds = dsGiong();
    return !ds.length || hangGiong(ds[0]) < 3;
  }
  function batBuocFile() { return khongGiong() || IOS; }
  // t / it: cau sap doc (bo trong = hoi chung "may nay co doc bang file khong")
  function dungFile(t, it) {
    if (bat()) return false;
    if (batBuocFile()) return true;
    if (!fileMacDinh()) return false;
    if (t === undefined) return true;
    if (fileThieu[fileUrl(t)]) return false;
    if (giongChon() === HIHAN) return true;
    return String(t).length <= 120; // file tao san chi co cho cau <= 120 chu
  }
  function boDanhDau() { if (!kgTam && !daGhiKhong()) return; kgTam = false; try { localStorage.removeItem(KG_KEY); } catch (e) { /* bo qua */ } }
  function bat() { return !!(cfg && ((cfg.p === 'azure' && cfg.on) || (cfg.gg && khongGiong())) && Date.now() > hongDen); }
  function coTheNghe() { return bat() || !khongGiong() || fileDaChay(); }

  // Thanh bao + hop huong dan cai giong doc (moi lan mo trang hien toi da 1 lan)
  var daBao = false;
  function laIos() { return /iphone|ipad|ipod/i.test(navigator.userAgent || '') || (/mac/i.test(navigator.platform || '') && navigator.maxTouchPoints > 1); }
  function huongDanHtml() {
    if (laIos()) {
      return '<ol><li>Mở <b>Cài đặt</b> → <b>Trợ năng</b> → <b>Nội dung được đọc</b> → <b>Giọng nói</b>.</li>' +
        '<li>Chọn <b>Tiếng Trung (Trung Quốc đại lục)</b>, tải một giọng (ví dụ Tingting).</li>' +
        '<li>Đóng hẳn Safari rồi mở lại trang.</li></ol>';
    }
    return '<p><b>Cách 1 (nhanh nhất):</b> mở trang bằng <b>Google Chrome</b>, không mở trong Zalo / Messenger / Facebook.</p>' +
      '<p><b>Cách 2:</b> cài giọng tiếng Trung cho điện thoại:</p><ol>' +
      '<li>Vào CH Play, tìm và cài (hoặc cập nhật) <b>Dịch vụ lời nói của Google</b> (Speech Services by Google).</li>' +
      '<li>Mở <b>Cài đặt</b> → gõ tìm <b>"Chuyển văn bản thành giọng nói"</b> (Text-to-speech).</li>' +
      '<li>Ở <b>Công cụ ưu tiên</b>, chọn <b>Dịch vụ lời nói của Google</b> (máy Samsung đang để "Samsung TTS" thì đổi sang Google).</li>' +
      '<li>Bấm ⚙ bên cạnh → <b>Cài đặt dữ liệu giọng nói</b> → <b>Tiếng Trung (Trung Quốc đại lục)</b> → tải về.</li>' +
      '<li>Đóng hẳn Chrome rồi mở lại trang, bấm loa thử.</li></ol>';
  }
  var daCss = false;
  function kgCss() {
    if (daCss) return; daCss = true;
    var st = document.createElement('style');
    st.textContent = '.kg-bao{position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:9000;display:flex;align-items:center;gap:8px;max-width:560px;margin:0 auto;padding:10px 10px 10px 14px;border-radius:16px;background:#3a2e2a;color:#fff;font:500 15px/1.4 "Be Vietnam Pro",sans-serif;box-shadow:0 10px 30px rgba(40,20,10,.35)}.kg-bao span{flex:1}.kg-bao button{min-height:44px;padding:0 12px;border:0;border-radius:12px;background:#f2c46d;color:#3a2e2a;font:inherit;font-weight:700;cursor:pointer}.kg-bao [data-kg-tat]{width:44px;padding:0;background:rgba(255,255,255,.14);color:#fff}' +
      '.kg-nen{position:fixed;inset:0;z-index:9001;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(40,24,16,.5)}.kg-hop{width:min(480px,100%);max-height:88vh;overflow:auto;padding:18px 20px;border-radius:20px;background:#fffdf8;color:#3a2e2a;font:500 16px/1.5 "Be Vietnam Pro",sans-serif;box-shadow:0 24px 60px rgba(40,20,10,.35)}.kg-hop h2{margin:0 0 8px;font-size:20px}.kg-hop p{margin:8px 0}.kg-hop ol{margin:6px 0 8px;padding-left:22px}.kg-hop li{margin:6px 0}.kg-phu{font-size:14.5px;color:#65564e}.kg-nut{display:flex;gap:10px;margin-top:14px}.kg-nut .btn{flex:1;min-height:46px}';
    document.head.appendChild(st);
  }
  function moHuongDan() {
    kgCss();
    var cu = document.getElementById('kgHop');
    if (cu) cu.remove();
    var h = document.createElement('div');
    h.id = 'kgHop'; h.className = 'kg-nen'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-modal', 'true'); h.setAttribute('aria-labelledby', 'kgTieuDe');
    h.innerHTML = '<div class="kg-hop"><h2 id="kgTieuDe">Bật giọng đọc tiếng Trung</h2>' +
      '<p>Điện thoại của em chưa có giọng đọc tiếng Trung nên bấm loa không ra tiếng. Làm theo các bước dưới đây một lần là nghe được:</p>' +
      huongDanHtml() + '<p class="kg-phu">Trong lúc chưa cài được, các câu "Nghe → chọn" có nút <b>Không nghe được? Xem pinyin</b> để em vẫn làm được bài.</p>' +
      '<div class="kg-nut"><button type="button" class="btn btn-primary" data-kg-thu>🔊 Thử lại</button><button type="button" class="btn btn-outline" data-kg-dong>Đóng</button></div></div>';
    document.body.appendChild(h);
    h.addEventListener('click', function (e) {
      if (e.target === h || e.target.closest('[data-kg-dong]')) h.remove();
      else if (e.target.closest('[data-kg-thu]')) { kgTam = false; try { localStorage.removeItem(KG_KEY); } catch (er) { /* bo qua */ } h.remove(); window.DocZh.doc('你好', { m: 'tu' }); }
    });
    var n = h.querySelector('[data-kg-dong]'); if (n) n.focus();
  }
  function baoKhongNghe() {
    if (daBao || bat() || !document.body) return;
    daBao = true;
    if (window.BaoLoi) window.BaoLoi.ghi('tieng', 'Em thấy dòng “chưa nghe được tiếng Trung”', 'giọng đọc');
    kgCss();
    var b = document.createElement('div');
    b.className = 'kg-bao'; b.setAttribute('role', 'status');
    b.innerHTML = '<span>🔇 Điện thoại chưa có giọng đọc tiếng Trung nên chưa nghe được.</span><button type="button" data-kg-mo>Cách bật</button><button type="button" data-kg-tat aria-label="Đóng">✕</button>';
    document.body.appendChild(b);
    b.addEventListener('click', function (e) {
      if (e.target.closest('[data-kg-mo]')) { b.remove(); moHuongDan(); }
      else if (e.target.closest('[data-kg-tat]')) b.remove();
    });
    setTimeout(function () { if (b.parentNode) b.remove(); }, 20000);
    try { document.dispatchEvent(new CustomEvent('hyv:khong-nghe')); } catch (e) { /* bo qua */ }
  }

  /* ---------- toc do giong doc tieng Trung (2026-11-16, co giao: "giong doc mau nhanh qua, hoi kho nghe") ----------
     3 muc, luu localStorage hyv_toc_doc (dung chung moi trang): cham / vua (mac dinh) / nhanh (= toc do cu).
     Cac trang dat rate ~0.85–0.9 nhu cu; o day nhan theo ty le (giu nguyen cho nao co y doc cham hon). */
  var TOC_KEY = 'hyv_toc_doc';
  var TOC = { cham: { r: 0.6, ten: 'Chậm', ic: '🐢' }, vua: { r: 0.75, ten: 'Vừa', ic: '🐢' }, nhanh: { r: 0.9, ten: 'Nhanh', ic: '🐇' } };
  var TOC_THU_TU = ['cham', 'vua', 'nhanh'];
  function tocDo() { try { var v = localStorage.getItem(TOC_KEY); return TOC[v] ? v : 'vua'; } catch (e) { return 'vua'; } }
  function heSo() { return TOC[tocDo()].r / 0.9; }
  function chinhToc(u) {
    if (!u || u._hyvToc) return;
    u._hyvToc = 1;
    if (u._hyvTocX > 0) { u.rate = Math.max(0.3, Math.min(1.6, Math.round(0.9 * u._hyvTocX * 100) / 100)); return; }
    var r = typeof u.rate === 'number' && u.rate > 0 ? u.rate : 1;
    u.rate = Math.max(0.4, Math.min(1.2, Math.round(r * heSo() * 100) / 100));
  }
  function hopLe(t) { return !!t && t.length <= 200 && CHU_HOP_LE.test(t); }
  // Cap HSK cua trang bai hoc (doan theo duong dan) — de may chu chinh nhip doc
  var CAP = (function () {
    var m = /\/lessons\/(hsk(\d)|yct)/.exec(location.pathname || '');
    return m ? (m[2] ? 'hsk' + m[2] : 'yct') : '';
  })();
  function laTiengTrung(u) {
    var l = String(u.lang || (u.voice && u.voice.lang) || '').toLowerCase().replace('_', '-');
    if (/^(yue|zh-hk)/.test(l)) return false;
    if (/^(zh|cmn)/.test(l)) return true;
    if (l) return false;
    var t = String(u.text || '').replace(/\s/g, ''), n = (t.match(HAN) || []).length;
    return n > 0 && n * 2 >= t.length;
  }
  function url(it) {
    return '/api/tts?t=' + encodeURIComponent(it.text) + (it.m ? '&m=' + it.m : '') + (it.cap ? '&cap=' + it.cap : '') +
      '&v=' + encodeURIComponent((cfg && cfg.v) || '');
  }

  /* ---------- bo nho nho trong trang (tai truoc) ---------- */
  var blobs = [];
  function blobCua(u) { for (var i = 0; i < blobs.length; i++) if (blobs[i].u === u) return blobs[i].b; return null; }
  function taiTruoc(ds, o) {
    if (!window.fetch || !window.URL || !URL.createObjectURL) return;
    var mc = bat();
    if (!mc && !dungFile()) return;
    o = o || {};
    (ds || []).slice(0, 20).forEach(function (t) {
      t = String(t || '').trim();
      if (!hopLe(t) || (!mc && !dungFile(t))) return;
      var u = mc ? url({ text: t, m: o.m || '', cap: o.cap || CAP }) : fileUrl(t);
      if (blobCua(u)) return;
      fetch(u).then(function (r) { if (!mc && r.status === 404) fileThieu[u] = 1; return r.ok ? r.blob() : null; }).then(function (b) {
        if (!b || blobCua(u)) return;
        blobs.push({ u: u, b: URL.createObjectURL(b) });
        while (blobs.length > 40) { try { URL.revokeObjectURL(blobs.shift().b); } catch (e) { /* bo qua */ } }
      }).catch(function () { /* bo qua */ });
    });
  }

  /* ---------- su kien gia cho SpeechSynthesisUtterance ---------- */
  function phatSuKien(u, type, loi) {
    if (!u) return;
    var ev = null;
    try {
      ev = loi ? new SpeechSynthesisErrorEvent('error', { utterance: u, error: loi, charIndex: 0, elapsedTime: 0 })
        : new SpeechSynthesisEvent(type, { utterance: u, charIndex: 0, elapsedTime: 0 });
    } catch (e) {
      try { ev = new Event(type); } catch (e2) { ev = document.createEvent('Event'); ev.initEvent(type, false, false); }
      if (loi) try { Object.defineProperty(ev, 'error', { value: loi }); } catch (e3) { /* bo qua */ }
    }
    try { u.dispatchEvent(ev); } catch (e) {
      var h = u['on' + type];
      if (typeof h === 'function') try { h.call(u, ev); } catch (e4) { /* bo qua */ }
    }
  }

  /* ---------- phat am thanh may chu, theo hang doi nhu speechSynthesis ---------- */
  // Ham goc cua trinh duyet: tra cuu LUC GOI tren prototype (khong giu ban cu), de ai va SpeechSynthesis.prototype sau nay cung co tac dung
  var PROTO = SS && Object.getPrototypeOf(SS);
  var speak0 = PROTO && PROTO.speak && function () { return PROTO.speak.apply(SS, arguments); };
  var cancel0 = PROTO && PROTO.cancel && function () { return PROTO.cancel.apply(SS, arguments); };
  var am = null, hang = [], dang = null, luot = 0, henCho = 0;
  function loa() { if (!am) { am = new Audio(); am.preload = 'auto'; } return am; }
  function sau() { dang = null; if (hang.length) phat(hang.shift()); }
  function batDau(it) { if (it.daBd) return; it.daBd = true; phatSuKien(it.u, 'start'); if (it.cb.onstart) try { it.cb.onstart(); } catch (e) { /* bo qua */ } }
  function ketThuc(it) { phatSuKien(it.u, 'end'); if (it.cb.onend) try { it.cb.onend(); } catch (e) { /* bo qua */ } }
  function biNgat(it, loi) { phatSuKien(it.u, 'error', loi); if (it.cb.onerror) try { it.cb.onerror({ error: loi }); } catch (e) { /* bo qua */ } }
  // Doc bang giong trinh duyet (du phong): utterance cua trang thi dua lai nguyen ven, khong thi tao moi
  function trinhDuyet(it) {
    if (!SS || !speak0) { baoKhongNghe(); biNgat(it, 'synthesis-unavailable'); return; }
    var u = it.u;
    if (!u) {
      u = new SpeechSynthesisUtterance(it.text);
      u.lang = 'zh-CN'; u.rate = 0.85;
      if (it.toc > 0) u._hyvTocX = it.toc;
      u.onstart = function () { if (it.cb.onstart) it.cb.onstart(); };
      u.onend = function () { if (it.cb.onend) it.cb.onend(); };
      u.onerror = function (e) { if (it.cb.onerror) it.cb.onerror(e); };
    }
    chinhToc(u);
    try { docMay(u); } catch (e) { biNgat(it, 'synthesis-failed'); }
  }
  function thatBai(it) {
    luot++; clearTimeout(henCho);
    try { loa().pause(); } catch (e) { /* bo qua */ }
    hongDen = Date.now() + 60000; // 1 phut toi doc bang giong trinh duyet, khoi cho may chu
    var con = [it].concat(hang); hang = []; dang = null;
    con.forEach(trinhDuyet);
  }
  function phat(it) {
    var a = loa(), so = ++luot;
    dang = it;
    function cu() { return so !== luot; }
    a.onplaying = function () { if (cu()) return; clearTimeout(henCho); if (it.file) try { localStorage.setItem(FILE_OK, '1'); } catch (e) { /* bo qua */ } batDau(it); };
    a.onended = function () { if (cu()) return; clearTimeout(henCho); if (!it.daBd) batDau(it); ketThuc(it); sau(); };
    a.onerror = function () { if (cu()) return; if (it.file) fileHong(it); else thatBai(it); };
    clearTimeout(henCho);
    henCho = setTimeout(function () { if (!cu() && !it.daBd) { if (it.file) fileHong(it); else thatBai(it); } }, it.file && !batBuocFile() ? 3000 : 8000);
    try {
      a.src = it.file ? blobCua(fileUrl(it.text)) || fileUrl(it.text) : blobCua(url(it)) || url(it);
      var tx = it.toc || (it.u && it.u._hyvTocX) || 0;
      try { a.playbackRate = tx > 0 ? Math.max(0.5, Math.min(1.6, tx)) : Math.max(0.6, Math.min(1, heSo())); } catch (e) { /* bo qua */ }
      var p = HTMLMediaElement.prototype.play.call(a); // luc goi, khong giu ban cu
      if (p && p.catch) p.catch(function (err) { if (cu() || (err && err.name === 'AbortError')) return; if (it.file) fileHong(it); else thatBai(it); });
    } catch (e) { if (it.file) fileHong(it); else thatBai(it); }
  }
  // file tao san khong co / khong phat duoc: bao cho hoc sinh, cau sau van thu file
  function fileHong(it) {
    luot++; clearTimeout(henCho);
    fileThieu[fileUrl(it.text)] = 1;
    try { loa().pause(); } catch (e) { /* bo qua */ }
    // may co giong Trung (iPhone): khong co file -> doc bang giong may, khong bao loi
    if (!khongGiong() && SS && speak0) { dang = null; trinhDuyet(it); sau(); return; }
    try { localStorage.removeItem(FILE_OK); } catch (e) { /* bo qua */ }
    baoKhongNghe(); biNgat(it, 'synthesis-failed'); sau();
  }
  function xepHang(it) { if (dang) hang.push(it); else phat(it); }
  // Dung am thanh may chu (cau dang doc bao 'interrupted', cau dang cho bao 'canceled')
  function dungMayChu() {
    if (!dang && !hang.length) return;
    var cu = dang, cho = hang;
    luot++; clearTimeout(henCho); dang = null; hang = [];
    try { if (am) am.pause(); } catch (e) { /* bo qua */ }
    if (cu) biNgat(cu, 'interrupted');
    cho.forEach(function (it) { biNgat(it, 'canceled'); });
  }
  /* ---------- chon giong doc ---------- */
  var GIONG_KEY = 'hyv_giong_doc', xaHong = 0;
  function ngonNgu(v) { return String(v.lang || '').toLowerCase().replace('_', '-'); }
  // Giong Quan thoai tren may (bo tieng Quang Dong va giong dia phuong zh-CN-liaoning / shaanxi… vi day sai phat am)
  function dsGiong() {
    var ds = [];
    try { ds = Array.prototype.slice.call(SS.getVoices() || []); } catch (e) { return []; }
    ds = ds.filter(function (v) { return /^(zh|cmn)(-(hans|cn|hans-cn|tw|hant|hant-tw|sg))?$/.test(ngonNgu(v)) && !/hong ?kong|cantonese|粤|廣東|香港/i.test(v.name || ''); });
    var chuan = ds.filter(function (v) { return !/tw|hant/.test(ngonNgu(v)); });
    if (chuan.length) ds = chuan; // giong Dai Loan chi dung khi may khong con giong nao khac
    return ds.sort(function (a, b) { return diemGiong(b) - diemGiong(a); });
  }
  // 3 = rat tu nhien, 2 = kha tu nhien, 1 = giong san cua may, 0 = giong may doc / giong dua
  function hangGiong(v) {
    var t = String(v.name || '').toLowerCase();
    if (/natural|neural|premium|enhanced|siri/.test(t)) return 3;
    if (/google/.test(t)) return 2;
    if (/huihui|yaoyao|kangkang|compact|espeak|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/.test(t)) return 0;
    return 1;
  }
  function diemGiong(v) {
    var t = String(v.name || '').toLowerCase();
    return hangGiong(v) * 100 + (/xiaoxiao/.test(t) ? 20 : /yunxi\b/.test(t) ? 10 : 0) + (/yaoyao/.test(t) ? 3 : 0);
  }
  function ma(v) { return String(v.voiceURI || v.name || ''); }
  function xa(v) { return !!v && v.localService === false; }
  function giongChon() { try { return localStorage.getItem(GIONG_KEY) || ''; } catch (e) { return ''; } }
  function giongZh(chiTrongMay) {
    if (!SS) return null;
    var ds = dsGiong(), khoe = !chiTrongMay && navigator.onLine !== false && Date.now() > xaHong, c = giongChon(), i;
    function duoc(v) { return khoe || !xa(v); }
    for (i = 0; i < ds.length; i++) if (c && ma(ds[i]) === c && duoc(ds[i])) return ds[i];
    for (i = 0; i < ds.length; i++) if (duoc(ds[i])) return ds[i];
    return null;
  }

  // Doc 1 utterance tieng Trung bang giong da chon. Giong trong may: doc thang. Giong can mang (Google, Natural):
  // doc qua ban sao de neu hong mang thi doc lai bang giong trong may ma trang khong hay biet.
  var xep = [];
  function boXa(m) { clearTimeout(m.hen); var i = xep.indexOf(m); if (i >= 0) xep.splice(i, 1); }
  function chiaDoan(t, v) {
    // Giong Google cua Chrome tu ngat sau khoang 15 giay: cau dai thi cat o dau cau
    if (!/google/i.test(v.name || '') || t.length <= 40) return [t];
    var ra = [], c = '';
    (t.match(/[^，。！？；：、,.!?;\n]+[，。！？；：、,.!?;”’」』\n]*|[，。！？；：、,.!?;\n]+/g) || [t]).forEach(function (x) {
      if (c && c.length + x.length > 40) { ra.push(c); c = ''; }
      c += x;
    });
    if (c) ra.push(c);
    return ra;
  }
  function docMay(u) {
    var v = u._hyvGiong || giongZh();
    if (v) { try { u.voice = v; u.lang = v.lang || 'zh-CN'; } catch (e) { /* bo qua */ } }
    if (!xa(v)) {
      var ranh0 = false;
      try { ranh0 = !SS.speaking && !SS.pending; } catch (e) { /* bo qua */ }
      // chi canh khi nguoi dung vua bam (iPhone chan doc tu dong khong qua cham -> tranh bao nham)
      var vuaBam = !!(navigator.userActivation && navigator.userActivation.isActive);
      if (ranh0 && vuaBam && u.volume !== 0) {
        var daBd = false, hen0 = 0;
        var xong0 = function () { daBd = true; clearTimeout(hen0); };
        try {
          u.addEventListener('start', function () { xong0(); boDanhDau(); });
          u.addEventListener('end', xong0);
          u.addEventListener('error', function (e) { xong0(); if (/language-unavailable|voice-unavailable|synthesis-unavailable/.test((e && e.error) || '')) danhDauKhong(); });
        } catch (e) { /* bo qua */ }
        hen0 = setTimeout(function () { if (!daBd) danhDauKhong(); }, 3500);
      }
      if (!v && khongGiong()) baoKhongNghe();
      return speak0.call(SS, u);
    }
    var doan = chiaDoan(String(u.text), v), m = { hen: 0, bd: false, xong: false, i: 0, giu: [] }, ranh = false;
    try { ranh = !SS.speaking && !SS.pending && !xep.length; } catch (e) { /* bo qua */ }
    function hong(loi) {
      if (m.xong) return;
      if (!m.bd && !u._hyvGiong) {
        // chua doc duoc tieng nao: 5 phut toi dung giong trong may, doc lai cau nay
        m.xong = true; boXa(m); xaHong = Date.now() + 5 * 60000;
        var g = giongZh(true);
        if (g) { try { cancel0.call(SS); u.voice = g; u.lang = g.lang || 'zh-CN'; speak0.call(SS, u); return; } catch (e) { /* bao loi ben duoi */ } }
      }
      m.xong = true; boXa(m); phatSuKien(u, 'error', loi);
    }
    doan.forEach(function (t, i) {
      var b = new SpeechSynthesisUtterance(t);
      b.lang = u.lang; b.voice = v; b.rate = u.rate; b.pitch = u.pitch; b.volume = u.volume;
      b.onstart = function () { clearTimeout(m.hen); if (m.xong || m.bd) return; m.bd = true; phatSuKien(u, 'start'); };
      b.onend = function () { if (m.xong || i < doan.length - 1) return; m.xong = true; boXa(m); phatSuKien(u, 'end'); };
      b.onerror = function (e) {
        var l = (e && e.error) || 'synthesis-failed';
        if (m.xong) return;
        if (/interrupted|canceled|not-allowed/.test(l)) { m.xong = true; boXa(m); phatSuKien(u, 'error', l); } else hong(l);
      };
      m.giu.push(b); // giu tham chieu: Chrome don rac giua chung thi mat su kien
    });
    xep.push(m);
    if (ranh) m.hen = setTimeout(function () { if (!m.bd) hong('network'); }, 4000);
    m.giu.forEach(function (b) { speak0.call(SS, b); });
  }
  if (SS) { try { SS.getVoices(); } catch (e) { /* nap truoc */ } }

  /* ---------- mieng va speechSynthesis ---------- */
  if (SS && speak0 && cancel0) {
    SS.speak = function (u) {
      var t = u && typeof u.text === 'string' ? u.text.trim() : '';
      if (u && t && laTiengTrung(u)) chinhToc(u);
      if (!u || !t || u.volume === 0 || !laTiengTrung(u)) return speak0.apply(SS, arguments);
      if (dungFile(t, { u: u }) && hopLe(t) && !u._hyvGiong) return xepHang({ text: t, m: '', cap: CAP, u: u, cb: {}, file: true });
      if (!bat() || !hopLe(t) || u._hyvGiong) return docMay(u);
      xepHang({ text: t, m: '', cap: CAP, u: u, cb: {} });
    };
    SS.cancel = function () { dungMayChu(); xep.forEach(function (m) { clearTimeout(m.hen); }); return cancel0.apply(SS, arguments); };
    try {
      var moTa = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(SS), 'speaking');
      if (moTa && moTa.get) {
        Object.defineProperty(SS, 'speaking', { configurable: true, get: function () { return !!dang || moTa.get.call(SS); } });
      }
    } catch (e) { /* bo qua */ }
  }
  // iPhone chi cho the <audio> tu phat sau khi da phat 1 lan trong luot cham: "mo khoa" o lan cham dau
  var daMo = false;
  function moKhoa() {
    if (daMo || !(bat() || dungFile())) return;
    daMo = true;
    try {
      var a = loa();
      if (dang) return;
      luot++;
      a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
      var p = HTMLMediaElement.prototype.play.call(a);
      if (p && p.catch) p.catch(function () { /* bo qua */ });
    } catch (e) { /* bo qua */ }
  }
  document.addEventListener('touchend', moKhoa, true);
  document.addEventListener('pointerdown', moKhoa, true);

  window.DocZh = {
    // Doc 1 doan tieng Trung (ngat cau dang doc). Khong bat Azure -> giong trinh duyet nhu cu.
    doc: function (text, o) {
      o = o || {};
      var it = { text: String(text || '').trim(), m: /^(tu|cau|doan)$/.test(o.m || '') ? o.m : '', cap: o.cap || CAP, u: null, toc: o.toc > 0 ? +o.toc : 0,
        cb: { onstart: o.onstart, onend: o.onend, onerror: o.onerror } };
      if (!it.text) return;
      if (SS) { try { SS.cancel(); } catch (e) { /* bo qua */ } } else dungMayChu();
      if (bat() && hopLe(it.text)) xepHang(it);
      else if (dungFile(it.text, it) && hopLe(it.text)) { it.file = true; xepHang(it); }
      else trinhDuyet(it);
    },
    dung: function () { if (SS) SS.cancel(); else dungMayChu(); },
    bat: bat,                                              // true = dang doc bang giong may chu
    dungFile: dungFile,                                    // true = may khong co giong Trung -> doc bang file Edge tao san (tu / cau trong bai)
    coTheNghe: coTheNghe,                                  // false = may khong co giong Trung va may chu khong doc thay
    huongDan: moHuongDan,                                  // mo hop huong dan cai giong doc
    baoKhongNghe: baoKhongNghe,                            // hien thanh bao "chua nghe duoc" (1 lan / trang)
    khoa: function (k) { return bat() ? k + '_mc' : k; },   // khoa localStorage rieng cho "may khong nghe duoc" khi dung giong may chu
    taiTruoc: taiTruoc,
    cauHinh: function () { return cfg; },
    lamMoi: taiCfg,
    moChon: moChon,                                        // mo hop "Chọn giọng đọc"
    dsGiong: dsGiong, giong: giongZh,
    tocDo: tocDo,
    datTocDo: function (v) { if (TOC[v]) { try { localStorage.setItem(TOC_KEY, v); } catch (e) { /* bo qua */ } veNutToc(); } }
  };

  // Nut "🐢 Vừa" canh nut Am thanh / Pinyin: bam de doi Cham -> Vua -> Nhanh, doc thu 1 cau
  function veNutToc() {
    var b = document.getElementById('tocDocToggle');
    if (!b) return;
    var v = tocDo(), m = TOC[v];
    b.innerHTML = '<span aria-hidden="true">' + m.ic + '</span><span class="tt-label">Giọng đọc:</span><span class="toc-ten">' + m.ten + '</span>';
    b.setAttribute('aria-label', 'Tốc độ giọng đọc tiếng Trung: ' + m.ten + '. Bấm để đổi');
    b.title = 'Tốc độ giọng đọc tiếng Trung: ' + m.ten + ' (bấm để đổi Chậm / Vừa / Nhanh)';
  }
  function ganNutToc() {
    var hop = document.querySelector('.top-toggles');
    if (!hop || document.getElementById('tocDocToggle')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'tocDocToggle';
    b.className = 'pinyin-toggle toc-doc-toggle';
    var truoc = document.getElementById('pinyinToggle');
    if (truoc && truoc.parentNode === hop) hop.insertBefore(b, truoc); else hop.appendChild(b);
    veNutToc();
    b.addEventListener('click', function () {
      var v = TOC_THU_TU[(TOC_THU_TU.indexOf(tocDo()) + 1) % TOC_THU_TU.length];
      window.DocZh.datTocDo(v);
      window.DocZh.doc('你好，我们一起学习中文吧。', { m: 'cau' });
    });
  }

  /* ---------- hop "Chọn giọng đọc" (trang chu > Cai dat, Tiem > So tu) ---------- */
  var GIOI = { xiaoxiao: 'nữ', xiaoyi: 'nữ', yunxi: 'nam', yunxia: 'nam trẻ', yunyang: 'nam', yunjian: 'nam', huihui: 'nữ', yaoyao: 'nữ', kangkang: 'nam', tingting: 'nữ', 'ting-ting': 'nữ', google: 'nữ' };
  var HANG = ['nghe như máy', 'có sẵn trong máy', 'khá tự nhiên', 'rất tự nhiên'];
  function tenGiong(v) {
    var t = String(v.name || 'Giọng tiếng Trung'), k = Object.keys(GIOI).filter(function (x) { return new RegExp(x + '(?![a-z])', 'i').test(t); })[0];
    var gon = /google/i.test(t) ? 'Google 普通话' : t.replace(/^Microsoft\s+/i, '').replace(/\s+(Online|Desktop)\b.*$/i, '').replace(/\s+-\s+.*$/, '').replace(/\s*\((?:Enhanced|Premium|Natural)\)/i, '');
    return { ten: gon, gioi: k ? GIOI[k] : '' };
  }
  function thoat(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function moChon() {
    var d = document.getElementById('cgHop');
    if (!d) {
      var st = document.createElement('style');
      st.textContent = '.cg-hop{width:min(460px,calc(100vw - 24px));max-height:86vh;padding:0;border:0;border-radius:20px;background:#fffdf8;color:#3a2e2a;font:500 16px/1.45 "Be Vietnam Pro","Noto Serif SC",sans-serif;box-shadow:0 24px 60px rgba(40,20,10,.35);overflow:auto}.cg-hop::backdrop{background:rgba(40,24,16,.5)}.cg-hop *{box-sizing:border-box}' +
        '.cg-dau{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px 10px 20px;background:#fffdf8}.cg-dau h2{margin:0;font-size:20px;font-weight:700;color:inherit}.cg-hop button{font:inherit;color:inherit;cursor:pointer}.cg-dong{width:44px;height:44px;border:0;border-radius:12px;background:#f3eadc;font-size:20px}' +
        '.cg-than{padding:0 16px 20px}.cg-ds{display:grid;gap:8px;margin:0;padding:0;list-style:none}.cg-ds li{display:flex;border:2px solid #e8dcc8;border-radius:14px;background:#fff;overflow:hidden}.cg-ds li.is-chon{border-color:#b8432a;background:#fff4ee}.cg-chon{flex:1;min-width:0;min-height:58px;padding:8px 12px;border:0;background:none;text-align:left}.cg-chon b{display:block;font-weight:600}.cg-chon small{font-size:13.5px;color:#75655c}.cg-ds .cg-nghe{flex:none;padding:0 12px;white-space:nowrap;border:0;border-left:2px solid #efe5d5;background:none;font-size:14.5px;font-weight:600}.cg-hop button:hover{background-color:#f8efe2}.cg-hop button:focus-visible{outline:3px solid #2f7f74;outline-offset:-3px}' +
        '.cg-than h3{margin:18px 4px 8px;font-size:16px;font-weight:700;color:inherit}.cg-toc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cg-toc button{min-height:46px;border:2px solid #e8dcc8;border-radius:12px;background:#fff;font-weight:600}.cg-toc button[aria-pressed=true]{border-color:#b8432a;background:#fff4ee}.cg-ghi{margin:12px 4px 0;font-size:14.5px;color:#65564e}';
      document.head.appendChild(st);
      d = document.createElement('dialog'); d.id = 'cgHop'; d.className = 'cg-hop'; d.setAttribute('aria-labelledby', 'cgTen');
      document.body.appendChild(d);
      d.addEventListener('click', function (e) {
        if (e.target === d) { d.close(); return; }
        var b = e.target.closest && e.target.closest('button'); if (!b) return;
        e.stopPropagation();
        if (b.hasAttribute('data-dong')) { d.close(); return; }
        if (b.hasAttribute('data-toc')) { window.DocZh.datTocDo(b.getAttribute('data-toc')); veChon(d); thuGiong(null); return; }
        var m = b.getAttribute('data-ma'), v = dsGiong().filter(function (x) { return ma(x) === m; })[0] || null;
        if (b.className === 'cg-chon') { try { if (m) localStorage.setItem(GIONG_KEY, m); else localStorage.removeItem(GIONG_KEY); } catch (er) { /* bo qua */ } xaHong = 0; veChon(d); }
        thuGiong(v);
      });
      d.addEventListener('close', function () { if (SS) SS.cancel(); });
      if (SS && SS.addEventListener) SS.addEventListener('voiceschanged', function () { if (d.open) veChon(d); });
    }
    veChon(d);
    if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
  }
  function thuGiong(v) {
    if (!SS) return;
    SS.cancel();
    var u = new SpeechSynthesisUtterance('你好，我们一起学习中文吧。');
    u.lang = 'zh-CN'; u.rate = 0.9; if (v) u._hyvGiong = v;
    SS.speak(u);
  }
  function veChon(d) {
    var ds = SS ? dsGiong() : [], c = giongChon(), co = ds.some(function (v) { return ma(v) === c; }), hay = ds[0], cuon = d.scrollTop;
    var f = document.activeElement && d.contains(document.activeElement) ? document.activeElement.getAttribute('data-f') : '';
    function dong(m, ten, phu, chon, i) {
      return '<li' + (chon ? ' class="is-chon"' : '') + '><button type="button" class="cg-chon" data-f="c' + i + '" data-ma="' + thoat(m) + '" aria-pressed="' + chon + '"><b>' + thoat(ten) + (chon ? ' ✓' : '') + '</b><small>' + thoat(phu) + '</small></button>' +
        '<button type="button" class="cg-nghe" data-f="n' + i + '" data-ma="' + thoat(m) + '" aria-label="Nghe thử ' + thoat(ten) + '">▶ Nghe thử</button></li>';
    }
    var h = '<div class="cg-dau"><h2 id="cgTen">Chọn giọng đọc</h2><button type="button" class="cg-dong" data-dong aria-label="Đóng">✕</button></div><div class="cg-than">';
    if (!ds.length) h += '<p class="cg-ghi">Máy này chưa có giọng đọc tiếng Trung. Em thử mở trang bằng Chrome hoặc Microsoft Edge nhé.</p>';
    else {
      var tuDongFile = hangGiong(hay) < 3;
      h += '<ul class="cg-ds">' + dong('', 'Tự động', tuDongFile ? 'Dùng Giọng Hi Hán (giống trang bài học trên điện thoại)' : 'Dùng giọng hay nhất trên máy này: ' + tenGiong(hay).ten, !co && c !== HIHAN, 0) +
        dong(HIHAN, 'Giọng Hi Hán', 'Giọng nữ · rất tự nhiên · giống nhau trên mọi máy, cần có mạng', c === HIHAN, 'h') + ds.map(function (v, i) {
        var t = tenGiong(v);
        return dong(ma(v), t.ten, [t.gioi && 'Giọng ' + t.gioi, HANG[hangGiong(v)], xa(v) ? 'cần có mạng' : ''].filter(Boolean).join(' · '), ma(v) === c, i + 1);
      }).join('') + '</ul>';
      if (hangGiong(hay) < 3 && /windows/i.test(navigator.userAgent) && !/edg\//i.test(navigator.userAgent)) h += '<p class="cg-ghi">Muốn giọng giống người thật hơn: mở trang này bằng <b>Microsoft Edge</b>, rồi vào lại đây để chọn.</p>';
      if (bat()) h += '<p class="cg-ghi">Web đang dùng giọng chung của trang, nên giọng chọn ở đây chỉ dùng khi mất kết nối.</p>';
    }
    h += '<h3>Tốc độ đọc</h3><div class="cg-toc">' + TOC_THU_TU.map(function (k) { return '<button type="button" data-f="t' + k + '" data-toc="' + k + '" aria-pressed="' + (tocDo() === k) + '">' + TOC[k].ten + '</button>'; }).join('') + '</div><p class="cg-ghi">Lựa chọn được nhớ trên máy này và dùng cho cả trang web.</p></div>';
    d.innerHTML = h; d.scrollTop = cuon;
    if (f) { var b = d.querySelector('[data-f="' + f + '"]'); if (b) b.focus(); }
  }
  function ganNutChon() {
    var b = document.getElementById('navGiongDoc');
    if (b) b.addEventListener('click', function (e) { e.preventDefault(); moChon(); });
  }
  function ganNut() { ganNutToc(); ganNutChon(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ganNut);
  else ganNut();
})();
