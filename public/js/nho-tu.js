/* Nho tu em lam sai trong cac tro choi (/game, /nghieng, /van-dong) — 2026-12-19, co giao duyet.
   · Sai: tu vao lich on cua trang chu (hyv_srs), mai on lai; dung: tu dang on duoc len 1 hop.
     CUNG quy tac voi srsSignal trong app.js (sai lui 1 hop, dung +1 hop / ngay va chi toi hop 3) — sua ben do thi sua ca day.
   · Sai cung ghi vao kho "Câu lớp hay sai" cua co (CauSai.tuSai).
   · xep(ds): thu tu hoi cua van moi — xen ke tu em hay sai / den han on voi tu ngau nhien, de tu yeu duoc gap nhieu hon.
   · Dong bo len tai khoan: POST /api/srs/gop (chi gui tu vua doi; may chu lay ban moi hon tung tu).
   Tu = { zh, py, vn, hv, url, on }: url = bai cua tu; on = 1 neu duoc THEM tu chua co vao lich on (game-hub.js dat:
   bai em da hoc hoac thuoc cap em dang hoc). Tu da co trong lich thi luon cap nhat. */
(function () {
  'use strict';
  var KHOA = 'hyv_srs', CACH = [1, 1, 2, 4, 7, 15, 30], HOP_TOI_DA = 3;
  var NGAY_NHO = 14 * 864e5;  // sai trong 14 ngay gan day = "hay sai"
  var YEU_TOI_DA = 12;        // moi van xen toi da ngan nay tu yeu

  var van = {};    // tu da ghi trong van nay: { zh: 'sai' | 'dung' }
  var daXep = {};  // tu sai cua van nay da nam trong lich on
  var cho = {}, hen = 0;

  function doc(k, md) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : md; } catch (e) { return md; } }
  function ngay(them) {
    var d = new Date(Date.now() + (them || 0) * 864e5);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function khoa(tu) { return tu && tu.zh ? String(tu.zh).trim() : ''; }

  function batDauVan() { van = {}; daXep = {}; }

  function ghi(tu, ok) {
    var k = khoa(tu);
    if (!k || van[k] === 'sai' || (ok && van[k])) return;
    van[k] = ok ? 'dung' : 'sai';
    if (!ok && window.CauSai && window.CauSai.tuSai) { try { window.CauSai.tuSai(k); } catch (e) { /* bo qua */ } }
    var all = doc(KHOA, {}), e = all[k], nay = ngay();
    if (!ok) {
      if (!e) {
        if (!tu.on || !tu.url || k.length > 12) return;
        e = all[k] = { url: tu.url, box: 0, py: tu.pyGoc || tu.py || '', vn: tu.vn || '', hv: tu.hv || '' };
      }
      e.n = (e.n != null ? e.n : (e.box || 0)) + 1;
      if (e.sn !== nay) { e.sai = (e.sai || 0) + 1; e.sn = nay; } // dem lan sai (1 lan/ngay) -> "Tu kho" (app.js srsLaKho)
      e.box = Math.max(1, (e.box || 0) - 1);
      daXep[k] = 1;
    } else {
      if (!e || e.up === nay || (e.box || 0) >= HOP_TOI_DA) return;
      e.n = (e.n != null ? e.n : (e.box || 0)) + 1;
      e.box = (e.box || 0) + 1;
    }
    e.due = ngay(CACH[e.box]);
    e.at = Date.now();
    e.up = nay;
    try { localStorage.setItem(KHOA, JSON.stringify(all)); } catch (err) { return; }
    cho[k] = { url: e.url, box: e.box, due: e.due, at: e.at, sai: e.sai || 0, n: e.n || 0 };
    clearTimeout(hen);
    hen = setTimeout(gui, 4000);
  }

  function gui() {
    clearTimeout(hen);
    var a = doc('hyv_auth', null), ks = Object.keys(cho);
    if (!ks.length || !a || !a.token) { cho = {}; return; }
    var goi = cho;
    cho = {};
    try {
      fetch('/api/srs/gop', {
        method: 'POST', keepalive: true,
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token },
        body: JSON.stringify({ srs: goi })
      }).catch(function () { /* trang chu dong bo lai ca kho o lan mo toi */ });
    } catch (e) { /* bo qua */ }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) gui(); });
  window.addEventListener('pagehide', gui);

  /* ---------------- tu nao dang yeu ---------------- */
  // 0 = binh thuong; cang lon cang can gap lai
  function kho() { return { srs: doc(KHOA, {}), sai: (doc('hyv_cau_sai', {}).tu) || {}, nay: ngay(), luc: Date.now() }; }
  function diemYeu(k, K) {
    var d = 0, e = K.srs[k], m = K.sai[k];
    if (Array.isArray(m) && m.length) {
      var gan = m.filter(function (t) { return K.luc - t < NGAY_NHO; }).length;
      if (gan && !(e && (e.box || 0) >= HOP_TOI_DA)) d += 2 + Math.min(3, gan);
    }
    if (e && e.box >= 1 && e.due && e.due <= K.nay) d += 1.5;
    return d;
  }
  function xao(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // Thu tu hoi: cau dau la tu thuong cho de vao, sau do xen ke yeu - thuong, het tu yeu thi ngau nhien
  function xep(ds) {
    var K = kho(), yeu = [], thuong = [];
    xao(ds || []).forEach(function (v) {
      var d = diemYeu(khoa(v), K);
      if (d > 0) yeu.push({ v: v, d: d + Math.random() * 2 }); else thuong.push(v);
    });
    yeu.sort(function (a, b) { return b.d - a.d; });
    thuong = xao(thuong.concat(yeu.slice(YEU_TOI_DA).map(function (x) { return x.v; })));
    yeu = yeu.slice(0, YEU_TOI_DA).map(function (x) { return x.v; });
    var ra = [];
    while (yeu.length || thuong.length) {
      if (thuong.length) ra.push(thuong.shift());
      if (yeu.length) ra.push(yeu.shift());
    }
    return ra;
  }
  // So tu em hay sai nam trong cac bai (duong dan) dang chon — dung cho loi nhac o San choi
  function demYeu(laBai) {
    var K = kho(), n = 0;
    Object.keys(K.srs).forEach(function (k) { if (laBai[K.srs[k].url] && diemYeu(k, K) >= 2) n++; });
    return n;
  }

  // Het van: ghi not cac tu sai (tro chi bao sai qua saiDs), gui ngay; tra ve so tu da xep vao lich on
  function hetVan(saiDs) {
    (saiDs || []).forEach(function (v) { if (v && v.zh) ghi(v, false); });
    gui();
    return Object.keys(daXep).length;
  }

  window.NhoTu = { batDauVan: batDauVan, ghi: ghi, hetVan: hetVan, xep: xep, demYeu: demYeu, _diemYeu: function (k) { return diemYeu(k, kho()); } };
})();
