/* 📔 Nhật ký một câu (/nhat-ky) — máy chủ: nhat-ky.js
   GET /api/nhat-ky?doi= (từ hôm nay + chủ đề + các trang của em) · POST /api/nhat-ky { cau, doi }
   Cô: GET /api/admin/nhat-ky · POST /api/admin/nhat-ky/nhan (mật khẩu quản trị trong sessionStorage hyv_admin_pw).
   Khách: xem và viết thử được, bấm ghi thì mời đăng nhập. Số lần "đổi từ" hôm nay nhớ trên máy (hyv_nk_doi). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var S = { d: null, doi: 0, sua: false, gui: false, co: null };
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function pwCo() { try { return sessionStorage.getItem('hyv_admin_pw') || ''; } catch (e) { return ''; } }
  function goi(method, url, body, laCo) {
    var h = {};
    if (laCo) h['X-Admin-Password'] = pwCo(); else { var t = token(); if (t) h.Authorization = 'Bearer ' + t; }
    if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại nhé.'); e.status = r.status; throw e; }
        return d;
      });
    }, function () { throw new Error('Mất kết nối mạng — em kiểm tra mạng rồi thử lại nhé.'); });
  }
  function nghe(zh) { if (window.DocZh) try { window.DocZh.doc(zh, { m: zh.length > 4 ? 'cau' : 'tu' }); } catch (e) { /* bo qua */ } }
  function ngayDep(ngay) {
    var t = new Date(ngay + 'T00:00:00Z');
    return THU[t.getUTCDay()] + ', ' + t.getUTCDate() + '/' + (t.getUTCMonth() + 1);
  }
  function ngayZh(ngay) { var t = new Date(ngay + 'T00:00:00Z'); return (t.getUTCMonth() + 1) + '月' + t.getUTCDate() + '日'; }
  var demHan = function (s) { return (String(s).match(/[\u3400-\u9fff]/g) || []).length; };

  function docDoi(ngay) { try { var x = JSON.parse(localStorage.getItem('hyv_nk_doi') || 'null'); return x && x.ngay === ngay ? x.doi : 0; } catch (e) { return 0; } }
  function ghiDoi(ngay, doi) { try { localStorage.setItem('hyv_nk_doi', JSON.stringify({ ngay: ngay, doi: doi })); } catch (e) { /* bo qua */ } }

  function tai(doi) {
    return goi('GET', '/api/nhat-ky' + (doi ? '?doi=' + doi : '')).then(function (d) {
      if (!doi && !d.hom) { var nho = docDoi(d.ngay); if (nho) return tai(nho); }
      S.d = d; S.doi = d.doi || 0;
      ve();
    }).catch(function (e) { $('nkHom').innerHTML = '<p class="nk-cho">' + esc(e.message) + '</p>'; });
  }

  /* ───────── trang hôm nay ───────── */
  function ve() {
    var d = S.d;
    var c = $('nkChuoi');
    if (d.dangNhap && (d.chuoi || d.tong)) { c.hidden = false; c.innerHTML = '🔥 <b>' + d.chuoi + '</b> ngày liền · ' + d.tong + ' câu'; } else c.hidden = true;
    var h = $('nkHom');
    var dau = '<div class="nk-trang-dau"><span class="nk-ngay"><b lang="zh-CN">' + ngayZh(d.ngay) + '</b>' + esc(ngayDep(d.ngay)) + '</span><span class="nk-dau-son" lang="zh-CN" aria-hidden="true">日记</span></div>';
    if (d.hom && !S.sua) h.innerHTML = dau + veDaViet(d.hom);
    else h.innerHTML = dau + veViet();
    if (!d.hom || S.sua) ganViet();
    veLich(); veDs();
  }
  function veTu(t, choDoi) {
    if (!t) return '<p class="nk-cho">Chưa có từ hôm nay.</p>';
    var con = S.d.doiToiDa - S.doi;
    return '<div class="nk-tu"><div class="nk-tu-trai"><span class="nk-nhan">Từ hôm nay</span>' +
      '<button type="button" class="nk-tu-zh" data-nghe="' + esc(t.zh) + '" lang="zh-CN" aria-label="Nghe ' + esc(t.zh) + '">' + esc(t.zh) + '</button></div>' +
      '<div class="nk-tu-phai"><span class="nk-py">' + esc(t.py) + '</span><span class="nk-vn">' + esc(t.vn) + '</span>' +
      (choDoi ? '<button type="button" class="nk-doi" id="nkDoi"' + (con > 0 ? '' : ' disabled') + '>↻ Đổi từ' + (con > 0 ? ' (còn ' + con + ')' : ' (hết lượt)') + '</button>' : '') +
      '</div></div>';
  }
  function veViet() {
    var d = S.d, t = d.tu, cd = d.chuDe;
    var cu = S.sua && d.hom ? d.hom.cau : '';
    return veTu(t, !S.sua) +
      '<div class="nk-goi-y"><span class="nk-nhan">Gợi ý chủ đề</span><p>' + esc(cd.vn) + '</p>' +
      '<button type="button" class="nk-mo-dau" id="nkMoDau" lang="zh-CN" title="Chèn câu mở đầu vào ô viết">' + esc(cd.zh) + ' <span aria-hidden="true">＋</span></button></div>' +
      '<label class="nk-o-lbl" for="nkCau">Câu của em hôm nay</label>' +
      '<textarea id="nkCau" class="nk-o" lang="zh-CN" rows="3" maxlength="120" placeholder="' + esc(t ? 'Viết một câu có「' + t.zh + '」…' : '') + '" autocomplete="off" autocapitalize="off" spellcheck="false">' + esc(cu) + '</textarea>' +
      '<ul class="nk-kiem" id="nkKiem" aria-live="polite"></ul>' +
      '<p class="nk-loi" id="nkLoi" role="alert" hidden></p>' +
      '<div class="nk-nut">' +
        '<button type="button" class="nk-ghi" id="nkGhi">' + (S.sua ? 'Lưu câu đã sửa' : 'Ghi vào nhật ký <span class="nk-sao">+' + d.sao + ' ⭐</span>') + '</button>' +
        (t && t.ex ? '<button type="button" class="nk-phu" id="nkMau" aria-expanded="false">Xem câu mẫu</button>' : '') +
        (S.sua ? '<button type="button" class="nk-phu" id="nkHuy">Thôi, giữ câu cũ</button>' : '') +
      '</div>' +
      (t && t.ex ? '<div class="nk-mau" id="nkMauNd" hidden><button type="button" class="nk-mau-zh" data-nghe="' + esc(t.ex) + '" lang="zh-CN">' + esc(t.ex) + ' 🔊</button>' + (t.exVn ? '<span>' + esc(t.exVn) + '</span>' : '') + '<small>Đừng chép nguyên câu — đổi vài từ cho đúng chuyện của em nhé.</small></div>' : '') +
      (d.dangNhap ? '' : '<p class="nk-khach">Em đang xem thử. <a href="/?ve=%2Fnhat-ky#dang-nhap">Đăng nhập</a> để lưu nhật ký, giữ chuỗi ngày và nhận ⭐.</p>') +
      '<p class="nk-meo">Mẹo: trên điện thoại, thêm bàn phím <b>Tiếng Trung (Pinyin)</b> để gõ chữ Hán. Chưa quen gõ thì chơi <a href="/game?tro=gochu">Gõ tiếng Trung</a> trước nhé.</p>';
  }
  function kiemSong() {
    var o = $('nkCau'); if (!o) return;
    var s = o.value, t = S.d.tu, n = demHan(s);
    var coTu = t && s.indexOf(t.zh) >= 0, du = n >= S.d.minHan && n <= S.d.maxHan, latin = /[A-Za-z]/.test(s);
    var li = function (ok, chu) { return '<li class="' + (ok ? 'is-ok' : '') + '"><span aria-hidden="true">' + (ok ? '✓' : '○') + '</span>' + chu + '</li>'; };
    $('nkKiem').innerHTML = li(coTu, 'Có từ「<span lang="zh-CN">' + esc(t ? t.zh : '') + '</span>」') +
      li(du, n + ' / ' + S.d.maxHan + ' chữ Hán (ít nhất ' + S.d.minHan + ')') +
      (latin ? '<li class="is-sai"><span aria-hidden="true">!</span>Còn chữ cái Latin — chọn chữ Hán trên bàn phím nhé</li>' : '');
  }
  function ganViet() {
    var o = $('nkCau');
    if (o) { o.addEventListener('input', kiemSong); kiemSong(); }
    var md = $('nkMoDau');
    if (md) md.addEventListener('click', function () {
      var mo = S.d.chuDe.zh.replace(/……[\s\S]*$/, '');
      if (o.value.indexOf(mo) < 0) o.value = mo + o.value;
      o.focus(); o.setSelectionRange(o.value.length, o.value.length); kiemSong();
    });
    var doi = $('nkDoi');
    if (doi) doi.addEventListener('click', function () {
      if (S.doi >= S.d.doiToiDa) return;
      doi.disabled = true;
      var giu = o ? o.value : '';
      ghiDoi(S.d.ngay, S.doi + 1);
      tai(S.doi + 1).then(function () { var o2 = $('nkCau'); if (o2 && giu) { o2.value = giu; kiemSong(); } });
    });
    var m = $('nkMau');
    if (m) m.addEventListener('click', function () { var nd = $('nkMauNd'); nd.hidden = !nd.hidden; m.setAttribute('aria-expanded', String(!nd.hidden)); m.textContent = nd.hidden ? 'Xem câu mẫu' : 'Ẩn câu mẫu'; });
    var huy = $('nkHuy');
    if (huy) huy.addEventListener('click', function () { S.sua = false; ve(); });
    $('nkGhi').addEventListener('click', ghiCau);
  }
  function baoLoi(chu) { var l = $('nkLoi'); if (!l) return; l.hidden = !chu; l.innerHTML = chu || ''; }
  function ghiCau() {
    if (S.gui) return;
    var cau = $('nkCau').value.trim();
    if (!S.d.dangNhap) { baoLoi('Em cần <a href="/?ve=%2Fnhat-ky#dang-nhap">đăng nhập</a> để lưu câu này vào nhật ký nhé.'); return; }
    S.gui = true; $('nkGhi').disabled = true; baoLoi('');
    goi('POST', '/api/nhat-ky', { cau: cau, doi: S.doi }).then(function (r) {
      S.gui = false; S.sua = false;
      var d = S.d;
      d.hom = r.hom; d.chuoi = r.chuoi; d.tong = r.tong;
      d.ds = [r.hom].concat((d.ds || []).filter(function (x) { return x.ngay !== r.hom.ngay; }));
      S.moiSao = r.sao || 0;
      ve();
      nghe(r.hom.cau);
    }).catch(function (e) { S.gui = false; var g = $('nkGhi'); if (g) g.disabled = false; baoLoi(esc(e.message)); });
  }
  function veNhanCo(x) {
    if (!x.nhan && !x.sua) return '';
    return '<div class="nk-co-nx">' + (x.nhanChu ? '<span class="nk-tem">' + esc(x.nhanChu) + '</span>' : '') + (x.sua ? '<p><b>Cô:</b> ' + esc(x.sua) + '</p>' : '') + '</div>';
  }
  function veDaViet(x) {
    var sao = S.moiSao; S.moiSao = 0;
    return '<div class="nk-xong">' +
      (sao ? '<p class="nk-chuc">Đã ghi vào nhật ký! <b>+' + sao + ' ⭐</b></p>' : '') +
      '<p class="nk-cau-lon" lang="zh-CN">' + tomTu(x.cau, x.tu) + '</p>' +
      '<div class="nk-nut"><button type="button" class="nk-phu" data-nghe="' + esc(x.cau) + '">🔊 Nghe câu của em</button>' +
      (x.nhan || x.sua ? '' : '<button type="button" class="nk-phu" id="nkSua">✎ Sửa câu</button>') + '</div>' +
      veNhanCo(x) +
      (x.nhan || x.sua ? '' : '<p class="nk-cho-co">Cô sẽ đọc câu của em và nhận xét — em xem trong 🔔 Hộp thư nhé.</p>') +
      '<p class="nk-mai">Ngày mai quay lại viết tiếp để giữ chuỗi 🔥 nhé.</p></div>';
  }
  // to dam "tu hom nay" trong cau
  function tomTu(cau, tu) {
    var e = esc(cau);
    if (!tu) return e;
    var t = esc(tu);
    return e.split(t).join('<mark>' + t + '</mark>');
  }

  /* ───────── lịch 28 ngày + danh sách ───────── */
  function veLich() {
    var d = S.d;
    if (!d.dangNhap) { $('nkLichKhoi').hidden = true; return; }
    $('nkLichKhoi').hidden = false;
    var co = {};
    (d.ds || []).forEach(function (x) { co[x.ngay] = x; });
    var t0 = Date.parse(d.ngay + 'T00:00:00Z'), o = '';
    for (var i = 27; i >= 0; i--) {
      var ng = new Date(t0 - i * 86400000).toISOString().slice(0, 10), x = co[ng];
      o += '<span role="listitem" class="nk-o-ngay' + (x ? ' is-co' : '') + (i === 0 ? ' is-nay' : '') + (x && (x.nhan || x.sua) ? ' is-co-xem' : '') + '" title="' + esc(ngayDep(ng)) + (x ? ': ' + esc(x.cau) : '') + '">' +
        '<span class="nk-o-so">' + Number(ng.slice(8)) + '</span>' + (x ? '<span aria-hidden="true">' + (x.nhan || x.sua ? '★' : '✎') + '</span>' : '') +
        '<span class="nk-an">' + (x ? 'đã viết' : 'chưa viết') + '</span></span>';
    }
    $('nkLich').innerHTML = o;
  }
  function veDs() {
    var d = S.d, ds = (d.ds || []).filter(function (x) { return x.ngay !== d.ngay; });
    $('nkDsKhoi').hidden = !ds.length;
    $('nkDs').innerHTML = ds.map(function (x) {
      return '<li class="nk-muc"><span class="nk-muc-ngay">' + esc(ngayDep(x.ngay)) + '</span>' +
        '<button type="button" class="nk-muc-cau" data-nghe="' + esc(x.cau) + '" lang="zh-CN">' + tomTu(x.cau, x.tu) + ' <span aria-hidden="true">🔊</span></button>' +
        veNhanCo(x) + '</li>';
    }).join('');
  }

  /* ───────── cô xem nhật ký cả lớp ───────── */
  function moCoForm() {
    $('nkCoMo').innerHTML = '<details class="nk-co-form"><summary>Cô giáo: xem nhật ký cả lớp</summary><form id="nkCoF"><input type="password" id="nkCoPw" autocomplete="current-password" placeholder="Mật khẩu quản trị" aria-label="Mật khẩu quản trị" required><button type="submit">Mở</button></form><p class="nk-loi" id="nkCoLoi" hidden></p></details>';
    $('nkCoF').addEventListener('submit', function (e) {
      e.preventDefault();
      try { sessionStorage.setItem('hyv_admin_pw', $('nkCoPw').value); } catch (x) { /* bo qua */ }
      taiCo(true);
    });
  }
  function taiCo(tuForm) {
    goi('GET', '/api/admin/nhat-ky?ngay=7', null, true).then(function (r) {
      S.co = r; $('nkCoMo').innerHTML = ''; veCo();
    }).catch(function (e) {
      if (e.status === 401 || e.status === 403) { try { sessionStorage.removeItem('hyv_admin_pw'); } catch (x) { /* bo qua */ } }
      if (tuForm) { var l = $('nkCoLoi'); if (l) { l.hidden = false; l.textContent = e.message; } } else moCoForm();
    });
  }
  function veCo() {
    var r = S.co, k = $('nkCo');
    k.hidden = false;
    var nhom = {};
    r.ds.forEach(function (x) { (nhom[x.ngay] = nhom[x.ngay] || []).push(x); });
    var ngays = Object.keys(nhom).sort().reverse();
    var chua = r.ds.filter(function (x) { return !x.nhan && !x.sua; }).length;
    k.innerHTML = '<h2>Cô xem nhật ký · 7 ngày</h2><p class="nk-co-tom">' + r.ds.length + ' câu · <b>' + chua + '</b> câu chưa nhận xét. Chỉ cô và em viết câu đó thấy nhận xét.</p>' +
      (ngays.length ? ngays.map(function (ng) {
        return '<h3>' + esc(ngayDep(ng)) + ' <small>' + nhom[ng].length + ' em</small></h3><ul class="nk-co-ds">' + nhom[ng].map(function (x) {
          var key = x.uid + '|' + x.ngay;
          return '<li class="nk-co-muc' + (x.nhan || x.sua ? ' is-xong' : '') + '" data-k="' + esc(key) + '">' +
            '<div class="nk-co-ai"><b>' + esc(x.ten) + '</b>' + (x.lop ? '<span>' + esc(x.lop) + '</span>' : '') + '</div>' +
            '<button type="button" class="nk-muc-cau" data-nghe="' + esc(x.cau) + '" lang="zh-CN">' + tomTu(x.cau, x.tu) + ' <span aria-hidden="true">🔊</span></button>' +
            '<p class="nk-co-tu">Từ: <span lang="zh-CN">' + esc(x.tu) + '</span> ' + esc(x.tuPy) + ' — ' + esc(x.tuVn) + '</p>' +
            '<div class="nk-co-tem" role="group" aria-label="Nhãn nhận xét">' + Object.keys(r.nhan).map(function (n) {
              return '<button type="button" data-nhan="' + n + '" aria-pressed="' + (x.nhan === n) + '">' + esc(r.nhan[n]) + '</button>';
            }).join('') + '</div>' +
            '<div class="nk-co-sua"><input type="text" maxlength="120" placeholder="Sửa ngắn (không bắt buộc), vd: 我昨天去了超市。" value="' + esc(x.sua) + '" aria-label="Lời sửa của cô"><button type="button" data-luu>Gửi</button></div>' +
            '<p class="nk-co-bao" aria-live="polite"></p></li>';
        }).join('') + '</ul>';
      }).join('') : '<p class="nk-cho">Chưa em nào viết trong 7 ngày qua.</p>');
  }
  function guiCo(li, nhan) {
    var k = li.getAttribute('data-k').split('|');
    var x = S.co.ds.find(function (y) { return y.uid === k[0] && y.ngay === k[1]; });
    var sua = li.querySelector('.nk-co-sua input').value.trim();
    var n = nhan != null ? nhan : x.nhan;
    var bao = li.querySelector('.nk-co-bao');
    if (!n && !sua) { bao.textContent = 'Cô chọn một nhãn hoặc ghi lời sửa nhé.'; return; }
    bao.textContent = 'Đang gửi…';
    goi('POST', '/api/admin/nhat-ky/nhan', { uid: x.uid, ngay: x.ngay, nhan: n, sua: sua }, true).then(function (r) {
      x.nhan = r.nhan; x.sua = r.sua;
      li.classList.add('is-xong');
      li.querySelectorAll('[data-nhan]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-nhan') === r.nhan)); });
      bao.textContent = '✓ Đã gửi vào Hộp thư của em';
    }).catch(function (e) { bao.textContent = e.message; });
  }

  document.addEventListener('click', function (e) {
    var n = e.target.closest('[data-nghe]');
    if (n) { nghe(n.getAttribute('data-nghe')); return; }
    if (e.target.closest('#nkSua')) { S.sua = true; ve(); var o = $('nkCau'); if (o) o.focus(); return; }
    var li = e.target.closest('.nk-co-muc');
    if (li) {
      var t = e.target.closest('[data-nhan]');
      if (t) { guiCo(li, t.getAttribute('data-nhan')); return; }
      if (e.target.closest('[data-luu]')) guiCo(li, null);
    }
  });

  tai(0);
  if (pwCo()) taiCo(false); else moCoForm();
})();
