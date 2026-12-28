/* Hồ sơ của em (/tai-khoan) — máy chủ ho-so.js: GET /api/ho-so { ten, bietDanh, avatar } · POST /api/ho-so { bietDanh, avatar }.
   Ghép hình từ các phần vẽ sẵn (hinh-dai-dien.js). Lưu xong ghi nhớ vào localStorage 'hyv_ho_so' để trang chủ hiện ngay. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var H = window.HinhDaiDien;
  var NHOM = { mat: ['da', 'mat', 'mieng', 'ma'], toc: ['toc', 'mauToc'], ao: ['ao', 'phu'], nen: ['nen'] };
  var MAU = { da: 1, mauToc: 1, ao: 1, nen: 1 }; // phan chon bang o mau
  var S = { cfg: null, goc: '', ten: '', bietDanh: '', nhom: 'mat', uid: '' };

  function auth() { try { return JSON.parse(localStorage.getItem('hyv_auth') || 'null') || null; } catch (e) { return null; } }
  function token() { var a = auth(); return a && a.token ? a.token : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function goiTen(t) { var p = String(t || '').trim().split(/\s+/); return p[p.length - 1] || 'Em'; }

  function trangThai() { return JSON.stringify({ c: S.cfg, b: $('tkBietDanh').value.trim() }); }
  function veXem() {
    var bd = $('tkBietDanh').value.trim();
    $('tkHinh').innerHTML = H.ve(S.cfg, { co: 168, nhan: 'Hình đại diện của em' });
    $('tkTenXem').textContent = bd || goiTen(S.ten);
    $('tkTenThat').textContent = bd ? 'Tên thật: ' + S.ten : '';
    $('tkLuu').classList.toggle('is-doi', trangThai() !== S.goc);
  }
  function veChon() {
    var html = NHOM[S.nhom].map(function (k) {
      var P = H.PHAN[k];
      var o = P.ds.map(function (v, i) {
        var on = S.cfg[k] === i;
        var nd;
        if (MAU[k]) nd = '<span class="tk-mau" style="background:' + v + '"></span>';
        else { var thu = Object.assign({}, S.cfg); thu[k] = i; nd = H.ve(thu, { co: 60 }); }
        var ten = MAU[k] ? P.ten + ' ' + (i + 1) : v;
        return '<button type="button" class="tk-o' + (MAU[k] ? ' is-mau' : '') + (on ? ' is-on' : '') + '" data-k="' + k + '" data-i="' + i + '" aria-pressed="' + on + '" aria-label="' + esc(ten) + '" title="' + esc(ten) + '">' +
          nd + (MAU[k] ? '' : '<small>' + esc(v) + '</small>') + '</button>';
      }).join('');
      return '<div class="tk-phan"><h3>' + esc(P.ten) + '</h3><div class="tk-luoi' + (MAU[k] ? ' is-mau' : '') + '">' + o + '</div></div>';
    }).join('');
    $('tkChon').innerHTML = html;
    [].forEach.call(document.querySelectorAll('#tkTab [role="tab"]'), function (b) { b.setAttribute('aria-selected', b.getAttribute('data-nhom') === S.nhom ? 'true' : 'false'); });
  }

  function nhoMay(x) {
    try { localStorage.setItem('hyv_ho_so', JSON.stringify({ uid: S.uid, bietDanh: x.bietDanh || '', avatar: x.avatar || null, ms: Date.now() })); } catch (e) { /* bo qua */ }
  }

  function luu() {
    var nut = $('tkLuu'), tb = $('tkLuuTb');
    nut.disabled = true;
    tb.className = 'tk-luu';
    tb.textContent = 'Đang lưu…';
    fetch('/api/ho-so', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ bietDanh: $('tkBietDanh').value, avatar: S.cfg }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.error || 'Chưa lưu được, em thử lại nhé.'); return d; }); })
      .then(function (d) {
        S.cfg = H.chuan(d.avatar);
        $('tkBietDanh').value = d.bietDanh || '';
        S.goc = trangThai();
        nhoMay(d);
        tb.className = 'tk-luu is-ok';
        tb.textContent = '✓ Đã lưu! Các bạn trong lớp sẽ thấy hình mới của em.';
        veXem();
      })
      .catch(function (e) { tb.className = 'tk-luu is-loi'; tb.textContent = e.message; })
      .then(function () { nut.disabled = false; });
  }

  function tai() {
    var a = auth();
    if (!token()) { $('tkThong').innerHTML = '👋 <a href="/?ve=' + encodeURIComponent('/tai-khoan') + '#dang-nhap">Đăng nhập</a> để tự ghép hình đại diện và đặt biệt danh.'; return; }
    S.uid = a && a.user && a.user.id || '';
    fetch('/api/ho-so', { headers: { Authorization: 'Bearer ' + token() } }).then(function (r) {
      if (r.status === 401) throw { dn: 1 };
      if (!r.ok) throw {};
      return r.json();
    }).then(function (d) {
      S.ten = d.ten || '';
      S.cfg = d.avatar ? H.chuan(d.avatar) : H.macDinh(S.uid ? S.uid.slice(0, 8) : S.ten);
      $('tkBietDanh').value = d.bietDanh || '';
      S.goc = d.avatar ? trangThai() : '';
      if (d.avatar || d.bietDanh) nhoMay(d);
      $('tkThong').textContent = d.avatar ? 'Chạm vào từng phần bên dưới để đổi. Xong nhớ bấm “Lưu hồ sơ”.' : 'Đây là hình máy tự chọn cho em. Chạm vào từng phần để ghép hình của riêng em, rồi bấm “Lưu hồ sơ”.';
      $('tkKhung').hidden = false;
      veXem();
      veChon();
    }).catch(function (e) {
      $('tkThong').innerHTML = e && e.dn ? '👋 <a href="/?ve=' + encodeURIComponent('/tai-khoan') + '#dang-nhap">Đăng nhập</a> để tự ghép hình đại diện và đặt biệt danh.' : 'Chưa tải được hồ sơ — em thử tải lại trang nhé.';
    });
  }

  $('tkChon').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-k]');
    if (!b) return;
    S.cfg[b.getAttribute('data-k')] = +b.getAttribute('data-i');
    veXem();
    veChon();
  });
  $('tkTab').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-nhom]');
    if (!b) return;
    S.nhom = b.getAttribute('data-nhom');
    veChon();
  });
  $('tkNgauNhien').addEventListener('click', function () { S.cfg = H.ngauNhien(); veXem(); veChon(); });
  $('tkLuu').addEventListener('click', luu);
  $('tkBietDanh').addEventListener('input', function () { $('tkLuuTb').textContent = ''; veXem(); });
  window.addEventListener('beforeunload', function (e) { if (S.cfg && trangThai() !== S.goc && S.goc) { e.preventDefault(); e.returnValue = ''; } });
  tai();
})();
