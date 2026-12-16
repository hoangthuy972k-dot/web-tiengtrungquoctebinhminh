/* ══════════════════════════════════════════════════════════
   LUYỆN NÓI — bước "Luyện nói" của trang bài học (lesson-engine.js nạp
   file này cùng doc-to.js + luyen-noi.css khi học sinh mở bước):
     var ln = LuyenNoi.mount(hop, speakingData, {
       key,          // khoá lưu tiến độ (mặc định location.pathname)
       say(text),    // đọc mẫu tiếng Trung (speakZh)
       onSave(r, doi)// r = {xong, total, dat, sao, can, done, scores}; doi = vừa có kết quả mới
       onPass(i),    // câu i lần đầu đạt ★★ nhờ máy chấm (cộng sao)
       onNext(),     // nút "Sang bước tiếp →"
       nhanTiep,     // chữ trên nút đó (mặc định "Sang bước tiếp →"; app ngoài lộ trình: "Về bài học →")
       onTier(t),    // câu đang mở thuộc tầng t (bài cũ t1/t2/t3) -> tô nút tầng
       tang          // mở thẳng tầng này (bài cũ)
     });
     ln.denTang(t) · LuyenNoi.stop()  (đổi mục / ẩn trang thì tắt micro)
   Một câu một lần, như nói chuyện với cô:
     · "Nói theo mẫu": máy nghe (Web Speech zh-CN), so từng chữ bằng DocTo.cham,
       tô xanh / đỏ, 1–3 sao, thử lại thoải mái.
     · "Tự trả lời": giấu câu mẫu, em nói về chính mình; máy khen khi em nói được
       câu tiếng Trung và dùng mẫu câu / từ gợi ý — KHÔNG bao giờ trừ vì nói khác mẫu;
       nói xong mới hiện câu mẫu để so.
   Không có nhận diện giọng nói -> ghi âm nghe lại + "✓ Em đã nói xong";
   micro bị chặn / không có -> hướng dẫn ngắn + tự đánh dấu. Không nút chết.
   Ba dạng dữ liệu: ai-speak (tasks), questions, bài cũ t1/t2/t3.
   Không gọi máy chủ, không dùng AI trả phí.
   ══════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  var LS_KEY = 'hyv_luyen_noi';
  var PASS = 70;
  var HAN_G = /[㐀-鿿豈-﫿]/g;
  var ANH_CO = '/images/wu/1f469-200d-1f3eb.png';   // tranh 3D cô giáo (dùng chung phần Khởi động)
  var ANH_MUNG = '/images/wu/1f389.png';
  var MIC_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/></svg>';
  var DUNG_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="currentColor"/></svg>';
  var LOA_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  var TEN_TANG = { 1: 'Tầng 1 · Nói theo mẫu', 2: 'Tầng 2 · Thay từ rồi nói', 3: 'Tầng 3 · Tự nói theo tình huống' };

  /* ---------------- tiện ích ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function chiHan(s) { return (String(s || '').match(HAN_G) || []).join(''); }
  function cumHan(s) { return String(s || '').match(/[㐀-鿿豈-﫿]+/g) || []; }
  function chon(a) { return a[Math.floor(Math.random() * a.length)]; }
  function DT() { return root.DocTo && typeof root.DocTo.cham === 'function' ? root.DocTo : null; }
  // Chuỗi chữ Hán đã chuẩn hoá như doc-to.js (chữ đồng âm máy hay viết nhầm, số -> chữ số Hán)
  function chuan(s) {
    var d = DT();
    if (!d || !d._tach) return chiHan(s);
    return chiHan(d._tach(String(s || '')).map(function (u) { return u.n.join(''); }).join(''));
  }
  function haiChu(s) { var o = {}; for (var i = 0; i + 1 < s.length; i++) o[s.substr(i, 2)] = 1; return o; }
  function coGhiAm() {
    return !!(root.MediaRecorder && root.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }
  function imLang() {
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ }
    try { document.querySelectorAll('audio').forEach(function (a) { if (!a.paused) a.pause(); }); } catch (e) { /* bỏ qua */ }
  }
  function saoHtml(n, to) {
    return '<span class="ln-saos' + (to ? ' is-to' : '') + '" role="img" aria-label="' + n + ' trên 3 sao">' +
      [0, 1, 2].map(function (k) { return '<i class="' + (k < n ? 'on' : '') + '">★</i>'; }).join('') + '</span>';
  }
  function nutLoa(text, nhan, lop) {
    return '<button type="button" class="ln-loa' + (lop ? ' ' + lop : '') + '" data-ln-say="' + esc(text) + '" aria-label="' + esc(nhan || 'Nghe đọc') + '">' +
      LOA_SVG + (nhan ? '<span>' + esc(nhan) + '</span>' : '') + '</button>';
  }

  /* ---------------- Lưu tiến độ ---------------- */
  function docTatCa() { try { var o = JSON.parse(localStorage.getItem(LS_KEY)); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function docKho(key) { var k = docTatCa()[key]; return k && typeof k === 'object' ? k : {}; }
  function ghiKho(key, v) {
    var o = docTatCa();
    v._t = Date.now();
    o[key] = v;
    var ks = Object.keys(o);
    if (ks.length > 400) {   // giữ 400 bài mới nhất
      ks.sort(function (a, b) { return (o[a]._t || 0) - (o[b]._t || 0); });
      ks.slice(0, ks.length - 400).forEach(function (k) { delete o[k]; });
    }
    try { localStorage.setItem(LS_KEY, JSON.stringify(o)); } catch (e) { /* đầy bộ nhớ: bỏ qua */ }
  }

  /* ---------------- Ba dạng dữ liệu -> một danh sách câu ---------------- */
  function nhomTuChuoi(s) { return { ten: s, tu: cumHan(s) }; }
  function chuanHoa(d) {
    var ds = [];
    if (d.mode === 'ai-speak' && Array.isArray(d.tasks)) {
      d.tasks.forEach(function (t) {
        var nhom = [];
        if (t.grammar && t.grammar.label) nhom.push({ ten: t.grammar.label, tu: t.grammar.any || cumHan(t.grammar.label) });
        (t.need || []).forEach(function (n) { if (n && n.label) nhom.push({ ten: n.label, tu: n.any || [] }); });
        ds.push({
          loai: 'hoi', canh: t.situation, zh: t.q_zh, py: t.q_py, vn: t.q_vn,
          mau: t.sample, mauPy: t.sample_py, mauVn: t.sample_vn, meo: t.tip,
          nhom: nhom, cong: t.bonus && t.bonus.label ? { ten: t.bonus.label, tu: t.bonus.any || [] } : null,
          minLen: t.minLen || 0, cheDo: ['mau', 'tu']
        });
      });
    } else if (Array.isArray(d.questions)) {
      d.questions.forEach(function (q) {
        ds.push({
          loai: 'hoi', zh: q.q_zh, vn: q.q_vn, mau: q.sample, mauVn: q.sample_vn, meo: q.note,
          nhom: q.hint ? [nhomTuChuoi(q.hint)] : [], cheDo: ['mau', 'tu']
        });
      });
    } else {
      if (d.t1 && Array.isArray(d.t1.models)) d.t1.models.forEach(function (m) {
        ds.push({ loai: 'theo', tang: 1, mau: m.zh, mauPy: m.py, mauVn: m.vn, cheDo: ['mau'] });
      });
      if (d.t2 && Array.isArray(d.t2.drills)) d.t2.drills.forEach(function (r) {
        ds.push({ loai: 'thay', tang: 2, khung: r.frame, khungPy: r.frame_py, vn: r.vn, chon: r.options || [], cau: r.samples || [], cheDo: ['mau'] });
      });
      if (d.t3 && Array.isArray(d.t3.tasks)) d.t3.tasks.forEach(function (t) {
        ds.push({
          loai: 'tinh', tang: 3, canh: t.role, huong: t.guide,
          nhom: (t.structure || []).map(nhomTuChuoi), mau: t.sample, mauVn: t.sample_vn, meo: t.note, cheDo: ['tu']
        });
      });
    }
    return ds.filter(function (it) {
      if (it.loai === 'thay') return !!(it.khung && it.chon.length);
      return !!chiHan(it.mau);
    });
  }

  /* ---------------- Chấm phần "Tự trả lời" (rộng tay, không trừ khi nói khác mẫu) ---------------- */
  function chamTu(it, noi) {
    var nC = chuan(noi), han = nC.length;
    function nghe(w) { var c = chuan(w); return !!c && nC.indexOf(c) >= 0; }
    var nhom = (it.nhom || []).map(function (g) {
      var tu = (g.tu || []).filter(function (w) { return !!chiHan(w); });
      return { ten: g.ten, co: tu.length ? tu.some(nghe) : null };
    });
    var cong = it.cong && (it.cong.tu || []).some(nghe);
    var mC = chuan(it.mau), bm = haiChu(mC), bn = haiChu(nC), chung = 0, tong = 0, k;
    for (k in bm) { tong++; if (bn[k]) chung++; }
    var trung = tong ? chung / tong : 0;
    var coNhom = nhom.filter(function (x) { return x.co !== null; });
    var datNhom = coNhom.filter(function (x) { return x.co; }).length;
    var hanMau = chiHan(it.mau).length;
    var dai = it.minLen ? Math.min(it.minLen, 40) : Math.max(4, Math.min(30, Math.round(hanMau * 0.5)));
    var sao = 0;
    if (han >= 2) {
      sao = 1;
      if ((coNhom.length ? datNhom >= Math.ceil(coNhom.length / 2) : trung >= 0.2) || trung >= 0.35) sao = 2;
      if (sao === 2 && han >= dai && (datNhom > 0 || trung >= 0.15 || !coNhom.length)) sao = 3;
    }
    return { sao: sao, han: han, nhom: nhom, cong: !!cong, trung: trung, giongHet: trung >= 0.85 && hanMau >= 6, bn: bn };
  }
  // Câu mẫu, tô xanh những chữ em cũng nói (cụm 2 chữ trùng) + danh sách cụm trùng
  function mauSoSanh(mau, bn) {
    var d = DT();
    if (!d || !d._tach || !bn) return { html: esc(mau), cum: [] };
    var units = d._tach(mau), phang = [];
    units.forEach(function (u, ui) { u.n.forEach(function (c) { if (/[㐀-鿿]/.test(c)) phang.push({ c: c, u: ui, t: u.n.length === 1 ? u.t : c }); }); });
    var to = {}, noi = [];
    for (var i = 0; i + 1 < phang.length; i++) {
      noi[i] = !!bn[phang[i].c + phang[i + 1].c];
      if (noi[i]) { to[phang[i].u] = 1; to[phang[i + 1].u] = 1; }
    }
    // Cụm = chuỗi chữ nối nhau bằng cặp 2 chữ em cũng nói (我觉得 + 恩爱 là hai cụm, không gộp)
    var cum = [], dang = '';
    for (var j = 0; j < phang.length; j++) {
      if (noi[j]) dang += dang ? phang[j + 1].t : phang[j].t + phang[j + 1].t;
      else { if (dang.length >= 2 && cum.indexOf(dang) < 0) cum.push(dang); dang = ''; }
    }
    if (dang.length >= 2 && cum.indexOf(dang) < 0) cum.push(dang);
    return {
      html: units.map(function (u, ui) { return to[ui] ? '<span class="ln-cung">' + esc(u.t) + '</span>' : esc(u.t); }).join(''),
      cum: cum.slice(0, 8)
    };
  }

  var KHEN_MAU = [
    ['Máy chưa nghe rõ lắm. Bấm 🔊 nghe mẫu rồi nói to, chậm, rõ từng chữ nhé — em làm được mà!',
      'Chưa sao đâu! Nghe mẫu thêm một lần rồi nói lại thật to và rõ nhé.'],
    ['Em nói được một phần rồi! Nghe mẫu rồi nói lại các chữ màu đỏ nhé.',
      'Khá rồi! Nói chậm và rõ hơn một chút là được thêm sao.'],
    ['Tốt lắm! Chữ màu đỏ là chỗ máy chưa nghe rõ — thử lại để lấy 3 sao nhé.',
      'Nói tốt rồi! Chú ý thêm mấy chữ màu đỏ là hoàn hảo.'],
    ['Xuất sắc! Em nói rất chuẩn 👏', 'Tuyệt vời! Máy nghe đúng cả câu.', 'Hay quá! Em nói rõ ràng, trôi chảy.']
  ];
  var KHEN_TU = [
    ['Máy chưa nghe ra câu tiếng Trung. Em nói to, rõ và nói cả câu nhé (để điện thoại gần miệng).'],
    ['Em đã tự nói được bằng tiếng Trung — giỏi lắm! Thử dùng thêm mẫu câu gợi ý để câu trả lời đầy đủ hơn.',
      'Dũng cảm lắm! Thêm mẫu câu của bài vào là câu trả lời hay hơn nhiều.'],
    ['Hay quá! Em trả lời đúng ý và dùng được mẫu câu của bài.', 'Tốt lắm! Câu trả lời của em rõ ý rồi.'],
    ['Xuất sắc! Câu trả lời đầy đủ, dùng đúng mẫu câu 👏', 'Tuyệt vời! Em nói như người bản xứ luôn 👏']
  ];

  var hienTai = null;   // khung đang gắn (một trang chỉ một)

  function mount(hop, data, opts) {
    opts = opts || {};
    if (!hop) return null;
    if (hienTai) hienTai.go();
    var ds = chuanHoa(data || {});
    if (!ds.length) { hop.innerHTML = '<p class="ln-cho">Bài này chưa có phần luyện nói.</p>'; return null; }
    var N = ds.length, CAN = Math.min(3, N);
    var KEY = opts.key || location.pathname;
    var NHAN_TIEP = esc(opts.nhanTiep || 'Sang bước tiếp →');
    var kho = docKho(KEY);
    kho.c = kho.c && typeof kho.c === 'object' ? kho.c : {};
    var SR = root.SpeechRecognition || root.webkitSpeechRecognition || null;
    var srHong = false;
    var g = null;              // lượt nghe / ghi âm đang chạy
    var kq = {};               // i -> kết quả lượt gần nhất (chỉ trong lần mở trang này)
    var cheDo = {};            // i -> 'mau' | 'tu'
    var chonThay = {};         // i -> chỉ số từ thay (tầng 2)
    var xemMau = {};           // i -> đã hiện câu mẫu ở "Tự trả lời"
    var urlGhi = {};           // i -> bản ghi giọng em
    var hongLan = {};          // i -> số lần máy không nghe thấy gì
    var man = 'cau';           // 'cau' | 'tong'
    var vuaXongBuoc = false;
    var dauXong = soXong() >= CAN;

    function c(i) { var x = kho.c[i]; if (!x || typeof x !== 'object') x = kho.c[i] = {}; return x; }
    function saoCau(i) { var x = kho.c[i] || {}; return Math.max(x.ms || 0, x.t || 0, x.k ? 1 : 0); }
    function xongCau(i) { var x = kho.c[i] || {}; return !!(x.k || (x.ms || 0) >= 1 || (x.t || 0) >= 1); }
    function datCau(i) { var x = kho.c[i] || {}; return !!(x.k || (x.ms || 0) >= 2 || (x.t || 0) >= 2); }
    function dem(f) { var n = 0; for (var i = 0; i < N; i++) if (f(i)) n++; return n; }
    function soXong() { return dem(xongCau); }
    function tongSao() { var s = 0; for (var i = 0; i < N; i++) s += saoCau(i); return s; }
    function baoCao(doi) {
      if (typeof opts.onSave !== 'function') return;
      var x = soXong();
      opts.onSave({ xong: x, total: N, dat: dem(datCau), sao: tongSao(), can: CAN, done: x >= CAN, scores: ds.map(function (_, i) { return saoCau(i); }) }, !!doi);
    }
    function luu() {
      kho.cuoi = cur;
      ghiKho(KEY, kho);
      var x = soXong();
      if (!dauXong && x >= CAN) { dauXong = true; vuaXongBuoc = true; }
      baoCao(true);
    }
    function cheDoMay() { return SR && !srHong && DT() ? 'nghe' : coGhiAm() ? 'ghi' : 'tay'; }
    function cheDoCau(i) {
      var it = ds[i];
      if (it.cheDo.length === 1) return it.cheDo[0];
      if (!cheDo[i]) { var x = kho.c[i] || {}; cheDo[i] = (x.ms || 0) >= 2 && !x.t ? 'tu' : 'mau'; }
      return cheDo[i];
    }
    function cauThay(i) {
      var it = ds[i], k = chonThay[i] || 0;
      return it.cau[k] || it.khung.replace(/＿+|_{2,}/, it.chon[k] || '');
    }
    function mucTieu(i) { var it = ds[i]; return it.loai === 'thay' ? cauThay(i) : it.mau; }

    var cur = 0;
    (function () {
      var t = +opts.tang || 0, j;
      if (t) { for (j = 0; j < N; j++) if (ds[j].tang === t) { cur = j; return; } }
      if (typeof kho.cuoi === 'number' && kho.cuoi >= 0 && kho.cuoi < N && !xongCau(kho.cuoi)) { cur = kho.cuoi; return; }
      for (j = 0; j < N; j++) if (!xongCau(j)) { cur = j; return; }
      cur = 0;
    })();
    if (ds[cur].loai === 'thay') chonThay[cur] = tuChuaLam(cur);
    function tuChuaLam(i) {
      var o = (kho.c[i] || {}).o || {};
      for (var k = 0; k < ds[i].chon.length; k++) if (!((o[k] || 0) >= PASS)) return k;
      return 0;
    }

    /* ---------------- Vẽ ---------------- */
    hop.classList.add('ln-hop');
    hop.innerHTML = '<div class="ln"><div class="ln-dau"></div><div class="ln-than"></div></div>';
    var elDau = hop.querySelector('.ln-dau'), elThan = hop.querySelector('.ln-than');

    function veDau() {
      var x = soXong();
      elDau.innerHTML =
        '<div class="ln-dem">' + (man === 'tong' ? '<b>Kết quả</b>' : 'Câu <b>' + (cur + 1) + '</b>/' + N) + '</div>' +
        '<ol class="ln-cham" role="img" aria-label="Đã nói xong ' + x + '/' + N + ' câu">' + ds.map(function (_, i) {
          return '<li class="' + (datCau(i) ? 'is-dat' : xongCau(i) ? 'is-xong' : '') + (man === 'cau' && i === cur ? ' is-dang' : '') + '"></li>';
        }).join('') + '</ol>' +
        '<div class="ln-tong-sao" title="Sao em đã được ở phần luyện nói"><i aria-hidden="true">★</i><b>' + tongSao() + '</b></div>';
    }

    function veBong(it) {
      var h = '';
      if (it.loai === 'hoi') {
        h = '<div class="ln-bong-zh hanzi">' + esc(it.zh) + '</div>' +
          (it.py ? '<div class="ln-py qa-py">' + esc(it.py) + '</div>' : '') +
          (it.vn ? '<div class="ln-bong-vn">' + esc(it.vn) + '</div>' : '') +
          '<div class="ln-bong-nut">' + nutLoa(it.zh, 'Nghe cô hỏi') + '</div>';
      } else if (it.loai === 'theo') {
        h = '<div class="ln-bong-vn is-loi">Em nghe cô đọc 🔊 rồi nói theo nhé! Nói to, rõ từng chữ.</div>';
      } else if (it.loai === 'thay') {
        h = '<div class="ln-bong-vn is-loi">Chọn một từ để thay vào chỗ trống, rồi nói cả câu nhé!</div>' +
          (it.vn ? '<div class="ln-bong-vn">' + esc(it.vn) + '</div>' : '');
      } else {
        h = (it.canh ? '<div class="ln-bong-tieu">' + esc(it.canh) + '</div>' : '') +
          (it.huong ? '<div class="ln-bong-vn">' + esc(it.huong) + '</div>' : '');
      }
      return '<div class="ln-co"><span class="ln-ava" aria-hidden="true"><img src="' + ANH_CO + '" alt="" width="44" height="44"></span>' +
        '<div class="ln-bong">' + h + '</div></div>';
    }

    // Câu đích của "Nói theo mẫu" (tô màu theo kết quả / đang nghe)
    function veDich(i, donVi) {
      var it = ds[i], t = mucTieu(i);
      var zh = donVi ? donVi.map(function (u) {
        return u.st === 'ok' ? '<span class="ln-ok">' + esc(u.t) + '</span>' : u.st === 'miss' ? '<span class="ln-miss">' + esc(u.t) + '</span>' : esc(u.t);
      }).join('') : esc(t);
      var py = it.loai === 'thay' ? '' : it.mauPy, vn = it.loai === 'thay' ? '' : it.mauVn;
      return '<div class="ln-dich"><div class="ln-dich-zh hanzi">' + zh + '</div>' +
        (py ? '<div class="ln-py ts-py">' + esc(py) + '</div>' : '') +
        (vn ? '<div class="ln-vn">' + esc(vn) + '</div>' : '') +
        '<div class="ln-dich-nut">' + nutLoa(t, 'Nghe mẫu') + '</div></div>';
    }

    function veEm(i) {
      var it = ds[i], m = cheDoCau(i), r = kq[i], h = '';
      if (m === 'mau') {
        if (it.loai === 'thay') {
          var o = (kho.c[i] || {}).o || {}, k = chonThay[i] || 0;
          h += '<div class="ln-nhan">Khung câu</div><div class="ln-khung hanzi">' + esc(it.khung).replace(/＿+|_{2,}/, '<b class="ln-trong-o" aria-label="chỗ trống">＿＿</b>') + '</div>' +
            (it.khungPy ? '<div class="ln-py drill-py">' + esc(it.khungPy) + '</div>' : '') +
            '<div class="ln-nhan">Chọn từ thay vào</div><div class="ln-chon" role="group" aria-label="Chọn từ thay vào chỗ trống">' +
            it.chon.map(function (w, j) {
              return '<button type="button" class="ln-chip-chon hanzi' + (j === k ? ' is-on' : '') + ((o[j] || 0) >= PASS ? ' is-xong' : '') + '" data-ln-chon="' + j + '" aria-pressed="' + (j === k) + '">' +
                esc(w) + ((o[j] || 0) >= PASS ? ' <small aria-label="đã nói tốt">✓</small>' : '') + '</button>';
            }).join('') + '</div><div class="ln-nhan">Câu em nói</div>';
        } else {
          h += '<div class="ln-nhan">' + (it.loai === 'hoi' ? 'Em trả lời theo câu mẫu' : 'Câu mẫu') + '</div>';
        }
        var live = g && g.i === i && g.kieu === 'nghe' ? g.liveDonVi : null;
        h += veDich(i, r && r.loai === 'mau' ? r.kq.donVi : live);
      } else {
        h += '<div class="ln-nhan">Em tự trả lời về bản thân nhé — không cần giống mẫu</div>';
        var nhom = (it.nhom || []).concat(it.cong ? [it.cong] : []);
        if (nhom.length) {
          var dsNhom = r && r.loai === 'tu' ? r.ch.nhom : null;
          h += '<ul class="ln-goi-y" aria-label="Gợi ý nên có trong câu trả lời">' + nhom.map(function (gr, j) {
            var laCong = it.cong && j === nhom.length - 1;
            var co = laCong ? (r && r.loai === 'tu' ? r.ch.cong : false) : (dsNhom ? dsNhom[j].co : false);
            return '<li class="' + (co ? 'is-co' : '') + (laCong ? ' is-cong' : '') + '" data-ln-nhom="' + j + '"><span class="ln-gy-dau" aria-hidden="true">' + (co ? '✓' : laCong ? '+' : '•') + '</span>' +
              (laCong ? '<small>Điểm cộng:</small> ' : '') + esc(gr.ten) + '</li>';
          }).join('') + '</ul>';
        }
        if (xemMau[i] && !(r && r.loai === 'tu')) {
          h += '<div class="ln-mau-an"><div class="ln-nhan">Câu mẫu của cô</div>' + veMauTu(i, null) + '</div>';
        } else if (!xemMau[i]) {
          h += '<button type="button" class="ln-nut-phu ln-xem" data-ln-xem>👀 Bí quá? Xem câu mẫu</button>';
        }
      }
      return '<div class="ln-em">' + h + '</div>';
    }
    function veMauTu(i, bn) {
      var it = ds[i], ss = mauSoSanh(it.mau, bn);
      return '<div class="ln-dich is-mau"><div class="ln-dich-zh hanzi">' + ss.html + '</div>' +
        (it.mauPy ? '<div class="ln-py ts-py">' + esc(it.mauPy) + '</div>' : '') +
        (it.mauVn ? '<div class="ln-vn">' + esc(it.mauVn) + '</div>' : '') +
        (bn && ss.cum.length ? '<div class="ln-cum">Em đã dùng giống mẫu: <span class="hanzi">' + ss.cum.map(esc).join(' · ') + '</span></div>' : '') +
        '<div class="ln-dich-nut">' + nutLoa(it.mau, 'Nghe câu mẫu') + '</div></div>';
    }

    function veMic(i) {
      var dangNghe = g && g.i === i, may = cheDoMay(), m = cheDoCau(i);
      var nhan = dangNghe
        ? (g.kieu === 'ghi' ? (g.sanSang ? 'Đang ghi âm… nói xong chạm ⏹' : 'Đang mở micro…') : 'Đang nghe… nói xong chạm ⏹')
        : (kq[i] && kq[i].loai !== 'loi' ? 'Chạm để nói lại' : m === 'tu' ? 'Chạm rồi tự trả lời' : 'Chạm rồi nói to câu mẫu');
      var meo = may === 'nghe' ? '' : may === 'ghi'
        ? '<p class="ln-meo-may">Trình duyệt này chưa chấm được giọng nói (hay gặp trên iPhone). Em ghi âm, nghe lại rồi tự đánh dấu. Muốn máy chấm, mở bằng Chrome hoặc Edge.</p>'
        : '<p class="ln-meo-may">Máy này chưa nghe và chưa ghi âm được. Em nghe mẫu 🔊, nói to theo 2–3 lần rồi bấm <b>✓ Em đã nói xong</b>.</p>';
      return '<div class="ln-mic-khu">' +
        '<button type="button" class="ln-mic' + (dangNghe ? ' is-rec' : '') + '" data-ln-mic aria-label="' + esc(dangNghe ? 'Nói xong, dừng nghe' : 'Bắt đầu nói') + '">' +
          '<span class="ln-mic-vong" aria-hidden="true"></span>' + (dangNghe ? DUNG_SVG : MIC_SVG) + '</button>' +
        '<div class="ln-mic-nhan">' + nhan + '</div>' +
        (dangNghe && g.kieu === 'nghe' ? '<div class="ln-live hanzi" aria-live="polite">' + (esc(g.text + g.tam) || '<span class="ln-cham-cho">…</span>') + '</div>' : '') +
        meo + '</div>';
    }

    function nutTuDanh(i) {
      var x = kho.c[i] || {};
      return x.k ? '<span class="ln-da-danh">✓ Em đã đánh dấu câu này</span>'
        : '<button type="button" class="ln-nut-phu is-tu" data-ln-tu>✓ Em đã nói xong</button>';
    }
    function nutSau(i) {
      return i < N - 1 ? '<button type="button" class="ln-nut-chinh" data-ln-di="1">Câu sau →</button>'
        : '<button type="button" class="ln-nut-chinh" data-ln-ket>Xem kết quả →</button>';
    }

    function veKq(i) {
      var r = kq[i], it = ds[i];
      if (!r || (g && g.i === i)) return '';
      var h = '', lop = '';
      if (r.loai === 'mau') {
        lop = r.kq.diem >= PASS ? 'is-ok' : 'is-low';
        h = '<div class="ln-diem">' + saoHtml(r.kq.sao, true) + '<b>' + r.kq.diem + '%</b></div>' +
          '<p class="ln-khen">' + esc(r.khen) + '</p>' +
          '<div class="ln-nghe">Máy nghe được: <span class="hanzi">「' + esc(r.noi) + '」</span></div>' +
          '<div class="ln-nut">' +
            (r.kq.sao < 2 ? '<button type="button" class="ln-nut-phu" data-ln-mic>↻ Thử lại</button>' : '') +
            (it.loai === 'thay' && r.kq.diem >= PASS && dsChuaLam(i) ? '<button type="button" class="ln-nut-phu" data-ln-chon="' + dsChuaLam(i) + '">Thay từ khác ↻</button>' : '') +
            (it.cheDo.indexOf('tu') >= 0 ? '<button type="button" class="ln-nut-chinh is-tu" data-ln-mode="tu">💭 Giờ tự trả lời →</button>' : nutSau(i)) +
            (r.kq.sao < 2 && (hongLan[i] || 0) + (r.lan || 0) >= 2 ? nutTuDanh(i) : '') +
          '</div>';
      } else if (r.loai === 'tu') {
        var ch = r.ch;
        lop = ch.sao >= 2 ? 'is-ok' : ch.sao ? 'is-vua' : 'is-low';
        h = '<div class="ln-diem">' + saoHtml(ch.sao, true) + '</div>' +
          '<p class="ln-khen">' + esc(r.khen) + '</p>' +
          '<div class="ln-nghe">Máy nghe được: <span class="hanzi">「' + esc(r.noi) + '」</span></div>' +
          (ch.giongHet ? '<p class="ln-ghi-chu">Câu của em giống hệt câu mẫu 👍 Lần sau thử thay bằng thông tin thật của em (tên, nơi, thời gian…) nhé.</p>'
            : ch.sao ? '<p class="ln-ghi-chu">Câu trả lời không cần giống mẫu — nói đúng về em là được. Máy nghe có thể sai vài chữ.</p>' : '') +
          (ch.sao ? '<div class="ln-nhan">So với câu mẫu của cô</div>' + veMauTu(i, ch.bn) : '') +
          (ch.sao && it.meo ? '<p class="ln-meo">💡 ' + esc(it.meo) + '</p>' : '') +
          '<div class="ln-nut"><button type="button" class="ln-nut-phu" data-ln-mic>↻ Nói lại</button>' +
            (ch.sao ? nutSau(i) : ((hongLan[i] || 0) + (r.lan || 0) >= 2 ? nutTuDanh(i) : '')) + '</div>';
      } else if (r.loai === 'ghi') {
        lop = 'is-vua';
        var m = cheDoCau(i);
        h = '<p class="ln-khen">' + (r.co ? 'Nghe lại giọng em rồi so với ' + (m === 'tu' ? 'câu mẫu của cô' : 'mẫu') + '. Nói ổn rồi thì bấm <b>✓ Em đã nói xong</b>.' : 'Chưa ghi được tiếng. Em thử ghi lại nhé.') + '</p>' +
          (m === 'tu' ? '<div class="ln-nhan">Câu mẫu của cô</div>' + veMauTu(i, null) : '') +
          '<div class="ln-nut">' + (r.co ? '<button type="button" class="ln-nut-phu" data-ln-nghe>▶ Nghe giọng em</button>' : '') +
            '<button type="button" class="ln-nut-phu" data-ln-mic>↻ Ghi lại</button>' + nutTuDanh(i) +
            ((kho.c[i] || {}).k ? nutSau(i) : '') + '</div>';
      } else if (r.loai === 'tay') {
        lop = 'is-vua';
        h = '<p class="ln-khen">Em nghe mẫu 🔊, nói to theo 2–3 lần' + (cheDoCau(i) === 'tu' ? ' (hoặc tự trả lời về em)' : '') + ' rồi bấm <b>✓ Em đã nói xong</b>.</p>' +
          '<div class="ln-nut">' + nutTuDanh(i) + ((kho.c[i] || {}).k ? nutSau(i) : '') + '</div>';
      } else if (r.loai === 'loi') {
        lop = 'is-warn';
        h = '<p class="ln-khen">' + r.msg + '</p>' +
          '<div class="ln-nut"><button type="button" class="ln-nut-phu" data-ln-mic>↻ Thử lại</button>' +
            (r.tuDanh ? nutTuDanh(i) : '') + ((kho.c[i] || {}).k ? nutSau(i) : '') + '</div>';
      }
      return '<div class="ln-kq ' + lop + '" role="status">' + h + '</div>';
    }
    function dsChuaLam(i) {
      var o = (kho.c[i] || {}).o || {}, it = ds[i], k = chonThay[i] || 0;
      for (var d = 1; d <= it.chon.length; d++) { var j = (k + d) % it.chon.length; if (!((o[j] || 0) >= PASS)) return String(j); }
      return '';
    }

    function veThe() {
      var it = ds[cur], m = cheDoCau(cur);
      if (opts.onTier && it.tang) opts.onTier(it.tang);
      var h = '';
      if (vuaXongBuoc) {
        h += '<div class="ln-mung" role="status"><img src="' + ANH_MUNG + '" alt="" width="40" height="40"><div><b>Em đã xong bước Luyện nói!</b>' +
          '<span>Nói thêm để lấy thêm sao, hoặc sang bước tiếp theo.</span></div>' +
          '<button type="button" class="ln-nut-chinh" data-ln-tiep>' + NHAN_TIEP + '</button></div>';
      }
      h += '<article class="ln-the' + (m === 'tu' ? ' is-tu' : '') + '">';
      if (it.tang) h += '<div class="ln-tang">' + TEN_TANG[it.tang] + '</div>';
      if (it.cheDo.length > 1) {
        h += '<div class="ln-mode" role="tablist" aria-label="Cách luyện câu này">' +
          '<button type="button" role="tab" class="' + (m === 'mau' ? 'is-on' : '') + '" aria-selected="' + (m === 'mau') + '" data-ln-mode="mau">🗣️ Nói theo mẫu' + ((kho.c[cur] || {}).ms ? ' <small>' + '★'.repeat(kho.c[cur].ms) + '</small>' : '') + '</button>' +
          '<button type="button" role="tab" class="' + (m === 'tu' ? 'is-on' : '') + '" aria-selected="' + (m === 'tu') + '" data-ln-mode="tu">💭 Tự trả lời' + ((kho.c[cur] || {}).t ? ' <small>' + '★'.repeat(kho.c[cur].t) + '</small>' : '') + '</button></div>';
      }
      if (it.loai === 'hoi' && it.canh) h += '<div class="ln-canh">📍 ' + esc(it.canh) + '</div>';
      h += veBong(it) + veEm(cur) + veMic(cur) + veKq(cur);
      if (m === 'mau' && it.meo && kq[cur] && kq[cur].loai === 'mau') h += '<p class="ln-meo">💡 ' + esc(it.meo) + '</p>';
      h += '</article>';
      h += '<div class="ln-dieu">' +
        (cur > 0 ? '<button type="button" class="ln-nut-phu" data-ln-di="-1">← Câu trước</button>' : '<span></span>') +
        (cur < N - 1 ? '<button type="button" class="ln-nut-phu" data-ln-di="1">' + (xongCau(cur) ? 'Câu sau →' : 'Bỏ qua, câu sau →') + '</button>'
          : '<button type="button" class="ln-nut-phu" data-ln-ket>Xem kết quả →</button>') + '</div>';
      elThan.innerHTML = h;
    }

    function veTong() {
      var x = soXong(), dat = dem(datCau), sao = tongSao(), thieu = CAN - x;
      var loi = x >= N && dat >= N ? 'Em đã nói tốt tất cả các câu. Cô rất tự hào về em! 🎉'
        : thieu <= 0 ? 'Em đã xong bước Luyện nói rồi. Câu nào chưa được ★★ thì luyện thêm chút nữa nhé!'
          : 'Em nói thêm ' + thieu + ' câu nữa là xong bước này — cố lên, em làm được mà!';
      var chuaDat = []; for (var i = 0; i < N; i++) if (!datCau(i)) chuaDat.push(i);
      elThan.innerHTML = '<article class="ln-the ln-ket">' +
        '<img class="ln-ket-anh" src="' + ANH_MUNG + '" alt="" width="64" height="64">' +
        '<h3>Em đã nói xong ' + x + '/' + N + ' câu</h3>' +
        '<div class="ln-ket-sao"><i aria-hidden="true">★</i><b>' + sao + '</b><small>/ ' + (N * 3) + ' sao</small></div>' +
        '<p class="ln-khen">' + loi + '</p>' +
        '<ol class="ln-ket-ds">' + ds.map(function (it, i) {
          var nhan = it.loai === 'hoi' ? it.zh : it.loai === 'thay' ? it.khung : it.loai === 'tinh' ? (it.canh || it.mau) : it.mau;
          return '<li><button type="button" data-ln-cau="' + i + '" class="' + (datCau(i) ? 'is-dat' : xongCau(i) ? 'is-xong' : '') + '">' +
            '<span class="ln-ket-so">' + (i + 1) + '</span><span class="ln-ket-ten' + (/[㐀-鿿]/.test(nhan) ? ' hanzi' : '') + '">' + esc(nhan) + '</span>' +
            ((kho.c[i] || {}).k && !(kho.c[i].ms >= 1 || kho.c[i].t >= 1) ? '<span class="ln-ket-tt">✓</span>' : saoHtml(saoCau(i))) + '</button></li>';
        }).join('') + '</ol>' +
        '<div class="ln-nut is-giua">' +
          (thieu > 0 ? '<button type="button" class="ln-nut-chinh" data-ln-on>Nói tiếp câu chưa làm</button>'
            : chuaDat.length ? '<button type="button" class="ln-nut-phu" data-ln-on>↻ Luyện lại câu chưa đạt (' + chuaDat.length + ')</button>'
              : '<button type="button" class="ln-nut-phu" data-ln-cau="0">↻ Luyện lại từ đầu</button>') +
          '<button type="button" class="' + (thieu > 0 ? 'ln-nut-phu' : 'ln-nut-chinh') + '" data-ln-tiep>' + NHAN_TIEP + '</button>' +
        '</div></article>';
    }

    function ve() { veDau(); if (man === 'tong') veTong(); else veThe(); }
    function veLai() { if (man === 'cau') { veDau(); veThe(); } }

    /* ---------------- Nghe (nhận diện giọng nói) ---------------- */
    function batNghe(i, m) {
      var goc = m === 'mau' ? mucTieu(i) : '';
      var hanGoc = chiHan(goc).length;
      var s = g = { i: i, m: m, kieu: 'nghe', goc: goc, text: '', tam: '', loi: null, rong: 0, t0: Date.now(), liveDonVi: null };
      s.han = m === 'mau' ? Math.min(150000, 9000 + hanGoc * 700) : 90000;
      function luot() {
        var rec;
        try { rec = new SR(); } catch (e) { return false; }
        rec.lang = 'zh-CN';
        rec.continuous = false;
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        s.rec = rec; s.coLuot = false;
        rec.onresult = function (e) {
          if (g !== s) return;
          var tam = '';
          for (var k = e.resultIndex; k < e.results.length; k++) {
            if (e.results[k].isFinal) s.text += e.results[k][0].transcript; else tam += e.results[k][0].transcript;
          }
          s.tam = tam; s.coLuot = true;
          veLive(s);
          // Nói theo mẫu: máy đã nghe đủ cả câu thì chấm luôn, không bắt em đợi
          if (m === 'mau' && !tam && DT() && DT().cham(goc, s.text).diem >= 95) { s.du = true; try { rec.stop(); } catch (er) { /* bỏ qua */ } }
        };
        rec.onerror = function (e) { s.loi = (e && e.error) || 'loi'; };
        rec.onend = function () {
          if (s.huy || g !== s) return;
          if (s.tam) { s.text += s.tam; s.tam = ''; }
          var co = !!chiHan(s.text) || /[A-Za-z0-9]/.test(s.text);
          if (s.loi && s.loi !== 'no-speech' && s.loi !== 'aborted') return xongNghe(s);
          var het = s.dung || s.du || Date.now() - s.t0 > s.han;
          if (!het) {
            if (s.coLuot) s.rong = 0; else s.rong++;
            if (m === 'mau' && co && chuan(s.text).length >= Math.max(1, Math.round(hanGoc * 0.8))) het = true;
            else if (co && s.rong >= 1) het = true;          // nói rồi im lặng một lượt -> chấm
            else if (!co && s.rong >= 2) het = true;         // không nói gì
          }
          if (het) return xongNghe(s);
          s.loi = null;
          if (!luot()) xongNghe(s);
        };
        try { rec.start(); } catch (e) { return false; }
        return true;
      }
      if (!luot()) { g = null; srHong = true; batDau(); return; }
      s.hen = setTimeout(function () { if (g === s) ketThucNghe(); }, s.han + 2000);
      veLai();
    }
    function veLive(s) {
      var live = elThan.querySelector('.ln-live');
      var chu = s.text + s.tam;
      if (live) live.textContent = chu || '…';
      if (s.m === 'mau' && DT() && chu) {
        var r = DT().cham(s.goc, chu);
        s.liveDonVi = r.donVi.map(function (u) { return { t: u.t, st: u.st === 'ok' ? 'ok' : '' }; });
        var z = elThan.querySelector('.ln-dich-zh');
        if (z) z.innerHTML = s.liveDonVi.map(function (u) { return u.st ? '<span class="ln-ok">' + esc(u.t) + '</span>' : esc(u.t); }).join('');
      } else if (s.m === 'tu' && chu) {
        var it = ds[s.i], nC = chuan(chu);
        var nhom = (it.nhom || []).concat(it.cong ? [it.cong] : []);
        elThan.querySelectorAll('[data-ln-nhom]').forEach(function (li) {
          var gr = nhom[+li.getAttribute('data-ln-nhom')];
          var co = gr && (gr.tu || []).some(function (w) { var c = chuan(w); return !!c && nC.indexOf(c) >= 0; });
          li.classList.toggle('is-co', !!co);
          var dau = li.querySelector('.ln-gy-dau');
          if (dau && co) dau.textContent = '✓';
        });
      }
    }
    function ketThucNghe() {
      var s = g;
      if (!s) return;
      if (s.kieu === 'ghi') { ketThucGhi(); return; }
      s.dung = true;
      try { s.rec.stop(); } catch (e) { xongNghe(s); return; }
      // phòng khi trình duyệt không gọi onend
      setTimeout(function () { if (g === s) xongNghe(s); }, 2500);
    }
    function xongNghe(s) {
      if (g !== s) return;
      g = null;
      clearTimeout(s.hen);
      var noi = (s.text + s.tam).trim();
      var co = noi && (chiHan(noi) || /[A-Za-z0-9]/.test(noi));
      if (co) chamXong(s.i, s.m, noi);
      else baoLoi(s.i, s.loi);
      veLai();
    }
    function chamXong(i, m, noi) {
      var x = c(i), it = ds[i];
      if (m === 'mau') {
        var r = DT().cham(mucTieu(i), noi);
        if (it.loai === 'thay') {
          x.o = x.o || {};
          var k = chonThay[i] || 0;
          if (!((x.o[k] || 0) >= r.diem)) x.o[k] = r.diem;
        }
        if (!((x.ms || 0) >= r.sao)) x.ms = r.sao;
        if (!((x.md || 0) >= r.diem)) x.md = r.diem;
        var lan = kq[i] && kq[i].loai === 'mau' ? (kq[i].lan || 0) + 1 : 1;
        kq[i] = { loai: 'mau', kq: r, noi: noi, khen: chon(KHEN_MAU[r.sao]), lan: lan };
        if (r.diem >= PASS && typeof opts.onPass === 'function') opts.onPass(i);
      } else {
        var ch = chamTu(it, noi);
        if (!((x.t || 0) >= ch.sao)) x.t = ch.sao;
        var lan2 = kq[i] && kq[i].loai === 'tu' ? (kq[i].lan || 0) + 1 : 1;
        kq[i] = { loai: 'tu', ch: ch, noi: noi, khen: chon(KHEN_TU[ch.sao]), lan: lan2 };
        if (ch.sao) xemMau[i] = true;
        if (ch.sao >= 2 && typeof opts.onPass === 'function') opts.onPass(i);
      }
      hongLan[i] = 0;
      luu();
    }
    function baoLoi(i, l) {
      hongLan[i] = (hongLan[i] || 0) + 1;
      var msg, tuDanh = true;
      if (l === 'not-allowed') {
        msg = '🔒 Chưa có quyền dùng micro. Bấm biểu tượng ổ khoá cạnh địa chỉ trang → cho phép <b>Micro</b>, rồi bấm Thử lại. Hoặc em nói to theo mẫu rồi tự đánh dấu.';
      } else if (l === 'service-not-allowed' || l === 'language-not-supported') {
        srHong = true;
        msg = 'Trình duyệt này không cho máy nghe để chấm (hay gặp trên iPhone).' +
          (coGhiAm() ? ' Bấm <b>Thử lại</b> để ghi âm và nghe lại giọng em,' : ' Em nghe mẫu, nói to theo') + ' rồi tự đánh dấu. Muốn máy chấm, mở bằng Chrome hoặc Edge.';
      } else if (l === 'audio-capture') {
        msg = '🎤 Không tìm thấy micro trên máy. Cắm tai nghe có micro rồi thử lại, hoặc nói to theo mẫu rồi tự đánh dấu.';
      } else if (l === 'network') {
        msg = '📶 Mạng yếu nên máy chưa nghe được. Thử lại sau giây lát, hoặc nói to theo mẫu rồi tự đánh dấu.';
      } else {
        msg = 'Máy chưa nghe thấy gì. Em bấm <b>Thử lại</b> rồi nói to, rõ hơn nhé (để điện thoại gần miệng).';
        tuDanh = hongLan[i] >= 2;
      }
      kq[i] = { loai: 'loi', msg: msg, tuDanh: tuDanh };
    }

    /* ---------------- Ghi âm để nghe lại (không có nhận diện) ---------------- */
    function batGhi(i, m) {
      var s = g = { i: i, m: m, kieu: 'ghi', chunks: [] };
      veLai();
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        if (g !== s || s.huy) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
        s.stream = stream;
        try { s.mr = new MediaRecorder(stream); } catch (e) {
          stream.getTracks().forEach(function (t) { t.stop(); });
          g = null;
          kq[i] = { loai: 'loi', msg: 'Máy chưa ghi âm được. Em nghe mẫu, nói to theo rồi tự đánh dấu nhé.', tuDanh: true };
          veLai();
          return;
        }
        s.mr.ondataavailable = function (e) { if (e.data && e.data.size) s.chunks.push(e.data); };
        s.mr.onstop = function () {
          if (s.stream) s.stream.getTracks().forEach(function (t) { t.stop(); });
          if (s.huy) return;
          if (urlGhi[i]) { try { URL.revokeObjectURL(urlGhi[i]); } catch (e) { /* bỏ qua */ } }
          urlGhi[i] = s.chunks.length ? URL.createObjectURL(new Blob(s.chunks, { type: s.mr.mimeType || 'audio/webm' })) : null;
          kq[i] = { loai: 'ghi', co: !!urlGhi[i] };
          veLai();
        };
        s.mr.start();
        s.sanSang = true;
        s.hen = setTimeout(function () { if (g === s) ketThucGhi(); }, m === 'tu' ? 60000 : 30000);
        veLai();
      }).catch(function () {
        if (g !== s) return;
        g = null;
        kq[i] = { loai: 'loi', msg: '🔒 Chưa có quyền dùng micro. Cho phép micro cho trang này rồi bấm Thử lại — hoặc em nói to theo mẫu rồi tự đánh dấu.', tuDanh: true };
        veLai();
      });
    }
    function ketThucGhi() {
      var s = g;
      if (!s || s.kieu !== 'ghi') return;
      g = null;
      clearTimeout(s.hen);
      if (!s.mr) { s.huy = true; if (s.stream) s.stream.getTracks().forEach(function (t) { t.stop(); }); veLai(); return; }
      try { if (s.mr.state !== 'inactive') s.mr.stop(); } catch (e) { /* bỏ qua */ }
      veLai();
    }

    function batDau() {
      if (g) { ketThucNghe(); return; }
      imLang();
      var i = cur, m = cheDoCau(i), may = cheDoMay();
      delete kq[i];
      if (may === 'nghe') batNghe(i, m);
      else if (may === 'ghi') batGhi(i, m);
      else { kq[i] = { loai: 'tay' }; if (m === 'tu') xemMau[i] = true; veLai(); }
    }
    // Huỷ lượt đang nghe (đổi câu, bấm 🔊, rời bước) — không chấm
    function huy() {
      var s = g;
      if (!s) return;
      g = null;
      s.huy = true;
      clearTimeout(s.hen);
      try { if (s.rec) s.rec.abort(); } catch (e) { /* bỏ qua */ }
      try { if (s.mr && s.mr.state !== 'inactive') s.mr.stop(); } catch (e) { /* bỏ qua */ }
      if (s.stream) s.stream.getTracks().forEach(function (t) { t.stop(); });
    }

    function den(i) {
      huy();
      man = 'cau';
      vuaXongBuoc = false;
      cur = Math.max(0, Math.min(N - 1, i));
      if (ds[cur].loai === 'thay' && chonThay[cur] == null) chonThay[cur] = tuChuaLam(cur);
      kho.cuoi = cur;
      ve();
      cuonLen();
    }
    function cuonLen() {
      var r = hop.getBoundingClientRect();
      var tren = parseInt(getComputedStyle(document.body).getPropertyValue('--lt-cao'), 10) || 0;
      if (r.top < tren || r.top > (root.innerHeight || 800) * 0.6) {
        try { root.scrollTo({ top: Math.max(0, r.top + root.pageYOffset - tren - 12), behavior: 'smooth' }); } catch (e) { root.scrollTo(0, r.top + root.pageYOffset - tren - 12); }
      }
    }

    /* ---------------- Bấm ---------------- */
    function onClick(e) {
      var t = e.target.closest('[data-ln-say],[data-ln-mic],[data-ln-mode],[data-ln-chon],[data-ln-tu],[data-ln-nghe],[data-ln-di],[data-ln-xem],[data-ln-ket],[data-ln-on],[data-ln-tiep],[data-ln-cau]');
      if (!t || !hop.contains(t)) return;
      e.stopPropagation();
      if (t.hasAttribute('data-ln-say')) {
        huy(); veLai();
        if (typeof opts.say === 'function') opts.say(t.getAttribute('data-ln-say'));
      } else if (t.hasAttribute('data-ln-mic')) {
        batDau();
      } else if (t.hasAttribute('data-ln-mode')) {
        huy();
        cheDo[cur] = t.getAttribute('data-ln-mode');
        veLai();
      } else if (t.hasAttribute('data-ln-chon')) {
        huy();
        chonThay[cur] = +t.getAttribute('data-ln-chon') || 0;
        delete kq[cur];
        veLai();
      } else if (t.hasAttribute('data-ln-tu')) {
        huy();
        c(cur).k = 1;
        if (cheDoCau(cur) === 'tu') xemMau[cur] = true;
        if (!kq[cur]) kq[cur] = { loai: 'tay' };
        luu();
        veLai();
      } else if (t.hasAttribute('data-ln-nghe')) {
        var u = urlGhi[cur];
        if (u) { imLang(); try { var a = new Audio(u); var p = a.play(); if (p && p.catch) p.catch(function () { /* bỏ qua */ }); } catch (er) { /* bỏ qua */ } }
      } else if (t.hasAttribute('data-ln-di')) {
        var j = cur + (+t.getAttribute('data-ln-di'));
        if (j >= N) { huy(); man = 'tong'; ve(); cuonLen(); } else if (j >= 0) den(j);
      } else if (t.hasAttribute('data-ln-xem')) {
        xemMau[cur] = true;
        veLai();
      } else if (t.hasAttribute('data-ln-ket')) {
        huy(); man = 'tong'; vuaXongBuoc = false; ve(); cuonLen();
      } else if (t.hasAttribute('data-ln-on')) {
        var k;
        for (k = 0; k < N; k++) if (!xongCau(k)) break;
        if (k >= N) for (k = 0; k < N; k++) if (!datCau(k)) break;
        den(k >= N ? 0 : k);
      } else if (t.hasAttribute('data-ln-cau')) {
        den(+t.getAttribute('data-ln-cau'));
      } else if (t.hasAttribute('data-ln-tiep')) {
        huy(); veLai();
        if (typeof opts.onNext === 'function') opts.onNext();
      }
    }
    hop.addEventListener('click', onClick);
    // Tranh 3D lỗi -> bỏ ảnh (ô tròn vẫn còn)
    function onLoiAnh(e) { if (e.target && e.target.tagName === 'IMG' && hop.contains(e.target)) e.target.remove(); }
    hop.addEventListener('error', onLoiAnh, true);
    function onAn() { if (document.hidden && g) { huy(); veLai(); } }
    document.addEventListener('visibilitychange', onAn);

    ve();
    baoCao(false);

    var api = {
      denTang: function (t) { for (var j = 0; j < N; j++) if (ds[j].tang === +t) { den(j); return; } },
      stop: function () { if (g) { huy(); veLai(); } },
      go: function () {
        huy();
        hop.removeEventListener('click', onClick);
        hop.removeEventListener('error', onLoiAnh, true);
        document.removeEventListener('visibilitychange', onAn);
        if (hienTai === api) hienTai = null;
      },
      // cho kiểm thử
      _gia: function (noi) { var m = cheDoCau(cur); chamXong(cur, m, noi); veLai(); return kq[cur]; },
      _trangThai: function () { return { cur: cur, man: man, xong: soXong(), sao: tongSao(), may: cheDoMay(), N: N }; }
    };
    hienTai = api;
    return api;
  }

  root.LuyenNoi = {
    mount: mount,
    stop: function () { if (hienTai) hienTai.stop(); },
    _chuanHoa: chuanHoa,
    _chamTu: chamTu
  };
})(window);
