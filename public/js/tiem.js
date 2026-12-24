/* Tiệm nhỏ bến sông 河边小店 (/tiem)
   Một ngày: 🌅 chợ nổi (học từ mới → gọi đúng tên mới mua được → phiếu nhập) → ☀️ mở cửa bán (khách nói tiếng Trung, em lấy đúng món,
   đúng số lượng, tính tiền, trả lại tiền) → 🌙 đóng cửa (sổ ngày, đèn hoa đăng, sửa sang tiệm).
   · Từ mới luôn được DẠY trước (hình, pinyin, nghĩa, lượng từ) rồi mới hỏi. Câu hỏi và lời khách không kèm pinyin; bấm 💡 mới hiện.
   · Từ nào em đã quen thì nhãn chữ Hán trên kệ tự ẩn — phải nhớ hình với chữ.
   · Khách không bao giờ bỏ đi: chậm hay sai chỉ bớt điểm hài lòng, không bắt chơi lại.
   Lưu: máy này (localStorage) + tài khoản (/api/tiem). Sao: SaoGame (trần ngày chung của trò chơi). */
(function () {
  'use strict';
  var T = window.TiemHang, VE = window.TiemVe, CANH = window.TiemCanh;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var MAN = $('#tbMan'), HOP = $('#tbHop'), BAO = $('#tbBao'), SO = $('#tbSo');
  var G = null;          // tien do (luu)
  var S = { ten: '', man: '', hoc: null, nhap: null, khach: null, ngheThoi: false, lan: 0, ban: false, hen: null, dangLuu: false, loiLuu: false };

  /* ───────── tiện ích ───────── */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rd(n) { return Math.floor(Math.random() * n); }
  function chon(a) { return a[rd(a.length)]; }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function zh(s, lop) { return '<span lang="zh-CN" class="zh' + (lop ? ' ' + lop : '') + '">' + s + '</span>'; }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function doc1(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ghi1(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bo nho day / che do rieng tu */ } }
  var baoHen = null;
  function bao(html, ms) {
    BAO.innerHTML = html; BAO.hidden = false; BAO.classList.remove('is-ra'); void BAO.offsetWidth; BAO.classList.add('is-ra');
    clearTimeout(baoHen); baoHen = setTimeout(function () { BAO.hidden = true; }, ms || 2600);
  }

  /* ───────── âm thanh ───────── */
  var AC = null, tieng = doc1('hyv_tiem_tieng') !== '0';
  function not(f, t0, d, kieu, to) {
    if (!tieng) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (t0 || 0);
      o.type = kieu || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to || 0.12, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.03);
    } catch (e) { /* may khong co am thanh */ }
  }
  // Tieng lach cach (ngan keo may tinh tien): mot nhum on trang loc dai
  function lach(t0, d, f, to) {
    if (!tieng || !AC) return;
    try {
      var n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), x = b.getChannelData(0), i;
      for (i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      var s = AC.createBufferSource(), l = AC.createBiquadFilter(), g = AC.createGain();
      s.buffer = b; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = 1.1; g.gain.value = to;
      s.connect(l); l.connect(g); g.connect(AC.destination); s.start(AC.currentTime + t0);
    } catch (e) { /* bo qua */ }
  }
  // THU TIEN: ngan keo bat ra -> chuong "ting" -> xu roi loang xoang (ban cang nhieu tien, xu cang nhieu: 3–9 dong)
  function thuTien(so) {
    not(170, 0, 0.09, 'triangle', 0.16); lach(0, 0.07, 1700, 0.5); lach(0.07, 0.05, 2600, 0.35);
    [[2093, 0.13, 0.75], [4186, 0.05, 0.5], [5630, 0.035, 0.35]].forEach(function (p) { not(p[0], 0.12, p[2], 'sine', p[1]); });
    var n = Math.min(9, 3 + Math.floor(Math.sqrt(so || 1))), t = 0.3, i;
    for (i = 0; i < n; i++) {
      var f = 2900 + Math.random() * 1500, to = 0.075 * (1 - i / (n * 1.6));
      not(f, t, 0.16, 'sine', to); not(f * 1.51, t, 0.11, 'sine', to * 0.7); not(f * 2.13, t, 0.06, 'sine', to * 0.4);
      t += 0.045 + Math.random() * 0.05;
    }
  }
  var kinh = {
    tien: thuTien,
    cham: function () { not(660, 0, 0.09, 'triangle', 0.07); },
    dung: function () { not(784, 0, 0.16); not(1175, 0.09, 0.28); },
    sai: function () { not(247, 0, 0.2, 'triangle', 0.11); not(196, 0.12, 0.28, 'triangle', 0.1); },
    // mot dong xu "ting": tra loi dung duoc diem, mua do trang tri
    xu: function () { not(1976, 0, 0.1, 'triangle', 0.13); not(2637, 0.08, 0.5, 'triangle', 0.14); not(3980, 0.08, 0.28, 'sine', 0.05); },
    chuong: function () { not(1319, 0, 0.5, 'sine', 0.08); not(1760, 0.1, 0.7, 'sine', 0.06); },
    vui: function () { [523, 659, 784, 1047].forEach(function (f, i) { not(f, i * 0.11, 0.34, 'triangle', 0.1); }); }
  };
  // May co doc duoc tieng Trung khong (giong may hoac giong may chu). Chua biet -> coi nhu khong, de khong ra cau nghe ma em khong nghe thay.
  function coGiong() {
    if (window.DocZh && DocZh.bat && DocZh.bat()) return true;
    try { return (speechSynthesis.getVoices() || []).some(function (v) { var l = String(v.lang || '').toLowerCase().replace('_', '-'); return /^(zh|cmn)/.test(l) && !/^zh-hk/.test(l); }); } catch (e) { return false; }
  }
  if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { /* bo qua */ } }
  function noi(t, m) { if (tieng && window.DocZh) DocZh.doc(t, { m: m || 'cau' }); }

  /* ───────── tiến độ ───────── */
  function moi() { return { v: 1, lan: 0, bac: 0, ngay: 1, tien: 60, cap: 0, pha: 'sang', tu: {}, kho: {}, do: [], ke: [], tong: { khach: 0, lai: 0, tot: 0 }, ca: null }; }
  function caMoi() { return { xong: 0, tong: 0, thu: 0, von: 0, thuong: 0, sao: 0, moi: [], dung: [], sai: [] }; }
  function k(ma) { return G.tu[ma] ? G.tu[ma][0] : 0; }
  function soThuoc() { return Object.keys(G.tu).filter(function (m) { return k(m) >= T.THUOC; }).length; }
  function coDo(ma) { return G.do.indexOf(ma) >= 0; }
  // dung = true: nho them 1 nac (moi tu toi da 1 nac o cho + 1 nac luc ban moi ngay); sai: lui 1 nac
  function nho(ma, dung, o) {
    var t = G.tu[ma] || (G.tu[ma] = [0, G.ngay, 0]), khoa = o + ma;
    t[1] = G.ngay;
    if (dung) {
      if (!S.daNho) S.daNho = {};
      if (S.daNho.ng !== G.ngay) S.daNho = { ng: G.ngay };
      if (!S.daNho[khoa]) { S.daNho[khoa] = 1; t[0] = Math.min(T.KMAX, t[0] + 1); }
      if (G.ca && G.ca.dung.indexOf(ma) < 0) G.ca.dung.push(ma);
    } else { t[0] = Math.max(0, t[0] - 1); t[2]++; if (G.ca && G.ca.sai.indexOf(ma) < 0) G.ca.sai.push(ma); }
    // Lich on cua trang chu (nho-tu.js): tu nay da co trong lich on thi sai lui hop / dung len hop nhu cac tro khac
    var h = T.THEO[ma];
    if (h && window.NhoTu) { try { NhoTu.ghi({ zh: h.zh, py: h.py, vn: h.vn }, !!dung); } catch (e) { /* bo qua */ } }
  }
  function khoaMay() { var a = auth(); return 'hyv_tiem' + (a ? '_' + ((a.user && a.user.id) || 'tk') : ''); }
  function luuMay() { ghi1(khoaMay(), JSON.stringify({ d: G, lan: S.lan, ban: S.ban })); }
  function luu(ngay) {
    if (!G || !G.cap) return;
    S.ban = true; luuMay();
    if (!auth()) return;
    clearTimeout(S.hen);
    if (ngay) gui(); else S.hen = setTimeout(gui, 6000);
  }
  function goi(duong, than) {
    var a = auth(), o = { headers: {} };
    if (a) o.headers.Authorization = 'Bearer ' + a.token;
    if (than) { o.method = 'POST'; o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(than); o.keepalive = true; }
    return fetch('/api/tiem' + duong, o).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ma: r.status, d: d }; }); });
  }
  function gui() {
    if (S.dangLuu || !auth()) return;
    S.dangLuu = true; S.ban = false;
    goi('/luu', { d: G, lan: S.lan }).then(function (r) {
      S.dangLuu = false;
      if (r.ma === 200) { S.lan = r.d.lan; S.loiLuu = false; luuMay(); if (S.ban) luu(); return; }
      if (r.ma === 409 && r.d.d) { // tiem dang mo o may khac va da di xa hon: dung ban do
        G = r.d.d; S.lan = G.lan; S.ban = false; luuMay(); dongHop(); vao();
        bao('Tiệm của em vừa được mở ở máy khác — đã lấy tiến độ mới nhất.', 4200); return;
      }
      S.ban = true; luuMay();
      if (r.ma === 401 && !S.loiLuu) { S.loiLuu = true; bao('Phiên đăng nhập đã hết hạn — em đăng nhập lại để lưu tiệm nhé.', 4200); }
    }).catch(function () { S.dangLuu = false; S.ban = true; luuMay(); clearTimeout(S.hen); S.hen = setTimeout(gui, 15000); });
  }
  window.addEventListener('pagehide', function () { if (S.ban) gui(); });

  function tai() {
    var may = null, khach = null;
    try { may = JSON.parse(doc1(khoaMay()) || 'null'); } catch (e) { may = null; }
    if (!auth()) { G = (may && may.d) || moi(); bia(); return; }
    try { khach = JSON.parse(doc1('hyv_tiem') || 'null'); } catch (e) { khach = null; }
    goi('').then(function (r) {
      if (r.ma !== 200) throw new Error('loi');
      S.ten = r.d.ten || '';
      var sv = r.d.d;
      if (sv) {
        S.lan = sv.lan;
        // May nay con phan chua gui va van cung goc voi may chu -> dung ban o may
        if (may && may.ban && may.lan === sv.lan && may.d) { G = may.d; S.ban = true; gui(); } else G = sv;
      } else if (may && may.d && may.d.cap) { G = may.d; luu(true); } else if (khach && khach.d && khach.d.cap) { // choi thu luc chua dang nhap -> mang theo
        G = khach.d; try { localStorage.removeItem('hyv_tiem'); } catch (e) { /* bo qua */ } luu(true);
      } else G = moi();
      bia();
    }).catch(function () {
      G = (may && may.d) || moi(); S.lan = may ? may.lan || 0 : 0; bia();
      bao('Chưa nối được máy chủ — em cứ chơi, tiến độ lưu tạm trên máy này.', 4000);
    });
  }

  /* ───────── thanh trên ───────── */
  function gio(g) { document.body.setAttribute('data-gio', g); }
  function hud() {
    if (!G || !G.cap || S.man === 'bia') { SO.hidden = true; return; }
    SO.hidden = false;
    SO.innerHTML = '<span class="tb-chip is-tien" title="Tiền của tiệm"><i aria-hidden="true">¥</i><b id="tbTien">' + G.tien.toLocaleString('vi-VN') + '</b></span>' +
      '<span class="tb-chip" title="Ngày ' + G.ngay + '">' + zh('第' + T.so(Math.min(999, G.ngay)) + '天') + '</span>' +
      '<span class="tb-chip" title="Số từ đã thuộc">' + '<b>' + soThuoc() + '</b> từ<small> thuộc</small></span>';
  }
  // Ve lai cung mot man (vd. dat them mon len khay): giu cho dang cuon va nut dang chon
  function ve(man, html) {
    var cu = S.man === man, y = window.scrollY, f = document.activeElement, kf = cu && f && MAN.contains(f) ? [f.getAttribute('data-k'), f.getAttribute('data-v')] : null;
    S.man = man; document.body.setAttribute('data-man', man); MAN.innerHTML = html; hud();
    window.scrollTo(0, cu && man === 'ban' ? y : 0);
    if (kf && kf[0]) { var n = Array.prototype.filter.call(MAN.querySelectorAll('[data-k="' + kf[0] + '"]'), function (b) { return b.getAttribute('data-v') === kf[1] && !b.disabled; })[0]; if (n) n.focus({ preventScroll: true }); }
  }

  /* ───────── bìa ───────── */
  var CAP = [null, { ten: 'HSK 1', mo: 'Mới học — mỗi ngày 3 món mới' }, { ten: 'HSK 2', mo: 'Đã có vốn từ — mỗi ngày 4 món mới' }, { ten: 'HSK 3 trở lên', mo: 'Đi nhanh — mỗi ngày 6 món mới' }];
  function bia() {
    gio('sang');
    var a = auth(), tiep = !!G.cap;
    ve('bia', '<section class="tb-bia"><div class="tb-bien"><span class="tb-bien-nho">喜汉</span>' + zh('河边小店') + '</div>' +
      '<h1>Tiệm nhỏ bến sông</h1><div class="tb-bia-hinh">' + VE.dauDau(2) + '</div>' +
      (tiep ? '<p class="tb-bia-loi">' + (S.ten ? 'Chào ' + esc(tenGoi(S.ten)) + '! ' : '') + 'Đậu Đậu đang đợi em ở <b>ngày ' + G.ngay + '</b> — ' + T.BAC[G.bac].vn.toLowerCase() + ', đã thuộc <b>' + soThuoc() + '/' + T.H.length + '</b> từ.</p>' +
        '<button type="button" class="tb-nut is-chinh is-to" data-k="vao">Vào tiệm</button>'
        : '<p class="tb-bia-loi">Sáng ra chợ nổi nhập hàng, ngày bán cho khách bằng tiếng Trung, tối thả đèn hoa đăng. Em đang học tới đâu?</p>' +
        '<div class="tb-cap">' + [1, 2, 3].map(function (c) { return '<button type="button" class="tb-capnut" data-k="cap" data-v="' + c + '"><b>' + CAP[c].ten + '</b><span>' + CAP[c].mo + '</span></button>'; }).join('') + '</div>') +
      (a ? '' : '<p class="tb-bia-phu"><a href="/?ve=%2Ftiem#dang-nhap">Đăng nhập</a> để giữ tiệm trên mọi máy và nhận sao.</p>') + '</section>');
  }
  function tenGoi(t) { var a = String(t).trim().split(/\s+/); return a[a.length - 1]; }
  function vao() {
    if (!G.cap) return bia();
    if (G.pha === 'ngay' && G.ca && G.ke.length) return moCua(true);
    if (G.pha === 'toi' && G.ca) return toi();
    sang();
  }

  /* ───────── 🌅 chợ nổi ───────── */
  function choMo() { return T.H.filter(function (h) { return h.d <= G.bac && !G.tu[h.ma]; }); }
  function daGap() { return T.H.filter(function (h) { return G.tu[h.ma]; }); }
  function sang() {
    gio('sang'); G.pha = 'sang';
    if (window.NhoTu) NhoTu.batDauVan();
    if (!G.ca) G.ca = caMoi();
    var n = (Object.keys(G.tu).length ? [0, 3, 4, 6] : [0, 4, 5, 6])[G.cap];
    var dsMoi = choMo().slice(0, n);
    // on lai: tu nho kem nhat / lau chua gap nhat
    var cu = daGap().sort(function (a, b) { return k(a.ma) - k(b.ma) || G.tu[a.ma][1] - G.tu[b.ma][1] || Math.random() - 0.5; }).slice(0, dsMoi.length ? 3 : 6);
    S.hoc = { moi: dsMoi, i: 0, hoi: null, cu: cu, dung: 0 };
    if (dsMoi.length) theMoi(); else batHoi();
  }
  function khungCho(trong, buoc) {
    return '<section class="tb-cho-noi"><div class="tb-lai">' + VE.thu('vit', '#4a78b5', S.hoc && S.hoc.mat != null ? S.hoc.mat : 2) + '<span class="tb-lai-ten">' + zh('鸭大叔') + ' Bác Vịt</span></div>' +
      '<div class="tb-tam"><header class="tb-tam-dau">' + zh('早市') + '<span>Chợ nổi sáng sớm</span><em>' + buoc + '</em></header>' + trong + '</div></section>';
  }
  function pyMot(lt) { return (/[àèìòùǜ]/.test(lt) ? 'yí ' : 'yì ') + lt; }
  function theMoi() {
    var H = S.hoc, h = H.moi[H.i];
    ve('cho', khungCho('<div class="tb-themoi"><div class="tb-themoi-hinh">' + VE.hang(h.ma) + '</div><div class="tb-themoi-chu">' +
      '<button type="button" class="tb-tu" data-k="noi" data-v="' + h.zh + '" aria-label="Nghe từ này">' + zh(h.zh) + '<i aria-hidden="true">🔊</i></button>' +
      '<p class="tb-py">' + h.py + '</p><p class="tb-nghia">' + h.vn + '</p>' +
      '<button type="button" class="tb-cum" data-k="noi" data-v="一' + h.lt + h.zh + '"><span>Đếm bằng ' + zh(h.lt) + '</span>' + zh('一<u>' + h.lt + '</u>' + h.zh) + '<small>' + pyMot(h.ltpy) + ' ' + h.py + '</small></button></div></div>' +
      '<footer class="tb-tam-chan"><span class="tb-cham">' + H.moi.map(function (x, i) { return '<i class="' + (i < H.i ? 'is-qua' : i === H.i ? 'is-nay' : '') + '"></i>'; }).join('') + '</span><button type="button" class="tb-nut is-chinh" data-k="tiepMoi">' + (H.i < H.moi.length - 1 ? 'Món tiếp theo' : 'Hỏi mua thôi!') + '</button></footer>', 'Hàng mới ' + (H.i + 1) + '/' + H.moi.length));
    noi(h.zh, 'tu');
  }
  // Luong tu khong duoc lam dap an nhieu vi cung dung duoc voi mon do
  var LT_TRANH = { mianbao: '条', shui: '杯', niunai: '杯', mifan: '杯', tang2: '杯', qiaokeli: '条杯', hua: '把', bi: '把', xiangjiao: '把', kuaizi: '把', tang: '把条', ditu: '本', baozhi: '张', kuzi: '件', qunzi: '件', yagao: '条', maojin: '张', shu: '', yuebing: '' };
  var LT_NHIEU = ['本', '件', '双', '张', '把', '条', '杯'];
  function hoiMoi(h, laMoi) {
    var loai = ['chu', 'hinh'];
    if (tieng && coGiong()) loai.push('nghe');
    if (!laMoi && k(h.ma) >= 1) loai.push('lt', 'lt');
    var l = chon(loai), khac;
    if (l === 'lt') {
      khac = tron(LT_NHIEU.filter(function (x) { return x !== h.lt && (LT_TRANH[h.ma] || '').indexOf(x) < 0; })).slice(0, 3);
      return { h: h, l: l, ds: tron(khac.concat(h.lt)), dung: h.lt };
    }
    // dap an nhieu: uu tien mon em da gap (ca mon moi hom nay), thieu thi lay mon cung dot
    var gap = T.H.filter(function (x) { return x.ma !== h.ma && (G.tu[x.ma] || S.hoc.moi.indexOf(x) >= 0); });
    khac = tron(gap).slice(0, 3);
    if (khac.length < 3) khac = khac.concat(tron(T.H.filter(function (x) { return x.ma !== h.ma && x.d <= G.bac && khac.indexOf(x) < 0; })).slice(0, 3 - khac.length));
    return { h: h, l: l, ds: tron(khac.concat(h)), dung: h };
  }
  function batHoi() {
    var H = S.hoc;
    H.hang = tron(H.moi.map(function (h) { return { h: h, moi: true }; })).concat(tron(H.cu.map(function (h) { return { h: h, moi: false }; })));
    H.tongHoi = H.hang.length; H.mua = [];
    if (!H.tongHoi) return phieu();
    cauHoi();
  }
  function cauHoi() {
    var H = S.hoc, x = H.hang[0];
    H.hoi = hoiMoi(x.h, x.moi); H.hoi.lanDau = !x.lai; H.mat = 1;
    veHoi();
    if (H.hoi.l === 'nghe') setTimeout(function () { noi(x.h.zh, 'tu'); }, 250);
  }
  function veHoi(kq) {
    var H = S.hoc, q = H.hoi, h = q.h, de, hinhDa = q.l === 'hinh' || q.l === 'nghe';
    if (q.l === 'chu') de = '<div class="tb-de-hinh">' + VE.hang(h.ma) + '</div><p class="tb-de">' + zh('这是什么？') + '<small>Gọi đúng tên mới mua được</small></p>';
    else if (q.l === 'hinh') de = '<p class="tb-de is-to">' + zh(h.zh) + '<small>' + zh('是哪个？') + ' Chọn đúng món</small></p>';
    else if (q.l === 'nghe') de = '<button type="button" class="tb-loa" data-k="noi" data-v="' + h.zh + '" aria-label="Nghe lại">🔊</button><p class="tb-de">' + zh('听一听，是哪个？') + '<small>Nghe rồi chọn đúng món</small></p>';
    else de = '<div class="tb-de-hinh">' + VE.hang(h.ma) + '</div><p class="tb-de">' + zh('一（<u class="tb-trong">' + (kq ? h.lt : '　') + '</u>）' + h.zh) + '<small>Chọn lượng từ</small></p>';
    var nut = q.ds.map(function (x, i) {
      var laDung = x === q.dung, lop = kq ? (laDung ? ' is-dung' : i === kq.i ? ' is-sai' : ' is-mo') : '';
      return '<button type="button" class="tb-chon' + (hinhDa ? ' is-hinh' : '') + lop + '" data-k="tra" data-v="' + i + '"' + (kq ? ' disabled' : '') + (hinhDa ? ' aria-label="Món ' + (i + 1) + '"' : '') + '>' +
        (hinhDa ? VE.hang(x.ma) : zh(q.l === 'lt' ? x : x.zh)) + '</button>';
    }).join('');
    var chan = kq && !kq.dung ? '<div class="tb-giai"><p>' + zh(q.l === 'lt' ? '一' + h.lt + h.zh : h.zh) + ' <b>' + (q.l === 'lt' ? pyMot(h.ltpy) + ' ' : '') + h.py + '</b> · ' + h.vn + '</p><button type="button" class="tb-nut is-chinh" data-k="tiepHoi">Em nhớ rồi</button></div>' : '';
    ve('cho', khungCho('<div class="tb-hoi">' + de + '<div class="tb-chon4">' + nut + '</div>' + chan + '</div>', 'Đã mua ' + H.mua.length + '/' + H.tongHoi));
  }
  function traLoi(i) {
    var H = S.hoc, q = H.hoi; if (!q || q.xong) return;
    var dung = q.ds[i] === q.dung; q.xong = true;
    nho(q.h.ma, dung, 'c');
    if (dung) {
      kinh.xu(); H.mat = 2; H.mua.push(q.h.ma); if (window.SaoGame) SaoGame.dung();
      if (q.l !== 'nghe') noi(q.l === 'lt' ? '一' + q.h.lt + q.h.zh : q.h.zh, 'tu');
      veHoi({ i: i, dung: true }); setTimeout(function () { if (S.hoc === H && H.hoi === q) tiepHoi(true); }, 900);
    } else {
      kinh.sai(); H.mat = 0; if (window.SaoGame) SaoGame.sai(); veHoi({ i: i, dung: false });
      setTimeout(function () { noi(q.h.zh, 'tu'); }, 500);
    }
  }
  function tiepHoi(dung) {
    var H = S.hoc, x = H.hang.shift();
    if (!dung) { x.lai = (x.lai || 0) + 1; H.hang.push(x); } // sai thi bac Vit hoi lai cuoi hang
    H.moi.forEach(function (h) { if (!G.tu[h.ma]) G.tu[h.ma] = [0, G.ngay, 0]; });
    if (H.hang.length) cauHoi(); else { G.ca.moi = H.moi.map(function (h) { return h.ma; }); H.mat = 2; kinh.vui(); phieu(); }
  }

  /* ───────── phiếu nhập ───────── */
  function giaNhap(h) { return coDo('duilian') ? Math.max(1, Math.round(h.v * 0.9)) : h.v; }
  function nenCo(h) { return h.v >= 25 ? 2 : h.v >= 10 ? 3 : 5; }
  function phieu() {
    var o = T.BAC[G.bac].o;
    // ke: mon moi hom nay truoc, roi tu nho kem, roi mon dang con hang
    var moiNay = (G.ca && G.ca.moi) || [];
    var ds = daGap().sort(function (a, b) { return (moiNay.indexOf(b.ma) >= 0) - (moiNay.indexOf(a.ma) >= 0) || k(a.ma) - k(b.ma) || (G.kho[b.ma] || 0) - (G.kho[a.ma] || 0) || Math.random() - 0.5; });
    // khong de tien ket vao mon dat: mon dat chi lay khi con du tien cho cac mon khac
    if (G.tien < 12 && !Object.keys(G.kho).some(function (m) { return G.kho[m] > 1; })) { G.tien += 30; bao('Bác Vịt thấy tiệm cạn vốn nên cho em vay ¥30.', 3600); }
    var N = { ke: [], them: {} }, con = G.tien;
    ds.forEach(function (h) {
      if (N.ke.length >= o) return;
      var can = Math.max(0, nenCo(h) - (G.kho[h.ma] || 0)), g = giaNhap(h), mua = Math.min(can, Math.floor(con / g));
      if (!mua && !(G.kho[h.ma] > 0)) return;
      if (h.v >= 25 && g * mua > con * 0.5) { mua = Math.min(mua, 1); if (g > con * 0.6 && !(G.kho[h.ma] > 0)) return; }
      N.ke.push(h.ma); if (mua) N.them[h.ma] = mua; con -= g * mua;
    });
    S.nhap = N; vePhieu();
  }
  function tongNhap() { return Object.keys(S.nhap.them).reduce(function (s, m) { return s + giaNhap(T.THEO[m]) * S.nhap.them[m]; }, 0); }
  function vePhieu() {
    var N = S.nhap, o = T.BAC[G.bac].o, tong = tongNhap(), ds = daGap();
    var dong = N.ke.map(function (m) {
      var h = T.THEO[m], co = G.kho[m] || 0, t = N.them[m] || 0;
      return '<li class="tb-dong"><span class="tb-dong-hinh">' + VE.hang(m) + '</span><span class="tb-dong-ten">' + zh(h.zh) + '<small>nhập ¥' + giaNhap(h) + ' · bán ¥' + h.b + '</small></span>' +
        '<span class="tb-dem"><button type="button" data-k="bot" data-v="' + m + '" aria-label="Bớt ' + h.zh + '"' + (t ? '' : ' disabled') + '>−</button><b>' + (co + t) + '</b><button type="button" data-k="them" data-v="' + m + '" aria-label="Thêm ' + h.zh + '"' + (tong + giaNhap(h) > G.tien || co + t >= 12 ? ' disabled' : '') + '>+</button></span>' +
        '<button type="button" class="tb-bo" data-k="boKe" data-v="' + m + '" aria-label="Cất ' + h.zh + ' khỏi kệ">✕</button></li>';
    }).join('');
    var ngoai = ds.filter(function (h) { return N.ke.indexOf(h.ma) < 0; });
    ve('phieu', khungCho('<div class="tb-phieu"><p class="tb-phieu-loi">Kệ tiệm có <b>' + o + '</b> chỗ. Đậu Đậu đã xếp sẵn, em chỉnh lại nếu muốn.</p><ul class="tb-ds">' + dong + '</ul>' +
      (ngoai.length ? '<div class="tb-ngoai"><p>Món khác em đã biết' + (N.ke.length >= o ? ' (bỏ bớt một món trên kệ để đổi)' : '') + '</p><div>' + ngoai.map(function (h) { return '<button type="button" data-k="themKe" data-v="' + h.ma + '"' + (N.ke.length >= o ? ' disabled' : '') + '>' + VE.hang(h.ma) + zh(h.zh) + '</button>'; }).join('') + '</div></div>' : '') +
      '</div><footer class="tb-tam-chan is-tong"><p>' + zh('一共') + ' <b>¥' + tong + '</b><small>còn lại ¥' + (G.tien - tong) + '</small></p><button type="button" class="tb-nut is-chinh" data-k="moCua"' + (N.ke.some(function (m) { return (G.kho[m] || 0) + (N.them[m] || 0) > 0; }) ? '' : ' disabled') + '>Chở về, mở cửa</button></footer>', 'Phiếu nhập hàng'));
  }

  /* ───────── ☀️ bán hàng ───────── */
  function moCua(tiep) {
    if (!tiep) {
      var tong = tongNhap();
      G.tien -= tong; G.ca.von = tong; G.ke = S.nhap.ke.slice();
      Object.keys(S.nhap.them).forEach(function (m) { G.kho[m] = Math.min(99, (G.kho[m] || 0) + S.nhap.them[m]); });
      G.ca.tong = T.BAC[G.bac].khach + (coDo('denglong') ? 1 : 0) + (coDo('yugang') ? 1 : 0);
      G.pha = 'ngay'; luu(true); kinh.chuong();
    }
    S.hoc = S.nhap = null; gio('ngay');
    if (window.SaoGame) SaoGame.batDauVan();
    S.hangCho = []; for (var i = 0; i < 4; i++) S.hangCho.push(khachMoi());
    S.khach = null; tiepKhach();
  }
  function khachMoi() {
    var truoc = (S.hangCho || []).slice(-2).map(function (x) { return x.loai; }), l;
    do { l = chon(VE.THU); } while (truoc.indexOf(l) >= 0);
    return { loai: l, ao: chon(VE.AO) };
  }
  function conHang() { return G.ke.filter(function (m) { return G.kho[m] > 0; }).map(function (m) { return T.THEO[m]; }); }
  // chon mon: tu nho kem duoc hoi nhieu hon
  function chonHang(ds, tru) {
    ds = ds.filter(function (h) { return h !== tru; });
    var w = ds.map(function (h) { return 6 - k(h.ma) + (G.ca.dung.indexOf(h.ma) < 0 ? 4 : 0); }), s = w.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * s;
    for (var i = 0; i < ds.length; i++) { r -= w[i]; if (r <= 0) return ds[i]; }
    return ds[ds.length - 1];
  }
  function cum(h, n) { return T.soLt(n) + h.lt + h.zh; }
  function cumPy(h, n) { return (n === 1 ? pyMot(h.ltpy) : ['', '', 'liǎng', 'sān'][n] + ' ' + h.ltpy) + ' ' + h.py; }
  function soLuong(h) { return h.b >= 20 ? 1 : 1 + rd(Math.min(3, G.kho[h.ma])); }
  function taoDon() {
    var co = conHang(), r = Math.random(), h, n, i, t;
    if (G.ngay >= 2 && r < 0.16) { // khach hoi co ban khong
      var het = daGap().filter(function (x) { return G.ke.indexOf(x.ma) < 0 || !(G.kho[x.ma] > 0); });
      var that = !het.length || Math.random() < 0.55;
      h = that ? chonHang(co) : chon(het);
      return { l: 'co', h: h, co: that, zh: '请问，有没有' + h.zh + '？', py: 'Qǐngwèn, yǒu méiyǒu ' + h.py + '?', vn: 'Cho hỏi, có ' + h.vn + ' không?' };
    }
    if (G.ngay >= 2 && r < 0.4) { // khach noi tinh huong
      t = tron(T.TINH).filter(function (x) { var m = x.m.filter(function (a) { return G.ke.indexOf(a) >= 0 && G.kho[a] > 0; }); return m.length && m.length < co.length && x !== S.tinhCu; })[0];
      if (t) { S.tinhCu = t; return { l: 'tinh', t: t, zh: t.zh, py: t.py, vn: t.vn }; }
    }
    h = chonHang(co); n = soLuong(h);
    if ((G.ngay >= 3 || G.bac >= 1) && r < 0.74 && co.length > 1) {
      var h2 = chonHang(co, h), n2 = soLuong(h2); i = rd(2);
      var can = {}; can[h.ma] = n; can[h2.ma] = n2;
      return { l: 'mua', can: can, zh: i ? '我要' + cum(h, n) + '和' + cum(h2, n2) + '。' : '我想买' + cum(h, n) + '，还要' + cum(h2, n2) + '。',
        py: i ? 'Wǒ yào ' + cumPy(h, n) + ' hé ' + cumPy(h2, n2) + '.' : 'Wǒ xiǎng mǎi ' + cumPy(h, n) + ', hái yào ' + cumPy(h2, n2) + '.',
        vn: 'Khách muốn mua ' + n + ' × ' + h.vn + ' và ' + n2 + ' × ' + h2.vn + '.' };
    }
    return donMot(h, n);
  }
  function donMot(h, n, mo) {
    var m = mo || chon([['我要', 'Wǒ yào '], ['我想买', 'Wǒ xiǎng mǎi '], ['你好，请给我', 'Nǐ hǎo, qǐng gěi wǒ ']]), can = {}; can[h.ma] = n;
    return { l: 'mua', can: can, zh: m[0] + cum(h, n) + '。', py: m[1] + cumPy(h, n) + '.', vn: 'Khách muốn mua ' + n + ' × ' + h.vn + '.' };
  }
  function tiepKhach() {
    if (G.ca.xong >= G.ca.tong || !conHang().length) return dongCua();
    var ng = S.hangCho.shift(); S.hangCho.push(khachMoi());
    S.khach = { ng: ng, don: taoDon(), gio: {}, buoc: 'lay', loi: 0, goi: false, batDau: Date.now(), hien: !S.ngheThoi, vui: 1 };
    if (S.khach.don.l === 'co') S.khach.buoc = 'hoi';
    S.khach.han = (G.ngay <= 2 ? 75 : 50) * 1000 * (coDo('fengling') ? 1.4 : 1);
    kinh.chuong(); veBan(true); noiKhach();
  }
  function noiKhach() { var K = S.khach; if (K) noi(K.noi || K.don.zh, 'cau'); }
  function diem(K) { return Math.max(1, 3 - K.loi - (K.goi ? 1 : 0) - (Date.now() - K.batDau > K.han ? 1 : 0)); }
  function tongTien(gioH) { return Object.keys(gioH).reduce(function (s, m) { return s + T.THEO[m].b * gioH[m]; }, 0); }

  function veKe() {
    var o = Math.max(T.BAC[G.bac].o, G.ke.length), K = S.khach, h = '';
    for (var i = 0; i < o; i++) {
      var m = G.ke[i];
      if (!m) { h += '<span class="tb-o is-trong"></span>'; continue; }
      var x = T.THEO[m], con = (G.kho[m] || 0) - (K && K.buoc === 'lay' ? K.gio[m] || 0 : 0), quen = k(m) >= 2 && !(K && K.goi);
      h += '<button type="button" class="tb-o' + (con > 0 ? '' : ' is-het') + (quen ? ' is-quen' : '') + '" data-k="lay" data-v="' + m + '"' + (con > 0 && K && K.buoc === 'lay' && !K.xong ? '' : ' disabled') + ' aria-label="' + (quen ? 'Món hàng ' + (i + 1) : x.zh) + ', giá ' + x.b + ' đồng, còn ' + con + '">' +
        '<span class="tb-o-hinh">' + VE.hang(m) + '</span><i class="tb-o-so">' + (con > 0 ? con : '0') + '</i><span class="tb-o-ten">' + (quen ? '<em aria-hidden="true">· · ·</em>' : zh(x.zh)) + '</span><b class="tb-o-gia">¥' + x.b + '</b></button>';
    }
    return h;
  }
  function tim(n) { return '<span class="tb-tim" aria-label="' + n + ' trên 3 điểm hài lòng">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= n ? 'is-co' : '') + '">❤</i>'; }).join('') + '</span>'; }
  function veBan(vaoMoi) {
    var K = S.khach, B = T.BAC[G.bac];
    var loi = K.noi || K.don.zh, giau = !K.hien && !K.goi && K.buoc !== 'xong';
    var hoiChu = { tinh: zh('一共多少钱？') + '<small>Đọc tổng tiền cho khách</small>', thoi: zh('找多少钱？') + '<small>Khách đưa ' + (K.dua ? '¥' + K.dua : '') + ', trả lại bao nhiêu?</small>', hoi: 'Tiệm mình có bán không?' }[K.buoc];
    var gioMa = Object.keys(K.gio), quay = '';
    var khay = gioMa.length ? gioMa.map(function (m) { var x = T.THEO[m]; return '<button type="button" class="tb-mon" data-k="tra1" data-v="' + m + '"' + (K.buoc === 'lay' ? '' : ' disabled') + ' aria-label="Bỏ bớt một ' + x.zh + '">' + VE.hang(m) + '<b>×' + K.gio[m] + '</b>' + (K.buoc === 'tinh' || K.buoc === 'thoi' ? '<small>¥' + x.b + '</small>' : '') + '</button>'; }).join('')
      : '<p class="tb-khay-rong">Chạm vào món trên kệ để đặt lên khay</p>';
    if (K.buoc === 'lay') quay = '<div class="tb-khay">' + khay + '</div><button type="button" class="tb-nut is-chinh tb-dua" data-k="dua"' + (gioMa.length ? '' : ' disabled') + '>' + zh('给您！') + '<small>Đưa hàng</small></button>';
    else if (K.buoc === 'hoi') quay = '<p class="tb-hoi-quay">' + hoiChu + '</p><div class="tb-tl is-2"><button type="button" class="tb-chon" data-k="co" data-v="1">' + zh('有！') + '</button><button type="button" class="tb-chon" data-k="co" data-v="0">' + zh('对不起，没有。') + '</button></div>';
    else if (K.buoc === 'xong') quay = '<div class="tb-xong">' + tim(K.diem) + '<p>' + (K.thu ? '<b>+¥' + K.thu + '</b>' : '') + (K.thuong ? '<span>thưởng ¥' + K.thuong + '</span>' : '') + (!K.thu ? '<span>Trả lời khách thật khéo</span>' : '') + '</p></div>';
    else quay = '<div class="tb-khay is-nho">' + khay + (K.buoc === 'thoi' ? '<span class="tb-tongda">' + zh('一共') + ' <b>¥' + K.tong + '</b></span>' : '') + '</div><p class="tb-hoi-quay">' + hoiChu + '</p><div class="tb-tl">' + K.ds.map(function (n, i) { return '<button type="button" class="tb-chon' + (K.hong && K.hong.indexOf(n) >= 0 ? ' is-sai' : '') + '" data-k="tien" data-v="' + n + '"' + (K.hong && K.hong.indexOf(n) >= 0 ? ' disabled' : '') + '>' + zh(T.tien(n)) + '</button>'; }).join('') + '</div>';
    var bay = G.do.filter(function (m) { return m !== 'denglong' && m !== 'fengling'; });
    ve('ban', '<section class="tb-ban' + (vaoMoi ? ' is-vao' : '') + '">' +
      '<div class="tb-khachvung"><div class="tb-xep" aria-hidden="true">' + S.hangCho.slice(0, Math.max(0, Math.min(3, G.ca.tong - G.ca.xong - 1))).map(function (x) { return '<span>' + VE.thu(x.loai, x.ao, 1) + '</span>'; }).join('') + '</div>' +
        '<div class="tb-khach">' + VE.thu(K.ng.loai, K.ng.ao, K.vui) + '</div>' +
        '<div class="tb-bong' + (K.buoc === 'xong' ? ' is-xong' : '') + '"><p class="tb-loi">' + (giau ? '<span class="tb-giau">👂 Nghe khách nói</span>' : zh(loi)) + '</p>' +
          (K.goi && K.buoc === 'lay' || K.goi && K.buoc === 'hoi' ? '<p class="tb-dich"><b>' + (K.don.py) + '</b><br>' + K.don.vn + '</p>' : '') + (K.che ? '<p class="tb-che">' + K.che + '</p>' : '') +
          (K.buoc === 'xong' ? '' : '<div class="tb-bong-nut"><button type="button" data-k="noiK" aria-label="Nghe khách nói lại">🔊 Nghe</button>' + (K.goi || (K.buoc !== 'lay' && K.buoc !== 'hoi') ? '' : '<button type="button" data-k="goi">💡 Gợi ý</button>') + '</div><span class="tb-doi" style="--han:' + Math.max(0, K.han - (Date.now() - K.batDau)) + 'ms;--con:' + Math.max(0, 1 - (Date.now() - K.batDau) / K.han).toFixed(3) + '"><i></i></span>') + '</div></div>' +
      '<div class="tb-ben" aria-hidden="true"></div><div class="tb-tiem is-bac' + G.bac + '"><div class="tb-mai" aria-hidden="true"><svg width="100%" height="46"><defs><pattern id="pNgoi" width="26" height="46" patternUnits="userSpaceOnUse"><rect width="26" height="46" fill="#4b5566"/><path d="M0 0V38M26 0V38" stroke="#2b1d3a" stroke-width="3"/><path d="M8 0V34" stroke="#6d7a8c" stroke-width="4"/><path d="M0 34A13 12 0 0 0 26 34" fill="#66748a" stroke="#2b1d3a" stroke-width="3"/><circle cx="13" cy="36" r="3.500" fill="#ffd98a"/></pattern></defs><rect width="100%" height="46" fill="url(#pNgoi)"/></svg></div>' +
        '<div class="tb-bien is-nho">' + zh('河边' + B.zh) + '</div>' +
        (coDo('denglong') ? '<span class="tb-treo is-t">' + VE.do('denglong') + '</span><span class="tb-treo is-p">' + VE.do('denglong') + '</span>' : '') + (coDo('fengling') ? '<span class="tb-treo is-g">' + VE.do('fengling') + '</span>' : '') +
        '<div class="tb-ke">' + veKe() + '</div></div>' +
      '<div class="tb-quay">' + '<div class="tb-quay-mat">' + '<span class="tb-tiendo">Khách <b>' + Math.min(G.ca.tong, G.ca.xong + 1) + '</b>/' + G.ca.tong + '</span>' + bay.map(function (m) { return '<span class="tb-bay">' + VE.do(m) + '</span>'; }).join('') + '<button type="button" class="tb-dongsom" data-k="dongSom">' + zh('打烊') + ' Đóng cửa</button></div>' +
        '<div class="tb-chu-tiem" aria-hidden="true">' + VE.dauDau(K.vui === 2 ? 2 : 1) + '</div><div class="tb-thaotac is-' + K.buoc + '">' + quay + '</div></div></section>');
  }
  function lay(m) {
    var K = S.khach; if (!K || K.buoc !== 'lay' || K.xong) return;
    if ((G.kho[m] || 0) - (K.gio[m] || 0) <= 0) return;
    K.gio[m] = (K.gio[m] || 0) + 1; K.che = ''; K.vui = 1; kinh.cham(); veBan();
  }
  function tra1(m) { var K = S.khach; if (!K || K.buoc !== 'lay') return; if (--K.gio[m] <= 0) delete K.gio[m]; kinh.cham(); veBan(); }
  function khop(K) {
    var g = K.gio, ma = Object.keys(g);
    if (K.don.l === 'tinh') return ma.length === 1 && g[ma[0]] === 1 && K.don.t.m.indexOf(ma[0]) >= 0 ? '' : ma.length > 1 ? 'nhieu' : ma.length && K.don.t.m.indexOf(ma[0]) >= 0 ? 'so' : 'mon';
    var can = K.don.can, cm = Object.keys(can);
    if (ma.some(function (m) { return !can[m]; })) return 'mon';
    if (cm.some(function (m) { return !g[m]; })) return 'thieu';
    return cm.some(function (m) { return can[m] !== g[m]; }) ? 'so' : '';
  }
  var CHE = { mon: ['不对，我不要这个。', 'Nhầm món rồi — em xem lại khách cần gì nhé.'], thieu: ['还有呢？', 'Còn thiếu một món nữa.'], so: ['数量不对。', 'Đúng món, nhưng chưa đúng số lượng.'], nhieu: ['太多了，一个就够了。', 'Khách chỉ cần một món thôi.'] };
  function dua() {
    var K = S.khach; if (!K || K.buoc !== 'lay') return;
    var sai = khop(K);
    if (sai) {
      K.loi++; K.vui = 0; kinh.sai(); if (window.SaoGame) SaoGame.sai();
      if (K.don.can && sai === 'mon') Object.keys(K.don.can).forEach(function (m) { if (!K.gio[m]) nho(m, false, 'b'); });
      K.che = zh(CHE[sai][0]) + ' <span>' + CHE[sai][1] + '</span>';
      if (sai === 'mon' || sai === 'nhieu') K.gio = {};
      if (K.loi >= 2) K.goi = true;
      veBan(); return;
    }
    kinh.dung(); K.che = ''; K.vui = 1; K.tong = tongTien(K.gio); K.buoc = 'tinh'; K.hong = []; K.noi = '好的。一共多少钱？'; K.ds = nhieuGia(K.tong); veBan(); noi(K.noi);
  }
  function nhieuGia(n) {
    var c = [n + 1, n - 1, n + 10, n - 10, n + 2, n + 5, n - 2, n + 20], dao = n > 9 && n < 100 ? +String(n).split('').reverse().join('') : 0, ds = [];
    if (dao && dao !== n && dao > 0) ds.push(dao);
    tron(c).forEach(function (x) { if (x > 0 && x !== n && ds.indexOf(x) < 0 && ds.length < 3) ds.push(x); });
    while (ds.length < 3) { var y = n + 3 + rd(9); if (ds.indexOf(y) < 0) ds.push(y); }
    return tron(ds.concat(n));
  }
  function traTien(n) {
    var K = S.khach; if (!K || (K.buoc !== 'tinh' && K.buoc !== 'thoi')) return;
    var dung = K.buoc === 'tinh' ? K.tong : K.dua - K.tong;
    if (n !== dung) { K.loi++; K.vui = 0; K.hong.push(n); kinh.sai(); if (window.SaoGame) SaoGame.sai(); K.che = zh(T.tien(n)) + ' = ¥' + n + '. <span>Em tính lại nhé.</span>'; veBan(); return; }
    K.che = '';
    if (K.buoc === 'tinh' && (G.ngay >= 3 || G.cap >= 2) && Math.random() < 0.45) {
      var giay = [10, 20, 50, 100, 200, 300, 500].filter(function (x) { return x > K.tong; });
      K.dua = giay[0]; K.buoc = 'thoi'; K.hong = []; K.vui = 1; K.ds = nhieuGia(K.dua - K.tong); K.noi = '给你' + T.tien(K.dua) + '。'; kinh.cham(); veBan(); noi(K.noi); return;
    }
    xongKhach();
  }
  function hoiCo(co) {
    var K = S.khach; if (!K || K.buoc !== 'hoi') return;
    var that = G.ke.indexOf(K.don.h.ma) >= 0 && G.kho[K.don.h.ma] > 0;
    if (co !== that) { K.loi++; K.vui = 0; kinh.sai(); if (window.SaoGame) SaoGame.sai(); nho(K.don.h.ma, false, 'b'); K.goi = true; K.che = '<span>' + (that ? 'Trên kệ đang có món này đấy!' : 'Em tìm kỹ lại — kệ mình không có món này.') + '</span>'; veBan(); return; }
    K.che = ''; K.vui = 1;
    if (that) { kinh.dung(); K.don = donMot(K.don.h, soLuong(K.don.h), ['太好了！我要', 'Tài hǎo le! Wǒ yào ']); K.buoc = 'lay'; K.noi = ''; veBan(); noiKhach(); return; }
    nho(K.don.h.ma, true, 'b'); K.tong = 0; K.noi = '没关系，谢谢！'; xongKhach(true);
  }
  function xongKhach(khongMua) {
    var K = S.khach; K.diem = diem(K); K.buoc = 'xong'; K.xong = true; K.vui = K.diem >= 2 ? 2 : 1;
    if (!khongMua) {
      Object.keys(K.gio).forEach(function (m) { G.kho[m] -= K.gio[m]; if (G.kho[m] <= 0) delete G.kho[m]; nho(m, true, 'b'); });
      K.thuong = K.diem === 3 ? (2 + Math.round(K.tong * 0.1)) * (coDo('zhaocaimao') ? 2 : 1) : K.diem === 2 ? 1 : 0;
      K.thu = K.tong; G.tien += K.tong + K.thuong; G.ca.thu += K.tong; G.ca.thuong += K.thuong;
      K.noi = K.diem === 3 ? '谢谢！你真好！' : '谢谢，再见！'; kinh.tien(K.tong + K.thuong);
    } else { K.gio = {}; kinh.xu(); }
    G.ca.xong++; G.ca.sao += K.diem; G.tong.khach++; if (K.diem === 3) G.tong.tot++;
    if (window.SaoGame && !K.loi) SaoGame.dung();
    luu(); veBan();
    // loi cam on doc SAU tieng tien, khong de len nhau
    if (khongMua) noi(K.noi); else setTimeout(function () { if (S.khach === K && S.man === 'ban') noi(K.noi); }, 750);
    setTimeout(function () { if (S.khach === K && S.man === 'ban') tiepKhach(); }, khongMua ? 1900 : 2600);
  }

  /* ───────── 🌙 đóng cửa ───────── */
  function dongCua() {
    S.khach = null; G.pha = 'toi';
    G.tong.lai += G.ca.thu + G.ca.thuong - G.ca.von; luu(true); kinh.vui(); toi();
  }
  function dk(b) { return G.tien >= b.gia && soThuoc() >= b.tu; }
  function thanh(co, can) { return '<span class="tb-thanh" style="--pt:' + Math.min(100, Math.round(co * 100 / Math.max(1, can))) + '%"><i></i></span>'; }
  function toi() {
    gio('toi');
    var c = G.ca, lai = c.thu + c.thuong - c.von, tb = c.xong ? c.sao / c.xong : 0, tiep = T.BAC[G.bac + 1];
    var tu = c.dung.concat(c.moi.filter(function (m) { return c.dung.indexOf(m) < 0; }));
    var loi = !c.xong ? 'Hôm nay tiệm nghỉ sớm. Mai mình mở cửa lại nhé!' : tb >= 2.6 ? 'Khách khen em suốt cả ngày!' : tb >= 1.9 ? 'Một ngày buôn bán suôn sẻ.' : 'Mai mình cùng ôn lại vài món nhé.';
    ve('toi', '<section class="tb-toi"><div class="tb-toi-dau"><div class="tb-toi-dd">' + VE.dauDau(tb >= 1.9 ? 2 : 1) + '</div><p class="tb-noi">' + loi + (tu.length ? ' <span>Mỗi chiếc đèn trên sông là một từ em dùng hôm nay. Chạm vào đèn để nghe.</span>' : '') + '</p></div>' +
      (tu.length ? '<div class="tb-songden">' + tu.slice(0, 14).map(function (m, i) { return '<button type="button" data-k="noi" data-v="' + T.THEO[m].zh + '" aria-label="' + T.THEO[m].zh + '" style="--i:' + i + '">' + CANH.den(T.THEO[m].zh) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="tb-so-ngay"><header>' + zh('账本') + '<span>Sổ ngày ' + G.ngay + '</span>' + tim(Math.max(c.xong ? 1 : 0, Math.round(tb))) + '</header>' +
        '<dl><div><dt>Bán được</dt><dd>¥' + c.thu + '</dd></div><div><dt>Khách thưởng</dt><dd>¥' + c.thuong + '</dd></div><div><dt>Tiền nhập hàng</dt><dd>−¥' + c.von + '</dd></div><div class="is-lai' + (lai < 0 ? ' is-am' : '') + '"><dt>' + (lai >= 0 ? 'Lãi hôm nay' : 'Còn hàng trên kệ, tạm lỗ') + '</dt><dd>' + (lai >= 0 ? '+' : '−') + '¥' + Math.abs(lai) + '</dd></div></dl>' +
        (c.sai.length ? '<div class="tb-onlai"><p>Từ cần nhớ kỹ hơn</p><div>' + c.sai.slice(0, 6).map(function (m) { var h = T.THEO[m]; return '<button type="button" data-k="noi" data-v="' + h.zh + '">' + VE.hang(m) + '<span>' + zh(h.zh) + '<small>' + h.py + ' · ' + h.vn + '</small></span></button>'; }).join('') + '</div></div>' : c.xong ? '<p class="tb-tron">Không nhầm từ nào — tuyệt vời!</p>' : '') +
        (window.SaoGame ? SaoGame.tongKetHtml() : '') + '</div>' +
      '<div class="tb-nangcap">' + (tiep ? '<div class="tb-bac"><p class="tb-bac-ten">Lên ' + zh(tiep.zh) + ' <b>' + tiep.vn + '</b></p><p class="tb-bac-mo">Thêm ' + T.H.filter(function (h) { return h.d === G.bac + 1; }).length + ' món mới' + (tiep.o > T.BAC[G.bac].o ? ', ' + tiep.o + ' chỗ trên kệ' : '') + ', đông khách hơn</p>' +
          '<p class="tb-dk"><span>Tiền ¥' + Math.min(G.tien, tiep.gia) + '/' + tiep.gia + '</span>' + thanh(G.tien, tiep.gia) + '</p><p class="tb-dk"><span>Từ đã thuộc ' + Math.min(soThuoc(), tiep.tu) + '/' + tiep.tu + '</span>' + thanh(soThuoc(), tiep.tu) + '</p>' +
          (dk(tiep) ? '<button type="button" class="tb-nut is-vang" data-k="lenDoi">Sửa tiệm, hết ¥' + tiep.gia + '</button>' : '') + '</div>'
          : '<div class="tb-bac"><p class="tb-bac-ten">' + zh('百货商店') + ' <b>Tiệm lớn nhất bến sông!</b></p><p class="tb-bac-mo">Đã thuộc ' + soThuoc() + '/' + T.H.length + ' từ.</p></div>') +
        '<div class="tb-do"><p>Trang trí tiệm</p><div>' + T.DO.map(function (x) { var co = coDo(x.ma); return '<button type="button" class="' + (co ? 'is-co' : '') + '" data-k="muaDo" data-v="' + x.ma + '"' + (co ? ' disabled' : '') + '>' + VE.do(x.ma) + zh(x.zh) + '<small>' + (co ? 'Đã có' : '¥' + x.gia) + '</small></button>'; }).join('') + '</div></div></div>' +
      '<button type="button" class="tb-nut is-chinh is-to tb-ngu" data-k="ngu">' + zh('晚安') + ' Sang ngày ' + (G.ngay + 1) + '</button></section>');
  }
  function lenDoi() {
    var b = T.BAC[G.bac + 1]; if (!b || !dk(b)) return;
    G.tien -= b.gia; G.bac++; luu(true); kinh.vui();
    moHop('Tiệm lên đời!', '<div class="tb-mung">' + VE.dauDau(2) + '<div class="tb-bien">' + zh('河边' + b.zh) + '</div><p>Từ mai tiệm là <b>' + b.vn.toLowerCase() + '</b>. Bác Vịt sẽ chở thêm hàng mới tới:</p><div class="tb-mung-hang">' + T.H.filter(function (h) { return h.d === G.bac; }).map(function (h) { return VE.hang(h.ma); }).join('') + '</div><button type="button" class="tb-nut is-chinh" data-k="dongHop">Tuyệt quá!</button></div>');
    toi();
  }
  function muaDo(ma) {
    var x = T.DO.filter(function (a) { return a.ma === ma; })[0]; if (!x || coDo(ma)) return;
    var du = G.tien >= x.gia;
    moHop(x.vn, '<div class="tb-mung"><div class="tb-mung-do">' + VE.do(ma) + '</div><button type="button" class="tb-tu is-vua" data-k="noi" data-v="' + x.zh + '">' + zh(x.zh) + '<i aria-hidden="true">🔊</i></button><p class="tb-py">' + x.py + '</p><p>' + x.td + '.</p>' +
      (du ? '<button type="button" class="tb-nut is-vang" data-k="muaDoThat" data-v="' + ma + '">Mua, hết ¥' + x.gia + '</button>' : '<p class="tb-thieu">Giá ¥' + x.gia + ' — em cần thêm ¥' + (x.gia - G.tien) + ' nữa.</p>') + '</div>');
  }
  function muaDoThat(ma) {
    var x = T.DO.filter(function (a) { return a.ma === ma; })[0]; if (!x || coDo(ma) || G.tien < x.gia) return;
    G.tien -= x.gia; G.do.push(ma); luu(true); kinh.xu(); dongHop(); toi(); bao('Đã trang trí ' + zh(x.zh) + ' cho tiệm. ' + x.td + '.');
  }
  function ngu() { G.ngay++; G.pha = 'sang'; G.ca = null; luu(true); sang(); }

  /* ───────── hộp: sổ từ, phố của lớp ───────── */
  var truocHop = null;
  function moHop(ten, html) {
    if (HOP.hidden) truocHop = document.activeElement;
    HOP.innerHTML = '<div class="tb-hop-trong"><header><h2 id="tbHopTen">' + ten + '</h2><button type="button" class="tb-nutnho" data-k="dongHop" aria-label="Đóng">✕</button></header><div class="tb-hop-than">' + html + '</div></div>';
    HOP.hidden = false; $('.tb-nutnho', HOP).focus();
  }
  function dongHop() { if (HOP.hidden) return; HOP.hidden = true; HOP.innerHTML = ''; if (truocHop && document.contains(truocHop)) truocHop.focus(); truocHop = null; }
  function soTay() {
    if (!G) return;
    moHop(zh('生词本') + ' Sổ từ của em', '<p class="tb-hop-loi">Đã gặp ' + Object.keys(G.tu).length + '/' + T.H.length + ' món, thuộc ' + soThuoc() + ' từ. Chạm để nghe. <button type="button" class="tb-doigiong" data-k="doiGiong">Đổi giọng đọc</button></p><div class="tb-sotay">' + T.H.map(function (h) {
      if (!G.tu[h.ma]) return '<span class="tb-tho is-an"><b aria-hidden="true">?</b><small>' + T.BAC[h.d].vn + '</small></span>';
      var n = k(h.ma);
      return '<button type="button" class="tb-tho' + (n >= T.THUOC ? ' is-thuoc' : '') + '" data-k="noi" data-v="一' + h.lt + h.zh + '">' + VE.hang(h.ma) + zh(h.zh) + '<em>' + h.py + '</em><small>' + h.vn + ' · ' + zh('一' + h.lt) + '</small><span class="tb-nac" aria-label="Mức nhớ ' + Math.min(n, T.THUOC) + ' trên ' + T.THUOC + '">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= n ? 'is-co' : '') + '"></i>'; }).join('') + '</span></button>';
    }).join('') + '</div>');
  }
  function pho() {
    if (!auth()) { moHop('Phố của lớp', '<p class="tb-hop-loi">Em đăng nhập để xem tiệm của các bạn cùng lớp nhé.</p><a class="tb-nut is-chinh" href="/?ve=%2Ftiem#dang-nhap">Đăng nhập</a>'); return; }
    moHop('Phố của lớp', '<p class="tb-hop-loi">Đang dạo phố…</p>');
    if (S.ban && G.cap) gui();
    goi('/pho').then(function (r) {
      var than = $('.tb-hop-than', HOP); if (!than || HOP.hidden) return;
      if (r.ma !== 200) throw new Error('loi');
      if (!r.d.coLop) { than.innerHTML = '<p class="tb-hop-loi">Em chưa vào lớp nào. Vào lớp ở trang chủ bằng mã cô cho để thấy tiệm của các bạn.</p>'; return; }
      if (!r.d.ds.length) { than.innerHTML = '<p class="tb-hop-loi">Phố còn vắng. Em bán xong ngày đầu tiên là tiệm của em hiện ở đây.</p>'; return; }
      than.innerHTML = '<p class="tb-hop-loi">' + esc(r.d.tenLop) + ' · ' + r.d.ds.length + ' tiệm, xếp theo số từ đã thuộc</p><ol class="tb-pho">' + r.d.ds.map(function (x) {
        return '<li class="' + (x.laEm ? 'is-em' : '') + '"><span class="tb-nhanho is-bac' + x.bac + '" aria-hidden="true">' + zh('店') + '</span><span class="tb-pho-ten"><b>' + esc(x.ten) + (x.laEm ? ' (em)' : '') + '</b><small>' + zh(T.BAC[x.bac].zh) + ' ' + T.BAC[x.bac].vn + ' · ngày ' + x.ngay + '</small></span><span class="tb-pho-do" aria-hidden="true">' + x.do.map(function (m) { return VE.do(m); }).join('') + '</span><span class="tb-pho-tu"><b>' + x.thuoc + '</b> từ</span></li>';
      }).join('') + '</ol>';
    }).catch(function () { var than = $('.tb-hop-than', HOP); if (than) than.innerHTML = '<p class="tb-hop-loi">Chưa tải được phố của lớp. Em kiểm tra mạng rồi mở lại nhé.</p>'; });
  }

  /* ───────── nút bấm ───────── */
  function veTieng() { var b = $('#tbTieng'); b.setAttribute('aria-pressed', tieng ? 'true' : 'false'); b.firstElementChild.textContent = tieng ? '🔊' : '🔇'; }
  var LAM = {
    cap: function (v) { G.cap = +v; kinh.chuong(); luu(true); vao(); },
    vao: function () { kinh.chuong(); vao(); },
    noi: function (v) { noi(v, v.length > 4 ? 'cau' : 'tu'); },
    tiepMoi: function () { var H = S.hoc; if (!H) return; kinh.cham(); if (++H.i < H.moi.length) theMoi(); else batHoi(); },
    tra: function (v) { traLoi(+v); }, tiepHoi: function () { tiepHoi(false); },
    them: function (v) { if (tongNhap() + giaNhap(T.THEO[v]) <= G.tien) { S.nhap.them[v] = (S.nhap.them[v] || 0) + 1; kinh.cham(); vePhieuGiu(); } },
    bot: function (v) { if (S.nhap.them[v] > 0) { if (!--S.nhap.them[v]) delete S.nhap.them[v]; kinh.cham(); vePhieuGiu(); } },
    boKe: function (v) { S.nhap.ke = S.nhap.ke.filter(function (m) { return m !== v; }); delete S.nhap.them[v]; kinh.cham(); vePhieuGiu(); },
    themKe: function (v) { var N = S.nhap, h = T.THEO[v]; if (N.ke.length >= T.BAC[G.bac].o) return; N.ke.push(v); var mua = Math.min(Math.max(0, nenCo(h) - (G.kho[v] || 0)), Math.floor((G.tien - tongNhap()) / giaNhap(h))); if (mua > 0) N.them[v] = mua; kinh.cham(); vePhieuGiu(); },
    moCua: function () { moCua(false); },
    lay: lay, tra1: tra1, dua: dua, tien: function (v) { traTien(+v); }, co: function (v) { hoiCo(v === '1'); },
    noiK: noiKhach, goi: function () { var K = S.khach; if (K && !K.goi) { K.goi = true; kinh.cham(); veBan(); } },
    dongSom: function () { moHop('Đóng cửa sớm?', '<div class="tb-mung"><p>Vẫn còn khách đang chờ. Em đóng cửa bây giờ thì sang thẳng buổi tối, hàng trên kệ vẫn giữ lại cho ngày mai.</p><button type="button" class="tb-nut" data-k="dongHop">Bán tiếp</button><button type="button" class="tb-nut is-chinh" data-k="dongThat">Đóng cửa</button></div>'); },
    dongThat: function () { dongHop(); if (S.man === 'ban') dongCua(); },
    lenDoi: lenDoi, muaDo: muaDo, muaDoThat: muaDoThat, ngu: ngu, dongHop: dongHop, sotay: soTay, pho: pho,
    doiGiong: function () { if (window.DocZh && DocZh.moChon) DocZh.moChon(); },
    tieng: function () { tieng = !tieng; ghi1('hyv_tiem_tieng', tieng ? '1' : '0'); if (!tieng && window.DocZh) DocZh.dung(); veTieng(); if (tieng) kinh.chuong(); }
  };
  function vePhieuGiu() { var y = window.scrollY, u = $('.tb-phieu'), t = u ? u.scrollTop : 0; vePhieu(); window.scrollTo(0, y); u = $('.tb-phieu'); if (u) u.scrollTop = t; }
  document.addEventListener('click', function (e) {
    if (e.target === HOP) return dongHop();
    var b = e.target.closest && e.target.closest('[data-k]'); if (!b || b.disabled) return;
    var f = LAM[b.getAttribute('data-k')]; if (f) f(b.getAttribute('data-v'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !HOP.hidden) return dongHop();
    if (!HOP.hidden || e.ctrlKey || e.metaKey || e.altKey || !/^[1-4]$/.test(e.key)) return;
    var ds = MAN.querySelectorAll('.tb-chon'), b = ds[+e.key - 1]; if (b && !b.disabled) b.click();
  });

  CANH.ve($('#tbCanh')); veTieng(); tai();
  window.__tiem = { g: function () { return G; }, s: S }; // chi de kiem thu
})();
