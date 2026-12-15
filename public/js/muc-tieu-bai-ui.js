/* ══════════════════════════════════════════════════════════
   "SAU BÀI NÀY EM NÓI ĐƯỢC…" — mục tiêu giao tiếp từng bài + em tự đánh giá
   Dữ liệu: public/js/muc-tieu-bai.js (window.MUC_TIEU_BAI, sinh bằng tools/muc-tieu/gan.js,
   kiểm bằng tools/kiem-muc-tieu.js) — nạp TRỄ, chỉ khi cần (mở bài / thẻ cấp có bài đã xong).
   app.js gọi:
     MucTieuBaiUI.noiVoi({ noi, moBuoc, daTai })   — cầu nối (đọc mẫu, mở 1 bước của bài, vẽ lại khi dữ liệu về)
     MucTieuBaiUI.canDo(lesson)                    — mục tiêu đầu tiên (chữ thường đầu câu) cho "Giờ em đã có thể"
     MucTieuBaiUI.veHub(el, lesson, { fallback, xong }) — danh sách trên lộ trình bài (#lpCando)
     MucTieuBaiUI.onLaiBuoc(lesson, key)           — "Ôn lại: …" cho bước có mục tiêu em đánh "Chưa chắc"
     MucTieuBaiUI.tuDanhGia(wrap, lesson)          — khung #mtTuDanhGia sau khi qua Kiểm tra cuối bài
     MucTieuBaiUI.resumeHtml() / ganResume(box)    — dòng "Ôn lại: …" trên thẻ Học tiếp ở trang chủ
   Lưu: localStorage 'hyv_muc_tieu' = { "<url bài>": { g: [{ s: 'ok'|'on', b, m, t }], at } }
   (chỉ trên máy: đồng bộ tiến độ của app.js gửi từng trường riêng, không có danh sách khoá chung)
   ══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var LS = 'hyv_muc_tieu';
  var TEN_BUOC = { dialog: 'Hội thoại', grammar: 'Ngữ pháp', speak: 'Luyện nói', writing: 'Luyện viết', retell: 'Kể lại' };
  var cau = { noi: null, moBuoc: null, daTai: null };
  var napHua = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function doc() {
    try { var o = JSON.parse(localStorage.getItem(LS)); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
  }
  function ghi(o) {
    var ks = Object.keys(o);
    if (ks.length > 400) { // giu 400 bai danh gia gan nhat
      ks.sort(function (a, b) { return (o[a].at || 0) - (o[b].at || 0); });
      ks.slice(0, ks.length - 400).forEach(function (k) { delete o[k]; });
    }
    try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) { /* day bo nho: bo qua */ }
  }

  /* ---------------- Nạp dữ liệu (trễ) ---------------- */
  function tai() {
    if (window.MUC_TIEU_BAI) return Promise.resolve(window.MUC_TIEU_BAI);
    if (!napHua) {
      napHua = new Promise(function (ok) {
        var s = document.createElement('script');
        s.src = window.__assetUrl ? window.__assetUrl('/js/muc-tieu-bai.js') : '/js/muc-tieu-bai.js';
        s.async = true;
        s.onload = function () {
          ok(window.MUC_TIEU_BAI || null);
          if (window.MUC_TIEU_BAI && cau.daTai) { try { cau.daTai(); } catch (e) { /* bo qua */ } }
        };
        s.onerror = function () { napHua = null; ok(null); };
        document.head.appendChild(s);
      });
    }
    return napHua;
  }
  function cua(lesson) {
    var url = lesson && lesson.fullPageUrl;
    return (url && window.MUC_TIEU_BAI && window.MUC_TIEU_BAI[url]) || null;
  }

  function canDo(lesson) {
    var ds = cua(lesson);
    if (!ds) { if (lesson && !window.MUC_TIEU_BAI) tai(); return ''; }
    var m = String(ds[0].m || '');
    return m.charAt(0).toLowerCase() + m.slice(1);
  }

  /* ---------------- Trạng thái em tự đánh giá ---------------- */
  function trangThai(lesson) {
    var r = doc()[lesson.fullPageUrl];
    return (r && Array.isArray(r.g)) ? r.g : [];
  }
  function datTrangThai(lesson, i, s) {
    var ds = cua(lesson);
    if (!ds || !ds[i]) return;
    var all = doc(), url = lesson.fullPageUrl;
    var r = all[url] && Array.isArray(all[url].g) ? all[url] : { g: [] };
    // Muc tieu doi (sinh lai du lieu) thi bo danh gia cu khong con khop
    r.g = ds.map(function (x, k) {
      var cu = r.g[k];
      return k === i ? { s: s, b: x.b, m: x.m, t: Date.now() } : (cu && cu.m === x.m ? cu : null);
    });
    r.at = Date.now();
    all[url] = r;
    ghi(all);
  }
  function onLaiBuoc(lesson, key) {
    if (!lesson) return '';
    var g = trangThai(lesson).filter(function (x) { return x && x.s === 'on' && x.b === key; })[0];
    return g ? 'Ôn lại: ' + esc(g.m) : '';
  }

  /* ---------------- Đọc mẫu ---------------- */
  function noi(zh) {
    if (cau.noi) { cau.noi(zh); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(zh);
      u.lang = 'zh-CN'; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* bo qua */ }
  }
  var LOA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var MIC = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

  /* ---------------- Danh sách trên lộ trình bài ---------------- */
  function chipHtml(g, xong, i) {
    if (g && g.s === 'on') {
      return '<button type="button" class="mt-chip is-on" data-mt-buoc="' + esc(g.b) + '" aria-label="Ôn lại bước ' + esc(TEN_BUOC[g.b] || '') + '">Ôn lại · ' + esc(TEN_BUOC[g.b] || '') + '</button>';
    }
    if (g && g.s === 'ok') return '<span class="mt-chip is-ok">Nói được ✓</span>';
    return xong ? '<span class="mt-chip is-cho">Chưa tự đánh giá</span>' : '<span class="mt-chip">Mục tiêu ' + (i + 1) + '</span>';
  }
  function veHub(el, lesson, opts) {
    if (!el || !lesson) return;
    opts = opts || {};
    var url = lesson.fullPageUrl;
    el.setAttribute('data-mt-url', url);
    var ds = cua(lesson);
    if (!ds) {
      el.innerHTML = opts.fallback || '';
      if (!window.MUC_TIEU_BAI) tai(); // app.js ve lai lo trinh khi du lieu ve (cau.daTai)
      return;
    }
    var tt = trangThai(lesson), daDanhGia = tt.some(function (x) { return x && x.m; });
    el.innerHTML =
      '<section class="mt-hub' + (opts.xong ? ' is-xong' : '') + '" aria-labelledby="mtHubT">' +
        '<h3 class="mt-hub-t" id="mtHubT"><span aria-hidden="true">🎯</span> ' + (opts.xong ? 'Sau bài này em nói được' : 'Sau bài này em sẽ nói được') + '</h3>' +
        '<ul class="mt-list">' + ds.map(function (x, i) {
          var g = tt[i] && tt[i].m === x.m ? tt[i] : null;
          return '<li class="mt-item' + (g ? ' is-' + g.s : '') + '">' +
            '<button type="button" class="mt-play" data-mt-noi="' + i + '" aria-label="Nghe câu mẫu ' + (i + 1) + '">' + LOA + '</button>' +
            '<span class="mt-body"><span class="mt-m">' + esc(x.m) + '</span>' +
              '<span class="mt-zh hanzi" lang="zh-CN">' + esc(x.zh) + '</span></span>' +
            chipHtml(g, opts.xong, i) +
          '</li>';
        }).join('') + '</ul>' +
        (opts.xong ? '<button type="button" class="mt-hub-tdg" data-mt-tdg aria-expanded="false">' + (daDanhGia ? 'Đánh giá lại' : 'Em tự đánh giá') + '</button>' +
          '<div class="mt-hub-tdg-box" hidden></div>' : '') +
      '</section>';
    el.querySelectorAll('[data-mt-noi]').forEach(function (b) {
      b.addEventListener('click', function () { noi(ds[+b.getAttribute('data-mt-noi')].zh); });
    });
    function ganOnLai(goc) {
      goc.querySelectorAll('[data-mt-buoc]').forEach(function (b) {
        b.addEventListener('click', function () { if (cau.moBuoc) cau.moBuoc(url, b.getAttribute('data-mt-buoc')); });
      });
    }
    ganOnLai(el);
    var nut = el.querySelector('[data-mt-tdg]'), daDoi = false;
    if (nut) nut.addEventListener('click', function () {
      var box = el.querySelector('.mt-hub-tdg-box'), mo = box.hidden;
      box.hidden = !mo;
      nut.setAttribute('aria-expanded', mo ? 'true' : 'false');
      if (mo) {
        box.innerHTML = '';
        box.appendChild(khungDanhGia(lesson, ds, '', function () {
          // Doi trang thai: cap nhat chip ngay tai cho; dong khung thi ve lai ca lo trinh (huy hieu "On lai" o buoc)
          daDoi = true;
          var tt2 = trangThai(lesson);
          el.querySelectorAll('.mt-list > .mt-item').forEach(function (li, i) {
            var g = tt2[i] && tt2[i].m === ds[i].m ? tt2[i] : null;
            li.className = 'mt-item' + (g ? ' is-' + g.s : '');
            var cu = li.querySelector('.mt-chip');
            if (cu) cu.outerHTML = chipHtml(g, opts.xong, i);
          });
          ganOnLai(el.querySelector('.mt-list'));
        }));
      } else if (daDoi) {
        daDoi = false;
        if (cau.daTai) cau.daTai();
      }
    });
  }

  /* ---------------- Khung "Em tự đánh giá" ---------------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var dangNghe = null;
  function napDocTo() {
    if (window.DocTo) return Promise.resolve(window.DocTo);
    return new Promise(function (ok) {
      var s = document.createElement('script');
      s.src = window.__assetUrl ? window.__assetUrl('/js/doc-to.js') : '/js/doc-to.js';
      s.onload = function () { ok(window.DocTo || null); };
      s.onerror = function () { ok(null); };
      document.head.appendChild(s);
    });
  }
  function thuNoi(li, zh, kqEl, khiDat) {
    if (dangNghe) { try { dangNghe.abort(); } catch (e) { /* bo qua */ } dangNghe = null; }
    var rec;
    try { rec = new SR(); } catch (e) { kqEl.hidden = false; kqEl.textContent = 'Máy này chưa nghe được giọng nói — em tự đánh giá nhé.'; return; }
    rec.lang = 'zh-CN'; rec.interimResults = false; rec.maxAlternatives = 1;
    dangNghe = rec;
    li.classList.add('is-nghe');
    kqEl.hidden = false;
    kqEl.textContent = 'Đang nghe… em nói câu mẫu nhé.';
    var coKq = false;
    rec.onresult = function (e) {
      coKq = true;
      var nghe = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || '';
      napDocTo().then(function (D) {
        var diem = D ? D.cham(zh, nghe).diem : null;
        kqEl.innerHTML = 'Máy nghe được: <span class="hanzi" lang="zh-CN">' + esc(nghe || '(không rõ)') + '</span>' +
          (diem == null ? '' : ' · khớp <b>' + diem + '%</b>' + (diem >= 70 ? ' — tốt lắm!' : ' — nghe mẫu rồi thử lại nhé'));
        if (diem != null && diem >= 70) khiDat();
      });
    };
    rec.onerror = function () { if (!coKq) kqEl.textContent = 'Chưa nghe rõ (hoặc micro bị chặn) — em tự đánh giá cũng được.'; };
    rec.onend = function () { li.classList.remove('is-nghe'); if (dangNghe === rec) dangNghe = null; };
    try { rec.start(); } catch (e) { li.classList.remove('is-nghe'); kqEl.textContent = 'Chưa bật được micro — em tự đánh giá nhé.'; }
  }
  function khungDanhGia(lesson, ds, id, khiDoi) {
    var sec = document.createElement('section');
    if (id) sec.id = id;
    sec.className = 'mt-tdg';
    var tieuDe = (id || 'mtTdgBox') + 'T';
    sec.setAttribute('aria-labelledby', tieuDe);
    var tt = trangThai(lesson);
    sec.innerHTML =
      '<h3 class="mt-tdg-t" id="' + tieuDe + '">Em tự đánh giá</h3>' +
      '<p class="mt-tdg-sub">Bấm loa nghe mẫu, thử nói to câu đó rồi chọn. ' + (SR ? 'Có thể bấm “Thử nói” để máy nghe (không bắt buộc).' : '') + '</p>' +
      '<ol class="mt-tdg-list">' + ds.map(function (x, i) {
        var g = tt[i] && tt[i].m === x.m ? tt[i] : null;
        return '<li class="mt-tdg-item" data-i="' + i + '">' +
          '<p class="mt-m">' + esc(x.m) + '</p>' +
          '<div class="mt-tdg-zh"><button type="button" class="mt-play" data-noi aria-label="Nghe câu mẫu ' + (i + 1) + '">' + LOA + '</button>' +
            '<span class="hanzi" lang="zh-CN">' + esc(x.zh) + '</span></div>' +
          '<div class="mt-tdg-acts">' +
            (SR ? '<button type="button" class="mt-mic" data-mic>' + MIC + 'Thử nói</button>' : '') +
            '<button type="button" class="mt-chon is-ok" data-s="ok" aria-pressed="' + (g && g.s === 'ok' ? 'true' : 'false') + '">Nói được ✓</button>' +
            '<button type="button" class="mt-chon is-on" data-s="on" aria-pressed="' + (g && g.s === 'on' ? 'true' : 'false') + '">Chưa chắc</button>' +
          '</div>' +
          '<p class="mt-mic-kq" aria-live="polite" hidden></p>' +
        '</li>';
      }).join('') + '</ol>' +
      '<p class="mt-tdg-note" aria-live="polite"></p>';
    var note = sec.querySelector('.mt-tdg-note');
    function chon(li, s) {
      var i = +li.getAttribute('data-i');
      datTrangThai(lesson, i, s);
      li.querySelectorAll('[data-s]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-s') === s ? 'true' : 'false'); });
      var on = trangThai(lesson).filter(function (x) { return x && x.s === 'on'; });
      note.textContent = on.length
        ? 'Đã ghi. ' + on.length + ' mục “Chưa chắc” sẽ hiện “Ôn lại” ở lộ trình bài và trên thẻ Học tiếp.'
        : 'Đã ghi — giỏi lắm!';
      if (khiDoi) khiDoi();
    }
    sec.querySelectorAll('.mt-tdg-item').forEach(function (li) {
      var i = +li.getAttribute('data-i');
      li.querySelector('[data-noi]').addEventListener('click', function () { noi(ds[i].zh); });
      li.querySelectorAll('[data-s]').forEach(function (b) {
        b.addEventListener('click', function () { chon(li, b.getAttribute('data-s')); });
      });
      var mic = li.querySelector('[data-mic]');
      if (mic) mic.addEventListener('click', function () {
        thuNoi(li, ds[i].zh, li.querySelector('.mt-mic-kq'), function () { chon(li, 'ok'); });
      });
    });
    return sec;
  }
  // Sau khi qua Kiem tra cuoi bai: khung rieng #mtTuDanhGia, dat ngay sau khoi diem + nut (truoc danh sach cau sai)
  function tuDanhGia(wrap, lesson) {
    if (!wrap || !lesson) return;
    tai().then(function () {
      var ds = cua(lesson);
      if (!ds || !document.body.contains(wrap) || wrap.querySelector('#mtTuDanhGia')) return;
      var sec = khungDanhGia(lesson, ds, 'mtTuDanhGia', null);
      var moc = wrap.querySelector('.fq-actions');
      if (moc && moc.nextSibling) wrap.insertBefore(sec, moc.nextSibling);
      else wrap.appendChild(sec);
    });
  }

  /* ---------------- Thẻ Học tiếp ở trang chủ ---------------- */
  function onLaiGanNhat() {
    var all = doc(), tot = null;
    Object.keys(all).forEach(function (url) {
      var r = all[url];
      if (!r || !Array.isArray(r.g)) return;
      r.g.forEach(function (g) {
        var at = g && (g.t || r.at || 0);
        if (g && g.s === 'on' && (!tot || at > tot.at)) tot = { url: url, b: g.b, m: g.m, at: at };
      });
    });
    return tot;
  }
  function resumeHtml() {
    var g = onLaiGanNhat();
    if (!g) return '';
    return '<button type="button" class="mt-resume" data-mt-resume>' +
      '<span class="mt-resume-ic" aria-hidden="true">↻</span><span><b>Ôn lại:</b> ' + esc(g.m) + '</span></button>';
  }
  function ganResume(box) {
    var b = box && box.querySelector('[data-mt-resume]');
    if (!b) return;
    var g = onLaiGanNhat();
    b.addEventListener('click', function () { if (g && cau.moBuoc) cau.moBuoc(g.url, g.b); });
  }

  window.MucTieuBaiUI = {
    noiVoi: function (o) { if (o) Object.keys(o).forEach(function (k) { cau[k] = o[k]; }); },
    tai: tai, cua: cua, canDo: canDo, veHub: veHub, onLaiBuoc: onLaiBuoc,
    tuDanhGia: tuDanhGia, resumeHtml: resumeHtml, ganResume: ganResume,
    _dat: datTrangThai // cho kiem thu
  };
})();
