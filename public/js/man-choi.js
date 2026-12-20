/* Man choi 3 sao + ky luc theo tai khoan (San choi /game) — 2026-12-20, co giao duyet.
   Kho tren may: hyv_tn_man = { <tro>: { "<cap>:<bai>" | "<cap>:on<bai cuoi>": [sao, diem] } }; ky luc tung tro van o hyv_tn_kl_<tro>.
   Da dang nhap: gop voi /api/man-choi luc mo trang va sau moi van (so nao cao hon thi giu).
   Dang xuat: app.js (xoaTienDoTrenMay) xoa ca hai kho. Chua dang nhap: chi luu tren may, dang nhap xong tu gop. */
(function () {
  'use strict';
  var KHOA = 'hyv_tn_man', KL = 'hyv_tn_kl_';
  var dangGui = false, guiNua = false;

  function doc() { try { var v = JSON.parse(localStorage.getItem(KHOA) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
  function luu(v) { try { localStorage.setItem(KHOA, JSON.stringify(v)); } catch (e) { /* bo qua */ } }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function o(tro, man) { var t = doc()[tro]; return (t && t[man]) || [0, 0]; }
  // Dem sao cua 1 tro trong 1 cap
  function tong(tro, cap) {
    var t = doc()[tro] || {}, n = 0;
    Object.keys(t).forEach(function (k) { if (k.indexOf(cap + ':') === 0) n += t[k][0] || 0; });
    return n;
  }
  function ghi(tro, man, sao, diem) {
    var v = doc(), cu = (v[tro] && v[tro][man]) || [0, 0];
    (v[tro] = v[tro] || {})[man] = [Math.max(cu[0], sao), Math.max(cu[1], Math.round(diem) || 0)];
    luu(v);
    return { cu: cu[0], cao: v[tro][man][0] };
  }
  function docKl() {
    var kl = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(KL) === 0) { var n = parseInt(localStorage.getItem(k), 10) || 0; if (n > 0) kl[k.slice(KL.length)] = n; }
      }
    } catch (e) { /* bo qua */ }
    return kl;
  }
  function nhan(d) { // gop ban tren may chu vao may nay
    var doi = false, v = doc();
    Object.keys(d.kl || {}).forEach(function (t) {
      try { if (d.kl[t] > (parseInt(localStorage.getItem(KL + t) || '0', 10) || 0)) { localStorage.setItem(KL + t, String(d.kl[t])); doi = true; } } catch (e) { /* bo qua */ }
    });
    Object.keys(d.man || {}).forEach(function (t) {
      Object.keys(d.man[t]).forEach(function (k) {
        var x = d.man[t][k], c = (v[t] && v[t][k]) || [0, 0];
        if (x[0] <= c[0] && x[1] <= c[1]) return;
        (v[t] = v[t] || {})[k] = [Math.max(x[0], c[0]), Math.max(x[1], c[1])]; doi = true;
      });
    });
    if (doi) luu(v);
    return doi;
  }
  function goi(url, body) {
    var a = auth();
    if (!a) return Promise.reject(new Error('khach'));
    return fetch(url, {
      method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('loi ' + r.status);
      return r.json();
    }).then(function (d) {
      // dang xuat / doi tai khoan trong luc cho: bo, khong ghi nham sang may nguoi khac
      var b = auth();
      if (!b || b.token !== a.token) throw new Error('doi tai khoan');
      return d;
    });
  }
  // xong(coDoi): goi khi da gop xong (ke ca khi loi mang -> coDoi = false)
  function dongBo(xong) {
    if (!auth()) { if (xong) xong(false); return; }
    if (dangGui) { guiNua = true; if (xong) xong(false); return; }
    dangGui = true;
    var doi = false;
    goi('/api/man-choi', { kl: docKl(), man: doc() }).then(function (d) { doi = nhan(d); }).catch(function () { /* lan mo sau gui lai */ }).then(function () {
      dangGui = false;
      if (xong) xong(doi);
      if (guiNua) { guiNua = false; dongBo(); }
    });
  }
  function xepHang(tro) { return goi('/api/man-choi/lop' + (tro ? '?tro=' + encodeURIComponent(tro) : '')); }

  window.ManChoi = { o: o, tong: tong, ghi: ghi, dongBo: dongBo, xepHang: xepHang, daDangNhap: function () { return !!auth(); } };
})();
