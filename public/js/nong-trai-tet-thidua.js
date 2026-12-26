/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — Thi dua don Tet 春节比赛 (2026-12-26). May chu: nong-trai-tet-thidua.js (danh muc S.cat.TETTD, st.kt.tetTd).
   - Bang 'tet-thidua' (mo tu tab "🏆 Thi đua" cua bang Tet, nut ⋯ Thêm, thi tran) — 5 tab:
     🌸 Làng Tết (cay dao lang, treo do, xep hang lop) · 🍲 Mâm cỗ (gop mon Bep Tet cho mam co tat nien ca lop) ·
     🏠 Nhà đẹp (hang trong lop theo diem dep do Tet) · 🐐 Tìm dê (manh moi tieng Trung, de nap tren nong trai ban) ·
     🎤 Chúc Tết (doc loi chuc tieng Trung khi sang tham ban — may cham / tu cham).
   - Thi tran: cay dao lang + tien do mam co giua thi tran; 除夕 → mung 3 lop du mon: mam co giua quang truong.
   - Tham ban: chu de con nap canh vat (chi may em thay) + the manh moi nho; nut "🎤 Chúc Tết" tren thanh tham ban.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var $ = N.$, $all = N.$all, esc = N.esc, S = N.S, img = N.img;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var HAN = /[\u3400-\u9fff]/;
  var D = { lang: null, langLuc: 0, mam: null, mamLuc: 0, nha: null, nhaLuc: 0, de: null, deLuc: 0, chuc: null, chucLuc: 0, chucId: '', tt: null, ttLuc: 0, ttLop: '' };
  var P = { id: '', ds: [], moi: [], dang: '', bao: {} }; // de nap tren nong trai ban dang tham
  var Q = { id: '', khoa: false, kq: null };              // cau hoi khi cham de
  var C = { c: -1, tu: !SR, rec: null, dem: null, loiMic: '', kq: null, daNghe: false, gui: false, rid: '' }; // chuc Tet
  var TEN_KIEU = { nghia: 'Chọn chữ Hán đúng nghĩa', chu: 'Từ này nghĩa là gì?', thieu: 'Chọn chữ còn thiếu' };
  var TABS = [['lang', '🌸 Làng Tết'], ['mam', '🍲 Mâm cỗ'], ['nha', '🏠 Nhà đẹp'], ['de', '🐐 Tìm dê'], ['chuc', '🎤 Chúc Tết']];

  function cat() { return (S.cat && S.cat.TETTD) || null; }
  function kt() { return (S.st && S.st.kt && S.st.kt.tetTd) || null; }
  function mua() { var t = S.st && S.st.kt && S.st.kt.tet; return !!(t && t.mua && kt() && cat()); }
  function giam() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function tenNgan(t) { return window.NhanVat && NhanVat.tenNgan ? NhanVat.tenNgan(t || '') : (t || ''); }
  function laBang() { var b = N.bangDang(); return b && b.loai === 'tet-thidua'; }
  function ngayVn(s) { var p = String(s || '').split('-'); return p.length === 3 ? +p[2] + '/' + +p[1] : s; }
  function truoc(s) { var t = Date.parse(s + 'T00:00:00Z') - 86400000; return isNaN(t) ? s : new Date(t).toISOString().slice(0, 10); }
  function xu(n) { return '<span class="tet-xu">' + img('ic-xu') + Number(n || 0).toLocaleString('vi-VN') + '</span>'; }
  function huy(h) { return h <= 3 ? ['🥇', '🥈', '🥉'][h - 1] : '#' + h; }
  function maMoi() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function quaChu(q) {
    if (!q) return '';
    var t = q.tt && S.cat.TT[q.tt];
    return xu(q.xu) + (q.xp ? ' + ' + q.xp + ' KN' : '') + (t ? ' + <b>' + esc(t.vn) + '</b> <span lang="zh">' + esc(t.zh) + '</span>' : '');
  }
  function nutZh(zh, py, vn, cls) {
    return '<button type="button" class="tet-zh' + (cls ? ' ' + cls : '') + '" data-td-doc="' + esc(zh) + '"><b lang="zh">' + esc(zh) + '</b>' +
      (py ? '<span lang="zh-Latn">' + esc(py) + '</span>' : '') + (vn ? '<small>' + esc(vn) + '</small>' : '') + '<em aria-hidden="true">🔊</em></button>';
  }
  function ganChung(than) {
    $all('img', than).forEach(function (im) { im.addEventListener('error', function () { im.classList.add('hong'); }, { once: true }); });
    $all('[data-td-doc]', than).forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); N.doc(b.getAttribute('data-td-doc')); }); });
    $all('[data-td-tab]', than).forEach(function (b) { b.addEventListener('click', function () { var bd = N.bangDang(); if (bd) { bd.tab = b.getAttribute('data-td-tab'); N.veBang(); } }); });
    $all('[data-td-tet]', than).forEach(function (b) { b.addEventListener('click', function () { N.moBang('tet', b.getAttribute('data-td-tet')); }); });
  }
  function laiBang() { if (laBang()) { var tb = $('#ntBangThan'), y = tb ? tb.scrollTop : 0; N.veBang(); if (tb) tb.scrollTop = y; } }
  // goi API co khoa nut: lam(url, body, nut, xong)
  function lam(url, body, nut, xong) {
    if (nut) { if (nut.disabled) return; nut.disabled = true; }
    N.goi(url, body).then(function (r) { if (r.st) N.nhanTrangThai(r.st); xong(r); }, function (e) { if (nut) nut.disabled = false; N.bao(e.message, 'loi'); });
  }
  function moThiDua(tab) {
    if (N.dongThiTran) N.dongThiTran();
    if (S.tham && N.veNha && tab !== 'chuc') N.veNha();
    N.moBang('tet-thidua', tab || 'lang');
  }
  N.tetThiDua = moThiDua;

  /* ---------------- hinh: cay dao lang (ve tay, net nhu do Tet) ---------------- */
  var HOA = ['#f8a5c2', '#f48fb1', '#fcc2d7'];
  function hoaSvg(x, y, s, m) {
    var r = 3.2 * s, d = 3.5 * s, h = '<g fill="' + m + '" stroke="#2b1d3a" stroke-width="1.2">';
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; h += '<circle cx="' + (x + d * Math.cos(a)).toFixed(1) + '" cy="' + (y + d * Math.sin(a)).toFixed(1) + '" r="' + r.toFixed(1) + '"/>'; }
    return h + '</g><circle cx="' + x + '" cy="' + y + '" r="' + (1.7 * s).toFixed(1) + '" fill="#e91e63"/>';
  }
  function svgCay(cap) {
    var h = '<svg class="td-cay-svg" viewBox="0 0 200 170" aria-hidden="true">' +
      '<ellipse cx="100" cy="160" rx="70" ry="7" fill="#000" opacity=".14"/>' +
      '<path d="M76 160Q88 150 92 124Q94 104 84 86M124 160Q112 150 108 124Q106 104 116 86M92 120Q76 98 50 86M108 118Q126 96 152 84M98 106Q98 80 100 52M86 92Q70 70 66 48M114 90Q132 68 138 46M60 88Q40 80 28 64M140 86Q160 78 172 62" fill="none" stroke="#2b1d3a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M76 160Q88 150 92 124Q94 104 84 86M124 160Q112 150 108 124Q106 104 116 86M92 120Q76 98 50 86M108 118Q126 96 152 84M98 106Q98 80 100 52M86 92Q70 70 66 48M114 90Q132 68 138 46M60 88Q40 80 28 64M140 86Q160 78 172 62" fill="none" stroke="#7a5236" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M74 160H126" stroke="#2b1d3a" stroke-width="3" stroke-linecap="round"/>';
    // so chum hoa theo do no (cap 0..4)
    var CHUM = [[28, 62], [50, 84], [66, 46], [100, 50], [138, 44], [152, 82], [172, 60], [84, 70], [118, 68], [40, 74], [160, 72], [100, 30], [80, 40], [122, 36], [58, 62], [142, 62]];
    var so = [4, 7, 10, 13, 16][Math.max(0, Math.min(4, cap || 0))];
    CHUM.slice(0, so).forEach(function (p, i) { h += hoaSvg(p[0], p[1], 1.25, HOA[i % 3]); if (cap >= 2) h += hoaSvg(p[0] + 9, p[1] + 6, 0.85, HOA[(i + 1) % 3]); });
    return h + '</svg>';
  }
  // vi tri treo do: xoan oc vang trong tan cay (phan tram)
  function viTri(i, n) {
    var r = Math.sqrt((i + 0.5) / Math.max(n, 12)), a = i * 2.39996;
    return { x: 50 + 38 * r * Math.cos(a), y: 36 + 20 * r * Math.sin(a) };
  }
  function htmlCay(cay, c, to) {
    var ds = (cay && cay.ds) || [], h = '<div class="td-cay' + (to ? ' to' : '') + '">' + svgCay(cay ? cay.cap : 0);
    ds.forEach(function (x, i) {
      var m = c.TREO[x.k];
      if (!m) return;
      var p = viTri(i, ds.length);
      h += '<button type="button" class="td-treo-o' + (x.em ? ' em' : '') + '" style="left:' + p.x.toFixed(1) + '%;top:' + p.y.toFixed(1) + '%;--tre:-' + ((i * 0.37) % 2.4).toFixed(2) + 's" data-td-o="' + i + '" aria-label="' + esc((x.em ? 'Em' : tenNgan(x.ten)) + ' treo ' + m.vn) + '">' + img(m.h) + '</button>';
    });
    return h + '</div>';
  }
  function bamO(than, cay, c) {
    $all('[data-td-o]', than).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var x = cay.ds[+b.getAttribute('data-td-o')], m = x && c.TREO[x.k];
        if (m) { N.doc(m.zh); N.bao('🌸 ' + (x.em ? 'Em' : tenNgan(x.ten)) + ' đã treo ' + m.vn.toLowerCase() + ' ' + m.zh + ' ' + m.py); }
      });
    });
  }

  /* ---------------- tai du lieu ---------------- */
  function taiLang(lop) {
    return N.goi('/api/farm/tet/td/lang' + (lop ? '?lop=' + encodeURIComponent(lop) : '')).then(function (r) { if (!lop || r.cuaEm) { D.lang = r; D.langLuc = Date.now(); } return r; });
  }
  function taiMam() { return N.goi('/api/farm/tet/td/mam').then(function (r) { D.mam = r; D.mamLuc = Date.now(); return r; }); }
  function taiNha() { return N.goi('/api/farm/tet/td/nha').then(function (r) { D.nha = r; D.nhaLuc = Date.now(); return r; }); }
  function taiDe() {
    return N.goi('/api/farm/tet/td/de').then(function (r) {
      D.de = r; D.deLuc = Date.now();
      if (r.st) N.nhanTrangThai(r.st);
      // dong bo danh sach nong trai co de cua em (trang thai co the cu hon lan tha de nay)
      var k = kt(), c = cat();
      if (k && k.de && r.moi && c) {
        var ban = [];
        r.moi.forEach(function (m) { if (ban.indexOf(m.ban) < 0) ban.push(m.ban); });
        k.de.ban = r.dot ? ban : []; k.de.con = r.moi.length; k.de.ve = r.ve;
        k.de.moi = !!(r.dot && r.moi.length < c.DE.CUNG_LUC && r.mo < r.moToi);
      }
      return r;
    });
  }
  function taiChuc(id) { return N.goi('/api/farm/tet/td/chuc' + (id ? '?id=' + encodeURIComponent(id) : '')).then(function (r) { D.chuc = r; D.chucId = id || ''; D.chucLuc = Date.now(); return r; }); }
  // ve tab: dl cu qua 20 giay thi tai lai (van ve dl cu trong luc cho)
  function canTai(than, ten, luc, fn, dau) {
    var cu = D[ten];
    if (cu && Date.now() - luc < 20000) return cu;
    if (!cu) than.innerHTML = (dau || '') + '<p class="nt-trong">Đang tải…</p>';
    fn().then(function () { var b = N.bangDang(); if (laBang() && (b.tab || 'lang').split(':')[0] === ten) laiBang(); },
      function (e) { if (!cu && laBang()) than.innerHTML = (dau || '') + '<p class="nt-trong">' + esc(e.message) + '</p>'; });
    return cu;
  }

  /* ---------------- bang ---------------- */
  N.dangKy('tet-thidua', function (than, b) {
    $('#ntBangTit').textContent = '🏆 Thi đua đón Tết';
    var c = cat();
    if (!c || !mua()) { N.datTab([], ''); than.innerHTML = '<p class="nt-trong">🧧 Mùa thi đua đón Tết chưa đến (hoặc đã qua) — hẹn em Tết năm sau nhé!</p>'; return; }
    var tab = (b && b.tab) || 'lang', goc = tab.split(':')[0];
    if (!TABS.some(function (t) { return t[0] === goc; }) && goc !== 'cau') goc = tab = 'lang';
    N.datTab(TABS, goc === 'cau' ? 'de' : goc);
    var h = '<div class="tet td">';
    if (goc === 'cau') { veCauBang(than, c, tab.slice(4)); return; }
    if (goc === 'lang') veLang(than, c, h);
    else if (goc === 'mam') veMam(than, c, h);
    else if (goc === 'nha') veNha(than, c, h);
    else if (goc === 'de') veDe(than, c, h);
    else veChuc(than, c, h);
  });
  function dauTd(hinh, tieuDe, mo) {
    return '<div class="tet-dau td-dau"><span class="tet-dau-hinh" aria-hidden="true">' + img(hinh) + '</span><div>' + tieuDe + '<p class="tet-meo">' + mo + '</p></div></div>';
  }
  function chotChu(r) {
    return r.dua ? 'Chốt kết quả đêm giao thừa <b lang="zh">除夕</b> (' + ngayVn(r.tru) + ') — đua đến hết ngày ' + ngayVn(truoc(r.tru)) + '.' : '🎉 Đã chốt kết quả đêm giao thừa ' + ngayVn(r.tru) + '.';
  }

  /* ---- 🌸 Lang Tet ---- */
  function veLang(than, c, h) {
    var dau = dauTd('tet-taohua', nutZh('最美年味村', 'zuì měi niánwèi cūn', 'Làng Tết rực rỡ nhất', 'nho'), 'Cả lớp treo đồ Tết lên <b>cây đào làng</b> 桃花树. Mỗi ngày em treo <b>1 món miễn phí</b>, thêm món ' + xu(c.TREO_GIA) + ' (tối đa ' + c.TREO_NGAY + ' món/ngày).');
    var r = canTai(than, 'lang', D.langLuc, function () { return taiLang(''); }, h + dau);
    if (!r) return;
    if (!r.mua) { than.innerHTML = h + dau + '<p class="nt-trong">Mùa thi đua đã qua.</p></div>'; return; }
    h += dau;
    if (!r.cay) { than.innerHTML = h + '<p class="tet-gt">Em mở nông trại để có lô đất trong thị trấn rồi cùng lớp treo đồ Tết nhé!</p></div>'; return; }
    var cay = r.cay, e = cay.em || {};
    h += '<div class="td-cay-khung">' + htmlCay(cay, c, true) + '<p class="td-cay-chu">🌸 Cây đào làng <b>' + cay.n + ' món</b> · ' + esc(c.MOC_HOA[cay.cap].vn) + '</p></div>';
    if (r.dua) {
      h += '<h3 class="tet-h">Treo đồ Tết <small>' + (e.mien ? '— món đầu hôm nay <b>miễn phí</b>' : e.con ? '— hôm nay còn ' + e.con + ' món · mỗi món ' + c.TREO_GIA + ' xu' : '— hôm nay em đã treo đủ, mai treo tiếp nhé!') + '</small></h3><div class="td-treo">';
      Object.keys(c.TREO).forEach(function (k) {
        var m = c.TREO[k];
        h += '<button type="button" class="td-treo-nut" data-td-treo="' + k + '"' + (e.con ? '' : ' disabled') + '>' + img(m.h) + '<b lang="zh">' + esc(m.zh) + '</b><small>' + esc(m.vn) + '</small><em>' + (e.mien ? 'miễn phí' : c.TREO_GIA + ' xu') + '</em></button>';
      });
      h += '</div><p class="tet-meo">Điểm làng = số món tính điểm ÷ sĩ số lớp (lớp dưới ' + c.SI_MIN + ' bạn tính như ' + c.SI_MIN + ' bạn). Mỗi bạn mỗi ngày chỉ tính <b>' + c.TINH_NGAY + ' món</b> — cả lớp cùng treo đều đặn mới thắng, không phải mua nhiều!</p>';
    }
    h += htmlBangLang(r, c);
    than.innerHTML = h + '</div>';
    ganChung(than);
    bamO(than, cay, c);
    $all('[data-td-treo]', than).forEach(function (b) { b.addEventListener('click', function () { treo(b, c); }); });
    ganNhanLang(than);
  }
  function htmlBangLang(r, c) {
    var ds = r.ds.slice(0, 10), em = r.ds.filter(function (x) { return x.la; })[0];
    if (em && ds.indexOf(em) < 0) ds.push(em);
    var max = Math.max(0.01, r.ds[0] ? r.ds[0].diem : 0.01);
    var h = '<h3 class="tet-h">🏆 Bảng xếp hạng các làng <small>' + chotChu(r) + '</small></h3>';
    h += ds.length ? '<ol class="td-xh">' + ds.map(function (x) {
      return '<li class="' + (x.la ? 'la ' : '') + (x.thang ? 'thang' : '') + '"><span class="td-xh-h">' + huy(x.hang) + '</span><span class="td-xh-ten">' + esc(x.ten) + (x.la ? ' <em>lớp em</em>' : '') + (x.thang ? ' 👑' : '') +
        '<small>' + x.n + ' món · ' + x.ban + '/' + x.si + ' bạn đã treo</small></span><span class="td-xh-thanh"><i style="width:' + Math.round(x.diem * 100 / max) + '%"></i></span><b class="td-xh-so">' + x.diem.toLocaleString('vi-VN') + '<small>điểm</small></b></li>';
    }).join('') + '</ol>' : '<p class="tet-meo">Chưa có làng nào treo đồ — lớp em treo món đầu tiên nhé!</p>';
    var e = r.em;
    if (!e) return h;
    if (r.daChot) {
      if (e.da) h += '<p class="tet-xong">✔ Em đã nhận quà Làng Tết. Chúc mừng năm mới!</p>';
      else if (e.qua) h += '<div class="td-nhan"><p>' + (e.thang ? '🎉 Lớp em là <b>Làng Tết rực rỡ nhất ' + r.nam + '</b>!' : 'Cảm ơn em đã cùng lớp treo đồ lên cây đào làng!') + ' Quà: ' + quaChu(e.qua) + '</p><button type="button" class="nt-nut nt-nut-vang" data-td-nhan="lang">🎁 Nhận quà</button></div>';
      else h += '<p class="tet-meo">Quà dành cho bạn đã treo ít nhất 1 món trước giao thừa — Tết sau em nhớ treo nhé!</p>';
    } else if (e.hang) h += '<p class="tet-gt">Lớp em đang <b>hạng ' + e.hang + '</b>. ' + (e.treo ? 'Em đã góp sức rồi — mỗi ngày treo 1 món miễn phí nhé!' : 'Treo ít nhất <b>1 món</b> để nhận quà khi chốt!') +
      ' Làng thắng: mỗi bạn đã treo nhận ' + quaChu(c.LANG_THANG) + '; các làng khác: ' + quaChu(c.LANG_THAM) + '.</p>';
    return h;
  }
  function treo(b, c) {
    var k = b.getAttribute('data-td-treo'), m = c.TREO[k];
    lam('/api/farm/tet/td/lang/treo', { k: k }, b, function (r) {
      D.lang = Object.assign({}, D.lang, { cay: r.cay }); D.langLuc = Date.now() - 15000; D.tt = null;
      N.tieng('mua'); N.doc(m.zh);
      N.bao('🌸 Em đã treo ' + m.vn.toLowerCase() + ' ' + m.zh + ' lên cây đào làng!' + (r.gia ? ' (−' + r.gia + ' xu)' : ' (miễn phí hôm nay)') + (r.tinh ? '' : ' · hôm nay đã đủ ' + c.TINH_NGAY + ' món tính điểm'));
      laiBang();
      var moi = $('#ntBangThan [data-td-o="' + Math.min(r.cay.ds.length - 1, r.cay.n - 1) + '"]');
      if (moi && N.fx && !giam()) N.fx.mung(moi);
    });
  }
  function ganNhanLang(than) {
    var b = $('[data-td-nhan="lang"]', than);
    if (b) b.addEventListener('click', function () { lam('/api/farm/tet/td/lang/nhan', {}, b, function (r) { mung(b, r.qua, r.thang ? '恭喜你们！' : '新年快乐！'); D.lang = null; laiBang(); }); });
  }
  function mung(el, q, zh) {
    N.tieng('mung'); if (zh) N.doc(zh);
    if (N.fx && !giam()) N.fx.mung(el, true);
    var t = q && q.tt && S.cat.TT[q.tt];
    N.bao('🎁 +' + q.xu + ' xu' + (q.xp ? ', +' + q.xp + ' KN' : '') + (t ? ' · ' + t.vn + ' đã vào Túi đồ!' : ''));
  }

  /* ---- 🍲 Mam co tat nien ---- */
  function thanhTien(n, muc) {
    var p = Math.min(100, Math.round(100 * n / Math.max(1, muc)));
    return '<div class="td-tien" role="progressbar" aria-valuemin="0" aria-valuemax="' + muc + '" aria-valuenow="' + n + '"><i style="width:' + p + '%"></i><span>' + n + '/' + muc + ' món</span></div>';
  }
  function veMam(than, c, h) {
    var dau = dauTd('tet-mam', nutZh('年夜饭', 'niányèfàn', 'Mâm cỗ tất niên cả lớp', 'nho'), 'Mang món em nấu ở <b>Bếp Tết</b> góp vào mâm cỗ chung của lớp. Đủ món trước giao thừa: đêm <span lang="zh">除夕</span> cả lớp bày cỗ giữa quảng trường!');
    var r = canTai(than, 'mam', D.mamLuc, taiMam, h + dau);
    if (!r) return;
    h += dau;
    if (!r.mam) { than.innerHTML = h + '<p class="tet-gt">Em mở nông trại để có lô đất trong thị trấn rồi cùng lớp góp cỗ nhé!</p></div>'; return; }
    var m = r.mam;
    h += '<div class="td-mam' + (m.xong ? ' xong' : '') + '">' + img(m.xong ? c.K.BAN : 'tet-mam', 'td-mam-h') + '<div class="td-mam-chu"><b>Mâm cỗ ' + esc(m.lop) + '</b>' + thanhTien(m.n, m.muc) +
      '<small>' + (m.yen ? '🎉 Mâm cỗ đang bày giữa quảng trường — chúc mừng năm mới!' : m.xong ? '✔ Đủ món từ ' + ngayVn(m.xong) + '! ' + (m.dua ? 'Góp thêm cho mâm cỗ thêm đầy nhé.' : '') : m.dua ? 'Cần ' + m.muc + ' món (theo sĩ số lớp) — góp đến hết ' + ngayVn(truoc(r.tru)) : 'Lớp em chưa góp đủ món năm nay.') + '</small>' +
      '<span class="td-mam-mon">' + Object.keys(c.MON).map(function (k) { return '<span>' + img(k) + '<b>' + ((m.mon || {})[k] || 0) + '</b></span>'; }).join('') + '</span></div></div>';
    if (m.dua) {
      var kho = r.kho || {}, co = Object.keys(c.MON).some(function (k) { return kho[k] > 0; });
      h += '<h3 class="tet-h">Góp món của em <small>(món góp rồi không lấy lại được)</small></h3><div class="td-gop">';
      Object.keys(c.MON).forEach(function (k) {
        var x = c.MON[k], n = kho[k] || 0;
        h += '<div class="td-gop-o' + (n ? '' : ' het') + '">' + img(k) + nutZh(x.zh, '', x.vn, 'nho') + '<small>Em có <b>' + n + '</b></small><button type="button" class="nt-nut nt-nut-xanh nt-nut-nho" data-td-gop="' + k + '"' + (n ? '' : ' disabled') + '>Góp 1 món</button></div>';
      });
      h += '</div>' + (co ? '' : '<p class="tet-gt">Em chưa có món Tết nào — <button type="button" class="nt-link" data-td-tet="bep">🥟 vào Bếp Tết</button> nấu bánh chưng, sủi cảo, nem, bánh tổ từ nông sản nhé!</p>');
    } else if (r.nhan.da) h += '<p class="tet-xong">✔ Em đã nhận quà mâm cỗ. 新年快乐！</p>';
    else if (r.nhan.duoc) h += '<div class="td-nhan"><p>Em đã góp <b>' + m.em + '</b> món. Quà: ' + quaChu(r.nhan.qua) + '</p><button type="button" class="nt-nut nt-nut-vang" data-td-nhan="mam">🎁 Nhận quà mâm cỗ</button></div>';
    else if (!m.em) h += '<p class="tet-meo">Quà dành cho bạn đã góp ít nhất 1 món trước giao thừa.</p>';
    h += '<p class="tet-meo">Quà (nhận từ đêm giao thừa): mỗi bạn đã góp ≥ 1 món ' + quaChu(c.MAM_QUA) + '; lớp góp đủ món thêm ' + quaChu(c.MAM_DU) + '.</p>';
    if (m.top.length) h += '<h3 class="tet-h">👩‍🍳 Bạn góp nhiều món</h3><ol class="td-ban">' + m.top.map(function (x) { return '<li class="' + (x.em ? 'em' : '') + '"><span>' + esc(x.em ? 'Em' : tenNgan(x.ten)) + '</span><b>' + x.n + '</b></li>'; }).join('') + '</ol>';
    if (r.ds.length) h += '<h3 class="tet-h">🏆 Mâm cỗ các lớp <small>(xếp theo % mục tiêu — lớp đông cần nhiều món hơn)</small></h3><ol class="td-xh">' + r.ds.slice(0, 10).map(function (x) {
      return '<li class="' + (x.la ? 'la' : '') + '"><span class="td-xh-h">' + huy(x.hang) + '</span><span class="td-xh-ten">' + esc(x.ten) + (x.la ? ' <em>lớp em</em>' : '') + (x.xong ? ' ✔' : '') + '<small>' + x.n + '/' + x.muc + ' món</small></span>' +
        '<span class="td-xh-thanh"><i style="width:' + Math.min(100, x.pct) + '%"></i></span><b class="td-xh-so">' + x.pct + '%</b></li>';
    }).join('') + '</ol>';
    than.innerHTML = h + '</div>';
    ganChung(than);
    $all('[data-td-gop]', than).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-td-gop'), x = c.MON[k];
        lam('/api/farm/tet/td/mam/gop', { k: k }, b, function (kq) {
          D.mam = Object.assign({}, D.mam, { mam: kq.mam, kho: kq.kho }); D.mamLuc = Date.now() - 15000; D.tt = null;
          N.tieng('mua'); N.doc(x.zh);
          N.bao('🍲 Em góp ' + x.vn.toLowerCase() + ' ' + x.zh + ' vào mâm cỗ của lớp! +' + kq.xp + ' KN' + (kq.vuaXong ? ' · 🎉 Mâm cỗ đã đủ món!' : ''));
          if (kq.vuaXong && N.fx && !giam()) N.fx.mung(b, true);
          laiBang();
        });
      });
    });
    var nh = $('[data-td-nhan="mam"]', than);
    if (nh) nh.addEventListener('click', function () { lam('/api/farm/tet/td/mam/nhan', {}, nh, function (kq) { mung(nh, kq.qua, '团团圆圆！'); D.mam = null; laiBang(); }); });
  }

  /* ---- 🏠 Nha dep don Tet ---- */
  function veNha(than, c, h) {
    var dau = dauTd('tet-chunlian', nutZh('最美农家', 'zuì měi nóngjiā', 'Nhà đẹp đón Tết', 'nho'), 'Đặt đồ trang trí Tết (câu đối, đèn lồng, đào, mai, quất…) lên nông trại. <b>Điểm Tết</b> = tổng điểm đẹp các đồ Tết đang đặt. Xếp hạng trong lớp, chốt đêm giao thừa.');
    var r = canTai(than, 'nha', D.nhaLuc, taiNha, h + dau);
    if (!r) return;
    h += dau;
    if (!r.lop) { than.innerHTML = h + '<p class="tet-gt">Em mở nông trại để có lô đất trong thị trấn rồi cùng lớp thi nhé!</p></div>'; return; }
    var e = r.em;
    h += '<div class="td-nha-em">' + img(c.K.BIEN, 'td-nha-h') + '<div><p>' + (r.daChot ? 'Lúc giao thừa nông trại em có' : 'Nông trại em đang có') + ' <b>' + e.so + '</b> đồ Tết · <b class="td-diem">' + e.diem + ' điểm Tết</b>' + (e.hang ? ' · hạng <b>' + e.hang + '</b> trong ' + esc(r.lop) : '') + '</p>' +
      (r.dua ? '<button type="button" class="nt-nut nt-nut-xanh nt-nut-nho" data-td-tet="mua">🏮 Mua đồ trang trí Tết</button>' : '') + '</div></div>';
    if (r.daChot) {
      if (e.da) h += '<p class="tet-xong">✔ Em đã nhận quà "Nhà đẹp đón Tết".</p>';
      else if (e.qua) h += '<div class="td-nhan"><p>' + (e.hang <= 3 ? '🎉 Em đứng <b>hạng ' + e.hang + '</b> nhà đẹp nhất lớp!' : 'Cảm ơn em đã trang trí nông trại đón Tết!') + ' Quà: ' + quaChu(e.qua) + '</p><button type="button" class="nt-nut nt-nut-vang" data-td-nhan="nha">🎁 Nhận quà</button></div>';
      else h += '<p class="tet-meo">Lúc giao thừa nông trại em chưa có đồ Tết nào — Tết sau trang trí sớm nhé!</p>';
    } else h += '<p class="tet-gt">' + chotChu(r) + ' Quà: hạng 1 ' + quaChu(c.NHA_QUA[0]) + ' · hạng 2 ' + xu(c.NHA_QUA[1].xu) + ' · hạng 3 ' + xu(c.NHA_QUA[2].xu) + ' (top 3 đều có biển) · mỗi bạn có ≥ 1 đồ Tết ' + xu(c.NHA_THAM.xu) + '.</p>';
    h += '<h3 class="tet-h">🏠 Nhà đẹp ' + esc(r.lop) + '</h3>';
    var max = Math.max(1, r.ds[0] ? r.ds[0].diem : 1);
    h += r.ds.length ? '<ol class="td-xh">' + r.ds.slice(0, 15).map(function (x) {
      return '<li class="' + (x.em ? 'la' : '') + '"><span class="td-xh-h">' + huy(x.hang) + '</span><span class="td-xh-ten">' + esc(x.em ? 'Em' : tenNgan(x.ten)) + '<small>' + x.so + ' đồ Tết</small></span>' +
        '<span class="td-xh-thanh"><i style="width:' + Math.round(x.diem * 100 / max) + '%"></i></span><b class="td-xh-so">' + x.diem + '<small>điểm</small></b>' +
        (x.em || r.daChot ? '' : '<button type="button" class="td-tham" data-td-tham="' + esc(x.id) + '" aria-label="Sang xem nông trại ' + esc(tenNgan(x.ten)) + '">🏡</button>') + '</li>';
    }).join('') + '</ol>' : '<p class="tet-meo">Chưa bạn nào đặt đồ Tết — em làm người đầu tiên nhé!</p>';
    than.innerHTML = h + '</div>';
    ganChung(than);
    $all('[data-td-tham]', than).forEach(function (b) { b.addEventListener('click', function () { N.dongBang(); sangTham(b.getAttribute('data-td-tham')); }); });
    var nh = $('[data-td-nhan="nha"]', than);
    if (nh) nh.addEventListener('click', function () { lam('/api/farm/tet/td/nha/nhan', {}, nh, function (kq) { mung(nh, kq.qua, '恭喜你！'); D.nha = null; laiBang(); }); });
  }

  /* ---- 🐐 Tim chu de lac ---- */
  function deImg(cls) { return img('tet-td-de', cls || 'td-de-h'); }
  function thayTen(s, ten, html) {
    var t = tenNgan(ten);
    return html ? esc(s).split('{T}').join('<b class="ntl-ten" lang="vi">' + esc(t) + '</b>') : String(s).split('{T}').join(t);
  }
  function quaDe(q) { return '+' + q.xu + ' xu'; }
  function quaSau(m) { var c = cat(); return c.DE.QUA[Math.min(c.DE.QUA.length - 1, (m.tru || 0) + 1)]; }
  function htmlThe(m, nho) {
    var tenB = esc(tenNgan(m.ten));
    var h = '<div class="ntl-the td-the' + (nho ? ' nho' : '') + '"><span class="ntl-the-ic" aria-hidden="true">' + deImg('ntl-svg') + '</span><div class="ntl-the-chu">' +
      '<p class="ntl-cau" lang="zh">' + thayTen(m.zh, m.ten, true) + '</p>' +
      (m.vn ? '<p class="ntl-vn">💡 ' + thayTen(m.vn, m.ten, true) + '</p>' : '') + (m.py ? '<p class="ntl-py">' + thayTen(m.py, m.ten, true) + '</p>' : '') +
      '<p class="ntl-qua">Dắt về được: <b>' + quaDe(m.qua) + '</b>' + (m.tru ? ' <small>(đã giảm ' + m.tru + ' bậc)</small>' : '') + '</p>';
    if (!nho) {
      var sau = quaSau(m);
      h += '<div class="ntl-nut">' + (S.tham && S.tham.id === m.ban ? '<button type="button" class="nt-nut nt-nut-xanh" data-td-dong>🔎 Tìm trên nông trại này</button>'
        : '<button type="button" class="nt-nut nt-nut-xanh" data-td-tham="' + esc(m.ban) + '">🏡 Sang nông trại của ' + tenB + '</button>') +
        (m.vn ? '' : '<button type="button" class="nt-nut ntl-goi" data-td-goi="vn" data-id="' + esc(m.id) + '">💡 Gợi ý <small>tiếng Việt · quà còn ' + quaDe(sau) + '</small></button>') +
        (m.py ? '' : '<button type="button" class="nt-nut ntl-goi" data-td-goi="py" data-id="' + esc(m.id) + '">Xem pinyin <small>quà còn ' + quaDe(sau) + '</small></button>') + '</div>';
    }
    return h + '</div></div>';
  }
  function veDe(than, c, h) {
    var dau = dauTd('tet-td-de', nutZh(c.DE.TEN.zh, c.DE.TEN.py, c.DE.TEN.vn, 'nho'), 'Năm con Dê 羊 — ' + c.DE.TONG + ' chú dê con lạc trong thị trấn! Đọc manh mối tiếng Trung, sang nông trại bạn tìm chú dê đang nấp rồi dắt về. Cứ ' + c.DE.MOI + ' ngày có thêm 1 chú lạc đường.');
    var r = canTai(than, 'de', D.deLuc, taiDe, h + dau);
    if (!r) return;
    h += dau;
    if (!r.mua) { than.innerHTML = h + '</div>'; return; }
    h += '<div class="ntl-tien td-de-tien" aria-label="Đã tìm ' + r.ve + '/' + r.tong + ' chú dê">';
    for (var i = 0; i < r.tong; i++) h += '<span class="ntl-o' + (i < r.ve ? ' ve' : '') + '">' + deImg('ntl-svg') + '</span>';
    h += '</div><div class="ntl-xe' + (r.du ? ' co' : '') + '">' + img(c.K.DE, 'ntl-xe-h') + '<p>' + (r.du ? '🎉 Em đã tìm đủ ' + r.tong + ' chú — <b>Gia đình dê con</b> <span lang="zh">小羊一家</span> đang ở trong Túi đồ!'
      : 'Tìm đủ <b>' + r.tong + ' chú</b> (em đã tìm <b>' + r.ve + '</b>) nhận đồ trang trí độc quyền <b>Gia đình dê con</b> <span lang="zh">小羊一家</span> + ' + c.DE.DU.xu + ' xu') + '</p></div>';
    if (!r.dot) h += '<p class="ntl-tb">Mùa tìm dê đã khép lại.</p>';
    else if (r.moi.length) {
      h += '<h3 class="ntl-h">Manh mối của em <small>(chỉ em thấy dê của em)</small></h3>' + r.moi.map(function (m) { return htmlThe(m); }).join('');
      h += '<p class="nt-meo">Đọc kỹ câu tiếng Trung để biết dê nấp ở <b>nông trại của ai</b> và <b>chỗ nào</b>. Thấy dê thì chạm vào, trả lời đúng 1 câu từ bài em đã học là dắt về được. Xem gợi ý hoặc trả lời sai thì quà ít đi một chút.</p>';
    } else if (r.ve >= r.tong) h += '<p class="ntl-tb">🎉 Em đã dắt đủ ' + r.tong + ' chú dê về nhà. Cảm ơn em! <span lang="zh">谢谢你！</span></p>';
    else if (r.thieuBan) h += '<p class="ntl-tb">Chưa có bạn nào cùng lớp mở nông trại để dê nấp — rủ bạn mở nông trại rồi quay lại nhé!</p>';
    else h += '<p class="ntl-tb">Em đã tìm hết dê đang lạc 👏' + (r.ngayMoi ? ' Ngày <b>' + ngayVn(r.ngayMoi) + '</b> có thêm chú dê mới — nhớ quay lại nhé!' : '') + '</p>';
    if (r.xong && r.xong.length) h += '<p class="ntl-da">Đã tìm thấy ở nông trại: ' + r.xong.map(function (x) { return '<span>🐐 ' + esc(tenNgan(x.ten)) + '</span>'; }).join('') + '</p>';
    if (r.bang && r.bang.length) h += '<h3 class="tet-h">🏆 Thợ tìm dê ' + esc(r.lop || '') + '</h3><ol class="td-ban">' + r.bang.map(function (x, j) { return '<li class="' + (x.em ? 'em' : '') + '"><span>' + huy(j + 1) + ' ' + esc(x.em ? 'Em' : tenNgan(x.ten)) + '</span><b>🐐 ' + x.ve + '</b></li>'; }).join('') + '</ol>';
    than.innerHTML = h + '</div>';
    ganChung(than);
    ganDe(than);
  }
  function ganDe(than) {
    $all('[data-td-tham]', than).forEach(function (x) { x.addEventListener('click', function () { sangTham(x.getAttribute('data-td-tham')); }); });
    $all('[data-td-dong]', than).forEach(function (x) { x.addEventListener('click', N.dongBang); });
    $all('[data-td-goi]', than).forEach(function (x) {
      x.addEventListener('click', function () {
        if (x.disabled) return;
        x.disabled = true;
        N.goi('/api/farm/tet/td/de/goi', { id: x.getAttribute('data-id'), muc: x.getAttribute('data-td-goi') }).then(function (r) { capNhatMoi(r.moi); laiBang(); veChip(); },
          function (e) { x.disabled = false; N.bao(e.message, 'loi'); });
      });
    });
  }
  function capNhatMoi(m) {
    if (!m) return;
    [D.de && D.de.moi, P.moi].forEach(function (ds) { if (!ds) return; for (var i = 0; i < ds.length; i++) if (ds[i].id === m.id) ds[i] = m; });
  }
  function sangTham(id) {
    if (!id) return;
    if (S.tham && S.tham.id === id) { N.dongBang(); return; }
    N.dongBang();
    if (typeof N.thamBan === 'function') { N.thamBan(id); return; }
    var tt = $('#ntThiTran');
    if (!tt) { N.bao('Mở Thị trấn để sang thăm nông trại bạn nhé.'); return; }
    var a = document.createElement('span');
    a.setAttribute('data-lo', id);
    a.hidden = true;
    tt.appendChild(a);
    a.click();
    a.remove();
  }
  // de tren nong trai ban dang tham
  function veDeTren() {
    var dat = $('#ntDat');
    if (!dat) return;
    $all('.td-de', dat).forEach(function (x) { if (!x.classList.contains('di')) x.remove(); });
    if (!S.tham || P.id !== S.tham.id) return;
    var T = S.o || 48;
    P.ds.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tdd td-de b-' + p.ben + ' n-' + (p.nhom || '');
      b.setAttribute('data-td-de', p.id);
      b.setAttribute('aria-label', 'Chú dê con đang nấp — chạm để dắt về');
      b.style.left = (p.x * T) + 'px'; b.style.top = (p.y * T) + 'px'; b.style.width = T + 'px'; b.style.height = T + 'px';
      b.style.setProperty('--tre', '-' + (i * 1.3).toFixed(1) + 's');
      b.innerHTML = '<span class="ntl-dung"><span class="ntl-nap">' + deImg('ntl-svg') + '</span><i aria-hidden="true"></i><i aria-hidden="true"></i></span>';
      ['pointerdown', 'mousedown', 'touchstart'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
      b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); b.classList.add('cham'); N.doc('小羊'); Q.id = p.id; Q.kq = null; N.moBang('tet-thidua', 'cau:' + p.id); });
      dat.appendChild(b);
    });
  }
  function veChip() {
    var chip = $('#tdDeChip');
    var ds = S.tham && P.id === S.tham.id ? P.moi : [];
    if (!ds.length || !mua()) { if (chip) chip.remove(); return; }
    if (!chip) {
      chip = document.createElement('button');
      chip.type = 'button'; chip.id = 'tdDeChip'; chip.className = 'ntl-chip td-chip';
      chip.addEventListener('click', function () { N.moBang('tet-thidua', 'de'); });
      document.body.appendChild(chip);
    }
    var m = ds[0];
    chip.setAttribute('aria-label', 'Manh mối dê con: ' + thayTen(m.zh, m.ten) + (m.vn ? ' — ' + thayTen(m.vn, m.ten) : ''));
    chip.innerHTML = '<span class="ntl-chip-ic" aria-hidden="true">' + deImg('ntl-svg') + '</span><span class="ntl-chip-chu"><b lang="zh">' + thayTen(m.zh, m.ten, true) + '</b>' +
      (m.vn ? '<small>💡 ' + thayTen(m.vn, m.ten, true) + '</small>' : '') + (m.py ? '<small class="py">' + thayTen(m.py, m.ten, true) + '</small>' : '') +
      (ds.length > 1 ? '<small>+' + (ds.length - 1) + ' chú nữa ở đây</small>' : '') + '</span>';
    // nam tren thanh duoi va tren hang nut noi (cong cu ben trai, tro ly / Zalo ben phai) neu chip rong toi cho chung
    var duoi = 14, cr = chip.getBoundingClientRect();
    ['.nt-tham-dock', '.hw-fab-stack', '.nt-zoom'].forEach(function (sel) {
      var d = $(sel); if (!d || getComputedStyle(d).display === 'none') return;
      var rr = d.getBoundingClientRect();
      if (!rr.height || rr.top >= innerHeight || rr.right <= cr.left || rr.left >= cr.right) return;
      duoi = Math.max(duoi, Math.round(innerHeight - rr.top + 8));
    });
    // chip tuan loc (mua Noel) co the cung cho: xep chong len tren
    var tl = $('#ntlChip');
    if (tl) duoi += tl.getBoundingClientRect().height + 8;
    chip.style.bottom = duoi + 'px';
    // thong bao (.nt-bao, vd. loi nhac "Chạm cây có giọt nước…" luc vua sang) nam ngay tren chip, khong chong len nhau
    document.body.style.setProperty('--td-chip-tren', Math.round(duoi + chip.getBoundingClientRect().height) + 'px');
  }
  window.addEventListener('resize', function () { if ($('#tdDeChip')) veChip(); });
  var thaLan = 0;
  function kiemTham() {
    veNutTham();
    var k = kt();
    // sang tham ban khi de moi chua duoc tha (em chua mo tab Tim de): tha truoc roi xet lai (toi da 1 lan / 2 phut)
    if (S.tham && mua() && k && k.de && k.de.dot && k.de.moi && Date.now() - thaLan > 120000) {
      thaLan = Date.now();
      taiDe().then(function () { nutThem(); kiemTham(); }, function () { /* bo qua */ });
    }
    var co = !!(S.tham && mua() && k && k.de && k.de.dot && (k.de.ban || []).indexOf(S.tham.id) >= 0);
    if (!co) {
      if (!S.tham || P.id !== S.tham.id || !k || !k.de || (k.de.ban || []).indexOf(P.id) < 0) { P.id = ''; P.ds = []; P.moi = []; }
      veDeTren(); veChip();
      return;
    }
    if (P.id === S.tham.id) { veDeTren(); veChip(); return; }
    var id = S.tham.id;
    if (P.dang === id) return;
    P.dang = id;
    N.goi('/api/farm/tet/td/de/o/' + encodeURIComponent(id)).then(function (r) {
      P.dang = '';
      if (!S.tham || S.tham.id !== id) return;
      P.id = id; P.ds = r.ds || []; P.moi = r.moi || [];
      veDeTren(); veChip();
      if (P.ds.length && !P.bao[id]) {
        P.bao[id] = 1;
        setTimeout(function () { if (S.tham && S.tham.id === id) N.bao('🐐 Có chú dê con của em đang nấp ở nông trại này! Đọc manh mối rồi tìm nhé.'); }, 1800);
      }
    }, function () { P.dang = ''; });
  }
  N.sauVe.push(kiemTham);
  function veCauBang(than, c, id) {
    N.datTab(TABS, 'de');
    var dau = '<div class="tet td"><div class="ntl-dau nho td-dau"><span class="ntl-dau-h" aria-hidden="true">' + deImg('ntl-svg') + '</span><div>' +
      '<button type="button" class="ntl-ten-bang" data-td-doc="小羊"><b lang="zh">小羊</b> xiǎoyáng · dê con 🔊</button>' +
      '<p>Em tìm thấy rồi! Trả lời đúng 1 câu từ bài em đã học để dắt dê con về nhà.</p></div></div>';
    if (Q.kq && Q.id === id) { than.innerHTML = dau + '<div id="tdCau"></div></div>'; ganChung(than); ketQua(Q.kq.r, Q.kq.chon, Q.kq.cau, true); return; }
    than.innerHTML = dau + '<div id="tdCau"><p class="nt-trong">Dê con đang nghiêng đầu chờ em…</p></div></div>';
    ganChung(than);
    Q.id = id;
    N.goi('/api/farm/tet/td/de/cau', { id: id }).then(function (r) { if (laBang() && Q.id === id) veCau(r.cau, id); }, function (e) {
      var hop = $('#tdCau');
      if (hop) hop.innerHTML = '<p class="ntl-tb">' + esc(e.message) + '</p><div class="nt-hang-nut"><button type="button" class="nt-nut" data-td-dong>Để sau</button></div>';
      ganDe(than);
    });
  }
  function veCau(q, id) {
    var hop = $('#tdCau');
    if (!hop) return;
    var h = q.hoi || {}, laZh = q.k === 'nghia' || q.k === 'thieu';
    var deBai = q.k === 'nghia' ? '<div class="nt-ch-vn">' + esc(h.vn) + '</div>'
      : q.k === 'thieu' ? '<div class="nt-ch-zh" lang="zh">' + esc(h.thieu) + '</div><div class="nt-ch-goi">' + esc(h.vn || '') + '</div>'
        : '<div class="nt-ch-zh" lang="zh">' + esc(h.zh) + '</div>';
    hop.innerHTML = '<div class="nt-ch ntl-ch"><p class="nt-ch-kieu">' + (TEN_KIEU[q.k] || 'Chọn đáp án đúng') + '</p>' + deBai +
      '<div class="nt-ch-lua' + (laZh ? ' zh' : '') + '">' + q.lua.map(function (l, j) { return '<button type="button" data-td-chon="' + j + '"' + (laZh ? ' lang="zh"' : '') + '>' + esc(l) + '</button>'; }).join('') +
      '</div><p class="nt-ch-giai" id="tdGiai" aria-live="polite"></p><div id="tdKq"></div></div>';
    Q.khoa = false;
    $all('[data-td-chon]', hop).forEach(function (b) {
      b.addEventListener('click', function () {
        if (Q.khoa) return;
        Q.khoa = true;
        var chon = +b.getAttribute('data-td-chon');
        N.goi('/api/farm/tet/td/de/tl', { id: id, chon: chon }).then(function (r) {
          // tu cua bai em da hoc -> lich on trang chu (nho-tu.js), nhu cau hoi khac cua nong trai
          if (window.NhoTu && r.zh) { try { NhoTu.ghi({ zh: r.zh, py: r.py, vn: r.vn, on: 1 }, !!r.dung); } catch (e) { /* bo qua */ } }
          Q.kq = { r: r, chon: chon, cau: q };
          ketQua(r, chon, q, false);
        }, function (e) { Q.khoa = false; N.bao(e.message, 'loi'); });
      });
    });
  }
  function ketQua(r, chon, q, lai) {
    var hop = $('#tdCau');
    if (!hop) return;
    if (!$('[data-td-chon]', hop) && q) veCau(q, Q.id);
    $all('[data-td-chon]', hop).forEach(function (x, j) { x.disabled = true; x.classList.add(j === r.dap ? 'dung' : j === chon ? 'sai' : 'mo'); });
    var g = $('#tdGiai', hop);
    if (g) g.innerHTML = '<b lang="zh">' + esc(r.zh) + '</b> ' + esc(r.py) + ' — ' + esc(r.vn);
    var kq = $('#tdKq', hop), el = $('#ntDat .td-de[data-td-de="' + Q.id + '"]');
    if (!lai) { N.tieng(r.dung ? 'dung' : 'sai'); if (r.zh) N.doc(r.zh); }
    var c = cat();
    if (r.dung) {
      kq.innerHTML = '<div class="ntl-ve"><div class="ntl-ve-h" aria-hidden="true">' + deImg('ntl-svg') + '<span class="ntl-ve-sao"></span></div>' +
        '<p class="ntl-ve-t">🎉 Đúng rồi! Chú dê con đã về nhà <b>(' + r.ve + '/' + c.DE.TONG + ')</b> · +' + r.qua.xu + ' xu, +' + r.qua.xp + ' KN</p>' +
        (r.du ? '<p class="ntl-ve-xe">' + img(c.K.DE, 'ntl-xe-h') + '🐐 Em đã tìm đủ ' + c.DE.TONG + ' chú! Nhận <b>Gia đình dê con</b> <span lang="zh">小羊一家</span> + ' + r.du.xu + ' xu — mở Túi đồ để đặt lên nông trại nhé!</p>' : '') +
        '<button type="button" class="nt-nut nt-nut-xanh" data-td-xong>Tạm biệt dê con! <span lang="zh">再见！</span></button></div>';
      if (!lai) {
        if (el) { el.classList.add('di'); setTimeout(function () { if (el.parentNode) el.remove(); }, giam() ? 300 : 1400); }
        P.ds = P.ds.filter(function (x) { return x.id !== Q.id; });
        P.moi = P.moi.filter(function (x) { return x.id !== Q.id; });
        D.de = null;
        if (r.st) N.nhanTrangThai(r.st);
        veChip();
        var hh = $('.ntl-ve-h', kq);
        if (hh && N.fx && N.fx.mung && !giam()) setTimeout(function () { N.fx.mung(hh, !!r.du); }, 250);
      }
    } else {
      kq.innerHTML = '<p class="ntl-tb">Chưa đúng rồi — dê con giật mình chạy sang chỗ khác trên nông trại này! Đọc manh mối mới rồi tìm tiếp nhé 🐐</p>' +
        (r.moi ? htmlThe(r.moi, true) : '') + '<div class="nt-hang-nut"><button type="button" class="nt-nut nt-nut-xanh" data-td-xong>🔎 Tìm tiếp</button></div>';
      if (!lai) {
        if (r.moi) capNhatMoi(r.moi);
        if (r.cho) {
          for (var i = 0; i < P.ds.length; i++) if (P.ds[i].id === r.cho.id) P.ds[i] = r.cho;
          if (el && !giam()) { el.classList.add('chay'); el.classList.remove('cham'); setTimeout(veDeTren, 900); } else veDeTren();
        }
        D.de = null;
        if (r.st) N.nhanTrangThai(r.st);
        veChip();
      }
    }
    var xong = $('[data-td-xong]', kq);
    if (xong) xong.addEventListener('click', function () { Q.kq = null; N.dongBang(); });
    ganChung(kq);
  }

  /* ---- 🎤 Chuc Tet ban ---- */
  function cau(i) { var c = cat(); return (c && c.CHUC.CAU[i]) || { zh: '', py: '', vn: '', cap: 1 }; }
  function veChuc(than, c, h) {
    var id = S.tham ? S.tham.id : '';
    var dau = dauTd('tet-hongbao', nutZh('拜年', 'bàinián', 'Chúc Tết bạn', 'nho'), 'Sang thăm nông trại bạn cùng lớp, đọc to một lời chúc Tết tiếng Trung 新年祝福. Máy nghe đúng ≥ ' + c.CHUC.DAT + '% là bạn nhận được lời chúc (và 1 xu lì xì)!');
    if (D.chuc && D.chucId !== id) D.chuc = null;
    var r = canTai(than, 'chuc', D.chucLuc, function () { return taiChuc(id); }, h + dau);
    if (!r) return;
    h += dau;
    if (!r.lop) { than.innerHTML = h + '<p class="tet-gt">Em mở nông trại để có lô đất trong thị trấn rồi cùng lớp chúc Tết nhé!</p></div>'; return; }
    var ban = r.ban || null, ly = '';
    if (ban) {
      ly = !ban.cungLop ? 'Lời chúc tính cho bảng của lớp — em sang thăm bạn cùng lớp để chúc Tết nhé!' : ban.chan ? 'Bạn này hiện chưa nhận lời chúc từ em.'
        : ban.da ? '✓ Hôm nay em đã chúc Tết ' + esc(tenNgan(ban.ten)) + ' rồi — sang chúc bạn khác nhé!' : !r.em.con ? 'Hôm nay em đã chúc Tết đủ ' + c.CHUC.NGAY + ' bạn — mai chúc tiếp nhé!'
          : !ban.conNhan ? 'Hôm nay ' + esc(tenNgan(ban.ten)) + ' đã nhận đủ lời chúc rồi — mai em quay lại nhé!' : '';
      h += '<p class="tet-gt">🧧 Chúc Tết <b>' + esc(tenNgan(ban.ten)) + '</b> · hôm nay em còn <b>' + r.em.con + '/' + c.CHUC.NGAY + '</b> lời chúc (mỗi bạn 1 lần/ngày).</p>';
    } else h += '<p class="tet-gt">🎤 Tập đọc ở đây (không tính lượt). Muốn chúc thật: vào <b>Thị trấn</b>, sang thăm nông trại bạn rồi bấm <b>🧧 Chúc Tết</b> trên thanh dưới. Hôm nay em còn <b>' + r.em.con + '/' + c.CHUC.NGAY + '</b> lời chúc.</p>';
    if (ly) h += '<p class="nt-trong">' + ly + '</p>';
    else h += htmlChuc(c, ban);
    var b = r.bang;
    h += '<h3 class="tet-h">🧧 Chăm chúc Tết · ' + esc(r.lop) + ' <small>cả lớp ' + b.n + ' lời chúc · ' + b.soBan + ' bạn</small></h3>' +
      (b.ds.length ? '<ol class="td-ban">' + b.ds.map(function (x, j) { return '<li class="' + (x.em ? 'em' : '') + '"><span>' + huy(j + 1) + ' ' + esc(x.em ? 'Em' : tenNgan(x.ten)) + '</span><b>🧧 ' + x.n + '</b></li>'; }).join('') + '</ol>' : '<p class="tet-meo">Chưa ai chúc Tết — em mở hàng nhé!</p>');
    than.innerHTML = h + '</div>';
    ganChung(than);
    ganChuc(than, ban && !ly ? ban : null);
  }
  function cauTo(x, trung) {
    var k = 0, s = '';
    Array.prototype.forEach.call(x.zh, function (ch) {
      if (HAN.test(ch)) { var ok = !trung || trung[k]; k++; s += '<span class="' + (ok ? '' : 'td-sai') + '">' + esc(ch) + '</span>'; } else s += esc(ch);
    });
    return s;
  }
  function htmlChuc(c, ban) {
    var x = C.c >= 0 ? cau(C.c) : null, h = '<h3 class="tet-h">1 · Chọn lời chúc <small>(★ dễ → ★★★ khó' + (ban ? ', khó hơn nhiều xu hơn' : '') + ')</small></h3><div class="td-chuc-ds">';
    c.CHUC.CAU.forEach(function (y, i) {
      h += '<button type="button" class="td-chuc-o' + (i === C.c ? ' bat' : '') + '" data-td-c="' + i + '" aria-pressed="' + (i === C.c) + '"><i>' + ['', '★', '★★', '★★★'][y.cap] + '</i><b lang="zh">' + esc(y.zh) + '</b><small>' + esc(y.py) + '</small><span>' + esc(y.vn) + '</span>' +
        (ban ? '<em>+' + (c.CHUC.XU[y.cap] || 1) + ' xu</em>' : '') + '</button>';
    });
    h += '</div><h3 class="tet-h" id="tdBuoc2">2 · Đọc to</h3>';
    if (!x) return h + '<p class="nt-trong">Chọn một lời chúc ở trên nhé 👆</p>';
    var kq = C.kq, trung = kq && kq.trung ? kq.trung : null;
    h += '<div class="td-chuc-the' + (kq && kq.dat ? ' dat' : '') + '"><p class="td-chuc-zh" lang="zh">' + cauTo(x, trung) + '</p><p class="td-chuc-py">' + esc(x.py) + '</p><p class="tet-meo">' + esc(x.vn) + '</p>' +
      '<button type="button" class="nt-nut nt-nut-xanh nt-nut-nho" id="tdNghe">🔊 Nghe mẫu</button></div>';
    if (!C.tu) {
      h += '<div class="td-mic-hang"><button type="button" class="td-mic' + (C.rec ? ' dang' : '') + '" id="tdMic"' + (C.gui ? ' disabled' : '') + '>' +
        (C.rec ? '<span aria-hidden="true">⏹</span><span>Đang nghe… đọc xong bấm vào đây</span>' : '<span aria-hidden="true">🎤</span><span>' + (kq ? 'Bấm rồi đọc lại' : 'Bấm rồi đọc to') + '</span>') + '</button>' +
        '<p class="td-nghe" id="tdNgheDuoc">' + (C.loiMic ? '⚠️ ' + esc(C.loiMic) : '') + '</p></div>';
      if (kq && kq.diem != null) h += '<div class="td-kq' + (kq.diem >= c.CHUC.DAT ? ' dat' : '') + '"><b>' + kq.diem + '%</b><p>' + (kq.diem >= c.CHUC.DAT ? (ban ? '👍 Tốt lắm!' : '👍 Tốt lắm! Sang thăm bạn để chúc thật nhé.') : '💪 Gần được rồi — nghe mẫu rồi đọc chậm, rõ từng chữ nhé (cần ' + c.CHUC.DAT + '%). Chữ màu đỏ là chữ máy chưa nghe ra.') +
        (kq.nghe ? '<br><small>Máy nghe được: <span lang="zh">' + esc(kq.nghe) + '</span></small>' : '') + '</p></div>';
      h += '<p class="tet-meo td-giua"><button type="button" class="nt-link" id="tdTuCham">Không dùng micro được? Tự chấm</button></p>';
    } else {
      h += '<div class="td-tu">' + (SR ? '' : '<p>🎙️ Trình duyệt này chưa nghe được giọng nói (thử Chrome hoặc Edge). Em <b>tự chấm</b> nhé' + (ban ? ' — quà ít hơn một chút (' + c.CHUC.XU_TU + ' xu)' : '') + ':</p>') +
        '<ol><li>Bấm <b>🔊 Nghe mẫu</b> (hoặc nhìn pinyin).</li><li>Đọc to theo 2–3 lần cho trôi chảy.</li><li>Đọc giống mẫu rồi thì bấm nút dưới.</li></ol>' +
        (ban ? '<button type="button" class="nt-nut nt-nut-vang" id="tdTuXong"' + (C.gui || !C.daNghe ? ' disabled' : '') + '>🧧 Em đã đọc xong — chúc ' + esc(tenNgan(ban.ten)) + '</button>' + (C.daNghe ? '' : '<small class="tet-meo"> Nghe mẫu trước đã nhé.</small>') : '<p class="tet-meo">👍 Tập thêm vài lần rồi sang thăm bạn để chúc Tết nhé!</p>') +
        (SR ? '<p class="tet-meo"><button type="button" class="nt-link" id="tdDungMic">← Dùng micro để máy chấm' + (ban ? ' (nhiều xu hơn)' : '') + '</button></p>' : '') + '</div>';
    }
    return h;
  }
  function ganChuc(than, ban) {
    $all('[data-td-c]', than).forEach(function (bt) {
      bt.addEventListener('click', function () {
        var i = +bt.getAttribute('data-td-c');
        if (i === C.c) return;
        dungMic();
        C.c = i; C.kq = null; C.loiMic = ''; C.daNghe = false; C.rid = '';
        laiBang();
        var b2 = $('#tdBuoc2');
        if (b2 && b2.scrollIntoView) b2.scrollIntoView({ block: 'start', behavior: giam() ? 'auto' : 'smooth' });
      });
    });
    var nghe = $('#tdNghe', than);
    if (nghe) nghe.addEventListener('click', function () { var x = cau(C.c); var moi = !C.daNghe; C.daNghe = true; N.doc(x.zh); if (moi && C.tu) laiBang(); });
    var mic = $('#tdMic', than);
    if (mic) mic.addEventListener('click', function () { if (C.rec) { try { C.rec.stop(); } catch (e) { /* bo qua */ } return; } if (!C.gui) batMic(ban); });
    var tc = $('#tdTuCham', than);
    if (tc) tc.addEventListener('click', function () { dungMic(); C.tu = true; C.kq = null; laiBang(); });
    var dm = $('#tdDungMic', than);
    if (dm) dm.addEventListener('click', function () { dungMic(); C.tu = false; laiBang(); });
    var tx = $('#tdTuXong', than);
    if (tx) tx.addEventListener('click', function () { if (ban) guiChuc(ban, { tu: 1 }); });
  }
  function dungMic() {
    if (C.dem) { clearTimeout(C.dem); C.dem = null; }
    if (C.rec) { var r = C.rec; C.rec = null; try { r.abort(); } catch (e) { /* bo qua */ } }
  }
  function batMic(ban) {
    var rec;
    try { rec = new SR(); } catch (e) { C.tu = true; laiBang(); return; }
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
    rec.lang = 'zh-CN'; rec.continuous = false; rec.interimResults = true; rec.maxAlternatives = 1;
    var fin = '', tam = '', xong = false;
    C.loiMic = '';
    rec.onresult = function (e) {
      tam = '';
      for (var k = e.resultIndex; k < e.results.length; k++) { if (e.results[k].isFinal) fin += e.results[k][0].transcript; else tam += e.results[k][0].transcript; }
      var nd = $('#tdNgheDuoc');
      if (nd) nd.innerHTML = '👂 <span lang="zh">' + esc(fin + tam) + '</span>';
    };
    rec.onerror = function (e) {
      var l = e && e.error;
      C.loiMic = l === 'not-allowed' || l === 'service-not-allowed' ? 'Chưa có quyền dùng micro — cho phép micro rồi thử lại (hoặc chọn Tự chấm).'
        : l === 'network' ? 'Không kết nối được dịch vụ nhận giọng — em thử lại, hoặc chọn Tự chấm.' : l === 'aborted' ? '' : 'Máy chưa nghe thấy em — bấm 🎤 rồi đọc to, rõ hơn nhé.';
    };
    rec.onend = function () {
      if (xong) return;
      xong = true;
      if (C.dem) { clearTimeout(C.dem); C.dem = null; }
      if (C.rec !== rec) return;
      C.rec = null;
      var noi = (fin || tam).trim();
      if (!noi) { if (!C.loiMic) C.loiMic = 'Máy chưa nghe thấy em — bấm 🎤 thử lại nhé.'; laiBang(); return; }
      if (ban) guiChuc(ban, { nghe: noi }); else chamTap(noi);
    };
    try { rec.start(); } catch (e) { C.loiMic = 'Không bật được micro — em thử lại hoặc chọn Tự chấm.'; laiBang(); return; }
    C.rec = rec;
    laiBang();
    var nd = $('#tdNgheDuoc');
    if (nd) nd.innerHTML = '👂 Em đọc đi…';
    C.dem = setTimeout(function () { try { rec.stop(); } catch (e) { /* bo qua */ } }, Math.min(15, Math.round(4 + cau(C.c).zh.length * 0.6)) * 1000);
  }
  function chamTap(noi) {
    C.gui = true;
    N.goi('/api/farm/tet/td/chuc/cham', { c: C.c, nghe: noi }).then(function (r) { C.gui = false; C.kq = r; N.tieng(r.dat ? 'len' : 'sai'); laiBang(); },
      function (e) { C.gui = false; N.bao(e.message, 'loi'); laiBang(); });
  }
  function guiChuc(ban, them) {
    if (C.gui) return;
    C.gui = true;
    if (!C.rid) C.rid = maMoi();
    var i = C.c, x = cau(i);
    N.goi('/api/farm/tet/td/chuc/gui', { id: ban.id, c: i, rid: C.rid, nghe: them.nghe || '', tu: them.tu ? 1 : 0 }).then(function (r) {
      C.gui = false;
      if (!r.ok) { C.kq = r; N.tieng('sai'); laiBang(); return; }
      C.rid = '';
      if (r.st) N.nhanTrangThai(r.st);
      C.kq = null; C.c = -1; C.daNghe = false;
      D.chuc = null;
      N.tieng('mung'); N.doc(x.zh);
      N.bao('🧧 Em đã chúc Tết ' + tenNgan(ban.ten) + ': ' + x.zh + ' · +' + (r.xu || 0) + ' xu, +' + (r.xp || 0) + ' KN' + (r.diem != null ? ' · 🎤 ' + r.diem + '%' : ' · tự chấm'));
      var t = $('#ntBangThan .td-dau');
      if (t && N.fx && !giam()) N.fx.mung(t);
      laiBang();
    }, function (e) { C.gui = false; N.tieng('sai'); N.bao(e.message, 'loi'); laiBang(); });
  }
  N.htmlNk.tetchuc = function (e, ai) {
    var x = cau(e.c);
    return { hinh: 'tet-hongbao', chu: ai + ' sang chúc Tết em: <b lang="zh">' + esc(x.zh) + '</b> ' + esc(x.py) + ' 🧧 +1 xu' };
  };
  N.htmlNk.tettd = function (e) {
    var ten = { lang: 'Làng Tết rực rỡ nhất', mam: 'Mâm cỗ tất niên cả lớp', nha: 'Nhà đẹp đón Tết' + (e.hang && e.hang <= 3 ? ' (hạng ' + e.hang + ')' : '') }[e.loai] || 'Thi đua đón Tết';
    return { hinh: e.tt || 'tet-hongbao', chu: '🏆 Quà thi đua <b>' + ten + '</b>: +' + (e.xu || 0) + ' xu' + (e.tt && S.cat.TT[e.tt] ? ' + ' + esc(S.cat.TT[e.tt].vn) : '') };
  };

  /* ---------------- thi tran: cay dao lang + mam co ---------------- */
  function veThiTran(r) {
    var tt = $('#ntThiTran'), q = $('#ntTtQuang');
    function bo() { var a = $('#tdTt'); if (a) a.remove(); var b = $('#tdQuang'); if (b) b.remove(); }
    if (!tt || !mua() || !r || !r.lop || !r.lopId) return bo();
    var lop = r.lopId, cuaEm = !!r.cuaEm;
    var dung = function (lg, mm) {
      if (!lg || !lg.mua || !lg.cay) return bo();
      var c = cat(), el = $('#tdTt');
      if (!el) {
        el = document.createElement('section');
        el.id = 'tdTt'; el.className = 'td-tt';
        el.setAttribute('aria-label', 'Cây đào làng — thi đua đón Tết');
        tt.insertBefore(el, $('#ntTtLuoi'));
        el.addEventListener('click', function (e) {
          var b = e.target.closest('[data-td-mo]');
          if (b) { moThiDua(b.getAttribute('data-td-mo')); return; }
          var o = e.target.closest('[data-td-o]');
          if (o && el._cay) { var x = el._cay.ds[+o.getAttribute('data-td-o')], m = x && c.TREO[x.k]; if (m) { N.doc(m.zh); N.bao('🌸 ' + (x.em ? 'Em' : tenNgan(x.ten)) + ' đã treo ' + m.vn.toLowerCase() + ' ' + m.zh); } return; }
          if (e.target.closest('.td-cay') && cuaEm) moThiDua('lang');
        });
      }
      el._cay = lg.cay;
      var x = (lg.ds || []).filter(function (y) { return y.id === lop; })[0];
      el.innerHTML = htmlCay(lg.cay, c, false) + '<div class="td-tt-chu"><b>🌸 Cây đào làng <span lang="zh">桃花树</span></b>' +
        '<small>' + lg.cay.n + ' món · ' + esc(c.MOC_HOA[lg.cay.cap].vn) + (x ? ' · hạng ' + x.hang + ' · ' + x.diem.toLocaleString('vi-VN') + ' điểm' + (x.thang ? ' 👑' : '') : '') + '</small>' +
        (mm && mm.mam ? '<small>🍲 Mâm cỗ: ' + mm.mam.n + '/' + mm.mam.muc + ' món' + (mm.mam.xong ? ' ✔' : '') + '</small>' : '') +
        (cuaEm ? '<span class="td-tt-nut">' + (lg.dua ? '<button type="button" class="nt-nut nt-nut-nho nt-nut-vang" data-td-mo="lang">' + (lg.cay.em && lg.cay.em.mien ? '🧧 Treo miễn phí' : '🌸 Treo đồ') + '</button>' : '') +
          '<button type="button" class="nt-nut nt-nut-nho" data-td-mo="mam">🍲 Mâm cỗ</button><button type="button" class="nt-nut nt-nut-nho" data-td-mo="lang">🏆 Thi đua</button></span>' : '') + '</div>';
      ganChung(el);
      // 除夕 → mung 3, lop du mon: mam co giua quang truong
      var bq = $('#tdQuang');
      if (cuaEm && mm && mm.mam && mm.mam.yen && q) {
        if (!bq) {
          bq = document.createElement('button');
          bq.type = 'button'; bq.id = 'tdQuang'; bq.className = 'td-quang';
          bq.innerHTML = img(c.K.BAN) + '<b lang="zh">年夜饭</b>';
          bq.addEventListener('click', function () { N.doc('团团圆圆，新年快乐！'); moThiDua('mam'); });
          var lon = q.querySelector('img.lon');
          q.insertBefore(bq, lon ? lon.nextSibling : null); // canh cong chinh giua quang truong
        }
      } else if (bq) bq.remove();
    };
    var key = lop + (cuaEm ? ':em' : '');
    if (D.tt && D.ttLop === key && Date.now() - D.ttLuc < 20000) return dung(D.tt.lg, D.tt.mm);
    Promise.all([N.goi('/api/farm/tet/td/lang' + (cuaEm ? '' : '?lop=' + encodeURIComponent(lop))), cuaEm ? N.goi('/api/farm/tet/td/tt') : Promise.resolve(null)]).then(function (kq) {
      D.tt = { lg: kq[0], mm: kq[1] }; D.ttLop = key; D.ttLuc = Date.now();
      if (!$('#ntThiTran').hidden) dung(kq[0], kq[1]);
    }, function () { /* bo qua: thi tran van hien binh thuong */ });
  }
  N.sauTt.push(veThiTran);

  /* ---------------- nut: ⋯ Thêm + thanh tham ban ---------------- */
  function nutThem() {
    var luoi = $('#ntThemLuoi');
    if (!luoi) return;
    var b = $('#ntThemTetTd'), on = mua();
    if (!on) { if (b) b.hidden = true; return; }
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.className = 'nt-them-o td-them'; b.id = 'ntThemTetTd'; b.setAttribute('data-mo', 'tet-thidua');
      b.innerHTML = '<span class="nt-them-emo" aria-hidden="true">🏆</span><span class="nt-muc-chu"><b>Thi đua đón Tết <span lang="zh">比赛</span></b><small id="tdThemPhu"></small></span><i class="nt-cham" id="tdThemCham" hidden></i>';
      var sau = $('#ntThemTet');
      luoi.insertBefore(b, sau ? sau.nextSibling : null);
      b.addEventListener('click', function (e) { e.stopPropagation(); moThiDua('lang'); });
    }
    b.hidden = false;
    var k = kt() || {}, de = k.de || {}, phu = $('#tdThemPhu'), cham = $('#tdThemCham');
    if (phu) phu.textContent = de.moi ? 'có dê con mới lạc đường — tìm ngay!' : de.con ? de.con + ' chú dê đang nấp · làng Tết, mâm cỗ, nhà đẹp' : 'làng Tết, mâm cỗ, nhà đẹp, tìm dê, chúc Tết';
    if (cham) cham.hidden = !(de.moi || de.con > 0);
  }
  function veNutTham() {
    var hang = $('#ntTham .nt-tham-trai');
    if (!hang) return;
    var on = mua() && !!S.tham, b = $('#tdThamNut');
    if (!b && on) {
      b = document.createElement('button');
      b.type = 'button'; b.id = 'tdThamNut'; b.className = 'nt-cu nt-tc td-tham-nut';
      b.innerHTML = '<span class="nt-tc-ic" aria-hidden="true">🧧</span><span class="nt-tc-chu">Chúc Tết</span>';
      b.addEventListener('click', function () { if (S.tham) { C.kq = null; D.chuc = null; N.moBang('tet-thidua', 'chuc'); } });
      hang.insertBefore(b, hang.firstChild);
    }
    if (b) b.hidden = !on;
  }
  N.sau.push(function () {
    if (!S.st || !S.st.kt) return;
    nutThem();
    kiemTham();
  });
  if (S.st) { nutThem(); kiemTham(); }
})();
