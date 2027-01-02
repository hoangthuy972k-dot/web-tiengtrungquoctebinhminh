/* 📽 Bài giảng — xem / chiếu slide PowerPoint của cô (2027-01-02)
   /bai-giang                 : danh sach bo slide
   /bai-giang?id=<bo>&t=<so>  : man chieu. Phim: → ↓ PageDown Space Enter = trang sau; ← ↑ PageUp Backspace = truoc;
                                Home/End; F toan man hinh; G xem tat ca; B / . man den; go so + Enter = nhay trang.
   Quyen xem: hoc sinh dang nhap (hyv_auth) hoac co (mat khau quan tri trong sessionStorage hyv_admin_pw — mo tu /lop).
   Vi tri dang xem luu theo bo: localStorage hyv_slide_<id>. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function pwCo() { try { return sessionStorage.getItem('hyv_admin_pw') || ''; } catch (e) { return ''; } }
  function hdr() { var h = {}, p = pwCo(), t = token(); if (p) h['X-Admin-Password'] = p; else if (t) h.Authorization = 'Bearer ' + t; return h; }
  function lay(url) {
    return fetch(url, { headers: hdr() }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) { var e = new Error(d.error || 'Lỗi máy chủ.'); e.ma = r.status; throw e; } return d; });
    });
  }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* bo qua */ } return null; }
  var q = new URLSearchParams(location.search);
  var duocXem = !!(token() || pwCo());

  // Co mo tren may chieu chua dang nhap: nhap mat khau quan tri (giu trong the trinh duyet nay, dong the la mat)
  function oCo() {
    return '<details class="bg-co"><summary>Cô giáo: mở bằng mật khẩu quản trị</summary><form id="bgCoForm"><input type="password" id="bgCoPw" autocomplete="current-password" placeholder="Mật khẩu quản trị" aria-label="Mật khẩu quản trị" required><button type="submit">Mở slide</button></form><p class="bg-co-loi" id="bgCoLoi" hidden></p></details>';
  }
  function ganCo() {
    var f = $('bgCoForm'); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var pw = $('bgCoPw').value;
      fetch('/api/bai-giang', { headers: { 'X-Admin-Password': pw } }).then(function (r) {
        if (!r.ok) return r.json().then(function (d) { throw new Error(d.error || 'Sai mật khẩu.'); });
        try { sessionStorage.setItem('hyv_admin_pw', pw); } catch (x) { /* bo qua */ }
        location.reload();
      }).catch(function (x) { var l = $('bgCoLoi'); l.hidden = false; l.textContent = x.message; });
    });
  }

  /* ---------------- danh sach ---------------- */
  function veDs() {
    $('bgDs').hidden = false; $('bgChieu').hidden = true;
    document.title = 'Bài giảng · Hi Hán 喜汉';
    if (!duocXem) {
      var b = $('bgBao'); b.hidden = false;
      b.innerHTML = '🔒 Slide bài giảng có nội dung từ giáo trình nên chỉ dành cho <b>học sinh đã đăng nhập</b>. <a href="/#dang-nhap">Đăng nhập</a> rồi quay lại trang này nhé.' + oCo();
      ganCo();
    }
    lay('/api/bai-giang').then(function (d) {
      var nhom = {}, thu = [], mo = duocXem && d.vao;
      d.bo.forEach(function (b) { var k = b.nhom || 'Khác'; if (!nhom[k]) { nhom[k] = []; thu.push(k); } nhom[k].push(b); });
      thu.sort(function (a, b) { return (a === 'Khác') - (b === 'Khác'); });
      // bia chu: ten bai chu Han lon tren nen mau (4 tong xoay vong), chu dau mo lam hinh nen
      var bia = function (b, lon) {
        var zh = b.zh || (b.id === 'hsk1v3-tet' ? '春节快乐' : '课程介绍'), mau = b.soBai ? b.soBai % 4 : (b.id === 'hsk1v3-tet' ? 0 : 3);
        return '<span class="bg-bia m' + mau + (lon ? ' is-lon' : '') + '" aria-hidden="true"><span class="bg-bia-mo" lang="zh-CN">' + esc(zh.replace(/[A-Za-z，。！？、\s]/g, '').charAt(0) || '课') + '</span>' +
          '<span class="bg-bia-chu" lang="zh-CN">' + esc(zh) + '</span>' +
          '<span class="bg-dau" lang="zh-CN">' + (b.soBai ? '第' + b.soBai + '课' : (b.id === 'hsk1v3-tet' ? '春节' : '介绍')) + '</span><span class="bg-bia-so">' + b.so + ' trang</span></span>';
      };
      var tien = function (b) { var t = +ls('hyv_slide_' + b.id) || 0; return t > 1 ? Math.min(1, t / b.so) : 0; };
      // the "xem tiep" cho bo vua xem
      var cuoi = ls('hyv_slide_cuoi'), bc = null;
      d.bo.forEach(function (b) { if (b.id === cuoi) bc = b; });
      $('bgTiep').innerHTML = bc && mo && tien(bc) ? '<a class="bg-tiep" href="/bai-giang?id=' + encodeURIComponent(bc.id) + '">' + bia(bc, true) +
        '<span class="bg-tiep-chu"><span class="bg-ds-nho">Em đang xem dở</span><b>' + (bc.soBai ? 'Bài ' + bc.soBai + ' · <span lang="zh-CN">' + esc(bc.zh) + '</span>' : esc(bc.vn)) + '</b>' +
        (bc.soBai ? '<span class="bg-vn">' + esc(bc.vn) + '</span>' : '') +
        '<span class="bg-vach"><i style="width:' + Math.round(tien(bc) * 100) + '%"></i></span><span class="bg-nut-chinh">Xem tiếp trang ' + ls('hyv_slide_' + bc.id) + ' / ' + bc.so + ' →</span></span></a>' : '';
      $('bgNhom').innerHTML = thu.map(function (k) {
        return '<section class="bg-nhom"><h2>' + esc(k) + '</h2><ul class="bg-the-ds">' + nhom[k].map(function (b) {
          var p = tien(b);
          return '<li><a class="bg-the" href="/bai-giang?id=' + encodeURIComponent(b.id) + '"' + (duocXem ? '' : ' aria-disabled="true" tabindex="-1"') + '>' + bia(b) +
            '<span class="bg-the-than">' + (b.soBai ? '<span class="bg-the-nho">Bài ' + b.soBai + '</span>' : '') + '<span class="bg-the-ten">' + esc(b.vn) + '</span>' +
            (p ? '<span class="bg-the-so"><span class="bg-vach"><i style="width:' + Math.round(p * 100) + '%"></i></span><span>đã xem ' + Math.round(p * 100) + '%</span></span>' : '<span class="bg-the-so"><span>Chưa xem</span></span>') + '</span></a></li>';
        }).join('') + '</ul></section>';
      }).join('') || '<p class="bg-bao">Chưa có bộ slide nào.</p>';
    }).catch(function (e) { $('bgNhom').innerHTML = '<p class="bg-bao">' + esc(e.message) + '</p>'; });
  }

  /* ---------------- man chieu ---------------- */
  var B = null, i = 0, soGo = '', anTimer = 0, nhoTai = {};
  function chieu(id) {
    $('bgDs').hidden = true; $('bgChieu').hidden = false;
    lay('/api/bai-giang/' + encodeURIComponent(id)).then(function (d) {
      B = d;
      document.title = d.ten + ' · Bài giảng · Hi Hán';
      $('bgTen').innerHTML = esc(d.ten).replace(/([\u3400-\u9fff，。！？]+)/g, '<span lang="zh-CN">$1</span>');
      $('bgLuoiTen').textContent = d.ten;
      $('bgAnh').style.aspectRatio = d.w + ' / ' + d.h;
      var t = +q.get('t') || +ls('hyv_slide_' + id) || 1;
      den(Math.min(Math.max(t, 1), d.trang.length) - 1);
    }).catch(function (e) {
      $('bgChieu').hidden = true; $('bgDs').hidden = false;
      var b = $('bgBao'); b.hidden = false;
      if (e.ma === 401) { try { sessionStorage.removeItem('hyv_admin_pw'); } catch (x) { /* bo qua */ } duocXem = !!token(); }
      b.innerHTML = e.ma === 401 ? '🔒 Em cần <a href="/#dang-nhap">đăng nhập</a> để xem slide bài giảng.' + oCo() : esc(e.message);
      ganCo();
      veDs();
    });
  }
  function taiTruoc(k) {
    if (!B || k < 0 || k >= B.trang.length || nhoTai[k]) return;
    var im = new Image(); im.referrerPolicy = 'origin'; im.decoding = 'async'; im.src = B.trang[k].a; nhoTai[k] = im;
  }
  function den(k) {
    if (!B) return;
    k = Math.max(0, Math.min(B.trang.length - 1, k));
    i = k;
    var t = B.trang[k], anh = $('bgAnh'), cho = $('bgCho');
    var xong = false;
    var hen = setTimeout(function () { if (!xong) cho.hidden = false; }, 350);
    anh.onload = function () { xong = true; clearTimeout(hen); cho.hidden = true; };
    anh.onerror = function () { xong = true; clearTimeout(hen); cho.hidden = false; cho.textContent = 'Chưa tải được trang này — kiểm tra mạng rồi bấm lại.'; };
    cho.textContent = 'Đang tải trang…';
    anh.src = t.a;
    anh.alt = 'Trang ' + (k + 1) + (t.tieu ? ': ' + t.tieu : '');
    $('bgDem').textContent = (k + 1) + ' / ' + B.trang.length;
    $('bgTien').style.width = ((k + 1) / B.trang.length * 100) + '%';
    dungAm();
    var am = t.am || [];
    $('bgAm').hidden = !am.length;
    $('bgAm').innerHTML = am.map(function (u, j) { return '<button type="button" class="bg-am-nut" data-am="' + j + '">🔊 ' + (am.length > 1 ? 'Nghe ' + (j + 1) : 'Nghe âm thanh') + '</button>'; }).join('');
    $('bgLui').disabled = k === 0; $('bgToi').disabled = k === B.trang.length - 1;
    ls('hyv_slide_' + B.id, String(k + 1)); ls('hyv_slide_cuoi', B.id);
    try { history.replaceState(null, '', '/bai-giang?id=' + encodeURIComponent(B.id) + '&t=' + (k + 1)); } catch (e) { /* bo qua */ }
    taiTruoc(k + 1); taiTruoc(k + 2); taiTruoc(k - 1);
  }
  /* am thanh nhung trong slide (bam nut hoac phim A: nghe / bam lai: dung) */
  var amDang = null, amNut = null;
  function dungAm() { if (amDang) { amDang.pause(); amDang = null; } if (amNut) { amNut.classList.remove('is-phat'); amNut = null; } }
  function phatAm(j) {
    var t = B && B.trang[i]; if (!t || !t.am || !t.am[j]) return;
    var nut = $('bgAm').querySelector('[data-am="' + j + '"]');
    if (amNut === nut && amDang) { dungAm(); return; }
    dungAm();
    amDang = new Audio(t.am[j]); amNut = nut;
    if (nut) nut.classList.add('is-phat');
    amDang.addEventListener('ended', dungAm);
    amDang.play().catch(function () { dungAm(); });
  }
  function toi() { if ($('bgDen').hidden) den(i + 1); else $('bgDen').hidden = true; }
  function lui() { if ($('bgDen').hidden) den(i - 1); else $('bgDen').hidden = true; }

  function toanManHinh() {
    var el = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else if (el.requestFullscreen) el.requestFullscreen().catch(function () { /* bo qua */ });
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  }
  function hienThanh() {
    document.body.classList.remove('bg-an');
    clearTimeout(anTimer);
    anTimer = setTimeout(function () { if ($('bgLuoiHop').hidden) document.body.classList.add('bg-an'); }, 2600);
  }

  /* luoi tat ca cac trang */
  function moLuoi() {
    if (!B) return;
    var ds = $('bgLuoiDs');
    if (!ds.childElementCount) {
      ds.innerHTML = B.trang.map(function (t, k) {
        return '<li><button type="button" data-k="' + k + '"><img loading="lazy" referrerpolicy="origin" alt="" src="' + esc(t.n) + '" style="aspect-ratio:' + B.w + '/' + B.h + '"><span><b>' + (k + 1) + '</b> ' + esc(t.tieu) + '</span></button></li>';
      }).join('');
    }
    Array.prototype.forEach.call(ds.querySelectorAll('[data-k]'), function (b) { b.classList.toggle('is-dang', +b.getAttribute('data-k') === i); });
    $('bgLuoiHop').hidden = false;
    $('bgTim').value = ''; locLuoi();
    var hien = ds.querySelector('.is-dang'); if (hien) hien.scrollIntoView({ block: 'center' });
    setTimeout(function () { $('bgTim').focus({ preventScroll: true }); }, 30);
  }
  function dongLuoi() { $('bgLuoiHop').hidden = true; }
  function boDau(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function locLuoi() {
    var tu = boDau($('bgTim').value.trim());
    Array.prototype.forEach.call($('bgLuoiDs').children, function (li, k) {
      li.hidden = !!tu && boDau(B.trang[k].tieu).indexOf(tu) < 0 && String(k + 1) !== tu;
    });
  }

  function ganChieu() {
    $('bgToi').addEventListener('click', function (e) { e.stopPropagation(); toi(); });
    $('bgLui').addEventListener('click', function (e) { e.stopPropagation(); lui(); });
    $('bgSan').addEventListener('click', function (e) {
      if (!$('bgDen').hidden) { $('bgDen').hidden = true; return; }
      var r = $('bgSan').getBoundingClientRect();
      if (e.clientX - r.left > r.width * 0.35) toi(); else lui();
    });
    $('bgToan').addEventListener('click', toanManHinh);
    $('bgAm').addEventListener('click', function (e) { var b = e.target.closest('[data-am]'); if (b) { e.stopPropagation(); phatAm(+b.getAttribute('data-am')); } });
    $('bgLuoi').addEventListener('click', moLuoi);
    $('bgLuoiDong').addEventListener('click', dongLuoi);
    $('bgVe').addEventListener('click', function () { location.href = '/bai-giang'; });
    $('bgLuoiDs').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) { den(+b.getAttribute('data-k')); dongLuoi(); } });
    $('bgTim').addEventListener('input', locLuoi);
    $('bgTim').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var li = Array.prototype.filter.call($('bgLuoiDs').children, function (x) { return !x.hidden; })[0]; if (li) li.querySelector('button').click(); }
    });
    document.addEventListener('keydown', function (e) {
      if (!B || $('bgChieu').hidden) return;
      if (!$('bgLuoiHop').hidden) { if (e.key === 'Escape') dongLuoi(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key;
      if (/^[0-9]$/.test(k)) { soGo += k; $('bgDem').textContent = '→ ' + soGo; hienThanh(); return; }
      if (k === 'Enter' && soGo) { den(+soGo - 1); soGo = ''; e.preventDefault(); return; }
      soGo = '';
      if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'Enter' || k === 'n') { e.preventDefault(); toi(); }
      else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace' || k === 'p') { e.preventDefault(); lui(); }
      else if (k === 'Home') den(0);
      else if (k === 'End') den(B.trang.length - 1);
      else if (k === 'f' || k === 'F') toanManHinh();
      else if (k === 'a' || k === 'A') phatAm(0);
      else if (k === 'g' || k === 'G') moLuoi();
      else if (k === 'b' || k === 'B' || k === '.') $('bgDen').hidden = !$('bgDen').hidden;
      else if (k === 'Escape' && !$('bgDen').hidden) $('bgDen').hidden = true;
    });
    // vuot tren dien thoai
    var x0 = null, y0 = 0;
    $('bgSan').addEventListener('touchstart', function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
    $('bgSan').addEventListener('touchend', function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { e.preventDefault(); if (dx < 0) toi(); else lui(); }
    });
    ['mousemove', 'touchstart', 'keydown'].forEach(function (ev) { document.addEventListener(ev, hienThanh, { passive: true }); });
    hienThanh();
  }

  var id = q.get('id');
  if (id) { ganChieu(); chieu(id); } else veDs();
})();
