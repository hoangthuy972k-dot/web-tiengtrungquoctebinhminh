/* Trang quan tri — tab "📣 Cô nhắn" (2026-12-27): loi nhan ngan cua co hien thanh bong "Cô nhắn" trong hang Tin 24 gio
   o trang chu hoc sinh (may chu: tin-ngay.js, GET/POST /api/admin/tin-ngay). Co link (tuy chon) + ngay het han (tuy chon).
   De trong = an bong. admin.js khong biet tab nay: file nay tu them nut tab + khung, bam nut thi goi window.__tr.showTab
   (cac tab khac tu tat), roi theo doi class "active" de hien / an khung (giong admin-bang-vang.js). */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw';
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function goi(body) {
    return fetch('/api/admin/tin-ngay', { method: body ? 'POST' : 'GET', headers: Object.assign({ 'X-Admin-Password': pw() }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined })
      .catch(function () { throw new Error('Không kết nối được máy chủ.'); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (r.status === 401) throw new Error('Sai mật khẩu quản trị — đăng nhập lại nhé.'); if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ.'); return j; }); });
  }

  var tabs = $('.tr-tab[data-tab="bvang"]') || $('.tr-tab:last-of-type');
  if (!tabs || !tabs.parentNode) return;
  var nut = document.createElement('button');
  nut.type = 'button'; nut.className = 'tr-tab'; nut.setAttribute('data-tab', 'tinngay'); nut.setAttribute('role', 'tab'); nut.setAttribute('aria-selected', 'false');
  nut.textContent = '📣 Cô nhắn';
  tabs.parentNode.insertBefore(nut, tabs.nextSibling);
  var hop = document.createElement('div');
  hop.id = 'trTinNgay'; hop.hidden = true;
  var neo = $('#trBangVang');
  if (neo && neo.parentNode) neo.parentNode.insertBefore(hop, neo.nextSibling); else document.body.appendChild(hop);

  nut.addEventListener('click', function () {
    if (window.__tr && window.__tr.showTab) window.__tr.showTab('tinngay');
    else { Array.prototype.forEach.call(document.querySelectorAll('.tr-tab'), function (b) { b.classList.toggle('active', b === nut); }); }
  });

  var S = { co: null, homNay: '', tb: '' };
  function ve() {
    var c = S.co || {};
    var dangHien = c.text && (!c.han || c.han >= S.homNay);
    hop.innerHTML = '<section class="admin-section"><div class="admin-section-title">📣 Cô nhắn — bong “Cô nhắn” trong Tin 24 giờ</div>' +
      '<p class="tr-hint">Lời nhắn ngắn hiện thành một bong tròn đầu tiên ở hàng <b>Tin 24 giờ</b> trên trang chủ của mọi học sinh (cả khách). Em nào chưa xem sẽ thấy vòng màu. Sửa lời nhắn thì vòng màu hiện lại. <b>Để trống rồi Lưu thì bong ẩn.</b></p>' +
      '<div class="aw-luoi">' +
        '<label class="aw-o is-rong"><span>Lời nhắn (tối đa 280 chữ)</span><textarea id="tnText" rows="4" maxlength="280" placeholder="Ví dụ: Tối nay 19:30 lớp mình ôn Bài 5 nhé! Các em xem lại từ mới trước 😊">' + esc(c.text || '') + '</textarea></label>' +
        '<label class="aw-o"><span>Link khi bấm nút (không bắt buộc)</span><input id="tnLink" type="text" inputmode="url" maxlength="300" value="' + esc(c.link || '') + '" placeholder="/moi-ngay hoặc https://…"></label>' +
        '<label class="aw-o"><span>Chữ trên nút</span><input id="tnLinkTen" type="text" maxlength="30" value="' + esc(c.linkTen || '') + '" placeholder="Mở xem"></label>' +
        '<label class="aw-o"><span>Hiện đến hết ngày (không bắt buộc)</span><input id="tnHan" type="date" value="' + esc(c.han || '') + '" min="' + esc(S.homNay) + '"></label>' +
      '</div>' +
      '<div class="aw-cong-cu"><button type="button" class="btn btn-primary" data-tn="luu">Lưu</button>' +
        (c.text ? '<button type="button" class="btn btn-outline" data-tn="xoa">Gỡ lời nhắn</button>' : '') +
        '<span class="tr-muted" role="status" id="tnTb">' + esc(S.tb) + '</span></div>' +
      '<p class="tr-muted">Đang: ' + (dangHien ? '<b>hiện</b> cho học sinh' + (c.han ? ' đến hết ngày ' + esc(c.han.split('-').reverse().join('/')) : ' (không hết hạn)') : c.text ? '<b>đã hết hạn</b> — học sinh không thấy nữa' : '<b>ẩn</b> (chưa có lời nhắn)') + '</p>' +
      '</section>';
  }
  function tai() {
    goi().then(function (d) { S.co = d.co; S.homNay = d.homNay; ve(); }).catch(function (e) { hop.innerHTML = '<p class="admin-empty">⚠️ ' + esc(e.message) + '</p>'; });
  }
  hop.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tn]');
    if (!b) return;
    var xoa = b.getAttribute('data-tn') === 'xoa';
    if (xoa && !confirm('Gỡ lời nhắn khỏi trang chủ học sinh?')) return;
    var body = xoa ? { text: '' } : { text: ($('#tnText').value || '').trim(), link: ($('#tnLink').value || '').trim(), linkTen: ($('#tnLinkTen').value || '').trim(), han: $('#tnHan').value || '' };
    b.disabled = true;
    goi(body).then(function (d) { S.co = d.co; S.homNay = d.homNay; S.tb = d.co.text ? 'Đã lưu. Học sinh thấy ngay khi mở lại trang chủ.' : 'Đã gỡ lời nhắn.'; ve(); })
      .catch(function (er) { b.disabled = false; $('#tnTb').textContent = '⚠️ ' + er.message; });
  });

  if (window.MutationObserver) {
    new MutationObserver(function () {
      var on = nut.classList.contains('active'), truoc = !hop.hidden;
      hop.hidden = !on;
      if (!on) return;
      ['#trClass', '#trDetail'].forEach(function (s) { var x = $(s); if (x) x.hidden = true; });
      if (!truoc) { S.tb = ''; hop.innerHTML = '<p class="admin-empty">Đang tải…</p>'; tai(); }
    }).observe(nut, { attributes: true, attributeFilter: ['class'] });
  }
})();
