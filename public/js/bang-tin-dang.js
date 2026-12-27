/* Bảng tin — ô "Bạn muốn chia sẻ gì?" (học sinh đã đăng nhập tự đăng tin; máy chủ: bang-tin-hs.js).
   - Chữ ≤ 200 + gắn 1 thứ: 📘 bài học em đã học · 🏆 kết quả (lấy từ máy chủ, không gõ tay) · 📷 1 ảnh.
   - Ảnh: thu nhỏ cạnh dài 1280px, lưu lại JPEG 0.75 qua canvas (bỏ luôn thông tin EXIF / vị trí GPS trong ảnh), ≤ 400 KB.
   - /bang-tin?chia=<mã> (nút "📣 Chia sẻ lên Bảng tin" ở trò chơi, cuối bài): gắn sẵn thẻ đó.
   - Máy chủ chặn link / số điện thoại / Zalo / từ tục; ở đây chỉ hiện lời nhắc máy chủ trả về.
   - 🎬 Video ≤ 60 giây (cô chọn 2026-12-27: hiện ngay, giữ 3 ngày): bấm Đăng thì máy chạy video một lượt để nén lại
     (canvas cạnh dài ≤ 640px + MediaRecorder ~0,7 Mbps → bỏ luôn thông tin GPS của file gốc), rồi gửi từng mẩu 512 KB (bang-tin-video.js).
   Cần bang-tin.js chạy trước (window.BangTin). */
(function () {
  'use strict';
  var HOP = document.getElementById('btDang');
  var BT = window.BangTin;
  if (!HOP || !BT || !BT.token()) return;
  var esc = BT.esc;
  var S = { bai: [], kq: [], gan: null, anh: null, anhUrl: '', dang: false, conLai: 5, toiDa: 200, mo: '', vidFile: null, vidUrl: '', vidGiay: 0, vidBlob: null, vidId: '', nhac: '', dsNhac: {}, nghe: '', henNghe: 0 };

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
      '<h2 class="bt-dang-tieu">Bạn muốn chia sẻ gì?</h2>' +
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
          (coNenVideo() ? '<label class="bt-dang-anh-nut">🎬 <span>Video</span><input type="file" accept="video/*" id="btDangVid"></label>' : '') +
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
    if (HOP.querySelector('#btDangVid')) HOP.querySelector('#btDangVid').addEventListener('change', chonVideo);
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
    if (S.vidUrl) g.innerHTML = '<div class="bt-dang-xem-vid"><video src="' + S.vidUrl + '" playsinline controls preload="metadata"></video><p class="bt-dang-vid-ghi" id="btVidGhi">🎬 ' + phutGiay(Math.min(S.vidGiay, MAX_GIAY)) + (S.vidGiay > MAX_GIAY + 0.5 ? ' · video dài ' + phutGiay(S.vidGiay) + ', web lấy ' + MAX_GIAY + ' giây đầu' : '') + ' · bấm Đăng là máy tự nén rồi gửi</p></div><button type="button" class="bt-dang-bo" data-bo aria-label="Bỏ video">✕</button>';
    else if (S.anhUrl) g.innerHTML = '<div class="bt-dang-xem-anh"><img src="' + S.anhUrl + '" alt="Ảnh em chọn"></div><button type="button" class="bt-dang-bo" data-bo aria-label="Bỏ ảnh">✕</button>';
    else if (S.gan) g.innerHTML = '<div class="bt-gan loai-' + esc(S.gan.loai) + '">' + htmlThe(S.gan) + '</div><button type="button" class="bt-dang-bo" data-bo aria-label="Bỏ thẻ đã gắn">✕</button>';
    g.hidden = !(S.vidUrl || S.anhUrl || S.gan);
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
    if (k && S.vidFile) { loi('Tin có video thì dùng luôn tiếng của video, không gắn thêm nhạc em nhé.'); return; }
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
    if (b.hasAttribute('data-bo')) { S.gan = null; boAnh(); boVid(); veGan(); return; }
    var c = b.getAttribute('data-chon');
    if (c) {
      var p = c.split(':');
      S.gan = (p[0] === 'bai' ? S.bai : S.kq)[Number(p[1])] || null;
      boAnh(); boVid(); veGan(); moChon('');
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
        boAnh(); boVid(); S.anh = b; S.anhUrl = URL.createObjectURL(b); S.gan = null; veGan(); moChon('');
      })
      .catch(function (er) { loi(er.message); });
  }

  /* ───────── video: chọn → (lúc Đăng) nén lại → gửi từng mẩu ───────── */
  var MAX_GIAY = 60;
  function phutGiay(g) { g = Math.round(g); return Math.floor(g / 60) + ':' + ('0' + (g % 60)).slice(-2); }
  function kieuGhi() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
    var ds = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    for (var i = 0; i < ds.length; i++) { try { if (MediaRecorder.isTypeSupported(ds[i])) return ds[i]; } catch (e) { /* bo qua */ } }
    return '';
  }
  function coNenVideo() {
    var cv = document.createElement('canvas');
    return !!(kieuGhi() && cv.captureStream && (window.AudioContext || window.webkitAudioContext));
  }
  function boVid() {
    if (S.vidUrl) { try { URL.revokeObjectURL(S.vidUrl); } catch (e) { /* */ } }
    S.vidFile = null; S.vidUrl = ''; S.vidGiay = 0; S.vidBlob = null; S.vidId = '';
  }
  function chonVideo(e) {
    var f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    if (!/^video\//.test(f.type || 'video/')) { loi('Em chọn file video nhé.'); return; }
    if (f.size > 600 * 1024 * 1024) { loi('Video lớn quá, em quay ngắn hơn (dưới 1 phút) nhé.'); return; }
    loi('');
    var url = URL.createObjectURL(f), v = document.createElement('video');
    v.preload = 'metadata'; v.muted = true;
    var daXong = false;
    v.onloadedmetadata = function () {
      // video quay bang trinh duyet (webm) hay khong ghi do dai: tua toi cuoi de may tinh ra
      if (v.duration === Infinity) { v.ondurationchange = function () { if (isFinite(v.duration)) { v.ondurationchange = null; xong(); } }; v.currentTime = 1e7; return; }
      xong();
    };
    function xong() {
      if (daXong) return; daXong = true;
      var g = v.duration;
      if (!isFinite(g) || !(g > 0.5)) { URL.revokeObjectURL(url); loi('Không đọc được video này, em chọn video khác nhé.'); return; }
      boAnh(); boVid(); S.gan = null;
      if (S.nhac) { dungNghe(); S.nhac = ''; veNhac(); }
      S.vidFile = f; S.vidUrl = url; S.vidGiay = g;
      veGan(); moChon('');
    }
    v.onerror = function () { URL.revokeObjectURL(url); loi('Máy em không mở được video này (định dạng lạ). Em quay lại bằng camera của điện thoại rồi chọn nhé.'); };
    v.src = url;
  }
  function ghiChu(m) { var p = HOP.querySelector('#btVidGhi'); if (p) p.textContent = m; }
  // chay video 1 luot vao canvas + MediaRecorder (tieng di qua Web Audio, khong phat ra loa)
  function nenVideo() {
    if (S.vidBlob) return Promise.resolve(S.vidBlob);
    return new Promise(function (ok, hong) {
      var v = HOP.querySelector('.bt-dang-xem-vid video');
      if (!v) { hong(new Error('Em chọn lại video nhé.')); return; }
      var kieu = kieuGhi(), lay = Math.min(S.vidGiay, MAX_GIAY);
      var w = v.videoWidth || 640, h = v.videoHeight || 360, k = Math.min(1, 640 / Math.max(w, h));
      var cv = document.createElement('canvas');
      cv.width = Math.max(2, Math.round(w * k / 2) * 2); cv.height = Math.max(2, Math.round(h * k / 2) * 2);
      var g = cv.getContext('2d');
      var AC = window.AudioContext || window.webkitAudioContext, ac, st, rec, phan = [], xong = false, hen = 0;
      try {
        ac = new AC();
        var src = ac.createMediaElementSource(v), dich = ac.createMediaStreamDestination();
        src.connect(dich);
        st = cv.captureStream(24);
        dich.stream.getAudioTracks().forEach(function (t) { st.addTrack(t); });
        rec = new MediaRecorder(st, { mimeType: kieu, videoBitsPerSecond: 700000, audioBitsPerSecond: 64000 });
      } catch (er) { hong(new Error('Máy em chưa nén được video. Em thử trên Chrome hoặc Safari mới nhé.')); return; }
      rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) phan.push(ev.data); };
      rec.onstop = function () {
        try { ac.close(); } catch (er) { /* bo qua */ }
        var b = new Blob(phan, { type: kieu.split(';')[0] });
        if (b.size < 2000) { hong(new Error('Nén video không được, em thử lại nhé.')); return; }
        S.vidBlob = b; ok(b);
      };
      function ve() {
        if (xong) return;
        try { g.drawImage(v, 0, 0, cv.width, cv.height); } catch (er) { /* khung chua san sang */ }
        ghiChu('⏳ Đang nén video ' + Math.min(99, Math.round(v.currentTime / lay * 100)) + '% — em giữ màn hình này đến khi xong nhé');
        if (v.currentTime >= lay - 0.05 || v.ended) { het(); return; }
        if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(ve); else requestAnimationFrame(ve);
      }
      function het() {
        if (xong) return; xong = true;
        clearInterval(hen);
        try { v.pause(); } catch (er) { /* */ }
        v.controls = true;
        setTimeout(function () { try { rec.stop(); } catch (er) { hong(er); } }, 150);
      }
      v.controls = false; v.muted = false; v.currentTime = 0;
      v.onended = het;
      hen = setInterval(function () { if (!xong && (v.currentTime >= lay - 0.05 || v.ended)) het(); }, 250); // du phong khi rVFC/rAF bi treo
      rec.start(1000);
      var p = v.play();
      if (p && p.then) p.then(ve, function () { xong = true; clearInterval(hen); try { rec.stop(); } catch (er) { /* */ } hong(new Error('Máy chưa cho phát video để nén. Em bấm Đăng lại nhé.')); });
      else ve();
    });
  }
  function guiVideo(b) {
    if (S.vidId) return Promise.resolve(S.vidId);
    var mime = b.type || 'video/webm', giay = Math.max(1, Math.round(Math.min(S.vidGiay, MAX_GIAY)));
    return BT.goi('POST', '/api/bang-tin/video/moi', { size: b.size, giay: giay, mime: mime }).then(function (d) {
      var id = d.id, P = d.phan, n = Math.ceil(b.size / P), i = 0;
      function mot(lan) {
        return fetch('/api/bang-tin/video/' + id + '/' + i, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', Authorization: 'Bearer ' + BT.token() }, body: b.slice(i * P, Math.min(b.size, (i + 1) * P)) })
          .then(function (r) { if (!r.ok) return r.json().catch(function () { return {}; }).then(function (x) { throw new Error(x.error || 'Gửi video bị lỗi.'); }); })
          .catch(function (er) { if (lan < 2) return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return mot(lan + 1); }); throw er.message ? er : new Error('Mất kết nối mạng — em thử lại nhé.'); });
      }
      function tiep() {
        if (i >= n) return BT.goi('POST', '/api/bang-tin/video/' + id + '/xong', {});
        ghiChu('⬆️ Đang gửi video ' + Math.round(i / n * 100) + '%');
        return mot(0).then(function () { i++; return tiep(); });
      }
      return tiep().then(function () { S.vidId = id; return id; });
    });
  }

  /* ───────── đăng ───────── */
  function gui() {
    if (S.dang) return;
    var o = HOP.querySelector('textarea');
    var chu = o.value.trim();
    if (!chu && !S.gan && !S.anh && !S.vidFile) { loi('Em viết vài chữ hoặc gắn bài học / kết quả / ảnh rồi đăng nhé.'); o.focus(); return; }
    var nut = HOP.querySelector('#btDangGui');
    S.dang = true; nut.disabled = true; nut.textContent = 'Đang đăng…'; loi('');
    if (S.vidFile) {
      nut.textContent = 'Đang nén…';
      nenVideo().then(function (b) { nut.textContent = 'Đang gửi…'; return guiVideo(b); })
        .then(function (vid) { return BT.goi('POST', '/api/bang-tin/dang', { chu: chu, vid: vid }); })
        .then(daDang, function (er) { if (!S.vidBlob) veGan(); loi(er.message); ghiChu('🎬 Chưa đăng được — em bấm Đăng lại nhé'); })
        .then(function () { S.dang = false; nut.disabled = false; nut.textContent = 'Đăng'; });
      return;
    }
    var buoc = S.anh && S.anhId ? Promise.resolve(S.anhId) : S.anh
      ? fetch('/api/bang-tin/anh', { method: 'POST', headers: { 'Content-Type': 'image/jpeg', Authorization: 'Bearer ' + BT.token() }, body: S.anh })
        .catch(function () { throw new Error('Mất kết nối mạng — em thử lại nhé.'); })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.error || 'Không gửi được ảnh.'); S.anhId = d.id; return d.id; }); })
      : Promise.resolve('');
    buoc.then(function (anhId) {
      return BT.goi('POST', '/api/bang-tin/dang', anhId ? { chu: chu, anh: anhId, nhac: S.nhac } : { chu: chu, the: S.gan ? S.gan.k : '', nhac: S.nhac });
    }).then(daDang).catch(function (er) { loi(er.message); })
      .then(function () { S.dang = false; nut.disabled = false; nut.textContent = 'Đăng'; });
  }
  function daDang(d) {
      var o = HOP.querySelector('textarea');
      o.value = ''; dem(); S.gan = null; boAnh(); boVid(); veGan(); HOP.classList.remove('is-mo');
      dungNghe(); moChon(''); S.nhac = ''; veNhac();
      S.conLai = Math.max(0, S.conLai - 1);
      HOP.querySelector('#btDangCon').textContent = conLaiChu();
      BT.themDau(d.tin);
      BT.baoLoi('Đã đăng! Tin của em hiện ở hàng Tin 24 giờ trên trang chủ 🎉');
      try { sessionStorage.setItem('hyv_tin_moi', '1'); } catch (e) { /* bo qua */ }
  }
})();
