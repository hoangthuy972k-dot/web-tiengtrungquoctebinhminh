/* Cây chúc Tết (/cay-chuc) — máy chủ cay-chuc.js.
   GET /api/cay-chuc: { lop, ban, con, nhan, chuc } · POST /api/cay-chuc/gui { den, chuc } · POST /api/cay-chuc/da-xem.
   Lời chúc nhận được treo thành bao lì xì trên cây mai (14 chỗ treo, mới nhất ở trên); còn lại xem ở danh sách bên dưới.
   Chỉ chọn trong 40 câu chúc có sẵn — không có ô gõ chữ tự do. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var CHO = [ // vi tri treo bao li xi tren canh (phan tram khung cay)
    [24, 40], [35, 30], [51, 17], [70, 27], [77, 33], [84, 57], [17, 60],
    [43, 33], [62, 30], [30, 60], [72, 51], [58, 57], [45, 65], [80, 60]
  ];
  var S = { d: null, ban: '', chuc: '', dangGui: false };

  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function api(url, body) {
    var h = { Authorization: 'Bearer ' + token() };
    if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: body ? 'POST' : 'GET', headers: h, body: body ? JSON.stringify(body) : undefined }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (x) { if (!r.ok) { var e = new Error(x.error || 'Lỗi máy chủ.'); e.status = r.status; throw e; } return x; });
    });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function doc(zh) { try { var u = new SpeechSynthesisUtterance(zh); u.lang = 'zh-CN'; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* may khong doc */ } }
  function ngay(ms) { var d = new Date(ms); return d.getDate() + '/' + (d.getMonth() + 1); }

  /* ---------------- cay + bao li xi ---------------- */
  function veCay() {
    var d = S.d, nhan = d.nhan || [];
    $('ccBao').innerHTML = nhan.slice(0, CHO.length).map(function (t, i) {
      var p = CHO[i];
      return '<button type="button" class="cc-bao' + (t.moi ? ' is-moi' : '') + (t.chuc.vang ? ' is-vang' : '') + '" style="left:' + p[0] + '%;top:' + p[1] + '%;--i:' + i + '" data-i="' + i + '" aria-label="Lời chúc của ' + esc(t.tu) + (t.moi ? ' (mới)' : '') + '">' +
        '<span class="cc-bao-day" aria-hidden="true"></span><span class="cc-bao-than"><b lang="zh">福</b><small>' + esc(String(t.tu || '').trim().split(/\s+/).pop()) + '</small></span></button>';
    }).join('');
    var moi = nhan.filter(function (t) { return t.moi; }).length;
    $('ccSo').innerHTML = nhan.length
      ? 'Em nhận được <b>' + nhan.length + '</b> lời chúc' + (moi ? ' · <span class="cc-moi">' + moi + ' lời chúc mới</span> — bấm bao lì xì để mở!' : '')
      : 'Cây của em chưa có bao lì xì nào. Gửi lời chúc cho bạn trước nhé — bạn sẽ chúc lại em!';
    $('ccLop').innerHTML = d.lop ? '🏮 Lớp <b>' + esc(d.lop.ten) + '</b> đã gửi nhau <b>' + d.lop.tong + '</b> lời chúc' : '';
    if (nhan.length > CHO.length) {
      $('ccTatCa').hidden = false;
      $('ccDs').innerHTML = nhan.map(function (t, i) {
        return '<li><button type="button" data-i="' + i + '"><span lang="zh">' + esc(t.chuc.zh) + '</span><small>' + esc(t.tu) + ' · ' + ngay(t.ms) + '</small></button></li>';
      }).join('');
    } else $('ccTatCa').hidden = true;
  }
  function moBao(i) {
    var t = S.d.nhan[i];
    if (!t) return;
    $('ccMoTu').textContent = '🧧 ' + t.tu + ' chúc em · ' + ngay(t.ms);
    $('ccMoZh').textContent = t.chuc.zh;
    $('ccMoPy').textContent = t.chuc.py;
    $('ccMoVn').textContent = t.chuc.vn;
    $('ccMoNghe').onclick = function () { doc(t.chuc.zh); };
    $('ccMo').hidden = false;
    $('ccMoDong').focus();
    doc(t.chuc.zh);
    if (t.moi) { t.moi = false; veCay(); }
  }
  function dongMo() { $('ccMo').hidden = true; try { speechSynthesis.cancel(); } catch (e) { /* bo qua */ } }

  /* ---------------- gui loi chuc ---------------- */
  function veGui() {
    var d = S.d;
    if (!d.lop) {
      $('ccGui').hidden = true;
      $('ccGoc').hidden = false;
      $('ccGoc').innerHTML = '<p>🏫 Em chưa vào lớp nào trên Hi Hán nên chưa gửi được lời chúc. Nhờ thầy cô thêm em vào lớp, hoặc vào <a href="/khoa-hoc">Khóa học của tôi</a> để tham gia lớp.</p>';
      return;
    }
    $('ccGoc').hidden = true;
    $('ccGui').hidden = false;
    $('ccCon').innerHTML = d.con > 0 ? 'Hôm nay em còn gửi được <b>' + d.con + '</b>/' + d.moiNgay + ' lời chúc · mỗi bạn 1 lời chúc mỗi ngày' : '🎉 Hôm nay em đã gửi đủ ' + d.moiNgay + ' lời chúc. Mai gửi tiếp nhé!';
    $('ccBan').innerHTML = d.ban.length ? d.ban.map(function (b) {
      var khoa = b.daGui || d.con <= 0;
      return '<button type="button" class="cc-ban-nut' + (S.ban === b.id ? ' is-chon' : '') + '" data-ban="' + esc(b.id) + '"' + (khoa ? ' disabled' : '') + ' aria-pressed="' + (S.ban === b.id) + '">' +
        esc(b.ten) + (b.daGui ? ' <small>✓ đã chúc</small>' : '') + '</button>';
    }).join('') : '<p class="cc-trong">Lớp em chưa có bạn nào có tài khoản.</p>';
    $('ccChuc').innerHTML = d.chuc.map(function (c) {
      return '<button type="button" class="cc-chuc-the' + (S.chuc === c.id ? ' is-chon' : '') + (c.vang ? ' is-vang' : '') + '" data-chuc="' + c.id + '" aria-pressed="' + (S.chuc === c.id) + '">' +
        '<b lang="zh">' + esc(c.zh) + '</b><span>' + esc(c.py) + '</span><small>' + esc(c.vn) + '</small></button>';
    }).join('');
    capNut();
  }
  function capNut() {
    var b = S.d.ban.filter(function (x) { return x.id === S.ban; })[0];
    var c = S.d.chuc.filter(function (x) { return x.id === S.chuc; })[0];
    $('ccXem').innerHTML = b && c ? 'Gửi <b lang="zh">' + esc(c.zh) + '</b> cho <b>' + esc(b.ten) + '</b>' : b ? 'Giờ chọn một lời chúc cho <b>' + esc(b.ten) + '</b>.' : c ? 'Giờ chọn bạn muốn chúc.' : 'Chọn bạn và lời chúc nhé.';
    $('ccNut').disabled = !(b && c) || S.dangGui || S.d.con <= 0;
  }
  function gui() {
    if (S.dangGui || !S.ban || !S.chuc) return;
    S.dangGui = true; capNut();
    $('ccNut').textContent = 'Đang gửi…';
    api('/api/cay-chuc/gui', { den: S.ban, chuc: S.chuc }).then(function (r) {
      var b = S.d.ban.filter(function (x) { return x.id === S.ban; })[0];
      if (b) b.daGui = true;
      S.d.con = r.con;
      if (S.d.lop) S.d.lop.tong = r.tong;
      bayBao();
      $('ccXem').innerHTML = '🧧 Đã gửi lời chúc cho <b>' + esc(b ? b.ten : 'bạn') + '</b>! Bạn sẽ thấy bao lì xì trên cây của mình.';
      S.ban = ''; S.chuc = '';
      S.dangGui = false;
      $('ccNut').textContent = '🧧 Gửi lời chúc';
      var xem = $('ccXem').innerHTML;
      veGui(); veCay();
      $('ccXem').innerHTML = xem;
    }).catch(function (e) {
      S.dangGui = false;
      $('ccNut').textContent = '🧧 Gửi lời chúc';
      $('ccXem').textContent = e.message;
      capNut();
    });
  }
  function bayBao() { // bao li xi bay len khi gui xong
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var el = document.createElement('span');
    el.className = 'cc-bay'; el.setAttribute('aria-hidden', 'true'); el.textContent = '🧧';
    var r = $('ccNut').getBoundingClientRect();
    el.style.left = (r.left + r.width / 2) + 'px'; el.style.top = (r.top + window.scrollY) + 'px';
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1400);
  }

  /* ---------------- khoi dong ---------------- */
  function chuaDangNhap() {
    $('ccSo').innerHTML = '👋 <a href="/?ve=' + encodeURIComponent('/cay-chuc') + '#dang-nhap">Đăng nhập</a> để xem cây mai của em và gửi lời chúc cho bạn cùng lớp.';
  }
  // Hoa mai tren cay no theo tien do 'Thử thách cả lớp' tuan nay (hoc bai that, thu-thach-lop.js):
  // 0% -> 3 bong no, con lai la nu xanh; 100% -> no ca 16 bong; tu 150% cay sang vang. Khong vao lop: cay no du nhu cu.
  function veHoa(pt) {
    var hoa = document.querySelectorAll('.cc-hoa circle'), nhuy = document.querySelectorAll('.cc-nhuy circle');
    var n = hoa.length, no = Math.max(3, Math.min(n, Math.round(3 + (n - 3) * Math.min(pt, 100) / 100)));
    for (var i = 0; i < n; i++) {
      hoa[i].classList.toggle('is-nu', i >= no);
      if (nhuy[i]) nhuy[i].classList.toggle('is-nu', i >= no);
    }
    $('ccCay').classList.toggle('is-ro', pt >= 150);
  }
  function taiMuc() {
    api('/api/thu-thach-lop').then(function (t) {
      if (!t || !t.coLop || !t.muc) return;
      var pt = Math.max(0, t.pt || 0), ngay = Math.ceil((t.conGiay || 0) / 86400);
      veHoa(pt);
      $('ccMucDay').style.width = Math.min(100, pt) + '%';
      document.querySelector('.cc-muc-thanh').setAttribute('aria-valuenow', String(Math.min(100, pt)));
      $('ccMucChu').innerHTML = (pt >= 100
        ? '<b>Mai nở rộ!</b> Lớp đã đạt <b>' + pt + '%</b> chỉ tiêu học tuần này' + (pt >= 150 ? ' — vượt chỉ tiêu, cây sáng vàng 🌟' : '') + '.'
        : 'Tuần này lớp đạt <b>' + pt + '%</b> chỉ tiêu học (' + t.tong + '/' + t.muc + ' điểm). Mỗi bạn học bài thêm là mai nở thêm hoa.')
        + (ngay > 0 ? ' <span>Còn ' + ngay + ' ngày.</span>' : '');
      $('ccMuc').hidden = false;
    }).catch(function () { /* khong co thu thach lop: cay giu nguyen */ });
  }
  function tai() {
    if (!token()) { chuaDangNhap(); return; }
    taiMuc();
    api('/api/cay-chuc').then(function (d) {
      S.d = d; veCay(); veGui();
      // vao trang la da thay cay: lan sau o trang chu het bao 'moi' (lan nay bao li xi van gan nhan Moi)
      if (d.nhan.some(function (x) { return x.moi; })) api('/api/cay-chuc/da-xem', {}).catch(function () { /* thu lai lan sau */ });
    }).catch(function (e) {
      if (e.status === 401) chuaDangNhap(); else $('ccSo').textContent = 'Chưa tải được cây chúc — thử tải lại trang nhé.';
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-i],[data-ban],[data-chuc]');
    if (!t) { if (e.target === $('ccMo')) dongMo(); return; }
    if (t.hasAttribute('data-i')) moBao(+t.getAttribute('data-i'));
    else if (t.hasAttribute('data-ban')) { S.ban = S.ban === t.getAttribute('data-ban') ? '' : t.getAttribute('data-ban'); veGui(); }
    else if (t.hasAttribute('data-chuc')) {
      S.chuc = S.chuc === t.getAttribute('data-chuc') ? '' : t.getAttribute('data-chuc');
      var c = S.d.chuc.filter(function (x) { return x.id === S.chuc; })[0];
      if (c) doc(c.zh);
      veGui();
    }
  });
  $('ccNut').addEventListener('click', gui);
  $('ccMoDong').addEventListener('click', dongMo);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('ccMo').hidden) dongMo(); });
  tai();
})();
