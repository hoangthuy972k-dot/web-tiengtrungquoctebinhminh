/* 🔔 Thông báo trên điện thoại (Web Push) — phía học sinh. Máy chủ: thong-bao.js.
   - Thẻ cài đặt trên /khoa-hoc (ô #khThongBao, dạng gọn: bấm để mở) và mục "Bật thông báo" ở thanh bên trang chủ (mở hộp).
   - Trạng thái: chưa đăng nhập · máy chủ tắt · mở trong Zalo/Facebook · iPhone chưa cài app (iOS 16.4+ và phải thêm vào
     màn hình chính) · trình duyệt không hỗ trợ · đã chặn thông báo · chưa bật (nút "Bật thông báo") · đang bật (bật/tắt từng loại, "Tắt hết").
   - Chỉ xin quyền khi em BẤM nút (iPhone bắt buộc vậy). Tuỳ chọn lưu trên máy chủ theo tài khoản. */
(function () {
  'use strict';
  var ua = navigator.userAgent || '';
  var iOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var laApp = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var trongApp = /Zalo|FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\//i.test(ua);
  var LOAI = [
    ['bai', '📚 Bài tập mới', 'Khi cô giao bài tập về nhà.'],
    ['cham', '✅ Bài đã chấm', 'Khi cô chấm bài, nhắn làm lại hoặc trả lời câu em hỏi.'],
    ['nhac', '🌙 Nhắc học buổi tối', 'Chỉ khi hôm đó em chưa học gì (đang có chuỗi từ 3 ngày thì nhắc giữ chuỗi lúc 20:45) · sáng thứ Hai có tổng kết tuần.'],
    ['tu', '📖 3 từ vựng mỗi ngày', 'Từ trong các bài em đang học.']
  ];
  var dsO = []; // cac o dang hien the (trang khoa-hoc + hop o trang chu)

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  // fetch hong (mat wifi/4G, may chu khong toi duoc): bao loi de hieu thay vi "Failed to fetch" / "Load failed"
  function loiMang(e) {
    if (e && e.name === 'AbortError') throw e;
    var x = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); x.mang = true; throw x;
  }
  function goi(method, url, body) {
    var a = auth(), h = {};
    if (a) h.Authorization = 'Bearer ' + a.token;
    if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined }).catch(loiMang).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại sau nhé.'); e.status = r.status; throw e; }
        return d;
      });
    });
  }
  function khoaTuChuoi(s) { // base64url -> Uint8Array
    var p = '='.repeat((4 - (s.length % 4)) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/'));
    var out = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  }
  function cungKhoa(buf, u8) {
    if (!buf) return true; // trinh duyet khong cho xem -> coi nhu khop
    var a = new Uint8Array(buf);
    if (a.length !== u8.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== u8[i]) return false;
    return true;
  }
  function dau(endpoint) { // sha256 (16 ky tu dau) — giong may chu, de biet may nay da bat chua
    if (!window.crypto || !crypto.subtle || !window.TextEncoder) return Promise.resolve('');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint)).then(function (h) {
      return Array.prototype.map.call(new Uint8Array(h), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').slice(0, 16);
    });
  }
  function dangKySw() {
    return navigator.serviceWorker.register('/sw.js').then(function () { return navigator.serviceWorker.ready; });
  }
  function xinQuyen() { // Safari cu dung callback
    return new Promise(function (ok) {
      var p = Notification.requestPermission(function (r) { ok(r); });
      if (p && p.then) p.then(ok, function () { ok(Notification.permission); });
    });
  }

  /* ───────── trạng thái ───────── */
  var S = { tt: 'dang-xem', cfg: null, sub: null, loi: '', ban: false };
  function moiTruong() {
    if (!auth()) return 'khach';
    if (trongApp) return 'trong-app';
    if (iOS && !laApp) return 'ios-chua-cai';
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return iOS ? 'ios-cu' : 'khong-ho-tro';
    if (Notification.permission === 'denied') return 'bi-chan';
    return 'ok';
  }
  function xem() {
    var mt = moiTruong();
    if (mt !== 'ok') { S.tt = mt; veHet(); return Promise.resolve(); }
    return goi('GET', '/api/push/cua-em').then(function (cfg) {
      S.cfg = cfg;
      if (!cfg.bat) { S.tt = 'may-chu-tat'; return; }
      return dangKySw().then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
        S.sub = sub;
        if (!sub || Notification.permission !== 'granted') { S.tt = 'tat'; return; }
        return dau(sub.endpoint).then(function (h) {
          var co = (cfg.may || []).some(function (m) { return m.dau === h; });
          S.tt = co ? 'bat' : 'tat';
        });
      });
    }).catch(function (e) {
      if (e && e.status === 401) S.tt = 'khach';
      else { S.tt = 'loi'; S.loi = (e && e.message) || 'Không mở được cài đặt thông báo.'; }
    }).then(veHet);
  }

  function bat() {
    if (S.ban) return;
    S.ban = true; S.loi = ''; veHet();
    // xin quyen NGAY trong lan bam (iPhone bat buoc)
    xinQuyen().then(function (q) {
      if (q !== 'granted') { S.tt = q === 'denied' ? 'bi-chan' : 'tat'; if (q !== 'denied') S.loi = 'Em chưa cho phép thông báo. Bấm lại và chọn “Cho phép” nhé.'; return; }
      var khoa = khoaTuChuoi(S.cfg.khoa);
      return dangKySw().then(function (reg) {
        return reg.pushManager.getSubscription().then(function (cu) {
          if (cu && !cungKhoa(cu.options && cu.options.applicationServerKey, khoa)) return cu.unsubscribe().then(function () { return null; });
          return cu;
        }).then(function (cu) {
          return cu || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: khoa });
        });
      }).then(function (sub) {
        S.sub = sub;
        return goi('POST', '/api/push/dangky', { sub: sub.toJSON() });
      }).then(function (r) {
        S.cfg.pref = r.pref;
        S.cfg.may = (S.cfg.may || []).concat([{ dau: r.dau }]);
        S.tt = 'bat';
      });
    }).catch(function (e) {
      S.loi = (e && e.message && /[À-ỹ]/.test(e.message)) ? e.message : 'Chưa bật được thông báo trên máy này. Em thử lại sau nhé.';
    }).then(function () { S.ban = false; veHet(); });
  }

  function doiLoai(loai, gt) {
    var body = {}; body[loai] = gt;
    S.cfg.pref[loai] = gt; veHet();
    goi('POST', '/api/push/tuy-chon', body).then(function (r) { S.cfg.pref = r.pref; }).catch(function (e) {
      S.cfg.pref[loai] = !gt; S.loi = e.message;
    }).then(veHet);
  }

  function tatHet() {
    if (S.ban) return;
    S.ban = true; S.loi = ''; veHet();
    goi('POST', '/api/push/huy', { tatHet: true }).then(function () {
      var sub = S.sub; S.sub = null; S.cfg.may = []; S.cfg.pref = { bai: false, cham: false, nhac: false };
      S.tt = 'tat';
      if (sub) return sub.unsubscribe().catch(function () { /* bo qua */ });
    }).catch(function (e) { S.loi = e.message; }).then(function () { S.ban = false; veHet(); });
  }

  // Xem thu: nho MAY CHU gui 1 tin that (kiem tra ca duong di qua may chu push); loi thi hien tin mau ngay tren may
  function xemThuTaiCho() {
    return dangKySw().then(function (reg) {
      return reg.showNotification('🔔 Hi Hán 喜汉', { body: 'Thông báo hiện như thế này đó. 加油！', icon: '/images/app/icon-192.png', badge: '/images/app/badge-96.png', tag: 'xem-thu', data: { url: '/khoa-hoc' } });
    });
  }
  function xemThu() {
    S.loi = ''; S.thu = 'Đang gửi thử…'; veHet();
    goi('POST', '/api/push/thu').then(function (r) {
      S.thu = r.ok ? '📨 Máy chủ đã gửi tới ' + r.ok + '/' + r.may + ' máy của em — vài giây nữa thông báo sẽ hiện.' : '';
      if (!r.ok) { S.loi = 'Máy chủ chưa gửi tới được máy này — em bấm "Tắt hết" rồi bật lại thông báo nhé.'; }
    }).catch(function (e) {
      S.thu = '';
      S.loi = e.message;
      return xemThuTaiCho().catch(function () { /* bo qua */ });
    }).then(veHet);
  }

  /* ───────── vẽ ───────── */
  function tomTat() {
    return {
      'dang-xem': 'đang kiểm tra…', khach: 'đăng nhập để bật', 'trong-app': 'mở bằng trình duyệt để bật', 'ios-chua-cai': 'cài app để bật',
      'ios-cu': 'cần iOS 16.4+', 'khong-ho-tro': 'trình duyệt chưa hỗ trợ', 'bi-chan': 'đang bị chặn', 'may-chu-tat': 'tạm tắt',
      tat: 'chưa bật — bấm để bật', bat: 'đang bật ✓', loi: 'có lỗi'
    }[S.tt] || '';
  }
  function noiDung() {
    var t = S.tt, h = '';
    var gioiThieu = '<p class="tb-gt">Báo khi cô giao bài mới, khi bài được chấm, nhắc học buổi tối và gửi <b>3 từ vựng mỗi ngày</b>. Tối đa <b>3 tin mỗi ngày</b> (không tính tin từ vựng), không báo từ 21:30 đến 6:30.</p>';
    if (t === 'dang-xem') h = '<p class="tb-gt">Đang kiểm tra…</p>';
    else if (t === 'khach') h = gioiThieu + '<p>Em đăng nhập trước rồi bật thông báo nhé.</p><a class="tb-nut is-chinh" href="' + linkDangNhap() + '">Đăng nhập</a>';
    else if (t === 'may-chu-tat') h = '<p>Thông báo đang tạm tắt trên máy chủ. Em quay lại sau nhé.</p>';
    else if (t === 'trong-app') h = gioiThieu + '<p>Em đang mở web trong <b>Zalo / Facebook</b> nên chưa bật được.</p><ol>' +
      '<li>Bấm dấu <b>⋯</b> (góc trên bên phải).</li><li>Chọn <b>' + (iOS ? 'Mở bằng Safari' : 'Mở bằng trình duyệt / Chrome') + '</b>.</li><li>Vào lại mục <b>🔔 Thông báo</b>.</li></ol>';
    else if (t === 'ios-chua-cai') h = gioiThieu + '<p>Trên iPhone, thông báo chỉ chạy khi em <b>đã cài Hi Hán lên màn hình chính</b> (cần iOS 16.4 trở lên):</p><ol>' +
      '<li>Mở web bằng <b>Safari</b>, bấm <b>Chia sẻ</b> <span class="cai-app-ic" aria-hidden="true">⬆</span> → <b>Thêm vào MH chính</b>.</li>' +
      '<li>Mở <b>Hi Hán</b> từ biểu tượng trên màn hình chính.</li><li>Vào lại mục <b>🔔 Thông báo</b>, bấm <b>Bật thông báo</b>.</li></ol>' +
      (window.HyvCaiApp ? '<button type="button" class="tb-nut" data-tb="cai">📲 Xem cách cài app</button>' : '');
    else if (t === 'ios-cu') h = '<p>iPhone của em cần <b>iOS 16.4 trở lên</b> mới nhận được thông báo.</p><p class="tb-gt">Vào <b>Cài đặt → Cài đặt chung → Cập nhật phần mềm</b>.</p>';
    else if (t === 'khong-ho-tro') h = '<p>Trình duyệt này chưa hỗ trợ thông báo. Em thử mở web bằng <b>Chrome</b> nhé.</p>';
    else if (t === 'bi-chan') h = '<p>Em đã <b>chặn</b> thông báo của Hi Hán. Để bật lại:</p><ul>' +
      (iOS ? '<li>Mở <b>Cài đặt</b> của iPhone → <b>Thông báo</b> → <b>Hi Hán</b> → bật <b>Cho phép thông báo</b>.</li>'
        : laApp ? '<li>Giữ biểu tượng <b>Hi Hán</b> → <b>Thông tin ứng dụng</b> → <b>Thông báo</b> → <b>Cho phép</b>.</li>'
          : '<li>Bấm biểu tượng <b>ổ khóa</b> / <b>⋮</b> cạnh địa chỉ web → <b>Quyền</b> (Cài đặt trang web) → <b>Thông báo</b> → <b>Cho phép</b>.</li>') +
      '<li>Rồi <b>tải lại trang</b> này.</li></ul><button type="button" class="tb-nut" data-tb="tai-lai">🔄 Tải lại</button>';
    else if (t === 'tat') h = gioiThieu + '<button type="button" class="tb-nut is-chinh" data-tb="bat"' + (S.ban ? ' disabled' : '') + '>' + (S.ban ? 'Đang bật…' : '🔔 Bật thông báo') + '</button>';
    else if (t === 'bat') {
      var cfg = S.cfg || {}, pref = cfg.pref || {}, loai = cfg.loai || {};
      h = '<p class="tb-on">✅ Đang bật trên máy này' + ((cfg.may || []).length > 1 ? ' (và ' + ((cfg.may || []).length - 1) + ' máy khác)' : '') + '</p>' +
        '<div class="tb-ds">' + LOAI.map(function (l) {
          var coTat = loai[l[0]] === false;
          return '<label class="tb-loai' + (coTat ? ' is-tat' : '') + '"><input type="checkbox" data-loai="' + l[0] + '"' + (pref[l[0]] ? ' checked' : '') + (coTat ? ' disabled' : '') + '>' +
            '<span><b>' + l[1] + '</b><small>' + (coTat ? 'Cô đang tạm tắt loại này.' : esc(l[2]) + (l[0] === 'nhac' && cfg.gioNhac ? ' Lúc ' + esc(cfg.gioNhac) + '.' : '') + (l[0] === 'tu' && cfg.gioTu ? ' Lúc ' + esc(cfg.gioTu) + '.' : '')) + '</small></span></label>';
        }).join('') + '</div>' +
        '<p class="tb-gt">Tối đa 3 tin mỗi ngày (không tính tin từ vựng) · không báo từ 21:30 đến 6:30.</p>' +
        (S.thu ? '<p class="tb-gt" role="status">' + esc(S.thu) + '</p>' : '') +
        '<div class="tb-hang"><button type="button" class="tb-nut" data-tb="thu">👀 Xem thử</button>' +
        '<button type="button" class="tb-nut is-tat-het" data-tb="tat-het"' + (S.ban ? ' disabled' : '') + '>🔕 Tắt hết</button></div>';
    } else if (t === 'loi') h = '<p>😕 ' + esc(S.loi) + '</p><button type="button" class="tb-nut" data-tb="tai-lai">Thử lại</button>';
    if (S.loi && t !== 'loi') h += '<p class="tb-loi" role="alert">' + esc(S.loi) + '</p>';
    return h;
  }

  function ve1(o) {
    if (!o.el.isConnected) return;
    if (o.gon) {
      var mo = o.el.querySelector('details') ? o.el.querySelector('details').open : !!o.mo;
      o.el.innerHTML = '<details class="tb-gon"' + (mo ? ' open' : '') + '><summary><span class="tb-tit">🔔 Thông báo</span> <span class="tb-tt is-' + S.tt + '">' + esc(tomTat()) + '</span></summary>' +
        '<div class="tb-than">' + noiDung() + '</div></details>';
    } else {
      o.el.innerHTML = '<div class="tb-than">' + noiDung() + '</div>';
    }
    gan(o.el);
  }
  function veHet() {
    dsO = dsO.filter(function (o) { return o.el.isConnected; });
    dsO.forEach(ve1);
    if (S.tt === 'bat') nhanNut(true);
    else if (S.tt !== 'dang-xem' && S.tt !== 'loi') nhanNut(false);
  }
  // Muc tren thanh ben trang chu: "🔔 Thông báo (đang bật)" khi may nay da bat, chua bat thi "Bật thông báo"
  var NUT_SVG = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9"/><path d="M10 20a2 2 0 0 0 4 0"/></svg> ';
  function nhanNut(dangBat) {
    var a = document.getElementById('navThongBao');
    if (!a) return;
    a.innerHTML = NUT_SVG + (dangBat ? 'Thông báo (đang bật)' : 'Bật thông báo');
  }
  // Xem nhanh tai may (khong goi may chu): da cho phep + da co dang ky push -> coi nhu dang bat
  function kiemNhanh() {
    if (moiTruong() !== 'ok' || Notification.permission !== 'granted') return;
    navigator.serviceWorker.getRegistration().then(function (reg) {
      return reg && reg.pushManager ? reg.pushManager.getSubscription() : null;
    }).then(function (sub) { if (sub && S.tt === 'dang-xem') nhanNut(true); }).catch(function () { /* bo qua */ });
  }
  function linkDangNhap() {
    return location.pathname === '/' ? '/#dang-nhap' : '/?ve=' + encodeURIComponent(location.pathname + location.search) + '#dang-nhap';
  }
  function gan(el) {
    Array.prototype.forEach.call(el.querySelectorAll('[data-tb]'), function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-tb');
        if (k === 'bat') bat();
        else if (k === 'tat-het') tatHet();
        else if (k === 'thu') xemThu();
        else if (k === 'tai-lai') location.reload();
        else if (k === 'cai' && window.HyvCaiApp) { dongHop(); window.HyvCaiApp.mo(); }
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('input[data-loai]'), function (c) {
      c.addEventListener('change', function () { doiLoai(c.getAttribute('data-loai'), c.checked); });
    });
  }

  // Gan the vao 1 o. opt.gon: dang gon (details) — trang /khoa-hoc
  function veThe(el, opt) {
    if (!el) return;
    opt = opt || {};
    var o = { el: el, gon: !!opt.gon, mo: !!opt.mo };
    dsO.push(o);
    ve1(o);
    if (S.tt === 'dang-xem' || opt.lai) xem();
  }

  /* ───────── hộp ở trang chủ (dùng kiểu hộp của cai-app.css) ───────── */
  function dongHop() { var m = document.getElementById('tbHop'); if (m) m.remove(); }
  function moHop() {
    dongHop();
    var m = document.createElement('div');
    m.id = 'tbHop';
    m.className = 'cai-app-nen';
    m.innerHTML = '<div class="cai-app-hop tb-hop" role="dialog" aria-modal="true" aria-labelledby="tbHopTit">' +
      '<h2 id="tbHopTit">🔔 Thông báo trên điện thoại</h2><div id="tbHopNoi"></div>' +
      '<button type="button" class="cai-app-dong">Đóng</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m || e.target.classList.contains('cai-app-dong')) dongHop(); });
    veThe(document.getElementById('tbHopNoi'), { lai: true });
    var b = m.querySelector('.cai-app-dong'); if (b) b.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dongHop(); });

  function ganNut() {
    var tren = document.getElementById('navCaiApp') || document.getElementById('navCaiDatMoc') || document.getElementById('navHomNay');
    if (!tren || document.getElementById('navThongBao')) return;
    var a = document.createElement('a');
    a.href = '#thong-bao';
    a.id = 'navThongBao';
    a.className = 'app-nav-item';
    a.innerHTML = NUT_SVG + 'Bật thông báo';
    a.addEventListener('click', function (e) { e.preventDefault(); moHop(); });
    tren.parentNode.insertBefore(a, tren.nextSibling);
    kiemNhanh();
  }
  function khoiDong() {
    ganNut();
    var o = document.getElementById('khThongBao');
    if (o) veThe(o, { gon: true });
    if (location.hash === '#thong-bao' && document.getElementById('navThongBao')) moHop();
  }
  // cai-app.js them nut "Cài app" luc DOMContentLoaded — doi no xong roi moi gan (de "Bật thông báo" nam ngay duoi)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(khoiDong, 0); });
  else setTimeout(khoiDong, 0);

  window.HyvThongBao = { mo: moHop, veThe: veThe };
})();
