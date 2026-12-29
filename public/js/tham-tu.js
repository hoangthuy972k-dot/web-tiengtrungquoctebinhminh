/* 🕵️ Thám tử chữ Hán (/tham-tu) — mỗi ngày 1 từ bí ẩn / mức. Máy chủ: tham-tu.js
   GET /api/tham-tu?muc= (manh mối, không có đáp án) · POST /api/tham-tu/doan · GET /api/tham-tu/lop (bảng lớp).
   Gõ để tìm từ: /api/tim (chỉ hiện chữ Hán + pinyin, không hiện nghĩa). Khách chơi được, máy tự nhớ (hyv_tham_tu).
   Chuỗi phá án: số ngày liên tiếp em phá được ít nhất 1 vụ (lưu trên máy). */
(function () {
  'use strict';
  var KHOA = 'hyv_tham_tu', KHOA_MUC = 'hyv_tham_tu_muc';
  var $ = function (id) { return document.getElementById(id); };
  var S = { muc: 'de', d: null, cho: false, goiY: [], hen: null, ma: 0 };
  try { if (localStorage.getItem(KHOA_MUC) === 'kho') S.muc = 'kho'; } catch (e) { /* bo qua */ }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function hdr(json) { var h = {}; var t = token(); if (t) h.Authorization = 'Bearer ' + t; if (json) h['Content-Type'] = 'application/json'; return h; }
  function docMay() { try { var x = JSON.parse(localStorage.getItem(KHOA) || 'null'); if (x && typeof x === 'object') return x; } catch (e) { /* bo qua */ } return {}; }
  function ghiMay(x) { try { localStorage.setItem(KHOA, JSON.stringify(x)); } catch (e) { /* bo qua */ } }
  function homQua(ngay) { var t = Date.parse(ngay + 'T00:00:00Z') - 86400000; return new Date(t).toISOString().slice(0, 10); }

  // ket qua cua em hom nay (khach: tren may; dang nhap: may chu, chep xuong may de tinh chuoi)
  function cuaEm() {
    var d = S.d;
    if (!d) return null;
    if (d.dangNhap) return d.cua || { lan: 0, dung: false, xong: false, doan: [] };
    var m = docMay();
    var x = m.ngay === d.ngay && m[d.muc];
    return x || { lan: 0, dung: false, xong: false, doan: [] };
  }
  function luuEm(x) {
    var m = docMay();
    if (m.ngay !== S.d.ngay) { var c = m.chuoi; m = { ngay: S.d.ngay, chuoi: c }; }
    m[S.d.muc] = x;
    if (x.dung) {
      var c2 = m.chuoi || { n: 0, cuoi: '' };
      if (c2.cuoi !== S.d.ngay) { c2.n = c2.cuoi === homQua(S.d.ngay) ? c2.n + 1 : 1; c2.cuoi = S.d.ngay; }
      m.chuoi = c2;
    }
    ghiMay(m);
    veChuoi();
  }
  function veChuoi() {
    var c = docMay().chuoi, el = $('ttChuoi');
    var n = c && S.d && (c.cuoi === S.d.ngay || c.cuoi === homQua(S.d.ngay)) ? c.n : 0;
    el.hidden = !n;
    if (n) el.innerHTML = '🔥 Chuỗi phá án <b>' + n + '</b> ngày';
  }

  function tai() {
    $('ttHoSo').innerHTML = '<p class="tt-cho">Đang mở hồ sơ…</p>';
    fetch('/api/tham-tu?muc=' + S.muc, { headers: hdr() }).then(function (r) { return r.json(); }).then(function (d) {
      if (d.error) throw new Error(d.error);
      S.d = d;
      if (d.dangNhap && d.cua) luuEm(Object.assign({}, d.cua, { dapAn: d.dapAn }));
      ve();
      taiLop();
    }).catch(function (e) {
      $('ttHoSo').innerHTML = '<p class="tt-cho">' + esc(e.message && e.message.length < 120 ? e.message : 'Mất kết nối — em kiểm tra mạng rồi thử lại nhé.') + '</p>';
    });
  }

  function o(lan, x, i) {
    if (i < x.doan.length) return i === x.doan.length - 1 && x.dung ? 'dung' : 'sai';
    return '';
  }
  function ve() {
    var d = S.d, x = cuaEm(), mo = x.xong ? 5 : Math.min(5, 1 + x.lan);
    $('ttSo').textContent = 'Hồ sơ vụ án số ' + d.so + ' · ' + d.ngay.slice(8) + '/' + d.ngay.slice(5, 7) + ' · Mức ' + d.tenMuc;
    var dap = x.xong ? (d.dapAn || x.dapAn) : null;
    var h = '<div class="tt-bi-an" aria-label="Từ bí ẩn có ' + d.soChu + ' chữ">' +
      (dap ? dap.zh.split('').map(function (c) { return '<span class="tt-o-chu is-lo" lang="zh-CN">' + esc(c) + '</span>'; }).join('')
        : new Array(d.soChu + 1).join('<span class="tt-o-chu">?</span>')) +
      (x.xong ? '<span class="tt-dau-moc ' + (x.dung ? 'is-pha' : 'is-thua') + '" aria-hidden="true">' + (x.dung ? 'ĐÃ PHÁ ÁN' : 'KHÉP HỒ SƠ') + '</span>' : '') + '</div>';
    h += '<ol class="tt-manh">' + d.goiY.map(function (g, i) {
      if (i >= mo) return '<li class="tt-mm is-khoa"><span class="tt-mm-ic" aria-hidden="true">🔒</span><span><b>Manh mối ' + (i + 1) + '</b><small>Mở khi em đoán sai thêm ' + (i + 1 - mo) + ' lần</small></span></li>';
      return '<li class="tt-mm' + (i === mo - 1 && !x.xong ? ' is-moi' : '') + '"><span class="tt-mm-ic" aria-hidden="true">' + g.ic + '</span><span><b>' + esc(g.ten) + '</b>' +
        '<span class="tt-mm-nd"' + (g.zh ? ' lang="zh-CN"' : '') + '>' + esc(g.nd) + '</span></span></li>';
    }).join('') + '</ol>';
    h += '<div class="tt-lan" aria-label="Đã đoán ' + x.lan + ' trên ' + d.maxLan + ' lần">' + Array.apply(null, Array(d.maxLan)).map(function (_, i) {
      return '<span class="tt-cham ' + o(x.lan, x, i) + '"></span>';
    }).join('') + '<small>' + (x.xong ? '' : 'Còn ' + (d.maxLan - x.lan) + ' lần đoán') + '</small></div>';
    if (x.doan.length) h += '<p class="tt-da-doan">Đã đoán: ' + x.doan.map(function (z, i) { return '<span lang="zh-CN" class="' + (x.dung && i === x.doan.length - 1 ? 'is-dung' : 'is-sai') + '">' + esc(z) + '</span>'; }).join('') + '</p>';
    if (!x.xong) {
      h += '<div class="tt-doan"><label for="ttNhap">Em nghĩ đó là từ gì?</label>' +
        '<input id="ttNhap" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="Gõ chữ Hán, pinyin hoặc tiếng Việt để tìm…">' +
        '<div class="tt-goi" id="ttGoi" aria-live="polite"></div>' +
        '<p class="tt-nho">Gõ để tìm rồi <b>chạm vào từ</b> em muốn đoán. Có ' + d.soChu + ' chữ Hán.</p></div>';
    } else h += ketQua(x, dap);
    if (!d.dangNhap) h += '<p class="tt-khach">Em đang chơi thử. <a href="/?ve=%2Ftham-tu#dang-nhap">Đăng nhập</a> để nhận ⭐ và vào bảng phá án của lớp.</p>';
    $('ttHoSo').innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.tt-muc [data-muc]'), function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-muc') === S.muc));
    });
    var nhap = $('ttNhap');
    if (nhap) {
      nhap.addEventListener('input', function () { timGoi(nhap.value); });
      nhap.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var v = nhap.value.trim();
        if (/^[\u3400-\u9fff]+$/.test(v)) doan(v);
        else { var a = document.querySelector('#ttGoi [data-doan]'); if (a) doan(a.getAttribute('data-doan')); }
      });
    }
    veChuoi();
  }

  function ketQua(x, dap) {
    if (!dap) return '';
    var sao = x.sao ? '<p class="tt-sao">+' + x.sao + ' ⭐</p>' : '';
    var luu = window.SoTu && window.SoTu.nutHtml ? window.SoTu.nutHtml(dap.zh).replace('<button ', '<button data-st-py="' + esc(dap.py) + '" data-st-vn="' + esc(dap.vn) + '" data-st-hv="' + esc(dap.hv) + '" data-st-u="' + esc('/lessons/' + dap.link.replace('/?hoc=', '') + '.html') + '" ') : '';
    return '<div class="tt-kq ' + (x.dung ? 'is-pha' : 'is-thua') + '">' +
      '<p class="tt-kq-loi">' + (x.dung ? (x.lan === 1 ? 'Thần thám! Đoán trúng ngay lần đầu 🎯' : 'Giỏi lắm! Em phá án ở lần thứ ' + x.lan + ' 🎉') : 'Vụ này khó thật. Mai em thử vụ mới nhé 💪') + '</p>' + sao +
      '<div class="tt-tu"><button type="button" class="tt-nghe" data-nghe="' + esc(dap.zh) + '" aria-label="Nghe ' + esc(dap.zh) + '">🔊</button>' +
      '<span class="tt-tu-zh" lang="zh-CN">' + esc(dap.zh) + '</span><span class="tt-tu-py">' + esc(dap.py) + '</span></div>' +
      '<p class="tt-tu-vn">' + esc(dap.vn) + ' <span>· Hán Việt: ' + esc(dap.hv) + '</span></p>' +
      (dap.ex ? '<p class="tt-tu-ex"><span lang="zh-CN">' + esc(dap.ex) + '</span>' + (dap.exVn ? '<small>' + esc(dap.exVn) + '</small>' : '') + '</p>' : '') +
      '<div class="tt-kq-nut">' + luu + '<a class="tt-nut" href="' + esc(dap.link) + '">📖 Học ' + esc(dap.cap) + ' · Bài ' + esc(dap.so) + '</a>' +
      '<button type="button" class="tt-nut tt-nut-chinh" id="ttKhoe">📣 Khoe kết quả</button></div>' +
      '<p class="tt-hen" id="ttHen"></p></div>';
  }

  function timGoi(q) {
    clearTimeout(S.hen);
    q = String(q || '').trim();
    var o2 = $('ttGoi');
    if (!q) { o2.innerHTML = ''; return; }
    S.hen = setTimeout(function () {
      var ma = ++S.ma;
      fetch('/api/tim?q=' + encodeURIComponent(q)).then(function (r) { return r.json(); }).then(function (d) {
        if (ma !== S.ma || !$('ttGoi')) return;
        var x = cuaEm();
        var ds = (d.tu || []).filter(function (w) { return /^[\u3400-\u9fff]+$/.test(w.zh) && x.doan.indexOf(w.zh) < 0; }).slice(0, 8);
        $('ttGoi').innerHTML = ds.length ? ds.map(function (w) {
          return '<button type="button" data-doan="' + esc(w.zh) + '"><span lang="zh-CN">' + esc(w.zh) + '</span><small>' + esc(w.py) + '</small></button>';
        }).join('') : '<p class="tt-nho">Chưa thấy từ nào — em thử gõ cách khác nhé.</p>';
      }).catch(function () { /* bo qua */ });
    }, 220);
  }

  function doan(zh) {
    if (S.cho || !S.d) return;
    var x = cuaEm();
    if (x.xong || x.doan.indexOf(zh) >= 0) return;
    S.cho = true;
    var body = { muc: S.muc, zh: zh };
    if (!S.d.dangNhap) body.lan = x.lan + 1;
    fetch('/api/tham-tu/doan', { method: 'POST', headers: hdr(true), body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r.error) { alert(r.error); return; }
        if (r.trung) return;
        var moi = { lan: r.lan, dung: r.dung, xong: r.xong, doan: x.doan.concat([zh]), dapAn: r.dapAn, sao: r.sao || 0 };
        if (S.d.dangNhap) { S.d.cua = moi; S.d.dapAn = r.dapAn; }
        luuEm(moi);
        ve();
        if (!r.dung && !r.xong) {
          var n = $('ttNhap'); if (n) n.focus();
          var mm = document.querySelector('.tt-mm.is-moi'); if (mm && mm.scrollIntoView) mm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          var kq = document.querySelector('.tt-kq'); if (kq && kq.scrollIntoView) kq.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (r.dung && r.dapAn && window.DocZh) try { window.DocZh.doc(r.dapAn.zh, { m: 'tu' }); } catch (e) { /* bo qua */ }
          taiLop();
        }
      })
      .catch(function () { alert('Mất kết nối — em thử lại nhé.'); })
      .then(function () { S.cho = false; });
  }

  function khoe() {
    var x = cuaEm(), d = S.d;
    var o3 = x.doan.map(function (_, i) { return x.dung && i === x.doan.length - 1 ? '🟩' : '🟥'; }).join('');
    var txt = '🕵️ Thám tử chữ Hán #' + d.so + ' (' + d.tenMuc + ')\n' + o3 + ' ' + (x.dung ? x.lan : 'X') + '/' + d.maxLan + '\nEm phá được án hôm nay không? ' + location.origin + '/tham-tu';
    if (navigator.share) { navigator.share({ text: txt }).catch(function () { /* bo qua */ }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { var b = $('ttKhoe'); if (b) b.textContent = '✓ Đã chép — dán gửi bạn nhé'; });
  }

  function taiLop() {
    var t = token(), el = $('ttLop');
    if (!t) { el.hidden = true; return; }
    fetch('/api/tham-tu/lop', { headers: hdr() }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.lop) { el.hidden = true; return; }
      var ds = d.ds;
      el.innerHTML = '<h2>👥 Bảng phá án lớp ' + esc(d.lop) + ' hôm nay</h2>' +
        (ds.length ? '<ol>' + ds.map(function (r) {
          return '<li class="' + (r.la ? 'is-em' : '') + '"><span class="tt-l-ten">' + esc(r.ten) + (r.la ? ' (em)' : '') + '</span>' +
            '<span class="tt-l-muc">' + (r.muc === 'kho' ? 'Khó' : 'Dễ') + '</span>' +
            '<span class="tt-l-kq ' + (r.dung ? 'is-dung' : 'is-sai') + '">' + (r.dung ? r.lan + '/6' : '✗') + '</span></li>';
        }).join('') + '</ol>' : '<p class="tt-nho">Chưa bạn nào phá án hôm nay — em là người đầu tiên nhé!</p>') +
        '<p class="tt-nho">' + ds.filter(function (r) { return r.dung; }).length + ' lượt phá án · lớp có ' + d.tong + ' bạn</p>';
      el.hidden = false;
    }).catch(function () { /* bo qua */ });
  }

  // dem nguoc toi vu an moi (0:00 gio Viet Nam)
  setInterval(function () {
    var el = $('ttHen');
    if (!el) return;
    var vn = Date.now() + 7 * 3600000, con = 86400000 - (vn % 86400000);
    var g = Math.floor(con / 3600000), p = Math.floor(con / 60000) % 60, s = Math.floor(con / 1000) % 60;
    el.textContent = '⏳ Vụ án mới sau ' + g + ':' + (p < 10 ? '0' : '') + p + ':' + (s < 10 ? '0' : '') + s;
  }, 1000);

  document.addEventListener('click', function (e) {
    var m = e.target.closest('.tt-muc [data-muc]');
    if (m) { S.muc = m.getAttribute('data-muc'); try { localStorage.setItem(KHOA_MUC, S.muc); } catch (er) { /* bo qua */ } tai(); return; }
    var g = e.target.closest('#ttGoi [data-doan]');
    if (g) { doan(g.getAttribute('data-doan')); return; }
    var n = e.target.closest('[data-nghe]');
    if (n) { if (window.DocZh) window.DocZh.doc(n.getAttribute('data-nghe'), { m: 'tu' }); return; }
    if (e.target.closest('#ttKhoe')) khoe();
  });
  tai();
})();
