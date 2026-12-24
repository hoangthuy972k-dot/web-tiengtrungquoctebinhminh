/* Trang /so-tu: danh sach tu em da luu (SoTu — so-tu.js) + 2 cach on: Lat the, Nghe chon tu. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var giong = null;
  function noi(t) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    if (!giong) giong = (speechSynthesis.getVoices() || []).filter(function (v) { return /zh[-_]CN|cmn/i.test(v.lang); })[0] || null;
    var u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = 0.85; if (giong) u.voice = giong;
    speechSynthesis.speak(u);
  }
  var LOA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a3.5 3.5 0 0 1 0 6M18.5 6.5a7 7 0 0 1 0 11"/></svg>';
  function tenBai(u) {
    var m = /\/lessons\/(?:([a-z]+\d*(?:v3)?)-)?bai-(\d+)\.html/.exec(u || '');
    if (!m) return '';
    var cap = { hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6', dingshi: '顶石中文', hsk1v3: 'HSK 1 (3.0)', hsk2v3: 'HSK 2 (3.0)', hsk3v3: 'HSK 3 (3.0)', hsk4v3: 'HSK 4 (3.0)', yct: 'YCT' }[m[1] || 'hsk2'] || (m[1] || '').toUpperCase();
    return cap + ' · Bài ' + m[2];
  }

  var tim = '';
  function ve() {
    var ds = SoTu.ds();
    $('stTrong').hidden = !!ds.length;
    $('stCo').hidden = !ds.length;
    $('stDsHop').hidden = !ds.length;
    if (!ds.length) { $('stOn').hidden = true; return; }
    $('stDem').textContent = ds.length + ' từ trong sổ';
    $('stPhu').textContent = 'Các từ này được ưu tiên trong lịch Ôn tập ngắt quãng. Ôn thêm ở đây bất cứ lúc nào.';
    $('stNghe').disabled = ds.length < 4;
    $('stNghe').textContent = ds.length < 4 ? 'Nghe chọn từ (cần 4 từ)' : 'Nghe chọn từ';
    var q = tim.toLowerCase();
    var loc = ds.filter(function (t) { return !q || (t.zh + ' ' + (t.py || '') + ' ' + (t.vn || '')).toLowerCase().indexOf(q) >= 0; });
    $('stDs').innerHTML = loc.length ? loc.map(function (t) {
      return '<li class="st-tu">' +
        '<button type="button" class="st-loa" data-noi="' + esc(t.zh) + '" aria-label="Nghe ' + esc(t.zh) + '">' + LOA + '</button>' +
        '<span class="st-tu-than"><b lang="zh">' + esc(t.zh) + '</b> <span class="st-py">' + esc(t.py) + '</span>' +
          '<small>' + esc(t.vn) + (t.hv ? ' · Hán Việt: ' + esc(t.hv) : '') + (tenBai(t.u) ? ' · ' + tenBai(t.u) : '') + '</small></span>' +
        '<button type="button" class="st-bo" data-bo="' + esc(t.zh) + '" aria-label="Bỏ ' + esc(t.zh) + ' khỏi sổ">Bỏ</button></li>';
    }).join('') : '<li class="st-khong">Không có từ nào khớp “' + esc(tim) + '”.</li>';
  }
  $('stTim').addEventListener('input', function () { tim = this.value.trim(); ve(); });
  $('stDs').addEventListener('click', function (e) {
    var n = e.target.closest('[data-noi]'); if (n) { noi(n.getAttribute('data-noi')); return; }
    var b = e.target.closest('[data-bo]'); if (b) { SoTu.bat({ zh: b.getAttribute('data-bo') }); ve(); }
  });

  /* ---------------- on ---------------- */
  var O = null;
  function dungOn() { O = null; $('stOn').hidden = true; $('stOn').innerHTML = ''; }
  function batDauOn(kieu) {
    var ds = tron(SoTu.ds()).slice(0, 15);
    O = { kieu: kieu, ds: ds, i: 0, nho: 0, quen: [], lai: [] };
    $('stOn').hidden = false;
    veOn();
    $('stOn').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function veOn() {
    var o = O, box = $('stOn');
    if (o.i >= o.ds.length) {
      box.innerHTML = '<h2>Xong lượt ôn! 🎉</h2><p class="st-phu">Em nhớ <b>' + o.nho + '/' + o.ds.length + '</b> từ ngay lần đầu.</p>' +
        (o.quen.length ? '<p class="st-phu">Cần ôn thêm: <span lang="zh">' + o.quen.map(function (t) { return esc(t.zh); }).join('、') + '</span></p>' : '') +
        '<div class="st-che-do"><button type="button" class="st-nut st-nut-chinh" data-lai>Ôn lượt nữa</button><button type="button" class="st-nut" data-dong>Đóng</button></div>';
      return;
    }
    var t = o.ds[o.i], so = '<p class="st-dem-on">Từ ' + (o.i + 1) + '/' + o.ds.length + '</p>';
    if (o.kieu === 'lat') {
      box.innerHTML = so + '<div class="st-the"><div class="st-the-zh" lang="zh">' + esc(t.zh) + '</div>' +
        '<button type="button" class="st-loa st-loa-to" data-noi="' + esc(t.zh) + '" aria-label="Nghe">' + LOA + '</button>' +
        '<div class="st-the-sau" hidden><div class="st-py">' + esc(t.py) + '</div><div class="st-the-vn">' + esc(t.vn) + '</div></div></div>' +
        '<div class="st-che-do"><button type="button" class="st-nut st-nut-chinh" data-lat>Lật thẻ</button></div>';
    } else {
      var nhieu = tron(SoTu.ds().filter(function (x) { return x.zh !== t.zh; })).slice(0, 3);
      var lua = tron([t].concat(nhieu));
      box.innerHTML = so + '<p class="st-hoi">Nghe rồi chọn từ đúng</p>' +
        '<button type="button" class="st-loa st-loa-to" data-noi="' + esc(t.zh) + '" aria-label="Nghe lại">' + LOA + '</button>' +
        '<div class="st-lua">' + lua.map(function (x) { return '<button type="button" class="st-nut st-lua-o" lang="zh" data-chon="' + esc(x.zh) + '">' + esc(x.zh) + '</button>'; }).join('') + '</div>' +
        '<p class="st-kq" aria-live="polite"></p>';
      setTimeout(function () { noi(t.zh); }, 250);
    }
  }
  $('stOn').addEventListener('click', function (e) {
    var o = O;
    var n = e.target.closest('[data-noi]'); if (n) { noi(n.getAttribute('data-noi')); return; }
    if (e.target.closest('[data-dong]')) { dungOn(); return; }
    if (e.target.closest('[data-lai]')) { batDauOn(o ? o.kieu : 'lat'); return; }
    var t = o && o.ds[o.i];
    if (e.target.closest('[data-lat]')) {
      $('stOn').querySelector('.st-the-sau').hidden = false;
      noi(t.zh);
      e.target.closest('.st-che-do').innerHTML = '<button type="button" class="st-nut" data-nho="0">Chưa nhớ</button><button type="button" class="st-nut st-nut-chinh" data-nho="1">Nhớ rồi ✓</button>';
      return;
    }
    var nho = e.target.closest('[data-nho]');
    if (nho) { danhDau(nho.getAttribute('data-nho') === '1'); return; }
    var c = e.target.closest('[data-chon]');
    if (c && !c.disabled) {
      var dung = c.getAttribute('data-chon') === t.zh;
      Array.prototype.forEach.call($('stOn').querySelectorAll('[data-chon]'), function (b) {
        b.disabled = true;
        if (b.getAttribute('data-chon') === t.zh) b.classList.add('is-dung'); else if (b === c) b.classList.add('is-sai');
      });
      $('stOn').querySelector('.st-kq').innerHTML = (dung ? 'Đúng rồi! ' : 'Chưa đúng. ') + '<b lang="zh">' + esc(t.zh) + '</b> ' + esc(t.py) + ' — ' + esc(t.vn) +
        '<br><button type="button" class="st-nut st-nut-chinh" data-tiep="' + (dung ? 1 : 0) + '">Tiếp ▶</button>';
      return;
    }
    var tiep = e.target.closest('[data-tiep]');
    if (tiep) danhDau(tiep.getAttribute('data-tiep') === '1');
  });
  function danhDau(nho) {
    var o = O, t = o.ds[o.i];
    if (o.lai.indexOf(t.zh) < 0) { if (nho) o.nho++; else o.quen.push(t); }
    // Chua nho thi hoi lai 1 lan cuoi luot
    if (!nho && o.lai.indexOf(t.zh) < 0) { o.lai.push(t.zh); o.ds.push(t); }
    o.i++;
    veOn();
  }
  $('stLat').addEventListener('click', function () { batDauOn('lat'); });
  $('stNghe').addEventListener('click', function () { batDauOn('nghe'); });

  /* ---------------- Tu kho: sai tu 5 lan tro len va chua thuoc lai (cung quy uoc srsLaKho — app.js) ---------------- */
  function veKho() {
    var box = $('stKho'), all = {};
    try { all = JSON.parse(localStorage.getItem('hyv_srs') || '{}') || {}; } catch (e) { all = {}; }
    var ds = Object.keys(all).filter(function (k) { var e = all[k]; return e && (e.sai || 0) >= 5 && (e.box || 0) < 4; })
      .sort(function (a, b) { return (all[b].sai || 0) - (all[a].sai || 0); });
    box.hidden = !ds.length;
    if (!ds.length) return;
    box.innerHTML = '<div class="st-dau"><div><h2>🧱 Từ khó · ' + ds.length + ' từ</h2>' +
      '<p class="st-phu">Những từ em đã sai từ 5 lần trở lên. Luyện theo cách khác: nghe câu trong bài rồi điền từ, nghe rồi viết lại. Ôn đúng đến khi thuộc (hộp nhớ 4) là từ rời danh sách.</p></div></div>' +
      '<div class="st-che-do"><a class="st-nut st-nut-chinh" href="/?on=kho">Luyện Từ khó</a></div>' +
      '<ul class="st-ds st-ds-kho">' + ds.slice(0, 40).map(function (zh) {
        var e = all[zh];
        return '<li class="st-tu"><button type="button" class="st-loa" data-noi="' + esc(zh) + '" aria-label="Nghe ' + esc(zh) + '">' + LOA + '</button>' +
          '<span class="st-tu-than"><b lang="zh">' + esc(zh) + '</b> <span class="st-py">' + esc(e.py || '') + '</span>' +
          '<small>' + (e.vn ? esc(e.vn) + ' · ' : '') + 'sai ' + (e.sai || 0) + ' lần' + (tenBai(e.url) ? ' · ' + tenBai(e.url) : '') + '</small></span></li>';
      }).join('') + '</ul>';
  }
  $('stKho').addEventListener('click', function (e) { var n = e.target.closest('[data-noi]'); if (n) noi(n.getAttribute('data-noi')); });
  veKho();
  SoTu.nghe(function () { if (!O) ve(); });
  ve();
  SoTu.dongBo().then(ve);
})();
