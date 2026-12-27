/* Tin 24 gio (trang chu, #tinNgay) — 2026-12-27.
   Hang bong tron giong "story": vong mau = tin moi hom nay chua xem, vong xam = da xem (localStorage hyv_tin_xem theo ngay VN).
   Bam 1 bong -> man xem toan man hinh: vach tien do o tren, tu chuyen trang ~6 giay,
     cham nua phai / nua trai = trang sau / truoc · vuot xuong hoac nut × = dong · giu tay = tam dung · vuot ngang = sang tin khac.
     Ban phim: ← → doi trang, Space tam dung, Esc dong; Tab chi chay trong khung (focus trap).
   Noi dung: GET /api/tin-ngay (may chu tin-ngay.js) — khach gui ?cap=&bai= tu bai hoc gan nhat tren may.
   Doc tieng Trung: window.DocZh (giong doc chung cua web), khong co thi speechSynthesis. Khong tu phat tieng. */
(function () {
  'use strict';
  var hop = document.getElementById('tinNgay');
  if (!hop || !window.fetch) return;

  var THOI_GIAN = 6000;
  var XEM_KEY = 'hyv_tin_xem';
  var giamDong = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function docJ(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function ghiJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* che do rieng tu */ } }
  function auth() { var a = docJ('hyv_auth'); return a && a.token ? a : null; }

  var D = null;           // { ngay, tin: [...] }
  var thuTu = [];         // chi so tin theo thu tu hien
  var xemRoi = {};        // id -> v da xem hom nay

  function napXem(ngay) {
    var x = docJ(XEM_KEY);
    xemRoi = x && x.d === ngay && x.x ? x.x : {};
  }
  function danhDau(t) {
    if (!D) return;
    xemRoi[t.id] = t.v;
    ghiJ(XEM_KEY, { d: D.ngay, x: xemRoi });
  }
  function daXem(t) { return xemRoi[t.id] === t.v; }

  /* ---------------- tai noi dung ---------------- */
  function taiVe() {
    var q = '';
    if (!auth()) {
      var last = docJ('hyv_last_lesson') || {};
      if (last.url) q = '?bai=' + encodeURIComponent(String(last.url)) + '&cap=' + encodeURIComponent(String(last.levelId || ''));
      else {
        var pick = docJ('hyv_level_pick');
        if (typeof pick === 'string') q = '?cap=' + encodeURIComponent(pick);
      }
    }
    var A = auth();
    return fetch('/api/tin-ngay' + q, { headers: A ? { Authorization: 'Bearer ' + A.token } : {} })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        if (!d || !d.tin || !d.tin.length) { hop.hidden = true; return; }
        D = d;
        napXem(d.ngay);
        veHang();
        if (A) taiBan(A);
      })
      .catch(function () { hop.hidden = true; });
  }

  /* ---------------- tin hoc sinh tu dang (bang-tin-hs.js) ---------------- */
  var MAU_BAN = ['tim', 'xanh', 'hong', 'vang', 'do'];
  var banLuc = 0;
  function taiBan(A) {
    banLuc = Date.now();
    fetch('/api/bang-tin/tin-ban', { headers: { Authorization: 'Bearer ' + A.token } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (b) {
        if (!D || !b || (X && !X.hidden)) return; // dang xem tin thi thoi, lan tai sau se co
        NHAC = b.nhac || {};
        var them = [], nhom = {}, thuTuAi = [];
        if (b.em && b.em.length) them.push({ id: 'hs-em', ten: 'Tin của em', ic: '⭐', mau: 'vang', emo: 1, hs: 1, the: b.em.map(hsThe) });
        (b.ban || []).forEach(function (x) {
          if (!nhom[x.ai]) { if (thuTuAi.length >= 12) return; nhom[x.ai] = []; thuTuAi.push(x.ai); }
          nhom[x.ai].push(x);
        });
        thuTuAi.forEach(function (ai, i) {
          var ds = nhom[ai].sort(function (p, q2) { return p.at - q2.at; });
          var ten = ds[0].ten || 'Bạn học';
          them.push({ id: 'hs-' + ai, ten: ten, ic: chuDau(ten), mau: MAU_BAN[i % MAU_BAN.length], emo: 1, hs: 1, the: ds.map(hsThe) });
        });
        if (!them.length) return;
        them.forEach(function (t) { t.v = t.the.map(function (s) { return s.id; }).join('.'); });
        // chen sau 'Co nhan' (neu co), truoc tin cua web
        var dau = D.tin.length && D.tin[0].id === 'co' ? 1 : 0;
        D.tin = D.tin.slice(0, dau).concat(them, D.tin.slice(dau).filter(function (t) { return !t.hs; }));
        veHang();
        if (them.some(function (t) { return t.the.some(function (s) { return s.nhac; }); })) napNhac();
      })
      .catch(function () { /* chua co tin ban: giu hang nhu cu */ });
  }
  function chuDau(ten) { var c = String(ten || '').trim().split(/\s+/).pop() || 'B'; return (Array.from ? Array.from(c)[0] : c.charAt(0)).toUpperCase(); }
  function hsThe(x) { return { k: 'hs', tu: !!x.tu, ic: x.ic || '', tieu: x.tieu || '', phu: x.phu || '', link: x.link || '', id: x.id, la: !!x.la, ten: x.ten, cungLop: !!x.cungLop, at: x.at, chu: x.chu || '', the: x.the || null, anh: x.anh || '', nhac: x.nhac || '', vid: x.vid || '', giay: x.giay || 0, vidHet: !!x.vidHet, soXem: x.soXem, choDuyet: !!x.choDuyet }; }
  function luc(ms) {
    var p = Math.max(1, Math.round((Date.now() - ms) / 60000));
    return p < 60 ? p + ' phút trước' : Math.round(p / 60) + ' giờ trước';
  }
  // nhac (nhac-nen.js) — tai truoc khi co tin gan nhac de bam mo tin la phat duoc ngay
  var NHAC = {}, NHAC_KEY = 'hyv_nhac_tin';
  function napNhac() {
    if (window.NhacNen || document.getElementById('tnNhacJs')) return;
    var sc = document.createElement('script');
    sc.id = 'tnNhacJs'; sc.src = '/js/nhac-nen.js'; sc.async = true;
    document.head.appendChild(sc);
  }
  function nhacBat() { try { return localStorage.getItem(NHAC_KEY) !== '0'; } catch (e) { return true; } }
  function nhacTheo(s) {
    if (!window.NhacNen) return;
    if (s && s.k === 'hs' && s.nhac && nhacBat() && (!NhacNen.coKieu || NhacNen.coKieu(s.nhac))) NhacNen.bat({ kieu: s.nhac, nut: false, luon: true });
    else NhacNen.tat();
  }
  var VID_HS = {};
  function moVidHs(nut) {
    var s = D.tin[S.ti].the[S.si], hop = nut.closest('[data-vid-hs]'), A = auth();
    if (!s || !s.vid || !A) return;
    var dat = function (u) {
      hop.innerHTML = '<video class="tn-hs-video" src="' + u + '" controls playsinline autoplay></video>';
      var v = hop.querySelector('video');
      try { var p = v.play(); if (p && p.catch) p.catch(function () { /* bam nut play */ }); } catch (e) { /* */ }
    };
    if (VID_HS[s.vid]) { dat(VID_HS[s.vid]); return; }
    nut.disabled = true; nut.textContent = 'Đang tải video…';
    fetch('/api/bang-tin/video/' + encodeURIComponent(s.vid), { headers: { Authorization: 'Bearer ' + A.token } })
      .then(function (r) { if (!r.ok) throw new Error(); return r.blob(); })
      .then(function (bl) { VID_HS[s.vid] = URL.createObjectURL(bl); if (hop.isConnected !== false) dat(VID_HS[s.vid]); })
      .catch(function () { nut.disabled = false; nut.textContent = 'Không tải được — bấm thử lại'; });
  }
  var ANH_HS = {}, DA_XEM_HS = {};
  function sauVeHs(s) {
    if (!s.la && !s.tu && !DA_XEM_HS[s.id]) { // bao 'em da xem' cho chu tin (muc 'Ai đã xem')
      DA_XEM_HS[s.id] = 1;
      var A = auth();
      if (A) fetch('/api/bang-tin/xem', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + A.token }, body: JSON.stringify({ ids: [s.id] }) }).catch(function () { /* bo qua */ });
    }
    var hopAnh = s.anh && X.querySelector('[data-anh-hs]');
    if (!hopAnh) return;
    var dat = function (u) { if (hopAnh.isConnected !== false) hopAnh.innerHTML = '<img class="tn-anh" src="' + u + '" alt="Ảnh bạn đăng">'; };
    if (ANH_HS[s.anh]) { dat(ANH_HS[s.anh]); return; }
    var A2 = auth();
    if (!A2) return;
    fetch('/api/bang-tin/anh/' + encodeURIComponent(s.anh), { headers: { Authorization: 'Bearer ' + A2.token } })
      .then(function (r) { if (!r.ok) throw new Error(); return r.blob(); })
      .then(function (bl) { ANH_HS[s.anh] = URL.createObjectURL(bl); dat(ANH_HS[s.anh]); })
      .catch(function () { hopAnh.innerHTML = '<span class="tn-hs-cho">Không tải được ảnh</span>'; });
  }

  /* ---------------- hang bong ---------------- */
  function veHang() {
    // tin chua xem len truoc (giu thu tu cua may chu trong tung nhom)
    var moi = [], cu = [];
    D.tin.forEach(function (t, i) { (daXem(t) ? cu : moi).push(i); });
    thuTu = moi.concat(cu);
    var soMoi = moi.length;
    hop.innerHTML =
      '<div class="tn-dau-hang"><span class="tn-nhan"><b>Tin 24 giờ</b> · đổi mới mỗi ngày</span>' +
        (soMoi ? '<span class="tn-dem">' + soMoi + ' tin mới</span>' : '<span class="tn-dem is-het">Em đã xem hết ✓</span>') + '</div>' +
      '<div class="tn-hang" role="list">' + (auth() ? '<div role="listitem" class="tn-o"><a class="tn-bong tn-them" href="/bang-tin#dang" aria-label="Đăng tin của em lên Bảng tin"><span class="tn-vong"><span class="tn-mat" aria-hidden="true">＋</span></span><span class="tn-ten">Đăng tin</span></a></div>' : '') + thuTu.map(function (i) {
        var t = D.tin[i], x = daXem(t);
        return '<div role="listitem" class="tn-o"><button type="button" class="tn-bong' + (x ? ' is-xem' : '') + '" data-tn="' + i + '" aria-label="' + esc(t.ten) + (x ? ' (đã xem)' : ' (mới)') + '">' +
          '<span class="tn-vong"><span class="tn-mat tn-m-' + esc(t.mau) + '"' + (t.emo ? '' : ' lang="zh"') + ' aria-hidden="true">' + esc(t.ic) + '</span></span>' +
          '<span class="tn-ten">' + esc(t.ten) + '</span></button></div>';
      }).join('') + '</div>';
    hop.hidden = false;
  }
  hop.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tn]');
    if (b) mo(Number(b.getAttribute('data-tn')), b);
  });

  /* ---------------- doc tieng Trung ---------------- */
  function doc(zh, xong) {
    var t = String(zh || '').replace(/[“”"]/g, '');
    if (!t) return;
    try {
      if (window.DocZh && window.DocZh.doc) { window.DocZh.doc(t, { m: t.length > 6 ? 'cau' : 'tu', onend: xong, onerror: xong }); return; }
      if (window.speechSynthesis) {
        var u = new SpeechSynthesisUtterance(t);
        u.lang = 'zh-CN'; u.rate = 0.9; u.onend = xong; u.onerror = xong;
        speechSynthesis.cancel(); speechSynthesis.speak(u);
        return;
      }
    } catch (e) { /* bo qua */ }
    if (xong) xong();
  }
  function nutLoa(zh, nhan) {
    return '<button type="button" class="tn-loa" data-doc="' + esc(zh) + '" aria-label="Nghe đọc ' + esc(nhan || zh) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></button>';
  }

  /* ---------------- ve 1 trang ---------------- */
  function veThe(t, s) {
    if (s.k === 'tu') {
      var hinh = s.anh ? '<img class="tn-anh" src="' + esc(s.anh) + '" alt="" loading="eager" decoding="async">'
        : '<span class="tn-em" aria-hidden="true">' + esc(s.em || '📘') + '</span>';
      return '<div class="tn-the tn-the-tu">' +
        '<p class="tn-eyebrow">' + (s.sai ? '🔁 Từ em hay nhầm' : '✨ Từ hôm nay') + (s.nguon ? ' · ' + esc(s.nguon) : '') + '</p>' +
        '<div class="tn-hinh' + (s.anh ? ' co-anh' : '') + '">' + hinh + '</div>' +
        '<div class="tn-tu-dong"><span class="tn-zh" lang="zh">' + esc(s.zh) + '</span>' + nutLoa(s.zh) + '</div>' +
        '<p class="tn-py">' + esc(s.py) + '</p>' +
        '<p class="tn-vn">' + esc(s.vn) + '</p>' +
        (s.vd ? '<div class="tn-vd"><p><span lang="zh">' + esc(s.vd.zh) + '</span>' + nutLoa(s.vd.zh, 'câu ví dụ') + '</p><p class="tn-py nho">' + esc(s.vd.py) + '</p><p class="tn-vn nho">' + esc(s.vd.vn) + '</p></div>' : '') +
        (s.url ? '<a class="tn-nut phu" href="' + esc(s.url) + '">Mở bài này →</a>' : '') +
      '</div>';
    }
    if (s.k === 'do') {
      return '<div class="tn-the tn-the-do">' +
        '<p class="tn-eyebrow">🧠 Đố nhanh — chạm để trả lời</p>' +
        '<p class="tn-hoi">' + esc(s.hoi) + '</p>' +
        (s.zh ? '<div class="tn-tu-dong"><span class="tn-zh" lang="zh">' + esc(s.zh) + '</span>' + nutLoa(s.zh) + '</div>' : '') +
        '<div class="tn-chon" role="group" aria-label="Các lựa chọn">' + s.chon.map(function (c, i) {
          return '<button type="button" class="tn-lc" data-lc="' + i + '">' +
            (c.zh ? '<span lang="zh" class="tn-lc-zh">' + esc(c.zh) + '</span>' : esc(c.vn)) + '</button>';
        }).join('') + '</div>' +
        '<p class="tn-giai" aria-live="polite"></p>' +
      '</div>';
    }
    if (s.k === 'cau') {
      return '<div class="tn-the tn-the-cau">' +
        '<p class="tn-eyebrow">' + esc(s.nhan) + '</p>' +
        '<span class="tn-ngoac" aria-hidden="true">“</span>' +
        '<p class="tn-cau" lang="zh">' + esc(s.zh) + '</p>' +
        '<div class="tn-tu-dong giua">' + nutLoa(s.zh, 'câu này') + '</div>' +
        '<p class="tn-py">' + esc(s.py) + '</p>' +
        (s.hv ? '<p class="tn-hv">' + esc(s.hv) + '</p>' : '') +
        '<p class="tn-vn">' + esc(s.vn) + '</p>' +
        (s.ghi ? '<p class="tn-ghi">' + esc(s.ghi) + '</p>' : '') +
        (s.vd ? '<div class="tn-vd"><p><span lang="zh">' + esc(s.vd.zh) + '</span></p><p class="tn-vn nho">' + esc(s.vd.vn) + '</p></div>' : '') +
      '</div>';
    }
    if (s.k === 'tq') {
      return '<div class="tn-the tn-the-tq tn-n-' + esc(s.nen) + '">' +
        '<p class="tn-eyebrow">' + esc(s.nhan) + '</p>' +
        (s.dem ? '<p class="tn-dem-so"><b>' + s.dem + '</b><small>ngày · ' + esc(s.ngayLe) + '</small></p>' : '') +
        '<span class="tn-em lon" aria-hidden="true">' + esc(s.em) + '</span>' +
        '<div class="tn-tu-dong"><span class="tn-zh" lang="zh">' + esc(s.zh) + '</span>' + (/[\u4e00-\u9fff]/.test(s.zh) ? nutLoa(s.zh) : '') + '</div>' +
        '<p class="tn-py">' + esc(s.py) + '</p>' +
        '<p class="tn-mo">' + esc(s.vn) + '</p>' +
      '</div>';
    }
    if (s.k === 'viec') {
      return '<div class="tn-the tn-the-viec">' +
        '<p class="tn-eyebrow">🎯 Thử thách hôm nay</p>' +
        '<span class="tn-em lon" aria-hidden="true">' + esc(s.em) + '</span>' +
        '<h3 class="tn-tieu">' + esc(s.tieu) + '</h3>' +
        '<p class="tn-mo">' + esc(s.mo) + '</p>' +
        '<button type="button" class="tn-nut" data-viec="1">' + esc(s.nut) + '</button>' +
      '</div>';
    }
    if (s.k === 'hs' && s.tu) { // hoat dong hoc cua ban (tin tu dong)
      var lk = /^\/(?!\/)/.test(s.link) ? s.link : '';
      return '<div class="tn-the tn-the-hs tn-the-hd">' +
        '<p class="tn-eyebrow">✨ Bạn ' + esc(s.ten) + (s.cungLop ? ' · cùng lớp' : '') + ' · ' + luc(s.at) + '</p>' +
        '<span class="tn-em lon" aria-hidden="true">' + esc(s.ic || '✨') + '</span>' +
        '<p class="tn-hd-chu"><b>' + esc(s.ten) + '</b> ' + esc(s.tieu).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') + '</p>' +
        (s.phu ? '<p class="tn-ghi">' + esc(s.phu).replace(/\*\*/g, '') + '</p>' : '') +
        (lk ? '<a class="tn-nut" href="' + esc(lk) + '">Học cùng bạn →</a>' : '') +
        '<a class="tn-nut phu" href="/bang-tin">Cổ vũ bạn 加油 →</a>' +
      '</div>';
    }
    if (s.k === 'hs') {
      var g = s.the, link = g && typeof g.link === 'string' && /^\/(?!\/)/.test(g.link) ? g.link : '';
      var gan = g ? (link ? '<a class="tn-hs-gan" href="' + esc(link) + '">' : '<div class="tn-hs-gan">') +
        '<span class="tn-hs-gan-ic" aria-hidden="true">' + esc(g.ic || '✨') + '</span><span class="tn-hs-gan-chu"><b>' + esc(g.tieu || '') + '</b>' + (g.phu ? '<small>' + esc(g.phu) + '</small>' : '') + '</span>' + (link ? '</a>' : '</div>') : '';
      var bat = nhacBat();
      return '<div class="tn-the tn-the-hs">' +
        '<p class="tn-eyebrow">📣 ' + (s.la ? 'Tin em đã đăng' : 'Tin của <b>' + esc(s.ten) + '</b>' + (s.cungLop ? ' · cùng lớp' : '')) + ' · ' + luc(s.at) + '</p>' +
        (s.vid ? '<div class="tn-hs-vid" data-vid-hs="1"><button type="button" class="tn-hs-vid-mo" data-x="vid"><span aria-hidden="true">▶</span> Xem video' + (s.giay ? ' · ' + Math.floor(s.giay / 60) + ':' + ('0' + (s.giay % 60)).slice(-2) : '') + '</button></div>' : s.vidHet ? '<p class="tn-hs-xem">🎬 Video đã hết hạn (giữ 3 ngày)</p>' : '') +
        (s.anh ? '<div class="tn-hinh co-anh tn-hs-anh" data-anh-hs="1"><span class="tn-hs-cho">Đang tải ảnh…</span></div>' : '') +
        (s.chu ? '<p class="tn-hs-chu' + (!s.anh && !g && Array.from(s.chu).length < 60 ? ' lon' : '') + '">' + esc(s.chu).replace(/\n/g, '<br>') + '</p>' : '') +
        gan +
        (s.nhac && NHAC[s.nhac] ? '<button type="button" class="tn-hs-nhac' + (bat ? ' is-nghe' : '') + '" data-x="nhac" aria-pressed="' + bat + '"><span class="tn-hs-song" aria-hidden="true"><i></i><i></i><i></i></span>' + esc(NHAC[s.nhac]) + '<span class="tn-hs-loa">' + (bat ? '🔊' : '🔇') + '</span></button>' : '') +
        (s.la ? '<p class="tn-hs-xem">👁 ' + (s.soXem || 0) + ' bạn đã xem' + (s.choDuyet ? ' · tin đang chờ cô xem lại' : '') + '</p>' : '') +
        '<a class="tn-nut phu" href="/bang-tin">' + (s.la ? 'Xem ai đã xem →' : 'Cổ vũ bạn trên Bảng tin →') + '</a>' +
      '</div>';
    }
    if (s.k === 'co') {
      return '<div class="tn-the tn-the-co">' +
        '<p class="tn-eyebrow">💌 Lời nhắn của cô</p>' +
        '<div class="tn-chat"><span class="tn-chat-av" aria-hidden="true">👩‍🏫</span><p class="tn-chat-bong">' + esc(s.text).replace(/\n/g, '<br>') + '</p></div>' +
        (s.link ? '<a class="tn-nut" href="' + esc(s.link) + '"' + (/^https?:/.test(s.link) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(s.linkTen) + ' →</a>' : '') +
      '</div>';
    }
    return '';
  }
  // trang can tuong tac: khong tu chuyen
  function canCho(s) { return s.k === 'do' || s.k === 'viec' || (s.k === 'hs' && !!s.vid); }
  function thoiGian(s) {
    var chu = String((s.vn || '') + (s.mo || '') + (s.ghi || '') + (s.text || '') + (s.k === 'hs' ? s.chu + s.tieu + s.phu + (s.the ? s.the.tieu : '') : '') + (s.vd ? s.vd.vn : '')).length;
    if (s.k === 'hs') return Math.max(12000, Math.min(25000, 9000 + chu * 60)); // tin cac ban: de lau hon cho doc ky
    return Math.max(THOI_GIAN, Math.min(11000, 4000 + chu * 32));
  }

  /* ---------------- man xem ---------------- */
  var X = null; // DOM man xem
  var S = { ti: 0, si: 0, bat: 0, daChay: 0, dung: false, giu: false, loa: false, cho: false, raf: 0, truoc: null, tl: 0 };

  function taoMan() {
    if (X) return X;
    X = document.createElement('div');
    X.className = 'tn-xem';
    X.setAttribute('role', 'dialog');
    X.setAttribute('aria-modal', 'true');
    X.setAttribute('aria-label', 'Tin 24 giờ');
    X.hidden = true;
    X.innerHTML =
      '<button type="button" class="tn-mui tn-mui-l" data-x="lui" aria-label="Trang trước"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>' +
      '<div class="tn-khung" tabindex="-1">' +
        '<div class="tn-vach" aria-hidden="true"></div>' +
        '<div class="tn-dau">' +
          '<span class="tn-dau-mat" aria-hidden="true"></span>' +
          '<span class="tn-dau-ten"><b></b><small>Hôm nay</small></span>' +
          '<button type="button" class="tn-ic" data-x="dung" aria-label="Tạm dừng"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-dung" d="M8 5v14M16 5v14"/><path class="i-chay" d="M7 5l12 7-12 7z"/></svg></button>' +
          '<button type="button" class="tn-ic" data-x="dong" aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
        '</div>' +
        '<div class="tn-noi" aria-live="polite"></div>' +
        '<p class="tn-sr" aria-live="polite"></p>' +
      '</div>' +
      '<button type="button" class="tn-mui tn-mui-r" data-x="toi" aria-label="Trang sau"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>';
    document.body.appendChild(X);
    ganSuKien();
    return X;
  }
  function q(s) { return X.querySelector(s); }

  function mo(i, nut) {
    if (!D || !D.tin[i]) return;
    taoMan();
    S.truoc = nut || document.activeElement;
    S.ti = i; S.si = 0; S.dung = false; S.giu = false;
    X.hidden = false;
    document.documentElement.classList.add('tn-mo');
    void X.offsetWidth; X.classList.add('is-hien');
    veTin();
    var kh = q('.tn-khung');
    try { kh.focus({ preventScroll: true }); } catch (e) { kh.focus(); }
    document.addEventListener('keydown', phim, true);
    document.addEventListener('visibilitychange', anHien);
  }
  function dong() {
    if (!X || X.hidden) return;
    clearInterval(S.raf);
    nhacTheo(null);
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
    X.classList.remove('is-hien');
    X.hidden = true;
    document.documentElement.classList.remove('tn-mo');
    document.removeEventListener('keydown', phim, true);
    document.removeEventListener('visibilitychange', anHien);
    veHang();
    // tra focus ve bong vua xem (hang da ve lai)
    var b = hop.querySelector('[data-tn="' + S.ti + '"]') || S.truoc;
    if (b && b.focus) { try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); } }
  }
  function veTin() {
    var t = D.tin[S.ti];
    danhDau(t);
    q('.tn-khung').className = 'tn-khung tn-k-' + t.mau;
    var mat = q('.tn-dau-mat');
    mat.textContent = t.ic;
    mat.className = 'tn-dau-mat tn-m-' + t.mau;
    if (t.emo) mat.removeAttribute('lang'); else mat.setAttribute('lang', 'zh');
    q('.tn-dau-ten b').textContent = t.ten;
    q('.tn-vach').innerHTML = t.the.map(function () { return '<span><i></i></span>'; }).join('');
    var vi = thuTu.indexOf(S.ti);
    q('[data-x="lui"]').disabled = vi <= 0 && S.si === 0;
    veTrang();
  }
  function veTrang() {
    var t = D.tin[S.ti], s = t.the[S.si];
    var noi = q('.tn-noi');
    noi.innerHTML = veThe(t, s);
    if (!giamDong) { noi.classList.remove('is-vao'); void noi.offsetWidth; noi.classList.add('is-vao'); }
    Array.prototype.forEach.call(q('.tn-vach').children, function (b, i) {
      b.firstChild.style.width = i < S.si ? '100%' : '0%';
    });
    q('.tn-sr').textContent = t.ten + ' — trang ' + (S.si + 1) + '/' + t.the.length;
    S.cho = canCho(s);
    S.tl = thoiGian(s);
    S.daChay = 0; S.bat = Date.now(); S.loa = false;
    nhacTheo(s);
    if (s.k === 'hs') sauVeHs(s);
    chay();
  }
  function chay() {
    clearInterval(S.raf);
    var bar = q('.tn-vach').children[S.si];
    var i = bar && bar.firstChild;
    // dong ho 50ms (khong dung requestAnimationFrame: tab an thi rAF ngung han, setInterval chi cham lai)
    function buoc() {
      var now = Date.now();
      var dang = !S.dung && !S.giu && !S.loa && !S.cho;
      if (dang) S.daChay += now - S.bat;
      S.bat = now;
      var p = Math.min(1, S.daChay / S.tl);
      if (i) i.style.width = (S.cho ? 100 : p * 100) + '%';
      if (p >= 1 && !S.cho) { clearInterval(S.raf); toi(); }
    }
    S.bat = Date.now();
    S.raf = setInterval(buoc, 50);
    capNhatNutDung();
  }
  function capNhatNutDung() {
    var b = q('[data-x="dung"]');
    b.classList.toggle('is-dung', S.dung);
    b.setAttribute('aria-label', S.dung ? 'Chạy tiếp' : 'Tạm dừng');
  }
  function toi() {
    var t = D.tin[S.ti];
    if (S.si < t.the.length - 1) { S.si++; veTrang(); return; }
    sangTin(1);
  }
  function lui() {
    if (S.si > 0) { S.si--; veTrang(); return; }
    sangTin(-1, true);
  }
  function sangTin(huong, cuoi) {
    var vi = thuTu.indexOf(S.ti) + huong;
    if (vi < 0) { S.si = 0; veTrang(); return; }
    if (vi >= thuTu.length) { dong(); return; }
    S.ti = thuTu[vi];
    S.si = cuoi ? D.tin[S.ti].the.length - 1 : 0;
    veTin();
  }
  function anHien() { if (document.hidden) { S.dung = true; capNhatNutDung(); } }

  function phim(e) {
    if (!X || X.hidden) return;
    var k = e.key;
    if (k === 'Escape') { e.preventDefault(); dong(); return; }
    if (k === 'ArrowRight') { e.preventDefault(); toi(); return; }
    if (k === 'ArrowLeft') { e.preventDefault(); lui(); return; }
    if ((k === ' ' || k === 'Spacebar') && !(e.target.closest && e.target.closest('button, a'))) { e.preventDefault(); S.dung = !S.dung; capNhatNutDung(); return; }
    if (k === 'Tab') {
      var ds = Array.prototype.filter.call(X.querySelectorAll('button, a[href]'), function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!ds.length) return;
      var dau = ds[0], cuoi = ds[ds.length - 1];
      if (!X.contains(document.activeElement)) { e.preventDefault(); dau.focus(); return; }
      if (e.shiftKey && document.activeElement === dau) { e.preventDefault(); cuoi.focus(); }
      else if (!e.shiftKey && document.activeElement === cuoi) { e.preventDefault(); dau.focus(); }
    }
  }

  function traLoi(nut) {
    var t = D.tin[S.ti], s = t.the[S.si];
    var hop2 = nut.parentNode;
    if (hop2.classList.contains('da-tl')) return;
    hop2.classList.add('da-tl');
    var chon = Number(nut.getAttribute('data-lc'));
    Array.prototype.forEach.call(hop2.children, function (b, i) {
      b.disabled = true;
      if (i === s.dung) b.classList.add('is-dung');
      else if (i === chon) b.classList.add('is-sai');
    });
    var g = q('.tn-giai');
    g.innerHTML = (chon === s.dung ? '🎉 <b>Đúng rồi!</b> ' : '💡 <b>Đáp án:</b> ') + esc(s.giai);
    g.classList.add(chon === s.dung ? 'dung' : 'sai');
    // xem dap an ~4 giay roi tu chuyen
    S.cho = false; S.tl = 3800; S.daChay = 0;
  }
  function lamViec() {
    var s = D.tin[S.ti].the[S.si], h = s.hanh || {};
    if (h.loai === 'link' && h.url) { location.href = h.url; return; }
    if (h.loai === 'cuon') {
      var el = document.querySelector(h.sel);
      if (el && el.offsetParent !== null) {
        dong();
        el.scrollIntoView({ behavior: giamDong ? 'auto' : 'smooth', block: 'start' });
        var b = el.querySelector('button, a[href]');
        if (b) setTimeout(function () { try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); } }, 400);
        return;
      }
      h = { loai: 'game', cap: '', bai: [] };
    }
    if (h.loai === 'game') {
      var bai = (h.bai || []).filter(function (u) { return typeof u === 'string'; });
      if (h.cap && bai.length) {
        var g = docJ('hyv_game') || {};
        ghiJ('hyv_game', { cheDo: 'hoc', level: h.cap, picked: bai, tro: g.tro || '' });
        location.href = '/game?tro=ngaunhien&on=1';
      } else location.href = '/game';
    }
  }

  function ganSuKien() {
    X.addEventListener('click', function (e) {
      var b = e.target.closest('[data-x]');
      if (b) {
        var v = b.getAttribute('data-x');
        if (v === 'dong') dong();
        else if (v === 'dung') { S.dung = !S.dung; capNhatNutDung(); }
        else if (v === 'toi') toi();
        else if (v === 'lui') lui();
        else if (v === 'vid') moVidHs(b);
        else if (v === 'nhac') {
          var bat = !nhacBat();
          try { localStorage.setItem(NHAC_KEY, bat ? '1' : '0'); } catch (er) { /* bo qua */ }
          var s0 = D.tin[S.ti].the[S.si];
          nhacTheo(s0);
          b.classList.toggle('is-nghe', bat); b.setAttribute('aria-pressed', bat ? 'true' : 'false');
          b.querySelector('.tn-hs-loa').textContent = bat ? '🔊' : '🔇';
        }
        return;
      }
      var l = e.target.closest('[data-doc]');
      if (l) {
        S.loa = true;
        var xong = false;
        var het = function () { if (xong) return; xong = true; S.loa = false; };
        doc(l.getAttribute('data-doc'), het);
        setTimeout(het, 8000); // giong doc khong bao xong thi van chay tiep
        return;
      }
      var lc = e.target.closest('[data-lc]');
      if (lc) { traLoi(lc); return; }
      if (e.target.closest('[data-viec]')) { lamViec(); return; }
      if (e.target === X) dong(); // bam nen ngoai khung (may tinh)
    });

    // Cham / giu / vuot tren vung noi dung
    var noi = q('.tn-khung');
    var p0 = null, henGiu = 0;
    noi.addEventListener('pointerdown', function (e) {
      if (e.button != null && e.button !== 0) return;
      if (e.target.closest('button, a, video, img.tn-anh-x')) { p0 = null; return; }
      p0 = { x: e.clientX, y: e.clientY, t: Date.now(), giu: false };
      clearTimeout(henGiu);
      henGiu = setTimeout(function () { if (p0) { p0.giu = true; S.giu = true; X.classList.add('is-giu'); } }, 220);
    });
    function tha(e) {
      clearTimeout(henGiu);
      if (!p0) return;
      var dx = e.clientX - p0.x, dy = e.clientY - p0.y, giu = p0.giu;
      p0 = null;
      S.giu = false; X.classList.remove('is-giu');
      if (dy > 80 && Math.abs(dy) > Math.abs(dx)) { dong(); return; }
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { sangTin(dx < 0 ? 1 : -1); return; }
      if (giu || Math.abs(dx) > 12 || Math.abs(dy) > 12) return;
      var r = noi.getBoundingClientRect();
      if (e.clientX - r.left < r.width * 0.33) lui(); else toi();
    }
    noi.addEventListener('pointerup', tha);
    noi.addEventListener('pointercancel', function () { clearTimeout(henGiu); p0 = null; S.giu = false; X.classList.remove('is-giu'); });
    // giu tay tren dien thoai khong mo menu anh / chon chu
    noi.addEventListener('contextmenu', function (e) { if (e.target.closest('.tn-noi')) e.preventDefault(); });
  }

  // Doi ngay (de may mo qua dem) -> tai lai
  // quay lai trang chu (vua dang tin o Bang tin, hoac nut Back): lay lai tin cac ban
  function veLaiBan() {
    var A = auth(), moi = false;
    try { moi = sessionStorage.getItem('hyv_tin_moi') === '1'; if (moi) sessionStorage.removeItem('hyv_tin_moi'); } catch (e) { /* bo qua */ }
    if (A && D && (!X || X.hidden) && (moi || Date.now() - banLuc > 30000)) taiBan(A);
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) veLaiBan(); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden || !D) return;
    veLaiBan();
    var vn = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
    if (vn !== D.ngay && (!X || X.hidden)) taiVe();
  });
  // Dang nhap / dang xuat: app.js phat 'hyv:auth' (cung trang), 'storage' (tab khac) — chi tai lai khi token doi
  var tokCu = (auth() || {}).token || '';
  function doiTok() { var t = (auth() || {}).token || ''; if (t !== tokCu && (!X || X.hidden)) { tokCu = t; taiVe(); } }
  window.addEventListener('hyv:auth', doiTok);
  window.addEventListener('storage', function (e) { if (!e.key || e.key === 'hyv_auth') doiTok(); });

  // Khung cho (4 bong xam) hien ngay de cac o ben duoi khong bi day xuong khi tin tai xong (giam nhay trang)
  if (hop.hidden) {
    var khung = '';
    for (var kk = 0; kk < 5; kk++) khung += '<div role="listitem" class="tn-o"><span class="tn-bong tn-cho"><span class="tn-vong"><span class="tn-mat"></span></span><span class="tn-ten">&nbsp;</span></span></div>';
    hop.innerHTML = '<div class="tn-dau-hang"><span class="tn-nhan"><b>Tin 24 giờ</b> · đổi mới mỗi ngày</span></div><div class="tn-hang" role="list" aria-busy="true">' + khung + '</div>';
    hop.hidden = false;
  }
  taiVe();
})();
