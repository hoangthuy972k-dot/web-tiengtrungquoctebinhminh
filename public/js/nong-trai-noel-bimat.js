/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — Ong gia Noel bi mat 神秘圣诞老人 (Secret Santa theo lop) — 2026-12-01.
   May chu (nong-trai-noel-bimat.js) giu cap ghep + kiem moi luat; o day chi ve bang 'noel-bimat':
   - 1–14/12: dang ky / huy, xem cac ban da dang ky.
   - 15–24/12: the 'santa' (em la ong gia Noel cua ai: moi ngay chon 1 goi y MAU -> tra loi 1 cau tu bai em hoc -> gui;
     tang 1 mon qua nho mo vao 25/12), the 'nhan' (goi y nhan duoc theo ngay + doan moi ngay 1 lan).
   - Tu 25/12: bat mi (the lat: ong gia Noel cua em / em tang ai), mo qua + thuong.
   Khong co o go chu tu do (chi mau) -> khong can bo loc. Nut: bang "⋯ Thêm" + bang chao mua Noel.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var $ = N.$, $all = N.$all, esc = N.esc, goi = N.goi, bao = N.bao, S = N.S;
  var B = { d: null, luc: 0, ban: null, banLuc: 0, mau: '', x: null, cau: null, khoa: false, cho: 0,
    qLoai: 'xu', qK: '', qN: 10, qGui: false, rid: '', doan: '', doanGui: false, moGui: false, moKq: null };
  var V = '#2b1d3a';

  function cat() { return (S.cat && S.cat.NBM) || null; }
  function kt() { return (S.st && S.st.kt && S.st.kt.noelBm) || {}; }
  function giam() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function laBang() { var b = N.bangDang(); return b && b.loai === 'noel-bimat'; }
  function tenNgan(t) { return window.NhanVat && NhanVat.tenNgan ? NhanVat.tenNgan(t || '') : (t || ''); }
  function maMoi() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function ngayVn(s) { var p = String(s || '').split('-'); return p.length === 3 ? +p[2] + '/' + +p[1] : s; }
  function av(a, id, cls) { return window.NhanVat ? NhanVat.svg(a || NhanVat.macDinh(id || 'x'), cls || 'nbm-av-h') : ''; }
  function giuCuon(fn) { var t = $('#ntBangThan'), y = t ? t.scrollTop : 0; fn(); if (t) t.scrollTop = y; }
  function ganDoc(goc) {
    $all('[data-doc]', goc).forEach(function (b) {
      if (b._bmDoc) return;
      b._bmDoc = 1;
      b.addEventListener('click', function (e) { e.stopPropagation(); N.doc(b.getAttribute('data-doc')); });
    });
  }
  function tai() { return goi('/api/farm/noel/bimat').then(function (r) { B.d = r; B.luc = Date.now(); return r; }); }
  function taiBan() { return goi('/api/farm/noel/bimat/ban').then(function (r) { B.ban = r.ds || []; B.banLuc = Date.now(); return B.ban; }); }
  function taiLai() { return tai().then(function () { if (laBang()) giuCuon(N.veBang); }, function () {}); }

  /* ---------------- hinh ve tay ---------------- */
  // mu ong gia Noel + hop qua co dau hoi (dau bang)
  function svgDau() {
    return '<svg class="nbm-dau-h" viewBox="0 0 120 100" aria-hidden="true">' +
      '<ellipse cx="66" cy="93" rx="46" ry="5" fill="#000" opacity=".14"/>' +
      '<g stroke="' + V + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
      '<rect x="52" y="52" width="54" height="38" rx="4" fill="#7e57c2"/><rect x="48" y="42" width="62" height="14" rx="4" fill="#9575cd"/>' +
      '<rect x="74" y="42" width="10" height="48" fill="#ffd54f"/><path d="M79 42Q64 22 58 32Q56 42 79 42Z" fill="#ffd54f"/><path d="M79 42Q94 22 100 32Q102 42 79 42Z" fill="#ffd54f"/>' +
      '<path d="M8 66Q14 30 38 14Q50 8 58 18L50 26Q44 20 38 26Q28 40 30 64Z" fill="#e53935"/>' +
      '<rect x="4" y="60" width="34" height="13" rx="6.5" fill="#fff"/><circle cx="54" cy="24" r="7" fill="#fff"/></g>' +
      '<path d="M60 82V58M98 82V58" stroke="#fff" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>' +
      '<path class="nbm-hoi" d="M89 60q0-7 7-7t7 6q0 4-5 6v3" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><circle class="nbm-hoi" cx="98" cy="73.5" r="2" fill="#fff"/>' +
      '<g fill="#fff6b0" stroke="' + V + '" stroke-width="1.4"><path class="nbm-sao" d="M112 18l2.4 5 5.4.6-4 3.6 1.2 5.4-5-2.8-5 2.8 1.2-5.4-4-3.6 5.4-.6z"/>' +
      '<path class="nbm-sao" style="animation-delay:-.9s" d="M18 10l1.6 3.4 3.6.4-2.6 2.4.8 3.6-3.4-1.8-3.4 1.8.8-3.6-2.6-2.4 3.6-.4z"/></g></svg>';
  }
  // the "?" (mat sau the bat mi)
  function svgHoi() {
    return '<svg class="nbm-hoi-the" viewBox="0 0 100 140" aria-hidden="true"><rect x="6" y="6" width="88" height="128" rx="12" fill="#7e57c2" stroke="' + V + '" stroke-width="3"/>' +
      '<rect x="14" y="14" width="72" height="112" rx="8" fill="none" stroke="#ffd54f" stroke-width="2.4" stroke-dasharray="6 5"/>' +
      '<path d="M36 56q0-16 14-16t14 14q0 9-10 13v8" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="54" cy="90" r="4.5" fill="#fff"/></svg>';
  }
  // hop qua nho (dem qua cho 25/12)
  function svgQua(mau) {
    return '<svg class="nbm-qua-h" viewBox="0 0 60 56" aria-hidden="true"><ellipse cx="30" cy="52" rx="22" ry="3" fill="#000" opacity=".14"/>' +
      '<g stroke="' + V + '" stroke-width="2.4" stroke-linejoin="round"><rect x="10" y="24" width="40" height="26" rx="3" fill="' + (mau || '#e53935') + '"/>' +
      '<rect x="7" y="16" width="46" height="10" rx="3" fill="#fff3e0"/><rect x="26" y="16" width="8" height="34" fill="#ffd54f"/>' +
      '<path d="M30 16Q18 2 14 10Q12 16 30 16Z" fill="#ffd54f"/><path d="M30 16Q42 2 46 10Q48 16 30 16Z" fill="#ffd54f"/></g></svg>';
  }

  /* ---------------- dau bang + dong thoi gian ---------------- */
  function htmlDau(r) {
    var c = cat() || { TEN: { zh: '神秘圣诞老人', py: 'shénmì Shèngdàn lǎorén', vn: 'Ông già Noel bí mật' } };
    var buoc = [['dk', '1–14/12', 'Đăng ký'], ['boc', '15/12', 'Bốc thăm'], ['choi', '15–24/12', 'Gợi ý · đoán'], ['mo', '25/12', 'Bật mí']];
    var dang = r.pha === 'dk' ? 0 : r.pha === 'choi' ? 2 : r.pha === 'mo' ? 3 : -1;
    return '<div class="nbm-dau">' + svgDau() + '<div class="nbm-dau-chu"><button type="button" class="nbm-ten" data-doc="' + esc(c.TEN.zh) + '"><b lang="zh">' + esc(c.TEN.zh) + '</b> 🔊</button>' +
      '<p>Bốc thăm bí mật trong lớp: em là ông già Noel của một bạn, và một bạn khác là ông già Noel của em!</p></div></div>' +
      '<ol class="nbm-moc">' + buoc.map(function (x, i) {
        var tt = i < dang || (i === 1 && dang >= 2) ? 'qua' : i === dang ? 'nay' : '';
        return '<li class="' + tt + '"><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></li>';
      }).join('') + '</ol>';
  }

  /* ---------------- bang ---------------- */
  N.dangKy('noel-bimat', function (than, b) {
    $('#ntBangTit').textContent = '🎁 Ông già Noel bí mật 神秘圣诞老人';
    if (!B.d || Date.now() - B.luc > 15000) {
      if (!B.d) { N.datTab([], ''); than.innerHTML = '<p class="nt-trong">Đang tải…</p>'; }
      tai().then(function () { if (laBang()) N.veBang(); }, function (e) { if (!B.d) than.innerHTML = '<p class="nt-trong">' + esc(e.message) + '</p>'; });
      if (!B.d) return;
    }
    var r = B.d, h = htmlDau(r);
    if (r.pha === 'choi' && r.thamGia) {
      var moi = (r.nhan && r.nhan.goi.length) || 0;
      var tab = b.tab || (kt().moi > 0 || (r.santa && r.santa.homNay.goi) ? 'nhan' : 'santa');
      b.tab = tab;
      N.datTab([['santa', '🎅 Em tặng bạn'], ['nhan', '📬 Gợi ý cho em' + (moi ? ' (' + moi + ')' : '')]], tab);
      than.innerHTML = h + '<div id="nbmThan"></div>';
      if (tab === 'nhan') veNhan($('#nbmThan')); else veSanta($('#nbmThan'));
    } else {
      N.datTab([], '');
      than.innerHTML = h + '<div id="nbmThan"></div>';
      var o = $('#nbmThan');
      if (!r.lop) o.innerHTML = '<p class="nbm-tb">Ông già Noel bí mật dành cho các bạn <b>trong cùng một lớp</b>. Em nhập mã lớp của cô ở trang chủ rồi quay lại chơi nhé!</p>';
      else if (!r.mua) o.innerHTML = '<p class="nbm-tb">Mùa Noel đã qua — hẹn em mùa sau nhé!</p>';
      else if (r.pha === 'truoc') o.innerHTML = '<p class="nbm-tb">Đăng ký mở từ ngày <b>1/12</b> — hẹn em nhé! 🎄</p>';
      else if (r.pha === 'dk') veDk(o);
      else if (r.pha === 'mo') veMo(o);
      else veKhongChoi(o);
    }
    ganDoc(than);
  });

  /* ---------------- 1–14/12: dang ky ---------------- */
  function veDk(o) {
    var r = B.d, c = cat() || {};
    o.innerHTML = '<div class="nbm-dk">' +
      '<ul class="nbm-luat"><li>🎲 Ngày <b>15/12</b> máy bốc thăm: mỗi bạn là <b>ông già Noel bí mật</b> của một bạn khác trong lớp <b>' + esc(r.tenLop || '') + '</b>.</li>' +
      '<li>✉️ Từ 15 đến 24/12, mỗi ngày gửi 1 <b>gợi ý tiếng Trung</b> (trả lời đúng 1 câu từ bài em học để gửi) và có thể tặng 1 món quà nhỏ.</li>' +
      '<li>🔎 Mỗi ngày em được <b>đoán 1 lần</b> xem ai là ông già Noel của mình — đoán đúng cả hai được +' + (c.DOAN_XU || 15) + ' xu.</li>' +
      '<li>🎁 Ngày <b>25/12</b> bật mí và mở quà. Gửi đủ ' + (c.GOI_DU || 5) + ' gợi ý nhận +' + (c.THUONG_XU || 50) + ' xu và <b>Hộp quà bí mật</b> độc quyền!</li></ul>' +
      '<p class="nbm-dem">Lớp đã có <b>' + (r.soDk || 0) + '</b> bạn đăng ký' + ((r.soDk || 0) < (c.TOI_THIEU || 3) ? ' · cần ít nhất ' + (c.TOI_THIEU || 3) + ' bạn' : '') + '.</p>' +
      '<ul class="nbm-luoi" id="nbmDsDk"></ul>' +
      '<div class="nbm-hang-nut">' + (r.dk ? '<p class="nbm-ok">✅ Em đã đăng ký! Chờ bốc thăm ngày 15/12 nhé.</p><button type="button" class="nt-nut nt-nut-nho" id="nbmHuy">Huỷ đăng ký</button>'
        : '<button type="button" class="nt-nut nt-nut-vang nt-nut-to" id="nbmDk">🎅 Em tham gia!</button>') + '</div></div>';
    veDsBan($('#nbmDsDk'), false);
    var nut = $('#nbmDk') || $('#nbmHuy');
    if (nut) nut.addEventListener('click', function () {
      var huy = nut.id === 'nbmHuy';
      nut.disabled = true;
      goi('/api/farm/noel/bimat/dk', huy ? { huy: 1 } : {}).then(function (x) {
        if (x.st) N.nhanTrangThai(x.st);
        if (!huy) { N.tieng('len'); bao('🎅 Đã đăng ký Ông già Noel bí mật! Ngày 15/12 bốc thăm nhé.'); }
        B.ban = null; taiLai();
      }, function (e) { nut.disabled = false; bao(e.message, 'loi'); });
    });
  }
  // luoi ban tham gia (dang ky / de doan)
  function veDsBan(ul, chon) {
    if (!ul) return;
    if (!B.ban || Date.now() - B.banLuc > 30000) {
      if (!B.ban) ul.innerHTML = '<li class="nt-trong">Đang tải…</li>';
      taiBan().then(function () { var u = $('#' + ul.id); if (u) veDsBan(u, chon); }, function () {});
      if (!B.ban) return;
    }
    ul.innerHTML = B.ban.length ? B.ban.map(function (x) {
      return '<li><' + (chon ? 'button type="button" data-nbm-doan="' + esc(x.id) + '" aria-pressed="' + (B.doan === x.id) + '"' : 'div') + ' class="nbm-ban' + (B.doan === x.id ? ' bat' : '') + '">' +
        '<span class="nbm-ban-av">' + av(x.av, x.id) + '</span><b>' + esc(tenNgan(x.ten)) + '</b></' + (chon ? 'button' : 'div') + '></li>';
    }).join('') : '<li class="nt-trong">Chưa có bạn nào khác.</li>';
    if (chon) $all('[data-nbm-doan]', ul).forEach(function (bt) {
      bt.addEventListener('click', function () { B.doan = B.doan === bt.getAttribute('data-nbm-doan') ? '' : bt.getAttribute('data-nbm-doan'); giuCuon(N.veBang); });
    });
  }
  function veKhongChoi(o) {
    var r = B.d;
    if (r.boc && r.boc.it) o.innerHTML = '<p class="nbm-tb">Lớp em chỉ có ' + (r.boc.n || 0) + ' bạn đăng ký — <b>chưa đủ bạn</b> (cần ít nhất ' + ((cat() || {}).TOI_THIEU || 3) + ') nên năm nay chưa bốc thăm được. Hẹn mùa Noel sau nhé! 🎄</p>';
    else if (!r.dk) o.innerHTML = '<p class="nbm-tb">Đăng ký đã đóng ngày 14/12 và em chưa tham gia năm nay. Hẹn mùa Noel sau nhé! Em vẫn gửi thiệp, bỏ quà vào tất cho các bạn được 💌</p>';
    else o.innerHTML = '<p class="nbm-tb">Máy đang bốc thăm… em mở lại sau một chút nhé.</p>';
  }

  /* ---------------- 15–24/12: em la ong gia Noel ---------------- */
  function oTrong(m) { return m.zh.replace('{x}', '＿'); }
  function mauDung(m, s) {
    var t = s.tuy || {};
    if (m.o === 'gt') return !!t.gt;
    if (m.o === 'ten') return !!t.ten;
    if (m.o === 'hoc') return !!(t.hoc && t.hoc.length);
    if (m.o === 'con') return !!(t.con && t.con.length);
    return true;
  }
  function daGui(m, s) { return !m.o && s.goi.some(function (g) { return g.zh === m.zh; }); }
  function dien(m, x) { return { zh: m.zh.replace('{x}', x ? x.zh : '＿'), vn: m.vn.replace('{x}', x ? x.vn : '…') }; }
  function oChon(m, s) {
    var t = s.tuy || {};
    if (m.o === 'ds') return m.ds.map(function (x, i) { return { v: i, x: x }; });
    if (m.o === 'hoc') return (t.hoc || []).map(function (x) { return { v: x.zh, x: x, cung: x.cung }; });
    if (m.o === 'con') return (t.con || []).map(function (x) { return { v: x.k, x: x }; });
    return [];
  }
  function giaTri(m, s) {
    var t = s.tuy || {};
    if (m.o === 'gt') return t.gt;
    if (m.o === 'ten') return t.ten;
    var c = oChon(m, s).filter(function (o) { return String(o.v) === String(B.x); })[0];
    return c ? c.x : null;
  }
  function veSanta(o) {
    var r = B.d, s = r.santa, c = cat();
    var h = '<div class="nbm-the nbm-den"><span class="nbm-av">' + av(s.den.av, s.den.id) + '</span><div><small>Em là ông già Noel bí mật của</small>' +
      '<b class="nbm-den-ten">' + esc(s.den.ten) + '</b><p>🤫 Giữ bí mật nhé — gửi gợi ý để bạn ấy đoán ra em!</p>' +
      (s.biDoan ? '<p class="nbm-ok">🎉 Bạn ấy đã đoán ra em rồi! Cả hai được +' + c.DOAN_XU + ' xu.</p>' : '') + '</div></div>';
    h += '<h3 class="nbm-h">✉️ Gợi ý hôm nay <small>· đã gửi ' + s.goi.length + '/10 · gửi đủ ' + c.GOI_DU + ' nhận Hộp quà bí mật</small></h3>';
    if (s.homNay.goi) h += '<p class="nbm-ok">✓ Hôm nay em đã gửi gợi ý. Mai gửi tiếp nhé!</p>';
    else {
      var M = c.MAU, m = M.filter(function (x) { return x.k === B.mau; })[0];
      if (m && (!mauDung(m, s) || daGui(m, s))) { m = null; B.mau = ''; }
      h += '<p class="nbm-meo">1 · Chọn một câu gợi ý:</p><div class="nbm-mau">' + M.map(function (x) {
        var duoc = mauDung(x, s) && !daGui(x, s);
        return '<button type="button" class="nbm-mau-o' + (x.k === B.mau ? ' bat' : '') + '" data-nbm-mau="' + x.k + '"' + (duoc ? '' : ' disabled') + ' aria-pressed="' + (x.k === B.mau) + '">' +
          '<b lang="zh">' + esc(oTrong(x)) + '</b><span>' + esc(x.vn.replace('{x}', '…')) + '</span>' + (daGui(x, s) ? '<em>đã gửi</em>' : !duoc ? '<em>chưa dùng được</em>' : '') + '</button>';
      }).join('') + '</div>';
      if (m) {
        var ds = oChon(m, s);
        if (ds.length) {
          h += '<p class="nbm-meo">2 · Điền vào chỗ trống' + (m.o === 'hoc' ? ' <small>(từ em đã học — ⭐ = bạn ấy cũng học rồi)</small>' : m.o === 'con' ? ' <small>(con vật trong nông trại của em)</small>' : '') + ':</p><div class="nbm-x">' + ds.map(function (d) {
            var bat = String(d.v) === String(B.x);
            return '<button type="button" class="nbm-x-o' + (bat ? ' bat' : '') + '" data-nbm-x="' + esc(String(d.v)) + '" aria-pressed="' + bat + '"><b lang="zh">' + esc(d.x.zh) + '</b><span>' + esc(d.x.vn) + '</span>' + (d.cung ? '<i aria-label="bạn ấy cũng học">⭐</i>' : '') + '</button>';
          }).join('') + '</div>';
        } else B.x = null;
        var gt = giaTri(m, s), xem = dien(m, gt);
        h += '<div class="nbm-xem"><span class="nbm-xem-ngay">' + esc(ngayVn(r.ngay)) + '</span><b lang="zh">' + esc(xem.zh) + '</b><span>' + esc(xem.vn) + '</span></div>';
        var du = !ds.length || gt;
        h += '<div id="nbmCau">' + (B.cau ? '' : '<button type="button" class="nt-nut nt-nut-vang nt-nut-to" id="nbmLayCau"' + (du ? '' : ' disabled') + '>✨ Trả lời 1 câu rồi gửi gợi ý</button>' +
          (du ? '' : '<small class="nbm-nho">Chọn từ để điền vào chỗ trống nhé.</small>')) + '</div>';
      }
    }
    h += '<h3 class="nbm-h">🎁 Quà nhỏ hôm nay <small>· trừ ngay, bạn ấy mở vào 25/12</small></h3>';
    if (s.homNay.qua) h += '<p class="nbm-ok">✓ Hôm nay em đã tặng quà rồi.</p>';
    else h += htmlQua(s);
    if (s.goi.length || s.qua.length) {
      h += '<h3 class="nbm-h">📜 Em đã gửi</h3><ul class="nbm-ls">' + s.goi.map(function (g) {
        return '<li><span class="nbm-ngay">' + esc(ngayVn(g.d)) + '</span><button type="button" class="nbm-cau" data-doc="' + esc(g.zh) + '"><b lang="zh">' + esc(g.zh) + '</b><span>' + esc(g.vn) + '</span></button></li>';
      }).join('') + s.qua.map(function (q) { return '<li><span class="nbm-ngay">' + esc(ngayVn(q.d)) + '</span><span class="nbm-mon">🎁 ' + esc(q.vn) + '</span></li>'; }).join('') + '</ul>';
    }
    o.innerHTML = h;
    ganDoc(o);
    $all('[data-nbm-mau]', o).forEach(function (bt) {
      bt.addEventListener('click', function () {
        var k = bt.getAttribute('data-nbm-mau');
        B.mau = B.mau === k ? '' : k; B.x = null; B.cau = null;
        giuCuon(N.veBang);
      });
    });
    $all('[data-nbm-x]', o).forEach(function (bt) {
      bt.addEventListener('click', function () { B.x = bt.getAttribute('data-nbm-x'); B.cau = null; var mm = cat().MAU.filter(function (x) { return x.k === B.mau; })[0]; if (mm && mm.o === 'ds') N.doc(mm.ds[+B.x].zh); giuCuon(N.veBang); });
    });
    var lay = $('#nbmLayCau', o);
    if (lay) lay.addEventListener('click', layCau);
    if (B.cau) veCau(B.cau);
    ganQua(o, s);
  }
  var TEN_KIEU = { nghia: 'Chọn chữ Hán đúng nghĩa', chu: 'Từ này nghĩa là gì?', thieu: 'Chọn chữ còn thiếu' };
  function layCau() {
    var hop = $('#nbmCau');
    if (!hop) return;
    hop.innerHTML = '<p class="nt-trong">Ông già Noel đang chọn câu hỏi…</p>';
    goi('/api/farm/noel/bimat/cau', {}).then(function (r) { B.cau = r.cau; veCau(r.cau); }, function (e) {
      var x = $('#nbmCau');
      if (x) x.innerHTML = '<p class="nbm-tb">' + esc(e.message) + '</p><button type="button" class="nt-nut" id="nbmLayCau">Thử lại</button>';
      var l = $('#nbmLayCau'); if (l) l.addEventListener('click', layCau);
    });
  }
  function veCau(q) {
    var hop = $('#nbmCau');
    if (!hop) return;
    var h = q.hoi || {}, laZh = q.k === 'nghia' || q.k === 'thieu';
    var deBai = q.k === 'nghia' ? '<div class="nt-ch-vn">' + esc(h.vn) + '</div>'
      : q.k === 'thieu' ? '<div class="nt-ch-zh" lang="zh">' + esc(h.thieu) + '</div><div class="nt-ch-vn">' + esc(h.vn) + '</div>'
        : '<div class="nt-ch-zh" lang="zh">' + esc(h.zh) + '</div>';
    hop.innerHTML = '<div class="nt-ch nbm-ch"><p class="nt-ch-kieu">' + (TEN_KIEU[q.k] || '') + '</p>' + deBai +
      '<div class="nt-ch-lua' + (laZh ? ' zh' : '') + '">' + q.lua.map(function (l, j) {
        return '<button type="button" data-nbm-tl="' + j + '"' + (laZh ? ' lang="zh"' : '') + '>' + esc(l) + '</button>';
      }).join('') + '</div><p class="nt-ch-giai" id="nbmGiai" aria-live="polite"></p><div id="nbmKq"></div></div>';
    B.khoa = false;
    $all('[data-nbm-tl]', hop).forEach(function (b) {
      b.addEventListener('click', function () {
        if (B.khoa) return;
        B.khoa = true;
        var chon = +b.getAttribute('data-nbm-tl');
        goi('/api/farm/noel/bimat/goi', { m: B.mau, x: B.x, chon: chon }).then(function (r) { ketQua(hop, r, chon); }, function (e) { B.khoa = false; bao(e.message, 'loi'); if (/Câu hỏi đã hết/.test(e.message)) { B.cau = null; layCau(); } });
      });
    });
  }
  function ketQua(hop, r, chon) {
    $all('[data-nbm-tl]', hop).forEach(function (x, j) { x.disabled = true; x.classList.add(j === r.dap ? 'dung' : j === chon ? 'sai' : 'mo'); });
    N.tieng(r.dung ? 'dung' : 'sai');
    var g = $('#nbmGiai', hop);
    if (g) g.innerHTML = '<b lang="zh">' + esc(r.zh) + '</b> ' + esc(r.py) + ' — ' + esc(r.vn);
    if (r.st) N.nhanTrangThai(r.st);
    var kq = $('#nbmKq', hop);
    B.cau = null;
    if (r.dung) {
      kq.innerHTML = '<div class="nbm-bay"><span class="nbm-thu" aria-hidden="true">✉️</span><p>🎉 Đúng rồi! Gợi ý đã bay tới bạn ấy: <b lang="zh">' + esc(r.goi.zh) + '</b></p></div>';
      bao('✉️ Đã gửi gợi ý bí mật! +' + (r.xp || 2) + ' kinh nghiệm');
      if (N.fx && N.fx.mung && !giam()) N.fx.mung(kq);
      B.mau = ''; B.x = null;
      setTimeout(taiLai, giam() ? 300 : 1600);
    } else {
      var cho = Math.ceil((r.cho || 6000) / 1000);
      kq.innerHTML = '<p class="nbm-tb">Chưa đúng rồi — không sao! Đợi <b id="nbmDem">' + cho + '</b> giây rồi thử câu khác nhé.</p><button type="button" class="nt-nut" id="nbmLayCau" disabled>Câu khác</button>';
      var dem = setInterval(function () {
        cho--;
        var e = $('#nbmDem'), n = $('#nbmLayCau');
        if (e) e.textContent = Math.max(0, cho);
        if (cho <= 0) { clearInterval(dem); if (n) { n.disabled = false; n.addEventListener('click', layCau); } }
        if (!e && !n) clearInterval(dem);
      }, 1000);
    }
  }
  /* --- qua nho --- */
  function htmlQua(s) {
    var c = cat(), hg = s.hang || { xu: 0, ds: [] };
    var ds = hg.ds.filter(function (x) { return x.loai === B.qLoai; });
    if (B.qLoai !== 'xu' && !ds.some(function (x) { return x.k === B.qK; })) B.qK = ds.length ? ds[0].k : '';
    var max = B.qLoai === 'xu' ? Math.min(c.QUA_XU, hg.xu) : Math.min(c.QUA_SL, ((ds.filter(function (x) { return x.k === B.qK; })[0]) || { n: 0 }).n);
    B.qN = Math.max(max ? 1 : 0, Math.min(B.qN, max));
    var h = '<div class="nbm-qua">' + svgQua('#43a047') + '<div class="nbm-qua-chon"><div class="nbm-loai">' + [['xu', '💰 Xu'], ['hat', '🌱 Hạt giống'], ['sp', '🧺 Nông sản']].map(function (l) {
      return '<button type="button" data-nbm-ql="' + l[0] + '" class="' + (B.qLoai === l[0] ? 'bat' : '') + '" aria-pressed="' + (B.qLoai === l[0]) + '">' + l[1] + '</button>';
    }).join('') + '</div>';
    if (B.qLoai !== 'xu') {
      h += ds.length ? '<select id="nbmQk" class="nbm-sel" aria-label="Chọn món quà">' + ds.map(function (x) {
        return '<option value="' + esc(x.k) + '"' + (x.k === B.qK ? ' selected' : '') + '>' + esc(x.vn) + ' ' + esc(x.zh) + ' (có ' + x.n + ')</option>';
      }).join('') + '</select>' : '<p class="nbm-nho">Em chưa có ' + (B.qLoai === 'hat' ? 'hạt giống' : 'nông sản') + ' nào tặng được.</p>';
    }
    h += '<div class="nbm-sl"><button type="button" data-nbm-qn="-1" aria-label="Bớt">−</button><b>' + B.qN + (B.qLoai === 'xu' ? ' xu' : '') + '</b><button type="button" data-nbm-qn="1" aria-label="Thêm">+</button>' +
      '<small>tối đa ' + (B.qLoai === 'xu' ? c.QUA_XU + ' xu' : c.QUA_SL + ' món') + '/ngày' + (B.qLoai === 'xu' ? ' · em có ' + hg.xu + ' xu' : '') + '</small></div>' +
      '<button type="button" class="nt-nut nt-nut-xanh" id="nbmQGui"' + (max > 0 && B.qN > 0 ? '' : ' disabled') + '>🎁 Gói quà</button></div></div>';
    return h;
  }
  function ganQua(o, s) {
    $all('[data-nbm-ql]', o).forEach(function (b) { b.addEventListener('click', function () { B.qLoai = b.getAttribute('data-nbm-ql'); B.qN = B.qLoai === 'xu' ? 10 : 1; giuCuon(N.veBang); }); });
    var sel = $('#nbmQk', o);
    if (sel) sel.addEventListener('change', function () { B.qK = sel.value; giuCuon(N.veBang); });
    $all('[data-nbm-qn]', o).forEach(function (b) { b.addEventListener('click', function () { B.qN += +b.getAttribute('data-nbm-qn') * (B.qLoai === 'xu' ? 5 : 1); if (B.qN < 1) B.qN = 1; giuCuon(N.veBang); }); });
    var gui = $('#nbmQGui', o);
    if (gui) gui.addEventListener('click', function () {
      if (B.qGui) return;
      B.qGui = true; gui.disabled = true;
      if (!B.rid) B.rid = maMoi();
      goi('/api/farm/noel/bimat/qua', { loai: B.qLoai, k: B.qLoai === 'xu' ? '' : B.qK, n: B.qN, rid: B.rid }).then(function (r) {
        B.qGui = false; B.rid = '';
        if (r.st) N.nhanTrangThai(r.st);
        N.tieng('len');
        bao('🎁 Đã gói ' + (r.qua ? r.qua.vn : 'quà') + ' — bạn ấy sẽ mở vào 25/12!');
        taiLai();
      }, function (e) { B.qGui = false; gui.disabled = false; bao(e.message, 'loi'); });
    });
    void s;
  }

  /* ---------------- 15–24/12: ong gia Noel cua em ---------------- */
  function veNhan(o) {
    var r = B.d, n = r.nhan, c = cat();
    var h = '<p class="nbm-meo">Một bạn trong lớp là <b>ông già Noel bí mật</b> của em. Mỗi ngày bạn ấy gửi 1 gợi ý — đọc rồi đoán xem là ai nhé! Chạm câu chữ Hán để nghe.</p>';
    h += n.goi.length ? '<ol class="nbm-goi">' + n.goi.map(function (g, i) {
      return '<li class="nbm-goi-o' + (i === n.goi.length - 1 ? ' moi' : '') + '"><span class="nbm-ngay">' + esc(ngayVn(g.d)) + '</span><button type="button" class="nbm-cau" data-doc="' + esc(g.zh) + '"><b lang="zh">' + esc(g.zh) + '</b><span>' + esc(g.vn) + '</span></button></li>';
    }).join('') + '</ol>' : '<p class="nbm-tb">Chưa có gợi ý nào — ông già Noel của em đang chuẩn bị… 🎅</p>';
    if (n.soQua) h += '<div class="nbm-cho-qua">' + svgQua() + '<p><b>' + n.soQua + ' món quà</b> đang chờ em mở vào <b>25/12</b>!</p></div>';
    h += '<h3 class="nbm-h">🔎 Đoán ông già Noel của em</h3>';
    if (n.daDoanDung) {
      h += '<div class="nbm-the nbm-dung"><span class="nbm-av">' + av(n.santa && n.santa.av, 'x') + '</span><div><small>Em đoán đúng rồi! Ông già Noel của em là</small><b class="nbm-den-ten">' + esc(n.santa ? n.santa.ten : '') + '</b><p>🎉 Cả hai được +' + c.DOAN_XU + ' xu. 25/12 nhớ mở quà nhé!</p></div></div>';
    } else if (n.doanHomNay) {
      h += '<p class="nbm-ok">Hôm nay em đã đoán rồi — mai đoán tiếp nhé!</p>';
    } else {
      h += '<p class="nbm-meo">Chọn 1 bạn (mỗi ngày 1 lần):</p><ul class="nbm-luoi chon" id="nbmDsDoan"></ul>' +
        '<div class="nbm-hang-nut"><button type="button" class="nt-nut nt-nut-vang" id="nbmDoan"' + (B.doan ? '' : ' disabled') + '>🔎 Đoán là bạn này!</button></div>';
    }
    if (n.doan.length) h += '<ul class="nbm-doan-ls">' + n.doan.map(function (g) { return '<li><span class="nbm-ngay">' + esc(ngayVn(g.d)) + '</span>' + esc(tenNgan(g.ten)) + ' ' + (g.dung ? '✅' : '❌') + '</li>'; }).join('') + '</ul>';
    o.innerHTML = h;
    ganDoc(o);
    veDsBan($('#nbmDsDoan'), true);
    var nut = $('#nbmDoan', o);
    if (nut) nut.addEventListener('click', function () {
      if (B.doanGui || !B.doan) return;
      B.doanGui = true; nut.disabled = true;
      goi('/api/farm/noel/bimat/doan', { ai: B.doan }).then(function (r) {
        B.doanGui = false; B.doan = '';
        if (r.st) N.nhanTrangThai(r.st);
        N.tieng(r.dung ? 'dung' : 'sai');
        bao(r.dung ? '🎉 Đúng rồi! ' + tenNgan(r.ten) + ' là ông già Noel của em! +' + r.xu + ' xu' : 'Chưa đúng — ' + tenNgan(r.ten) + ' không phải. Mai đoán tiếp nhé!', r.dung ? '' : 'loi');
        taiLai();
      }, function (e) { B.doanGui = false; nut.disabled = false; bao(e.message, 'loi'); });
    });
  }

  /* ---------------- tu 25/12: bat mi ---------------- */
  function theLat(trai, phai, tieuDe, ten, lat) {
    return '<div class="nbm-mi' + (lat ? ' lat' : '') + '"><p class="nbm-mi-tit">' + tieuDe + '</p><div class="nbm-mi-hai">' +
      '<div class="nbm-mi-o"><span class="nbm-lat"><span class="nbm-lat-sau">' + svgHoi() + '</span><span class="nbm-lat-truoc">' + trai + '</span></span></div>' +
      '<span class="nbm-mi-mui" aria-hidden="true">🎁➜</span><div class="nbm-mi-o">' + phai + '</div></div><b class="nbm-mi-ten">' + ten + '</b></div>';
  }
  function veMo(o) {
    var r = B.d;
    if (!r.thamGia) { veKhongChoi(o); if (!(r.boc && r.boc.it)) o.innerHTML = '<p class="nbm-tb">Năm nay em chưa tham gia Ông già Noel bí mật. Hẹn mùa Noel sau nhé! 🎄</p>'; return; }
    var m = r.mo, c = cat(), emAv = av(S.st && S.st.av, 'em');
    var lat = !B.daLat;
    var h = '<div class="nbm-mo">' +
      theLat(av(m.santaCuaEm.av, m.santaCuaEm.id), emAv, 'Ông già Noel bí mật của em là…', esc(m.santaCuaEm.ten) + ' 🎅', lat) +
      theLat(emAv, av(m.emTang.av, m.emTang.id), 'Còn em là ông già Noel của…', esc(m.emTang.ten) + ' 🎁', lat) +
      '<p class="nbm-zh"><button type="button" class="nbm-cau" data-doc="圣诞快乐！谢谢你，我的圣诞老人！"><b lang="zh">圣诞快乐！谢谢你，我的圣诞老人！</b><span>Giáng sinh vui vẻ! Cảm ơn ông già Noel của mình!</span></button></p>';
    if (!m.daNhan) {
      h += '<div class="nbm-hang-nut"><button type="button" class="nt-nut nt-nut-vang nt-nut-to" id="nbmMoQua">🎁 Mở quà Giáng sinh' + (m.qua.length ? ' (' + m.qua.length + ')' : '') + '</button></div>';
    } else {
      var kq = B.moKq;
      h += '<h3 class="nbm-h">🎁 Quà từ ' + esc(tenNgan(m.santaCuaEm.ten)) + '</h3>' + (m.qua.length ? '<ul class="nbm-ls">' + m.qua.map(function (q) {
        return '<li><span class="nbm-ngay">' + esc(ngayVn(q.d)) + '</span><span class="nbm-mon">' + esc(q.vn) + ' <span lang="zh">' + esc(q.zh) + '</span></span></li>';
      }).join('') + '</ul>' : '<p class="nbm-tb">Ông già Noel của em gửi gợi ý thay cho quà 💌</p>');
      if (kq && kq.thuong) h += '<div class="nbm-thuong">' + N.img(c.K_HOP, 'nbm-thuong-h') + '<p>Em đã gửi ' + m.soGoi + ' gợi ý: <b>+' + kq.thuong.xu + ' xu</b> và <b>Hộp quà bí mật</b> <span lang="zh">神秘礼盒</span> (trong túi đồ — đặt lên nông trại nhé)!</p></div>';
      else h += '<p class="nbm-meo">' + (m.du ? '✅ Em đã nhận thưởng gửi đủ ' + c.GOI_DU + ' gợi ý (Hộp quà bí mật).' : 'Em đã gửi ' + m.soGoi + '/' + c.GOI_DU + ' gợi ý — năm sau gửi đủ để nhận Hộp quà bí mật nhé!') + '</p>';
    }
    h += '</div>';
    o.innerHTML = h;
    ganDoc(o);
    if (lat) {
      B.daLat = true;
      setTimeout(function () { $all('.nbm-mi.lat', o).forEach(function (x, i) { setTimeout(function () { x.classList.add('mo'); }, i * 500); }); if (N.fx && N.fx.mung && !giam()) { var t = $('.nbm-mi', o); if (t) N.fx.mung(t, true); } }, giam() ? 0 : 400);
    } else $all('.nbm-mi', o).forEach(function (x) { x.classList.add('mo'); });
    var nut = $('#nbmMoQua', o);
    if (nut) nut.addEventListener('click', function () {
      if (B.moGui) return;
      B.moGui = true; nut.disabled = true;
      goi('/api/farm/noel/bimat/mo', {}).then(function (x) {
        B.moGui = false; B.moKq = x;
        if (x.st) N.nhanTrangThai(x.st);
        N.tieng('len');
        bao('🎁 Đã mở quà Giáng sinh! 圣诞快乐！');
        taiLai();
      }, function (e) { B.moGui = false; nut.disabled = false; bao(e.message, 'loi'); });
    });
  }

  /* ---------------- loi vao: bang "⋯ Thêm" + bang chao mua Noel ---------------- */
  function moBang() { N.dongThiTran(); if (S.tham) N.veNha(); N.moBang('noel-bimat'); }
  function nutThem() {
    var luoi = $('#ntThemLuoi'), b = $('#ntThemNbm'), k = kt();
    if (!k.on) { if (b) b.hidden = true; return; }
    if (!luoi) return;
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.id = 'ntThemNbm'; b.className = 'nt-them-o nbm-them'; b.setAttribute('data-mo', 'noel-bimat');
      b.innerHTML = '<span class="nt-them-emo" aria-hidden="true">🎁</span><span class="nt-muc-chu"><b>Ông già Noel bí mật <span lang="zh">神秘圣诞老人</span></b><small id="ntNbmPhu"></small></span><i class="nt-cham" id="ntNbmCham" hidden></i>';
      luoi.insertBefore(b, luoi.firstChild);
    }
    b.hidden = false;
    $('#ntNbmPhu').textContent = k.pha === 'dk' ? (k.dk ? '✅ đã đăng ký · bốc thăm 15/12' : 'đăng ký đến 14/12 — tham gia nhé!')
      : k.pha === 'choi' ? (k.moi ? k.moi + ' gợi ý mới — đoán xem ai!' : 'gửi gợi ý · đoán ông già Noel')
        : k.pha === 'mo' ? 'bật mí & mở quà 🎁' : '';
    $('#ntNbmCham').hidden = !k.cham;
  }
  function nutBan() {
    var hang = $('#ntNoelBan .nt-noel-ban-nut');
    if (!hang || hang.querySelector('[data-nbm-ban]') || !kt().on) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'nt-nut nt-nut-nho'; b.setAttribute('data-nbm-ban', '1');
    b.textContent = '🎁 Ông già Noel bí mật';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var bn = $('#ntNoelBan');
      if (bn) bn.remove();
      try { localStorage.setItem('hyv_noel_an', String((S.st.kt.noel || {}).nam || '')); } catch (er) { /* bo qua */ }
      moBang();
    });
    hang.appendChild(b);
  }
  N.sau.push(function () {
    if (!S.st || !S.st.kt) return;
    nutThem();
    setTimeout(nutBan, 0);
    // co goi y moi / ngay da sang: tai lai lan mo bang sau
    if (B.d && (kt().moi > 0 || B.d.pha !== kt().pha) && !laBang()) B.d = null;
  });
  if (S.st) { nutThem(); setTimeout(nutBan, 0); }
})();
