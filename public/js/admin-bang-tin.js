/* Trang quan tri — tab "📰 Tin học sinh" (2026-12-27): co duyet tin hoc sinh tu dang tren /bang-tin (may chu: bang-tin-hs.js).
   - Tin bi bao cao / dang tu an len dau, roi tin moi nhat. Moi tin: ten that + lop, chu, the dinh kem, anh nho, ly do bao cao.
   - Viec: Ẩn / Hiện (hien = da xem, bo an do bao cao) · Xoá (xoa ca anh) · Chặn đăng / Bỏ chặn tung em.
   Tu them nut tab + khung (giong admin-tin-ngay.js), bam nut thi goi window.__tr.showTab. */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw';
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function goi(url, body) {
    return fetch(url, { method: body ? 'POST' : 'GET', headers: Object.assign({ 'X-Admin-Password': pw() }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined })
      .catch(function () { throw new Error('Không kết nối được máy chủ.'); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (r.status === 401) throw new Error('Sai mật khẩu quản trị — đăng nhập lại nhé.'); if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ.'); return j; }); });
  }
  function luc(ms) {
    var d = new Date(ms);
    return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  var neoTab = $('.tr-tab[data-tab="tinngay"]') || $('.tr-tab[data-tab="bvang"]') || $('.tr-tab:last-of-type');
  if (!neoTab || !neoTab.parentNode) return;
  var nut = document.createElement('button');
  nut.type = 'button'; nut.className = 'tr-tab'; nut.setAttribute('data-tab', 'bangtin'); nut.setAttribute('role', 'tab'); nut.setAttribute('aria-selected', 'false');
  nut.textContent = '📰 Tin học sinh';
  neoTab.parentNode.insertBefore(nut, neoTab.nextSibling);
  var hop = document.createElement('div');
  hop.id = 'trBangTin'; hop.hidden = true;
  var neo = $('#trTinNgay') || $('#trBangVang');
  if (neo && neo.parentNode) neo.parentNode.insertBefore(hop, neo.nextSibling); else document.body.appendChild(hop);
  var css = document.createElement('style');
  css.textContent =
    '.abt-ds{display:grid;gap:12px;margin-top:12px}' +
    '.abt-tin{display:grid;grid-template-columns:96px 1fr;gap:12px;padding:12px;border:1px solid #e6e2da;border-radius:14px;background:#fff}' +
    '.abt-tin.is-an{background:#fdf5e6;border-color:#f2bf6b}.abt-tin.is-bao{border-color:#dc4b3e;box-shadow:0 0 0 2px #f8d7d2}' +
    '.abt-anh{width:96px;height:96px;border-radius:10px;background:#f3f1ec;display:grid;place-items:center;overflow:hidden;font-size:.75rem;color:#6b645c;cursor:zoom-in}' +
    '.abt-anh img{width:100%;height:100%;object-fit:cover}.abt-anh.is-trong{cursor:default;font-size:1.6rem}' +
    '.abt-dau{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline}.abt-dau b{font-size:1rem}.abt-phu{color:#6b645c;font-size:.82rem}' +
    '.abt-chu{margin:6px 0;white-space:pre-wrap;overflow-wrap:anywhere}.abt-the{display:inline-block;margin:2px 0 6px;padding:4px 10px;border-radius:10px;background:#fdf5e6;font-size:.85rem}' +
    '.abt-nhan{display:inline-block;padding:1px 8px;border-radius:999px;font-size:.75rem;font-weight:700}.abt-nhan.do{background:#f8d7d2;color:#8a241d}.abt-nhan.vang{background:#fdf5e6;color:#8a5a0f}.abt-nhan.xanh{background:#e9f6ee;color:#1a7d44}' +
    '.abt-bao{margin:6px 0;padding:6px 10px;border-radius:10px;background:#fdefec;font-size:.84rem}.abt-bao li{margin:2px 0}' +
    '.abt-nut{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.abt-nut .btn{min-height:34px;padding:4px 12px;font-size:.85rem}' +
    '.abt-loc{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.abt-loc button.active{background:#c8372d;color:#fff;border-color:#c8372d}' +
    '.abt-xem-to{position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.75);display:grid;place-items:center;cursor:zoom-out}.abt-xem-to img{max-width:94vw;max-height:90vh;border-radius:8px}' +
    '@media(max-width:560px){.abt-tin{grid-template-columns:72px 1fr}.abt-anh{width:72px;height:72px}}';
  document.head.appendChild(css);

  nut.addEventListener('click', function () {
    if (window.__tr && window.__tr.showTab) window.__tr.showTab('bangtin');
    else { Array.prototype.forEach.call(document.querySelectorAll('.tr-tab'), function (b) { b.classList.toggle('active', b === nut); }); }
  });

  var S = { d: null, loc: '', anh: {}, tb: '' };
  function veThe(c) { return c ? '<span class="abt-the">' + esc(c.ic) + ' ' + esc(c.tieu) + (c.phu ? ' · ' + esc(c.phu) : '') + '</span>' : ''; }
  function ve() {
    var d = S.d || { ds: [], chan: [] };
    var soBao = d.ds.filter(function (t) { return t.an || t.bao.some(function (b) { return b.moi; }); }).length;
    var ds = d.ds.filter(function (t) { return !S.loc || (S.loc === 'bao' ? (t.an || t.bao.length) : S.loc === 'anh' ? (t.anh || t.vid) : true); });
    hop.innerHTML = '<section class="admin-section"><div class="admin-section-title">📰 Tin học sinh tự đăng trên Bảng tin</div>' +
      '<p class="tr-hint">Tin hiện ngay cho mọi học sinh đã đăng nhập (khách không thấy). Máy đã chặn link, số điện thoại, Zalo/Facebook và từ tục. ' +
      'Tin bị <b>2 bạn báo</b> (hoặc <b>1 bạn cùng lớp</b> với người đăng báo) sẽ <b>tự ẩn</b> chờ cô xem: bấm <b>Hiện</b> nếu tin ổn, <b>Xoá</b> nếu không. Tin tự hết hạn sau 14 ngày.</p>' +
      '<p class="tr-muted">' + d.ds.length + ' tin trong 14 ngày · <b>' + soBao + '</b> tin cần cô xem · ' + d.chan.length + ' em đang bị chặn đăng <span role="status">' + esc(S.tb) + '</span></p>' +
      '<div class="abt-loc" role="group" aria-label="Lọc">' + [['', 'Tất cả'], ['bao', '⚑ Bị báo / đang ẩn'], ['anh', '📷 Có ảnh / video']].map(function (x) {
        return '<button type="button" class="btn btn-outline' + (S.loc === x[0] ? ' active' : '') + '" data-loc="' + x[0] + '">' + x[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="abt-ds">' + (ds.length ? ds.map(function (t) {
        var trangThai = t.gv === 'an' ? '<span class="abt-nhan vang">Cô đã ẩn</span>' : t.an ? '<span class="abt-nhan do">Tự ẩn do bị báo — chờ cô xem</span>' : t.gv === 'hien' ? '<span class="abt-nhan xanh">Cô đã duyệt</span>' : '';
        var dangAn = t.gv === 'an' || t.an;
        return '<article class="abt-tin' + (dangAn ? ' is-an' : '') + (t.bao.some(function (b) { return b.moi; }) ? ' is-bao' : '') + '">' +
          (t.vid ? '<button type="button" class="abt-anh abt-vid" data-vid="' + esc(t.vid) + '" title="Bấm để xem video">🎬<br>Xem video<br>' + (t.giay || '') + ' giây</button>' : t.vidHet ? '<div class="abt-anh is-trong" title="Video đã quá 3 ngày, máy tự xoá">🎬</div>' : t.anh ? '<div class="abt-anh" data-anh="' + esc(t.anh) + '" title="Bấm để xem to">Đang tải…</div>' : '<div class="abt-anh is-trong" aria-hidden="true">' + (t.the ? esc(t.the.ic) : '💬') + '</div>') +
          '<div><div class="abt-dau"><b>' + esc(t.ten) + '</b><span class="abt-phu">' + esc(t.lop || 'Tự học') + ' · ' + luc(t.at) + ' · 👁 ' + t.xem + ' · ❤ ' + t.cv + '</span>' + trangThai + (t.chan ? '<span class="abt-nhan do">Đang bị chặn đăng</span>' : '') + '</div>' +
          (t.chu ? '<p class="abt-chu">' + esc(t.chu) + '</p>' : '') + veThe(t.the) +
          (t.bao.length ? '<ul class="abt-bao">' + t.bao.map(function (b) { return '<li>⚑ <b>' + esc(b.ly) + '</b> — ' + esc(b.ten) + ' · ' + luc(b.at) + (b.moi ? '' : ' <span class="abt-phu">(trước lần cô xem)</span>') + '</li>'; }).join('') + '</ul>' : '') +
          '<div class="abt-nut">' +
            (dangAn ? '<button type="button" class="btn btn-primary" data-viec="hien" data-id="' + t.id + '">Hiện (tin ổn)</button>' : '<button type="button" class="btn btn-outline" data-viec="an" data-id="' + t.id + '">Ẩn</button>') +
            '<button type="button" class="btn btn-outline" data-viec="xoa" data-id="' + t.id + '">🗑 Xoá</button>' +
            '<button type="button" class="btn btn-outline" data-chan="' + (t.chan ? '0' : '1') + '" data-u="' + esc(t.u) + '" data-ten="' + esc(t.ten) + '">' + (t.chan ? 'Bỏ chặn đăng' : '⛔ Chặn đăng') + '</button>' +
          '</div></div></article>';
      }).join('') : '<p class="admin-empty">Chưa có tin nào' + (S.loc ? ' trong mục này' : '') + '.</p>') + '</div>' +
      (d.chan.length ? '<div class="admin-section-title" style="margin-top:18px">⛔ Em đang bị chặn đăng</div><ul>' + d.chan.map(function (x) {
        return '<li>' + esc(x.ten) + ' <span class="abt-phu">' + esc(x.lop || 'Tự học') + ' · từ ' + luc(x.at) + '</span> <button type="button" class="btn btn-outline" data-chan="0" data-u="' + esc(x.u) + '" data-ten="' + esc(x.ten) + '">Bỏ chặn</button></li>';
      }).join('') + '</ul>' : '') +
      '</section>';
    taiAnh();
  }
  function taiAnh() {
    Array.prototype.forEach.call(hop.querySelectorAll('.abt-anh[data-anh]'), function (o) {
      var id = o.getAttribute('data-anh');
      if (S.anh[id]) { o.innerHTML = '<img src="' + S.anh[id] + '" alt="Ảnh học sinh đăng">'; return; }
      fetch('/api/bang-tin/anh/' + encodeURIComponent(id), { headers: { 'X-Admin-Password': pw() } })
        .then(function (r) { if (!r.ok) throw new Error(); return r.blob(); })
        .then(function (b) { S.anh[id] = URL.createObjectURL(b); o.innerHTML = '<img src="' + S.anh[id] + '" alt="Ảnh học sinh đăng">'; })
        .catch(function () { o.textContent = 'Không tải được'; });
    });
  }
  function tai() {
    goi('/api/admin/bang-tin').then(function (d) { S.d = d; ve(); }).catch(function (e) { hop.innerHTML = '<p class="admin-empty">⚠️ ' + esc(e.message) + '</p>'; });
  }
  hop.addEventListener('click', function (e) {
    var a = e.target.closest('.abt-anh img');
    if (a) {
      var to = document.createElement('div');
      to.className = 'abt-xem-to'; to.innerHTML = '<img src="' + a.src + '" alt="">';
      to.addEventListener('click', function () { to.parentNode.removeChild(to); });
      document.body.appendChild(to);
      return;
    }
    var b = e.target.closest('button');
    if (!b || !hop.contains(b)) return;
    if (b.hasAttribute('data-vid')) {
      var vid = b.getAttribute('data-vid');
      b.textContent = 'Đang tải…';
      fetch('/api/bang-tin/video/' + encodeURIComponent(vid), { headers: { 'X-Admin-Password': pw() } })
        .then(function (r) { if (!r.ok) throw new Error(); return r.blob(); })
        .then(function (bl) {
          var to = document.createElement('div');
          to.className = 'abt-xem-to';
          to.innerHTML = '<video src="' + URL.createObjectURL(bl) + '" controls autoplay playsinline style="max-width:92vw;max-height:86vh;border-radius:12px;background:#000"></video>';
          to.addEventListener('click', function (ev) { if (ev.target === to) { var vv = to.querySelector('video'); try { vv.pause(); URL.revokeObjectURL(vv.src); } catch (er) { /* */ } to.parentNode.removeChild(to); } });
          document.body.appendChild(to);
          b.innerHTML = '🎬<br>Xem lại';
        })
        .catch(function () { b.textContent = 'Không tải được'; });
      return;
    }
    if (b.hasAttribute('data-loc')) { S.loc = b.getAttribute('data-loc'); ve(); return; }
    var viec = b.getAttribute('data-viec');
    if (viec) {
      if (viec === 'xoa' && !confirm('Xoá hẳn tin này (cả ảnh)? Không lấy lại được.')) return;
      b.disabled = true;
      goi('/api/admin/bang-tin', { id: b.getAttribute('data-id'), viec: viec })
        .then(function (d) { S.d = d; S.tb = viec === 'xoa' ? 'Đã xoá tin.' : viec === 'an' ? 'Đã ẩn tin.' : 'Tin đã hiện lại.'; ve(); })
        .catch(function (er) { b.disabled = false; alert(er.message); });
      return;
    }
    if (b.hasAttribute('data-chan')) {
      var chan = b.getAttribute('data-chan') === '1';
      if (chan && !confirm('Chặn ' + b.getAttribute('data-ten') + ' đăng tin? Em vẫn xem và cổ vũ được, chỉ không đăng tin mới.')) return;
      b.disabled = true;
      goi('/api/admin/bang-tin/chan', { u: b.getAttribute('data-u'), chan: chan })
        .then(function (d) { S.d = d; S.tb = chan ? 'Đã chặn đăng.' : 'Đã bỏ chặn.'; ve(); })
        .catch(function (er) { b.disabled = false; alert(er.message); });
    }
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
