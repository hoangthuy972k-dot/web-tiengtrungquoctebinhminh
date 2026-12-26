/* 📚 Truyện song ngữ (/truyen) — danh sách theo cấp, trang đọc (bấm từ xem nghĩa, nghe câu), 3 câu hỏi.
   Truyện dài kỳ: kệ ở đầu trang (/api/truyen/ky), mỗi kỳ tải riêng khi mở (#ky/<id> -> /api/truyen/ky/<id>) — kỳ chưa
   tới thứ Hai mở thì máy chủ không gửi nội dung, chỉ gửi ngày mở + 1 dòng giới thiệu.
   Nội dung: window.TRUYEN_DATA (truyen-data.js). Mở khoá / đã đọc / chấm bài: /api/truyen (truyen-doc.js).
   Sao: máy chủ trả về số sao em vừa đạt -> gửi POST /api/stars/game { n } (nguồn sao trò chơi có sẵn).
   Đọc theo cấp (2026-12-24, doc-cap.js): tốc độ 0,5–1,5×, pinyin Luôn hiện / Chỉ từ khó / Ẩn (từ khó = chưa thuộc
   trong Ôn tập hoặc là từ mới của bài truyện đi kèm — tải /js/<cấp>-bai-<bài>-data.js), chạm từ thì tô mọi lần
   xuất hiện + Hán Việt + "+ Sổ từ", thẻ cuối truyện "gặp N từ mới · M từ đã biết".
   Truyện theo mùa (2026-12-26, vd 🧧 Truyện Tết): truyện có mua = { nhan, tu, den } (YYYY-MM-DD, giờ VN) — trong khoảng đó
   hiện ở kệ đầu trang (#trMua) + đứng đầu danh sách cấp của nó, có nhãn. tuTet = từ Tết ngoài cấp (ô "🧧 Từ Tết" cuối truyện,
   tô đỏ nhạt trong câu, tính là "từ khó" để pinyin "Chỉ từ khó" vẫn hiện). Số câu hỏi 3–6: đạt = 2/3 số câu (làm tròn lên). */
(function () {
  'use strict';

  var DATA = (window.TRUYEN_DATA && window.TRUYEN_DATA.truyen) || [];
  var HINH = window.TRUYEN_HINH || {};
  var CAP = [
    { id: 'hsk1v3', ten: 'HSK 1', phu: '3.0', tts: 'hsk1' },
    { id: 'hsk2v3', ten: 'HSK 2', phu: '3.0', tts: 'hsk2' },
    { id: 'hsk3v3', ten: 'HSK 3', phu: '3.0', tts: 'hsk3' },
    { id: 'hsk4v3', ten: 'HSK 4', phu: '3.0', tts: 'hsk4' },
  ];
  var TEN_CAP = { hsk1v3: 'HSK 1 (3.0)', hsk2v3: 'HSK 2 (3.0)', hsk3v3: 'HSK 3 (3.0)', hsk4v3: 'HSK 4 (3.0)' };
  var K_PY = 'hyv_truyen_py', K_VN = 'hyv_truyen_vn', K_CAP = 'hyv_truyen_cap';

  var theoId = {};
  DATA.forEach(function (t) { theoId[t.id] = t; });
  var trangThai = {};   // id -> { khoa, lyDo, daDoc, dung }
  var dangNhap = false;
  var capChon = '';
  var dangDoc = null;   // truyen dang mo
  var thuTuChon = [];   // [[chi so goc theo thu tu hien], ...] cho tung cau hoi
  var daChon = [];      // chi so GOC em chon
  var daNop = false;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* che do rieng tu */ } }
  function auth() {
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; }
  }
  // fetch hong (mat wifi/4G, may chu khong toi duoc): bao loi de hieu thay vi "Failed to fetch" / "Load failed"
  function loiMang(e) {
    if (e && e.name === 'AbortError') throw e;
    var x = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); x.mang = true; throw x;
  }
  function goi(url, o) {
    o = o || {};
    var h = { 'Content-Type': 'application/json' };
    var a = o.khach ? null : auth();
    if (a) h.Authorization = 'Bearer ' + a.token;
    return fetch(url, { method: o.method || 'GET', headers: h, body: o.body ? JSON.stringify(o.body) : undefined })
      .catch(loiMang).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) { var e = new Error(d.error || 'Lỗi máy chủ'); e.status = r.status; throw e; }
          return d;
        });
      });
  }

  /* ---------------- giọng đọc (DocZh dùng chung cả web) ---------------- */
  function capTts(t) { for (var i = 0; i < CAP.length; i++) if (CAP[i].id === t.cap) return CAP[i].tts; return ''; }
  function doc(text, m, xong) {
    text = String(text || '').trim();
    if (!text) return;
    if (window.DocZh) {
      window.DocZh.doc(text, { m: m, cap: dangDoc ? capTts(dangDoc) : '', toc: window.DocCap ? window.DocCap.toc() : 0, onend: xong, onerror: function (e) { if (xong && !(e && (e.error === 'interrupted' || e.error === 'canceled'))) xong(); } });
      return;
    }
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN'; u.rate = window.DocCap ? 0.9 * window.DocCap.toc() : 0.85;
      if (xong) u.onend = xong;
      window.speechSynthesis.speak(u);
    } catch (e) { /* khong co giong */ }
  }
  function dungDoc() {
    dangNgheCa = false;
    luotNghe++;
    capNhatNutNgheCa();
    try { if (window.DocZh) window.DocZh.dung(); else if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
    danhDauCau(-1);
  }
  function chuCau(c) { return c.w.map(function (t) { return t[0]; }).join(''); }
  function canDung(n) { return Math.max(1, Math.ceil(n * 2 / 3)); }
  function soHoi(t) { return (t && t.hoi && t.hoi.length) || 3; }

  /* ---------------- truyện theo mùa (🧧 Truyện Tết) ---------------- */
  function homNayVn() { return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); }
  function trongMua(t) { var m = t && t.mua; if (!m) return false; var h = homNayVn(); return m.tu <= h && h <= m.den; }
  function veMua() {
    var hop = $('trMua');
    if (!hop) return;
    var ds = DATA.filter(trongMua).sort(function (a, b) {
      return CAP.map(function (c) { return c.id; }).indexOf(a.cap) - CAP.map(function (c) { return c.id; }).indexOf(b.cap);
    });
    if (!ds.length) { hop.hidden = true; return; }
    hop.hidden = false;
    var m = ds[0].mua, den = m.den.split('-');
    $('trMuaTen').innerHTML = esc(m.nhan) + ' <span lang="zh" class="tr-zh-nho">春节故事</span>';
    $('trMuaMo').textContent = ds.length + ' truyện đón Tết cho ' + ds.map(function (t) { return TEN_CAP[t.cap].replace(' (3.0)', ''); }).join(', ') +
      ' — đọc tới rằm tháng Giêng (' + Number(den[2]) + '/' + Number(den[1]) + ').';
    $('trMuaDs').innerHTML = ds.map(function (t) { return theHtml(t, true); }).join('');
  }

  /* ---------------- truyện dài kỳ ---------------- */
  var kyBo = [];          // /api/truyen/ky -> bo
  var kyLoi = '';         // loi mo 1 ky (hien tren ke)
  function ngayNgan(ymd) { var p = String(ymd || '').split('-'); return Number(p[2]) + '/' + Number(p[1]); }
  function conNgay(ymd) { return Math.max(1, Math.ceil((Date.parse(ymd + 'T00:00:00+07:00') - Date.now()) / 86400000)); }
  function chuHen(so, ymd) { return 'Kỳ ' + so + ' mở vào thứ Hai ' + ngayNgan(ymd) + ' — còn ' + conNgay(ymd) + ' ngày'; }
  function veKy() {
    var hop = $('trKy');
    if (!kyBo.length) { hop.hidden = true; return; }
    hop.hidden = false;
    $('trKyDs').innerHTML = (kyLoi ? '<p class="tr-loi" role="alert">' + esc(kyLoi) + '</p>' : '') + kyBo.map(function (b) {
      var docTiep = null;
      b.ky.forEach(function (k) { if (!docTiep && k.mo && !k.daDoc) docTiep = k; });
      var chip = b.ky.map(function (k) {
        if (!k.mo) {
          return '<li><span class="tr-ky-so is-khoa" title="Mở vào thứ Hai ' + ngayNgan(k.moLuc) + '" aria-label="Kỳ ' + k.so + ' — mở vào thứ Hai ' + ngayNgan(k.moLuc) + '">' +
            '<span aria-hidden="true">🔒</span>' + k.so + '</span></li>';
        }
        var ten = 'Kỳ ' + k.so + ': ' + (k.tieuDe ? k.tieuDe.vn : '') + (k.daDoc ? ' (đã đọc)' : ' (chưa đọc)');
        var lop = 'tr-ky-so' + (k.daDoc ? ' is-xong' : ' is-mo');
        if (b.khoa) return '<li><span class="' + lop + ' is-tat" aria-label="' + esc(ten) + '">' + k.so + '</span></li>';
        return '<li><a class="' + lop + '" href="#ky/' + encodeURIComponent(k.id) + '" aria-label="' + esc(ten) + '" title="' + esc(ten) + '">' +
          (k.daDoc ? '<span aria-hidden="true">✓</span>' : '') + k.so + '</a></li>';
      }).join('');
      var phanTram = Math.round(100 * b.daDocSo / Math.max(1, b.tong));
      var nut;
      if (b.khoa) nut = '<p class="tr-tt is-khoa"><span aria-hidden="true">🔒</span> ' + esc(b.lyDo || 'Chưa mở') + '</p>';
      else if (docTiep) nut = '<a class="tr-nut tr-nut-chinh tr-ky-doc" href="#ky/' + encodeURIComponent(docTiep.id) + '">Đọc kỳ ' + docTiep.so + ': ' + esc(docTiep.tieuDe ? docTiep.tieuDe.vn : '') + ' <span aria-hidden="true">→</span></a>';
      else nut = '<a class="tr-nut tr-ky-doc" href="#ky/' + encodeURIComponent(b.ky[0].id) + '">Đọc lại từ kỳ 1</a>';
      var sau = b.kySau
        ? '<p class="tr-ky-sau"><b><span aria-hidden="true">⏳</span> ' + chuHen(b.kySau.so, b.kySau.moLuc) + '</b><span>' + esc(b.kySau.nhu || '') + '</span></p>'
        : '<p class="tr-ky-sau is-du"><b><span aria-hidden="true">🎉</span> Đã ra đủ ' + b.tong + ' kỳ</b></p>';
      return '<article class="tr-ky-bo' + (b.khoa ? ' is-khoa' : '') + '" aria-labelledby="ky-' + esc(b.id) + '">' +
        '<div class="tr-ky-tren">' +
          '<div class="tr-ky-bia">' + (HINH[b.hinh] || '') + '</div>' +
          '<div class="tr-ky-chu">' +
            '<p class="tr-ky-cap">' + esc(TEN_CAP[b.cap] || '') + ' · ' + b.tong + ' kỳ' +
              (b.moi ? ' <span class="tr-ky-moi">Kỳ mới!</span>' : '') + '</p>' +
            '<h3 id="ky-' + esc(b.id) + '" lang="zh">' + esc(b.ten.zh) + '</h3>' +
            '<p class="tr-ky-py">' + esc(b.ten.py) + '</p>' +
            '<p class="tr-ky-vn">' + esc(b.ten.vn) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="tr-ky-gt">' + esc(b.gioiThieu || '') + '</p>' +
        '<div class="tr-ky-tien"><span class="tr-ky-thanh" aria-hidden="true"><span style="width:' + phanTram + '%"></span></span>' +
          '<span>Đã đọc <b>' + b.daDocSo + '/' + b.tong + '</b> kỳ</span></div>' +
        '<ol class="tr-ky-so-ds" aria-label="Các kỳ">' + chip + '</ol>' +
        nut + sau +
      '</article>';
    }).join('');
  }
  function taiKy() {
    return goi('/api/truyen/ky').catch(function (e) {
      if (e.status === 401) return goi('/api/truyen/ky', { khach: true });
      throw e;
    }).then(function (d) { kyBo = d.bo || []; veKy(); }).catch(function () { /* mat mang: an ke */ });
  }
  // Mo 1 ky: tai noi dung (may chu chan neu chua toi ngay / chua du moc)
  function moKy(id) {
    var co = theoId[id];
    if (co && co.ky) { moTruyen(id); return; }
    var url = '/api/truyen/ky/' + encodeURIComponent(id);
    goi(url).catch(function (e) { if (e.status === 401) return goi(url, { khach: true }); throw e; }).then(function (d) {
      var t = { id: d.id, cap: d.cap, bai: d.bai, chuDe: d.chuDe, hinh: d.hinh, tieuDe: d.tieuDe, ten: d.ten, cau: d.cau, hoi: d.hoi, ky: d };
      theoId[d.id] = t;
      trangThai[d.id] = { id: d.id, khoa: false, daDoc: d.daDoc, dung: d.dung };
      if (('#ky/' + encodeURIComponent(d.id)) === location.hash || ('#ky/' + d.id) === location.hash) moTruyen(d.id);
    }).catch(function (e) {
      kyLoi = e.message || 'Chưa mở được kỳ này.';
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      veDanhSach();
      veKy();
      var hop = $('trKy'); if (hop && !hop.hidden) hop.scrollIntoView({ block: 'start' });
    });
  }

  /* ---------------- danh sách ---------------- */
  function dem(cap) {
    var ds = DATA.filter(function (t) { return t.cap === cap; });
    return { tong: ds.length, doc: ds.filter(function (t) { return trangThai[t.id] && trangThai[t.id].daDoc; }).length };
  }
  function veCap() {
    var hop = $('trCap');
    hop.innerHTML = CAP.map(function (c) {
      var d = dem(c.id), chon = c.id === capChon;
      return '<button type="button" role="tab" class="tr-cap-nut' + (chon ? ' is-chon' : '') + '" id="tab-' + c.id + '" data-cap="' + c.id + '"' +
        ' aria-selected="' + chon + '" aria-controls="trLuoi" tabindex="' + (chon ? 0 : -1) + '">' +
        '<b>' + c.ten + '</b><span class="tr-cap-phu">' + c.phu + '</span>' +
        '<span class="tr-cap-dem" aria-label="đã đọc ' + d.doc + ' trên ' + d.tong + ' truyện">' + d.doc + '/' + d.tong + '</span></button>';
    }).join('');
    $('trLuoi').setAttribute('aria-labelledby', 'tab-' + capChon);
  }
  function veLuoi() {
    // truyen dang trong mua (🧧 Truyen Tet) dung dau danh sach cap, sau do theo bai
    var ds = DATA.filter(function (t) { return t.cap === capChon; }).sort(function (a, b) { return (trongMua(b) ? 1 : 0) - (trongMua(a) ? 1 : 0) || a.bai - b.bai; });
    veMua();
    if (!ds.length) { $('trLuoi').innerHTML = '<p class="tr-cho">Cấp này chưa có truyện.</p>'; return; }
    $('trLuoi').innerHTML = ds.map(function (t) { return theHtml(t, false); }).join('');
  }
  // 1 the truyen (danh sach cap + ke mua). keMua: the gon, hien ten cap thay cho "Sau Bai" + chu de
  function theHtml(t, keMua) {
    var tt = trangThai[t.id] || { khoa: t.cap !== 'hsk1v3' };
    var mua = trongMua(t);
    var meta = (keMua ? '<span class="tr-nhan">' + esc(TEN_CAP[t.cap]) + '</span>' : '') +
      (mua && !keMua ? '<span class="tr-nhan-mua">' + esc(t.mua.nhan) + '</span>' : '') +
      (keMua ? '' : '<span class="tr-nhan">Sau Bài ' + t.bai + '</span>') + '<span>' + t.cau.length + ' câu</span>' + (keMua ? '' : '<span>' + esc(t.chuDe) + '</span>');
    var trai = tt.khoa
      ? '<span class="tr-tt is-khoa"><span aria-hidden="true">🔒</span> ' + esc(tt.lyDo || 'Chưa mở') + '</span>'
      : tt.daDoc
        ? '<span class="tr-tt is-xong"><span aria-hidden="true">✓</span> Đã đọc · đúng ' + tt.dung + '/' + soHoi(t) + '</span>'
        : '<span class="tr-tt is-moi">Đọc ngay <span aria-hidden="true">→</span></span>';
    var ruot = '<span class="tr-the-hinh">' + (HINH[t.hinh] || '') + '</span>' +
      '<span class="tr-the-chu">' +
        '<span class="tr-the-zh" lang="zh">' + esc(t.tieuDe.zh) + '</span>' +
        '<span class="tr-the-py">' + esc(t.tieuDe.py) + '</span>' +
        '<span class="tr-the-vn">' + esc(t.tieuDe.vn) + '</span>' +
        '<span class="tr-the-meta">' + meta + '</span>' + trai +
      '</span>';
    var lop = 'tr-the' + (mua ? ' is-mua' : '');
    if (tt.khoa) return '<div class="' + lop + ' is-khoa" aria-label="' + esc(t.tieuDe.vn + ' — đang khoá. ' + (tt.lyDo || '')) + '">' + ruot + '</div>';
    return '<a class="' + lop + (tt.daDoc ? ' is-xong' : '') + '" href="#doc/' + encodeURIComponent(t.id) + '">' + ruot + '</a>';
  }
  function veTienDo(d) {
    var el = $('trTienDo');
    if (!d || !d.dangNhap) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = '<span aria-hidden="true">📚</span> Đã đọc <b>' + d.daDocSo + '/' + d.tong + '</b> truyện';
  }
  function capMacDinh() {
    var luu = lsGet(K_CAP, '');
    if (luu && CAP.some(function (c) { return c.id === luu; })) return luu;
    // cap cao nhat con truyen da mo ma chua doc
    var chon = 'hsk1v3';
    CAP.forEach(function (c) {
      if (DATA.some(function (t) { return t.cap === c.id && trangThai[t.id] && !trangThai[t.id].khoa && !trangThai[t.id].daDoc; })) chon = c.id;
    });
    return chon;
  }
  function taiTrangThai() {
    function nhan(d) {
      dangNhap = !!d.dangNhap;
      trangThai = {};
      (d.ds || []).forEach(function (x) { trangThai[x.id] = x; });
      $('trKhach').hidden = dangNhap;
      veTienDo(d);
      if (!capChon) capChon = capMacDinh();
      veCap(); veLuoi();
      return d;
    }
    return goi('/api/truyen').then(nhan).catch(function (e) {
      // phien dang nhap het han -> doc nhu khach
      if (e.status === 401) return goi('/api/truyen', { khach: true }).then(nhan);
      throw e;
    }).catch(function () {
      // mat mang: van cho doc HSK1
      DATA.forEach(function (t) { trangThai[t.id] = trangThai[t.id] || { khoa: t.cap !== 'hsk1v3', lyDo: 'Không tải được trạng thái — thử tải lại trang' }; });
      $('trKhach').hidden = !!auth();
      if (!capChon) capChon = 'hsk1v3';
      veCap(); veLuoi();
    });
  }

  $('trCap').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cap]');
    if (!b) return;
    capChon = b.getAttribute('data-cap');
    lsSet(K_CAP, capChon);
    veCap(); veLuoi();
    var moi = $('tab-' + capChon); if (moi) moi.focus();
  });
  $('trCap').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var i = CAP.map(function (c) { return c.id; }).indexOf(capChon);
    i = (i + (e.key === 'ArrowRight' ? 1 : CAP.length - 1)) % CAP.length;
    capChon = CAP[i].id; lsSet(K_CAP, capChon);
    veCap(); veLuoi();
    $('tab-' + capChon).focus();
    e.preventDefault();
  });

  /* ---------------- đọc truyện ---------------- */
  // O "🧧 Tu Tet": tu ngoai cap bat buoc cua truyen Tet (truong tuTet) — pinyin + nghia + nghe
  function veTuTet(t) {
    var hop = $('trTet');
    if (!hop) return;
    var ds = Object.keys(t.tuTet || {});
    if (!ds.length) { hop.hidden = true; hop.innerHTML = ''; return; }
    hop.hidden = false;
    hop.innerHTML = '<h3 id="trTetTen"><span aria-hidden="true">🧧</span> Từ Tết <span class="tr-tet-phu">' + ds.length + ' từ ngoài cấp · em chỉ cần nhận ra</span></h3>' +
      '<ul class="tr-tet-ds">' + ds.map(function (z) {
        var x = t.tuTet[z];
        return '<li><button type="button" class="tr-tet-tu" data-tet="' + esc(z) + '" aria-label="Nghe ' + esc(z + ' — ' + x[0]) + '">' +
          '<span class="tr-tet-zh" lang="zh">' + esc(z) + '</span><span class="tr-tet-py">' + esc(x[0]) + '</span>' +
          '<span class="tr-tet-vn">' + esc(x[1]) + '</span><span class="tr-tet-nghe" aria-hidden="true">🔊</span></button></li>';
      }).join('') + '</ul>';
  }
  function laTet(z) { return !!(dangDoc && dangDoc.tuTet && dangDoc.tuTet[z]); }
  function veTu(t, ci, wi) {
    if (t.length < 2) return '<span class="tr-dau-cau">' + esc(t[0]) + '</span>';
    return '<button type="button" class="tr-tu' + (laKho(t[0]) ? ' is-kho' : '') + (laTet(t[0]) ? ' is-tet' : '') + '" data-z="' + esc(t[0]) + '" data-c="' + ci + '" data-w="' + wi + '" aria-label="' + esc(t[0] + ' — ' + t[1]) + '">' +
      '<ruby>' + esc(t[0]) + '<rt>' + esc(t[1]) + '</rt></ruby></button>';
  }
  function moTruyen(id) {
    var t = theoId[id];
    if (!t) { veDanhSach(); return; }
    var tt = trangThai[id];
    if (tt && tt.khoa) { veDanhSach(); return; }
    if (dangDoc === t && !$('trDoc').hidden) return; // da mo san (vd. mo truoc khi tai xong trang thai)
    dungDoc();
    dongOTu();
    dangDoc = t;
    tuBai = tuBaiNho[t.cap + '-' + t.bai] || {};
    capChon = t.cap;
    $('trDs').hidden = true;
    $('trDoc').hidden = false;
    $('trDocHinh').innerHTML = HINH[t.hinh] || '';
    $('trDocCap').textContent = t.ky
      ? 'Truyện dài kỳ · ' + t.ky.tenBo.vn + ' · Kỳ ' + t.ky.so + '/' + t.ky.tong
      : TEN_CAP[t.cap] + ' · đọc được sau Bài ' + t.bai + ' · ' + (t.mua ? t.mua.nhan : t.chuDe);
    var nhac = $('trKyNhac'), truoc = t.ky && t.ky.kyTruoc;
    var truocDaDoc = truoc && (truoc.daDoc || (trangThai[truoc.id] && trangThai[truoc.id].daDoc));
    if (truoc && !truocDaDoc) {
      nhac.innerHTML = '<span aria-hidden="true">📖</span> Em chưa đọc kỳ ' + truoc.so + ' — <a href="#ky/' + encodeURIComponent(truoc.id) + '">đọc kỳ trước trước nhé</a>, để không bỏ lỡ chuyện gì.';
      nhac.hidden = false;
    } else nhac.hidden = true;
    $('trDocTen').innerHTML = t.tieuDe.w.map(function (w, wi) { return veTu(w, -1, wi); }).join('');
    $('trDocPy').textContent = t.tieuDe.py;
    $('trDocVn').textContent = t.tieuDe.vn;
    $('trCau').innerHTML = t.cau.map(function (c, ci) {
      return '<li class="tr-cau-dong" id="cau-' + ci + '">' +
        '<span class="tr-cau-so" aria-hidden="true">' + (ci + 1) + '</span>' +
        '<div class="tr-cau-ruot">' +
          '<p class="tr-cau-zh" lang="zh">' + c.w.map(function (w, wi) { return veTu(w, ci, wi); }).join('') + '</p>' +
          '<p class="tr-vn">' + esc(c.vn) + '</p>' +
        '</div>' +
        '<button type="button" class="tr-nghe-cau" data-nghe="' + ci + '" aria-label="Nghe cả câu ' + (ci + 1) + '" title="Nghe cả câu">' +
          '<span aria-hidden="true">🔊</span><span class="tr-nghe-chu">Nghe</span></button>' +
      '</li>';
    }).join('');
    veTuTet(t);
    veCauHoi();
    apBatTat();
    veCuoi();
    taiTuBai(t);
    document.title = t.tieuDe.zh + ' · Truyện song ngữ · Hi Hán 喜汉';
    window.scrollTo(0, 0);
    try { $('trVeDs').focus({ preventScroll: true }); } catch (e) { $('trVeDs').focus(); }
    if (window.DocZh && window.DocZh.taiTruoc) window.DocZh.taiTruoc(t.cau.slice(0, 3).map(chuCau), { m: 'cau', cap: capTts(t) });
  }
  function veDanhSach() {
    dungDoc();
    dongOTu();
    dangDoc = null;
    $('trDoc').hidden = true;
    $('trDs').hidden = false;
    document.title = 'Truyện song ngữ · Hi Hán 喜汉';
    veCap(); veLuoi();
  }
  var vaoTuDs = false;   // mo truyen tu danh sach trong trang nay -> nut "Danh sach" = quay lai (khong them lich su)
  var canTaiLai = false; // vua doc xong 1 truyen -> ve danh sach thi tai lai tien do
  function dinhTuyen() {
    var m = /^#doc\/(.+)$/.exec(location.hash || '');
    var mk = /^#ky\/(.+)$/.exec(location.hash || '');
    if (m) moTruyen(decodeURIComponent(m[1]));
    else if (mk) { kyLoi = ''; moKy(decodeURIComponent(mk[1])); }
    else {
      vaoTuDs = false;
      veDanhSach();
      if (canTaiLai) { canTaiLai = false; taiTrangThai(); taiKy(); }
    }
  }
  window.addEventListener('hashchange', function (e) {
    if (/^#(doc|ky)\//.test(location.hash) && !/#(doc|ky)\//.test(e.oldURL || '')) vaoTuDs = true;
    dinhTuyen();
  });
  $('trVeDs').addEventListener('click', function () {
    if (vaoTuDs) history.back(); else location.hash = '';
  });

  /* ---------------- đọc theo cấp: tốc độ, pinyin 3 kiểu, từ khó, thẻ cuối truyện ---------------- */
  var tuBai = {};        // tu moi cua bai di kem truyen: zh -> { py, vn, hv }
  var tuBaiNho = {};     // '<cap>-<bai>' -> tuBai da tai
  function ngCanh() {
    var tb = tuBai;
    if (dangDoc && dangDoc.tuTet) {
      tb = {};
      Object.keys(tuBai).forEach(function (z) { tb[z] = tuBai[z]; });
      Object.keys(dangDoc.tuTet).forEach(function (z) { tb[z] = tb[z] || { py: dangDoc.tuTet[z][0], vn: dangDoc.tuTet[z][1] }; });
    }
    return { tuBai: tb, ten: (dangDoc && dangDoc.ten) || {}, tra: function () { return true; } };
  }
  function laKho(z) { return !!(window.DocCap && dangDoc && window.DocCap.loai(z, ngCanh()) === 'moi'); }
  function cheDoPy() {
    var cu = lsGet(K_PY, '1') === '1' ? 'hien' : 'an'; // nut Pinyin bat / tat cu: van theo lua chon truoc day
    if (!window.DocCap) return cu;
    return window.PinyinCheDo && window.PinyinCheDo.cheDoDoc ? window.PinyinCheDo.cheDoDoc(dangDoc ? dangDoc.cap : '', cu) : cu;
  }
  function danhDauKho() {
    Array.prototype.forEach.call(document.querySelectorAll('#trBai .tr-tu[data-z]'), function (b) { b.classList.toggle('is-kho', laKho(b.getAttribute('data-z'))); });
  }
  function hvCua(z) {
    if (tuBai[z] && tuBai[z].hv) return tuBai[z].hv;
    try { var s = JSON.parse(localStorage.getItem('hyv_srs') || '{}'); if (s[z] && s[z].hv) return s[z].hv; } catch (e) { /* bo qua */ }
    if (window.SoTu) { var x = window.SoTu.ds().filter(function (v) { return v.zh === z; })[0]; if (x && x.hv) return x.hv; }
    return '';
  }
  // Tai tu vung bai di kem truyen (file du lieu bai hoc) de biet tu nao la tu moi + Han Viet
  function taiTuBai(t) {
    var k = t.cap + '-' + t.bai;
    tuBai = tuBaiNho[k] || {};
    danhDauKho(); veCuoi();
    if (tuBaiNho[k] || !/^(hsk[1-4]v3)$/.test(t.cap) || !(t.bai > 0)) return;
    var s = document.createElement('script');
    s.src = '/js/' + t.cap + '-bai-' + t.bai + '-data.js';
    s.onload = function () {
      var m = {};
      (window.vocabData || []).forEach(function (v) { if (v && v.zh) m[String(v.zh).trim()] = { py: v.py, vn: v.vn, hv: v.hv || '' }; });
      tuBaiNho[k] = m;
      s.remove();
      if (dangDoc === t) { tuBai = m; danhDauKho(); veCuoi(); }
    };
    s.onerror = function () { s.remove(); };
    document.head.appendChild(s);
  }
  function tuTruyen(t) {
    var ra = [], thay = {};
    t.cau.forEach(function (c) {
      c.w.forEach(function (w) {
        if (w.length < 2 || thay[w[0]] || (t.ten && t.ten[w[0]])) return;
        thay[w[0]] = 1;
        ra.push({ zh: w[0], py: w[1], vn: w[2], hv: hvCua(w[0]) });
      });
    });
    return ra;
  }
  function veCuoi() {
    var hop = $('trCuoi');
    if (!hop) return;
    if (!window.DocCap || !dangDoc) { hop.innerHTML = ''; return; }
    var dem = window.DocCap.demTu(tuTruyen(dangDoc), ngCanh());
    hop.innerHTML = window.DocCap.theCuoi(dem);
    window.DocCap.ganCuoi(hop, dem, { url: '/truyen#doc/' + dangDoc.id });
  }
  function veThanhDoc() {
    var hop = $('trThanhDoc');
    if (!hop) return;
    if (!window.DocCap) { hop.hidden = true; return; }
    window.DocCap.napCss();
    hop.innerHTML = window.DocCap.thanhHtml({ py: cheDoPy() });
  }
  if ($('trThanhDoc')) $('trThanhDoc').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-dc-toc') && window.DocCap) window.DocCap.datToc(+b.getAttribute('data-dc-toc'));
    else if (b.hasAttribute('data-dc-py')) {
      if (window.PinyinCheDo && window.PinyinCheDo.datCheDoDoc) window.PinyinCheDo.datCheDoDoc(b.getAttribute('data-dc-py'));
      else { lsSet(K_PY, b.getAttribute('data-dc-py') === 'an' ? '0' : '1'); apBatTat(); }
    }
  });
  window.addEventListener('hyv-doc-toc', veThanhDoc);
  window.addEventListener('pinyinchedo', function () { apBatTat(); });

  // pinyin 3 kieu + ban dich
  function apBatTat() {
    var py = cheDoPy(), vn = lsGet(K_VN, '0') === '1';
    document.body.classList.toggle('tr-an-py', py === 'an');
    document.body.classList.toggle('tr-py-kho', py === 'kho');
    document.body.classList.toggle('tr-an-vn', !vn);
    $('trBatVn').setAttribute('aria-pressed', String(vn));
    $('trBatVn').title = vn ? 'Đang hiện bản dịch tiếng Việt — bấm để ẩn' : 'Đang ẩn bản dịch tiếng Việt — bấm để hiện';
    veThanhDoc();
  }
  $('trBatVn').addEventListener('click', function () { lsSet(K_VN, lsGet(K_VN, '0') === '1' ? '0' : '1'); apBatTat(); });
  apBatTat();

  // nghe tung cau / ca truyen
  var dangNgheCa = false, luotNghe = 0;
  function danhDauCau(i) {
    Array.prototype.forEach.call(document.querySelectorAll('.tr-cau-dong.is-doc'), function (el) { el.classList.remove('is-doc'); });
    if (i < 0) return;
    var el = $('cau-' + i);
    if (el) {
      el.classList.add('is-doc');
      var r = el.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight - 20) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  function capNhatNutNgheCa() {
    var b = $('trNgheCa');
    b.querySelector('.tr-nghe-ca-chu').textContent = dangNgheCa ? 'Dừng đọc' : 'Nghe cả truyện';
    b.setAttribute('aria-pressed', String(dangNgheCa));
  }
  function ngheTu(i) {
    if (!dangNgheCa || !dangDoc || i >= dangDoc.cau.length) { dangNgheCa = false; capNhatNutNgheCa(); danhDauCau(-1); return; }
    danhDauCau(i);
    var luot = ++luotNghe; // moi cau chi di tiep 1 lan (onend / onerror co the bao 2 lan)
    doc(chuCau(dangDoc.cau[i]), 'cau', function () {
      if (luot !== luotNghe || !dangNgheCa) return;
      luotNghe++;
      var sau = luotNghe;
      setTimeout(function () { if (sau === luotNghe && dangNgheCa) ngheTu(i + 1); }, 350);
    });
  }
  $('trNgheCa').addEventListener('click', function () {
    if (dangNgheCa) { dungDoc(); return; }
    dongOTu();
    dangNgheCa = true; capNhatNutNgheCa();
    ngheTu(0);
  });
  if ($('trTet')) $('trTet').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tet]');
    if (b) doc(b.getAttribute('data-tet'), 'tu');
  });
  $('trCau').addEventListener('click', function (e) {
    var n = e.target.closest('[data-nghe]');
    if (n) {
      var i = Number(n.getAttribute('data-nghe'));
      dangNgheCa = false; capNhatNutNgheCa();
      danhDauCau(i);
      doc(chuCau(dangDoc.cau[i]), 'cau', function () { danhDauCau(-1); });
    }
  });

  /* ---------------- ô nghĩa của từ ---------------- */
  var tuDangMo = null, nutDangMo = null;
  function moOTu(nut) {
    var ci = Number(nut.getAttribute('data-c')), wi = Number(nut.getAttribute('data-w'));
    var t = ci < 0 ? dangDoc.tieuDe.w[wi] : dangDoc.cau[ci].w[wi];
    if (!t) return;
    if (nutDangMo) nutDangMo.classList.remove('is-mo');
    boToCung();
    tuDangMo = t; nutDangMo = nut;
    nut.classList.add('is-mo');
    $('trOTuZh').textContent = t[0];
    $('trOTuPy').textContent = t[1];
    $('trOTuVn').textContent = t[2];
    // to moi lan tu nay xuat hien trong truyen + Han Viet + nut So tu
    var cung = document.querySelectorAll('#trBai .tr-tu[data-z="' + String(t[0]).replace(/"/g, '') + '"]');
    Array.prototype.forEach.call(cung, function (b) { b.classList.add('is-cung'); });
    var hv = hvCua(t[0]);
    $('trOTuHv').hidden = !hv;
    $('trOTuHv').innerHTML = hv ? 'Hán Việt: <b>' + esc(hv) + '</b>' : '';
    if ($('trOTuTet')) $('trOTuTet').hidden = !laTet(t[0]);
    $('trOTuLan').hidden = cung.length < 2;
    $('trOTuLan').textContent = cung.length > 1 ? 'Gặp ' + cung.length + ' lần trong truyện (đã tô vàng)' : '';
    veNutSo();
    var o = $('trOTu');
    o.hidden = false;
    // may tinh: dat canh tu; dien thoai: tam o duoi man hinh (CSS)
    if (window.innerWidth >= 720) {
      var r = nut.getBoundingClientRect();
      var w = o.offsetWidth, h = o.offsetHeight;
      var x = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2));
      var y = r.bottom + 10;
      if (y + h > window.innerHeight - 12) y = Math.max(12, r.top - h - 10);
      o.style.left = x + 'px'; o.style.top = y + 'px';
    } else { o.style.left = ''; o.style.top = ''; }
    $('trOTuNghe').focus({ preventScroll: true });
  }
  function boToCung() { Array.prototype.forEach.call(document.querySelectorAll('#trBai .tr-tu.is-cung'), function (b) { b.classList.remove('is-cung'); }); }
  function veNutSo() {
    var b = $('trOTuSo');
    if (!b) return;
    if (!window.SoTu || !tuDangMo) { b.hidden = true; return; }
    var co = window.SoTu.co(tuDangMo[0]);
    b.hidden = false;
    b.textContent = co ? '★ Trong Sổ từ' : '+ Sổ từ';
    b.setAttribute('aria-pressed', String(co));
    b.classList.toggle('is-on', co);
  }
  if ($('trOTuSo')) $('trOTuSo').addEventListener('click', function () {
    if (!tuDangMo || !window.SoTu) return;
    var t = tuDangMo;
    window.SoTu.bat({ zh: t[0], py: t[1], vn: t[2], hv: hvCua(t[0]) }, '/truyen#doc/' + (dangDoc ? dangDoc.id : ''));
    veNutSo();
  });
  function dongOTu(traFocus) {
    var o = $('trOTu');
    if (o.hidden) return;
    boToCung();
    o.hidden = true;
    if (nutDangMo) {
      nutDangMo.classList.remove('is-mo');
      if (traFocus) try { nutDangMo.focus({ preventScroll: true }); } catch (e) { /* bo qua */ }
    }
    tuDangMo = null; nutDangMo = null;
  }
  document.addEventListener('click', function (e) {
    var nut = e.target.closest('.tr-tu');
    if (nut && dangDoc) { e.preventDefault(); if (nut === nutDangMo) dongOTu(true); else moOTu(nut); return; }
    if (!e.target.closest('#trOTu')) dongOTu(false);
  });
  $('trOTuNghe').addEventListener('click', function () { if (tuDangMo) doc(tuDangMo[0], 'tu'); });
  $('trOTuDong').addEventListener('click', function () { dongOTu(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dongOTu(true); });
  // Dien thoai doi chieu cao khi thanh dia chi an / hien -> chi dong khi doi CHIEU RONG (xoay may)
  var rongCu = window.innerWidth;
  window.addEventListener('resize', function () { if (window.innerWidth !== rongCu) { rongCu = window.innerWidth; dongOTu(false); } });
  // May tinh: o nghia nam canh tu -> cuon trang thi dong (khong de lech khoi tu)
  window.addEventListener('scroll', function () { if (window.innerWidth >= 720) dongOTu(false); }, { passive: true });

  /* ---------------- câu hỏi ---------------- */
  function tron(n) {
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var x = a[j]; a[j] = a[k]; a[k] = x; }
    return a;
  }
  function veCauHoi() {
    var t = dangDoc;
    daNop = false;
    daChon = t.hoi.map(function () { return -1; });
    thuTuChon = t.hoi.map(function (h) { return tron(h.chon.length); });
    $('trHoiDs').innerHTML = t.hoi.map(function (h, hi) {
      return '<fieldset class="tr-the-hoi" id="hoi-' + hi + '">' +
        '<legend><span class="tr-hoi-so">Câu ' + (hi + 1) + '/' + t.hoi.length + '</span> <span class="tr-hoi-q">' + esc(h.q) + '</span></legend>' +
        '<div class="tr-chon-ds">' + thuTuChon[hi].map(function (goc) {
          return '<button type="button" class="tr-chon" data-hoi="' + hi + '" data-goc="' + goc + '" aria-pressed="false">' + esc(h.chon[goc]) + '</button>';
        }).join('') + '</div>' +
        '<p class="tr-giai" hidden></p>' +
      '</fieldset>';
    }).join('');
    $('trNop').disabled = true;
    $('trNop').hidden = false;
    $('trKq').hidden = true;
    $('trKq').innerHTML = '';
    var tt = trangThai[t.id];
    var n = t.hoi.length;
    $('trHoiMeo').textContent = tt && tt.daDoc
      ? 'Em đã đọc truyện này (đúng ' + tt.dung + '/' + n + '). Làm lại để ôn nhé' + (tt.dung < n ? ' — đúng cả ' + n + ' câu được thêm ⭐.' : '.')
      : 'Trả lời đúng ít nhất ' + canDung(n) + '/' + n + ' câu để đánh dấu đã đọc' + (dangNhap ? ' và nhận ⭐.' : '.');
  }
  $('trHoiDs').addEventListener('click', function (e) {
    var b = e.target.closest('.tr-chon');
    if (!b || daNop) return;
    var hi = Number(b.getAttribute('data-hoi'));
    daChon[hi] = Number(b.getAttribute('data-goc'));
    Array.prototype.forEach.call(document.querySelectorAll('#hoi-' + hi + ' .tr-chon'), function (x) {
      x.setAttribute('aria-pressed', String(x === b));
      x.classList.toggle('is-chon', x === b);
    });
    $('trNop').disabled = daChon.some(function (x) { return x < 0; });
  });
  $('trNop').addEventListener('click', function () {
    if (!dangDoc || daNop || daChon.some(function (x) { return x < 0; })) return;
    var t = dangDoc, nut = $('trNop');
    nut.disabled = true;
    nut.textContent = 'Đang chấm…';
    goi('/api/truyen/' + encodeURIComponent(t.id) + '/nop', { method: 'POST', body: { tl: daChon } })
      .catch(function (e) { if (e.status === 401) return goi('/api/truyen/' + encodeURIComponent(t.id) + '/nop', { method: 'POST', body: { tl: daChon }, khach: true }); throw e; })
      .then(function (d) { daNop = true; hienKetQua(t, d); })
      .catch(function (e) {
        nut.disabled = false;
        $('trKq').hidden = false;
        $('trKq').innerHTML = '<p class="tr-loi">' + esc(e.message || 'Không nộp được bài, em thử lại nhé.') + '</p>';
      })
      .then(function () { nut.textContent = 'Nộp bài'; });
  });

  function hienKetQua(t, d) {
    (d.ket || []).forEach(function (k, hi) {
      var hop = $('hoi-' + hi);
      hop.classList.add(k.dung ? 'is-dung' : 'is-sai');
      Array.prototype.forEach.call(hop.querySelectorAll('.tr-chon'), function (b) {
        var goc = Number(b.getAttribute('data-goc'));
        b.disabled = true;
        if (goc === k.dapAn) { b.classList.add('is-dung'); b.insertAdjacentHTML('beforeend', '<span class="visually-hidden"> (đáp án đúng)</span>'); }
        else if (goc === daChon[hi]) { b.classList.add('is-sai'); b.insertAdjacentHTML('beforeend', '<span class="visually-hidden"> (em chọn — sai)</span>'); }
      });
      var g = hop.querySelector('.tr-giai');
      g.innerHTML = '<b>' + (k.dung ? '✓ Đúng rồi!' : '✗ Chưa đúng.') + '</b> ' + esc(k.giai);
      g.hidden = false;
    });
    $('trNop').hidden = true;
    var dat = d.dat, kq = $('trKq');
    var dong = '<div class="tr-kq-diem ' + (dat ? 'is-dat' : 'is-chua') + '"><b>' + d.soDung + '/' + d.tong + '</b><span>câu đúng</span></div>';
    var loi;
    if (dat && d.dangNhap) loi = d.soDung === d.tong ? 'Tuyệt vời! Em hiểu hết truyện rồi. 太棒了！' : 'Giỏi lắm! Truyện đã được đánh dấu là đã đọc.';
    else if (dat) loi = 'Giỏi lắm! <a href="/">Đăng nhập</a> để lưu truyện đã đọc và nhận ⭐ nhé.';
    else loi = 'Chưa đạt ' + (d.can || canDung(d.tong || soHoi(t))) + '/' + (d.tong || soHoi(t)) + ' — em đọc lại truyện (bật “Dịch” nếu cần) rồi làm lại nhé. 加油！';
    var sao = d.sao > 0 && d.dangNhap ? '<p class="tr-kq-sao" id="trKqSao"><span aria-hidden="true">⭐</span> Đang nhận +' + d.sao + ' sao…</p>' : '';
    var tiep = t.ky ? null : truyenTiep(t);
    var kyTiep = '';
    if (t.ky) {
      var ks = t.ky.kySau;
      if (ks && ks.mo) kyTiep = '<a class="tr-nut tr-nut-chinh" href="#ky/' + encodeURIComponent(ks.id) + '">Đọc kỳ ' + ks.so + ' <span aria-hidden="true">→</span></a>';
      else if (ks) kyTiep = '';
    }
    var kyHen = '';
    if (t.ky && t.ky.kySau && !t.ky.kySau.mo) kyHen = '<p class="tr-ky-hen"><b><span aria-hidden="true">⏳</span> ' + chuHen(t.ky.kySau.so, t.ky.kySau.moLuc) + '.</b> ' + esc(t.ky.kySau.nhu || '') + '</p>';
    else if (t.ky && !t.ky.kySau && dat) kyHen = '<p class="tr-ky-hen is-du"><b><span aria-hidden="true">🎉</span> Em đã đọc tới kỳ cuối của “' + esc(t.ky.tenBo.vn) + '”!</b></p>';
    kq.innerHTML = dong + '<div class="tr-kq-chu"><p>' + loi + '</p>' + sao + kyHen +
      '<div class="tr-kq-nut">' +
        '<button type="button" class="tr-nut" id="trLamLai">Làm lại</button>' + kyTiep +
        (tiep ? '<a class="tr-nut tr-nut-chinh" href="#doc/' + encodeURIComponent(tiep.id) + '">Truyện tiếp: <span lang="zh">' + esc(tiep.tieuDe.zh) + '</span> <span aria-hidden="true">→</span></a>' : '') +
        '<a class="tr-nut" href="#">Về danh sách</a>' +
      '</div></div>';
    kq.hidden = false;
    $('trLamLai').addEventListener('click', function () { veCauHoi(); $('trHoi').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    if (dat && d.dangNhap) {
      canTaiLai = true;
      var cu = trangThai[t.id] || {};
      trangThai[t.id] = { id: t.id, khoa: false, daDoc: true, dung: Math.max(cu.dung || 0, d.soDung), lan: d.lan };
    }
    if (d.sao > 0 && d.dangNhap) nhanSao(d.sao);
    kq.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function truyenTiep(t) {
    var ds = DATA.slice().sort(function (a, b) { return CAP.map(function (c) { return c.id; }).indexOf(a.cap) - CAP.map(function (c) { return c.id; }).indexOf(b.cap) || a.bai - b.bai; });
    var i = ds.indexOf(t);
    // truyen sau trong danh sach truoc, het thi quay lai tu dau (truyen da mo ma chua doc)
    for (var j = 1; j < ds.length; j++) {
      var x = ds[(i + j) % ds.length], tt = trangThai[x.id];
      if (tt && !tt.khoa && !tt.daDoc) return x;
    }
    return null;
  }

  // Nhan sao qua nguon sao tro choi co san: may chu gioi han 0,7 giay / sao tu lan cong truoc + tran 80 / ngay
  function nhanSao(n) {
    var conLai = n, nhan = 0, lan = 0;
    function ve(xong, tran, tong) {
      var el = $('trKqSao');
      if (!el) return;
      if (xong) {
        el.innerHTML = nhan
          ? '<span aria-hidden="true">⭐</span> +' + nhan + ' sao' + (tong != null ? ' · tổng ' + Number(tong).toLocaleString('vi-VN') : '') + (tran ? ' <small>(đã đủ sao trò chơi hôm nay)</small>' : '')
          : (tran ? 'Hôm nay em đã nhận đủ sao từ trò chơi và truyện — học bài mới để nhận thêm sao nhé.' : 'Chưa nhận được sao (mất mạng?) — lần sau đọc truyện khác nhé.');
        el.classList.add('is-xong');
      }
    }
    function gui() {
      var a = auth();
      if (!a) return ve(true);
      lan++;
      goi('/api/stars/game', { method: 'POST', body: { n: Math.min(10, conLai), tro: location.pathname } }).then(function (d) {
        var duoc = d.gameAwarded || 0;
        nhan += duoc; conLai -= duoc;
        var tran = d.gameCap && d.gameToday >= d.gameCap;
        if (conLai > 0 && !tran && lan < 5) setTimeout(gui, 1500);
        else ve(true, tran, d.total);
      }).catch(function () { if (lan < 3) setTimeout(gui, 2000); else ve(true); });
    }
    gui();
  }

  /* ---------------- khởi động ---------------- */
  taiTrangThai().then(function () { dinhTuyen(); });
  taiKy();
  if (/^#doc\//.test(location.hash)) {
    // hien truyen HSK1 ngay ca khi chua tai xong trang thai
    var m = /^#doc\/(.+)$/.exec(location.hash);
    var t = m && theoId[decodeURIComponent(m[1])];
    if (t && t.cap === 'hsk1v3') { trangThai[t.id] = { khoa: false }; moTruyen(t.id); }
  }
})();
