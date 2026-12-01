/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — Bep banh Noel 圣诞厨房 + Tiec Noel ca lop 圣诞晚会 (2026-12-01).
   May chu (nong-trai-noel-banh.js) quyet dinh moi thu: kho, han muc, muc tieu tiec. O day chi ve:
   - bang 'noel-banh' 3 tab: 🍪 Bếp (cong thuc -> nuong: moi nguyen lieu hien HINH, chon dung chu Han giua chu na na —
     KHONG pinyin; sai = nguyen lieu chua vao bat, chon lai; cuoi cung chon ten chu Han cua mon), 🎁 Hộp bánh
     (tang ban / bay len nong trai / gop tiec), 🎉 Tiệc lớp (thanh tien do, ban gop nhieu nhat, nhan qua tu 24/12)
   - nut "🍪 Bếp bánh Noel" trong bang ⋯ Thêm + nut tren bang chao mua Noel
   - thi tran (cua lop em): dai tien do tiec duoi quang truong; 24–25/12 lop du banh -> ban tiec bay giua quang truong
   - dong nhat ky: ban tang banh, em tang banh, nhan qua tiec
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var $ = N.$, $all = N.$all, esc = N.esc, S = N.S;
  var B = { d: null, luc: 0, nuong: null, dang: false, chon: '', rid: '', ra: null, tt: null, ttLuc: 0 };
  function cat() { return (S.cat && S.cat.NBANH) || null; }
  function mua() { var n = S.st && S.st.kt && S.st.kt.noel; return !!(n && n.mua && cat()); }
  function kt() { return (S.st && S.st.kt && S.st.kt.noelBanh) || {}; }
  function sp(k) { return (S.cat && S.cat.SP && S.cat.SP[k]) || { zh: k, py: '', vn: k }; }
  function giam() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function maMoi() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function tenNgan(t) { return window.NhanVat && NhanVat.tenNgan ? NhanVat.tenNgan(t || '') : (t || ''); }
  function laBang() { var b = N.bangDang(); return b && b.loai === 'noel-banh'; }
  function ganAnh(el) { $all('img', el).forEach(function (im) { im.addEventListener('error', function () { im.classList.add('hong'); }, { once: true }); }); }
  function tai() { return N.goi('/api/farm/noel/banh').then(function (r) { B.d = r; B.luc = Date.now(); return r; }); }
  function ddmm(s) { s = String(s || ''); return s.slice(8, 10) + '/' + s.slice(5, 7); }
  // nguon nguyen lieu khi thieu (goi y cho em)
  var NGUON = { duong: 'mua ở Chợ nông sản 🛒', mifen: 'làm ở Cối xay bột (nhà máy)', lua: 'trồng lúa', trung: 'nuôi gà', sua: 'nuôi bò', dautay: 'trồng dâu tây', mat: 'nuôi ong' };

  /* ---------------- bang ---------------- */
  N.dangKy('noel-banh', function (than, b) {
    var c = cat();
    $('#ntBangTit').textContent = '🍪 Bếp bánh Noel 圣诞厨房';
    if (!c) { N.datTab([], ''); than.innerHTML = '<p class="nt-trong">Bếp bánh chưa sẵn sàng.</p>'; return; }
    var tab = b.tab || 'bep';
    b.tab = tab;
    var hop = B.d ? demHop(B.d.em) : (kt().hop || 0);
    N.datTab([['bep', '🍪 Bếp'], ['hop', '🎁 Hộp bánh' + (hop ? ' (' + hop + ')' : '')], ['tiec', '🎉 Tiệc lớp']], tab);
    if (!B.d || Date.now() - B.luc > 20000) {
      if (!B.d) than.innerHTML = '<p class="nt-trong">Đang nhóm lò…</p>';
      tai().then(function () { if (laBang() && !B.nuong) N.veBang(); }, function (e) { if (!B.d) than.innerHTML = '<p class="nt-trong">' + esc(e.message) + '</p>'; });
      if (!B.d) return;
    }
    if (tab !== 'bep') B.nuong = null;
    if (tab === 'hop') veHop(than);
    else if (tab === 'tiec') veTiec(than);
    else if (B.nuong) veNuong(than);
    else veBep(than);
    ganAnh(than);
  });
  function demHop(em) {
    var n = 0;
    if (!em) return 0;
    [em.kho, em.qua].forEach(function (o) { Object.keys(o || {}).forEach(function (k) { n += o[k] > 0 ? o[k] : 0; }); });
    return n;
  }
  function tenDau(t, cls) {
    return '<button type="button" class="nb-ten ' + (cls || '') + '" data-doc="' + esc(t.zh) + '"><b lang="zh">' + esc(t.zh) + '</b><span>' + esc(t.py) + '</span><i>' + esc(t.vn) + ' 🔊</i></button>';
  }
  function ganDoc(than) {
    $all('[data-doc]', than).forEach(function (x) { x.addEventListener('click', function () { N.doc(x.getAttribute('data-doc')); }); });
  }

  /* ---------------- tab Bep: cong thuc ---------------- */
  function duNl(r, can) { return Object.keys(can).every(function (x) { return (r.nl[x] || 0) >= can[x]; }); }
  function veBep(than) {
    var r = B.d, c = cat(), em = r.em;
    var h = '<div class="nb-bang"><div class="nb-dau">' + tenDau(c.TEN) +
      (r.mua ? '<p class="nb-phu">Nướng bánh Noel từ nông sản trong kho. Mỗi nguyên liệu: nhìn hình, <b>chọn đúng chữ Hán</b> — chọn sai thì nguyên liệu chưa vào bát, chọn lại nhé!</p>' +
        '<p class="nb-luot"><span class="nb-lo" aria-hidden="true">🔥</span> Hôm nay lò còn <b>' + em.con + '/' + c.NUONG_NGAY + '</b> mẻ</p>'
        : '<p class="nb-phu">Mùa Noel đã qua — bếp bánh hẹn em mùa sau nhé!</p>') + '</div><ul class="nb-ct">';
    Object.keys(c.BANH).forEach(function (k) {
      var m = c.BANH[k], du = duNl(r, m.can), da = (em.da || {})[k] || 0;
      h += '<li class="nb-the' + (du ? ' du' : '') + '"><div class="nb-the-h">' + N.img(k) + (da ? '<em class="nb-da">đã nướng ×' + da + '</em>' : '') + '</div>' +
        '<div class="nb-the-chu"><b>' + esc(m.vn) + '</b><ul class="nb-nl">' + Object.keys(m.can).map(function (x) {
          var co = r.nl[x] || 0, thieu = co < m.can[x];
          return '<li class="' + (thieu ? 'thieu' : '') + '" title="' + esc(sp(x).vn) + (thieu ? ' — ' + esc(NGUON[x] || '') : '') + '">' + N.img('sp-' + x) + '<span>' + co + '/' + m.can[x] + '</span></li>';
        }).join('') + '</ul>' +
        (du ? '' : '<small class="nb-thieu">Thiếu: ' + Object.keys(m.can).filter(function (x) { return (r.nl[x] || 0) < m.can[x]; }).map(function (x) {
          return esc(sp(x).vn.toLowerCase()) + ' (' + esc(NGUON[x] || '') + ')';
        }).join(', ') + '</small>') +
        '<button type="button" class="nt-nut ' + (du && em.con > 0 && r.mua ? 'nt-nut-vang' : '') + ' nb-nuong" data-nb-nuong="' + k + '"' + (du && em.con > 0 && r.mua ? '' : ' disabled') + '>🔥 Nướng</button></div></li>';
    });
    h += '</ul><p class="nt-meo">Bánh nướng xong nằm trong <b>Hộp bánh</b>: tặng bạn cùng lớp, bày lên nông trại, hoặc góp vào <b>Tiệc Noel cả lớp</b> 🎉. Bánh không bán được — nướng vì vui và để học chữ nhé!</p></div>';
    than.innerHTML = h;
    ganDoc(than);
    $all('[data-nb-nuong]', than).forEach(function (x) { x.addEventListener('click', function () { batDau(x.getAttribute('data-nb-nuong')); }); });
  }

  /* ---------------- nuong: chon chu Han tung nguyen lieu ---------------- */
  function batDau(k) {
    var m = cat().BANH[k];
    if (!m) return;
    var buoc = [];
    Object.keys(m.can).forEach(function (x) {
      buoc.push({ loai: 'nl', k: x, n: m.can[x], dung: sp(x).zh, lua: tron([sp(x).zh].concat((cat().NL_LUA[x] || []).slice(0, 3))) });
    });
    buoc.push({ loai: 'ten', k: k, dung: m.zh, lua: tron([m.zh].concat(m.lua.slice(0, 3))) });
    B.nuong = { k: k, i: 0, buoc: buoc, vao: [], nl: {}, sai: [], loi: 0 };
    N.tieng('thu');
    N.veBang();
  }
  function veNuong(than) {
    var x = B.nuong, m = cat().BANH[x.k], bc = x.buoc[x.i], soNl = x.buoc.length - 1;
    var bat = '<div class="nb-bat" aria-label="Bát trộn"><span class="nb-bat-chu">🥣 Bát trộn</span><div class="nb-bat-trong">' +
      x.vao.map(function (k) { return '<span class="nb-vao">' + N.img('sp-' + k) + '</span>'; }).join('') +
      (x.vao.length < soNl ? '<span class="nb-vao trong" aria-hidden="true">?</span>' : '') + '</div></div>';
    var buocHtml = '<ol class="nb-buoc">' + x.buoc.map(function (s, i) { return '<li class="' + (i < x.i ? 'xong' : i === x.i ? 'nay' : '') + '">' + (i < soNl ? i + 1 : '🍪') + '</li>'; }).join('') + '</ol>';
    var hoi;
    if (bc.loai === 'nl') {
      hoi = '<div class="nb-hoi"><div class="nb-hoi-h nl">' + N.img('sp-' + bc.k) + '<b class="nb-sl">×' + bc.n + '</b></div>' +
        '<p class="nb-hoi-chu">Nguyên liệu ' + (x.i + 1) + '/' + soNl + ': đây là gì? <b>Chọn chữ Hán đúng</b> để cho vào bát.</p>';
    } else {
      hoi = '<div class="nb-hoi"><div class="nb-hoi-h ten">' + N.img(x.k) + '</div>' +
        '<p class="nb-hoi-chu">Trộn xong rồi! <b>' + esc(m.vn) + '</b> — tên chữ Hán của món này là gì?</p>';
    }
    hoi += '<div class="nb-lua">' + bc.lua.map(function (z) {
      var sai = x.sai.indexOf(z) >= 0;
      return '<button type="button" class="nb-lua-o' + (sai ? ' sai' : '') + '" data-nb-chon="' + esc(z) + '"' + (sai ? ' disabled' : '') + ' lang="zh">' + esc(z) + '</button>';
    }).join('') + '</div><p class="nb-tl" id="nbTl" aria-live="polite"></p></div>';
    than.innerHTML = '<div class="nb-bang nb-dang-nuong"><div class="nb-nuong-dau"><span>🔥 Đang nướng: <b>' + esc(m.vn) + '</b></span>' +
      '<button type="button" class="nt-nut nt-nut-nho" data-nb-thoi>✕ Thôi</button></div>' + buocHtml +
      '<div class="nb-nuong-than">' + bat + hoi + '</div></div>';
    $('[data-nb-thoi]', than).addEventListener('click', function () { B.nuong = null; N.veBang(); });
    $all('[data-nb-chon]', than).forEach(function (bt) { bt.addEventListener('click', function () { chon(bt); }); });
  }
  function chon(bt) {
    var x = B.nuong;
    if (!x || B.dang) return;
    var bc = x.buoc[x.i], z = bt.getAttribute('data-nb-chon'), tl = $('#nbTl');
    if (z !== bc.dung) {
      x.sai.push(z); x.loi++;
      bt.classList.add('sai'); bt.disabled = true;
      N.tieng('sai');
      if (N.fx && N.fx.rung) N.fx.rung(bt);
      if (tl) tl.innerHTML = bc.loai === 'nl' ? '❌ Chưa đúng — nguyên liệu <b>chưa vào bát</b>. Nhìn kỹ hình rồi chọn lại nhé!' : '❌ Chưa đúng tên món — chọn lại nhé!';
      return;
    }
    N.tieng('dung');
    N.doc(z);
    bt.classList.add('dung');
    $all('[data-nb-chon]').forEach(function (o) { o.disabled = true; });
    if (bc.loai === 'nl') {
      var s = sp(bc.k);
      if (tl) tl.innerHTML = '✅ <b lang="zh">' + esc(s.zh) + '</b> ' + esc(s.py || '') + ' — ' + esc(s.vn) + ' ×' + bc.n + ' vào bát!';
      x.nl[bc.k] = z; x.vao.push(bc.k);
      setTimeout(function () { if (B.nuong !== x) return; x.i++; x.sai = []; if (laBang()) N.veBang(); }, giam() ? 350 : 950);
      return;
    }
    // ten mon dung -> gui may chu
    if (tl) tl.textContent = '🔥 Cho vào lò…';
    B.dang = true;
    N.goi('/api/farm/noel/banh/nuong', { k: x.k, nl: x.nl, goi: z }).then(function (kq) {
      B.dang = false;
      if (kq.st) N.nhanTrangThai(kq.st);
      B.nuong = null;
      B.ra = { k: x.k, xp: kq.xp, moi: kq.moi, loi: x.loi };
      return tai().then(function () { if (laBang()) { N.bangDang().tab = 'bep'; N.veBang(); raLo(); } });
    }, function (e) {
      B.dang = false;
      N.tieng('sai');
      N.bao(e.message, 'loi');
      B.nuong = null;
      tai().then(function () { if (laBang()) N.veBang(); }, function () {});
    });
  }
  // the "Ra lo!" sau khi nuong xong
  function raLo() {
    var r = B.ra, than = $('#ntBangThan');
    if (!r || !than) return;
    B.ra = null;
    var m = cat().BANH[r.k];
    var el = document.createElement('div');
    el.className = 'nb-ra';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Bánh ra lò');
    el.innerHTML = '<div class="nb-ra-the"><p class="nb-ra-t">Ra lò! 出炉啦！</p><div class="nb-ra-h">' + N.img(r.k) + '<i class="nb-ra-hoi" aria-hidden="true"></i></div>' +
      tenDau(m) + '<p class="nb-ra-xp">+' + r.xp + ' kinh nghiệm' + (r.moi ? ' · món mới! 🌟' : '') + (r.loi ? '' : ' · không chọn sai chữ nào 👏') + '</p>' +
      '<div class="nb-ra-nut"><button type="button" class="nt-nut nt-nut-vang" data-nb-ra="hop">🎁 Xem hộp bánh</button><button type="button" class="nt-nut nt-nut-xanh" data-nb-ra="dong">🍪 Nướng tiếp</button></div></div>';
    than.appendChild(el);
    ganAnh(el); ganDoc(el);
    N.tieng('len');
    setTimeout(function () { N.doc(m.zh); }, 300);
    if (N.fx && N.fx.mung && !giam()) N.fx.mung(el.querySelector('.nb-ra-h'), true);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nb-ra]');
      if (!b && e.target !== el) return;
      el.remove();
      if (b && b.getAttribute('data-nb-ra') === 'hop') { B.chon = r.k; N.bangDang().tab = 'hop'; N.veBang(); }
    });
    var n = el.querySelector('[data-nb-ra="dong"]');
    if (n) n.focus();
  }

  /* ---------------- tab Hop banh ---------------- */
  function veHop(than) {
    var r = B.d, c = cat(), em = r.em, ks = Object.keys(c.BANH).filter(function (k) { return (em.kho[k] || 0) + (em.qua[k] || 0) > 0; });
    if (!ks.length) {
      than.innerHTML = '<div class="nb-bang"><p class="nt-trong">Hộp bánh đang trống. Vào <b>🍪 Bếp</b> nướng một mẻ nhé!</p>' +
        '<p class="nb-giua"><button type="button" class="nt-nut nt-nut-vang" data-nb-tab="bep">🍪 Vào bếp</button></p></div>';
      $('[data-nb-tab]', than).addEventListener('click', function () { N.bangDang().tab = 'bep'; N.veBang(); });
      return;
    }
    if (ks.indexOf(B.chon) < 0) B.chon = ks[0];
    var k = B.chon, m = c.BANH[k], tu = em.kho[k] || 0, ban = em.qua[k] || 0, t = r.tiec;
    var h = '<div class="nb-bang"><ul class="nb-hop">' + ks.map(function (x) {
      var n = (em.kho[x] || 0) + (em.qua[x] || 0);
      return '<li><button type="button" class="nb-hop-o' + (x === k ? ' bat' : '') + '" data-nb-k="' + x + '" aria-pressed="' + (x === k) + '">' + N.img(x) +
        '<b lang="zh">' + esc(c.BANH[x].zh) + '</b><small>' + esc(c.BANH[x].vn) + '</small><em>×' + n + '</em></button></li>';
    }).join('') + '</ul>';
    h += '<div class="nb-mon">' + '<div class="nb-mon-h">' + N.img(k) + '</div><div>' + tenDau(m) +
      '<p class="nb-mon-so">Em tự nướng: <b>' + tu + '</b> · Bạn tặng: <b>' + ban + '</b></p></div></div>';
    // 1. tang ban
    h += '<section class="nb-viec"><h3>🎁 Tặng bạn cùng lớp <small>còn ' + em.conTang + '/' + c.TANG_NGAY + ' lượt hôm nay · mỗi bên +' + c.TANG_XU + ' xu</small></h3>';
    if (!r.mua) h += '<p class="nb-tb">Mùa Noel đã qua.</p>';
    else if (!tu) h += '<p class="nb-tb">Chỉ tặng được bánh <b>em tự nướng</b> (bánh bạn tặng thì bày lên nông trại hoặc góp tiệc nhé).</p>';
    else if (!r.ban.length) h += '<p class="nb-tb">Lớp em chưa có bạn nào mở nông trại.</p>';
    else h += '<div class="nb-ban">' + r.ban.map(function (x) {
      var khoa = x.da || !em.conTang;
      return '<button type="button" class="nt-nut nt-nut-nho' + (x.da ? ' da' : '') + '" data-nb-tang="' + esc(x.id) + '"' + (khoa ? ' disabled' : '') + '>' + (x.da ? '✓ ' : '') + esc(tenNgan(x.ten)) + '</button>';
    }).join('') + '</div>';
    h += '</section>';
    // 2. bay len nong trai
    h += '<section class="nb-viec"><h3>🏡 Bày lên nông trại <small>còn ' + em.conDat + '/' + c.DAT_TOI_DA + ' món mùa này · điểm đẹp +' + m.dep + '</small></h3>' +
      '<p class="nb-tb">Bánh vào <b>Túi đồ</b> như đồ trang trí — mở Túi đồ rồi đặt chỗ em thích.</p>' +
      '<button type="button" class="nt-nut nt-nut-nho" data-nb-dat' + (em.conDat ? '' : ' disabled') + '>🏡 Cất vào Túi đồ</button></section>';
    // 3. gop tiec
    h += '<section class="nb-viec"><h3>🎉 Góp vào Tiệc Noel cả lớp <small>' + t.n + '/' + t.muc + ' món</small></h3>' +
      (t.conGop ? '<p class="nb-tb">Góp đến hết ngày ' + ddmm(t.han) + '. Đủ ' + t.muc + ' món → 24–25/12 cả lớp có bàn tiệc ở quảng trường, ai góp cũng nhận quà!</p>' +
        '<button type="button" class="nt-nut nt-nut-nho nt-nut-xanh" data-nb-gop>🎉 Góp 1 món</button>'
        : '<p class="nb-tb">Bàn tiệc đã ngừng nhận bánh (hạn ' + ddmm(t.han) + ').</p>') + '</section></div>';
    than.innerHTML = h;
    ganDoc(than);
    $all('[data-nb-k]', than).forEach(function (x) { x.addEventListener('click', function () { B.chon = x.getAttribute('data-nb-k'); N.veBang(); }); });
    $all('[data-nb-tang]', than).forEach(function (x) { x.addEventListener('click', function () { tang(k, x); }); });
    var dat = $('[data-nb-dat]', than);
    if (dat) dat.addEventListener('click', function () { lam('/api/farm/noel/banh/dat', { k: k }, dat, function () {
      N.bao('🏡 Đã cất ' + m.vn.toLowerCase() + ' ' + m.zh + ' vào Túi đồ — mở Túi đồ để đặt lên nông trại nhé!');
    }); });
    var gop = $('[data-nb-gop]', than);
    if (gop) gop.addEventListener('click', function () { lam('/api/farm/noel/banh/gop', { k: k }, gop, function (kq) {
      N.bao(kq.vuaXong ? '🎉 Lớp em đã góp đủ bánh! Tiệc Noel 24–25/12 ở quảng trường!' : '🎉 Em đã góp ' + m.vn.toLowerCase() + ' vào bàn tiệc lớp! +' + kq.xp + ' kinh nghiệm');
      if (kq.vuaXong) N.tieng('len');
      B.ttLuc = 0;
    }); });
  }
  function lam(url, body, nut, xong) {
    if (B.dang) return;
    B.dang = true;
    if (nut) nut.disabled = true;
    N.goi(url, body).then(function (kq) {
      B.dang = false;
      if (kq.st) N.nhanTrangThai(kq.st);
      N.tieng('mua');
      xong(kq);
      return tai().then(function () { if (laBang()) N.veBang(); });
    }, function (e) {
      B.dang = false;
      if (nut) nut.disabled = false;
      N.tieng('sai');
      N.bao(e.message, 'loi');
    });
  }
  function tang(k, nut) {
    var m = cat().BANH[k], den = nut.getAttribute('data-nb-tang');
    var ban = (B.d.ban || []).filter(function (x) { return x.id === den; })[0];
    if (!B.rid) B.rid = maMoi();
    lam('/api/farm/noel/banh/tang', { k: k, den: den, rid: B.rid }, nut, function (kq) {
      B.rid = '';
      N.doc('送给你！');
      N.bao('🎁 Em đã tặng ' + (ban ? tenNgan(ban.ten) : 'bạn') + ' ' + m.vn.toLowerCase() + ' ' + m.zh + ' — 送给你！ +' + kq.xu + ' xu');
    });
  }

  /* ---------------- tab Tiec lop ---------------- */
  function htmlTienDo(t, nho) {
    var pt = Math.min(100, Math.round((t.n || 0) * 100 / (t.muc || 1)));
    return '<div class="nb-td' + (t.xong ? ' xong' : '') + (nho ? ' nho' : '') + '"><div class="nb-td-thanh" role="progressbar" aria-valuemin="0" aria-valuemax="' + t.muc + '" aria-valuenow="' + Math.min(t.n, t.muc) + '" aria-label="Bánh đã góp cho tiệc lớp">' +
      '<u style="width:' + pt + '%"></u><span>' + t.n + ' / ' + t.muc + ' món</span></div></div>';
  }
  function veTiec(than) {
    var r = B.d, c = cat(), t = r.tiec;
    var tt = t.xong ? (t.ngayTiec ? '🎉 Tiệc đang diễn ra ở quảng trường thị trấn! 圣诞快乐！' : t.sauHan ? '🎉 Lớp em đã đủ bánh — tiệc Noel đã diễn ra!' : '🎉 Lớp em đã góp đủ bánh! Tiệc diễn ra <b>24–25/12</b> ở quảng trường thị trấn.')
      : t.conGop ? 'Cả lớp góp đủ <b>' + t.muc + ' món</b> trước hết ngày <b>' + ddmm(t.han) + '</b> → bàn tiệc Noel bày giữa quảng trường, ai góp cũng nhận quà!'
        : 'Năm nay lớp em chưa góp đủ bánh — mùa sau cố lên nhé!';
    var h = '<div class="nb-bang"><div class="nb-dau nb-tiec-dau">' + tenDau(c.TIEC) + '<p class="nb-phu">' + esc(t.lop || '') + ' · ' + t.ban + ' bạn đã góp</p></div>' +
      '<div class="nb-tiec-canh' + (t.xong ? ' xong' : '') + '">' + N.img(c.K_BAN, 'nb-tiec-ban') + '<div class="nb-tiec-chu"><p>' + tt + '</p>' + htmlTienDo(t) + '</div></div>';
    if (t.top.length) h += '<section class="nb-viec"><h3>🏅 Bạn góp nhiều nhất</h3><ol class="nb-top">' + t.top.map(function (x) {
      return '<li class="' + (x.em ? 'em' : '') + '"><span>' + esc(x.em ? 'Em' : tenNgan(x.ten)) + '</span><b>' + x.n + ' món</b></li>';
    }).join('') + '</ol></section>';
    h += '<section class="nb-viec"><h3>🎁 Quà tiệc</h3><p class="nb-tb">Em đã góp <b>' + t.em + '</b> món. Lớp đủ bánh → mỗi bạn đã góp nhận 1 lần <b>Bàn tiệc Noel</b> <span lang="zh">' + esc((S.cat.TT[c.K_BAN] || {}).zh || '') + '</span> (đồ trang trí độc quyền) + <b>' + c.TIEC_XU + ' xu</b>, từ ngày 24/12.</p>';
    if (r.em.daNhan) h += '<p class="nb-tb">✅ Em đã nhận quà tiệc — Bàn tiệc Noel nằm trong Túi đồ.</p>';
    else if (t.nhanDuoc) h += '<button type="button" class="nt-nut nt-nut-vang" data-nb-nhan>🎁 Nhận quà tiệc</button>';
    h += (t.conGop ? ' <button type="button" class="nt-nut nt-nut-nho nt-nut-xanh" data-nb-tab="hop">🎉 Góp bánh</button>' : '') + '</section></div>';
    than.innerHTML = h;
    ganDoc(than);
    var g = $('[data-nb-tab]', than);
    if (g) g.addEventListener('click', function () { N.bangDang().tab = 'hop'; N.veBang(); });
    var nh = $('[data-nb-nhan]', than);
    if (nh) nh.addEventListener('click', function () { lam('/api/farm/noel/banh/tiec/nhan', {}, nh, function (kq) {
      N.tieng('len');
      N.bao('🎉 Em nhận Bàn tiệc Noel (trong Túi đồ) + ' + kq.xu + ' xu! 圣诞快乐！');
    }); });
  }

  /* ---------------- thi tran: dai tien do + ban tiec giua quang truong ---------------- */
  function veThiTran(r) {
    var tt = $('#ntThiTran'), cu = $('#nbTt'), q = $('#ntTtQuang');
    function bo() { if (cu) cu.remove(); var b = $('#nbQuang'); if (b) b.remove(); if (q) q.classList.remove('nb-co-tiec'); }
    if (!tt || !mua() || !r || !r.lop || !r.cuaEm) return bo();
    var dung = function (t) {
      if (!t || !t.mua) return bo();
      var el = $('#nbTt');
      if (!el) {
        el = document.createElement('section');
        el.id = 'nbTt'; el.className = 'nb-tt';
        el.setAttribute('aria-label', 'Tiệc Noel cả lớp');
        var luoi = $('#ntTtLuoi');
        tt.insertBefore(el, luoi);
        el.addEventListener('click', function (e) {
          if (!e.target.closest('[data-nb-mo]')) return;
          N.dongThiTran(); if (S.tham) N.veNha();
          N.moBang('noel-banh', e.target.closest('[data-nb-mo]').getAttribute('data-nb-mo'));
        });
      }
      var c = cat();
      el.classList.toggle('xong', !!t.xong);
      el.innerHTML = N.img(c.K_BAN, 'nb-tt-h') + '<div class="nb-tt-chu"><b><span lang="zh">' + esc(c.TIEC.zh) + '</span> Tiệc Noel cả lớp</b>' +
        '<small>' + (t.ngayTiec ? '🎉 Tiệc đang diễn ra giữa quảng trường!' : t.xong ? 'Đã đủ bánh! Tiệc 24–25/12 🎉' : t.conGop ? 'Góp bánh đến hết ' + ddmm(t.han) : 'Đã ngừng nhận bánh') + '</small>' + htmlTienDo(t, true) + '</div>' +
        '<span class="nb-tt-nut"><button type="button" class="nt-nut nt-nut-nho nt-nut-vang" data-nb-mo="bep">🍪 Bếp bánh</button><button type="button" class="nt-nut nt-nut-nho" data-nb-mo="tiec">🎉 Tiệc lớp</button></span>';
      ganAnh(el);
      // 24–25/12, lop du banh: ban tiec giua quang truong
      var bq = $('#nbQuang');
      if (t.ngayTiec && q) {
        if (!bq) {
          bq = document.createElement('span');
          bq.id = 'nbQuang'; bq.className = 'nb-quang';
          bq.innerHTML = N.img(c.K_BAN) + '<b lang="zh">圣诞晚会</b>';
          q.appendChild(bq);
          ganAnh(bq);
        }
        q.classList.add('nb-co-tiec');
      } else { if (bq) bq.remove(); if (q) q.classList.remove('nb-co-tiec'); }
    };
    if (B.tt && Date.now() - B.ttLuc < 20000) return dung(B.tt);
    N.goi('/api/farm/noel/banh/tiec').then(function (t) { B.tt = t; B.ttLuc = Date.now(); if (!$('#ntThiTran').hidden) dung(t); }, function () { /* bo qua */ });
  }
  N.sauTt.push(veThiTran);

  /* ---------------- nhat ky ---------------- */
  function tenBanh(k) { var m = (cat() && cat().BANH[k]) || { zh: '', vn: 'bánh Noel' }; return m; }
  N.htmlNk.nbtang = function (e, ai) {
    var m = tenBanh(e.k);
    return { hinh: e.k, chu: ai + ' tặng em <b>' + esc(m.vn.toLowerCase()) + '</b> <span lang="zh">' + esc(m.zh) + '</span> tự nướng 🍪 <b lang="zh">送给你！</b>' + (e.xu ? ' · +' + e.xu + ' xu' : '') + ' (trong Hộp bánh)' };
  };
  N.htmlNk.nbtangdi = function (e, ai) {
    var m = tenBanh(e.k);
    return { hinh: e.k, chu: 'Em tặng ' + ai + ' <b>' + esc(m.vn.toLowerCase()) + '</b> <span lang="zh">' + esc(m.zh) + '</span> 🍪' + (e.xu ? ' · +' + e.xu + ' xu' : '') };
  };
  N.htmlNk.nbtiec = function (e) {
    return { hinh: 'nb-bantiec', chu: 'Tiệc Noel cả lớp <span lang="zh">圣诞晚会</span> 🎉 Em nhận <b>Bàn tiệc Noel</b> + ' + (e.xu || 0) + ' xu!' };
  };

  /* ---------------- nut trong bang ⋯ Thêm + nut tren bang chao ---------------- */
  function nutThem() {
    var luoi = $('#ntThemLuoi');
    if (!luoi) return;
    var b = $('#ntThemNoelBanh'), on = mua();
    if (!on) { if (b) b.hidden = true; return; }
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.className = 'nt-them-o nb-them'; b.id = 'ntThemNoelBanh'; b.setAttribute('data-mo', 'noel-banh');
      b.innerHTML = '<span class="nt-them-emo" aria-hidden="true">🍪</span><span class="nt-muc-chu"><b>Bếp bánh Noel <span lang="zh">圣诞厨房</span></b><small id="ntNbPhu"></small></span><i class="nt-cham" id="ntNbCham" hidden></i>';
      var lich = $('#ntThemNoelLich');
      luoi.insertBefore(b, lich ? lich.nextSibling : luoi.firstChild);
    }
    b.hidden = false;
    var k = kt(), phu = $('#ntNbPhu'), cham = $('#ntNbCham');
    if (phu) phu.textContent = k.hop ? k.hop + ' bánh trong hộp · tặng bạn, góp tiệc lớp' : 'nướng bánh từ nông sản, góp tiệc lớp 🎉';
    if (cham) cham.hidden = !(k.hop > 0 && !B.daXem);
  }
  function nutBan() {
    var ban = $('#ntNoelBan .nt-noel-ban-nut');
    if (!ban || ban.querySelector('[data-nb-ban]')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'nt-nut nt-nut-nho'; b.setAttribute('data-nb-ban', '1');
    b.textContent = '🍪 Bếp bánh Noel';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var bn = $('#ntNoelBan');
      if (bn) bn.remove();
      try { localStorage.setItem('hyv_noel_an', String((S.st.kt.noel || {}).nam || '')); } catch (er) { /* bo qua */ }
      N.dongThiTran(); if (S.tham) N.veNha();
      N.moBang('noel-banh');
    });
    ban.appendChild(b);
  }
  N.sauBang.push(function () { if (laBang()) { B.daXem = true; var ch = $('#ntNbCham'); if (ch) ch.hidden = true; } });
  N.sau.push(function () {
    if (!S.st || !S.st.kt) return;
    nutThem();
    if (mua()) setTimeout(nutBan, 0);
  });
  if (S.st) { nutThem(); setTimeout(nutBan, 0); }
})();
