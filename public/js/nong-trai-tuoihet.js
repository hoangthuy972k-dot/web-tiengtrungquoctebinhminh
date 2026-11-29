/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — TUOI HET 💧 / CHO AN HET 🌽 (2026-11-29, hoc sinh: "cham tung o de tuoi met qua")
   · Nut "💧 Tưới hết (N ô)" / "🌽 Cho ăn hết (N con)" ngay tren thanh cong cu duoi + trong bong noi o ruong
     + trong khung cau hoi cho an / tuoi tung o — chi hien khi >= 2 o can tuoi / >= 2 con dang doi.
   · 1 luot ngan (toi da 5 cau tu bai em da hoc, may chu cham): moi cau dung tuoi 3 o / cho 1 con an.
     Cau sai = cac o / con do giu nguyen. Cach cu (cham tung o) van dung duoc.
   May chu: nong-trai-tuoihet.js (/api/farm/tuoihet/bat, /tl, /huy).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var S = N.S, $ = N.$, $all = N.$all, esc = N.esc;
  // css rieng (gan tu day de nong-trai.html chi them 1 dong <script>)
  if (!document.querySelector('link[href^="/css/nong-trai-tuoihet.css"]')) {
    var ln = document.createElement('link');
    ln.rel = 'stylesheet'; ln.href = '/css/nong-trai-tuoihet.css';
    document.head.appendChild(ln);
  }
  var CAN = 2; // so o / con toi thieu de hien nut
  var LOAI = {
    tuoi: { ic: '💧', zh: '浇水', py: 'jiāo shuǐ', vn: 'tưới nước', nut: 'Tưới hết', dv: 'ô', lam: 'đã tưới', anh: 'ic-tuoi' },
    an: { ic: '🌽', zh: '喂动物', py: 'wèi dòngwù', vn: 'cho vật nuôi ăn', nut: 'Cho ăn hết', dv: 'con', lam: 'đã cho ăn', anh: 'ic-doi' }
  };
  var T = { chay: null, ket: null, gio: 0 };

  /* ---- dem o can tuoi / con doi (giong trangThai() cua nong-trai.js) ---- */
  function chanTuoi() {
    var t = S.st && S.st.tai;
    return !!(t && t.khongTuoi && !t.khien && !t.nk);
  }
  function dem(loai) {
    if (!S.st || !S.cat) return 0;
    var now = N.bayGio();
    return S.st.o.filter(function (o) {
      return loai === 'tuoi' ? o.k === 'o' && o.c && o.h > now && !o.t : S.cat.CON[o.k] && !o.h;
    }).length;
  }
  function duoc(loai) { return !S.tham && S.st && (loai !== 'tuoi' || !chanTuoi()) && dem(loai) >= CAN; }
  function chuNut(loai, n) {
    var L = LOAI[loai];
    return '<span class="th-ic" aria-hidden="true">' + L.ic + '</span><span class="th-chu"><b>' + L.nut + '</b><small>' + n + ' ' + L.dv + ' · 1 lượt câu hỏi</small></span>';
  }

  /* ---- thanh nut noi tren thanh cong cu duoi ---- */
  var thanh = document.createElement('div');
  thanh.className = 'th-thanh';
  thanh.id = 'ntTh';
  thanh.hidden = true;
  thanh.innerHTML = '<button type="button" class="th-nut th-tuoi" data-th="tuoi" hidden></button><button type="button" class="th-nut th-an" data-th="an" hidden></button>';
  document.body.appendChild(thanh);
  thanh.addEventListener('click', function (e) {
    var b = e.target.closest('[data-th]');
    if (b) batDau(b.getAttribute('data-th'), b);
  });
  var daVe = '';
  function veThanh() {
    if (!S.st) return;
    var an = !S.tham && S.che === 'xem', ds = { tuoi: an && duoc('tuoi') ? dem('tuoi') : 0, an: an && duoc('an') ? dem('an') : 0 };
    var khoa = ds.tuoi + '|' + ds.an;
    if (khoa !== daVe) {
      daVe = khoa;
      ['tuoi', 'an'].forEach(function (l) {
        var b = $('[data-th="' + l + '"]', thanh);
        b.hidden = !ds[l];
        if (ds[l]) { b.innerHTML = chuNut(l, ds[l]); b.setAttribute('aria-label', LOAI[l].nut + ' ' + ds[l] + ' ' + LOAI[l].dv + ' bằng một lượt câu hỏi'); }
      });
      thanh.hidden = !ds.tuoi && !ds.an;
    }
    if (!thanh.hidden) datViTri();
  }
  // nam ngay tren thanh duoi (ke ca nut "Học kiếm sao" nho len)
  function datViTri() {
    var d = $('#ntDuoi'), c = $('#ntHocCta');
    if (!d) return;
    var top = d.getBoundingClientRect().top;
    if (c) top = Math.min(top, c.getBoundingClientRect().top);
    // bang tin mua le (Noel...) dang hien o day duoi -> nam tren no, khong che nut cua bang tin
    var bt = $('#ntNoelBan');
    if (bt && !bt.hidden && bt.offsetParent) { var r = bt.getBoundingClientRect(); if (r.bottom > top - 60 && r.top < top) top = Math.min(top, r.top); }
    thanh.style.bottom = Math.max(70, Math.round(innerHeight - top + 8)) + 'px';
  }
  N.sau.push(veThanh);
  N.sauVe.push(veThanh);
  N.nhip.push(function () {
    veThanh();
    // dong bang giua luot -> bo luot (cau con lai khong tinh), bao phan da lam
    if (T.chay && (!N.bangDang() || N.bangDang().loai !== 'tuoihet')) boLuot();
  });
  addEventListener('resize', function () { if (!thanh.hidden) datViTri(); });

  /* ---- nut trong bong noi o ruong (dang lon, chua tuoi) ---- */
  var noi = $('#ntNoi');
  if (noi && window.MutationObserver) new MutationObserver(function () {
    var t = $('[data-tuoi]', noi);
    if (!t || $('[data-th-noi]', noi) || !duoc('tuoi')) return;
    t.insertAdjacentHTML('afterend', '<button type="button" class="nt-nut th-noi" data-th-noi>' + chuNut('tuoi', dem('tuoi')) + '</button>');
    $('[data-th-noi]', noi).addEventListener('click', function (e) { batDau('tuoi', e.currentTarget); });
    if (N.datViTriNoi) N.datViTriNoi();
  }).observe(noi, { childList: true });

  /* ---- chip trong khung cau hoi tung o / tung con (#ntHoi) ---- */
  var hoi = $('#ntHoi');
  function chipHoi() {
    var cu = $('[data-th-hoi]', hoi);
    if (cu) cu.remove();
    if (hoi.hidden || S.tham) return;
    var tit = ($('#ntHoiTit') || {}).textContent || '', src = ($('#ntHoiAnh') || {}).src || '';
    var loai = /^Cho .* ăn$/.test(tit) && /-doi\.svg/.test(src) ? 'an' : /^Tưới nước cho/.test(tit) ? 'tuoi' : '';
    if (!loai || !duoc(loai)) return;
    var L = LOAI[loai], n = dem(loai);
    var tien = $('#ntHoiTien');
    if (!tien) return;
    tien.insertAdjacentHTML('afterend', '<button type="button" class="th-hoi" data-th-hoi>' + L.ic + ' <b>' + L.nut + ' ' + n + ' ' + L.dv + '</b> bằng 1 lượt ngắn' +
      ' <small>(mỗi câu đúng ' + (loai === 'tuoi' ? 'tưới 3 ô' : 'cho 1 con ăn') + ')</small></button>');
    $('[data-th-hoi]', hoi).addEventListener('click', function (e) {
      var d = $('#ntHoiDong');
      if (d) d.click();
      batDau(loai, e.currentTarget);
    });
  }
  if (hoi && window.MutationObserver) new MutationObserver(function () { setTimeout(chipHoi, 0); }).observe(hoi, { attributes: true, attributeFilter: ['hidden'] });

  /* ---- luot cau hoi ---- */
  function batDau(loai, nut) {
    if (T.dang) return;
    T.dang = true;
    if (nut) nut.disabled = true;
    N.dongNoi();
    // co thuc an chan nuoi 饲料 trong kho thi dung kem (nhu cho an tung con)
    N.goi('/api/farm/tuoihet/bat', { loai: loai, sl: loai === 'an' && (S.st.kho.siliao || 0) > 0 ? 1 : 0 }).then(function (r) {
      T.dang = false;
      if (nut) nut.disabled = false;
      T.chay = { loai: loai, ds: r.ds, i: 0, n: r.n, moi: r.moiCau, tl: [], tong: 0 };
      T.ket = null;
      N.tieng('mua');
      N.moBang('tuoihet');
    }, function (e) {
      T.dang = false;
      if (nut) nut.disabled = false;
      N.bao(e.message, 'loi');
      N.tieng('sai');
      if (e.chuaHoc && N.moiBaiHoc) setTimeout(function () { N.bao('Vào "Học kiếm sao" để học một bài, rồi quay lại nhé!'); }, 1500);
    });
  }
  function boLuot() {
    var c = T.chay;
    T.chay = null;
    clearTimeout(T.gio);
    N.goi('/api/farm/tuoihet/huy', {}).then(function () {}, function () {});
    if (c && c.tong) N.bao(LOAI[c.loai].ic + ' Dừng giữa chừng — ' + LOAI[c.loai].lam + ' ' + c.tong + ' ' + LOAI[c.loai].dv + '.');
  }
  function htmlTien(c) {
    var L = LOAI[c.loai], h = '';
    for (var i = 0; i < c.ds.length; i++) {
      var x = c.tl[i];
      h += '<i class="' + (x == null ? (i === c.i ? 'dang' : '') : x.dung ? 'dung' : 'sai') + '">' + (x && x.dung ? L.ic + (x.lam > 1 ? '×' + x.lam : '') : x ? '✘' : i + 1) + '</i>';
    }
    return '<div class="th-tien" aria-hidden="true">' + h + '</div>';
  }
  function htmlDau(c) {
    var L = LOAI[c.loai];
    return '<div class="th-dau"><button type="button" class="th-ten" data-th-doc="' + esc(L.zh) + '">' + N.img(L.anh) +
      '<span><b lang="zh">' + esc(L.zh) + '</b> ' + esc(L.py) + ' — ' + esc(L.vn) + ' 🔊</span></button>' +
      '<p>' + c.n + ' ' + L.dv + ' đang chờ · mỗi câu đúng ' + (c.loai === 'tuoi' ? 'tưới <b>' + c.moi + ' ô</b>' : 'cho <b>' + c.moi + ' con</b> ăn') +
      (c.tong ? ' · ' + L.lam + ' <b>' + c.tong + '</b>' : '') + '</p></div>' + htmlTien(c);
  }
  function ganDoc(than) {
    $all('[data-th-doc]', than).forEach(function (b) { b.addEventListener('click', function () { N.doc(b.getAttribute('data-th-doc')); }); });
  }

  function veCau(than) {
    var c = T.chay, q = c.ds[c.i], khoa = false;
    if (!q) return;
    var hh = q.hoi || {};
    var html = htmlDau(c) + '<div class="kt-cau"><p class="kt-cau-so">Câu ' + (c.i + 1) + '/' + c.ds.length + ' · <b>' + esc(hh.lenh || '') + '</b></p>';
    if (hh.nghe) html += '<button type="button" class="nt-nghe" data-th-nghe>🔊 Nghe</button><p class="nt-nghe-tb" data-th-nghe-tb aria-live="polite"></p>';
    html += N.htmlKt(q, 'thc') + '<div class="kt-cau-kq" aria-live="polite"></div></div>';
    than.innerHTML = html;
    ganDoc(than);
    if (hh.nghe) {
      var zh = N.giaiNghe(hh.nghe), tb = $('[data-th-nghe-tb]', than);
      var hien = function () { tb.innerHTML = 'Máy chưa phát được tiếng — chữ Hán: <b lang="zh">' + esc(zh) + '</b>'; };
      if (N.mayKhongNghe()) hien();
      N.docKiem(zh, function () {});
      $('[data-th-nghe]', than).addEventListener('click', function () { N.docKiem(zh, function (ok) { if (!ok) hien(); }); });
    }
    N.ganKt(than, q, 'thc', function (body, chon) {
      if (khoa) return;
      khoa = true;
      N.goi('/api/farm/tuoihet/tl', body).then(function (r) {
        if (T.chay !== c) return;
        N.danhDauKt(than, q, r, chon, 'thc');
        N.tieng(r.dung ? 'dung' : 'sai');
        N.docKt(r);
        c.tl[c.i] = { dung: r.dung, lam: r.lam || 0 };
        c.tong = r.tong || 0;
        c.i++;
        if (r.st) N.nhanTrangThai(r.st);
        var L = LOAI[c.loai], kq = $('.kt-cau-kq', than);
        var lam = r.dung ? (r.lam ? '<p class="th-lam">' + L.ic + ' ' + (c.loai === 'tuoi' ? 'Đã tưới ' : 'Đã cho ăn ') + r.lam + ' ' + L.dv + '!</p>'
          : r.chan ? '<p class="th-lam sai">' + esc(r.chan) + '</p>' : '<p class="th-lam">Không còn ' + L.dv + ' nào cần ' + (c.loai === 'tuoi' ? 'tưới' : 'cho ăn') + ' nữa.</p>') : '';
        kq.innerHTML = '<p class="kt-cau-dg ' + (r.dung ? 'dung' : 'sai') + '">' + (r.dung ? '✔ Đúng rồi!' : '✘ Chưa đúng — ' + L.dv + ' này chưa được ' + (c.loai === 'tuoi' ? 'tưới' : 'cho ăn')) + '</p>' + lam + N.giaiKt(r, q) +
          '<button type="button" class="nt-nut nt-nut-xanh" data-th-tiep>' + (r.ket ? 'Xem kết quả →' : 'Câu tiếp →') + '</button>';
        var tien = $('.th-tien', than);
        if (tien) tien.outerHTML = htmlTien(c);
        var di = function () {
          clearTimeout(T.gio);
          if (T.chay !== c) return;
          if (r.ket) { T.chay = null; T.ket = r.ket; }
          N.veBang();
        };
        $('[data-th-tiep]', kq).addEventListener('click', di);
        // dung thi tu sang cau sau (do phai bam nhieu); sai thi doi em doc giai thich roi bam
        if (r.dung) T.gio = setTimeout(di, r.ket ? 1600 : 1800);
      }, function (e) {
        khoa = false;
        N.moLaiKt(than, q);
        N.bao(e.message, 'loi');
        if (e.status === 400) { T.chay = null; N.dongBang(); }
      });
    });
  }

  function veKet(than) {
    var k = T.ket, L = LOAI[k.loai];
    var h = '<div class="nt-chuc th-ket"><span class="th-ket-ic" aria-hidden="true">' + L.ic + '</span>' +
      '<h2>Đúng ' + k.dung + '/' + k.so + ' → ' + L.lam + ' ' + k.n + ' ' + L.dv + '</h2>';
    if (k.n) h += '<p class="th-ket-xp">' + N.img('ic-xp') + ' +' + k.xp + ' XP' + (k.sl ? ' · dùng ' + k.sl + ' bao <span lang="zh">饲料</span> → mỗi con thêm 1 sản phẩm' : '') + '</p>';
    else h += '<p>Chưa ' + (k.loai === 'tuoi' ? 'tưới' : 'cho ăn') + ' được ' + L.dv + ' nào — ôn bài rồi thử lại nhé!</p>';
    if (k.con) h += '<p class="th-ket-con">Còn <b>' + k.con + ' ' + L.dv + '</b> ' + (k.loai === 'tuoi' ? 'chưa tưới' : 'đang đói') + '.</p>';
    h += '<div class="nt-hang-nut">' + (k.con && k.luot > 0 && (k.loai !== 'tuoi' || !chanTuoi()) ? '<button type="button" class="nt-nut nt-nut-xanh" data-th-lai>' + L.ic + ' ' + L.nut + ' (' + k.con + ' ' + L.dv + ')</button>' : '') +
      '<button type="button" class="nt-nut" data-th-ve>🏡 Về nông trại</button></div></div>';
    than.innerHTML = h;
    if (k.n) { N.tieng('thu'); if (N.fx && k.dung === k.so) N.fx.mung({ x: innerWidth / 2, y: innerHeight * 0.4 }); }
    var lai = $('[data-th-lai]', than);
    if (lai) lai.addEventListener('click', function () { T.ket = null; batDau(k.loai, lai); });
    $('[data-th-ve]', than).addEventListener('click', function () { T.ket = null; N.dongBang(); });
  }

  N.dangKy('tuoihet', function (than) {
    var c = T.chay || T.ket, L = LOAI[(c && c.loai) || 'tuoi'];
    $('#ntBangTit').textContent = L.nut + ' ' + L.zh;
    N.datTab([], '');
    if (T.chay) return veCau(than);
    if (T.ket) return veKet(than);
    N.dongBang();
  });
})();
