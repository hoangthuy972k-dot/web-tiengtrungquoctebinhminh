/* "🔥 Chuỗi nhóm" — 2–5 bạn giữ chung một chuỗi ngày học + một nhiệm vụ chung mỗi tuần (máy chủ: chuoi-nhom.js).
   - Trang chủ: thẻ gọn #cnCard (trong khu "hôm nay"): chuỗi, hôm nay ai đã học, nhiệm vụ tuần. Chưa có nhóm thì một dòng mời
     (ẩn được — localStorage hyv_cn_an).
   - /lop-hoc: khu đầy đủ #cnKhu: học sinh lớp (đã chọn tên trong lớp) tạo nhóm / nhập mã nhóm; bạn tự học bật "Ghép đôi".
   Không phát âm thanh, không gửi thông báo. */
(function () {
  'use strict';
  var HOP = document.getElementById('cnKhu') || document.getElementById('cnCard');
  if (!HOP) return;
  var DAY_DU = HOP.id === 'cnKhu';
  var AN_KEY = 'hyv_cn_an';
  var S = { d: null, daTai: '', dang: false, loi: '', bao: '' };
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function so(n) { return Number(n || 0).toLocaleString('vi-VN'); }
  function linkDangNhap() { return '/?ve=' + encodeURIComponent(location.pathname + location.search + '#chuoi-nhom') + '#dang-nhap'; }
  function goi(method, url, body) {
    var h = { Authorization: 'Bearer ' + token() };
    if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined })
      .catch(function () { throw new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại sau nhé.'); e.status = r.status; throw e; }
          return d;
        });
      });
  }
  function an() { try { return localStorage.getItem(AN_KEY) === '1'; } catch (e) { return false; } }

  /* ───────── vẽ ───────── */
  function htmlTv(n) {
    return '<ul class="cn-tv">' + n.tv.map(function (t) {
      return '<li class="' + (t.homNay ? 'is-xong' : 'is-cho') + '"><span class="cn-dau-tv" aria-hidden="true">' + (t.homNay ? '✓' : '…') + '</span>' +
        esc(t.ten) + (t.la ? ' <em>(em)</em>' : '') + '<span class="cn-an-chu">' + (t.homNay ? ' — đã học hôm nay' : ' — chưa học hôm nay') + '</span></li>';
    }).join('') + '</ul>';
  }
  function htmlBay(n) {
    return '<ol class="cn-bay" aria-label="7 ngày gần đây">' + n.bayNgay.map(function (x, i) {
      var d = new Date(x.d + 'T00:00:00Z');
      return '<li class="' + (x.du ? 'is-du' : '') + (i === 6 ? ' is-nay' : '') + '" title="' + esc(d.getUTCDate() + '/' + (d.getUTCMonth() + 1)) + (x.du ? ': cả nhóm đã học' : '') + '">' +
        '<span aria-hidden="true">' + (x.du ? '🔥' : '·') + '</span><small>' + (i === 6 ? 'Nay' : THU[d.getUTCDay()]) + '</small></li>';
    }).join('') + '</ol>';
  }
  function htmlNv(n) {
    var v = n.nv, pt = Math.min(100, Math.round((100 * v.dat) / Math.max(1, v.muc)));
    var phan = DAY_DU && n.tv.some(function (t) { return t.phan != null; }) ? '<p class="cn-phan">' + n.tv.map(function (t) { return esc(t.la ? 'Em' : t.ten) + ' ' + so(t.phan); }).join(' · ') + ' ' + esc(v.don) + '</p>' : '';
    return '<div class="cn-nv' + (v.xong ? ' is-xong' : '') + '"><p class="cn-nv-ten"><b>Nhiệm vụ tuần:</b> ' + esc(v.ten) + '</p>' +
      '<div class="cn-thanh" role="progressbar" aria-valuemin="0" aria-valuemax="' + v.muc + '" aria-valuenow="' + Math.min(v.dat, v.muc) + '"><span style="width:' + pt + '%"></span></div>' +
      '<p class="cn-nho">' + (v.xong ? '🎉 Cả nhóm đã hoàn thành nhiệm vụ tuần này!' : so(v.dat) + '/' + so(v.muc) + ' ' + esc(v.don) + ' · còn ' + v.conNgay + ' ngày') + '</p>' + phan +
      (DAY_DU && !v.xong ? '<p class="cn-nho">' + esc(v.goi) + '</p>' : '') + '</div>';
  }
  function dongTrang(n) {
    if (!n.du) return 'Nhóm cần ít nhất 2 bạn. ' + (n.ma ? 'Gửi mã <b class="cn-ma-chu">' + esc(n.ma) + '</b> cho bạn cùng lớp để bắt đầu chuỗi nhé.' : 'Đang chờ bạn mới…');
    if (n.homNayDu) return 'Hôm nay cả nhóm đã học — chuỗi được thêm 1 ngày 🎉';
    var con = n.tv.filter(function (t) { return !t.homNay; });
    var em = con.some(function (t) { return t.la; });
    if (n.gay) return 'Mình bắt đầu chuỗi mới từ hôm nay nhé! ' + (em ? 'Em học 1 việc nhỏ trước, rủ các bạn cùng làm.' : 'Em đã học rồi, nhắn các bạn cùng học nhé.');
    return (em ? 'Còn em' + (con.length > 1 ? ' và ' + (con.length - 1) + ' bạn' : '') : 'Còn ' + con.length + ' bạn') + ' chưa học hôm nay. Mỗi bạn 1 việc nhỏ (1 phần bài, 1 lượt ôn từ) là giữ được chuỗi.';
  }
  function htmlNhom(n) {
    var nhan = n.loai === 'lop' ? 'Chuỗi nhóm · ' + (/^lớp\s/i.test(n.lopTen || '') ? '' : 'lớp ') + esc(n.lopTen || '') : 'Chuỗi đôi · ghép với bạn tự học';
    var h = '<div class="cn-dau"><span class="cn-lua' + (n.homNayDu ? ' is-chay' : '') + '" aria-hidden="true">🔥</span><div>' +
      '<p class="cn-eyebrow">' + nhan + '</p><h2><b>' + so(n.chuoi) + '</b> ngày cùng học' + (n.kyLuc > n.chuoi ? ' <small>· kỷ lục ' + so(n.kyLuc) + '</small>' : '') + '</h2></div></div>' +
      '<p class="cn-trang' + (n.homNayDu ? ' is-ok' : '') + '">' + dongTrang(n) + '</p>' + htmlTv(n);
    if (DAY_DU) h += htmlBay(n);
    if (n.du) h += htmlNv(n);
    if (DAY_DU) {
      if (n.ma) h += '<div class="cn-ma"><span>Mã nhóm</span><b class="cn-ma-chu">' + esc(n.ma) + '</b><button type="button" class="cn-nut is-phu" data-chep="' + esc(n.ma) + '">Chép mã</button>' +
        '<small>' + (n.tv.length < n.toiDa ? 'Gửi mã cho bạn cùng lớp (tối đa ' + n.toiDa + ' bạn).' : 'Nhóm đã đủ ' + n.toiDa + ' bạn.') + '</small></div>';
      h += '<p class="cn-roi"><button type="button" class="cn-link" data-roi>Rời nhóm</button></p>';
    } else {
      h += '<div class="cn-chan"><a class="cn-link" href="/lop-hoc#chuoi-nhom">Xem nhóm →</a></div>';
    }
    return h;
  }
  function htmlChuaCo(d) {
    var gt = '<p class="cn-gt">2–5 bạn giữ <b>chung một chuỗi</b>: ngày nào cả nhóm đều học (1 việc nhỏ là đủ) thì chuỗi thêm 1 ngày. Mỗi tuần cả nhóm làm chung 1 nhiệm vụ.</p>';
    if (d.cho) {
      return '<div class="cn-dau"><span class="cn-lua" aria-hidden="true">🤝</span><div><p class="cn-eyebrow">Chuỗi đôi</p><h2>Đang tìm bạn ghép đôi…</h2></div></div>' +
        '<p class="cn-trang">Khi có bạn tự học khác bật ghép đôi, máy ghép hai em thành một cặp (ưu tiên cùng trình độ). Em cứ học bình thường nhé.</p>' +
        (DAY_DU ? '<p class="cn-roi"><button type="button" class="cn-link" data-ghep="0">Thôi, không ghép nữa</button></p>' : '<div class="cn-chan"><a class="cn-link" href="/lop-hoc#chuoi-nhom">Xem →</a></div>');
    }
    if (!DAY_DU) {
      return '<div class="cn-moi"><span class="cn-lua" aria-hidden="true">🔥</span><p><b>Học cùng bạn:</b> ' + (d.lop ? 'rủ 1–4 bạn cùng lớp giữ chung một chuỗi ngày học.' : 'ghép đôi với một bạn tự học, giữ chung một chuỗi.') + '</p>' +
        '<a class="cn-link" href="/lop-hoc#chuoi-nhom">' + (d.lop ? 'Tạo nhóm' : 'Ghép đôi') + ' →</a><button type="button" class="cn-x" data-an aria-label="Ẩn lời mời">✕</button></div>';
    }
    var h = '<div class="cn-dau"><span class="cn-lua" aria-hidden="true">🔥</span><div><p class="cn-eyebrow">Học cùng bạn</p><h2>Chuỗi nhóm</h2></div></div>' + gt;
    if (d.lop && !d.lop.noi) {
      return h + '<p class="cn-trang">Em ở lớp ' + esc(d.lop.ten) + ' nhưng chưa chọn tên mình trong danh sách lớp. Em mở <a href="/">trang chủ</a>, chọn tên ở thẻ "Lớp của em" rồi quay lại đây nhé.</p>';
    }
    if (d.lop) {
      return h + '<div class="cn-hai"><div><h3>Tạo nhóm mới</h3><p class="cn-nho">Em được một mã 6 ký tự để gửi cho bạn cùng lớp ' + esc(d.lop.ten) + '.</p>' +
        '<button type="button" class="cn-nut" data-tao>Tạo nhóm</button></div>' +
        '<form class="cn-vao" data-vao><h3>Có mã của bạn?</h3><label class="cn-nho" for="cnMa">Nhập mã nhóm bạn gửi</label>' +
        '<div class="cn-hang"><input id="cnMa" name="ma" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="VD: K7M2PQ" required>' +
        '<button type="submit" class="cn-nut is-phu">Vào nhóm</button></div></form></div>';
    }
    return h + '<p class="cn-trang">Em tự học? Bật ghép đôi để máy ghép em với một bạn tự học khác (ưu tiên cùng trình độ). Bạn ghép chỉ thấy tên gọi của em.</p>' +
      '<button type="button" class="cn-nut" data-ghep="1">Ghép đôi với một bạn</button>';
  }
  function ve() {
    var d = S.d;
    var bao = (S.loi ? '<p class="cn-loi" role="alert">' + esc(S.loi) + '</p>' : '') + (S.bao ? '<p class="cn-bao" role="status">' + esc(S.bao) + '</p>' : '');
    if (!token()) {
      if (!DAY_DU) { HOP.hidden = true; HOP.innerHTML = ''; return; }
      HOP.innerHTML = '<div class="cn-dau"><span class="cn-lua" aria-hidden="true">🔥</span><div><p class="cn-eyebrow">Học cùng bạn</p><h2>Chuỗi nhóm</h2></div></div>' +
        '<p class="cn-gt">2–5 bạn giữ chung một chuỗi ngày học và làm chung một nhiệm vụ mỗi tuần.</p><a class="cn-nut" href="' + linkDangNhap() + '">Đăng nhập để bắt đầu</a>';
      HOP.hidden = false;
      return;
    }
    if (!d) { if (!DAY_DU) { HOP.hidden = true; return; } HOP.innerHTML = bao || '<p class="cn-nho">Đang tải chuỗi nhóm…</p>'; HOP.hidden = false; return; }
    if (!DAY_DU && !d.nhom && !d.cho && an()) { HOP.hidden = true; HOP.innerHTML = ''; return; }
    HOP.innerHTML = bao + (d.nhom ? htmlNhom(d.nhom) : htmlChuaCo(d));
    HOP.classList.toggle('is-gon', !DAY_DU && !d.nhom && !d.cho);
    HOP.hidden = false;
    S.loi = ''; S.bao = '';
    // mã nhóm trong đường dẫn (/lop-hoc?ma=XXXXXX#chuoi-nhom) → điền sẵn
    var o = S.maSan && document.getElementById('cnMa');
    if (o && !o.value) o.value = S.maSan;
  }

  /* ───────── tải / thao tác ───────── */
  function tai() {
    var t = token();
    if (!t) { S.d = null; S.daTai = ''; ve(); return; }
    if (S.dang) return;
    S.dang = true;
    goi('GET', '/api/chuoi-nhom').then(function (d) { S.d = d; S.daTai = t; }, function (e) {
      if (e.status === 401) { S.d = null; S.daTai = t; } else if (DAY_DU) S.loi = e.message;
    }).then(function () { S.dang = false; ve(); });
  }
  function lam(method, url, body, bao) {
    HOP.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    goi(method, url, body).then(function (d) { S.d = d; S.bao = bao || ''; }, function (e) { S.loi = e.message; }).then(ve);
  }
  HOP.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-tao')) lam('POST', '/api/chuoi-nhom/tao', {}, 'Đã tạo nhóm! Gửi mã cho bạn cùng lớp nhé.');
    else if (b.hasAttribute('data-ghep')) {
      var bat = b.getAttribute('data-ghep') === '1';
      lam('POST', '/api/chuoi-nhom/ghep', { bat: bat }, bat ? '' : 'Đã tắt ghép đôi.');
    } else if (b.hasAttribute('data-roi')) {
      if (window.confirm('Em rời nhóm? Chuỗi nhóm sẽ không tính em nữa.')) lam('POST', '/api/chuoi-nhom/roi', {}, 'Em đã rời nhóm.');
    } else if (b.hasAttribute('data-an')) {
      try { localStorage.setItem(AN_KEY, '1'); } catch (er) { /* bo qua */ }
      ve();
    } else if (b.hasAttribute('data-chep')) {
      var ma = b.getAttribute('data-chep'), loi = 'Mình giữ chuỗi học chung trên Hi Hán nhé! Mã nhóm: ' + ma + ' — vào ' + location.origin + '/lop-hoc?ma=' + ma + '#chuoi-nhom';
      var xong = function () { b.textContent = 'Đã chép ✓'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(loi).then(xong, function () { window.prompt('Chép mã nhóm:', ma); });
      else window.prompt('Chép mã nhóm:', ma);
    }
  });
  HOP.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-vao]');
    if (!f) return;
    e.preventDefault();
    lam('POST', '/api/chuoi-nhom/vao', { ma: f.ma.value.trim() }, 'Em đã vào nhóm!');
  });

  function khoiDong() {
    if (DAY_DU) {
      var m = /[?&]ma=([A-Za-z0-9]{6})/.exec(location.search);
      if (m) S.maSan = m[1].toUpperCase();
      ve();
    }
    tai();
    setInterval(function () { if (token() !== S.daTai && !S.dang) tai(); }, 3000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tai(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', khoiDong);
  else khoiDong();
})();
