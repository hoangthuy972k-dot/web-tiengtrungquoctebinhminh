/* Trang Bao cao — tab "💬 Hỏi đáp": cau hoi hoc sinh gui tu nut "Hỏi cô" trong bai (hoi-co.js).
   Co tra loi / sua cau tra loi, ghim cau hay de hien duoi bai cho ca lop, xoa cau rac.
   Lan dau tra loi -> hoc sinh nhan thong bao (neu da bat). Loc: chua tra loi / da tra loi / dang ghim / tat ca, theo lop, theo cap.
   admin.js khong biet tab "hd": theo doi class "active" cua nut tab (giong tab gc).                                       */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw';
  var S = { d: null, loc: 'chua', lop: '', cap: '', dang: false, loi: '' };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function hop() { return $('#trHoiDap'); }
  function nutTab() { return $('.tr-tab[data-tab="hd"]'); }
  function dangMo() { var b = nutTab(); return !!(b && b.classList.contains('active')); }
  function goi(url, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ 'X-Admin-Password': pw() }, opts.headers || {});
    if (opts.body) opts.headers['Content-Type'] = 'application/json';
    return fetch(url, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401) throw new Error('Sai mật khẩu quản trị — đăng nhập lại nhé.');
        if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ.');
        return j;
      });
    });
  }
  function thoiGian(ms) {
    var d = new Date(ms);
    return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  }
  function demTab(n) {
    var el = $('#hdTabDem');
    if (!el) return;
    el.hidden = !n;
    el.textContent = n > 99 ? '99+' : String(n);
  }

  function tai() {
    if (!pw()) return Promise.resolve();
    S.dang = true; S.loi = '';
    var q = '?loc=' + S.loc + (S.lop ? '&lop=' + encodeURIComponent(S.lop) : '') + (S.cap ? '&cap=' + encodeURIComponent(S.cap) : '');
    return goi('/api/admin/hoi-co' + q).then(function (d) { S.d = d; demTab(d.soChua || 0); })
      .catch(function (e) { S.loi = e.message; })
      .then(function () { S.dang = false; if (dangMo()) ve(); });
  }
  function demNen() {
    if (!pw()) return;
    goi('/api/admin/hoi-co/dem').then(function (d) { demTab(d.soChua || 0); }).catch(function () { /* bo qua */ });
  }

  function ve() {
    var h = hop();
    if (!h) return;
    var d = S.d;
    var loc = [['chua', 'Chưa trả lời' + (d ? ' (' + d.soChua + ')' : '')], ['da', 'Đã trả lời'], ['ghim', '📌 Đang ghim'], ['tat', 'Tất cả' + (d ? ' (' + d.soTong + ')' : '')]];
    var dau =
      '<section class="admin-section hd-wrap">' +
        '<div class="admin-section-title">💬 Hỏi đáp trong bài</div>' +
        '<p class="tc-hint">Học sinh bấm <b>Hỏi cô</b> khi đang học một bài — câu hỏi tự kèm bài và bước. Cô trả lời ở đây; lần đầu trả lời em sẽ nhận thông báo (nếu em đã bật). ' +
          'Bấm <b>📌 Ghim</b> để câu hỏi hay hiện dưới bài đó cho cả lớp xem (chỉ hiện tên gọi của em, không hiện họ).</p>' +
        '<div class="gy-loc">' +
          loc.map(function (x) { return '<button type="button" class="gy-loc-nut' + (S.loc === x[0] ? ' is-on' : '') + '" data-hd-loc="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') +
          (d && d.lop.length ? '<label class="hd-chon">Lớp <select data-hd-lop><option value="">Tất cả</option><option value="-"' + (S.lop === '-' ? ' selected' : '') + '>Chưa vào lớp</option>' +
            d.lop.map(function (l) { return '<option value="' + esc(l.id) + '"' + (S.lop === l.id ? ' selected' : '') + '>' + esc(l.ten) + '</option>'; }).join('') + '</select></label>' : '') +
          (d && d.cap.length ? '<label class="hd-chon">Cấp <select data-hd-cap><option value="">Tất cả</option>' +
            d.cap.map(function (c) { return '<option value="' + esc(c.id) + '"' + (S.cap === c.id ? ' selected' : '') + '>' + esc(c.ten) + '</option>'; }).join('') + '</select></label>' : '') +
          '<button type="button" class="btn btn-outline gy-lammoi" data-hd-moi>🔄 Làm mới</button>' +
          (S.dang ? '<span class="tr-muted">Đang tải…</span>' : '') +
        '</div>';
    if (!d) { h.innerHTML = dau + '<p class="admin-empty">' + (S.loi ? '⚠️ ' + esc(S.loi) : 'Đang tải…') + '</p></section>'; return; }
    h.innerHTML = dau + (S.loi ? '<p class="gy-kq">⚠️ ' + esc(S.loi) + '</p>' : '') +
      (d.ds.length ? '<div class="gy-ds">' + d.ds.map(veMuc).join('') + '</div>'
        : '<p class="admin-empty">' + (S.loc === 'chua' ? 'Không còn câu hỏi nào chờ trả lời. 🎉' : 'Chưa có câu hỏi nào.') + '</p>') +
      '</section>';
  }
  function veMuc(x) {
    return '<article class="gy-muc hd-muc' + (x.tl ? '' : ' is-moi') + '" data-hd-id="' + esc(x.id) + '">' +
      '<header class="gy-dau">' +
        '<b class="gy-ten">' + esc(x.ten || 'Học sinh') + '</b>' +
        (x.tenLop ? '<span class="gy-loai">' + esc(x.tenLop) + '</span>' : '') +
        '<span class="gy-tg">' + esc(thoiGian(x.tao)) + '</span>' +
        (x.tl ? '' : '<span class="gy-moi">Chờ trả lời</span>') +
        (x.ghim ? '<span class="hd-ghim-nhan">📌 Đang ghim</span>' : '') +
      '</header>' +
      '<p class="gy-trang">📍 ' + esc(x.tenBai) + (x.buoc ? ' · ' + esc(x.buoc) : '') + '</p>' +
      (x.ngu ? '<p class="hd-ngu" lang="zh">“' + esc(x.ngu) + '”</p>' : '') +
      '<p class="gy-nd">' + esc(x.nd) + '</p>' +
      (x.tl ? '<p class="gy-tl"><b>Cô đã trả lời' + (x.tl.sua ? ' (đã sửa)' : '') + ':</b> ' + esc(x.tl.nd) + (x.xem ? ' <span class="tr-muted">· em đã xem</span>' : '') + '</p>' : '') +
      '<div class="gy-hanh-dong">' +
        '<label class="hd-an" for="hdTl-' + esc(x.id) + '">' + (x.tl ? 'Sửa câu trả lời' : 'Trả lời') + '</label>' +
        '<textarea class="gy-nhap" id="hdTl-' + esc(x.id) + '" rows="3" maxlength="1500" placeholder="' + (x.tl ? 'Sửa câu trả lời…' : 'Trả lời em này…') + '">' + (x.tl ? esc(x.tl.nd) : '') + '</textarea>' +
        '<button type="button" class="btn btn-primary" data-hd-tl>' + (x.tl ? 'Lưu sửa' : 'Gửi trả lời') + '</button>' +
        (x.tl ? '<button type="button" class="btn btn-outline" data-hd-ghim="' + (x.ghim ? '0' : '1') + '">' + (x.ghim ? 'Bỏ ghim' : '📌 Ghim dưới bài') + '</button>' : '') +
        '<button type="button" class="btn btn-ghost hd-xoa" data-hd-xoa>Xoá</button>' +
      '</div>' +
      '<p class="gy-kq" aria-live="polite"></p>' +
    '</article>';
  }

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!hop() || !hop().contains(t)) return;
    if (t.hasAttribute('data-hd-lop')) { S.lop = t.value; tai(); }
    else if (t.hasAttribute('data-hd-cap')) { S.cap = t.value; tai(); }
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('button');
    if (!t || !hop() || !hop().contains(t)) return;
    if (t.hasAttribute('data-hd-loc')) { S.loc = t.getAttribute('data-hd-loc'); S.d = S.d && Object.assign({}, S.d, { ds: [] }); ve(); tai(); return; }
    if (t.hasAttribute('data-hd-moi')) { tai(); return; }
    var muc = t.closest('[data-hd-id]');
    if (!muc) return;
    var id = muc.getAttribute('data-hd-id'), kq = muc.querySelector('.gy-kq');
    var url, body;
    if (t.hasAttribute('data-hd-tl')) {
      var nd = muc.querySelector('.gy-nhap').value.trim();
      if (!nd) { kq.textContent = 'Viết câu trả lời trước đã.'; return; }
      url = '/tra-loi'; body = { nd: nd };
    } else if (t.hasAttribute('data-hd-ghim')) {
      url = '/ghim'; body = { ghim: t.getAttribute('data-hd-ghim') === '1' };
    } else if (t.hasAttribute('data-hd-xoa')) {
      if (!window.confirm('Xoá hẳn câu hỏi này? Học sinh cũng không thấy nữa.')) return;
      url = '/xoa'; body = {};
    } else return;
    t.disabled = true;
    kq.textContent = 'Đang lưu…';
    goi('/api/admin/hoi-co/' + encodeURIComponent(id) + url, { method: 'POST', body: JSON.stringify(body) })
      .then(function (r) {
        kq.textContent = r.push === 'gui' ? '✓ Đã lưu và báo cho em.' : r.push === 'hoan' ? '✓ Đã lưu — thông báo sẽ gửi sau giờ yên lặng.' : '✓ Đã lưu.';
        return tai();
      })
      .catch(function (err) { kq.textContent = err.message; t.disabled = false; });
  });

  function dongBo() {
    var h = hop();
    if (!h) return;
    var on = dangMo();
    h.hidden = !on;
    if (!on) return;
    var c = $('#trClass'), dt = $('#trDetail');
    if (c) c.hidden = true;
    if (dt) dt.hidden = true;
    ve();
    if (!S.dang) tai();
  }
  var b = nutTab();
  if (b && window.MutationObserver) new MutationObserver(dongBo).observe(b, { attributes: true, attributeFilter: ['class'] });
  // So cau chua tra loi tren nut tab: luc vao trang + moi 2 phut
  setTimeout(demNen, 900);
  var dash = $('#adminDash');
  if (dash && window.MutationObserver) new MutationObserver(function () { if (!dash.hidden) { demNen(); if (dangMo()) dongBo(); } }).observe(dash, { attributes: true, attributeFilter: ['hidden'] });
  setInterval(function () { if (!document.hidden) demNen(); }, 120000);
  window.__trHoiDap = { render: dongBo };
})();
