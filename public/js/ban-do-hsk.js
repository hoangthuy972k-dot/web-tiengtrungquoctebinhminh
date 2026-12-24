/* ══════════════════════════════════════════════════════════════════
   🗺️ BAN DO HSK (2026-12-24, bao cao "Thiet ke giu chan" muc 12)
   ------------------------------------------------------------------
   · Muc gap "Bản đồ HSK của em" tren trang chu (#hskMapFold): moi cap = % tu cua cap em da biet,
     so chu Han da biet, va bo dem "lượt chữ đã ôn" chi tang.
   · Nhan "Em biết 92% từ" tren danh sach bai (renderLessonList — app.js goi BanDoHsk.ganNhan).
   Du lieu: lich on tren may (localStorage hyv_srs, dong bo theo tai khoan qua app.js) + danh sach tu
   cua tung bai /api/tu-cap (server.js, chi chu Han, nho 1 gio).
   "Đã biết" = hop nho 2+ (nho duoc qua it nhat 2 ngay); "đã thuộc" = hop 4+ (giong "từ đã thuộc" o Thống kê).
   "Lượt chữ đã ôn" = tong (so lan on x so chu) cua moi tu (e.n, tu cu chua dem thi tam tinh = hop);
   luu muc cao nhat (hyv_chu_on) de con so khong bao gio giam (vd khi doi may chua dong bo xong).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var HOP_BIET = 2, HOP_THUOC = 4;
  var CJK = /[\u3400-\u9fff]/g;

  function docLS(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function ghiLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo qua */ } }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid() { var a = docLS('hyv_auth', null); return a && a.user ? String(a.user.id || '') : ''; }
  function srs() { return docLS('hyv_srs', {}) || {}; }
  function biet(e) { return !!e && (e.box || 0) >= HOP_BIET; }
  function thuoc(e) { return !!e && (e.box || 0) >= HOP_THUOC; }
  function so(n) { return Number(n || 0).toLocaleString('vi-VN'); }

  // data.js khai bao const APP_DATA (khong nam tren window)
  function capDs() { return (typeof APP_DATA !== 'undefined' && APP_DATA && APP_DATA.levels) || []; }
  function tenCap(lv) {
    var ds = capDs();
    for (var i = 0; i < ds.length; i++) if (ds[i].id === lv) return ds[i].name;
    return lv;
  }
  function thuTuCap() {
    return capDs().map(function (l) { return l.id; });
  }

  /* ---------------- danh sach tu theo bai ---------------- */
  var duLieu = null, dangNap = null;
  function nap() {
    if (duLieu) return Promise.resolve(duLieu);
    if (!dangNap) {
      dangNap = fetch('/api/tu-cap').then(function (r) { if (!r.ok) throw new Error('tu-cap'); return r.json(); })
        .then(function (d) { duLieu = d && d.cap ? d : { cap: {} }; dangNap = null; return duLieu; })
        .catch(function () { dangNap = null; return null; });
    }
    return dangNap;
  }

  /* ---------------- so lieu (khong can mang) ---------------- */
  // { chuBiet: so chu Han khac nhau trong cac tu da biet, chuOn: luot chu da on (chi tang), tuBiet, tuThuoc }
  function tongQuat(all) {
    all = all || srs();
    var chu = {}, chuOn = 0, tuBiet = 0, tuThuoc = 0;
    Object.keys(all).forEach(function (k) {
      var e = all[k];
      if (!e) return;
      var c = k.match(CJK) || [];
      var lan = e.n != null ? e.n : (e.box || 0);
      chuOn += lan * c.length;
      if (biet(e)) { tuBiet++; c.forEach(function (x) { chu[x] = 1; }); }
      if (thuoc(e)) tuThuoc++;
    });
    // muc cao nhat theo tai khoan tren may nay: con so chi tang
    var u = uid() || '_khach', luu = docLS('hyv_chu_on', {}) || {};
    if (luu.u !== u) luu = { u: u, n: 0 };
    if (chuOn > (luu.n || 0)) { luu.n = chuOn; ghiLS('hyv_chu_on', luu); }
    return { chuBiet: Object.keys(chu).length, chuOn: Math.max(chuOn, luu.n || 0), tuBiet: tuBiet, tuThuoc: tuThuoc };
  }

  // Moi cap: { lv, ten, tong, biet, thuoc, coHoc (so tu cua cap da vao lich on), coBai (em hoc bai cua cap nay) }
  function theoCap(d, all) {
    all = all || srs();
    var ra = [], baiHoc = {};
    Object.keys(all).forEach(function (k) { if (all[k] && all[k].url) baiHoc[all[k].url] = 1; });
    var ds = thuTuCap().filter(function (lv) { return d.cap[lv]; });
    Object.keys(d.cap).forEach(function (lv) { if (ds.indexOf(lv) < 0) ds.push(lv); });
    ds.forEach(function (lv) {
      var thay = {}, tong = 0, b = 0, t = 0, co = 0, coBai = false;
      Object.keys(d.cap[lv]).forEach(function (url) {
        if (baiHoc[url]) coBai = true;
        d.cap[lv][url].forEach(function (zh) {
          if (thay[zh]) return;
          thay[zh] = 1;
          tong++;
          var e = all[zh];
          if (e) co++;
          if (biet(e)) b++;
          if (thuoc(e)) t++;
        });
      });
      if (tong) ra.push({ lv: lv, ten: tenCap(lv), tong: tong, biet: b, thuoc: t, coHoc: co, coBai: coBai });
    });
    return ra;
  }

  // % tu cua 1 bai em da biet: { tong, biet, pct } hoac null (chua tai danh sach tu / bai khong co tu)
  function phanTramBai(url, all) {
    if (!duLieu) return null;
    var ds = null;
    Object.keys(duLieu.cap).forEach(function (lv) { if (!ds && duLieu.cap[lv][url]) ds = duLieu.cap[lv][url]; });
    if (!ds || !ds.length) return null;
    all = all || srs();
    var b = ds.filter(function (zh) { return biet(all[zh]); }).length;
    return { tong: ds.length, biet: b, pct: Math.round(b / ds.length * 100) };
  }

  function nhanHtml(x, dai) {
    if (!x || !x.biet) return '';
    var muc = x.pct >= 90 ? 'is-de' : x.pct >= 50 ? 'is-vua' : 'is-moi';
    var chu = x.pct >= 100 ? (dai ? 'Em đã biết hết từ của bài này' : 'Em biết hết từ')
      : (dai ? 'Em đã biết ' + x.pct + '% từ của bài này' : 'Em biết ' + x.pct + '% từ');
    return '<span class="bdh-nhan ' + muc + '" title="Em đã biết ' + x.biet + '/' + x.tong + ' từ của bài này (từ đã ôn đúng qua ít nhất 2 ngày)">' + chu + '</span>';
  }

  // Gan nhan vao cac o [data-bdh-url] (danh sach bai trong app.js)
  function ganNhan(goc) {
    if (!goc) return;
    var o = goc.querySelectorAll('[data-bdh-url]');
    if (!o.length) return;
    var all = srs();
    if (!Object.keys(all).length) return; // chua co tu nao trong lich on: khong can tai
    nap().then(function (d) {
      if (!d) return;
      Array.prototype.forEach.call(o, function (el) {
        el.innerHTML = nhanHtml(phanTramBai(el.getAttribute('data-bdh-url'), all), false);
      });
    });
  }

  /* ---------------- muc gap tren trang chu ---------------- */
  function veTom() {
    var t = document.getElementById('hskMapTom');
    if (!t) return;
    var tq = tongQuat();
    t.textContent = tq.chuBiet ? 'Đã biết ' + so(tq.chuBiet) + ' chữ Hán · ' + so(tq.chuOn) + ' lượt chữ đã ôn'
      : '% từ đã biết mỗi cấp, số chữ Hán đã biết';
  }

  var moHet = false; // dang xem tat ca cap
  function veThe() {
    var box = document.getElementById('hskMap');
    if (!box) return;
    veTom();
    var all = srs(), tq = tongQuat(all);
    var dau = '<div class="bdh-so">' +
      '<div><b>' + so(tq.chuBiet) + '</b><span>chữ Hán đã biết</span></div>' +
      '<div><b>' + so(tq.tuBiet) + '</b><span>từ đã biết · ' + so(tq.tuThuoc) + ' từ đã thuộc</span></div>' +
      '<div class="is-tang"><b>' + so(tq.chuOn) + '</b><span>lượt chữ đã ôn (chỉ tăng)</span></div>' +
      '</div>';
    if (!Object.keys(all).length) {
      box.innerHTML = dau + '<p class="bdh-trong">Học phần <b>Từ mới</b> của một bài rồi ôn tập ngắt quãng — bản đồ sẽ sáng dần theo từng cấp.</p>';
      return;
    }
    box.innerHTML = dau + '<p class="bdh-trong">Đang tải danh sách từ của các cấp…</p>';
    nap().then(function (d) {
      if (!d) { box.innerHTML = dau + '<p class="bdh-trong">Chưa tải được danh sách từ. Em thử mở lại sau nhé.</p>'; return; }
      var caps = theoCap(d, all);
      var capHoc = (docLS('hyv_auth', {}) || {}).user;
      capHoc = capHoc && capHoc.capHoc;
      // mac dinh: cap em dang hoc bai + cap em dang hoc (capHoc) + cap em da biet tu 20% tu (tu chung giua cac cap)
      var chinh = caps.filter(function (c) { return c.coBai || c.lv === capHoc || (c.tong && c.biet / c.tong >= 0.2); });
      if (!chinh.length) chinh = caps.slice(0, 1);
      var hien = moHet ? caps : chinh;
      box.innerHTML = dau + '<ul class="bdh-ds">' + hien.map(function (c) {
        var pb = Math.round(c.biet / c.tong * 100), pt = Math.round(c.thuoc / c.tong * 100);
        return '<li class="bdh-cap"><div class="bdh-cap-dau"><b>' + esc(c.ten) + '</b><span><b>' + pb + '%</b> từ đã biết · ' + so(c.biet) + '/' + so(c.tong) + '</span></div>' +
          '<div class="bdh-thanh" role="img" aria-label="' + esc(c.ten) + ': đã thuộc ' + pt + '%, đã biết ' + pb + '%">' +
            '<i class="is-thuoc" style="width:' + pt + '%"></i><i class="is-biet" style="width:' + Math.max(0, pb - pt) + '%"></i></div></li>';
      }).join('') + '</ul>' +
        '<p class="bdh-chu"><i class="is-thuoc"></i> đã thuộc (hộp nhớ 4+) <i class="is-biet"></i> đã biết (nhớ qua ít nhất 2 ngày)</p>' +
        (caps.length > chinh.length ? '<button type="button" class="bdh-het" data-bdh-het>' + (moHet ? 'Chỉ xem cấp em đang học' : 'Xem tất cả ' + caps.length + ' cấp') + '</button>' : '');
      var nut = box.querySelector('[data-bdh-het]');
      if (nut) nut.addEventListener('click', function () { moHet = !moHet; veThe(); });
    });
  }

  function batDau() {
    veTom();
    var f = document.getElementById('hskMapFold');
    if (!f) return;
    if (f.open) veThe();
    f.addEventListener('toggle', function () { if (f.open) veThe(); });
    // quay lai trang chu sau buoi on: cap nhat dong tom tat
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { veTom(); if (f.open) veThe(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', batDau); else batDau();

  window.BanDoHsk = { nap: nap, tongQuat: tongQuat, phanTramBai: phanTramBai, nhanHtml: nhanHtml, ganNhan: ganNhan, veThe: veThe, veTom: veTom };
})();
