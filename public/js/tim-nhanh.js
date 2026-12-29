/* 🔍 Tìm nhanh (2026-12-29) — hộp tìm cho cả web: từ vựng trong mọi bài (chữ Hán / pinyin / nghĩa / Hán Việt),
   bài học ("hsk1 bài 3"), và các trang của web (Nông trại, Điểm danh, Thi thử…).
   Mở: ô "Tìm từ, bài học, trò chơi…" trên trang chủ + thanh bên, phím "/" hoặc Ctrl+K trên máy tính.
   Máy chủ: GET /api/tim?q= (tim-kiem.js). Trang tìm ngay trên máy. Bấm 🔊 đọc từ (DocZh, giọng Hi Hán / giọng máy).
   Nhớ 6 lần tìm gần nhất trên máy (localStorage hyv_tim_gan). */
(function () {
  'use strict';
  if (window.TimNhanh) return;

  // [ten, mo ta, duong dan, tu khoa them]
  var TRANG = [
    ['📚 Khóa học của tôi', 'Lộ trình lớp, tổng kết từng buổi, điểm danh, bài tập về nhà', '/khoa-hoc', 'lo trinh buoi hoc bai tap ve nha diem danh phieu tong ket bu'],
    ['📅 Hôm nay em ôn gì', 'Kế hoạch ôn mỗi ngày', '/#hom-nay', 'on tap ke hoach hom nay'],
    ['📒 Sổ từ của em', 'Từ đã lưu, từ khó, ôn lại', '/so-tu', 'so tu tu kho luu tu on tu'],
    ['📝 Thi thử HSK', 'Đề thi thử HSK có chấm điểm', '/exam/', 'thi thu de thi hsk kiem tra'],
    ['🔁 Xem lại bài thi', 'Bài thi đã nộp, làm lại câu sai', '/exam/#lich-su', 'xem lai bai thi cau sai'],
    ['🧭 Xếp trình độ', 'Làm bài kiểm tra ngắn để biết nên học cấp nào', '/xep-trinh-do', 'xep trinh do kiem tra dau vao cap do'],
    ['🎮 Sân chơi', 'Trò chơi ôn từ theo bài: màn chơi 3 sao', '/game', 'game tro choi san choi man choi'],
    ['🎤 Ghép pinyin', 'Trò chọn âm tiết và thanh điệu', '/game?tro=pinyin', 'pinyin thanh dieu phat am'],
    ['⌨️ Gõ tiếng Trung', 'Tập gõ chữ Hán bằng bàn phím pinyin', '/game?tro=gochu', 'go chu ban phim pinyin danh may nhan tin typing'],
    ['🖼️ Nhìn tranh đọc chữ', 'Đọc to vào mic, máy chấm phát âm', '/game?tro=doctranh', 'doc tranh mic phat am noi'],
    ['🌱 Vườn ghép chữ', 'Ghép bộ phận còn thiếu của chữ Hán', '/game?tro=vuonchu', 'vuon ghep chu bo thu chu han'],
    ['🔗 Nối chữ – âm', 'Nối chữ Hán với pinyin', '/game?tro=noiam', 'noi chu am'],
    ['🕵️ Thám tử chữ Hán', 'Mỗi ngày một từ bí ẩn: lật 5 manh mối, đoán trong 6 lần', '/tham-tu', 'tham tu doan tu bi an do chu moi ngay'],
    ['🔐 Mật thất chữ Hán', 'Thoát khỏi căn phòng khóa kín: đếm nét, chọn thanh, xếp câu, tìm bộ thủ', '/mat-that', 'mat that thoat hiem escape room khoa phong do vui moi ngay'],
    ['🏮 Tên em bằng chữ Hán', 'Gõ tên tiếng Việt, xem tên chữ Hán + nghĩa, con dấu, tập viết tên mình', '/ten-han', 'ten tieng trung ten han viet ten chu han dich ten cua em'],
    ['🌾 Nông trại', 'Dùng sao nuôi con vật, trang trí trang trại', '/nong-trai', 'nong trai farm con vat'],
    ['🧘 Tu tiên Hán ngữ', 'Luyện bài thành công pháp, vượt 9 tầng', '/tu-tien', 'tu tien cong phap'],
    ['🏮 Tiệm nhỏ bến sông', 'Trò bán hàng bằng tiếng Trung', '/tiem', 'tiem ban hang ben song'],
    ['🗺️ Hộ chiếu Vạn Dặm', 'Du lịch Trung Quốc qua bản đồ, đóng dấu thành phố', '/ho-chieu', 'ho chieu van dam ban do du lich trung quoc'],
    ['🎬 Shadowing video', 'Nghe và nói theo video: phát âm, truyện, thơ, bài hát', '/shadowing', 'shadowing video nghe noi theo phat am bon thanh'],
    ['📖 Truyện đọc', 'Truyện ngắn theo cấp độ', '/truyen', 'truyen doc theo cap'],
    ['🃏 Thẻ chữ', 'Thẻ chữ Hán mỗi ngày', '/the-chu', 'the chu han'],
    ['☀️ Mỗi ngày', 'Câu hay, từ hôm nay', '/moi-ngay', 'moi ngay cau hay tu hom nay'],
    ['🔥 Lướt Hán ngữ', 'Lướt từng thẻ học nhanh như mạng xã hội', '/luot', 'luot feed vuot'],
    ['📰 Bảng tin lớp', 'Tin của lớp, đăng ảnh, video, khoe kết quả', '/bang-tin', 'bang tin dang tin lop'],
    ['👥 Bạn cùng lớp', 'Xem bạn cùng lớp hôm nay học chưa', '/ban-lop', 'ban cung lop'],
    ['🧧 Cây chúc Tết', 'Treo lời chúc cho bạn cùng lớp', '/cay-chuc', 'cay chuc tet loi chuc'],
    ['🏆 Giải đấu tuần', 'Thi đua sao theo hạng Đồng – Bạc – Vàng', '/giai-dau', 'giai dau xep hang tuan'],
    ['🎁 Vui học', 'Nhiệm vụ mỗi ngày, rương quà, huy hiệu', '/vui-hoc', 'vui hoc nhiem vu ruong qua huy hieu'],
    ['⚔️ Thách đấu', 'Gửi link thách bạn làm cùng đề', '/dau', 'dau thach dau thach ban'],
    ['🏫 Lớp học', 'Lịch lớp, bảng vàng, học cùng bạn', '/lop-hoc', 'lop hoc lich lop bang vang chuoi nhom'],
    ['🎯 Thử thách lớp', 'Cả lớp cùng đạt mục tiêu', '/thu-thach-lop', 'thu thach lop'],
    ['🙂 Hồ sơ của em', 'Đặt biệt danh, ghép hình đại diện', '/tai-khoan', 'ho so tai khoan biet danh hinh dai dien avatar'],
    ['💌 Thiệp Tết', 'Viết thiệp chúc Tết bằng chữ Hán', '/thiep-tet', 'thiep tet'],
    ['🧨 Bài Tết', 'Học từ và câu chúc Tết', '/bai-tet', 'bai tet hoc cau chuc'],
    ['📊 Điểm của em', 'Sổ điểm lớp: miệng, cuối kì, tổng kết', '/#bang-lop', 'diem so diem tong ket']
  ];
  var GOI_Y = ['你好', 'cảm ơn', 'xuéxí', 'hsk1 bài 3', 'nông trại', 'thi thử'];
  var GAN = 'hyv_tim_gan';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function boDau(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function docGan() { try { return JSON.parse(localStorage.getItem(GAN) || '[]').slice(0, 6); } catch (e) { return []; } }
  function ghiGan(q) {
    q = String(q || '').trim(); if (q.length < 1) return;
    var ds = docGan().filter(function (x) { return x !== q; }); ds.unshift(q);
    try { localStorage.setItem(GAN, JSON.stringify(ds.slice(0, 6))); } catch (e) { /* bo qua */ }
  }
  function timTrang(q) {
    var k = boDau(q).trim();
    if (k.length < 2) return [];
    return TRANG.map(function (t) {
      var ten = boDau(t[0]), chu = ten + ' ' + boDau(t[1]) + ' ' + t[3];
      var d = ten.indexOf(k) >= 0 ? 3 : (' ' + chu + ' ').indexOf(' ' + k) >= 0 ? 2 : chu.indexOf(k) >= 0 ? 1 : 0;
      return [d, t];
    }).filter(function (x) { return x[0]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 5).map(function (x) { return x[1]; });
  }

  var H = null, S = { q: '', kq: null, hen: null, ma: 0, truoc: null };

  function dung() {
    H = document.createElement('div');
    H.className = 'tn2';
    H.setAttribute('role', 'dialog');
    H.setAttribute('aria-modal', 'true');
    H.setAttribute('aria-label', 'Tìm nhanh');
    H.hidden = true;
    H.innerHTML = '<div class="tn2-hop">' +
      '<div class="tn2-o"><span class="tn2-kinh" aria-hidden="true">🔍</span>' +
      '<input type="search" class="tn2-nhap" id="tn2Nhap" placeholder="Gõ chữ Hán, pinyin hoặc tiếng Việt…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Tìm từ, bài học, trang">' +
      '<button type="button" class="tn2-dong" aria-label="Đóng tìm nhanh">Đóng</button></div>' +
      '<div class="tn2-kq" id="tn2Kq" aria-live="polite"></div></div>';
    document.body.appendChild(H);
    var nhap = H.querySelector('.tn2-nhap');
    nhap.addEventListener('input', function () { hoi(nhap.value); });
    nhap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var a = H.querySelector('.tn2-kq a'); if (a) { ghiGan(nhap.value); a.click(); } }
    });
    H.querySelector('.tn2-dong').addEventListener('click', dong);
    H.addEventListener('click', function (e) {
      if (e.target === H) { dong(); return; }
      var g = e.target.closest('[data-goi]');
      if (g) { nhap.value = g.getAttribute('data-goi'); hoi(nhap.value, true); nhap.focus(); return; }
      var doc = e.target.closest('[data-doc]');
      if (doc) { e.preventDefault(); docTo(doc.getAttribute('data-doc')); return; }
      var a = e.target.closest('a');
      if (a) { ghiGan(nhap.value); if (a.getAttribute('href').charAt(0) === '/' && a.getAttribute('href').indexOf('/#') !== 0 && a.getAttribute('href').indexOf('/?') !== 0) return; setTimeout(dong, 0); }
    });
    document.addEventListener('keydown', function (e) { if (!H.hidden && e.key === 'Escape') dong(); });
  }
  // ☆ Luu tu vao So tu (so-tu.js bat su kien bam .st-sao) — chi khi trang co So tu
  function nutLuu(w) {
    if (!window.SoTu || !window.SoTu.nutHtml) return '';
    var u = w.bai[0] && w.bai[0].link ? '/lessons/' + w.bai[0].link.replace('/?hoc=', '') + '.html' : '';
    return '<div class="tn2-luu">' + window.SoTu.nutHtml(w.zh).replace('<button ', '<button data-st-py="' + esc(w.py) + '" data-st-vn="' + esc(w.vn) + '" data-st-hv="' + esc(w.hv || '') + '" data-st-u="' + esc(u) + '" ') + '</div>';
  }
  function docTo(zh) {
    if (window.DocZh && window.DocZh.doc) { window.DocZh.doc(zh, { m: 'tu' }); return; }
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(zh); u.lang = 'zh-CN'; u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }
  function mo(q) {
    if (!H) dung();
    S.truoc = document.activeElement;
    H.hidden = false;
    document.documentElement.classList.add('tn2-mo');
    var nhap = H.querySelector('.tn2-nhap');
    if (q != null) nhap.value = q;
    hoi(nhap.value, true);
    setTimeout(function () { nhap.focus(); nhap.select(); }, 30);
  }
  function dong() {
    if (!H || H.hidden) return;
    H.hidden = true;
    document.documentElement.classList.remove('tn2-mo');
    if (S.truoc && S.truoc.focus) try { S.truoc.focus(); } catch (e) { /* bo qua */ }
  }

  function hoi(q, ngay) {
    S.q = q = String(q || '').trim();
    clearTimeout(S.hen);
    if (!q) { ve(null); return; }
    var trang = timTrang(q);
    ve({ tu: null, bai: null, trang: trang });
    S.hen = setTimeout(function () {
      var ma = ++S.ma;
      fetch('/api/tim?q=' + encodeURIComponent(q)).then(function (r) { return r.json(); }).then(function (d) {
        if (ma !== S.ma) return;
        d.trang = trang; ve(d);
      }).catch(function () { if (ma === S.ma) ve({ tu: [], bai: [], trang: trang, loi: 1 }); });
    }, ngay ? 0 : 220);
  }

  function ve(d) {
    var o = H.querySelector('#tn2Kq');
    if (!d) {
      var gan = docGan();
      o.innerHTML = (gan.length ? '<p class="tn2-muc">Em tìm gần đây</p><div class="tn2-chips">' + gan.map(function (x) { return '<button type="button" data-goi="' + esc(x) + '">🕘 ' + esc(x) + '</button>'; }).join('') + '</div>' : '') +
        '<p class="tn2-muc">Thử tìm</p><div class="tn2-chips">' + GOI_Y.map(function (x) { return '<button type="button" data-goi="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
        '<p class="tn2-nho">Tìm được: <b>từ vựng</b> trong tất cả các bài (chữ Hán, pinyin có hoặc không dấu, nghĩa tiếng Việt, âm Hán Việt), <b>bài học</b> (vd “hsk2 bài 5”) và <b>các trang</b> của web.</p>';
      return;
    }
    var h = '';
    if (d.trang && d.trang.length) h += '<p class="tn2-muc">Trang trên web</p><ul class="tn2-ds">' + d.trang.map(function (t) {
      return '<li><a class="tn2-trang" href="' + esc(t[2]) + '"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></a></li>';
    }).join('') + '</ul>';
    if (d.bai && d.bai.length) h += '<p class="tn2-muc">Bài học</p><ul class="tn2-ds">' + d.bai.map(function (b) {
      return '<li><a class="tn2-bai" href="' + esc(b.link) + '"><span class="tn2-so">' + esc(b.cap) + ' · Bài ' + esc(b.so) + '</span><b>' + (b.zh ? '<span lang="zh-CN" class="tn2-zh-nho">' + esc(b.zh) + '</span> ' : '') + esc(b.ten) + '</b></a></li>';
    }).join('') + '</ul>';
    if (d.tu && d.tu.length) h += '<p class="tn2-muc">Từ vựng</p><ul class="tn2-ds tn2-tu">' + d.tu.map(function (w) {
      return '<li><div class="tn2-tu-dau"><button type="button" class="tn2-doc" data-doc="' + esc(w.zh) + '" aria-label="Nghe ' + esc(w.zh) + '">🔊</button>' +
        '<span class="tn2-zh" lang="zh-CN">' + esc(w.zh) + '</span><span class="tn2-py">' + esc(w.py) + '</span></div>' +
        '<p class="tn2-vn">' + esc(w.vn) + (w.hv ? ' <span class="tn2-hv">· Hán Việt: ' + esc(w.hv) + '</span>' : '') + '</p>' +
        nutLuu(w) +
        (w.bai.length ? '<p class="tn2-o-bai">' + w.bai.slice(0, 3).map(function (b) { return '<a href="' + esc(b.link) + '">' + esc(b.cap.replace(/\s*\(.*\)/, '').replace('3.0 Mới', '3.0')) + (/3\.0/.test(b.cap) ? ' 3.0' : '') + ' · Bài ' + esc(b.so) + '</a>'; }).join('') + '</p>' : '') + '</li>';
    }).join('') + '</ul>';
    if (d.tu === null) h += '<p class="tn2-cho">Đang tìm từ vựng…</p>';
    else if (!h) h = '<p class="tn2-trong">' + (d.loi ? 'Mất kết nối — em kiểm tra mạng rồi thử lại nhé.' : 'Chưa thấy “' + esc(S.q) + '”. Em thử gõ cách khác (vd không dấu, hoặc chữ Hán) nhé.') + '</p>';
    o.innerHTML = h;
  }

  // trang rieng (vd /so-tu) khong co app.js: nut [data-tim-mo-rieng] mo hop tim
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tim-mo-rieng]');
    if (b) { e.preventDefault(); mo(); }
  });
  window.TimNhanh = { mo: mo, dong: dong };
})();
