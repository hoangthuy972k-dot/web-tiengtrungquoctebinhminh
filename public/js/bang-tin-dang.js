/* Bảng tin — ô "Em muốn khoe gì hôm nay?" (học sinh đã đăng nhập tự đăng tin; máy chủ: bang-tin-hs.js).
   - Chữ ≤ 200 + gắn 1 thứ: 📘 bài học em đã học · 🏆 kết quả (lấy từ máy chủ, không gõ tay) · 📷 1 ảnh.
   - Ảnh: thu nhỏ cạnh dài 1280px, lưu lại JPEG 0.75 qua canvas (bỏ luôn thông tin EXIF / vị trí GPS trong ảnh), ≤ 400 KB.
   - /bang-tin?chia=<mã> (nút "📣 Chia sẻ lên Bảng tin" ở trò chơi, cuối bài): gắn sẵn thẻ đó.
   - Máy chủ chặn link / số điện thoại / Zalo / từ tục; ở đây chỉ hiện lời nhắc máy chủ trả về.
   Cần bang-tin.js chạy trước (window.BangTin). */
(function () {
  'use strict';
  var HOP = document.getElementById('btDang');
  var BT = window.BangTin;
  if (!HOP || !BT || !BT.token()) return;
  var esc = BT.esc;
  var S = { bai: [], kq: [], gan: null, anh: null, anhUrl: '', dang: false, conLai: 5, toiDa: 200, mo: '', nhac: '', dsNhac: {}, nghe: '', henNghe: 0 };

  function chia() {
    var m = /[?&]chia=([^&#]+)/.exec(location.search);
    try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return ''; }
  }
  var ref = chia();
  if (ref && window.history && history.replaceState) history.replaceState(null, '', location.pathname + location.hash);

  BT.goi('GET', '/api/bang-tin/the' + (ref ? '?chia=' + encodeURIComponent(ref) : '')).then(function (d) {
    if (d.chan) {
      HOP.innerHTML = '<p class="bt-dang-chan">Em tạm thời chưa đăng tin được. Em vẫn xem và cổ vũ các bạn bình thường nhé — có gì hỏi cô.</p>';
      HOP.hidden = false;
      return;
    }
    S.bai = d.bai || []; S.kq = d.kq || []; S.dsNhac = d.nhac || {}; S.conLai = d.conLai; S.toiDa = d.toiDa || 200;
    ve();
    if (d.chon) { S.gan = d.chon; veGan(); HOP.querySelector('textarea').focus(); HOP.scrollIntoView({ block: 'nearest' }); }
    else if (/^#dang\b/.test(location.hash)) moO();
    else if (ref) loi('Chưa thấy kết quả này trên máy chủ — có thể máy chưa kịp lưu. Em đợi một lát rồi bấm 🏆 Kết quả để chọn nhé.');
  }).catch(function () {
    HOP.innerHTML = '<p class="bt-dang-chan">Chưa mở được ô đăng tin (mạng chậm hoặc máy chủ bận). Em tải lại trang thử nhé.</p>';
    HOP.hidden = false;
  });
  // mo tu nut '＋ Đăng tin' o hang Tin 24 gio (trang chu): cuon toi o dang + focus
  function moO() {
    var o = HOP.querySelector('textarea');
    HOP.classList.add('is-mo');
    try { HOP.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { HOP.scrollIntoView(); }
    if (o) setTimeout(function () { try { o.focus({ preventScroll: true }); } catch (e) { o.focus(); } }, 350);
  }
  window.addEventListener('hashchange', function () { if (/^#dang\b/.test(location.hash) && HOP.querySelector('textarea')) moO(); });

  function ve() {
    HOP.innerHTML =
      '<h2 class="bt-dang-tieu">Em muốn khoe gì hôm nay?</h2>' +
      '<label class="bt-an-chu" for="btDangChu">Nội dung tin</label>' +
      '<textarea id="btDangChu" class="bt-dang-o" rows="2" maxlength="' + S.toiDa + '" placeholder="Hôm nay em học được gì? 今天我学了… — kể cho các bạn nghe nhé"></textarea>' +
      '<div class="bt-dang-gan" id="btDangGan" hidden></div>' +
      '<div class="bt-dang-nhac" id="btDangNhac" hidden></div>' +
      '<div class="bt-dang-chon" id="btDangChon" hidden></div>' +
      '<p class="bt-dang-loi" id="btDangLoi" role="alert" hidden></p>' +
      '<div class="bt-dang-cuoi">' +
        '<div class="bt-dang-nut3" role="group" aria-label="Gắn thêm">' +
          '<button type="button" data-mo="bai" aria-expanded="false">📘 <span>Bài học</span></button>' +
          '<button type="button" data-mo="kq" aria-expanded="false">🏆 <span>Kết quả</span></button>' +
          (window.NhacNen && Object.keys(S.dsNhac).length ? '<button type="button" data-mo="nhac" aria-expanded="false">🎵 <span>Nhạc</span></button>' : '') +
          '<label class="bt-dang-anh-nut">📷 <span>Ảnh</span><input type="file" accept="image/jpeg,image/png,image/webp,image/*" id="btDangFile"></label>' +
        '</div>' +
        '<span class="bt-dang-dem" id="btDangDem" aria-live="polite">0/' + S.toiDa + '</span>' +
        '<button type="button" class="bt-dang-gui" id="btDangGui">Đăng</button>' +
      '</div>' +
      '<p class="bt-dang-luat">🛡️ Không ghi số điện thoại, Zalo, Facebook hay link nhé — giữ an toàn cho các bạn nhỏ. <span id="btDangCon">' + conLaiChu() + '</span></p>';
    HOP.hidden = false;
    var o = HOP.querySelector('textarea');
    o.addEventListener('input', function () { dem(); loi(''); });
    o.addEventListener('focus', function () { HOP.classList.add('is-mo'); });
    HOP.querySelector('#btDangFile').addEventListener('change', chonAnh);
    HOP.querySelector('#btDangGui').addEventListener('click', gui);
    HOP.addEventListener('click', bam);
  }
  function conLaiChu() { return S.conLai > 0 ? 'Hôm nay em còn đăng được ' + S.conLai + ' tin.' : 'Hôm nay em đã đăng đủ tin — mai đăng tiếp nhé!'; }
  function dem() {
    var n = Array.from ? Array.from(HOP.querySelector('textarea').value).length : HOP.querySelector('textarea').value.length;
    var e = HOP.querySelector('#btDangDem');
    e.textContent = n + '/' + S.toiDa;
    e.classList.toggle('is-gan', n > S.toiDa - 20);
  }
  function loi(m) {
    var e = HOP.querySelector('#btDangLoi');
    if (!e) return;
    e.textContent = m || '';
    e.hidden = !m;
  }
  function htmlThe(c) {
    return '<span class="bt-the-ic" aria-hidden="true">' + esc(c.ic) + '</span><span class="bt-the-chu"><b>' + esc(c.tieu) + '</b>' + (c.phu ? '<small>' + esc(c.phu) + '</small>' : '') + '</span>';
  }
  function veGan() {
    var g = HOP.querySelector('#btDangGan');
    if (S.anhUrl) g.innerHTML = '<div class="bt-dang-xem-anh"><img src="' + S.anhUrl + '" alt="Ảnh em chọn"></div><button type="button" class="bt-dang-bo" data-bo aria-label="Bỏ ảnh">✕</button>';
    else if (S.gan) g.innerHTML = '<div class="bt-gan loai-' + esc(S.gan.loai) + '">' + htmlThe(S.gan) + '</div><button type="button" class="bt-dang-bo" data-bo aria-label="Bỏ thẻ đã gắn">✕</button>';
    g.hidden = !(S.anhUrl || S.gan);
    if (!g.hidden) HOP.classList.add('is-mo');
  }
  function moChon(loai) {
    var c = HOP.querySelector('#btDangChon');
    var dong = !loai || S.mo === loai;
    S.mo = dong ? '' : loai;
    Array.prototype.forEach.call(HOP.querySelectorAll('[data-mo]'), function (b) { b.setAttribute('aria-expanded', b.getAttribute('data-mo') === S.mo ? 'true' : 'false'); b.classList.toggle('is-chon', b.getAttribute('data-mo') === S.mo); });
    if (dong) { c.hidden = true; c.innerHTML = ''; dungNghe(); return; }
    if (loai === 'nhac') { veChonNhac(); return; }
    var ds = loai === 'bai' ? S.bai : S.kq;
    c.innerHTML = '<p class="bt-dang-chon-tieu">' + (loai === 'bai' ? 'Chọn bài em đã học' : 'Chọn kết quả của em (lấy từ tài khoản)') + '</p>' +
      (ds.length ? '<div class="bt-dang-ds">' + ds.map(function (x, i) {
        return '<button type="button" class="bt-gan loai-' + esc(x.loai) + '" data-chon="' + loai + ':' + i + '">' + htmlThe(x) + '</button>';
      }).join('') + '</div>' : '<p class="bt-dang-trong">' + (loai === 'bai' ? 'Em chưa học bài nào — học 1 bài rồi quay lại khoe nhé!' : 'Chưa có kết quả nào để khoe. Qua bài kiểm tra, giữ chuỗi ngày học hay đạt 3 ⭐ một màn chơi là có ngay!') + '</p>');
    c.hidden = false;
  }
  /* ───────── nhạc gắn vào tin (nhạc máy tự chơi — nhac-nen.js) ───────── */
  function veChonNhac() {
    var c = HOP.querySelector('#btDangChon');
    c.innerHTML = '<p class="bt-dang-chon-tieu">Chọn nhạc cho tin — bấm để nghe thử</p><div class="bt-nhac-ds" role="radiogroup" aria-label="Nhạc cho tin">' +
      '<button type="button" role="radio" class="bt-nhac-chip' + (!S.nhac ? ' is-chon' : '') + '" aria-checked="' + (!S.nhac) + '" data-nhac="">🔇 Không nhạc</button>' +
      Object.keys(S.dsNhac).map(function (k) {
        var chon = S.nhac === k;
        return '<button type="button" role="radio" class="bt-nhac-chip' + (chon ? ' is-chon' : '') + (S.nghe === k ? ' is-nghe' : '') + '" aria-checked="' + chon + '" data-nhac="' + esc(k) + '">' +
          '<span class="bt-nhac-song" aria-hidden="true"><i></i><i></i><i></i></span>' + esc(S.dsNhac[k]) + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="bt-nhac-xong" data-mo="nhac">Xong</button>';
    c.hidden = false;
  }
  function dungNghe() {
    clearTimeout(S.henNghe);
    if (S.nghe && window.NhacNen) NhacNen.tat();
    S.nghe = '';
    Array.prototype.forEach.call(HOP.querySelectorAll('.bt-nhac-chip.is-nghe'), function (b) { b.classList.remove('is-nghe'); });
  }
  function chonNhac(k) {
    S.nhac = k;
    if (!k || !window.NhacNen) dungNghe();
    else {
      clearTimeout(S.henNghe);
      NhacNen.bat({ kieu: k, nut: false, luon: true });
      S.nghe = k;
      S.henNghe = setTimeout(dungNghe, 12000); // nghe thu 12 giay
    }
    if (S.mo === 'nhac') veChonNhac();
    veNhac();
  }
  function veNhac() {
    var g = HOP.querySelector('#btDangNhac');
    if (!g) return;
    g.innerHTML = S.nhac ? '<span>🎵 Nhạc: <b>' + esc(S.dsNhac[S.nhac] || '') + '</b></span><button type="button" class="bt-dang-bo nho" data-bo-nhac aria-label="Bỏ nhạc">✕</button>' : '';
    g.hidden = !S.nhac;
    var nut = HOP.querySelector('[data-mo="nhac"] span');
    if (nut) nut.textContent = S.nhac ? 'Đã gắn nhạc' : 'Nhạc';
  }
  function boAnh() { if (S.anhUrl) { try { URL.revokeObjectURL(S.anhUrl); } catch (e) { /* */ } } S.anh = null; S.anhUrl = ''; S.anhId = ''; }
  function bam(e) {
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b || !HOP.contains(b)) return;
    if (b.hasAttribute('data-mo')) { moChon(b.getAttribute('data-mo')); return; }
    if (b.hasAttribute('data-nhac')) { chonNhac(b.getAttribute('data-nhac')); return; }
    if (b.hasAttribute('data-bo-nhac')) { chonNhac(''); return; }
    if (b.hasAttribute('data-bo')) { S.gan = null; boAnh(); veGan(); return; }
    var c = b.getAttribute('data-chon');
    if (c) {
      var p = c.split(':');
      S.gan = (p[0] === 'bai' ? S.bai : S.kq)[Number(p[1])] || null;
      boAnh(); veGan(); moChon('');
    }
  }

  /* ───────── ảnh: thu nhỏ + JPEG qua canvas (mất EXIF/GPS) ───────── */
  function thuNho(file, canh, cl) {
    return new Promise(function (ok, hong) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, canh / Math.max(w, h));
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
        var g = cv.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); // anh PNG trong suot -> nen trang
        g.drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        cv.toBlob(function (b) { if (b) ok(b); else hong(new Error('Không xử lý được ảnh.')); }, 'image/jpeg', cl);
      };
      img.onerror = function () { URL.revokeObjectURL(url); hong(new Error('Không mở được ảnh này, em chọn ảnh khác nhé.')); };
      img.src = url;
    });
  }
  function chonAnh(e) {
    var f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    if (!/^image\//.test(f.type || 'image/')) { loi('Em chọn file ảnh (JPG, PNG) nhé.'); return; }
    loi('');
    thuNho(f, 1280, 0.75).then(function (b) { return b.size > 390 * 1024 ? thuNho(f, 1024, 0.62) : b; })
      .then(function (b) {
        if (b.size > 400 * 1024) throw new Error('Ảnh vẫn lớn quá sau khi thu nhỏ, em chọn ảnh khác nhé.');
        boAnh(); S.anh = b; S.anhUrl = URL.createObjectURL(b); S.gan = null; veGan(); moChon('');
      })
      .catch(function (er) { loi(er.message); });
  }

  /* ───────── đăng ───────── */
  function gui() {
    if (S.dang) return;
    var o = HOP.querySelector('textarea');
    var chu = o.value.trim();
    if (!chu && !S.gan && !S.anh) { loi('Em viết vài chữ hoặc gắn bài học / kết quả / ảnh rồi đăng nhé.'); o.focus(); return; }
    var nut = HOP.querySelector('#btDangGui');
    S.dang = true; nut.disabled = true; nut.textContent = 'Đang đăng…'; loi('');
    var buoc = S.anh && S.anhId ? Promise.resolve(S.anhId) : S.anh
      ? fetch('/api/bang-tin/anh', { method: 'POST', headers: { 'Content-Type': 'image/jpeg', Authorization: 'Bearer ' + BT.token() }, body: S.anh })
        .catch(function () { throw new Error('Mất kết nối mạng — em thử lại nhé.'); })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.error || 'Không gửi được ảnh.'); S.anhId = d.id; return d.id; }); })
      : Promise.resolve('');
    buoc.then(function (anhId) {
      return BT.goi('POST', '/api/bang-tin/dang', anhId ? { chu: chu, anh: anhId, nhac: S.nhac } : { chu: chu, the: S.gan ? S.gan.k : '', nhac: S.nhac });
    }).then(function (d) {
      o.value = ''; dem(); S.gan = null; boAnh(); veGan(); HOP.classList.remove('is-mo');
      dungNghe(); moChon(''); S.nhac = ''; veNhac();
      S.conLai = Math.max(0, S.conLai - 1);
      HOP.querySelector('#btDangCon').textContent = conLaiChu();
      BT.themDau(d.tin);
      BT.baoLoi('Đã đăng! Các bạn sẽ thấy tin của em 🎉');
    }).catch(function (er) { loi(er.message); })
      .then(function () { S.dang = false; nut.disabled = false; nut.textContent = 'Đăng'; });
  }
})();
