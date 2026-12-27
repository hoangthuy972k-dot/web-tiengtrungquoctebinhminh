/* TrucQuan — học trực quan ngay trên bài học (không phải chế độ trình chiếu).
   ------------------------------------------------------------------
   Chỉ bài nào có biến trucQuanData (sinh từ tools/hsk4v3/bai-N/truc-quan.json, xem
   tools/hsk4v3/QUY-CACH.md mục “Học trực quan”) mới dùng; bài khác giữ nguyên như cũ.
   Dùng chung cho trang bài (lesson-engine.js) và lộ trình học trong app (app.js).

   API (o = tuỳ chọn của nơi gọi):
     TrucQuan.khoiDong(el, tq, o)  看图配对: ghép ảnh với thẻ từ. Có tq.khoiDong.vi (HSK4 3.0 bài 5) -> mỗi ảnh
         hai ô (tên món + vị); không có -> mỗi ảnh một ô (nhãn tq.khoiDong.nhanTen, mặc định “Từ”).
         o.doc(zh)             đọc tiếng Trung
         o.ghi(dung, tong)     gọi khi bấm Kiểm tra đã ghép đủ (ghi điểm bước Khởi động)
         o.sao(i)              (tuỳ chọn) món thứ i ghép đúng cả tên và vị
         o.nguon               true -> in dòng “Nguồn ảnh” ở cuối
     TrucQuan.theTu(el, tq, o)     thẻ phân tích từ theo cặp (ảnh, nét chữ, cụm từ, ví dụ).
         o.doc(zh), o.pinyin (true = hiện sẵn pinyin ví dụ), o.daXem() (lần đầu em bấm gì đó),
         o.hz = { lib: url hanzi-writer, net: url -strokes.js }, o.cuoi (HTML nút ở cuối), o.nguon
     TrucQuan.canh(scene)          HTML dòng bối cảnh hội thoại (tiếng Việt to, tiếng Trung nhỏ)
     TrucQuan.nguon(tq)            HTML khối “Nguồn ảnh” (thu gọn)
     TrucQuan.moTa(tq, ngan)       dòng mô tả bước Khởi động (trang bài: ngan=false; app: ngan=true)
   Dữ liệu các khoá khác HSK4 (3.0) sinh bằng tools/truc-quan/gan.js (xem tools/truc-quan/QUY-CACH.md).
   CSP: không script/handler inline — mọi sự kiện gắn bằng addEventListener. */
(function () {
  'use strict';
  if (window.TrucQuan) return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var LOA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var BUT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
  var SO = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'];

  function anh(h, lop) {
    return '<img class="' + (lop || '') + '" src="' + esc(h.src) + '" width="' + (h.w || 800) + '" height="' + (h.h || 600) +
      '" alt="' + esc(h.chu || h.ten || '') + '" loading="lazy" decoding="async" draggable="false">';
  }
  function docBang(o) { return o && typeof o.doc === 'function' ? o.doc : function () {}; }

  // ══════════════ Nguồn ảnh (CC BY / BY-SA bắt buộc ghi tác giả) ══════════════
  function nguon(tq) {
    var ds = (tq && tq.nguonAnh) || [];
    if (!ds.length) return '';
    return '<details class="tq-nguon"><summary>Nguồn ảnh (' + ds.length + ')</summary><ol>' +
      ds.map(function (n) {
        var gp = n.giayPhepUrl ? '<a href="' + esc(n.giayPhepUrl) + '" target="_blank" rel="noopener">' + esc(n.giayPhep) + '</a>' : esc(n.giayPhep);
        return '<li><a href="' + esc(n.nguon) + '" target="_blank" rel="noopener">' + esc(n.tacPham) + '</a>' +
          (n.tacGia ? ' — ' + esc(n.tacGia) : '') + ' · ' + gp + '</li>';
      }).join('') + '</ol><p>Ảnh đã được cắt và thu nhỏ cho bài học.</p></details>';
  }

  // ══════════════ Bối cảnh hội thoại ══════════════
  // "在刘明和王一雪家 · Ở nhà Lưu Minh ..." -> tiếng Việt in to, tiếng Trung in nhỏ
  function canh(scene) {
    var s = String(scene || ''), i = s.indexOf(' · ');
    if (i < 0) return '<div class="tq-canh"><span class="tq-canh-vn">' + esc(s) + '</span></div>';
    return '<div class="tq-canh"><span class="tq-canh-vn">' + esc(s.slice(i + 3)) + '</span><span class="tq-canh-zh" lang="zh">' + esc(s.slice(0, i)) + '</span></div>';
  }

  // ══════════════ 看图配对 — Khởi động ══════════════
  function khoiDong(el, tq, o) {
    o = o || {};
    var K = tq.khoiDong, doc = docBang(o);
    if (!K || !K.mon || !K.mon.length) return;
    // coVi: kiểu món ăn (tên món + vị, HSK4 3.0 bài 5). Không có danh sách vị -> mỗi ảnh một ô.
    var coVi = !!(K.vi && K.vi.length), nTen = K.nhanTen || (coVi ? 'Tên món' : 'Từ'), nVi = K.nhanVi || 'Vị';
    var goiChon = coVi ? (K.nhanTen ? nTen.toLowerCase() + ' hoặc ' + nVi.toLowerCase() : 'tên món hoặc vị') : (K.nhanTen ? nTen.toLowerCase() : 'từ');
    var n = K.mon.length, tong = n * (coVi ? 2 : 1);
    // Thứ tự thẻ tên xáo mỗi lần làm (ảnh giữ thứ tự số ①②③④ như trong sách)
    var tenXao = K.mon.map(function (m, i) { return i; });
    function xao() {
      for (var i = tenXao.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = tenXao[i]; tenXao[i] = tenXao[j]; tenXao[j] = t; }
      // không để trùng đúng vị trí ảnh (quá dễ đoán)
      if (tenXao.every(function (v, i) { return v === i; }) && n > 1) { tenXao.push(tenXao.shift()); }
    }
    xao();
    var dat = {};      // "ten|i" / "vi|i" -> giá trị đã ghép
    var chon = null;   // { loai: 'ten'|'vi', gt } thẻ đang cầm
    var chonAnh = -1;  // ảnh đang chọn (chạm ảnh trước)
    var daCham = false;

    var hero = tq.anhMo ? '<figure class="tq-mo">' + anh(tq.anhMo, 'tq-mo-anh') +
      '<figcaption><div class="tq-mo-zh" lang="zh">' + esc(tq.anhMo.zh) + ' <button type="button" class="tq-loa" data-tq-doc="' + esc(tq.anhMo.zh) + '" aria-label="Nghe đọc">' + LOA + '</button></div>' +
      '<div class="tq-mo-py">' + esc(tq.anhMo.py) + ' · ' + esc(tq.anhMo.vn) + '</div><p>' + esc(tq.anhMo.chu) + '</p></figcaption></figure>' : '';

    el.innerHTML = '<div class="tq tq-kd">' + hero +
      '<div class="tq-kd-de"><span class="tq-nhan">看图配对</span> ' + esc(String(K.de || '').replace(/^看图配对\s*[—–-]\s*/, '')) + '</div>' +
      '<div class="tq-kd-luoi">' + K.mon.map(function (m, i) {
        return '<div class="tq-mon" data-i="' + i + '">' +
          '<button type="button" class="tq-mon-anh" data-anh="' + i + '" aria-label="Ảnh số ' + (i + 1) + '">' + anh({ src: m.src, w: m.w, h: m.h, chu: 'Ảnh số ' + (i + 1) }) +
          '<span class="tq-mon-so">' + (i + 1) + '</span></button>' +
          '<button type="button" class="tq-o" data-o="ten|' + i + '"><span class="tq-o-nhan">' + esc(nTen) + '</span><span class="tq-o-gt">？</span></button>' +
          (coVi ? '<button type="button" class="tq-o" data-o="vi|' + i + '"><span class="tq-o-nhan">' + esc(nVi) + '</span><span class="tq-o-gt">？</span></button>' : '') +
        '</div>';
      }).join('') + '</div>' +
      '<div class="tq-kd-the"><div class="tq-kd-hang"><span class="tq-kd-tieu">' + esc(nTen) + '</span><div class="tq-kd-ds" data-ds="ten"></div></div>' +
      (coVi ? '<div class="tq-kd-hang"><span class="tq-kd-tieu">' + esc(nVi) + '</span><div class="tq-kd-ds" data-ds="vi"></div></div>' : '') + '</div>' +
      '<div class="tq-kd-goi" aria-live="polite"></div>' +
      '<div class="tq-kd-nut"><span class="tq-diem"><span class="tq-diem-nhan">Đã ghép</span> <b>0</b>/' + tong + '</span>' +
        '<button type="button" class="tq-nut tq-nut-chinh" data-lam="kiem">Kiểm tra</button>' +
        '<button type="button" class="tq-nut" data-lam="lai">Làm lại</button>' +
        '<button type="button" class="tq-nut" data-lam="giai">Giải thích</button></div>' +
      '<div class="tq-giai" hidden></div>' +
      (o.nguon ? nguon(tq) : '') + '</div>';

    var goc = el.firstChild;
    var $ = function (s) { return goc.querySelector(s); };
    var goi = $('.tq-kd-goi');
    // Dong phu de cua muc Khoi dong lap lai dung y cua dong "看图配对 ..." ngay duoi -> an bot, trang gon hon
    var mucCha = el.closest ? el.closest('.section') : null;
    var phuDe = mucCha && mucCha.querySelector('.sec-head .sec-sub');
    if (phuDe && /看图配对|nhìn ảnh/i.test(phuDe.textContent)) phuDe.hidden = true;

    function veThe() {
      $('[data-ds="ten"]').innerHTML = tenXao.map(function (i) {
        var m = K.mon[i], dung = daDung('ten', m.ten);
        return '<button type="button" class="tq-the' + (dung ? ' da-dung' : '') + (chon && chon.loai === 'ten' && chon.gt === m.ten ? ' dang-chon' : '') +
          '" data-the="ten" data-gt="' + esc(m.ten) + '"' + (dung ? ' aria-disabled="true"' : '') + '><span class="tq-the-zh" lang="zh">' + esc(m.ten) + '</span><span class="tq-the-py">' + esc(m.py) + '</span></button>';
      }).join('');
      if (coVi) $('[data-ds="vi"]').innerHTML = K.vi.map(function (v) {
        var dung = daDung('vi', v.zh);
        return '<button type="button" class="tq-the tq-the-vi' + (dung ? ' da-dung' : '') + (chon && chon.loai === 'vi' && chon.gt === v.zh ? ' dang-chon' : '') +
          '" data-the="vi" data-gt="' + esc(v.zh) + '"' + (dung ? ' aria-disabled="true"' : '') + '><span class="tq-the-zh" lang="zh">' + esc(v.zh) + '</span><span class="tq-the-py">' + esc(v.py) + '</span></button>';
      }).join('');
    }
    function daDung(loai, gt) {
      for (var k in dat) if (dat[k] === gt && k.indexOf(loai + '|') === 0) return true;
      return false;
    }
    function soDaGhep() { return Object.keys(dat).length; }
    function veO() {
      goc.querySelectorAll('.tq-o').forEach(function (b) {
        var k = b.getAttribute('data-o'), gt = dat[k];
        b.querySelector('.tq-o-gt').textContent = gt || '？';
        b.classList.toggle('co', !!gt);
      });
      goc.querySelectorAll('.tq-mon').forEach(function (m) { m.classList.toggle('dang-chon', +m.getAttribute('data-i') === chonAnh); });
      $('.tq-diem b').textContent = soDaGhep();
      $('.tq-diem-nhan').textContent = 'Đã ghép';
      $('.tq-diem').classList.remove('xong');
    }
    function boDanhGia() { goc.querySelectorAll('.tq-o').forEach(function (b) { b.classList.remove('dung', 'sai'); }); }
    function dat1(loai, i, gt) {
      // một thẻ chỉ nằm ở một ô: gỡ khỏi ô cũ
      Object.keys(dat).forEach(function (k) { if (k.indexOf(loai + '|') === 0 && dat[k] === gt) delete dat[k]; });
      dat[loai + '|' + i] = gt;
      chon = null; chonAnh = -1;
      boDanhGia();
      veThe(); veO();
      goi.textContent = soDaGhep() === tong ? 'Đã ghép đủ — bấm “Kiểm tra”.' : '';
      if (!daCham) { daCham = true; }
    }
    function dungO(loai, i) {
      var m = K.mon[i], gt = dat[loai + '|' + i];
      return loai === 'ten' ? gt === m.ten : m.vi.indexOf(gt) >= 0;
    }

    goc.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tq-doc]');
      if (t) { doc(t.getAttribute('data-tq-doc')); return; }
      var the = e.target.closest('[data-the]');
      if (the) {
        var loai = the.getAttribute('data-the'), gt = the.getAttribute('data-gt');
        doc(gt);
        if (the.classList.contains('da-dung')) { goi.textContent = 'Thẻ này đã ghép — chạm vào ô đã ghép để gỡ ra.'; return; }
        if (chonAnh >= 0) { dat1(loai, chonAnh, gt); return; }
        chon = chon && chon.loai === loai && chon.gt === gt ? null : { loai: loai, gt: gt };
        veThe();
        goi.textContent = chon ? 'Giờ chạm vào ảnh hợp với “' + gt + '”.' : '';
        return;
      }
      var o1 = e.target.closest('[data-o]');
      if (o1) {
        var p = o1.getAttribute('data-o').split('|'), k = o1.getAttribute('data-o');
        if (chon) { dat1(chon.loai, +p[1], chon.gt); return; } // thẻ vị chạm vào ô tên vẫn vào đúng ô vị của món đó
        if (dat[k]) { delete dat[k]; boDanhGia(); veThe(); veO(); goi.textContent = 'Đã gỡ thẻ ra.'; return; }
        chonAnh = +p[1]; chon = null; veThe(); veO();
        goi.textContent = 'Ảnh số ' + (chonAnh + 1) + ': giờ chạm một thẻ ' + goiChon + '.';
        return;
      }
      var a = e.target.closest('[data-anh]');
      if (a) {
        var i = +a.getAttribute('data-anh');
        if (chon) { dat1(chon.loai, i, chon.gt); return; }
        chonAnh = chonAnh === i ? -1 : i; veO();
        goi.textContent = chonAnh >= 0 ? 'Ảnh số ' + (i + 1) + ': giờ chạm một thẻ ' + goiChon + '.' : '';
        return;
      }
      var nut = e.target.closest('[data-lam]');
      if (!nut) return;
      var lam = nut.getAttribute('data-lam');
      if (lam === 'kiem') {
        if (soDaGhep() < tong) { goi.textContent = 'Còn ' + (tong - soDaGhep()) + ' ô chưa ghép.'; return; }
        var dung = 0;
        goc.querySelectorAll('.tq-o').forEach(function (b) {
          var p2 = b.getAttribute('data-o').split('|'), ok = dungO(p2[0], +p2[1]);
          b.classList.toggle('dung', ok); b.classList.toggle('sai', !ok);
          if (ok) dung++;
        });
        $('.tq-diem b').textContent = dung;
        $('.tq-diem-nhan').textContent = 'Đúng';
        $('.tq-diem').classList.add('xong');
        goi.textContent = dung === tong ? (K.khen || (coVi && !K.nhanTen ? '🎉 Đúng hết! Em sành ăn món Trung rồi đấy.' : '🎉 Đúng hết! Giỏi lắm!')) : 'Đúng ' + dung + '/' + tong + '. Ô đỏ là chưa đúng — chạm vào để gỡ ra và ghép lại, hoặc bấm “Giải thích”.';
        K.mon.forEach(function (m, i) { if (dungO('ten', i) && (!coVi || dungO('vi', i)) && typeof o.sao === 'function') o.sao(i); });
        if (typeof o.ghi === 'function') o.ghi(dung, tong);
      } else if (lam === 'lai') {
        dat = {}; chon = null; chonAnh = -1; xao(); boDanhGia(); veThe(); veO();
        goi.textContent = ''; $('.tq-giai').hidden = true;
        $('[data-lam="giai"]').textContent = 'Giải thích';
      } else if (lam === 'giai') {
        var g = $('.tq-giai');
        if (!g.innerHTML) {
          g.innerHTML = K.mon.map(function (m, i) {
            return '<div class="tq-giai-1">' + anh({ src: m.src, w: m.w, h: m.h, chu: m.ten }) +
              '<div><div class="tq-giai-dau"><span class="tq-mon-so">' + (i + 1) + '</span> <b lang="zh">' + esc(m.ten) + '</b> ' +
              '<button type="button" class="tq-loa" data-tq-doc="' + esc(m.ten) + '" aria-label="Nghe đọc">' + LOA + '</button> <span class="tq-the-py">' + esc(m.py) + '</span>' +
              (m.vi || []).map(function (v) { return ' <span class="tq-vi-dap" lang="zh">' + esc(v) + '</span>'; }).join('') + '</div>' +
              '<div class="tq-giai-vn">' + esc(m.vn) + '</div><p>' + esc(m.giai) + '</p></div></div>';
          }).join('');
        }
        g.hidden = !g.hidden;
        nut.textContent = g.hidden ? 'Giải thích' : 'Ẩn giải thích';
      }
    });
    veThe(); veO();
  }

  // ══════════════ Nét chữ (HanziWriter) — nạp khi bấm nút bút chì ══════════════
  var hzP = null;
  function napHz(hz) {
    if (!hz || !hz.net) return Promise.resolve(null);
    if (!hzP) {
      hzP = Promise.all([
        typeof window.HanziWriter !== 'undefined' ? null : new Promise(function (ok, loi) {
          var s = document.createElement('script'); s.src = hz.lib; s.onload = ok; s.onerror = loi; document.head.appendChild(s);
        }),
        fetch(hz.net).then(function (r) { if (!r.ok) throw new Error('net'); return r.text(); }).then(function (t) {
          var m = t.match(/STROKE_DATA\s*=\s*(\{[\s\S]*\});?\s*$/);
          return m ? JSON.parse(m[1]) : null;
        })
      ]).then(function (r) { return typeof window.HanziWriter !== 'undefined' ? r[1] : null; }, function () { hzP = null; return null; });
    }
    return hzP;
  }
  function moNet(khung, zh, hz) {
    if (!khung.hidden) { khung.hidden = true; khung.innerHTML = ''; return; }
    khung.hidden = false;
    khung.innerHTML = '<div class="tq-net-cho">Đang tải nét chữ…</div>';
    napHz(hz).then(function (data) {
      if (khung.hidden) return;
      var chu = Array.from(zh).filter(function (c) { return data && data[c]; });
      if (!chu.length) { khung.innerHTML = '<div class="tq-net-cho">Chưa tải được nét chữ, kiểm tra mạng rồi thử lại nhé.</div>'; return; }
      khung.innerHTML = '<div class="tq-net-o">' + chu.map(function () { return '<span class="tq-net-1"></span>'; }).join('') + '</div>' +
        '<button type="button" class="tq-nut tq-net-lai">Xem lại</button>';
      var o = khung.querySelectorAll('.tq-net-1'), ws = [];
      chu.forEach(function (c, i) {
        ws.push(window.HanziWriter.create(o[i], c, {
          width: 104, height: 104, padding: 6, showOutline: true, showCharacter: false,
          strokeAnimationSpeed: 1, delayBetweenStrokes: 260, strokeColor: '#2b1d3a', radicalColor: '#c8412c', outlineColor: '#eadbc6',
          charDataLoader: function () { return data[c]; }
        }));
      });
      function chay() { // viết lần lượt từng chữ của từ
        var i = 0;
        ws.forEach(function (w) { w.hideCharacter(); });
        (function tiep() { if (i < ws.length && !khung.hidden) ws[i++].animateCharacter({ onComplete: tiep }); })();
      }
      chay();
      khung.querySelector('.tq-net-lai').addEventListener('click', chay);
    });
  }

  // ══════════════ Thẻ từ theo cặp ══════════════
  function toDo(zh, tu) {
    var ds = tu.map(function (t) { return t.zh; }).filter(Boolean).sort(function (a, b) { return b.length - a.length; });
    if (!ds.length) return esc(zh);
    var re = new RegExp('(' + ds.map(function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'g');
    return esc(zh).replace(re, '<b class="tq-do">$1</b>');
  }
  function theTu(el, tq, o) {
    o = o || {};
    var doc = docBang(o), daXem = false;
    function xem() { if (!daXem) { daXem = true; if (typeof o.daXem === 'function') o.daXem(); } }
    var caps = tq.capTu || [];
    el.innerHTML = '<div class="tq tq-tu-wrap' + (o.pinyin ? ' hien-py' : '') + '">' +
      '<div class="tq-tu-dau"><span class="tq-nhan">词语</span> ' + caps.length + ' cặp từ đi đôi với nhau — chạm chữ, cụm từ hay câu để nghe' + (o.hz && o.hz.net ? '; bấm ✏️ xem cách viết. ' : '. ') +
      '<button type="button" class="tq-nut tq-py-het" aria-pressed="' + (o.pinyin ? 'true' : 'false') + '">' + (o.pinyin ? 'Ẩn pinyin tất cả' : 'Hiện pinyin tất cả') + '</button></div>' +
      caps.map(function (c, ci) {
        var hinh = (c.anh || []).length ? '<div class="tq-cap-anh so-' + c.anh.length + '">' + c.anh.map(function (h) {
          return '<figure>' + anh(h) + (h.chu ? '<figcaption>' + esc(h.chu) + '</figcaption>' : '') + '</figure>';
        }).join('') + '</div>' : '';
        return '<article class="tq-cap' + (o.pinyin ? ' hien-py' : '') + '" data-cap="' + ci + '">' +
          '<header class="tq-cap-dau"><span class="tq-cap-so">' + (ci + 1) + '</span><span lang="zh">' + c.tu.map(function (t) { return esc(t.zh); }).join(' + ') + '</span>' +
          '<button type="button" class="tq-nut tq-py-1" aria-pressed="' + (o.pinyin ? 'true' : 'false') + '">' + (o.pinyin ? 'Ẩn pinyin' : 'Hiện pinyin') + '</button></header>' +
          hinh + '<div class="tq-cap-hai' + (c.tu.length === 1 ? ' mot' : '') + '">' + c.tu.map(function (t, ti) {
            return '<section class="tq-tu">' +
              '<div class="tq-tu-dong"><button type="button" class="tq-tu-zh' + (Array.from(t.zh || '').length >= 5 ? ' dai' : '') + '" lang="zh" data-tq-doc="' + esc(t.zh) + '" aria-label="Nghe ' + esc(t.zh) + '">' + esc(t.zh) + '</button>' +
                '<span class="tq-tu-nut"><button type="button" class="tq-loa" data-tq-doc="' + esc(t.zh) + '" aria-label="Nghe đọc">' + LOA + '</button>' +
                (o.hz && o.hz.net ? '<button type="button" class="tq-loa tq-but" data-net="' + esc(t.zh) + '" aria-label="Xem cách viết ' + esc(t.zh) + '" title="Thứ tự nét">' + BUT + '</button>' : '') + '</span></div>' +
              '<div class="tq-net" hidden></div>' +
              '<div class="tq-tu-meta"><span class="tq-tu-py">' + esc(t.py) + '</span>' + (t.pos ? '<span class="tq-tu-loai">' + esc(t.pos) + '</span>' : '') + '</div>' +
              '<div class="tq-tu-vn">' + esc(t.vn) + (t.hv ? ' <span class="tq-tu-hv">· Hán Việt: ' + esc(t.hv) + '</span>' : '') + '</div>' +
              (t.cum && t.cum.length ? '<div class="tq-muc">短语 <small>Cụm từ</small></div><div class="tq-cum">' + t.cum.map(function (x) {
                return '<button type="button" class="tq-cum-1" data-tq-doc="' + esc(x.zh) + '"><span lang="zh">' + esc(x.zh) + '</span><span class="tq-an tq-cum-py">' + esc(x.py) + '</span><span class="tq-cum-vn">' + esc(x.vn) + '</span></button>';
              }).join('') + '</div>' : '') +
              (t.vd && t.vd.length ? '<div class="tq-muc">例句 <small>Ví dụ</small></div><ol class="tq-vd">' + t.vd.map(function (v) {
                return '<li><button type="button" class="tq-vd-zh" lang="zh" data-tq-doc="' + esc(v.zh) + '">' + toDo(v.zh, c.tu) + '</button>' +
                  '<div class="tq-an tq-vd-py">' + esc(v.py) + '</div><div class="tq-an tq-vd-vn">' + esc(v.vn) + '</div></li>';
              }).join('') + '</ol>' : '') +
            '</section>';
          }).join('') + '</div></article>';
      }).join('') + (o.cuoi || '') + (o.nguon ? nguon(tq) : '') + '</div>';

    var goc = el.firstChild;
    function datPy(the, hien) {
      the.classList.toggle('hien-py', hien);
      var b = the.querySelector('.tq-py-1');
      if (b) { b.textContent = hien ? 'Ẩn pinyin' : 'Hiện pinyin'; b.setAttribute('aria-pressed', hien ? 'true' : 'false'); }
    }
    goc.addEventListener('click', function (e) {
      var d = e.target.closest('[data-tq-doc]');
      if (d) { doc(d.getAttribute('data-tq-doc')); xem(); return; }
      var n = e.target.closest('[data-net]');
      if (n) { moNet(n.closest('.tq-tu').querySelector('.tq-net'), n.getAttribute('data-net'), o.hz); xem(); return; }
      var p1 = e.target.closest('.tq-py-1');
      if (p1) { var the = p1.closest('.tq-cap'); datPy(the, !the.classList.contains('hien-py')); xem(); return; }
      var ph = e.target.closest('.tq-py-het');
      if (ph) {
        var hien = ph.getAttribute('aria-pressed') !== 'true';
        ph.setAttribute('aria-pressed', hien ? 'true' : 'false');
        ph.textContent = hien ? 'Ẩn pinyin tất cả' : 'Hiện pinyin tất cả';
        goc.querySelectorAll('.tq-cap').forEach(function (t) { datPy(t, hien); });
        xem();
      }
    });
  }

  // Dòng mô tả bước Khởi động — giữ nguyên chữ cũ cho kiểu món ăn (có danh sách vị)
  function moTa(tq, ngan) {
    var K = (tq && tq.khoiDong) || {}, n = (K.mon || []).length;
    if (K.vi && K.vi.length && K.nhanTen) { var l = (K.nhanTen + ' và ' + (K.nhanVi || 'Vị')).toLowerCase(); return ngan ? '看图配对 · ' + n + ' ảnh — ghép ' + l : '看图配对 — nhìn ảnh, ghép mỗi ảnh với ' + l + ', rồi bấm Kiểm tra'; }
    if (K.vi && K.vi.length) return ngan ? '看图配对 · ' + n + ' món — ghép tên món và vị' : '看图配对 — nhìn ảnh, ghép mỗi món với tên món và vị, rồi bấm Kiểm tra';
    var g = K.goiY || 'chọn từ đúng cho mỗi ảnh';
    return ngan ? '看图配对 · ' + n + ' ảnh — ' + g : '看图配对 — nhìn ảnh, ' + g + ', rồi bấm Kiểm tra';
  }

  window.TrucQuan = { khoiDong: khoiDong, theTu: theTu, canh: canh, nguon: nguon, moTa: moTa };
})();
