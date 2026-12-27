/* Lướt Hán ngữ 刷一刷 (/luot) — dòng thẻ dọc như TikTok, vuốt lên là thẻ mới, không bao giờ hết.
   · Thẻ lấy từ máy chủ (luot.js): GET /api/luot?n=8&da=<id đã có>&truoc=<loại thẻ cuối> — đăng nhập thì theo bài em học
     (baiOnCua + lịch ôn), khách thì gửi cấp + bài đã mở trên máy (hyv_cap_hoc / hyv_last_lesson / hyv_visited_lessons).
   · Còn 3 thẻ là xin đợt mới. Thẻ đã xem trong phiên không lặp lại (máy chủ chỉ dùng lại thẻ cũ khi hết thẻ mới).
   · ❤️ lưu từ vào Sổ từ (SoTu — so-tu.js: lưu trên máy, đăng nhập thì đồng bộ). Đố / Nhớ–Quên ghi vào lịch ôn qua NhoTu (nho-tu.js).
   · Đúng 5 câu (đố nhanh + "Nhớ") = 1 ⭐ qua POST /api/stars/game { n: 1, tro: 'luot' } (chỉ khi đăng nhập; trần ngày ở máy chủ).
   · Giọng đọc: DocZh (doc-zh.js). Chỉ tự đọc khi em đã chạm vào trang (luật tự phát của trình duyệt) và chưa tắt "Đọc từ"
     (khoá chung hyv_am_doc_tu của Sân chơi — nút 🔊 trên thanh đầu trang).
   · Đếm "Hôm nay: N thẻ" trên máy (hyv_luot_ngay, ngày giờ VN). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var FEED = $('#ltFeed'), DEM = $('#ltDem'), TB = $('#ltTb'), NUT_AM = $('#ltAm');
  var K_AM = 'hyv_am_doc_tu', K_NGAY = 'hyv_luot_ngay', K_SAO = 'hyv_luot_sao';
  var DOT = 8, DA_MAX = 300, CAU_MOT_SAO = 5;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var GIAM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var S = {
    the: [],          // du lieu cac the da ve (theo thu tu)
    ids: [],          // id the da nhan (gui lai may chu)
    dangLay: false, loiLay: false,
    hienTai: -1,
    daCham: false,    // em da cham vao trang -> duoc phat tieng
    dangNhap: false, cap: '', tenCap: '', soBai: 0, batDau: false,
    dungDem: 0,       // so cau dung chua doi sao
    daXemHomNay: null,
    khoaCuon: 0, cuonDon: 0
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function docJ(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function ghiJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* che do rieng tu */ } }
  function auth() { var a = docJ('hyv_auth'); return a && a.token ? a : null; }
  function vnNgay() { return new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); }
  function linkDangNhap() { return '/?ve=' + encodeURIComponent('/luot') + '#dang-nhap'; }

  /* ───────────── thong bao nho ───────────── */
  var tbHen = 0;
  function bao(html, vang) {
    TB.innerHTML = html;
    TB.className = 'lt-tb is-hien' + (vang ? ' is-vang' : '');
    clearTimeout(tbHen);
    tbHen = setTimeout(function () { TB.className = 'lt-tb'; }, 3200);
  }

  /* ───────────── giong doc ───────────── */
  function amBat() { try { return localStorage.getItem(K_AM) !== '0'; } catch (e) { return true; } }
  function veNutAm() {
    var on = amBat();
    NUT_AM.setAttribute('aria-pressed', on ? 'true' : 'false');
    NUT_AM.setAttribute('aria-label', on ? 'Tắt giọng đọc' : 'Bật giọng đọc');
    NUT_AM.classList.toggle('is-tat', !on);
  }
  NUT_AM.addEventListener('click', function () {
    try { localStorage.setItem(K_AM, amBat() ? '0' : '1'); } catch (e) { /* bo qua */ }
    veNutAm();
    if (!amBat()) dungDoc();
    bao(amBat() ? '🔊 Đã bật giọng đọc' : '🔇 Đã tắt giọng đọc — em vẫn bấm 🔊 trên thẻ để nghe');
  });
  function doc(zh, cham, ep) {
    if (!zh || (!amBat() && !ep)) return;
    if (window.DocZh) window.DocZh.doc(zh, { m: zh.length > 6 ? 'cau' : 'tu', cap: S.cap, toc: cham ? 0.6 : 0 });
  }
  function dungDoc() { try { if (window.DocZh) window.DocZh.dung(); } catch (e) { /* bo qua */ } }
  function moTieng() { S.daCham = true; }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, moTieng, { capture: true, passive: true }); });

  /* ───────────── dem hom nay ───────────── */
  function ngayNay() {
    var x = docJ(K_NGAY);
    if (!x || x.d !== vnNgay()) x = { d: vnNgay(), n: 0, ids: {} };
    if (!x.ids) x.ids = {};
    return x;
  }
  function veDem() {
    var n = ngayNay().n;
    DEM.innerHTML = 'Hôm nay: <b>' + n + '</b> thẻ';
  }
  function demThe(t) {
    var x = ngayNay();
    if (x.ids[t.id]) return;
    x.ids[t.id] = 1; x.n++;
    // giu toi da 400 id trong ngay
    var ks = Object.keys(x.ids);
    if (ks.length > 400) delete x.ids[ks[0]];
    ghiJ(K_NGAY, x);
    veDem();
    if (x.n === 10 || x.n === 30 || x.n === 60 || x.n === 100) {
      DEM.classList.remove('is-nay'); void DEM.offsetWidth; DEM.classList.add('is-nay');
      bao('🔥 Hôm nay em đã lướt <b>' + x.n + '</b> thẻ!', true);
    }
  }

  /* ───────────── sao: 5 cau dung = 1 sao ───────────── */
  function docSao() { var x = docJ(K_SAO); return x && x.d === vnNgay() ? x : { d: vnNgay(), dung: 0, sao: 0 }; }
  function veSao() {
    var x = docSao(), con = CAU_MOT_SAO - (x.dung % CAU_MOT_SAO);
    var thanh = $('#ltSaoThanh'), chu = $('#ltSaoChu');
    if (thanh) thanh.style.width = ((x.dung % CAU_MOT_SAO) / CAU_MOT_SAO * 100) + '%';
    if (chu) chu.textContent = 'Còn ' + con + ' câu đúng nữa' + (x.sao ? ' · hôm nay +' + x.sao + ' ⭐' : '');
  }
  function cauDung() {
    var x = docSao();
    x.dung++;
    ghiJ(K_SAO, x);
    veSao();
    if (x.dung % CAU_MOT_SAO) return;
    var a = auth();
    if (!a) {
      if (x.dung === CAU_MOT_SAO) bao('⭐ Đúng 5 câu rồi! <a href="' + linkDangNhap() + '">Đăng nhập</a> để nhận sao nhé.', true);
      return;
    }
    fetch('/api/stars/game', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token },
      body: JSON.stringify({ n: 1, tro: 'luot' })
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      if (d.gameAwarded > 0) {
        var y = docSao(); y.sao += d.gameAwarded; ghiJ(K_SAO, y); veSao();
        bao('⭐ +' + d.gameAwarded + ' sao — đúng 5 câu liền tay!', true);
        if (window.hwStarRefresh) window.hwStarRefresh();
      } else if (d.gameCap && d.gameToday >= d.gameCap) bao('Hôm nay em đã nhận đủ sao trò chơi — vẫn lướt tiếp để nhớ từ nhé!');
    }).catch(function () { /* mat mang: bo qua */ });
  }

  /* ───────────── luu tu (So tu) ───────────── */
  function tuCuaThe(t) {
    if (t.k === 'chu') return { zh: t.c, py: t.p, vn: t.nghia, hv: t.hv };
    if (t.k === 'tu' || t.k === 'do' || t.k === 'on') return { zh: t.zh, py: t.py, vn: t.vn, hv: t.hv };
    return null;
  }
  function daLuu(t) { var v = tuCuaThe(t); return !!(v && window.SoTu && window.SoTu.co(v.zh)); }
  function luuTu(i) {
    var t = S.the[i], v = tuCuaThe(t);
    if (!v || !window.SoTu) return;
    var them = window.SoTu.bat(v, t.u || '');
    var el = FEED.querySelector('.lt-the[data-i="' + i + '"] .lt-tim');
    if (el) {
      el.classList.toggle('is-on', them);
      el.setAttribute('aria-pressed', them ? 'true' : 'false');
      if (them && !GIAM) { el.classList.remove('is-no'); void el.offsetWidth; el.classList.add('is-no'); }
    }
    if (!them) { bao('Đã bỏ <b lang="zh-CN">' + esc(v.zh) + '</b> khỏi Sổ từ'); return; }
    bao(auth() ? '❤️ Đã lưu <b lang="zh-CN">' + esc(v.zh) + '</b> vào Sổ từ · <a href="/so-tu">Xem sổ</a>'
      : '❤️ Đã lưu <b lang="zh-CN">' + esc(v.zh) + '</b> trên máy này · <a href="' + linkDangNhap() + '">Đăng nhập để lưu vào Sổ từ</a>');
  }
  // ghi ket qua vao lich on (nho-tu.js)
  function ghiOn(t, ok) {
    if (!window.NhoTu || !t.zh) return;
    try { window.NhoTu.ghi({ zh: t.zh, py: t.py, vn: t.vn, hv: t.hv, url: t.u, on: 1 }, ok); } catch (e) { /* bo qua */ }
  }

  /* ───────────── chia se ───────────── */
  function chiaSe(i) {
    var t = S.the[i], url = location.origin + '/luot';
    var chu = t && (t.zh || t.c) ? 'Em đang học chữ 「' + (t.zh || t.c) + '」 trên Hi Hán — lướt cùng nhé!' : 'Lướt Hán ngữ cùng Hi Hán 喜汉!';
    if (navigator.share) {
      navigator.share({ title: 'Lướt Hán ngữ · Hi Hán', text: chu, url: url }).catch(function () { /* em huy */ });
      return;
    }
    var xong = function () { bao('🔗 Đã chép link — dán gửi bạn nhé!'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(chu + ' ' + url).then(xong, function () { bao('Link: ' + esc(url)); });
    else bao('Link: ' + esc(url));
  }

  /* ───────────── ve the ───────────── */
  var NHAN = {
    tu: '📖 Từ mới', do: '⚡ Đố nhanh', nhai: '🗣️ Nhại câu', chu: '✍️ Chuyện chữ Hán', on: '🔁 Em có nhớ không?',
    video: '🎬 Video shadowing', meo: '💡 Mẹo ngữ pháp', gioi: '👋 Lướt Hán ngữ'
  };
  var IC = {
    tim: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>',
    loa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/><path class="s" d="M15.5 8.5c1.2 1 1.8 2.2 1.8 3.5s-.6 2.5-1.8 3.5M18 6c2 1.7 3 3.7 3 6s-1 4.3-3 6"/></svg>',
    chia: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13v5.5c0 .8.7 1.5 1.5 1.5h11c.8 0 1.5-.7 1.5-1.5V13"/></svg>',
    rua: '🐢'
  };
  function zh(s, cls) { return '<span lang="zh-CN" class="zh ' + (cls || '') + '">' + esc(s) + '</span>'; }
  function coTu(t) { return !!tuCuaThe(t); }
  function coDoc(t) { return t.k !== 'video' && t.k !== 'gioi'; }

  function ray(t, i) {
    var h = '<div class="lt-ray">';
    if (coTu(t)) {
      var on = daLuu(t);
      h += '<button type="button" class="lt-ray-nut lt-tim' + (on ? ' is-on' : '') + '" data-lam="luu" aria-pressed="' + on + '" aria-label="Lưu vào Sổ từ">' + IC.tim + '<small>Lưu</small></button>';
    }
    if (coDoc(t)) h += '<button type="button" class="lt-ray-nut" data-lam="nghe" aria-label="Nghe đọc">' + IC.loa + '<small>Nghe</small></button>';
    h += '<button type="button" class="lt-ray-nut" data-lam="chia" aria-label="Chia sẻ">' + IC.chia + '<small>Chia sẻ</small></button>';
    return h + '</div>';
  }
  function chan(t) {
    return t.nguon ? '<p class="lt-chan"><span aria-hidden="true">📚</span> ' + esc(t.nguon) + '</p>' : '';
  }
  function pyVn(py, vn) {
    return (py ? '<p class="lt-py">' + esc(py) + '</p>' : '') + (vn ? '<p class="lt-vn">' + esc(vn) + '</p>' : '');
  }
  function coChu(s) { var n = String(s || '').replace(/[^㐀-鿿]/g, '').length; return n <= 1 ? 'is-1' : n === 2 ? 'is-2' : n === 3 ? 'is-3' : 'is-4'; }

  function noiDung(t) {
    var h = '';
    if (t.k === 'gioi') {
      h += '<div class="lt-gioi-logo" aria-hidden="true">' + zh('刷') + '</div>' +
        '<h1 class="lt-gioi-ten">Lướt Hán ngữ</h1>' +
        '<p class="lt-gioi-mo">' + esc(t.mo) + '</p>' +
        '<ul class="lt-gioi-ds"><li>📖 Từ mới</li><li>⚡ Đố nhanh</li><li>🗣️ Nhại câu</li><li>✍️ Chuyện chữ</li><li>🔁 Nhớ không?</li><li>🎬 Video</li></ul>' +
        '<button type="button" class="lt-nut lt-nut-to" data-lam="batdau">Vuốt lên để bắt đầu <span aria-hidden="true">↑</span></button>' +
        (t.khach ? '<p class="lt-gioi-dn"><a href="' + linkDangNhap() + '">Đăng nhập</a> để thẻ theo đúng bài em học, lưu Sổ từ và nhận ⭐</p>' : '');
      return h;
    }
    if (t.k === 'tu') {
      h += t.hinh ? '<figure class="lt-anh"><img src="' + esc(t.hinh.src) + '" alt="" loading="lazy"' + (t.hinh.w ? ' width="' + t.hinh.w + '" height="' + t.hinh.h + '"' : '') + '></figure>'
        : t.em ? '<div class="lt-em" aria-hidden="true">' + esc(t.em) + '</div>' : '';
      h += '<button type="button" class="lt-lat" data-lam="lat" aria-expanded="false">' +
        '<span class="lt-lat-py">' + esc(t.py) + '</span>' + zh(t.zh, 'lt-to ' + coChu(t.zh)) +
        '<span class="lt-lat-goi">Chạm để xem nghĩa</span>' +
        '<span class="lt-lat-sau"><span class="lt-vn">' + esc(t.vn) + '</span>' +
        (t.hv || t.pos ? '<span class="lt-phu">' + esc([t.hv ? 'Hán Việt: ' + t.hv : '', t.pos].filter(Boolean).join(' · ')) + '</span>' : '') + '</span>' +
        '</button>';
      if (t.vd) h += '<div class="lt-vd lt-an-dau"><button type="button" class="lt-vd-loa" data-lam="docvd" aria-label="Nghe câu ví dụ">' + IC.loa + '</button><div>' + zh(t.vd.zh, 'lt-vd-zh') + pyVn(t.vd.py, t.vd.vn) + '</div></div>';
      return h;
    }
    if (t.k === 'do') {
      h += '<p class="lt-hoi">Từ này nghĩa là gì?</p>' + zh(t.zh, 'lt-to ' + coChu(t.zh)) +
        '<p class="lt-py lt-an-dau">' + esc(t.py) + '</p>' +
        '<div class="lt-lua" role="group" aria-label="Chọn nghĩa">';
      t.lua.forEach(function (x, j) {
        h += '<button type="button" class="lt-lua-nut" data-lam="chon" data-j="' + j + '"><b>' + (j + 1) + '</b><span>' + esc(x) + '</span></button>';
      });
      return h + '</div><p class="lt-kq" aria-live="polite"></p>';
    }
    if (t.k === 'nhai') {
      h += '<p class="lt-hoi">Nghe rồi đọc theo thật to nhé</p>' +
        '<div class="lt-cau">' + zh(t.zh, 'lt-cau-zh') + '<p class="lt-py">' + esc(t.py) + '</p><p class="lt-vn">' + esc(t.vn) + '</p></div>' +
        '<div class="lt-hang-nut">' +
        '<button type="button" class="lt-nut" data-lam="nghe">' + IC.loa + ' Nghe</button>' +
        '<button type="button" class="lt-nut" data-lam="cham"><span aria-hidden="true">' + IC.rua + '</span> Nghe chậm</button>' +
        '</div>' +
        (SR ? '<button type="button" class="lt-nut lt-nut-to lt-nut-mic" data-lam="mic"><span aria-hidden="true">🎤</span> <span class="lt-mic-chu">Đọc cho máy nghe</span></button>' +
          '<p class="lt-nghe-duoc" aria-live="polite" hidden></p>' +
          '<button type="button" class="lt-link" data-lam="xongnhai">Không dùng micro · Em đọc rồi ✓</button>'
          : '<button type="button" class="lt-nut lt-nut-to" data-lam="xongnhai">Em đọc theo rồi · Xong ✓</button>') +
        '<p class="lt-kq" aria-live="polite"></p>';
      return h;
    }
    if (t.k === 'chu') {
      h += '<div class="lt-o-chu" aria-hidden="false">' + zh(t.c, 'lt-chu-to') + '</div>' +
        '<p class="lt-chu-doc">' + (t.p ? '<b>' + esc(t.p) + '</b>' : '') + (t.hv ? ' · Hán Việt <b>' + esc(t.hv) + '</b>' : '') + (t.nghia ? ' · ' + esc(t.nghia) : '') + '</p>' +
        '<dl class="lt-chu-bang">' +
        (t.bo ? '<div><dt>Bộ thủ</dt><dd>' + esc(t.bo) + '</dd></div>' : '') +
        (t.loai ? '<div><dt>Cấu tạo</dt><dd>' + esc(t.loai) + '</dd></div>' : '') +
        (t.net ? '<div><dt>Số nét</dt><dd>' + t.net + ' nét</dd></div>' : '') +
        (t.thuTu ? '<div class="lt-chu-viet"><dt>Viết</dt><dd>' + esc(t.thuTu) + '</dd></div>' : '') +
        '</dl>' +
        (t.meo ? '<p class="lt-meo-chu"><b>Mẹo nhớ</b> ' + esc(t.meo) + '</p>' : '') +
        (t.giong ? '<p class="lt-phu lt-chu-giong">Dễ nhầm: ' + esc(t.giong) + '</p>' : '') +
        (t.tu ? '<p class="lt-phu">Trong từ: ' + zh(t.tu.zh) + ' ' + esc(t.tu.py) + ' — ' + esc(t.tu.vn) + '</p>' : '');
      return h;
    }
    if (t.k === 'on') {
      h += '<p class="lt-hoi">' + (t.tuLich ? 'Đến hạn ôn rồi — em có nhớ từ này không?' : 'Em có nhớ từ này không?') + '</p>' +
        zh(t.zh, 'lt-to ' + coChu(t.zh)) +
        '<div class="lt-an-dau lt-on-dap">' + pyVn(t.py, t.vn) + (t.hv ? '<p class="lt-phu">Hán Việt: ' + esc(t.hv) + '</p>' : '') + '</div>' +
        '<div class="lt-hang-nut lt-on-nut">' +
        '<button type="button" class="lt-nut lt-nut-quen" data-lam="quen">🤔 Quên rồi</button>' +
        '<button type="button" class="lt-nut lt-nut-nho" data-lam="nho">😊 Nhớ</button>' +
        '</div><p class="lt-kq" aria-live="polite"></p>';
      return h;
    }
    if (t.k === 'video') {
      h += '<a class="lt-video" href="/shadowing#' + encodeURIComponent(t.ma) + '">' +
        // anh bia tu ve (CSP cua trang khong cho tai anh i.ytimg.com): ten video bang chu Han tren nen theo loai
        '<span class="lt-video-anh lt-vp-' + esc(t.lk) + '"><span class="lt-video-poster" aria-hidden="true">' + zh(t.zh) + '</span>' +
        '<span class="lt-video-phat" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span></span>' +
        '<span class="lt-video-loai">' + esc(t.loai) + (t.cap ? ' · ' + esc(t.cap) : '') + '</span>' +
        zh(t.zh, 'lt-video-zh') + (t.vi ? '<span class="lt-video-vi">' + esc(t.vi) + '</span>' : '') +
        '<span class="lt-video-mo">Xem &amp; đọc theo ' + (t.so ? t.so + ' câu ' : '') + '▶</span></a>' +
        (t.kenh ? '<p class="lt-phu">Kênh: ' + esc(t.kenh) + '</p>' : '');
      return h;
    }
    if (t.k === 'meo') {
      h += '<h2 class="lt-meo-ten">' + esc(t.ten) + '</h2>';
      if (t.cauTruc && t.cauTruc.length) h += '<div class="lt-cau-truc">' + t.cauTruc.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>';
      if (t.giai) h += '<p class="lt-meo-giai">' + esc(t.giai) + '</p>';
      if (t.vd) h += '<div class="lt-vd"><button type="button" class="lt-vd-loa" data-lam="nghe" aria-label="Nghe câu ví dụ">' + IC.loa + '</button><div>' + zh(t.vd.zh, 'lt-vd-zh') + pyVn(t.vd.py, t.vd.vn) + '</div></div>';
      if (t.loi) h += '<div class="lt-loi"><p><span class="lt-sai">✗</span> ' + zh(t.loi.sai) + '</p><p><span class="lt-dung">✓</span> ' + zh(t.loi.dung) + '</p></div>';
      return h;
    }
    return h;
  }
  function veThe(t, i) {
    var el = document.createElement('article');
    el.className = 'lt-the lt-k-' + t.k;
    el.setAttribute('data-i', i);
    el.setAttribute('aria-roledescription', 'thẻ');
    el.setAttribute('aria-label', (NHAN[t.k] || 'Thẻ').replace(/^\S+\s/, ''));
    el.innerHTML = '<div class="lt-the-nen" aria-hidden="true"></div>' +
      '<div class="lt-the-trong"><span class="lt-nhan">' + NHAN[t.k] + '</span>' + noiDung(t) + chan(t) + '</div>' +
      (t.k === 'gioi' ? '' : ray(t, i)) +
      (i === 0 || (i === 1 && S.the[0] && S.the[0].k === 'gioi') ? '<p class="lt-goi-y" aria-hidden="true"><span>↑</span> Vuốt lên</p>' : '');
    return el;
  }
  function themThe(ds) {
    var frag = document.createDocumentFragment();
    ds.forEach(function (t) {
      var i = S.the.length;
      S.the.push(t);
      if (t.id) { S.ids.push(t.id); if (S.ids.length > DA_MAX) S.ids.shift(); }
      var el = veThe(t, i);
      khoiPhuc(el, t);
      frag.appendChild(el);
      if (io) io.observe(el);
    });
    var cho = FEED.querySelector('.lt-cho, .lt-loi-mang');
    if (cho) cho.remove();
    FEED.appendChild(frag);
  }

  /* ───────────── lay the tu may chu ───────────── */
  function thamSoKhach() {
    var p = '';
    var cap = (docJ('hyv_cap_hoc') || {}).lv || (docJ('hyv_last_lesson') || {}).levelId || '';
    var last = String((docJ('hyv_last_lesson') || {}).url || '');
    var mo = Object.keys(docJ('hyv_visited_lessons') || {}).concat(Object.keys(docJ('hyv_lesson_scores') || {}));
    var bai = [];
    function them(u) {
      u = String(u || '').split('?')[0].split('#')[0];
      if (!/^\/lessons\/[a-z0-9-]+(\.html)?$/.test(u)) return;
      if (!/\.html$/.test(u)) u += '.html';
      if (bai.indexOf(u) < 0) bai.push(u);
    }
    them(last);
    mo.reverse().forEach(them);
    if (cap) p += '&cap=' + encodeURIComponent(cap);
    if (bai.length) p += '&bai=' + encodeURIComponent(bai.slice(0, 12).join(','));
    return p;
  }
  // tu den han on tren may (hyv_srs) — may chu gop voi lich on cua tai khoan
  function tuDenHan() {
    var srs = docJ('hyv_srs') || {}, nay = vnNgay();
    return Object.keys(srs).filter(function (k) { var e = srs[k]; return e && e.due && e.due <= nay && (e.box || 0) >= 1 && k.length <= 12; })
      .sort(function (a, b) { return srs[a].due < srs[b].due ? -1 : 1; }).slice(0, 20);
  }
  function layThem() {
    if (S.dangLay) return;
    S.dangLay = true;
    var a = auth(), cuoi = S.the[S.the.length - 1];
    var url = '/api/luot?n=' + DOT + '&da=' + encodeURIComponent(S.ids.join(',')) + (cuoi && cuoi.k !== 'gioi' ? '&truoc=' + cuoi.k : '');
    if (!a) url += thamSoKhach();
    var on = tuDenHan();
    if (on.length) url += '&on=' + encodeURIComponent(on.join(','));
    var h = {};
    if (a) h.Authorization = 'Bearer ' + a.token;
    return fetch(url, { headers: h }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (d) {
      S.loiLay = false;
      var dau = !S.the.length;
      S.dangNhap = !!d.dangNhap; S.cap = d.cap || S.cap; S.tenCap = d.tenCap || S.tenCap; S.soBai = d.soBai || S.soBai; S.batDau = !!d.batDau;
      if (dau) {
        var mo = S.batDau ? 'Em chưa học bài nào nên thẻ lấy từ Bài 1' + (S.tenCap ? ' ' + S.tenCap : '') + '. Học thêm bài là thẻ đổi theo em!'
          : 'Thẻ lấy từ ' + S.soBai + ' bài em đang học' + (S.tenCap ? ' · ' + S.tenCap : '') + '. Vuốt mãi không hết!';
        var ng = $('#ltNguon'); if (ng) ng.textContent = mo;
        themThe([{ k: 'gioi', mo: mo, khach: !S.dangNhap }]);
      }
      themThe(d.the || []);
    }).catch(function () {
      S.loiLay = true;
      if (!FEED.querySelector('.lt-loi-mang')) {
        var p = document.createElement('div');
        p.className = 'lt-loi-mang';
        p.innerHTML = '<p>Mất kết nối mạng — em kiểm tra wifi/4G nhé.</p><button type="button" class="lt-nut" data-lam="thulai">Thử lại</button>';
        FEED.appendChild(p);
      }
    }).then(function () { S.dangLay = false; });
  }

  /* ───────────── the dang xem ───────────── */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (ds) {
      ds.forEach(function (e) {
        if (!e.isIntersecting || e.intersectionRatio < 0.6) return;
        vaoThe(+e.target.getAttribute('data-i'));
      });
    }, { root: FEED, threshold: [0.6] });
  }
  // Giu trang nhe khi luot lau: the cach the dang xem > GIU_SAU thi bo noi dung (giu khung cao 100% de vi tri cuon khong doi);
  // em vuot nguoc lai gan toi thi ve lai (trang thai da tra loi cua the cu khong giu — chap nhan duoc).
  var GIU_SAU = 8;
  function donThe(i) {
    var bo = FEED.querySelectorAll('.lt-the:not(.lt-rong)');
    Array.prototype.forEach.call(bo, function (el) {
      var j = +el.getAttribute('data-i');
      if (j < i - GIU_SAU || j > i + GIU_SAU + 6) { el.innerHTML = ''; el.classList.add('lt-rong'); }
    });
    for (var k = Math.max(0, i - 2); k <= i + 2; k++) {
      var cu = theEl(k);
      if (!cu || !cu.classList.contains('lt-rong') || !S.the[k]) continue;
      var moi = veThe(S.the[k], k);
      khoiPhuc(moi, S.the[k]);
      if (io) { io.unobserve(cu); io.observe(moi); }
      cu.parentNode.replaceChild(moi, cu);
    }
  }
  // the ve lai: hien lai ket qua em da lam (khong cho lam lai / khong cong sao lan 2)
  function khoiPhuc(el, t) {
    if (t.k === 'do' && t.daChon != null) {
      el.classList.add(t.daChon === t.dap ? 'is-dung' : 'is-sai');
      Array.prototype.forEach.call(el.querySelectorAll('.lt-lua-nut'), function (b, k) {
        b.disabled = true;
        if (k === t.dap) b.classList.add('is-dung'); else if (k === t.daChon) b.classList.add('is-sai');
      });
    } else if (t.k === 'on' && t.daChon != null) {
      el.classList.add('is-mo', t.daChon ? 'is-dung' : 'is-sai');
      Array.prototype.forEach.call(el.querySelectorAll('.lt-on-nut .lt-nut'), function (b) { b.disabled = true; });
    } else if (t.k === 'nhai' && t.xong) {
      el.classList.add('is-dung');
      Array.prototype.forEach.call(el.querySelectorAll('[data-lam="xongnhai"], [data-lam="mic"]'), function (b) { b.disabled = true; });
    }
  }
  function vaoThe(i) {
    if (i === S.hienTai || !S.the[i]) return;
    donThe(i);
    if (S.hienTai !== i) tatMic();
    S.hienTai = i;
    var t = S.the[i];
    Array.prototype.forEach.call(FEED.querySelectorAll('.lt-the.is-dang'), function (x) { x.classList.remove('is-dang'); });
    var el = FEED.querySelector('.lt-the[data-i="' + i + '"]');
    if (el) el.classList.add('is-dang');
    dungDoc();
    if (t.k !== 'gioi') demThe(t);
    if (i >= 2) FEED.classList.add('da-luot'); // da biet vuot: an goi y "Vuot len"
    if (S.the.length - i <= 3) layThem();
    // tu doc khi vao the (chi sau lan cham dau tien)
    if (S.daCham) {
      if (t.k === 'tu') setTimeout(function () { if (S.hienTai === i) doc(t.zh); }, 350);
      else if (t.k === 'nhai') setTimeout(function () { if (S.hienTai === i) doc(t.zh); }, 450);
    }
  }
  function theEl(i) { return FEED.querySelector('.lt-the[data-i="' + i + '"]'); }
  function toiThe(i) {
    var el = theEl(Math.max(0, Math.min(S.the.length - 1, i)));
    if (!el) return;
    FEED.scrollTo({ top: el.offsetTop, behavior: GIAM ? 'auto' : 'smooth' });
  }
  function hienTaiTheoCuon() {
    var h = FEED.clientHeight || 1;
    return Math.round(FEED.scrollTop / h);
  }

  /* ───────────── thao tac tren the ───────────── */
  function lat(el, i) {
    var b = el.querySelector('.lt-lat');
    if (!b || b.classList.contains('is-lat')) return;
    b.classList.add('is-lat');
    b.setAttribute('aria-expanded', 'true');
    el.classList.add('is-mo');
    doc(S.the[i].zh);
  }
  function chon(el, i, j) {
    var t = S.the[i];
    if (t.daChon != null) return;
    t.daChon = j;
    var ok = j === t.dap;
    Array.prototype.forEach.call(el.querySelectorAll('.lt-lua-nut'), function (b, k) {
      b.disabled = true;
      if (k === t.dap) b.classList.add('is-dung');
      else if (k === j) b.classList.add('is-sai');
    });
    el.classList.add('is-mo');
    var kq = el.querySelector('.lt-kq');
    if (kq) kq.innerHTML = ok ? '🎉 Đúng rồi!' : 'Chưa đúng — <b>' + esc(t.zh) + '</b> là “' + esc(t.vn) + '”. Mai em gặp lại từ này nhé.';
    el.classList.add(ok ? 'is-dung' : 'is-sai');
    ghiOn(t, ok);
    doc(t.zh);
    if (ok) cauDung();
  }
  function nhoQuen(el, i, nho) {
    var t = S.the[i];
    if (t.daChon != null) return;
    t.daChon = nho ? 1 : 0;
    el.classList.add('is-mo', nho ? 'is-dung' : 'is-sai');
    Array.prototype.forEach.call(el.querySelectorAll('.lt-on-nut .lt-nut'), function (b) { b.disabled = true; });
    var kq = el.querySelector('.lt-kq');
    if (kq) kq.textContent = nho ? 'Giỏi quá! Từ này lên một bậc trong lịch ôn.' : 'Không sao — em xem lại nghĩa, mai Hi Hán hỏi lại nhé.';
    ghiOn(t, nho);
    doc(t.zh);
    if (nho) cauDung();
  }
  /* ───────────── 🎤 doc theo: trinh duyet nhan giong (zh-CN), so tung chu voi cau goc (giong rpCompare cua app.js) ───────────── */
  var SR_DAT = 70; // >= 70% so chu khop = dat
  function sachZh(x) { return String(x || '').replace(/[^\u3400-\u9fff]/g, ''); }
  function soSanh(goc, nghe) {
    var a = sachZh(goc), b = sachZh(nghe), n = a.length, m = b.length, i, j, dp = [];
    if (!n) return { diem: 0, trung: [] };
    for (i = 0; i <= n; i++) { dp.push([]); for (j = 0; j <= m; j++) dp[i].push(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    var trung = [], du = Math.max(0, m - dp[0][0]);
    for (i = 0; i < n; i++) trung.push(false);
    i = 0; j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { trung[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return { diem: Math.max(0, Math.min(100, Math.round(100 * dp[0][0] / (n + du * 0.5)))), trung: trung, chu: a };
  }
  function tatMic() { if (S.mic) { var r = S.mic; S.mic = null; try { r.abort(); } catch (e) { /* bo qua */ } } }
  function batMicThe(el, i) {
    var t = S.the[i], nut = el.querySelector('[data-lam="mic"]'), nd = el.querySelector('.lt-nghe-duoc'), kq = el.querySelector('.lt-kq');
    if (S.mic) { try { S.mic.stop(); } catch (e) { /* bo qua */ } return; } // bam lan 2 = doc xong
    var rec;
    try { rec = new SR(); } catch (e) { if (kq) kq.textContent = 'Máy này chưa nghe được giọng — em bấm "Em đọc rồi" nhé.'; return; }
    dungDoc();
    rec.lang = 'zh-CN'; rec.continuous = false; rec.interimResults = true; rec.maxAlternatives = 1;
    var fin = '', tam = '', loi = '';
    rec.onresult = function (e) {
      tam = '';
      for (var k = e.resultIndex; k < e.results.length; k++) { if (e.results[k].isFinal) fin += e.results[k][0].transcript; else tam += e.results[k][0].transcript; }
      if (nd) { nd.hidden = false; nd.innerHTML = '👂 <span class="zh" lang="zh-CN">' + esc(fin + tam) + '</span>'; }
    };
    rec.onerror = function (e) {
      var l = e && e.error;
      loi = l === 'not-allowed' || l === 'service-not-allowed' ? 'Chưa có quyền dùng micro — cho phép micro rồi thử lại, hoặc bấm "Em đọc rồi".'
        : l === 'network' ? 'Không kết nối được dịch vụ nhận giọng — em thử lại nhé.' : l === 'aborted' ? '' : 'Máy chưa nghe thấy em — bấm 🎤 rồi đọc to, rõ hơn nhé.';
    };
    rec.onend = function () {
      if (S.mic !== rec) return; // da huy (vuot sang the khac)
      S.mic = null;
      el.classList.remove('dang-nghe');
      if (nut) nut.querySelector('.lt-mic-chu').textContent = 'Đọc lại cho máy nghe';
      var noi = (fin || tam).trim();
      if (!noi) { if (kq) kq.textContent = loi || 'Máy chưa nghe thấy em — bấm 🎤 thử lại nhé.'; return; }
      var c = soSanh(t.zh, noi), h = '';
      c.chu.split('').forEach(function (ch, k) { h += '<span class="' + (c.trung[k] ? 'lt-c-dung' : 'lt-c-sai') + '">' + esc(ch) + '</span>'; });
      if (nd) { nd.hidden = false; nd.innerHTML = '<span class="zh lt-so-chu" lang="zh-CN">' + h + '</span> <b class="lt-diem-noi">' + c.diem + '%</b>'; }
      if (c.diem >= SR_DAT) {
        if (!t.xong) { cauDung(); xongNhai(el, i, c.diem >= 90 ? '🌟 Chuẩn quá!' : '👏 Đọc tốt lắm!'); }
      } else if (kq) kq.textContent = 'Chữ đỏ máy chưa nghe rõ — nghe lại rồi đọc thêm lần nữa nhé (cần ' + SR_DAT + '%).';
    };
    try { rec.start(); } catch (e) { if (kq) kq.textContent = 'Không bật được micro — em thử lại nhé.'; return; }
    S.mic = rec;
    el.classList.add('dang-nghe');
    if (nut) nut.querySelector('.lt-mic-chu').textContent = 'Đang nghe… đọc xong bấm lại';
    if (nd) { nd.hidden = false; nd.textContent = '👂 Em đọc đi…'; }
    if (kq) kq.textContent = '';
  }
  function xongNhai(el, i, loiKhen) {
    var t = S.the[i];
    if (t.xong) return;
    t.xong = true;
    el.classList.add('is-dung');
    var b = el.querySelector('[data-lam="xongnhai"]');
    if (b) { b.disabled = true; b.textContent = loiKhen || '👏 Giỏi lắm!'; }
    var m = el.querySelector('[data-lam="mic"]');
    if (m && loiKhen) { m.disabled = true; m.querySelector('.lt-mic-chu').textContent = loiKhen; if (b) b.hidden = true; }
    var kq = el.querySelector('.lt-kq');
    if (kq) kq.textContent = 'Vuốt lên để sang thẻ tiếp nhé.';
  }

  FEED.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lam]');
    if (!b) return;
    var el = b.closest('.lt-the'), i = el ? +el.getAttribute('data-i') : -1, t = S.the[i];
    var lam = b.getAttribute('data-lam');
    if (lam === 'thulai') { var p = FEED.querySelector('.lt-loi-mang'); if (p) p.remove(); layThem(); return; }
    if (!t) return;
    if (lam === 'batdau') { toiThe(i + 1); return; }
    if (lam === 'lat') { lat(el, i); return; }
    if (lam === 'chon') { chon(el, i, +b.getAttribute('data-j')); return; }
    if (lam === 'nho' || lam === 'quen') { nhoQuen(el, i, lam === 'nho'); return; }
    if (lam === 'xongnhai') { xongNhai(el, i); return; }
    if (lam === 'mic') { batMicThe(el, i); return; }
    if (lam === 'luu') { luuTu(i); return; }
    if (lam === 'chia') { chiaSe(i); return; }
    if (lam === 'cham') { doc(t.zh, true, true); return; }
    if (lam === 'docvd') { if (t.vd) doc(t.vd.zh, false, true); return; }
    if (lam === 'nghe') {
      var z = t.k === 'chu' ? (t.tu && t.tu.zh) || t.c : t.k === 'meo' ? t.vd && t.vd.zh : t.zh;
      doc(z, false, true);
    }
  });
  // cham dup vao the = tha tim (giong TikTok)
  var chamTruoc = { t: 0, x: 0, y: 0 }, vuaTimLuc = 0;
  function timBay(el, x, y) {
    if (GIAM) return;
    var r = el.getBoundingClientRect(), h = document.createElement('span');
    h.className = 'lt-tim-bay'; h.setAttribute('aria-hidden', 'true');
    h.style.left = (x - r.left) + 'px'; h.style.top = (y - r.top) + 'px';
    h.style.setProperty('--xoay', (Math.random() * 30 - 15).toFixed(0) + 'deg');
    h.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>';
    el.appendChild(h);
    setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 900);
  }
  function chamDup(e, x, y) {
    if (e.target.closest('button, a, input')) return;
    var el = e.target.closest('.lt-the');
    if (!el || Date.now() - vuaTimLuc < 400) return;
    vuaTimLuc = Date.now();
    var i = +el.getAttribute('data-i');
    if (!coTu(S.the[i])) return;
    timBay(el, x, y);
    if (!daLuu(S.the[i])) luuTu(i);
  }
  FEED.addEventListener('pointerup', function (e) {
    if (e.pointerType === 'mouse') return; // chuot: dung dblclick
    var bay = Date.now(), gan = Math.abs(e.clientX - chamTruoc.x) < 40 && Math.abs(e.clientY - chamTruoc.y) < 40;
    if (bay - chamTruoc.t < 320 && gan) { chamTruoc.t = 0; chamDup(e, e.clientX, e.clientY); return; }
    chamTruoc = { t: bay, x: e.clientX, y: e.clientY };
  });
  FEED.addEventListener('dblclick', function (e) { chamDup(e, e.clientX, e.clientY); });

  /* ───────────── phim / lan chuot ───────────── */
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
    var i = S.hienTai < 0 ? hienTaiTheoCuon() : S.hienTai, el = theEl(i), t = S.the[i];
    var k = e.key;
    if (k === 'ArrowDown' || k === 'PageDown' || k === 'j') { e.preventDefault(); toiThe(i + 1); return; }
    if (k === 'ArrowUp' || k === 'PageUp' || k === 'k') { e.preventDefault(); toiThe(i - 1); return; }
    if (!t || !el) return;
    if (k === ' ' || k === 'Enter') {
      if (tag === 'BUTTON' || tag === 'A') return;
      e.preventDefault();
      if (t.k === 'tu') lat(el, i);
      else if (t.k === 'gioi') toiThe(i + 1);
      else if (t.k === 'nhai') xongNhai(el, i);
      else toiThe(i + 1);
      return;
    }
    if (/^[123]$/.test(k) && t.k === 'do' && +k <= t.lua.length) { chon(el, i, +k - 1); return; }
    if (t.k === 'on' && (k === '1' || k === '2')) { nhoQuen(el, i, k === '2'); return; }
    if (k === 'l' || k === 'L') { if (coTu(t)) luuTu(i); return; }
    if (k === 'n' || k === 'N') { var z = t.k === 'chu' ? t.c : t.k === 'meo' ? t.vd && t.vd.zh : t.zh; doc(z, false, true); }
  });
  // Lan chuot / touchpad: moi lan lan = dung 1 the (khong truot qua nhieu the)
  FEED.addEventListener('wheel', function (e) {
    if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    e.preventDefault();
    var bay = Date.now();
    if (bay < S.khoaCuon) return;
    S.cuonDon += e.deltaY;
    if (Math.abs(S.cuonDon) < 30) return;
    var i = S.hienTai < 0 ? hienTaiTheoCuon() : S.hienTai;
    toiThe(i + (S.cuonDon > 0 ? 1 : -1));
    S.cuonDon = 0;
    S.khoaCuon = bay + (GIAM ? 250 : 650);
  }, { passive: false });
  // khong co IntersectionObserver: doan the dang xem theo vi tri cuon
  if (!io) FEED.addEventListener('scroll', function () { vaoThe(hienTaiTheoCuon()); }, { passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) dungDoc(); });

  if (window.SoTu && window.SoTu.nghe) window.SoTu.nghe(function () {
    Array.prototype.forEach.call(FEED.querySelectorAll('.lt-the'), function (el) {
      var t = S.the[+el.getAttribute('data-i')], b = el.querySelector('.lt-tim');
      if (b && t) { var on = daLuu(t); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    });
  });

  /* ───────────── quay lai dung cho cu (vd xem video /shadowing roi bam Back) ───────────── */
  // Luu dong the + the dang xem vao sessionStorage khi roi trang; quay lai (Back / nut "← Lướt Hán ngữ" o /shadowing)
  // thi ve lai y nguyen, cuon toi dung the. Trang con nguyen trong bo nho dem (bfcache) thi khong can lam gi.
  var K_LUU = 'hyv_luot_luu', LUU_MS = 45 * 60 * 1000;
  function luuPhien(veLai) {
    if (!S.the.length || S.the.length > 400) return;
    try {
      sessionStorage.setItem(K_LUU, JSON.stringify({
        at: Date.now(), veLai: !!veLai, tok: (auth() || {}).token || '', the: S.the, ids: S.ids, i: Math.max(0, S.hienTai),
        m: { dangNhap: S.dangNhap, cap: S.cap, tenCap: S.tenCap, soBai: S.soBai, batDau: S.batDau }
      }));
    } catch (e) { /* day bo nho / che do rieng tu: bo qua */ }
  }
  FEED.addEventListener('click', function (e) {
    var a = e.target.closest('a.lt-video');
    if (!a) return;
    luuPhien(true);
    try { sessionStorage.setItem('hyv_sh_tu_luot', a.hash); } catch (er) { /* bo qua */ } // shadowing.js doi nut ← thanh "Lướt Hán ngữ"
  }, true);
  var diVideo = false;
  FEED.addEventListener('click', function (e) { if (e.target.closest('a.lt-video')) diVideo = true; }, true);
  window.addEventListener('pagehide', function () { luuPhien(diVideo); });
  window.addEventListener('pageshow', function () { diVideo = false; });
  function layPhien() {
    var x = null;
    try { x = JSON.parse(sessionStorage.getItem(K_LUU) || 'null'); sessionStorage.removeItem(K_LUU); } catch (e) { x = null; }
    if (!x || !x.the || !x.the.length || Date.now() - x.at > LUU_MS || x.tok !== ((auth() || {}).token || '')) return null;
    var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    var quay = nav.type === 'back_forward' || x.veLai; // trang web khong gui Referer nen dua vao co veLai (vua mo video tu Luot)
    return quay ? x : null;
  }
  function khoiPhucPhien(x) {
    S.dangNhap = !!x.m.dangNhap; S.cap = x.m.cap || ''; S.tenCap = x.m.tenCap || ''; S.soBai = x.m.soBai || 0; S.batDau = !!x.m.batDau;
    var g = x.the[0] && x.the[0].k === 'gioi' ? x.the[0].mo : '';
    if (g) { var ng = $('#ltNguon'); if (ng) ng.textContent = g; }
    themThe(x.the);
    S.ids = x.ids || S.ids;
    if (x.i >= 2) FEED.classList.add('da-luot');
    var dich = Math.min(x.i, S.the.length - 1), emCuon = false;
    // Chieu cao khung the con doi trong vai tram ms dau (thanh tren, font, thanh dia chi dien thoai) -> canh lai vai lan,
    // dung ngay khi em tu cham / cuon
    // tat "hut the" (scroll-snap) trong luc canh: trinh duyet hay hut ve the cu khi chieu cao khung doi
    FEED.style.scrollSnapType = 'none';
    function batHut() { FEED.style.scrollSnapType = ''; }
    function canh() {
      var el = theEl(dich);
      if (!el || emCuon) return;
      FEED.style.scrollBehavior = 'auto';
      FEED.scrollTop = el.offsetTop;
      FEED.style.scrollBehavior = '';
    }
    ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(function (ev) { window.addEventListener(ev, function () { if (!emCuon) { emCuon = true; batHut(); } }, { once: true, passive: true }); });
    canh();
    vaoThe(dich);
    [60, 200, 500, 1000, 1800].forEach(function (ms) { setTimeout(canh, ms); });
    setTimeout(function () { canh(); batHut(); }, 2200);
    window.addEventListener('load', canh);
    if (window.ResizeObserver) { var ro = new ResizeObserver(canh); ro.observe(FEED); setTimeout(function () { ro.disconnect(); }, 2500); }
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) { try { sessionStorage.removeItem(K_LUU); } catch (er) { /* bo qua */ } } });

  veNutAm();
  veDem();
  veSao();
  var phien = layPhien();
  if (phien) khoiPhucPhien(phien); else layThem();
})();
