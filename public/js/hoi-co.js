/* Hoi co ngay trong bai (may chu: hoi-co.js, /api/hoi-co).
   app.js goi:
     HoiCo.mo({ bai, tenBai, buoc })   — nut "Hỏi cô" tren thanh lo trinh (#pathBar) khi dang lam 1 buoc
     HoiCo.hub({ bai, tenBai })        — trang tong quan bai (#lessonHub): nut hoi + "Câu hỏi của em" + Hoi dap co da ghim
   Em boi den 1 cau / tu trong bai truoc khi bam "Hỏi cô" -> tu dien vao o "Câu / từ em muốn hỏi".
   Thong bao "co da tra loi" mo /?hoc=<bai>&hoi=1 -> tu mo hop "Câu hỏi của em".                                   */
(function () {
  'use strict';

  // Doc ngay khi tai trang (app.js co the doi dia chi sau do)
  var MO_SAN = /[?&]hoi=1(&|$)/.test(location.search) || location.hash === '#hoi-co';

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function xuongDong(s) { return esc(s).replace(/\n/g, '<br>'); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function api(method, url, body) {
    var a = auth();
    return fetch(url, {
      method: method,
      headers: Object.assign({ 'Content-Type': 'application/json' }, a ? { Authorization: 'Bearer ' + a.token } : {}),
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Chưa gửi được, em thử lại nhé.'); e.status = r.status; throw e; }
        return d;
      });
    });
  }
  function ngay(ms) {
    var d = new Date(ms), nay = new Date();
    var gio = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    return d.toDateString() === nay.toDateString() ? 'hôm nay ' + gio : d.getDate() + '/' + (d.getMonth() + 1) + ' ' + gio;
  }
  var IC_HOI = '<svg viewBox="0 0 24 24" aria-hidden="true" class="hc-ic"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.4"/><path d="M12 16.5h.01"/></svg>';

  /* ───────────── du lieu "cau hoi cua em" ───────────── */
  var CUA_EM = null, dangTai = null;
  function taiCuaEm(moi) {
    if (!auth()) { CUA_EM = null; return Promise.resolve(null); }
    if (CUA_EM && !moi) return Promise.resolve(CUA_EM);
    if (!dangTai) {
      dangTai = api('GET', '/api/hoi-co/cua-em').then(function (d) { CUA_EM = d; return d; })
        .catch(function () { return CUA_EM; }).then(function (d) { dangTai = null; return d; });
    }
    return dangTai;
  }
  function daXem(ids) {
    if (!ids.length) return;
    api('POST', '/api/hoi-co/da-xem', { ids: ids }).then(function () {
      if (!CUA_EM) return;
      CUA_EM.ds.forEach(function (x) { if (ids.indexOf(x.id) >= 0) x.moi = false; });
      CUA_EM.moi = CUA_EM.ds.filter(function (x) { return x.moi; }).length;
      veHub();
    }).catch(function () { /* lan sau */ });
  }
  function htmlCau(x) {
    return '<li class="hc-cau' + (x.moi ? ' is-moi' : '') + '">' +
      '<p class="hc-cau-dau"><span>' + esc(x.tenBai) + (x.buoc ? ' · ' + esc(x.buoc) : '') + ' · ' + ngay(x.tao) + '</span>' +
        (x.moi ? '<span class="hc-nhan">Mới</span>' : '') + '</p>' +
      (x.ngu ? '<p class="hc-ngu" lang="zh">“' + esc(x.ngu) + '”</p>' : '') +
      '<p class="hc-hoi"><b>Em:</b> ' + xuongDong(x.nd) + '</p>' +
      (x.tl ? '<div class="hc-tl"><b>Cô:</b> ' + xuongDong(x.tl.nd) + '</div>' : '<p class="hc-cho">Cô chưa trả lời — có trả lời em sẽ nhận thông báo.</p>') +
      '</li>';
  }

  /* ───────────── hop thoai ───────────── */
  var dlg = null, truocDo = null;
  function taoHop() {
    if (dlg) return dlg;
    dlg = document.createElement('div');
    dlg.className = 'hc-nen';
    dlg.hidden = true;
    dlg.innerHTML =
      '<div class="hc-hop" role="dialog" aria-modal="true" aria-labelledby="hcTen">' +
        '<div class="hc-dau"><h2 id="hcTen">' + IC_HOI + ' Hỏi cô</h2>' +
          '<button type="button" class="hc-dong" id="hcDong" aria-label="Đóng">✕</button></div>' +
        '<div class="hc-than" id="hcThan"></div>' +
      '</div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dong(); });
    $('hcDong').addEventListener('click', dong);
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); dong(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(dlg.querySelectorAll('button, a[href], input, textarea, summary'), function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!f.length) return;
      var dau = f[0], cuoi = f[f.length - 1];
      if (e.shiftKey && document.activeElement === dau) { e.preventDefault(); cuoi.focus(); }
      else if (!e.shiftKey && document.activeElement === cuoi) { e.preventDefault(); dau.focus(); }
    });
    return dlg;
  }
  function mo2() {
    truocDo = document.activeElement;
    taoHop().hidden = false;
    document.body.classList.add('hc-mo');
  }
  function dong() {
    if (!dlg || dlg.hidden) return;
    dlg.hidden = true;
    document.body.classList.remove('hc-mo');
    if (truocDo && truocDo.focus) { try { truocDo.focus(); } catch (e) { /* bo qua */ } }
  }
  function chonDangBoiDen() {
    try {
      var s = String(window.getSelection ? window.getSelection() : '').replace(/\s+/g, ' ').trim();
      return s.length > 200 ? s.slice(0, 200) : s;
    } catch (e) { return ''; }
  }

  // Hop "Hỏi cô" (co ngu canh bai) hoac chi xem "Câu hỏi của em" (ctx = null)
  function veHop(ctx, ngu) {
    taoHop();
    var than = $('hcThan');
    if (!auth()) {
      than.innerHTML = '<p class="hc-goi">Em đăng nhập để hỏi cô nhé. Cô sẽ trả lời ngay trong bài và báo cho em khi có câu trả lời.</p>' +
        '<div class="hc-nut-hang"><button type="button" class="btn btn-primary" id="hcDangNhap">Đăng nhập</button></div>';
      $('hcDangNhap').addEventListener('click', function () { dong(); if (window.HyvDangNhap) window.HyvDangNhap(); else location.href = '/#dang-nhap'; });
      setTimeout(function () { $('hcDangNhap').focus(); }, 30);
      return;
    }
    var form = ctx ? (
      '<form class="hc-form" id="hcForm" novalidate>' +
        '<p class="hc-ngu-canh"><span>Đang hỏi về</span> <b>' + esc(ctx.tenBai) + (ctx.buoc ? ' · ' + esc(ctx.buoc) : '') + '</b></p>' +
        '<label class="hc-nhan-o" for="hcNgu">Câu / từ em muốn hỏi <small>(không bắt buộc)</small></label>' +
        '<input id="hcNgu" class="hc-o" maxlength="200" lang="zh" autocomplete="off" placeholder="Ví dụ: 我们一起去吧。" value="' + esc(ngu || '') + '">' +
        '<label class="hc-nhan-o" for="hcNd">Câu hỏi của em</label>' +
        '<textarea id="hcNd" class="hc-o" rows="4" maxlength="600" required placeholder="Em chưa hiểu chỗ nào? Viết bằng tiếng Việt cũng được."></textarea>' +
        '<p class="hc-dem"><span id="hcDem">0/600</span><span id="hcLuot"></span></p>' +
        '<p class="hc-loi" id="hcLoi" role="alert"></p>' +
        '<div class="hc-nut-hang"><button type="submit" class="btn btn-primary" id="hcGui">Gửi câu hỏi</button></div>' +
        '<p class="hc-meo">Mẹo: bôi đen một câu trong bài rồi mới bấm “Hỏi cô” thì câu đó tự điền vào ô trên.</p>' +
      '</form>') : '';
    than.innerHTML = form +
      '<details class="hc-cua-em" id="hcCuaEm"' + (ctx ? '' : ' open') + '><summary>Câu hỏi của em <span id="hcCuaEmDem"></span></summary>' +
        '<ul class="hc-ds" id="hcDs"><li class="hc-cho">Đang tải…</li></ul></details>';
    if (ctx) {
      var nd = $('hcNd');
      nd.addEventListener('input', function () { $('hcDem').textContent = nd.value.length + '/600'; });
      $('hcForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var loi = $('hcLoi'), nut = $('hcGui');
        loi.textContent = '';
        if (nd.value.trim().length < 3) { loi.textContent = 'Em viết câu hỏi rõ hơn một chút nhé.'; nd.focus(); return; }
        nut.disabled = true; nut.textContent = 'Đang gửi…';
        api('POST', '/api/hoi-co', { bai: ctx.bai, tenBai: ctx.tenBai, buoc: ctx.buoc || '', ngu: $('hcNgu').value, noiDung: nd.value })
          .then(function (d) {
            if (CUA_EM) { CUA_EM.ds.unshift(d.cau); CUA_EM.conLuot = d.conLuot; }
            $('hcForm').outerHTML = '<div class="hc-xong" role="status" tabindex="-1" id="hcXong"><b>✓ Đã gửi cho cô!</b><span>Cô trả lời xong em sẽ nhận thông báo, và câu trả lời nằm ở “Câu hỏi của em”.</span>' +
              '<button type="button" class="btn btn-outline" id="hcHoiTiep">Hỏi thêm câu khác</button></div>';
            $('hcXong').focus();
            $('hcHoiTiep').addEventListener('click', function () { veHop(ctx, ''); });
            veDs(); veHub();
          })
          .catch(function (er) { loi.textContent = er.message; nut.disabled = false; nut.textContent = 'Gửi câu hỏi'; });
      });
      setTimeout(function () { nd.focus(); }, 30);
    } else setTimeout(function () { $('hcDong').focus(); }, 30);
    var ce = $('hcCuaEm');
    ce.addEventListener('toggle', function () { if (ce.open) danhDauDaXem(); });
    taiCuaEm(true).then(function () { veDs(); if (ce.open) danhDauDaXem(); });
  }
  function danhDauDaXem() {
    if (!CUA_EM) return;
    daXem(CUA_EM.ds.filter(function (x) { return x.moi; }).map(function (x) { return x.id; }));
  }
  function veDs() {
    var ds = $('hcDs');
    if (!ds) return;
    var d = CUA_EM;
    if (!d) { ds.innerHTML = '<li class="hc-cho">Chưa tải được — em thử lại sau nhé.</li>'; return; }
    $('hcCuaEmDem').innerHTML = d.ds.length ? '(' + d.ds.length + ')' + (d.moi ? ' <span class="hc-nhan">' + d.moi + ' mới</span>' : '') : '';
    var luot = $('hcLuot');
    if (luot) luot.textContent = 'Hôm nay còn ' + d.conLuot + '/' + d.toiDa + ' câu';
    if (d.conLuot <= 0 && $('hcGui')) { $('hcGui').disabled = true; $('hcLoi').textContent = 'Hôm nay em đã hỏi đủ ' + d.toiDa + ' câu — mai hỏi tiếp nhé.'; }
    // cau co tra loi moi (chua xem) len dau — em bam tu thong bao la thay ngay
    var xep = d.ds.filter(function (x) { return x.moi; }).concat(d.ds.filter(function (x) { return !x.moi; }));
    ds.innerHTML = xep.length ? xep.map(htmlCau).join('') : '<li class="hc-cho">Em chưa hỏi câu nào.</li>';
  }

  /* ───────────── khoi tren trang tong quan bai ───────────── */
  var HUB = null, ghimCache = {};
  function hopHub() {
    var b = $('hcHub');
    if (b) return b;
    var cha = $('lessonHub');
    if (!cha) return null;
    b = document.createElement('section');
    b.id = 'hcHub';
    b.className = 'hc-hub';
    b.setAttribute('aria-labelledby', 'hcHubTen');
    cha.appendChild(b);
    b.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-hc]');
      if (!t || !HUB) return;
      var k = t.getAttribute('data-hc');
      if (k === 'hoi') mo(HUB);
      else if (k === 'cua-em') xemCuaEm();
      else if (k === 'them') { HUB.het = true; veHub(); }
    });
    return b;
  }
  function veHub() {
    var b = hopHub();
    if (!b || !HUB) return;
    var cuaEm = CUA_EM ? CUA_EM.ds.filter(function (x) { return x.bai === HUB.bai; }) : [];
    var moi = CUA_EM ? CUA_EM.moi : 0;
    var g = ghimCache[HUB.bai] || [];
    var hien = HUB.het ? g : g.slice(0, 5);
    b.innerHTML =
      '<div class="hc-hub-dau"><h2 id="hcHubTen">' + IC_HOI + ' Hỏi đáp bài này</h2>' +
        '<div class="hc-hub-nut">' +
          (auth() && CUA_EM && CUA_EM.ds.length ? '<button type="button" class="btn btn-ghost" data-hc="cua-em">Câu hỏi của em' + (moi ? ' <span class="hc-nhan">' + moi + ' mới</span>' : '') + '</button>' : '') +
          '<button type="button" class="btn btn-outline" data-hc="hoi">Hỏi cô về bài này</button>' +
        '</div></div>' +
      (cuaEm.length ? '<p class="hc-phu">Em đã hỏi ' + cuaEm.length + ' câu ở bài này' + (cuaEm.filter(function (x) { return !x.tl; }).length ? ' · ' + cuaEm.filter(function (x) { return !x.tl; }).length + ' câu đang chờ cô trả lời' : '') + '.</p>' : '') +
      (g.length
        ? '<ul class="hc-ds hc-ghim">' + hien.map(function (x) {
            return '<li class="hc-cau"><p class="hc-cau-dau"><span>' + esc(x.ten) + ' hỏi' + (x.buoc ? ' · ' + esc(x.buoc) : '') + '</span></p>' +
              (x.ngu ? '<p class="hc-ngu" lang="zh">“' + esc(x.ngu) + '”</p>' : '') +
              '<p class="hc-hoi">' + xuongDong(x.nd) + '</p><div class="hc-tl"><b>Cô:</b> ' + xuongDong(x.tl) + '</div></li>';
          }).join('') + '</ul>' +
          (g.length > hien.length ? '<button type="button" class="btn btn-ghost hc-them" data-hc="them">Xem thêm ' + (g.length - hien.length) + ' câu</button>' : '')
        : '<p class="hc-phu">Chỗ nào chưa hiểu, em cứ hỏi cô. Câu hỏi hay sẽ được cô ghim ở đây cho cả lớp cùng xem.</p>');
  }
  function hub(ctx) {
    if (!ctx || !ctx.bai) return;
    HUB = { bai: ctx.bai, tenBai: ctx.tenBai || '', het: false };
    veHub();
    var bai = ctx.bai;
    Promise.all([
      api('GET', '/api/hoi-co/bai?u=' + encodeURIComponent(bai)).then(function (d) { ghimCache[bai] = d.ds || []; }).catch(function () { /* bo qua */ }),
      taiCuaEm(true)
    ]).then(function () { if (HUB && HUB.bai === bai) veHub(); });
    if (MO_SAN) { MO_SAN = false; xemCuaEm(); }
  }

  /* ───────────── API cho app.js ───────────── */
  function mo(ctx) {
    var ngu = chonDangBoiDen();
    mo2();
    veHop(ctx, ngu);
  }
  function xemCuaEm() { mo2(); veHop(null); }

  window.HoiCo = { mo: mo, hub: hub, xemCuaEm: xemCuaEm };

  // Mo tu thong bao nhung bai khong mo duoc (vd da dang xuat) -> van mo hop sau khi trang tai xong
  if (MO_SAN) {
    window.addEventListener('load', function () { setTimeout(function () { if (MO_SAN) { MO_SAN = false; xemCuaEm(); } }, 1500); });
  }
})();
