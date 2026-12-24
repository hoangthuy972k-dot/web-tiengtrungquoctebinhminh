/* Hoi thoai kieu "doan chat" (2026-12-14, cô: "làm tiếp cho hội thoại cuốn hơn đi").
   Chi ve giao dien; diem, sao, luu giua chung do app.js (dpVeCuon) lo.
     HoiThoai.dau(o)            html tieu de canh + thanh buoc
     HoiThoai.may(hop, o)       may nghe: nhan vat + nut phat to + keo + doc cham (giu nguyen audio dang phat)
     HoiThoai.hoi(hop, o)       cau hoi nghe hieu, moi lan 1 cau
     HoiThoai.batTu(hop, o)     bai khong co cau hoi nghe (HSK 1 cu, YCT): nghe thay tu nao trong 5–6 tu
     HoiThoai.moDan(than, o)    tin nhan hien tung cau, co luc dung lai cho em nho cau dap
     HoiThoai.baLuot(hop, o)    (2026-12-24) nghe 3 luot giam ho tro sau phan nghe hieu: 1 chu + pinyin + nghia,
                                2 chi chu Han, 3 chi nghe (cham de hien tung cau) — can DocCap (doc-cap.js)
   hoi() / batTu() nhan them o.sau(hop): xong phan nghe thi ve tiep phan 3 luot ben duoi (khong co nut sang buoc 2 rieng).
   Nut toc do o may nghe (0,5× … 1,5×) dung chung 'hyv_doc_toc' voi trinh doc (su kien 'hyv-doc-toc').
   Dung chung kieu nut / the cua hoc-tu.css (.ht-the .ht-nut .ht-chon). */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function xao(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function chu(s) { return String(s || '').replace(/[^㐀-鿿]/g, ''); }
  function moi(ds, fn) { Array.prototype.forEach.call(ds, fn); }
  var HAN = /[㐀-鿿]/;
  var MUI = ' <span aria-hidden="true">▶</span>';
  var TOC = [0.5, 0.75, 1, 1.25, 1.5];
  function tocDoc() { var v = 1; try { v = parseFloat(localStorage.getItem('hyv_doc_toc')); } catch (e) { /* bo qua */ } return TOC.indexOf(v) >= 0 ? v : 1; }
  function tenToc(x) { return String(x).replace('.', ',') + '×'; }
  var IC = {
    phat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    dung: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/></svg>'
  };

  /* ---- tieu de canh + cac buoc ---- */
  function dau(o) {
    var ten = String(o.scene.scene || '').split('·'), zh = ten.length > 1 ? ten[0].trim() : '', vn = (ten[1] || ten[0] || '').trim(), phu = vn.match(/^([^（(]{3,}?)\s*[（(](.+?)[)）]\s*$/);
    if (phu) vn = phu[1];
    return '<div class="hth-dau"><h2>' + esc(vn) + '</h2>' + (zh ? '<p class="hanzi" lang="zh">' + esc(zh) + '</p>' : '') + (phu ? '<p>' + esc(phu[2]) + '</p>' : '') + '</div>' +
      '<ol class="hth-buoc" style="--so:' + o.buocs.length + '">' + o.buocs.map(function (b, i) {
        var vt = o.buocs.map(function (x) { return x.n; }).indexOf(o.buoc);
        return '<li class="' + (i === vt ? 'is-nay' : i < vt ? 'is-xong' : '') + '"><button type="button" data-dpb="' + b.n + '"' + (i === vt ? ' aria-current="step"' : '') + '>' +
          '<i aria-hidden="true"></i><span>' + b.ten + '</span></button></li>';
      }).join('') + '</ol>';
  }

  /* ---- may nghe ---- */
  function gio(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function may(hop, o) {
    if (hop.getAttribute('data-src') === (o.src || '') && hop.querySelector('.hth-may')) return;
    hop.setAttribute('data-src', o.src || '');
    var nv = o.scene.anh ? '<img class="hth-anh" src="' + o.scene.anh + '" alt="" draggable="false">'
      : '<div class="hth-nv" aria-hidden="true">' + o.vai.map(function (sp, i) {
        return '<span class="hth-mat" style="--i:' + i + '">' + o.avatar(sp) + '</span>';
      }).join('<span class="hth-song"><i></i><i></i><i></i></span>') + (o.vai.length < 2 ? '<span class="hth-song"><i></i><i></i><i></i></span>' : '') + '</div>';
    if (hop._dungDoc) hop._dungDoc();
    hop.toggleAttribute('data-may-doc', !o.src);
    if (!o.src) { hop.innerHTML = '<div class="hth-may">' + nv + '<div class="hth-dk"></div></div>'; mayDoc(hop, o); return; }
    hop.innerHTML = '<div class="hth-may">' + nv + '<audio preload="none" src="' + o.src + '"></audio>' +
      '<div class="hth-dk"><button type="button" class="hth-phat" aria-label="Nghe đoạn hội thoại">' + IC.phat + '</button>' +
      '<input type="range" class="hth-keo" min="0" max="1000" value="0" aria-label="Tua đoạn nghe"><span class="hth-gio">0:00</span>' +
      '<button type="button" class="hth-cham" aria-label="Tốc độ nghe: ' + tenToc(tocDoc()) + '. Bấm để đổi">' + tenToc(tocDoc()) + '</button></div></div>';
    var m = hop.querySelector('.hth-may'), au = hop.querySelector('audio'), nut = hop.querySelector('.hth-phat'), keo = hop.querySelector('.hth-keo'), g = hop.querySelector('.hth-gio'), cham = hop.querySelector('.hth-cham'), dangKeo = false;
    function ve() {
      var chay = !au.paused && !au.ended;
      m.classList.toggle('dang-phat', chay);
      nut.innerHTML = chay ? IC.dung : IC.phat;
      nut.setAttribute('aria-label', chay ? 'Tạm dừng' : 'Nghe đoạn hội thoại');
    }
    nut.addEventListener('click', function () {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (au.paused) { var p = au.play(); if (p && p.catch) p.catch(function () { ve(); }); } else au.pause();
    });
    ['play', 'pause', 'ended'].forEach(function (e) { au.addEventListener(e, ve); });
    au.addEventListener('timeupdate', function () {
      g.textContent = gio(au.currentTime) + (au.duration ? ' / ' + gio(au.duration) : '');
      if (!dangKeo && au.duration) { keo.value = au.currentTime / au.duration * 1000; keo.style.setProperty('--da', keo.value / 10 + '%'); }
    });
    keo.addEventListener('input', function () { dangKeo = true; keo.style.setProperty('--da', keo.value / 10 + '%'); });
    keo.addEventListener('change', function () { dangKeo = false; if (au.duration) au.currentTime = keo.value / 1000 * au.duration; });
    // Toc do: bam de doi 0,5× → 0,75× → 1× → 1,25× → 1,5× (dung chung voi trinh doc 3 luot)
    function apToc() {
      var x = tocDoc();
      try { au.playbackRate = au.defaultPlaybackRate = x; } catch (e) { /* bo qua */ }
      cham.textContent = tenToc(x);
      cham.setAttribute('aria-label', 'Tốc độ nghe: ' + tenToc(x) + '. Bấm để đổi');
      cham.classList.toggle('is-doi', x !== 1);
    }
    function khiToc() { if (!document.body.contains(cham)) { window.removeEventListener('hyv-doc-toc', khiToc); return; } apToc(); }
    window.addEventListener('hyv-doc-toc', khiToc);
    apToc();
    cham.addEventListener('click', function () {
      var x = TOC[(TOC.indexOf(tocDoc()) + 1) % TOC.length];
      try { localStorage.setItem('hyv_doc_toc', String(x)); } catch (e) { /* bo qua */ }
      try { window.dispatchEvent(new CustomEvent('hyv-doc-toc', { detail: { toc: x } })); } catch (e) { apToc(); }
    });
    au.addEventListener('error', function () {
      var dk = hop.querySelector('.hth-dk');
      if (dk) { hop.setAttribute('data-may-doc', ''); mayDoc(hop, o); }
    });
  }
  // Khong co / hong audio goc: may doc lan luot ca doan. o.doc(zh, xong)
  function mayDoc(hop, o) {
    var dk = hop.querySelector('.hth-dk'), m = hop.querySelector('.hth-may'), lan = 0, chay = false;
    if (!o.doc) { dk.outerHTML = '<p class="hth-thieu">Đoạn này chưa có audio. Em xem luôn từng câu nhé.</p>'; return; }
    dk.innerHTML = '<button type="button" class="hth-phat" aria-label="Nghe máy đọc cả đoạn">' + IC.phat + '</button><b class="hth-doc">Nghe máy đọc cả đoạn</b>';
    var nut = dk.querySelector('.hth-phat');
    function ve(c) { chay = c; m.classList.toggle('dang-phat', c); nut.innerHTML = c ? IC.dung : IC.phat; nut.setAttribute('aria-label', c ? 'Dừng' : 'Nghe máy đọc cả đoạn'); }
    hop._dungDoc = function () { if (!chay) return; lan++; ve(false); if (window.speechSynthesis) window.speechSynthesis.cancel(); };
    function cau(i, ma) {
      if (ma !== lan) return;
      if (i >= o.scene.lines.length || !m.offsetHeight) { ve(false); return; }
      o.doc(o.scene.lines[i].zh, function () { setTimeout(function () { cau(i + 1, ma); }, 350); });
    }
    nut.addEventListener('click', function () { if (chay) { hop._dungDoc(); return; } ve(true); cau(0, ++lan); });
  }
  function dungMay(hop) { var a = hop && hop.querySelector('audio'); if (a && !a.paused) a.pause(); if (hop && hop._dungDoc) hop._dungDoc(); }

  /* ---- cau hoi nghe hieu: moi lan 1 cau ----
     o: { quiz, tra (state.answers), ghi(qi, oi, dung), tiep(), bo(), nutTiep } */
  function hoi(hop, o) {
    function cau() {
      var qi = -1;
      o.quiz.some(function (_, i) { if (o.tra[i] === undefined) { qi = i; return true; } return false; });
      if (qi < 0) { tong(); return; }
      var q = o.quiz[qi], zh = HAN.test(q.opts.join('')), dai = zh && Math.max.apply(null, q.opts.map(function (x) { return x.length; })) > 7;
      hop.innerHTML = '<div class="ht-the hth-hoi"><p class="ht-hoi">Nghe rồi chọn · câu ' + (qi + 1) + '/' + o.quiz.length + '</p>' +
        '<div class="hth-cauhoi' + (HAN.test(q.q) ? ' hanzi' : '') + '">' + q.q + '</div>' +
        // HSK 1–2: cau hoi co pinyin + nghia (nguoi moi chua doc duoc chu Han)
        (q.py ? '<div class="hth-py">' + q.py + '</div>' : '') + (q.vn ? '<div class="hth-vn">' + q.vn + '</div>' : '') +
        '<div class="ht-pa' + (dai || !zh ? ' la-vn' : q.opts.length === 3 ? (Math.max.apply(null, q.opts.map(function (x) { return x.length; })) < 5 ? ' hth-bat' : ' la-vn') : '') + '">' + q.opts.map(function (x, i) { return '<button type="button" class="ht-chon' + (zh ? ' hanzi' : '') + (dai ? ' is-dai' : '') + '">' + x + (q.optsPy && q.optsPy[i] ? '<small class="hth-opy">' + q.optsPy[i] + '</small>' : '') + '</button>'; }).join('') + '</div></div>' +
        '<div class="ht-kq" aria-live="polite"><button type="button" class="ht-lui" data-hth-bo>' + (o.nutBo || 'Bỏ qua, xem luôn hội thoại') + '</button></div>';
      var nut = hop.querySelectorAll('.ht-chon'), kq = hop.querySelector('.ht-kq');
      hop.querySelector('[data-hth-bo]').addEventListener('click', o.bo);
      moi(nut, function (b, oi) {
        b.addEventListener('click', function () {
          var dung = oi === q.ans;
          moi(nut, function (x, i) { x.disabled = true; if (i === q.ans) x.classList.add('la-dung'); else if (i === oi) x.classList.add('la-sai'); });
          o.ghi(qi, oi, dung);
          if (dung) {
            kq.innerHTML = '<p class="ht-ok">Tai thính quá!</p>';
            setTimeout(function () { if (hop.contains(b)) cau(); }, 900);
          } else {
            kq.innerHTML = '<p class="ht-no">Chưa đúng, đáp án là <b' + (zh ? ' class="hanzi"' : '') + '>' + q.opts[q.ans] + '</b>' + (q.optsVn && q.optsVn[q.ans] ? ' (' + q.optsVn[q.ans] + ')' : '') + '.</p><button type="button" class="ht-nut">Tiếp' + MUI + '</button>';
            kq.querySelector('button').addEventListener('click', cau);
          }
        });
      });
    }
    function tong() {
      var dung = o.quiz.filter(function (q, i) { return o.tra[i] === q.ans; }).length;
      if (o.sau) {
        hop.innerHTML = '<div class="ht-the ht-het hth-gon"><p class="ht-to">Nghe đúng ' + dung + '/' + o.quiz.length + ' câu</p>' +
          '<p class="ht-phu">' + (dung === o.quiz.length ? 'Tai thính lắm!' : 'Không sao, nghe lại 3 lượt là rõ ngay.') + ' Giờ nghe lại 3 lượt bên dưới, mỗi lượt bớt chữ đi một chút.</p></div>';
        o.sau(hop);
        return;
      }
      hop.innerHTML = '<div class="ht-the ht-het"><p class="ht-to">Nghe đúng ' + dung + '/' + o.quiz.length + ' câu</p>' +
        '<p class="ht-phu">' + (dung === o.quiz.length ? 'Giờ xem các bạn ấy nói gì nhé.' : 'Không sao, xem chữ là sáng ra ngay.') + '</p>' +
        '<button type="button" class="ht-nut">' + o.nutTiep + MUI + '</button></div>';
      hop.querySelector('.ht-nut').addEventListener('click', o.tiep);
    }
    cau();
  }

  /* ---- khong co cau hoi nghe: bat tu nghe thay ----
     o: { scene, tu (vocabData), tieng(dung), tiep(), nutTiep } */
  function batTu(hop, o) {
    var bai = chu(o.scene.lines.map(function (l) { return l.zh; }).join('|'));
    var py = function (s) { return String(s || '').toLowerCase().replace(/[^a-zà-ỹāēīōūǖáéíóúǘǎěǐǒǔǚàèìòùǜ]/g, ''); };
    var tatPy = py(o.scene.lines.map(function (l) { return l.py; }).join(''));
    var co = [], khong = [];
    o.tu.forEach(function (v) {
      var z = chu(v.zh);
      if (!z) return;
      if (bai.indexOf(z) >= 0) co.push(v);
      // tu gay nhieu: khong co trong bai, doc len cung khong giong am nao trong bai (他 / 她…)
      else if (py(v.py) && tatPy.indexOf(py(v.py)) < 0) khong.push(v);
    });
    co = xao(co).slice(0, 3); khong = xao(khong).slice(0, 3);
    var nut = '<button type="button" class="ht-nut" data-hth-tiep>' + o.nutTiep + MUI + '</button>';
    if (co.length < 2 || khong.length < 2) {
      if (o.sau) { hop.innerHTML = '<div class="ht-the hth-gon"><p class="ht-phu">Nghe 3 lượt, mỗi lượt bớt chữ đi một chút — đoán xem các bạn ấy đang nói chuyện gì.</p></div>'; o.sau(hop); return; }
      hop.innerHTML = '<div class="ht-the"><p class="ht-phu">Nghe 1–2 lần, đoán xem các bạn ấy đang nói chuyện gì.</p>' + nut + '</div>';
      hop.querySelector('[data-hth-tiep]').addEventListener('click', o.tiep);
      return;
    }
    var ds = xao(co.concat(khong)), con = co.length;
    hop.innerHTML = '<div class="ht-the hth-hoi"><p class="ht-hoi">Bắt từ: em nghe thấy ' + con + ' từ nào?</p><div class="ht-pa hth-bat">' +
      ds.map(function (v) { return '<button type="button" class="ht-chon hanzi" lang="zh">' + esc(v.zh) + '</button>'; }).join('') + '</div></div>' +
      '<div class="ht-kq" aria-live="polite"><button type="button" class="ht-lui" data-hth-tiep>Bỏ qua, xem luôn hội thoại</button></div>';
    hop.querySelector('[data-hth-tiep]').addEventListener('click', o.tiep);
    var ns = hop.querySelectorAll('.ht-chon');
    moi(ns, function (b, i) {
      b.addEventListener('click', function () {
        var dung = co.indexOf(ds[i]) >= 0;
        b.disabled = true;
        b.classList.add(dung ? 'la-dung' : 'la-sai');
        o.tieng(dung);
        if (dung && --con === 0) {
          moi(ns, function (x) { x.disabled = true; });
          var kq = hop.querySelector('.ht-kq');
          if (o.sau) { kq.innerHTML = '<p class="ht-ok">Bắt đủ ' + co.length + ' từ rồi! Giờ nghe 3 lượt bên dưới nhé.</p>'; o.sau(hop); return; }
          kq.innerHTML = '<p class="ht-ok">Bắt đủ ' + co.length + ' từ rồi!</p>' + nut;
          kq.querySelector('button').addEventListener('click', o.tiep);
        }
      });
    });
  }

  /* ---- tin nhan hien dan ----
     o: { scene, tt (trang thai luu: tt.hien = so cau da hien), khac (cau cua cac doan khac), ten(sp), loa(zh), tieng(dung), ghi(li), luu(), het(vuaXong) } */
  function diemDoan(scene) {
    var ls = scene.lines, ra = [];
    ls.forEach(function (l, i) {
      if (i < 1 || (l.sp || 0) === (ls[i - 1].sp || 0)) return;
      var n = chu(l.zh).length;
      if (n < 2 || n > 26) return;
      ra.push({ i: i, hoi: /[？?]\s*$/.test(ls[i - 1].zh) ? 1 : 0 });
    });
    // toi da 2 cho dung (doan dai 8 cau tro len: 3), uu tien cau dap sau cau hoi, khong dung lien 2 cau
    var lay = [], max = ls.length >= 8 ? 3 : 2;
    ra.sort(function (a, b) { return b.hoi - a.hoi || a.i - b.i; }).forEach(function (x) {
      if (lay.length < max && lay.every(function (y) { return Math.abs(y - x.i) > 1; })) lay.push(x.i);
    });
    return lay;
  }
  function moDan(than, o) {
    var hop = than.querySelector('.dp-lines');
    if (!hop) return;
    var ls = o.scene.lines, N = ls.length, dong = hop.querySelectorAll('.dp-line[data-li]');
    var doan = new Set(ls.map(function (l) { return l.sp || 0; })).size > 1 ? diemDoan(o.scene) : [], daDoan = {};
    var them = document.createElement('div');
    them.className = 'hth-them';
    hop.parentNode.insertBefore(them, hop.nextSibling);
    function an() { moi(dong, function (d) { d.classList.toggle('hth-an', +d.getAttribute('data-li') >= o.tt.hien); }); }
    function song() { return than.contains(them); }
    function nhieu(li) {
      var c = chu(ls[li].zh), kho = o.khac.concat(ls.slice(li + 1).map(function (l) { return l.zh; }));
      var ra = [], thay = {}; thay[c] = 1;
      xao(kho).sort(function (a, b) { return Math.abs(chu(a).length - c.length) - Math.abs(chu(b).length - c.length); }).forEach(function (z) {
        var k = chu(z);
        if (ra.length < 2 && k.length > 1 && k.length < 30 && !thay[k] && k.indexOf(c) < 0 && c.indexOf(k) < 0) { thay[k] = 1; ra.push(z); }
      });
      return ra;
    }
    function hienCau(li) {
      o.tt.hien = li + 1;
      an();
      var d = hop.querySelector('.dp-line[data-li="' + li + '"]');
      if (d) { d.classList.add('hth-moi'); }
      o.luu();
      o.loa(ls[li].zh);
      if (o.tt.hien >= N) { than.classList.remove('hth-mo'); them.remove(); o.het(true); }
      else nutTiep();
      if (d && d.scrollIntoView) { var cuoi = song() ? them : d; cuoi.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
    function nutTiep() {
      them.innerHTML = '<button type="button" class="ht-nut" data-hth-sau>Câu tiếp theo' + MUI + '</button>' +
        '<p class="ht-ghi">' + o.tt.hien + '/' + N + ' câu · <button type="button" class="ht-lui" data-hth-het>Hiện cả đoạn</button></p>';
      them.querySelector('[data-hth-sau]').addEventListener('click', sau);
      them.querySelector('[data-hth-het]').addEventListener('click', function () {
        o.tt.hien = N; an(); than.classList.remove('hth-mo'); them.remove(); o.luu(); o.het(true);
      });
    }
    function sau() {
      var li = o.tt.hien, l = ls[li];
      if (doan.indexOf(li) >= 0 && !daDoan[li]) {
        var ra = nhieu(li);
        if (ra.length === 2) { hoiDap(li, ra); return; }
      }
      // "dang go…" mot chut cho giong nhan tin that
      var b = (l.sp || 0) % 2 === 1;
      them.innerHTML = '<div class="hth-go' + (b ? ' is-b' : '') + '"><i></i><i></i><i></i></div>';
      setTimeout(function () { if (song()) hienCau(li); }, 420);
    }
    function hoiDap(li, ra) {
      daDoan[li] = 1;
      var pa = xao([ls[li].zh].concat(ra));
      them.innerHTML = '<div class="hth-nho"><p class="ht-hoi">Nhớ lại xem: trong bài, <b>' + esc(o.ten(ls[li].sp || 0)) + '</b> nói câu nào tiếp?</p>' +
        pa.map(function (z) { return '<button type="button" class="ht-chon hanzi is-dai" lang="zh">' + z + '</button>'; }).join('') + '</div>';
      var ns = them.querySelectorAll('.ht-chon');
      moi(ns, function (b, i) {
        b.addEventListener('click', function () {
          var dung = pa[i] === ls[li].zh;
          moi(ns, function (x, k) { x.disabled = true; if (pa[k] === ls[li].zh) x.classList.add('la-dung'); else if (k === i) x.classList.add('la-sai'); });
          if (dung) o.ghi(li); else o.tieng(false);
          setTimeout(function () { if (song()) hienCau(li); }, dung ? 700 : 1500);
        });
      });
      them.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    if (o.tt.hien >= N) { them.remove(); o.het(false); return; }
    than.classList.add('hth-mo');
    if (!o.tt.hien) { o.tt.hien = 0; an(); hienCau(0); } else { an(); nutTiep(); }
  }

  /* ---- nghe 3 luot giam ho tro (2026-12-24) ----
     o: { tt (trang thai doan: tt.ba = { l, xong }), luu(), dong (scene.lines), cap, tu, tuBai, audio() (<audio> ca doan | null),
          tenVai(sp), url, tiep() (sang buoc Doc theo), onLam() } */
  var LUOT = [
    { ten: 'Chữ + pinyin + nghĩa', che: 'du', meo: 'Nghe và nhìn đủ chữ Hán, pinyin, nghĩa. Chạm từ nào chưa biết để xem.' },
    { ten: 'Chỉ chữ Hán', che: 'chu', meo: 'Bỏ pinyin và nghĩa: nghe và nhìn chữ Hán. Quên từ nào thì chạm vào từ đó.' },
    { ten: 'Chỉ nghe', che: 'nghe', meo: 'Không nhìn chữ, chỉ nghe. Câu nào chưa nghe ra thì chạm vào câu đó để xem.' }
  ];
  function baLuot(hop, o) {
    if (!window.DocCap) return;
    var tt = o.tt.ba && o.tt.ba.l ? o.tt.ba : (o.tt.ba = { l: 1, xong: [] });
    if (!tt.xong) tt.xong = [];
    var ke = null;
    function ve(tuPhat) {
      var l = tt.l, L = LUOT[l - 1], du = tt.xong.length >= 3;
      hop.innerHTML = '<section class="hth-3l" aria-label="Nghe 3 lượt">' +
        '<div class="hth-3l-dau"><b>Nghe 3 lượt</b><span>Mỗi lượt bớt chữ đi một chút — tai quen dần với bài.</span></div>' +
        '<ol class="hth-3l-buoc">' + LUOT.map(function (x, i) {
          var n = i + 1, xong = tt.xong.indexOf(n) >= 0;
          return '<li class="' + (n === l ? 'is-nay' : '') + (xong ? ' is-xong' : '') + '"><button type="button" data-3l="' + n + '"' + (n === l ? ' aria-current="step"' : '') + '>' +
            '<i aria-hidden="true">' + (xong ? '✓' : n) + '</i><span>' + x.ten + '</span></button></li>';
        }).join('') + '</ol>' +
        '<p class="hth-3l-meo"><b>Lượt ' + l + ':</b> ' + L.meo + '</p>' +
        '<div class="hth-3l-phat-hang"><button type="button" class="ht-nut hth-3l-phat">' + IC.phat + '<span>Nghe lượt ' + l + '</span></button></div>' +
        '<div class="hth-3l-ke"></div>' +
        '<div class="hth-3l-sau" aria-live="polite"></div>' +
        '<p class="hth-3l-di"><button type="button" class="' + (du ? 'ht-nut' : 'ht-lui') + '" data-3l-tiep>' + (du ? 'Xem các bạn ấy nói gì' : 'Bỏ qua, sang phần Đọc theo') + MUI + '</button></p>' +
      '</section>';
      var nutPhat = hop.querySelector('.hth-3l-phat');
      ke = window.DocCap.ke(hop.querySelector('.hth-3l-ke'), {
        dong: o.dong, cap: o.cap, tu: o.tu, tuBai: o.tuBai, audio: o.audio ? o.audio() : null, che: L.che, pyMacDinh: 'hien',
        tenVai: o.tenVai, url: o.url, cuoi: L.che !== 'nghe',
        onPhat: function () { if (o.onLam) o.onLam(); },
        onTrangThai: function (chay) {
          if (!hop.contains(nutPhat)) return;
          nutPhat.innerHTML = (chay ? IC.dung + '<span>Dừng</span>' : IC.phat + '<span>' + (tt.xong.indexOf(l) >= 0 ? 'Nghe lại lượt ' : 'Nghe lượt ') + l + '</span>');
        },
        onHet: function () {
          if (tt.xong.indexOf(l) < 0) tt.xong.push(l);
          if (o.luu) o.luu();
          var sau = hop.querySelector('.hth-3l-sau');
          if (!sau) return;
          var b = hop.querySelector('[data-3l="' + l + '"]');
          if (b) { b.parentNode.classList.add('is-xong'); b.querySelector('i').textContent = '✓'; }
          if (l < 3) {
            sau.innerHTML = '<div class="hth-3l-xong"><b>Xong lượt ' + l + '!</b><button type="button" class="ht-nut" data-3l-sang="' + (l + 1) + '">Sang lượt ' + (l + 1) + ': ' + LUOT[l].ten + MUI + '</button></div>';
          } else {
            sau.innerHTML = '<div class="hth-3l-xong"><b>Xong cả 3 lượt — tai em quen bài rồi!</b></div>';
            var di = hop.querySelector('[data-3l-tiep]');
            if (di) { di.className = 'ht-nut'; di.innerHTML = 'Xem các bạn ấy nói gì' + MUI; }
          }
          var sang = sau.querySelector('[data-3l-sang]');
          if (sang) { sang.addEventListener('click', function () { tt.l = +sang.getAttribute('data-3l-sang'); if (o.luu) o.luu(); ve(true); }); sang.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        }
      });
      nutPhat.addEventListener('click', function () { if (ke.dangChay()) ke.dung(); else ke.phat(); });
      moi(hop.querySelectorAll('[data-3l]'), function (b) {
        b.addEventListener('click', function () { var n = +b.getAttribute('data-3l'); if (n === tt.l) return; ke.dung(); tt.l = n; if (o.luu) o.luu(); ve(false); });
      });
      hop.querySelector('[data-3l-tiep]').addEventListener('click', function () { ke.dung(); o.tiep(); });
      if (tuPhat) {
        var dau = hop.querySelector('.hth-3l');
        if (dau && dau.scrollIntoView) dau.scrollIntoView({ block: 'start', behavior: 'smooth' });
        ke.phat();
      }
    }
    ve(false);
  }

  window.HoiThoai = { dau: dau, may: may, dungMay: dungMay, hoi: hoi, batTu: batTu, moDan: moDan, diemDoan: diemDoan, baLuot: baLuot };
})();
