/* ══════════════════════════════════════════════════════════════════
   TRO CHOI CAU O NHA (/game) — hai tro man chieu cua Che do lop hoc
   dua sang trang tu hoc cua hoc sinh:
     · Tu ngu biet bay  (public/js/lop-bay.js)      — cau "sorts" cua bai
     · Doan tau tri thuc (public/js/lop-doantau.js) — cau trac nghiem "mcs"
   Ca hai mo toan man hinh o che do mot nguoi (mo({ mot: {...} })): khong
   chia doi, choi xong xem diem, ky luc, sao, roi choi lai hoac doi tro.
   Du lieu cau: window.LOP_DATA[cap] (tools/build-lop.js) — game-hub.js nap
   khi bam vao tro co canCau. Cung duong choi nay dung cho phong thi QR (/choi).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha;
  if (!T) return;

  /* ---------------- bo pinyin (tro choi chi hien chu Han + tieng Viet) ---------------- */
  var PY_RIENG = /[āǎēěīǐōǒūǔǖǘǚǜĀǍĒĚĪǏŌǑŪǓ]/;
  var TU_PY = /[A-Za-zÀ-ỹāǎēěīǐōǒūǔǖǘǚǜü']*[āǎēěīǐōǒūǔǖǘǚǜĀǍĒĚĪǏŌǑŪǓ][A-Za-zÀ-ỹāǎēěīǐōǒūǔǖǘǚǜü']*/g;
  function boPy(s) {
    if (!s || !PY_RIENG.test(s)) return s || '';
    return String(s).replace(TU_PY, '').replace(/[（(]\s*[,·\-–—\s]*[)）]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  function saoChep(q) { var c = {}; for (var k in q) c[k] = q[k]; return c; }
  function sachGhiChu(q) {
    var c = saoChep(q);
    ['why', 'context', 'hint'].forEach(function (k) { if (c[k]) c[k] = boPy(c[k]); });
    return c;
  }

  /* ---------------- cau em lam sai -> kho "Câu em từng sai" (cau-sai.js, 2026-12-24) ----------------
     Giong On bai cu: moi cau sai cua van ghi 1 lan vao CauSai (src 'tro'), hien lai o "Hôm nay em ôn gì" tren trang chu
     va trong tab "Câu lớp hay sai" cua co. kq.saiDs: tubay [{ g, b: [[da xep, tu cham nham], …] }], noitoa [{ g, t: dap an noi nham }];
     g = so thu tu cau trong o.cau (_g gan o chuanCau). Tra ve so cau da ghi. */
  function capCua(url) { var m = /\/lessons\/(.+?)-bai-/.exec(url || ''); return m ? m[1] : ''; }
  function ghiCauSai(key, kq, ds) {
    if (!window.CauSai || !kq || !Array.isArray(kq.saiDs)) return 0;
    var thay = {}, n = 0;
    kq.saiDs.forEach(function (x) {
      var q = x && ds[x.g];
      if (!q || thay[x.g]) return;
      thay[x.g] = 1;
      var c, tl = '';
      if (key === 'tubay') {
        if (!Array.isArray(q.words) || !q.answer) return;
        c = { k: 'xep', lenh: 'Xếp các từ thành câu đúng', ctx: q.context || '', why: q.why || '', tu: q.words.slice(), dap: q.answer };
        if (Array.isArray(x.b) && x.b[0]) tl = (x.b[0][0] ? x.b[0][0] + ' ' : '') + x.b[0][1];
      } else {
        if (!Array.isArray(q.options) || typeof q.answer !== 'number') return;
        c = { lenh: 'Chọn từ đúng điền vào chỗ trống', zh: (q.pre || '') + (q.noBlank ? '' : '＿＿') + (q.post || ''), ctx: q.context || '', why: q.why || '', opts: q.options.slice(), dung: q.answer };
        tl = x.t || '';
      }
      try { window.CauSai.ghi(c, { url: q._url || '', lv: capCua(q._url), src: 'tro', tl: tl }); n++; } catch (e) { /* bo qua */ }
    });
    return n;
  }

  /* ---------------- muc do chung (T.muc, 2026-12-27) ----------------
     Hai tro nay mo bang may rieng (lop-bay.js / lop-doantau.js) co bo chon rieng; o nha dung bo chon chung cua khung
     (man gioi thieu T.manMoi) roi truyen sang may: so cau / toa, toc do bay, tu nhieu, muc toa. */
  var CAI_MUC = {
    tubay: { de: { so: 6, toc: 'cham', nhieu: 0 }, vua: { so: 8, toc: 'vua', nhieu: 1 }, kho: { so: 10, toc: 'nhanh', nhieu: 2 } },
    noitoa: { de: { soToa: 5, muc: 'de' }, vua: { soToa: 6, muc: 'vua' }, kho: { soToa: 8, muc: 'kho' } }
  };
  var LUAT = {
    tubay: 'Các từ của câu bay lượn như những chú bướm — chạm từng từ <b>theo đúng thứ tự</b> để xếp thành câu.' +
      '<span class="tc-muc-ghi">🌱 Dễ: 6 câu, bướm bay chậm · ⭐ Vừa: 8 câu, thêm 1 từ gây nhiễu · 🔥 Khó: 10 câu, bay nhanh, thêm 2 từ nhiễu.</span>',
    noitoa: 'Nối các toa thành đoàn tàu: đáp án ở đầu mỗi toa phải khớp câu hỏi trên toa đứng trước.' +
      '<span class="tc-muc-ghi">🌱 Dễ: 5 toa, hiện các lựa chọn trên toa · ⭐ Vừa: 6 toa, chỉ có câu hỏi · 🔥 Khó: 8 toa, thêm 1 toa mồi thừa.</span>'
  };
  // Chuoi van hoan hao: van dat tu 90% diem lien tiep (luu tren may) — thuong vui o man ket qua
  var TEN_HH = { tubay: '🦋 Ván hoàn hảo', noitoa: '🚂 Tàu tốc hành' };
  function chuoiHoanHao(key, hoanHao) {
    var k = 'hyv_tc_hh_' + key, n = 0;
    try { n = parseInt(localStorage.getItem(k) || '0', 10) || 0; } catch (e) { /* bo qua */ }
    n = hoanHao ? n + 1 : 0;
    try { localStorage.setItem(k, String(n)); } catch (e) { /* bo qua */ }
    return n;
  }

  /* ---------------- man ket qua: ky luc, sao, ngay hoc ---------------- */
  function phuKetQua(key, kq, o, ds) {
    if (!o) return;
    var kl = T.kyLuc(key, kq.diem);
    var ngay = T.ghiNgayHoc({ tong: kq.tong });
    var soSai = ghiCauSai(key, kq, ds || []);
    // 3 sao theo ti le diem (giong man ket qua cac tro tu vung): tu 85% = 3 sao, 60% = 2, 30% = 1
    var pt = kq.toiDa ? kq.diem / kq.toiDa : 0, sao = pt >= 0.85 ? 3 : pt >= 0.6 ? 2 : pt >= 0.3 ? 1 : 0;
    var m = T.muc();
    if (m.id === 'de') sao = Math.min(sao, 2); // Dễ toi da 2 sao (giong khung chung)
    var hh = chuoiHoanHao(key, pt >= 0.9), tenHH = TEN_HH[key] || '⭐ Ván hoàn hảo';
    var dongHH = hh >= 3 ? '<div class="tc-dong is-moi">' + tenHH + ' — <b>' + hh + ' ván liền</b>! Em là cao thủ 🏅</div>'
      : hh >= 1 ? '<div class="tc-dong is-moi">' + tenHH + '! Chuỗi <b>' + hh + '</b> ván — thêm ' + (3 - hh) + ' ván nữa để thành cao thủ 🏅</div>'
      : '<div class="tc-dong is-nhe">Đạt từ 90% điểm để bắt đầu chuỗi ' + tenHH.toLowerCase() + '</div>';
    var dongMuc = '<div class="tc-dong is-nhe">' + m.ic + ' Mức ' + m.ten + (m.id === 'de' && pt >= 0.85 ? ' · chơi mức Vừa để lấy 3 sao!' : '') + '</div>';
    if (hh >= 1 && T.keuThang) T.keuThang();
    o.innerHTML =
      '<div class="tn-kq-sao tc-sao" aria-label="' + sao + ' sao">' + [0, 1, 2].map(function (i) {
        return '<span class="' + (i < sao ? 'on' : '') + '" style="animation-delay:' + (i * 0.18) + 's">' + T.anh(i < sao ? 'ui-star' : 'ui-star-empty', 'tn-kq-saoh') + '</span>';
      }).join('') + '</div>' +
      '<div class="tc-dong' + (kl.moi ? ' is-moi' : '') + '">' +
        (kl.moi ? '🏆 Kỷ lục mới: <b>' + kq.diem + '</b> điểm!' : '🏆 Kỷ lục của em: <b>' + Math.max(kl.cu, kq.diem) + '</b> điểm') + '</div>' +
      dongHH + dongMuc +
      (window.SaoGame ? window.SaoGame.tongKetHtml() : '') +
      (ngay ? '<div class="tc-dong">🔥 Đã tính 1 ngày học — giữ chuỗi ngày học của em</div>'
        : '<div class="tc-dong is-nhe">Làm từ ' + T.SO_CAU_NGAY_HOC + ' câu trở lên để tính 1 ngày học</div>') +
      (soSai ? '<div class="tc-dong tc-on">📌 Đã lưu <b>' + soSai + ' câu</b> em làm chưa đúng vào mục ôn <a href="/#hom-nay">“Hôm nay em ôn gì”</a> trên trang chủ.</div>' : '');
  }

  /* Man gioi thieu chung (chon muc Dễ / Vừa / Khó) -> bam Bat dau thi mo tro toan man hinh, vao choi ngay (batNgay);
     trong san cua trang de nut mo lai (lo bam nham dong) + doi muc. */
  function moTro(hop, dinh, may, o) {
    var sk = T.khung(hop, dinh, {}), mo = false;
    var meta = sk.goc.querySelector('.tn-meta');
    if (meta) meta.style.display = 'none'; // diem hien trong tro toan man hinh
    function batTro() {
      mo = true;
      var cai = (CAI_MUC[dinh.key] || {})[T.muc().id] || {};
      var mot = {
        choiLai: true, batNgay: true, nutVe: '← Đổi bài · đổi trò',
        onXong: function (kq, phu) { phuKetQua(dinh.key, kq, phu, o.cau); },
        onDong: function () { if (o.thoat) o.thoat(); }
      };
      for (var k in cai) mot[k] = cai[k];
      may.mo({ cau: o.cau, nhan: o.nhan || '', mot: mot });
      veDangMo();
    }
    function veDangMo() {
      sk.san.innerHTML = ''; sk.duoi.innerHTML = '';
      var m = T.muc();
      var b = T.tao('div', 'tn-moi',
        '<div class="tn-moi-ic" aria-hidden="true">' + dinh.emoji + '</div><h2>' + T.esc(dinh.ten) + '</h2>' +
        '<p>Trò chơi đang mở toàn màn hình · ' + m.ic + ' Mức ' + m.ten + '.</p>');
      var nut = T.tao('button', 'tn-nut tn-nut-chinh', '▶ Mở lại trò chơi');
      nut.type = 'button';
      nut.addEventListener('click', batTro);
      var doi = T.tao('button', 'tn-nut', 'Đổi mức độ');
      doi.type = 'button';
      doi.addEventListener('click', gioiThieu);
      b.appendChild(nut); b.appendChild(doi);
      sk.san.appendChild(b);
    }
    function gioiThieu() {
      T.manMoi(sk, { ic: dinh.emoji, ten: dinh.ten, luat: LUAT[dinh.key] || '', nut: 'Bắt đầu ▶' }, batTro);
    }
    gioiThieu();
    return { dung: function () { if (mo) may.dong(); } };
  }

  T.dangKy({
    key: 'tubay',
    ten: 'Từ ngữ biết bay',
    emoji: '🦋',
    chu: '飞',
    nen: 'linear-gradient(160deg,#7fb4ef 0%,#b39ddb 50%,#f8bbd0 100%)',
    moTa: 'Các từ của câu bay lượn như những chú bướm — chạm từng từ theo đúng thứ tự để xếp thành câu. Mỗi ván 8 câu.',
    canCau: 'sorts',
    canToiThieu: 2,
    thieu: 'Những bài em chọn chưa có câu sắp xếp từ thành câu.',
    chuanCau: function (ds) {
      return ds.filter(function (q) { return q && Array.isArray(q.words) && !PY_RIENG.test(q.answer || '') && !PY_RIENG.test(q.words.join('')); })
        .map(function (q, i) { var c = sachGhiChu(q); c._g = i; return c; }); // _g: lop-bay.js bao cau nao em xep nham
    },
    mo: function (hop, o) {
      if (!window.LopBay) { hop.innerHTML = '<p class="tn-thieu">Chưa tải được trò chơi, em tải lại trang nhé.</p>'; return { dung: function () { } }; }
      return moTro(hop, this, window.LopBay, o);
    }
  });

  T.dangKy({
    key: 'noitoa',
    ten: 'Đoàn tàu tri thức · nối toa',
    emoji: '🚂',
    chu: '车',
    nen: 'linear-gradient(160deg,#5fb4e6 0%,#9fd6f2 50%,#9ccc78 100%)',
    moTa: 'Nối các toa thành đoàn tàu: đáp án ở đầu mỗi toa phải khớp câu hỏi trên toa đứng trước. Nối đúng hết là tàu kéo còi chạy!',
    canCau: 'mcs',
    canToiThieu: 2,
    thieu: 'Những bài em chọn chưa đủ câu trắc nghiệm để nối toa.',
    chuanCau: function (ds) {
      return ds.filter(function (q) {
        return q && Array.isArray(q.options) && !PY_RIENG.test(q.options.join(' ') + ' ' + (q.pre || '') + ' ' + (q.post || ''));
      }).map(function (q, i) { var c = sachGhiChu(q); c._g = i; return c; }); // _g: lop-doantau.js bao cau nao em noi nham
    },
    mo: function (hop, o) {
      if (!window.LopDoanTau) { hop.innerHTML = '<p class="tn-thieu">Chưa tải được trò chơi, em tải lại trang nhé.</p>'; return { dung: function () { } }; }
      return moTro(hop, this, window.LopDoanTau, o);
    }
  });
})();
