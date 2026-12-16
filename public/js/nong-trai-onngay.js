/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — ON TU SAP QUEN 复习 (2026-12-16, co giao: nong trai day em on cach quang)
   · Moi ngay 1 lan: 5 cau tu vung ve nhung tu em sap quen (tu den han on truoc, roi tu hay sai) — chi tu bai em da hoc.
   · Xong ca 5 cau: dung >= 3 -> +10 xu + 1 luot Vong quay; duoi 3 -> +5 xu (may chu cham va phat, 1 lan / ngay).
   · Loi moi nho o cot phai (#ntPhai) lan dau mo nong trai trong ngay (dien thoai: bat dau la 1 vien nho, cham de mo);
     nut co dinh trong "⋯ Thêm" (nhom Học & thử thách).
   May chu: nong-trai-onngay.js (/api/farm/onngay/bat, /tl, /huy); trang thai: S.st.kt.onngay = { xong, soDen, soTu }.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var S = N.S, $ = N.$, $all = N.$all, esc = N.esc;
  var O = { chay: null, ket: null, dang: false, gio: 0, moi: null, batDau: Date.now(), daXet: false };
  var KIEU = { nghia: 'Chọn chữ Hán đúng nghĩa', chu: 'Từ này nghĩa là gì?', py: 'Từ này đọc là gì?', thieu: 'Điền chữ còn thiếu', nghe: 'Nghe rồi chọn chữ Hán' };

  /* ---------------- tien ich ---------------- */
  function kt() { return S.st && S.st.kt && S.st.kt.onngay; }
  function ngayVn() { return new Date(N.bayGio() + 7 * 3600000).toISOString().slice(0, 10); }
  function khoa() {
    var id = 'khach';
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); if (a && a.user) id = a.user.id || a.user.email || id; } catch (e) { /* bo qua */ }
    return 'hyv_nt_onngay_' + id;
  }
  function daMoiHomNay() { try { return localStorage.getItem(khoa()) === ngayVn(); } catch (e) { return true; } }
  function ghiDaMoi() { try { localStorage.setItem(khoa(), ngayVn()); } catch (e) { /* bo qua */ } }
  function coTu(x) { return !!x && (x.soDen > 0 || x.soTu >= 4); }
  function laDienThoai() { return window.matchMedia ? matchMedia('(max-width: 640px)').matches : innerWidth <= 640; }
  // nong trai dang ranh: khong bang, khong cau hoi, khong huong dan lan dau, khong the "Hôm nay" (co-hn), khong sang tham / thi tran / ho cau
  function ranh() {
    var b = document.body.classList, l = $('#ntLop'), h = $('#ntHoi'), t = $('#ntThem');
    return !S.tham && S.che === 'xem' && (!l || l.hidden) && (!h || h.hidden) && (!t || t.hidden) &&
      !b.contains('co-bang') && !b.contains('co-hd') && !b.contains('co-hn') && !b.contains('kt-cd') && !b.contains('dang-tham') && !b.contains('o-thi-tran') && !b.contains('o-ho-cau');
  }
  function thuong(x) { x = x || kt() || {}; return '🎡 +' + (x.luot || 1) + ' lượt quay · +' + (x.xu || 10) + ' xu'; }

  /* ---------------- loi moi o cot phai ---------------- */
  function boMoi() { if (O.moi) { O.moi.remove(); O.moi = null; } }
  function taoMoi() {
    var cot = $('#ntPhai');
    if (!cot || O.moi) return;
    var x = kt();
    var w = document.createElement('div');
    w.className = 'ond-moi' + (laDienThoai() ? ' gon' : '');
    w.id = 'ondMoi';
    w.innerHTML = '<button type="button" class="ond-moi-dau" data-ond-mo aria-expanded="' + (laDienThoai() ? 'false' : 'true') + '">' +
      '<span class="ond-moi-ic" aria-hidden="true">📖</span><span class="ond-moi-chu"><b>Ôn 5 từ sắp quên</b><small>' + thuong(x) + '</small></span>' +
      '<i class="ond-moi-mui" aria-hidden="true">›</i></button>' +
      '<div class="ond-moi-than"><p>' + (x && x.soDen ? 'Có <b>' + x.soDen + ' từ</b> đến lúc ôn lại — ôn ngay kẻo quên nhé!' : 'Ôn nhanh 5 từ trong bài em đã học để nhớ lâu hơn.') + '</p>' +
      '<div class="ond-moi-nut"><button type="button" class="ond-nut-xanh" data-ond-bat>Ôn ngay</button><button type="button" class="ond-nut" data-ond-sau>Để sau</button></div></div>';
    $('[data-ond-mo]', w).addEventListener('click', function () {
      var gon = w.classList.toggle('gon');
      this.setAttribute('aria-expanded', gon ? 'false' : 'true');
    });
    $('[data-ond-bat]', w).addEventListener('click', function () { boMoi(); moBangOn(true); });
    $('[data-ond-sau]', w).addEventListener('click', function () { boMoi(); N.bao('Lúc nào rảnh, mở ⋯ Thêm → Ôn từ sắp quên nhé!'); });
    cot.appendChild(w);
    O.moi = w;
    ghiDaMoi(); // chi moi 1 lan / ngay / tai khoan
  }
  function xetMoi() {
    var x = kt();
    if (O.moi && (!x || x.xong || S.tham || O.chay)) boMoi();
    if (O.daXet || !x || !S.cat) return;
    // doi nong trai mo xong + ranh (sau qua diem danh, huong dan lan dau, the "Hôm nay"...)
    if (Date.now() - O.batDau < 2500 || !ranh()) return;
    O.daXet = true;
    if (x.xong || !coTu(x) || daMoiHomNay()) return;
    taoMoi();
  }

  /* ---------------- nut trong "⋯ Thêm" ---------------- */
  function veNutThem() {
    var luoi = $('#ntThemLuoi');
    if (!luoi) return;
    var b = $('#ntThemOnNgay');
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.className = 'nt-them-o ond-them'; b.id = 'ntThemOnNgay'; b.setAttribute('data-mo', 'onngay');
      b.innerHTML = '<span class="nt-them-emo" aria-hidden="true">📖</span><span class="nt-muc-chu"><b>Ôn từ sắp quên</b><small id="ntOnNgayPhu">5 từ mỗi ngày</small></span><i class="nt-cham" id="ntOnNgayCham" hidden></i>';
      var sau = $('#ntChuHan', luoi);
      luoi.insertBefore(b, sau ? sau.nextSibling : null);
      // nong-trai.js tu dong bang Them + moBang('onngay') qua data-mo; o day chi dat lai trang thai
      b.addEventListener('click', function () { if (!O.chay) O.ket = null; boMoi(); });
    }
    var x = kt(), phu = $('#ntOnNgayPhu'), cham = $('#ntOnNgayCham');
    b.hidden = !x;
    if (!x) return;
    b.classList.toggle('xong', !!x.xong);
    if (phu) phu.textContent = x.xong ? '✓ hôm nay đã ôn xong' : (x.soDen ? x.soDen + ' từ đến hạn · ' : '5 từ · ') + thuong(x);
    if (cham) cham.hidden = !!x.xong || !x.soDen;
  }

  /* ---------------- luot on ---------------- */
  function moBangOn(batNgay) {
    if (S.tham && N.veNha) N.veNha();
    if (!O.chay) O.ket = null;
    if (batNgay && !O.chay && kt() && !kt().xong) batDau(null); // dat O.dang truoc -> bang hien "Đang chọn từ…"
    N.moBang('onngay');
  }
  function batDau(nut) {
    if (O.dang) return;
    O.dang = true;
    if (nut) nut.disabled = true;
    N.goi('/api/farm/onngay/bat', { nghe: N.xinCauNghe() }).then(function (r) {
      O.dang = false;
      O.chay = { ds: r.ds, i: 0, tl: [], nguon: r.nguon || '' };
      O.ket = null;
      N.tieng('mua');
      var bd = N.bangDang();
      if (bd && bd.loai === 'onngay') N.veBang(); else N.moBang('onngay');
    }, function (e) {
      O.dang = false;
      if (nut) nut.disabled = false;
      N.bao(e.message, 'loi');
      N.tieng('sai');
      if (kt() && /ôn xong/.test(e.message)) { kt().xong = 1; veNutThem(); }
      O.chuaHoc = !!e.chuaHoc;
      var bd = N.bangDang();
      if (bd && bd.loai === 'onngay') N.veBang();
    });
  }
  function boLuot() {
    O.chay = null;
    clearTimeout(O.gio);
    N.goi('/api/farm/onngay/huy', {}).then(function () {}, function () {});
  }
  function htmlDau(c) {
    var cham = '';
    for (var i = 0; i < c.ds.length; i++) cham += '<i class="' + (i < c.i ? 'qua' : i === c.i ? 'dang' : '') + '"></i>';
    var dung = c.tl.filter(Boolean).length;
    return '<div class="nt-ch-dau"><span>Câu ' + Math.min(c.i + 1, c.ds.length) + '/' + c.ds.length + '</span><span class="nt-ch-cham">' + cham + '</span><span>✔ ' + dung + '</span></div>';
  }
  function deBai(q) {
    var h = q.hoi || {};
    if (q.k === 'nghia') return '<div class="nt-ch-vn">' + esc(h.vn) + '</div>';
    if (q.k === 'thieu') return '<div class="nt-ch-zh" lang="zh">' + esc(h.thieu).replace('＿', '<span class="nt-ch-o">？</span>') + '</div><div class="nt-ch-goi">' + esc(h.vn) + '</div>';
    return '<div class="nt-ch-zh" lang="zh">' + esc(h.zh) + '</div>' + (h.py && q.k !== 'py' ? '<div class="nt-ch-goi">' + esc(h.py) + '</div>' : '');
  }
  function veCau(than) {
    var c = O.chay, q = c.ds[c.i], khoaTl = false;
    if (!q) return;
    var html = '<div class="nt-ch ond-cau">' + htmlDau(c) + '<p class="nt-ch-kieu">' + KIEU[q.k] + '</p>';
    if (q.k === 'nghe') html += N.htmlKt(q, 'ond');
    else {
      var laZh = q.k === 'nghia' || q.k === 'thieu';
      html += deBai(q) + '<div class="nt-ch-lua' + (laZh ? ' zh' : '') + '">' + q.lua.map(function (l, j) {
        return '<button type="button" data-ond="' + j + '"' + (laZh ? ' lang="zh"' : '') + '>' + esc(l) + '</button>';
      }).join('') + '</div>';
    }
    html += '<div class="ond-giai" aria-live="polite"></div>' + (c.nguon ? '<p class="nt-ch-nguon">' + esc(c.nguon) + '</p>' : '') + '</div>';
    than.innerHTML = html;
    var gui = function (body, chon) {
      if (khoaTl) return;
      khoaTl = true;
      N.goi('/api/farm/onngay/tl', Object.assign({ i: c.i }, body)).then(function (r) {
        if (O.chay !== c) return;
        if (q.k === 'nghe') N.danhDauKt(than, q, r, chon, 'ond');
        else $all('[data-ond]', than).forEach(function (x, j) { x.disabled = true; x.classList.add(j === r.dap ? 'dung' : j === chon ? 'sai' : 'mo'); });
        N.tieng(r.dung ? 'dung' : 'sai');
        if (r.zh) N.doc(r.zh);
        c.tl[c.i] = r.dung ? 1 : 0;
        c.i++;
        if (r.st) N.nhanTrangThai(r.st);
        var g = $('.ond-giai', than);
        g.innerHTML = '<p class="ond-dg ' + (r.dung ? 'dung' : 'sai') + '">' + (r.dung ? '✔ Đúng rồi!' : '✘ Chưa đúng — nhớ lại nhé:') + '</p>' +
          '<button type="button" class="ond-tu" data-ond-doc="' + esc(r.zh) + '"><b lang="zh">' + esc(r.zh) + '</b> <span>' + esc(r.py) + '</span> — ' + esc(r.vn) + ' 🔊</button>' +
          '<div class="nt-hang-nut"><button type="button" class="nt-nut nt-nut-xanh" data-ond-tiep>' + (r.ket ? 'Xem kết quả →' : 'Câu tiếp →') + '</button></div>';
        $('[data-ond-doc]', g).addEventListener('click', function () { N.doc(r.zh); });
        var dau = $('.nt-ch-dau', than);
        if (dau) dau.outerHTML = htmlDau(c);
        var di = function () {
          clearTimeout(O.gio);
          if (O.chay !== c) return;
          if (r.ket) { O.chay = null; O.ket = r.ket; veNutThem(); }
          N.veBang();
        };
        $('[data-ond-tiep]', g).addEventListener('click', di);
        // dung thi tu sang cau sau; sai thi doi em doc lai tu roi bam
        if (r.dung) O.gio = setTimeout(di, 1700);
      }, function (e) {
        khoaTl = false;
        if (q.k === 'nghe') N.moLaiKt(than, q);
        N.bao(e.message, 'loi');
        if (e.status === 400) { O.chay = null; N.veBang(); }
      });
    };
    if (q.k === 'nghe') N.ganKt(than, q, 'ond', gui);
    else $all('[data-ond]', than).forEach(function (b) {
      b.addEventListener('click', function () { var j = +b.getAttribute('data-ond'); gui({ chon: j }, j); });
    });
  }

  function veKet(than) {
    var k = O.ket;
    var h = '<div class="nt-chuc ond-ket"><span class="ond-ket-ic" aria-hidden="true">' + (k.dat ? '🌟' : '📖') + '</span>' +
      '<h2>Đúng ' + k.dung + '/' + k.so + '</h2>';
    if (k.xu) {
      h += '<p class="ond-ket-qua">' + N.img('ic-xu') + ' +' + k.xu + ' xu' + (k.luot ? ' · 🎡 +' + k.luot + ' lượt quay' : '') + '</p>';
      if (!k.dat) h += '<p>Đúng từ 3 câu sẽ được thêm 1 lượt quay — mai thử lại nhé!</p>';
    }
    h += '<p class="ond-ket-goi">Chạm vào từ để nghe đọc:</p><ul class="ond-ds">' + k.tu.map(function (t) {
      return '<li><button type="button" class="ond-ds-tu ' + (t.dung ? 'dung' : 'sai') + '" data-ond-doc="' + esc(t.zh) + '">' +
        '<i aria-hidden="true">' + (t.dung ? '✔' : '✘') + '</i><b lang="zh">' + esc(t.zh) + '</b><span class="ond-ds-chu"><span>' + esc(t.py) + '</span><small>' + esc(t.vn) + '</small></span><em aria-hidden="true">🔊</em></button></li>';
    }).join('') + '</ul>' +
      '<p class="ond-ket-meo">' + (k.dung < k.so ? 'Từ sai sẽ quay lại sớm để em ôn tiếp. ' : '') + 'Mai lại có từ mới nhé!</p>' +
      '<div class="nt-hang-nut">' + (k.luot ? '<button type="button" class="nt-nut nt-nut-xanh" data-ond-quay>🎡 Quay ngay</button>' : '') +
      '<button type="button" class="nt-nut" data-ond-ve>🏡 Về nông trại</button></div></div>';
    than.innerHTML = h;
    $all('[data-ond-doc]', than).forEach(function (b) { b.addEventListener('click', function () { N.doc(b.getAttribute('data-ond-doc')); }); });
    if (k.xu) { N.tieng(k.dat ? 'thu' : 'dung'); if (k.dat && N.fx && k.dung === k.so) N.fx.mung({ x: innerWidth / 2, y: innerHeight * 0.4 }); }
    var quay = $('[data-ond-quay]', than);
    if (quay) quay.addEventListener('click', function () { O.ket = null; N.moBang('vongquay'); });
    $('[data-ond-ve]', than).addEventListener('click', function () { O.ket = null; N.dongBang(); });
  }

  function veGioi(than) {
    var x = kt() || {};
    var h = '<div class="nt-ch-moi ond-gioi"><button type="button" class="ond-logo" data-ond-doc="复习" aria-label="复习 fùxí — ôn lại, bấm để nghe"><span lang="zh">复习</span></button>' +
      '<p class="ond-py">fùxí — ôn lại 🔊</p>';
    if (x.xong) {
      h += '<h3>✓ Hôm nay em đã ôn xong!</h3><p>Mai lại có từ mới nhé. Muốn luyện thêm: ⋯ Thêm → Thử thách chữ Hán.</p>' +
        '<div class="nt-hang-nut"><button type="button" class="nt-nut" data-ond-ve>🏡 Về nông trại</button></div></div>';
    } else if (O.chuaHoc) {
      h += '<h3>Chưa có từ để ôn</h3><p>Em hãy học ít nhất một bài (hoặc bài thầy cô giao) rồi quay lại nhé!</p>' +
        '<div class="nt-hang-nut"><a class="nt-nut nt-nut-xanh" href="' + esc(N.moiBaiHoc ? N.moiBaiHoc() : '/') + '">📖 Vào học bài</a></div></div>';
    } else {
      h += '<h3>Ôn từ sắp quên</h3><p>' + (x.soDen ? 'Có <b>' + x.soDen + ' từ</b> đến lúc ôn lại. ' : '') + '5 câu nhanh về những từ em sắp quên trong bài đã học.</p>' +
        '<div class="nt-ch-luat"><span>🎯 Đúng từ <b>' + (x.can || 3) + '/' + (x.so || 5) + '</b>: 🎡 +' + (x.luot || 1) + ' lượt quay và +' + (x.xu || 10) + ' xu</span>' +
        '<span>🙂 Dưới ' + (x.can || 3) + ' câu đúng: vẫn được +' + (x.xuIt || 5) + ' xu</span><span>📅 Mỗi ngày một lần · từ sai sẽ quay lại sớm</span></div>' +
        '<button type="button" class="nt-nut nt-nut-xanh nt-nut-to" data-ond-bat>Bắt đầu ▶</button></div>';
    }
    than.innerHTML = h;
    $all('[data-ond-doc]', than).forEach(function (b) { b.addEventListener('click', function () { N.doc(b.getAttribute('data-ond-doc')); }); });
    var bat = $('[data-ond-bat]', than);
    if (bat) bat.addEventListener('click', function () { batDau(bat); });
    var ve = $('[data-ond-ve]', than);
    if (ve) ve.addEventListener('click', function () { N.dongBang(); });
  }

  N.dangKy('onngay', function (than) {
    $('#ntBangTit').textContent = 'Ôn từ sắp quên 复习';
    N.datTab([], '');
    if (O.chay) return veCau(than);
    if (O.ket) return veKet(than);
    if (!S.st) { than.innerHTML = '<p class="nt-trong">Đang mở…</p>'; return; }
    if (O.dang) { than.innerHTML = '<p class="nt-trong">📖 Đang chọn từ cho em…</p>'; return; }
    veGioi(than);
  });

  /* ---------------- moc ---------------- */
  N.sau.push(function () { veNutThem(); xetMoi(); });
  N.nhip.push(function () {
    xetMoi();
    // dong bang giua luot -> bo luot (chua tinh thuong, hom nay lam lai duoc)
    if (O.chay && (!N.bangDang() || N.bangDang().loai !== 'onngay')) boLuot();
  });
  veNutThem();
})();
