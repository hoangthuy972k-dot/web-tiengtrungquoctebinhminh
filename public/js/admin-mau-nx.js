/* Trang quản trị — "📚 Nhận xét mẫu" khi cô chấm bài (tab 📚 Khóa học › Chấm bài, đề ôn).
   Nút [data-maunx] nằm cạnh ô nhận xét (.kh-a-nx): bấm → bảng mẫu lỗi điển hình của học sinh Việt
   (了/过/着, 的/地/得, 把, trật tự thời gian – nơi chốn, lượng từ, 就/才, thanh điệu, nét chữ…), mỗi mẫu ghi
   vì sao sai – cách sửa – ví dụ đúng. Bấm "Chèn" → thêm vào ô nhận xét, cô sửa tiếp cho hợp bài.
   Cô thêm / sửa / ẩn mẫu của mình — lưu trên máy chủ (khoa-hoc.js: /api/admin/khoa-hoc/mau-nx). Mẫu gốc: mau-nhan-xet.js.
   Không phát âm thanh. */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw';
  var S = { d: null, dang: null, o: null, nx: null, nhom: '', tim: '', sua: null, daChen: {}, loi: '' };

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function boDau(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  function api(method, url, body) {
    return fetch(url, {
      method: method,
      headers: body ? { 'Content-Type': 'application/json', 'X-Admin-Password': pw() } : { 'X-Admin-Password': pw() },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401) throw new Error('Sai mật khẩu quản trị — đăng nhập lại nhé.');
        if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ (' + r.status + ').');
        return j;
      });
    });
  }
  function tai() {
    if (S.d) return Promise.resolve(S.d);
    if (!S.dang) S.dang = api('GET', '/api/admin/khoa-hoc/mau-nx').then(function (d) { S.d = d; S.dang = null; return d; }, function (e) { S.dang = null; throw e; });
    return S.dang;
  }
  function nhan(d) { S.d = d; }
  function tenNhom(k) { var n = ((S.d && S.d.nhom) || []).filter(function (x) { return x.k === k; })[0]; return n ? n.ten : ''; }

  /* ---------- chèn vào ô nhận xét ---------- */
  function chen(nd) {
    var t = S.nx;
    if (!t) return;
    var cu = t.value.replace(/\s+$/, '');
    var max = Number(t.getAttribute('maxlength')) || 1500;
    var moi = cu ? cu + '\n' + nd : nd;
    if (moi.length > max) { S.loi = 'Nhận xét dài quá ' + max + ' chữ — cô rút gọn bớt rồi chèn tiếp nhé.'; ve(); return false; }
    t.value = moi;
    try { t.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { /* bo qua */ }
    if (t.rows < 6) t.rows = 6;
    return true;
  }

  /* ---------- vẽ bảng mẫu ---------- */
  function dsLoc() {
    var q = boDau(S.tim).trim();
    return ((S.d && S.d.mau) || []).filter(function (m) {
      if (S.nhom && m.nhom !== S.nhom) return false;
      if (!q) return true;
      return boDau(m.ten + ' ' + m.nd).indexOf(q) >= 0;
    });
  }
  function veForm() {
    var m = S.sua;
    return '<form class="mnx-form" id="mnxForm"><h4>' + (m.id ? (m.goc ? 'Sửa mẫu gốc (lưu thành bản của cô)' : 'Sửa mẫu của cô') : 'Thêm mẫu của cô') + '</h4>' +
      '<label>Nhóm <select name="nhom">' + S.d.nhom.map(function (n) { return '<option value="' + esc(n.k) + '"' + (n.k === (m.nhom || 'chung') ? ' selected' : '') + '>' + esc(n.ten) + '</option>'; }).join('') + '</select></label>' +
      '<label>Tên mẫu (để cô tìm) <input name="ten" maxlength="80" required value="' + esc(m.ten || '') + '" placeholder="VD: 了 – việc đã xong"></label>' +
      '<label>Nội dung em sẽ đọc <small>(nên có: vì sao sai · cách sửa · ví dụ đúng)</small><textarea name="nd" rows="5" maxlength="600" required placeholder="【…】 Vì sao sai: … Cách sửa: … Ví dụ đúng: …">' + esc(m.nd || '') + '</textarea></label>' +
      '<div class="mnx-nut-hang"><button type="submit" class="btn btn-primary">Lưu mẫu</button><button type="button" class="btn btn-outline" data-huy>Hủy</button></div></form>';
  }
  function veDs() {
    var ds = dsLoc();
    if (!ds.length) return '<p class="tr-muted mnx-trong">Không có mẫu nào khớp. Cô thử từ khác, hoặc thêm mẫu mới.</p>';
    return '<ul class="mnx-ds">' + ds.map(function (m) {
      return '<li class="mnx-muc' + (S.daChen[m.id] ? ' is-chen' : '') + '">' +
        '<div class="mnx-dau"><b>' + esc(m.ten) + '</b><span class="mnx-nhan">' + esc(tenNhom(m.nhom)) + (m.goc ? (m.daSua ? ' · đã sửa' : '') : ' · của cô') + '</span></div>' +
        '<p class="mnx-nd">' + esc(m.nd) + '</p>' +
        '<div class="mnx-nut-hang"><button type="button" class="btn btn-primary mnx-chen" data-chen="' + esc(m.id) + '">' + (S.daChen[m.id] ? '✓ Đã chèn · chèn lại' : 'Chèn vào nhận xét') + '</button>' +
        '<button type="button" class="btn btn-outline" data-sua="' + esc(m.id) + '">Sửa</button>' +
        '<button type="button" class="btn btn-outline" data-xoa="' + esc(m.id) + '">' + (m.goc ? (m.daSua ? 'Về bản gốc' : 'Ẩn') : 'Xóa') + '</button></div></li>';
    }).join('') + '</ul>';
  }
  function ve() {
    var o = S.o;
    if (!o) return;
    var hop = $('.mnx-than', o);
    if (!S.d) { hop.innerHTML = '<p class="tr-muted">' + (S.loi ? esc(S.loi) : 'Đang tải mẫu…') + '</p>'; return; }
    var nhom = '<div class="mnx-nhom" role="group" aria-label="Lọc theo nhóm lỗi"><button type="button" class="kh-a-chip' + (!S.nhom ? ' is-chon' : '') + '" data-nhom="">Tất cả</button>' +
      S.d.nhom.map(function (n) { return '<button type="button" class="kh-a-chip' + (S.nhom === n.k ? ' is-chon' : '') + '" data-nhom="' + esc(n.k) + '">' + esc(n.ten) + '</button>'; }).join('') + '</div>';
    hop.innerHTML = (S.loi ? '<p class="mnx-loi" role="alert">' + esc(S.loi) + '</p>' : '') +
      (S.sua ? veForm() :
        '<div class="mnx-cong"><input type="search" id="mnxTim" placeholder="Tìm mẫu: 了, lượng từ, thanh điệu…" value="' + esc(S.tim) + '" aria-label="Tìm mẫu nhận xét">' +
        '<button type="button" class="btn btn-outline" data-moi>＋ Mẫu mới</button>' +
        '<button type="button" class="btn btn-outline" data-luunx' + (S.nx && S.nx.value.trim() ? '' : ' disabled') + ' title="Lưu nội dung đang viết trong ô nhận xét thành mẫu">Lưu nhận xét đang viết thành mẫu</button></div>' +
        nhom + veDs() +
        (S.d.soAn ? '<p class="mnx-an"><button type="button" class="kh-a-chip" data-hienlai>Hiện lại ' + S.d.soAn + ' mẫu gốc đã ẩn</button></p>' : ''));
    S.loi = '';
    var tim = $('#mnxTim', o);
    if (tim) tim.addEventListener('input', function () {
      S.tim = tim.value;
      var c = tim.selectionStart;
      $('.mnx-ds, .mnx-trong', o).outerHTML = veDs();
      tim.focus(); try { tim.setSelectionRange(c, c); } catch (e) { /* bo qua */ }
    });
    var f = $('#mnxForm', o);
    if (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var b = { id: S.sua.id || '', nhom: f.nhom.value, ten: f.ten.value.trim(), nd: f.nd.value.trim() };
        $all('button', f).forEach(function (x) { x.disabled = true; });
        api('POST', '/api/admin/khoa-hoc/mau-nx', b).then(function (d) { nhan(d); S.sua = null; ve(); })
          .catch(function (er) { S.loi = er.message; ve(); });
      });
      $('[name="ten"]', f).focus();
    }
  }
  function timMau(id) { return ((S.d && S.d.mau) || []).filter(function (m) { return m.id === id; })[0] || null; }
  function bam(e) {
    var o = S.o, b;
    if (!o) return;
    if (e.target === o || e.target.closest('[data-dongmnx]')) { dong(); return; }
    if ((b = e.target.closest('[data-chen]'))) {
      var m = timMau(b.getAttribute('data-chen'));
      if (m && chen(m.nd) !== false) { S.daChen[m.id] = 1; b.textContent = '✓ Đã chèn · chèn lại'; b.closest('.mnx-muc').classList.add('is-chen'); var dl = $('.mnx-dachen', o); if (dl) dl.textContent = 'Đã chèn ' + Object.keys(S.daChen).length + ' mẫu — cô sửa lại trong ô nhận xét cho hợp bài.'; }
      return;
    }
    if ((b = e.target.closest('[data-nhom]'))) { S.nhom = b.getAttribute('data-nhom'); ve(); return; }
    if (e.target.closest('[data-moi]')) { S.sua = { nhom: S.nhom || 'chung' }; ve(); return; }
    if (e.target.closest('[data-luunx]')) { S.sua = { nhom: S.nhom || 'chung', nd: S.nx ? S.nx.value.trim().slice(0, 600) : '' }; ve(); return; }
    if (e.target.closest('[data-huy]')) { S.sua = null; ve(); return; }
    if ((b = e.target.closest('[data-sua]'))) { var ms = timMau(b.getAttribute('data-sua')); if (ms) { S.sua = { id: ms.id, goc: ms.goc, nhom: ms.nhom, ten: ms.ten, nd: ms.nd }; ve(); } return; }
    if ((b = e.target.closest('[data-xoa]'))) {
      var mx = timMau(b.getAttribute('data-xoa'));
      if (!mx) return;
      var hoi = mx.goc ? (mx.daSua ? 'Bỏ bản cô đã sửa, quay về mẫu gốc "' + mx.ten + '"?' : 'Ẩn mẫu gốc "' + mx.ten + '"? (hiện lại được bất cứ lúc nào)') : 'Xóa mẫu "' + mx.ten + '" của cô?';
      if (!window.confirm(hoi)) return;
      api('DELETE', '/api/admin/khoa-hoc/mau-nx/' + encodeURIComponent(mx.id)).then(function (d) { nhan(d); ve(); }).catch(function (er) { S.loi = er.message; ve(); });
      return;
    }
    if (e.target.closest('[data-hienlai]')) {
      api('POST', '/api/admin/khoa-hoc/mau-nx/hien-lai', {}).then(function (d) { nhan(d); ve(); }).catch(function (er) { S.loi = er.message; ve(); });
    }
  }
  function mo(nx) {
    dong();
    S.nx = nx; S.daChen = {}; S.sua = null; S.loi = '';
    var o = document.createElement('div');
    o.className = 'mnx-modal';
    o.innerHTML = '<div class="mnx-hop" role="dialog" aria-modal="true" aria-labelledby="mnxTen">' +
      '<div class="mnx-tieu"><h3 id="mnxTen">📚 Nhận xét mẫu</h3><button type="button" class="btn btn-primary" data-dongmnx>Xong</button></div>' +
      '<p class="tr-muted mnx-dachen">Bấm "Chèn" để thêm vào ô nhận xét (chèn được nhiều mẫu), rồi sửa lại cho hợp bài của em.</p>' +
      '<div class="mnx-than"></div></div>';
    document.body.appendChild(o);
    S.o = o;
    o.addEventListener('click', bam);
    ve();
    tai().then(ve, function (er) { S.loi = er.message; ve(); });
  }
  function dong() {
    if (!S.o) return;
    S.o.remove();
    S.o = null;
    if (S.nx) { try { S.nx.focus(); S.nx.setSelectionRange(S.nx.value.length, S.nx.value.length); } catch (e) { /* bo qua */ } }
  }
  // Esc: chi dong bang mau (khong dong luon cua so cham bai phia sau)
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && S.o) { e.stopPropagation(); e.preventDefault(); dong(); }
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-maunx]');
    if (!b) return;
    var p = b.parentElement, nx = null;
    while (p && !nx) { nx = $('.kh-a-nx', p); p = p.parentElement; }
    if (nx) mo(nx);
  });
})();
