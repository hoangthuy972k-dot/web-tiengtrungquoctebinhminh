/* ============================================================
   Phong thi thu HSK 3.0 (trang /hsk30)
   - Noi dung de nam o may chu (protected/hsk30), chi tai duoc khi da dang nhap:
     de.json + anh + am thanh lay qua /api/hsk30/... kem Bearer token, doi sang blob.
   - Hai che do:
       Thi that  — mo phong thi tren may: phan Nghe phat lien mot luot, cau tu chuyen
                   theo am thanh, chi tra loi duoc cau dang phat; cac phan sau (Doc,
                   Viet) moi phan mot dong ho rieng, het gio tu sang phan sau / tu nop.
       Luyen tap — di lai tu do, nghe rieng tung cau, lam xong thay ngay dap an,
                   loi thoai va giai thich.
   - Dang cau (part.kieu): chon (trac nghiem, lua chon rieng hoac chung), bothu (chon
     bo phan ghep chu — cung la trac nghiem), vietchu (viet chu Han theo pinyin),
     datcau (nhin tranh dung tu dat cau), vanngan (viet doan van).
   - Cham: moi phan thi 100 diem theo ti le diem cau. Cau viet tu do (datcau, vanngan)
     cham so bo tren may (co dung tu, du do dai) + nut nho AI cham + cau mau.
   ============================================================ */
(function () {
  'use strict';
  // Dang nhap o trang chu xong thi quay lai dung trang nay (/?ve=<duong dan>#dang-nhap — app.js doc ?ve)
  function linkDangNhap() {
    if (location.pathname === '/') return '/#dang-nhap';
    return '/?ve=' + encodeURIComponent(location.pathname + location.search + location.hash) + '#dang-nhap';
  }

  var app = document.getElementById('app');
  var PARAMS = new URLSearchParams(location.search);
  var ID = PARAMS.get('id') || '';
  var KQ_KEY = 'hyv_hsk30_ketqua';        // ket qua gan nhat moi de (tren may)
  var LAM_KEY = 'hyv_hsk30_lam_' + ID;    // bai dang lam do (tai lai trang khong mat)
  var LAN = PARAMS.get('lan') || '';      // xem lai mot lan da nop (bai-thi.js): /hsk30?id=...&lan=<ma>[&sai=1]
  // lam lai cau sai cua lan da nop: /hsk30?id=...&lan=<ma>&lamlai=1[&cau=3,7] — che do Luyen tap chi gom cau sai, khong luu, khong tinh diem
  var LAI = !!LAN && PARAMS.get('lamlai') === '1';
  var KIEU_VIET = { vietchu: 1, datcau: 1, vanngan: 1 };

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function doc(key, macDinh) { try { var v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? macDinh : v; } catch (e) { return macDinh; } }
  function ghi(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* bo qua */ } }
  function xoa(key) { try { localStorage.removeItem(key); } catch (e) { /* bo qua */ } }
  function auth() { var a = doc('hyv_auth', null); return a && a.token ? a : null; }
  function dongHo(giay) {
    giay = Math.max(0, Math.round(giay));
    var m = Math.floor(giay / 60), s = giay % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function soHan(s) { return (String(s || '').match(/[㐀-鿿]/g) || []).length; }
  function chuan(s) { return String(s || '').replace(/[\s，。！？、,.!?；;：:“”"'‘’（）()]/g, ''); }
  var CAP_ZH = ['', '一', '二', '三', '四', '五', '六'];

  var ICON = {
    loa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    trai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    phai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    dong: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
    nghe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-5a9 9 0 0 1 18 0v5M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/></svg>',
    viet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    khoa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
  };
  function iconPhan(sec) { return sec.id === 'nghe' ? ICON.nghe : sec.id === 'viet' ? ICON.viet : ICON.doc; }

  function khung(tieuDe) {
    return '<header class="t3-top t3-top-nhe"><a class="t3-back" href="/exam/">' + ICON.trai + 'Thi thử HSK</a><b>' + tieuDe + '</b><span></span></header>';
  }

  /* ================= Trang chon de (khong co ?id=) ================= */
  function veChonDe() {
    app.innerHTML = khung('HSK 3.0 · 模拟考试') +
      '<main class="t3-wrap"><h1 class="t3-h1">Đề thi thử HSK 3.0</h1><p class="t3-sub">Cấu trúc đề mới áp dụng từ 2026. Chọn đề để vào phòng thi.</p><div id="dsDe" class="t3-dsde">Đang tải danh sách đề…</div></main>';
    fetch('/api/hsk30/list').then(function (r) { return r.json(); }).then(function (d) {
      var items = d.items || [];
      var box = $('#dsDe');
      if (!items.length) { box.textContent = 'Chưa có đề nào.'; return; }
      box.innerHTML = items.map(function (it) {
        return '<a class="t3-de-the" href="/hsk30?id=' + encodeURIComponent(it.id) + '"><b>' + esc(it.ten) + '</b><small>' +
          it.phan.map(function (p) { return p.ten + ' ' + p.soCau + ' câu'; }).join(' · ') + '</small></a>';
      }).join('');
    }).catch(function () { $('#dsDe').textContent = 'Không tải được danh sách đề.'; });
  }

  /* ================= Chua dang nhap ================= */
  function veCanDangNhap(loi) {
    app.innerHTML = khung('HSK 3.0 · 模拟考试') +
      '<main class="t3-wrap"><section class="t3-hop t3-khoa">' + ICON.khoa +
      '<h1>Đề HSK 3.0 dành cho học sinh có tài khoản</h1>' +
      '<p>' + esc(loi || 'Em cần đăng nhập tài khoản học trên Hi Hán để vào phòng thi.') + '</p>' +
      '<a class="t3-nut t3-nut-chinh" href="' + linkDangNhap() + '">Đăng nhập ở trang chủ</a>' +
      '<p class="t3-ghi">Đăng nhập xong, quay lại trang này là vào thi được.</p></section></main>';
  }

  /* ================= Tai de + tep ================= */
  var S = {
    de: null, tep: {}, audio: null, mode: '', phase: 'batdau',
    ds: [],            // danh sach phang cac cau: {q, part, sec, si, pi}
    answers: {}, cur: 0, xem: null, nghe: -1, aiDiem: {},
    secHet: 0, timer: null, pinyin: true, daKiem: {}
  };

  function goiApi(url) {
    var a = auth();
    return fetch(url, { headers: { Authorization: 'Bearer ' + a.token } }).then(function (r) {
      if (r.status === 401) throw { dangNhap: true };
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r;
    });
  }

  function taiDe() {
    app.innerHTML = '<main class="t3-wrap"><section class="t3-hop t3-tai"><h1>Đang tải đề thi…</h1>' +
      '<div class="t3-tai-bar"><i id="taiBar" style="width:4%"></i></div><p id="taiChu">Đang tải câu hỏi</p></section></main>';
    goiApi('/api/hsk30/de/' + encodeURIComponent(ID)).then(function (r) { return r.json(); }).then(function (de) {
      S.de = de;
      S.nghe = de.sections.findIndex(function (s) { return s.id === 'nghe'; });
      S.pinyin = de.pinyin ? doc('hyv_hsk30_pinyin', true) !== false : false;
      var tep = [];
      function them(f) { if (f && tep.indexOf(f) < 0) tep.push(f); }
      de.sections.forEach(function (sec, si) {
        them(sec.audio);
        sec.parts.forEach(function (p, pi) {
          them(p.chungAnh);
          [p.chung].concat(p.cau.map(function (q) { return q.chon; })).forEach(function (o) {
            if (!o) return;
            Object.keys(o).forEach(function (k) { them(o[k].anh); });
          });
          p.cau.forEach(function (q) { them(q.deAnh); S.ds.push({ q: q, part: p, sec: sec, si: si, pi: pi }); });
        });
      });
      var xong = 0;
      return Promise.all(tep.map(function (f) {
        return goiApi('/api/hsk30/tep/' + encodeURIComponent(ID) + '/' + encodeURIComponent(f))
          .then(function (r) { return r.blob(); })
          .then(function (b) {
            S.tep[f] = URL.createObjectURL(b);
            xong++;
            var bar = $('#taiBar'); if (bar) bar.style.width = Math.round(4 + xong / tep.length * 96) + '%';
            var chu = $('#taiChu'); if (chu) chu.textContent = 'Đã tải ' + xong + '/' + tep.length + ' tệp (ảnh, âm thanh)';
          });
      }));
    }).then(function () {
      if (LAN) return moLan();
      veBatDau();
    }).catch(function (e) {
      if (e && e.dangNhap) { veCanDangNhap('Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại ở trang chủ.'); return; }
      app.innerHTML = '<main class="t3-wrap"><section class="t3-hop"><h1>Không tải được đề thi</h1><p>Kiểm tra mạng rồi tải lại trang.</p><button type="button" class="t3-nut t3-nut-chinh" id="taiLai">Tải lại</button></section></main>';
      $('#taiLai').addEventListener('click', function () { location.reload(); });
    });
  }

  /* ================= Man bat dau: chon che do ================= */
  function soCau(sec) { return sec.parts.reduce(function (a, p) { return a + p.cau.length; }, 0); }

  function veBatDau() {
    var de = S.de;
    var dangDo = doc(LAM_KEY, null);
    var kq = doc(KQ_KEY, {})[ID];
    app.innerHTML = khung('HSK 3.0 · ' + CAP_ZH[de.capDo] + '级') +
      '<main class="t3-wrap">' +
        '<section class="t3-bia">' +
          '<p class="t3-eyebrow">中文水平考试 HSK 3.0（' + CAP_ZH[de.capDo] + '级）</p>' +
          '<h1 class="t3-h1">' + esc(de.ten) + '</h1>' +
          '<p class="t3-sub">' + esc(de.nguon) + '</p>' +
          '<table class="t3-cautruc"><thead><tr><th>Phần thi</th><th>Số câu</th><th>Thời gian</th></tr></thead><tbody>' +
            de.sections.map(function (s) {
              return '<tr><td>' + iconPhan(s) + esc(s.ten) + ' <span class="t3-zh">' + esc(s.tenZh) + '</span></td><td>' + soCau(s) + '</td><td>' + (s.id === 'nghe' ? 'khoảng ' : '') + s.phut + ' phút</td></tr>';
            }).join('') +
          '</tbody></table>' +
          (kq ? '<p class="t3-kq-cu">Lần gần nhất (' + (kq.mode === 'that' ? 'Thi thật' : 'Luyện tập') + '): <b>' + kq.tong + '/' + kq.toiDa + '</b>' +
            (kq.phan ? kq.phan.map(function (p) { return ' · ' + esc(p.ten) + ' ' + p.diem; }).join('') : '') + '</p>' : '') +
        '</section>' +
        (dangDo && dangDo.phase !== 'xong'
          ? '<section class="t3-hop t3-dangdo"><p><b>Em đang làm dở bài ' + (dangDo.mode === 'that' ? 'Thi thật' : 'Luyện tập') + '</b> (' + Object.keys(dangDo.answers || {}).length + ' câu đã làm).</p>' +
            '<div class="t3-hang"><button type="button" class="t3-nut t3-nut-chinh" data-tiep>Làm tiếp</button><button type="button" class="t3-nut" data-bo>Bỏ, làm từ đầu</button></div></section>'
          : '') +
        '<section class="bt-hop" id="cacLan" hidden></section>' +
        '<section class="t3-chedo">' +
          '<button type="button" class="t3-che" data-mode="that">' +
            '<span class="t3-che-ico">' + ICON.dong + '</span><b>Thi thật</b>' +
            '<span>Mô phỏng thi trên máy: phần Nghe phát liền một lượt, câu tự chuyển theo băng, không tua lại. Mỗi phần sau có đồng hồ riêng, hết giờ tự chuyển / tự nộp.</span></button>' +
          '<button type="button" class="t3-che" data-mode="luyen">' +
            '<span class="t3-che-ico">' + ICON.doc + '</span><b>Luyện tập</b>' +
            '<span>Làm tự do từng câu, nghe lại bao nhiêu lần cũng được. Làm xong thấy ngay đáp án, lời thoại và giải thích tiếng Việt.</span></button>' +
        '</section>' +
        '<p class="t3-ghi">Nên đeo tai nghe. Âm thanh phần Nghe đã tải xong, không cần mạng khi đang thi.</p>' +
      '</main>';
    BaiThi.ve($('#cacLan'), ID, { tieuDe: 'Các lần đã làm đề này', ghi: 'Mở lại kết quả và câu sai bao nhiêu lần cũng được.', dau: 3 });
    $all('[data-mode]').forEach(function (b) { b.addEventListener('click', function () { xoa(LAM_KEY); batDau(b.getAttribute('data-mode'), null); }); });
    var tiep = $('[data-tiep]');
    if (tiep) tiep.addEventListener('click', function () { batDau(dangDo.mode, doc(LAM_KEY, dangDo)); });
    var bo = $('[data-bo]');
    if (bo) bo.addEventListener('click', function () { xoa(LAM_KEY); veBatDau(); });
  }

  /* ================= Phong thi ================= */
  // phase (thi that): 'nghe-cho' | 'nghe' | 'chuyen-<si>' (man truoc phan si) | 'lam-<si>' (dang lam phan si co gio) | 'xong'
  function phanDang() { var m = /^lam-(\d+)$/.exec(S.phase); return m ? +m[1] : -1; }
  function dangNghe() { return S.mode === 'that' && S.phase.indexOf('nghe') === 0; }
  function phanSau(si) { for (var i = si + 1; i < S.de.sections.length; i++) if (i !== S.nghe) return i; return -1; }
  function phanDau() { for (var i = 0; i < S.de.sections.length; i++) if (i !== S.nghe) return i; return -1; }

  function batDau(mode, luu) {
    S.mode = mode;
    S.answers = (luu && luu.answers) || {};
    S.cur = (luu && luu.cur) || 0;
    S.daKiem = (luu && luu.daKiem) || {};
    S.aiDiem = (luu && luu.aiDiem) || {};
    if (S.nghe >= 0) {
      S.audio = new Audio(S.tep[S.de.sections[S.nghe].audio]);
      S.audio.preload = 'auto';
    }
    veKhung();
    if (mode === 'that') {
      var ph = luu && luu.phase;
      if (ph && /^lam-\d+$/.test(ph)) { S.phase = ph; S.secHet = luu.secHet; vaoPhan(phanDang(), true); }
      else if (ph && /^chuyen-\d+$/.test(ph)) { veChuyen(+ph.split('-')[1]); }
      else if (S.nghe < 0) { veChuyen(phanDau()); }
      else { S.phase = 'nghe-cho'; S.audioT = (luu && luu.audioT) || 0; veChoNghe(); }
    } else {
      S.phase = 'luyen';
      S.batDauLuc = Date.now() - ((luu && luu.daLam) || 0) * 1000;
      veCau();
      $('#dongHo').classList.add('is-dem');
      clearInterval(S.timer);
      var demGio = function () { $('#dongHoSo').textContent = dongHo((Date.now() - S.batDauLuc) / 1000); };
      demGio();
      S.timer = setInterval(demGio, 1000);
    }
    luuTam();
  }

  var hanLuu = null;
  function luuTam() {
    if (S.lai) return; // lam lai cau sai: khong de len bai dang lam do cua de nay
    ghi(LAM_KEY, {
      mode: S.mode, phase: S.phase, answers: S.answers, cur: S.cur, daKiem: S.daKiem, aiDiem: S.aiDiem,
      secHet: S.secHet, audioT: S.audio ? S.audio.currentTime : 0, luu: Date.now(),
      daLam: S.batDauLuc ? Math.round((Date.now() - S.batDauLuc) / 1000) : 0
    });
  }
  function luuCham() { clearTimeout(hanLuu); hanLuu = setTimeout(luuTam, 400); }

  function veKhung() {
    var de = S.de;
    document.body.classList.toggle('an-py', !S.pinyin);
    app.innerHTML =
      '<header class="t3-top">' +
        '<div class="t3-top-trai"><span class="t3-logo">HSK</span><span class="t3-top-ten"><b>' + CAP_ZH[de.capDo] + '级 · ' + (S.lai ? 'Làm lại câu sai' : S.mode === 'that' ? 'Thi thật' : 'Luyện tập') + '</b><small id="phanTen"></small></span></div>' +
        '<div class="t3-dongho" id="dongHo" aria-live="off">' + ICON.dong + '<span id="dongHoSo">--:--</span></div>' +
        '<div class="t3-top-phai">' +
          (de.pinyin ? '<button type="button" class="t3-py-nut" id="pyNut" aria-pressed="' + S.pinyin + '">Pinyin</button>' : '') +
          '<button type="button" class="t3-nop" id="nopNut">' + (S.mode === 'that' ? 'Nộp bài' : 'Xem kết quả') + '</button>' +
        '</div>' +
      '</header>' +
      '<div class="t3-than">' +
        '<aside class="t3-ben" aria-label="Danh sách câu">' + veLuoiCau() + '</aside>' +
        '<main class="t3-chinh"><div id="manCau" class="t3-man"></div></main>' +
      '</div>' +
      '<footer class="t3-chan" id="chan"></footer>';
    var py = $('#pyNut');
    if (py) py.addEventListener('click', function () {
      S.pinyin = !S.pinyin; ghi('hyv_hsk30_pinyin', S.pinyin);
      document.body.classList.toggle('an-py', !S.pinyin);
      py.setAttribute('aria-pressed', String(S.pinyin));
    });
    $('#nopNut').addEventListener('click', hoiNop);
    $all('[data-di]').forEach(function (b) { b.addEventListener('click', function () { diToi(+b.getAttribute('data-di')); }); });
    document.onkeydown = phimTat;
  }

  function veLuoiCau() {
    return S.de.sections.map(function (sec, si) {
      if (!S.ds.some(function (it) { return it.si === si; })) return '';
      return '<div class="t3-nhom"><p class="t3-nhom-ten">' + iconPhan(sec) + esc(sec.ten) + ' <span class="t3-zh">' + esc(sec.tenZh) + '</span></p><div class="t3-luoi">' +
        S.ds.map(function (it, i) {
          if (it.si !== si) return '';
          return '<button type="button" class="t3-so" data-di="' + i + '" data-so="' + i + '">' + it.q.n + '</button>';
        }).join('') + '</div></div>';
    }).join('') +
    '<p class="t3-chu-thich"><i class="t3-o t3-o-da"></i>Đã làm <i class="t3-o"></i>Chưa làm</p>';
  }

  function daLam(q) { var a = S.answers[q.n]; return a != null && String(a).trim() !== ''; }
  function khoaCau(i) {
    if (S.mode !== 'that') return false;
    if (dangNghe()) return true;
    return S.ds[i].si !== phanDang();
  }

  function capNhatLuoi() {
    $all('[data-so]').forEach(function (b) {
      var i = +b.getAttribute('data-so'), it = S.ds[i];
      var da = daLam(it.q);
      b.classList.toggle('is-da', da);
      b.classList.toggle('is-cur', i === S.cur && S.xem === 'cau');
      b.disabled = khoaCau(i);
      if (S.mode === 'luyen') {
        var kq = daKiemTra(it) ? diemCau(it) : null;
        b.classList.toggle('is-dung', kq != null && datCau(it));
        b.classList.toggle('is-sai', kq != null && !datCau(it));
      }
    });
    // Dien thoai: dai so cau cuon ngang — dua cau dang lam vao tam nhin
    var oCur = $('.t3-so.is-cur');
    var ben = $('.t3-ben');
    if (oCur && ben && ben.scrollWidth > ben.clientWidth) {
      var r = oCur.getBoundingClientRect(), rb = ben.getBoundingClientRect();
      if (r.left < rb.left || r.right > rb.right) ben.scrollLeft += r.left - rb.left - rb.width / 2 + r.width / 2;
    }
    var cur = S.ds[S.cur];
    var ten = $('#phanTen');
    if (ten && cur) ten.textContent = cur.sec.tenZh + ' · ' + cur.part.tenZh;
  }

  /* ---------- cham ---------- */
  function laViet(it) { return !!KIEU_VIET[it.part.kieu]; }
  function laTuDo(it) { return it.part.kieu === 'datcau' || it.part.kieu === 'vanngan'; }
  function datCau(it) { return diemCau(it) >= (laTuDo(it) ? 0.7 : 1); }
  // Luyen tap: cau trac nghiem cham ngay khi chon; cau viet cham khi bam "Kiem tra"
  function daKiemTra(it) { return laViet(it) ? !!S.daKiem[it.q.n] : daLam(it.q); }

  function diemCau(it) {
    var q = it.q, a = S.answers[q.n], k = it.part.kieu;
    if (a == null || String(a).trim() === '') return 0;
    if (k === 'vietchu') {
      return String(q.dap).split('/').some(function (d) { return chuan(d) === chuan(a); }) ? 1 : 0;
    }
    if ((k === 'datcau' || k === 'vanngan') && S.aiDiem[q.n] && S.aiDiem[q.n].a === a) return S.aiDiem[q.n].d;
    if (k === 'datcau') {
      var tu = String(q.tu || '').split('/').filter(Boolean);
      var coTu = !tu.length || tu.some(function (t) { return String(a).indexOf(t) >= 0; });
      var dai = soHan(a);
      if (!coTu) return dai >= 5 ? 0.2 : 0;
      if (dai < Math.max(5, (tu[0] || '').length + 3)) return 0.4;
      return /[。！？!?]\s*$/.test(String(a)) ? 0.8 : 0.7;
    }
    if (k === 'vanngan') {
      var can = q.soChu || 80, n = soHan(a);
      var cau = (String(a).match(/[。！？!?]/g) || []).length;
      return Math.min(1, n / can) * 0.6 + (cau >= 2 ? 0.1 : 0);
    }
    return a === q.dap ? 1 : 0;
  }

  /* ---------- ve mot cau ---------- */
  function chuPy(o, lop) {
    return '<span class="t3-zp ' + (lop || '') + '">' + (o.py ? '<span class="t3-py">' + esc(o.py) + '</span>' : '') + '<span class="t3-zh">' + esc(o.zh) + '</span></span>';
  }

  function veLuaChon(it, khoa) {
    var q = it.q, p = it.part;
    var chon = q.chon || p.chung;
    if (!chon) return '';
    var keys = Object.keys(chon);
    var laAnh = !!chon[keys[0]].anh;
    var daChon = S.answers[q.n];
    var hienDap = S.mode === 'luyen' && daChon != null;
    var dai = laAnh ? 0 : Math.max.apply(null, keys.map(function (k) { return String(chon[k].zh || '').length; }));
    var lop = 't3-chon ' + (laAnh ? 't3-chon-anh t3-chon-' + keys.length
      : 't3-chon-chu' + (dai > 14 ? ' t3-chon-dai' : keys.length > 3 ? ' t3-chon-6' : ''));
    return (p.chungAnh ? '<img class="t3-chung-anh" src="' + S.tep[p.chungAnh] + '" alt="Các lựa chọn" />' : '') +
      '<div class="' + lop + '" role="radiogroup" aria-label="Chọn đáp án câu ' + q.n + '">' +
      keys.map(function (k) {
        var o = chon[k];
        var laViDu = p.viDuDung === k;
        var cls = 't3-op' + (daChon === k ? ' is-chon' : '') +
          (hienDap && k === q.dap ? ' is-dung' : '') + (hienDap && daChon === k && k !== q.dap ? ' is-sai' : '') + (laViDu ? ' is-vidu' : '');
        return '<button type="button" class="' + cls + '" role="radio" aria-checked="' + (daChon === k) + '" data-chon="' + k + '"' + (khoa || laViDu || hienDap ? ' disabled' : '') + '>' +
          '<span class="t3-op-chu">' + k + '</span>' +
          (o.anh ? '<img src="' + S.tep[o.anh] + '" alt="Hình ' + k + '" />' : chuPy(o, 't3-op-noi')) +
          (laViDu ? '<span class="t3-op-vidu">Ví dụ</span>' : '') +
        '</button>';
      }).join('') + '</div>';
  }

  function veDe(it) {
    var q = it.q, p = it.part, h = '';
    if (q.doanId && p.doan && p.doan[q.doanId]) {
      var d = p.doan[q.doanId];
      h += '<div class="t3-doan"><span class="t3-doan-nhan">Đoạn văn · câu ' + esc(q.doanId) + '</span>' + chuPy(d) + '</div>';
    }
    if (q.deAnh) h += '<img class="t3-de-anh' + (p.kieu === 'bothu' ? ' is-o-chu' : '') + '" src="' + S.tep[q.deAnh] + '" alt="Hình câu ' + q.n + '" />';
    if (p.kieu === 'vietchu' && q.de) {
      // pinyin goi y nam tren cho trong — luon hien (khong theo nut Pinyin)
      var zh = esc(q.de.zh).replace(/（[\s　]*）|\([\s　]*\)/, '<span class="t3-o-trong"><span class="t3-py-luon">' + esc(q.de.py || '') + '</span>（　　）</span>');
      h += '<div class="t3-de t3-de-vietchu">' + (q.de.pyCau ? '<span class="t3-py t3-py-cau">' + esc(q.de.pyCau) + '</span>' : '') + '<span class="t3-zh">' + zh + '</span></div>';
    } else if (p.kieu === 'bothu') {
      if (q.de && q.de.py) h += '<p class="t3-bothu-py">Pinyin: <b>' + esc(q.de.py) + '</b></p>';
    } else if (q.de && q.de.dong) {
      h += '<div class="t3-de t3-de-dong">' + q.de.dong.map(function (d) { return '<p><b class="t3-ai">' + esc(d.ai) + '：</b>' + chuPy(d) + '</p>'; }).join('') + '</div>';
    } else if (q.de) {
      h += '<div class="t3-de">' + chuPy(q.de) + '</div>';
    }
    if (q.tu) h += '<p class="t3-tu">Từ cho sẵn: <b class="t3-zh">' + esc(q.tu) + '</b></p>';
    if (q.hoi) h += '<div class="t3-hoi"><span class="t3-sao">★</span>' + chuPy(q.hoi) + '</div>';
    return h;
  }

  function veNhap(it, khoa) {
    var q = it.q, k = it.part.kieu, a = S.answers[q.n] || '';
    var kiem = S.mode === 'luyen' && S.daKiem[q.n];
    if (k === 'vietchu') {
      return '<label class="t3-nhap-nhan" for="nhap">Viết chữ Hán vào ô:</label>' +
        '<input id="nhap" class="t3-nhap t3-nhap-chu" type="text" maxlength="4" autocomplete="off" lang="zh" value="' + esc(a) + '"' + (khoa || kiem ? ' disabled' : '') + ' />';
    }
    var soChu = k === 'vanngan' ? (q.soChu || 80) : 0;
    return '<label class="t3-nhap-nhan" for="nhap">' + (k === 'datcau' ? 'Viết một câu tiếng Trung có dùng từ cho sẵn:' : 'Viết đoạn văn khoảng ' + soChu + ' chữ:') + '</label>' +
      '<textarea id="nhap" class="t3-nhap t3-nhap-van" rows="' + (k === 'vanngan' ? 8 : 3) + '" lang="zh" maxlength="' + (k === 'vanngan' ? 400 : 120) + '"' + (khoa || kiem ? ' disabled' : '') + '>' + esc(a) + '</textarea>' +
      '<p class="t3-dem-chu" id="demChu">' + soHan(a) + (soChu ? '/' + soChu : '') + ' chữ Hán</p>';
  }

  function veCau() {
    S.xem = 'cau';
    var it = S.ds[S.cur];
    var q = it.q, p = it.part;
    var laNghe = it.si === S.nghe;
    var khoa = dangNghe() ? S.cur !== S.nghePhat : khoaCau(S.cur);
    var viet = laViet(it);
    var man = $('#manCau');
    man.innerHTML =
      '<div class="t3-phan"><span class="t3-phan-ten">' + esc(p.tenZh) + ' · ' + esc(p.ten) + '</span><span class="t3-phan-hd">' + esc(p.huongDan) + '</span></div>' +
      '<div class="t3-cau">' +
        '<div class="t3-cau-dau"><span class="t3-cau-so">' + q.n + '</span>' +
          (laNghe && S.mode === 'that' ? '<span class="t3-dangphat" id="dangPhat">' + ICON.nghe + 'Đang phát</span>' : '') +
          (laNghe && S.mode === 'luyen' && q.am ? '<button type="button" class="t3-nut t3-nut-nghe" id="ngheCau">' + ICON.loa + 'Nghe câu này</button>' : '') +
        '</div>' +
        veDe(it) +
        (viet ? veNhap(it, khoa) : veLuaChon(it, khoa)) +
        (S.mode === 'luyen' && viet && !S.daKiem[q.n] ? '<div class="t3-hang t3-hang-kiem"><button type="button" class="t3-nut t3-nut-chinh" id="kiemCau"' + (daLam(q) ? '' : ' disabled') + '>Kiểm tra</button></div>' : '') +
        (S.mode === 'luyen' && daKiemTra(it) ? veGiai(it) : '') +
      '</div>';
    $all('[data-chon]', man).forEach(function (b) { b.addEventListener('click', function () { chonDap(b.getAttribute('data-chon')); }); });
    var nhap = $('#nhap');
    if (nhap) {
      nhap.addEventListener('input', function () {
        S.answers[q.n] = nhap.value;
        var dem = $('#demChu'); if (dem) dem.textContent = soHan(nhap.value) + (q.soChu ? '/' + q.soChu : '') + ' chữ Hán';
        var kb = $('#kiemCau'); if (kb) kb.disabled = !daLam(q);
        capNhatLuoi();
        luuCham();
      });
    }
    var kiem = $('#kiemCau');
    if (kiem) kiem.addEventListener('click', function () { S.daKiem[q.n] = true; luuTam(); veCau(); });
    var ng = $('#ngheCau');
    if (ng) ng.addEventListener('click', function () { phatDoan(q.am); });
    var lai = $('#chonLai');
    if (lai) lai.addEventListener('click', function () { delete S.answers[q.n]; delete S.daKiem[q.n]; luuTam(); veCau(); });
    ganNutAi(it);
    veChan();
    capNhatLuoi();
    man.scrollTop = 0;
  }

  function veGiai(it) {
    var q = it.q, k = it.part.kieu;
    var d = diemCau(it);
    var tuDo = k === 'datcau' || k === 'vanngan';
    var dung = datCau(it);
    var kq = tuDo
      ? (S.aiDiem[q.n] && S.aiDiem[q.n].a === S.answers[q.n] ? 'AI chấm: ' + Math.round(d * 100) + '/100' : 'Chấm sơ bộ: ' + Math.round(d * 100) + '/100 <small>(máy chỉ kiểm tra có dùng từ, đủ độ dài, có dấu câu — không đánh giá được nội dung; so với ' + (k === 'vanngan' ? 'bài' : 'câu') + ' mẫu hoặc nhờ AI chấm)</small>')
      : (dung ? 'Đúng rồi!' : 'Chưa đúng — đáp án là <b>' + esc(q.dap) + '</b>');
    return '<section class="t3-giai ' + (tuDo ? 'is-mau' : dung ? 'is-dung' : 'is-sai') + '" aria-live="polite">' +
      '<p class="t3-giai-kq">' + kq + '</p>' +
      (q.loiThoai ? '<p class="t3-giai-lt"><span>Lời thoại</span>' + esc(q.loiThoai).replace(/\n/g, '<br>') + '</p>' : '') +
      (q.mau ? '<p class="t3-giai-lt"><span>' + (k === 'vanngan' ? 'Bài mẫu' : 'Câu mẫu') + '</span>' + esc(q.mau).replace(/\n/g, '<br>') + '</p>' : '') +
      (q.giai ? '<p class="t3-giai-nd">' + esc(q.giai) + '</p>' : '') +
      (tuDo ? '<div class="t3-ai-kq" id="aiKq" data-ai-n="' + q.n + '"><button type="button" class="t3-nut t3-nut-nho" data-ai-cham="' + q.n + '">Nhờ AI chấm câu này</button></div>' : '') +
      (S.mode === 'luyen' && !S.lai ? '<button type="button" class="t3-nut t3-nut-nho" id="chonLai">' + (laViet(it) ? 'Làm lại câu này' : 'Chọn lại') + '</button>' : '') +
    '</section>';
  }

  // AI cham cau viet tu do (dung chung API cham cau cua trang ngu phap)
  function ganNutAi(it) {
    $all('[data-ai-cham]').forEach(function (b) {
      if (b.dataset.gan) return;
      b.dataset.gan = '1';
      b.addEventListener('click', function () {
        var n = +b.getAttribute('data-ai-cham');
        var x = S.ds.find(function (y) { return y.q.n === n; });
        if (!x) return;
        var q = x.q, hop = b.parentNode;
        b.disabled = true; b.textContent = 'AI đang chấm…';
        var a = auth();
        fetch('/api/ai/cham-cau', {
          method: 'POST',
          headers: Object.assign({ 'Content-Type': 'application/json' }, a ? { Authorization: 'Bearer ' + a.token } : {}),
          body: JSON.stringify({
            tra: S.answers[n] || '',
            diem: x.part.kieu === 'vanngan' ? 'Viết đoạn văn khoảng ' + (q.soChu || 80) + ' chữ theo đề (HSK 3.0 cấp ' + S.de.capDo + ')' : 'Nhìn tranh, dùng từ「' + (q.tu || '') + '」viết một câu đúng, hợp với tranh (HSK 3.0 cấp ' + S.de.capDo + ')',
            de: q.de && q.de.zh ? q.de.zh : 'Dùng từ「' + (q.tu || '') + '」đặt câu miêu tả tranh',
            mau: q.mau || ''
          })
        }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); }).then(function (x2) {
          if (!x2.ok) throw new Error(x2.j.error || 'Không chấm được.');
          var j = x2.j;
          S.aiDiem[n] = { a: S.answers[n] || '', d: Math.max(0, Math.min(10, +j.diem || 0)) / 10 };
          if (S.phase !== 'xong') luuTam();
          hop.innerHTML = '<p class="t3-ai-diem">AI chấm: <b>' + esc(j.diem) + '/10</b></p>' +
            (j.loi && j.loi.length ? '<ul class="t3-ai-loi">' + j.loi.map(function (l) { return '<li><s>' + esc(l.sai) + '</s> → <b>' + esc(l.sua) + '</b> — ' + esc(l.giai) + '</li>'; }).join('') + '</ul>' : '') +
            (j.cauSua ? '<p class="t3-ai-sua">Sửa lại: <span class="t3-zh">' + esc(j.cauSua) + '</span></p>' : '') +
            (j.nhanXet ? '<p class="t3-ai-nx">' + esc(j.nhanXet) + '</p>' : '');
        }).catch(function (e) {
          hop.innerHTML = '<p class="t3-ai-loi-mang">' + esc(e.message || 'Không chấm được.') + ' Em so với câu mẫu ở trên nhé.</p>';
        });
      });
    });
  }

  function veChan() {
    var chan = $('#chan');
    if (dangNghe()) {
      chan.innerHTML = '<div class="t3-tien"><span>Phần Nghe đang phát — câu tự chuyển theo băng</span><div class="t3-tien-bar"><i id="tienNghe"></i></div></div>';
      return;
    }
    var si = phanDang();
    var dsHien = S.ds.map(function (it, i) { return i; }).filter(function (i) { return S.mode === 'luyen' || S.ds[i].si === si; });
    var vt = dsHien.indexOf(S.cur);
    var cuoi = vt >= dsHien.length - 1;
    var sau = S.mode === 'that' ? phanSau(si) : -1;
    chan.innerHTML =
      '<button type="button" class="t3-nut" id="truoc"' + (vt <= 0 ? ' disabled' : '') + '>' + ICON.trai + 'Câu trước</button>' +
      '<span class="t3-chan-giua">Câu ' + S.ds[S.cur].q.n + ' · đã làm ' + S.ds.filter(function (it) { return daLam(it.q); }).length + '/' + S.ds.length + '</span>' +
      (cuoi && S.mode === 'that'
        ? '<button type="button" class="t3-nut t3-nut-chinh" id="xongPhan">' + (sau >= 0 ? 'Sang phần ' + esc(S.de.sections[sau].ten) : 'Nộp bài') + ICON.phai + '</button>'
        : cuoi
        // luyen tap, cau cuoi: nut Xem ket qua ngay duoi (khong phai len dau trang)
        ? '<button type="button" class="t3-nut t3-nut-chinh" id="nopCuoi">Xem kết quả' + ICON.phai + '</button>'
        : '<button type="button" class="t3-nut t3-nut-chinh" id="sau">Câu sau' + ICON.phai + '</button>');
    $('#truoc').addEventListener('click', function () { diToi(dsHien[vt - 1]); });
    var s = $('#sau'); if (s) s.addEventListener('click', function () { diToi(dsHien[vt + 1]); });
    var nc = $('#nopCuoi'); if (nc) nc.addEventListener('click', function () { var n = $('#nopNut'); if (n) n.click(); });
    var x = $('#xongPhan');
    if (x) x.addEventListener('click', function () {
      if (sau < 0) { hoiNop(); return; }
      var trong = S.ds.filter(function (it) { return it.si === si && !daLam(it.q); }).length;
      if (!confirm((trong ? 'Phần ' + S.de.sections[si].ten + ' còn ' + trong + ' câu chưa làm. ' : '') + 'Sang phần ' + S.de.sections[sau].ten + ' thì không quay lại phần này được nữa. Tiếp tục?')) return;
      veChuyen(sau);
    });
  }

  function diToi(i) {
    if (i == null || i < 0 || i >= S.ds.length) return;
    if (khoaCau(i)) return;
    dungDoan();
    S.cur = i;
    luuTam();
    veCau();
  }

  function chonDap(k) {
    var it = S.ds[S.cur];
    if (dangNghe() ? S.cur !== S.nghePhat : khoaCau(S.cur)) return;
    S.answers[it.q.n] = k;
    luuTam();
    veCau();
  }

  function phimTat(e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (!S.ds.length || S.xem !== 'cau') return;
    var k = e.key.toUpperCase();
    if (/^[A-F]$/.test(k)) { var b = $('[data-chon="' + k + '"]'); if (b && !b.disabled) { b.click(); e.preventDefault(); } }
    else if (e.key === 'ArrowRight') { var s = $('#sau'); if (s && !s.disabled) s.click(); }
    else if (e.key === 'ArrowLeft') { var t = $('#truoc'); if (t && !t.disabled) t.click(); }
  }

  /* ---------- am thanh: nghe rieng mot doan (luyen tap / xem lai) ---------- */
  var doanHet = null;
  function phatDoan(am) {
    var a = S.audio;
    if (!a || !am) return;
    dungDoan();
    a.currentTime = am[0];
    doanHet = am[1];
    a.play().catch(function () { /* trinh duyet chan tu phat */ });
    a.ontimeupdate = function () { if (doanHet != null && a.currentTime >= doanHet) dungDoan(); };
  }
  function dungDoan() {
    if (S.audio && !dangNghe()) { S.audio.pause(); S.audio.ontimeupdate = null; }
    doanHet = null;
  }

  /* ---------- Thi that: phan Nghe ---------- */
  var cauNghe = [];
  function veChoNghe() {
    S.xem = 'cho';
    var sec = S.de.sections[S.nghe];
    cauNghe = S.ds.map(function (it, i) { return { i: i, it: it }; }).filter(function (x) { return x.it.si === S.nghe; });
    var tiep = S.audioT > 1;
    $('#manCau').innerHTML =
      '<section class="t3-gioithieu">' + ICON.nghe +
      '<h2>Phần Nghe <span class="t3-zh">' + esc(sec.tenZh) + '</span></h2>' +
      '<p>' + soCau(sec) + ' câu · khoảng ' + sec.phut + ' phút. Băng phát liền một lượt, câu hỏi tự chuyển theo băng. Chỉ chọn được đáp án cho câu đang phát — hãy chọn trước khi sang câu sau.</p>' +
      '<button type="button" class="t3-nut t3-nut-chinh t3-nut-lon" id="batNghe">' + (tiep ? 'Nghe tiếp từ ' + dongHo(S.audioT) : 'Bắt đầu phần Nghe') + '</button>' +
      '</section>';
    $('#chan').innerHTML = '';
    $('#dongHoSo').textContent = dongHo(sec.audioHet - (S.audioT || 0));
    $('#batNghe').addEventListener('click', function () {
      var a = S.audio;
      if (S.audioT) a.currentTime = S.audioT;
      S.phase = 'nghe';
      S.nghePhat = -1;
      a.ontimeupdate = theoBang;
      a.onended = hetNghe;
      a.play().then(function () { theoBang(); }).catch(function () { alert('Trình duyệt chặn phát âm thanh. Bấm lại nút để bắt đầu.'); S.phase = 'nghe-cho'; });
      capNhatLuoi();
    });
    capNhatLuoi();
  }

  var luuLanCuoi = 0;
  function theoBang() {
    var a = S.audio, t = a.currentTime;
    var sec = S.de.sections[S.nghe];
    // cau dang phat = cau cuoi cung da bat dau (giu tren man den khi cau sau bat dau)
    var dang = -1;
    // q.hien: luc bat dau hien cau (cau dung chung doan nghe voi cau truoc: hien sau khi cau truoc het)
    cauNghe.forEach(function (x) { var q = x.it.q; if (q.am && t >= (q.hien != null ? q.hien : q.am[0]) - 0.3) dang = x.i; });
    // truoc cau dau cua mot phan: hien gioi thieu phan do
    var phan = null;
    sec.parts.forEach(function (p) { if (p.batDau != null && t >= p.batDau) phan = p; });
    var gioiThieu = phan && (dang < 0 || S.ds[dang].part !== phan);
    if (gioiThieu) {
      if (S.xem !== 'gt-' + phan.tenZh + phan.cau[0].n) {
        S.xem = 'gt-' + phan.tenZh + phan.cau[0].n;
        S.nghePhat = -1;
        $('#manCau').innerHTML = '<section class="t3-gioithieu">' + ICON.nghe + '<h2>' + esc(phan.tenZh) + ' · ' + esc(phan.ten) + '</h2>' +
          '<p>' + esc(phan.huongDan) + '</p>' + (phan.viDu ? '<p class="t3-vidu">' + esc(phan.viDu) + '</p>' : '') + '</section>';
        veChan();
        capNhatLuoi();
      }
    } else if (dang >= 0 && dang !== S.nghePhat) {
      S.nghePhat = dang;
      S.cur = dang;
      veCau();
    } else if (dang < 0 && S.xem !== 'mo') {
      S.xem = 'mo';
      $('#manCau').innerHTML = '<section class="t3-gioithieu">' + ICON.nghe + '<h2>' + esc(sec.tenZh) + '</h2><p>' + esc(sec.gioiThieu || '') + '</p><p class="t3-ghi">Băng đang phát phần giới thiệu…</p></section>';
      veChan();
    }
    $('#dongHoSo').textContent = dongHo(sec.audioHet - t);
    var bar = $('#tienNghe'); if (bar) bar.style.width = Math.min(100, t / sec.audioHet * 100) + '%';
    if (Date.now() - luuLanCuoi > 3000) { luuLanCuoi = Date.now(); luuTam(); }
    if (t >= sec.audioHet) hetNghe();
  }

  function hetNghe() {
    if (S.phase !== 'nghe') return;
    S.audio.pause();
    S.audio.ontimeupdate = null;
    S.nghePhat = -1;
    var sau = phanSau(S.nghe);
    if (sau < 0) { nopBai(false); return; }
    veChuyen(sau, 'Hết phần Nghe');
  }

  // Man chuyen sang mot phan co gio (Doc / Viet): dong ho chay khi bam bat dau
  function veChuyen(si, tieuDe) {
    clearInterval(S.timer);
    S.phase = 'chuyen-' + si;
    S.xem = 'chuyen';
    luuTam();
    var sec = S.de.sections[si];
    $('#manCau').innerHTML = '<section class="t3-gioithieu">' + iconPhan(sec) + '<h2>' + esc(tieuDe || ('Phần ' + sec.ten)) + '</h2>' +
      '<p>Tiếp theo là phần ' + esc(sec.ten) + ' <span class="t3-zh">' + esc(sec.tenZh) + '</span>: ' + soCau(sec) + ' câu trong ' + sec.phut + ' phút. Đồng hồ chạy khi em bấm bắt đầu.</p>' +
      '<button type="button" class="t3-nut t3-nut-chinh t3-nut-lon" id="batPhan">Bắt đầu phần ' + esc(sec.ten) + '</button></section>';
    $('#chan').innerHTML = '';
    $('#dongHoSo').textContent = dongHo(sec.phut * 60);
    $('#dongHo').classList.remove('is-gap');
    $('#batPhan').addEventListener('click', function () { vaoPhan(si, false); });
    capNhatLuoi();
  }

  function vaoPhan(si, tiep) {
    var sec = S.de.sections[si];
    S.phase = 'lam-' + si;
    if (!tiep || !S.secHet) S.secHet = Date.now() + sec.phut * 60000;
    if (!tiep || S.ds[S.cur].si !== si) S.cur = S.ds.findIndex(function (it) { return it.si === si; });
    luuTam();
    veCau();
    clearInterval(S.timer);
    var tick = function () {
      var con = (S.secHet - Date.now()) / 1000;
      $('#dongHoSo').textContent = dongHo(con);
      $('#dongHo').classList.toggle('is-gap', con < 300);
      if (con <= 0) {
        clearInterval(S.timer);
        var sau = phanSau(si);
        if (sau >= 0) veChuyen(sau, 'Hết giờ phần ' + sec.ten);
        else nopBai(true);
      }
    };
    tick();
    S.timer = setInterval(tick, 500);
  }

  /* ---------- Nop bai ---------- */
  function hoiNop() {
    var conTrong = S.ds.filter(function (it) { return !daLam(it.q); }).length;
    if (dangNghe()) {
      if (!confirm('Phần Nghe chưa xong. Nộp bài bây giờ thì các câu chưa làm tính là sai. Vẫn nộp?')) return;
    } else if (conTrong && !confirm('Còn ' + conTrong + ' câu chưa làm. Vẫn ' + (S.mode === 'that' ? 'nộp bài' : 'xem kết quả') + '?')) return;
    nopBai(false);
  }

  function tinhDiem() {
    return S.de.sections.map(function (sec, si) {
      var ds = S.ds.filter(function (it) { return it.si === si; });
      var tong = ds.reduce(function (a, it) { return a + diemCau(it); }, 0);
      var dung = ds.filter(datCau).length;
      var tuDo = ds.some(function (it) { return it.part.kieu === 'datcau' || it.part.kieu === 'vanngan'; });
      return { ten: sec.ten, tenZh: sec.tenZh, dung: dung, tong: ds.length, diem: Math.round(tong / ds.length * 100), soBo: tuDo };
    });
  }
  function tongDiem(diem) { return diem.reduce(function (a, d) { return a + d.diem; }, 0); }
  function mocDat(diem) { return S.de.diemDat || Math.round(diem.length * 100 * 0.6); }

  // Mo lai mot lan da nop: cham lai tu bai lam da luu, khong dung toi bai dang lam do
  function moLan() {
    return BaiThi.mot(LAN).then(function (x) {
      if (x.de !== ID) throw { ma: 404, message: 'Bài làm này thuộc đề khác.' };
      if (LAI) { laiVao(x); return; }
      S.mode = x.mode === 'luyen' ? 'luyen' : 'that';
      S.answers = x.tl || {};
      S.aiDiem = x.ai || {};
      S.phase = 'xong';
      S.lan = x.id;
      S.lucNop = x.at;
      if (S.nghe >= 0) { S.audio = new Audio(S.tep[S.de.sections[S.nghe].audio]); S.audio.preload = 'auto'; }
      document.body.classList.toggle('an-py', !S.pinyin);
      var diem = tinhDiem();
      veKetQua(diem, tongDiem(diem), !!x.auto);
    }).catch(function (e) {
      if (e && e.ma === 401) throw { dangNhap: true };
      app.innerHTML = khung(esc(S.de.ten)) + '<main class="t3-wrap"><section class="t3-hop"><h1>Chưa mở được bài làm này</h1><p>' +
        esc(e && e.ma ? e.message : 'Em kiểm tra mạng rồi thử lại nhé.') + '</p><a class="t3-nut t3-nut-chinh" href="/hsk30?id=' + encodeURIComponent(ID) + '">Về trang đề</a></section></main>';
    });
  }

  function nopBai(hetGio) {
    clearInterval(S.timer);
    if (S.audio) { S.audio.pause(); S.audio.ontimeupdate = null; S.audio.onended = null; }
    if (S.lai) {
      S.phase = 'xong';
      S.lai.con = S.ds.filter(function (it) { return !datCau(it); });
      veKetQua(null, 0, false);
      return;
    }
    var diem = tinhDiem();
    var tong = tongDiem(diem);
    var kq = { mode: S.mode, tong: tong, toiDa: diem.length * 100, at: Date.now(), phan: diem.map(function (d) { return { ten: d.ten, diem: d.diem }; }) };
    // giu truong cu cho trang danh sach de
    kq.nghe = diem[0] ? diem[0].diem : 0; kq.doc = diem[1] ? diem[1].diem : 0;
    var all = doc(KQ_KEY, {}); all[ID] = kq; ghi(KQ_KEY, all);
    xoa(LAM_KEY);
    S.phase = 'xong';
    S.lucNop = kq.at;
    if (S.ds.some(function (it) { return daLam(it.q); })) {
      S.lan = BaiThi.luu({
        loai: 'hsk30', de: ID, at: kq.at, giay: S.batDauLuc ? Math.round((kq.at - S.batDauLuc) / 1000) : 0, auto: !!hetGio, mode: S.mode,
        score: tong, max: kq.toiDa, correct: S.ds.filter(datCau).length, total: S.ds.length, dat: tong >= mocDat(diem), tl: S.answers, ai: S.aiDiem
      });
      // tai lai trang van thay ket qua nay
      try { history.replaceState(null, '', '/hsk30?id=' + encodeURIComponent(ID) + '&lan=' + encodeURIComponent(S.lan)); } catch (e) { /* bo qua */ }
    }
    veKetQua(diem, tong, hetGio);
  }

  /* ---------- Lam lai cau sai ---------- */
  function linkXem() { return '/hsk30?id=' + encodeURIComponent(ID) + '&lan=' + encodeURIComponent(S.lan); }
  function linkLai(ds) { return linkXem() + '&lamlai=1' + (ds && ds.length ? '&cau=' + ds.map(function (it) { return it.q.n; }).join(',') : ''); }
  function laiVao(x) {
    S.lan = x.id;
    S.lucNop = x.at;
    S.answers = x.tl || {};
    S.aiDiem = x.ai || {};
    var tatCa = S.ds.filter(function (it) { return !datCau(it); });
    var chon = (PARAMS.get('cau') || '').split(',');
    var ds = tatCa.filter(function (it) { return chon.indexOf(String(it.q.n)) >= 0; });
    S.lai = { tatCa: tatCa.length, mot: ds.length > 0 && ds.length < tatCa.length, con: [] };
    S.ds = ds.length ? ds : tatCa;
    if (!S.ds.length) {
      app.innerHTML = khung(esc(S.de.ten)) + '<main class="t3-wrap"><section class="t3-hop"><h1>Không có câu nào cần làm lại</h1><p>Lần đó em làm đúng hết.</p>' +
        '<a class="t3-nut t3-nut-chinh" href="' + esc(linkXem()) + '">Về kết quả bài làm</a></section></main>';
      return;
    }
    document.title = 'Làm lại câu sai — ' + S.de.ten;
    batDau('luyen', null);
  }
  function laiHop() {
    var L = S.lai, dung = S.ds.length - L.con.length;
    return '<section class="t3-kq">' +
      '<p class="t3-eyebrow">Làm lại câu sai · ' + esc(S.de.ten) + '</p>' +
      '<div class="t3-kq-tong"><b>' + dung + '</b><span>/ ' + S.ds.length + ' câu đúng</span></div>' +
      '<p class="t3-kq-dat' + (L.con.length ? '' : ' is-dat') + '">' + (L.con.length ? 'Còn ' + L.con.length + ' câu chưa đúng. Em xem đáp án, lời thoại và giải thích bên dưới rồi làm lại nhé.' : 'Em đã sửa đúng hết. Giỏi lắm!') + '</p>' +
      '<p class="t3-ghi">Lần làm lại chỉ để luyện, không tính điểm và không lên bảng xếp hạng.</p>' +
      '<div class="t3-hang">' +
        (L.con.length ? '<a class="t3-nut t3-nut-chinh" href="' + esc(linkLai(L.con)) + '">Làm lại ' + L.con.length + ' câu còn sai</a>' : '') +
        (L.mot || !L.con.length ? '<a class="t3-nut" href="' + esc(linkLai()) + '">Làm lại cả ' + L.tatCa + ' câu sai lúc đầu</a>' : '') +
        '<a class="t3-nut" href="' + esc(linkXem()) + '">← Về kết quả bài làm</a>' +
      '</div></section>';
  }

  function veKetQua(diem, tong, hetGio) {
    var de = S.de;
    var toiDa = diem ? diem.length * 100 : 0;
    var moc = diem ? mocDat(diem) : 0;
    var dat = tong >= moc;
    document.onkeydown = null;
    var soSai = S.ds.filter(function (it) { return !datCau(it); }).length;
    app.innerHTML = khung(esc(de.ten)) +
      '<main class="t3-wrap">' +
        (S.lai ? laiHop() : '<section class="t3-kq">' +
          (hetGio ? '<p class="t3-het-gio">Hết giờ — bài đã được nộp tự động.</p>' : '') +
          '<p class="t3-eyebrow">' + (S.mode === 'that' ? 'Kết quả thi thật' : 'Kết quả luyện tập') + (S.lucNop ? ' · ' + new Date(S.lucNop).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '') + '</p>' +
          '<div class="t3-kq-tong"><b>' + tong + '</b><span>/ ' + toiDa + ' điểm</span></div>' +
          '<p class="t3-kq-dat ' + (dat ? 'is-dat' : '') + '">' + (dat ? 'Đạt' : 'Chưa đạt') + ' <small>(mốc tham khảo ' + moc + '/' + toiDa + ')</small></p>' +
          '<div class="t3-kq-phan t3-kq-phan-' + diem.length + '">' + diem.map(function (d) {
            return '<div class="t3-kq-o"><span>' + esc(d.ten) + ' <span class="t3-zh">' + esc(d.tenZh) + '</span></span><b>' + d.diem + '<small>/100</small></b><em>' + d.dung + '/' + d.tong + ' câu đạt' + (d.soBo ? ' · câu viết tự do chấm sơ bộ' : '') + '</em>' +
              '<div class="t3-kq-bar"><i style="width:' + d.diem + '%"></i></div></div>';
          }).join('') + '</div>' +
          '<div class="t3-hang">' +
            (S.lan && soSai ? '<a class="t3-nut t3-nut-chinh" href="' + esc(linkLai()) + '">🔁 Làm lại ' + soSai + ' câu sai</a>' : '') +
            '<a class="t3-nut' + (S.lan && soSai ? '' : ' t3-nut-chinh') + '" href="/hsk30?id=' + encodeURIComponent(ID) + '">Làm lại cả đề</a>' +
            '<a class="t3-nut" href="/exam/">Về danh sách đề</a>' +
          '</div>' +
        '</section>') +
        (S.lai ? '' : '<section class="bt-hop" id="cacLan" hidden></section>') +
        '<section class="t3-xemlai" id="xemLai"><div class="t3-xemlai-dau"><h2>Xem lại bài</h2>' +
          '<div class="t3-loc" role="tablist"><button type="button" class="is-on" data-loc="tat">Tất cả</button><button type="button" data-loc="sai">Câu chưa đạt (' + soSai + ')</button></div></div>' +
          '<div id="dsXem"></div></section>' +
      '</main>';
    function veXem(loc) {
      $('#dsXem').innerHTML = S.ds.map(function (it, i) {
        var q = it.q, a = S.answers[q.n], d = diemCau(it), dung = datCau(it), k = it.part.kieu;
        if (loc === 'sai' && dung) return '';
        var tuDo = k === 'datcau' || k === 'vanngan';
        var nhan = laViet(it)
          ? (a ? 'Em viết: <span class="t3-zh">' + esc(a) + '</span>' : 'Bỏ trống') + (tuDo ? ' · chấm sơ bộ ' + Math.round(d * 100) + '/100' : ' · Đáp án <b class="t3-zh">' + esc(q.dap) + '</b>')
          : (a == null ? 'Bỏ trống' : 'Em chọn ' + esc(a)) + ' · Đáp án <b>' + esc(q.dap) + '</b>';
        return '<article class="t3-xem ' + (dung ? 'is-dung' : 'is-sai') + '">' +
          '<header><span class="t3-cau-so">' + q.n + '</span><span class="t3-xem-phan">' + esc(it.sec.ten) + ' · ' + esc(it.part.ten) + '</span>' +
          '<span class="t3-xem-kq">' + nhan + '</span>' +
          (it.si === S.nghe && q.am ? '<button type="button" class="t3-nut t3-nut-nho" data-phat="' + i + '">' + ICON.loa + 'Nghe</button>' : '') + '</header>' +
          veDe(it) + (laViet(it) ? '' : xemLuaChon(it)) +
          (q.loiThoai ? '<p class="t3-giai-lt"><span>Lời thoại</span>' + esc(q.loiThoai).replace(/\n/g, '<br>') + '</p>' : '') +
          (q.mau ? '<p class="t3-giai-lt"><span>' + (k === 'vanngan' ? 'Bài mẫu' : 'Câu mẫu') + '</span>' + esc(q.mau).replace(/\n/g, '<br>') + '</p>' : '') +
          (q.giai ? '<p class="t3-giai-nd">' + esc(q.giai) + '</p>' : '') +
          (tuDo && a ? '<div class="t3-ai-kq"><button type="button" class="t3-nut t3-nut-nho" data-ai-cham="' + q.n + '">Nhờ AI chấm câu này</button></div>' : '') +
          '</article>';
      }).join('') || '<p class="t3-ghi">Không có câu nào chưa đạt. Xuất sắc!</p>';
      $all('[data-phat]').forEach(function (b) {
        b.addEventListener('click', function () { phatDoan(S.ds[+b.getAttribute('data-phat')].q.am); });
      });
      ganNutAi(null);
    }
    function xemLuaChon(it) {
      var q = it.q, chon = q.chon || it.part.chung;
      if (!chon) return '';
      var k = Object.keys(chon);
      var laAnh = !!chon[k[0]].anh;
      return '<div class="t3-xem-chon ' + (laAnh ? 'is-anh' : '') + '">' + k.map(function (x) {
        var o = chon[x];
        var cls = (x === q.dap ? ' is-dung' : '') + (S.answers[q.n] === x && x !== q.dap ? ' is-sai' : '');
        return '<span class="t3-xem-op' + cls + '"><b>' + x + '</b>' + (o.anh ? '<img src="' + S.tep[o.anh] + '" alt="Hình ' + x + '" />' : chuPy(o)) + '</span>';
      }).join('') + '</div>';
    }
    function loc(l) {
      $all('[data-loc]').forEach(function (x) { x.classList.toggle('is-on', x.getAttribute('data-loc') === l); });
      veXem(l);
    }
    $all('[data-loc]').forEach(function (b) { b.addEventListener('click', function () { loc(b.getAttribute('data-loc')); }); });
    var moSai = LAN && PARAMS.get('sai') === '1';
    loc(moSai ? 'sai' : 'tat');
    window.scrollTo(0, 0);
    if (S.lai) return;
    BaiThi.ve($('#cacLan'), ID, { tieuDe: 'Các lần đã làm đề này', dangXem: S.lan, dau: 3, khiCo: moSai ? BaiThi.duaToi($('#xemLai')) : null });
  }

  // Roi trang giua chung: luu vi tri bang / dong ho
  window.addEventListener('beforeunload', function () { if (S.de && S.phase !== 'xong' && S.phase !== 'batdau') luuTam(); });

  /* ================= Khoi dong ================= */
  if (!ID || !/^hsk30-[1-9]-\d{1,2}$/.test(ID)) veChonDe();
  else if (!auth()) veCanDangNhap();
  else taiDe();
})();
