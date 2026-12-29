/* 🔔 Hộp thư trong web (2026-12-29) — tin cô gửi cho em: bài tập mới, bài đã chấm / cần làm lại, cô trả lời câu hỏi,
   cô tổng kết buổi học, lời chúc Tết. Máy chủ: hop-thu.js (GET /api/hop-thu, POST /api/hop-thu/da-doc).
   Hiện: mục "🔔 Hộp thư" trong menu (số tin mới), chấm đỏ trên nút Menu ở thanh dưới, dòng báo trên trang chủ khi có tin mới.
   Chỉ khi đã đăng nhập. Không phát âm thanh. */
(function () {
  'use strict';
  if (window.HopThu) return;
  var D = null, luc = 0, dang = false, daTai = '', H = null;
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function luc2(ms) {
    var p = Math.floor((Date.now() - ms) / 60000);
    if (p < 1) return 'vừa xong';
    if (p < 60) return p + ' phút trước';
    if (p < 24 * 60) return Math.floor(p / 60) + ' giờ trước';
    var d = new Date(ms + 7 * 3600 * 1000);
    return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1);
  }

  function ve() {
    var moi = D ? D.moi : 0, co = !!D;
    var nav = document.getElementById('navHopThu');
    if (nav) {
      nav.hidden = !co;
      var c = nav.querySelector('.ht3-dem');
      if (c) { c.textContent = moi > 9 ? '9+' : String(moi); c.hidden = !moi; }
    }
    var bn = document.getElementById('bnMenu');
    if (bn) bn.classList.toggle('co-tin', moi > 0);
    var bao = document.getElementById('ht3Bao');
    var home = document.getElementById('home');
    if (moi > 0 && home) {
      if (!bao) {
        bao = document.createElement('button');
        bao.type = 'button'; bao.id = 'ht3Bao'; bao.className = 'ht3-bao';
        bao.addEventListener('click', mo);
        var sau = home.querySelector(':scope > .tim-mo');
        if (sau) sau.insertAdjacentElement('afterend', bao); else home.insertBefore(bao, home.firstChild);
      }
      var dau = D.ds[0];
      bao.innerHTML = '<span class="ht3-chuong" aria-hidden="true">🔔</span><span class="ht3-bao-chu"><b>Em có ' + moi + ' tin mới từ cô</b>' +
        (dau ? '<small>' + esc(dau.t) + '</small>' : '') + '</span><span class="ht3-mui" aria-hidden="true">›</span>';
      bao.hidden = false;
    } else if (bao) bao.hidden = true;
  }

  function tai(ep) {
    var t = token();
    if (!t) { daTai = ''; D = null; ve(); return; }
    if (dang || (!ep && t === daTai && Date.now() - luc < 60000)) return;
    dang = true; daTai = t;
    fetch('/api/hop-thu', { headers: { Authorization: 'Bearer ' + t } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.ds) { D = d; daTai = t; luc = Date.now(); ve(); if (H && !H.hidden) veHop(); } })
      .catch(function () { /* mang loi: giu nguyen */ })
      .then(function () { dang = false; });
  }

  function dung() {
    H = document.createElement('div');
    H.className = 'ht3';
    H.hidden = true;
    H.setAttribute('role', 'dialog'); H.setAttribute('aria-modal', 'true'); H.setAttribute('aria-labelledby', 'ht3Tieu');
    H.innerHTML = '<div class="ht3-hop"><div class="ht3-dau"><h2 id="ht3Tieu">🔔 Hộp thư của em</h2><button type="button" class="ht3-dong">Đóng</button></div><div class="ht3-ds" id="ht3Ds"></div></div>';
    document.body.appendChild(H);
    H.addEventListener('click', function (e) {
      if (e.target === H || e.target.closest('.ht3-dong')) { dong(); return; }
      if (e.target.closest('a')) setTimeout(dong, 0);
    });
    document.addEventListener('keydown', function (e) { if (H && !H.hidden && e.key === 'Escape') dong(); });
  }
  function veHop() {
    var o = H.querySelector('#ht3Ds');
    if (!D) { o.innerHTML = '<p class="ht3-trong">Đang tải…</p>'; return; }
    if (!D.ds.length) { o.innerHTML = '<p class="ht3-trong">Chưa có tin nào. Khi cô giao bài, chấm bài hay trả lời câu hỏi, tin sẽ nằm ở đây.</p>'; return; }
    var doc = D.docTruoc != null ? D.docTruoc : D.doc;
    o.innerHTML = '<ul>' + D.ds.map(function (x) {
      return '<li><a class="ht3-tin' + (x.ms > doc ? ' is-moi' : '') + '" href="' + esc(x.u || '/') + '">' +
        '<span class="ht3-t">' + esc(x.t) + (x.ms > doc ? ' <i>Mới</i>' : '') + '</span>' +
        (x.b ? '<span class="ht3-b">' + esc(x.b) + '</span>' : '') +
        '<span class="ht3-luc">' + esc(luc2(x.ms)) + '</span></a></li>';
    }).join('') + '</ul><p class="ht3-nho">Tin được giữ 30 ngày.</p>';
  }
  function mo() {
    if (!H) dung();
    H.hidden = false;
    document.documentElement.classList.add('tn2-mo');
    veHop();
    if (!D) { tai(true); return; }
    if (D.moi > 0) {
      D.docTruoc = D.doc; // giu nhan "Mới" trong luc dang xem
      D.doc = Date.now(); D.moi = 0; ve();
      var t = token();
      if (t) fetch('/api/hop-thu/da-doc', { method: 'POST', headers: { Authorization: 'Bearer ' + t } }).catch(function () { /* bo qua */ });
    }
    setTimeout(function () { var b = H.querySelector('.ht3-dong'); if (b) b.focus(); }, 30);
  }
  function dong() {
    if (!H || H.hidden) return;
    H.hidden = true;
    document.documentElement.classList.remove('tn2-mo');
    if (D) delete D.docTruoc;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-hop-thu]');
    if (!b) return;
    e.preventDefault();
    var sb = document.getElementById('appSidebar');
    if (sb && sb.contains(b) && sb.classList.contains('is-open')) { var t = document.getElementById('sidebarToggle'); if (t) t.click(); }
    mo();
  });
  function khoiDong() {
    setTimeout(function () { tai(true); }, 1200);
    setInterval(function () { var t = token(); if (t !== daTai) tai(true); }, 5000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tai(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', khoiDong); else khoiDong();
  window.HopThu = { mo: mo, taiLai: function () { tai(true); } };
})();
