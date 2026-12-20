/* ============================================================
   Bai thi da nop — dung chung cho /exam/, phong thi (/exam/test/, /thi) va /hsk30
   (2026-12-20, co giao: lam xong xem di xem lai nhieu lan ket qua va cau sai)
   - Nop xong: luu ca bai lam tren may (hyv_bai_thi) + gui len tai khoan (/api/bai-thi). Gui hong thi lan sau tu gui lai.
   - Moi lan thi mot ban rieng: lam lai khong mat lan truoc.
   - Chua dang nhap: bai nam tren may nay (uid ''), co nut dua vao tai khoan sau khi dang nhap.
   - May dung chung: chi hien bai cua tai khoan dang dang nhap + bai lam luc chua dang nhap.
   ============================================================ */
(function () {
  'use strict';
  var KEY = 'hyv_bai_thi', TOI_DA_MAY = 30;
  function doc(k, m) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? m : v; } catch (e) { return m; } }
  function tk() { var a = doc('hyv_auth', null); return a && a.token ? a : null; }
  function uid() { var a = tk(); return a && a.user && a.user.id ? String(a.user.id) : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function docMay() { var l = doc(KEY, []); return Array.isArray(l) ? l : []; }
  function ghiMay(l) {
    l.sort(function (a, b) { return b.at - a.at; });
    l = l.slice(0, TOI_DA_MAY);
    // het cho luu: bo dan bai cu (uu tien bai da co tren tai khoan)
    while (l.length) {
      try { localStorage.setItem(KEY, JSON.stringify(l)); return true; } catch (e) {
        var i = l.length - 1;
        for (var k = l.length - 1; k >= 0; k--) if (l[k].len) { i = k; break; }
        l.splice(i, 1);
      }
    }
    return false;
  }
  function cuaEm(x) { return !x.uid || x.uid === uid(); }
  function suaMay(id, doi) {
    var l = docMay();
    l.forEach(function (x) { if (x.id === id) Object.keys(doi).forEach(function (k) { x[k] = doi[k]; }); });
    ghiMay(l);
  }
  function goi(method, url, body) {
    var a = tk();
    if (!a) return Promise.reject(new Error('chua-dang-nhap'));
    var h = { Authorization: 'Bearer ' + a.token };
    if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || 'HTTP ' + r.status); e.ma = r.status; throw e; }
        return j;
      });
    });
  }
  function gui(x) {
    var u = uid();
    return goi('POST', '/api/bai-thi', x).then(function (j) { suaMay(x.id, { len: 1, uid: u }); return j; })
      .catch(function (e) { if (e.ma === 400 || e.ma === 413) suaMay(x.id, { hong: 1 }); throw e; });
  }
  function maMoi() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6); }

  // x: { loai, de, at, giay, auto, score, max, correct, total, dat, tl, ai?, mode?, ten?, id? } -> tra ve id
  function luu(x) {
    var l = docMay();
    if (x.id) {
      var cu = l.filter(function (y) { return y.id === x.id; })[0];
      if (cu) { x.at = cu.at; x.giay = cu.giay; } // mo lai phong thi tren lop: giu ngay gio nop
      l = l.filter(function (y) { return y.id !== x.id; });
    } else x.id = maMoi();
    x.uid = uid();
    l.push(x);
    ghiMay(l);
    if (x.uid) gui(x).catch(function () { /* mat mang: guiLai() o lan mo sau */ });
    return x.id;
  }
  function guiLai() {
    var u = uid();
    if (!u) return Promise.resolve();
    return docMay().filter(function (x) { return x.uid === u && !x.len && !x.hong; }).slice(0, 10).reduce(function (p, x) {
      return p.then(function () { return gui(x).catch(function () { /* de lan sau */ }); });
    }, Promise.resolve());
  }
  // Bai da nop TRUOC khi co tinh nang nay: phong thi cu con giu bai lam trong hyv_exam_<de>
  function nhapCu() {
    var them = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i), m = /^hyv_exam_(hsk\d-test-\d+)$/.exec(k || '');
        if (!m) continue;
        var st = doc(k, null), r = st && st.result;
        if (!st || !st.submitted || !r || st.lan || !Object.keys(st.answers || {}).length) continue;
        st.lan = 'cu-' + m[1] + '-' + Number(r.at).toString(36);
        them.push({ k: k, st: st, x: { id: st.lan, uid: '', loai: 'exam', de: m[1], at: r.at, giay: r.usedSec || 0, auto: !!r.auto, score: r.score, max: r.max, correct: r.correct, total: r.total, dat: !!r.pass, tl: st.answers } });
      }
    } catch (e) { return; }
    them.forEach(function (t) {
      var l = docMay().filter(function (y) { return y.id !== t.x.id; });
      l.push(t.x);
      if (ghiMay(l)) { try { localStorage.setItem(t.k, JSON.stringify(t.st)); } catch (e) { /* bo qua */ } }
    });
  }
  // Danh sach (moi nhat truoc). cb goi 1–2 lan: bai tren may ngay, roi gop voi tai khoan
  function ds(de, cb) {
    function loc(l) { return l.filter(function (x) { return !de || x.de === de; }).sort(function (a, b) { return b.at - a.at; }); }
    cb(loc(docMay().filter(cuaEm)), !tk());
    if (!tk()) return;
    guiLai().then(function () { return goi('GET', '/api/bai-thi'); }).then(function (j) {
      var co = {}, ra = (j.ds || []).slice();
      ra.forEach(function (x) { co[x.id] = 1; x.len = 1; });
      docMay().filter(cuaEm).forEach(function (x) { if (!co[x.id]) ra.push(x); });
      cb(loc(ra), true);
    }).catch(function () { cb(loc(docMay().filter(cuaEm)), true); });
  }
  function mot(id) {
    var x = docMay().filter(function (y) { return y.id === id && cuaEm(y); })[0];
    if (x) return Promise.resolve(x);
    return goi('GET', '/api/bai-thi/' + encodeURIComponent(id));
  }

  function ten(x) {
    if (x.ten) return x.ten;
    var m = /^hsk30-(\d)-(\d+)$/.exec(x.de);
    if (m) return 'HSK 3.0 · Cấp ' + m[1] + ' · Đề ' + m[2];
    m = /^hsk(\d)-test-(\d+)$/.exec(x.de);
    return m ? 'HSK ' + m[1] + ' - Test ' + m[2] : x.de;
  }
  function link(x, sai) {
    var dau = x.loai === 'hsk30' ? '/hsk30?id=' + encodeURIComponent(x.de) + '&lan=' + encodeURIComponent(x.id)
      : x.loai === 'lop' ? '/thi?ma=' + encodeURIComponent(x.de)
      : '/exam/test/?id=' + encodeURIComponent(x.de) + '&lan=' + encodeURIComponent(x.id);
    return dau + (sai ? '&sai=1' : '');
  }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function ngay(at) { var t = new Date(at); return p2(t.getDate()) + '/' + p2(t.getMonth() + 1) + '/' + t.getFullYear() + ' ' + p2(t.getHours()) + ':' + p2(t.getMinutes()); }
  // o: { hienTen, dangXem: id dang mo, luuDuoc: hien nut "Luu vao tai khoan" }
  function the(x, o) {
    var sai = Math.max(0, x.total - x.correct), dang = o.dangXem === x.id, rieng = !x.uid && !x.len;
    var phu = [x.mode === 'that' ? 'Thi thật' : x.mode === 'luyen' ? 'Luyện tập' : x.loai === 'lop' ? 'Thi trên lớp' : '', ngay(x.at), rieng ? 'chỉ có trên máy này' : ''].filter(Boolean).join(' · ');
    return '<li class="bt-lan' + (dang ? ' is-dang' : '') + '">' +
      '<span class="bt-diem ' + (x.dat ? 'is-dat' : 'is-chua') + '"><b>' + esc(x.score) + '</b><small>/' + esc(x.max) + '</small></span>' +
      '<span class="bt-t">' + (o.hienTen ? '<b>' + esc(ten(x)) + '</b>' : '') + '<span>' + (x.dat ? 'Đạt' : 'Chưa đạt') + ' · đúng ' + esc(x.correct) + '/' + esc(x.total) + ' câu</span><small>' + esc(phu) + '</small></span>' +
      '<span class="bt-nut">' + (dang ? '<em>Đang xem</em>'
        : (sai ? '<a class="bt-a is-sai" href="' + esc(link(x, true)) + '">Câu sai (' + sai + ')</a>' : '') + '<a class="bt-a" href="' + esc(link(x)) + '">Xem lại</a>') +
        (o.luuDuoc && tk() && rieng ? '<button type="button" class="bt-a" data-bt-luu="' + esc(x.id) + '">Lưu vào tài khoản</button>' : '') +
      '</span></li>';
  }
  // Ve danh sach vao hop; hop an khi chua co bai nao. o.dau: so bai hien truoc khi bam "Xem them"
  function ve(hop, de, o) {
    if (!hop) return;
    o = o || {};
    var het = false, l = [], dau = o.dau || 5;
    function veLai() {
      hop.hidden = !l.length;
      hop.innerHTML = !l.length ? '' : '<div class="bt-dau"><h2>' + esc(o.tieuDe || 'Các lần đã làm') + '</h2>' + (o.ghi ? '<p>' + esc(o.ghi) + '</p>' : '') + '</div>' +
        '<ul class="bt-ds">' + (het ? l : l.slice(0, dau)).map(function (x) { return the(x, o); }).join('') + '</ul>' +
        (l.length > dau ? '<button type="button" class="bt-them" data-bt-them>' + (het ? 'Thu gọn' : 'Xem thêm ' + (l.length - dau) + ' bài') + '</button>' : '') +
        (!tk() ? '<p class="bt-nhac">Các bài này chỉ lưu trên máy em. Đăng nhập trước khi thi để xem lại được trên mọi máy.</p>' : '');
    }
    function tai() { ds(de, function (l2, xong) { l = l2; veLai(); if (o.khiCo) o.khiCo(l, xong); }); }
    hop.addEventListener('click', function (e) {
      if (e.target.closest('[data-bt-them]')) { het = !het; veLai(); return; }
      var b = e.target.closest('[data-bt-luu]');
      if (!b) return;
      var x = docMay().filter(function (y) { return y.id === b.getAttribute('data-bt-luu'); })[0];
      if (!x) return;
      b.disabled = true; b.textContent = 'Đang lưu…';
      gui(x).then(tai).catch(function () { b.disabled = false; b.textContent = 'Chưa lưu được, thử lại'; });
    });
    tai();
  }
  // Mo bang nut "Câu sai": dua thang toi cho can xem. Danh sach cac lan tai xong sau se day trang xuong -> dua lai,
  // tru khi em da tu cuon / cham vao trang. Tra ve ham de truyen vao khiCo.
  function duaToi(el) {
    var thoi = false;
    function dung() { thoi = true; }
    ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (k) { window.addEventListener(k, dung, { once: true, passive: true }); });
    function di() { if (!thoi && el) el.scrollIntoView({ behavior: 'auto', block: 'start' }); }
    di();
    return function (l, xong) { di(); if (xong) thoi = true; };
  }
  window.BaiThi = { duaToi: duaToi, luu: luu, ds: ds, mot: mot, ve: ve, link: link, ten: ten, nhapCu: nhapCu };
})();
